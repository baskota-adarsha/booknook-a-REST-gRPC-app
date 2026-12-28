import { config } from "./config";
import { addUser, findUserByEmail } from "./store/users";
import bcrypt from "bcryptjs";
export async function seedAdmin(): Promise<void> {
  if (findUserByEmail(config.adminEmail)) return;
  const passwordHash = await bcrypt.hash(config.adminPassword, 10);
  addUser(config.adminEmail, passwordHash, "ADMIN");
  console.log(`[core] admin account ready: ${config.adminEmail}`);
}
