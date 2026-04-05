/**
 * Experiment manual chunks sourced from: "Electrical Machine AI Lab — Experiment 2"
 * (Exp-2 AI Electrical Machine.pdf — To Study the Load Characteristics of a DC Shunt Generator).
 * Simulated retrieval; replace with vector DB later. Keep getRelevantDocs() signature stable.
 */

const MANUAL_CHUNKS = [
  `Experiment 2 — DC Shunt Generator load characteristics (Electrical Machine AI Lab). Aim: study the load characteristics of a DC Shunt Generator and draw the external characteristic under different loading conditions. The lab includes Pretest, Procedure, Simulation (Demo + Simulation tabs), Posttest, Progress Report, and References. External characteristic is the relation between terminal voltage V and load current IL.`,

  `Theory — DC shunt generator: self-excited generator with the Shunt Field winding connected in parallel with the Armature. Terminal voltage appears across the shunt field; shunt field has many turns of fine high-resistance wire. Armature current Ia splits: a small fraction Ish flows through the shunt field, while the major part IL goes to the external load. The yoke is often cast iron for permeability, strength, and a low-reluctance flux path. Load characteristics show how terminal voltage and load current change as load varies.`,

  `Internal vs external characteristic: Internal characteristic relates generated voltage Eg to load current IL (armature reaction lowers Eg under load; AD = no-load voltage curve, AB = internal curve in lab figures). External (load) characteristic relates terminal voltage V to load current IL (V–IL graph); curve AC lies below internal curve due to ohmic drop in armature resistance. Terminal voltage: V = Eg − Ia·Ra = Eg − (IL + Ish)·Ra, where Ra is armature resistance, Ish is shunt field current, IL is load current.`,

  `Behaviour: when load resistance decreases, IL increases only up to a breakdown point C; beyond that, further decrease in load resistance can reduce IL and the external curve reverses (dotted region). Terminal voltage may fall nearly to zero except for residual magnetism. Maximum deliverable current occurs at the breakdown point. Advantages: nearly constant voltage at light/medium load, stable over a range, simple field-current control. Disadvantages: poor regulation at high IL, stability falls as load resistance decreases, depends on residual magnetism for build-up, breakdown limitation.`,

  `Losses: armature copper loss, shunt field copper loss, iron losses, mechanical losses. Armature copper losses are a large share (~about 20–30% of full-load losses in typical shunt machines per lab notes) and rise with load current, affecting efficiency and voltage regulation.`,

  `Simulation procedure (summary): STEP 1 — make connections per the lab diagram (or use Auto Connect). STEP 2 — Check connections. STEP 3 — turn ON the MCB. STEP 4 — move the 3-point starter handle from left to right. STEP 5 — select number of bulbs on the Lamp Load. STEP 6 — Add To Table for readings. STEP 7 — repeat with more load. STEP 8 — Graph (terminal voltage vs load current). STEP 9 — Report. STEP 10 — Print optional. STEP 11 — Reset. Maximum 10 readings in the observation table for this simulation.`,

  `Reference connection sequence (when not using Auto Connect): (1) R to C, (2) R to E, (3) B to G, (4) B to A2, (5) A2 to Z2, (6) L to D, (7) F to Z1, (8) A to A1, (9) L2 to A4, (10) A4 to Z4, (11) Z4 to K, (12) I to J, (13) J to L1, (14) H to A3, (15) H to Z3. Turn MCB off before changing connections. Use Check before energizing.`,

  `Apparatus: MCB — main supply switch and overcurrent protection. 3-point starter — limits DC motor starting current, overload and no-volt protection; move handle OFF to RUN. DC Shunt Motor — prime mover (5 HP, 220 V DC, max 19 A, 1500 RPM, shunt), coupled to generator. DC Shunt Generator — 3 kW, 220 V DC, max current 13.6 A, 1500 RPM; supplies lamp load. DC Ammeter 1 — motor line current. DC Voltmeter 1 — supply voltage across MCB. DC Ammeter 2 — series with lamp load, measures IL. DC Voltmeter 2 — parallel across generator terminals, measures V. Lamp Load — variable resistive load (total 2 kW; each bulb 200 W); more bulbs ON lowers resistance and raises IL.`,

  `Instrument ranges: DC Voltmeters 0–420 V; DC Ammeters 0–30 A. 3-point starter rating example in lab: 220 V DC, 7.5 HP. Graph button plots terminal voltage vs load current for the external characteristic. Never exceed rated load current; follow all Check/MCB safety prompts in the simulation.`,

  `Assessment highlights (Pretest/Posttest): external curve is slightly drooping; V drops with load due to armature resistance drop and armature reaction; shunt field current depends mainly on terminal voltage; load characteristic is V vs IL; voltage regulation is percentage change from no-load to full-load; improving regulation can involve increasing field excitation; armature reaction tends to decrease effective flux.`,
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
    return MANUAL_CHUNKS.slice(0, 3);
  }

  const scored = MANUAL_CHUNKS.map((chunk) => ({
    chunk,
    score: scoreChunk(q, chunk),
  }));

  scored.sort((a, b) => b.score - a.score);

  const top = scored.filter((s) => s.score > 0).slice(0, 4);
  if (top.length === 0) {
    return MANUAL_CHUNKS.slice(0, 3);
  }
  return top.map((s) => s.chunk);
}

export function formatContextForPrompt(chunks) {
  return chunks.map((c, i) => `[${i + 1}] ${c}`).join("\n\n");
}
