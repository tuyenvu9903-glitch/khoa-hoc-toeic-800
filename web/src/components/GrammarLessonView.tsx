import { useMemo, useRef, useState } from "react";
import { checkId, type GrammarLesson } from "../data/grammar";
import { PART5_SKILLS } from "../data/reading";
import { shuffleOptions } from "../domain/learn";
import { recordAnswer } from "../lib/state";
import { update } from "../lib/store";
import { useCoach } from "../voice/useVoice";
import { CoachReaction } from "./Voice";

const LETTERS = ["A", "B", "C", "D"] as const;

/** A day's grammar lesson: rules, examples, the TOEIC trap, then three quick-check questions. */
export function GrammarLessonView({
  lesson,
  onDone,
  onExit,
  doneLabel = "Vào luyện Part 5 →",
}: {
  lesson: GrammarLesson;
  onDone: () => void;
  onExit: () => void;
  doneLabel?: string;
}) {
  const checks = useMemo(() => lesson.checks.map((c) => shuffleOptions(c)), [lesson]);
  const [picks, setPicks] = useState<(number | null)[]>([null, null, null]);
  const [submitted, setSubmitted] = useState(false);
  const startedAt = useRef(Date.now());
  const coach = useCoach();
  const skill = PART5_SKILLS.find((s) => s.code === lesson.skill)?.label;
  const correct = checks.filter((c, i) => picks[i] === c.answer).length;

  const submit = () => {
    setSubmitted(true);
    const ms = (Date.now() - startedAt.current) / checks.length;
    update((s) =>
      checks.reduce(
        (st, c, i) =>
          recordAnswer(st, {
            questionId: checkId(lesson.day, i),
            skillCode: lesson.skill,
            part: "5",
            correct: picks[i] === c.answer,
            chosen: picks[i] != null ? c.options[picks[i]!] : undefined,
            responseMs: ms,
            errorClass: "grammar_gap",
          }),
        s,
      ),
    );
    checks.forEach((c, i) => coach.react({ correct: picks[i] === c.answer, skillCode: lesson.skill, responseMs: ms }));
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm text-slate-500">
        <button onClick={onExit} className="hover:text-slate-800">← Thoát</button>
        <span>Bài ngữ pháp · Ngày {lesson.day}</span>
      </div>

      <article className="card p-6 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-wide text-brand-700">📘 Ngữ pháp hôm nay{skill ? ` · ${skill}` : ""}</p>
        <h2 className="mt-1 text-xl font-extrabold text-slate-900">{lesson.title}</h2>

        <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-slate-800">
          {lesson.points.map((p, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">{i + 1}</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-6 text-sm font-semibold text-slate-500">Ví dụ</h3>
        <ul className="mt-2 space-y-2">
          {lesson.examples.map((e, i) => (
            <li key={i} className="rounded-xl bg-p-blue px-4 py-2.5">
              <p className="font-medium text-slate-900">{e.en}</p>
              <p className="text-sm text-slate-600">{e.vi}</p>
            </li>
          ))}
        </ul>

        <p className="mt-5 rounded-xl bg-p-cream px-4 py-3 text-sm text-amber-950">
          <span className="font-semibold">⚠️ Bẫy TOEIC: </span>
          {lesson.trap}
        </p>
      </article>

      <section className="card mt-5 p-6 sm:p-8" aria-labelledby="quick-check">
        <h3 id="quick-check" className="text-lg font-bold">Kiểm tra nhanh · 3 câu</h3>
        <p className="mt-1 text-sm text-slate-500">Làm xong 3 câu này mới mở phần luyện của hôm nay. Sai cũng được, đọc giải thích rồi đi tiếp.</p>
        <ol className="mt-5 space-y-6">
          {checks.map((c, qi) => {
            const [before, after] = c.sentence.split("-------");
            return (
              <li key={qi}>
                <p className="leading-relaxed text-slate-900">
                  <span className="mr-1 font-semibold">{qi + 1}.</span>
                  {before}
                  <span className="mx-1 inline-block min-w-16 border-b-2 border-slate-400 text-center font-semibold text-brand-700">
                    {submitted ? c.options[c.answer] : " "}
                  </span>
                  {after}
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {c.options.map((o, oi) => {
                    const chosen = picks[qi] === oi;
                    const style = submitted
                      ? oi === c.answer
                        ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                        : chosen
                          ? "border-rose-400 bg-rose-50 text-rose-800"
                          : "border-slate-200 bg-white opacity-60"
                      : chosen
                        ? "border-brand-600 bg-p-mint font-semibold text-slate-900 ring-2 ring-brand-300"
                        : "border-slate-200 bg-white hover:border-brand-300";
                    return (
                      <button
                        key={oi}
                        disabled={submitted}
                        onClick={() => setPicks((p) => p.map((v, i) => (i === qi ? oi : v)))}
                        className={`rounded-xl border px-4 py-2 text-left text-sm transition ${style}`}
                      >
                        <span className="mr-2 font-semibold text-slate-400">({LETTERS[oi]})</span>
                        {o}
                      </button>
                    );
                  })}
                </div>
                {submitted && <p className="mt-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">💡 {c.explainVi}</p>}
              </li>
            );
          })}
        </ol>
        {!submitted ? (
          <button onClick={submit} disabled={picks.some((p) => p === null)} className="btn-primary mt-6">Chốt đáp án</button>
        ) : (
          <>
            <p className={`mt-6 font-semibold ${correct === 3 ? "text-emerald-700" : "text-slate-800"}`}>Đúng {correct}/3 câu.</p>
            <CoachReaction line={coach.line} className="mt-3" />
            <button onClick={onDone} className="btn-primary mt-4">{doneLabel}</button>
          </>
        )}
      </section>
    </div>
  );
}
