import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js"; // Nhớ đuôi .js
import userRoutes from "./routes/userRoutes.js"; // Nhớ đuôi .js
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger.js";
import cors from "cors";

// Load biến môi trường
dotenv.config();

const app = express();

const allowedOrigins = [
  "https://react-js-connect-node-js-begin.vercel.app/",
  "https://admin.app.com",
  "http://localhost:3000",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
// Middleware quan trọng: Giúp Express hiểu được dữ liệu JSON
// Nếu thiếu dòng này, req.body sẽ bị undefined
app.use(express.json());

// Kết nối Database
connectDB();

// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Route gốc
// Mọi request bắt đầu bằng /api/users sẽ đi vào userRoutes
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
  console.log(`🚀 Swagger UI đang chạy tại http://localhost:${PORT}/api-docs`);
});
