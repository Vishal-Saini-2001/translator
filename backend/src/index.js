import "./env.js";
import express from "express";
import cors from "cors";
import { askRouter } from "./routes/ask.js";
import { describeLlmBootstrap } from "./lib/llm.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

/** Comma-separated list, e.g. http://localhost:5173,http://127.0.0.1:5173 */
const defaultOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];
const corsOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const allowedOrigins = corsOrigins.length > 0 ? corsOrigins : defaultOrigins;

app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true);
      if (allowedOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/", (_req, res) => {
  res.json({
    name: "Hinglish learning API",
    endpoints: {
      "GET /health": "Liveness check",
      "POST /ask": { body: { query: "string", mode: "english | hinglish" } },
    },
  });
});

app.use(askRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

const HOST = process.env.HOST || "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`API listening on http://127.0.0.1:${PORT} (bound ${HOST}:${PORT})`);
  console.log(`CORS allowed: ${allowedOrigins.join(", ")}`);
  const llm = describeLlmBootstrap();
  if (llm.mode === "live") {
    console.log(`LLM: Hugging Face — model=${llm.model}`);
  } else {
    console.warn(`LLM: MOCK (${llm.detail})`);
  }
});
