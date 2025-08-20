import express from "express";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

router.get("/profile", auth, (req, res) => {
  res.json({ message: `Hello ${req.user.username}` });
});

export default router;
