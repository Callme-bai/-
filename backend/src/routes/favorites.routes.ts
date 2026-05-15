import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ ok: true, items: [], message: "收藏列表占位。" });
});

export default router;
