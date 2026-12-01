# Kiểm toán nguồn gốc từ vựng (2026-12-01)

Báo cáo này trả lời: 2.001 từ trong app có bằng chứng gì, lấy từ đâu. Bảng chi tiết từng từ:
[`vocab_source_audit.csv`](vocab_source_audit.csv) (CC BY-SA 4.0, xem `THIRD_PARTY_NOTICES.md`).
Metadata cho app: `web/src/data/vocabSources.ts`. Tạo lại bằng `tools/vocab-audit/audit.py`.

## Cập nhật sau rà soát đã duyệt (2026-12-01)

Áp dụng toàn bộ đề xuất trong [VOCAB_RECOMMENDED_CHANGES.md](VOCAB_RECOMMENDED_CHANGES.md); sửa lỗi đọc mã hóa file TSL;
thêm kết quả tra Wiktionary (chỉ có/không và từ loại). Các số liệu bên dưới mục này là của lần audit đầu.

| Chỉ số | Lần đầu | Hiện tại |
|---|---:|---:|
| Có trong TSL / BSL / NGSL | 401 / 345 / 682 | 425 / 357 / 682 |
| Có trong ít nhất một danh sách | 1.188 | 1212 |
| Dạng từ có trong ETS Sample Test / Handbook | 241 / 432 | 241 / 437 |
| Xác minh bằng từ điển (WordNet hoặc Wiktionary, không có trong danh sách) | 429 | 494 |
| Chỉ xác minh được từ thành phần | 293 | 293 |
| Chưa xác minh | 91 | 2 |
| Core / High / Supporting / Low | 591 / 597 / 722 / 91 | 611 / 609 / 775 / 6 |

Low còn 6: 5 từ nhóm E và 'grounded' đang chờ quyết định. Mức ưu tiên đã duyệt nằm trong
`tools/vocab-audit/review_decisions.json` (audit chạy lại vẫn giữ). 2 từ chưa xác minh (on-the-job training, dietary
restriction) được giữ ở Supporting theo quyết định rà soát.

## Nguồn đã thực sự dùng

| Nguồn | Dùng để | Phạm vi |
|---|---|---|
| TOEIC Service List 1.2 (Browne & Culligan, 2016) | bằng chứng tần suất trong **tài liệu luyện TOEIC** (thứ hạng TSL Rank, SFI) | 1.250 từ; **không phải** corpus đề thi ETS |
| Business Service List 1.20 | tiếng Anh thương mại bổ trợ (BSL Rank) | 1.744 từ |
| New General Service List 1.2 | nền tảng tiếng Anh thông dụng (SFI Rank) | 2.809 từ |
| Open English WordNet 2025 | từ có thật trong từ điển, từ loại | toàn bộ |
| ETS Examinee Handbook + L&R Sample Test (PDF) | dạng từ có xuất hiện trong tài liệu chính thức hay không | chỉ có/không, không chép nội dung |

**Chưa làm:** đối chiếu Cambridge/Oxford cho từng từ (hai trang này không cho tải hàng loạt; chỉ nên
tra tay các từ trong danh sách cần xem xét). ETS **không** công bố danh sách từ vựng chính thức, nên
không từ nào được ghi là "từ chính thức của ETS".

## Giới hạn cần biết

- Danh sách TSL/NGSL/BSL khớp theo **mặt chữ (lemma)**, không phân biệt nghĩa: *minutes* khớp NGSL
  nhưng không chứng minh nghĩa "biên bản họp"; *resume* trong TSL không cho biết là "CV" hay "tiếp tục".
- TSL được thiết kế để học **cùng** NGSL: trang dự án nêu 1.250 từ TSL 1.2 cộng 2.809 từ NGSL phủ
  98,5% từ trong đề TOEIC gần đây (số liệu do nhóm tác giả công bố, mình không tự kiểm chứng). Vì vậy từ thông dụng như *schedule* nằm ở NGSL chứ không ở TSL.
