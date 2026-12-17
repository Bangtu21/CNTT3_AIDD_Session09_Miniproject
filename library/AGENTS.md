# Quy ước repo Thư viện sách (`library`)

## Lệnh
- `npm test`: chạy bộ test hợp đồng (`test/contract.test.js`, Node `--test`).
- `node scripts/try.js books`: chạy thử lệnh trên bản sao dữ liệu với `TODAY=2026-12-18` (dữ liệu thật trong `data/` không đổi).
- `node scripts/try.js search mang`: tìm sách theo từ khóa không dấu trên tên sách hoặc tác giả.
- `node scripts/try.js <lệnh 1> + <lệnh 2>`: chạy nhiều lệnh nối tiếp trên cùng bản sao dữ liệu.
- `node src/app.js <lệnh> [tham số]`: điểm chạy chính của ứng dụng CLI.

## Cấu trúc thư mục
- `src/`: mã nguồn CommonJS gồm `src/app.js` (CLI và `run`/`USAGE`), `src/store.js`, `src/dates.js`.
- `data/`: dữ liệu JSON thật của thư viện (`data/books.json`, `data/readers.json`, `data/loans.json`).
- `docs/`: tài liệu đặc tả và hợp đồng (`docs/contract.md`).
- `scripts/`: công cụ chạy thử (`scripts/try.js`).
- `test/`: bộ test hợp đồng (`test/contract.test.js`).

## Quy ước code
- Dùng Node thuần (CommonJS `require` / `module.exports`), không cài thêm gói ngoài.
- Đọc và ghi dữ liệu chỉ qua `readData` và `writeData` trong `src/store.js` (hỗ trợ biến môi trường `APP_DATA`).
- Lấy ngày hiện tại chỉ qua `today()` và xử lý ngày qua các hàm trong `src/dates.js` (ngày lưu `YYYY-MM-DD`, in `dd/mm/yyyy`).
- Mã sách, mã bạn đọc, mã phiếu nhập vào không phân biệt hoa thường và bỏ khoảng trắng hai đầu; kết quả in chuẩn chữ hoa theo dữ liệu.
- Thành công: in bằng `console.log`, mã thoát `0`; lỗi người dùng: in đúng 1 dòng bằng `console.error`, không ghi `console.log`, mã thoát `1`, giữ nguyên dữ liệu.
- Câu in ra, câu lỗi, thứ tự kiểm lỗi và khối `Cách dùng:` tuân thủ đúng `docs/contract.md`; thêm lệnh mới phải cập nhật `USAGE` trong `src/app.js`.

## Không được làm
- Không sửa tay các tệp trong `data/` (`books.json`, `readers.json`, `loans.json`).
- Không sửa `docs/contract.md`, `test/contract.test.js`, `scripts/try.js` và `package.json`.
- Không chạy `npm install` hay cài thêm thư viện ngoài.
- Không tự ý chạy `git add` hoặc `git commit` khi chưa được người dùng yêu cầu kiểm và chốt.
