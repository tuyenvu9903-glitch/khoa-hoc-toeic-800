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
  "waiter",
  "reception",
  "airport",
  "helmets",
  "workers",
  "supermarket",
  "presentation",
  "chef",
  "bicycle",
  "parkBench",
  "crosswalk",
  "platform",
  "painting",
  "checkout",
  "mechanic",
  "market",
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
  waiter: { author: "Louis Hansel", url: "https://unsplash.com/photos/7d6ERT38Mf4" },
  reception: { author: "Helena Lopes", url: "https://unsplash.com/photos/yIcm3DWRz-c" },
  airport: { author: "JESHOOTS.COM", url: "https://unsplash.com/photos/mSESwdMZr-A" },
  helmets: { author: "Tanya Paquet", url: "https://unsplash.com/photos/wjHdeYmI-XU" },
  workers: { author: "Glenov Brankovic", url: "https://unsplash.com/photos/ZYUcxbMeaIY" },
  supermarket: { author: "Ninthgrid", url: "https://unsplash.com/photos/Hy4l4WV2vPc" },
  presentation: { author: "Vitaly Gariev", url: "https://unsplash.com/photos/d80Nf1ptTfY" },
  chef: { author: "Johnathan Macedo", url: "https://unsplash.com/photos/4NQEvxW2_4w" },
  bicycle: { author: "Katelyn Wamsley", url: "https://unsplash.com/photos/-vUpO6nt5os" },
  parkBench: { author: "Bradley Andrews", url: "https://unsplash.com/photos/0WBnpxQoUng" },
  crosswalk: { author: "Kyle Hinkson", url: "https://unsplash.com/photos/ju27UTr0alY" },
  platform: { author: "viktor rejent", url: "https://unsplash.com/photos/4LIPKULsCFY" },
  painting: { author: "Quilia", url: "https://unsplash.com/photos/d6YyP28-Ycw" },
  checkout: { author: "Clay Banks", url: "https://unsplash.com/photos/Ox6SW103KtM" },
  mechanic: { author: "Dextar Studio", url: "https://unsplash.com/photos/XP8o9_Arwqg" },
  market: { author: "Pascal Bernardon", url: "https://unsplash.com/photos/EbG_g7N9F2s" },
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
  p1("p1-13", "action", "waiter", "A man in a black T-shirt and an apron carries a plate of grilled fish and tomatoes to diners at an outdoor restaurant.",
    ["He's serving a plate of food.", "He's washing some dishes.", "He's tying an apron.", "He's writing an order on a notepad."], 0,
    "Anh ấy đang bưng đĩa cá ra cho khách → serving a plate of food. Tạp dề đã đeo sẵn (không phải đang buộc); không có sổ ghi món."),
  p1("p1-14", "people", "reception", "A man stands at a check-in counter talking to a woman behind it. A fire extinguisher hangs on the wall.",
    ["They're sitting in a waiting area.", "A man is standing at a reception counter.", "A woman is opening a glass door.", "A man is putting out a fire."], 1,
    "Người đàn ông đứng ở quầy làm thủ tục → standing at a reception counter. Bình chữa cháy chỉ treo trên tường, không ai dập lửa (bẫy vật có trong ảnh).", "W"),
  p1("p1-15", "action", "airport", "In an airport waiting area, a man sits in a row of seats with his feet resting on a suitcase. A plane is taking off outside the window.",
    ["He's boarding an airplane.", "He's carrying his luggage up some stairs.", "He's resting his feet on a suitcase.", "He's cleaning a window."], 2,
    "Anh ấy ngồi gác chân lên vali → resting his feet on a suitcase. Máy bay ngoài cửa kính đang cất cánh, nhưng anh ấy không lên máy bay."),
  p1("p1-16", "object", "helmets", "Orange safety helmets and yellow safety vests hang from hooks on a white wall. No one is in the picture.",
    ["Workers are putting on their helmets.", "Some vests are folded on a shelf.", "A wall is being painted orange.", "Safety helmets are hanging on hooks."], 3,
    "Mũ bảo hộ và áo phản quang treo trên móc → hanging on hooks. Không có người nên loại \"putting on\" và \"is being painted\"; áo đang treo chứ không gấp trên kệ.", "W"),
  p1("p1-17", "people", "workers", "Three men in hard hats and yellow safety vests stand by a concrete block wall. One of them measures the wall with a tape measure.",
    ["The men are wearing safety vests.", "The men are taking off their helmets.", "One of the men is climbing a ladder.", "They're loading bricks onto a truck."], 0,
    "Cả ba đều mặc áo phản quang → wearing safety vests (trạng thái đang mặc). \"taking off\" là hành động cởi ra, ảnh không có."),
  p1("p1-18", "action", "supermarket", "Two women stand in a supermarket aisle full of cereal boxes. One points at a shelf; the other holds a shopping cart.",
    ["They're paying at a checkout counter.", "One of the women is pointing at a shelf.", "They're stocking shelves with boxes.", "One of the women is carrying a basket."], 1,
    "Một người đang chỉ tay về phía kệ → pointing at a shelf. Họ dùng xe đẩy chứ không xách giỏ; không ai xếp hàng lên kệ.", "W"),
  p1("p1-19", "people", "presentation", "A man points at sales charts on a large screen while three people sit at a table and listen. An apple is on the table.",
    ["A man is turning off a screen.", "Some people are standing in a hallway.", "A man is pointing at a chart on a screen.", "A woman is eating an apple."], 2,
    "Người thuyết trình chỉ vào biểu đồ trên màn hình → pointing at a chart. Quả táo nằm trên bàn, không ai đang ăn (bẫy vật có trong ảnh)."),
  p1("p1-20", "action", "chef", "In a restaurant kitchen, a chef in a white uniform holds a frying pan with flames over a stove.",
    ["He's washing a frying pan.", "He's setting a table.", "He's opening the oven door.", "He's cooking with a pan over the stove."], 3,
    "Đầu bếp cầm chảo trên bếp, lửa bùng lên → cooking with a pan over the stove. Chảo đang dùng để nấu, không phải đang rửa.", "W"),
  p1("p1-21", "object", "bicycle", "A yellow bicycle is parked at a bike rack outside a brick building. The other racks are empty.",
    ["A bicycle has been parked at a rack.", "A man is riding a bicycle.", "Bicycles are being repaired.", "All of the racks are being used."], 0,
    "Chỉ có một chiếc xe đạp dựng ở giá → has been parked. Không có người nên loại câu có người; các giá còn lại đang trống."),
  p1("p1-22", "people", "parkBench", "A man in a knit hat sits on a park bench and reads a book. Trees and other benches are in the background.",
    ["He's painting a bench.", "He's reading on a bench.", "He's emptying a trash can.", "He's planting a tree."], 1,
    "Anh ấy ngồi trên ghế đá đọc sách → reading on a bench. Thùng rác và cây có trong ảnh nhưng không ai đổ rác hay trồng cây.", "W"),
  p1("p1-23", "action", "crosswalk", "On a sunny city street, a man and a woman walk toward a crosswalk while other people cross the street. The woman holds a water bottle.",
    ["People are crossing a street.", "A man is parking a car.", "A woman is selling water bottles.", "They're waiting at a bus stop."], 0,
    "Nhiều người đang đi qua vạch sang đường → crossing a street. Người phụ nữ cầm chai nước chứ không bán nước."),
  p1("p1-24", "object", "platform", "Passengers stand and wait under the roof of a train station platform. The tracks next to them are empty.",
    ["A train is pulling into the station.", "Passengers are waiting on a platform.", "Workers are repairing the tracks.", "The platform is completely empty."], 1,
    "Hành khách đứng chờ trên sân ga → waiting on a platform. Đường ray trống, không có tàu đang vào ga và không ai sửa đường ray.", "W"),
  p1("p1-25", "action", "painting", "A man in a red T-shirt paints a wall with a roller. Another person stands on a ladder and touches the blue part of the wall.",
    ["A man is painting a wall with a roller.", "Two people are carrying a ladder.", "A man is hanging a picture.", "Someone is sweeping the floor."], 0,
    "Người mặc áo đỏ đang lăn sơn lên tường → painting a wall with a roller. Cái thang đang được đứng lên chứ không ai khiêng."),
  p1("p1-26", "people", "checkout", "At a shop counter, a woman holds her phone near a card reader while a smiling man stands behind a payment screen. Sunglasses lie on the counter.",
    ["A woman is paying with her phone.", "A man is stocking the shelves.", "A woman is trying on sunglasses.", "A man is making a phone call."], 0,
    "Người phụ nữ đưa điện thoại vào máy quẹt → paying with her phone. Kính râm nằm trên quầy, không ai thử; điện thoại dùng để thanh toán chứ không gọi.", "W"),
  p1("p1-27", "action", "mechanic", "In a bright garage, a mechanic leans over the engine of a car with its hood open.",
    ["He's washing a car.", "He's working under the hood of a car.", "He's driving out of a garage.", "He's changing a tire."], 1,
    "Thợ máy cúi vào khoang máy khi nắp capô đang mở → working under the hood. Không có nước rửa xe, bánh xe vẫn nguyên chỗ."),
  p1("p1-28", "object", "market", "At a market stall, cherries and grapes are displayed in boxes. Bananas and pineapples hang above the stand, and two workers stand behind it.",
    ["Customers are paying at a cash register.", "Some fruit is being loaded onto a truck.", "Bananas are hanging above a fruit stand.", "The vendors are cutting pineapples."], 2,
    "Chuối và dứa treo phía trên sạp → hanging above a fruit stand. Không có xe tải, không ai đang cắt dứa.", "W"),
];

/** Pictures per day in the daily listening of days with a day pack. */
export const PART1_PER_DAY = 2;

/** The day's Part 1 pictures: a fixed pair per day, cycling through the bank (days 1–14 each get their own pair). */
export function part1ForDay(day: number): Part1Item[] {
  const start = ((Math.max(1, day) - 1) * PART1_PER_DAY) % part1Items.length;
  return Array.from({ length: PART1_PER_DAY }, (_, i) => part1Items[(start + i) % part1Items.length]!);
}
