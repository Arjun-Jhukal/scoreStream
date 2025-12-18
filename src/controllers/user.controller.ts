import { Request, Response } from "express";
import { prisma } from "../config/config";

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const page = Math.max(parseInt(req.query.page as string) || 1, 1);
        const limit = Math.max(parseInt(req.query.limit as string) || 10, 1);

        const skip = (page - 1) * limit;
        const [users, total] = await Promise.all([
            prisma.user.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: "desc" },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                    createdAt: true
                }
            }),
            prisma.user.count()
        ]);

        return res.status(200).json({
            data: users,
            meta: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                hasNextPage: page * limit < total,
                hasPrevPage: page > 1
            }
        });
    } catch (e) {
        console.log(e);
        return res.status(500).json({
            error: "Internal server error"
        });
    }
};
export const getUserById = async (req: Request, res: Response) => {
    try { }
    catch (e) {
        console.log(e);
        return res.status(500).json({
            error: "Internal server error"
        });
    }
};
export const updateUser = async (req: Request, res: Response) => {
    try { }
    catch (e) {
        console.log(e);
        return res.status(500).json({
            error: "Internal server error"
        });
    }
};
export const deleteUser = async (req: Request, res: Response) => {
    try { }
    catch (e) {
        console.log(e);
        return res.status(500).json({
            error: "Internal server error"
        });
    }
};