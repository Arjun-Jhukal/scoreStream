import { NextFunction, Request, Response } from "express";
import { prisma } from "../config/config";
import { verifyJwt } from "../utils/jwt";

export interface AuthRequest extends Request {
    user?: {
        id: string;
        roleId?: string;
        roleName?: string;
        system?: boolean;
    };
}

export const authMiddleware = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith("Bearer ")) {
            return res.status(401).json({ error: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = verifyJwt(token);

        if (!decoded) return res.status(401).json({ error: "Invalid token" });

        // System token check (readonly access)
        if ((decoded as any).system) {
            req.user = { id: "system", system: true };
            return next();
        }

        // Normal user token
        const user = await prisma.user.findUnique({
            where: { id: (decoded as any).id },
            include: { role: true },
        });

        if (!user || user.isSuspended) {
            return res.status(403).json({ error: "User not allowed" });
        }

        req.user = {
            id: user.id,
            roleId: user.roleId || undefined,
            roleName: user.role?.name,
            system: false,
        };

        next();
    } catch (err) {
        console.error(err);
        return res.status(401).json({ error: "Invalid token" });
    }
};
