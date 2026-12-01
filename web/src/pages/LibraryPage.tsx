// "Kho luyện thêm": collocations, word families, Part 5 vocabulary in context and extra grammar
// topics. Extra practice: it never changes the day plan, but answers count in skill stats, wrong
// answers go to the error notebook, and every item can be marked learned / to review.
import { useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { COLLOCATION_TOPICS, collocationById, collocations, splitAtKey, type Collocation, type CollocationTopic } from "../data/collocations";
import { CONTEXT_KINDS, LEVELS, contextItemById, contextItems, type ContextKind, type Level } from "../data/part5Context";
import { POS_LABEL, POSITION_GUIDE, SUFFIX_GUIDE, wordFamilies, type WordFamily } from "../data/wordFamilies";
import { bonusLessons } from "../data/grammar/bonus";
import type { GrammarLesson } from "../data/grammar";
import type { Part5Item } from "../data/reading";
import { GrammarLessonView } from "../components/GrammarLessonView";
import { SessionResult as ResultCard, StartLine } from "../components/Voice";
import { shuffle } from "../domain/learn";
import { collocationQuiz, contextQuiz, countMarks, familyQuiz, reviewQuiz } from "../lib/library";
import { playScript } from "../lib/speech";
import { setLibraryStatus, type LibraryStatus } from "../lib/state";
import { update, useAppState } from "../lib/store";
import { Part5Session } from "./ReadingPage";

type Tab = "collocation" | "family" | "part5" | "grammar";
const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "collocation", label: "Collocation", icon: "🔗" },
  { id: "family", label: "Họ từ", icon: "🌳" },
  { id: "part5", label: "Part 5 từ vựng", icon: "🎯" },
  { id: "grammar", label: "Ngữ pháp bổ sung", icon: "📗" },
];
const QUIZ_SIZE = 10;
const lessonMark = (day: number) => `gl-bonus-${day}`;

type Session = { title: string; items: Part5Item[] };

/** Text with **double stars** in bold (same convention as the grammar lessons). */
function Rich({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 === 1 ? <strong key={i} className="font-semibold text-slate-900">{p}</strong> : <span key={i}>{p}</span>))}</>;
}

/** The explanation shown after an answer: rich for context items and collocations. */
function LibraryExplain({ item }: { item: Part5Item }): ReactNode {
  const ctx = contextItemById.get(item.id);
  if (ctx) {
    return (
      <div className="mt-2 space-y-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">
        <p>✅ <strong>{ctx.options[0]}</strong>: {ctx.why}</p>
        <ul className="space-y-1">
          {Object.entries(ctx.wrong).map(([opt, why]) => (
            <li key={opt}>❌ <strong>{opt}</strong>: {why}</li>
          ))}
        </ul>
        <p>🇻🇳 {ctx.translation}</p>
        {ctx.note && <p>📌 {ctx.note}</p>}
      </div>
    );
  }
  const col = item.id.endsWith("-q") ? collocationById.get(item.id.slice(0, -2)) : undefined;
  if (col) {
    return (
      <div className="mt-2 space-y-1.5 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">
        <p>🔗 <strong>{col.phrase}</strong> = {col.vi}</p>
        <p>❌ {col.trap}</p>
        <p>🇻🇳 {col.exampleVi}</p>
        <p className="text-slate-500">Hay đi cùng: {col.partners.join(" · ")}</p>
      </div>
    );
  }
  return <p className="mt-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">💡 {item.explainVi}</p>;
}

function StatusChip({ status }: { status: LibraryStatus | undefined }) {
  if (status === "learned") return <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">✓ Đã thuộc</span>;
  if (status === "review") return <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">↻ Cần ôn</span>;
  return <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-500">Chưa học</span>;
}

