import * as grpc from "@grpc/grpc-js";

export function fail(
  callback: grpc.sendUnaryData<never>,
  code: grpc.status,
  message: string,
): void {
  callback({ code, details: message });
}
