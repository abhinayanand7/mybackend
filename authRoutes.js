import express from "express";
import jwt from "jsonwebtoken";
import { body } from "express-validator";
import { validator } from "../middlewares/validator.js";

const router = express.Router();
const SECRET = "supersecret";

// Register/Login route (demo only)
router.post(
  "/register",
  validator([
    body("username").isLength({ min: 3 }).withMessage("Username too short"),
    body("password").isLength({ min: 5 }).withMessage("Password too short")
  ]),
  (req, res) => {
    const { username } = req.body;
    const token = jwt.sign({ username }, SECRET, { expiresIn: "1h" });
    res.json({ token });
  }
);

export default router;
