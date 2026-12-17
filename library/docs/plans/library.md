# Plan: Quản lý thư viện sách

**Spec:** `docs/specs/library.md`

### Task 1: Chuẩn hóa dữ liệu và lệnh `books`

**Files:**
- Create: `src/library.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `readData` từ `src/store.js`
- Produces: `normalizeCode`, `unaccent`, `countAvailable`, `formatBookLine`, `listBooks`

Các bước:
1. Tạo `src/library.js` với `normalizeCode(value)` (bỏ khoảng trắng hai đầu, chuyển chữ hoa), `unaccent(text)` (bỏ dấu tiếng Việt chuẩn NFD, đổi `đ`/`Đ` thành `d`, chuyển chữ thường), `countAvailable(book, loans)`, `formatBookLine(book, loans)` và `listBooks()`.
2. Cập nhật `run(params)` trong `src/app.js` để điều phối lệnh `books` gọi `listBooks()` và trả `{ code: 0, lines }`.
3. Chạy kiểm tra lệnh `books` và đọc lại `git diff` trước khi dừng.

Run: `node scripts/try.js books`
Expected: in 8 dòng sách từ `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` đến `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2`, `mã thoát 0`

---

### Task 2: Lệnh `borrow` mượn sách theo quy định

**Files:**
- Modify: `src/library.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `normalizeCode`, `countAvailable` từ Task 1; `readData`, `writeData` từ `src/store.js`; `today`, `addDays` từ `src/dates.js`
- Produces: `borrowBook`

Các bước:
1. Trong `src/library.js`, viết `borrowBook(bookInput, readerInput)` kiểm tra đủ 6 bước lỗi đúng thứ tự của `docs/contract.md`: thiếu tham số, không có sách, không có bạn đọc, bạn đọc có phiếu quá hạn (`return_date === null && due_date < today()`), bạn đọc đang giữ 3 cuốn chưa trả, sách hết bản.
2. Khi hợp lệ: sinh mã `PMxxx` từ số phiếu lớn nhất cộng 1, tạo bản ghi `borrow_date = today()`, `due_date = addDays(today(), 14)`, `return_date = null`, lưu `loans` qua `writeData`.
3. Nối lệnh `borrow` trong `src/app.js`, chạy các lệnh kiểm (bao gồm tiêu chí 2–8 của spec) và dừng để đọc diff.

Run: `node scripts/try.js borrow s03 bd05 + books`
Expected: in `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` và `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3`, `mã thoát 0`

Run: `node scripts/try.js borrow S01`
Expected: in `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>`, `mã thoát 1`

Run: `node scripts/try.js borrow S99 BD09`
Expected: in `Không có sách S99`, `mã thoát 1`

Run: `node scripts/try.js borrow S01 BD09`
Expected: in `Không có bạn đọc BD09`, `mã thoát 1`

Run: `node scripts/try.js borrow S02 BD04`
Expected: in `BD04 có sách quá hạn, cần trả trước khi mượn`, `mã thoát 1`

Run: `node scripts/try.js borrow S03 BD03`
Expected: in `BD03 đang mượn 3 cuốn, không mượn thêm được`, `mã thoát 1`

Run: `node scripts/try.js borrow S02 BD05`
Expected: in `Sách S02 đã hết bản`, `mã thoát 1`

---

### Task 3: Lệnh `return` trả sách và tính trễ hạn

