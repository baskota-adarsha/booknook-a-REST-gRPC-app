import * as grpc from "@grpc/grpc-js";
import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../error";
const HTTP_FOR: Partial<Record<number, number>> = {
  [grpc.status.INVALID_ARGUMENT]: 400,
  [grpc.status.UNAUTHENTICATED]: 401,
  [grpc.status.PERMISSION_DENIED]: 403,
  [grpc.status.NOT_FOUND]: 404,
  [grpc.status.ALREADY_EXISTS]: 409,
  [grpc.status.DEADLINE_EXCEEDED]: 504,
  [grpc.status.UNAVAILABLE]: 503,
};

const isGrpcError = (err: unknown) =>
  typeof err === "object" &&
  err !== null &&
  "code" in err &&
  typeof err.code === "number" &&
  "details" in err;

export const NotFound = (_req: Request, res: Response): void => {
  res.status(404).json({ message: "Route not found" });
};

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ message: err.message });
    return;
  }

  if (isGrpcError(err)) {
    const status = HTTP_FOR[err.code] ?? 500;

    if (status === 503 || status === 504) {
      res
        .status(status)
        .json({ message: "The core service is not available right now" });
      return;
    }
    if (status === 500) {
      console.error("[gateway] unexpected gRPC error:", err.code, err.details);
      res.status(500).json({ message: "Something went wrong" });
      return;
    }

    res.status(status).json({ message: err.details });
    return;
  }

  console.error("[gateway] unexpected error:", err);
  res.status(500).json({ message: "Something went wrong" });
};
