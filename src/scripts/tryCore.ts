import * as grpc from "@grpc/grpc-js";
import { booknook } from "../shared/proto";
import type { Book, BookList } from "../shared/types";

const client = new booknook.BookService(
  "localhost:50051",
  grpc.credentials.createInsecure(),
);

function call<Res>(method: string, request: object): Promise<Res> {
  return new Promise((resolve, reject) => {
    const fn = (
      client as unknown as Record<string, (...args: unknown[]) => void>
    )[method];
    fn.call(client, request, (err: grpc.ServiceError | null, res: Res) =>
      err ? reject(err) : resolve(res),
    );
  });
}

async function main(): Promise<void> {
  const created = await call<Book>("CreateBook", {
    title: "Dune",
    author: "Frank Herbert",
    status: "READING",
  });
  console.log("created:", created);

  const all = await call<BookList>("ListBooks", {
    status: "STATUS_UNSPECIFIED",
  });
  console.log("all books:", all.books.length);

  try {
    await call("GetBook", { id: 999 });
  } catch (err) {
    const e = err as grpc.ServiceError;
    console.log("expected error:", grpc.status[e.code], "-", e.details);
  }
  process.exit(0);
}

main().catch((err) => {
  console.error("failed:", err);
  process.exit(1);
});
