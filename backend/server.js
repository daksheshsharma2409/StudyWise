import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import cookieParser from "cookie-parser";
import resourceRoutes from "./routes/resources.js";
import subjectRoutes from "./routes/subjects.js";
import userRoutes from "./routes/users.js";
import cors from "cors";
import { prisma } from "./db.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin: ["http://localhost:3000", "https://study-wise-lake.vercel.app"],
        credentials: true,
    }),
);

app.use("/api/resources", resourceRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.get("/health", async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.status(200).json({ status: "ok", database: "connected" });
    } catch (err) {
        console.error("Health check DB failure:", err);
        res.status(503).json({ status: "degraded", database: "unreachable" });
    }
});

const PORT = process.env.PORT || 8000;
app.listen(PORT);
