import * as grpc from "@grpc/grpc-js";
import type { Request, Response } from "express";
export function buildMetadata(req: Request, res: Response): grpc.Metadata {
  const metadata = new grpc.Metadata();
  const token = req.headers.authorization;
  if (token) metadata.set("authorization", token);
  metadata.set("x-request-id", String(res.locals.requestId));
  return metadata;
}
