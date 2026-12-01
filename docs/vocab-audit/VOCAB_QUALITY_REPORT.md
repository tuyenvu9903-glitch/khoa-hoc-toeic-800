# Báo cáo chất lượng: trước và sau nếu áp dụng đề xuất

> **Đã áp dụng ngày 2026-12-01.** Số liệu thực tế sau khi áp dụng: Core 611, High 609, Supporting 775, Low 6 (dự kiến là 611 / 610 / 775 / 5; chênh lệch do 'grounded' chuyển từ High sang Low chờ quyết định).

| Mức | Audit đầu (commit 71acc6d) | Sau khi sửa lỗi mã hóa | Nếu áp dụng đề xuất |
|---|---:|---:|---:|
| Core TOEIC | 591 (29.5%) | 592 (29.6%) | 611 (30.5%) |
| High Priority | 597 (29.8%) | 597 (29.8%) | 610 (30.5%) |
| Supporting | 722 (36.1%) | 722 (36.1%) | 775 (38.7%) |
| Low / cần xem xét | 91 (4.5%) | 90 (4.5%) | 5 (0.2%) |

Tổng vẫn là 2.001 headword. Ở nhóm D: 11 cụm gộp vào collocations của từ gốc, 11 từ bị bỏ khỏi danh sách headword, và 22 slot đó chuyển cho từ TSL.

## Đọc số liệu này thế nào

- Core tăng 19 chủ yếu do 22 từ thay thế đến từ TSL 1.2 (danh sách rút từ corpus tài liệu luyện TOEIC, không phải đề ETS). Đồng thời 4 từ bị hạ khỏi Core vì bằng chứng chỉ khớp mặt chữ, sai nghĩa. Mục tiêu là đúng nghĩa, không phải tỷ lệ Core.
- 'Supporting' tăng vì 51 từ có thật, hợp ngữ cảnh công sở nhưng không có bằng chứng tần suất: giữ lại để học bổ trợ.
- 5 từ (nhóm E) và 'grounded' cần bạn quyết định, nên vẫn tính ở mức Low.
- Danh sách tần suất không phân biệt nghĩa; mức ưu tiên đề xuất ở đây đã xét nghĩa trong app.

## Giới hạn còn lại

- Chưa đối chiếu Cambridge/Oxford từng từ.
- Wiktionary là từ điển cộng đồng: dùng để xác nhận từ có tồn tại và từ loại, không dùng làm bằng chứng tần suất.
- 22 từ thay thế chưa có dữ liệu chi tiết (dịch ví dụ, word family…) vì phần đó đang tạm dừng.
