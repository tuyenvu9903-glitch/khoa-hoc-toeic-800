import { lesson, richLesson, type GrammarLesson } from "./types";

export const weeks1to4: GrammarLesson[] = [
  // ---------------------------------------------------------------- Week 1
  richLesson({
    day: 1,
    skill: "wordform",
    title: "Nhận diện loại từ: danh từ, động từ, tính từ, trạng từ",
    intro: [
      "Trong tiếng Anh, một từ gốc thường có nhiều \"anh em\" chỉ khác nhau ở **phần đuôi**. Ví dụ từ gốc **decide** (quyết định) có 4 dạng: **decide** – **decision** – **decisive** – **decisively**. Nghĩa na ná nhau, nhưng mỗi dạng đứng ở một **vị trí khác nhau** trong câu.",
      "Part 5 rất hay cho 4 đáp án là 4 anh em như vậy. Bạn **không cần dịch cả câu**: chỉ cần biết chỗ trống cần loại từ nào, rồi nhìn đuôi để chọn.",
    ],
    table: [
      ["Loại từ", "Dùng để", "Đuôi hay gặp", "Ví dụ"],
      ["Danh từ", "gọi tên người, vật, sự việc", "-tion, -sion, -ment, -ness, -ity, -ance; người: -er, -or, -ee", "decision (sự quyết định), payment (khoản thanh toán), manager (người quản lý)"],
      ["Động từ", "chỉ hành động", "-ize, -ify, -ate, -en", "organize (tổ chức), simplify (đơn giản hóa), widen (mở rộng)"],
      ["Tính từ", "mô tả người/vật đó thế nào", "-ive, -ful, -able, -al, -ous", "decisive (quả quyết), careful (cẩn thận), reliable (đáng tin)"],
      ["Trạng từ", "mô tả hành động diễn ra thế nào", "tính từ + -ly", "carefully (một cách cẩn thận), quickly (nhanh chóng)"],
    ],
    steps: [
      "Nhìn 4 đáp án. Nếu chúng cùng gốc, chỉ khác đuôi → đây là câu hỏi loại từ.",
      "Nhìn từ đứng ngay TRƯỚC và ngay SAU chỗ trống.",
      "Chỗ trống đứng sau the / a / your / their / tính từ và chưa có danh từ nào theo sau → cần **danh từ**. Đứng trước một danh từ để mô tả nó → thường cần **tính từ** (đôi khi là danh từ, như a **sales** report: Ngày 36). Sau is / was rồi hết câu → **tính từ**, hoặc **V3** nếu chủ ngữ bị tác động (was **approved**: Ngày 9). Mô tả một hành động diễn ra thế nào → cần **trạng từ**.",
      "Chọn đáp án có đuôi đúng loại từ đó.",
    ],
    examples: [
      { en: "We are waiting for the board's final **decision**.", vi: "Chúng tôi đang chờ quyết định cuối cùng của hội đồng.", why: "Ngay trước là final (tính từ). Sau tính từ phải là danh từ → decision (đuôi -sion)." },
      { en: "Ms. Lin is a very **careful** driver.", vi: "Cô Lin là người lái xe rất cẩn thận.", why: "Đứng trước danh từ driver để nói người lái xe thế nào → tính từ careful (đuôi -ful)." },
      { en: "Please drive **carefully** in the parking lot.", vi: "Vui lòng lái xe cẩn thận trong bãi đỗ.", why: "Nói hành động drive diễn ra thế nào → trạng từ carefully (đuôi -ly)." },
    ],
    trap: "4 đáp án đều mang nghĩa \"quyết định\" hay \"cẩn thận\", nên dịch nghĩa không giúp được gì. Chỉ vị trí trong câu mới cho biết đáp án đúng.",
    checks: [
      ["We are waiting for the board's final ------- on the budget.", ["decision", "decide", "decisive", "decisively"], "Trước chỗ trống là final (tính từ) → cần danh từ → decision."],
      ["The new printer is much more ------- than the old one.", ["reliable", "rely", "reliably", "reliance"], "Sau is (to be) và more, dùng để mô tả cái máy in thế nào → tính từ reliable."],
      ["Please read the safety instructions -------.", ["carefully", "careful", "care", "carefulness"], "Mô tả hành động read diễn ra thế nào → trạng từ carefully."],
    ],
  }),
  lesson(2, "wordform", "Vị trí của danh từ", [
    "Danh từ đứng sau: mạo từ (a/an/the), tính từ sở hữu (my, your, their, its), sở hữu cách ('s), từ chỉ lượng (some, many, several, each).",
    "Danh từ đứng sau tính từ: a successful launch, the annual meeting.",
    "Danh từ làm chủ ngữ (đầu câu, trước động từ) hoặc tân ngữ (sau động từ, sau giới từ).",
    "Mẫu nhớ nhanh: a/the/my + (adv) + adj + N. Tìm danh từ chính ở cuối cụm: the recently renovated OFFICE, their annual financial REPORT; các từ đứng trước nó là trạng từ/tính từ.",
  ], [
    ["Their participation in the survey is voluntary.", "Việc họ tham gia khảo sát là tự nguyện. (their + N)"],
    ["We need several applicants with sales experience.", "Chúng tôi cần vài ứng viên có kinh nghiệm bán hàng. (several + N số nhiều)"],
    ["Their annual financial report is available online.", "Báo cáo tài chính hằng năm của họ có trên mạng. (their + tính từ + tính từ + danh từ chính report)"],
  ], "Sau tính từ sở hữu, nhiều bạn chọn động từ vì dịch \"việc họ tham gia\". Cụm là their + (trạng từ) + (tính từ) + danh từ chính: nếu chưa có danh từ nào sau chỗ trống thì cần danh từ (their participation); nếu đã có danh từ phía sau (their ------- report) thì chỗ trống là tính từ.", [
    ["Thank you for your ------- in our customer survey.", ["participation", "participate", "participated", "participatory"], "Sau tính từ sở hữu your cần danh từ → participation."],
    ["The ------- of the new branch has been delayed until May.", ["opening", "open", "opened", "openly"], "Sau the và trước of cần danh từ. Opening (sự khai trương) là danh từ."],
    ["Mr. Ruiz has accepted the ------- to lead the project.", ["invitation", "invite", "invited", "inviting"], "Sau mạo từ the cần danh từ → invitation."],
  ]),
  lesson(3, "tense", "Hiện tại đơn, hiện tại tiếp diễn, hiện tại hoàn thành", [
    "Hiện tại đơn: S + V(s/es). Thói quen, sự thật, lịch trình. Dấu hiệu: every day, usually, always, often.",
    "Hiện tại tiếp diễn: S + am/is/are + V-ing. Đang xảy ra hoặc tạm thời. Dấu hiệu: now, currently, at the moment, this week.",
    "Hiện tại hoàn thành: S + have/has + V3. Việc đã xảy ra và còn liên quan tới hiện tại. Dấu hiệu: since, for, already, yet, recently, so far (riêng recently cũng hay đi với quá khứ đơn: We recently opened a branch).",
  ], [
    ["The shuttle bus leaves every 20 minutes.", "Xe đưa đón chạy 20 phút một chuyến. (lịch trình → hiện tại đơn)"],
    ["Our team is currently reviewing the applications.", "Nhóm chúng tôi hiện đang xem xét hồ sơ."],
    ["Sales have increased since January.", "Doanh số đã tăng kể từ tháng Một."],
  ], "Since + mốc thời gian (since 2019) thường đi với hiện tại hoàn thành ở vế chính. Đừng chọn quá khứ đơn chỉ vì thấy mốc thời gian. (Since còn nghĩa \"vì\", khi đó đi với mệnh đề: Since the room was booked, …)", [
    ["Ms. Okada ------- in the marketing department since 2019.", ["has worked", "works", "worked", "is working"], "Since 2019 → hiện tại hoàn thành has worked."],
    ["The technicians ------- the network at the moment, so the Internet may be slow.", ["are upgrading", "upgrade", "have upgraded", "upgraded"], "At the moment → hiện tại tiếp diễn."],
    ["The museum usually ------- at 9 A.M. on weekdays.", ["opens", "is opening", "opened", "has opened"], "Usually (thói quen, lịch cố định) → hiện tại đơn opens."],
  ]),
  richLesson({
    day: 4,
    skill: "sva",
    title: "Tìm chủ ngữ chính; các cụm có \"of\"",
    intro: [
      "Động từ chia theo **chủ ngữ chính**, không theo danh từ đứng sát nó. Cụm giới từ (of the repairs, on the shelf) và mệnh đề chen giữa (that the managers wrote) chỉ bổ nghĩa, nên hãy gạch đi rồi mới chia.",
      "Nhưng **không phải cụm \"of\" nào cũng gạch được**. Khi từ đứng trước of là từ chỉ lượng (a number, one, each, most, half…), chủ ngữ thật nằm ở chỗ khác. Bảng dưới cho từng trường hợp.",
    ],
    table: [
      ["Cấu trúc", "Động từ chia theo", "Ví dụ", "Vì sao"],
      ["The quality / cost / list / manager + of + N", "Danh từ **trước of** (quality, cost…)", "The quality of the products **has** improved. (Chất lượng sản phẩm đã cải thiện.)", "\"of the products\" chỉ nói chất lượng của cái gì; cái được nói tới là quality (số ít)."],
      ["A number of + N số nhiều", "**Số nhiều**", "A number of customers **have** complained. (Một số khách hàng đã phàn nàn.)", "\"A number of\" = many (nhiều). Chủ ngữ thật là customers."],
      ["The number of + N số nhiều", "**Số ít**", "The number of visitors **has** doubled. (Số lượng khách đã tăng gấp đôi.)", "Chủ ngữ là \"the number\" (con số), một con số → số ít."],
      ["One of + N số nhiều", "**Số ít**", "One of the printers **is** broken. (Một trong các máy in bị hỏng.)", "Chủ ngữ là \"one\" (một cái). Sau one of, danh từ vẫn phải số nhiều (printers)."],
      ["Each / Either / Neither of + N số nhiều", "Thông thường **số ít**", "Each of the rooms **has** a TV. (Mỗi phòng đều có TV.) · Neither of the offers **was** accepted. (Không đề nghị nào trong hai cái được chấp nhận.)", "Each = từng cái một; either/neither = một trong hai / không cái nào trong hai. Văn nói đôi khi dùng số nhiều sau either/neither of, nhưng văn viết trang trọng và TOEIC chọn số ít."],
      ["Most / Some / All / Half / The majority of + N", "Chia theo **danh từ sau of**", "Most of the employees **work** remotely. (Phần lớn nhân viên làm từ xa.) · Most of the money **was** spent. (Phần lớn số tiền đã được tiêu.) · Half of the budget **has** been used. (Một nửa ngân sách đã dùng.)", "Các từ này chỉ \"một phần của…\", nên động từ theo phần đó: danh từ đếm được số nhiều → số nhiều; danh từ không đếm được hoặc số ít → số ít."],
    ],
    steps: [
      "Tìm động từ cần chia, rồi tìm cụm danh từ đứng đầu câu.",
      "Nếu là danh từ thường + of + N (the cost of the repairs) → gạch \"of + N\", chia theo danh từ trước of.",
      "Nếu trước of là từ chỉ lượng → tra bảng: a number of → số nhiều; the number of, one of, each/either/neither of → số ít; most/some/all/half/the majority of → nhìn danh từ sau of (đếm được số nhiều hay không đếm được).",
      "Gạch tiếp các mệnh đề chen giữa (that/who…) rồi chọn is/are, has/have, V-s/V cho khớp.",
    ],
    examples: [
      { en: "The cost of the repairs **was** higher than expected.", vi: "Chi phí sửa chữa cao hơn dự kiến.", why: "Danh từ thường + of: chủ ngữ chính là cost (số ít), \"of the repairs\" chỉ bổ nghĩa → was." },
      { en: "A number of applicants **have** asked about the salary.", vi: "Một số ứng viên đã hỏi về mức lương.", why: "A number of = nhiều, chủ ngữ thật là applicants (số nhiều) → have." },
      { en: "One of our suppliers **has** raised its prices.", vi: "Một trong các nhà cung cấp của chúng tôi đã tăng giá.", why: "Chủ ngữ là one (một nhà cung cấp) → has; suppliers vẫn số nhiều sau one of." },
      { en: "Some of the furniture **needs** to be replaced.", vi: "Một số đồ nội thất cần được thay.", why: "Some of + furniture (không đếm được) → số ít needs. So sánh: Some of the chairs **need** to be replaced." },
    ],
    trap: "Bẫy thứ nhất: danh từ số nhiều đứng sát động từ (\"of the repairs\") khiến bạn chọn động từ số nhiều; với danh từ thường + of, hãy gạch \"of + N\". Bẫy thứ hai: áp dụng \"gạch of\" cho mọi cụm. A number of, most of, half of… KHÔNG gạch được: phải xem danh từ sau of. Ngược lại, với one of, the number of (và thông thường each of) thì từ đứng trước of mới là chủ ngữ, nên động từ số ít.",
    checks: [
      ["The quality of our products ------- improved a lot this year.", ["has", "have", "are", "were"], "Chủ ngữ chính là quality (số ít), \"of our products\" chỉ bổ nghĩa → has improved."],
      ["The documents in the blue folder ------- signed yesterday.", ["were", "was", "is", "has"], "Chủ ngữ chính là documents (số nhiều), yesterday → were."],
      ["The manager of the two branches ------- to Hanoi every month.", ["travels", "travel", "are traveling", "have traveled"], "Chủ ngữ chính là manager (số ít), every month → travels."],
    ],
  }),
  lesson(5, "prep", "In / on / at cho thời gian và nơi chốn", [
    "Thời gian: at + giờ (at 9 A.M., at noon); on + ngày, thứ (on Monday, on May 5); in + tháng, năm, mùa, buổi (in June, in 2025, in the morning).",
    "Nơi chốn: at + điểm cụ thể (at the front desk, at the airport); on + bề mặt, tầng, đường (on the third floor, on Main Street); in + không gian kín, thành phố, nước (in the office, in Seoul).",
    "Không dùng giới từ trước next/last/this/every: next Monday, every year.",
  ], [
    ["The meeting starts at 10 A.M. on Friday.", "Cuộc họp bắt đầu lúc 10 giờ sáng thứ Sáu."],
    ["Our office is on the fifth floor.", "Văn phòng chúng tôi ở tầng năm."],
  ], "Ngày cụ thể kèm buổi vẫn dùng on: on Monday morning (không phải in Monday morning).", [
    ["The new store will open ------- March 3.", ["on", "in", "at", "by the"], "Ngày cụ thể (March 3) → on."],
    ["All visitors must sign in ------- the reception desk.", ["at", "on", "in", "to"], "Một điểm cụ thể nơi khách làm thủ tục (quầy lễ tân) → at. On là nằm trên mặt quầy, in là ở bên trong, to chỉ hướng đi tới; không hợp với sign in."],
    ["The company was founded ------- 1998.", ["in", "on", "at", "for"], "Năm → in."],
  ]),
  lesson(6, "conj", "Liên từ hay giới từ?", [
    "Liên từ + MỆNH ĐỀ (S + V): although, because, while, if, when, before, after, since.",
    "Giới từ + DANH TỪ / V-ing: despite, in spite of, because of, due to, during.",
    "Cặp hay gặp: although ↔ despite (tương phản); because ↔ because of (nguyên nhân); while ↔ during (trong khi).",
  ], [
    ["Although the weather was bad, the event was a success.", "Dù thời tiết xấu, sự kiện vẫn thành công. (although + mệnh đề)"],
    ["Despite the bad weather, the event was a success.", "Bất chấp thời tiết xấu… (despite + danh từ)"],
  ], "Nhìn phía sau chỗ trống: có động từ chia (was, is, will…) → liên từ; chỉ có cụm danh từ → giới từ. Nghĩa đúng mà loại từ sai vẫn là đáp án sai.", [
    ["------- the train was late, Ms. Diaz arrived on time for the interview.", ["Although", "Despite", "Because of", "During"], "Sau chỗ trống là mệnh đề (the train was late) và nghĩa tương phản → Although."],
    ["The flight was canceled ------- heavy snow.", ["because of", "because", "although", "while"], "Sau chỗ trống chỉ là cụm danh từ (heavy snow) → giới từ because of."],
    ["Please turn off your phones ------- the presentation.", ["during", "while", "when", "although"], "Sau chỗ trống là danh từ (the presentation) → during."],
  ]),
  lesson(7, "wordform", "Vị trí của tính từ", [
    "Tính từ đứng TRƯỚC danh từ: an important client.",
    "Tính từ đứng SAU động từ nối: be, become, seem, remain, look, stay (The room remains quiet).",
    "Tính từ đứng sau tân ngữ của make, keep, find, consider: keep the area clean, find the plan useful.",
    "Trạng từ có thể đứng trước tính từ: highly effective, extremely busy.",
  ], [
    ["The training was extremely useful.", "Buổi đào tạo cực kỳ hữu ích. (be + adv + adj)"],
    ["Please keep your desk tidy.", "Hãy giữ bàn làm việc gọn gàng. (keep + O + adj)"],
  ], "Sau remain/become/seem nhiều bạn chọn trạng từ. Các động từ nối này đi với TÍNH TỪ.", [
    ["Prices have remained ------- for the past six months.", ["stable", "stably", "stability", "stabilize"], "Remain là động từ nối → tính từ stable."],
    ["The new layout makes the website more -------.", ["attractive", "attract", "attractively", "attraction"], "Make + O (the website) + (more) + tính từ → attractive."],
    ["Ms. Park gave a highly ------- speech at the conference.", ["effective", "effect", "effectively", "effectiveness"], "Giữa trạng từ highly và danh từ speech → tính từ effective."],
  ]),

  // ---------------------------------------------------------------- Week 2
  lesson(8, "gerund", "Động từ + V-ing hay + to V?", [
    "+ V-ing: avoid, consider, enjoy, finish, mind, suggest, recommend, postpone, delay, keep, deny.",
    "+ to V: agree, decide, plan, hope, expect, want, offer, refuse, promise, need, intend, aim.",
    "Mẹo: to V thường hướng tới tương lai (decide to go); V-ing thường nói về hành động như một việc (avoid going).",
  ], [
    ["We decided to postpone the launch.", "Chúng tôi quyết định hoãn ra mắt. (decide + to V, postpone + N)"],
    ["Have you finished writing the report?", "Bạn viết xong báo cáo chưa? (finish + V-ing)"],
  ], "Suggest và recommend đi với V-ing hoặc mệnh đề that: suggest meeting, không phải suggest to meet. (Recommend còn có mẫu recommend + người + to V, gặp ít hơn: I recommend you to book early.)", [
    ["The director has agreed ------- the budget for the trip.", ["to increase", "increasing", "increase", "increased"], "Agree + to V → to increase."],
    ["Visitors should avoid ------- in the loading area.", ["parking", "to park", "park", "parked"], "Avoid + V-ing → parking."],
    ["Mr. Ito suggested ------- the meeting to Thursday.", ["moving", "to move", "move", "moved"], "Suggest + V-ing → moving."],
  ]),
  lesson(9, "passive", "Câu bị động: công thức và khi nào dùng", [
    "Bị động: S + be (chia theo thì) + V3/ed (+ by O).",
    "Dùng khi chủ ngữ CHỊU tác động: The report was written by Ms. Lee.",
    "Dùng khi không cần biết ai làm: The office is cleaned every evening.",
    "Chỉ động từ có tân ngữ (ngoại động từ) mới có dạng bị động.",
  ], [
    ["The packages were delivered this morning.", "Các kiện hàng đã được giao sáng nay."],
    ["All visitors are required to sign in.", "Mọi khách đều phải ký tên khi vào."],
  ], "Thấy \"by + người\" phía sau gần như chắc chắn là bị động. Nhưng không có by vẫn có thể là bị động: hãy hỏi chủ ngữ có tự làm được hành động không.", [
    ["The winners ------- at the end of the ceremony.", ["will be announced", "will announce", "announced", "are announcing"], "Người thắng ĐƯỢC công bố, không tự công bố → bị động will be announced."],
    ["This bridge ------- by a local company in 1985.", ["was built", "built", "has built", "is building"], "Cây cầu được xây, có by + tác nhân và mốc 1985 → was built."],
    ["Lunch ------- in the cafeteria from noon to 2 P.M.", ["is served", "serves", "is serving", "served"], "Bữa trưa được phục vụ (lịch thường lệ) → is served."],
  ]),
  lesson(10, "tense", "Quá khứ đơn, hiện tại hoàn thành và tương lai", [
    "Quá khứ đơn: S + V2/ed. Việc đã xong ở thời điểm xác định: yesterday, last week, in 2020, two days ago.",
    "Hiện tại hoàn thành: không có thời điểm xác định, hoặc kéo dài tới nay: already, yet, recently, since, for (riêng recently cũng hay đi với quá khứ đơn).",
    "Tương lai: will + V (quyết định, dự đoán, lời hứa); be going to + V (dự định); hiện tại tiếp diễn cho kế hoạch đã sắp xếp.",
  ], [
    ["We hired three new engineers last month.", "Tháng trước chúng tôi tuyển 3 kỹ sư mới."],
    ["We have already hired three new engineers.", "Chúng tôi đã tuyển được 3 kỹ sư mới rồi."],
    ["The new policy will take effect next week.", "Chính sách mới sẽ có hiệu lực tuần sau."],
  ], "Ago, yesterday, last week/month… (đứng riêng làm trạng ngữ chỉ thời điểm đã qua) → quá khứ đơn; không dùng hiện tại hoàn thành với các mốc đã xác định này. Khác: since last year vẫn đi với hiện tại hoàn thành.", [
    ["Mr. Brown ------- the company two years ago.", ["joined", "has joined", "joins", "will join"], "Two years ago → quá khứ đơn joined."],
    ["The shipment has not arrived -------.", ["yet", "ago", "last week", "since"], "Câu phủ định ở hiện tại hoàn thành đi với yet (vẫn chưa)."],
    ["The renovation ------- next month, according to the schedule.", ["will begin", "began", "has begun", "begins already"], "Next month → tương lai will begin."],
  ]),
  lesson(11, "wordform", "Trạng từ và vị trí của trạng từ", [
    "Trạng từ bổ nghĩa cho động từ (work hard, respond quickly), tính từ (very busy, highly qualified), trạng từ khác, hoặc cả câu (Unfortunately, …).",
    "Vị trí hay thi: giữa be và V-ing/V3 (is rapidly growing, was carefully checked); giữa have và V3 (has recently opened); đầu câu trước dấu phẩy.",
    "Trạng từ không đứng giữa mạo từ và danh từ một mình (sai: the quickly delivery).",
  ], [
    ["The store has recently expanded its product line.", "Cửa hàng gần đây đã mở rộng dòng sản phẩm."],
    ["The data was carefully analyzed.", "Dữ liệu đã được phân tích cẩn thận."],
  ], "Khi 4 đáp án cùng gốc chỉ khác đuôi và câu đã đủ thành phần (S + V + O hoàn chỉnh) mà vẫn còn chỗ trống → gần như chắc chắn cần trạng từ.", [
    ["The company has ------- increased its online advertising.", ["significantly", "significant", "significance", "signify"], "Giữa has và V3 (increased) → trạng từ significantly."],
    ["All entries will be ------- reviewed by the judges.", ["thoroughly", "thorough", "thoroughness", "more thorough"], "Giữa be và V3 (reviewed) → trạng từ thoroughly."],
    ["-------, the concert has been canceled due to the storm.", ["Unfortunately", "Unfortunate", "Fortune", "Unfortunateness"], "Đầu câu, trước dấu phẩy, bổ nghĩa cả câu → trạng từ Unfortunately."],
  ]),
  lesson(12, "prep", "Cụm giới từ cố định hay gặp", [
    "Đi với danh từ/tính từ: in charge of (phụ trách), responsible for, in addition to, on behalf of (thay mặt), in response to.",
    "Thời hạn & tình trạng: on time (đúng giờ), in time (kịp lúc), ahead of schedule, out of stock, under construction, at no cost.",
    "Học theo cụm, không học giới từ lẻ: TOEIC kiểm tra cả cụm.",
  ], [
    ["Ms. Tran is in charge of the hiring process.", "Cô Trần phụ trách quy trình tuyển dụng."],
    ["The project was finished ahead of schedule.", "Dự án hoàn thành trước tiến độ."],
  ], "On time = đúng giờ đã hẹn; in time = kịp (trước khi quá muộn). Under construction = đang xây, không phải in construction.", [
    ["I am writing ------- behalf of the hiring committee.", ["on", "by", "at", "for"], "Cụm cố định on behalf of = thay mặt."],
    ["The new library is still ------- construction.", ["under", "in", "on", "at"], "Cụm cố định under construction = đang xây dựng."],
    ["Mr. Ali is responsible ------- training new staff.", ["for", "of", "to", "with"], "Responsible for + N/V-ing."],
  ]),
  lesson(13, "sva", "Each, every, a number of, the number of; danh từ không đếm được", [
    "Each / Every + N số ít + V số ít: Every employee has a badge.",
    "Each / Either / Neither of + N số nhiều + thông thường V số ít: Each of the rooms has a TV; Neither of the offers was accepted.",
    "A number of + N số nhiều + V số nhiều (nhiều…); The number of + N số nhiều + V số ít (con số…).",
    "Danh từ không đếm được dùng V số ít: information, equipment, furniture, advice, luggage, feedback.",
  ], [
    ["A number of customers have complained.", "Một số khách hàng đã phàn nàn."],
    ["The number of visitors has doubled.", "Số lượng khách đã tăng gấp đôi."],
  ], "Equipment, information, furniture không có dạng số nhiều -s. Thấy \"equipments\" trong đáp án là sai.", [
    ["Each of the new laptops ------- a two-year warranty.", ["comes with", "come with", "are coming with", "have come with"], "Each of + N số nhiều → động từ số ít comes."],
    ["The number of applications ------- risen sharply this year.", ["has", "have", "are", "were"], "The number of → động từ số ít has."],
    ["All the office ------- will be replaced next month.", ["furniture", "furnitures", "furnishes", "furnished"], "Furniture là danh từ không đếm được, không thêm -s."],
  ]),
  lesson(14, "conj", "Liên từ đẳng lập và cặp liên từ", [
    "and (thêm), but (trái ý), or (lựa chọn), so (kết quả), yet (nhưng mà).",
    "Cặp liên từ phải đi đúng đôi: both A and B; either A or B; neither A nor B; not only A but (also) B; whether A or B.",
    "A và B phải cùng dạng (song song): both quickly and accurately; not only cheap but also durable.",
  ], [
    ["Applicants can apply either online or in person.", "Ứng viên có thể nộp đơn trực tuyến hoặc trực tiếp."],
    ["The hotel is not only clean but also affordable.", "Khách sạn không chỉ sạch mà còn giá phải chăng."],
  ], "Thấy either → tìm or; neither → nor; both → and; not only → but (also). Nhận ra nửa đầu của cặp giúp loại nhanh các liên từ sai đôi mà không cần dịch cả câu. Sau đó kiểm tra hai vế có cùng dạng không (song song): both quickly and accurately, không phải both quickly and accurate.", [
    ["Neither the manager ------- her assistant was available for comment.", ["nor", "or", "and", "but"], "Neither đi với nor."],
    ["The software is both easy to use ------- inexpensive.", ["and", "or", "nor", "but also"], "Both đi với and."],
    ["The tour was short, ------- the guide covered all the main sights.", ["but", "or", "so", "nor"], "Hai vế trái ý (ngắn nhưng vẫn đủ) → but."],
  ]),

  // ---------------------------------------------------------------- Week 3
  lesson(15, "tense", "Thì trong mệnh đề thời gian và điều kiện", [
    "Sau when, before, after, as soon as, until, once, if, unless: dùng HIỆN TẠI để nói về tương lai.",
    "Mẫu: When/As soon as + S + V(hiện tại), S + will + V.",
    "Có thể dùng hiện tại hoàn thành để nhấn mạnh việc xong trước: once you have read it, …",
  ], [
    ["As soon as the shipment arrives, we will call you.", "Ngay khi hàng tới, chúng tôi sẽ gọi bạn. (không dùng will arrive)"],
    ["Please wait here until your name is called.", "Vui lòng chờ ở đây cho tới khi được gọi tên."],
  ], "Đáp án will + V trong mệnh đề có when/as soon as/before là bẫy phổ biến. Vế chứa liên từ thời gian dùng hiện tại.", [
    ["We will send the invoice as soon as the order -------.", ["is confirmed", "will be confirmed", "was confirmed", "confirmed"], "Sau as soon as dùng hiện tại (ở đây là bị động) để nói tương lai → is confirmed."],
    ["Before you ------- the building, please return your visitor pass.", ["leave", "will leave", "left", "are left"], "Sau before dùng hiện tại → leave."],
    ["If the weather ------- good, the picnic will be held in the park.", ["is", "will be", "was", "has"], "Mệnh đề if (điều kiện có thật) dùng hiện tại → is."],
  ]),
  lesson(16, "wordform", "Danh từ chỉ người hay chỉ việc?", [
    "Cùng gốc có thể có 2 danh từ: người (-er, -or, -ant, -ee, -ist) và việc/vật (-tion, -ment, -ance).",
    "applicant (người nộp đơn) / application (đơn); employee (nhân viên) / employment (việc làm); attendee / attendance; supervisor / supervision; consultant / consultation.",
    "Xem nghĩa và mạo từ: a/an + danh từ đếm được số ít; danh từ chỉ người thường đếm được.",
  ], [
    ["All applicants must submit an application form.", "Mọi ứng viên phải nộp đơn đăng ký."],
    ["Attendance at the meeting is required for all employees.", "Mọi nhân viên bắt buộc tham dự cuộc họp."],
  ], "Khi cả hai đều là danh từ, phải dựa vào nghĩa: \"hire an ------\" cần người (applicant), \"review the ------\" thường là vật/việc.", [
    ["The company plans to hire an experienced ------- to manage its finances.", ["accountant", "accounting", "account", "accountable"], "Hire an + người → accountant (kế toán viên)."],
    ["------- at this year's trade fair was higher than ever.", ["Attendance", "Attendee", "Attend", "Attended"], "Nói về lượng người tham dự (việc tham dự), động từ was số ít → Attendance."],
    ["Each ------- will receive a name badge at the entrance.", ["participant", "participation", "participate", "participatory"], "Each + danh từ đếm được số ít chỉ người nhận thẻ → participant."],
  ]),
  lesson(17, "gerund", "Giới từ + V-ing; \"to\" là giới từ", [
    "Sau giới từ (in, on, of, for, about, before, after, by, without) động từ phải ở dạng V-ing: before leaving, by using. (Ngoại lệ ít gặp: except, but + V nguyên mẫu.)",
    "Một số cụm có to là GIỚI TỪ nên + V-ing: look forward to, be committed to, be dedicated to, be used to, in addition to, contribute to, object to.",
    "Thử: thay danh từ vào sau to được thì to là giới từ (look forward to the party → look forward to meeting you).",
  ], [
    ["We look forward to working with you.", "Chúng tôi mong được làm việc với bạn."],
    ["You can save time by booking online.", "Bạn có thể tiết kiệm thời gian bằng cách đặt trực tuyến."],
  ], "Look forward to + V nguyên mẫu là lỗi cực kỳ hay gặp. Sau look forward to là V-ing hoặc danh từ.", [
    ["Thank you for ------- our annual charity dinner.", ["attending", "attend", "to attend", "attended"], "Sau giới từ for → V-ing attending."],
    ["The company is committed to ------- its carbon emissions.", ["reducing", "reduce", "reduced", "reduces"], "Be committed to (to là giới từ) + V-ing."],
    ["Please read the manual before ------- the machine.", ["operating", "operate", "operated", "to operate"], "Sau before (giới từ) → V-ing."],
  ]),
  lesson(18, "passive", "Bị động theo từng thì", [
    "Hiện tại đơn: am/is/are + V3. Quá khứ đơn: was/were + V3.",
    "Tiếp diễn: am/is/are/was/were + being + V3 (The road is being repaired).",
    "Hoàn thành: have/has/had + been + V3 (The order has been shipped).",
    "Tương lai: will be + V3. Khuyết thiếu: can/must/should + be + V3.",
  ], [
    ["The conference room is being cleaned right now.", "Phòng họp đang được dọn ngay lúc này."],
    ["Your order has been shipped.", "Đơn hàng của bạn đã được gửi đi."],
  ], "Chọn \"being\" khi có dấu hiệu tiếp diễn (now, currently, at the moment); chọn \"been\" khi đi sau have/has/had.", [
    ["The elevator ------- at the moment, so please use the stairs.", ["is being repaired", "is repairing", "has repaired", "repairs"], "At the moment + thang máy được sửa → bị động tiếp diễn is being repaired."],
    ["All tickets for Saturday's show ------- already been sold.", ["have", "has", "are", "were"], "Chủ ngữ tickets số nhiều + been sold → have."],
    ["The final schedule will ------- to participants next week.", ["be sent", "send", "sent", "sending"], "Will + be + V3 → be sent."],
  ]),
  lesson(19, "prep", "By / until, for / since, during / within", [
    "by + mốc = chậm nhất vào lúc đó (submit by Friday). until + mốc = kéo dài liên tục tới lúc đó (stay open until 9).",
    "for + khoảng thời gian (for three years); since + mốc bắt đầu (since 2020).",
    "during + sự kiện/khoảng (during the meeting); within + khoảng = trong vòng (within 24 hours).",
  ], [
    ["Please return the form by May 10.", "Vui lòng nộp lại mẫu đơn chậm nhất ngày 10/5."],
    ["The store will be closed until Monday.", "Cửa hàng đóng cửa cho tới thứ Hai."],
    ["Refunds are processed within five business days.", "Hoàn tiền được xử lý trong vòng 5 ngày làm việc."],
  ], "Hỏi động từ là việc một lần (submit, finish, arrive → by) hay việc kéo dài (stay, remain, wait, be closed → until).", [
    ["Applications must be submitted ------- June 30.", ["by", "until", "since", "during"], "Nộp là việc một lần, hạn chót → by."],
    ["The museum will remain closed ------- the end of the month.", ["until", "by", "within", "for"], "Remain closed kéo dài liên tục → until."],
    ["Ms. Gomez has worked here ------- ten years.", ["for", "since", "during", "within"], "Khoảng thời gian (ten years) với hiện tại hoàn thành → for."],
  ]),
  lesson(20, "sva", "Chủ ngữ ghép: and, or, nor, as well as", [
    "A and B → thường là động từ số nhiều: The manager and her assistant ARE here. (Trừ khi A and B chỉ một người hay một thứ: The CEO and founder IS here.)",
    "Either A or B / Neither A nor B / not only A but also B → chia theo B (danh từ gần động từ nhất).",
    "A as well as B, A along with B, A together with B → chia theo A (B chỉ là phần thêm).",
  ], [
    ["Neither the drivers nor the manager was informed.", "Cả tài xế lẫn quản lý đều không được báo. (chia theo manager)"],
    ["The CEO, as well as two directors, is attending.", "CEO cùng hai giám đốc đang tham dự. (chia theo CEO)"],
  ], "Đừng thấy hai người là chọn số nhiều: với or / nor / as well as / along with, động từ không chia theo cả hai danh từ. Chủ ngữ nối bằng and thường là số nhiều, trừ khi đi sau each/every hoặc là một khối (bread and butter is…).", [
    ["The sales report and the budget proposal ------- ready for review.", ["are", "is", "was", "has been"], "A and B → số nhiều are."],
    ["Either the trainees or the supervisor ------- the room every evening.", ["locks", "lock", "are locking", "have locked"], "Either A or B → chia theo supervisor (số ít) → locks."],
    ["Mr. Chen, along with his colleagues, ------- the award ceremony tonight.", ["is attending", "are attending", "attend", "have attended"], "Along with → chia theo Mr. Chen (số ít) → is attending."],
  ]),
  lesson(21, "tense", "Quá khứ hoàn thành", [
    "Quá khứ hoàn thành: S + had + V3. Việc xảy ra TRƯỚC một việc khác trong quá khứ.",
    "Dấu hiệu: by the time + quá khứ đơn, already (trong câu kể quá khứ). Với before/after + quá khứ, had + V3 nhấn mạnh việc nào xong trước (việc đó nằm ở vế KHÔNG có before, hoặc ở vế có after); quá khứ đơn cũng thường đúng vì từ nối đã cho biết thứ tự.",
    "Mẫu: By the time S + V2, S + had + V3.",
  ], [
    ["By the time we arrived, the presentation had started.", "Lúc chúng tôi đến thì buổi thuyết trình đã bắt đầu rồi."],
    ["She had worked in Tokyo before she moved to Hanoi.", "Cô ấy từng làm ở Tokyo trước khi chuyển tới Hà Nội."],
  ], "By the time + quá khứ → vế chính thường dùng had + V3. By the time + hiện tại → vế chính dùng will have + V3 (học ở Ngày 30).", [
    ["By the time the technician arrived, the problem ------- solved.", ["had been", "has been", "is", "will be"], "By the time + quá khứ (arrived) → quá khứ hoàn thành (bị động) had been."],
    ["Ms. Rao ------- the contract before she left the office.", ["had signed", "has signed", "signs", "will sign"], "Ký trước khi rời đi (cả hai trong quá khứ) → had signed."],
    ["The flight had ------- left when we reached the gate.", ["already", "yet", "still", "ago"], "Had + already + V3: đã rời đi rồi."],
  ]),

  // ---------------------------------------------------------------- Week 4
  lesson(22, "conj", "Trạng từ nối: however, therefore, moreover…", [
    "Trạng từ nối đứng đầu câu (sau dấu chấm) hoặc sau dấu chấm phẩy, theo sau là dấu phẩy: ; however, …",
    "Tương phản: however, nevertheless. Kết quả: therefore, as a result, consequently. Thêm ý: moreover, in addition, furthermore. Điều kiện: otherwise (nếu không thì). Thay thế: instead.",
    "Trạng từ nối KHÔNG nối hai mệnh đề bằng dấu phẩy như liên từ (sai: …, however we…).",
  ], [
    ["The road was closed; therefore, we took the train.", "Đường bị đóng; vì vậy chúng tôi đi tàu."],
    ["Please confirm by Friday. Otherwise, your seat may be released.", "Vui lòng xác nhận trước thứ Sáu. Nếu không, chỗ của bạn có thể bị hủy."],
  ], "Có dấu chấm phẩy hoặc dấu chấm trước chỗ trống, dấu phẩy sau → cần trạng từ nối, không phải liên từ (although, because).", [
    ["Our old supplier raised its prices; -------, we have started working with a new one.", ["therefore", "although", "because", "despite"], "Sau dấu chấm phẩy, nghĩa kết quả → therefore."],
    ["The hotel is close to the airport. -------, it offers a free shuttle service.", ["In addition", "However", "Otherwise", "Instead"], "Thêm một ưu điểm → In addition."],
    ["Please save your work often. -------, you may lose your changes.", ["Otherwise", "Therefore", "Moreover", "As a result"], "Nếu không làm vậy thì… → Otherwise."],
  ]),
  lesson(23, "passive", "Chủ động hay bị động? Nhìn tân ngữ", [
    "Ngoại động từ ở chủ động phải có tân ngữ theo sau: The team completed THE PROJECT.",
    "Sau chỗ trống KHÔNG có tân ngữ (chỉ có by, giới từ, trạng từ, dấu chấm) → thường là bị động, nhưng chỉ khi động từ là ngoại động từ (ship, send, approve). Nội động từ (arrive, occur, rise, begin) không có tân ngữ và cũng không có bị động: The shipment arrived (không phải was arrived).",
    "Sau chỗ trống CÓ danh từ làm tân ngữ → thường là chủ động.",
  ], [
    ["The manager reviewed the proposal.", "Quản lý đã xem xét đề xuất. (có tân ngữ → chủ động)"],
    ["The proposal was reviewed carefully.", "Đề xuất đã được xem xét kỹ. (không tân ngữ → bị động)"],
  ], "Cách nhanh cho câu chủ động/bị động: không cần dịch, xem có danh từ làm tân ngữ ngay sau chỗ trống hay không. Nhớ kiểm tra động từ có nhận tân ngữ được không: arrive, occur, rise… là nội động từ nên chỉ dùng chủ động (Ngày 47).", [
    ["The marketing team ------- a new advertising campaign last week.", ["launched", "was launched", "has been launched", "is launched"], "Có tân ngữ (a new advertising campaign) → chủ động launched."],
    ["The new safety rules ------- to all staff on Monday.", ["were explained", "explained", "have explained", "are explaining"], "Không có tân ngữ, quy định được giải thích → bị động were explained."],
    ["Ms. Kim ------- the conference schedule yesterday.", ["updated", "was updated", "has been updated", "is updated"], "Có tân ngữ (the conference schedule) → chủ động updated."],
  ]),
  lesson(24, "wordform", "Tính từ -ing hay -ed?", [
    "-ing: mô tả vật/việc GÂY RA cảm xúc: an interesting book, a confusing map.",
    "-ed: mô tả người CẢM THẤY: interested customers, confused visitors.",
    "Ngoài cảm xúc: -ing là chủ động (rising prices = giá đang tăng), -ed là bị động (a revised schedule = lịch đã được sửa).",
  ], [
    ["The results were disappointing.", "Kết quả thật đáng thất vọng."],
    ["Interested applicants should call Ms. Ito.", "Ứng viên quan tâm hãy gọi cô Ito."],
    ["Please see the attached file.", "Vui lòng xem tệp đính kèm. (tệp ĐƯỢC đính kèm)"],
  ], "Các cụm cố định hay gặp: attached file, enclosed document, experienced staff, qualified candidates, limited time, increasing demand, leading company.", [
    ["------- candidates should send their résumés to the HR department.", ["Interested", "Interesting", "Interest", "Interestingly"], "Ứng viên CẢM THẤY quan tâm → Interested."],
    ["Please review the ------- document and sign it.", ["enclosed", "enclosing", "enclose", "enclosure"], "Tài liệu ĐƯỢC gửi kèm → enclosed."],
    ["Due to ------- demand, we have extended our opening hours.", ["increasing", "increases", "increase", "increasingly"], "Nhu cầu đang tăng (chủ động, đang diễn ra) → increasing."],
  ]),
  lesson(25, "gerund", "Động từ + tân ngữ + to V; make/let/have + O + V", [
    "V + O + to V: ask, allow, encourage, require, remind, invite, advise, expect, permit, urge (ask staff to arrive early).",
    "Bị động tương ứng: be + V3 + to V (Staff are asked to arrive early).",
    "make / let / have + O + V nguyên mẫu (let me know, have the technician check it). help + O + (to) V.",
  ], [
    ["We encourage all employees to attend the workshop.", "Chúng tôi khuyến khích mọi nhân viên tham dự hội thảo."],
    ["Please let us know if you have any questions.", "Hãy cho chúng tôi biết nếu bạn có câu hỏi."],
  ], "Sau let/make/have + O KHÔNG có to. Sau allow/ask/encourage + O PHẢI có to.", [
    ["The new policy allows employees ------- from home twice a week.", ["to work", "working", "work", "worked"], "Allow + O + to V → to work."],
    ["Guests are reminded ------- their room keys at the front desk.", ["to leave", "leaving", "leave", "left"], "Bị động be reminded + to V."],
    ["Please have the receptionist ------- your parking ticket.", ["stamp", "to stamp", "stamping", "stamped"], "Have + người + V nguyên mẫu → stamp."],
  ]),
  lesson(26, "prep", "Giới từ chỉ vị trí và chuyển động", [
    "across (băng qua, bên kia: across the street), along (dọc theo), through (xuyên qua), throughout (khắp, suốt: throughout the city, throughout the year).",
    "between (giữa hai), among (giữa nhiều), opposite (đối diện), next to/beside (bên cạnh), behind (phía sau), within (bên trong phạm vi: within walking distance).",
    "toward(s) (về phía), into (vào trong), out of (ra khỏi), past (đi qua).",
  ], [
    ["There is a bank across the street from the hotel.", "Có một ngân hàng ở bên kia đường đối diện khách sạn."],
    ["The festival is held throughout the city.", "Lễ hội được tổ chức khắp thành phố."],
  ], "Throughout = khắp/suốt (cả không gian lẫn thời gian). Through = xuyên qua (đi từ đầu này sang đầu kia).", [
    ["Trees have been planted ------- the river.", ["along", "between", "among", "through"], "Trồng dọc theo bờ sông → along."],
    ["The hotel is ------- walking distance of the convention center.", ["within", "among", "through", "across"], "Cụm within walking distance of = trong khoảng đi bộ tới."],
    ["Free Wi-Fi is available ------- the building.", ["throughout", "between", "along", "toward"], "Khắp tòa nhà → throughout."],
  ]),
  lesson(27, "sva", "Đại từ: chủ ngữ, tân ngữ, sở hữu, phản thân", [
    "Chủ ngữ: I, you, he, she, it, we, they (đứng trước động từ).",
    "Tân ngữ: me, you, him, her, it, us, them (sau động từ, sau giới từ).",
    "Tính từ sở hữu + N: my, your, his, her, its, our, their. Đại từ sở hữu đứng một mình: mine, yours, his, hers, ours, theirs.",
    "Phản thân: myself, yourself, himself, themselves… (chủ ngữ tự làm cho mình, hoặc by + -self = một mình).",
  ], [
    ["Ms. Lee completed the report by herself.", "Cô Lee tự mình hoàn thành báo cáo."],
    ["Our prices are lower than theirs.", "Giá của chúng tôi thấp hơn giá của họ. (theirs = their prices)"],
  ], "Trước danh từ → tính từ sở hữu (their office). Không có danh từ phía sau → đại từ sở hữu (theirs). Its (sở hữu) khác it's (it is).", [
    ["The company announced ------- quarterly results on Monday.", ["its", "it's", "it", "itself"], "Trước danh từ results cần tính từ sở hữu → its."],
    ["Mr. Ozawa prefers to handle client complaints -------.", ["himself", "him", "his", "he"], "Tự mình xử lý (cuối câu, nhấn mạnh) → himself."],
    ["If you cannot find your manual, you may borrow -------.", ["mine", "my", "me", "myself"], "Không có danh từ phía sau, thay cho my manual → mine."],
  ]),
  lesson(28, "conj", "Đại từ quan hệ: who, which, that, whose", [
    "who: thay cho người (làm chủ ngữ). which: thay cho vật. that: thay cho người hoặc vật (không dùng sau dấu phẩy).",
    "whose + N: sở hữu (the client whose order was delayed).",
    "whom: người làm tân ngữ (the candidate whom we interviewed), thường thay được bằng who/that.",
  ], [
    ["The employee who won the award has worked here for ten years.", "Nhân viên giành giải đã làm ở đây 10 năm."],
    ["We contacted the customer whose package was lost.", "Chúng tôi đã liên hệ vị khách bị thất lạc kiện hàng."],
  ], "Sau chỗ trống là danh từ (không có mạo từ) rồi tới động từ → whose. Sau dấu phẩy không dùng that.", [
    ["Passengers ------- flights have been canceled may request a refund.", ["whose", "who", "which", "whom"], "Sau chỗ trống là danh từ flights (của hành khách) → whose."],
    ["The printer, ------- was bought last year, has already broken down.", ["which", "that", "who", "whose"], "Vật, sau dấu phẩy → which (không dùng that)."],
    ["Anyone ------- wants to join the trip should sign up by Friday.", ["who", "which", "whose", "whom"], "Người, làm chủ ngữ cho wants → who."],
  ]),
];
