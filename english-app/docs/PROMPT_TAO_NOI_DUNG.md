# Mẫu lệnh để AI viết thêm bài học

Dùng mẫu này để tạo một bài mới (10 từ + 1 điểm ngữ pháp). Sau khi AI trả về, dán vào `www/js/course.js` rồi chạy `npm run check`.

## Lệnh gửi cho AI

```
Bạn là giáo viên tiếng Anh cho người Việt, trình độ [A0 / A1 / A2 / B1 ...].
Viết BÀI số [N] của cấp [X] với chủ đề: [chủ đề].

Yêu cầu bắt buộc:
1. Đúng 10 từ tiếng Anh, cùng chủ đề. Không lặp lại từ của các bài trước.
2. Mỗi từ có: en (tiếng Anh), vi (nghĩa tiếng Việt ngắn), ipa (phiên âm), emoji, và một câu ví dụ.
3. Câu ví dụ chỉ dùng:
   - các từ đã học ở các bài trước và ở bài này,
   - các từ chức năng của điểm ngữ pháp được phép (xem mục "allow" bên dưới).
   Không dùng từ nào ngoài hai nhóm trên.
4. Câu ví dụ được chia thành các cụm (enChunks, viChunks) để người học ghép câu.
   Ghép các cụm bằng dấu cách phải đúng bằng câu gốc (en và vi).
5. Điểm ngữ pháp của bài: [tên điểm ngữ pháp], có: pattern, explain (giải thích bằng tiếng Việt, dễ hiểu),
   tip (3 dòng ngắn), examples (ít nhất 2 câu), allow (danh sách từ chức năng được phép dùng).
6. Truyện (nếu có): chỉ dùng từ đến hết bài [N]. Mỗi câu có en và vi. Có 4 câu trắc nghiệm,
   đáp án tiếng Việt, answer là chỉ số đúng (bắt đầu từ 0).

Trả về DUY NHẤT một khối JavaScript theo mẫu dưới đây, không giải thích thêm.
```

## Mẫu đầu ra

```js
// Thêm vào mảng lessons trong course.js
L(11, 'Tên chủ đề', '🎯', 'g11', [
  W('word', 'nghĩa', '/ipa/', '🎯', 'Câu ví dụ.', 'Câu tiếng Việt.', ['Câu', 'ví dụ.'], ['Câu', 'tiếng Việt.']),
  // ... đủ 10 từ
]),

// Thêm vào mảng grammar trong course.js
{ id: 'g11', lessonNo: 11, title: 'Tên ngữ pháp', pattern: 'công thức',
  explain: 'Giải thích ngắn bằng tiếng Việt.',
  tip: 'dòng 1\ndòng 2\ndòng 3',
  examples: [{ en: 'Ví dụ một.', vi: 'Nghĩa một.' }, { en: 'Ví dụ hai.', vi: 'Nghĩa hai.' }],
  allow: ['từ', 'chức', 'năng'] },

// Thêm vào mảng stories trong course.js (nếu có)
{ id: 's03', title: 'Tên truyện', icon: '🕵️', level: 'A0', requiresLesson: 11,
  lines: [{ en: 'Câu một.', vi: 'Nghĩa một.' }, /* ... */],
  questions: [{ q: 'Câu hỏi?', options: ['A', 'B', 'C', 'D'], answer: 0 }, /* ... 4 câu */] },
```

## Lưu ý khi kiểm tra

- Mỗi bài phải có đúng 10 từ. Mỗi từ có đúng một câu ví dụ.
- Câu ví dụ phải chứa chính từ đó (không cần đúng dạng, ví dụ "sit" và "sits" đều được).
- `npm run check` sẽ báo nếu:
  - enChunks hoặc viChunks ghép không khớp câu gốc,
  - truyện có từ chưa được học,
  - thiếu ngữ pháp hoặc số từ không đúng.
