
import { Router } from "express";
import authRoutes from "./auth.route";
import gameRoutes from "./game.route";
import userRoutes from "./user.route";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/games", gameRoutes);

export default router;