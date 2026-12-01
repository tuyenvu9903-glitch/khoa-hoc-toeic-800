// Extra grammar topics the 56-day plan did not cover (see docs/P1_GRAMMAR_AUDIT.md): articles,
// determiners and substitute pronouns. Studied from the practice library, outside the day plan.
// Original content written for this app. Numbered from 101 so their quick checks get their own ids.
import { richLesson, type GrammarLesson } from "./types";

export const BONUS_FIRST_DAY = 101;

export const bonusLessons: GrammarLesson[] = [
  {
    ...richLesson({
      day: 101,
      skill: "article",
      title: "Mạo từ a / an / the và khi nào không dùng mạo từ",
      intro: [
        "**a / an** đi với danh từ **đếm được số ít** khi nói về một cái bất kỳ hoặc nhắc lần đầu. **the** dùng khi người nghe biết đang nói về cái nào.",
        "Chọn **a** hay **an** theo **âm** đầu, không theo chữ cái: an hour (h câm), an MBA (đọc \"em\"), nhưng a university (đọc \"yu\"), a one-day pass (đọc \"wan\").",
      ],
      table: [
        ["Trường hợp", "Dùng", "Ví dụ", "Vì sao"],
        ["Danh từ đếm được số ít, nhắc lần đầu / bất kỳ", "**a / an**", "We hired **a** new designer. (Chúng tôi tuyển một nhà thiết kế mới.)", "Người nghe chưa biết là ai."],
        ["Âm đầu là nguyên âm", "**an**", "**an** hour, **an** MBA, **an** e-mail", "Theo âm đọc: hour bắt đầu bằng âm /aʊ/."],
        ["Đã xác định: nhắc lại, có cụm bổ nghĩa phía sau, chỉ có một", "**the**", "**the** report that you sent; **the** CEO; **the** first day", "Người nghe biết đúng cái nào."],
        ["So sánh nhất, số thứ tự, same, only", "**the**", "**the** most popular model; **the** same room", "Chỉ có một cái thỏa mãn."],
        ["Danh từ số nhiều / không đếm được nói chung", "**Không** mạo từ", "Customers expect fast delivery. (Khách hàng mong giao hàng nhanh.)", "Nói chung về cả nhóm, không chỉ cái nào cụ thể."],
        ["by + phương tiện; tên công ty, thành phố; bữa ăn", "**Không** mạo từ", "by train; at lunch; Sunny Foods announced…", "Cách dùng cố định."],
      ],
      steps: [
        "Xem danh từ sau chỗ trống: đếm được số ít, số nhiều hay không đếm được.",
        "Số ít đếm được thì phải có từ hạn định (a/an/the/my/this…). Số nhiều / không đếm được nói chung thì có thể không cần.",
        "Có so sánh nhất, số thứ tự, same, only, hoặc cụm bổ nghĩa xác định phía sau → the.",
        "Chọn a hay an theo âm đầu của từ ngay sau (kể cả khi đó là tính từ: an old printer, a used printer).",
      ],
      examples: [
        { en: "Please arrive **an** hour early.", vi: "Vui lòng đến sớm một tiếng.", why: "Hour bắt đầu bằng âm nguyên âm (h câm) → an." },
        { en: "This is **the** best offer we have received.", vi: "Đây là đề nghị tốt nhất chúng tôi nhận được.", why: "So sánh nhất → the." },
        { en: "**Information** about the event is on our website.", vi: "Thông tin về sự kiện có trên website.", why: "Danh từ không đếm được, nói chung → không mạo từ, không thêm -s." },
      ],
      trap: "Hai bẫy hay gặp: chọn a/an theo chữ cái thay vì âm (a hour ✗, an university ✗), và dùng a/an với danh từ không đếm được (an information ✗, an advice ✗ → a piece of advice).",
      checks: [
        ["Please arrive ------- hour before the training session begins.", ["an", "a", "the", "any"], "Hour có h câm, âm đầu là nguyên âm → an. A sai âm; the không hợp vì không có giờ nào được xác định; any hour before sai nghĩa."],
        ["This is ------- most comprehensive guide we have ever published.", ["the", "a", "an", "this"], "So sánh nhất (most comprehensive … ever) → the. A/an không đi với so sánh nhất; this most … sai cấu trúc."],
        ["Ms. Ito has ------- MBA from a university in Osaka.", ["an", "a", "the", "some"], "MBA đọc \"em-bi-ây\", âm đầu là nguyên âm → an. Some không đi với danh từ đếm được số ít; the MBA ngụ ý một tấm bằng đã được nhắc tới."],
      ],
    }),
    headline: "Danh từ **đếm được số ít** cần từ hạn định. **a / an** theo **âm** đầu; **the** khi đã xác định; số nhiều / không đếm được nói chung → có thể **không** mạo từ.",
    tips: [
      { see: "___ + hour / honor / MBA / e-mail (âm đầu là nguyên âm)", pick: "**an**", ex: "**an** hour, **an** MBA", bad: "a hour ✗" },
      { see: "___ + university / uniform / one-day / European (âm đầu /j/ hoặc /w/)", pick: "**a**", ex: "**a** university", bad: "an university ✗" },
      { see: "___ + most / best / first / same / only", pick: "**the**", ex: "**the** best offer", bad: "a best offer ✗" },
      { see: "___ + information / advice / equipment (không đếm được)", pick: "**Không** dùng a/an (dùng some, the, any)", ex: "some useful **information**", bad: "an information ✗" },
    ],
  },
  {
    ...richLesson({
      day: 102,
      skill: "article",
      title: "Từ hạn định: another, other, the other, others; each, every, all",
      intro: [
        "Các từ này đứng trước danh từ (hoặc thay cho danh từ) để nói **bao nhiêu** và **cái nào**. Part 5 hay cho cả bốn: another / other / the other / others. Hãy nhìn danh từ phía sau.",
      ],
      table: [
        ["Từ", "Đi với", "Ví dụ", "Nghĩa"],
        ["another", "danh từ đếm được **số ít**", "**another** meeting", "thêm một cái khác"],
        ["other", "danh từ **số nhiều** / không đếm được", "**other** options, **other** information", "những cái khác (không xác định)"],
        ["the other", "số ít hoặc số nhiều", "**the other** printer (cái còn lại trong hai)", "cái / những cái còn lại"],
        ["others / the others", "**không** có danh từ sau (đại từ)", "Some agreed; **others** did not.", "những người / cái khác; the others = phần còn lại"],
        ["each / every", "danh từ **số ít**", "**every** employee; **each** room", "mỗi, mọi (every không đi với of)"],
        ["all", "số nhiều / không đếm được", "**all** employees; **all** the equipment", "tất cả"],
      ],
      steps: [
        "Nhìn ngay sau chỗ trống: có danh từ không? Không có → others / the others (đại từ).",
        "Có danh từ số ít → another (thêm một) hoặc the other (cái còn lại).",
        "Có danh từ số nhiều → other (không xác định) hoặc the other (phần còn lại đã biết).",
        "Each / every + số ít; each of / every one of + the + số nhiều (không nói every of).",
      ],
      examples: [
        { en: "We have two printers; one is broken, and **the other** is out of paper.", vi: "Chúng tôi có hai máy in; một cái hỏng, cái còn lại hết giấy.", why: "Có đúng hai cái, nói cái còn lại → the other." },
        { en: "Please let us know if you have **any other** questions.", vi: "Hãy cho chúng tôi biết nếu bạn có câu hỏi nào khác.", why: "Questions số nhiều → other." },
        { en: "Some staff work from home; **others** come to the office.", vi: "Một số nhân viên làm tại nhà; số khác lên văn phòng.", why: "Không có danh từ sau → đại từ others." },
      ],
      trap: "Another chỉ đi với danh từ số ít (another options ✗). Other không đứng một mình làm chủ ngữ (Other prefer… ✗ → Others prefer…). Every không đi với of (every of the rooms ✗ → each of the rooms / every one of the rooms).",
      checks: [
        ["We have two printers; one is broken, and ------- is out of paper.", ["the other", "another", "other", "others"], "Có đúng hai máy, nói máy còn lại (số ít) → the other. Another là thêm một cái (trong nhiều cái); other cần danh từ theo sau; others là số nhiều."],
        ["If this time does not work for you, we can schedule ------- meeting next week.", ["another", "other", "others", "the others"], "Danh từ số ít meeting, nghĩa \"thêm một cuộc họp khác\" → another. Other cần số nhiều; others / the others là đại từ, không đứng trước danh từ."],
        ["Some customers prefer to pay online, while ------- prefer to pay in the store.", ["others", "another", "other", "the other"], "Không có danh từ sau chỗ trống và động từ prefer số nhiều → đại từ others (những khách khác). Another / the other là số ít; other phải có danh từ theo sau."],
      ],
    }),
    headline: "Nhìn **sau** chỗ trống: không có danh từ → **others**. Danh từ số ít → **another** / **the other**. Danh từ số nhiều → **other** / **the other**.",
    tips: [
      { see: "___ + danh từ số ít (thêm một cái nữa)", pick: "**another**", ex: "**another** meeting", bad: "another meetings ✗" },
      { see: "___ + danh từ số nhiều / không đếm được", pick: "**other**", ex: "**other** options", bad: "another options ✗" },
      { see: "Có hai cái: one … ___", pick: "**the other**", ex: "one is red, **the other** is blue", bad: "one is red, another is blue (khi chỉ có hai cái)" },
      { see: "___ + động từ (không có danh từ sau)", pick: "**others** / **the others**", ex: "**Others** prefer to pay in cash.", bad: "Other prefer to pay in cash. ✗" },
    ],
  },
  {
    ...richLesson({
      day: 103,
      skill: "pronoun",
      title: "Đại từ thay thế: that of / those of, one / ones, those who",
      intro: [
        "Khi so sánh, tiếng Anh tránh lặp lại danh từ: \"giá của mẫu này thấp hơn **giá của** mẫu kia\" → lower than **that of** the other model. **that** thay danh từ số ít / không đếm được, **those** thay danh từ số nhiều.",
        "**those who** = những người mà; động từ theo sau chia số nhiều.",
      ],
      table: [
        ["Mẫu", "Thay cho", "Ví dụ", "Vì sao"],
        ["that of + N", "danh từ **số ít / không đếm được** đã nhắc", "The price of our model is lower than **that of** our competitor. (Giá mẫu của chúng tôi thấp hơn giá của đối thủ.)", "that = the price."],
        ["those of + N", "danh từ **số nhiều** đã nhắc", "Our prices are lower than **those of** other stores.", "those = the prices."],
        ["one / ones", "danh từ đếm được đã nhắc (không có of)", "This laptop is lighter than the old **one**.", "one = laptop; ones cho số nhiều."],
        ["those who + V (số nhiều)", "\"những người mà\"", "**Those who** wish to attend should register.", "Không dùng they who / them who."],
      ],
      steps: [
        "Thấy câu so sánh (than, as … as, compared with) và chỗ trống đứng trước of → that of / those of.",
        "Xem danh từ được thay ở vế trước: số ít / không đếm được → that; số nhiều → those.",
        "Không có of, thay cho danh từ đếm được → one / ones.",
        "Chỗ trống + who + động từ (chỉ người nói chung) → Those.",
      ],
      examples: [
        { en: "The salaries at our firm are higher than **those** at most other firms.", vi: "Lương ở công ty chúng tôi cao hơn lương ở phần lớn các công ty khác.", why: "Salaries số nhiều → those." },
        { en: "The battery life of the new model is longer than **that** of the old model.", vi: "Thời lượng pin của mẫu mới dài hơn của mẫu cũ.", why: "Battery life số ít → that." },
        { en: "**Those who** arrive late will not be admitted.", vi: "Những ai đến muộn sẽ không được vào.", why: "Những người mà… → Those who + V số nhiều." },
      ],
      trap: "Bẫy hay gặp: so sánh nhầm đối tượng (our prices are lower than other stores → so sánh giá với cửa hàng, nên phải là than those of other stores), và chọn it / them thay cho that / those trước of.",
      checks: [
        ["The salaries at our company are higher than ------- at most other firms in the area.", ["those", "that", "them", "these"], "Thay cho salaries (số nhiều) trong phép so sánh → those. That dùng cho số ít; them không đứng trước cụm giới từ như vậy; these chỉ cái gần, không dùng để thay thế ở đây."],
        ["The battery life of the new laptop is longer than ------- of the previous model.", ["that", "those", "it", "one"], "Thay cho battery life (số ít, không đếm được) + of → that. Those cho số nhiều; it of / one of không dùng để thay thế như vậy."],
        ["------- who wish to attend the dinner should reply by Friday.", ["Those", "They", "Them", "These"], "Những người mà… → Those who + V số nhiều. They who và them who không dùng; these who không phải cấu trúc chuẩn."],
      ],
    }),
    headline: "So sánh mà chỗ trống đứng **trước of** → **that of** (số ít / không đếm được) hoặc **those of** (số nhiều). \"Những người mà\" → **Those who**.",
    tips: [
      { see: "… than / compared with ___ of + N (thay danh từ số ít đã nhắc)", pick: "**that**", ex: "longer than **that** of the old model", bad: "longer than it of the old model ✗" },
      { see: "… than ___ of + N (thay danh từ số nhiều)", pick: "**those**", ex: "lower than **those** of other stores", bad: "lower than other stores (so sánh giá với cửa hàng)" },
      { see: "the new / the old / this + ___ (thay danh từ đếm được, không có of)", pick: "**one / ones**", ex: "lighter than the old **one**", bad: "lighter than the old that ✗" },
      { see: "___ who + động từ (người nói chung)", pick: "**Those**", ex: "**Those** who wish to attend…", bad: "They who wish to attend… ✗" },
    ],
  },
];

export const bonusLessonByDay = new Map(bonusLessons.map((l) => [l.day, l]));
