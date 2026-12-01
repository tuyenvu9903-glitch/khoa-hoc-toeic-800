# TOEIC 800: báo cáo review toàn diện (2026-12-01)

Phạm vi: mã nguồn và dữ liệu ở commit `e6feb8e` (bản đang chạy trên GitHub Pages), cộng phần dữ liệu chi tiết
từ vựng đang làm dở trên máy (chưa commit, ghi rõ ở từng chỗ). Số liệu dưới đây đếm trực tiếp từ dữ liệu
trong code, không lấy từ README. Giao diện được mở và thao tác thật trong trình duyệt ở 375×812 (mobile),
768×1024 (tablet) và 800×600 (desktop).

Không có dữ liệu nào bị sửa hay xóa trong đợt review này.

## 1. Tổng quan

Web tĩnh React + TypeScript, chạy hoàn toàn trên trình duyệt, lưu tiến độ trong localStorage, deploy GitHub Pages.
Lộ trình 56 ngày khóa theo ngày; mỗi ngày gồm từ vựng → bài ngữ pháp → nghe → đọc, kèm mini test cuối tuần, sổ lỗi,
lặp lại ngắt quãng (SRS), gamification và giọng "Tám". Nghe dùng giọng đọc của trình duyệt (Speech Synthesis).

**Kết luận ngắn:** khóa học dùng tốt cho **2 tuần nền tảng đầu** và làm công cụ học từ vựng/ngữ pháp hằng ngày.
Nhưng **chưa đủ để coi là khóa luyện thi hoàn chỉnh cho mục tiêu 800**, vì 3 phần quyết định điểm đều còn rất
mỏng: Part 3/4, Part 7 nhiều đoạn, và đề thi thử đầy đủ.

## 2. Nội dung thực tế (đếm từ code)

| Hạng mục | Thực tế | Một đề thật cần | Ghi chú |
|---|---:|---:|---|
| Bài ngữ pháp | 56 (đủ 56 ngày) | – | 28 bài có mẹo "Thấy → Chọn" (ngày 1–28); mỗi bài 3 câu kiểm tra nhanh |
| Headword từ vựng | 2.001 | – | Core 611 · High 609 · Supporting 775 · Low 6 |
| Part 1 (tranh) | 28 | 6 | Ảnh Unsplash có ghi nguồn; 2 tranh/ngày, chỉ dùng cho ngày 1–14 |
| Part 2 | 94 (24 ngân hàng + 70 trong day pack) | 25 | 8 dạng: who/what/where/when/why/how/yes-no/choice |
| Part 3 (hội thoại) | **6 bộ = 18 câu** | 13 bộ = 39 câu | 5 bộ 2 người, 1 bộ 3 người |
| Part 4 (bài nói) | **5 bộ = 15 câu** | 10 bộ = 30 câu | |
| Part 5 | 112 (42 + 70) | 30 | 7 mã kỹ năng; không trùng câu |
| Part 6 | 6 đoạn = 24 câu | 4 đoạn = 16 câu | có câu chèn câu |
| Part 7 | **19 đoạn = 58 câu, tất cả đoạn đơn** | 54 câu, trong đó 5 bộ nhiều đoạn | 83–118 từ/đoạn; **0 đoạn kép, 0 đoạn ba** |
| Đề thi thử đầy đủ 200 câu | **0** | 3 (yêu cầu) | chỉ có đề rút gọn khoảng 50 câu, trộn ngẫu nhiên |
| Mini test | 8 (ngày 7, 14 … 56) | – | khoảng 20 câu, lấy từ ngân hàng |
| Truyện song ngữ | 28 (ngày 1–28) | – | không bắt buộc |
| Day pack (nghe + đọc riêng theo chủ đề) | **14 (ngày 1–14)** | – | ngày 15–56 chỉ có từ vựng riêng |

## 3. Chất lượng từng phần (chấm theo bằng chứng)

