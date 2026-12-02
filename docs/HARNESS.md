# Harness của dự án

Harness là phần khung quanh code để **máy tự kiểm tra thay người**: AI (hoặc người) sửa gì thì có thứ chạy
ngay, báo sai ở đâu, và chặn lại nếu còn sai. Nó có 4 lớp:

| Lớp | Câu hỏi nó trả lời | Ở dự án này |
|---|---|---|
| **Hướng dẫn** | AI cần biết luật gì trước khi làm? | `CLAUDE.md`, `.claude/rules/`, `docs/HANDOFF.md`, skills |
| **Cảm biến** | Làm sao biết là sai? | 37 file test (vitest), typecheck, `test-hooks.sh` |
| **Vòng phản hồi** | Sai thì ai báo, lúc nào? | Hook của Claude Code chạy tự động sau mỗi lần sửa và trước khi xong |
| **Chốt chặn** | Không cho cái sai đi tiếp | Hook chặn trước khi sửa, pre-commit, CI trước khi deploy |

## Mọi thứ nằm ở đâu

```
CLAUDE.md                     luật chung + bản đồ code (Claude đọc mỗi phiên)
.claude/
  settings.json               khai báo các hook bên dưới
  rules/
    content.md                luật nội dung, chỉ nạp khi làm việc trong web/src/data hoặc web/src/voice
    git-workflow.md           nhánh, stage, PR, tài khoản GitHub
    security.md               repo công khai: không secret, không dữ liệu cá nhân, giấy phép dữ liệu
  skills/                     quy trình theo yêu cầu: add-vocab, add-questions, ship
  agents/
    content-reviewer.md       "người soát đề": tìm câu có 2 đáp án đúng, giải thích sai, luật tuyệt đối
  hooks/
    session-start.sh          đầu phiên: nhánh, file chưa commit, Node, pre-commit bật chưa, tài khoản gh
    pre-edit.sh               trước khi sửa file: chặn api/, dist, fixture, package-lock, regex lookbehind
    pre-bash.sh               trước lệnh shell: chặn git add -A / ., --no-verify, force-push
    related-tests.sh          sau khi sửa web/src: chạy test liên quan tới file đó (~3 giây)
    verify-on-stop.sh         trước khi Claude báo xong: typecheck + toàn bộ test, đỏ thì không cho dừng
    node.sh                   tự chuyển sang Node 22 (máy mặc định Node 20, Vitest 5 cần 22)
    lib.sh                    đọc/ghi JSON của hook bằng node (không cần jq), bỏ phần thân heredoc khi xét lệnh
    test-hooks.sh             test cho chính các hook (npm run test:hooks)
.githooks/pre-commit          commit có đụng web/ thì chạy npm run check; đụng hook thì chạy test hook
web/src/compat.test.ts        không có regex lookbehind ở bất kỳ file nguồn nào
```

## Dùng hằng ngày

- `cd web && nvm use && npm install`: lần đầu trên máy mới. `npm install` cũng bật pre-commit.
- `npm run check`: typecheck, test và build, giống hệt CI. `npm run test:hooks`: kiểm tra các hook.
- Trong Claude Code: `/hooks` xem các hook đang chạy. Sau khi sửa `.claude/settings.json`, mở `/hooks` một lần
  hoặc mở lại phiên để nạp.
- Nhờ soát đề: "dùng agent content-reviewer soát các câu mới". Claude cũng được dặn tự gọi agent này trước
  khi báo xong việc nội dung (`.claude/rules/content.md`).

## So với mẫu "claude-engineering-harness"

Mẫu đó viết chung cho mọi dự án. Ở đây chỉ giữ phần có ích cho một site tĩnh nhiều nội dung:

| Mẫu | Ở đây | Vì sao |
|---|---|---|
| `rules/coding-standards.md`, `documentation.md` | Không tạo riêng | Đã có trong `CLAUDE.md` (Layout, Rules); chép lại sẽ lệch nhau |
| `rules/security.md`, `git-workflow.md` | Có | Có luật riêng của dự án (repo công khai, tài khoản gh, stage) |
| 8 skill chung (debugging, code-review…) | Giữ 3 skill riêng | Claude Code đã có sẵn `/code-review`, `/security-review`; skill chung không thêm gì |
| 6 agent (architect, tester…) | 1 agent `content-reviewer` | Lỗi hay gặp nhất là nội dung (câu 2 đáp án), không phải kiến trúc |
| `hooks/pre-edit, post-edit, pre-commit, session-audit` | Có đủ, viết cho dự án này | |
| `scripts/validate.sh, test.sh` | `npm run check`, `npm run test:hooks` | Đã có npm scripts |
| `tests/hook-tests` | `.claude/hooks/test-hooks.sh` | 27 ca: mỗi luật chặn có ca "chặn" và ca "cho qua", chạy cả khi máy không có `jq`, và kiểm tra `settings.json` trỏ đúng script |
| `CHANGELOG.md`, `docs/ARCHITECTURE.md`… | Không thêm | Lịch sử ở git và PR; kiến trúc đã có `docs/ARCHITECTURE.md` |

## Thêm luật mới thế nào

1. Gặp một lỗi lần thứ hai, hãy biến nó thành **test** (cảm biến) trước, ví dụ `compat.test.ts` cho lookbehind.
2. Nếu bắt được ngay lúc gõ thì tốt hơn, thêm vào `pre-edit.sh` hoặc `pre-bash.sh`, kèm 2 ca trong `test-hooks.sh`.
3. Luật cần hiểu ngữ cảnh (không kiểm bằng máy được) thì ghi vào `.claude/rules/` hoặc vào checklist của
   `content-reviewer`.
