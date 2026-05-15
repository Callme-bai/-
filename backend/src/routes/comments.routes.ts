import { Router } from "express";

const router = Router();

router.get("/for-product/:productId", (_req, res) => {
  res.json({ ok: true, items: [], message: "评论列表占位。" });
});

export default router;
