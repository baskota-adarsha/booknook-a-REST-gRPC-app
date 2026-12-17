import * as grpc from "@grpc/grpc-js";
import type {
  Book,
  BookId,
  BookList,
  CreateBookRequest,
  ListBooksRequest,
  UpdateBookRequest,
  Empty,
} from "../../shared/types";
import { fail } from "../helper/grpcError";
import { addBook, findBook, listBooks, removeBook } from "../store/book";
import { currentUser } from "../helper/currentUser";

export const bookHandlers: grpc.UntypedServiceImplementation = {
  CreateBook: (
    call: grpc.ServerUnaryCall<CreateBookRequest, Book>,
    callback: grpc.sendUnaryData<Book>,
  ) => {
    const { title, author, status } = call.request;
    if (!title.trim() || !author.trim()) {
      fail(
        callback,
        grpc.status.INVALID_ARGUMENT,
        "title and author are required",
      );
      return;
    }
    const book = addBook({
      title: title.trim(),
      author: author.trim(),

      status: status === "STATUS_UNSPECIFIED" ? "WANT_TO_READ" : status,
      createdBy: currentUser(call)?.id ?? 0,
    });
    callback(null, book);
  },

  GetBook: (
    call: grpc.ServerUnaryCall<BookId, Book>,
    callback: grpc.sendUnaryData<Book>,
  ) => {
    const book = findBook(call.request.id);
    if (!book) {
      fail(callback, grpc.status.NOT_FOUND, "Book not found");
      return;
    }

    callback(null, book);
  },
  ListBooks: (
    call: grpc.ServerUnaryCall<ListBooksRequest, BookList>,
    callback: grpc.sendUnaryData<BookList>,
  ) => {
    callback(null, { books: listBooks(call.request.status) });
  },

  UpdateBook: (
    call: grpc.ServerUnaryCall<UpdateBookRequest, Book>,
    callback: grpc.sendUnaryData<Book>,
  ) => {
    const { id, title, author, status } = call.request;

    const book = findBook(id);
    if (!book) {
      fail(callback, grpc.status.NOT_FOUND, "Book not found");
      return;
    }
    if (!title.trim() || !author.trim()) {
      fail(
        callback,
        grpc.status.INVALID_ARGUMENT,
        "title and author are required",
      );
      return;
    }
    book.title = title.trim();
    book.author = author.trim();
    if (status !== "STATUS_UNSPECIFIED") book.status = status;
    callback(null, book);
  },

  DeleteBook: (
    call: grpc.ServerUnaryCall<BookId, Empty>,
    callback: grpc.sendUnaryData<Empty>,
  ) => {
    if (!removeBook(call.request.id)) {
      fail(callback, grpc.status.NOT_FOUND, "Book not found");
      return;
    }
    callback(null, {});
  },
};
