// Your registration controller
import { AuthRequest } from "@/middleware/auth.middleware";
import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import { prisma } from "../config/config";
import { sendOtpEmail } from "../services/email.service";
import { signJwt, verifyJwt } from "../utils/jwt";
import { generateOtp, getOtpExpiry } from "../utils/otp";

export const register = async (req: Request, res: Response) => {
    try {
        const { email, password, name, phone } = req.body;

        if (!email || !password || !name || !phone) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [
                    { email },
                    { phone }
                ]
            }
        });

        if (existingUser) {
            return res.status(409).json({
                error:
                    existingUser.email === email
                        ? "Email already registered"
                        : "Phone already registered"
            });
        }



        const defaultRole = await prisma.role.findUnique({
            where: { name: "user" }
        });

        if (!defaultRole) {
            return res.status(500).json({
                error: "Default role not found. Run seed."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                phone,
                roleId: defaultRole.id,
            },
            select: {
                id: true,
                email: true,
                name: true,
                phone: true,
                role: {
                    select: { name: true }
                }
            }
        });

        return res.status(201).json({
            message: "User registered successfully",
            data: { user }
        });

    } catch (error) {
        console.error("Registration error:", error);
        return res.status(500).json({
            error: "Internal server error"
        });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: "Email and password are required"
            });
        }

        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        if (!user.isVerified) {
            return res.status(403).json({
                error: "Email not verified. Please verify your email."
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                error: "Invalid credentials"
            });
        }

        const accessToken = signJwt({ id: user.id, email: user.email });
        const refreshToken = signJwt(
            { id: user.id, email: user.email },
            "refreshToken"
        );

        await prisma.user.update({
            where: { id: user.id },
            data: {
                accessToken,
                refreshToken
            }
        });

        return res.status(200).json({
            message: "Login successful",
            data: {
                accessToken,
                refreshToken,
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    roleId: user.roleId
                }
            }
        });

    } catch (error: unknown) {
        console.error("Login error:", error);

        return res.status(500).json({
            error: "Internal server error"
        });
    }
};

export const sendEmailOtp = async (req: Request, res: Response) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ error: "Email is required" });
        }

        const user = await prisma.user.findFirst({
            where: { email }
        })
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        await prisma.otp.updateMany({
            where: { email, used: false },
            data: { used: true }
        });

        const otp = generateOtp();
        const expiresAt = getOtpExpiry();
        await prisma.otp.create({
            data: {
                email,
                code: otp,
                expiresAt
            }
        });
        await sendOtpEmail(email, otp);

        return res.status(200).json({
            message: "OTP sent to email"
        });
    }
    catch (e) {
        console.log(e);
        return res.status(500).json({
            error: "Internal server error"
        });
    }
}

export const verifyEmailOtp = async (req: Request, res: Response) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({ error: "Email and OTP are required" });
        }

        const record = await prisma.otp.findFirst({
            where: {
                email,
                code: otp,
                used: false,
                expiresAt: {
                    gt: new Date()
                }
            }
        })
        if (!record) {
            return res.status(400).json({ message: "Invalid or expired OTP" });
        }
        await prisma.$transaction([
            prisma.otp.update({
                where: { id: record.id },
                data: { used: true },
            }),
            prisma.user.update({
                where: { email },
                data: { isVerified: true },
            }),
        ]);

        return res.status(200).json({
            message: "Email verified successfully",
        });
    }
    catch (e: any) {
        console.log(e);
        return res.status(500).json({
            error: e.message || "Internal server error"
        });
    }
}

export const refreshAccessToken = async (req: Request, res: Response) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) {
            return res.status(400).json({
                error: "Refresh token is required",
            });
        }

        let decoded: any;

        try {
            decoded = verifyJwt(refreshToken);
        } catch (err) {
            return res.status(401).json({
                error: "Invalid or expired refresh token",
            });
        }

        const user = await prisma.user.findFirst({
            where: {
                id: decoded.id,
                refreshToken,
            },
        });

        if (!user) {
            return res.status(401).json({
                error: "Refresh token not recognized",
            });
        }

        const newAccessToken = signJwt({
            id: user.id,
            email: user.email,
        });

        const newRefreshToken = signJwt(
            { id: user.id, email: user.email },
            "refreshToken"
        );

        await prisma.user.update({
            where: { id: user.id },
            data: {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken,
            },
        });

        return res.status(200).json({
            message: "Access token refreshed",
            data: {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken,
            },
        });

    }
    catch (e) {
        console.error("Refresh token error:", e);
        return res.status(500).json({
            error: "Internal server error",
        });
    }
}

export const logout = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(400).json({ error: "Invalid user or system token cannot logout" });
        }

        await prisma.user.update({
            where: { id: userId },
            data: {
                accessToken: null,
                refreshToken: null,
            },
        });

        return res.status(200).json({ message: "Logout successful" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Internal server error" });
    }
};