- "Có trong PDF ETS" chỉ nghĩa là dạng từ xuất hiện ít nhất một lần trong hai tài liệu đó, không phải tần suất.
- Cụm từ (531 cụm) hầu như không có trong các danh sách; với cụm, kiểm toán chỉ xét từng từ thành phần.

## Quy tắc phân mức (chỉ dựa vào bằng chứng ở trên)

| Mức | Điều kiện |
|---|---|
| Core TOEIC | có trong TSL; hoặc có trong NGSL/BSL **và** dạng từ xuất hiện trong ETS Sample Test |
| High Priority | có trong NGSL hoặc BSL |
| Supporting | không có trong danh sách nhưng WordNet có đúng từ loại, hoặc là cụm mà mọi từ chính đều có trong danh sách |
| Low Priority (cần xem xét) | không có bằng chứng nào ở trên |

## Kết quả

| Chỉ số | Số từ |
|---|---:|
| Tổng headword | 2.001 |
| Dạng từ xuất hiện trong tài liệu ETS (Sample Test / Handbook) | 241 / 432 (gộp 487) |
| Có trong TSL (tài liệu luyện TOEIC) | 401 (242 trong top 500) |
| Có trong BSL | 345 |
| Có trong NGSL | 682 |
| Có trong ít nhất một danh sách | 1.188 |
| Xác minh bằng từ điển WordNet (có từ) / đúng từ loại | 1.620 / 1.603 |
| Chỉ xác minh được từ thành phần (cụm) | 293 |
| Chưa xác minh (`unverified`) | 91 |
| Trùng headword | 0 |
| Headword là dạng chia của một lemma (cần xem có nên giữ) | 59 |
| Từ loại trong app khác WordNet | 17 |
| Cần thay thế (đã quyết) | **0** — chưa xóa/thay từ nào; 91 từ đưa vào danh sách xem xét |

| Mức | Số từ |
|---|---:|
| Core TOEIC | 591 |
| High Priority | 597 |
| Supporting | 722 |
| Low Priority (cần xem xét) | 91 |

## So sánh: 628 từ gốc với 1.373 từ thêm ngày 2026-12-01

| | 628 từ gốc | 1.373 từ thêm (`dayWords/`) |
|---|---:|---:|
| Có trong ít nhất một danh sách | 451 (72%) | 737 (54%) |
| Core TOEIC | 250 (40%) | 341 (25%) |
| Low Priority / chưa xác minh | 8 (1%) | 83 (6%) |
| Dạng từ có trong ETS Sample Test | 114 (18%) | 127 (9%) |

Kết luận: phần từ thêm sau có bằng chứng yếu hơn rõ rệt. Phần lớn vẫn là từ có thật và hợp ngữ cảnh
công sở (WordNet, cụm có từ thành phần thông dụng), nhưng không có bằng chứng tần suất TOEIC. 83/91 từ
chưa xác minh nằm trong phần thêm sau. Đề xuất: ưu tiên dạy Core/High trước, giữ Supporting làm từ bổ
trợ, và xem từng từ Low Priority dưới đây trước khi quyết định giữ hay thay.

## Danh sách cần xem xét

### Low Priority — không có bằng chứng trong các nguồn đã kiểm (91 từ)