| Hạng mục | Điểm /10 | Căn cứ |
|---|---:|---|
| Ngữ pháp | **6** | Đủ 56 chủ đề và bao phủ phần lớn Part 5/6. Có 4 lỗi mẹo quá tuyệt đối, gắn mã kỹ năng sai ở nhiều bài, ít câu luyện theo đúng chủ đề |
| Từ vựng | **6** | 2.001 headword có nguồn, trạng thái xác minh và review đã duyệt. Nhưng IPA, dịch ví dụ, word family, collocation **chưa có trên site** (mới làm 710/2.001 ở bản nháp); 38% từ không có paraphrase |
| Lộ trình 56 ngày | **5** | Ngày nào cũng có từ mới và bài ngữ pháp. Ngày 1–14 có nội dung nghe/đọc riêng; ngày 15–56 lặp ngân hàng chung; tuần 5–8 dùng lại cùng "ý chính" cho 6 ngày mỗi tuần |
| Listening | **3** | Part 3/4 chỉ đủ khoảng một nửa của **một** đề; chỉ có giọng đọc trình duyệt; không có dạng câu hỏi biểu đồ/hàm ý |
| Reading | **4** | Part 5/6 đủ số lượng. Part 7 thiếu hẳn dạng nhiều đoạn, đoạn ngắn hơn đề thật, chỉ có 3 dạng câu hỏi |
| Thi thử | **1** | Không có đề 200 câu; đề rút gọn mất toàn bộ bài khi tải lại trang |
| Giao diện | **7** | Tablet/desktop ổn, có sao lưu/khôi phục. Trang chủ tràn ngang trên mobile; phòng thi không cảnh báo rời trang; không báo khi máy không có giọng đọc |
| Kỹ thuật | **7** | Typecheck, 206 test, build và deploy đều đạt; có validator dữ liệu. Không có E2E; gói JS 1,24 MB |

Các điểm này là đánh giá nội bộ theo bằng chứng ở trên, **không phải** chứng nhận đạt chuẩn ETS.

## 4. Đã hoàn thành

- Lộ trình 56 ngày có khóa ngày, kế hoạch "Hôm nay", bước học theo thứ tự.
- 56 bài ngữ pháp; bài phải học xong mới được luyện Part 5.
- Kho 2.001 từ: lịch theo ngày, SRS, Learn (2 chiều + gõ từ), test theo ngày (đạt 80%), 2 game; kiểm toán nguồn (TSL/BSL/NGSL/WordNet/Wiktionary), metadata nguồn cho từng từ, validator.
- Part 1 dùng ảnh thật có ghi nguồn; Part 6 có câu chèn câu.
- Bộ máy thi: phiếu trả lời, nghe tự chạy một lần, cửa sổ trả lời có giờ, Đọc có giờ và tự nộp, chấm theo Part, giải thích sau khi nộp. Trang thi ghi rõ điểm quy đổi là **ước lượng, không phải điểm ETS**.
- Sổ lỗi, thống kê kỹ năng yếu, sao lưu/khôi phục/chuyển máy, gamification.
- CI: typecheck + test + build + deploy mỗi lần push.

## 5. Mới hoàn thành một phần

| Tính năng | Đã có | Còn thiếu |
|---|---|---|
| Chi tiết từ vựng (IPA, dịch ví dụ, family, collocation, CEFR, Part) | IPA cho 2.001 từ (CMUdict) và dữ liệu cho 710 từ, **chưa commit** | 1.291 từ; giao diện thẻ từ; 3 cụm chờ gộp collocation |
| Dạng ôn từ | EN→VI, VI→EN, gõ từ, test ngày, game | nghe chọn từ, điền câu, collocation, phân biệt dạng từ, paraphrase, ôn từ sai |
| Mẹo ngữ pháp | ngày 1–28 | ngày 29–56 |
| Truyện song ngữ | ngày 1–28 | ngày 29–56 (không bắt buộc) |
| Nội dung riêng theo ngày | ngày 1–14 | ngày 15–56 (nghe/đọc theo chủ đề ngày) |
| Thi thử | đề rút gọn khoảng 50 câu | đề 200 câu; lưu phiên thi; cảnh báo rời trang |

## 6. Chưa có

- **Đề thi thử đầy đủ 200 câu / 120 phút: 0/3.** Nút "Full test 200 câu" đang khóa với dòng "Đang soạn đề gốc".
- Part 7 đoạn kép/đoạn ba (mã kỹ năng `R.P7.double`, `R.P7.triple` đã khai báo nhưng chưa có câu nào).
- Audio thu âm/tổng hợp có giấy phép cho phần Nghe (hiện chỉ có Speech Synthesis của trình duyệt).
- Bài kiểm tra đầu vào (diagnostic) và cá nhân hóa lộ trình theo kết quả.
- Chế độ thời lượng học (1–2 giờ, 3–4 giờ…).
- E2E test.

