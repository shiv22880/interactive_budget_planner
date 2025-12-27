import express from "express";
import { User } from "../models/User.js";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

// In-memory fallback store for development when MongoDB is not connected
const inMemoryUsers = new Map(); // key: email -> { id, name, email, password }

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    let { name, email, password } = req.body;
    name = (name || "").trim();
    email = (email || "").trim().toLowerCase();
    password = password || "";

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email address" });
    }
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already registered" });
    // If mongoose not connected, use in-memory fallback
    const dbConnected = mongoose.connection && mongoose.connection.readyState === 1;
    if (!dbConnected) {
      if (inMemoryUsers.has(email)) return res.status(400).json({ message: "Email already registered" });
      const hashed = await bcrypt.hash(password, 10);
      const id = Date.now().toString();
      const user = { id, name, email, password: hashed };
      inMemoryUsers.set(email, user);
      if (req.session) req.session.userId = id;
      return res.status(201).json({ user: { id, name, email } });
    }

    const user = await User.create({ name, email, password });

    // attach session if available
    if (req.session) {
      req.session.userId = user._id.toString();
    }

    res.status(201).json({ user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error("Register error:", err);
    // Mongoose validation errors
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message).join(", ");
      return res.status(400).json({ message: messages });
    }
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const dbConnected = mongoose.connection && mongoose.connection.readyState === 1;
    if (!dbConnected) {
      const user = inMemoryUsers.get(email);
      if (!user) return res.status(400).json({ message: "Invalid credentials" });
      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(400).json({ message: "Invalid credentials" });
      if (req.session) req.session.userId = user.id;
      return res.json({ user: { id: user.id, name: user.name, email: user.email } });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });
    req.session.userId = user._id.toString();
    res.json({ user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({ message: "Logged out" });
  });
});

router.get("/me", async (req, res) => {
  if (!req.session?.userId) return res.status(401).json({ message: "Unauthorized" });
  const dbConnected = mongoose.connection && mongoose.connection.readyState === 1;
  if (!dbConnected) {
    // lookup in-memory user by id
    const id = req.session.userId;
    const user = Array.from(inMemoryUsers.values()).find((u) => u.id === id);
    if (!user) return res.status(401).json({ message: "Unauthorized" });
    return res.json({ user: { id: user.id, name: user.name, email: user.email } });
  }

  const user = await User.findById(req.session.userId).select("name email");
  if (!user) return res.status(401).json({ message: "Unauthorized" });
  res.json({ user: { id: user._id, name: user.name, email: user.email } });
});

export default router;

