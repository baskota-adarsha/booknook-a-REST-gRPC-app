import type { Role } from "../../shared/types";
export interface UserRecord {
  id: number;
  email: string;
  passwordHash: string;
  role: Role;
}
const users: UserRecord[] = [];
let nextId = 1;

export const findUserByEmail = (email: string): UserRecord | undefined => {
  return users.find((u) => u.email === email);
};
export const findUserById = (id: number): UserRecord | undefined => {
  return users.find((u) => u.id === id);
};
export const allUsers = (): UserRecord[] => [...users];
export function addUser(
  email: string,
  passwordHash: string,
  role: Role,
): UserRecord {
  const user: UserRecord = { id: nextId++, email, passwordHash, role };
  users.push(user);
  return user;
}