| Từ | Loại | Ngày | Nguồn gốc | Ghi chú |
|---|---|---:|---|---|
| entrée | n | 6 | original | không có trong TSL/NGSL/BSL/WordNet |
| backorder | n | 33 | original | không có trong TSL/NGSL/BSL/WordNet |
| round-trip | adj | 5 | original | không có trong TSL/NGSL/BSL/WordNet |
| entry-level | adj | 8 | original | không có trong TSL/NGSL/BSL/WordNet |
| probation period | n | 8 | original | probation:none; period:NGSL |
| onboarding | n | 8 | original | không có trong TSL/NGSL/BSL/WordNet |
| early check-in | n | 13 | original | early:NGSL; check-in:none |
| inbox | n | 14 | original | không có trong TSL/NGSL/BSL/WordNet |
| sticky note | n | 16 | added-2026-12 | sticky:none; note:NGSL |
| whiteboard | n | 16 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| ID badge | n | 16 | added-2026-12 | id:none; badge:TSL |
| mailroom | n | 16 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| kickoff meeting | n | 17 | added-2026-12 | kickoff:none; meeting:NGSL |
| breakout session | n | 17 | added-2026-12 | breakout:none; session:NGSL |
| follow-up meeting | n | 17 | added-2026-12 | follow-up:none; meeting:NGSL |
| check-in counter | n | 18 | added-2026-12 | check-in:none; counter:NGSL |
| legroom | n | 18 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| in-flight | adj | 18 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| overbooked | adj | 18 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| e-ticket | n | 18 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| markdown | n | 19 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| in-store pickup | n | 19 | added-2026-12 | in-store:none; pickup:none |
| self-checkout | n | 19 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| barcode | n | 19 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| contactless payment | n | 19 | added-2026-12 | contactless:none; payment:NGSL |
| flagship store | n | 19 | added-2026-12 | flagship:none; store:NGSL |
| same-day delivery | n | 20 | added-2026-12 | same-day:none; delivery:NGSL |
| reroute | v | 20 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| beachfront | adj | 21 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| check-in time | n | 21 | added-2026-12 | check-in:none; time:NGSL |
| king-size bed | n | 21 | added-2026-12 | king-size:none; bed:NGSL |
| turndown service | n | 21 | added-2026-12 | turndown:none; service:NGSL |
| in-room safe | n | 21 | added-2026-12 | in-room:none; safe:NGSL |
| non-disclosure agreement | n | 22 | added-2026-12 | non-disclosure:none; agreement:NGSL |
| maternity leave | n | 23 | added-2026-12 | maternity:none; leave:NGSL |
| on-the-job training | n | 23 | added-2026-12 | on-the-job:none; training:NGSL |
| severance pay | n | 23 | added-2026-12 | severance:none; pay:NGSL |
| work-life balance | n | 23 | added-2026-12 | work-life:none; balance:NGSL |
| telecommute | v | 23 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| energy-efficient | adj | 24 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| free up | phr | 25 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| time-sensitive | adj | 25 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| dietary restriction | n | 26 | added-2026-12 | dietary:none; restriction:NGSL |
| gluten-free | adj | 26 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| utensils | n | 26 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| chef's recommendation | n | 26 | added-2026-12 | chef's:none; recommendation:NGSL |
| rebook | v | 28 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| upsell | v | 30 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| high-end | adj | 30 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| overqualified | adj | 31 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| app | n | 32 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| username | n | 32 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| cybersecurity | n | 32 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| carpool | v | 34 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| ride-sharing | n | 34 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| keyword | n | 37 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| pop-up | adj | 37 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| unsubscribe | v | 37 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| click-through rate | n | 37 | added-2026-12 | click-through:none; rate:NGSL |
| rebrand | v | 37 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| showcase | v | 37 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| webinar | n | 38 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| self-motivated | adj | 38 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| offline | adv | 39 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| uninstall | v | 39 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| messaging app | n | 39 | added-2026-12 | messaging:NGSL; app:none |
| cc | v | 39 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| Bluetooth | n | 39 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| team-building | adj | 41 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| multitask | v | 41 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| overworked | adj | 41 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| burnout | n | 41 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| cost-cutting | adj | 43 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| rollout | n | 44 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| timesheet | n | 45 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| high-quality | adj | 46 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| window-shopping | n | 48 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| pre-order | v | 48 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| shopping spree | n | 48 | added-2026-12 | shopping:NGSL; spree:none |
| impulse buy | n | 48 | added-2026-12 | impulse:none; buy:NGSL |
| so that | conj | 49 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| cashless | adj | 50 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| interest-free | adj | 50 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| airtime | n | 51 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| two-factor authentication | n | 53 | added-2026-12 | two-factor:none; authentication:none |
| tech-savvy | adj | 53 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| non-refundable | adj | 55 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| upfront | adv | 55 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |
| online check-in | n | 55 | added-2026-12 | online:NGSL; check-in:none |
| question-and-answer session | n | 56 | added-2026-12 | question-and-answer:none; session:NGSL |
| RSVP | v | 56 | added-2026-12 | không có trong TSL/NGSL/BSL/WordNet |

