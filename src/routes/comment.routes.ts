import { Router } from "express";
import {
  getCommentsByPost,
  createComment,
} from "@/controllers/comment.controller.ts";
import { authenticateToken } from "@/middleware/auth.ts";

const router = Router();

router.get("/:postId", getCommentsByPost);
router.get("/:postId", authenticateToken, createComment);

export default router;
