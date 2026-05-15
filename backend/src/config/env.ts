import "dotenv/config";

const mongoUriRaw = process.env.MONGODB_URI?.trim();
if (!mongoUriRaw) {
  throw new Error(
    "未读取到 MONGODB_URI。请在 backend 根目录的 .env 中配置，或使用 .env.example 为模板。",
  );
}

const port = Number(process.env.PORT) || 4000;
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:3000";
const jwtSecret = process.env.JWT_SECRET ?? "dev-only-change-me";
const jwtExpiresIn = process.env.JWT_EXPIRES_IN ?? "7d";
/** Atlas 连接串写成 `...host:27017/?` 时路径为空，Mongoose 会连到默认库；显式指定更稳妥 */
const mongoDefaultDb = (process.env.MONGODB_DB ?? "campus_market").trim();

export const env = {
  port,
  mongoUri: mongoUriRaw,
  mongoDefaultDb,
  corsOrigin,
  jwtSecret,
  jwtExpiresIn,
};
