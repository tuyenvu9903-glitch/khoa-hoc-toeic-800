// Original flat illustrations for Listening Part 1, drawn in code (no photos, nothing to license).
// Every scene uses a 320×200 canvas; people are built from the same simple Figure.
import type { ReactElement } from "react";
import type { Part1Scene as SceneId } from "../data/part1";

type Pt = [number, number];

const C = {
  wall: "#eef2f7",
  floor: "#d6dce5",
  wood: "#b9895b",
  woodDark: "#8a6240",
  dark: "#475569",
  ink: "#334155",
  skin: "#f1c7a1",
  skin2: "#c98f63",
  hair: "#3b2a20",
  hair2: "#7a4a2a",
  green: "#4f9d69",
  sky: "#dbeafe",
  grass: "#b7dca8",
  water: "#9cc9f5",
  white: "#ffffff",
};

type FigureProps = {
  /** Hip position. */
  x: number;
  hipY: number;
  /** Standing (feet 50 below the hips) or sitting on a seat at hip height, facing left/right. */
  pose?: { sit: true; facing: 1 | -1; floorY: number } | { sit?: false; feet?: [Pt, Pt] };
  shirt: string;
  pants?: string;
  skin?: string;
  hair?: string;
  longHair?: boolean;
  /** Elbow and hand of the arm on the viewer's left and right. */
  armL: [Pt, Pt];
  armR: [Pt, Pt];
};

function Figure({ x, hipY, pose = {}, shirt, pants = C.ink, skin = C.skin, hair = C.hair, longHair, armL, armR }: FigureProps) {
  const headY = hipY - 57;
  const shoulderY = hipY - 38;
  const legs: [Pt, Pt][] = pose.sit
    ? [-4, 4].map((d) => {
        const knee: Pt = [x + pose.facing * 24, hipY + d * 0.2];
        return [knee, [x + pose.facing * 27 + d, pose.floorY]] as [Pt, Pt];
      })
    : (pose.feet ?? [
        [x - 7, hipY + 50],
        [x + 7, hipY + 50],
      ]).map((f) => [[(x + f[0]) / 2, (hipY + f[1]) / 2], f] as [Pt, Pt]);
  const arm = (sx: number, [e, h]: [Pt, Pt]) => (
    <g>
      <polyline points={`${sx},${shoulderY} ${e[0]},${e[1]} ${h[0]},${h[1]}`} fill="none" stroke={shirt} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={h[0]} cy={h[1]} r={3.6} fill={skin} />
    </g>
  );
  return (
    <g>
      {legs.map(([k, f], i) => (
        <g key={i}>
          <polyline points={`${x + (i ? 4 : -4)},${hipY} ${k[0]},${k[1]} ${f[0]},${f[1]}`} fill="none" stroke={pants} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx={f[0] + (pose.sit ? pose.facing * 4 : 0)} cy={f[1] + 2} rx={6} ry={3} fill="#1f2937" />
        </g>
      ))}
      {longHair && <rect x={x - 12.5} y={headY - 4} width={25} height={26} rx={8} fill={hair} />}
      <rect x={x - 12} y={hipY - 44} width={24} height={48} rx={8} fill={shirt} />
      <rect x={x - 3} y={headY + 8} width={6} height={8} fill={skin} />
      <circle cx={x} cy={headY} r={11} fill={skin} />
      <path d={`M ${x - 11.5} ${headY - 1} a 11.5 11.5 0 0 1 23 0 z`} fill={hair} />
      {arm(x - 9, armL)}
      {arm(x + 9, armR)}
    </g>
  );
}

const Room = ({ floorY = 168 }: { floorY?: number }) => (
  <>
    <rect width={320} height={200} fill={C.wall} />
    <rect y={floorY} width={320} height={200 - floorY} fill={C.floor} />
  </>
);

