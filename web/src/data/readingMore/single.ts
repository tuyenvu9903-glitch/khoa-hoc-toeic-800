// Part 7 single passages for days 15–30 (each uses that day's words). Original texts.
// Write the correct option first; sessions shuffle the options.
import type { Choice4, Part7Set, ReadingQuestion } from "../reading";

const rq = (skill: string, question: string, options: Choice4, explainVi: string): ReadingQuestion =>
  ({ skill: `R.P7.${skill}`, question, options, answer: 0, explainVi });
const INSERT = (sentence: string) =>
  `In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "${sentence}"`;

export const singlePassages: Part7Set[] = [
  {
    id: "p7-d15", day: 15, kind: "e-mail", title: "E-mail",
    passage: `To: Customer Service <help@larkhome.com>
From: Dennis Wu <dwu@mailbox.net>
Date: March 3
Subject: Order 77120

Dear Customer Service,

On February 20, I ordered a set of four dining chairs from your online store. When the package arrived yesterday, one of the chairs had a cracked leg, and the box itself was badly crushed. [1] I have attached two photos of the damage, one of the chair and one of the box.

I contacted your hotline this morning, but after waiting on hold for twenty-five minutes, I gave up. [2] I would prefer a replacement chair rather than a refund, since the set matches my table. [3]

Please let me know how you would like me to return the damaged chair. I am usually home after 6:00 P.M. on weekdays. [4]

Sincerely,
Dennis Wu`,
    questions: [
      rq("detail", "Why did Mr. Wu write the e-mail?", ["To report a damaged item", "To order more chairs", "To cancel an order", "To complain about a late delivery"],
        "Một chiếc ghế \"had a cracked leg\" → báo hàng bị hư. Anh không đặt thêm, không hủy đơn; hàng đến hôm qua, không nói là trễ."),
      rq("detail", "What does Mr. Wu want the company to do?", ["Send a new chair", "Return his money", "Repair the table", "Call him at work"],
        "\"I would prefer a replacement chair rather than a refund\" → gửi ghế mới. Anh không muốn hoàn tiền; cái bàn không hư; anh nói giờ ở nhà chứ không bảo gọi tới chỗ làm."),
      rq("notexcept", "What is NOT mentioned in the e-mail?", ["The price of the chairs", "The date of the order", "The number of chairs", "When Mr. Wu is home"],
        "Có ngày đặt (Feb 20), số ghế (four), giờ ở nhà (after 6 P.M.); không nhắc giá."),
      rq("insert", INSERT("That is why I am writing to you instead."), ["[2]", "[1]", "[3]", "[4]"],
        "Câu \"That is why I am writing to you instead\" phải đứng ngay sau việc gọi hotline thất bại (gave up) → [2]. Ở [1] chưa nhắc gọi điện; [3] và [4] đứng sau những câu không giải thích vì sao phải viết thư."),
    ],
  },
  {
    id: "p7-d16", day: 16, kind: "memo", title: "Memo",
    passage: `MEMO
To: All Fourth-Floor Staff
From: Joan Akers, Facilities Manager
Re: Workspace renovation

As announced last month, the fourth floor will be renovated from April 7 to April 25. The project will create an open-plan workspace with new lighting, ergonomic chairs, and two additional conference rooms.

During the renovation, fourth-floor teams will move temporarily to the second floor. Each employee will be assigned a desk there, and the movers will transfer filing cabinets and computers on Friday, April 4. Please pack personal items in the boxes provided and label them with your name and ID badge number.

The break room on the second floor is smaller than ours, so lunch may be eaten in the cafeteria on the ground floor. If you have any concerns, submit a maintenance request online or speak to your office manager.`,
    questions: [
      rq("purpose", "What is the purpose of the memo?", ["To give details about a temporary move", "To announce a new manager", "To ask for ideas for a new office", "To explain a change in lunch hours"],
        "Memo nói việc cải tạo tầng 4 và chuyển tạm xuống tầng 2 → thông tin về việc chuyển chỗ tạm thời. Không nhắc quản lý mới hay xin ý tưởng; chuyện ăn trưa chỉ nói chỗ ăn, không đổi giờ."),
      rq("notexcept", "What will the renovated floor NOT include?", ["A larger break room", "New lighting", "Ergonomic chairs", "More conference rooms"],
        "Có lighting, ergonomic chairs, hai conference rooms; không nói tới phòng nghỉ lớn hơn."),
      rq("vocab", "The word \"transfer\" in paragraph 2 is closest in meaning to", ["move", "sell", "repair", "record"],
        "\"transfer filing cabinets and computers\" = chuyển đi (move). Đồ đạc không bị bán, sửa hay ghi chép."),
      rq("inference", "What is suggested about the second floor?", ["It has less space for breaks.", "It is being renovated.", "It has no cafeteria.", "It is closed on Fridays."],
        "\"The break room on the second floor is smaller than ours\" → ít chỗ nghỉ hơn. Tầng 4 mới là tầng cải tạo; nhà ăn ở tầng trệt; thứ Sáu chỉ là ngày chuyển đồ."),
    ],
  },
  {
    id: "p7-d17", day: 17, kind: "meeting minutes", title: "Meeting minutes",
    passage: `Hartwell Marketing — Weekly Team Meeting
Date: May 6 | Chairperson: Lisa Grant
Attendees: L. Grant, D. Kim, R. Patel, S. Moreno (by teleconference)

1. Status update: The Delmont campaign is ahead of schedule. Mr. Kim will present a recap to the client on May 9.
2. Budget: Ms. Patel proposed moving $5,000 from print ads to social media. After some discussion, the team agreed on the change by a show of hands.
3. New project: A kickoff meeting with Brava Foods was postponed because of a scheduling conflict on the client's side. A new time slot will be confirmed by Ms. Moreno.
4. Other: Staff are reminded to submit expense reports by the fifteenth.

The meeting was adjourned at 11:40 A.M. The next meeting will be held on May 13.`,
    questions: [
      rq("detail", "Who attended the meeting from another location?", ["S. Moreno", "L. Grant", "D. Kim", "R. Patel"],
        "\"S. Moreno (by teleconference)\" → họp từ xa. Ba người còn lại có mặt trực tiếp."),
      rq("paraphrase", "What was decided about the budget?", ["Some money will be moved to online advertising.", "The print budget will increase.", "The budget will be discussed next week.", "The client will pay for social media ads."],
        "Chuyển $5,000 từ báo in sang mạng xã hội = quảng cáo trực tuyến. Ngân sách báo in giảm chứ không tăng; nhóm đã quyết ngay trong cuộc họp; không nói khách trả tiền."),
      rq("detail", "Why was the Brava Foods meeting postponed?", ["The client had another commitment.", "The team was not ready.", "The budget was not approved.", "The agenda was too long."],
        "\"a scheduling conflict on the client's side\" → khách có việc khác. Không nói nhóm chưa sẵn sàng, ngân sách chưa duyệt hay chương trình họp quá dài; lý do nằm ở phía khách hàng."),
    ],
  },
  {
    id: "p7-d18", day: 18, kind: "travel itinerary", title: "Itinerary",
    passage: `SKYWAY TRAVEL — Itinerary for Ms. Anna Ruiz
Booking reference: SK4821

Outbound — Tuesday, June 10
Flight SW 302, Madrid (MAD) 9:40 A.M. → Singapore (SIN) 7:15 A.M. (+1 day)
Economy class, window seat 24A. Baggage allowance: one checked bag (23 kg) and one carry-on.
Stopover: Dubai, 2 hours 10 minutes

Return — Monday, June 16
Flight SW 303, Singapore (SIN) 11:30 P.M. → Madrid (MAD) 9:05 A.M. (+1 day)
Business class (upgrade confirmed). Seat 3C.

Notes:
• Online check-in opens 24 hours before departure.
• Ground transportation from Singapore airport to the Marina Hotel is included. Your driver will wait in the arrival hall holding a sign with your name.
• Excess baggage is charged at the check-in counter.`,
    questions: [
      rq("detail", "Where will Ms. Ruiz stop on her outbound trip?", ["In Dubai", "In Singapore", "In Madrid", "In Bangkok"],
        "\"Stopover: Dubai\" → dừng ở Dubai. Madrid là nơi đi, Singapore là nơi đến; Bangkok không có trong lịch trình."),
      rq("inference", "What is indicated about the return flight?", ["Ms. Ruiz will fly in a higher class.", "It leaves in the morning.", "It has a stopover.", "It has been canceled."],
        "\"Business class (upgrade confirmed)\" → chiều về bay hạng cao hơn chiều đi (economy). Chuyến về cất cánh 11:30 tối; lịch không ghi điểm dừng và không nói bị hủy."),
      rq("notexcept", "What is NOT included in the itinerary?", ["The cost of the flights", "A seat number", "A hotel name", "The baggage allowance"],
        "Có số ghế, khách sạn Marina, hạn mức hành lý; không có giá vé."),
      rq("detail", "How will Ms. Ruiz recognize her driver?", ["He will hold a sign.", "He will call her phone.", "He will wait at the check-in counter.", "He will wear a uniform."],
        "\"holding a sign with your name\" → tài xế cầm biển tên. Không nói gọi điện, chờ ở quầy check-in hay mặc đồng phục."),
    ],
  },
  {
    id: "p7-d19", day: 19, kind: "advertisement", title: "Advertisement",
    passage: `CORNER & CO. — NOW OPEN ON RIVER STREET!

Our new flagship store brings everything you love under one roof: clothing, footwear, home goods, and a bakery café. With three floors and more than 20,000 products, it is our largest location in the region, and a free parking garage is available for shoppers next door.

Opening week offers (May 2–8):
• Half price on all window display items
• Free gift wrap on every purchase
• Double points for loyalty card members

Can't come in person? Order online and choose in-store pickup — your items will be ready in two hours. Returns are accepted within 30 days with a receipt; without a receipt, we offer store credit.

Store hours: 9 A.M.–9 P.M. daily. Self-checkout lanes are located on every floor.`,
    questions: [
      rq("detail", "What is being advertised?", ["A new store", "An online sale", "A bakery class", "A clothing brand"],
        "\"Our new flagship store… NOW OPEN\" → cửa hàng mới. Đặt online chỉ là một tiện ích; tiệm bánh nằm trong cửa hàng chứ không có lớp học; quần áo chỉ là một trong nhiều mặt hàng."),
      rq("notexcept", "What is NOT offered during opening week?", ["Free delivery", "Discounted display items", "Free gift wrapping", "Extra loyalty points"],
        "Có half price, free gift wrap, double points; không có giao hàng miễn phí."),
      rq("detail", "What happens if a customer returns an item without a receipt?", ["The customer receives store credit.", "The customer gets a full refund.", "The item cannot be returned.", "The customer pays a fee."],
        "\"without a receipt, we offer store credit\" → nhận tín dụng mua hàng tại cửa hàng. Hoàn tiền cần hóa đơn; bài không nói không được trả hay phải trả phí."),
    ],
  },
  {
    id: "p7-d20", day: 20, kind: "notice", title: "Notice",
    passage: `IMPORTANT NOTICE TO CUSTOMERS

Due to a backlog of orders after the holiday season, some deliveries may arrive one to three days later than the date shown on your order confirmation. We apologize for any inconvenience. [1]

All parcels remain fully insured while in transit. You can follow your shipment at any time by entering your tracking number at swiftship.com/track. [2]

If no one is home to sign for a package, our delivery drivers will leave it at the nearest parcel locker and send you a text message with an access code. [3] Oversized items will be returned to our depot and held for seven days.

For questions about a specific order, please e-mail support@swiftship.com and include your order number. [4]`,
    questions: [
      rq("purpose", "Why was the notice written?", ["To warn customers about delays", "To announce a new delivery service", "To introduce lower prices", "To recruit new drivers"],
        "Thông báo hàng có thể đến trễ 1–3 ngày vì tồn đơn → cảnh báo chậm trễ. Không giới thiệu dịch vụ mới, giảm giá hay tuyển tài xế."),
      rq("detail", "What happens to large items that cannot be delivered?", ["They are kept at a depot.", "They are left at the door.", "They are sent to a locker.", "They are returned to the sender."],
        "\"Oversized items will be returned to our depot and held for seven days\" → giữ ở kho. Hàng thường mới để ở tủ khóa; không để trước cửa, không gửi trả người bán."),
      rq("insert", INSERT("To clear this backlog, we have hired extra drivers and warehouse staff, and we expect deliveries to return to normal by January 15."), ["[1]", "[2]", "[3]", "[4]"],
        "Câu chèn nói cách xử lý tình trạng tồn đơn và giao chậm ở đoạn 1 (\"this backlog\" = backlog of orders), và hẹn ngày giao lại bình thường → đứng cuối đoạn 1, ở [1], sau lời xin lỗi. Đoạn 2 nói bảo hiểm và theo dõi đơn, đoạn 3 nói tủ khóa, đoạn 4 nói cách liên hệ; đặt câu ở [2], [3] hay [4] sẽ cắt ngang các ý đó."),
    ],
  },
  {
    id: "p7-d21", day: 21, kind: "online review", title: "Online review",
    passage: `★★★★☆  Bayview Inn — reviewed by "Paula T."

I stayed at the Bayview Inn for an extended stay of two weeks during a work project. The location is excellent: it is beachfront, and my twin room had a lovely sea view.

The staff were attentive throughout. When I asked for a late checkout on my last day, guest services arranged it at no charge. Housekeeping was thorough, and the turndown service was a nice touch.

My only complaint is the resort fee. It is not included in the room rate shown online, and I only found out about it at check-in. The fee covers the spa and fitness center, but I did not use either.

Overall, I would stay here again, especially in the off-season, when prices are lower.`,
    questions: [
      rq("detail", "Why did Paula stay at the Bayview Inn?", ["For work", "For a wedding", "For a family holiday", "For a training course"],
        "\"during a work project\" → đi công tác. Không nhắc đám cưới, kỳ nghỉ gia đình hay khóa đào tạo."),
      rq("detail", "What did Paula dislike?", ["An extra charge", "The view from her room", "The staff", "The location"],
        "\"My only complaint is the resort fee\" → khoản phí thêm. Paula khen phòng nhìn ra biển, nhân viên chu đáo và vị trí tuyệt vời."),
      rq("vocab", "The word \"thorough\" in paragraph 2 is closest in meaning to", ["careful", "quick", "expensive", "noisy"],
        "\"Housekeeping was thorough\" = cẩn thận, kỹ lưỡng (careful). Ở đây không mang nghĩa nhanh, đắt hay ồn."),
      rq("inference", "What is suggested about the hotel's prices?", ["They depend on the time of year.", "They include all fees.", "They are the lowest in the area.", "They are higher on weekdays."],
        "\"especially in the off-season, when prices are lower\" → giá thay đổi theo mùa. Phí resort không có trong giá phòng; bài không so với khách sạn khác hay nói về ngày trong tuần."),
    ],
  },
  {
    id: "p7-d22", day: 22, kind: "letter", title: "Letter",
    passage: `Morrow Property Group
85 Kent Avenue, Suite 400

July 2

Ms. Clara Owens
Owens Design Studio
12 Hill Road

Dear Ms. Owens,

Thank you for choosing 85 Kent Avenue as the new premises for your studio. Enclosed are two copies of the lease agreement. Please read the terms carefully, in particular clause 7, which stipulates that the tenant is liable for any damage to the interior.

The lease will take effect on August 1. A security deposit equal to two months' rent must be paid before that date. Once we receive one signed copy and the deposit, we will send you the keys and an ID badge for each of your employees.

Should you wish to make any changes to the agreement, please contact our legal counsel, Mr. Fenwick, at 555-0193.

Sincerely,
Theo Marsh
Leasing Manager`,
    questions: [
      rq("purpose", "Why did Mr. Marsh write to Ms. Owens?", ["To send her a rental contract", "To ask her to leave a building", "To offer her a job", "To request a repair"],
        "\"Enclosed are two copies of the lease agreement\" → gửi hợp đồng thuê. Thư chào đón người thuê mới, không mời cô rời đi, không mời làm việc hay đòi sửa chữa."),
      rq("detail", "What must Ms. Owens do before August 1?", ["Pay a deposit", "Hire new employees", "Meet Mr. Fenwick", "Repair the interior"],
        "\"A security deposit… must be paid before that date\" → đặt cọc. Thẻ nhân viên do bên cho thuê gửi; gặp Mr. Fenwick chỉ khi muốn sửa hợp đồng; điều khoản 7 nói về trách nhiệm khi hư hại, không bắt sửa nội thất trước."),
      rq("vocab", "The word \"terms\" in paragraph 1 is closest in meaning to", ["conditions", "periods", "words", "prices"],
        "\"read the terms carefully\" = các điều khoản (conditions) của hợp đồng. Ở đây terms không mang nghĩa thời kỳ, từ ngữ hay giá."),
    ],
  },
  {
    id: "p7-d23", day: 23, kind: "job advertisement", title: "Job advertisement",
    passage: `TEAM LEADER — CUSTOMER SUPPORT (Full-time)
Halvorsen Telecom, Riverside Office

Halvorsen Telecom is looking for an experienced team leader to manage a group of twelve customer support agents.

Responsibilities include:
• Preparing weekly schedules and approving time-off requests
• Conducting performance reviews twice a year
• Mentoring new hires during their probation period

Requirements: at least three years of customer service experience, including one year in a supervisory role. Knowledge of a second language is preferred.

We offer a competitive salary, health insurance, fifteen days of paid leave, and a flexible dress code. Employees may telecommute one day a week after six months.

To apply, send your résumé and a cover letter to jobs@halvorsen.com by October 31. Only shortlisted candidates will be contacted.`,
    questions: [
      rq("detail", "What is one responsibility of the position?", ["Evaluating employees' work", "Repairing phone lines", "Selling products to customers", "Writing job advertisements"],
        "\"Conducting performance reviews\" = đánh giá công việc nhân viên. Không nhắc sửa đường dây, bán hàng hay viết tin tuyển dụng."),
      rq("notexcept", "What is NOT mentioned as a benefit?", ["A company car", "Health insurance", "Paid leave", "Working from home"],
        "Có health insurance, paid leave, telecommute; không có xe công ty."),
      rq("inference", "What is suggested about the job?", ["Applicants without supervisory experience are unlikely to be chosen.", "Speaking a second language is required.", "The position is temporary.", "All applicants will receive a reply."],
        "Yêu cầu một năm làm giám sát → người không có kinh nghiệm này khó được chọn. (Ngoại ngữ chỉ preferred; chỉ người lọt danh sách mới được liên hệ.)"),
    ],
  },
  {
    id: "p7-d24", day: 24, kind: "article", title: "Article",
    passage: `Kestrel Launches Lightweight Vacuum

BRISTOL — Home appliance manufacturer Kestrel unveiled its newest product on Tuesday: the Kestrel Air, a portable vacuum cleaner that weighs just 1.8 kilograms. [1]

According to product manager Hana Lee, the design team built more than forty prototypes over two years. "Our goal was a model that is powerful but energy-efficient," she said. [2] The final version runs for seventy minutes on one charge and is compatible with all existing Kestrel attachments.

Mass production began last month at the company's plant in Leeds, where a new assembly line has doubled output. [3] The Kestrel Air will be available in stores from March 1, priced at £149.

Kestrel has also extended its warranty from one year to three for all products bought after January. [4]`,
    questions: [
      rq("detail", "What is the article mainly about?", ["A new product", "A company merger", "A factory closure", "A price increase"],
        "Bài báo giới thiệu sản phẩm mới Kestrel Air. Không nhắc sáp nhập hay đóng nhà máy; £149 là giá bán của sản phẩm mới, không phải tăng giá."),
      rq("detail", "What is indicated about the Kestrel Air?", ["It works with earlier accessories.", "It took one year to design.", "It is made in Bristol.", "It is already in stores."],
        "\"compatible with all existing Kestrel attachments\" → dùng được phụ kiện cũ. Thiết kế mất hai năm; máy làm ở Leeds (Bristol là nơi đưa tin); từ 1/3 mới bán."),
      rq("vocab", "The word \"extended\" in paragraph 4 is closest in meaning to", ["lengthened", "offered", "reduced", "explained"],
        "Bảo hành từ 1 lên 3 năm → kéo dài (lengthened). Không mang nghĩa đưa ra, giảm hay giải thích."),
      rq("insert", INSERT("She added that the team also worked to make it much quieter than earlier models."), ["[2]", "[1]", "[3]", "[4]"],
        "\"She added\" phải đứng ngay sau lời của Hana Lee (câu trích dẫn) → [2]. Ở [1] chưa nhắc Hana Lee; [3] và [4] nói về sản xuất và bảo hành, không có \"she\" nào để nối."),
    ],
  },
  {
    id: "p7-d25", day: 25, kind: "e-mail", title: "E-mail",
    passage: `From: Victor Hale
To: Design Team
Subject: Revised timeline — Ferro website

Hi all,

The client has asked us to move the launch of the new website forward by one week, to September 12. I know this is short notice, and the schedule was already hectic.

To meet the new date, I have allocated two developers from the mobile team to our project for the next ten days. Testing will now begin on September 3 instead of September 9. Please complete all page designs by close of business on August 29.

In the meantime, I will ask the client to approve the final content as soon as possible so that nothing holds us up. I'll send a reminder about each milestone the day before.

Thanks for your flexibility,
Victor`,
    questions: [
      rq("purpose", "What is the purpose of the e-mail?", ["To explain a change in a project schedule", "To introduce new team members", "To cancel a project", "To request more funding"],
        "Khách hàng dời ngày ra mắt sớm 1 tuần → thay đổi lịch dự án. Hai lập trình viên chỉ được điều tạm từ nhóm khác; dự án không bị hủy; không xin thêm tiền."),
      rq("detail", "When must the page designs be finished?", ["By August 29", "By September 3", "By September 9", "By September 12"],
        "\"complete all page designs by close of business on August 29\". 3/9 là ngày bắt đầu kiểm thử mới, 9/9 là ngày kiểm thử cũ, 12/9 là ngày ra mắt."),
      rq("vocab", "The phrase \"holds us up\" in paragraph 3 is closest in meaning to", ["delays us", "supports us", "lifts us", "stops paying us"],
        "\"so that nothing holds us up\" = không có gì làm chậm (delays us). Ở đây hold up không mang nghĩa đỡ, nâng hay ngừng trả tiền."),
    ],
  },
  {
    id: "p7-d26", day: 26, kind: "notice", title: "Notice",
    passage: `OLIVE TREE BISTRO — Notice to Guests

Starting Monday, June 2, our kitchen will close at 9:30 P.M. instead of 10:00 P.M. Our bar will continue to serve beverages and light snacks until 11:00 P.M.

We are also pleased to introduce a new lunch set menu. For $16, guests can choose a soup or salad, one main course, and a seasonal dessert. All dishes are homemade, and gluten-free and vegetarian options are available. If you have any dietary restriction, please inform your server before ordering.

To book a table for groups of eight or more, please call us at least two days in advance. A service charge of 10% will be added to the check for large groups.

Thank you for dining with us.`,
    questions: [
      rq("detail", "What will change on June 2?", ["The kitchen will close earlier.", "The bar will close earlier.", "Lunch prices will increase.", "The restaurant will move."],
        "Bếp đóng 9:30 thay vì 10:00 → đóng sớm hơn. Quầy bar vẫn mở tới 11 giờ; set trưa là món mới chứ không tăng giá; nhà hàng không chuyển chỗ."),
      rq("notexcept", "What is NOT part of the new lunch set menu?", ["A beverage", "A soup or salad", "A main course", "A dessert"],
        "Set menu gồm soup/salad, món chính, tráng miệng; không có đồ uống."),
      rq("detail", "What should groups of eight or more do?", ["Make a reservation ahead of time", "Order from the set menu", "Pay in advance", "Come before 9:30 P.M."],
        "\"call us at least two days in advance\" → đặt bàn trước. Nhóm lớn bị cộng 10% phí dịch vụ nhưng không phải trả trước; không bắt gọi set menu hay đến trước 9:30."),
    ],
  },
  {
    id: "p7-d28", day: 28, kind: "article", title: "Article",
    passage: `Airport Opens New Terminal Services

The city's international airport has introduced several services to reduce waiting times for travelers. [1]

Passengers flying with partner airlines can now use self-service kiosks to check in and print a boarding pass in under two minutes. [2] A new baggage drop area allows travelers with checked baggage to leave their suitcases without waiting at a counter.

The airport has also added twelve automated passport control gates for arriving passengers. [3] According to airport manager Simon Park, the average time spent at immigration has fallen from twenty-five minutes to eight.

Finally, a larger duty-free area has opened in the departure lounge, along with a quiet room for travelers who need to rest before a long flight. [4]`,
    questions: [
      rq("purpose", "What is the article mainly about?", ["Changes that make travel through an airport faster", "A new airline route", "The construction of a second airport", "Rising airfares"],
        "Các dịch vụ mới để giảm thời gian chờ → đi qua sân bay nhanh hơn. Không nhắc đường bay mới, sân bay thứ hai hay giá vé tăng."),
      rq("detail", "According to the article, how much time do passengers now spend at immigration?", ["About eight minutes", "About two minutes", "About twelve minutes", "About twenty-five minutes"],
        "\"fallen from twenty-five minutes to eight\" → khoảng 8 phút. 25 phút là trước đây; 2 phút là thời gian check-in ở máy tự phục vụ; 12 là số cổng tự động."),
      rq("insert", INSERT("Only travelers with an electronic passport can use these gates."), ["[3]", "[1]", "[2]", "[4]"],
        "\"these gates\" chỉ các cổng kiểm tra hộ chiếu tự động → đứng ngay sau câu giới thiệu chúng, ở [3]. Ở [1] và [2] chưa nhắc cổng nào; [4] nói về khu miễn thuế."),
    ],
  },
  {
    id: "p7-d30", day: 30, kind: "e-mail", title: "E-mail",
    passage: `To: Sales Team
From: Marta Ilić, Sales Director
Subject: Third-quarter results

Dear team,

I'm delighted to share that we beat our third-quarter sales quota by 12 percent. Most of this growth came from repeat customers, and our new wholesaler in Croatia has already brought in several large orders.

Starting in October, commission will be paid monthly rather than quarterly. In addition, the salesperson who closes the most deals with new clients by December 31 will receive a two-night stay at the Lakeview Resort.

Our next challenge is the high-end market. Account managers will receive training on our premium product line next month. The sessions will cover pricing, customer needs, and how to present the products to luxury retailers. Please register for one of the sessions by Friday.

Congratulations again,
Marta`,
    questions: [
      rq("detail", "What is the main reason for the sales growth?", ["Customers who bought again", "Lower prices", "A new advertising campaign", "Online sales"],
        "\"Most of this growth came from repeat customers\"."),
      rq("detail", "What will change in October?", ["Commission will be paid more often.", "A new director will start.", "Prices will rise.", "The quota will increase."],
        "\"commission will be paid monthly rather than quarterly\"."),
      rq("vocab", "The word \"closes\" in paragraph 2 is closest in meaning to", ["completes", "shuts", "ends early", "locks"],
        "\"closes the most deals\" = hoàn tất/chốt (completes) hợp đồng."),
      rq("inference", "Who will attend the training next month?", ["Account managers", "New clients", "The sales director", "Resort staff"],
        "\"Account managers will receive training\"."),
    ],
  },
];
