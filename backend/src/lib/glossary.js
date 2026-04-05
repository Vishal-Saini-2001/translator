/**
 * Technical terms kept in English for Hinglish output (glossary protection).
 */
export const GLOSSARY_TERMS = [
  "Armature",
  "Shunt Field",
  "Rheostat",
  "Commutator",
  "Load Characteristics",
  "DC Shunt Generator",
  "Field winding",
  "Terminal voltage",
];

export function glossaryPromptBlock() {
  return GLOSSARY_TERMS.join(", ");
}
