import { useCallback, useState } from "react";
import { clearExam, loadExam, saveExam, type ExamSnapshot } from "../lib/examSession";
import { Link } from "react-router-dom";
import { scorePaper, type ExamPaper } from "../domain/exam";
import { firstTestDay, miniTestUnlocked } from "../domain/progress";
import { buildMiniPaper, recordExam } from "../lib/papers";
import { localDateKey, markMissionDone } from "../lib/state";
import { StartLine } from "../components/Voice";
import { update, useAppState } from "../lib/store";
import { ExamReview } from "./exam/ExamReview";
import { ExamRunner } from "./exam/ExamRunner";

/** The weekly checkpoint, run in exam mode on material already studied. */
export function MiniTestPage() {
  const day = useAppState().progress.day;
  const unlocked = miniTestUnlocked(day);
  const [paper, setPaper] = useState<ExamPaper | null>(null);
  const [answers, setAnswers] = useState<Record<string, number> | null>(null);
  const [saved, setSaved] = useState(() => loadExam("mini"));
  const [resume, setResume] = useState<ExamSnapshot | undefined>(undefined);

  const start = () => {
    clearExam("mini");
    setSaved(null);
    setAnswers(null);
    setResume(undefined);
    setPaper(buildMiniPaper(day));
  };
  const snapshot = useCallback(
    (snap: ExamSnapshot) => {
      if (paper) saveExam({ kind: "mini", paper, snapshot: snap, savedAt: new Date().toISOString() });
    },
    [paper],
  );
  const [skipNote, setSkipNote] = useState<string | undefined>(undefined);
  const finish = (a: Record<string, number>, meta?: { listeningSkipped: boolean }) => {
    const skipped = meta?.listeningSkipped ?? false;
    setSkipNote(skipped ? "Bạn đã bỏ qua phần Nghe vì máy không có giọng đọc, nên bài này không có điểm tổng và không được lưu vào lịch sử điểm. Phần Đọc vẫn được chấm và câu sai đã vào Sổ lỗi." : undefined);
    clearExam("mini");
    setSaved(null);
    setAnswers(a);
    const r = scorePaper(paper!, a);
    update((s) =>
      markMissionDone(
        recordExam(s, paper!, a, skipped ? null : { listening: r.listening?.estimated ?? 5, reading: r.reading?.estimated ?? 5 }),
        localDateKey(new Date()),
        "mini_test",
      ),
    );
  };

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-extrabold tracking-tight">Mini test</h1>

      {!unlocked && (
        <div className="card mx-auto mt-5 max-w-2xl p-6 text-center">
          <p className="text-4xl" aria-hidden>🔒</p>
          <p className="mt-2 text-slate-700">Từ từ đã, chưa tới lúc kiểm tra. Mini test đầu tiên mở vào <strong>Ngày {firstTestDay()}</strong>, cuối tuần 1. Bạn đang ở Ngày {day}.</p>
          <Link to="/" className="btn-ghost mt-4">Về Dashboard</Link>
        </div>
      )}

      {unlocked && !paper && (
        <div className="card mx-auto mt-5 max-w-2xl p-6">
          <p className="text-slate-700">Bài kiểm tra cuối tuần làm theo đúng giao diện thi thật, chỉ gồm nội dung bạn đã học tới Ngày {day}:</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
            <li>Phần Nghe tự chạy, mỗi đoạn chỉ phát một lần.</li>
            <li>Phần Đọc có đồng hồ đếm ngược, phiếu trả lời và đánh dấu câu. Hết giờ bài tự nộp.</li>
            <li>Giải thích và điểm ước lượng hiện sau khi nộp. Câu sai được ghi vào Sổ lỗi.</li>
          </ul>
          <StartLine className="mt-4" />
          {saved ? (
            <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-semibold">⏸ Bạn có bài mini test đang làm dở ({Object.keys(saved.snapshot.answers).length} câu đã trả lời).</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="btn-primary" onClick={() => { setAnswers(null); setResume(saved.snapshot); setPaper(saved.paper); }}>Làm tiếp</button>
                <button className="btn-ghost" onClick={start}>Bỏ, làm đề mới</button>
              </div>
            </div>
          ) : (
            <button onClick={start} className="btn-primary mt-5">Vào phòng thi</button>
          )}
        </div>
      )}

      {paper && !answers && (
        <div className="mt-5">
          <ExamRunner
            paper={paper}
            resume={resume}
            onSnapshot={snapshot}
            onFinish={finish}
            onQuit={() => {
              setPaper(null);
              setSaved(loadExam("mini"));
            }}
          />
        </div>
      )}

      {paper && answers && (
        <div className="mt-5">
          <ExamReview
            paper={paper}
            answers={answers}
            note={skipNote}
          listeningSkipped={skipNote !== undefined}
            actions={
              <>
                <button onClick={start} className="btn-primary">Làm đề khác cho nóng</button>
                <Link to="/" className="btn-ghost">Về Dashboard</Link>
              </>
            }
          />
        </div>
      )}
    </div>
  );
}
