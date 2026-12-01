import { lesson, type GrammarLesson } from "./types";

export const weeks5to8: GrammarLesson[] = [
  // ---------------------------------------------------------------- Week 5
  lesson(29, "wordform", "So sánh hơn và so sánh nhất", [
    "So sánh hơn: adj ngắn + -er + than (cheaper than); more + adj dài + than (more expensive than).",
    "So sánh nhất: the + adj-est (the cheapest); the most + adj dài (the most popular). Hay đi với of/in/ever: the best in the city.",
    "Nhấn mạnh so sánh hơn: much, far, even, a lot, significantly + so sánh hơn (much faster). KHÔNG dùng very.",
    "Bất quy tắc: good/well → better → best; bad → worse → worst; little → less → least; many/much → more → most.",
  ], [
    ["This model is far lighter than the previous one.", "Mẫu này nhẹ hơn nhiều so với mẫu trước."],
    ["It was the most successful product launch in our history.", "Đó là lần ra mắt sản phẩm thành công nhất trong lịch sử công ty."],
  ], "Thấy than → chọn dạng so sánh hơn. Thấy the + … + of/in/ever → so sánh nhất. \"very cheaper\" là sai (dùng much/far cheaper).", [
    ["The new route is ------- than the old one by about ten minutes.", ["shorter", "short", "shortest", "more short"], "Có than → so sánh hơn shorter (adj ngắn thêm -er)."],
    ["This is the ------- hotel we have ever stayed at.", ["most comfortable", "more comfortable", "comfortable", "comfortably"], "The + … + ever → so sánh nhất the most comfortable."],
    ["Online sales were ------- higher this year than last year.", ["significantly", "very", "most", "more"], "Nhấn mạnh so sánh hơn (higher) → significantly. Very không đi với so sánh hơn."],
  ]),
  lesson(30, "tense", "Tương lai hoàn thành và tương lai tiếp diễn", [
    "Tương lai hoàn thành: will have + V3. Việc sẽ XONG trước một mốc tương lai. Dấu hiệu: by + mốc tương lai, by the time + hiện tại.",
    "Tương lai tiếp diễn: will be + V-ing. Việc sẽ ĐANG diễn ra tại một thời điểm tương lai (this time tomorrow, at 3 P.M. next Monday).",
  ], [
    ["By the end of this year, we will have opened five new stores.", "Đến cuối năm nay, chúng tôi sẽ mở xong 5 cửa hàng mới."],
    ["This time next week, I will be traveling to Singapore.", "Giờ này tuần sau, tôi đang trên đường đi Singapore."],
  ], "By + mốc TƯƠNG LAI → will have + V3; by + mốc QUÁ KHỨ → had + V3. Đọc kỹ mốc thời gian.", [
    ["By next Friday, the contractors ------- the new kitchen.", ["will have finished", "had finished", "have finished", "finished"], "By + mốc tương lai (next Friday) → will have finished."],
    ["At 10 A.M. tomorrow, Ms. Hale ------- a presentation to the board.", ["will be giving", "had given", "gave", "has given"], "Đang diễn ra tại một thời điểm tương lai → will be giving."],
    ["By the time you receive this letter, we ------- to our new office.", ["will have moved", "had moved", "moved", "were moving"], "By the time + hiện tại (receive) → will have moved."],
  ]),
  lesson(31, "sva", "Động từ trong mệnh đề quan hệ", [
    "Động từ sau who/which/that chia theo danh từ ĐỨNG TRƯỚC đại từ quan hệ.",
    "the customer who CALLS (số ít) / the customers who CALL (số nhiều).",
    "Cẩn thận với \"one of the + N số nhiều + who\": động từ thường chia theo N số nhiều (one of the people who work here).",
  ], [
    ["Employees who work overtime receive extra pay.", "Nhân viên làm thêm giờ được trả thêm."],
    ["The laptop that was left in the lobby belongs to Mr. Ito.", "Chiếc laptop bị bỏ quên ở sảnh là của ông Ito."],
  ], "Tìm danh từ ngay trước who/which/that, rồi chia động từ theo nó. Đừng chia theo chủ ngữ của cả câu.", [
    ["Visitors who ------- a parking permit should display it on the dashboard.", ["have", "has", "having", "is having"], "Who thay cho visitors (số nhiều) → have."],
    ["The report that ------- submitted on Friday contains several errors.", ["was", "were", "are", "have"], "That thay cho report (số ít), quá khứ → was."],
    ["Ms. Silva manages the team that ------- our mobile app.", ["develops", "develop", "are developing", "have developed"], "That thay cho team (số ít) → develops."],
  ]),
  lesson(32, "prep", "Danh từ + giới từ", [
    "increase/decrease/rise in (tăng/giảm về…): an increase in sales.",
    "demand for, need for, request for, reason for, solution to, access to, approach to, response to, effect on, impact on.",
    "experience in, interest in, investment in, delay in, change in.",
  ], [
    ["There has been a sharp rise in demand for electric cars.", "Nhu cầu xe điện tăng mạnh."],
    ["All staff have access to the online library.", "Mọi nhân viên đều truy cập được thư viện trực tuyến."],
  ], "Hay gặp: access to, solution to (a solution to the problem). Lưu ý solution for cũng dùng được khi nói \"giải pháp cho ai/nhu cầu nào\" (a solution for small businesses), nên hãy dựa vào các phương án trong câu.", [
    ["The report shows a 10 percent increase ------- profits.", ["in", "of", "on", "at"], "Increase in + thứ tăng → in."],
    ["We have found a solution ------- the scheduling problem.", ["to", "of", "at", "with"], "Solution to → to."],
    ["The new law will have a major impact ------- small businesses.", ["on", "in", "to", "for"], "Impact on → on."],
  ]),
  lesson(33, "passive", "Bị động với động từ khuyết thiếu", [
    "Mẫu: can / could / must / should / may / might / will + be + V3.",
    "Thường gặp trong thông báo, quy định: Forms must be submitted…, Tickets can be purchased…, Items may be returned…",
    "Hoàn thành: should have been + V3 = lẽ ra đã được… (nhưng thực tế chưa); must have been + V3 = chắc hẳn đã được… (suy đoán về việc đã xảy ra).",
  ], [
    ["Tickets can be purchased at the box office.", "Có thể mua vé ở quầy vé."],
    ["All expense reports must be approved by a manager.", "Mọi báo cáo chi phí phải được quản lý duyệt."],
    ["The parcel must have been delivered already; the receipt is signed.", "Bưu kiện chắc hẳn đã được giao rồi; biên nhận đã có chữ ký. (must have been = suy đoán)"],
  ], "Sau can/could/must/should/may/might/will/would là V nguyên mẫu: must be submitted (không phải must submitted, must is submitted). Đừng nhầm should have been (lẽ ra đã được) với must have been (chắc hẳn đã được).", [
    ["Unused items may ------- within 30 days for a full refund.", ["be returned", "return", "returned", "have returned"], "Món hàng được trả lại, sau may → be returned."],
    ["Visitor badges must ------- at all times in the factory.", ["be worn", "wear", "wearing", "worn"], "Thẻ được đeo → must be worn."],
    ["The error should ------- before the brochures were printed.", ["have been corrected", "be corrected", "corrected", "correcting"], "Lẽ ra đã được sửa (trong quá khứ) → should have been corrected."],
  ]),
  lesson(34, "gerund", "Remember, stop, try, forget: + V-ing hay + to V?", [
    "remember/forget + to V: nhớ/quên PHẢI làm (việc chưa làm). remember/forget + V-ing: nhớ/quên ĐÃ làm.",
    "stop + V-ing: dừng hẳn việc đang làm. stop + to V: dừng lại ĐỂ làm việc khác.",
    "try + to V: cố gắng. try + V-ing: thử làm xem sao.",
    "regret + to V: lấy làm tiếc phải (thông báo): We regret to inform you…",
  ], [
    ["Please remember to lock the door when you leave.", "Nhớ khóa cửa khi ra về."],
    ["We regret to inform you that the event has been canceled.", "Chúng tôi rất tiếc phải thông báo sự kiện đã bị hủy."],
  ], "Câu nhắc việc CẦN làm (Please remember…, Don't forget…) dùng + to V. Chỉ khi nói nhớ/quên một việc ĐÃ làm mới dùng V-ing (I remember meeting her last year).", [
    ["Please remember ------- your timesheet before Friday.", ["to submit", "submitting", "submit", "submitted"], "Nhắc việc phải làm → remember to submit."],
    ["The company stopped ------- paper invoices last year.", ["sending", "to send", "send", "sent"], "Dừng hẳn việc gửi → stopped sending."],
    ["We regret ------- you that your application was not successful.", ["to inform", "informing", "inform", "informed"], "Thông báo tin không vui → regret to inform."],
  ]),
  lesson(35, "conj", "Liên từ điều kiện và thời gian nâng cao", [
    "unless = if … not (trừ khi): Unless you register, you cannot attend.",
    "as long as / provided (that) / providing = miễn là. in case = phòng khi. once = một khi, ngay khi.",
    "now that = vì giờ đây. even though / even if = mặc dù / ngay cả khi.",
  ], [
    ["You can return the item as long as you keep the receipt.", "Bạn có thể trả hàng miễn là còn giữ hóa đơn."],
    ["Bring an umbrella in case it rains.", "Mang ô theo phòng khi trời mưa."],
  ], "Unless đã mang nghĩa phủ định, nên vế sau unless không thêm not: Unless you HURRY (không phải unless you don't hurry).", [
    ["The event will be held outdoors ------- it rains.", ["unless", "as long as", "once", "because"], "Tổ chức ngoài trời trừ khi trời mưa → unless."],
    ["------- the contract is signed, work on the project can begin.", ["Once", "Unless", "Although", "Even if"], "Một khi hợp đồng được ký thì bắt đầu → Once."],
    ["Keep a copy of the invoice ------- there is a problem with the payment.", ["in case", "unless", "so that", "even though"], "Giữ bản sao phòng khi có vấn đề → in case."],
  ]),

  // ---------------------------------------------------------------- Week 6
  lesson(36, "wordform", "Danh từ ghép: danh từ bổ nghĩa cho danh từ", [
    "Danh từ có thể đứng trước danh từ khác như tính từ: safety regulations, sales figures, customer satisfaction, job applicants.",
    "Danh từ đứng trước thường ở dạng số ít: a shoe store (không phải a shoes store). Một số cụm cố định giữ -s: sales department, savings account.",
    "Nếu có cả tính từ lẫn danh từ trong đáp án, xem cụm nào là cụm quen dùng (customer service, không phải customary service).",
  ], [
    ["Please follow all safety procedures in the lab.", "Hãy tuân thủ mọi quy trình an toàn trong phòng thí nghiệm."],
    ["Customer satisfaction is our top priority.", "Sự hài lòng của khách hàng là ưu tiên hàng đầu."],
  ], "Đừng luôn chọn tính từ trước danh từ: nhiều cụm TOEIC là danh từ + danh từ (application form, expiration date, retirement party).", [
    ["Please fill out the ------- form and return it to the front desk.", ["registration", "registered", "register", "registering"], "Cụm danh từ ghép registration form = mẫu đăng ký."],
    ["The ------- date of this coupon is printed on the back.", ["expiration", "expire", "expired", "expiring"], "Cụm danh từ ghép expiration date = ngày hết hạn."],
    ["Our ------- department will contact you about your order.", ["sales", "sell", "sold", "selling"], "Cụm cố định sales department = phòng kinh doanh."],
  ]),
  lesson(37, "tense", "Câu điều kiện loại 1 và loại 2", [
    "Loại 1 (có thể xảy ra): If + S + V(hiện tại), S + will/can/may + V.",
    "Loại 2 (không có thật ở hiện tại, giả định): If + S + V2/ed (be → were), S + would/could + V.",
    "Mệnh đề if có thể đứng sau: We will call you if the item arrives.",
  ], [
    ["If you order today, you will receive a 10 percent discount.", "Nếu đặt hôm nay, bạn sẽ được giảm 10%."],
    ["If we had more staff, we would open on Sundays.", "Nếu có thêm nhân viên, chúng tôi sẽ mở cửa Chủ nhật. (thực tế không có)"],
  ], "Vế if dùng quá khứ (had, were) → vế kia dùng would/could. Không trộn will với vế if ở quá khứ.", [
    ["If the package ------- by Friday, please contact customer service.", ["does not arrive", "will not arrive", "would not arrive", "had not arrived"], "Điều kiện có thể xảy ra (loại 1) → vế if ở hiện tại: does not arrive."],
    ["If the office were closer to the station, more people ------- to work there.", ["would want", "will want", "want", "wanted"], "Vế if ở quá khứ (were) → loại 2: would want."],
    ["Customers ------- free shipping if they spend over $50.", ["will receive", "would have received", "received", "had received"], "Vế if ở hiện tại (spend) → loại 1: will receive."],
  ]),
  lesson(38, "sva", "V-ing / to V làm chủ ngữ; danh từ tập hợp", [
    "V-ing hoặc to V làm chủ ngữ → động từ SỐ ÍT: Reading reviews helps customers decide.",
    "Mệnh đề làm chủ ngữ cũng chia số ít: What we need is more time.",
    "Danh từ tập hợp (staff, team, committee, company, audience, management) thường chia số ít khi nói cả nhóm như một đơn vị (kiểu tiếng Anh Mỹ hay gặp trong TOEIC); tiếng Anh Anh có thể chia số nhiều khi nhấn từng thành viên, nên hãy xem đại từ đi kèm (its → số ít).",
  ], [
    ["Reducing costs is the main goal this year.", "Cắt giảm chi phí là mục tiêu chính năm nay."],
    ["The committee has approved the new design.", "Ủy ban đã phê duyệt thiết kế mới."],
  ], "\"Hiring new engineers ARE…\" sai: chủ ngữ là hành động hiring (số ít), không phải engineers.", [
    ["Attending industry conferences ------- employees build useful contacts.", ["helps", "help", "are helping", "have helped"], "V-ing làm chủ ngữ → số ít helps."],
    ["The marketing team ------- its progress report every Friday.", ["submits", "submit", "are submitting", "have submitted"], "Team là một đơn vị (đi với its) → số ít; every Friday là thói quen → hiện tại đơn có -s: submits. Submit/are submitting hợp với chủ ngữ số nhiều; have submitted sai thì."],
    ["What the customers want ------- faster delivery.", ["is", "are", "were", "have"], "Mệnh đề làm chủ ngữ → số ít is."],
  ]),
  lesson(39, "prep", "Giới từ kép: prior to, due to, according to, instead of…", [
    "prior to = before (prior to the meeting). due to / owing to = because of. according to = theo (nguồn tin).",
    "instead of = thay vì. in addition to = ngoài… ra. regardless of = bất kể. in spite of = despite.",
    "as of = kể từ (mốc): As of May 1, the fee will rise. along with = cùng với.",
    "Tất cả đều + danh từ / V-ing, không + mệnh đề.",
  ], [
    ["Please arrive 15 minutes prior to your appointment.", "Vui lòng đến trước giờ hẹn 15 phút."],
    ["As of next month, parking will no longer be free.", "Kể từ tháng sau, bãi đỗ xe không còn miễn phí."],
  ], "Due to + danh từ (due to bad weather), không + mệnh đề. Nếu sau chỗ trống có S + V → cần liên từ because.", [
    ["------- the guidelines, all visitors must wear a hard hat.", ["According to", "Because", "Although", "Unless"], "Theo hướng dẫn, sau là cụm danh từ → According to."],
    ["The meeting was rescheduled ------- a conflict with the CEO's travel plans.", ["due to", "because", "since", "so that"], "Sau chỗ trống là cụm danh từ → giới từ due to."],
    ["------- January 1, all invoices will be sent electronically.", ["As of", "In spite of", "Because of", "On behalf of"], "Kể từ một mốc thời gian → As of. In spite of (bất chấp), Because of (vì), On behalf of (thay mặt) đều đúng dạng giới từ nhưng sai nghĩa."],
  ]),
  lesson(40, "passive", "Bị động + giới từ khác \"by\"", [
    "be located in/at, be based in, be involved in, be interested in, be satisfied with, be pleased with, be equipped with, be filled with.",
    "be known for (nổi tiếng vì), be known as (được biết là), be devoted to, be related to, be exposed to, be composed of.",
    "Các cụm này coi như một khối: học theo cụm.",
  ], [
    ["The hotel is located near the beach.", "Khách sạn nằm gần bãi biển."],
    ["Every room is equipped with a coffee maker.", "Mọi phòng đều được trang bị máy pha cà phê."],
  ], "Be satisfied WITH (không phải by/of); be involved IN; be equipped WITH. Sai giới từ là sai cả câu.", [
    ["Our headquarters ------- in Singapore.", ["is based", "bases", "is basing", "based on"], "Be based in + nơi chốn → is based."],
    ["Most customers were satisfied ------- the new service.", ["with", "by", "of", "at"], "Be satisfied with → with."],
    ["The town is known ------- its traditional pottery.", ["for", "as", "by", "with"], "Nổi tiếng vì điều gì → known for."],
  ]),
  lesson(41, "gerund", "Tính từ + to V; be used to vs used to", [
    "be + adj + to V: be able to, be eager to, be likely to, be willing to, be ready to, be sure to, be pleased to, be hesitant to.",
    "used to + V: đã từng (thói quen quá khứ, nay không còn).",
    "be/get used to + V-ing / N: quen với (to là giới từ).",
  ], [
    ["We are pleased to announce the opening of our new branch.", "Chúng tôi vui mừng thông báo khai trương chi nhánh mới."],
    ["Ms. Ali is used to working long hours.", "Cô Ali đã quen với việc làm nhiều giờ."],
  ], "Be likely to + V (có khả năng sẽ), không phải be likely + V-ing.", [
    ["Prices are likely ------- next year because of higher fuel costs.", ["to rise", "rising", "rise", "risen"], "Be likely + to V → to rise."],
    ["New employees will soon get used to ------- the internal software.", ["using", "use", "used", "uses"], "Get used to (to là giới từ) + V-ing → using."],
    ["We are happy ------- your questions at any time.", ["to answer", "answering", "answer", "answered"], "Be happy + to V → to answer."],
  ]),
  lesson(42, "conj", "Where, when, what và whatever/whoever", [
    "where thay cho nơi chốn (the city where we met); when thay cho thời gian (the day when the store opens).",
    "what = the thing(s) that, KHÔNG có danh từ đứng trước: What we need is time. (sai: the thing what…)",
    "whoever = bất cứ ai; whatever = bất cứ thứ gì; whichever = bất cứ cái nào (trong số đã biết); however + adj = dù … đến đâu.",
  ], [
    ["This is the room where the interviews will take place.", "Đây là phòng sẽ diễn ra phỏng vấn."],
    ["Whoever finishes first will receive a prize.", "Ai xong trước sẽ nhận quà."],
  ], "Phía trước có danh từ → dùng which/that/who/where; phía trước KHÔNG có danh từ → what/whoever/whatever.", [
    ["The hotel ------- the conference will be held has a large parking area.", ["where", "which", "what", "when"], "Thay cho nơi chốn và sau là mệnh đề đầy đủ → where."],
    ["------- you decide, please let us know by Friday.", ["Whatever", "What", "Which", "That"], "Bất cứ điều gì bạn quyết định → Whatever."],
    ["------- our customers value most is fast and reliable delivery.", ["What", "That", "Whose", "Where"], "Mệnh đề làm chủ ngữ, thiếu tân ngữ của value và không có danh từ đứng trước → What (= điều mà). That cần một mệnh đề đầy đủ; Whose cần danh từ theo sau; Where chỉ nơi chốn."],
  ]),

  // ---------------------------------------------------------------- Week 7
  lesson(43, "wordform", "Tính từ cùng gốc dễ nhầm", [
    "considerable (đáng kể) / considerate (chu đáo). reliable (đáng tin) / reliant (phụ thuộc).",
    "economic (thuộc kinh tế) / economical (tiết kiệm). sensitive (nhạy cảm) / sensible (hợp lý).",
    "comprehensive (toàn diện) / comprehensible (dễ hiểu). successive (liên tiếp) / successful (thành công).",
    "respectable (đáng kính) / respective (tương ứng) / respectful (tôn trọng).",
  ], [
    ["The project required a considerable amount of time.", "Dự án tốn một lượng thời gian đáng kể."],
    ["This car is very economical to run.", "Chiếc xe này rất tiết kiệm khi vận hành."],
  ], "Với hai tính từ cùng gốc đều đúng ngữ pháp, phải dựa vào nghĩa của danh từ được bổ nghĩa.", [
    ["Sales have grown for three ------- years.", ["successive", "successful", "success", "succeed"], "Ba năm liên tiếp → successive."],
    ["The guide provides a ------- overview of the city's history.", ["comprehensive", "comprehensible", "comprehend", "comprehension"], "Tổng quan toàn diện → comprehensive."],
    ["Thank you for being so ------- of our neighbors during the renovation.", ["considerate", "considerable", "considering", "consideration"], "Chu đáo với hàng xóm → considerate."],
  ]),
  lesson(44, "tense", "Câu điều kiện loại 3 và đảo ngữ", [
    "Loại 3 (không có thật trong quá khứ): If + S + had + V3, S + would/could have + V3.",
    "Đảo ngữ loại 3: Had + S + V3, … (= If S had V3). Đảo ngữ loại 1: Should + S + V, … (= If S V).",
    "Should you have any questions, … là mẫu câu kết thư rất hay gặp.",
  ], [
    ["If we had known about the delay, we would have changed our plans.", "Nếu biết trước chuyện trễ, chúng tôi đã đổi kế hoạch."],
    ["Should you need assistance, please call extension 205.", "Nếu bạn cần hỗ trợ, vui lòng gọi số nội bộ 205."],
  ], "Đầu câu có chỗ trống, sau là S + V nguyên mẫu, rồi dấu phẩy → thường là Should (đảo ngữ). Sau là S + V3 → Had.", [
    ["------- you have any questions about your order, please contact us.", ["Should", "Were", "Had", "Unless"], "Sau chỗ trống là S + V nguyên mẫu (you have) → đảo ngữ Should (= If you have). Were cần to be/to V (Were you to…); Had cần V3 (Had you had…); Unless (trừ khi) sai nghĩa."],
    ["If the team had started earlier, it ------- the deadline.", ["would have met", "will meet", "would meet", "had met"], "Vế if: had started → loại 3: would have met."],
    ["------- we received the forms on time, we could have processed them.", ["Had", "Should", "Were", "Did"], "Sau chỗ trống là S + V3 (received) → đảo ngữ loại 3 Had."],
  ]),
  lesson(45, "sva", "Từ chỉ lượng: many/much, few/little, most of, one of", [
    "many, few, a few, several, a number of + N đếm được số nhiều; much, little, a little, a great deal of + N không đếm được.",
    "few/little = ít (gần như không); a few/a little = một vài (đủ dùng).",
    "most of / some of / all of / half of / the majority of + N → chia theo danh từ sau of: danh từ không đếm được hoặc số ít → số ít (most of the money IS, half of the budget HAS); danh từ đếm được số nhiều → số nhiều (most of the employees ARE). Khác với one of / the number of (số ít) và each of (thông thường số ít), xem Ngày 4 và 13.",
    "one of the + N số nhiều + V số ít: One of the printers IS broken.",
  ], [
    ["One of our suppliers has raised its prices.", "Một trong các nhà cung cấp đã tăng giá."],
    ["Most of the information is available online.", "Phần lớn thông tin có sẵn trên mạng."],
  ], "One of the + N SỐ NHIỀU (one of the printers), nhưng động từ SỐ ÍT. Hai bẫy trong một cụm. Đừng nhầm với most of / half of: hai cụm này chia theo danh từ sau of (Most of the printers ARE new).", [
    ["One of the main entrances ------- closed for repairs this week.", ["is", "are", "were", "have been"], "One of + N số nhiều → động từ số ít is."],
    ["We have received ------- complaints about the new menu.", ["a few", "a little", "much", "little"], "Complaints đếm được số nhiều → a few."],
    ["Most of the equipment in the lab ------- new.", ["is", "are", "were", "have been"], "Most of + equipment (không đếm được) → số ít is."],
  ]),
  lesson(46, "prep", "Động từ + giới từ", [
    "comply with (tuân thủ), deal with, cope with; participate in, invest in, specialize in, result in (dẫn tới), result from (do… gây ra).",
    "apply for (xin việc/tiền) / apply to (nộp tới nơi); depend on, rely on, focus on, insist on; consist of, dispose of.",
    "respond to, refer to, contribute to, adapt to; account for (chiếm, giải thích cho).",
  ], [
    ["All employees must comply with the new regulations.", "Mọi nhân viên phải tuân thủ quy định mới."],
    ["The kit consists of a charger and two batteries.", "Bộ sản phẩm gồm một bộ sạc và hai pin."],
  ], "Result in = gây ra (nguyên nhân + result in + kết quả); result from = bắt nguồn từ (kết quả + result from + nguyên nhân).", [
    ["Our firm specializes ------- corporate tax law.", ["in", "on", "at", "for"], "Specialize in → in."],
    ["The new system has resulted ------- faster delivery times.", ["in", "from", "with", "to"], "Hệ thống mới gây ra (dẫn tới) giao nhanh hơn → result in."],
    ["Online orders now account ------- half of our total sales.", ["for", "to", "of", "with"], "Account for = chiếm (tỉ lệ) → for."],
  ]),
  lesson(47, "passive", "Động từ không có bị động", [
    "Nội động từ (không có tân ngữ) KHÔNG dùng bị động: arrive, occur, happen, rise, fall, remain, exist, appear, emerge, expire, last.",
    "Sai: The accident was occurred. Đúng: The accident occurred.",
    "Phân biệt cặp: rise (tăng, nội động) / raise (nâng, ngoại động: raise prices); lie (nằm) / lay (đặt).",
  ], [
    ["Prices rose sharply last quarter.", "Giá tăng mạnh trong quý trước."],
    ["The company raised its prices last quarter.", "Công ty đã tăng giá trong quý trước."],
  ], "Đáp án bị động nhìn \"rất trang trọng\" với arrive/occur/expire là bẫy. Các động từ này chỉ dùng ở dạng chủ động.", [
    ["Your subscription ------- at the end of this month.", ["expires", "is expired", "will be expired", "has been expired"], "Expire là nội động từ → chủ động expires."],
    ["The power outage ------- during the night shift.", ["occurred", "was occurred", "has been occurred", "is occurred"], "Occur không có bị động → occurred."],
    ["Fuel costs have ------- by 8 percent since January.", ["risen", "been risen", "raised", "rose"], "Chi phí tự tăng (không có tân ngữ) → nội động từ rise: have risen."],
  ]),
  lesson(48, "gerund", "Cụm phân từ: V-ing và V3 bổ nghĩa cho danh từ", [
    "N + V-ing = N đang/đã CHỦ ĐỘNG làm: employees working night shifts (nhân viên làm ca đêm).",
    "N + V3 = N BỊ/ĐƯỢC làm: the documents submitted yesterday (giấy tờ được nộp hôm qua).",
    "Đầu câu: V-ing…, S + V (chủ ngữ tự làm). V3…, S + V (chủ ngữ bị/được làm): Built in 1900, the hotel…",
  ], [
    ["Passengers traveling to Busan should go to gate 4.", "Hành khách đi Busan vui lòng tới cổng 4."],
    ["Located downtown, the hotel is popular with business travelers.", "Nằm ở trung tâm, khách sạn được khách công tác ưa chuộng."],
  ], "Nếu danh từ phía trước TỰ làm hành động → V-ing; nếu CHỊU hành động → V3. Có tân ngữ theo sau thường là V-ing.", [
    ["The items ------- in this catalog are available while supplies last.", ["listed", "listing", "list", "to list"], "Các món ĐƯỢC liệt kê trong catalog → listed."],
    ["Employees ------- to attend the workshop should register online.", ["wishing", "wished", "wish", "are wishing"], "Nhân viên TỰ mong muốn (chủ động) → wishing."],
    ["------- in 1920, the theater is the oldest building on Main Street.", ["Built", "Building", "Having built", "To build"], "Nhà hát ĐƯỢC xây năm 1920 → Built."],
  ]),
  lesson(49, "conj", "So that, in order to; so … that, such … that", [
    "so that + mệnh đề (thường có can/could/will/would) = để mà: Leave early so that you can catch the bus.",
    "in order to / so as to + V nguyên mẫu = để: in order to save time.",
    "so + adj/adv + that…: quá… đến nỗi. such + (a/an) + adj + N + that…: thật là… đến nỗi.",
  ], [
    ["We upgraded the server so that the website would load faster.", "Chúng tôi nâng cấp máy chủ để trang web tải nhanh hơn."],
    ["The demand was so high that we ran out of stock.", "Nhu cầu cao đến mức chúng tôi hết hàng."],
  ], "Sau chỗ trống có S + V → so that; chỉ có V nguyên mẫu → in order to. Có danh từ sau tính từ → such, không có → so.", [
    ["Please submit your report early ------- we can review it before the meeting.", ["so that", "in order to", "because of", "such that"], "Sau là mệnh đề (we can review) → so that."],
    ["The company opened a call center ------- improve customer service.", ["in order to", "so that", "because", "such as"], "Sau là động từ nguyên mẫu (improve) → in order to."],
    ["It was ------- a popular event that tickets sold out in an hour.", ["such", "so", "very", "too"], "Có a + adj + N (a popular event) + that → such."],
  ]),

  // ---------------------------------------------------------------- Week 8
  lesson(50, "wordform", "So sánh bằng và \"càng… càng…\"", [
    "So sánh bằng: as + adj/adv + as (as soon as possible, as quickly as we can). Phủ định: not as/so … as.",
    "Gấp nhiều lần: twice/three times + as + adj + as.",
    "Càng… càng…: The + so sánh hơn + S + V, the + so sánh hơn + S + V (The earlier you book, the cheaper the ticket is).",
    "the same + N + as; similar to; different from.",
  ], [
    ["Please reply as soon as possible.", "Vui lòng trả lời sớm nhất có thể."],
    ["The more you practice, the more confident you become.", "Càng luyện nhiều, bạn càng tự tin."],
  ], "Giữa as … as dùng dạng NGUYÊN (as fast as), không dùng so sánh hơn (as faster as là sai). Chọn tính từ hay trạng từ theo động từ phía trước.", [
    ["The new model is twice as ------- as the old one.", ["powerful", "more powerful", "most powerful", "powerfully"], "Sau is (to be) và giữa as … as → tính từ nguyên dạng powerful."],
    ["The ------- you register, the bigger the discount you receive.", ["earlier", "early", "earliest", "more early"], "Cấu trúc the + so sánh hơn, the + so sánh hơn → earlier."],
    ["Our team responded as ------- as possible to the complaint.", ["quickly", "quick", "quicker", "quickness"], "Bổ nghĩa động từ responded, giữa as … as → trạng từ quickly."],
  ]),
  lesson(51, "tense", "Giả định: recommend / request / require that + V nguyên mẫu", [
    "Sau suggest, recommend, request, require, insist, ask, demand + that, khi nói về việc đề nghị/yêu cầu một hành động: S + V NGUYÊN MẪU (không chia, không -s). Khi suggest/insist mang nghĩa \"cho thấy/khẳng định một sự thật\" thì động từ chia bình thường: The data suggests that sales are rising; He insisted that he was right.",
    "Sau It is important / essential / necessary / vital + that: S + V nguyên mẫu.",
    "Bị động: that S + be + V3 (It is required that all bags be checked).",
  ], [
    ["The manager requested that each employee submit a weekly report.", "Quản lý yêu cầu mỗi nhân viên nộp báo cáo hằng tuần. (submit, không phải submits)"],
    ["It is essential that the contract be signed today.", "Điều cốt yếu là hợp đồng phải được ký hôm nay."],
    ["The report suggests that sales are rising.", "Báo cáo cho thấy doanh số đang tăng. (suggest = cho thấy, không phải đề nghị → chia bình thường, không phải giả định)"],
  ], "Chủ ngữ số ít (each employee, he) mà động từ không có -s trông như lỗi, nhưng đó chính là đáp án đúng trong cấu trúc giả định, khi that-clause nói về việc được đề nghị/yêu cầu. Nếu that-clause nêu một sự thật hay số liệu, hãy chia động từ như bình thường.", [
    ["The doctor recommended that Mr. Haas ------- more often.", ["exercise", "exercises", "exercised", "will exercise"], "Recommend that + S + V nguyên mẫu → exercise."],
    ["It is important that every guest ------- the safety briefing.", ["attend", "attends", "attended", "is attending"], "It is important that + V nguyên mẫu → attend."],
    ["The client has requested that the meeting ------- to next week.", ["be moved", "is moved", "moves", "was moved"], "Giả định ở dạng bị động: be + V3 → be moved."],
  ]),
  lesson(52, "sva", "There is / there are và danh từ đặc biệt", [
    "There is + N số ít / không đếm được; There are + N số nhiều. Động từ chia theo danh từ SAU nó.",
    "Danh từ có -s nhưng số ít: news, economics, statistics (môn học), series, means (phương tiện, có thể số ít).",
    "Danh từ số nhiều không -s: people, police; một số danh từ luôn số nhiều: goods, belongings, premises, earnings, savings.",
    "Khoảng thời gian, tiền, khoảng cách coi là một khối → số ít: Five years is a long time.",
  ], [
    ["There are several reasons for the delay.", "Có vài lý do cho việc chậm trễ."],
    ["The news was announced this morning.", "Tin này được công bố sáng nay."],
  ], "\"There ------ a number of…\" → are (vì a number of + N số nhiều). \"Twenty dollars ------\" → is.", [
    ["There ------- a number of empty seats in the back row.", ["are", "is", "was", "has been"], "A number of + N số nhiều → There are."],
    ["The good news ------- that the project is ahead of schedule.", ["is", "are", "were", "have been"], "News là danh từ số ít → is."],
    ["Three hours ------- not enough time to tour the entire museum.", ["is", "are", "being", "have"], "Khoảng thời gian như một khối → số ít is. Are dùng khi coi từng giờ riêng lẻ, không hợp với \"not enough time\"; being không làm động từ chính; have sai nghĩa."],
  ]),
  lesson(53, "prep", "Tính từ + giới từ", [
    "eligible for (đủ điều kiện), responsible for, available for, suitable for, famous for, grateful for.",
    "aware of, capable of, proud of, full of, typical of; familiar with, compatible with, consistent with, satisfied with.",
    "similar to, equal to, accessible to, subject to (phải tuân theo/có thể bị), committed to; interested in, involved in; dependent on.",
  ], [
    ["Full-time employees are eligible for paid leave.", "Nhân viên toàn thời gian được hưởng nghỉ phép có lương."],
    ["Prices are subject to change without notice.", "Giá có thể thay đổi mà không báo trước."],
  ], "Subject to change là cụm cực kỳ hay gặp trong thông báo và quảng cáo TOEIC.", [
    ["This software is not compatible ------- older computers.", ["with", "to", "for", "of"], "Compatible with → with."],
    ["All flight times are subject ------- change.", ["to", "for", "of", "with"], "Subject to change → to."],
    ["Are you familiar ------- the new filing system?", ["with", "to", "of", "for"], "Familiar with → with."],
  ]),
  lesson(54, "passive", "Be expected/required/scheduled to V và \"It is said that\"", [
    "be + V3 + to V: be expected to (dự kiến), be required to (bắt buộc), be scheduled to (lên lịch), be supposed to, be asked to, be encouraged to, be advised to.",
    "Bị động với chủ ngữ giả: It is said / believed / reported / expected that + mệnh đề.",
    "Biến thể: S + is said/believed + to V (The CEO is expected to retire next year).",
  ], [
    ["The train is scheduled to depart at 7:40.", "Tàu dự kiến khởi hành lúc 7:40."],
    ["It is expected that sales will improve next quarter.", "Doanh số dự kiến sẽ cải thiện vào quý sau."],
  ], "Sau be scheduled/expected/required là to + V NGUYÊN MẪU (to depart), không phải V-ing.", [
    ["All participants are required ------- a photo ID at check-in.", ["to present", "presenting", "present", "presented"], "Be required + to V → to present."],
    ["The new bridge is expected ------- next spring.", ["to open", "opening", "opened", "open"], "Be expected + to V → to open."],
    ["It ------- that the merger will be completed by June.", ["is reported", "reports", "is reporting", "reported"], "Mẫu It is reported that… → is reported."],
  ]),
  lesson(55, "gerund", "It is + adj + to V; too / enough + to V", [
    "It is + adj (+ for sb) + to V: It is difficult to find parking downtown.",
    "too + adj/adv + to V = quá… không thể: too late to apply.",
    "adj/adv + enough + to V = đủ… để: old enough to drive; enough + N + to V: enough time to finish.",
    "Hay gặp: It takes (sb) + thời gian + to V: It takes two days to process an order.",
  ], [
    ["It is easy to register for the course online.", "Đăng ký khóa học trực tuyến rất dễ."],
    ["The room is large enough to hold 200 people.", "Phòng đủ lớn để chứa 200 người."],
  ], "Enough đứng SAU tính từ (large enough) nhưng TRƯỚC danh từ (enough chairs).", [
    ["It is necessary ------- your password every three months.", ["to change", "changing", "change", "changed"], "It is + adj + to V → to change."],
    ["The application arrived too late ------- considered.", ["to be", "being", "be", "for being"], "Too + adj + to V (bị động: to be considered) → to be."],
    ["The hall is not ------- to seat all the guests.", ["big enough", "enough big", "too big", "so big"], "Enough đứng sau tính từ → big enough."],
  ]),
  lesson(56, "conj", "Rút gọn mệnh đề và ôn tổng hợp liên từ", [
    "Rút gọn khi hai vế cùng chủ ngữ: When/While/Before/After + V-ing (While working here, she…); When/Once/Unless/If + V3 (Once approved, the plan will…; Unless otherwise noted, …).",
    "Ôn: liên từ + mệnh đề (although, because, while, unless); giới từ + N (despite, because of, during); trạng từ nối sau dấu chấm phẩy (however, therefore).",
    "Quy trình 3 bước cho câu liên từ: (1) sau chỗ trống là gì: mệnh đề hay cụm danh từ; (2) quan hệ nghĩa: tương phản, nguyên nhân, điều kiện, thời gian; (3) loại đáp án sai loại từ.",
  ], [
    ["Once completed, the form should be sent to HR.", "Sau khi điền xong, mẫu đơn cần được gửi cho phòng nhân sự."],
    ["Unless otherwise stated, all prices include tax.", "Trừ khi có ghi chú khác, mọi giá đều đã gồm thuế."],
  ], "Unless otherwise noted/stated/specified là cụm cố định trong văn bản TOEIC, nên ghi nhớ nguyên cụm.", [
    ["------- otherwise noted, all sessions will take place in Hall A.", ["Unless", "Although", "Because", "Despite"], "Cụm cố định Unless otherwise noted."],
    ["When ------- the machine, always wear protective gloves.", ["using", "used", "use", "to use"], "Rút gọn When + V-ing (người dùng tự dùng máy) → using."],
    ["------- the high cost, the new equipment will pay for itself within a year.", ["Despite", "Although", "Even though", "Unless"], "Sau là cụm danh từ (the high cost), nghĩa tương phản → Despite."],
  ]),
];
