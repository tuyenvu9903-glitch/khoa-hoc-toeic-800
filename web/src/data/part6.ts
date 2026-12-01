// TOEIC Reading Part 6 (Text completion). Original passages written for this app.
// Blanks are written {1}…{4} in the passage, in the order of the questions.
import type { AnswerIndex, Choice4 } from "./reading";

export type Part6Question = {
  skill: string;
  options: Choice4;
  answer: AnswerIndex;
  explainVi: string;
};

export type Part6Set = {
  id: string;
  kind: string;
  title: string;
  passage: string;
  questions: [Part6Question, Part6Question, Part6Question, Part6Question];
};

export const PART6_SKILLS: { code: string; label: string }[] = [
  { code: "R.P6.grammar", label: "Ngữ pháp trong đoạn" },
  { code: "R.P6.vocab", label: "Từ vựng theo ngữ cảnh" },
  { code: "R.P6.connector", label: "Từ nối" },
  { code: "R.P6.insert", label: "Chèn câu" },
];

/** Blank token for question n (1-based) in a Part 6 passage. */
export const blankToken = (n: number) => `{${n}}`;
export const BLANK_RE = /\{(\d)\}/g;

/** The passage with each blank replaced by `label(n)` (n is 1-based). */
export function fillBlanks(passage: string, label: (n: number) => string): string {
  return passage.replace(BLANK_RE, (_, d: string) => label(Number(d)));
}

const q6 = (skill: "grammar" | "vocab" | "connector" | "insert", options: Choice4, answer: AnswerIndex, explainVi: string): Part6Question => ({
  skill: `R.P6.${skill}`,
  options,
  answer,
  explainVi,
});

