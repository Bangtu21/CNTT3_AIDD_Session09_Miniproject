# Nhật ký Mini project 1

Đề đã chọn (`library`, `expenses` hoặc `room-booking`): library
Bản Antigravity: Antigravity IDE 2.10.0
Mô hình agent đã dùng: Hydrogen
Preset quyền (Settings > General > Global Permissions > Permission preset): Request Review
Hết hạn mức (nếu có, ghi từ lượt nào, phần nào tự làm): Không

## 1. Nhật ký làm việc với agent (AI-2)

Mỗi lượt gửi cho agent một dòng, đánh số 1, 2, 3... theo thứ tự gửi. Cột Bước ghi `Brainstorm`, `Plan` hoặc `Task k` (ví dụ `Task 3`). Lượt Brainstorm là các lượt hỏi đáp tới khi agent ghi spec; lượt Plan và lượt đầu của mỗi task gửi ở một hội thoại mới. Cột "Agent đáp" tóm tắt câu agent hỏi (giữ dấu ?), điều agent đề xuất, hoặc việc agent đã làm (tệp nào, lệnh nào, kết quả agent báo). Cột "Quyết định chốt" ghi điều đã chốt sau lượt đó (để trống nếu chưa chốt gì).

| Lượt | Bước | Mình gửi gì (tóm tắt) | Agent đáp: hỏi gì, đề xuất gì, làm gì | Quyết định chốt |
|---|---|---|---|---|
| 1 | Brainstorm | Lời giao mở hỏi đáp chuẩn của đề library | Đọc dự án và hỏi câu 1: đặt tên lệnh tìm sách mới là gì (`search`, `find` hay `tim`)? | Chọn tên lệnh `search <từ khóa>` |
| 2 | Brainstorm | Chọn lệnh `search <từ khóa>` | Hỏi câu 2: tìm trên tên sách và tác giả hay cả mã sách, có bỏ dấu không phân biệt hoa thường không? | Tìm trên tên sách và tác giả, không dấu, không hoa thường, gộp nhiều từ |
| 3 | Brainstorm | Chọn tìm trên tên sách và tác giả, không dấu, gộp từ | Hỏi câu 3: khi tìm thấy sách thì định dạng hiển thị tình trạng còn/hết như thế nào? | Dùng định dạng giống hệt lệnh `books` |
| 4 | Brainstorm | Chọn hiển thị giống định dạng lệnh `books` | Hỏi câu 4: xử lý và trả mã thoát ra sao khi thiếu từ khóa hoặc không tìm thấy sách? | Thiếu/rỗng từ khóa báo `Cách dùng:` mã thoát 1; không thấy in `Không tìm thấy sách phù hợp` mã thoát 0 |
| 5 | Brainstorm | Chọn xử lý lỗi và xác nhận ghi spec | Trình bày lại thiết kế, hỏi "Điều gì sai hoặc còn thiếu?" và ghi nháp `docs/specs/library.md` | Chốt đủ 4 lệnh hợp đồng và lệnh `search`, hoàn thiện spec để duyệt |
| 6 | Plan | Lời giao lập plan chuẩn cho `docs/specs/library.md` | Đọc spec, `contract.md`, `AGENTS.md` và ghi `docs/plans/library.md` gồm 5 task nhỏ kèm `Run:`/`Expected:` | Duyệt plan 5 task nhỏ để làm tuần tự |
| 7 | Task 1 | Làm Task 1 trong plan `docs/plans/library.md` | Tạo `src/library.js`, sửa `src/app.js` cho lệnh `books`, chạy `node scripts/try.js books` mã thoát 0 | Kiểm và nhận Task 1 |
| 8 | Task 2 | Làm Task 2 trong plan `docs/plans/library.md` | Thêm `borrowBook` vào `src/library.js` và nối `src/app.js`, chạy kiểm 7 trường hợp mượn và lỗi | Kiểm và nhận Task 2 |
| 9 | Task 3 | Làm Task 3 trong plan `docs/plans/library.md` | Thêm `returnBook` vào `src/library.js` và nối `src/app.js`, chạy kiểm trả đúng hạn, trễ 8 ngày và lỗi | Kiểm và nhận Task 3 |
| 10 | Task 4 | Làm Task 4 trong plan `docs/plans/library.md` | Thêm `listOverdue` vào `src/library.js` và nối `src/app.js`, chạy `overdue` và `npm test` đạt 18/18 ca | Kiểm và nhận Task 4 |
| 11 | Task 5 | Làm Task 5 trong plan `docs/plans/library.md` | Thêm `searchBooks`, cập nhật `USAGE` trong `src/app.js` và `AGENTS.md`, chạy kiểm `search` và `npm test` | Kiểm và nhận Task 5 |

