import { Link } from "react-router-dom";
import { storyByDay } from "../data/stories";

/** A light link to the day's bilingual story: just for fun, never a step of the day. */
export function StoryTeaser({ day, className = "" }: { day: number; className?: string }) {
  const story = storyByDay.get(day);
  if (!story) return null;
  return (
    <Link
      to={`/story?day=${day}`}
      className={`flex items-center gap-3 rounded-2xl border border-dashed border-violet-200 bg-p-purple/60 px-4 py-3 transition hover:border-violet-300 ${className}`}
    >
      <span className="text-2xl" aria-hidden>🍿</span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold uppercase tracking-wide text-violet-700">Giải lao · đọc cho vui</span>
        <span className="block truncate font-semibold text-slate-900">{story.title}</span>
      </span>
      <span className="shrink-0 text-sm font-medium text-violet-700">Đọc →</span>
    </Link>
  );
}
