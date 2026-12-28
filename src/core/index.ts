import * as grpc from "@grpc/grpc-js";
import { booknook } from "../shared/proto";
import { bookHandlers } from "./services/book.service";
import { config } from "./config";
import { seedAdmin } from "./seed";
import { authHandlers } from "./services/auth.service";
async function main(): Promise<void> {
  await seedAdmin();
  const server = new grpc.Server();
  server.addService(booknook.AuthService.service, authHandlers);

  server.addService(booknook.BookService.service, bookHandlers);
  server.bindAsync(
    `0.0.0.0:${config.grpcPort}`,
    grpc.ServerCredentials.createInsecure(),
    (err, port) => {
      if (err) {
        console.error("[core] could not start", err.message);
        process.exit(1);
      }
      console.log(`[core] gRPC server running on port ${port} `);
    },
  );
}
main().catch((err) => {
  console.log("[core] failed to start:", err);
  process.exit(1);
});
