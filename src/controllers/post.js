// controllers/post.js
import mongoose from "mongoose";
import Post from "../models/post.js";

//TAT CA BAI VIET
export const getPosts = async (req, res) => {
  try {
    const { _page = 1, _limit = 10, title, isPublished } = req.query;

    const page = Math.max(1, parseInt(_page, 10) || 1);
    const limit = Math.max(1, parseInt(_limit, 10) || 10);
    const skip = (page - 1) * limit;

    const filter = {};
    if (title) filter.title = { $regex: title, $options: "i" };
    if (typeof isPublished !== "undefined") {
      if (isPublished === "true" || isPublished === "1") filter.isPublished = true;
      else if (isPublished === "false" || isPublished === "0") filter.isPublished = false;
    }

    const [total, posts] = await Promise.all([
      Post.countDocuments(filter),
      Post.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit)
    ]);

    return res.status(200).json({
      message: "Lấy danh sách bài viết thành công",
      data: posts,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//TIM KIEM CHI TIET
export const getPostById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }

    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ message: "Không tìm thấy bài viết" });

    return res.status(200).json({ data: post });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//POST
export const addPost = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "title và content là bắt buộc" });
    }

    const newPost = await Post.create(req.body);
    return res.status(201).json({ message: "Thêm bài viết thành công", data: newPost });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//UPDATE
export const updatePost = async (req, res) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }

    const updated = await Post.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) return res.status(404).json({ message: "Không tìm thấy bài viết" });
    return res.status(200).json({ message: "Cập nhật thành công", data: updated });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//XOA
export const deletePost = async (req, res) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }

    const deleted = await Post.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Không tìm thấy bài viết" });

    return res.status(200).json({ message: "Xóa bài viết thành công" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
