import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { env, validateAIConfig } from "./config/env";
import router from "./routes";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";

// Validate AI config on startup
try {
  validateAIConfig();
} catch (err) {
  console.error("❌ Configuration error:", err instanceof Error ? err.message : err);
  process.exit(1);
}

const app = express();

// Security
app.use(helmet());

// CORS
app.use(
  cors({
    origin: env.CLIENT_URL,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(env.RATE_LIMIT_WINDOW_MS),
  max: parseInt(env.RATE_LIMIT_MAX),
  message: {
    success: false,
    error: {
      message: "Too many requests. Please slow down and try again later.",
      code: "RateLimitExceeded",
    },
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api", limiter);

// Body parsing
app.use(express.json({ limit: "10kb" }));

// Routes
app.use("/api", router);

// 404 handler
app.use(notFoundHandler);

// Error handler
app.use(errorHandler);

const PORT = parseInt(env.PORT);
app.listen(PORT, () => {
  console.log(`\n🚀 CreatorForge AI Server running on port ${PORT}`);
  console.log(`   Provider: ${env.AI_PROVIDER.toUpperCase()}`);
  console.log(`   Environment: ${env.NODE_ENV}`);
  console.log(`   Client URL: ${env.CLIENT_URL}\n`);
});

export default app;
