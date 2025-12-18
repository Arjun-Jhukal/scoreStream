
import { Router } from "express";
import authRoutes from "./auth.route";
import gameRoutes from "./game.route";
import mediaRoutes from "./media.route";
import userRoutes from "./user.route";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/games", gameRoutes);
router.use("/media", mediaRoutes);

export default router;