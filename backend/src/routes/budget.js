import express from "express";
import { Budget } from "../models/Budget.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const now = new Date();
  const month = Number(req.query.month) || now.getMonth() + 1;
  const year = Number(req.query.year) || now.getFullYear();
  const budget = await Budget.findOne({ user: req.session.userId, month, year });
  res.json({ budget });
});

router.post("/", async (req, res) => {
  const { month, year, amount } = req.body;
  if (!month || !year || amount === undefined) {
    return res.status(400).json({ message: "month, year, and amount are required" });
  }
  const payload = { user: req.session.userId, month, year, amount };
  const budget = await Budget.findOneAndUpdate(
    { user: req.session.userId, month, year },
    payload,
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  res.status(201).json({ budget });
});

export default router;

