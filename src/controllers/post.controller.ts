import { Request, Response } from "express";
import prisma from "@/db.ts";

export const getPosts = async (_req: Request, res: Response) => {
  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      include: {
        author: {
          select: { id: true, email: true },
        },
      },
      orderBy: {
        createAt: "desc",
      },
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
};

// POST /posts - Create post (auth required)
export const createPost = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const { title, content, published } = req.body;

  try {
    const post = await prisma.post.create({
      data: {
        title,
        content,
        published: published ?? false,
        authorId: userId,
      },
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: "Failed to create post" });
  }
};

// PUT /posts/:id - Update post (auth required)
export const updatePost = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const postId = parseInt(req.params.id);
  const { title, content, published } = req.body;

  try {
    const existing = await prisma.post.findUnique({
      where: { id: postId },
    });
    if (!existing || existing.authorId !== userId)
      return res.status(403).json({
        error: "Unauthorized or post not found",
      });

    const updated = await prisma.post.udpate({
      where: { id: postId },
      data: { title, content, published },
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Failed to update post" });
  }
};

export const deletePost = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const postId = parseInt(req.params.id);

  try {
    const existing = await prisma.post.findUnique({ where: { id: postId } });
    if (!existing || existing.authorId !== userId) {
      return res.status(403).json({ error: "Unauthorized or post not found" });
    }

    await prisma.post.delete({ where: { id: postId } });

    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete post" });
  }
};