**Files:**
- Modify: `src/library.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `normalizeCode` từ Task 1; `readData`, `writeData` từ `src/store.js`; `today`, `daysBetween`, `formatDate` từ `src/dates.js`
- Produces: `returnBook`

Các bước:
1. Trong `src/library.js`, viết `returnBook(loanInput)` kiểm theo thứ tự: thiếu mã phiếu, không có phiếu, phiếu đã trả (`return_date !== null`).
2. Khi hợp lệ: gán `return_date = today()`, lưu qua `writeData`; nếu `daysBetween(loan.due_date, todayDate) > 0` thì nối thêm ` (trễ <n> ngày)` vào câu kết quả.
3. Nối lệnh `return` trong `src/app.js`, chạy các lệnh kiểm (tiêu chí 9–12 của spec) và dừng để đọc diff.

Run: `node scripts/try.js return pm004`
Expected: in `Đã trả phiếu PM004: S03 của BD03`, `mã thoát 0`

Run: `node scripts/try.js return PM003`
Expected: in `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`, `mã thoát 0`

Run: `node scripts/try.js return`
Expected: in `Cách dùng: node src/app.js return <mã phiếu>`, `mã thoát 1`

Run: `node scripts/try.js return PM999`
Expected: in `Không có phiếu PM999`, `mã thoát 1`

Run: `node scripts/try.js return PM001`
Expected: in `Phiếu PM001 đã trả ngày 02/12/2026`, `mã thoát 1`

---

### Task 4: Lệnh `overdue` liệt kê phiếu quá hạn

**Files:**
- Modify: `src/library.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `returnBook` từ Task 3; `readData` từ `src/store.js`; `today`, `daysBetween`, `formatDate` từ `src/dates.js`
- Produces: `listOverdue`

Các bước:
1. Trong `src/library.js`, viết `listOverdue()` lọc các phiếu chưa trả có `due_date < today()`, sắp theo `due_date` tăng dần rồi `code` tăng dần.
2. Trả về các dòng `<mã phiếu> | <mã sách> | <mã bạn đọc> | hạn <dd/mm/yyyy> | trễ <n> ngày`, hoặc `Không có phiếu quá hạn` nếu rỗng.
3. Nối lệnh `overdue` vào `src/app.js`, chạy các lệnh kiểm (tiêu chí 13–14 của spec) cùng bộ test hợp đồng và dừng để đọc diff.

Run: `node scripts/try.js overdue`
Expected: in `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày` và `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày`, `mã thoát 0`

Run: `node scripts/try.js return PM003 + return PM009 + overdue`
Expected: in `Không có phiếu quá hạn`, `mã thoát 0`

Run: `npm test`
Expected: 18/18 ca `pass`

---

### Task 5: Lệnh `search` tìm sách không dấu và cập nhật `AGENTS.md`

**Files:**
- Modify: `src/library.js`
- Modify: `src/app.js`
- Modify: `AGENTS.md`

**Interfaces:**
- Consumes: `unaccent`, `countAvailable`, `formatBookLine` từ Task 1; `readData` từ `src/store.js`
- Produces: `searchBooks`

Các bước:
1. Trong `src/library.js`, viết `searchBooks(rawKeyword)` chuẩn hóa từ khóa bằng `unaccent`; nếu rỗng sau khi trim thì trả lỗi `Cách dùng: node src/app.js search <từ khóa>` mã thoát `1`.
2. Lọc các sách trong `books.json` có `unaccent(book.name)` hoặc `unaccent(book.author)` chứa chuỗi từ khóa, giữ nguyên thứ tự dữ liệu, định dạng qua `formatBookLine`; nếu không khớp sách nào thì trả `Không tìm thấy sách phù hợp` mã thoát `0`.
3. Cập nhật `USAGE` và lệnh `search` trong `src/app.js` (nối `params.slice(1).join(' ')`), thêm dòng ví dụ `node scripts/try.js search mang` vào mục Lệnh của `AGENTS.md`.
4. Chạy các lệnh kiểm cho tiêu chí 15–22 và `npm test`, đọc diff rồi dừng.

Run: `node scripts/try.js search mang`
Expected: in `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, `mã thoát 0`

Run: `node scripts/try.js search hung`
Expected: in `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, `mã thoát 0`

Run: `node scripts/try.js search du lieu`
Expected: in `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1` và `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`, `mã thoát 0`

Run: `node scripts/try.js search python`
Expected: in `Không tìm thấy sách phù hợp`, `mã thoát 0`

Run: `node scripts/try.js search`
Expected: in `Cách dùng: node src/app.js search <từ khóa>`, `mã thoát 1`

Run: `node scripts/try.js search "   "`
Expected: in `Cách dùng: node src/app.js search <từ khóa>`, `mã thoát 1`

Run: `node scripts/try.js unknown`
Expected: in khối `Cách dùng:` có dòng `node src/app.js search <từ khóa>`, `mã thoát 1`

Run: `npm test`
Expected: 18/18 ca `pass`