/** Mark buttons: tap again to clear the mark. */
function MarkButtons({ id, status }: { id: string; status: LibraryStatus | undefined }) {
  const set = (s: LibraryStatus) => update((st) => setLibraryStatus(st, id, status === s ? null : s));
  const base = "rounded-lg border px-2.5 py-1 text-xs font-medium transition";
  return (
    <div className="flex gap-1.5">
      <button onClick={() => set("learned")} aria-pressed={status === "learned"} className={`${base} ${status === "learned" ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-white text-slate-600 hover:border-emerald-400"}`}>
        ✓ Đã thuộc
      </button>
      <button onClick={() => set("review")} aria-pressed={status === "review"} className={`${base} ${status === "review" ? "border-amber-400 bg-amber-50 text-amber-900" : "border-slate-200 bg-white text-slate-600 hover:border-amber-400"}`}>
        ↻ Cần ôn
      </button>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-full border px-3 py-1.5 text-sm transition ${active ? "border-brand-600 bg-p-mint font-semibold text-brand-800" : "border-slate-200 bg-white text-slate-600 hover:border-brand-300"}`}
    >
      {children}
    </button>
  );
}

/** Prefer items not learned yet, then the rest; shuffled within each group. */
function pickForQuiz<T extends { id: string }>(items: T[], statusOf: (id: string) => LibraryStatus | undefined, n: number): T[] {
  const fresh = shuffle(items.filter((i) => statusOf(i.id) !== "learned"));
  const known = shuffle(items.filter((i) => statusOf(i.id) === "learned"));
  return [...fresh, ...known].slice(0, n);
}

function ExampleWithKey({ c }: { c: Collocation }) {
  const [before, after] = splitAtKey(c);
  return (
    <>
      {before}
      <strong className="rounded bg-amber-100 px-0.5 text-slate-900">{c.key}</strong>
      {after}
    </>
  );
}

function CollocationTab({ start }: { start: (s: Session) => void }) {
  const state = useAppState();
  const [topic, setTopic] = useState<CollocationTopic | "all">("all");
  const [show, setShow] = useState<"all" | "new" | "review">("all");
  const statusOf = (id: string) => state.library[id]?.status;
  const inTopic = collocations.filter((c) => topic === "all" || c.topic === topic);
  const list = inTopic.filter((c) => show === "all" || (show === "review" ? statusOf(c.id) === "review" : statusOf(c.id) === undefined));
  const counts = countMarks(state, inTopic.map((c) => c.id));
  const topicLabel = topic === "all" ? "tất cả chủ đề" : COLLOCATION_TOPICS.find((t) => t.id === topic)!.label;

  return (
    <section>
      <p className="text-sm text-slate-600">
        Collocation là những từ hay đi với nhau: <strong>meet</strong> a deadline (không phải reach), <strong>make</strong> a reservation (không phải do). Part 5 và Part 6 rất hay bẫy ở đây.
      </p>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
        <Chip active={topic === "all"} onClick={() => setTopic("all")}>Tất cả ({collocations.length})</Chip>
        {COLLOCATION_TOPICS.map((t) => {
          const ids = collocations.filter((c) => c.topic === t.id).map((c) => c.id);
          const m = countMarks(state, ids);
          return (
            <Chip key={t.id} active={topic === t.id} onClick={() => setTopic(t.id)}>
              {t.icon} {t.label} <span className="text-xs text-slate-400">{m.learned}/{m.total}</span>
            </Chip>
          );
        })}
      </div>
      <div className="card mt-3 flex flex-wrap items-center gap-3 p-4">
        <p className="min-w-0 flex-1 text-sm text-slate-600">
          {topicLabel[0]!.toUpperCase() + topicLabel.slice(1)}: <strong className="text-slate-900">{counts.learned}</strong> đã thuộc · <strong className="text-slate-900">{counts.review}</strong> cần ôn · {counts.total} cụm
        </p>
        <button
          onClick={() => start({ title: `Collocation · ${topicLabel}`, items: pickForQuiz(inTopic, statusOf, QUIZ_SIZE).map(collocationQuiz) })}
          className="btn-primary !py-1.5"
        >
          Làm quiz {Math.min(QUIZ_SIZE, inTopic.length)} câu
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-sm">
        <Chip active={show === "all"} onClick={() => setShow("all")}>Tất cả</Chip>
        <Chip active={show === "new"} onClick={() => setShow("new")}>Chưa học</Chip>
        <Chip active={show === "review"} onClick={() => setShow("review")}>Cần ôn</Chip>
      </div>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {list.map((c) => (
          <li key={c.id} className="card flex flex-col p-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-bold text-slate-900">
                {c.phrase}
                <button onClick={() => playScript([{ speaker: "W", text: c.phrase }])} aria-label={`Nghe: ${c.phrase}`} className="ml-1.5 align-middle text-sm text-slate-400 hover:text-brand-700">🔊</button>
              </h3>
              <StatusChip status={statusOf(c.id)} />
            </div>
            <p className="text-sm text-brand-800">{c.vi}</p>
            <p className="mt-2 text-[15px] text-slate-800"><ExampleWithKey c={c} /></p>
            <p className="text-sm text-slate-500">{c.exampleVi}</p>
            <p className="mt-2 text-xs text-slate-600"><span className="font-semibold">Dùng khi:</span> {c.context}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {c.partners.map((p) => (
                <span key={p} className="rounded-md bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">{p}</span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <MarkButtons id={c.id} status={statusOf(c.id)} />
              <button onClick={() => start({ title: `Collocation · ${c.phrase}`, items: [collocationQuiz(c)] })} className="text-xs font-semibold text-brand-700 hover:underline">
                Thử 1 câu →
              </button>
            </div>
          </li>
        ))}
        {list.length === 0 && <li className="card p-5 text-center text-sm text-slate-500 sm:col-span-2">Không có cụm nào ở bộ lọc này.</li>}
      </ul>
    </section>
  );
}

function FamilyCard({ f, start }: { f: WordFamily; start: (s: Session) => void }) {
  const state = useAppState();
  const status = state.library[f.id]?.status;
  return (
    <li className="card flex flex-col p-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold text-slate-900">Họ từ: {f.root}</h3>
        <StatusChip status={status} />
      </div>
      <table className="mt-2 w-full text-left text-sm">
        <tbody>
          {f.forms.map((form) => (
            <tr key={form.pos + form.word} className="border-t border-slate-100 align-top first:border-0">
              <td className="w-24 py-1.5 pr-2 text-xs font-semibold uppercase tracking-wide text-slate-400">{POS_LABEL[form.pos]}</td>
              <td className="py-1.5 pr-2 font-semibold text-slate-900">{form.word}</td>
              <td className="py-1.5 text-slate-600">{form.vi}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-slate-600"><span className="font-semibold">Hậu tố:</span> {f.suffixes}</p>
      <p className="mt-1 rounded-lg bg-p-cream px-2.5 py-1.5 text-xs text-amber-950">⚠️ {f.mistake}</p>
      <ul className="mt-2 space-y-1 text-sm">
        {f.examples.map((e) => (
          <li key={e.en}>
            <span className="text-slate-800">{e.en}</span> <span className="text-slate-500">· {e.vi}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <MarkButtons id={f.id} status={status} />
        <button onClick={() => start({ title: `Họ từ · ${f.root}`, items: familyQuiz(f) })} className="text-xs font-semibold text-brand-700 hover:underline">
          Luyện 2 câu →
        </button>
      </div>
    </li>
  );
}

function FamilyTab({ start }: { start: (s: Session) => void }) {
  const state = useAppState();
  const statusOf = (id: string) => state.library[id]?.status;
  const counts = countMarks(state, wordFamilies.map((f) => f.id));
  return (
    <section>
      <p className="text-sm text-slate-600">
        Part 5 hay cho 4 đáp án cùng gốc (decide, decision, decisive, decisively). Không cần dịch: nhìn <strong>vị trí</strong> của chỗ trống, rồi chọn đuôi đúng loại từ. Sau đó kiểm tra lại <strong>nghĩa</strong> khi có hai dạng cùng loại (economic / economical).
      </p>
      <details className="card mt-3 p-4" open>
        <summary className="cursor-pointer font-semibold text-slate-800">🧭 Nhận diện vị trí và hậu tố</summary>
        <ul className="mt-3 space-y-2 text-sm">
          {POSITION_GUIDE.map((g) => (
            <li key={g.pos} className="rounded-lg border border-slate-200 px-3 py-2">
              <p><strong className="text-brand-800">{POS_LABEL[g.pos]}</strong>: {g.where}</p>
              <p className="mt-0.5 text-slate-600">Ví dụ: <Rich text={g.example} /></p>
            </li>
          ))}
        </ul>
        <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr><th className="px-3 py-2">Loại từ</th><th className="px-3 py-2">Hậu tố hay gặp</th><th className="px-3 py-2">Lưu ý</th></tr>
            </thead>
            <tbody>
              {SUFFIX_GUIDE.map((g) => (
                <tr key={g.pos} className="border-t border-slate-100 align-top">
                  <td className="px-3 py-2 font-semibold">{POS_LABEL[g.pos]}</td>
                  <td className="px-3 py-2">{g.suffixes}</td>
                  <td className="px-3 py-2 text-slate-600">{g.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      <div className="card mt-3 flex flex-wrap items-center gap-3 p-4">
        <p className="min-w-0 flex-1 text-sm text-slate-600">
          <strong className="text-slate-900">{counts.learned}</strong> đã thuộc · <strong className="text-slate-900">{counts.review}</strong> cần ôn · {counts.total} họ từ
        </p>
        <button
          onClick={() => start({ title: "Họ từ · chọn đúng dạng từ", items: shuffle(pickForQuiz(wordFamilies, statusOf, 5).flatMap(familyQuiz)) })}
          className="btn-primary !py-1.5"
        >
          Luyện 10 câu
        </button>
      </div>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {wordFamilies.map((f) => (
          <FamilyCard key={f.id} f={f} start={start} />
        ))}
      </ul>
    </section>
  );
}

function Part5Tab({ start }: { start: (s: Session) => void }) {
  const state = useAppState();
  const [kind, setKind] = useState<ContextKind | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const items = useMemo(() => contextQuiz({ kind, level }), [kind, level]);
  const kindInfo = CONTEXT_KINDS.find((k) => k.id === kind);
  return (
    <section>
      <p className="text-sm text-slate-600">
        Câu Part 5 kiểm tra từ <strong>trong ngữ cảnh</strong>: cả 4 đáp án thường đúng ngữ pháp, chỉ một đáp án hợp nghĩa. Sau mỗi câu có giải thích vì sao đúng, vì sao từng đáp án còn lại sai và bản dịch cả câu.
      </p>
      <h3 className="mt-4 text-sm font-semibold text-slate-500">Dạng câu</h3>
      <div className="mt-2 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
        <Chip active={kind === null} onClick={() => setKind(null)}>Tất cả</Chip>
        {CONTEXT_KINDS.map((k) => (
          <Chip key={k.id} active={kind === k.id} onClick={() => setKind(k.id)}>{k.label}</Chip>
        ))}
      </div>
      {kindInfo && <p className="mt-1 text-xs text-slate-500">{kindInfo.hint}</p>}
      <h3 className="mt-4 text-sm font-semibold text-slate-500">Mức điểm (khó dần)</h3>
      <div className="mt-2 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
        <Chip active={level === null} onClick={() => setLevel(null)}>Mọi mức</Chip>
        {LEVELS.map((lv) => {
          const ids = contextItems.filter((q) => q.level === lv && (!kind || q.kind === kind)).map((q) => q.id);
          const m = countMarks(state, ids);
          return (
            <Chip key={lv} active={level === lv} onClick={() => setLevel(lv)}>
              {lv === 800 ? "800+" : lv} <span className="text-xs text-slate-400">{m.learned}/{m.total}</span>
            </Chip>
          );
        })}
      </div>
      <div className="card mt-4 flex flex-wrap items-center gap-3 p-4">
        <p className="min-w-0 flex-1 text-sm text-slate-600">
          {items.length} câu{level ? ` mức ${level === 800 ? "800+" : level}` : ", từ dễ tới khó"}{kindInfo ? ` · ${kindInfo.label}` : ""}.
        </p>
        <button disabled={items.length === 0} onClick={() => start({ title: `Part 5 từ vựng${kindInfo ? ` · ${kindInfo.label}` : ""}`, items: items.slice(0, QUIZ_SIZE) })} className="btn-primary !py-1.5">
          Bắt đầu {Math.min(QUIZ_SIZE, items.length)} câu
        </button>
      </div>
    </section>
  );
}

function GrammarTab({ open }: { open: (l: GrammarLesson) => void }) {
  const state = useAppState();
  return (
    <section>
      <p className="text-sm text-slate-600">
        Các chủ đề lộ trình 56 ngày chưa có bài riêng. Mỗi bài có mẹo nhận diện, ví dụ đúng và sai, bảng tóm tắt và 3 câu kiểm tra.
      </p>
      <ul className="mt-3 space-y-3">
        {bonusLessons.map((l) => {
          const done = state.library[lessonMark(l.day)]?.status === "learned";
          return (
            <li key={l.day} className="card flex flex-wrap items-center gap-3 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-p-blue text-xl" aria-hidden>📗</span>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-slate-900">{l.title}</h3>
                <p className="text-sm text-slate-500">{done ? "✓ Đã học" : "Chưa học"} · 3 câu kiểm tra</p>
              </div>
              <button onClick={() => open(l)} className={done ? "btn-ghost !py-1.5" : "btn-primary !py-1.5"}>{done ? "Xem lại" : "Học bài"}</button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function LibraryPage() {
  const state = useAppState();
  const [params, setParams] = useSearchParams();
  const tab = (TABS.find((t) => t.id === params.get("tab"))?.id ?? "collocation") as Tab;
  const [session, setSession] = useState<Session | null>(null);
  const [lesson, setLesson] = useState<GrammarLesson | null>(null);
  const [result, setResult] = useState<{ correct: number; total: number; title: string } | null>(null);
  const review = useMemo(() => reviewQuiz(state), [state]);
  const marks = {
    col: countMarks(state, collocations.map((c) => c.id)),
    fam: countMarks(state, wordFamilies.map((f) => f.id)),
    ctx: countMarks(state, contextItems.map((q) => q.id)),
  };
  const start = (s: Session) => {
    setResult(null);
    setSession(s);
    window.scrollTo({ top: 0 });
  };

  if (session) {
    return (
      <div className="mx-auto max-w-3xl">
        <StartLine />
        <div className="mt-5">
          <Part5Session
            items={session.items}
            kicker={session.title}
            renderExplain={(item) => <LibraryExplain item={item} />}
            onExit={() => setSession(null)}
            onDone={(r) => {
              setResult({ ...r, title: session.title });
              setSession(null);
            }}
          />
        </div>
      </div>
    );
  }
  if (lesson) {
    return (
      <div className="mx-auto max-w-3xl">
        <GrammarLessonView
          lesson={lesson}
          place="Chuyên đề bổ sung"
          kicker="📗 Chuyên đề bổ sung"
          doneLabel="Xong"
          onExit={() => setLesson(null)}
          onDone={() => {
            update((s) => setLibraryStatus(s, lessonMark(lesson.day), "learned"));
            setLesson(null);
          }}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-extrabold tracking-tight">Kho luyện thêm</h1>
      <p className="mt-1 text-sm text-slate-500">
        Collocation, họ từ, Part 5 từ vựng và ngữ pháp bổ sung. Luyện lúc nào cũng được, không ảnh hưởng lộ trình ngày. Câu sai vào Sổ lỗi, mục sai được đánh dấu "Cần ôn".
      </p>

      {result && (
        <ResultCard correct={result.correct} total={result.total} note={`${result.title}. Câu đúng được đánh dấu "Đã thuộc", câu sai vào danh sách "Cần ôn" và Sổ lỗi.`} />
      )}

      <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Tổng quan">
        {[
          { label: "Collocation", m: marks.col, tone: "bg-p-mint" },
          { label: "Họ từ", m: marks.fam, tone: "bg-p-purple" },
          { label: "Part 5 từ vựng", m: marks.ctx, tone: "bg-p-blue" },
        ].map((x) => (
          <div key={x.label} className={`rounded-2xl px-4 py-3 ${x.tone}`}>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">{x.label}</p>
            <p className="mt-0.5 text-lg font-extrabold text-slate-900">{x.m.learned}<span className="text-sm font-medium text-slate-500">/{x.m.total} đã thuộc</span></p>
          </div>
        ))}
        <div className="flex flex-col justify-between rounded-2xl bg-p-cream px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Cần ôn</p>
          {review.length > 0 ? (
            <button onClick={() => start({ title: "Ôn mục cần ôn", items: review.slice(0, QUIZ_SIZE) })} className="btn-primary mt-1 !py-1">
              Ôn {Math.min(QUIZ_SIZE, review.length)} câu
            </button>
          ) : (
            <p className="mt-0.5 text-sm text-slate-600">Chưa có mục nào. Làm quiz, câu sai sẽ vào đây.</p>
          )}
        </div>
      </section>

      <nav className="mt-6 flex gap-2 overflow-x-auto border-b border-slate-200 pb-2" aria-label="Phần luyện">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setParams({ tab: t.id }, { replace: true })}
            aria-current={tab === t.id ? "page" : undefined}
            className={`shrink-0 rounded-xl px-3 py-2 text-sm font-medium transition ${tab === t.id ? "bg-p-mint text-brand-800" : "text-slate-600 hover:bg-slate-100"}`}
          >
            <span aria-hidden>{t.icon}</span> {t.label}
          </button>
        ))}
      </nav>

      <div className="mt-4">
        {tab === "collocation" && <CollocationTab start={start} />}
        {tab === "family" && <FamilyTab start={start} />}
        {tab === "part5" && <Part5Tab start={start} />}
        {tab === "grammar" && <GrammarTab open={(l) => { setResult(null); setLesson(l); }} />}
      </div>
    </div>
  );
}
