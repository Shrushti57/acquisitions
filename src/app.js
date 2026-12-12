import express from "express";
import logger from "#config/logger.js";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "#routes/user.routes.js";
import securityMiddleware from "#middleware/security.middleware.js";

const app = express();

// Basic middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// HTTP request logging
app.use(
    morgan("combined", {
        stream: {
            write: (message) => logger.info(message.trim())
        }
    })
);

// Public routes (no Arcjet rate limiting)
app.get("/", (req, res) => {
    logger.info("Hello from Acquisition!");
    res.status(200).send("Hello From Acquisitions");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Apply security to API routes
app.use("/api", securityMiddleware);

app.get("/api", (req, res) => {
    res.status(200).json({
        message: "Acquisitions API is running!"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found'});
});

export default app;
