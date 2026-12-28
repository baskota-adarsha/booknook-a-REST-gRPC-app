import { Router } from "express";
import { authApi } from "../grpc";
import { buildMetadata } from "../helpers/metadata";

const router = Router();
router.post("/register", async (req, res) => {
  const { email, password } = req.body ?? {};

  const user = await authApi.register(
    {
      email: String(email ?? ""),
      password: String(password ?? ""),
    },
    buildMetadata(req, res),
  );
  res.status(201).json(user);
});
router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};

  const reply = await authApi.login(
    {
      email: String(email ?? ""),
      password: String(password ?? ""),
    },
    buildMetadata(req, res),
  );
  res.json(reply);
});

export default router;
