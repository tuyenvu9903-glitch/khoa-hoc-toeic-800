// Pattern-spotting tricks for each day's grammar lesson: "see this around the blank → pick that".
// Shown first on the lesson screen; the longer explanation stays below, folded.
import type { GrammarTip } from "./types";

type T = [see: string, pick: string, ex?: string];
const t = (...rows: T[]): GrammarTip[] => rows.map(([see, pick, ex]) => ({ see, pick, ex }));

export const lessonTips: Record<number, { headline: string; tips: GrammarTip[] }> = {
  1: {
    headline: "4 đáp án cùng gốc, chỉ khác đuôi → **KHÔNG dịch**. Chỉ nhìn từ đứng ngay trước và ngay sau chỗ trống.",
    tips: t(
      ["the / a / your / their / its + ___ (sau chỗ trống chưa có danh từ nào)", "**Danh từ** (đuôi -tion, -ment, -ness, -ity, -ance)", "the **decision**, their **payment**"],
      ["___ + danh từ (chỗ trống đứng ngay trước một danh từ)", "**Tính từ** (đuôi -ive, -ful, -able, -al, -ous)", "a **careful** driver, the **annual** report"],
      ["is / are / was / be + ___ (rồi hết câu, hoặc + than)", "**Tính từ**", "The printer is **reliable**."],
      ["Câu đã đủ ý (có người làm, việc làm, cái bị làm) mà vẫn còn chỗ trống", "**Trạng từ** (đuôi -ly)", "Read the manual **carefully**."],
    ),
  },
  2: {
    headline: "Cụm danh từ: **the / a / your / their + (trạng từ) + (tính từ) + DANH TỪ chính**. Tìm **danh từ chính** (đứng cuối cụm), đừng chỉ nhìn từ đứng liền sau the/a.",
    tips: t(
      ["the ___ of", "**Danh từ**", "the **opening** of the store"],
      ["your / their / its / Ms. Kim's + ___ (sau chỗ trống chưa có danh từ)", "**Danh từ**, kể cả khi dịch nghe giống động từ", "your **participation**"],
      ["a / the + (trạng từ) + tính từ + ___", "**Danh từ**", "a successful **launch**, the recently renovated **office**"],
      ["their / the + ___ + danh từ (đã có danh từ chính phía sau)", "**Tính từ** (hoặc danh từ bổ nghĩa), chưa phải danh từ chính", "their annual **financial** report"],
      ["several / many / each / some + ___", "**Danh từ** (several/many → thêm -s)", "several **applicants**"],
    ),
  },
  3: {
    headline: "Tìm **từ chỉ thời gian** trong câu, nó quyết định thì của động từ.",
    tips: t(
      ["every day / usually / always / often / each month", "**Hiện tại đơn**: V hoặc V-s", "The bus **leaves** every 20 minutes."],
      ["now / currently / at the moment / this week", "**am / is / are + V-ing**", "We **are reviewing** the files now."],
      ["since + mốc / for + khoảng / already / yet / recently / so far", "**have / has + V3**", "Sales **have increased** since May."],
      ["he / she / it / the company + hiện tại đơn", "Động từ **thêm -s**", "The store **opens** at 9."],
    ),
  },
  4: {
    headline: "Tìm **chủ ngữ chính**. Danh từ thường + of + N (the quality of…) → gạch **of + N**. Nhưng cụm **chỉ lượng + of** có quy tắc riêng, đừng gạch bừa.",
    tips: t(
      ["The quality / cost / list + of + N + ___", "Chia theo danh từ **trước of**", "The quality of the products **has** improved."],
      ["A number of + N số nhiều + ___", "**Số nhiều**: are / have / V", "A number of customers **have** complained."],
      ["The number of / One of + N số nhiều + ___", "**Số ít**: is / has / V-s", "One of the printers **is** broken."],
      ["Each / Either / Neither of + N số nhiều + ___", "Thông thường **số ít**", "Each of the rooms **has** a TV."],
      ["Most / Some / All / Half / The majority of + N + ___", "Chia theo **danh từ sau of**", "Most of the employees **are**… · Most of the money **is**…"],
      ["Chủ ngữ + that/who … + ___", "Bỏ cả đoạn that/who…, chia theo chủ ngữ chính", "The report that they wrote **is** long."],
    ),
  },
  5: {
    headline: "Giờ → **at**. Ngày, thứ → **on**. Tháng, năm, mùa → **in**.",
    tips: t(
      ["giờ: 9 A.M., noon, midnight", "**at**", "**at** 10 A.M."],
      ["thứ, ngày: Monday, May 5, Friday morning", "**on**", "**on** May 5"],
      ["tháng, năm, mùa, buổi: June, 2025, summer, the morning", "**in**", "**in** 2025"],
      ["tầng, đường: the 3rd floor, Main Street", "**on**", "**on** the fifth floor"],
      ["một điểm cụ thể: the front desk, the airport, the station", "**at**", "**at** the front desk"],
      ["next / last / this / every + thời gian", "**Không** dùng giới từ", "next Monday"],
    ),
  },
  6: {
    headline: "Nhìn **SAU** chỗ trống: có động từ chia (was, is, will…) → **liên từ**. Chỉ có cụm danh từ → **giới từ**.",
    tips: t(
      ["___ + người/vật + động từ (the train was late)", "**Liên từ**: although, because, while, when, if", "**Although** the train was late, …"],
      ["___ + cụm danh từ (heavy snow, the meeting)", "**Giới từ**: despite, because of, due to, during", "**because of** heavy snow"],
      ["Nghĩa \"mặc dù\"", "although + câu / **despite** + danh từ", "**Despite** the rain, …"],
      ["Nghĩa \"trong khi\"", "while + câu / **during** + danh từ", "**during** the presentation"],
    ),
  },
  7: {
    headline: "Chỗ trống đứng **trước danh từ**, hoặc **sau be / remain / become / seem** → tính từ.",
    tips: t(
      ["remain / become / seem / stay / look + ___", "**Tính từ** (không phải -ly)", "Prices remained **stable**."],
      ["very / highly / extremely + ___ + danh từ", "**Tính từ**", "a highly **effective** speech"],
      ["make / keep / find + cái gì đó + ___", "**Tính từ**", "keep the room **clean**"],
      ["more / most + ___ (+ than)", "**Tính từ**", "more **attractive** than before"],
    ),
  },
  8: {
    headline: "Chỉ cần thuộc **2 nhóm động từ**: nhóm đi với V-ing và nhóm đi với to V.",
    tips: t(
      ["avoid, consider, enjoy, finish, mind, suggest, recommend, postpone, keep + ___", "**V-ing**", "avoid **parking** here"],
      ["agree, decide, plan, hope, expect, want, offer, refuse, promise, need + ___", "**to V**", "decided **to postpone**"],
      ["suggest / recommend + ___ (chưa có tân ngữ)", "**V-ing** (không dùng suggest to V; recommend + người + to V vẫn có)", "suggested **moving** the meeting"],
      ["Không nhớ? Động từ nói về ý định, kế hoạch, lời hứa cho tương lai", "Thường là **to V**", "plan **to open** a store"],
    ),
  },
  9: {
    headline: "Sau chỗ trống **không có tân ngữ**, hoặc có **by + người** → bị động: **be + V3**.",
    tips: t(
      ["___ + by + người / công ty", "**be + V3**", "was **built** by a local company"],
      ["Chủ ngữ là vật không tự làm được (report, package, lunch…)", "**be + V3**", "Lunch **is served** at noon."],
      ["___ + danh từ ngay phía sau (có tân ngữ)", "**Chủ động**", "The team **completed** the project."],
      ["is / was / been / being + ___", "**V3** (đuôi -ed hoặc cột 3)", "has been **approved**"],
    ),
  },
  10: {
    headline: "ago / yesterday / last → **quá khứ**. since / for / yet / already → **have + V3**. next / tomorrow → **will**.",
    tips: t(
      ["ago / yesterday / last week / in 2020", "**Quá khứ đơn** (V2, đuôi -ed)", "He **joined** us two years ago."],
      ["yet / already / recently / since / for / so far", "**have / has + V3**", "The order **has** not **arrived** yet."],
      ["next / tomorrow / soon / later this month", "**will + V**", "The policy **will take** effect next week."],
      ["Câu phủ định có have/has, chỗ trống ở cuối câu", "**yet**", "hasn't arrived **yet**"],
    ),
  },
  11: {
    headline: "Câu **đủ ý rồi** mà vẫn còn chỗ trống → gần như chắc chắn là **trạng từ -ly**.",
    tips: t(
      ["have / has + ___ + V3", "**Trạng từ**", "has **recently** expanded"],
      ["is / was / be + ___ + V3 hoặc V-ing", "**Trạng từ**", "was **carefully** checked"],
      ["___ + dấu phẩy, ở đầu câu", "**Trạng từ**", "**Unfortunately**, the event…"],
      ["___ + tính từ", "**Trạng từ**", "**extremely** busy"],
      ["động từ + cái gì đó + ___ (cuối câu)", "**Trạng từ**", "answered the question **clearly**"],
    ),
  },
  12: {
    headline: "Giới từ đi theo **cụm cố định**: thấy nửa cụm là điền được nửa còn lại.",
    tips: t(
      ["___ behalf of", "**on**", "**on** behalf of the team"],
      ["___ charge of", "**in**", "**in** charge of hiring"],
      ["responsible ___", "**for**", "responsible **for** training"],
      ["___ construction / ___ review", "**under**", "**under** construction"],
      ["___ schedule (sớm hơn kế hoạch)", "**ahead of**", "**ahead of** schedule"],
      ["in addition ___ / in response ___", "**to**", "in addition **to** the fee"],
    ),
  },
  13: {
    headline: "Each / every / **the** number of → động từ **số ít**. **A** number of → động từ **số nhiều**. Danh từ không đếm được → **số ít**.",
    tips: t(
      ["Each / Every + danh từ", "Danh từ số ít + **is / has / V-s**", "Every employee **has** a badge."],
      ["Each / Either / Neither of the + danh từ số nhiều", "Thông thường **is / has / V-s**", "Each of the rooms **has** a TV."],
      ["A number of + danh từ số nhiều", "**are / have / V**", "A number of customers **have** complained."],
      ["The number of + danh từ số nhiều", "**is / has / V-s**", "The number of visitors **has** doubled."],
      ["information, equipment, furniture, advice, luggage", "**Không thêm -s**, động từ số ít", "The equipment **is** new."],
    ),
  },
  14: {
    headline: "Thấy **nửa đầu** của cặp → tìm **nửa sau** cho đúng đôi. Nhận ra cặp giúp loại nhanh các liên từ sai đôi mà không cần dịch cả câu; rồi kiểm tra hai vế **cùng dạng** (song song).",
    tips: t(
      ["both … ___", "**and**", "both cheap **and** fast"],
      ["either … ___", "**or**", "either online **or** in person"],
      ["neither … ___", "**nor**", "neither the manager **nor** her assistant"],
      ["not only … ___", "**but (also)**", "not only clean **but also** affordable"],
      ["whether … ___", "**or**", "whether you stay **or** leave"],
      ["Cặp đã đúng, chỗ trống ở vế sau", "Cùng dạng với vế trước (adj – adj, adv – adv, V-ing – V-ing)", "both quickly and **accurately** (không phải accurate)"],
    ),
  },
  15: {
    headline: "Trong mệnh đề chỉ **thời gian / điều kiện** (when = khi, before, after, as soon as, until, once, if = nếu) → dùng **HIỆN TẠI**, kể cả khi nói về tương lai.",
    tips: t(
      ["as soon as / when / before / after / until + người/vật + ___", "**Hiện tại**: V, V-s hoặc is + V3", "as soon as the order **arrives**"],
      ["if + người/vật + ___ (điều kiện có thể xảy ra)", "**Hiện tại**", "If the weather **is** good, …"],
      ["Vế còn lại của câu (không có when/if)", "**will + V**", "we **will call** you"],
      ["Đáp án \"will + V\" ngay sau when / as soon as / before / if (nghĩa \"khi\", \"nếu\")", "Thường là **bẫy**: dùng hiện tại. Ngoại lệ: when/if mở mệnh đề danh từ (biết/hỏi \"khi nào\", \"liệu có\")", "as soon as it will arrive ✗ · nhưng: I wonder if it **will** rain ✓"],
    ),
  },
  16: {
    headline: "Hai đáp án đều là danh từ? Hỏi: chỗ trống cần **NGƯỜI** hay **VIỆC**?",
    tips: t(
      ["hire / contact / an experienced / each + ___", "**Người**: đuôi -er, -or, -ant, -ee, -ist", "hire an **accountant**"],
      ["submit / review / approve / fill out + ___", "**Việc, giấy tờ**: đuôi -tion, -ment, -ance", "submit an **application**"],
      ["___ + was/is… (nói chung về việc tham gia, sự giám sát)", "**Danh từ chỉ việc**", "**Attendance** was high."],
      ["a / an / each + ___ (đếm được số ít)", "Thường là **người**", "each **participant**"],
    ),
  },
  17: {
    headline: "Sau giới từ (for, of, in, by, about, before, after, without) → **V-ing**. Nhớ: look forward to / be committed to + **V-ing**.",
    tips: t(
      ["for / of / about / by / without + ___", "**V-ing**", "thank you for **attending**"],
      ["before / after + ___ (không có chủ ngữ phía sau)", "**V-ing**", "before **leaving** the office"],
      ["look forward to / be committed to / be used to / be dedicated to + ___", "**V-ing** (to ở đây là giới từ)", "look forward to **meeting** you"],
      ["Không chắc \"to\" là gì? Thử đặt một danh từ vào sau to", "Đặt được → to là giới từ → **V-ing**", "committed to the plan → committed to **reducing**"],
    ),
  },
  18: {
    headline: "Bị động thường là **be + V3** (còn có *get + V3*, ít gặp hơn). Chỉ cần chia **be** theo dấu hiệu thời gian.",
    tips: t(
      ["now / currently / at the moment + bị động", "**is / are being + V3**", "is **being repaired**"],
      ["have / has / had + ___ + V3", "**been**", "has **been** shipped"],
      ["will / can / must / should + ___ + V3", "**be**", "will **be** sent"],
      ["yesterday / last week + bị động", "**was / were + V3**", "were **delivered** yesterday"],
    ),
  },
  19: {
    headline: "Việc làm **một lần** (nộp, xong, đến) → **by**. Việc **kéo dài** (mở cửa, ở lại, chờ) → **until**.",
    tips: t(
      ["submit / finish / arrive / complete + ___ + mốc", "**by**", "submit **by** Friday"],
      ["stay / remain / wait / be closed + ___ + mốc", "**until**", "closed **until** Monday"],
      ["___ + khoảng thời gian (three years, two weeks)", "**for**", "**for** ten years"],
      ["___ + mốc bắt đầu (2020, January, last year)", "**since**", "**since** 2020"],
      ["___ + 24 hours / five days (trong vòng)", "**within**", "**within** 24 hours"],
      ["___ + sự kiện (the meeting, the flight)", "**during**", "**during** the meeting"],
    ),
  },
  20: {
    headline: "**A and B** (nối bằng and) → thường số nhiều, trừ khi đi sau each / every. **or / nor** → chia theo danh từ **gần nhất**. **as well as / along with** → chia theo danh từ **đầu**.",
    tips: t(
      ["A and B + ___", "**Số nhiều**: are / have / V", "The report and the budget **are** ready."],
      ["Either A or B / Neither A nor B + ___", "Chia theo **B**", "Neither the staff nor the manager **was** told."],
      ["A, as well as / along with / together with B, + ___", "Chia theo **A**", "The CEO, along with two directors, **is** here."],
      ["Each / Every + A and B", "**Số ít**", "Every desk and chair **is** new."],
    ),
  },
  21: {
    headline: "**By the time / before / after + quá khứ** → vế kia dùng **had + V3**.",
    tips: t(
      ["By the time + người + V2, ___", "**had + V3**", "the meeting **had started**"],
      ["___ before + người + V2", "**had + V3** (việc xảy ra trước)", "She **had left** before I arrived."],
      ["had + already + ___", "**V3**", "had already **left**"],
      ["By the time + hiện tại / by + mốc tương lai", "**will have + V3** (không phải had)", "By next week, we **will have finished**."],
    ),
  },
  22: {
    headline: "Có **dấu chấm phẩy (;)** hoặc dấu chấm trước chỗ trống, **dấu phẩy** sau → cần **trạng từ nối**.",
    tips: t(
      ["; ___ , (ý trái ngược)", "**however / nevertheless**", "; **however**, …"],
      ["; ___ , (kết quả)", "**therefore / as a result / consequently**", "; **therefore**, …"],
      ["; ___ , (thêm ý)", "**moreover / in addition / furthermore**", ". **In addition**, …"],
      ["Hãy làm X. ___ , (nếu không thì)", "**otherwise**", "Please confirm. **Otherwise**, …"],
      ["___ + câu, + câu (nối 2 vế trong một câu, không có ;)", "**Liên từ** (although, because…), không phải however", "**Although** it rained, …"],
    ),
  },
  23: {
    headline: "Sau chỗ trống **CÓ danh từ** (cái bị làm) → **chủ động**. **KHÔNG có danh từ** → thường là **bị động**, trừ **nội động từ** (arrive, occur, rise…) chỉ có dạng chủ động.",
    tips: t(
      ["___ + the / a + danh từ", "**Chủ động**", "The team **launched** a campaign."],
      ["___ + by / giới từ / trạng từ / dấu chấm", "**Bị động**: be + V3", "The rules **were explained** on Monday."],
      ["Chủ ngữ là vật (report, rule, order…) + ___ + by / giới từ / hết câu", "**Bị động** nếu động từ cần tân ngữ (ship, send, approve); **chủ động** nếu là nội động từ (arrive, rise, begin)", "The order **was shipped**. · The shipment **arrived**."],
      ["Chủ ngữ là người + ___ + danh từ", "**Chủ động**", "Ms. Kim **updated** the schedule."],
    ),
  },
  24: {
    headline: "Người **CẢM THẤY** → **-ed**. Vật/việc **GÂY RA** cảm giác → **-ing**.",
    tips: t(
      ["___ + người (customers, staff, applicants)", "**-ed**: interested, satisfied, qualified, experienced", "**interested** applicants"],
      ["___ + vật/việc (results, news, trip)", "**-ing**: interesting, disappointing, exciting", "**disappointing** results"],
      ["___ + file / document (được gửi kèm, được sửa)", "**-ed**: attached, enclosed, revised", "the **attached** file"],
      ["___ + demand / prices (đang tăng)", "**-ing**: increasing, rising, growing", "**rising** prices"],
    ),
  },
  25: {
    headline: "allow / ask / encourage + người + **TO V**. Nhưng let / make / have + người + **V** (không có to).",
    tips: t(
      ["allow / ask / encourage / require / remind / invite + người + ___", "**to V**", "allow staff **to work** from home"],
      ["be asked / be required / be reminded + ___", "**to V**", "Guests are reminded **to leave** their keys."],
      ["let / make / have + người + ___", "**V nguyên mẫu** (không to)", "Please let us **know**."],
      ["help + người + ___", "**V** hoặc **to V** đều đúng", "help you **find** a seat"],
    ),
  },
  26: {
    headline: "Hình dung đường đi: băng qua → **across**, dọc theo → **along**, xuyên qua → **through**, khắp → **throughout**.",
    tips: t(
      ["___ the street / the river (ở bên kia)", "**across**", "a bank **across** the street"],
      ["___ the river / the road (dọc theo)", "**along**", "trees **along** the river"],
      ["___ the building / the year (khắp, suốt)", "**throughout**", "Wi-Fi **throughout** the hotel"],
      ["___ walking distance / 5 kilometers", "**within**", "**within** walking distance"],
      ["___ A and B (hai thứ) / ___ the staff (nhiều người)", "**between** / **among**", "**between** the bank and the café"],
    ),
  },
  27: {
    headline: "Trước danh từ → **my / its / their…**. Không có danh từ phía sau → **mine / yours / theirs…**. Tự mình → **-self**.",
    tips: t(
      ["___ + danh từ", "**Tính từ sở hữu**: my, your, his, her, its, our, their", "**its** results"],
      ["___ (đứng một mình, không có danh từ sau)", "**mine, yours, his, hers, ours, theirs**", "You may borrow **mine**."],
      ["động từ / giới từ + ___", "**Tân ngữ**: me, him, her, us, them", "send it to **them**"],
      ["by + ___ / tự làm cho chính mình", "**-self / -selves**", "by **herself**"],
      ["___ + động từ (đứng đầu câu)", "**Chủ ngữ**: I, he, she, we, they", "**They** agreed."],
    ),
  },
  28: {
    headline: "Người → **who**. Vật → **which**. Sau chỗ trống là **danh từ** rồi tới động từ → **whose**.",
    tips: t(
      ["người + ___ + động từ", "**who**", "the woman **who** called"],
      ["vật + ___ + động từ", "**which / that**", "the printer **which** broke"],
      ["___ + danh từ + động từ (của ai đó)", "**whose**", "the client **whose** order was late"],
      ["dấu phẩy + ___", "**which / who** (không dùng that sau dấu phẩy)", "The car, **which** is new, …"],
      ["người + ___ + người khác + động từ", "**whom / who / that**", "the candidate **whom** we met"],
    ),
  },
};
