// Part 5 "vocabulary in context": the word must fit the meaning of the whole sentence, not only its
// grammar slot. Six kinds, five levels (450 → 800+), two items per kind and level.
// Original content written for this app. Correct option first (the practice screen shuffles); each
// wrong option has its own reason, and every item has a full translation.
import type { Choice4, Part5Item } from "./reading";

export type ContextKind = "vocab" | "wordform" | "collocation" | "phrasal" | "prep" | "context";
export type Level = 450 | 550 | 650 | 750 | 800;
export const LEVELS: Level[] = [450, 550, 650, 750, 800];

export const CONTEXT_KINDS: { id: ContextKind; label: string; skill: string; hint: string }[] = [
  { id: "vocab", label: "Từ vựng", skill: "R.P5.vocab", hint: "4 từ cùng loại, khác nghĩa: chọn từ hợp nghĩa cả câu." },
  { id: "wordform", label: "Dạng từ", skill: "R.P5.wordform", hint: "4 dạng của cùng một gốc: nhìn vị trí, rồi kiểm tra nghĩa." },
  { id: "collocation", label: "Collocation", skill: "R.P5.collocation", hint: "Từ đi theo cặp cố định: meet a deadline, strike a balance." },
  { id: "phrasal", label: "Cụm động từ", skill: "R.P5.phrasal", hint: "Động từ + tiểu từ mang nghĩa riêng: call off, lay off." },
  { id: "prep", label: "Giới từ", skill: "R.P5.prep", hint: "Giới từ trong cụm cố định và theo ngữ cảnh." },
  { id: "context", label: "Nghĩa theo ngữ cảnh", skill: "R.P5.context", hint: "Các từ gần nghĩa hoặc gần mặt chữ; chỉ một từ khớp tình huống." },
];

export type ContextItem = {
  id: string;
  kind: ContextKind;
  level: Level;
  sentence: string;
  options: Choice4;
  /** Why the right option (options[0]) fits. */
  why: string;
  /** Why each wrong option fails, keyed by the option text. */
  wrong: Record<string, string>;
  translation: string;
  /** The collocation or structure behind the item, if any. */
  note?: string;
};

type Row = [level: Level, sentence: string, options: Choice4, why: string, wrong: [string, string, string], translation: string, note?: string];

