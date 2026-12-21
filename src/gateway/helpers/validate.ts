import { BookStatus } from "../../shared/types";
import { HttpError } from "../error";

const STATUSES = ["WANT_TO_READ", "READING", "FINISHED"];

export function readId(value: unknown): number {
  const id = Number(value);

  if (!Number.isInteger(id) || id < 1) {
    throw new HttpError(400, "id must be positive number");
  }
  return id;
}

export function readStatus(value: unknown): BookStatus {
  if (value === undefined || value === null || value === "") {
    return "STATUS_UNSPECIFIED";
  }

  if (typeof value === "string" && STATUSES.includes(value)) {
    return value as BookStatus;
  }
  throw new HttpError(400, "status must be WANT_TO_READ, READING or FINISHED");
}