## 2. Duyệt spec và plan (AI-0)

Mỗi chỗ đã đọc kỹ khi duyệt là một dòng: chỗ giữ nguyên vì đúng, chỗ tự sửa hoặc thêm. Cột Tài liệu ghi `Spec` hoặc `Plan`. Quyết định ghi `Giữ`, `Sửa` hoặc `Loại bỏ`. Lý do dẫn hợp đồng, dữ liệu hoặc lệnh đã chạy.

| STT | Tài liệu | Chỗ | Quyết định | Lý do |
|---|---|---|---|---|
| 1 | Spec | Quy định thứ tự 6 bước lỗi lệnh `borrow` (tiêu chí 3-8) | Giữ | Khớp thứ tự trong `docs/contract.md` và dữ liệu `BD03`, `BD04`, `S02` trong `data/loans.json` |
| 2 | Spec | Tiêu chí 11 và tiêu chí 22 trong `docs/specs/library.md` | Sửa | Bổ sung tiêu chí thiếu mã phiếu lệnh `return` và sửa tiêu chí 22 kiểm chuỗi `search <từ khóa>` để `check.mjs` đối chiếu đúng |
| 3 | Spec | Mục `## Ngoài phạm vi` và User story | Giữ | Đúng theo tin nhắn chị Ngọc: không thêm lệnh sửa/xóa sách, không phân trang/sắp xếp cầu kỳ |
| 4 | Plan | Thứ tự phụ thuộc và `Run:`/`Expected:` của 5 task trong `docs/plans/library.md` | Giữ | Task 1 tạo helper chung cho Task 2-5, mỗi task chỉ đổi phạm vi nhỏ và phủ đủ 22 tiêu chí spec |

## 3. Kiểm từng task (AI-0)

