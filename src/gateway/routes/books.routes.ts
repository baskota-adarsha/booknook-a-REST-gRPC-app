import { Router } from "express";
import { bookApi } from "../grpc";
import { readStatus } from "../helpers/validate";
import { buildMetadata } from "../helpers/metadata";

const router = Router();
router.get("/", async (req, res) => {
  const { books } = await bookApi.list(
    { status: readStatus(req.query.status) },
    buildMetadata(req, res),
  );
  res.json(books);
});
router.get("/:id", async);
