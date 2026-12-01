// Part 3 conversations for days 36–56 (each uses that day's words). Original scripts.
// Write the correct option first; sessions shuffle the options.
import type { ListeningQuestion, ListeningSet } from "../listening";

const q = (skill: string, question: string, options: [string, string, string, string], explainVi: string): ListeningQuestion =>
  ({ skill: `L.P3.${skill}`, question, options, answer: 0, explainVi });

export const part3b: ListeningSet[] = [
  {
    id: "p3-d36", part: "3", kind: "conversation", day: 36,
    lines: [
      { speaker: "W", text: "Hi, I'd like to open a business account for my bakery. Which documents do I need?" },
      { speaker: "M", text: "Your business license, photo identification, and a down payment of at least five hundred dollars." },
      { speaker: "W", text: "I have the license with me, but I left my passport at home." },
      { speaker: "M", text: "A driver's license is also fine. And if you'd like a business loan later, we can discuss collateral at that time." },
    ],
    questions: [
      q("detail", "Where most likely are the speakers?", ["At a bank", "At a bakery", "At a post office", "At a law firm"],
        "Mở tài khoản kinh doanh, loan → ngân hàng."),
      q("detail", "What has the woman forgotten?", ["Her passport", "Her business license", "Her bank card", "Her cash"],
        "\"I left my passport at home\"."),
      q("inference", "What will the woman most likely do?", ["Show her driver's license", "Come back another day", "Apply for a loan", "Call her lawyer"],
        "Người đàn ông nói bằng lái xe cũng được → cô ấy sẽ dùng bằng lái."),
    ],
  },
  {
    id: "p3-d37", part: "3", kind: "conversation", day: 37,
    graphic: { title: "Online Advertising Packages", header: ["Package", "Platforms", "Monthly fee"], rows: [["Starter", "Search engine", "$300"], ["Social", "Social media", "$450"], ["Combo", "Search + social", "$700"], ["Premium", "Search + social + video", "$1,100"]] },
    lines: [
      { speaker: "M", text: "So, which advertising package are you interested in?" },
      { speaker: "W", text: "Most of our customers find us through social media, so that's a must. We also want to show up when people search for our keywords." },
      { speaker: "M", text: "We have a video option too. It's great for engagement." },
      { speaker: "W", text: "Maybe later. Our budget this quarter is under a thousand dollars, so let's go with the package that covers just those two." },
    ],
    questions: [
      q("detail", "How do most of the woman's customers find her business?", ["Through social media", "Through newspaper ads", "Through word of mouth", "Through a trade show"],
        "\"Most of our customers find us through social media\"."),
      q("graphic", "Look at the graphic. How much will the woman pay each month?", ["$700", "$300", "$450", "$1,100"],
        "Cần cả search + social, ngân sách dưới 1.000 → gói Combo $700."),
      q("detail", "Why does the woman decline the video option for now?", ["Because of her budget", "Because it is too difficult", "Because her customers do not watch videos", "Because it takes too long"],
        "\"Our budget this quarter is under a thousand dollars\"."),
    ],
  },
  {
    id: "p3-d39", part: "3", kind: "conversation", day: 39,
    graphic: { title: "Cloud Storage Plans", header: ["Plan", "Storage", "Users", "Price / month"], rows: [["Basic", "100 GB", "5", "$20"], ["Team", "1 TB", "20", "$60"], ["Business", "5 TB", "50", "$150"], ["Enterprise", "Unlimited", "Unlimited", "$400"]] },
    lines: [
      { speaker: "W", text: "Marcus, our shared drive is almost full again. Should we move everything to the cloud?" },
      { speaker: "M", text: "I think so. It would also let the sales team sync files on their tablets when they're offline." },
      { speaker: "W", text: "How many people would need access?" },
      { speaker: "M", text: "About thirty right now, and maybe forty by next year. Let's pick the cheapest plan that covers forty users." },
    ],
    questions: [
      q("detail", "What problem do the speakers have?", ["Their shared drive has little space left.", "Their tablets are broken.", "Their internet is slow.", "Their software is outdated."],
        "\"our shared drive is almost full\"."),
      q("detail", "According to the man, what benefit would the sales team get?", ["Access to files while traveling", "Faster laptops", "Free training", "A new website"],
        "\"sync files on their tablets when they're offline\" → dùng tệp khi đi công tác."),
      q("graphic", "Look at the graphic. Which plan will the speakers most likely choose?", ["Business", "Basic", "Team", "Enterprise"],
        "Cần đủ 40 người: Team chỉ 20, Business 50 → rẻ nhất phù hợp là Business."),
    ],
  },
  {
    id: "p3-d40", part: "3", kind: "conversation", day: 40,
    lines: [
      { speaker: "M", text: "Karen, the subcontractor wants to renegotiate the deadline for the warehouse project. They say the steel shortage has slowed them down." },
      { speaker: "W", text: "The contract stipulates a penalty for late delivery." },
      { speaker: "M", text: "I know, but if we insist, they might default and we'd have to start the tender again." },
      { speaker: "W", text: "Fair enough. Ask them for a revised schedule in writing, and we'll review it on Monday." },
    ],
    questions: [
      q("detail", "What does the subcontractor want?", ["More time to finish a project", "A higher payment", "A new contract", "Different materials"],
        "\"renegotiate the deadline\" → thêm thời gian."),
      q("implied", "Why does the woman say, \"The contract stipulates a penalty for late delivery\"?", ["To point out that the company has the right to charge them", "To ask the man to read the contract", "To suggest canceling the project", "To explain why the steel is expensive"],
        "Hàm ý: hợp đồng cho phép phạt → công ty có quyền yêu cầu bồi thường nếu trễ."),
      q("next", "What does the woman ask the man to get?", ["A written schedule", "A new tender", "A lawyer's opinion", "A steel price list"],
        "\"Ask them for a revised schedule in writing\"."),
    ],
  },
  {
    id: "p3-d41", part: "3", kind: "conversation", day: 41,
    lines: [
      { speaker: "W", text: "You look exhausted, Leo. Are you OK?" },
      { speaker: "M", text: "Just overworked. I'm managing three projects at once, and the Bayview report is due Thursday." },
      { speaker: "W", text: "Why don't you delegate some of the data work to the new assistant? She's very dependable." },
      { speaker: "M", text: "That would really help. I'll ask our supervisor if she can join my team this week." },
    ],
    questions: [
      q("detail", "What is the man's problem?", ["He has too much work.", "He missed a deadline.", "He lost a file.", "He is new to the job."],
        "\"overworked… managing three projects at once\"."),
      q("detail", "What does the woman suggest?", ["Giving some tasks to an assistant", "Asking for a deadline extension", "Taking a day off", "Hiring a consultant"],
        "\"delegate some of the data work to the new assistant\"."),
      q("next", "What will the man do?", ["Speak with his supervisor", "Finish the report tonight", "Call the client", "Train the assistant"],
        "\"I'll ask our supervisor\"."),
    ],
  },
  {
    id: "p3-d42", part: "3", kind: "conversation", day: 42,
    graphic: { title: "Building Directory — Kensington Tower", header: ["Floor", "Company"], rows: [["2", "Apex Dental"], ["5", "Morrow Law Firm"], ["8", "Lumen Design"], ["11", "Harbor Insurance"]] },
    lines: [
      { speaker: "M", text: "Excuse me, I have an appointment at the design company, but I can't find the elevator." },
      { speaker: "W", text: "It's around the corner, past the café. But elevator B is out of order today, so please use elevator A." },
      { speaker: "M", text: "Thanks. Do I need a visitor pass?" },
      { speaker: "W", text: "Yes. Please show me some identification, and I'll print one for you." },
    ],
    questions: [
      q("graphic", "Look at the graphic. Which floor is the man going to?", ["8", "2", "5", "11"],
        "Anh ấy hẹn ở \"the design company\" → Lumen Design, tầng 8."),
      q("detail", "What does the woman say about elevator B?", ["It is not working.", "It is only for staff.", "It goes to the top floor.", "It is very slow."],
        "\"elevator B is out of order\"."),
      q("next", "What will the man most likely do next?", ["Show an ID", "Buy a coffee", "Take the stairs", "Call the company"],
        "Cô ấy yêu cầu \"show me some identification\" để in thẻ khách."),
    ],
  },
  {
    id: "p3-d43", part: "3", kind: "conversation", day: 43,
    lines: [
      { speaker: "W", text: "Hi, I'm calling about an invoice from your company. It shows a late fee, but I paid in full two weeks before the due date." },
      { speaker: "M", text: "I'm sorry about that. Can you give me the purchase order number?" },
      { speaker: "W", text: "It's PO 5520. I have the bank's confirmation of the transfer." },
      { speaker: "M", text: "I see your payment here. It was entered in the wrong account. I'll remove the fee and e-mail you a corrected invoice today." },
    ],
    questions: [
      q("purpose", "Why is the woman calling?", ["To question a charge", "To make a payment", "To order more products", "To open an account"],
        "Cô ấy phản ánh \"a late fee\" dù đã trả đủ → thắc mắc khoản phí."),
      q("detail", "What caused the problem?", ["A payment was recorded in the wrong place.", "The bank transfer failed.", "The invoice was sent late.", "The price list changed."],
        "\"It was entered in the wrong account\"."),
      q("next", "What will the man send?", ["A corrected invoice", "A refund check", "A new price list", "A purchase order"],
        "\"e-mail you a corrected invoice\"."),
    ],
  },
  {
    id: "p3-d44", part: "3", kind: "conversation with three speakers", day: 44,
    lines: [
      { speaker: "W", text: "The survey results are in. Respondents liked the new packaging, but many said the price was too high." },
      { speaker: "M", text: "Was that true for every segment?" },
      { speaker: "M2", text: "No. Younger customers didn't mind the price. The complaints came mostly from families." },
      { speaker: "W", text: "Then maybe we offer a larger family size with a lower unit price." },
      { speaker: "M2", text: "I like that. I'll ask the analysts to estimate the cost and present it at next week's meeting." },
    ],
    questions: [
      q("detail", "What are the speakers discussing?", ["The results of a survey", "A new hiring plan", "A store opening", "An advertising budget"],
        "\"The survey results are in\"."),
      q("detail", "Which customers complained about the price?", ["Families", "Young people", "Business clients", "Online shoppers"],
        "\"The complaints came mostly from families\"."),
      q("next", "What will the second man do?", ["Ask analysts to calculate costs", "Change the packaging", "Contact the families", "Lower the price immediately"],
        "\"ask the analysts to estimate the cost\"."),
    ],
  },
  {
    id: "p3-d46", part: "3", kind: "conversation", day: 46,
    lines: [
      { speaker: "M", text: "Welcome to Kitchen Plus. Are you looking for anything in particular?" },
      { speaker: "W", text: "Yes, a set of stainless steel pans. The ones I bought last year weren't very durable." },
      { speaker: "M", text: "These are heavy-duty and come with a ten-year warranty. They're also dishwasher safe." },
      { speaker: "W", text: "They look great, but they're a bit bulky for my small kitchen. Do you have a more compact set?" },
    ],
    questions: [
      q("detail", "Where does the conversation take place?", ["In a kitchenware store", "In a restaurant", "In a factory", "In a hotel"],
        "\"Welcome to Kitchen Plus\" + bán nồi chảo → cửa hàng đồ bếp."),
      q("paraphrase", "What was the problem with the woman's old pans?", ["They did not last long.", "They were too expensive.", "They were too small.", "They were the wrong color."],
        "\"weren't very durable\" = không bền."),
      q("detail", "What does the woman ask for?", ["A smaller set", "A longer warranty", "A cheaper price", "Free delivery"],
        "\"Do you have a more compact set?\"."),
    ],
  },
  {
    id: "p3-d47", part: "3", kind: "conversation", day: 47,
    graphic: { title: "Coast Line Express — Weekend Timetable", header: ["Departs", "Arrives Seaview", "Type"], rows: [["7:15", "9:40", "Local"], ["8:30", "10:20", "Express"], ["9:45", "12:10", "Local"], ["11:00", "12:50", "Express"]] },
    lines: [
      { speaker: "W", text: "The guided tour of the lighthouse starts at eleven, and the meeting point is a ten-minute walk from Seaview Station." },
      { speaker: "M", text: "Then we need to arrive by ten thirty at the latest. Let's not take the first train, though. It's too early." },
      { speaker: "W", text: "Agreed. The express trains are faster anyway. I'll buy the tickets online tonight." },
    ],
    questions: [
      q("detail", "What are the speakers planning to do?", ["Join a guided tour", "Attend a conference", "Visit a museum", "Meet a client"],
        "\"The guided tour of the lighthouse starts at eleven\"."),
      q("graphic", "Look at the graphic. Which train will the speakers take?", ["The 8:30 train", "The 7:15 train", "The 9:45 train", "The 11:00 train"],
        "Phải tới trước 10:30, không đi chuyến đầu → chuyến tốc hành 8:30 (đến 10:20)."),
      q("next", "What will the woman do tonight?", ["Buy train tickets", "Call the tour company", "Book a hotel", "Pack a suitcase"],
        "\"I'll buy the tickets online tonight\"."),
    ],
  },
  {
    id: "p3-d49", part: "3", kind: "conversation", day: 49,
    lines: [
      { speaker: "M", text: "Ms. Grant, the new chairs won't arrive until next month. Should we postpone the office move?" },
      { speaker: "W", text: "No, let's keep the date. Otherwise, we'll have to pay another month's rent at the old office." },
      { speaker: "M", text: "In that case, we could borrow some folding chairs from the event company we used last year." },
      { speaker: "W", text: "Good. Please arrange that, and let staff know the new chairs will come later." },
    ],
    questions: [
      q("detail", "What problem does the man mention?", ["Some furniture will be delayed.", "The new office is too small.", "The rent has increased.", "The movers canceled."],
        "\"the new chairs won't arrive until next month\"."),
      q("detail", "Why does the woman want to keep the moving date?", ["To avoid paying extra rent", "To meet a client", "To start a new project", "To save on furniture"],
        "\"Otherwise, we'll have to pay another month's rent\"."),
      q("next", "What will the man do?", ["Borrow some chairs", "Cancel the order", "Call the landlord", "Buy cheaper chairs"],
        "\"borrow some folding chairs… Please arrange that\"."),
    ],
  },
  {
    id: "p3-d50", part: "3", kind: "conversation", day: 50,
    lines: [
      { speaker: "W", text: "Hi, I'd like to file an insurance claim. A pipe burst in our shop over the weekend." },
      { speaker: "M", text: "I'm sorry to hear that. What's your policy number?" },
      { speaker: "W", text: "It's H-4471. The water damaged most of our display shelves." },
      { speaker: "M", text: "Thank you. Your coverage includes water damage, with a five-hundred-dollar deductible. An adjuster can visit on Wednesday to inspect the shop." },
    ],
    questions: [
      q("purpose", "Why is the woman calling?", ["To make an insurance claim", "To buy a new policy", "To report a robbery", "To order shelves"],
        "\"I'd like to file an insurance claim\"."),
      q("detail", "What was damaged?", ["Some shelves", "Some computers", "A delivery van", "The shop sign"],
        "\"The water damaged most of our display shelves\"."),
      q("next", "What will happen on Wednesday?", ["Someone will inspect the shop.", "The shop will reopen.", "The woman will pay the deductible.", "New pipes will be installed."],
        "\"An adjuster can visit on Wednesday to inspect the shop\"."),
    ],
  },
  {
    id: "p3-d51", part: "3", kind: "conversation", day: 51,
    graphic: { title: "Launch Day Program — Hall C", header: ["Time", "Event"], rows: [["10:00", "Opening remarks"], ["10:30", "Product unveiling"], ["11:15", "Press conference"], ["12:00", "Networking lunch"]] },
    lines: [
      { speaker: "M", text: "Ingrid, a reporter from Business Weekly just called. She can't make it until eleven." },
      { speaker: "W", text: "Then she'll miss the unveiling. Can you send her the press release and some photos afterward?" },
      { speaker: "M", text: "Sure. She said she mainly wants to ask the CEO questions, so she'll be on time for that part." },
      { speaker: "W", text: "Perfect. I'll save her a seat in the front row." },
    ],
    questions: [
      q("detail", "Who is the woman probably talking about?", ["A journalist", "A customer", "A new employee", "A caterer"],
        "\"a reporter from Business Weekly\"."),
      q("graphic", "Look at the graphic. Which event will the reporter attend first?", ["Press conference", "Opening remarks", "Product unveiling", "Networking lunch"],
        "Cô ấy đến lúc 11 giờ, muốn hỏi CEO → sự kiện đầu tiên dự là họp báo 11:15."),
      q("next", "What will the man send the reporter?", ["A press release and photos", "A new program", "A product sample", "A lunch invitation"],
        "\"send her the press release and some photos\"."),
    ],
  },
  {
    id: "p3-d52", part: "3", kind: "conversation", day: 52,
    lines: [
      { speaker: "W", text: "Did you hear? Mr. Ross is retiring at the end of March." },
      { speaker: "M", text: "Really? He's been our director for fifteen years. Who will be his successor?" },
      { speaker: "W", text: "The board hasn't announced it yet. But the administration team is planning a farewell party for him on the twenty-eighth." },
      { speaker: "M", text: "I'd like to help. I could put together a video with messages from his former colleagues." },
    ],
    questions: [
      q("detail", "What news does the woman share?", ["A director is retiring.", "A new office is opening.", "The board has a new chairperson.", "The company was sold."],
        "\"Mr. Ross is retiring at the end of March\"."),
      q("detail", "What is planned for the twenty-eighth?", ["A farewell party", "A board meeting", "An interview", "A training session"],
        "\"a farewell party for him on the twenty-eighth\"."),
      q("next", "What does the man offer to do?", ["Make a video", "Give a speech", "Choose a successor", "Book a restaurant"],
        "\"put together a video with messages\"."),
    ],
  },
  {
    id: "p3-d53", part: "3", kind: "conversation", day: 53,
    lines: [
      { speaker: "M", text: "Sara, the app keeps showing an error message when customers try to pay." },
      { speaker: "W", text: "I saw that. The developers found a bug in yesterday's update. They're working on a patch now." },
      { speaker: "M", text: "How long will it take?" },
      { speaker: "W", text: "About two hours. In the meantime, let's post a notice on our website and ask customers to pay by phone." },
    ],
    questions: [
      q("detail", "What problem are the speakers discussing?", ["Customers cannot complete payments in an app.", "The website is too slow.", "A customer's data was stolen.", "The phones are not working."],
        "\"an error message when customers try to pay\"."),
      q("paraphrase", "What caused the problem?", ["A software update", "A power outage", "A broken server", "A new password policy"],
        "\"a bug in yesterday's update\" → do bản cập nhật phần mềm."),
      q("next", "What does the woman suggest doing in the meantime?", ["Posting a notice online", "Closing the store", "Sending a refund", "Calling the developers"],
        "\"post a notice on our website\"."),
    ],
  },
  {
    id: "p3-d54", part: "3", kind: "conversation", day: 54,
    lines: [
      { speaker: "W", text: "Our sales soared in the third quarter. Online orders nearly doubled." },
      { speaker: "M", text: "That's great. But shipping costs rose by forty percent." },
      { speaker: "W", text: "Hmm. So our profit didn't grow as much as sales. Maybe we should find a cheaper carrier." },
      { speaker: "M", text: "I'll ask three companies for quotes and compare them before the next budget meeting." },
    ],
    questions: [
      q("detail", "What happened in the third quarter?", ["Sales increased sharply.", "A store closed.", "Prices dropped.", "Online orders stopped."],
        "\"Our sales soared… nearly doubled\"."),
      q("implied", "What does the man imply when he says, \"But shipping costs rose by forty percent\"?", ["The good news is not as good as it seems.", "The company should stop online sales.", "The carrier made a mistake.", "He disagrees with the sales figures."],
        "Hàm ý: chi phí vận chuyển tăng nên lợi nhuận không tăng nhiều như doanh số."),
      q("next", "What will the man do?", ["Get prices from several companies", "Raise product prices", "Hire more staff", "Cancel a meeting"],
        "\"ask three companies for quotes and compare them\"."),
    ],
  },
  {
    id: "p3-d56", part: "3", kind: "conversation with three speakers", day: 56,
    lines: [
      { speaker: "M", text: "Thanks for joining the planning call for the annual conference. First, the venue: the convention center has confirmed Hall B." },
      { speaker: "W", text: "Great. And the keynote speaker? Has she replied to our invitation?" },
      { speaker: "W2", text: "Yes, she accepted this morning. She asked for a microphone she can wear, so she can walk around the stage." },
      { speaker: "M", text: "I'll tell the audio team. Last item: registration. We've had three hundred RSVPs so far." },
      { speaker: "W", text: "That's above our target. Let's order extra name badges." },
    ],
    questions: [
      q("detail", "What are the speakers planning?", ["A conference", "A product launch", "A training course", "An office move"],
        "\"the planning call for the annual conference\"."),
      q("detail", "What did the keynote speaker request?", ["A wireless microphone", "A larger hall", "A later time slot", "A list of attendees"],
        "\"a microphone she can wear\" = micrô không dây/đeo người."),
      q("inference", "What can be inferred about registration?", ["More people have registered than expected.", "Registration has closed.", "Few people have replied.", "The fee will increase."],
        "\"three hundred RSVPs… above our target\" → nhiều hơn dự kiến."),
    ],
  },
];
