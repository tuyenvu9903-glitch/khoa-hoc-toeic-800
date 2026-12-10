import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { fullTests, type FullTest } from "../data/fullTests";
import { scorePaper, type ExamPaper } from "../domain/exam";
import { clearExam, loadExam, saveExam, type ExamSnapshot } from "../lib/examSession";
import { buildFullTest, buildShortMock, recordExam } from "../lib/papers";
import { update, useAppState } from "../lib/store";
import { ExamReview } from "./exam/ExamReview";
import { ExamRunner } from "./exam/ExamRunner";

/** Mock tests follow the plan: the short mock opens in week 5 (day 29); full tests open later (see fullTests). */
export const MOCK_FROM_DAY = 29;

export function MockTestPage() {
  const state = useAppState();
  const day = state.progress.day;
  const unlocked = day >= MOCK_FROM_DAY;
  const [paper, setPaper] = useState<ExamPaper | null>(null);
  const [resume, setResume] = useState<ExamSnapshot | undefined>(undefined);
  const [answers, setAnswers] = useState<Record<string, number> | null>(null);
  const [saved, setSaved] = useState(() => loadExam("mock"));
  const history = state.scores.filter((s) => s.source.includes("mock") || s.source.startsWith("full-")).slice(-6).reverse();
  const lastScore = (t: FullTest) => [...state.scores].reverse().find((s) => s.source.startsWith(`${t.id}@`));

  const begin = (p: ExamPaper, snapshot?: ExamSnapshot) => {
    setAnswers(null);
    setResume(snapshot);
    setPaper(p);
  };
  const discardSaved = () => {
    clearExam("mock");
    setSaved(null);
  };
  const [skipNote, setSkipNote] = useState<string | undefined>(undefined);
  const finish = (a: Record<string, number>, meta?: { listeningSkipped: boolean }) => {
    const skipped = meta?.listeningSkipped ?? false;
    setSkipNote(skipped ? "Bạn đã bỏ qua phần Nghe vì máy không có giọng đọc, nên bài này không có điểm tổng và không được lưu vào lịch sử điểm. Phần Đọc vẫn được chấm và câu sai đã vào Sổ lỗi." : undefined);
    clearExam("mock");
    setSaved(null);
    setAnswers(a);
    const r = scorePaper(paper!, a);
    update((s) => recordExam(s, paper!, a, skipped ? null : { listening: r.listening?.estimated ?? 5, reading: r.reading?.estimated ?? 5 }));
  };
  const snapshot = useCallback(
    (snap: ExamSnapshot) => {
      if (paper) saveExam({ kind: "mock", paper, snapshot: snap, savedAt: new Date().toISOString() });
    },
    [paper],
  );

  if (paper && !answers) {
    return (
      <div className="mx-auto max-w-6xl">
        <ExamRunner
          paper={paper}
          resume={resume}
          onSnapshot={snapshot}
          onFinish={finish}
          onQuit={() => {
            setPaper(null);
            setSaved(loadExam("mock"));
          }}
        />
      </div>
    );
  }
  if (paper && answers) {
    return (
      <div className="mx-auto max-w-6xl">
        <ExamReview
          paper={paper}
          answers={answers}
          note={skipNote}
          listeningSkipped={skipNote !== undefined}
          actions={
            <>
              <button onClick={() => setPaper(null)} className="btn-primary">Xong</button>
              <Link to="/" className="btn-ghost">Về Dashboard</Link>
            </>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-extrabold tracking-tight">Thi thử</h1>
      <p className="mt-1 text-sm text-slate-500">
        Làm bài như thi thật: Nghe tự chạy một lần, Đọc có giờ và tự nộp. Điểm quy đổi là ước lượng, không phải điểm chính thức ETS.
      </p>

      {saved && (
        <section className="card mt-5 border-amber-300 bg-amber-50 p-5" aria-labelledby="resume-title">
          <h2 id="resume-title" className="font-bold text-amber-900">⏸ Bài thi đang làm dở: {saved.paper.title}</h2>
          <p className="mt-1 text-sm text-amber-900">
            Đã trả lời {Object.keys(saved.snapshot.answers).length} câu, lưu lúc {new Date(saved.savedAt).toLocaleString("vi-VN")}.
            {saved.snapshot.readingDeadline !== null && " Đồng hồ phần Đọc vẫn chạy trong lúc bạn rời trang."}
            {saved.snapshot.sectionIndex === 0 && saved.snapshot.started && " Phần Nghe sẽ phát lại từ đoạn đang dở."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="btn-primary" onClick={() => begin(saved.paper, saved.snapshot)}>Làm tiếp</button>
            <button className="btn-ghost" onClick={discardSaved}>Bỏ bài này</button>
          </div>
        </section>
      )}

      <h2 className="mt-6 text-sm font-semibold text-slate-500">🏁 Đề đầy đủ: 200 câu, 120 phút (Nghe 100 câu / khoảng 45 phút, Đọc 100 câu / 75 phút)</h2>
      <section className="mt-3 grid gap-4 sm:grid-cols-3">
        {fullTests.map((t) => {
          const open = day >= t.unlockDay;
          const last = lastScore(t);
          return (
            <div key={t.id} className={`card flex flex-col p-5 ${open ? "" : "opacity-60"}`}>
              <h3 className="font-bold">{t.title}</h3>
              <p className="mt-1 flex-1 text-sm text-slate-600">
                {open ? "Đủ 7 Part, không trùng câu với 2 đề còn lại." : `🔒 Mở từ Ngày ${t.unlockDay}. Bạn đang ở Ngày ${day}.`}
                {last && (
                  <>
                    <br />
                    Lần gần nhất: <strong>{last.total}</strong> (Nghe {last.listening} · Đọc {last.reading}), ước lượng.
                  </>
                )}
              </p>
              <button onClick={() => begin(buildFullTest(t))} disabled={!open || saved !== null} className="btn-primary mt-4 self-start">
                {last ? "Làm lại" : "Vào phòng thi"}
              </button>
            </div>
          );
        })}
      </section>
      {saved && <p className="mt-2 text-xs text-slate-500">Làm xong hoặc bỏ bài đang dở trước khi bắt đầu đề khác.</p>}

      <h2 className="mt-6 text-sm font-semibold text-slate-500">📝 Đề rút gọn</h2>
      <section className="card mt-3 p-5">
        {!unlocked && (
          <p className="mb-3 rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
            🔒 Theo lộ trình, đề rút gọn mở từ <strong>Ngày {MOCK_FROM_DAY}</strong> (tuần 5). Bạn đang ở Ngày {day}. Trước đó, hãy làm Mini test cuối mỗi tuần.
          </p>
        )}
        <p className="text-sm text-slate-600">
          Khoảng 50 câu, đủ 7 Part: Nghe 25 câu (Part 1–4, khoảng 20 phút), Đọc khoảng 25 câu (Part 5–7, tính giờ theo nhịp thi thật). Mỗi lần làm là một đề trộn mới từ các bài đã học tới.
        </p>
        <button onClick={() => begin(buildShortMock(day))} disabled={!unlocked || saved !== null} className="btn-primary mt-4">
          Vào phòng thi
        </button>
      </section>

      {history.length > 0 && (
        <section className="card mt-5 p-5">
          <h2 className="font-bold">Lần thi gần đây</h2>
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {history.map((h) => (
              <li key={h.at} className="flex justify-between gap-3 py-2">
                <span>
                  {new Date(h.at).toLocaleDateString("vi-VN")} · {fullTests.find((t) => h.source.startsWith(`${t.id}@`))?.title ?? "Đề rút gọn"}
                </span>
                <span>
                  Nghe {h.listening} · Đọc {h.reading} · <strong>{h.total}</strong>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-slate-500">Điểm quy đổi từ số câu đúng theo bảng ước lượng của app, không phải điểm ETS.</p>
        </section>
      )}
    </div>
  );
}
