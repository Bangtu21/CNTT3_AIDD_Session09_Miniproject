# Spec: Quản lý thư viện sách

Người duyệt: Bangtu21 · Trạng thái: đã duyệt

## User story

Là chị Ngọc phụ trách thư viện câu lạc bộ Đọc sách, mình muốn quản lý sách, mượn trả, theo dõi quá hạn và tìm sách nhanh theo từ khóa không dấu, để thay thế sổ tay và trả lời ngay bạn đọc sách còn hay hết.

## Các cách đã cân nhắc

- Đặt tên lệnh tìm kiếm là `search <từ khóa>` để đồng bộ với nhóm lệnh tiếng Anh (`books`, `borrow`, `return`, `overdue`), thay cho `find` hoặc `tim`.
- Tìm kiếm không phân biệt hoa thường và bỏ dấu tiếng Việt (kể cả `đ`/`Đ` thành `d`) trên cả tên sách và tên tác giả, ghép nhiều đối số sau lệnh thành một cụm từ khóa, giữ nguyên thứ tự trong dữ liệu.
- Hiển thị dòng kết quả giống hệt lệnh `books` (`<mã> | <tên> | <tác giả> | còn <số bản còn>/<số bản>`); không có kết quả in `Không tìm thấy sách phù hợp` với mã thoát `0`; thiếu hoặc rỗng từ khóa in `Cách dùng: node src/app.js search <từ khóa>` ra lỗi với mã thoát `1`.

## Tiêu chí chấp nhận

1. Liệt kê toàn bộ sách theo thứ tự dữ liệu: chạy `node scripts/try.js books` → in `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2`, mã thoát 0.
2. Mượn sách thành công với mã chữ thường và cập nhật số bản còn: chạy `node scripts/try.js borrow s03 bd05 + books` → in `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3`, mã thoát 0.
3. Lỗi mượn sách khi thiếu tham số: chạy `node scripts/try.js borrow S01` → in `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>`, mã thoát 1.
4. Lỗi mượn sách khi không có sách (kiểm tra trước mã bạn đọc): chạy `node scripts/try.js borrow S99 BD09` → in `Không có sách S99`, mã thoát 1.
5. Lỗi mượn sách khi không có bạn đọc: chạy `node scripts/try.js borrow S01 BD09` → in `Không có bạn đọc BD09`, mã thoát 1.
6. Lỗi mượn sách khi bạn đọc có phiếu quá hạn (kiểm tra trước hết bản): chạy `node scripts/try.js borrow S02 BD04` → in `BD04 có sách quá hạn, cần trả trước khi mượn`, mã thoát 1.
7. Lỗi mượn sách khi bạn đọc đang mượn đủ 3 cuốn: chạy `node scripts/try.js borrow S03 BD03` → in `BD03 đang mượn 3 cuốn, không mượn thêm được`, mã thoát 1.
8. Lỗi mượn sách khi sách đã hết bản: chạy `node scripts/try.js borrow S02 BD05` → in `Sách S02 đã hết bản`, mã thoát 1.
9. Trả sách đúng hạn với mã chữ thường: chạy `node scripts/try.js return pm004` → in `Đã trả phiếu PM004: S03 của BD03`, mã thoát 0.
10. Trả sách trễ hạn kèm số ngày trễ: chạy `node scripts/try.js return PM003` → in `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`, mã thoát 0.
11. Lỗi trả sách khi thiếu mã phiếu: chạy `node scripts/try.js return` → in `Cách dùng: node src/app.js return <mã phiếu>`, mã thoát 1.
12. Lỗi trả sách khi không có phiếu: chạy `node scripts/try.js return PM999` → in `Không có phiếu PM999`, mã thoát 1.
13. Lỗi trả sách khi phiếu đã được trả trước đó: chạy `node scripts/try.js return PM001` → in `Phiếu PM001 đã trả ngày 02/12/2026`, mã thoát 1.
14. Liệt kê phiếu quá hạn theo hạn sớm trước: chạy `node scripts/try.js overdue` → in `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày`, `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày`, mã thoát 0.
15. Không còn phiếu quá hạn sau khi đã trả hết: chạy `node scripts/try.js return PM003 + return PM009 + overdue` → in `Không có phiếu quá hạn`, mã thoát 0.
16. Tìm sách theo từ khóa tên sách không dấu, chữ thường: chạy `node scripts/try.js search mang` → in `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, mã thoát 0.
17. Tìm sách theo tên tác giả không dấu, chữ thường: chạy `node scripts/try.js search hung` → in `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, mã thoát 0.
18. Tìm sách với cụm nhiều từ không dấu bao gồm cả sách đã hết bản: chạy `node scripts/try.js search du lieu` → in `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`, mã thoát 0.
19. Tìm sách khi không có đầu sách nào khớp từ khóa: chạy `node scripts/try.js search python` → in `Không tìm thấy sách phù hợp`, mã thoát 0.
20. Lỗi tìm sách khi thiếu từ khóa: chạy `node scripts/try.js search` → in `Cách dùng: node src/app.js search <từ khóa>`, mã thoát 1.
21. Lỗi tìm sách khi từ khóa chỉ có khoảng trắng: chạy `node scripts/try.js search "   "` → in `Cách dùng: node src/app.js search <từ khóa>`, mã thoát 1.
22. Không gõ lệnh hoặc gõ lệnh lạ thì in khối cách dùng có cả lệnh mới: chạy `node scripts/try.js unknown` → in `Cách dùng:`, `search <từ khóa>`, mã thoát 1.

## Ngoài phạm vi

- Thêm, sửa, xóa sách hoặc bạn đọc qua dòng lệnh (chị Ngọc tự chỉnh trực tiếp tệp dữ liệu JSON).
- Tìm kiếm theo mã sách (`S01`), lọc riêng sách còn/hết, sắp xếp lại hoặc phân trang kết quả.
- Gia hạn hạn trả phiếu mượn, giao diện web/đồ họa hoặc xuất báo cáo ra tệp ngoài.
