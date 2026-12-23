# Mẫu lệnh để AI viết nội dung bài học

Dùng mẫu này khi muốn AI viết lại hoặc viết thêm phần nội dung của một bài: câu ví dụ, hội thoại, câu hỏi nói, bài đọc và câu luyện.
Từ, nghĩa, phiên âm, loại từ và ngữ pháp không viết ở đây: chúng lấy từ file Excel qua `data/excel.json` (xem README, mục 5).

## Các bước

1. In từ và ngữ pháp của bài cần viết: `python3 -I scripts/print-excel.py 41 41`
2. Gửi AI lệnh bên dưới, dán kèm phần vừa in ra.
3. Dán kết quả vào file trong `data/noi-dung/` (ví dụ `a2-2.txt`), thay cho bài cũ có cùng số `# 41`.
4. Chạy `npm run build:content`, rồi `npm run check` và `npm test`. Có lỗi thì sửa trong `data/noi-dung/`, không sửa file trong `www/js/content`.

## Lệnh gửi cho AI

```
Bạn là giáo viên tiếng Anh cho người Việt. Viết nội dung cho BÀI số [N], trình độ [A2 / B1 / B2 / C1 / C2].

10 từ của bài và điểm ngữ pháp: [dán phần in ra từ print-excel.py]
Từ người học ĐÃ BIẾT: từ của các bài trước [dán danh sách, hoặc các file trong www/js/content]

Yêu cầu bắt buộc:
1. Câu tiếng Anh CHỈ dùng: từ đã biết, 10 từ của bài, và các từ ghi sau chữ "THÊM" của các cấu trúc đã học.
   Được dùng dạng thêm -s, -es, -ing, -ed, -er, -est, -ly và các dạng bất quy tắc thường gặp của từ đã biết.
   Câu dài và khó dần theo trình độ.
2. Nghĩa tiếng Việt phải tự nhiên như người Việt nói, không dịch từng chữ.
3. 10 dòng từ, đúng thứ tự của danh sách. Mỗi dòng: từ, 1 emoji, câu ví dụ có chứa chính từ đó.
   Chia câu thành 2–4 cụm bằng dấu |, câu tiếng Việt chia cùng số cụm.
4. Hội thoại 4 câu, A và B nói lần lượt, có tình huống rõ ràng.
5. Câu hỏi nói: 1 câu hỏi và câu trả lời mẫu khoảng 3 câu.
6. Bài đọc: 7–9 dòng kể một câu chuyện liền mạch, có đầu có cuối, và 3 câu hỏi đọc hiểu
   (đáp án đúng đứng đầu, sau đó là 3 đáp án sai).
7. easy: 9–10 câu của điểm ngữ pháp, từ dễ tới khó, 5 câu đầu chỉ dùng từ của các bài trước.
   Mỗi câu có đúng một chỗ trong [ngoặc vuông] là điểm ngữ pháp đang học, và 3 đáp án sai cách nhau bằng dấu /
   (dễ nhầm nhất đứng đầu; điền đáp án sai vào phải thành câu sai).
   Bài C1 và C2 (116–165) không có phần easy: app dùng lại câu easy của cấu trúc g(N − 50).
8. mix: 9–10 câu như trên, câu nào cũng có ít nhất một từ của bài, cả nhóm dùng ít nhất 7 trong 10 từ.
   Bài C1 và C2 dùng cấu trúc g(N − 50).
9. talk: 4 hoặc 5 câu, A và B nói lần lượt, B nói đúng 2 câu và có dùng từ của bài.
10. Câu nào có cách viết khác cũng đúng thì thêm vào cuối dòng, sau dấu |, cách nhau bằng dấu ; và viết đủ cả câu.
11. Viết câu ở dạng đầy đủ (I am, it is, do not, I will…), không viết tắt: app tự viết tắt một phần câu,
    càng về sau càng nhiều, và khi chấm thì viết tắt hay viết đủ đều đúng.
12. Tên riêng chỉ dùng: Lan, Nam, Mai, Minh, Tom, Lucky (chó của Tom), Mimi (thỏ của Mai).

Trả về DUY NHẤT nội dung theo mẫu bên dưới, không giải thích thêm.
```

## Mẫu đầu ra

```
# 26
man 👨 That man | is | my teacher. = Người đàn ông đó | là | thầy giáo của tôi.
woman 👩 The woman | in the red coat | is a nurse. = Người phụ nữ | mặc áo khoác đỏ | là y tá.
(… đủ 10 dòng từ)
>
Who is that man? = Người đàn ông kia là ai vậy?
He is Lan's father. = Đó là bố của Lan.
And the boy with the dog? = Còn cậu bé dắt chó kia?
He is my neighbor's son. = Cậu ấy là con trai hàng xóm nhà mình.
? Who is your neighbor? = Hàng xóm của bạn là ai?
My neighbor is a teacher. My neighbor's name is Mai. She is kind.
@ Hàng xóm của Nam
Nam's home is on a long street. = Nhà Nam ở trên một con phố dài.
(… 7–9 dòng)
- Con mèo màu đen là của ai? | Cô ca sĩ | Bác sĩ | Nam | Tom
(… 3 câu hỏi)
easy
This is my [mother's] bag. = Đây là túi của mẹ tôi. | mother/mother is/of mother
It is the [teacher's] car. = Đó là ô tô của thầy giáo. | teacher/teacher is/of teacher | It is my teacher's car ; That is the teacher's car
(… 9–10 câu)
mix
(… 9–10 câu, viết như easy)
talk
(… 4–5 câu, viết như hội thoại)
```

Dòng bắt đầu bằng `//` là ghi chú. Hiếm khi cần, có thể thêm dòng `more: từ, từ` để cho phép vài từ ngoài phạm vi trong câu luyện của bài.

## `npm run check` sẽ báo lỗi khi

- câu nào dùng từ chưa học tính đến bài đó, hoặc câu ví dụ không chứa từ của nó,
- bài không đủ 10 từ, từ bị lặp giữa các bài và Kho từ, từ thiếu nghĩa hoặc phiên âm,
- thiếu hội thoại, câu hỏi nói, bài đọc hoặc ngữ pháp,
- câu luyện thiếu chỗ khuyết, đáp án sai bị trùng, hai câu cùng nghĩa, thiếu câu, hoặc câu của sao 3 không có từ của bài,
- file trong `www/js/content` không còn khớp với `data/` (quên chạy `npm run build:content`).

Từ hoặc bài chưa có hình thì bộ kiểm tra chỉ nhắc, không báo lỗi: app tạm hiện emoji.
