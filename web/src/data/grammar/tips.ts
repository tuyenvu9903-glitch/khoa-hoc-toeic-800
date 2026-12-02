// Pattern-spotting tricks for each day's grammar lesson: "see this around the blank → pick that".
// Shown first on the lesson screen; the longer explanation stays below, folded.
// Every row has a right example (ex) and a typical wrong one (bad); the lesson's three quick checks
// are the exercise that applies the tips. A tip states a tendency as a tendency: where English has
// exceptions, the row says so instead of giving an absolute rule.
import type { GrammarTip } from "./types";

type T = [see: string, pick: string, ex: string, bad: string];
const t = (...rows: T[]): GrammarTip[] => rows.map(([see, pick, ex, bad]) => ({ see, pick, ex, bad }));

export const lessonTips: Record<number, { headline: string; tips: GrammarTip[] }> = {
  1: {
    headline: "4 đáp án cùng gốc, chỉ khác đuôi → **KHÔNG dịch**. Chỉ nhìn từ đứng ngay trước và ngay sau chỗ trống.",
    tips: t(
      ["the / a / your / their / its + ___ (sau chỗ trống chưa có danh từ nào)", "**Danh từ** (đuôi -tion, -ment, -ness, -ity, -ance)", "the **decision**, their **payment**", "the decide ✗ · their pay ✗ (pay là động từ ở đây)"],
      ["___ + danh từ (chỗ trống đứng ngay trước một danh từ)", "Thường là **tính từ** (đuôi -ive, -ful, -able, -al, -ous). Đôi khi là danh từ đứng trước danh từ: a **sales** report (Ngày 36)", "a **careful** driver, the **annual** report", "a carefully driver ✗"],
      ["is / are / was / be + ___ (rồi hết câu, hoặc + than)", "**Tính từ** nếu nói chủ ngữ thế nào; **V3** nếu chủ ngữ bị người khác tác động (bị động, Ngày 9)", "The printer is **reliable**. · The budget was **approved** on Monday.", "The printer is reliably. ✗ · The budget was approval on Monday. ✗"],
      ["Câu đã đủ ý (có người làm, việc làm, cái bị làm) mà vẫn còn chỗ trống", "**Trạng từ** (đuôi -ly)", "Read the manual **carefully**.", "Read the manual careful. ✗"],
    ),
  },
  2: {
    headline: "Cụm danh từ: **the / a / your / their + (trạng từ) + (tính từ) + DANH TỪ chính**. Tìm **danh từ chính** (đứng cuối cụm), đừng chỉ nhìn từ đứng liền sau the/a.",
    tips: t(
      ["the ___ of", "**Danh từ**", "the **opening** of the store", "the open of the store ✗"],
      ["your / their / its / Ms. Kim's + ___ (sau chỗ trống chưa có danh từ)", "**Danh từ**, kể cả khi dịch nghe giống động từ", "your **participation**", "your participate ✗"],
      ["a / the + (trạng từ) + tính từ + ___", "**Danh từ**", "a successful **launch**, the recently renovated **office**", "a successful launching of ✗ (thừa of) · the recently renovated officially ✗"],
      ["their / the + ___ + danh từ (đã có danh từ chính phía sau)", "**Tính từ** (hoặc danh từ bổ nghĩa), chưa phải danh từ chính", "their annual **financial** report", "their annual finance report (nghe được nhưng không phải dạng Part 5 cần) · their annual financially report ✗"],
      ["several / many / each / some + ___", "**Danh từ** (several/many → thêm -s)", "several **applicants**", "several applicant ✗ · several apply ✗"],
    ),
  },
  3: {
    headline: "Tìm **từ chỉ thời gian** trong câu, nó thường quyết định thì của động từ.",
    tips: t(
      ["every day / usually / always / often / each month", "**Hiện tại đơn**: V hoặc V-s", "The bus **leaves** every 20 minutes.", "The bus is leaving every 20 minutes. (chỉ dùng khi tạm thời, không phải lịch cố định)"],
      ["now / currently / at the moment / this week", "**am / is / are + V-ing**", "We **are reviewing** the files now.", "We review the files now. ✗"],
      ["since + mốc / already / yet / recently / so far / for + khoảng (việc kéo dài tới nay)", "**have / has + V3** (riêng recently cũng hay đi với quá khứ đơn: We recently **opened** a branch.)", "Sales **have increased** since May.", "Sales increased since May. ✗ (since + mốc cần hiện tại hoàn thành)"],
      ["he / she / it / the company + hiện tại đơn", "Động từ **thêm -s**", "The store **opens** at 9.", "The store open at 9. ✗"],
    ),
  },
  4: {
    headline: "Tìm **chủ ngữ chính**. Danh từ thường + of + N (the quality of…) → gạch **of + N**. Nhưng cụm **chỉ lượng + of** có quy tắc riêng, đừng gạch bừa.",
    tips: t(
      ["The quality / cost / list + of + N + ___", "Chia theo danh từ **trước of**", "The quality of the products **has** improved.", "The quality of the products have improved. ✗"],
      ["A number of + N số nhiều + ___", "**Số nhiều**: are / have / V", "A number of customers **have** complained.", "A number of customers has complained. ✗"],
      ["The number of / One of + N số nhiều + ___", "**Số ít**: is / has / V-s", "One of the printers **is** broken.", "One of the printers are broken. ✗"],
      ["Each / Either / Neither of + N số nhiều + ___", "Thông thường **số ít**", "Each of the rooms **has** a TV.", "Each of the rooms have a TV. ✗ (văn viết)"],
      ["Most / Some / All / Half / The majority of + N + ___", "Chia theo **danh từ sau of**", "Most of the employees **are**… · Most of the money **is**…", "Most of the money are… ✗"],
      ["Chủ ngữ + that/who … + ___", "Bỏ cả đoạn that/who…, chia theo chủ ngữ chính", "The report that they wrote **is** long.", "The report that they wrote are long. ✗"],
    ),
  },
  5: {
    headline: "Giờ → **at**. Ngày, thứ → **on**. Tháng, năm, mùa → **in**.",
    tips: t(
      ["giờ: 9 A.M., noon, midnight", "**at**", "**at** 10 A.M.", "in 10 A.M. ✗"],
      ["thứ, ngày: Monday, May 5, Friday morning", "**on**", "**on** May 5", "in May 5 ✗"],
      ["tháng, năm, mùa, buổi: June, 2025, summer, the morning", "**in**", "**in** 2025", "on 2025 ✗"],
      ["tầng; tên đường không có số nhà: the 3rd floor, Main Street", "**on**", "**on** the fifth floor · **on** Main Street", "in the fifth floor ✗ · có số nhà thì dùng at: at 25 Main Street"],
      ["một điểm cụ thể: the front desk, the airport, the station", "**at**", "**at** the front desk", "on the front desk ✗ (trừ khi nói đồ vật nằm trên mặt quầy)"],
      ["next / last / this / every + thời gian", "**Không** dùng giới từ", "next Monday", "on next Monday ✗"],
    ),
  },
  6: {
    headline: "Nhìn **SAU** chỗ trống: có động từ chia (was, is, will…) → **liên từ**. Chỉ có cụm danh từ → **giới từ**.",
    tips: t(
      ["___ + người/vật + động từ (the train was late)", "**Liên từ**: although, because, while, when, if", "**Although** the train was late, …", "Despite the train was late, … ✗"],
      ["___ + cụm danh từ (heavy snow, the meeting)", "**Giới từ**: despite, because of, due to, during", "**because of** heavy snow", "because heavy snow ✗"],
      ["Nghĩa \"mặc dù\"", "although + câu / **despite** + danh từ", "**Despite** the rain, …", "Although the rain, … ✗"],
      ["Nghĩa \"trong khi\"", "while + câu / **during** + danh từ", "**during** the presentation", "while the presentation ✗"],
    ),
  },
  7: {
    headline: "Chỗ trống đứng **trước danh từ** (trừ danh từ ghép), hoặc **sau be / remain / become / seem** → tính từ.",
    tips: t(
      ["remain / become / seem / stay / look + ___", "**Tính từ** (không phải -ly)", "Prices remained **stable**.", "Prices remained stably. ✗"],
      ["very / highly / extremely + ___ + danh từ", "**Tính từ**", "a highly **effective** speech", "a highly effectively speech ✗"],
      ["make / keep / find + cái gì đó + ___", "**Tính từ** (mô tả trạng thái của cái đó)", "keep the room **clean**", "keep the room cleanly ✗"],
      ["more / most + ___ (+ than)", "**Tính từ** (hoặc trạng từ nếu bổ nghĩa động từ)", "more **attractive** than before", "more attraction than before ✗"],
    ),
  },
  8: {
    headline: "Thuộc **2 nhóm động từ hay gặp**: nhóm đi với V-ing và nhóm đi với to V.",
    tips: t(
      ["avoid, consider, enjoy, finish, mind, suggest, postpone, keep + ___", "**V-ing**", "avoid **parking** here", "avoid to park here ✗"],
      ["agree, decide, plan, hope, expect, want, offer, refuse, promise, need + ___", "**to V**", "decided **to postpone**", "decided postponing ✗"],
      ["suggest / recommend + ___ (chưa có tân ngữ)", "**V-ing** (không dùng suggest to V; recommend + người + to V vẫn có)", "suggested **moving** the meeting", "suggested to move the meeting ✗"],
      ["Không nhớ? Động từ nói về ý định, kế hoạch, lời hứa cho tương lai", "Thường là **to V**", "plan **to open** a store", "plan opening a store ✗"],
    ),
  },
  9: {
    headline: "Sau chỗ trống **không có tân ngữ**, hoặc có **by + người** → thường là bị động: **be + V3** (với động từ cần tân ngữ).",
    tips: t(
      ["___ + by + người / công ty", "**be + V3**", "was **built** by a local company", "built by a local company ✗ (thiếu be khi đây là động từ chính)"],
      ["Chủ ngữ là vật + động từ cần tân ngữ (serve, send, approve…)", "**be + V3**", "Lunch **is served** at noon.", "Lunch serves at noon. ✗ · nhưng: The package arrived. ✓ (arrive không có bị động)"],
      ["___ + danh từ ngay phía sau (có tân ngữ)", "**Chủ động**", "The team **completed** the project.", "The team was completed the project. ✗"],
      ["been / being + ___ (sau đó không có tân ngữ)", "**V3** (đuôi -ed hoặc cột 3)", "has been **approved**", "has been approving ✗ · lưu ý: is reviewing the files ✓ là chủ động tiếp diễn"],
    ),
  },
  10: {
    headline: "ago / yesterday / last → **quá khứ đơn**. since / yet / already (và for khi việc còn kéo dài tới nay) → **have + V3**. next / tomorrow → **will**.",
    tips: t(
      ["ago / yesterday / last week / in 2020", "**Quá khứ đơn** (V2, đuôi -ed)", "He **joined** us two years ago.", "He has joined us two years ago. ✗"],
      ["yet / already / recently / since / so far", "**have / has + V3** (riêng recently cũng hay đi với quá khứ đơn: We recently **opened** a branch.)", "The order **has** not **arrived** yet.", "The order did not arrive yet. (Anh–Mỹ nói được, nhưng TOEIC chọn has not arrived)"],
      ["next / tomorrow / soon / later this month", "**will + V**", "The policy **will take** effect next week.", "The policy took effect next week. ✗"],
      ["Câu phủ định có have/has, chỗ trống ở cuối câu", "Thường là **yet**", "hasn't arrived **yet**", "hasn't arrived already ✗"],
    ),
  },
  11: {
    headline: "Câu **đủ ý rồi** mà vẫn còn chỗ trống, 4 đáp án cùng gốc → thường là **trạng từ** (đa số có đuôi -ly).",
    tips: t(
      ["have / has + ___ + V3", "**Trạng từ**", "has **recently** expanded", "has recent expanded ✗"],
      ["is / was / be + ___ + V3 hoặc V-ing", "**Trạng từ**", "was **carefully** checked", "was careful checked ✗"],
      ["___ + dấu phẩy, ở đầu câu", "**Trạng từ**", "**Unfortunately**, the event…", "Unfortunate, the event… ✗"],
      ["___ + tính từ (chỗ trống nói tính từ đó tới mức nào)", "Thường là **trạng từ**. Nếu sau tính từ còn danh từ, chỗ trống có thể là một tính từ nữa (Ngày 2: their annual **financial** report)", "**extremely** busy", "extreme busy ✗"],
      ["động từ hành động + tân ngữ + ___ (nói việc làm thế nào)", "**Trạng từ**; nhưng make / keep / find + O + ___ thì cần **tính từ** (Ngày 7)", "answered the question **clearly**", "answered the question clear ✗"],
    ),
  },
  12: {
    headline: "Giới từ đi theo **cụm cố định**: thấy nửa cụm là điền được nửa còn lại.",
    tips: t(
      ["___ behalf of", "**on**", "**on** behalf of the team", "in behalf of ✗ (TOEIC dùng on behalf of)"],
      ["___ charge of", "**in**", "**in** charge of hiring", "on charge of ✗"],
      ["responsible ___", "**for**", "responsible **for** training", "responsible of training ✗"],
      ["___ construction / ___ review", "**under**", "**under** construction", "in construction ✗"],
      ["___ schedule (sớm hơn kế hoạch)", "**ahead of**", "**ahead of** schedule", "before of schedule ✗"],
      ["in addition ___ / in response ___", "**to**", "in addition **to** the fee", "in addition of the fee ✗"],
    ),
  },
  13: {
    headline: "Each / every / **the** number of → động từ **số ít**. **A** number of → động từ **số nhiều**. Danh từ không đếm được → **số ít**.",
    tips: t(
      ["Each / Every + danh từ", "Danh từ số ít + **is / has / V-s**", "Every employee **has** a badge.", "Every employees have a badge. ✗"],
      ["Each / Either / Neither of the + danh từ số nhiều", "Thông thường **is / has / V-s**", "Each of the rooms **has** a TV.", "Each of the room has a TV. ✗ (sau of cần số nhiều)"],
      ["A number of + danh từ số nhiều", "**are / have / V**", "A number of customers **have** complained.", "A number of customer has complained. ✗"],
      ["The number of + danh từ số nhiều", "**is / has / V-s**", "The number of visitors **has** doubled.", "The number of visitors have doubled. ✗"],
      ["information, equipment, furniture, advice, luggage", "**Không thêm -s**, động từ số ít", "The equipment **is** new.", "The equipments are new. ✗"],
    ),
  },
  14: {
    headline: "Thấy **nửa đầu** của cặp → tìm **nửa sau** cho đúng đôi. Nhận ra cặp giúp loại nhanh các liên từ sai đôi mà không cần dịch cả câu; rồi kiểm tra hai vế **cùng dạng** (song song).",
    tips: t(
      ["both … ___", "**and**", "both cheap **and** fast", "both cheap or fast ✗"],
      ["either … ___", "**or**", "either online **or** in person", "either online nor in person ✗"],
      ["neither … ___", "**nor**", "neither the manager **nor** her assistant", "neither the manager or her assistant ✗ (văn viết)"],
      ["not only … ___", "**but (also)**", "not only clean **but also** affordable", "not only clean and also affordable ✗"],
      ["whether … ___", "**or**", "whether you stay **or** leave", "whether you stay and leave ✗"],
      ["Cặp đã đúng, chỗ trống ở vế sau", "Cùng dạng với vế trước (adj – adj, adv – adv, V-ing – V-ing)", "both quickly and **accurately**", "both quickly and accurate ✗"],
    ),
  },
  15: {
    headline: "Trong mệnh đề chỉ **thời gian / điều kiện** (when = khi, before, after, as soon as, until, once, if = nếu) → dùng **HIỆN TẠI**, kể cả khi nói về tương lai.",
    tips: t(
      ["as soon as / when / before / after / until + người/vật + ___", "**Hiện tại**: V, V-s hoặc is + V3", "as soon as the order **arrives**", "as soon as the order will arrive ✗"],
      ["if + người/vật + ___ (điều kiện có thể xảy ra)", "**Hiện tại**", "If the weather **is** good, …", "If the weather will be good, … ✗"],
      ["Vế còn lại của câu (không có when/if)", "Thường là **will + V** (hoặc câu mệnh lệnh: please return…)", "we **will call** you", "we call you (khi nói lời hứa cho tương lai, will tự nhiên hơn)"],
      ["Đáp án \"will + V\" ngay sau when / as soon as / before / if (nghĩa \"khi\", \"nếu\")", "Thường là **bẫy**: dùng hiện tại. Ngoại lệ: when/if mở mệnh đề danh từ (biết/hỏi \"khi nào\", \"liệu có\")", "I wonder if it **will** rain ✓", "as soon as it will arrive ✗"],
    ),
  },
  16: {
    headline: "Hai đáp án đều là danh từ? Hỏi: chỗ trống cần **NGƯỜI** hay **VIỆC**?",
    tips: t(
      ["hire / contact / an experienced + ___", "Thường là **người**: đuôi -er, -or, -ant, -ee, -ist", "hire an **accountant**", "hire an accounting ✗"],
      ["submit / review / approve / fill out + ___", "**Việc, giấy tờ**: đuôi -tion, -ment, -ance", "submit an **application**", "submit an applicant ✗"],
      ["___ + was/is… (nói chung về việc tham gia, sự giám sát)", "**Danh từ chỉ việc**", "**Attendance** was high.", "Attendee was high. ✗"],
      ["each / every + ___ + will receive / must sign… (ai đó nhận, làm)", "Thường là **người**", "Each **participant** will receive a badge.", "Each participation will receive a badge. ✗"],
    ),
  },
  17: {
    headline: "Sau giới từ (for, of, in, by, about, before, after, without) → **V-ing**. Nhớ: look forward to / be committed to + **V-ing**.",
    tips: t(
      ["for / of / about / by / without + ___", "**V-ing**", "thank you for **attending**", "thank you for attend ✗"],
      ["before / after + ___ (không có chủ ngữ phía sau)", "**V-ing**", "before **leaving** the office", "before leave the office ✗"],
      ["look forward to / be committed to / be used to / be dedicated to + ___", "**V-ing** (to ở đây là giới từ)", "look forward to **meeting** you", "look forward to meet you ✗"],
      ["Không chắc \"to\" là gì? Thử đặt một danh từ vào sau to", "Đặt được → to là giới từ → **V-ing**", "committed to the plan → committed to **reducing**", "committed to reduce ✗"],
    ),
  },
  18: {
    headline: "Bị động thường là **be + V3** (còn có *get + V3*, ít gặp hơn). Chỉ cần chia **be** theo dấu hiệu thời gian.",
    tips: t(
      ["now / currently / at the moment + bị động", "**is / are being + V3**", "is **being repaired**", "is repairing (chủ động: cái thang máy tự sửa) ✗"],
      ["have / has / had + ___ + V3", "**been**", "has **been** shipped", "has be shipped ✗"],
      ["will / can / must / should + ___ + V3", "**be**", "will **be** sent", "will been sent ✗"],
      ["yesterday / last week + bị động", "**was / were + V3**", "were **delivered** yesterday", "are delivered yesterday ✗"],
    ),
  },
  19: {
    headline: "Việc làm **một lần** (nộp, xong, đến) → **by**. Việc **kéo dài** (mở cửa, ở lại, chờ) → **until**.",
    tips: t(
      ["submit / finish / arrive / complete + ___ + mốc", "**by**", "submit **by** Friday", "submit until Friday ✗"],
      ["stay / remain / wait / be closed + ___ + mốc", "**until**", "closed **until** Monday", "closed by Monday ✗ (nghĩa khác: đóng cửa trước thứ Hai)"],
      ["___ + khoảng thời gian, việc kéo dài suốt khoảng đó (worked … three years)", "**for**", "**for** ten years", "since ten years ✗"],
      ["___ + mốc bắt đầu (2020, January, last year)", "**since**", "**since** 2020", "for 2020 ✗"],
      ["___ + 24 hours / five days (trong vòng)", "**within**", "**within** 24 hours", "during 24 hours (nghĩa \"suốt\", không phải \"trong vòng\")"],
      ["___ + sự kiện (the meeting, the flight)", "**during**", "**during** the meeting", "while the meeting ✗"],
    ),
  },
  20: {
    headline: "**A and B** (nối bằng and) → thường số nhiều, trừ khi đi sau each / every. **or / nor** → chia theo danh từ **gần nhất**. **as well as / along with** → chia theo danh từ **đầu**.",
    tips: t(
      ["A and B + ___", "Thường là **số nhiều**: are / have / V (trừ khi A and B là một người, một thứ: The CEO and founder **is**…)", "The report and the budget **are** ready.", "The report and the budget is ready. ✗"],
      ["Either A or B / Neither A nor B + ___", "Chia theo **B**", "Neither the staff nor the manager **was** told.", "Neither the staff nor the manager were told. ✗ (văn viết)"],
      ["A, as well as / along with / together with B, + ___", "Chia theo **A**", "The CEO, along with two directors, **is** here.", "The CEO, along with two directors, are here. ✗"],
      ["Each / Every + A and B", "**Số ít**", "Every desk and chair **is** new.", "Every desk and chair are new. ✗"],
    ),
  },
  21: {
    headline: "**By the time + quá khứ** → vế chính thường là **had + V3** (việc đã xong trước). Với **before / after**, quá khứ đơn cũng thường đúng vì từ nối đã cho biết thứ tự.",
    tips: t(
      ["By the time + người + V2, ___", "**had + V3**", "By the time we arrived, the meeting **had started**.", "By the time we arrived, the meeting has started. ✗"],
      ["___ before + người + V2 (nhấn mạnh việc xong trước)", "**had + V3** (hoặc quá khứ đơn)", "She **had left** before I arrived.", "She has left before I arrived. ✗"],
      ["had + already + ___", "**V3**", "had already **left**", "had already leave ✗"],
      ["By the time + hiện tại / by + mốc tương lai", "**will have + V3** (không phải had)", "By next week, we **will have finished**.", "By next week, we had finished. ✗"],
    ),
  },
  22: {
    headline: "Có **dấu chấm phẩy (;)** hoặc dấu chấm trước chỗ trống, **dấu phẩy** sau → cần **trạng từ nối**.",
    tips: t(
      ["; ___ , (ý trái ngược)", "**however / nevertheless**", "; **however**, …", "; although, … ✗"],
      ["; ___ , (kết quả)", "**therefore / as a result / consequently**", "; **therefore**, …", "; because, … ✗"],
      ["; ___ , (thêm ý)", "**moreover / in addition / furthermore**", ". **In addition**, …", ". In addition to, … ✗"],
      ["Hãy làm X. ___ , (nếu không thì)", "**otherwise**", "Please confirm. **Otherwise**, …", "Please confirm. Unless, … ✗"],
      ["___ + câu, + câu (nối 2 vế trong một câu, không có ;)", "**Liên từ** (although, because…), không phải however", "**Although** it rained, …", "However it rained, the event… ✗"],
    ),
  },
  23: {
    headline: "Sau chỗ trống **CÓ danh từ** (cái bị làm) → **chủ động**. **KHÔNG có danh từ** → thường là **bị động**, trừ **nội động từ** (arrive, occur, rise…) chỉ có dạng chủ động.",
    tips: t(
      ["___ + the / a + danh từ", "**Chủ động**", "The team **launched** a campaign.", "The team was launched a campaign. ✗"],
      ["___ + by / giới từ / trạng từ / dấu chấm", "**Bị động**: be + V3 (với động từ cần tân ngữ)", "The rules **were explained** on Monday.", "The rules explained on Monday. ✗"],
      ["Chủ ngữ là vật (report, rule, order…) + ___ + by / giới từ / hết câu", "**Bị động** nếu động từ cần tân ngữ (ship, send, approve); **chủ động** nếu là nội động từ (arrive, rise, begin)", "The order **was shipped**. · The shipment **arrived**.", "The shipment was arrived. ✗"],
      ["Chủ ngữ là người + ___ + danh từ", "**Chủ động**", "Ms. Kim **updated** the schedule.", "Ms. Kim was updated the schedule. ✗"],
    ),
  },
  24: {
    headline: "Người **CẢM THẤY** → **-ed**. Vật/việc (hoặc người) **GÂY RA** cảm giác → **-ing**.",
    tips: t(
      ["___ + người (customers, staff, applicants), nói cảm giác/trạng thái của họ", "**-ed**: interested, satisfied, qualified, experienced", "**interested** applicants", "interesting applicants (= ứng viên thú vị, sai ý \"quan tâm\")"],
      ["___ + vật/việc (results, news, trip)", "**-ing**: interesting, disappointing, exciting", "**disappointing** results", "disappointed results ✗"],
      ["___ + file / document (được gửi kèm, được sửa)", "**-ed**: attached, enclosed, revised", "the **attached** file", "the attaching file ✗"],
      ["___ + demand / prices (đang tăng)", "Thường là **-ing**: increasing, rising, growing (increased demand cũng đúng: nhu cầu đã tăng)", "**rising** prices", "risen prices ✗"],
    ),
  },
  25: {
    headline: "allow / ask / encourage + người + **TO V**. Nhưng let / make / have + người + **V** (không có to).",
    tips: t(
      ["allow / ask / encourage / require / remind / invite + người + ___", "**to V**", "allow staff **to work** from home", "allow staff working from home ✗"],
      ["be asked / be required / be reminded + ___", "**to V**", "Guests are reminded **to leave** their keys.", "Guests are reminded leaving their keys. ✗"],
      ["let / make / have + người + ___", "**V nguyên mẫu** (không to)", "Please let us **know**.", "Please let us to know. ✗"],
      ["help + người + ___", "**V** hoặc **to V** đều đúng", "help you **find** a seat", "help you finding a seat ✗"],
    ),
  },
  26: {
    headline: "Hình dung đường đi: băng qua → **across**, dọc theo → **along**, xuyên qua → **through**, khắp → **throughout**.",
    tips: t(
      ["___ the street / the river (ở bên kia)", "**across**", "a bank **across** the street", "a bank along the street (= dọc phố, khác nghĩa)"],
      ["___ the river / the road (dọc theo)", "**along**", "trees **along** the river", "trees across the river ✗"],
      ["___ the building / the year (khắp, suốt)", "**throughout**", "Wi-Fi **throughout** the hotel", "Wi-Fi throughout of the hotel ✗"],
      ["___ walking distance / 5 kilometers", "**within**", "**within** walking distance", "in walking distance ✗"],
      ["___ A and B (hai thứ) / ___ the staff (nhiều người)", "**between** / **among**", "**between** the bank and the café", "among the bank and the café ✗"],
    ),
  },
  27: {
    headline: "Trước danh từ → **my / its / their…**. Không có danh từ phía sau → **mine / yours / theirs…**. Tự mình → **-self**.",
    tips: t(
      ["___ + danh từ", "**Tính từ sở hữu**: my, your, his, her, its, our, their", "**its** results", "it's results ✗ (it's = it is)"],
      ["___ (đứng một mình, không có danh từ sau)", "**mine, yours, his, hers, ours, theirs**", "You may borrow **mine**.", "You may borrow my. ✗"],
      ["động từ / giới từ + ___", "**Tân ngữ**: me, him, her, us, them", "send it to **them**", "send it to they ✗"],
      ["by + ___ / tự làm cho chính mình", "**-self / -selves**", "by **herself**", "by her ✗ (nghĩa \"bởi cô ấy\", không phải \"một mình\")"],
      ["___ + động từ (đứng đầu câu)", "**Chủ ngữ**: I, he, she, we, they", "**They** agreed.", "Them agreed. ✗"],
    ),
  },
  28: {
    headline: "Người → **who** (hoặc that). Vật → **which** (hoặc that). Sau chỗ trống là **danh từ không có the / a** (thuộc về người, vật đứng trước) rồi tới động từ → **whose**.",
    tips: t(
      ["người + ___ + động từ", "**who**", "the woman **who** called", "the woman which called ✗"],
      ["vật + ___ + động từ", "**which / that**", "the printer **which** broke", "the printer who broke ✗"],
      ["___ + danh từ + động từ (của ai đó)", "**whose**", "the client **whose** order was late", "the client who order was late ✗"],
      ["dấu phẩy + ___", "**which / who** (không dùng that sau dấu phẩy)", "The car, **which** is new, …", "The car, that is new, … ✗"],
      ["người + ___ + người khác + động từ", "**whom / who / that**", "the candidate **whom** we met", "the candidate whose we met ✗"],
    ),
  },
};