### Từ loại trong app khác với WordNet (17 từ)

| Từ | Loại | Ngày | Nguồn gốc | Ghi chú |
|---|---|---:|---|---|
| retail | adj | 19 | original | pos-check: app says adj, WordNet has adv/n/v |
| estimated | adj | 33 | original | NGSL: headword is an inflected form of 'estimate' | pos-check: app says adj, WordNet has n/v |
| round-trip | adj | 5 | original | pos-check: app says adj, WordNet has n |
| in-flight | adj | 18 | added-2026-12 | pos-check: app says adj, WordNet has adv |
| gift wrap | v | 19 | added-2026-12 | pos-check: app says v, WordNet has n |
| beachfront | adj | 21 | added-2026-12 | pos-check: app says adj, WordNet has n |
| luxury | adj | 30 | added-2026-12 | pos-check: app says adj, WordNet has n |
| pop-up | adj | 37 | added-2026-12 | pos-check: app says adj, WordNet has n |
| analytics | n | 37 | added-2026-12 | BSL: headword is an inflected form of 'analytic' | pos-check: app says n, WordNet has adj |
| showcase | v | 37 | added-2026-12 | pos-check: app says v, WordNet has n |
| cc | v | 39 | added-2026-12 | pos-check: app says v, WordNet has adj/n |
| cost-cutting | adj | 43 | added-2026-12 | pos-check: app says adj, WordNet has n |
| high-quality | adj | 46 | added-2026-12 | pos-check: app says adj, WordNet has n |
| household | adj | 46 | added-2026-12 | pos-check: app says adj, WordNet has n |
| fundraising | n | 50 | added-2026-12 | TSL: headword is an inflected form of 'fundraise' | pos-check: app says n, WordNet has v |
| grounded | adj | 55 | added-2026-12 | NGSL: headword is an inflected form of 'ground' | pos-check: app says adj, WordNet has n/v |
| upfront | adv | 55 | added-2026-12 | pos-check: app says adv, WordNet has adj |

### Headword là dạng chia của lemma trong danh sách (55 từ)

Nhiều từ trong số này có nghĩa riêng (supplies, minutes, premises, earnings…) nên vẫn hợp lý để giữ;
cần người kiểm tra xác nhận.

