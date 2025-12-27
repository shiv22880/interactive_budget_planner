import express from "express";
import { Expense } from "../models/Expense.js";
import { Budget } from "../models/Budget.js";
import { requireAuth } from "../middleware/auth.js";
import { buildSuggestions } from "../utils/suggestions.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const { month, year } = req.query;
  const match = { user: req.session.userId };
  if (month && year) {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59, 999);
    match.date = { $gte: start, $lte: end };
  }
  const expenses = await Expense.find(match).sort({ date: -1 });

  let budgetAmount = 0;
  if (month && year) {
    const budget = await Budget.findOne({ user: req.session.userId, month, year });
    budgetAmount = budget?.amount || 0;
  }

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const categoryTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});
  const suggestions = buildSuggestions({ totalExpenses, budgetAmount, categoryTotals });

  res.json({ expenses, totalExpenses, budgetAmount, categoryTotals, suggestions });
});

router.post("/", async (req, res) => {
  const { title, amount, category, date } = req.body;
  if (!title || amount === undefined) {
    return res.status(400).json({ message: "title and amount are required" });
  }
  const expense = await Expense.create({
    user: req.session.userId,
    title,
    amount,
    category: category || "Other",
    date: date ? new Date(date) : new Date(),
  });
  res.status(201).json({ expense });
});

router.delete("/:id", async (req, res) => {
  await Expense.deleteOne({ _id: req.params.id, user: req.session.userId });
  res.json({ message: "Deleted" });
});

export default router;

