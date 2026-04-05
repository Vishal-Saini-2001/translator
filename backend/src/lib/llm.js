import axios from "axios";

/** @returns {{ baseURL: string, apiKey: string, model: string }} */
function resolveLlmConfig() {
  const apiKey = (process.env.HF_TOKEN || "").trim();
  const baseURL = (process.env.HF_BASE_URL || "https://router.huggingface.co/v1").replace(
    /\/$/,
    ""
  );
  const model = (process.env.HF_MODEL || "meta-llama/Llama-3.3-70B-Instruct").trim();
  return { baseURL, apiKey, model };
}

function useMock() {
  if (process.env.LLM_MOCK === "1") return true;
  const { apiKey } = resolveLlmConfig();
  return !apiKey;
}

/** Startup diagnostics (no secrets). */
export function describeLlmBootstrap() {
  if (process.env.LLM_MOCK === "1") {
    return { mode: "mock", detail: "LLM_MOCK=1" };
  }
  const { apiKey, model, baseURL } = resolveLlmConfig();
  if (!apiKey) {
    return {
      mode: "mock",
      detail:
        "HF_TOKEN missing — copy backend/.env.example to backend/.env and set HF_TOKEN (dotenv does not read .env.example)",
    };
  }
  return { mode: "live", model, baseURL };
}

/**
 * @param {{ system: string, user: string, label?: string }} opts
 * @returns {Promise<string>}
 */
export async function complete({ system, user, label = "completion" }) {
  if (useMock()) {
    const hinglishInput = user.replace(/^Input text to translate:\s*/i, "").trim();
    const short = (label === "hinglish" ? hinglishInput : user)
      .slice(0, 200)
      .replace(/\s+/g, " ");
    if (label === "hinglish") {
      return `[MOCK Hinglish] ${short}… — Armature aur Shunt Field parallel mein connect karein; Rheostat se field adjust karein. Values: 3kW, 220V, 13.6A English mein hi rakhein.`;
    }
    return `[MOCK English] Based on the lab context: ${short}… Key specs to state clearly: **3 kW**, **220 V**, **13.6 A**. Connect the **Armature** in parallel with the **Shunt Field**; use the **Rheostat** for field control; note **Load Characteristics** and **Commutator** behavior.`;
  }

  const { baseURL, apiKey, model } = resolveLlmConfig();
  const url = `${baseURL}/chat/completions`;

  const { data } = await axios.post(
    url,
    {
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.3,
      max_tokens: 2048,
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      timeout: Number(process.env.LLM_TIMEOUT_MS) || 180000,
    }
  );

  const text = data?.choices?.[0]?.message?.content;
  if (!text || typeof text !== "string") {
    throw new Error("LLM returned empty response");
  }
  return text.trim();
}
