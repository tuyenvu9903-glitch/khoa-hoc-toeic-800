// Writes ../tools/vocab/words.json: every word with its day, for the IPA generator and for
// writing word details. Run: npm run vocab:export
import { writeFileSync, mkdirSync } from "node:fs";
import { vocabulary } from "../src/data/vocabulary";
import { wordSchedule } from "../src/domain/progress";

const dayOf = new Map<string, number>();
wordSchedule.forEach((ids, i) => ids.forEach((id) => dayOf.set(id, i + 1)));
const rows = vocabulary.map((w) => ({ id: w.id, word: w.word, pos: w.pos, day: dayOf.get(w.id) ?? 0, topic: w.topic, meaningVi: w.meaningVi, example: w.example }));
mkdirSync("../tools/vocab", { recursive: true });
writeFileSync("../tools/vocab/words.json", JSON.stringify(rows, null, 1));
console.log(`${rows.length} words`);