## 7. Lỗi kiến thức

| Vị trí | Vấn đề | Đề xuất |
|---|---|---|
| Mẹo ngày 2 | "Sau the/a/your… → **luôn** là danh từ". Sai khi chỗ trống đứng trước danh từ (*the **recent** report*); tự mâu thuẫn với mẹo thứ 3 của chính bài | bỏ "luôn", thêm ngoại lệ |
| Mẹo ngày 1 | "is/was + ___ (hết câu) → tính từ". Bỏ sót bị động V3 (*was **approved***), rất hay gặp ở Part 5 | thêm "hoặc V3 nếu chủ ngữ bị tác động" |
| Mẹo ngày 3 | "recently / for → have + V3". Cả hai đều dùng với quá khứ đơn (*recently **opened***, *worked there **for** two years*) | ghi ngoại lệ |
| Mẹo ngày 9 | "Chủ ngữ là vật → bị động". Sai với nội động từ (*The package **arrived***) | dẫn chiếu bài ngày 47 |
| Mẹo ngày 1 | "___ + danh từ → tính từ". Bỏ sót danh từ ghép (*a **sales** report*), là chủ đề của bài ngày 36 | ghi ngoại lệ |
| Mẹo ngày 5 | đường phố → "on", nhưng địa chỉ có số nhà dùng "at" (*at 25 Main Street*) | ghi ngoại lệ |
| Part 5 `p5-pv-05` | "Your order ------- within three business days." Đáp án *will be shipped*, nhưng *will ship* cũng đúng (tiếng Anh Mỹ) → **2 đáp án đúng** | thay phương án nhiễu |
| Mã kỹ năng bài ngữ pháp | 56 bài chỉ dùng 7 mã. Ví dụ "So sánh" gắn `wordform`, "Đại từ" gắn `sva`, "Đại từ quan hệ" và "Mệnh đề danh từ" gắn `conj`, "Câu điều kiện" gắn `tense`. Luyện Part 5 sau bài lấy câu khác chủ đề; thống kê điểm yếu bị gộp sai | thêm mã con và câu luyện riêng cho từng chủ đề |
| Thiếu chủ đề | động từ khuyết thiếu, mạo từ/từ hạn định, câu tường thuật, cấu trúc song song, đồng vị ngữ; câu gián tiếp và câu hỏi đuôi chưa có trong Part 2 | bổ sung |

Đây là kết quả soát mẹo và **11 câu Part 5 chọn ngẫu nhiên**, chưa soát hết 112 câu Part 5, 56 bài và 168 câu kiểm tra nhanh.
Tỷ lệ lỗi gặp trong mẫu (1/11) cho thấy cần soát toàn bộ ngân hàng câu hỏi.

## 8. Lỗi dữ liệu

- Từ vựng: 6 từ chờ quyết định (pop-up, cc, markdown, upfront, two-factor authentication, grounded); 2 từ chưa xác minh được giữ có chủ đích; 17 từ có từ loại khác WordNet; 54 headword dạng chia đã kiểm theo nghĩa và giữ lại.
- 759/2.001 từ (38%) không có paraphrase.
- Tỷ lệ từ loại lệch: danh từ 65%, động từ 15%, tính từ 13%, trạng từ 2%.
- Tuần 5–8: 33 bộ "ý chính" khác nhau cho 56 ngày (6 ngày mỗi tuần dùng chung); tiêu đề ngày đổi nhưng nội dung nghe/đọc lấy chung ngân hàng.
- Part 3/4: không có dạng "look at the graphic" và "why does the speaker say…"; Part 2 thiếu câu hỏi đuôi, câu phủ định, câu gián tiếp, câu đề nghị/mời.
- Part 7: chỉ có các dạng chi tiết (42), suy luận (12), paraphrase (4); không có NOT/EXCEPT, từ đồng nghĩa trong ngữ cảnh, chèn câu, liên kết nhiều tài liệu.
- Giọng "Tám": câu đùa "trống trơn **như ví cuối tháng**" xuất hiện ở 5 chỗ (`voice/copy.ts`, `ProgressPage`, `AchievementsPage`). Câu này đùa về tiền bạc, trái quy tắc giọng điệu trong `CLAUDE.md`.

## 9. Lỗi kỹ thuật (đã kiểm tra trên trình duyệt)

