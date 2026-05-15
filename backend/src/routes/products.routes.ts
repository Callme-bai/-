import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ ok: true, items: [], message: "商品列表占位。" });
});

export default router;
