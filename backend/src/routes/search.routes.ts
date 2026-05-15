import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q : "";
  res.json({ ok: true, query: q, items: [], message: "搜索占位：后续对接全文索引与筛选。" });
});

export default router;
