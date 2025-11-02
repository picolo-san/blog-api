import { Router } from "express";
import { getUserProfile } from "@/controllers/user.controller.ts";
import { authenticateToken } from "@/middleware/auth.ts";

const router = Router();

router.get("./profile", authenticateToken, getUserProfile);

export default router;
