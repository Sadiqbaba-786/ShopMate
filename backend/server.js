// server.js
import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
import authRouter from "./routes/authroute.js";
import productRoutes from './routes/productRoute.js';
import PaymentRoutes from './routes/paymentRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();

// Middleware
dotenv.config();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/orders", orderRoutes); 
app.use("/payment", PaymentRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("E-Commerce API is running...");
});

// Server Listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  connectDB();
});
