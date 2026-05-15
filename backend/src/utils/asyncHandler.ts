import type { Request, RequestHandler, Response } from "express";

export function asyncHandler(
  fn: (req: Request, res: Response) => Promise<void>,
): RequestHandler {
  return (req, res, next) => {
    void Promise.resolve(fn(req, res)).catch(next);
  };
}
