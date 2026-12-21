import { Schema, model, type InferSchemaType } from "mongoose";

/**
 * Project categories, owned by the dashboard (Control Centre → Categories).
 * Projects store category *names* in their `categories` array (max 3), so
 * renaming a category rewrites the projects that use it.
 */
const categorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true, maxlength: 60 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    order: { type: Number, default: 0, index: true },
    description: { type: String, default: "", trim: true, maxlength: 300 },
  },
  { timestamps: true, versionKey: false },
);

categorySchema.index({ order: 1, name: 1 });

export type Category = InferSchemaType<typeof categorySchema>;
export const CategoryModel = model("Category", categorySchema);
