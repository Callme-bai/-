import mongoose, { Schema, Types } from "mongoose";

export type ProductStatus = "draft" | "published" | "sold" | "archived";

export interface IProduct {
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  sellerId: Types.ObjectId;
  status: ProductStatus;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true, trim: true, index: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, index: true },
    images: { type: [String], default: [] },
    sellerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    status: {
      type: String,
      enum: ["draft", "published", "sold", "archived"],
      default: "draft",
      index: true,
    },
    tags: { type: [String], default: [] },
  },
  { timestamps: true },
);

productSchema.index({ title: "text", description: "text", tags: "text" });

export const ProductModel =
  mongoose.models.Product ?? mongoose.model<IProduct>("Product", productSchema);
