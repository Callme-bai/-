import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";
import { env } from "../config/env.js";

export function signAccessToken(userId: string): string {
  const options: SignOptions = {
    expiresIn: env.jwtExpiresIn as SignOptions["expiresIn"],
  };
  return jwt.sign({ sub: userId }, env.jwtSecret, options);
}

export function verifyAccessToken(token: string): { sub: string } {
  return jwt.verify(token, env.jwtSecret) as { sub: string };
}
