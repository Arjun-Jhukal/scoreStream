// utils/mediaUpload.ts

import crypto from 'crypto';
import { Request } from 'express';
import fs from 'fs/promises';
import multer, { FileFilterCallback } from 'multer';
import path from 'path';
import sharp from 'sharp';

// Types
export interface ImageDimensions {
    width: number | null;
    height: number | null;
}

const uploadDir = path.join(process.cwd(), 'uploads', 'media');

// Create uploads directory if it doesn't exist
export const ensureUploadDir = async (): Promise<void> => {
    try {
        await fs.access(uploadDir);
    } catch {
        await fs.mkdir(uploadDir, { recursive: true });
    }
};

// Configure multer storage
const storage = multer.diskStorage({
    destination: async (
        req: Request,
        file: Express.Multer.File,
        cb: (error: Error | null, destination: string) => void
    ) => {
        await ensureUploadDir();
        cb(null, uploadDir);
    },
    filename: (
        req: Request,
        file: Express.Multer.File,
        cb: (error: Error | null, filename: string) => void
    ) => {
        const uniqueSuffix = crypto.randomBytes(16).toString('hex');
        const ext = path.extname(file.originalname);
        cb(null, `${Date.now()}-${uniqueSuffix}${ext}`);
    }
});

// File filter
const fileFilter = (
    req: Request,
    file: Express.Multer.File,
    cb: FileFilterCallback
): void => {
    const allowedMimes: string[] = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/gif',
        'image/webp',
        'image/svg+xml',
        'application/pdf'
    ];

    if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Only images, SVG, and PDF are allowed.'));
    }
};

// Multer upload configuration
export const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 50 * 1024 * 1024 // 50MB max
    }
});

// Get image dimensions
export const getImageDimensions = async (
    filePath: string,
    mimeType: string
): Promise<ImageDimensions> => {
    try {
        // Skip dimension detection for PDFs and SVGs
        if (mimeType === 'application/pdf' || mimeType === 'image/svg+xml') {
            return { width: null, height: null };
        }

        const metadata = await sharp(filePath).metadata();
        return {
            width: metadata.width || null,
            height: metadata.height || null
        };
    } catch (error) {
        console.error('Error getting image dimensions:', error);
        return { width: null, height: null };
    }
};

// Delete file from disk
export const deleteFile = async (filePath: string): Promise<boolean> => {
    try {
        const fullPath = path.join(process.cwd(), filePath);
        await fs.unlink(fullPath);
        return true;
    } catch (error) {
        console.error('Error deleting file:', error);
        return false;
    }
};