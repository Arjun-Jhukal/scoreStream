import { NextFunction, Response } from "express";
import { AuthRequest } from "./auth.middleware";

/**
 * Usage:
 * router.post("/admin", authMiddleware, roleMiddleware(["admin", "super_admin"]), handler)
 */
export const roleMiddleware = (allowedRoles: string[]) => async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    if (req.user?.system) return next();

    if (!req.user?.roleName || !allowedRoles.includes(req.user.roleName)) {
        return res.status(403).json({ error: "Insufficient permissions" });
    }

    next();
};
