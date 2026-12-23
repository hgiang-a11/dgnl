# Mẫu lệnh để AI viết thêm bài học

Dùng mẫu này để AI viết một bài mới (10 từ + 1 điểm ngữ pháp + hội thoại + câu hỏi nói).
Dán khối `L(…)` và `G(…)` vào file cấp tương ứng (ví dụ `www/js/content/a2.js`), dán khối `g26: {…}` vào `www/js/content/drills.js`, rồi chạy `npm run check`.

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
7. Câu luyện của cấu trúc (khối g26). Mỗi câu: tiếng Anh có đúng một chỗ trong [ngoặc vuông] là điểm ngữ pháp đang học,
   nghĩa tiếng Việt, 3 đáp án sai cách nhau bằng dấu / (dễ nhầm nhất đứng đầu; điền vào phải thành câu sai).
   - easy: 8–10 câu ngắn, từ dễ tới khó, 5 câu đầu chỉ dùng từ của các bài trước.
   - mix: 8–11 câu, câu nào cũng có ít nhất một từ của bài, cả nhóm dùng ít nhất 7 trong 10 từ.
   - talk: hội thoại A-B-A-B hoặc A-B-A-B-A, B nói đúng 2 câu và có dùng từ của bài.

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

Câu luyện (dán vào `drills.js`):

```js
g26: {
  easy: [
    ['She [is] happy.', 'Cô ấy vui.', 'are/am/be'],
    // ... 8–10 câu
  ],
  mix: [
    ['My sister [is] a doctor.', 'Chị gái tôi là bác sĩ.', 'are/am/be', ['cách viết khác cũng đúng (nếu có)']],
    // ... 8–11 câu
  ],
  talk: [
    ['A', 'Câu máy nói.', 'Nghĩa.'], ['B', 'Câu người học nói.', 'Nghĩa.'], ['A', '…', '…'], ['B', '…', '…'],
  ],
},
```

Viết câu ở dạng đầy đủ (I am, it is, is not, I will…), không tự viết tắt: app tự viết tắt một phần các câu, bài càng về sau càng nhiều, và khi chấm thì viết tắt hay viết đủ, có hay không có dấu ' đều đúng. Mỗi bài nên có ít nhất 5–6 câu viết tắt được.

## `npm run check` sẽ báo lỗi khi

- câu nào dùng từ chưa học tính đến bài đó,
- cụm ghép câu không khớp câu gốc, hoặc câu ví dụ không chứa từ,
- bài không đủ 10 từ, từ bị lặp giữa các bài, thiếu hội thoại / câu hỏi nói / ngữ pháp,
- câu luyện thiếu chỗ khuyết, đáp án sai bị trùng, hai câu cùng nghĩa, thiếu câu, hoặc câu của sao 3 không có từ của bài.
