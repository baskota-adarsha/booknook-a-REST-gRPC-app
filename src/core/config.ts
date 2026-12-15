import "dotenv/config";
export const config = {
  grpcPort: Number(process.env.GRPC_PORT ?? 50051),
  jwtSecret: process.env.JWT_SECRET ?? "change-me",
  adminEmail: process.env.ADMIN_EMAIL ?? "admin@booknook.com",
  adminPassword: process.env.ADMIN_PASSWORD ?? "admin123",
};
