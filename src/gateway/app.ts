import express from "express";
import { requestId } from "./midlewares/requestId";
import bookRoutes from "./routes/books.routes";
import { errorHandler, NotFound } from "./midlewares/errorHandler";
const app = express();
app.use(express.json());
app.use(requestId);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});
app.use("/books", bookRoutes);
app.use(NotFound);
app.use(errorHandler);
export default app;
