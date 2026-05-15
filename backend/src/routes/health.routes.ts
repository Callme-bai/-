import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    ok: true,
    name: "campus-market-api",
    version: "0.1.0",
    modules: ["auth", "products", "favorites", "search", "comments", "chat(reserved)"],
  });
});

export default router;
