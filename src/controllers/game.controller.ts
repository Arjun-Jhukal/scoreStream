import { Request, Response } from "express";

export const addNewGame = async (req: Request, res: Response) => {
    try {
        const { meta, title, slug, description, status } = req.body;
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Internal server error" });
    }
}

export const getGameByIdentifier = async (req: Request, res: Response) => {
    try {

    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Internal server error" });
    }
}

export const updateGameByIdentifier = async (req: Request, res: Response) => {
    try {

    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Internal server error" });
    }
}
export const deleteGame = async (req: Request, res: Response) => {
    try {

    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Internal server error" });
    }
}

export const getAllGames = async (req: Request, res: Response) => {
    try {

    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Internal server error" });
    }
}