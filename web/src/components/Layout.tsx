import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAppState } from "../lib/store";
import { Celebrations } from "./Celebrations";
import { LevelChip } from "./GameCards";
import { Mascot } from "./Mascot";

/** The six main destinations (sidebar on desktop, bottom bar on phones). */
const MAIN = [
  { to: "/", label: "Trang chủ", short: "Trang chủ", icon: "🏠", end: true },
  { to: "/vocab", label: "Từ vựng", short: "Từ vựng", icon: "📚", end: false },
  { to: "/listening", label: "Nghe", short: "Nghe", icon: "🎧", end: false },
  { to: "/reading", label: "Đọc & Ngữ pháp", short: "Đọc", icon: "📖", end: false },
  { to: "/progress", label: "Tiến độ", short: "Tiến độ", icon: "📈", end: false },
  { to: "/exam", label: "Thi thử", short: "Thi thử", icon: "📝", end: false },
];

/** Contextual links, kept out of the main navigation. */
const MORE = [
  { to: "/today", label: "Bài học hôm nay", icon: "✅" },
  { to: "/library", label: "Kho luyện thêm", icon: "🧰" },
  { to: "/story", label: "Truyện song ngữ", icon: "🍿" },
  { to: "/achievements", label: "Thành tích", icon: "🏆" },
  { to: "/errors", label: "Sổ lỗi", icon: "📒" },
  { to: "/plan", label: "Lộ trình 56 ngày", icon: "🗓️" },
  { to: "/settings", label: "Cài đặt & dữ liệu", icon: "⚙️" },
];

const sideLink = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
    isActive ? "bg-p-mint text-brand-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  }`;

export function Layout() {
  const { profile, game } = useAppState();
  // Phones: the other pages sit in a "Thêm" menu with their names, like the desktop sidebar
  // (a row of bare icons had no names on a touch screen, where tooltips never show).
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);
  return (
    <div className="min-h-screen lg:flex">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-slate-200 bg-white px-3 py-5 lg:flex">
        <NavLink to="/" className="mb-6 flex items-center gap-2 px-2 font-bold tracking-tight">
          <Mascot mood="happy" size={40} />
          <span className="leading-tight">
            TOEIC 800
            <span className="block text-[11px] font-medium text-slate-500">học vui, điểm thật</span>
          </span>
        </NavLink>
        <nav aria-label="Điều hướng chính" className="space-y-1">
          {MAIN.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={sideLink}>
              <span aria-hidden className="text-lg">{l.icon}</span>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="my-4 border-t border-slate-200" />
        <nav aria-label="Liên kết khác" className="space-y-1">
          {MORE.map((l) => (
            <NavLink key={l.to} to={l.to} className={sideLink}>
              <span aria-hidden>{l.icon}</span>
              {l.label}
            </NavLink>
          ))}
        </nav>
        {profile && (
          <div className="mt-auto space-y-2">
          <LevelChip xp={game.xp} />
          <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-sm text-slate-600">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-p-mint text-xs font-bold text-brand-800" aria-hidden>
              {profile.displayName.slice(0, 1).toUpperCase()}
            </span>
            <span className="truncate">{profile.displayName}</span>
          </div>
          </div>
        )}
      </aside>

      <div className="min-w-0 flex-1">
        {/* Mobile / tablet top bar */}
        <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-slate-200 bg-white px-4 py-2.5 lg:hidden">
          <NavLink to="/" className="flex items-center gap-1.5 font-bold tracking-tight">
            <Mascot mood="happy" size={32} />
            <span className="hidden min-[400px]:inline">TOEIC 800</span>
          </NavLink>
          <LevelChip xp={game.xp} compact />
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="more-menu"
            className={`relative z-30 ml-auto flex h-11 items-center gap-1.5 rounded-xl border px-3 text-sm font-semibold ${menu ? "border-brand-300 bg-p-mint text-brand-800" : "border-slate-200 text-slate-700"}`}
          >
            <span aria-hidden>{menu ? "✕" : "☰"}</span> Thêm
          </button>
          {menu && (
            <>
              <button type="button" aria-label="Đóng menu" className="fixed inset-0 z-10 bg-slate-900/30" onClick={() => setMenu(false)} />
              <nav id="more-menu" aria-label="Liên kết khác" className="absolute inset-x-0 top-full z-20 max-h-[70vh] space-y-1 overflow-y-auto border-b border-slate-200 bg-white px-3 py-2 shadow-lg">
                {MORE.map((l) => (
                  <NavLink key={l.to} to={l.to} onClick={() => setMenu(false)} className={({ isActive }) => `${sideLink({ isActive })} !py-3 !text-base`}>
                    <span aria-hidden className="text-lg">{l.icon}</span>
                    {l.label}
                  </NavLink>
                ))}
              </nav>
            </>
          )}
        </header>

        <main className="mx-auto max-w-6xl px-4 pb-32 pt-6 animate-in lg:px-8 lg:pb-10">
          <Outlet />
        </main>
        <Celebrations />

        {/* Mobile bottom navigation */}
        <nav
          aria-label="Điều hướng chính"
          className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-6 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
        >
          {MAIN.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `flex min-h-16 flex-col items-center justify-center gap-0.5 text-xs font-medium ${isActive ? "text-brand-800" : "text-slate-500"}`
              }
            >
              {({ isActive }) => (
                <>
                  <span aria-hidden className={`grid h-8 w-11 place-items-center rounded-full text-xl ${isActive ? "bg-p-mint" : ""}`}>{l.icon}</span>
                  {l.short}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
