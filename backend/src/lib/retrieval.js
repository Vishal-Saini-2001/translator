/**
 * Simulated Supabase vector search: returns relevant manual chunks.
 * Replace with real vector client later; keep signature stable.
 */

const MANUAL_CHUNKS = [
  `DC Shunt Generator experiment — rated values example: 3 kW, 220 V, 13.6 A. Connect the Armature in parallel with the Shunt Field as per lab manual. Use the Rheostat in the field circuit for adjustment. Observe Load Characteristics at the rated terminal conditions. Inspect the Commutator for sparking during load changes.`,

  `Procedure summary: Start with no load, record Terminal voltage and line current. Gradually increase load while monitoring Armature current and Shunt Field current. Plot Load Characteristics (voltage vs load current).`,

  `Safety: Ensure proper earthing. Do not exceed nameplate ratings. The Rheostat must be set to a safe starting resistance before energizing.`,
];

function scoreChunk(queryLower, chunk) {
  const words = queryLower.split(/\s+/).filter((w) => w.length > 2);
  let score = 0;
  for (const w of words) {
    if (chunk.toLowerCase().includes(w)) score += 1;
  }
  return score;
}

/**
 * @param {string} query
 * @returns {Promise<string[]>} Top snippets as strings
 */
export async function getRelevantDocs(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) {
    return MANUAL_CHUNKS.slice(0, 2);
  }

  const scored = MANUAL_CHUNKS.map((chunk) => ({
    chunk,
    score: scoreChunk(q, chunk),
  }));

  scored.sort((a, b) => b.score - a.score);

  const top = scored.filter((s) => s.score > 0).slice(0, 3);
  if (top.length === 0) {
    return MANUAL_CHUNKS.slice(0, 2);
  }
  return top.map((s) => s.chunk);
}

export function formatContextForPrompt(chunks) {
  return chunks.map((c, i) => `[${i + 1}] ${c}`).join("\n\n");
}
