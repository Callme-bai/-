import mongoose, { Schema, Types } from "mongoose";

export interface IFavorite {
  userId: Types.ObjectId;
  productId: Types.ObjectId;
  createdAt: Date;
}

const favoriteSchema = new Schema<IFavorite>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true, index: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

favoriteSchema.index({ userId: 1, productId: 1 }, { unique: true });

export const FavoriteModel =
  mongoose.models.Favorite ?? mongoose.model<IFavorite>("Favorite", favoriteSchema);
