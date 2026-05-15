import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.status(501).json({
    ok: false,
    code: "CHAT_NOT_IMPLEMENTED",
    message: "聊天系统预留：后续可接入 WebSocket / 第三方 IM / 站内信。",
  });
});

export default router;
