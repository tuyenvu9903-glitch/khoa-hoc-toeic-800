import { useState } from "react";
import { downloadText } from "../lib/download";
import { localDateKey } from "../lib/state";
import { brokenCopy, getLoadError } from "../lib/store";

/**
 * The saved progress could not be read at start-up. The app runs on an empty state, and its first
 * save replaces the stored value, so a copy was kept aside (store.ts); this lets the learner take it.
 */
export function LoadProblem() {
  const [hidden, setHidden] = useState(false);
  const error = getLoadError();
  if (!error || hidden) return null;
  const copy = brokenCopy();
  return (
    <div role="alert" className="mx-auto mt-4 max-w-3xl rounded-xl bg-p-coral px-4 py-3 text-sm text-rose-800">
      <p className="font-semibold">Không đọc được tiến độ đã lưu trong trình duyệt này.</p>
      <p className="mt-1">
        Dữ liệu cũ bị hỏng ({error}) nên ứng dụng đang chạy với tiến độ trống. Bản dữ liệu cũ đã được giữ lại riêng
        {copy ? "; hãy tải nó về và cất đi trước khi học tiếp" : ", nhưng không đọc lại được"}. Nếu bạn có file sao lưu, hãy
        nhập nó ở trang Dữ liệu (tạo hồ sơ trước nếu ứng dụng hỏi).
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {copy && (
          <button type="button" className="btn-primary" onClick={() => downloadText(`toeic800-du-lieu-hong-${localDateKey()}.json`, copy)}>
            Tải bản dữ liệu cũ
          </button>
        )}
        <button type="button" className="btn-ghost" onClick={() => setHidden(true)}>
          Đã hiểu
        </button>
      </div>
    </div>
  );
}
