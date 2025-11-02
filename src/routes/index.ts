import { Router } from "express";
import authRoutes from "@/routes/auth.routes.ts";
import userRoutes from "@/routes/user.routes.ts";
import postRoutes from "@/routes/post.routes.ts";
import commentRoutes from "@/routes/comment.routes.ts";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/posts", postRoutes);
router.use("/comments", commentRoutes);

export default router;
