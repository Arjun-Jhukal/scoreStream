import { Request, Response } from "express";

export const getAllUsers = async (req: Request, res: Response) => {
    try { }
    catch (e) {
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