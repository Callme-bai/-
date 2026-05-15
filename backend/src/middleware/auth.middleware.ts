import type { NextFunction, Request, Response } from "express";
import { UserModel } from "../models/User.model.js";
import { verifyAccessToken } from "../utils/jwt.js";
import { httpError } from "../utils/httpError.js";

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ") ? header.slice(7).trim() : null;
    if (!token) {
      throw httpError(401, "未提供凭证");
    }
    const payload = verifyAccessToken(token);
    if (!payload.sub) {
      throw httpError(401, "凭证无效");
    }
    const user = await UserModel.findById(payload.sub);
    if (!user) {
      throw httpError(401, "用户不存在或已删除");
    }
    req.authUserId = String(user._id);
    req.authUser = {
      id: String(user._id),
      username: user.username,
      email: user.email,
    };
    next();
  } catch (err) {
    if (err instanceof Error && err.name === "JsonWebTokenError") {
      next(httpError(401, "凭证无效"));
      return;
    }
    if (err instanceof Error && err.name === "TokenExpiredError") {
      next(httpError(401, "凭证已过期"));
      return;
    }
    next(err);
  }
}