| Từ | Loại | Ngày | Nguồn gốc | Ghi chú |
|---|---|---:|---|---|
| experienced | adj | 36 | original | NGSL: headword is an inflected form of 'experience' |
| supplies | n | 2 | original | NGSL: headword is an inflected form of 'supply' |
| minutes | n | 30 | original | NGSL: headword is an inflected form of 'minute' |
| customs | n | 28 | original | NGSL: headword is an inflected form of 'custom' |
| amenities | n | 13 | original | TSL: headword is an inflected form of 'amenity' |
| housekeeping | n | 21 | original | TSL: headword is an inflected form of 'housekeep' |
| binding | adj | 44 | original | NGSL: headword is an inflected form of 'bind' |
| refreshments | n | 41 | original | TSL: headword is an inflected form of 'refreshment' |
| headquarters | n | 1 | original | TSL: headword is an inflected form of 'headquarter' | BSL: headword is an inflected form of 'headquarter' |
| dedicated | adj | 1 | original | NGSL: headword is an inflected form of 'dedicate' |
| briefing | n | 4 | original | NGSL: headword is an inflected form of 'brief' |
| sightseeing | n | 5 | original | TSL: headword is an inflected form of 'sightsee' |
| seating | n | 6 | original | NGSL: headword is an inflected form of 'seat' |
| regarding | prep | 7 | original | NGSL: headword is an inflected form of 'regard' | function word: WordNet does not list prepositions/conjunctions |
| packaging | n | 9 | original | NGSL: headword is an inflected form of 'package' |
| damaged | adj | 9 | original | NGSL: headword is an inflected form of 'damage' |
| missing | adj | 9 | original | NGSL: headword is an inflected form of 'miss' |
| terms | n | 12 | original | NGSL: headword is an inflected form of 'term' |
| log in | v | 14 | original | TSL: headword is an inflected form of 'login' |
| dissatisfied | adj | 15 | added-2026-12 | TSL: headword is an inflected form of 'dissatisfy' |
| frustrated | adj | 15 | added-2026-12 | TSL: headword is an inflected form of 'frustrate' | BSL: headword is an inflected form of 'frustrate' |
| satisfied | adj | 15 | added-2026-12 | NGSL: headword is an inflected form of 'satisfy' |
| rating | n | 15 | added-2026-12 | NGSL: headword is an inflected form of 'rate' |
| lighting | n | 16 | added-2026-12 | NGSL: headword is an inflected form of 'light' |
| insured | adj | 20 | added-2026-12 | NGSL: headword is an inflected form of 'insure' |
| premises | n | 22 | added-2026-12 | NGSL: headword is an inflected form of 'premise' |
| accounting | n | 29 | added-2026-12 | NGSL: headword is an inflected form of 'account' |
| earnings | n | 29 | added-2026-12 | NGSL: headword is an inflected form of 'earn' |
| figures | n | 29 | added-2026-12 | NGSL: headword is an inflected form of 'figure' |
| pricing | n | 30 | added-2026-12 | NGSL: headword is an inflected form of 'price' |
| qualified | adj | 31 | added-2026-12 | NGSL: headword is an inflected form of 'qualify' |
| credentials | n | 31 | added-2026-12 | BSL: headword is an inflected form of 'credential' |
| preferred | adj | 31 | added-2026-12 | NGSL: headword is an inflected form of 'prefer' |
| staffing | n | 31 | added-2026-12 | NGSL: headword is an inflected form of 'staff' |
| coding | n | 32 | added-2026-12 | NGSL: headword is an inflected form of 'code' |
| settings | n | 32 | added-2026-12 | NGSL: headword is an inflected form of 'set' |
| directions | n | 34 | added-2026-12 | NGSL: headword is an inflected form of 'direction' |
| financing | n | 36 | added-2026-12 | NGSL: headword is an inflected form of 'finance' |
| e-mail | v | 39 | added-2026-12 | NGSL: headword is an inflected form of 'email' |
| deliverables | n | 40 | added-2026-12 | BSL: headword is an inflected form of 'deliverable' |
| written | adj | 40 | added-2026-12 | NGSL: headword is an inflected form of 'write' |
| ruling | n | 40 | added-2026-12 | NGSL: headword is an inflected form of 'rule' |
| billing | n | 43 | added-2026-12 | NGSL: headword is an inflected form of 'bill' |
| spending | n | 43 | added-2026-12 | NGSL: headword is an inflected form of 'spend' |
| findings | n | 44 | added-2026-12 | NGSL: headword is an inflected form of 'find' |
| merchandising | n | 44 | added-2026-12 | TSL: headword is an inflected form of 'merchandise' | BSL: headword is an inflected form of 'merchandise' |
| advanced | adj | 46 | added-2026-12 | NGSL: headword is an inflected form of 'advance' |
| limited | adj | 46 | added-2026-12 | NGSL: headword is an inflected form of 'limit' |
| hiking | n | 47 | added-2026-12 | TSL: headword is an inflected form of 'hike' |
| cosmetics | n | 48 | added-2026-12 | TSL: headword is an inflected form of 'cosmetic' |
| toiletries | n | 48 | added-2026-12 | TSL: headword is an inflected form of 'toiletry' |
| electronics | n | 53 | added-2026-12 | NGSL: headword is an inflected form of 'electronic' |
| liquids | n | 55 | added-2026-12 | NGSL: headword is an inflected form of 'liquid' |
| diverted | adj | 55 | added-2026-12 | BSL: headword is an inflected form of 'divert' |
| networking | n | 56 | added-2026-12 | NGSL: headword is an inflected form of 'network' |