export const part6Sets: Part6Set[] = [
  {
    id: "p6-01",
    kind: "e-mail",
    title: "E-mail",
    passage: `To: All staff
From: Facilities Team
Subject: Third-floor renovation

Dear colleagues,

Starting on Monday, June 3, the third floor will be closed for renovation. During this period, employees who normally work on that floor {1} to temporary desks on the fifth floor. {2}, the kitchen on the third floor will not be available, so please use the cafeteria on the ground floor.

The work is expected to take about two weeks. {3} We will let you know as soon as the new carpet and lighting have been {4}.

Thank you for your patience.`,
    questions: [
      q6("grammar", ["will be moved", "have moved", "moving", "to move"], 0,
        "Việc xảy ra từ thứ Hai tới (tương lai) và nhân viên ĐƯỢC chuyển chỗ → tương lai bị động will be moved. Câu cần động từ chính nên moving/to move sai; have moved là quá khứ."),
      q6("connector", ["However", "In addition", "Otherwise", "Instead"], 1,
        "Câu sau nêu thêm một thay đổi nữa (bếp tầng 3 đóng cửa) → In addition (ngoài ra). However là tương phản, Otherwise là \"nếu không thì\", Instead là \"thay vào đó\"."),
      q6("insert", [
        "We apologize for any inconvenience this may cause.",
        "The cafeteria will close early on Fridays.",
        "Please submit your vacation requests by Friday.",
        "Your new desk has already been delivered to your home.",
      ], 0,
        "Ngay sau khi báo thời gian sửa chữa, câu xin lỗi vì sự bất tiện là hợp mạch. Các câu còn lại nói chuyện không liên quan tới việc sửa tầng 3."),
      q6("vocab", ["invited", "installed", "admitted", "proposed"], 1,
        "Thảm và đèn mới thì được lắp đặt → installed. Các từ khác không đi với carpet and lighting."),
    ],
  },
  {
    id: "p6-02",
    kind: "notice",
    title: "Notice",
    passage: `NOTICE TO MEMBERS

Riverside Fitness Center is pleased to announce that our swimming pool will reopen on August 1 after {1} cleaning and repairs. To celebrate, members can bring a guest to the pool free of charge {2} the first week of August.

Please note that the pool's hours have changed. It will now open at 6:00 A.M. on weekdays, one hour {3} than before. {4}

For more information, please ask at the front desk.`,
    questions: [
      q6("grammar", ["extend", "extensive", "extensively", "extension"], 1,
        "Đứng trước cụm danh từ \"cleaning and repairs\" → cần tính từ extensive (quy mô lớn)."),
      q6("grammar", ["while", "since", "during", "among"], 2,
        "Sau chỗ trống là cụm danh từ (the first week of August) → giới từ during. While cần mệnh đề; since là mốc bắt đầu; among là \"giữa nhiều người/vật\"."),
      q6("grammar", ["early", "earlier", "earliest", "more early"], 1,
        "Có \"than before\" → so sánh hơn earlier. Không dùng \"more early\"."),
      q6("insert", [
        "The center is closed for repairs until further notice.",
        "Thank you for applying for the lifeguard position.",
        "Weekend hours will remain the same.",
        "Your membership card has been mailed to you.",
      ], 2,
        "Đoạn đang nói về giờ mở cửa ngày thường đã đổi → bổ sung giờ cuối tuần giữ nguyên là hợp lý. (A) mâu thuẫn với việc hồ bơi mở lại."),
    ],
  },
  {
    id: "p6-03",
    kind: "advertisement",
    title: "Advertisement",
    passage: `Need a quiet place to work?

Hilltop Workspace offers private desks and meeting rooms in the heart of downtown. All memberships {1} high-speed Internet, free coffee, and use of a printer. Members can reserve meeting rooms online up to two weeks in {2}. {3}

Sign up before March 31 and receive your first month at half price. This offer is only available to new members, so don't wait. Spaces are {4}!`,
    questions: [
      q6("vocab", ["involve", "consist", "include", "remain"], 2,
        "Gói thành viên BAO GỒM Internet, cà phê, máy in → include. Consist phải đi với of; involve là \"liên quan, đòi hỏi\"."),
      q6("vocab", ["front", "advance", "ahead", "before"], 1,
        "Cụm cố định in advance = trước, đặt trước. \"in front\" là phía trước (vị trí)."),
      q6("insert", [
        "Our downtown office will be closed next month.",
        "We are currently hiring experienced chefs.",
        "Please return the borrowed equipment by Friday.",
        "Each room is equipped with a large screen and a whiteboard.",
      ], 3,
        "Câu trước nói về phòng họp → câu mô tả thiết bị trong phòng họp nối tiếp tự nhiên. Các câu khác lạc đề."),
      q6("grammar", ["limit", "limiting", "limited", "limitation"], 2,
        "Sau \"are\" cần tính từ: limited = có hạn. \"are limiting\" là thì tiếp diễn chủ động, sai nghĩa."),
    ],
  },
  {
    id: "p6-04",
    kind: "letter",
    title: "Letter",
    passage: `Dear Mr. Okafor,

Thank you for your recent order of office chairs from Brennan Furniture. Unfortunately, the model you selected is temporarily out of stock. Our supplier has informed us that new chairs {1} by May 20.

We understand that you need the chairs for your new office. {2}, we can offer you a similar model, the Brennan Classic, at the same price. {3}

If you would prefer to wait for your original order, no action is {4}. Your chairs will be shipped as soon as they arrive.

Sincerely,
Lena Fischer
Customer Service`,
    questions: [
      q6("grammar", ["arrived", "will arrive", "have arrived", "arriving"], 1,
        "\"by May 20\" là mốc tương lai và hàng đang hết → will arrive. Arriving không làm động từ chính được."),
      q6("connector", ["Nevertheless", "For example", "In contrast", "For this reason"], 3,
        "Vì khách cần ghế cho văn phòng mới, NÊN công ty đề nghị mẫu khác → For this reason (vì lý do này)."),
      q6("insert", [
        "It is available for delivery this week.",
        "We have received your payment for the desks.",
        "Our store will be closed on May 20.",
        "Thank you for applying to Brennan Furniture.",
      ], 0,
        "\"It\" thay cho mẫu Brennan Classic vừa nhắc: có thể giao ngay tuần này, nên đáng chọn thay. (B) sai vì khách đặt ghế, không phải bàn."),
      q6("vocab", ["allowed", "finished", "required", "prevented"], 2,
        "no action is required = bạn không cần làm gì. Đây là cụm rất hay gặp trong thư TOEIC."),
    ],
  },
  {
    id: "p6-05",
    kind: "memo",
    title: "Memo",
    passage: `MEMO
To: All sales staff
From: Accounting Department
Re: Expense reports

As of next month, all expense reports must be submitted through our new online system, ExpenseNow. The system will allow us to process reimbursements much {1}. Staff will no longer need to send paper receipts; {2}, they can simply upload a photo of each receipt.

A training session on ExpenseNow will be held on Thursday at 3 P.M. in Room 204. {3} If you cannot attend, a recording will be {4} on the company intranet.`,
    questions: [
      q6("grammar", ["fast", "fastest", "faster", "more fast"], 2,
        "much + so sánh hơn → much faster. \"more fast\" sai vì fast là tính từ ngắn."),
      q6("connector", ["instead", "otherwise", "therefore", "besides"], 0,
        "Không gửi biên lai giấy nữa; THAY VÀO ĐÓ chỉ cần tải ảnh lên → instead."),
      q6("insert", [
        "Room 204 is currently being used as a storage area.",
        "Attendance is strongly recommended for anyone who travels for work.",
        "Paper receipts should be mailed to the head office.",
        "The sales conference has been moved to Friday.",
      ], 1,
        "Sau thông tin về buổi hướng dẫn, câu khuyến khích ai nên tham dự là hợp mạch. (A) và (C) mâu thuẫn với đoạn văn."),
      q6("vocab", ["possible", "capable", "eligible", "available"], 3,
        "Bản ghi sẽ CÓ SẴN trên mạng nội bộ → available. Possible/capable/eligible không dùng cho tài liệu được đăng lên."),
    ],
  },
  {
    id: "p6-06",
    kind: "article",
    title: "Article",
    passage: `BAYVIEW (April 12) — The Bayview City Council has approved a plan to add 40 new bicycle-sharing stations across the city. The stations will be placed near bus stops and train stations so that commuters can easily {1} between bikes and public transportation.

Construction will begin in June, and the first stations are expected to open {2} the end of the summer. {3} City officials say the project is part of a wider effort to reduce traffic downtown.

Residents who would like to suggest locations for future stations can do so on the city's website, {4} a map of the planned stations has also been posted.`,
    questions: [
      q6("grammar", ["switched", "switching", "switches", "switch"], 3,
        "Sau động từ khuyết thiếu can (+ trạng từ easily) cần động từ nguyên mẫu → switch."),
      q6("grammar", ["until", "by", "since", "within"], 1,
        "by + mốc thời gian = chậm nhất vào lúc đó. \"open until\" sai vì mở cửa là việc xảy ra một lần; since dùng cho mốc trong quá khứ."),
      q6("insert", [
        "The remaining stations will be added gradually over the next two years.",
        "The bus service was canceled last year.",
        "Rental cars can be picked up at the airport.",
        "Ms. Lee thanked her family for their support.",
      ], 0,
        "Câu trước nói \"the first stations\" mở cuối hè → câu nói phần trạm còn lại sẽ thêm dần là phần tiếp theo tự nhiên. (B) mâu thuẫn vì trạm đặt gần bến xe buýt."),
      q6("grammar", ["which", "what", "where", "when"], 2,
        "Thay cho nơi chốn (the city's website) và sau nó là mệnh đề đầy đủ (a map … has been posted) → where."),
    ],
  },
];
