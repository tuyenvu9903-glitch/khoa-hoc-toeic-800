// TOEIC Listening Part 1 (Photographs). Original statements written for this app. The photos are
// from Unsplash (Unsplash License: free to use, no permission needed), stored in web/public/photos/;
// PHOTO_CREDITS keeps the source of each one. Statements are read by the browser's speech synthesis.
import type { Speaker } from "./listening";

/** One photo per scene, in web/public/photos/<scene>.jpg. */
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

/** Photographer and Unsplash page of each photo. */
export const PHOTO_CREDITS: Record<Part1Scene, { author: string; url: string }> = {
  laptop: { author: "Daniel Thomas", url: "https://unsplash.com/photos/6_NXEMZbUq0" },
  watering: { author: "Zoe Richardson", url: "https://unsplash.com/photos/siD6uufCyt8" },
  meetingRoom: { author: "Dane Deaner", url: "https://unsplash.com/photos/_-KLkj7on_c" },
  handshake: { author: "Vitaly Gariev", url: "https://unsplash.com/photos/lZXX-QVdyXY" },
  ladder: { author: "Jon Tyson", url: "https://unsplash.com/photos/vq6E_lYwnDQ" },
  cart: { author: "Brandon Williams", url: "https://unsplash.com/photos/yXKrasIfyeI" },
  parkedCars: { author: "Jonathan J. Castellon", url: "https://unsplash.com/photos/cUHU2H9p4I0" },
  whiteboard: { author: "Jeswin Thomas", url: "https://unsplash.com/photos/2Q3Ivd-HsaM" },
  dock: { author: "Howard Walsh", url: "https://unsplash.com/photos/aCFl7BmJg5A" },
  phone: { author: "Chase Chappell", url: "https://unsplash.com/photos/1n7p6Nan8kk" },
  cafe: { author: "Julio Lopez", url: "https://unsplash.com/photos/d7jgsEdPcpw" },
  shelfReach: { author: "Brooke Balentine", url: "https://unsplash.com/photos/EmOgp79wpc8" },
};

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
  p1("p1-01", "action", "laptop", "Close-up of a person's hands typing on a laptop keyboard. A notebook with a pen and a mug of tea are on the desk.",
    ["A person is typing on a laptop.", "A person is writing in a notebook.", "A mug is being filled with tea.", "A laptop is being put into a bag."], 0,
    "Hai tay đang gõ trên bàn phím → typing on a laptop. Cuốn sổ và cây bút có trong ảnh nhưng không ai đang viết; \"is being filled\" cần người đang rót."),
  p1("p1-02", "action", "watering", "A man in a cap stands in a greenhouse and sprays water from a hose onto a bed of soil.",
    ["He's planting some seeds.", "He's taking off his cap.", "He's watering the soil with a hose.", "He's pushing a wheelbarrow."], 2,
    "Tay cầm vòi, nước đang phun xuống luống đất → watering the soil with a hose. Anh ấy đang đội mũ chứ không cởi mũ (bẫy vật có trong ảnh nhưng sai hành động).", "W"),
  p1("p1-03", "object", "meetingRoom", "An empty meeting room. White chairs stand around a long wooden table. A picture hangs on the wall and large windows show the city.",
    ["A picture is being hung on the wall.", "Some chairs have been placed around a table.", "Some people are gathered in a meeting room.", "The window blinds are completely closed."], 1,
    "Phòng không có người → loại câu có người và câu \"is being hung\" (cần người đang treo). Rèm đang kéo lên, cửa kính nhìn ra thành phố. \"have been placed\" mô tả trạng thái ghế đã được đặt sẵn."),
  p1("p1-04", "people", "handshake", "Two men in business clothes sit at a table and shake hands. Coffee cups, a laptop and some documents are on the table.",
    ["The men are standing in a hallway.", "One of the men is pouring coffee.", "One of the men is typing on a laptop.", "The men are shaking hands."], 3,
    "Hai người đang bắt tay qua bàn → shaking hands. Họ đang ngồi chứ không đứng; cốc cà phê và laptop có trong ảnh nhưng không ai rót hay gõ.", "W"),
  p1("p1-05", "object", "ladder", "A wooden ladder leans against tall bookshelves full of colorful books. No one is in the picture.",
    ["A ladder is leaning against some bookshelves.", "A man is climbing a ladder.", "Books are being arranged on the shelves.", "Some shelves are empty."], 0,
    "Không có người → loại \"is climbing\" và \"are being arranged\". Kệ đầy sách nên \"empty\" sai. lean against = dựa vào."),
  p1("p1-06", "action", "cart", "A man walks across a street pulling a hand truck loaded with two metal barrels. Cars are parked in the background.",
    ["He's loading barrels into a car.", "He's parking a car along the street.", "He's moving some barrels on a hand truck.", "He's waiting at a bus stop."], 2,
    "Anh ấy đang kéo xe đẩy tay chở hai thùng kim loại qua đường → moving some barrels on a hand truck. Ô tô ở phía sau chỉ đang đỗ, không ai chất hàng lên xe.", "W"),
  p1("p1-07", "object", "parkedCars", "A quiet street lined with trees. Cars are parked along both sides. There are no people.",
    ["Trees are being trimmed.", "Some people are crossing the street.", "The road is crowded with traffic.", "Cars are parked on both sides of the street."], 3,
    "Xe đỗ dọc hai bên đường, lòng đường trống, không có người. \"being trimmed\" cần người đang cắt tỉa; đường vắng nên \"crowded with traffic\" sai."),
  p1("p1-08", "action", "whiteboard", "A woman stands with her back to the camera and writes with a marker on a whiteboard covered with diagrams.",
    ["A woman is writing on a whiteboard.", "A woman is hanging a poster on the wall.", "A woman is facing a group of students.", "A woman is sitting at a desk."], 0,
    "Cô ấy cầm bút dạ viết lên bảng trắng → writing on a whiteboard. Cô quay lưng về phía ta và quay mặt vào bảng, không có học sinh nào; cô đang đứng.", "W"),
  p1("p1-09", "object", "dock", "Sailboats and motorboats are tied up in a row at a marina. The water is calm and the sky is clear.",
    ["A sailboat is sailing on the open sea.", "Some people are swimming near the boats.", "Boats are docked in a harbor.", "Sails are being raised on a boat."], 2,
    "Thuyền đậu thành hàng ở bến → docked in a harbor. Buồm đang cuộn và phủ bạt, không ai kéo buồm; không có người bơi."),
  p1("p1-10", "people", "phone", "A man stands at a desk by a large window, holding a phone to his ear. A laptop, a microphone and a notebook are on the desk.",
    ["He's sitting in front of a window.", "He's talking on the phone.", "He's speaking into a microphone.", "He's closing a notebook."], 1,
    "Tay cầm điện thoại áp lên tai → talking on the phone. Anh ấy đứng chứ không ngồi; micro có trên bàn nhưng anh không nói vào micro (bẫy vật có trong ảnh).", "W"),
  p1("p1-11", "people", "cafe", "Two young women sit at a small wooden table in a cafe, smiling and talking. Drinks are on the table.",
    ["They're ordering drinks at a counter.", "One of the women is putting on her glasses.", "They're hanging pictures on the wall.", "Two women are having a conversation at a table."], 3,
    "Hai người ngồi đối diện, cười nói với nhau → having a conversation. Một người đã đeo kính sẵn (không phải đang đeo vào: putting on là hành động); tranh trên tường đã treo sẵn."),
  p1("p1-12", "action", "shelfReach", "In a bookstore aisle, a woman stands on a step stool and reaches for a book on a high shelf.",
    ["A woman is reaching for a book on a high shelf.", "A woman is carrying a plastic crate.", "A woman is folding up a step stool.", "A woman is sitting on a chair."], 0,
    "Cô ấy đứng trên ghế bậc, giơ tay lấy sách trên kệ cao → reaching for a book. Thùng nhựa đỏ nằm trên sàn chứ không được bê; cô đang đứng trên ghế bậc chứ không gấp nó lại.", "W"),
];

/** Pictures per day in the daily listening of days with a day pack. */
export const PART1_PER_DAY = 2;

/** The day's Part 1 pictures: a fixed pair per day, cycling through the bank (days 1–6 see all 12). */
export function part1ForDay(day: number): Part1Item[] {
  const start = ((Math.max(1, day) - 1) * PART1_PER_DAY) % part1Items.length;
  return Array.from({ length: PART1_PER_DAY }, (_, i) => part1Items[(start + i) % part1Items.length]!);
}
