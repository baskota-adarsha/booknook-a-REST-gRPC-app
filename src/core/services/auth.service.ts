import * as grpc from "@grpc/grpc-js";
import {
  RegisterRequest,
  User,
  LoginReply,
  LoginRequest,
} from "../../shared/types";
import { fail } from "../helper/grpcError";
import { addUser, findUserByEmail } from "../store/users";
import bcrypt from "bcryptjs";
import { config } from "../config";
import jwt from "jsonwebtoken";
export const authHandlers: grpc.UntypedServiceImplementation = {
  Register: async (
    call: grpc.ServerUnaryCall<RegisterRequest, User>,
    callback: grpc.sendUnaryData<User>,
  ) => {
    const email = call.request.email.trim().toLowerCase();

    const { password } = call.request;

    if (!email.includes("@") || password.length < 6) {
      fail(
        callback,
        grpc.status.INVALID_ARGUMENT,
        "A valid email and a password of 6+ characters are required",
      );

      return;
    }
    if (findUserByEmail(email)) {
      fail(callback, grpc.status.ALREADY_EXISTS, "Email already used");
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = addUser(email, passwordHash, "USER");
    callback(null, { id: user.id, email: user.email, role: user.role });
  },
  Login: async (
    call: grpc.ServerUnaryCall<LoginRequest, LoginReply>,
    callback: grpc.sendUnaryData<LoginReply>,
  ) => {
    const email = call.request.email.trim().toLowerCase();
    const user = findUserByEmail(email);
    // same message for "no such user" and "wrong password"
    if (
      !user ||
      !(await bcrypt.compare(call.request.password, user.passwordHash))
    ) {
      fail(callback, grpc.status.UNAUTHENTICATED, "Invalid email or password");
      return;
    }
    const token = jwt.sign({}, config.jwtSecret, {
      subject: String(user.id),
      expiresIn: "1d",
    });
    callback(null, { token });
  },
};
