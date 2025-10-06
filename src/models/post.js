import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,   
    },
    content: {
      type: String,
      required: true   
    },
    viewCount: {
      type: Number,
      default: 0     
    },
    isPublished: {
      type: Boolean,
      default: false   
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    versionKey: false
  }
);


const Post = mongoose.model("Post", postSchema);

export default Post;
