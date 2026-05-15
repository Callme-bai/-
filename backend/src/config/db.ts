import mongoose from "mongoose";
import { env } from "./env.js";

/**
 * 规范化连接串，避免常见粘贴错误导致连接失败。
 */
function normalizeMongoUri(raw: string, defaultDb: string): string {
  let uri = raw.trim();
  // 去掉 UTF-8 BOM（从某些编辑器复制进 .env 时会出现）
  if (uri.charCodeAt(0) === 0xfeff) {
    uri = uri.slice(1).trim();
  }
  // 去掉整串末尾多余逗号（例如 ...appName=Callmebai,）
  uri = uri.replace(/,\s*$/u, "");
  // 去掉 ? 前误写的逗号（例如 ...,27017,/?）
  uri = uri.replace(/,\s*\?/u, "?");

  const q = uri.indexOf("?");
  const base = q === -1 ? uri : uri.slice(0, q);
  const query = q === -1 ? "" : uri.slice(q);

  // mongodb://user:pass@h1:27017,h2:27017/?opts → 路径为空，补上默认库名
  if (base.endsWith("/")) {
    const withoutTrailingSlash = base.slice(0, -1);
    const afterAt = withoutTrailingSlash.split("@")[1] ?? "";
    const hasDbPath = afterAt.includes("/");
    if (!hasDbPath) {
      return `${withoutTrailingSlash}/${defaultDb}${query}`;
    }
    return `${withoutTrailingSlash}${query}`;
  }

  return `${base}${query}`;
}

/**
 * Atlas 的 `mongodb+srv://` 会走 DNS SRV；网络受限时可改用标准 `mongodb://` 串。
 */
export async function connectDb(): Promise<void> {
  mongoose.set("strictQuery", true);

  const uri = normalizeMongoUri(env.mongoUri, env.mongoDefaultDb);
  if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
    throw new Error("MONGODB_URI 必须以 mongodb:// 或 mongodb+srv:// 开头");
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 20_000,
      connectTimeoutMS: 20_000,
      // 部分 Windows / 网络环境下 IPv6 异常，强制 IPv4 可提高 Atlas 连通率
      family: 4,
    });
  } catch (err) {
    const hint =
      "请检查：1) .env 中 URI 末尾是否有多余逗号；2) Atlas Network Access 是否已加入本机 IP 或 0.0.0.0/0；3) 用户名密码与 replicaSet 是否与控制台一致；4) 密码含特殊字符需 URL 编码。";
    if (err instanceof Error) {
      throw new Error(`${err.message}\n${hint}`);
    }
    throw err;
  }
}

export async function disconnectDb(): Promise<void> {
  await mongoose.disconnect();
}
