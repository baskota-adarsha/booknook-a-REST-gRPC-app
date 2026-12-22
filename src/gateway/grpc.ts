import * as grpc from "@grpc/grpc-js";
import { booknook } from "../shared/proto";
import { config } from "./config";
import { resolve } from "node:dns";
import { register } from "node:module";
import {
  UpdateBookRequest,
  Book,
  BookId,
  LoginRequest,
  RegisterRequest,
  User,
  LoginReply,
  Empty,
  UserList,
  ListBooksRequest,
  BookList,
  CreateBookRequest,
} from "../shared/types";
const credentials = grpc.credentials.createInsecure();

const authClient = new booknook.AuthService(config.coreAddress, credentials);
const userClient = new booknook.UserService(config.coreAddress, credentials);
const bookClient = new booknook.BookService(config.coreAddress, credentials);

type UnaryMethod<Req, Res> = (
  request: Req,
  metadata: grpc.Metadata,
  options: grpc.CallOptions,
  callback: (err: grpc.ServiceError | null, response?: Res) => void,
) => void;

const DEADLINE_MS = 3000;

function rpc<Res>(
  client: grpc.Client,
  method: string,
  request: Object,
  metadata: grpc.Metadata,
): Promise<Res> {
  return new Promise((resolve, reject) => {
    const call = (
      client as unknown as Record<string, UnaryMethod<object, Res>>
    )[method];

    const deadline = Date.now() + DEADLINE_MS;

    call.call(client, request, metadata, { deadline }, (err, response) => {
      if (err) {
        reject(err);
      } else resolve(response as Res);
    });
  });
}

type Md = grpc.Metadata;
export const authApi = {
  register: (req: RegisterRequest, md: Md) =>
    rpc<User>(authClient, "Register", req, md),
  login: (req: LoginRequest, md: Md) =>
    rpc<LoginReply>(authClient, "Login", req, md),
};

export const userApi = {
  me: (md: Md) => rpc<User>(userClient, "Me", {} as Empty, md),
  list: (md: Md) => rpc<UserList>(userClient, "ListUsers", {} as Empty, md),
};

export const bookApi = {
  list: (req: ListBooksRequest, md: Md) =>
    rpc<BookList>(bookClient, "ListBooks", req, md),
  get: (req: BookId, md: Md) => rpc<Book>(bookClient, "GetBook", req, md),
  create: (req: CreateBookRequest, md: Md) =>
    rpc<Book>(bookClient, "CreateBook", req, md),
  update: (req: UpdateBookRequest, md: Md) =>
    rpc<Book>(bookClient, "UpdateBook", req, md),
  remove: (req: BookId, md: Md) =>
    rpc<Empty>(bookClient, "DeleteBook", req, md),
};
