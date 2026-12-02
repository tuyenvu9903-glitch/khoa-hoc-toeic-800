// Word details (translation of the example, IPA, family, collocations…) looked up by word id.
import type { DetailRow, DetailTable, Level } from "./types";
import { IPA } from "./ipa";

export type { Level } from "./types";

export type FamilyMember = { word: string; pos: string };
export type WordDetails = {
  ipa: string | null;
  exampleVi: string;
  /** null = không áp dụng. */
  family: FamilyMember[] | null;
  collocations: string[];
  synonyms: string[] | null;
  antonyms: string[] | null;
  level: Level;
  parts: number[];
};

export const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1"];

const list = (s: string) => (s.trim() === "-" ? null : s.split(";").map((x) => x.trim()).filter(Boolean));

export function parseDetail(row: DetailRow, ipa: string | null): WordDetails {
  const [exampleVi, family, collocations, synonyms, antonyms, level, parts] = row;
  return {
    ipa,
    exampleVi,
    family: list(family)?.map((m) => {
      const i = m.lastIndexOf(" ");
      return { word: m.slice(0, i), pos: m.slice(i + 1) };
    }) ?? null,
    collocations: list(collocations) ?? [],
    synonyms: list(synonyms),
    antonyms: list(antonyms),
    level,
    parts: parts.split(",").map(Number),
  };
}

/** Raw rows, merged from the batch files (`daysNNtoMM.ts`, one file per few days of the course). */
const batches = import.meta.glob<Record<string, DetailTable>>("./days*.ts", { eager: true });
export const detailRows: DetailTable = Object.assign({}, ...Object.values(batches).flatMap((m) => Object.values(m)));

const cache = new Map<string, WordDetails>();
export function detailsOf(id: string): WordDetails | null {
  const hit = cache.get(id);
  if (hit) return hit;
  const row = detailRows[id];
  if (!row) return null;
  const d = parseDetail(row, IPA[id] ?? null);
  cache.set(id, d);
  return d;
}

export { IPA };
