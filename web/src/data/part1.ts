// TOEIC Listening Part 1 (Photographs). Original statements written for this app. The pictures are
// original flat illustrations drawn in code (components/Part1Scene.tsx), not photos, so there is
// nothing to license. Statements are read by the browser's speech synthesis.
import type { Speaker } from "./listening";

/** The scenes drawn in components/Part1Scene.tsx. */
export const PART1_SCENES = [
  "laptop",
  "watering",
  "meetingRoom",
  "handshake",
  "ladder",
  "cart",
  "parkedCars",
  "whiteboard",
  "dock",
  "phone",
  "cafe",
  "shelfReach",
] as const;
export type Part1Scene = (typeof PART1_SCENES)[number];

/** Part 1: look at a picture, hear four statements, choose the one that describes it best. */
export type Part1Item = {
  id: string;
  skill: string;
  scene: Part1Scene;
  /** Short English description of the picture, for screen readers. */
  alt: string;
  speaker: Speaker;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explainVi: string;
};

const p1 = (
  id: string,
  skill: "people" | "action" | "object",
  scene: Part1Scene,
  alt: string,
  options: [string, string, string, string],
  answer: 0 | 1 | 2 | 3,
  explainVi: string,
  speaker: Speaker = "M",
): Part1Item => ({ id, skill: `L.P1.${skill}`, scene, alt, speaker, options, answer, explainVi });

export const part1Items: Part1Item[] = [
  p1("p1-01", "action", "laptop", "A woman sits at a desk with her hands on a laptop keyboard. A mug is on the desk and a window is behind her.",
    ["She's typing on a laptop.", "She's drinking from a mug.", "She's opening a window.", "She's putting on her glasses."], 0,
    "Hai tay đặt trên bàn phím → typing. Cái cốc có trong tranh nhưng cô ấy không cầm uống (bẫy \"thấy vật nhưng sai hành động\"). Cửa sổ đang đóng."),
  p1("p1-02", "action", "watering", "A man holds a watering can over a row of potted plants. Water is falling onto the plants.",
    ["He's digging a hole.", "He's watering some plants.", "He's planting a tree.", "He's filling a bucket."], 1,
    "Bình tưới đang nghiêng, nước rơi xuống chậu cây → watering some plants. Không có xẻng (digging) hay cây đang trồng (planting).", "W"),
  p1("p1-03", "object", "meetingRoom", "An empty meeting room. Chairs are placed around a long table, and a whiteboard hangs on the wall.",
    ["Some people are seated at a table.", "Chairs are stacked against the wall.", "Chairs have been arranged around a table.", "A whiteboard is being cleaned."], 2,
    "Tranh không có người → loại ngay câu có người (seated) và câu bị động tiếp diễn \"is being cleaned\" (cần người đang làm). \"have been arranged\" mô tả trạng thái đã sắp xếp sẵn."),
  p1("p1-04", "people", "handshake", "Two men in business clothes stand facing each other and shake hands. One holds a briefcase.",
    ["They're shaking hands.", "They're exchanging documents.", "One of the men is opening a briefcase.", "They're sitting across from each other."], 0,
    "Hai người đang bắt tay. Cặp đang được xách chứ không mở; không có giấy tờ trao tay; họ đứng chứ không ngồi.", "W"),
  p1("p1-05", "object", "ladder", "A tall bookshelf full of books. A ladder leans against it. No one is in the picture.",
    ["A man is climbing a ladder.", "Books are being placed on a shelf.", "The shelves are empty.", "A ladder is leaning against some shelves."], 3,
    "Không có người → loại \"is climbing\" và \"are being placed\" (bị động tiếp diễn cần người đang làm). Kệ đầy sách nên \"empty\" sai. lean against = dựa vào."),
  p1("p1-06", "action", "cart", "In a warehouse, a man pushes a cart loaded with boxes past some shelves.",
    ["He's lifting a box onto a shelf.", "He's pushing a cart.", "He's opening a box.", "He's sweeping the floor."], 1,
    "Hai tay đẩy xe chở hàng → pushing a cart. Thùng hàng nằm trên xe, không được nhấc lên kệ hay mở ra.", "W"),
  p1("p1-07", "object", "parkedCars", "A quiet street lined with trees. Three cars are parked along the curb. There are no people.",
    ["A car is being washed.", "Some people are crossing the road.", "Cars are parked along a street.", "Trees are being planted."], 2,
    "Xe đỗ dọc lề đường, không có người. Hai câu bị động tiếp diễn (being washed, being planted) đều cần người đang làm nên sai."),
  p1("p1-08", "action", "whiteboard", "A woman stands at a whiteboard and writes on it with a marker.",
    ["She's writing on a board.", "She's taking down a poster.", "She's adjusting a chair.", "She's looking out a window."], 0,
    "Tay cầm bút đặt lên bảng, có dòng chữ đang viết → writing on a board.", "W"),
  p1("p1-09", "object", "dock", "Two small boats float next to a wooden pier. Ropes tie them to posts on the pier.",
    ["People are fishing from a pier.", "A boat is being painted.", "Some boats are tied to a pier.", "Waves are crashing over a bridge."], 2,
    "Dây thừng buộc thuyền vào cột trên cầu tàu → tied to a pier. Không có người câu cá hay sơn thuyền; pier là cầu tàu chứ không phải bridge."),
  p1("p1-10", "people", "phone", "A man sits at a desk with a computer monitor and holds a phone to his ear.",
    ["He's fixing a computer.", "He's talking on the phone.", "He's writing a letter.", "He's standing by a desk."], 1,
    "Tay cầm điện thoại áp lên tai → talking on the phone. Anh ấy ngồi chứ không đứng; máy tính chỉ là vật trong tranh.", "W"),
  p1("p1-11", "people", "cafe", "Two women sit across from each other at a small round table with cups in front of them.",
    ["They're ordering at a counter.", "They're cleaning the table.", "One of the women is pouring coffee.", "They're sitting across from each other."], 3,
    "Hai người ngồi đối diện nhau qua một cái bàn → sitting across from each other. Không có quầy (counter), không ai lau bàn hay rót cà phê."),
  p1("p1-12", "action", "shelfReach", "A woman stands on her toes and reaches up for a folder on a high shelf.",
    ["She's reaching for a folder.", "She's sitting on a shelf.", "She's carrying a stack of folders.", "She's locking a cabinet."], 0,
    "Cô ấy kiễng chân, giơ tay lên với tập hồ sơ trên kệ cao → reaching for a folder. Tay chưa cầm chồng hồ sơ nào nên \"carrying\" sai.", "W"),
];

/** Pictures per day in the daily listening of days with a day pack. */
export const PART1_PER_DAY = 2;

/** The day's Part 1 pictures: a fixed pair per day, cycling through the bank (days 1–6 see all 12). */
export function part1ForDay(day: number): Part1Item[] {
  const start = ((Math.max(1, day) - 1) * PART1_PER_DAY) % part1Items.length;
  return Array.from({ length: PART1_PER_DAY }, (_, i) => part1Items[(start + i) % part1Items.length]!);
}
