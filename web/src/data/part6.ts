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
      q6("vocab", ["distributed", "installed", "admitted", "proposed"], 1,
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
      q6("vocab", ["front", "advance", "ahead", "beforehand"], 1,
        "Cụm cố định in advance = trước, đặt trước. \"in front\" là phía trước (vị trí); ahead và beforehand không đi sau in."),
      q6("insert", [
        "Our downtown office will be closed next month.",
        "We are currently hiring experienced chefs for our downtown kitchen.",
        "Please return the borrowed equipment to the front desk by Friday.",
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
        "Paper receipts should be mailed to the head office within ten days.",
        "The sales conference for regional managers has been moved to Friday.",
      ], 1,
        "Sau thông tin về buổi hướng dẫn, câu khuyến khích ai nên tham dự là hợp mạch. (A) và (C) mâu thuẫn với đoạn văn."),
      q6("vocab", ["possible", "considerable", "eligible", "available"], 3,
        "Bản ghi sẽ CÓ SẴN trên mạng nội bộ → available. Possible (có thể xảy ra), considerable (đáng kể) và eligible (đủ điều kiện) không dùng cho tài liệu được đăng lên."),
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
        "The bus service between the two towns was canceled last year due to low demand.",
        "Rental cars can be picked up at the airport terminal on weekdays.",
        "Ms. Lee thanked her family and her colleagues for their support.",
      ], 0,
        "Câu trước nói \"the first stations\" mở cuối hè → câu nói phần trạm còn lại sẽ thêm dần là phần tiếp theo tự nhiên. (B) mâu thuẫn vì trạm đặt gần bến xe buýt."),
      q6("grammar", ["which", "what", "where", "when"], 2,
        "Thay cho nơi chốn (the city's website) và sau nó là mệnh đề đầy đủ (a map … has been posted) → where."),
    ],
  },
  {
    id: "p6-07",
    kind: "e-mail",
    title: "E-mail",
    passage: `To: Jenna Ortiz
From: Customer Accounts, Brightway Energy
Subject: Your new billing date

Dear Ms. Ortiz,

Thank you for being a Brightway customer. Starting next month, your utility bill will be sent on the 5th of each month {1} the 20th. This change {2} us to process payments more quickly.

You do not need to do anything if you pay by automatic transfer. {3} If you pay online, please make sure your payment arrives by the new due date to avoid a late fee.

We appreciate your {4} and look forward to serving you.

Brightway Energy Customer Accounts`,
    questions: [
      q6("connector", ["instead of", "because of", "in addition to", "as well as"], 0,
        "Ngày gửi hóa đơn đổi từ 20 sang 5 → \"vào ngày 5 THAY VÌ ngày 20\": instead of. Because of chỉ nguyên nhân; in addition to/as well as là \"thêm vào\" (vô lý vì không gửi hai lần)."),
      q6("grammar", ["will allow", "allowed", "allowing", "to allow"], 0,
        "Câu thiếu động từ chính, việc đổi lịch diễn ra từ tháng sau → tương lai will allow. Allowing/to allow không làm động từ chính; allowed là quá khứ."),
      q6("insert", [
        "Your payments will continue to be made on the usual date.",
        "Our office will be closed on all public holidays this year.",
        "Please return the enclosed form with your signature.",
        "We are pleased to welcome you as a new customer.",
      ], 0,
        "Câu trước nói khách trả tự động không cần làm gì → câu tiếp theo giải thích tiền vẫn được trả đúng như thường lệ. Ms. Ortiz không phải khách mới, cũng không có form kèm theo."),
      q6("vocab", ["cooperation", "competition", "calculation", "complaint"], 0,
        "Lời cảm ơn cuối thư: \"We appreciate your cooperation\" (sự hợp tác). Các từ khác không hợp ngữ cảnh lịch sự này."),
    ],
  },
  {
    id: "p6-08",
    kind: "notice",
    title: "Notice",
    passage: `ATTENTION ALL EMPLOYEES

The annual fire drill will take place on Thursday, October 9, at 10:30 A.M. When the alarm sounds, please leave the building {1} the nearest emergency exit. Do not use the elevators.

Department managers are responsible for making sure that everyone in their team {2} the meeting point in the north parking lot. {3}

The drill should last about twenty minutes. Employees may return to their desks {4} the safety officer gives permission.`,
    questions: [
      q6("grammar", ["through", "between", "along", "across"], 0,
        "Ra khỏi tòa nhà QUA lối thoát hiểm → through. Between cần hai vật; along là dọc theo; across là băng ngang."),
      q6("grammar", ["reaches", "reaching", "to reach", "are reached"], 0,
        "Sau \"making sure that\" cần một mệnh đề đủ: chủ ngữ \"everyone\" (số ít) + động từ chia → reaches. Reaching/to reach không phải động từ chia; are reached là bị động và sai số."),
      q6("insert", [
        "They should then report any missing staff to the safety officer.",
        "The north parking lot will be repainted next month by an outside company.",
        "Visitors are not allowed in the building after 6:00 P.M.",
        "The new elevators in the east wing were installed last year.",
      ], 0,
        "Câu trước nói quản lý phải chắc mọi người tới điểm tập trung → bước tiếp theo là báo ai còn thiếu. Các câu khác không liên quan đến buổi diễn tập."),
      q6("connector", ["once", "unless", "although", "whether"], 0,
        "Chỉ được quay lại MỘT KHI nhân viên an toàn cho phép → once. Unless (trừ khi) và although (mặc dù) sai nghĩa; whether không nối được như vậy."),
    ],
  },
  {
    id: "p6-09",
    kind: "article",
    title: "Article",
    passage: `Local Bakery Expands

Golden Crust Bakery, a family business on Mill Street, will open its second location in the Riverside Mall next month. The owners, Ana and Luis Ferrer, say demand for their bread has grown {1} since they began selling online two years ago.

The new shop will be twice the size of the original. {2} It will also have a small café with seating for thirty customers.

"We wanted a place where people can sit and enjoy our pastries," said Ms. Ferrer. The bakery plans to hire ten new employees, and {3} are encouraged to apply in person. The Mill Street shop will remain open during the {4} period.`,
    questions: [
      q6("grammar", ["steadily", "steady", "steadiness", "steadier"], 0,
        "Bổ nghĩa cho động từ \"has grown\" → trạng từ steadily."),
      q6("insert", [
        "This will allow the Ferrers to offer a wider selection of cakes.",
        "Riverside Mall was built more than forty years ago by a local developer.",
        "Prices at the Mill Street shop have been lowered for the summer.",
        "Mr. Ferrer studied business at a local university before opening the bakery.",
      ], 0,
        "Câu trước nói cửa hàng mới rộng gấp đôi → hệ quả: bày được nhiều loại bánh hơn. Câu sau \"also\" nói thêm về quán cà phê, nên câu chèn phải nói về lợi ích của diện tích."),
      q6("vocab", ["applicants", "investors", "suppliers", "competitors"], 0,
        "Tuyển 10 nhân viên → người ứng tuyển (applicants) được khuyến khích nộp đơn trực tiếp."),
      q6("vocab", ["transition", "warranty", "probation", "delegation"], 0,
        "Cửa hàng cũ vẫn mở trong giai đoạn chuyển tiếp (transition) mở chi nhánh mới."),
    ],
  },
  {
    id: "p6-10",
    kind: "letter",
    title: "Letter",
    passage: `Dear Mr. Haddad,

Thank you for your interest in the Senior Analyst position at Corbel Finance. We were very impressed by your application and would like to invite you to a second interview on Tuesday, May 13, at 2:00 P.M.

The interview will be {1} by our finance director, Ms. Grace Lin, and two members of her team. It will last approximately one hour. {2}

Please bring a copy of your university diploma and a form of photo identification. {3}, you will be asked to complete a short written assessment at the end of the interview.

Kindly confirm your {4} by replying to this letter by May 8.

Sincerely,
Paul Weber
Human Resources`,
    questions: [
      q6("grammar", ["conducted", "conducting", "conduct", "conducts"], 0,
        "\"The interview will be ___ by…\" → bị động will be + V3: conducted."),
      q6("insert", [
        "During this time, you will also have a chance to ask questions about the role.",
        "Our office is closed on weekends and public holidays, including May 1.",
        "We regret to inform you that the position has been filled by another candidate.",
        "Your first day of work will be June 2 at the main office.",
      ], 0,
        "Câu trước nói buổi phỏng vấn kéo dài 1 giờ → \"During this time…\" nối tự nhiên. (C) mâu thuẫn với lời mời; (D) quá sớm vì chưa nhận việc."),
      q6("connector", ["In addition", "However", "For example", "As a result"], 0,
        "Thêm một yêu cầu nữa (làm bài kiểm tra viết) → In addition. Không có ý tương phản hay kết quả."),
      q6("vocab", ["attendance", "payment", "resignation", "reservation"], 0,
        "Xác nhận sẽ tham dự buổi phỏng vấn → confirm your attendance."),
    ],
  },
  {
    id: "p6-11",
    kind: "advertisement",
    title: "Advertisement",
    passage: `Tired of long commutes?

Cityline Bikes now offers monthly memberships at more than 120 stations across the city. Members can pick up a bike at any station and return it to {1} station near their destination.

Our new electric bikes make hills easy, and each one {2} a phone holder and a basket. {3}

Sign up this month and get your first two weeks free. Memberships can be canceled at any time without a fee. Download the Cityline app {4} to find the station nearest you.`,
    questions: [
      q6("grammar", ["any", "every", "much", "each other"], 0,
        "Trả xe ở BẤT KỲ trạm nào gần điểm đến → any. Every/each other sai nghĩa; much dùng cho danh từ không đếm được."),
      q6("grammar", ["comes with", "come with", "coming with", "are coming with"], 0,
        "Chủ ngữ \"each one\" số ít → comes with. Các dạng còn lại không hợp với chủ ngữ số ít hoặc không phải động từ chính."),
      q6("insert", [
        "Helmets are available free of charge at every station.",
        "Our head office has moved to a new building on Mill Street.",
        "Cars may not be parked in bicycle lanes at any time.",
        "The city opened its first subway line in 1985, long before the bike program.",
      ], 0,
        "Đoạn đang liệt kê tiện ích kèm xe → mũ bảo hiểm miễn phí tại mỗi trạm là hợp mạch quảng cáo."),
      q6("vocab", ["today", "yesterday", "recently", "previously"], 0,
        "Lời kêu gọi trong quảng cáo: tải app NGAY HÔM NAY → today. Các trạng từ quá khứ không dùng với câu mệnh lệnh."),
    ],
  },
  {
    id: "p6-12",
    kind: "memo",
    title: "Memo",
    passage: `MEMO
To: All employees
From: Rita Gómez, Operations Director
Re: Visitor badges

Beginning June 1, every visitor to our headquarters must wear a badge at all times. Badges {1} at the front desk when the visitor signs in.

Hosts are asked to meet their guests in the lobby {2} sending them upstairs. {3} All badges must be returned to the front desk when the visit ends.

A short briefing will be held on May 27 in Conference Room B. Attendance is {4} for all employees who regularly host visitors.`,
    questions: [
      q6("grammar", ["will be issued", "will issue", "issuing", "have issued"], 0,
        "Huy hiệu được phát (bị động), việc bắt đầu từ 1/6 (tương lai) → will be issued. Will issue/have issued là chủ động; issuing không phải động từ chia."),
      q6("connector", ["before", "unless", "despite", "while"], 0,
        "Đón khách ở sảnh TRƯỚC KHI đưa lên lầu → before + V-ing. Unless (trừ khi) và despite (mặc dù) sai nghĩa; while + V-ing nghĩa là làm hai việc cùng lúc, không hợp."),
      q6("insert", [
        "Guests should never be left alone in areas where company records are kept.",
        "Employees who lose their own badges should contact Human Resources immediately.",
        "The lobby will be repainted in July while the east entrance is closed.",
        "Parking permits are available at the front desk during business hours.",
      ], 0,
        "Đoạn đang nói về trách nhiệm của người tiếp khách (host) → quy định không để khách một mình là hợp mạch. (B) nói về huy hiệu của nhân viên, không phải của khách; (C) và (D) lạc đề."),
      q6("vocab", ["required", "reluctant", "comparable", "apparent"], 0,
        "Buổi hướng dẫn BẮT BUỘC với người thường tiếp khách → Attendance is required for…. Các tính từ còn lại không đi với attendance."),
    ],
  },
];
