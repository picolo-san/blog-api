import { Router } from "express";
import { createPost, getPosts } from "@/controllers/post.controller.ts";
import { authenticateToken } from "@/middleware/auth.ts";

const router = Router();

router.get("/", getPosts);
router.get("/", authenticateToken, createPost);

export default router;
