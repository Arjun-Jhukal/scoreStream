import { Request, Response } from "express";
import { deleteFile } from "../config/multer";

export const uploadMedia = async (req: Request, res: Response) => {
    try {

    }
    catch (e: any) {
        console.error('Upload error:', e);

        if (req.file) {
            await deleteFile(req.file.path);
        }

        res.status(500).json({
            error: 'Failed to upload media',
            message: e.message
        });
    }
}

export const getAllMedia = async (req: Request, res: Response) => {
    try {

    }
    catch (e: any) {
        console.error('Get media error:', e);
        res.status(500).json({
            error: 'Failed to fetch media',
            message: e.message
        });
    }
}
export const getMediaById = async (req: Request, res: Response) => {
    try {

    }
    catch (error: any) {
        console.error('Get media error:', error);
        res.status(500).json({
            error: 'Failed to fetch media',
            message: error.message
        });
    }
}
export const updateMedia = async (req: Request, res: Response) => {
    try {

    }
    catch (error: any) {
        console.error('Update media error:', error);

        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Media not found' });
        }

        res.status(500).json({
            error: 'Failed to update media',
            message: error.message
        });
    }
}
export const deleteMedia = async (req: Request, res: Response) => {
    try {

    }
    catch (error: any) {
        console.error('Delete media error:', error);
        res.status(500).json({
            error: 'Failed to delete media',
            message: error.message
        });
    }
}