import mongoose from "mongoose";

export const connectDB = async (mongoUri) => {
  if (!mongoUri) {
    throw new Error("MONGO_URI is required to connect to MongoDB");
  }
  try {
    await mongoose.connect(mongoUri);
    console.log("✅ MongoDB connected");

    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB connection error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("⚠️  MongoDB disconnected");
    });
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message || err);
    throw err;
  }
};

