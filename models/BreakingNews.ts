import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const breakingNewsSchema = new Schema(
  {
    headline: { type: String, required: true, trim: true },
    slug: { type: String, trim: true },
    active: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 }
  },
  {
    timestamps: true
  }
);

export type BreakingNewsDocument = InferSchemaType<typeof breakingNewsSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const BreakingNewsModel =
  (mongoose.models.BreakingNews as Model<BreakingNewsDocument>) ||
  mongoose.model<BreakingNewsDocument>("BreakingNews", breakingNewsSchema);
