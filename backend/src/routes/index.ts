import { Router } from "express";
import authRoutes from "./auth.routes.js";
import chatRoutes from "./chat.routes.js";
import commentsRoutes from "./comments.routes.js";
import favoritesRoutes from "./favorites.routes.js";
import healthRoutes from "./health.routes.js";
import productsRoutes from "./products.routes.js";
import searchRoutes from "./search.routes.js";

const api = Router();

api.use("/", healthRoutes);
api.use("/auth", authRoutes);
api.use("/products", productsRoutes);
api.use("/favorites", favoritesRoutes);
api.use("/search", searchRoutes);
api.use("/comments", commentsRoutes);
api.use("/chat", chatRoutes);

export default api;
