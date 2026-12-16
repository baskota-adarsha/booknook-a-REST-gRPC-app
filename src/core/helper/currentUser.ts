import * as grpc from "@grpc/grpc-js";
import { Role } from "../../shared/types";

export function currentUser(
  call: grpc.ServerUnaryCall<unknown, unknown>,
): { id: number; role: Role } | null {
  const id = call.metadata.get("x-user-id")[0];
  const role = call.metadata.get("x-user-role")[0];
  if (id === undefined || role === undefined) return null;
  return { id: Number(id), role: String(role) as Role };
}
