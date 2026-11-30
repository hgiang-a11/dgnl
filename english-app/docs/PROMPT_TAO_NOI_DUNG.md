# Mẫu lệnh để AI viết thêm bài học

Dùng mẫu này để AI viết một bài mới (10 từ + 1 điểm ngữ pháp + hội thoại + câu hỏi nói).
Dán kết quả vào file cấp tương ứng (ví dụ `www/js/content/a2.js`), rồi chạy `npm run check`.

## Lệnh gửi cho AI

```
Bạn là giáo viên tiếng Anh cho người Việt, trình độ [A2 / B1 ...].
Viết BÀI số [N] của cấp [X], chủ đề: [chủ đề]. Điểm ngữ pháp của bài: [tên điểm ngữ pháp].

Danh sách từ ĐÃ HỌC (được phép dùng): [dán danh sách từ của các bài trước, hoặc ghi "xem file a0.js, a1.js"]

Yêu cầu bắt buộc:
1. Đúng 10 từ mới cùng chủ đề, không trùng các bài trước. Mỗi từ có: tiếng Anh, nghĩa tiếng Việt ngắn,
   phiên âm IPA, 1 emoji minh họa, 1 câu ví dụ (tiếng Anh + tiếng Việt).
2. Câu ví dụ, hội thoại, câu hỏi nói, câu trả lời mẫu CHỈ dùng: từ đã học + 10 từ mới + từ chức năng của
   điểm ngữ pháp (khai báo trong allow) + từ bổ sung (khai báo trong extra, càng ít càng tốt).
   Được dùng dạng thêm -s, -es, -ing, -ed của từ đã học. Dạng bất quy tắc (went, ate…) phải khai báo trong extra.
3. Mỗi câu ví dụ chia thành 2–4 cụm (enChunks, viChunks). Ghép các cụm bằng dấu cách phải đúng bằng câu gốc.
   Câu ví dụ phải chứa chính từ đó.
4. Hội thoại 4 câu, hai người A và B, có nghĩa tiếng Việt.
5. Câu hỏi nói (ask): 1 câu hỏi tiếng Anh, nghĩa tiếng Việt, và câu trả lời mẫu khoảng 3 câu.
6. Ngữ pháp: title, pattern (công thức ngắn), explain (giải thích tiếng Việt dễ hiểu), tip (3 dòng),
   examples (ít nhất 2 câu), allow (từ chức năng mới được phép dùng từ bài này).

Trả về DUY NHẤT khối JavaScript theo mẫu bên dưới, không giải thích thêm.
```

## Mẫu đầu ra

```js
L(26, 'Tên chủ đề', '🎯', 'g26', [
  W('word', 'nghĩa', '/ipa/', '🎯', 'Câu ví dụ.', 'Câu tiếng Việt.', ['Câu', 'ví dụ.'], ['Câu', 'tiếng Việt.']),
  // ... đủ 10 từ
], {
  extra: [],
  dialog: [['A', 'Câu một.', 'Nghĩa một.'], ['B', 'Câu hai.', 'Nghĩa hai.'], ['A', '…', '…'], ['B', '…', '…']],
  ask: { q: 'Câu hỏi?', vi: 'Nghĩa câu hỏi', sample: 'Câu trả lời mẫu một. Câu hai. Câu ba.' },
});

G({ id: 'g26', lessonNo: 26, title: 'Tên ngữ pháp', pattern: 'công thức',
  explain: 'Giải thích ngắn bằng tiếng Việt.',
  tip: 'dòng 1\ndòng 2\ndòng 3',
  examples: [{ en: 'Ví dụ một.', vi: 'Nghĩa một.' }, { en: 'Ví dụ hai.', vi: 'Nghĩa hai.' }],
  allow: ['từ', 'chức', 'năng'] });
```

## Thêm truyện trinh thám (trong `stories.js`)

```js
S({ id: 's05', title: 'Tên truyện', icon: '🕵️', level: 'A2', requiresLesson: 30, art: ['#màu1', '#màu2'],
  lines: [ln('Câu một.', 'Nghĩa một.'), /* 8–12 câu */],
  questions: [{ q: 'Câu hỏi?', options: ['Đáp án đúng', 'Sai 1', 'Sai 2', 'Sai 3'], answer: 0 }, /* đúng 4 câu */] });
```

## `npm run check` sẽ báo lỗi khi

- câu nào dùng từ chưa học tính đến bài đó,
- cụm ghép câu không khớp câu gốc, hoặc câu ví dụ không chứa từ,
- bài không đủ 10 từ, từ bị lặp giữa các bài, thiếu hội thoại / câu hỏi nói / ngữ pháp,
- truyện cần bài chưa có, hoặc không đủ 4 câu hỏi.
