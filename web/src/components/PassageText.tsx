// Passage text with Part 6 blanks ("-------(131)-------") drawn as underlined gaps.
const BLANK = /(-------\(\d+\)-------)/;

export function PassageText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`whitespace-pre-line ${className}`}>
      {text.split(BLANK).map((part, i) => {
        const m = /^-------\((\d+)\)-------$/.exec(part);
        return m ? (
          <span key={i} className="mx-0.5 inline-block min-w-20 border-b-2 border-slate-500 px-1 text-center text-sm font-bold text-brand-700">
            ({m[1]})
          </span>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </div>
  );
}
