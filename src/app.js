import "dotenv/config";
import express from "express";
import cors from "cors";

import { newsRouter } from "./routes/news.routes.js";
import { leadsRouter } from "./routes/leads.routes.js";
import { settingsRouter } from "./routes/settings.routes.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

const app = express();

const allowedOrigins = (process.env.CORS_ORIGINS ?? "")
  .split(",")
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length ? allowedOrigins : true,
  }),
);
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/api/news", newsRouter);
app.use("/api/leads", leadsRouter);
app.use("/api/settings", settingsRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
