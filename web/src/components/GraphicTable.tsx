import type { Graphic } from "../data/listening";

/** The printed graphic of a Part 3/4 set ("Look at the graphic"): a small table. */
export function GraphicTable({ graphic, className = "" }: { graphic: Graphic; className?: string }) {
  return (
    <figure className={`overflow-x-auto rounded-xl border border-slate-200 bg-white ${className}`}>
      <figcaption className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800">{graphic.title}</figcaption>
      <table className="w-full text-left text-sm">
        <thead>
          <tr>
            {graphic.header.map((h) => (
              <th key={h} scope="col" className="px-3 py-1.5 font-semibold text-slate-600">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {graphic.rows.map((r, i) => (
            <tr key={i} className="border-t border-slate-100">
              {r.map((c, j) => (
                <td key={j} className="px-3 py-1.5 text-slate-800">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
