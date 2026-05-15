import mongoose, { Schema } from "mongoose";

export interface IUser {
  username: string;
  email: string;
  passwordHash: string;
  campusId?: string;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 32,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true, select: false },
    campusId: { type: String, trim: true },
    avatarUrl: { type: String },
  },
  { timestamps: true },
);

userSchema.index({ username: 1 }, { unique: true });

export const UserModel =
  mongoose.models.User ?? mongoose.model<IUser>("User", userSchema);
