import mongoose, { Schema, Types } from "mongoose";

export interface IComment {
  productId: Types.ObjectId;
  authorId: Types.ObjectId;
  content: string;
  parentId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const commentSchema = new Schema<IComment>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true, index: true },
    authorId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true, trim: true, maxlength: 2000 },
    parentId: { type: Schema.Types.ObjectId, ref: "Comment", default: null },
  },
  { timestamps: true },
);

export const CommentModel =
  mongoose.models.Comment ?? mongoose.model<IComment>("Comment", commentSchema);
