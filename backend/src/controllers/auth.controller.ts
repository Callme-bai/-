import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { UserModel } from "../models/User.model.js";
import { signAccessToken } from "../utils/jwt.js";
import { httpError } from "../utils/httpError.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function publicUser(user: { _id: unknown; username: string; email: string }) {
  return {
    id: String(user._id),
    username: user.username,
    email: user.email,
  };
}

export async function register(req: Request, res: Response): Promise<void> {
  const { username, email, password, confirmPassword } = req.body as Record<string, unknown>;

  if (typeof username !== "string" || typeof email !== "string") {
    throw httpError(400, "用户名与邮箱为必填项");
  }
  if (typeof password !== "string" || typeof confirmPassword !== "string") {
    throw httpError(400, "密码与确认密码为必填项");
  }
  if (password !== confirmPassword) {
    throw httpError(400, "两次输入的密码不一致");
  }
  if (password.length < 8) {
    throw httpError(400, "密码长度至少 8 位");
  }
  const u = username.trim();
  if (u.length < 2 || u.length > 32) {
    throw httpError(400, "用户名长度需在 2–32 个字符之间");
  }
  const e = email.trim().toLowerCase();
  if (!EMAIL_RE.test(e)) {
    throw httpError(400, "邮箱格式不正确");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const created = await UserModel.create({
      username: u,
      email: e,
      passwordHash,
    });
    const token = signAccessToken(String(created._id));
    res.status(201).json({
      ok: true,
      token,
      user: publicUser(created),
    });
  } catch (err: unknown) {
    if (typeof err === "object" && err !== null && "code" in err && (err as { code?: number }).code === 11000) {
      const kv = (err as { keyValue?: Record<string, unknown> }).keyValue;
      if (kv && Object.prototype.hasOwnProperty.call(kv, "email")) {
        throw httpError(409, "该邮箱已被注册");
      }
      if (kv && Object.prototype.hasOwnProperty.call(kv, "username")) {
        throw httpError(409, "该用户名已被占用");
      }
      throw httpError(409, "注册信息冲突");
    }
    throw err;
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body as Record<string, unknown>;
  if (typeof email !== "string" || typeof password !== "string") {
    throw httpError(400, "邮箱与密码为必填项");
  }
  const e = email.trim().toLowerCase();
  const user = await UserModel.findOne({ email: e }).select("+passwordHash");
  if (!user) {
    throw httpError(401, "邮箱或密码错误");
  }
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    throw httpError(401, "邮箱或密码错误");
  }
  const token = signAccessToken(String(user._id));
  res.json({
    ok: true,
    token,
    user: publicUser(user),
  });
}

export async function me(req: Request, res: Response): Promise<void> {
  if (!req.authUser) {
    throw httpError(401, "未登录");
  }
  res.json({
    ok: true,
    user: req.authUser,
  });
}
