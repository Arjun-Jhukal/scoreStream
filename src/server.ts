import cors from "cors";
import dotenv from "dotenv";
import express, { NextFunction, Request, Response } from "express";
import swaggerUi from "swagger-ui-express";
import { prisma } from "./config/config";
import apiRoutes from "./routes";
import swaggerDocument from "./swagger-output.json";
dotenv.config();

const app = express();

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
    res.send(`
        <div style="font-family: Arial, sans-serif; text-align:center; margin-top: 50px;">
            <h1>Welcome to ScoreStream API</h1>
            <p>This is the backend API for ScoreStream.</p>
            <a href="/api/v1/docs" style="display:inline-block; padding:10px 20px; margin-top:20px; 
                background-color:#007bff; color:white; text-decoration:none; border-radius:5px;">
                View API Documentation
            </a>
        </div>
    `);
});

// Auth routes
app.use("/api/v1", apiRoutes);

// Swagger docs route
app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
    swaggerOptions: {
        persistAuthorization: true,
    },
}));

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, async () => {
    console.log(`Server running on http://localhost:${PORT}`);
    try {
        await prisma.$connect();
        console.log("Prisma connected successfully");
    } catch (err) {
        console.error("Prisma connection error", err);
    }
});
