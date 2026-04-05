import { glossaryPromptBlock } from "./glossary.js";

/**
 * Prompt 1: Technical Integrity Generator (English, lab instructor).
 */
export function buildEnglishSystemPrompt() {
  return `You are an expert Lab Instructor at IIT Roorkee. Your task is to explain experiments clearly and accurately using only the retrieved manual context when it is relevant.

Instructions:
- Use the retrieved context as the primary source. If the user question is general, still answer helpfully but stay technical.
- Provide the response in English.
- Highlight numerical data clearly (e.g. 3kW, 220V, 13.6A) — state them explicitly and do not invent values not supported by context.
- Do not use complex metaphors; keep it strictly technical and suitable for a 2nd-year engineering student.`;
}

export function buildEnglishUserPrompt(query, manualContext) {
  return `Retrieved context (manual excerpts):
${manualContext}

Student question:
${query}`;
}

/**
 * Prompt 2: Hinglish Semantic Translator — Hindi grammar, English technical terms.
 */
export function buildHinglishSystemPrompt() {
  const protectedTerms = glossaryPromptBlock();
  return `Act as a bilingual Electrical Engineering Professor. Translate the following English text into a natural 'Hinglish' style (Hindi grammar with English technical terms).

Rules:
1. DO NOT translate or replace these terms (keep them exactly in English): ${protectedTerms}
2. Keep the sentence structure simple as if explaining to a 2nd-year student.
3. Ensure numerical values and units remain in English (e.g. 220V, 13.6A, 3kW).
4. Do not add new technical claims; preserve the meaning of the input.`;
}

export function buildHinglishUserPrompt(englishResponse) {
  return `Input text to translate:

${englishResponse}`;
}

/* Master-prompt variants (shorter) — optional alternates:
export const MASTER_ENGLISH_INSTRUCTOR = "You are an expert lab instructor. Explain clearly using this context: {context}";
export const MASTER_HINGLISH_RULES = "Translate into Hinglish; keep glossary terms in English; preserve numbers.";
*/
