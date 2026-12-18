import "dotenv/config";

export const config = {
  port: Number(process.env.GATEWAY_PORT ?? 4000),
  coreAddress: process.env.CORE_ADDRESS ?? "localhost:50051",
};
