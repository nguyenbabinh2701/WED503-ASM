import { Router } from "express";
import {
  getPosts,
  getPostById,
  addPost,
  updatePost,
  deletePost
} from "../controllers/post.js";

const postRouter = Router();

// CRUD routes
postRouter.get("/", getPosts);
postRouter.get("/:id", getPostById); 
postRouter.post("/", addPost);
postRouter.put("/:id", updatePost);
postRouter.delete("/:id", deletePost);

export default postRouter;
  