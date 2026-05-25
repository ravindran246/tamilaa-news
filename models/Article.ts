import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { NEWS_CATEGORIES } from "@/lib/constants";

const articleSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: NEWS_CATEGORIES
    },
    location: { type: String, default: "கொழும்பு", trim: true },
    publishedAt: { type: Date, default: Date.now },
    author: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    imageAlt: { type: String, default: "செய்தி படம்", trim: true },
    isBreaking: { type: Boolean, default: false },
    readTime: { type: String, required: true },
    body: [{ type: String, required: true }],
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
      index: true
    }
  },
  {
    timestamps: true
  }
);

export type ArticleDocument = InferSchemaType<typeof articleSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const ArticleModel =
  (mongoose.models.Article as Model<ArticleDocument>) ||
  mongoose.model<ArticleDocument>("Article", articleSchema);
