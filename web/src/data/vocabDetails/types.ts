// Extra study data for every word, kept apart from the word rows so the lists stay readable.
// Each row: [exampleVi, wordFamily, collocations, synonyms, antonyms, level, toeicParts].
// "-" means "không áp dụng": the word has no such item worth learning (never filled with guesses).
//   wordFamily:   "approval n; approved adj"   (real derivations only, each "word pos")
//   collocations: "approve a request; approve the budget"
//   synonyms / antonyms: "authorize; sign off"
//   level:        CEFR estimate by the editors (A1–C1), not an official list
//   toeicParts:   "2,3,5" — the Parts where the word is typical
export type Level = "A1" | "A2" | "B1" | "B2" | "C1";
export type DetailRow = [exampleVi: string, family: string, collocations: string, synonyms: string, antonyms: string, level: Level, parts: string];
export type DetailTable = Record<string, DetailRow>;
