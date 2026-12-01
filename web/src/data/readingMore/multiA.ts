// Part 7 double passages for days 31–40 (each uses that day's words). Original texts.
// Every set has at least one question that needs both documents (skill R.P7.double).
// Write the correct option first; sessions shuffle the options.
import type { Choice4, Part7Set, ReadingQuestion } from "../reading";

const rq = (skill: string, question: string, options: Choice4, explainVi: string): ReadingQuestion =>
  ({ skill: `R.P7.${skill}`, question, options, answer: 0, explainVi });

export const doublePassages: Part7Set[] = [
  {
    id: "p7-d31", day: 31, kind: "job advertisement", title: "Job advertisement",
    passage: `ACCOUNTS ASSISTANT (permanent, full-time)
Lindqvist Shipping — Hamburg Office

We are seeking a qualified accounts assistant to join our finance team.

Requirements:
• A diploma or degree in accounting
• At least two years of work experience in bookkeeping
• Fluent English; German is preferred but not required

The successful candidate will start on March 3. Applications, including a cover letter and two references, should be sent to Ms. Petra Lang at hr@lindqvist.de by February 7. Shortlisted candidates will be invited to an interview and a short assessment.`,
    more: [
      {
        kind: "e-mail", title: "E-mail",
        text: `To: hr@lindqvist.de
From: Tomás Ferreira
Date: February 5
Subject: Application — Accounts Assistant

Dear Ms. Lang,

I am writing to apply for the accounts assistant position advertised on your website. I hold a degree in accounting from the University of Porto and have worked for three years as a bookkeeper at a logistics company in Lisbon.

I speak Portuguese, English, and Spanish. I am currently taking a German course and expect to reach an intermediate level by summer.

Please note that I am required to give my current employer one month's notice, so I would be available from mid-March. My résumé and two references are attached.

Kind regards,
Tomás Ferreira`,
      },
    ],
    questions: [
      rq("detail", "What is the purpose of the e-mail?", ["To apply for a job", "To recommend a candidate", "To accept a job offer", "To ask about a course"],
        "\"I am writing to apply for the accounts assistant position\"."),
      rq("double", "What might be a problem if Lindqvist Shipping hires Mr. Ferreira?", ["He cannot start on the advertised date.", "He does not have an accounting degree.", "He has too little bookkeeping experience.", "He does not speak English."],
        "Quảng cáo: bắt đầu ngày 3/3. E-mail: phải báo trước 1 tháng, chỉ đi làm được từ giữa tháng Ba → lệch ngày bắt đầu."),
      rq("double", "What is true about Mr. Ferreira's application?", ["It was sent before the deadline.", "It does not include references.", "It was sent to the wrong address.", "It was sent by post."],
        "Hạn 7/2, e-mail gửi 5/2 → trước hạn; có đính kèm references."),
      rq("inference", "What does Mr. Ferreira say about his German?", ["He is still learning it.", "He speaks it fluently.", "He does not plan to learn it.", "He used it in his last job."],
        "\"I am currently taking a German course\"."),
      rq("detail", "What will shortlisted candidates be asked to do?", ["Take a test", "Send more references", "Visit the Lisbon office", "Start work immediately"],
        "\"invited to an interview and a short assessment\"."),
    ],
  },
  {
    id: "p7-d33", day: 33, kind: "product information", title: "Product information",
    passage: `ProMix Commercial Blenders

Model       Capacity   Motor      Warranty   Price
PM-10       1.0 liter  800 W      1 year     $180
PM-20       1.5 liters 1,200 W    2 years    $260
PM-30       2.0 liters 1,500 W    3 years    $340
PM-40       2.0 liters 2,000 W    5 years    $490

All models are made of stainless steel and come with an instruction manual. Spare parts can be ordered directly from the manufacturer. Orders of five or more units receive a 10% discount.`,
    more: [
      {
        kind: "e-mail", title: "E-mail",
        text: `To: support@promix.com
From: Leah Mburu, Sunrise Juice Bars
Date: April 14
Subject: Faulty blenders

Hello,

In January we bought six of your 2-liter blenders with the 1,500-watt motor for our juice bars. Two of them have already stopped working. In both cases the blade does not turn, although the motor still makes a noise.

Since the blenders are still under warranty, I would like them repaired or replaced as soon as possible. Our busiest season begins in May, and we cannot serve customers without them.

I can bring the blenders to your service center on Elm Street on Thursday if that is convenient.

Leah Mburu`,
      },
    ],
    questions: [
      rq("double", "Which model did Sunrise Juice Bars buy?", ["PM-30", "PM-10", "PM-20", "PM-40"],
        "2 lít + motor 1,500 W → PM-30 (bảng)."),
      rq("double", "How long is the warranty on the blenders Ms. Mburu bought?", ["Three years", "One year", "Two years", "Five years"],
        "PM-30 bảo hành 3 năm."),
      rq("inference", "What is suggested about Sunrise Juice Bars' purchase?", ["It received a discount.", "It was paid in installments.", "It included spare parts.", "It was delivered late."],
        "Mua 6 máy, chính sách giảm 10% cho đơn từ 5 máy trở lên → được giảm giá."),
      rq("detail", "What problem does Ms. Mburu describe?", ["The blades do not move.", "The motors are too loud.", "The blenders leak.", "The manuals are missing."],
        "\"the blade does not turn\"."),
      rq("detail", "Why does Ms. Mburu want a quick solution?", ["Her business will soon be very busy.", "She is moving to a new location.", "She is opening a new juice bar.", "The warranty will end soon."],
        "\"Our busiest season begins in May\"."),
    ],
  },
  {
    id: "p7-d35", day: 35, kind: "notice", title: "Notice",
    passage: `CITY BUSINESS SKILLS WORKSHOPS — Autumn Program

All workshops take place at the Civic Center, Room 204, from 6:00 to 8:00 P.M.

• Oct. 7 — Writing Effective E-mails (Instructor: Nina Ross)
• Oct. 14 — Leading Productive Meetings (Instructor: Paul Chen)
• Oct. 21 — Managing Your Time (Instructor: Nina Ross)
• Oct. 28 — Presenting with Confidence (Instructor: Ade Bello)

Fee: $40 per workshop, or $140 for all four. Registration closes three days before each workshop. Participants will receive a certificate of completion.`,
    more: [
      {
        kind: "e-mail", title: "E-mail",
        text: `To: workshops@civiccenter.org
From: Gina Alvarez
Date: October 12
Subject: Registration

Hello,

I would like to register for the workshop led by Ms. Ross this month on time management. My manager has asked me to improve how I prioritize my tasks, and a colleague who attended last year said the instructor was excellent.

I also hope to join the presentation workshop, but I may be traveling for work that week. Could you tell me whether I can pay for it later if my schedule allows?

Thank you,
Gina Alvarez`,
      },
    ],
    questions: [
      rq("double", "On what date will Ms. Alvarez attend a workshop?", ["October 21", "October 7", "October 14", "October 28"],
        "Workshop của Ms. Ross về quản lý thời gian → 21/10."),
      rq("double", "When does registration for the presentation workshop close?", ["On October 25", "On October 21", "On October 28", "On October 12"],
        "Presentation = 28/10; đóng đăng ký 3 ngày trước → 25/10."),
      rq("detail", "Why does Ms. Alvarez want to attend?", ["Her manager asked her to improve a skill.", "She needs a certificate for a new job.", "She is teaching a similar course.", "Her colleague is the instructor."],
        "\"My manager has asked me to improve how I prioritize my tasks\"."),
      rq("notexcept", "What is NOT stated about the workshops?", ["They include a free meal.", "They take place in the evening.", "They cost less if bought together.", "They come with a certificate."],
        "Có giờ tối, gói $140 rẻ hơn, có certificate; không nói về bữa ăn."),
      rq("vocab", "In the e-mail, the word \"join\" in paragraph 2 is closest in meaning to", ["attend", "connect", "combine", "become a member of"],
        "\"join the presentation workshop\" = tham dự (attend)."),
    ],
  },
  {
    id: "p7-d37", day: 37, kind: "web page", title: "Web page",
    passage: `BRIGHTWAVE DIGITAL — Social Media Packages

Basic — $350/month
3 posts per week on one platform. Monthly analytics report.

Growth — $650/month
5 posts per week on two platforms. Monthly analytics report. One short promotional video per month.

Pro — $1,200/month
Daily posts on up to four platforms. Weekly analytics report. Two videos per month. Influencer outreach.

All packages require a three-month minimum contract. New clients receive a free review of their current online presence.`,
    more: [
      {
        kind: "e-mail", title: "E-mail",
        text: `To: sales@brightwave.com
From: Owen Clarke, Clarke's Bakery
Date: June 3
Subject: Package question

Hello,

We'd like to improve the visibility of our bakery online. At the moment we only use one platform, but we'd like to be on a second one as well, and a short video each month would be great for showing new products.

Our budget is around $700 a month, so we can't afford daily posts. Before we sign, could you confirm whether we could cancel after one month if we are not satisfied? Also, when could you do the free review you mention?

Thanks,
Owen Clarke`,
      },
    ],
    questions: [
      rq("double", "Which package best fits Mr. Clarke's needs?", ["Growth", "Basic", "Pro", "None of the packages"],
        "Cần 2 nền tảng + 1 video/tháng, ngân sách ~$700 → Growth $650."),
      rq("double", "What answer will Mr. Clarke most likely receive about canceling after one month?", ["It is not possible.", "It costs an extra fee.", "It is allowed for new clients.", "It depends on the package."],
        "Mọi gói yêu cầu hợp đồng tối thiểu 3 tháng → không hủy sau 1 tháng được."),
      rq("purpose", "Why did Mr. Clarke write the e-mail?", ["To ask questions before choosing a service", "To cancel a contract", "To complain about a report", "To order a video"],
        "Hỏi về hủy hợp đồng và buổi đánh giá miễn phí trước khi ký."),
      rq("detail", "What does Brightwave offer all new clients?", ["A free assessment of their online presence", "A free video", "A discount on the first month", "Influencer outreach"],
        "\"New clients receive a free review of their current online presence\"."),
      rq("vocab", "In the e-mail, the word \"visibility\" in paragraph 1 is closest in meaning to", ["how easily people notice something", "the ability to see clearly", "the size of a store", "the number of products"],
        "\"improve the visibility of our bakery online\" = mức độ dễ được chú ý."),
    ],
  },
  {
    id: "p7-d38", day: 38, kind: "schedule", title: "Training schedule",
    passage: `Halden Group — Professional Development, Spring Term

Course                          Format        Dates            Instructor
Leadership Essentials           In person     Mar. 4–25 (Tue)  K. Osei
Time Management                 Webinar       Mar. 6–27 (Thu)  L. Novak
Advanced Excel                  In person     Apr. 2–23 (Wed)  R. Haas
Presentation Skills             Webinar       Apr. 3–24 (Thu)  L. Novak

Each course has four weekly sessions. Employees must have their manager's approval before enrolling. A certificate is issued to participants who attend at least three sessions.`,
    more: [
      {
        kind: "e-mail", title: "E-mail",
        text: `To: Kerry Ames <kames@halden.com>
From: Dev Patel <dpatel@halden.com>
Date: February 20
Subject: Training request

Hi Kerry,

I'd like to enroll in one of the spring courses to improve my presentation skills before the regional conference in May. Since I visit clients outside the office on most Tuesdays and Wednesdays, an online course would suit me best.

Could you please approve my request? I'll register as soon as I have your approval.

Thanks,
Dev`,
      },
    ],
    questions: [
      rq("inference", "Who most likely is Kerry Ames?", ["Mr. Patel's manager", "A course instructor", "A client", "A conference organizer"],
        "Nhân viên cần sự chấp thuận của quản lý; Dev xin Kerry duyệt → Kerry là quản lý."),
      rq("double", "Which course will Mr. Patel most likely take?", ["Presentation Skills", "Leadership Essentials", "Time Management", "Advanced Excel"],
        "Muốn cải thiện kỹ năng thuyết trình, học online → Presentation Skills (Webinar)."),
      rq("double", "On which day of the week will Mr. Patel's sessions take place?", ["Thursday", "Tuesday", "Wednesday", "Friday"],
        "Presentation Skills: Apr. 3–24 (Thu)."),
      rq("detail", "What must participants do to receive a certificate?", ["Attend at least three sessions", "Pass an exam", "Give a presentation", "Pay a fee"],
        "\"attend at least three sessions\"."),
      rq("detail", "Why does Mr. Patel want to take a course?", ["To prepare for an event", "To get a promotion", "To meet new clients", "To replace an instructor"],
        "\"before the regional conference in May\"."),
    ],
  },
  {
    id: "p7-d40", day: 40, kind: "contract summary", title: "Service agreement (summary)",
    passage: `SERVICE AGREEMENT — Summary of Key Terms
Client: Norland Hotels   Contractor: Apex Cleaning Services

1. Scope: Apex will clean all guest rooms and public areas at the Norland Harbor hotel daily.
2. Term: 12 months from May 1, renewable by written agreement of both parties.
3. Payment: $18,000 per month, due within 15 days of invoice.
4. Termination: Either party may terminate with 60 days' written notice.
5. Subcontracting: Apex may not subcontract any part of the work without Norland's prior written consent.
6. Late payment: a penalty of 2% per month applies to overdue amounts.`,
    more: [
      {
        kind: "e-mail", title: "E-mail",
        text: `To: legal@norlandhotels.com
From: Brian Cho, Apex Cleaning Services
Date: August 9
Subject: Request

Dear Ms. Reyes,

As you know, Norland Harbor will host the International Travel Expo from September 15 to 20, and occupancy will be close to 100%. To meet the extra demand, we would like to bring in a partner company, Spotless Ltd., to handle the conference rooms during that week only.

Please let us know if Norland agrees. We would, of course, remain fully responsible for the quality of the work.

Best regards,
Brian Cho`,
      },
    ],
    questions: [
      rq("purpose", "What is the purpose of the e-mail?", ["To ask permission to use another company", "To end the agreement", "To request a higher payment", "To report a problem with a hotel room"],
        "Xin dùng công ty đối tác Spotless Ltd."),
      rq("double", "Which part of the agreement is Mr. Cho's request related to?", ["Section 5", "Section 2", "Section 3", "Section 4"],
        "Dùng công ty khác làm một phần việc = subcontracting → mục 5 (cần Norland đồng ý bằng văn bản)."),
      rq("double", "What must Norland do if it accepts the request?", ["Give its consent in writing", "Give 60 days' notice", "Pay a 2% penalty", "Sign a new 12-month agreement"],
        "Mục 5: cần \"prior written consent\" của Norland."),
      rq("detail", "Why does Apex need extra help in September?", ["The hotel will be very busy.", "Some staff will be on vacation.", "The hotel will be renovated.", "Apex has a new client."],
        "Hội chợ du lịch, công suất phòng gần 100%."),
      rq("vocab", "In the summary, the word \"term\" in section 2 is closest in meaning to", ["period of time", "word", "subject", "price"],
        "\"Term: 12 months\" = thời hạn (period of time)."),
    ],
  },
];