Mỗi task của plan một dòng, ghi sau khi đã tự chạy lệnh kiểm và đọc diff, trước khi commit task đó. Cột Commit ghi 7 ký tự đầu mã commit `Task k` (`git log --oneline`). Cột Ai làm ghi `Agent` hoặc `Tự làm` (khi hết hạn mức). Cột Lệnh kiểm ghi lệnh đã chạy trong dấu `` ` ``. Quyết định ghi `Giữ` (nhận bản agent), `Sửa` (sửa tay hoặc gửi một lượt `Còn lỗi:`) hoặc `Loại bỏ` (bỏ phần agent làm thừa hoặc sai). Ghi chú nói đã sửa gì, bỏ gì, vì sao.

| Task | Commit | Ai làm | Lệnh kiểm đã chạy | Kết quả | Quyết định | Ghi chú |
|---|---|---|---|---|---|---|
| Task 1 | 332c72e | Agent | `node scripts/try.js books` | In 8 dòng sách từ S01 đến S08, mã thoát 0 | Giữ | Đã đọc diff `src/app.js` và `src/library.js`, tách helper gọn, không sửa `data/` |
| Task 2 | 883d799 | Agent | `node scripts/try.js borrow s03 bd05 + books` | Tạo PM010, S03 còn 1/3 và 6 ca lỗi đúng câu, mã thoát khớp hợp đồng | Giữ | Đã đọc diff `borrowBook`, kiểm tra đúng thứ tự 6 lỗi và giữ nguyên mã gõ khi báo lỗi |
| Task 3 | 86a293d | Agent | `node scripts/try.js return pm004`, `node scripts/try.js return PM003` | Đúng hạn mã thoát 0, trễ 8 ngày mã thoát 0, 3 ca lỗi mã thoát 1 | Giữ | Đã đọc diff `returnBook`, kiểm tra `npm test` đạt 16/18 ca |
| Task 4 | 4a04538 | Agent | `node scripts/try.js overdue`, `node --test --test-reporter=tap` | In PM003 rồi PM009, trả hết báo không có phiếu quá hạn; 18/18 ca qua | Giữ | Đã đọc diff `listOverdue`, sắp xếp hạn sớm trước rồi mã phiếu tăng dần |
| Task 5 | e2011fe | Agent | `node scripts/try.js search mang`, `node scripts/try.js search du lieu`, `node --test --test-reporter=tap` | Tìm không dấu khớp chính xác, rỗng thoát 1, không thấy thoát 0; 18/18 ca qua | Giữ | Đã đọc diff `searchBooks`, `USAGE` ở `src/app.js` và lệnh ví dụ thêm ở `AGENTS.md` |

## 4. Yêu cầu đã gửi

Chép nguyên văn từng lượt đã gửi, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Mình muốn hỏi đáp trước khi làm, chưa viết code. Repo đã có hợp đồng 4 lệnh trong docs/contract.md (giữ nguyên, không đổi) và file quy ước AGENTS.md. Yêu cầu của chị Ngọc: "Thư viện câu lạc bộ đang ghi mượn trả bằng sổ tay, cuối tuần chị dò sổ mới biết ai giữ sách quá hạn. Em làm giúp chị chương trình mượn, trả sách theo quy định của câu lạc bộ. À, các bạn hay nhắn hỏi thư viện có sách về chủ đề này chủ đề kia không, chị toàn phải mở sổ dò từng dòng."
Hãy đọc dự án rồi hỏi mình từng câu một về phần chưa rõ, mỗi câu kèm vài phương án và phương án bạn khuyên. Dừng lại chờ mình trả lời; mình trả lời ngắn.
Khi đã đủ, nêu các cách làm kèm đề xuất để mình chọn, rồi trình bày lại thiết kế; cuối phần trình bày hỏi "Điều gì sai hoặc còn thiếu?".
Chỉ khi mình xác nhận mới ghi spec vào docs/specs/library.md. Dưới tiêu đề ghi một dòng "Người duyệt: (chờ) · Trạng thái: chờ duyệt". Ba mục: User story ("Là ..., mình muốn ..., để ..."); Tiêu chí chấp nhận (đánh số; mỗi tiêu chí ghi lệnh node scripts/try.js trong dấu backtick → kết quả in ra đúng từng chữ trong dấu backtick → mã thoát; có cả trường hợp lỗi); Ngoài phạm vi.
Không sửa tệp nào khác, không commit. Ghi spec xong thì dừng, chưa lập plan.

### Lượt 2
Chọn tên lệnh là `search <từ khóa>` để đồng bộ với nhóm lệnh tiếng Anh hiện có.

### Lượt 3
Tìm trên cả tên sách và tên tác giả, bỏ dấu tiếng Việt, không phân biệt hoa thường, gộp nhiều từ khóa sau lệnh thành một cụm.

### Lượt 4
Hiển thị kết quả giống hệt định dạng lệnh `books` (`<mã> | <tên> | <tác giả> | còn <còn>/<tổng>`).

### Lượt 5
Thiếu hoặc rỗng từ khóa thì báo `Cách dùng:` ra lỗi với mã thoát 1; không tìm thấy thì in `Không tìm thấy sách phù hợp` với mã thoát 0. Đồng ý ghi spec.

### Lượt 6
Lập plan cho spec đã duyệt docs/specs/library.md (mình đã sửa trực tiếp trong tệp và đã commit). Đọc lại spec, docs/contract.md và AGENTS.md rồi lưu plan vào docs/plans/library.md.
Đầu plan ghi một dòng **Spec:** `docs/specs/library.md`. Chia thành các task nhỏ, mỗi task có tiêu đề "### Task N: tên", mục **Files:** (Create hoặc Modify từng tệp), mục **Interfaces:** (Consumes chỉ nhắc task đứng trước; Produces), rồi các bước. Task nào cũng có dòng Run: với lệnh trong dấu backtick và dòng Expected: với kết quả cụ thể; không viết "chạy ổn", "đảm bảo...". Mỗi tiêu chí của spec phải có lệnh kiểm ở một task nào đó. Bước cuối của mỗi task là dừng để mình đọc diff, không có bước commit.
Không viết mã, không sửa tệp nào khác, không commit. Viết plan xong thì dừng, chưa làm theo plan.

### Lượt 7
Làm Task 1 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 8
Làm Task 2 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 9
Làm Task 3 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 10
Làm Task 4 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 11
Làm Task 5 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