const RAW: Record<ContextKind, Row[]> = {
  vocab: [
    [450, "Please ------- your boarding pass at the gate.", ["show", "tell", "speak", "look"], "Show = xuất trình, đưa cho xem: show your boarding pass.", ["Tell cần nói cho ai điều gì (tell someone something), không đi với giấy tờ.", "Speak là nói (một ngôn ngữ, với ai), không có tân ngữ là thẻ lên máy bay.", "Look phải có at (look at) và nghĩa là nhìn, không phải xuất trình."], "Vui lòng xuất trình thẻ lên máy bay ở cửa ra máy bay."],
    [450, "The store is closed today, but it will ------- tomorrow at 9 A.M.", ["reopen", "repeat", "return", "replace"], "Cửa hàng đóng hôm nay rồi mở cửa lại vào ngày mai → reopen.", ["Repeat là lặp lại (một việc, một câu).", "Return là quay lại (người, vật), không dùng cho cửa hàng mở cửa.", "Replace là thay thế, cần tân ngữ."], "Hôm nay cửa hàng đóng cửa nhưng sẽ mở cửa lại lúc 9 giờ sáng mai."],
    [550, "Our customer service team will ------- your request within two business days.", ["process", "proceed", "produce", "propose"], "Process a request = xử lý yêu cầu.", ["Proceed là nội động từ (proceed with something), không có tân ngữ trực tiếp.", "Produce là sản xuất, tạo ra.", "Propose là đề xuất (một ý tưởng), không phải xử lý yêu cầu của khách."], "Bộ phận chăm sóc khách hàng sẽ xử lý yêu cầu của bạn trong vòng hai ngày làm việc."],
    [550, "The museum has a large ------- of modern paintings.", ["collection", "connection", "correction", "contribution"], "A collection of paintings = một bộ sưu tập tranh.", ["Connection là sự kết nối.", "Correction là sự sửa lỗi.", "Contribution là sự đóng góp; a contribution of paintings không có nghĩa \"bộ sưu tập\"."], "Bảo tàng có một bộ sưu tập lớn tranh hiện đại."],
    [650, "Due to high demand, delivery may take longer than -------.", ["usual", "often", "regular", "ordinary"], "Longer than usual = lâu hơn thường lệ (cụm cố định).", ["Often là trạng từ tần suất, không đứng sau than như vậy.", "Than regular không phải cách nói đúng.", "Than ordinary không dùng; phải là than usual."], "Do nhu cầu cao, việc giao hàng có thể lâu hơn thường lệ."],
    [650, "Employees must obtain ------- from their supervisor before working from home.", ["approval", "approach", "appearance", "appliance"], "Obtain approval = được chấp thuận, xin được sự đồng ý.", ["Approach là cách tiếp cận.", "Appearance là vẻ ngoài, sự xuất hiện.", "Appliance là thiết bị gia dụng."], "Nhân viên phải được cấp trên chấp thuận trước khi làm việc tại nhà."],
    [750, "The new regulations will ------- all companies with more than 50 employees.", ["affect", "effect", "infect", "reflect"], "Affect (động từ) = ảnh hưởng tới.", ["Effect thường là danh từ; động từ effect (= tạo ra, thực hiện: effect a change) không hợp tân ngữ \"các công ty\".", "Infect là lây nhiễm.", "Reflect là phản ánh."], "Các quy định mới sẽ ảnh hưởng tới mọi công ty có hơn 50 nhân viên."],
    [750, "Mr. Silva was chosen to ------- the company at the international trade fair.", ["represent", "resemble", "remind", "reserve"], "Represent the company = đại diện cho công ty.", ["Resemble là trông giống.", "Remind là nhắc nhở (remind someone to do something).", "Reserve là đặt trước, giữ chỗ."], "Ông Silva được chọn đại diện công ty tại hội chợ thương mại quốc tế."],
    [800, "Salary will be ------- with experience and qualifications.", ["commensurate", "comparable", "compatible", "complementary"], "Commensurate with = tương xứng với (cụm hay gặp trong tin tuyển dụng).", ["Comparable (to/with) là có thể so sánh, tương đương; mức lương không \"so sánh được với kinh nghiệm\".", "Compatible with là tương thích (máy móc, phần mềm).", "Complementary là bổ sung cho nhau."], "Mức lương sẽ tương xứng với kinh nghiệm và bằng cấp.", "commensurate with experience: cụm cố định trong tin tuyển dụng."],
    [800, "The board voted ------- to approve the merger.", ["unanimously", "uniformly", "universally", "unusually"], "Vote unanimously = biểu quyết nhất trí (mọi người cùng đồng ý).", ["Uniformly là đồng đều, như nhau về hình thức.", "Universally là ở khắp nơi, với mọi người nói chung.", "Unusually là bất thường, không giải thích được cách biểu quyết."], "Hội đồng quản trị đã nhất trí bỏ phiếu thông qua việc sáp nhập."],
  ],
  wordform: [
    [450, "Thank you for your ------- in this matter.", ["cooperation", "cooperate", "cooperative", "cooperatively"], "Sau tính từ sở hữu your cần danh từ → cooperation.", ["Cooperate là động từ.", "Cooperative là tính từ, cần danh từ theo sau.", "Cooperatively là trạng từ."], "Cảm ơn sự hợp tác của bạn trong vấn đề này."],
    [450, "The new chairs in the waiting room are very -------.", ["comfortable", "comfort", "comfortably", "comforts"], "Sau are very cần tính từ → comfortable.", ["Comfort là danh từ / động từ.", "Comfortably là trạng từ, không đứng sau be để mô tả chủ ngữ.", "Comforts là danh từ số nhiều hoặc động từ chia."], "Những chiếc ghế mới ở phòng chờ rất thoải mái."],
    [550, "Ms. Lee spoke ------- about the importance of workplace safety.", ["passionately", "passionate", "passion", "passions"], "Bổ nghĩa động từ spoke (nói thế nào) → trạng từ passionately.", ["Passionate là tính từ, cần danh từ để bổ nghĩa.", "Passion là danh từ; spoke passion không đúng cấu trúc.", "Passions là danh từ số nhiều."], "Bà Lee đã nói đầy nhiệt huyết về tầm quan trọng của an toàn lao động."],
    [550, "The ------- of the new office will take three months.", ["renovation", "renovate", "renovated", "renovates"], "Sau the, trước of → danh từ renovation.", ["Renovate là động từ nguyên mẫu.", "Renovated là phân từ / tính từ, cần danh từ theo sau.", "Renovates là động từ chia."], "Việc cải tạo văn phòng mới sẽ mất ba tháng."],
    [650, "All ------- will receive a confirmation e-mail within 24 hours.", ["registrants", "registration", "registered", "register"], "Chủ ngữ là người nhận e-mail → danh từ chỉ người registrants (người đăng ký).", ["Registration là việc đăng ký, không \"nhận\" e-mail được.", "Registered là tính từ, cần danh từ theo sau (registered users).", "Register là động từ hoặc sổ đăng ký."], "Tất cả người đăng ký sẽ nhận e-mail xác nhận trong vòng 24 giờ."],
    [650, "The software update made the system ------- faster.", ["noticeably", "noticeable", "notice", "noticing"], "Bổ nghĩa cho tính từ so sánh faster → trạng từ noticeably (rõ rệt).", ["Noticeable là tính từ; hai tính từ đứng liền (noticeable faster) là sai.", "Notice là danh từ / động từ.", "Noticing là V-ing, không bổ nghĩa cho tính từ."], "Bản cập nhật phần mềm làm hệ thống nhanh hơn rõ rệt."],
    [750, "The proposal was rejected because the costs were ------- high.", ["prohibitively", "prohibitive", "prohibition", "prohibit"], "Trước tính từ high cần trạng từ → prohibitively high (cao tới mức không thể chấp nhận).", ["Prohibitive là tính từ; prohibitive high là hai tính từ liền nhau.", "Prohibition là danh từ (lệnh cấm).", "Prohibit là động từ."], "Đề xuất bị bác vì chi phí cao quá mức.", "prohibitively expensive / high: cụm hay gặp ở mức 750+."],
    [750, "Ms. Okafor's ------- to detail makes her an excellent editor.", ["attention", "attentive", "attentively", "attend"], "Sau sở hữu cách Ms. Okafor's cần danh từ; attention to detail = sự tỉ mỉ.", ["Attentive là tính từ.", "Attentively là trạng từ.", "Attend là động từ."], "Sự tỉ mỉ của cô Okafor khiến cô trở thành một biên tập viên xuất sắc.", "attention to detail: cụm cố định trong mô tả công việc."],
    [800, "The figures in the annual report were ------- checked by an outside auditor.", ["independently", "independent", "independence", "depend"], "Giữa were và V3 (checked) cần trạng từ → independently (một cách độc lập).", ["Independent là tính từ.", "Independence là danh từ.", "Depend là động từ."], "Các số liệu trong báo cáo thường niên được một kiểm toán viên bên ngoài kiểm tra độc lập."],
    [800, "Our new packaging is fully -------, which reduces waste.", ["recyclable", "recycle", "recycling", "recyclably"], "Sau is fully cần tính từ; packaging có thể tái chế → recyclable.", ["Recycle là động từ.", "Recycling (is fully recycling) là tiếp diễn chủ động, sai nghĩa: bao bì không tự tái chế.", "Recyclably không phải từ dùng được."], "Bao bì mới của chúng tôi có thể tái chế hoàn toàn, giúp giảm rác thải."],
  ],
  collocation: [
    [450, "Please ------- a seat; the doctor will see you shortly.", ["take", "sit", "put", "set"], "Take a seat = mời ngồi (cụm cố định).", ["Sit không có tân ngữ a seat (sit down / sit on a chair).", "Put a seat là đặt cái ghế, sai nghĩa.", "Set a seat không dùng."], "Mời anh chị ngồi; bác sĩ sẽ khám cho anh chị ngay."],
    [450, "We need to ------- a decision about the new logo by Friday.", ["make", "do", "give", "put"], "Make a decision = đưa ra quyết định.", ["Do đi với việc chung (do business, do research), không đi với decision.", "Give a decision không dùng.", "Put a decision không dùng."], "Chúng ta cần quyết định về logo mới trước thứ Sáu."],
    [550, "The new supplier was able to ------- our deadline.", ["meet", "reach", "keep", "catch"], "Meet a deadline = kịp hạn chót.", ["Reach a deadline không phải cách nói chuẩn cho \"kịp hạn\".", "Keep a deadline không dùng (keep a promise thì dùng).", "Catch a deadline sai (catch a train / a bus)."], "Nhà cung cấp mới đã kịp hạn chót của chúng tôi."],
    [550, "Customers can ------- a complaint online or by phone.", ["file", "fill", "throw", "give"], "File a complaint = nộp đơn khiếu nại.", ["Fill là đổ đầy; fill out a form mới là điền đơn.", "Throw a complaint không dùng.", "Give a complaint không dùng."], "Khách hàng có thể khiếu nại trực tuyến hoặc qua điện thoại."],
    [650, "The two companies finally ------- an agreement after months of talks.", ["reached", "arrived", "won", "gained"], "Reach an agreement = đạt được thỏa thuận.", ["Arrive là nội động từ, cần at (arrive at a decision), không đi thẳng với an agreement.", "Win an agreement không phải collocation chuẩn.", "Gain an agreement không dùng."], "Sau nhiều tháng đàm phán, hai công ty cuối cùng đã đạt được thỏa thuận."],
    [650, "Ms. Diaz will ------- a presentation on the new product at noon.", ["give", "say", "speak", "tell"], "Give a presentation = thuyết trình.", ["Say không có tân ngữ là presentation.", "Speak không có tân ngữ là presentation (speak at a conference).", "Tell cần người nghe + điều được kể."], "Chị Diaz sẽ thuyết trình về sản phẩm mới vào buổi trưa."],
    [750, "The construction project is running behind schedule and well over -------.", ["budget", "cost", "price", "expense"], "Over budget = vượt ngân sách (cụm cố định, không có mạo từ).", ["Over cost không phải cách nói.", "Over price không dùng (overpriced là tính từ khác nghĩa).", "Over expense không dùng."], "Dự án xây dựng đang chậm tiến độ và vượt ngân sách khá nhiều.", "behind schedule / over budget: cặp cụm hay đi cùng nhau."],
    [750, "Applicants with a proven track ------- in sales are encouraged to apply.", ["record", "history", "note", "file"], "A proven track record = thành tích đã được chứng minh.", ["Track history không dùng.", "Track note không có nghĩa.", "Track file không có nghĩa."], "Ứng viên có thành tích bán hàng đã được chứng minh được khuyến khích nộp đơn."],
    [800, "The firm is currently ------- talks with a potential partner in Japan.", ["holding", "making", "doing", "taking"], "Hold talks = tiến hành đàm phán.", ["Make talks không dùng.", "Do talks không dùng.", "Take talks không dùng."], "Công ty hiện đang đàm phán với một đối tác tiềm năng ở Nhật Bản."],
    [800, "The new policy is designed to ------- a balance between cost and quality.", ["strike", "hit", "beat", "knock"], "Strike a balance = tìm được sự cân bằng (cụm cố định).", ["Hit a balance không dùng.", "Beat a balance không dùng.", "Knock a balance không dùng."], "Chính sách mới nhằm cân bằng giữa chi phí và chất lượng."],
  ],
  phrasal: [
    [450, "The plane will ------- in ten minutes, so please fasten your seat belts.", ["take off", "take over", "take out", "take up"], "Take off (máy bay) = cất cánh.", ["Take over là tiếp quản.", "Take out là lấy ra, đưa đi.", "Take up là bắt đầu (một sở thích), chiếm (chỗ)."], "Máy bay sẽ cất cánh sau mười phút nữa, vui lòng thắt dây an toàn."],
    [450, "Could you ------- the lights when you leave the office?", ["turn off", "turn up", "turn in", "turn over"], "Turn off the lights = tắt đèn.", ["Turn up là vặn to / xuất hiện, trái nghĩa với việc tắt khi ra về.", "Turn in là nộp (bài, báo cáo).", "Turn over là lật lại."], "Bạn tắt đèn giúp khi rời văn phòng được không?"],
    [550, "Please ------- the attached form and return it by Friday.", ["fill out", "fill up", "fall out", "find out"], "Fill out a form = điền vào mẫu đơn.", ["Fill up là đổ đầy (bình, xe).", "Fall out là rơi ra / cãi nhau.", "Find out là tìm ra, phát hiện."], "Vui lòng điền mẫu đơn đính kèm và gửi lại trước thứ Sáu."],
    [550, "The meeting was ------- because the manager was sick.", ["called off", "called on", "called up", "called for"], "Call off = hủy bỏ (cuộc họp, sự kiện).", ["Call on là ghé thăm / mời ai phát biểu.", "Call up là gọi điện / triệu tập.", "Call for là yêu cầu, kêu gọi."], "Cuộc họp bị hủy vì quản lý bị ốm."],
    [650, "We have ------- printer paper, so please order more.", ["run out of", "run into", "run over", "run across"], "Run out of = hết (cái gì).", ["Run into là tình cờ gặp / va vào.", "Run over là chẹt qua / vượt quá (giờ).", "Run across là tình cờ thấy."], "Chúng ta hết giấy in rồi, vui lòng đặt thêm."],
    [650, "The manager asked Ms. Kim to ------- the new interns during their first week.", ["look after", "look up", "look into", "look over"], "Look after = chăm lo, hướng dẫn, trông nom.", ["Look up là tra cứu.", "Look into là điều tra, xem xét (một vấn đề), không dùng cho người.", "Look over là xem qua (tài liệu)."], "Quản lý nhờ chị Kim kèm cặp các thực tập sinh mới trong tuần đầu."],
    [750, "The committee will ------- the complaint and report its findings next month.", ["look into", "look up to", "look forward to", "look out"], "Look into = điều tra, xem xét kỹ.", ["Look up to là kính trọng (ai đó).", "Look forward to là mong đợi.", "Look out là coi chừng, không có tân ngữ trực tiếp."], "Ủy ban sẽ xem xét đơn khiếu nại và báo cáo kết quả vào tháng sau."],
    [750, "Due to low sales, the company decided to ------- the product line.", ["phase out", "phase in", "carry on", "set up"], "Phase out = loại bỏ dần (vì bán kém).", ["Phase in là đưa vào dần, ngược nghĩa.", "Carry on là tiếp tục, mâu thuẫn với \"doanh số thấp\".", "Set up là thành lập, thiết lập, mâu thuẫn với ngữ cảnh."], "Vì doanh số thấp, công ty quyết định loại bỏ dần dòng sản phẩm này."],
    [800, "The company had to ------- 50 workers when the factory closed.", ["lay off", "lay out", "lay down", "lay aside"], "Lay off = cho nghỉ việc (vì lý do kinh doanh).", ["Lay out là bày ra / thiết kế bố cục.", "Lay down là đặt xuống / đề ra (quy định).", "Lay aside là để dành, gác lại."], "Công ty phải cho 50 công nhân nghỉ việc khi nhà máy đóng cửa."],
    [800, "The supplier failed to ------- its promise of next-day delivery.", ["follow through on", "follow up", "fall back on", "catch up on"], "Follow through on a promise = thực hiện đến cùng lời hứa.", ["Follow up là theo dõi, liên hệ lại; không đi thẳng với promise như vậy.", "Fall back on là dựa vào (khi cần).", "Catch up on là bù lại (việc còn tồn)."], "Nhà cung cấp đã không thực hiện được lời hứa giao hàng trong ngày hôm sau."],
  ],
  prep: [
    [450, "The meeting will start ------- 10 A.M.", ["at", "on", "in", "for"], "Giờ cụ thể → at.", ["On dùng cho ngày, thứ.", "In dùng cho tháng, năm, buổi.", "For dùng cho khoảng thời gian."], "Cuộc họp sẽ bắt đầu lúc 10 giờ sáng."],
    [450, "Ms. Park's office is ------- the third floor.", ["on", "in", "at", "to"], "Tầng → on (on the third floor).", ["In the third floor không dùng.", "At the third floor không tự nhiên trong văn TOEIC.", "To chỉ hướng đi tới, không chỉ vị trí."], "Văn phòng của chị Park ở tầng ba."],
    [550, "All employees must submit their timesheets ------- Friday.", ["by", "until", "since", "during"], "Hạn chót cho việc làm một lần (submit) → by.", ["Until dùng cho việc kéo dài tới mốc đó.", "Since dùng với hiện tại hoàn thành, mốc bắt đầu.", "During + sự kiện / khoảng thời gian, không + tên một ngày làm hạn chót."], "Mọi nhân viên phải nộp bảng chấm công trước thứ Sáu."],
    [550, "The library is closed ------- renovation until next month.", ["for", "with", "from", "of"], "Closed for renovation = đóng cửa để cải tạo (mục đích, lý do).", ["Closed with renovation không dùng.", "Closed from là đóng từ (mốc nào).", "Closed of không dùng."], "Thư viện đóng cửa để cải tạo tới tháng sau."],
    [650, "Please contact Mr. Lee if you have any questions ------- the schedule.", ["about", "at", "with", "to"], "Questions about something = câu hỏi về cái gì.", ["Questions at không dùng.", "Questions with là \"câu hỏi có kèm theo\", sai nghĩa.", "Questions to là câu hỏi gửi tới ai (questions to the speaker), không phải về lịch."], "Vui lòng liên hệ anh Lee nếu bạn có thắc mắc về lịch trình."],
    [650, "The hotel is located ------- walking distance of the convention center.", ["within", "inside", "among", "along"], "Within walking distance of = trong khoảng cách đi bộ tới.", ["Inside là bên trong (một tòa nhà).", "Among là giữa nhiều thứ.", "Along là dọc theo."], "Khách sạn nằm trong khoảng cách đi bộ tới trung tâm hội nghị."],
    [750, "------- the terms of the contract, the supplier must deliver within ten days.", ["Under", "Below", "Beneath", "Over"], "Under the terms of = theo các điều khoản của.", ["Below là ở dưới (vị trí, mức).", "Beneath là bên dưới (vật lý).", "Over là ở trên, vượt quá."], "Theo các điều khoản của hợp đồng, nhà cung cấp phải giao hàng trong vòng mười ngày."],
    [750, "The event has been postponed ------- further notice.", ["until", "by", "since", "for"], "Until further notice = cho tới khi có thông báo mới.", ["By further notice không dùng.", "Since further notice không dùng.", "For further notice không dùng (for further information thì có)."], "Sự kiện bị hoãn cho tới khi có thông báo mới."],
    [800, "Staff may use the conference room on weekends ------- prior approval from the facilities manager.", ["subject to", "according to", "in addition to", "prior to"], "Subject to approval = với điều kiện được chấp thuận.", ["According to là theo (nguồn tin, quy định), không diễn tả điều kiện.", "In addition to là ngoài ra còn, sai nghĩa.", "Prior to là trước khi; prior to prior approval vô nghĩa."], "Nhân viên được dùng phòng hội nghị vào cuối tuần với điều kiện được quản lý cơ sở vật chất chấp thuận trước."],
    [800, "Employees will receive a gift card ------- a year-end bonus this year.", ["in lieu of", "in spite of", "on behalf of", "by means of"], "In lieu of = thay cho.", ["In spite of là mặc dù.", "On behalf of là thay mặt (ai).", "By means of là bằng cách, bằng phương tiện."], "Năm nay nhân viên sẽ nhận thẻ quà tặng thay cho tiền thưởng cuối năm."],
  ],
  context: [
    [450, "The bakery ------- fresh bread every morning at 6 A.M.", ["bakes", "cooks", "boils", "fries"], "Bánh mì được nướng → bakes.", ["Cook là nấu nói chung, không dùng riêng cho bánh mì.", "Boil là luộc, đun sôi.", "Fry là chiên, rán."], "Tiệm bánh nướng bánh mì tươi mỗi sáng lúc 6 giờ."],
    [450, "Please keep your receipt as ------- of purchase.", ["proof", "sign", "mark", "idea"], "Proof of purchase = bằng chứng mua hàng.", ["Sign là dấu hiệu, biển báo.", "Mark là vết, dấu, điểm.", "Idea là ý tưởng."], "Vui lòng giữ hóa đơn làm bằng chứng mua hàng."],
    [550, "The position ------- a degree in accounting and two years of experience.", ["requires", "asks", "questions", "applies"], "Require = đòi hỏi (vị trí đòi hỏi bằng cấp).", ["Ask cần người (ask someone for something).", "Question là chất vấn, nghi ngờ.", "Apply là áp dụng / nộp đơn, không có nghĩa \"đòi hỏi\"."], "Vị trí này yêu cầu bằng kế toán và hai năm kinh nghiệm."],
    [550, "The manager asked us to ------- the figures carefully before the meeting.", ["review", "view", "preview", "interview"], "Review = xem xét lại, rà soát.", ["View là xem, ngắm (thường là cảnh, phim).", "Preview là xem trước (bản thử).", "Interview là phỏng vấn."], "Quản lý yêu cầu chúng tôi rà soát kỹ các số liệu trước cuộc họp."],
    [650, "The new branch will ------- 40 local residents as sales staff.", ["employ", "apply", "imply", "reply"], "Employ = tuyển, thuê người làm.", ["Apply là nộp đơn / áp dụng.", "Imply là ngụ ý.", "Reply là trả lời, cần to."], "Chi nhánh mới sẽ tuyển 40 người dân địa phương làm nhân viên bán hàng."],
    [650, "Ms. Cruz has ------- the company for twenty years and will retire in May.", ["served", "serviced", "saved", "severed"], "Serve a company = làm việc, cống hiến cho công ty.", ["Service là bảo dưỡng (xe, máy móc).", "Save là cứu / tiết kiệm.", "Sever là cắt đứt (quan hệ)."], "Bà Cruz đã làm việc cho công ty hai mươi năm và sẽ nghỉ hưu vào tháng Năm."],
    [750, "Mr. Hanson's flight was delayed, so he will ------- the opening remarks.", ["miss", "lose", "lack", "fail"], "Miss = lỡ, không có mặt kịp (vì chuyến bay trễ).", ["Lose là mất (đồ vật, trận đấu).", "Lack là thiếu (lack experience), không dùng cho sự kiện.", "Fail là thất bại / trượt."], "Chuyến bay của ông Hanson bị trễ nên ông sẽ lỡ phần phát biểu khai mạc."],
    [750, "The marketing campaign ------- a 30 percent increase in online orders.", ["generated", "originated", "operated", "generalized"], "Generate = tạo ra, mang lại (kết quả, doanh thu).", ["Originate là bắt nguồn (thường không có tân ngữ: originate from).", "Operate là vận hành.", "Generalize là khái quát hóa."], "Chiến dịch marketing đã mang lại mức tăng 30% đơn hàng trực tuyến."],
    [800, "Because the two proposals are so similar, the committee found it difficult to ------- between them.", ["distinguish", "extinguish", "distribute", "designate"], "Distinguish between A and B = phân biệt.", ["Extinguish là dập tắt (lửa).", "Distribute là phân phối.", "Designate là chỉ định."], "Vì hai đề xuất quá giống nhau nên ủy ban khó phân biệt được."],
    [800, "The new safety rules apply to all employees, ------- of their position.", ["regardless", "despite", "although", "however"], "Regardless of = bất kể.", ["Despite không đi với of (sai: despite of).", "Although cần mệnh đề phía sau.", "However là trạng từ nối, không đi với of."], "Các quy định an toàn mới áp dụng cho mọi nhân viên, bất kể chức vụ."],
  ],
};

