// Pattern-spotting tricks for each day's grammar lesson: "see this around the blank → pick that".
// Shown first on the lesson screen; the longer explanation stays below, folded.
import type { GrammarTip } from "./types";

type T = [see: string, pick: string, ex?: string];
const t = (...rows: T[]): GrammarTip[] => rows.map(([see, pick, ex]) => ({ see, pick, ex }));

export const lessonTips: Record<number, { headline: string; tips: GrammarTip[] }> = {
  1: {
    headline: "4 đáp án cùng gốc, chỉ khác đuôi → **KHÔNG dịch**. Chỉ nhìn từ đứng ngay trước và ngay sau chỗ trống.",
    tips: t(
      ["the / a / your / their / its + ___", "**Danh từ** (đuôi -tion, -ment, -ness, -ity, -ance)", "the **decision**, their **payment**"],
      ["___ + danh từ", "**Tính từ** (đuôi -ive, -ful, -able, -al, -ous)", "a **careful** driver"],
      ["is / are / was / be + ___ (rồi hết câu, hoặc + than)", "**Tính từ**", "The printer is **reliable**."],
      ["Câu đã đủ ý (có người làm, việc làm, cái bị làm) mà vẫn còn chỗ trống", "**Trạng từ** (đuôi -ly)", "Read the manual **carefully**."],
    ),
  },
  2: {
    headline: "Sau the / a / your / their / sở hữu cách 's → **luôn là danh từ**, kể cả khi dịch ra nghe giống động từ.",
    tips: t(
      ["the ___ of", "**Danh từ**", "the **opening** of the store"],
      ["your / their / its / Ms. Kim's + ___", "**Danh từ**", "your **participation**"],
      ["a / the + tính từ + ___", "**Danh từ**", "a successful **launch**"],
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
    headline: "Gạch bỏ cụm **of + …** và cụm giới từ ở giữa, rồi chia động từ theo **danh từ đầu tiên**.",
    tips: t(
      ["The ___ of the + danh từ số nhiều + [chỗ trống]", "Chia theo danh từ **TRƯỚC of**", "The quality of the products **has** improved."],
      ["Chủ ngữ số ít hoặc không đếm được", "**is / was / has / V-s**", "The list **is** ready."],
      ["Chủ ngữ số nhiều (đuôi -s)", "**are / were / have / V nguyên mẫu**", "The documents **are** on your desk."],
      ["Chủ ngữ + that/who … + [chỗ trống]", "Bỏ cả đoạn that/who…, chia theo chủ ngữ chính", "The report that they wrote **is** long."],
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
      ["suggest / recommend + ___", "**V-ing** (không bao giờ to V)", "suggested **moving** the meeting"],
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
    headline: "Each / every / **the** number of → động từ **số ít**. **A** number of → động từ **số nhiều**.",
    tips: t(
      ["Each / Every + danh từ", "Danh từ số ít + **is / has / V-s**", "Every employee **has** a badge."],
      ["Each of the + danh từ số nhiều", "**is / has / V-s**", "Each of the rooms **has** a TV."],
      ["A number of + danh từ số nhiều", "**are / have / V**", "A number of customers **have** complained."],
      ["The number of + danh từ số nhiều", "**is / has / V-s**", "The number of visitors **has** doubled."],
      ["information, equipment, furniture, advice, luggage", "**Không thêm -s**, động từ số ít", "The equipment **is** new."],
    ),
  },
  14: {
    headline: "Thấy **nửa đầu** của cặp → tìm **nửa sau**. Đây là dạng câu Part 5 ăn điểm nhanh nhất.",
    tips: t(
      ["both … ___", "**and**", "both cheap **and** fast"],
      ["either … ___", "**or**", "either online **or** in person"],
      ["neither … ___", "**nor**", "neither the manager **nor** her assistant"],
      ["not only … ___", "**but (also)**", "not only clean **but also** affordable"],
      ["whether … ___", "**or**", "whether you stay **or** leave"],
    ),
  },
};
