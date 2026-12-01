import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { stories, storyByDay, type Story } from "../data/stories";
import { shuffleOptions } from "../domain/learn";
import { markDayKindDone } from "../domain/progress";
import { playScript, stopSpeech } from "../lib/speech";
import { update, useAppState } from "../lib/store";

/** Marker in progress.done[day] once that day's story is read (optional step, never gates the day). */
export const STORY_READ = "story";

const LETTERS = ["A", "B", "C", "D"] as const;
const plain = (s: string) => s.replace(/\*\*/g, "");

/** English with **pack words** highlighted. */
function Highlight({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 === 1 ? <mark key={i} className="rounded bg-amber-100 px-0.5 font-semibold text-slate-900">{part}</mark> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

function StoryReader({ story, onDone }: { story: Story; onDone: () => void }) {
  const [showAll, setShowAll] = useState(false);
  const [shown, setShown] = useState<Set<number>>(new Set());
  const questions = useMemo(() => story.questions.map((q) => shuffleOptions(q)), [story]);
  const [picks, setPicks] = useState<(number | null)[]>(() => story.questions.map(() => null));
  useEffect(() => () => stopSpeech(), []);

  const toggle = (i: number) =>
    setShown((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  const answered = picks.every((p) => p !== null);

  return (
    <article className="card p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">🍿 Truyện song ngữ · Ngày {story.day}</p>
      <h2 className="mt-1 text-xl font-extrabold text-slate-900">{story.title}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn-ghost !py-1.5"
          onClick={() => playScript(story.lines.map((l) => ({ speaker: l.speaker ? "W" : "M", text: plain(l.en) })))}
        >
          🔊 Nghe cả truyện
        </button>
        <button type="button" className="btn-ghost !py-1.5" onClick={() => setShowAll((v) => !v)}>
          {showAll ? "🙈 Ẩn tiếng Việt" : "🇻🇳 Hiện hết tiếng Việt"}
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-500">Đọc câu tiếng Anh trước, đoán nghĩa, rồi bấm vào câu để xem bản tiếng Việt. Từ tô vàng là từ vựng của hôm nay.</p>

      <ol className="mt-5 space-y-3">
        {story.lines.map((l, i) => {
          const open = showAll || shown.has(i);
          return (
            <li key={i}>
              <button type="button" onClick={() => toggle(i)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-left transition hover:border-brand-300">
                {l.speaker && <span className="mr-2 rounded-full bg-p-purple px-2 py-0.5 text-xs font-semibold text-violet-900">{l.speaker}</span>}
                <span className="text-[15px] leading-relaxed text-slate-900"><Highlight text={l.en} /></span>
                {open && <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{l.vi}</p>}
              </button>
            </li>
          );
        })}
      </ol>

      <section className="mt-6 border-t border-slate-100 pt-5" aria-labelledby="story-check">
        <h3 id="story-check" className="font-bold">Hỏi xoáy đáp xoay</h3>
        <ol className="mt-3 space-y-5">
          {questions.map((q, qi) => (
            <li key={qi}>
              <p className="font-semibold text-slate-900">{qi + 1}. {q.question}</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {q.options.map((o, oi) => {
                  const picked = picks[qi];
                  const style =
                    picked === null
                      ? "border-slate-200 bg-white hover:border-brand-300"
                      : oi === q.answer
                        ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                        : oi === picked
                          ? "border-rose-400 bg-rose-50 text-rose-800"
                          : "border-slate-200 bg-white opacity-60";
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={picked !== null}
                      onClick={() => setPicks((p) => p.map((v, i) => (i === qi ? oi : v)))}
                      className={`rounded-xl border px-4 py-2 text-left text-sm transition ${style}`}
                    >
                      <span className="mr-2 font-semibold text-slate-400">({LETTERS[oi]})</span>
                      {o}
                    </button>
                  );
                })}
              </div>
              {picks[qi] !== null && <p className="mt-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">💡 {q.explainVi}</p>}
            </li>
          ))}
        </ol>
        {answered && (
          <button type="button" className="btn-primary mt-5" onClick={onDone}>
            Xong truyện hôm nay ✓
          </button>
        )}
      </section>
    </article>
  );
}

/** Bilingual Gen Z stories: today's one first, earlier days can be reread. */
export function StoryPage() {
  const state = useAppState();
  const day = state.progress.day;
  const [params] = useSearchParams();
  const asked = Number(params.get("day"));
  const reached = stories.filter((s) => s.day <= day);
  const [current, setCurrent] = useState<number>(() => (storyByDay.has(asked) && asked <= day ? asked : (storyByDay.has(day) ? day : reached.at(-1)?.day ?? 0)));
  const [doneMsg, setDoneMsg] = useState(false);
  const story = storyByDay.get(current);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-extrabold tracking-tight">Truyện song ngữ</h1>
      <p className="mt-1 text-sm text-slate-500">Drama công sở hai tuần đầu đi làm của Minh. Mỗi ngày một tập, dùng lại từ vựng của ngày đó. Không bắt buộc, đọc cho vui là chính.</p>

      {reached.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Chọn tập">
          {reached.map((s) => (
            <button
              key={s.day}
              type="button"
              onClick={() => {
                setCurrent(s.day);
                setDoneMsg(false);
              }}
              className={`rounded-lg px-2.5 py-1 text-sm ${s.day === current ? "bg-brand-100 font-semibold text-brand-800" : "text-slate-600 hover:bg-slate-100"}`}
            >
              Tập {s.day}
            </button>
          ))}
        </div>
      )}

      <div className="mt-5">
        {story ? (
          <StoryReader
            key={story.day}
            story={story}
            onDone={() => {
              update((s) => ({ ...s, progress: markDayKindDone(s.progress, story.day, STORY_READ) }));
              setDoneMsg(true);
            }}
          />
        ) : (
          <p className="card p-6 text-slate-600">Truyện cho các ngày sau đang được viết tiếp. Đọc lại các tập cũ trong lúc chờ nhé.</p>
        )}
        {doneMsg && <p role="status" className="mt-3 text-sm font-semibold text-brand-700">✓ Đã đánh dấu đọc xong tập {current}.</p>}
      </div>
    </div>
  );
}
