import type { NextFunction, Request, Response } from "express";
import { randomUUID } from "node:crypto";
export const requestId = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const id = randomUUID().slice(0, 8);

  const startedAt = Date.now();

  res.locals.requestId = id;
  res.setHeader("X-Request-Id", id);
  res.on("finish", () => {
    const ms = Date.now() - startedAt;
    console.log(
      `[gateway] ${id} ${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`,
    );
  });
};
