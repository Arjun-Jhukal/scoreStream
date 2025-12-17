import { NextFunction, Request, Response } from "express";

export const validate =
    (schema: any) => (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse(req.body);
            next();
        } catch (err: any) {
            return res.status(400).json({ error: err.errors ? err.errors : err.message });
        }
    };
