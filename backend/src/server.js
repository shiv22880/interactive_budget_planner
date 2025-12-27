import express from "express";
import session from "express-session";
import MongoStore from "connect-mongo";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import budgetRoutes from "./routes/budget.js";
import expenseRoutes from "./routes/expense.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";
const NODE_ENV = process.env.NODE_ENV || "development";

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan("dev"));

const sessionOptions = {
  secret: process.env.SESSION_SECRET || "changeme",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: NODE_ENV === "production",
    sameSite: NODE_ENV === "production" ? "none" : "lax",
    maxAge: 1000 * 60 * 60 * 24 * 7,
  },
};

app.get("/", (_, res) => res.send("Budget Planner API running"));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

const start = async () => {
  try {
    // Require MONGO_URI for startup; server must start only after MongoDB connected
    if (!process.env.MONGO_URI) {
      console.error("✗ MONGO_URI is not set. Please set it in backend/.env to mongodb://127.0.0.1:27017/<db_name>");
      process.exit(1);
    }

    await connectDB(process.env.MONGO_URI);

    // initialize session store after DB is connected
    sessionOptions.store = MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      ttl: 60 * 60 * 24 * 7,
    });

    app.use(session(sessionOptions));

    // register routes after session middleware
    app.use("/api/auth", authRoutes);
    app.use("/api/budget", budgetRoutes);
    app.use("/api/expense", expenseRoutes);

    app.listen(PORT, () => {
      console.log(`✓ Server listening on port ${PORT}`);
      console.log(`✓ CORS enabled for ${CLIENT_URL}`);
    });
  } catch (error) {
    console.error("✗ Failed to start server:", error.message);
    process.exit(1);
  }
};

start();

