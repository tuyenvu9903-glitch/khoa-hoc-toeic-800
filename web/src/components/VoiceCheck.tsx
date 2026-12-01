import { useCallback, useEffect, useState } from "react";
import { canSpeech, checkVoices, playScript, type VoiceStatus } from "../lib/speech";

/** Watches whether English voices are available (they can load late, or be installed while the page is open). */
export function useVoiceStatus(): { status: VoiceStatus | "checking"; recheck: () => void } {
  const [status, setStatus] = useState<VoiceStatus | "checking">("checking");
  const recheck = useCallback(() => {
    setStatus("checking");
    void checkVoices().then(setStatus);
  }, []);
  useEffect(() => {
    recheck();
    if (!canSpeech) return;
    const onChange = () => void checkVoices().then(setStatus);
    window.speechSynthesis.addEventListener("voiceschanged", onChange);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", onChange);
  }, [recheck]);
  return { status, recheck };
}

const PROBLEM: Record<Exclude<VoiceStatus, "ok">, string> = {
  unsupported: "Trình duyệt này không đọc được văn bản thành giọng nói, nên phần Nghe sẽ không có tiếng.",
  "no-voices": "Trình duyệt hỗ trợ đọc nhưng máy chưa có giọng đọc nào, nên phần Nghe sẽ không có tiếng.",
  "no-english": "Máy chỉ có giọng đọc của ngôn ngữ khác, chưa có giọng tiếng Anh, nên bài nghe sẽ đọc sai hoặc không có tiếng.",
};

/**
 * A clear warning (with how to fix it) when the device cannot read English aloud.
 * Shows nothing when voices are fine, unless `showTest` asks for a "listen to a test sentence" button.
 */
export function VoiceCheck({ status, recheck, showTest = false, className = "" }: { status: VoiceStatus | "checking"; recheck: () => void; showTest?: boolean; className?: string }) {
  const test = () => playScript([{ speaker: "W", text: "This is a sound check. If you can hear this, the listening section will work." }]);
  if (status === "checking") return null;
  if (status === "ok") {
    return showTest ? (
      <p className={`text-xs text-slate-500 ${className}`}>
        Giọng đọc tiếng Anh: sẵn sàng.{" "}
        <button type="button" className="font-medium text-brand-700 underline" onClick={test}>Nghe thử một câu</button> để chỉnh âm lượng.
      </p>
    ) : null;
  }
  return (
    <div role="alert" className={`rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 ${className}`}>
      <p className="font-semibold">🔇 Máy này chưa phát được bài nghe tiếng Anh</p>
      <p className="mt-1">{PROBLEM[status]}</p>
      <details className="mt-2">
        <summary className="cursor-pointer font-medium">Cách khắc phục</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Dễ nhất: mở trang này bằng <strong>Chrome</strong> hoặc <strong>Edge</strong> trên máy tính, hoặc Safari trên iPhone/iPad.</li>
          <li>Windows: Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng → chọn English (United States).</li>
          <li>Android: cài "Dịch vụ lời nói của Google", rồi vào Cài đặt → Hỗ trợ tiếp cận → Chuyển văn bản thành lời nói → tải giọng English.</li>
          <li>iPhone/iPad: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → English.</li>
          <li>Linux và trình duyệt mở bên trong ứng dụng khác (Zalo, Facebook…) thường không có giọng đọc: hãy mở bằng Chrome.</li>
        </ul>
        <p className="mt-2 text-xs">Lưu ý: giọng đọc của trình duyệt chỉ là giải pháp luyện tập, không giống hoàn toàn giọng thu âm của đề thi thật.</p>
      </details>
      <button type="button" className="btn-ghost mt-3 !py-1.5" onClick={recheck}>Kiểm tra lại</button>
    </div>
  );
}
