import { Router } from "express";
import { bookApi } from "../grpc";
import { readId, readStatus } from "../helpers/validate";
import { buildMetadata } from "../helpers/metadata";

const router = Router();
router.get("/", async (req, res) => {
  const { books } = await bookApi.list(
    { status: readStatus(req.query.status) },
    buildMetadata(req, res),
  );
  res.json(books);
});
router.get("/:id", async (req, res) => {
  const book = bookApi.get(
    { id: readId(req.params.id) },
    buildMetadata(req, res),
  );
  res.json(book);
});
router.post("/", async (req, res) => {
  const { title, author, status } = req.body ?? {};
  const book = await bookApi.create(
    {
      title: String(title ?? ""),
      author: String(author ?? ""),
      status: readStatus(status),
    },
    buildMetadata(req, res),
  );

  res.status(201).json(book);
});

router.put("/:id", async (req, res) => {
  const { title, author, status } = req.body ?? {};
  const book = await bookApi.update(
    {
      id: readId(req.params.id),
      title: String(title ?? ""),
      author: String(author ?? ""),
      status: readStatus(status),
    },
    buildMetadata(req, res),
  );
  res.json(book);
});

router.delete("/:id", async (req, res) => {
  await bookApi.remove({ id: readId(req.params.id) }, buildMetadata(req, res));
  res.status(204).send();
});
export default router;
