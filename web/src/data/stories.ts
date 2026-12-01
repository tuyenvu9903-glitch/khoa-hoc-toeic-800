// Bilingual daily stories: "Minh's first two weeks at Brightline", a Gen Z office drama.
// Original content. English lines are plain, correct TOEIC-level English using that day's pack words
// (wrapped in **double stars**); the Vietnamese side carries the jokes. Voice rules from CLAUDE.md apply:
// roast habits and situations, never looks, body, family, money, gender or origin; no real swear words.
import type { AnswerIndex, Choice4 } from "./reading";

export type StoryLine = { speaker?: string; en: string; vi: string };
export type StoryQuestion = { question: string; options: Choice4; answer: AnswerIndex; explainVi: string };
export type Story = { day: number; title: string; lines: StoryLine[]; questions: StoryQuestion[] };

type Row = [speaker: string, en: string, vi: string];
type Q = [question: string, options: Choice4, explainVi: string];

/** "" as speaker = narration by Minh. Write the correct option first; the screen shuffles them. */
const story = (day: number, title: string, rows: Row[], qs: Q[]): Story => ({
  day,
  title,
  lines: rows.map(([speaker, en, vi]) => ({ speaker: speaker || undefined, en, vi })),
  questions: qs.map(([question, options, explainVi]) => ({ question, options, answer: 0, explainVi })),
});

