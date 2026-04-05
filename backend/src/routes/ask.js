import { Router } from "express";
import { getRelevantDocs, formatContextForPrompt } from "../lib/retrieval.js";
import { complete } from "../lib/llm.js";
import {
  buildEnglishSystemPrompt,
  buildEnglishUserPrompt,
  buildHinglishSystemPrompt,
  buildHinglishUserPrompt,
} from "../lib/prompts.js";

export const askRouter = Router();

askRouter.post("/ask", async (req, res) => {
  try {
    const { query, mode } = req.body ?? {};

    if (typeof query !== "string" || !query.trim()) {
      return res.status(400).json({ error: "Missing or invalid 'query' (non-empty string required)." });
    }

    if (mode !== "english" && mode !== "hinglish") {
      return res.status(400).json({
        error: "Invalid 'mode'. Expected 'english' or 'hinglish'.",
      });
    }

    const chunks = await getRelevantDocs(query.trim());
    const manualContext = formatContextForPrompt(chunks);

    const englishAnswer = await complete({
      system: buildEnglishSystemPrompt(),
      user: buildEnglishUserPrompt(query.trim(), manualContext),
      label: "english",
    });

    let answer = englishAnswer;
    if (mode === "hinglish") {
      answer = await complete({
        system: buildHinglishSystemPrompt(),
        user: buildHinglishUserPrompt(englishAnswer),
        label: "hinglish",
      });
    }

    return res.json({ answer });
  } catch (err) {
    console.error("[POST /ask]", err?.message || err);
    return res.status(500).json({
      error: "Failed to generate answer.",
      details: process.env.NODE_ENV === "development" ? String(err?.message || err) : undefined,
    });
  }
});
