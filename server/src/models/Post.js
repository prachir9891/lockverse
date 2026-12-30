import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    tag: { type: String, required: true },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    readTime: { type: String, default: "3 min" },
    points: [{ type: String }]
  },
  { timestamps: true }
);

export const Post = mongoose.model("Post", postSchema);