export const stories: Story[] = [
  story(1, "Ngày đầu đi làm: thực tập sinh gánh còng lưng cả team", [
    ["", "Day one at Brightline **headquarters**. I'm Minh, the new **intern**, and I arrived thirty minutes early because I am **punctual** (and very nervous).",
      "Ngày đầu ở trụ sở Brightline. Tui là Minh, thực tập sinh mới toanh, đến sớm 30 phút vì tui đúng giờ (và run như cầy sấy)."],
    ["Chị Linh", "Welcome! I'm Linh. You will **report to** me. Here is your list of **tasks**.",
      "Chào em! Chị là Linh. Em báo cáo trực tiếp cho chị. Đây là danh sách việc của em."],
    ["", "The list was three pages long. My **workload** on day one was bigger than my whole time at university.",
      "Danh sách dài ba trang. Khối lượng việc ngày đầu đã nặng hơn cả 4 năm đại học cộng lại. Ủa alo?"],
    ["Anh Tuấn", "Don't panic. Linh is strict, but she is very **reliable**, and she knows how to **motivate** people.",
      "Đừng hoảng. Linh khó tính nhưng cực kỳ đáng tin, lại biết cách truyền động lực lắm."],
    ["Anh Tuấn", "She always says: 'No **overtime** if you finish early.' Nobody has ever finished early.",
      "Chị ấy hay nói: 'Xong sớm thì khỏi tăng ca.' Lịch sử công ty chưa ai từng xong sớm nha em."],
    ["Vy", "Hi, new intern! Can you **collaborate** with me on this report? By 'collaborate', I mean you write it and I present it.",
      "Hi em intern! Em hợp tác với chị làm báo cáo này nha? \"Hợp tác\" nghĩa là em viết, chị lên thuyết trình. Red flag số 1 đã xuất hiện."],
    ["", "At 6 P.M., Linh checked my work. 'Very **efficient**,' she said. I almost cried. Then she gave me three more tasks.",
      "6 giờ chiều chị Linh kiểm tra bài. \"Làm hiệu quả đấy.\" Tui suýt khóc vì cảm động. Rồi chị giao thêm ba việc nữa. Cảm động xỉu ngang."],
  ], [
    ["Why did Minh arrive early?", ["He wanted to be punctual.", "He had an overtime shift.", "He had to meet a client.", "He missed the bus."], "Câu đầu: \"because I am punctual\" → muốn đúng giờ."],
    ["What does Vy really want Minh to do?", ["Write the report for her", "Give the presentation", "Leave the office early", "Meet the director"], "\"you write it and I present it\" → Minh viết hộ, Vy hưởng."],
  ]),

  story(2, "Cuộc chiến với máy photo", [
    ["", "Linh asked me to copy fifty **documents** before the meeting. Easy, right?",
      "Chị Linh nhờ tui photo 50 bộ tài liệu trước cuộc họp. Dễ ợt đúng không?"],
    ["", "Wrong. The **photocopier** said 'paper jam'. Then it said 'toner low'. Then it said nothing at all. It was **out of order**.",
      "Sai bét. Máy photo báo \"kẹt giấy\". Rồi báo \"hết mực\". Rồi im luôn. Nó dỗi. Máy hỏng."],
    ["Vy", "Oh, that machine hates interns. Just call the **technician** at **extension** 205.",
      "Ôi, máy đó ghét intern lắm. Gọi kỹ thuật viên số máy lẻ 205 đi em."],
    ["Kỹ thuật viên", "I can come next Tuesday.",
      "Thứ Ba tuần sau anh qua nhé. (Cuộc họp còn 20 phút nữa anh ơiiii!)"],
    ["", "So I ran to the **storage room**, found an old printer in a **cabinet**, and printed everything one page at a time.",
      "Thế là tui phi vào kho, lôi ra con máy in cổ lỗ sĩ trong tủ, in từng trang một. Đỉnh nóc kịch trần."],
    ["Chị Linh", "Good job. By the way, I already **forwarded** you the file. You could just show it on the screen.",
      "Giỏi lắm. À mà chị gửi file cho em rồi đó. Chiếu lên màn hình là xong mà."],
    ["", "I put the fifty copies in a **folder** and quietly accepted my fate.",
      "Tui nhét 50 bộ vào bìa hồ sơ và lặng lẽ chấp nhận số phận. Ét o ét."],
  ], [
    ["What was wrong with the photocopier?", ["It was out of order.", "It needed a password.", "It was locked in a cabinet.", "It was too slow."], "Máy báo kẹt giấy, hết mực rồi tắt hẳn → out of order (hỏng)."],
    ["Why were the paper copies not necessary?", ["The file could be shown on screen.", "The meeting was canceled.", "Vy made the copies.", "The technician printed them."], "Chị Linh: \"You could just show it on the screen.\""],
  ]),

  story(3, "Lịch họp: khi sếp nói \"đang tới\"", [
    ["", "Mr. Tuan asked me to **arrange** a meeting with the Singapore team. Their **time zone** is one hour ahead.",
      "Anh Tuấn nhờ tui sắp xếp cuộc họp với team Singapore. Múi giờ bên đó nhanh hơn mình một tiếng."],
    ["", "I checked everyone's **availability**. Linh: busy. Vy: 'busy' (shopping online). Mr. Tuan: free only at 7 A.M.",
      "Tui kiểm tra lịch trống của mọi người. Chị Linh: bận. Vy: \"bận\" (săn sale). Anh Tuấn: chỉ rảnh lúc 7 giờ sáng."],
    ["", "I **booked** a room for 7 A.M. and sent the invitations. Everyone **confirmed**. I felt like a real project manager.",
      "Tui đặt phòng lúc 7 giờ, gửi lời mời. Ai cũng xác nhận. Tui thấy mình như project manager xịn sò."],
    ["Anh Tuấn", "6:55 — 'I'm **running late**. Traffic.' 7:10 — 'Can we move it to tomorrow?'",
      "6:55: \"Anh đang tới, kẹt xe.\" 7:10: \"Mai họp được không em?\" Câu \"đang tới\" kinh điển của mọi vũ trụ."],
    ["", "I had to **cancel** at the **last minute**. The Singapore team replied: 'No problem. But we are **fully booked** tomorrow.'",
      "Tui phải hủy vào phút chót. Team Singapore rep: \"Không sao. Nhưng mai bọn tôi kín lịch rồi nhé.\""],
    ["Chị Linh", "Lesson one: always book **in advance**, and always have a backup time.",
      "Bài học số một: luôn đặt lịch trước, và luôn có giờ dự phòng. Sếp tới trễ là chuyện thường ngày ở huyện."],
    ["", "The meeting finally happened the next Friday. It lasted five minutes.",
      "Cuối cùng thứ Sáu tuần sau mới họp được. Họp đúng 5 phút. Ảo ma Canada."],
  ], [
    ["Why did Minh cancel the meeting?", ["Mr. Tuan was running late.", "The room was fully booked.", "The Singapore team was sick.", "The time zone was wrong."], "Anh Tuấn nhắn \"running late\" rồi xin dời sang mai."],
    ["What advice does Linh give?", ["Book meetings in advance.", "Never meet at 7 A.M.", "Call the Singapore team first.", "Use a bigger room."], "\"always book in advance\" = luôn đặt trước."],
  ]),

  story(4, "Cuộc họp ban giám đốc về… máy pha cà phê", [
    ["", "Today was my first meeting with the **board of directors**. Mr. Park was the **chair**.",
      "Hôm nay tui được dự họp ban giám đốc lần đầu. Mr. Park chủ trì."],
    ["Mr. Park", "Our only **agenda item** today is the new office coffee machine. Let's **brainstorm**.",
      "Nội dung duy nhất hôm nay: máy pha cà phê mới cho văn phòng. Mọi người cùng động não nào."],
    ["", "For one hour, ten very important people discussed coffee. I **took notes** like my life depended on it.",
      "Suốt một tiếng, mười con người cực kỳ quan trọng bàn về cà phê. Tui ghi chép như thể đời tui phụ thuộc vào nó."],
    ["Vy", "I'd like to **point out** that I suggested this machine last year.",
      "Em xin lưu ý là năm ngoái em đã đề xuất cái máy này rồi ạ. (Nó chưa từng đề xuất gì. Diễn xuất xứng đáng Oscar.)"],
    ["Mr. Park", "Any **objections**? No? Then we have a **consensus**. We will **vote** next month.",
      "Có ai phản đối không? Không? Vậy là thống nhất. Tháng sau ta bỏ phiếu. (Thống nhất rồi bỏ phiếu chi nữa trời?)"],
    ["Chị Linh", "Minh, please **summarize** the meeting and send the **action items** by 5 P.M.",
      "Minh, tóm tắt cuộc họp và gửi danh sách việc cần làm trước 5 giờ nhé."],
    ["", "Action item number one: buy coffee. That was the whole **outcome**.",
      "Việc cần làm số một: mua cà phê. Kết quả cuộc họp chỉ có vậy. Một tiếng đồng hồ, chốt một dòng."],
  ], [
    ["What was the meeting about?", ["A new coffee machine", "A new office building", "A hiring decision", "A budget cut"], "\"Our only agenda item today is the new office coffee machine.\""],
    ["What did Linh ask Minh to do?", ["Send a summary of the meeting", "Buy coffee for everyone", "Vote for the machine", "Chair the next meeting"], "\"summarize the meeting and send the action items\"."],
  ]),

  story(5, "Đi công tác lần đầu, vali đi chơi riêng", [
    ["", "My first **business trip**! Linh and I took a **direct flight** to Da Nang.",
      "Chuyến công tác đầu đời! Tui với chị Linh bay thẳng ra Đà Nẵng."],
    ["Chị Linh", "Only a **carry-on**, okay? We travel light.",
      "Chỉ mang hành lý xách tay thôi nhé. Đi công tác phải gọn."],
    ["", "I had two suitcases. I **checked in** one of them and hoped Linh wouldn't notice.",
      "Tui mang hai vali. Ký gửi một cái và cầu trời chị Linh không để ý."],
    ["", "On board, I got an **aisle seat** next to a man who snored like a truck engine.",
      "Lên máy bay, tui ngồi ghế cạnh lối đi, kế bên một chú ngáy như động cơ xe tải."],
    ["", "When we **landed**, I waited at **baggage claim** for forty minutes. My suitcase never came.",
      "Hạ cánh xong, tui đứng chờ ở băng chuyền hành lý 40 phút. Vali không bao giờ xuất hiện."],
    ["Chị Linh", "See? Carry-on only. Now go and buy a toothbrush, and keep the receipt for your **expense report**.",
      "Thấy chưa? Đã bảo xách tay thôi. Giờ đi mua bàn chải đi, nhớ giữ hóa đơn để làm báo cáo chi phí."],
    ["", "My suitcase arrived the next morning. It had flown to Hanoi without me. It had a better trip than I did.",
      "Sáng hôm sau vali mới tới. Nó đã bay ra Hà Nội một mình. Chuyến đi của nó còn vui hơn của tui."],
  ], [
    ["Why did Minh wait at baggage claim?", ["His suitcase did not arrive.", "He lost his boarding pass.", "Linh asked him to wait.", "The flight was delayed."], "Chờ 40 phút mà \"My suitcase never came\"."],
    ["What should Minh keep for his expense report?", ["The receipt", "His boarding pass", "The suitcase tag", "His passport"], "\"keep the receipt for your expense report\"."],
  ]),

  story(6, "Bữa tối tiếp khách và chiếc thẻ định mệnh", [
    ["", "Linh and I took a client to dinner. The **server** gave us a **menu** as thick as a dictionary.",
      "Tui với chị Linh mời khách đi ăn tối. Anh phục vụ đưa cuốn thực đơn dày như từ điển."],
    ["Khách", "I'm **vegetarian**, and I have a nut **allergy**.",
      "Tôi ăn chay, và dị ứng các loại hạt. (Não tui lập tức quên sạch mọi món ăn từng biết.)"],
    ["Phục vụ", "Our **daily special** is grilled tofu with fresh herbs. No meat, no nuts.",
      "Món đặc biệt hôm nay là đậu hũ nướng rau thơm. Không thịt, không hạt. (Anh phục vụ chính là người hùng của tui.)"],
    ["", "The **portions** were small, but the **flavor** was amazing. I ordered three **desserts**. For research.",
      "Khẩu phần bé xíu nhưng hương vị đỉnh cao. Tui gọi ba món tráng miệng. Để nghiên cứu thôi nha."],
    ["Khách", "Shall we **split the bill**?",
      "Hay mình chia hóa đơn nhé?"],
    ["Chị Linh", "No, no. Our company will pay. Minh, please give him the card.",
      "Không không, công ty bên em mời. Minh, đưa thẻ cho anh phục vụ đi em."],
    ["", "I proudly handed the server my library card. He laughed for two full minutes.",
      "Tui tự tin đưa… thẻ thư viện. Anh phục vụ cười nguyên hai phút. Muốn độn thổ."],
  ], [
    ["Why was the daily special a good choice for the client?", ["It had no meat and no nuts.", "It was the cheapest dish.", "It was a dessert.", "The client ordered it before."], "Khách ăn chay và dị ứng hạt; món đặc biệt \"No meat, no nuts\"."],
    ["What did Minh do by mistake?", ["He gave the server the wrong card.", "He ordered for the client.", "He split the bill.", "He forgot the client's allergy."], "Minh đưa nhầm thẻ thư viện thay vì thẻ công ty."],
  ]),

  story(7, "Tổng kết tuần 1: biên bản drama", [
    ["", "End of week one. **According to** my notes, I made **significant** progress.",
      "Hết tuần một. Theo sổ tay của tui thì tui đã tiến bộ đáng kể. (Sổ tay do tui tự viết.)"],
    ["", "**Although** I broke a photocopier, I learned a lot. **Furthermore**, I now know where the **essential** snacks are hidden.",
      "Dù đã làm sập một máy photo, tui học được rất nhiều. Hơn nữa, giờ tui biết chỗ giấu đồ ăn vặt thiết yếu của cả phòng."],
    ["Chị Linh", "Your work is **accurate**, Minh. **Nevertheless**, you need to speak up more in meetings.",
      "Em làm chính xác đấy Minh. Tuy nhiên, em cần mạnh dạn phát biểu trong cuộc họp hơn."],
    ["", "**As a result**, I spoke up at Friday's meeting. I said 'Good morning.' It was 3 P.M.",
      "Kết quả là tui đã phát biểu ở cuộc họp thứ Sáu. Tui nói \"Chào buổi sáng\". Lúc đó là 3 giờ chiều."],
    ["Vy", "**Unless** you want more work, never volunteer. **Otherwise**, you'll be here on Saturday.",
      "Trừ khi em muốn thêm việc, đừng bao giờ xung phong. Nếu không thì thứ Bảy gặp lại nhau ở đây nhé."],
    ["", "I ignored her. **Instead of** going home, I stayed late to finish the **mandatory** training. It was **optional**. Nobody told me.",
      "Tui lơ lời Vy. Thay vì về nhà, tui ở lại hoàn thành khóa đào tạo bắt buộc. Hóa ra nó là tự chọn. Không ai nói tui biết. Toang."],
  ], [
    ["What does Linh want Minh to do?", ["Speak up more in meetings", "Work on Saturday", "Find the snacks", "Fix the photocopier"], "\"you need to speak up more in meetings\"."],
    ["What was the problem with the training Minh did?", ["It was optional, not mandatory.", "It was too long.", "Vy did it for him.", "It started at 3 P.M."], "Minh tưởng là mandatory (bắt buộc) nhưng thật ra optional (tự chọn)."],
  ]),

  story(8, "Thực tập sinh đi phỏng vấn người khác", [
    ["", "Week two. Brightline has a **job opening**, and Linh asked me to help with the **interviews**. Me. The intern.",
      "Tuần hai. Brightline đang tuyển người, và chị Linh nhờ tui phỏng vấn cùng. Tui. Một đứa thực tập sinh."],
    ["", "The first candidate sent a **resume** with a **cover letter** that began: 'Dear Sir or Madam or Whoever Reads This.'",
      "Ứng viên đầu tiên gửi CV kèm thư xin việc mở đầu bằng: \"Kính gửi Ông/Bà/Ai đó đang đọc cái này.\""],
    ["Ứng viên", "I am **fluent** in English, Korean, and Excel.",
      "Tôi thành thạo tiếng Anh, tiếng Hàn và Excel."],
    ["Chị Linh", "Excel is not a language.",
      "Excel không phải ngôn ngữ em ạ. (Ứng viên: \"Với em thì có ạ.\" Tự tin là nửa thành công, nửa còn lại là sai.)"],
    ["", "The third candidate was **enthusiastic**, **competent**, and had real **expertise**. We put her on the **shortlist** immediately.",
      "Ứng viên thứ ba nhiệt tình, có năng lực, chuyên môn thật sự. Tụi tui đưa ngay vào danh sách rút gọn."],
    ["Chị Linh", "We'll make her a **job offer**. Minh, please prepare her **onboarding** schedule.",
      "Mình sẽ gửi thư mời làm việc cho bạn ấy. Minh, chuẩn bị lịch hội nhập cho bạn ấy nhé."],
    ["", "Then I saw her job title: 'Intern Supervisor'. I had just hired my own boss.",
      "Rồi tui nhìn chức danh: \"Giám sát thực tập sinh\". Tui vừa tự tuyển sếp cho chính mình. Plot twist không ai đỡ nổi."],
  ], [
    ["Why did Linh say 'Excel is not a language'?", ["The candidate listed it as a language.", "The candidate could not use Excel.", "The job needs Korean.", "Minh made a mistake."], "Ứng viên kể Excel chung với tiếng Anh, tiếng Hàn như một ngôn ngữ."],
    ["What is the twist at the end?", ["The new hire will supervise Minh.", "The candidate declined the offer.", "Minh got a job offer.", "Linh is leaving the company."], "Chức danh \"Intern Supervisor\" → người mới sẽ giám sát Minh."],
  ]),

  story(9, "Kiện hàng mất tích ngay trong kho", [
    ["", "A client called: their **package** was **missing**. The **tracking number** said 'delivered'.",
      "Khách gọi tới: kiện hàng của họ mất tích. Mã vận đơn ghi rõ: \"đã giao\"."],
    ["", "I went to the **warehouse**. It was huge: **pallets** everywhere, two **forklifts**, and Mr. Hung, who has worked there for twenty years.",
      "Tui xuống kho. Kho to đùng: pallet khắp nơi, hai xe nâng, và chú Hùng đã làm ở đây 20 năm."],
    ["Chú Hùng", "Every package has a **label**. Show me yours.",
      "Kiện nào cũng có nhãn. Đưa chú xem nhãn của cháu nào."],
    ["Chú Hùng", "This box was never **loaded** onto the **truck**. It's still at the **loading dock**.",
      "Thùng này chưa từng được chất lên xe. Nó vẫn nằm ở bến bốc hàng kia kìa."],
    ["", "So the system said 'delivered', but the box was sitting right there, taking a nap.",
      "Vậy là hệ thống báo \"đã giao\", còn cái thùng thì nằm chình ình ở đó ngủ trưa."],
    ["", "We sent it by **express delivery** at no **shipping fee**. The client sent us a thank-you cake. It arrived **damaged**.",
      "Tụi tui gửi hỏa tốc, miễn phí vận chuyển. Khách gửi bánh cảm ơn. Bánh tới nơi thì… móp. Nghiệp quật ngược."],
  ], [
    ["Where was the missing package?", ["At the loading dock", "On the truck", "At the client's office", "In another city"], "\"It's still at the loading dock.\""],
    ["What happened to the client's cake?", ["It arrived damaged.", "It was missing.", "It went to the wrong office.", "Mr. Hung ate it."], "\"It arrived damaged.\" = tới nơi bị hỏng."],
  ]),

  story(10, "Chuyển khoản nhầm cho tiệm thú cưng", [
    ["Chị Linh", "Minh, please pay the supplier by **wire transfer**. Check the account number twice.",
      "Minh, chuyển khoản thanh toán cho nhà cung cấp nhé. Kiểm tra số tài khoản hai lần."],
    ["", "I checked it once. With great confidence.",
      "Tui kiểm tra một lần. Với sự tự tin tràn trề."],
    ["", "The next day, the supplier called: 'We haven't received your **payment**.' The **bank statement** showed the money went to a pet shop.",
      "Hôm sau nhà cung cấp gọi: \"Chúng tôi chưa nhận được tiền.\" Sao kê ngân hàng cho thấy tiền đã bay sang một tiệm thú cưng."],
    ["Giao dịch viên", "The **transaction** can be reversed, but there is a small **fee**.",
      "Giao dịch có thể hoàn lại, nhưng mất một khoản phí nhỏ."],
    ["Chị Linh", "The fee will be **deducted** from our team budget. Next time, check twice on **online banking**. I mean it.",
      "Phí đó sẽ bị trừ vào ngân sách của team. Lần sau kiểm tra hai lần trên ngân hàng trực tuyến. Chị nói thật đấy. (Ánh mắt chị nói thêm một trăm câu nữa.)"],
    ["", "The pet shop returned the money with a note: 'Thank you, but we only accept payment in cat food.'",
      "Tiệm thú cưng trả lại tiền kèm lời nhắn: \"Cảm ơn nhé, nhưng tiệm chỉ nhận thanh toán bằng pate mèo.\""],
  ], [
    ["What mistake did Minh make?", ["He sent the payment to the wrong account.", "He forgot to pay the supplier.", "He paid twice.", "He paid in cash."], "Tiền chuyển nhầm sang tiệm thú cưng → sai tài khoản."],
    ["What does the bank say about the transaction?", ["It can be reversed for a small fee.", "It cannot be reversed.", "It is free to reverse.", "It will take a year."], "\"can be reversed, but there is a small fee\"."],
  ]),

  story(11, "Đi mua quà sinh nhật sếp", [
    ["", "It was Mr. Tuan's birthday. The team asked me to buy a present at the **department store**.",
      "Sinh nhật anh Tuấn. Cả team cử tui ra trung tâm thương mại mua quà."],
    ["", "Everything was **on sale**. I found a tie with a **price tag** that said 70% off. What a **bargain**!",
      "Đồ gì cũng giảm giá. Tui tìm được cái cà vạt, nhãn giá ghi giảm 70%. Món hời của năm!"],
    ["Thu ngân", "Just so you know, this **item** has been returned four times.",
      "Nói trước cho em biết, món này đã bị trả lại bốn lần rồi đó."],
    ["", "I bought it anyway, plus a **gift card** as a backup plan.",
      "Tui vẫn mua, mua thêm một thẻ quà tặng làm phương án dự phòng."],
    ["Anh Tuấn", "A tie! I love it… wait. This is the tie I returned last month.",
      "Cà vạt! Anh thích lắm… khoan. Đây là cái cà vạt anh mới trả lại tháng trước mà."],
    ["Anh Tuấn", "Well, I guess fate wants me to have it.",
      "Thôi, chắc số phận muốn anh phải sở hữu nó. (Cái gift card được anh cảm ơn nhiệt tình hơn hẳn.)"],
  ], [
    ["Why was the tie so cheap?", ["It was on sale and had been returned many times.", "It was a gift card.", "It was damaged.", "Vy paid for half."], "Giảm 70% và \"returned four times\"."],
    ["What was surprising about the tie?", ["Mr. Tuan had returned the same tie.", "It was the wrong color.", "It was sold out.", "It was too expensive."], "\"This is the tie I returned last month.\""],
  ]),

  story(12, "Hợp đồng và điều khoản bánh donut", [
    ["", "Today I learned that nobody reads the **fine print**. Except **lawyers**. And now, me.",
      "Hôm nay tui học được rằng chẳng ai đọc mấy dòng chữ nhỏ. Trừ luật sư. Và giờ thì có thêm tui."],
    ["Chị Linh", "The **client** wants to **amend** clause 7 before they **sign**.",
      "Khách hàng muốn sửa điều khoản 7 trước khi ký."],
    ["", "Clause 7 said: 'The **vendor** must deliver within three days, or pay a **penalty**.' We are the vendor.",
      "Điều 7 ghi: \"Bên bán phải giao trong ba ngày, nếu không sẽ bị phạt.\" Bên bán là tụi tui. Toát mồ hôi hột."],
    ["Luật sư", "If we **breach** this clause, the penalty is very high. Let's change it to seven days.",
      "Nếu vi phạm điều này thì phạt rất nặng. Sửa thành bảy ngày đi."],
    ["", "The client agreed, and both sides signed. **Mutual** happiness.",
      "Khách đồng ý, hai bên cùng ký. Hạnh phúc song phương."],
    ["", "Then I read clause 12: 'The vendor must bring donuts to every meeting.' Nobody noticed. It is now **legally** binding.",
      "Rồi tui đọc tới điều 12: \"Bên bán phải mang bánh donut đến mọi cuộc họp.\" Không ai để ý. Giờ nó có hiệu lực pháp lý rồi. Ăn hành dài dài."],
  ], [
    ["Why did the lawyer want to change clause 7?", ["The penalty for late delivery was too high.", "The client did not like donuts.", "The contract had expired.", "The vendor had changed."], "\"If we breach this clause, the penalty is very high.\""],
    ["What did Minh find in clause 12?", ["A funny rule that nobody noticed", "A wrong date", "The client's signature", "A new penalty"], "Điều 12 bắt mang donut, \"Nobody noticed\"."],
  ]),

  story(13, "Khách sạn 5 sao, giấc ngủ 1 sao", [
    ["", "For a conference, the company booked us a hotel with a **swimming pool**, a **fitness center**, and **room service**.",
      "Đi hội nghị, công ty đặt cho tụi tui khách sạn có hồ bơi, phòng gym và dịch vụ phòng. Sang chảnh lần đầu trong đời."],
    ["", "At the **front desk**, the **receptionist** gave me a **key card**. It didn't work. The second one didn't work either.",
      "Ở quầy lễ tân, chị lễ tân đưa tui thẻ phòng. Không mở được. Thẻ thứ hai cũng không."],
    ["Lễ tân", "I'm so sorry for the **inconvenience**. We'll upgrade you to a **double room** with a sea **view**.",
      "Thành thật xin lỗi vì sự bất tiện. Chúng tôi sẽ nâng hạng lên phòng đôi hướng biển cho anh."],
    ["", "The view was amazing. Then my **wake-up call** came at 4 A.M. I had asked for 7.",
      "View đẹp xỉu. Rồi cuộc gọi báo thức reo lúc 4 giờ sáng. Tui đặt 7 giờ mà."],
    ["", "I asked for a **late checkout**. They said yes. Then housekeeping knocked every ten minutes.",
      "Tui xin trả phòng muộn. Họ đồng ý. Rồi nhân viên dọn phòng gõ cửa mười phút một lần."],
    ["Chị Linh", "How was your stay?",
      "Ở có ổn không em? (Tui: \"Năm sao cho cái view. Một sao cho giấc ngủ.\")"],
  ], [
    ["Why did the hotel upgrade Minh's room?", ["His key cards did not work.", "He asked for a sea view.", "He was a VIP guest.", "The pool was closed."], "Hai thẻ phòng đều hỏng nên khách sạn xin lỗi và nâng hạng."],
    ["What was wrong with the wake-up call?", ["It came three hours early.", "It never came.", "It went to another room.", "It was too quiet."], "Đặt 7 giờ, gọi lúc 4 giờ → sớm 3 tiếng."],
  ]),

  story(14, "Cú sập máy lịch sử chiều thứ Sáu", [
    ["", "Friday, 4:58 P.M. I clicked **download** on a file called 'Final_FINAL_v7'. My **laptop** froze.",
      "Thứ Sáu, 4:58 chiều. Tui bấm tải về file tên \"Final_FINAL_v7\". Laptop đơ cứng."],
    ["", "Then the screen went black, and the whole office **network** stopped working.",
      "Rồi màn hình tối thui, và cả mạng văn phòng ngừng hoạt động. Cả phòng quay sang nhìn tui."],
    ["Chị Linh", "Did you **restart** it?",
      "Em khởi động lại chưa? (Tui khởi động lại hai lần. Còn khấn thêm một lần.)"],
    ["Kỹ thuật viên", "It wasn't your fault. A **security** update made the system **crash**. But did you make a **backup**?",
      "Không phải lỗi em đâu. Bản cập nhật bảo mật làm hệ thống sập. Mà em có sao lưu không?"],
    ["", "I had a backup. On the same laptop.",
      "Tui có sao lưu. Trên chính cái laptop đó. (Kỹ thuật viên: \"Cái đó không gọi là sao lưu, gọi là bản sao em ạ.\")"],
    ["", "Luckily, the **file** was also in my **inbox** as an **attachment**. Week two: survived. Barely.",
      "May quá, file vẫn còn trong hộp thư dưới dạng tệp đính kèm. Tuần hai: sống sót. Sát nút."],
  ], [
    ["What made the system crash?", ["A security update", "Minh's download", "A broken charger", "A wrong password"], "\"A security update made the system crash.\""],
    ["Where did Minh find the file again?", ["In an e-mail attachment", "On a USB drive", "In the printer", "On Linh's laptop"], "\"in my inbox as an attachment\"."],
  ]),
];

export const storyByDay = new Map(stories.map((s) => [s.day, s]));
