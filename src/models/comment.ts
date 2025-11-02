export interface Comment {
  id: number;
  content: string;
  postId: number;
  authorId: number;
  createAt: Date;
  updateAt: Date;
}
