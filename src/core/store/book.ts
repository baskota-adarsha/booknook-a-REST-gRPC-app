import type { Book, BookStatus } from "../../shared/types";

const books: Book[] = [];
let nextId = 1;

export function listBooks(status: BookStatus) {
  if (status === "STATUS_UNSPECIFIED") return [...books];
  return books.filter((b) => b.status === status);
}

export const findBook = (id: number): Book | undefined => {
  return books.find((b) => b.id === id);
};
export function addBook(data: Omit<Book, "id" | "createdAt">): Book {
  const book: Book = {
    ...data,
    id: nextId + 1,
    createdAt: new Date().toISOString(),
  };

  books.push(book);
  return book;
}

export function removeBook(id: number): boolean {
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) return false;
  books.splice(index, 1);
  return true;
}
