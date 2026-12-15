export type Role = "ROLE_UNSPECIFIED" | "USER" | "ADMIN";

export type BookStatus =
  | "STATUS_UNSPECIFIED"
  | "WANT_TO_READ"
  | "READING"
  | "FINISHED";

export interface User {
  id: number;
  email: string;
  role: Role;
}
export interface UserList {
  users: User[];
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}
export interface LoginReply {
  token: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  status: BookStatus;
  createdBy: number;
  createdAt: string;
}

export interface BookId {
  id: number;
}

export interface BookList {
  books: Book[];
}
export interface ListBooksRequest {
  status: BookStatus;
}
export interface CreateBookRequest {
  title: string;
  author: string;
  status: BookStatus;
}
export interface UpdateBookRequest {
  id: number;
  title: string;
  author: string;
  status: BookStatus;
}
export type Empty = Record<string, never>;
