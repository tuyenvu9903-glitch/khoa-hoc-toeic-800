// Part 7 triple passages for days 42–56 (each uses that day's words). Original texts.
// Every set has at least one question that links two or three documents (skill R.P7.triple).
// Write the correct option first; sessions shuffle the options.
import type { Choice4, Part7Set, ReadingQuestion } from "../reading";

const rq = (skill: string, question: string, options: Choice4, explainVi: string): ReadingQuestion =>
  ({ skill: `R.P7.${skill}`, question, options, answer: 0, explainVi });

export const triplePassages: Part7Set[] = [
  {
    id: "p7-d42", day: 42, kind: "notice", title: "Notice",
    passage: `WESTGATE TOWER — Elevator Upgrade

To all tenants:

Our four elevators will be upgraded one at a time, starting Monday, November 3. Each upgrade takes about one week. During this period, waiting times may be longer than usual, especially between 8:30 and 9:30 A.M. We ask for your patience and recommend using the stairs for trips of one or two floors.

The building directory in the lobby lists which elevator is out of service each week.

Westgate Tower Management`,
    more: [
      {
        kind: "schedule", title: "Upgrade schedule",
        text: `Week of     Elevator out of service
Nov. 3      A (serves floors 1–10)
Nov. 10     B (serves floors 1–10)
Nov. 17     C (serves floors 11–20)
Nov. 24     D (serves floors 11–20)`,
      },
      {
        kind: "e-mail", title: "E-mail",
        text: `To: Westgate Tower Management
From: Irene Sato, Office Manager, Kepler Law (Floor 16)
Date: November 12
Subject: Elevator upgrade

Hello,

We have an important client meeting on November 19 at 9:00 A.M. Several of our visitors are elderly, and we are concerned about long waits in the lobby. Would it be possible to keep the remaining elevator for our floors reserved for a few minutes before nine that morning?

Thank you for considering this request.

Irene Sato`,
      },
    ],
    questions: [
      rq("purpose", "What is the purpose of the notice?", ["To inform tenants about upcoming work", "To announce new tenants", "To change building hours", "To introduce a new directory"],
        "Báo việc nâng cấp thang máy."),
      rq("triple", "Which elevator will be out of service on the day of Kepler Law's meeting?", ["Elevator C", "Elevator A", "Elevator B", "Elevator D"],
        "Họp ngày 19/11 (e-mail) → tuần 17/11 ngừng thang C (lịch); C phục vụ tầng 11–20, trùng tầng 16 của Kepler Law."),
      rq("triple", "Which elevator does Ms. Sato most likely want reserved?", ["Elevator D", "Elevator A", "Elevator B", "Elevator C"],
        "Tầng 16 dùng thang C hoặc D; tuần đó C ngừng → thang còn lại là D."),
      rq("detail", "Why is Ms. Sato concerned?", ["Some visitors may have trouble waiting", "Her office will move", "The meeting room is too small", "The stairs are closed"],
        "\"Several of our visitors are elderly… long waits\"."),
      rq("vocab", "In the notice, the word \"patience\" in paragraph 1 is closest in meaning to", ["willingness to wait calmly", "careful planning", "permission", "good health"],
        "\"We ask for your patience\" = sự kiên nhẫn chờ đợi."),
    ],
  },
  {
    id: "p7-d44", day: 44, kind: "report", title: "Survey summary",
    passage: `FreshCo Customer Survey — Key Findings (1,200 respondents)

• 68% prefer our new packaging to the old design.
• 41% said our prices are "too high" (up from 29% last year).
• The most requested product is a larger family-size pack.
• Respondents aged 18–29 were the most likely to buy online.`,
    more: [
      {
        kind: "memo", title: "Memo",
        text: `To: Marketing Team
From: Alan Ruiz, Head of Marketing
Re: Next steps

Thank you for preparing the survey summary. Based on the findings, we will test a family-size pack with a lower unit price in two pilot stores before a national rollout. We will also increase our online advertising budget to reach the age group that buys online most often.

Please attend a planning meeting next week. Check the schedule for the time.`,
      },
      {
        kind: "schedule", title: "Meeting room schedule",
        text: `Room 3B — Week of March 9
Mon. 10:00  Finance review
Tue. 14:00  Marketing planning (A. Ruiz)
Wed. 09:00  Sales training
Thu. 15:00  Product design`,
      },
    ],
    questions: [
      rq("triple", "Which group will the increased online advertising target?", ["People aged 18 to 29", "Families with children", "Customers over 60", "Store managers"],
        "Memo: nhắm nhóm tuổi mua online nhiều nhất; khảo sát: nhóm 18–29."),
      rq("detail", "What will FreshCo do before a national rollout?", ["Test a product in a few stores", "Change its logo", "Hire new staff", "Close some stores"],
        "\"test a family-size pack… in two pilot stores before a national rollout\"."),
      rq("triple", "When will the marketing team meet?", ["On Tuesday at 2:00 P.M.", "On Monday at 10:00 A.M.", "On Wednesday at 9:00 A.M.", "On Thursday at 3:00 P.M."],
        "Memo bảo xem lịch; lịch phòng: Tue. 14:00 Marketing planning."),
      rq("inference", "What is suggested about FreshCo's prices?", ["More customers think they are too high than last year.", "They were lowered last year.", "Most customers think they are fair.", "They are lower online."],
        "41% so với 29% năm trước → nhiều người hơn cho là đắt."),
      rq("vocab", "In the memo, the word \"reach\" in paragraph 1 is closest in meaning to", ["communicate with", "arrive at", "touch", "achieve"],
        "\"to reach the age group\" = tiếp cận (communicate with)."),
    ],
  },
  {
    id: "p7-d45", day: 45, kind: "policy", title: "Policy update",
    passage: `ARDEN MANUFACTURING — Leave Policy Update (effective January 1)

• Employees with less than five years of service receive 15 days of paid vacation per year; those with five years or more receive 20 days.
• Vacation requests must be submitted at least two weeks in advance using Form HR-12.
• Requests for the period December 20–January 5 require approval from a department director, not only a supervisor.
• Sick leave: employees must call their supervisor before the start of their shift.`,
    more: [
      {
        kind: "form", title: "Form HR-12",
        text: `VACATION REQUEST — Form HR-12
Employee: Rosa Diaz   Department: Quality Assurance
Start date of employment: March 2019
Requested dates: December 22–January 2 (8 working days)
Date submitted: December 1
Supervisor signature: K. Morgan (approved)`,
      },
      {
        kind: "e-mail", title: "E-mail",
        text: `To: Rosa Diaz
From: Human Resources
Date: December 3
Subject: Your vacation request

Dear Ms. Diaz,

Thank you for submitting Form HR-12. Before we can process your request, one more signature is needed because of the dates you have chosen. Please ask Mr. Okafor, director of Quality Assurance, to sign the form and return it to us by December 10.

Human Resources`,
      },
    ],
    questions: [
      rq("triple", "How many days of paid vacation is Ms. Diaz entitled to each year?", ["20 days", "15 days", "8 days", "5 days"],
        "Đơn: bắt đầu làm từ 3/2019 → hơn 5 năm; chính sách: ≥5 năm được 20 ngày."),
      rq("triple", "Why does Ms. Diaz's request need another signature?", ["It includes the end-of-year holiday period.", "It was submitted too late.", "It is longer than two weeks.", "Her supervisor did not approve it."],
        "Ngày xin 22/12–2/1 nằm trong khoảng 20/12–5/1 → cần giám đốc bộ phận ký."),
      rq("detail", "Who is Mr. Okafor?", ["A department director", "Ms. Diaz's supervisor", "An HR assistant", "A new employee"],
        "\"Mr. Okafor, director of Quality Assurance\"."),
      rq("double", "Was Ms. Diaz's request submitted early enough?", ["Yes, more than two weeks in advance", "No, it was one day late", "No, it needed a month's notice", "It is not stated"],
        "Nộp 1/12, nghỉ từ 22/12 → hơn 2 tuần, đúng quy định."),
      rq("detail", "What must employees do when they are sick?", ["Call their supervisor before their shift", "Send an e-mail to HR", "Fill out Form HR-12", "Bring a doctor's note"],
        "\"must call their supervisor before the start of their shift\"."),
    ],
  },
  {
    id: "p7-d47", day: 47, kind: "brochure", title: "Tour brochure",
    passage: `COASTAL DISCOVERY TOURS

Island Day Trip — $85
Ferry to Pine Island, guided hiking trail, lunch at a local café. Departs 8:00 A.M., returns 5:00 P.M.

Historic Old Town Walk — $40
Visit the museum, the old customs house, and other landmarks with an expert guide. Departs 9:30 A.M., 3 hours.

Sunset Harbor Cruise — $60
Two-hour cruise with dinner. Departs 6:00 P.M.

Children under 12 pay half price. Free cancellation up to 48 hours before departure.`,
    more: [
      {
        kind: "confirmation", title: "Booking confirmation",
        text: `Booking No. CD-5518
Name: Mr. & Mrs. Hughes and one child (age 9)
Tour: Island Day Trip, Saturday, July 12
Total paid: $212.50
Meeting point: Harbor Pier, Gate 2`,
      },
      {
        kind: "e-mail", title: "E-mail",
        text: `To: bookings@coastaldiscovery.com
From: Martin Hughes
Date: July 9
Subject: Booking CD-5518

Hello,

The weather forecast for Saturday shows heavy rain on the islands, so we would like to change our booking. We would prefer a shorter activity in town that morning instead, for the same three people.

Could you also confirm whether we will receive a refund for the difference in price?

Thank you,
Martin Hughes`,
      },
    ],
    questions: [
      rq("triple", "Which tour will the Hughes family most likely change to?", ["Historic Old Town Walk", "Island Day Trip", "Sunset Harbor Cruise", "A tour on another island"],
        "Muốn hoạt động ngắn trong thị trấn buổi sáng → Old Town Walk (9:30, 3 giờ)."),
      rq("triple", "How was the total of $212.50 calculated?", ["Two adult tickets and one half-price child ticket", "Three adult tickets", "Two adult tickets with a discount", "One adult and two child tickets"],
        "$85 × 2 + $42.50 (trẻ dưới 12 nửa giá) = $212.50."),
      rq("double", "Can Mr. Hughes change his booking without paying a cancellation fee?", ["Yes, because he wrote more than 48 hours before the tour", "No, because the tour is on a weekend", "No, because the weather is not a valid reason", "Yes, but only for a cruise"],
        "Viết ngày 9/7, tour ngày 12/7 → trước hơn 48 giờ → hủy miễn phí."),
      rq("detail", "Why does Mr. Hughes want to change the booking?", ["Bad weather is expected", "His child is sick", "The ferry is canceled", "He found a cheaper tour"],
        "\"heavy rain on the islands\"."),
      rq("notexcept", "What is NOT included in the Island Day Trip?", ["Dinner", "A ferry ride", "A guided hike", "Lunch"],
        "Island Day Trip có ferry, hiking, lunch; dinner thuộc tour cruise."),
    ],
  },
  {
    id: "p7-d49", day: 49, kind: "advertisement", title: "Advertisement",
    passage: `SWIFTPRINT BUSINESS SERVICES

Business cards: $30 per 250 cards
Brochures (color): $0.80 each; $0.60 each for orders of 500 or more
Banners: from $45

Standard turnaround time: 5 business days. Rush service (2 business days): add 25% to the total price. Free delivery within the city for orders over $200.`,
    more: [
      {
        kind: "order form", title: "Order form",
        text: `Customer: Lumen Dental Clinic
Item: Color brochures — Quantity: 600
Service: Rush
Delivery: to 14 Park Street (within the city)
Order date: Monday, May 5`,
      },
      {
        kind: "e-mail", title: "E-mail",
        text: `To: orders@swiftprint.com
From: Clara Benz, Lumen Dental Clinic
Date: May 6
Subject: Our order

Hello,

Thank you for confirming our brochure order. However, the invoice shows $480 for the brochures before the rush fee, which seems to be the regular price. Could you check this?

Also, our open house has been moved to May 16, so standard service would now be fine. Please change the order accordingly if it is not too late.

Regards,
Clara Benz`,
      },
    ],
    questions: [
      rq("triple", "Why does Ms. Benz think the invoice is wrong?", ["The discount for large orders was not applied", "The delivery fee was charged twice", "The quantity is incorrect", "The rush fee is too high"],
        "Hóa đơn $480 = 600 × $0.80 (giá thường); đơn ≥ 500 tờ phải là $0.60 → chưa áp giá cho đơn số lượng lớn."),
      rq("double", "What should the correct price of the brochures be before the rush fee?", ["$360", "$480", "$600", "$450"],
        "Đơn ≥ 500 → $0.60 × 600 = $360."),
      rq("detail", "Why does Ms. Benz want to change the service?", ["An event has been postponed", "The clinic is closing", "She needs fewer brochures", "She found another printer"],
        "\"our open house has been moved to May 16\"."),
      rq("inference", "What will Lumen Dental Clinic probably no longer pay?", ["The 25% extra charge", "The delivery fee", "The banner fee", "The business card fee"],
        "Đổi sang dịch vụ thường → không phải trả phụ phí gấp 25%."),
      rq("vocab", "In the advertisement, the word \"turnaround\" is closest in meaning to", ["time needed to finish an order", "change of direction", "improvement in business", "return of a product"],
        "\"turnaround time: 5 business days\" = thời gian hoàn thành đơn."),
    ],
  },
  {
    id: "p7-d51", day: 51, kind: "press release", title: "Press release",
    passage: `FOR IMMEDIATE RELEASE

Nordvik Electronics to Unveil Solar Charger

OSLO, September 2 — Nordvik Electronics will debut its first solar-powered phone charger, the SunPack, at the Tech Forward Expo in Berlin on September 18. A spokesperson said the SunPack can fully charge a smartphone in three hours of direct sunlight.

The product will go on sale online on October 1 and in stores from November 1. Members of the media may request an interview with the design team by contacting press@nordvik.com.`,
    more: [
      {
        kind: "article", title: "Article",
        text: `Solar Charger Wins Praise at Berlin Expo
By Hanne Moe, Tech Weekly

BERLIN — Visitors lined up at the Nordvik booth on Thursday to try the new SunPack. Critics praised its light weight and simple design, though some noted that charging takes much longer on cloudy days.

In an interview, lead designer Erik Lund said the company plans to release a larger version for laptops next year.`,
      },
      {
        kind: "e-mail", title: "E-mail",
        text: `To: press@nordvik.com
From: Sam Ortega, Gadget Review Magazine
Date: September 20
Subject: Review unit

Hello,

I missed your presentation in Berlin but read Ms. Moe's article. We would like to review the SunPack in our November edition. Could you send us a review unit before it becomes available to buy online? Our deadline is October 5.

Best,
Sam Ortega`,
      },
    ],
    questions: [
      rq("triple", "On what day did the article's events most likely take place?", ["September 18", "September 2", "October 1", "September 20"],
        "Thông cáo: ra mắt tại hội chợ Berlin ngày 18/9; bài báo nói về ngày đó ở Berlin."),
      rq("detail", "What criticism did some visitors have?", ["It charges slowly without strong sun.", "It is too heavy.", "It is too expensive.", "It is difficult to use."],
        "\"charging takes much longer on cloudy days\"."),
      rq("triple", "By what date does Mr. Ortega want the review unit?", ["Before October 1", "Before September 18", "Before November 1", "Before December 1"],
        "Muốn nhận trước khi bán online; thông cáo: bán online từ 1/10 → trước 1/10."),
      rq("detail", "What does Nordvik plan to release next year?", ["A charger for laptops", "A cheaper phone", "A solar panel for homes", "A new smartphone"],
        "\"a larger version for laptops next year\"."),
      rq("vocab", "In the press release, the word \"debut\" in paragraph 1 is closest in meaning to", ["introduce for the first time", "test", "sell out", "improve"],
        "\"will debut its first solar-powered phone charger\" = ra mắt lần đầu."),
    ],
  },
  {
    id: "p7-d52", day: 52, kind: "announcement", title: "Announcement",
    passage: `To all staff:

After 26 years with Marlow & Finch, our vice president of operations, Helen Ford, will retire on June 30. Helen joined the company as an administrative assistant and has held positions in five departments. Her successor, Daniel Kwan, currently director of logistics, will take over on July 1.

A farewell party for Helen will be held on Friday, June 27. Details will be sent by the events coordinator.

Mark Finch, President`,
    more: [
      {
        kind: "invitation", title: "Invitation",
        text: `You're invited!
Farewell party for Helen Ford
Friday, June 27, 5:30–8:00 P.M., Garden Room, Hotel Ardent
Dinner and short speeches. Please RSVP to Lisa Park (events coordinator) by June 20 and let us know of any dietary restrictions.`,
      },
      {
        kind: "e-mail", title: "E-mail",
        text: `To: Lisa Park
From: Tom Reyes
Date: June 18
Subject: RSVP

Hi Lisa,

I'll be there, but my train from the Leeds branch doesn't arrive until 6:15, so I'll miss the start. I'm vegetarian, by the way. Also, I have some photos of Helen from her first year with the company, when she was an administrative assistant in my department. Would they be useful for the speeches?

Tom`,
      },
    ],
    questions: [
      rq("detail", "Who will replace Ms. Ford?", ["Daniel Kwan", "Mark Finch", "Lisa Park", "Tom Reyes"],
        "\"Her successor, Daniel Kwan\"."),
      rq("triple", "Who most likely sent the invitation?", ["Lisa Park", "Mark Finch", "Helen Ford", "Daniel Kwan"],
        "Thông báo: chi tiết do events coordinator gửi; thư mời: RSVP tới Lisa Park (events coordinator)."),
      rq("triple", "When will Mr. Reyes probably arrive at the party?", ["After it has started", "Before 5:30 P.M.", "After it has ended", "On June 20"],
        "Tàu đến 6:15; tiệc bắt đầu 5:30 → đến muộn."),
      rq("triple", "What is suggested about Mr. Reyes?", ["He has worked at the company for at least 26 years.", "He is Ms. Ford's successor.", "He is the events coordinator.", "He works in logistics."],
        "Ms. Ford là trợ lý trong phòng của anh ấy vào năm đầu (26 năm trước) → anh làm ở công ty ít nhất 26 năm."),
      rq("double", "Did Mr. Reyes reply by the requested date?", ["Yes", "No, he replied one day late", "No, he did not reply", "It is not stated"],
        "Hạn RSVP 20/6, e-mail gửi 18/6 → đúng hạn."),
    ],
  },
  {
    id: "p7-d54", day: 54, kind: "table", title: "Sales figures",
    passage: `Corvan Outdoor — Quarterly Sales (in thousands of dollars)

Region      Q1     Q2     Q3     Q4
North       320    410    455    380
South       290    300    310    305
East        180    260    390    420
West        350    340    330    290`,
    more: [
      {
        kind: "memo", title: "Memo",
        text: `To: Regional Managers
From: Priya Shah, Sales Director
Re: Annual results

Congratulations to the region whose sales more than doubled from the first quarter to the fourth. Its manager will receive this year's Growth Award. I would also like to meet the manager of the only region whose sales fell in every quarter, to discuss a recovery plan. Please check your calendars for a meeting next week.`,
      },
      {
        kind: "e-mail", title: "E-mail",
        text: `To: Priya Shah
From: Ken Ito, Manager, West Region
Date: January 8
Subject: Meeting

Dear Ms. Shah,

Thank you for your memo. I agree that we need to act quickly. A new competitor opened three stores in our area last spring, which explains much of the decline. I can meet any day except Wednesday, when I am visiting suppliers.

Ken Ito`,
      },
    ],
    questions: [
      rq("triple", "Which region's manager will receive the Growth Award?", ["East", "North", "South", "West"],
        "Đông: 180 → 420, hơn gấp đôi; các vùng khác không gấp đôi."),
      rq("triple", "Why does Ms. Shah want to meet Mr. Ito?", ["His region's sales fell every quarter", "He won the Growth Award", "He opened three new stores", "He wants to change suppliers"],
        "West: 350 → 340 → 330 → 290, giảm liên tục; memo muốn gặp quản lý vùng đó."),
      rq("detail", "According to Mr. Ito, what caused the decline?", ["New competition", "Higher prices", "Fewer staff", "Supplier problems"],
        "\"A new competitor opened three stores in our area\"."),
      rq("inference", "In which quarter did North have its highest sales?", ["Q3", "Q1", "Q2", "Q4"],
        "North: 455 ở Q3 là cao nhất."),
      rq("detail", "When is Mr. Ito NOT available?", ["On Wednesday", "On Monday", "On Friday", "All next week"],
        "\"any day except Wednesday\"."),
    ],
  },
  {
    id: "p7-d56", day: 56, kind: "program", title: "Conference program",
    passage: `ASIA RETAIL FORUM — Day 1 Program, Hall A

09:00  Opening remarks — Forum chair, Dr. Mei Tan
09:30  Keynote: "The Future of Shopping" — Dr. Ana Liu
10:30  Panel discussion: Online and In-Store Together
12:00  Networking lunch (Hall C)
13:30  Breakout sessions (Rooms 1–4)
16:30  Closing remarks

All sessions are streamed live. Name badges must be worn at all times.`,
    more: [
      {
        kind: "e-mail", title: "E-mail",
        text: `To: Forum Organizers
From: Ana Liu
Date: March 2
Subject: My talk

Dear organizers,

I'm afraid my flight now arrives at 9:45 on the morning of the forum, so I will not be able to give my talk at the scheduled time. Could I swap with the panel discussion? I'd also need a projector and a wireless microphone.

Best regards,
Ana Liu`,
      },
      {
        kind: "feedback form", title: "Feedback form",
        text: `ASIA RETAIL FORUM — Feedback
Name (optional): Jae Park
Best session: The keynote. Dr. Liu was excellent, and it was worth waiting for after the panel.
Suggestions: Lunch in Hall C was crowded. Please provide more seating, and start the breakout sessions after a longer break.`,
      },
    ],
    questions: [
      rq("purpose", "Why did Dr. Liu write the e-mail?", ["To ask to change the time of her talk", "To cancel her talk", "To request a larger room", "To ask about her hotel"],
        "Chuyến bay đến 9:45, xin đổi chỗ với phiên panel."),
      rq("triple", "At what time did Dr. Liu most likely give her talk?", ["10:30", "9:00", "9:30", "13:30"],
        "Đổi với panel (10:30) theo e-mail; phiếu góp ý xác nhận keynote diễn ra sau panel → cô nói lúc 10:30."),
      rq("triple", "What does Mr. Park say about the event?", ["The lunch area did not have enough seats.", "The keynote was too long.", "The streaming did not work.", "The name badges were missing."],
        "\"Lunch in Hall C was crowded. Please provide more seating\"."),
      rq("detail", "What equipment does Dr. Liu request?", ["A projector and a wireless microphone", "A laptop and speakers", "A whiteboard", "A video camera"],
        "\"I'd also need a projector and a wireless microphone\"."),
      rq("notexcept", "What is NOT mentioned in the program?", ["The price of tickets", "A networking lunch", "Breakout sessions", "Live streaming"],
        "Có lunch, breakout, streaming; không nói giá vé."),
    ],
  },
];