| Mức | Lỗi | Bằng chứng |
|---|---|---|
| Cao | Máy không có giọng đọc thì phần Nghe **câm hoàn toàn**: đề vẫn chạy, không báo gì | trình duyệt kiểm tra có `speechSynthesis.getVoices().length = 0`; Part 1 câu 1 trôi qua không có tiếng |
| Cao | Tải lại trang trong phòng thi **mất cả bài**: không cảnh báo, không khôi phục phiên | đã thử: chọn đáp án → tải lại → về trang chọn đề |
| Trung bình | Trang chủ tràn ngang trên mobile (rộng 626px ở màn 375px) | cột chính của lưới thiếu `min-w-0`, dòng mô tả bị `truncate` đẩy cả cột rộng ra |
| Thấp | Thanh điều hướng vẫn hiện trong phòng thi, dễ bấm nhầm rời bài | ảnh chụp tablet |
| Thấp | 1 nút không có tên truy cập (trang Tiến độ) | kiểm tra DOM |
| Thấp | Gói JS 1,24 MB, chưa tách chunk | cảnh báo build |
| Thông tin | Test chi tiết từ vựng fail trên máy | do dữ liệu nháp chưa commit (710/2.001); phạm vi đã commit: 206/206 test qua |

Kiểm tra đạt:
- Tablet (768px): không trang nào tràn ngang.
- Mọi trang có đúng 1 `h1`; ảnh đều có alt.
- Đáp án đúng/sai có chữ đi kèm, không chỉ dùng màu.
- Tiến độ còn nguyên sau nhiều lần tải lại.
- Có sao lưu, khôi phục, chuyển máy.
- Site live trả về HTTP 200; 3 lần deploy gần nhất đều thành công.

## 10. Danh sách ưu tiên sửa

1. **Part 3/4:** thêm ít nhất 33 hội thoại + 25 bài nói nữa, đủ cho 3 đề (39 + 30 bộ), kèm dạng câu hỏi biểu đồ/hàm ý; gắn vào ngày 15–56.
2. **Part 7:** viết đoạn kép/đoạn ba (tối thiểu 15 bộ) và đoạn đơn dài hơn; thêm dạng NOT/EXCEPT, từ trong ngữ cảnh, chèn câu.
3. **3 đề thi thử 200 câu** không trùng nhau (cần xong mục 1–2 trước), có lưu phiên và cảnh báo rời trang.
4. **Audio:** báo rõ khi không có giọng đọc và gợi ý trình duyệt khác; tính tới audio thu sẵn có giấy phép.
5. Sửa các lỗi kiến thức ở mục 7; soát toàn bộ 112 câu Part 5 và 168 câu kiểm tra nhanh.
6. Mã kỹ năng chi tiết cho ngữ pháp, kèm câu luyện theo đúng chủ đề.
7. Hoàn tất chi tiết từ vựng (1.291 từ còn lại) và giao diện thẻ từ; thêm các dạng ôn mới vào SRS.
8. Sửa tràn mobile ở trang chủ; ẩn điều hướng trong phòng thi; đặt tên cho nút còn thiếu.
9. Bài kiểm tra đầu vào; nội dung riêng cho ngày 15–56; mẹo ngữ pháp ngày 29–56.
10. E2E test cho các luồng chính; tách chunk.
11. Thay câu đùa "ví cuối tháng" theo quy tắc giọng điệu.

## 11. Khả năng phục vụ mục tiêu 800

- **Hiện tại:** phù hợp cho người khoảng 400–550 học nền tảng từ vựng và ngữ pháp Part 5. Học viên dùng app làm nguồn duy nhất sẽ thiếu luyện **Part 3/4 và Part 7 nhiều đoạn**, đúng hai phần quyết định để vượt 700–800. App cũng chưa có đề thi đầy đủ để đo mức sẵn sàng.
- **Điều kiện tối thiểu để gọi là khóa 800:** xong ưu tiên 1–5 ở trên. Kể cả khi đó, mức sẵn sàng chỉ nên đánh giá qua nhiều lần thi thử, và điểm vẫn là ước lượng nội bộ.
- **Trong lúc chờ:** nên ghi rõ trên app rằng người học cần luyện thêm đề thật cho Part 3/4/7. Dashboard đã có chỗ nhập điểm từ đề ngoài.

Báo cáo này không khẳng định đạt chuẩn ETS. Mọi số liệu đều đếm từ code và dữ liệu, hoặc ghi nhận khi thao tác trên trình duyệt.
