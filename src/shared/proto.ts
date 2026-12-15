import path from "path";
import * as protoLoader from "@grpc/proto-loader";
import * as grpc from "@grpc/grpc-js";
const PROTO_PATH = path.join(__dirname, "../../proto/booknook.proto");

const definition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: Number,
  enums: String,
  defaults: true,
  oneofs: true,
});

interface BookNookPackage {
  AuthService: grpc.ServiceClientConstructor;
  UserService: grpc.ServiceClientConstructor;
  BookService: grpc.ServiceClientConstructor;
}

const loaded = grpc.loadPackageDefinition(definition) as unknown as {
  booknook: BookNookPackage;
};

export const booknook = loaded.booknook;
