const { readData, writeData } = require('./store');
const { today, addDays, daysBetween, formatDate } = require('./dates');

/** Return a standardized single-line error payload. */
function errorResult(message) {
  return { code: 1, errors: [message] };
}

/** Trim whitespace from a user-supplied code or argument. */
function cleanInput(value) {
  return String(value ?? '').trim();
}

/** Normalize a code argument for case-insensitive matching against stored codes. */
function normalizeCode(value) {
  return cleanInput(value).toUpperCase();
}

/** Strip Vietnamese accents and normalize đ/Đ to lowercase ASCII for search matching. */
function unaccent(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

/** Compute remaining copies for a book from active (unreturned) loan records. */
function countAvailable(book, loans) {
  const activeLoans = loans.filter(loan => loan.book === book.code && loan.return_date === null).length;
  return book.copies - activeLoans;
}

/** Format one book summary line matching docs/contract.md. */
function formatBookLine(book, loans) {
  return `${book.code} | ${book.name} | ${book.author} | còn ${countAvailable(book, loans)}/${book.copies}`;
}

/** List all books in storage order with remaining copy counts. */
function listBooks() {
  const books = readData('books');
  const loans = readData('loans');
  return { code: 0, lines: books.map(book => formatBookLine(book, loans)) };
}

/** Generate the next 3-digit padded loan code (e.g., PM009 -> PM010). */
function nextLoanCode(loans) {
  const maxNumber = loans.reduce((max, loan) => {
    const parsed = Number(String(loan.code).replace(/\D/g, '')) || 0;
    return Math.max(max, parsed);
  }, 0);
  return 'PM' + String(maxNumber + 1).padStart(3, '0');
}

/** Borrow a book for a reader following all 6 validation checks in contract order. */
function borrowBook(bookInput, readerInput) {
  const rawBook = cleanInput(bookInput);
  const rawReader = cleanInput(readerInput);
  if (!rawBook || !rawReader) {
    return errorResult('Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>');
  }

  const books = readData('books');
  const readers = readData('readers');
  const loans = readData('loans');

  const book = books.find(item => item.code === normalizeCode(rawBook));
  if (!book) return errorResult(`Không có sách ${rawBook}`);

  const reader = readers.find(item => item.code === normalizeCode(rawReader));
  if (!reader) return errorResult(`Không có bạn đọc ${rawReader}`);

  const currentDay = today();
  const activeReaderLoans = loans.filter(loan => loan.reader === reader.code && loan.return_date === null);
  if (activeReaderLoans.some(loan => loan.due_date < currentDay)) {
    return errorResult(`${reader.code} có sách quá hạn, cần trả trước khi mượn`);
  }
  if (activeReaderLoans.length >= 3) {
    return errorResult(`${reader.code} đang mượn 3 cuốn, không mượn thêm được`);
  }
  if (countAvailable(book, loans) <= 0) {
    return errorResult(`Sách ${book.code} đã hết bản`);
  }

  const loanCode = nextLoanCode(loans);
  const dueDate = addDays(currentDay, 14);
  loans.push({
    code: loanCode,
    book: book.code,
    reader: reader.code,
    borrow_date: currentDay,
    due_date: dueDate,
    return_date: null,
  });
  writeData('loans', loans);
  return { code: 0, lines: [`Đã tạo phiếu ${loanCode}: ${book.code} cho ${reader.code}, hạn trả ${formatDate(dueDate)}`] };
}

/** Return a borrowed book by loan code, recording today's date and any overdue days. */
function returnBook(loanInput) {
  const rawLoan = cleanInput(loanInput);
  if (!rawLoan) {
    return errorResult('Cách dùng: node src/app.js return <mã phiếu>');
  }

  const loans = readData('loans');
  const loan = loans.find(item => item.code === normalizeCode(rawLoan));
  if (!loan) return errorResult(`Không có phiếu ${rawLoan}`);
  if (loan.return_date !== null) {
    return errorResult(`Phiếu ${loan.code} đã trả ngày ${formatDate(loan.return_date)}`);
  }

  const currentDay = today();
  loan.return_date = currentDay;
  writeData('loans', loans);

  const lateDays = daysBetween(loan.due_date, currentDay);
  const lateSuffix = lateDays > 0 ? ` (trễ ${lateDays} ngày)` : '';
  return { code: 0, lines: [`Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader}${lateSuffix}`] };
}

/** List all unreturned overdue loans ordered by earliest due date then loan code. */
function listOverdue() {
  const currentDay = today();
  const overdueLoans = readData('loans')
    .filter(loan => loan.return_date === null && loan.due_date < currentDay)
    .sort((a, b) => a.due_date.localeCompare(b.due_date) || a.code.localeCompare(b.code));

  if (!overdueLoans.length) {
    return { code: 0, lines: ['Không có phiếu quá hạn'] };
  }

  const lines = overdueLoans.map(
    loan => `${loan.code} | ${loan.book} | ${loan.reader} | hạn ${formatDate(loan.due_date)} | trễ ${daysBetween(loan.due_date, currentDay)} ngày`
  );
  return { code: 0, lines };
}

/** Search books by accent-insensitive, case-insensitive substring on title or author. */
function searchBooks(rawKeyword) {
  const keyword = unaccent(rawKeyword).replace(/\s+/g, ' ');
  if (!keyword) {
    return errorResult('Cách dùng: node src/app.js search <từ khóa>');
  }

  const books = readData('books');
  const loans = readData('loans');
  const matches = books.filter(
    book => unaccent(book.name).includes(keyword) || unaccent(book.author).includes(keyword)
  );

  if (!matches.length) {
    return { code: 0, lines: ['Không tìm thấy sách phù hợp'] };
  }
  return { code: 0, lines: matches.map(book => formatBookLine(book, loans)) };
}

module.exports = {
  cleanInput,
  normalizeCode,
  unaccent,
  countAvailable,
  formatBookLine,
  listBooks,
  borrowBook,
  returnBook,
  listOverdue,
  searchBooks,
};
