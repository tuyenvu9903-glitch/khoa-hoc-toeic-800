import type { ReactNode } from "react";
import type { VocabWord } from "../../data/vocabulary";
import { detailsOf } from "../../data/vocabDetails";
import { markWord } from "../../domain/learn";
import { SpeakButton } from "./shared";

const POS_VI: Record<string, string> = {
  n: "danh từ",
  v: "động từ",
  adj: "tính từ",
  adv: "trạng từ",
  prep: "giới từ",
  phr: "cụm từ",
};

/** IPA in learner-dictionary style, or nothing when the word has none. */
export function Ipa({ id, className = "" }: { id: string; className?: string }) {
  const ipa = detailsOf(id)?.ipa;
  if (!ipa) return null;
  return <span className={`font-mono text-sm text-slate-500 ${className}`}>{ipa}</span>;
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-3">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400 sm:pt-0.5">{label}</dt>
      <dd className="min-w-0 text-slate-700">{children}</dd>
    </div>
  );
}

function Example({ word }: { word: VocabWord }) {
  const [before, hit, after] = markWord(word.example, word.word);
  const vi = detailsOf(word.id)?.exampleVi;
  return (
    <div>
      <p className="flex items-start gap-2">
        <span className="min-w-0 flex-1 italic text-slate-800">
          {before}
          {hit && <strong className="font-semibold not-italic text-brand-700">{hit}</strong>}
          {after}
        </span>
        <SpeakButton text={word.example} label="Nghe câu ví dụ" />
      </p>
      {vi && <p className="mt-1 text-slate-500">{vi}</p>}
    </div>
  );
}

/**
 * Everything the app knows about a word: pronunciation, level, the Parts where it shows up, the example
 * with its translation, word family, collocations, synonyms and antonyms. Items marked "-" in the data
 * (not applicable) are simply left out.
 * `brief` (after a wrong answer in a lesson) keeps only what helps remember the word.
 */
export function WordDetail({ word, brief = false }: { word: VocabWord; brief?: boolean }) {
  const d = detailsOf(word.id);
  return (
    <div className="space-y-3 text-sm">
      {!brief && (
        <div className="flex flex-wrap items-center gap-2">
          <Ipa id={word.id} />
          <SpeakButton text={word.word} label={`Nghe phát âm ${word.word}`} />
          {d && (
            <span title="Trình độ ước lượng theo khung CEFR" className="rounded-full bg-p-purple px-2.5 py-0.5 text-xs font-semibold text-slate-700">
              {d.level}
            </span>
          )}
          {d?.parts.map((p) => (
            <span key={p} title="Part TOEIC hay gặp từ này" className="rounded-full bg-p-blue px-2.5 py-0.5 text-xs font-medium text-slate-700">
              Part {p}
            </span>
          ))}
        </div>
      )}
      <dl className="space-y-3">
        {!brief && <Row label="Nghĩa (Anh)">{word.meaningEn}</Row>}
        <Row label="Ví dụ">
          <Example word={word} />
        </Row>
        {!brief && word.paraphrase && <Row label="Cách nói khác">{word.paraphrase}</Row>}
        {d?.family && (
          <Row label="Họ từ">
            <ul className="flex flex-wrap gap-1.5">
              {d.family.map((m) => (
                <li key={`${m.word} ${m.pos}`} className="rounded-lg bg-p-mint px-2 py-0.5">
                  <span className="font-medium text-slate-800">{m.word}</span>{" "}
                  <span className="text-xs text-slate-500" title={POS_VI[m.pos] ?? m.pos}>{m.pos}</span>
                </li>
              ))}
            </ul>
          </Row>
        )}
        {d && d.collocations.length > 0 && (
          <Row label="Cụm hay đi kèm">
            <ul className="flex flex-wrap gap-1.5">
              {(brief ? d.collocations.slice(0, 3) : d.collocations).map((c) => (
                <li key={c} className="rounded-lg bg-p-cream px-2 py-0.5 text-slate-800">{c}</li>
              ))}
            </ul>
          </Row>
        )}
        {!brief && d?.synonyms && <Row label="Đồng nghĩa">{d.synonyms.join(", ")}</Row>}
        {!brief && d?.antonyms && <Row label="Trái nghĩa">{d.antonyms.join(", ")}</Row>}
      </dl>
    </div>
  );
}
