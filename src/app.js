import express from "express";
import cors from "cors";
import multer from "multer";
import serviceRouter from "./routes/serviceRoutes.js";
import authRouter from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";
import bookingRouter from "./routes/bookingRoutes.js";
import connectDB from "./config/db.js";

const app = express();

app.set("trust proxy", 1);

app.use(
  cors({
    origin: ["http://localhost:5173", "https://repair-mate-jsws.vercel.app"],
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "RepairMate API is running",
  });
});

// Ensure MongoDB is connected in serverless environments (e.g. Vercel) where src/index.js is not executed
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database connection failed:", error.message);
    res.status(503).json({
      success: false,
      message: "Database connection failed. Please try again shortly.",
    });
  }
});

app.use("/api", serviceRouter);
app.use("/auth", authRouter);
app.use("/api", bookingRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handler for malformed JSON, Multer upload errors, etc.
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const status = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "File size exceeds 5MB limit"
        : err.message;
    return res.status(status).json({ success: false, message });
  }

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload",
    });
  }

  const statusCode = err.statusCode || err.status || 500;
  return res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

export default app;
