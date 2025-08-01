import express from 'express';
export declare class UploadController {
    uploadFile(file: Express.Multer.File): {
        message: string;
        filename: string;
    };
    getImage(name: string, res: express.Response): void;
}