function Chair({ x, seatY, floorY, back }: { x: number; seatY: number; floorY: number; back: "left" | "right" }) {
  const bx = back === "left" ? x - 2 : x + 34;
  return (
    <g fill={C.dark}>
      <rect x={x} y={seatY} width={36} height={6} rx={2} />
      <rect x={bx} y={seatY - 40} width={6} height={46} rx={2} />
      <rect x={x + 3} y={seatY + 6} width={4} height={floorY - seatY - 6} />
      <rect x={x + 29} y={seatY + 6} width={4} height={floorY - seatY - 6} />
    </g>
  );
}

function Desk({ x1, x2, y, floorY }: { x1: number; x2: number; y: number; floorY: number }) {
  return (
    <g>
      <rect x={x1} y={y} width={x2 - x1} height={7} rx={2} fill={C.wood} />
      <rect x={x1 + 6} y={y + 7} width={6} height={floorY - y - 7} fill={C.woodDark} />
      <rect x={x2 - 12} y={y + 7} width={6} height={floorY - y - 7} fill={C.woodDark} />
    </g>
  );
}

function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g>
      <circle cx={x - 7 * s} cy={y - 14 * s} r={9 * s} fill={C.green} />
      <circle cx={x + 7 * s} cy={y - 16 * s} r={9 * s} fill={C.green} />
      <circle cx={x} cy={y - 24 * s} r={9 * s} fill="#5fb07a" />
      <polygon points={`${x - 11 * s},${y - 6 * s} ${x + 11 * s},${y - 6 * s} ${x + 8 * s},${y + 12 * s} ${x - 8 * s},${y + 12 * s}`} fill="#c2703d" />
    </g>
  );
}

const Book = ({ x, y, h, color }: { x: number; y: number; h: number; color: string }) => <rect x={x} y={y - h} width={7} height={h} fill={color} />;
const BOOK_COLORS = ["#ef8f6b", "#6b9ae8", "#f2c14e", "#7cc49a", "#b48ae0", "#e86b8f"];

function Books({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const out: ReactElement[] = [];
  for (let x = x1, i = 0; x + 7 <= x2; x += 9, i++) {
    out.push(<Book key={x} x={x} y={y} h={22 + ((i * 7) % 9)} color={BOOK_COLORS[i % BOOK_COLORS.length]!} />);
  }
  return <>{out}</>;
}

function Car({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <rect x={x + 14} y={y - 30} width={44} height={18} rx={7} fill={color} />
      <rect x={x + 19} y={y - 27} width={15} height={11} rx={2} fill={C.sky} />
      <rect x={x + 38} y={y - 27} width={15} height={11} rx={2} fill={C.sky} />
      <rect x={x} y={y - 16} width={76} height={18} rx={6} fill={color} />
      <circle cx={x + 17} cy={y + 3} r={8} fill="#1f2937" />
      <circle cx={x + 59} cy={y + 3} r={8} fill="#1f2937" />
      <circle cx={x + 17} cy={y + 3} r={3} fill="#9ca3af" />
      <circle cx={x + 59} cy={y + 3} r={3} fill="#9ca3af" />
    </g>
  );
}

function Tree({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 4} y={y - 30} width={8} height={30} fill={C.woodDark} />
      <circle cx={x} cy={y - 44} r={20} fill={C.green} />
    </g>
  );
}