export const contextItems: ContextItem[] = CONTEXT_KINDS.flatMap(({ id: kind }) =>
  RAW[kind].map(([level, sentence, options, why, wrong, translation, note], i) => ({
    id: `p5c-${kind}-${String(i + 1).padStart(2, "0")}`,
    kind,
    level,
    sentence,
    options,
    why,
    wrong: { [options[1]]: wrong[0], [options[2]]: wrong[1], [options[3]]: wrong[2] },
    translation,
    note,
  })),
);

export const contextItemById = new Map(contextItems.map((q) => [q.id, q]));
const skillOf = new Map(CONTEXT_KINDS.map((k) => [k.id, k.skill]));

/** The full explanation as one text (error log, places without the rich view). */
export function contextExplain(q: ContextItem): string {
  const wrong = Object.entries(q.wrong).map(([o, why]) => `${o}: ${why}`).join(" ");
  return `${q.why} Sai: ${wrong} Dịch: ${q.translation}${q.note ? ` Ghi nhớ: ${q.note}` : ""}`;
}

/** As a Part 5 item (correct option first), for the shared practice screen and the question index. */
export function contextAsPart5(q: ContextItem): Part5Item {
  return { id: q.id, skill: skillOf.get(q.kind)!, sentence: q.sentence, options: q.options, answer: 0, explainVi: contextExplain(q) };
}