const SCENES: Record<SceneId, () => ReactElement> = {
  laptop: () => (
    <>
      <Room />
      <rect x={24} y={26} width={70} height={60} fill={C.sky} stroke={C.dark} strokeWidth={4} />
      <line x1={59} y1={26} x2={59} y2={86} stroke={C.dark} strokeWidth={3} />
      <line x1={24} y1={56} x2={94} y2={56} stroke={C.dark} strokeWidth={3} />
      <Chair x={108} seatY={128} floorY={168} back="left" />
      <Desk x1={150} x2={300} y={118} floorY={168} />
      <polygon points="226,118 240,82 245,84 232,118" fill={C.ink} />
      <rect x={186} y={113} width={46} height={5} rx={1} fill={C.dark} />
      <rect x={262} y={102} width={13} height={16} rx={2} fill="#e86b6b" />
      <path d="M 275 106 q 7 0 7 5 q 0 5 -7 5" fill="none" stroke="#e86b6b" strokeWidth={3} />
      <Figure x={128} hipY={124} pose={{ sit: true, facing: 1, floorY: 168 }} shirt="#6b9ae8" longHair hair={C.hair2} armL={[[150, 104], [192, 112]]} armR={[[158, 100], [200, 110]]} />
    </>
  ),
  watering: () => (
    <>
      <rect width={320} height={200} fill={C.sky} />
      <rect y={150} width={320} height={50} fill={C.grass} />
      <Plant x={192} y={170} />
      <Plant x={238} y={170} />
      <Plant x={284} y={170} />
      <rect x={148} y={96} width={28} height={20} rx={4} fill="#3aa0c8" />
      <path d="M 152 96 q 10 -14 20 0" fill="none" stroke="#3aa0c8" strokeWidth={4} />
      <line x1={174} y1={102} x2={194} y2={90} stroke="#3aa0c8" strokeWidth={5} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={192 + i * 3} y1={98 + i * 4} x2={190 + i * 3} y2={140 + i * 2} stroke="#5aa9e6" strokeWidth={2} strokeDasharray="4 5" />
      ))}
      <Figure x={110} hipY={128} shirt="#e8a94e" armL={[[97, 110], [96, 128]]} armR={[[134, 106], [152, 98]]} />
    </>
  ),
  meetingRoom: () => (
    <>
      <Room />
      <rect x={108} y={22} width={104} height={52} fill={C.white} stroke="#94a3b8" strokeWidth={4} />
      {[92, 136, 180, 224].map((x) => (
        <rect key={x} x={x - 12} y={86} width={24} height={34} rx={4} fill="#5b7bb5" />
      ))}
      <Desk x1={70} x2={250} y={116} floorY={168} />
      <Chair x={30} seatY={130} floorY={168} back="left" />
      <Chair x={254} seatY={130} floorY={168} back="right" />
      <Plant x={300} y={156} s={1.1} />
    </>
  ),
  handshake: () => (
    <>
      <Room />
      <rect x={30} y={30} width={44} height={56} fill="#cbd5e1" />
      <rect x={250} y={30} width={44} height={56} fill="#cbd5e1" />
      <Figure x={118} hipY={118} shirt="#2f4a7a" armL={[[106, 100], [106, 118]]} armR={[[142, 98], [158, 100]]} />
      <rect x={94} y={118} width={26} height={19} rx={3} fill={C.woodDark} />
      <path d="M 101 118 v -4 h 12 v 4" fill="none" stroke={C.woodDark} strokeWidth={3} />
      <Figure x={202} hipY={118} shirt="#4b5563" skin={C.skin2} armL={[[178, 98], [162, 100]]} armR={[[214, 100], [214, 118]]} />
    </>
  ),
  ladder: () => (
    <>
      <Room floorY={170} />
      <rect x={112} y={18} width={120} height={152} fill={C.woodDark} />
      <rect x={118} y={24} width={108} height={140} fill="#f5e6d3" />
      {[58, 96, 134, 164].map((y) => (
        <rect key={y} x={118} y={y} width={108} height={5} fill={C.woodDark} />
      ))}
      <Books x1={122} x2={222} y={58} />
      <Books x1={122} x2={222} y={96} />
      <Books x1={122} x2={222} y={134} />
      <line x1={250} y1={170} x2={214} y2={26} stroke="#9aa5b4" strokeWidth={5} strokeLinecap="round" />
      <line x1={272} y1={170} x2={236} y2={26} stroke="#9aa5b4" strokeWidth={5} strokeLinecap="round" />
      {[0.15, 0.32, 0.49, 0.66, 0.83].map((t) => (
        <line key={t} x1={250 - 36 * t} y1={170 - 144 * t} x2={272 - 36 * t} y2={170 - 144 * t} stroke="#9aa5b4" strokeWidth={4} />
      ))}
    </>
  ),
  cart: () => (
    <>
      <rect width={320} height={200} fill="#e5e7eb" />
      <rect y={168} width={320} height={32} fill="#c7ccd4" />
      {[40, 80, 120].map((y) => (
        <rect key={y} x={200} y={y} width={120} height={4} fill="#94a3b8" />
      ))}
      <rect x={210} y={20} width={26} height={20} fill="#d4a373" />
      <rect x={250} y={60} width={30} height={20} fill="#d4a373" />
      <rect x={282} y={100} width={30} height={20} fill="#d4a373" />
      <rect x={150} y={150} width={104} height={7} rx={2} fill={C.dark} />
      <line x1={152} y1={152} x2={146} y2={98} stroke={C.dark} strokeWidth={5} strokeLinecap="round" />
      <circle cx={164} cy={162} r={6} fill="#1f2937" />
      <circle cx={240} cy={162} r={6} fill="#1f2937" />
      <rect x={160} y={118} width={42} height={32} fill="#d4a373" stroke="#b07d4f" />
      <rect x={206} y={124} width={40} height={26} fill="#d4a373" stroke="#b07d4f" />
      <rect x={170} y={92} width={28} height={26} fill="#e2b787" stroke="#b07d4f" />
      <Figure x={110} hipY={118} pose={{ feet: [[96, 168], [126, 168]] }} shirt="#3f8f6b" armL={[[124, 98], [144, 104]]} armR={[[130, 94], [146, 100]]} />
    </>
  ),
  parkedCars: () => (
    <>
      <rect width={320} height={200} fill={C.sky} />
      <rect y={92} width={320} height={30} fill={C.grass} />
      <Tree x={50} y={110} />
      <Tree x={160} y={110} />
      <Tree x={270} y={110} />
      <rect y={118} width={320} height={16} fill="#cbd5e1" />
      <rect y={134} width={320} height={66} fill="#6b7280" />
      {[10, 70, 130, 190, 250, 310].map((x) => (
        <rect key={x} x={x} y={182} width={30} height={4} fill="#f3f4f6" />
      ))}
      <Car x={14} y={150} color="#e86b6b" />
      <Car x={118} y={150} color="#5b7bb5" />
      <Car x={222} y={150} color="#f2c14e" />
    </>
  ),
  whiteboard: () => (
    <>
      <Room />
      <rect x={120} y={26} width={176} height={90} fill={C.white} stroke="#94a3b8" strokeWidth={4} />
      <path d="M 196 46 q 6 -6 12 0 t 12 0 t 12 0 t 12 0 t 12 0" fill="none" stroke="#3b6fd8" strokeWidth={2.5} />
      <path d="M 196 62 q 6 -6 12 0 t 12 0 t 12 0 t 12 0" fill="none" stroke="#3b6fd8" strokeWidth={2.5} />
      <path d="M 196 78 q 6 -6 12 0 t 12 0" fill="none" stroke="#3b6fd8" strokeWidth={2.5} />
      <Figure x={170} hipY={120} shirt="#b48ae0" longHair armL={[[160, 100], [160, 118]]} armR={[[190, 90], [216, 80]]} />
      <rect x={215} y={73} width={4} height={11} rx={1} fill="#1f2937" transform="rotate(30 217 78)" />
    </>
  ),
  dock: () => (
    <>
      <rect width={320} height={200} fill={C.sky} />
      <rect y={108} width={320} height={92} fill={C.water} />
      {[130, 160, 190].map((y) => (
        <path key={y} d={`M 150 ${y} q 10 -5 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0`} fill="none" stroke="#e0efff" strokeWidth={2} />
      ))}
      <rect x={0} y={98} width={140} height={12} fill={C.wood} />
      {[10, 50, 90, 130].map((x) => (
        <rect key={x} x={x} y={110} width={8} height={60} fill={C.woodDark} />
      ))}
      <rect x={60} y={80} width={8} height={20} fill={C.woodDark} />
      <rect x={124} y={80} width={8} height={20} fill={C.woodDark} />
      <polygon points="150,116 238,116 224,138 162,138" fill={C.white} stroke="#64748b" strokeWidth={2} />
      <polygon points="156,154 252,154 238,176 168,176" fill="#e86b6b" stroke="#64748b" strokeWidth={2} />
      <path d="M 128 84 Q 140 112 154 118" fill="none" stroke="#8a6240" strokeWidth={2.5} />
      <path d="M 64 84 Q 110 150 160 156" fill="none" stroke="#8a6240" strokeWidth={2.5} />
    </>
  ),
  phone: () => (
    <>
      <Room />
      <Chair x={108} seatY={128} floorY={168} back="left" />
      <Desk x1={150} x2={300} y={118} floorY={168} />
      <rect x={232} y={74} width={54} height={36} rx={3} fill={C.ink} />
      <rect x={236} y={78} width={46} height={28} fill="#93b7e8" />
      <rect x={255} y={110} width={8} height={8} fill={C.ink} />
      <rect x={180} y={114} width={40} height={4} rx={1} fill={C.dark} />
      <Figure x={128} hipY={124} pose={{ sit: true, facing: 1, floorY: 168 }} shirt="#e86b6b" skin={C.skin2} armL={[[150, 108], [176, 114]]} armR={[[152, 92], [140, 72]]} />
      <rect x={136} y={60} width={7} height={17} rx={2} fill="#1f2937" />
    </>
  ),
  cafe: () => (
    <>
      <Room />
      <rect x={40} y={24} width={240} height={10} fill="#e2c9a6" />
      <Chair x={72} seatY={130} floorY={168} back="left" />
      <Chair x={212} seatY={130} floorY={168} back="right" />
      <ellipse cx={160} cy={116} rx={42} ry={6} fill={C.wood} />
      <rect x={157} y={120} width={6} height={46} fill={C.woodDark} />
      <ellipse cx={160} cy={167} rx={18} ry={3} fill={C.woodDark} />
      <rect x={140} y={102} width={10} height={12} rx={2} fill={C.white} stroke="#94a3b8" />
      <rect x={170} y={102} width={10} height={12} rx={2} fill={C.white} stroke="#94a3b8" />
      <Figure x={96} hipY={126} pose={{ sit: true, facing: 1, floorY: 168 }} shirt="#7cc49a" longHair armL={[[112, 110], [134, 112]]} armR={[[118, 104], [138, 108]]} />
      <Figure x={224} hipY={126} pose={{ sit: true, facing: -1, floorY: 168 }} shirt="#f2c14e" longHair hair={C.hair2} skin={C.skin2} armL={[[202, 104], [182, 108]]} armR={[[208, 110], [186, 112]]} />
    </>
  ),
  shelfReach: () => (
    <>
      <Room />
      <rect x={176} y={14} width={90} height={154} fill={C.woodDark} />
      <rect x={181} y={18} width={80} height={146} fill="#f5e6d3" />
      {[50, 92, 132].map((y) => (
        <rect key={y} x={181} y={y} width={80} height={5} fill={C.woodDark} />
      ))}
      {[186, 198, 210, 222, 234, 246].map((x, i) => (
        <rect key={x} x={x} y={24} width={9} height={26} fill={BOOK_COLORS[i]!} />
      ))}
      {[186, 204, 222, 240].map((x, i) => (
        <rect key={x} x={x} y={100} width={14} height={32} fill={BOOK_COLORS[(i + 2) % 6]!} />
      ))}
      <Figure
        x={150}
        hipY={114}
        pose={{ feet: [[144, 166], [156, 166]] }}
        shirt="#e86b8f"
        longHair
        armL={[[140, 96], [140, 114]]}
        armR={[[170, 60], [186, 36]]}
      />
    </>
  ),
};

/** One Part 1 picture. `alt` is read by screen readers. */
export function Part1Picture({ scene, alt, className = "" }: { scene: SceneId; alt: string; className?: string }) {
  const Scene = SCENES[scene];
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={alt} className={`w-full rounded-xl border border-slate-200 bg-white ${className}`}>
      <Scene />
    </svg>
  );
}

export const sceneIds = Object.keys(SCENES) as SceneId[];
