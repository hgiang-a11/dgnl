# Học Tiếng Anh Mỗi Ngày (bản Android)

Ứng dụng học tiếng Anh trên điện thoại Android, đi từ A0 đến C2 (hiện có A0 và A1).
- Không cần mạng sau khi cài, không cần tài khoản. Tiến độ lưu ngay trên máy.
- Luyện đủ 4 kỹ năng: nghe, nói, đọc, viết. Nhận diện giọng nói dùng Vosk (mã nguồn mở, chạy trên máy).
- Mọi bài đọc, hội thoại, câu hỏi chỉ dùng từ và ngữ pháp bạn đã học.

## 1. Cài lên điện thoại

Mở link sau ngay trên điện thoại (không cần đăng nhập), tải xong thì mở file để cài:

https://github.com/hgiang-a11/dgnl/releases/download/hoc-tieng-anh-apk/hoc-tieng-anh.apk

Nếu điện thoại hỏi, bật "Cho phép từ nguồn này". Nếu Google Play Protect cảnh báo, chọn "Chi tiết khác" → "Vẫn cài đặt".
Mỗi lần mã nguồn được cập nhật, file ở link trên tự được thay bằng bản mới nhất.

## 2. Ứng dụng có gì

**Trang chủ**
- Băng chuyền bài học: vuốt ngang để xem các bài. Mỗi bài có 3 sao: 1 sao khi học xong, 2 sao khi mọi từ "Đã ôn", 3 sao khi mọi từ "Đã thuộc".
- Mỗi ngày mở 1 bài mới (đổi được 1–3 bài trong Cài đặt). Bài mới mở bằng "rương từ vựng": 10 từ cùng chủ đề + 1 điểm ngữ pháp.
- Chuỗi ngày, 7 ngày trong tuần, mục tiêu thời gian học mỗi ngày, tỷ lệ trả lời đúng.

**Bài học mới** gồm: thẻ từ (hình, phiên âm, nghe thường và nghe chậm, câu ví dụ), ghép cặp, chọn nghĩa, nghe ghép, nghe chọn, nhập có gợi ý, viết từ, nghe viết, ghép câu, nói theo.

**Ôn tập 5 mức**: Từ mới → Đã học → Đã ôn → Đã thuộc → Thông thạo.
- Mỗi lần ôn chọn ngẫu nhiên 10 hoặc 20 từ, luôn ưu tiên từ ở mức thấp nhất.
- Đúng thì lên 1 mức, sai thì giữ nguyên mức. Từ càng thuộc càng được hẹn ôn lâu hơn (1, 3, 14 ngày).
- Chế độ và độ khó:

| Chế độ | Dễ | Trung bình | Khó |
|---|---|---|---|
| Từ và nghĩa | Gõ nghĩa, chọn gợi ý từ kho đã học (Anh→Việt hoặc ngược lại) | Hiện nghĩa tiếng Việt, gõ từ tiếng Anh | Đoạn văn có ô tiếng Việt, chạm từng ô và gõ từ tiếng Anh |
| Nghe | Nhiều loa và các từ, nghe rồi ghép | Một loa, chọn từ vừa nghe | Nghe từng câu trong hội thoại/đoạn văn, chọn nghĩa A–D |
| Nói | Nghe mẫu rồi đọc theo, chấm % | Chỉ có từ và phiên âm, tự đọc | Đọc to một câu dài |
| Tổng hợp | Chọn nghĩa rồi nói, sau đó phần nghe | Viết từ rồi nói (không nghe mẫu), sau đó phần nghe | Điền đoạn văn → trả lời câu hỏi bằng giọng nói (~3 câu) → nghe và trắc nghiệm |
| Tự động | Máy chọn dạng bài theo mức của từng từ | | |

**Ngữ pháp**: mỗi lần 2 cấu trúc × 10 câu. Dễ: chọn từ đúng theo cấu trúc. Trung bình: chọn từ rồi chọn nghĩa câu. Khó: viết lại câu tiếng Anh từ câu tiếng Việt. Đạt từ 80% thì cấu trúc lên độ khó.

**Bài tập tự chọn**: chọn dạng câu hỏi (trắc nghiệm từ vựng, ngữ pháp, bài đọc, hội thoại, bài nghe, bài nói) và số câu (10/20/30).

**Bài đọc hôm nay**: đoạn văn ghép từ các từ cần ôn, chạm câu để xem nghĩa, chạm từ để tra nghĩa, rồi đọc hiểu và chép từ.

**Truyện trinh thám**: đọc → nghe (câu sáng lên khi được đọc) → chép từ → phá án (4 câu hỏi). Tối đa 10 sao mỗi truyện.

**Khác**: kho từ của tôi (tìm kiếm, lọc theo mức), nạp từ bên ngoài (dán danh sách hoặc file .txt/.csv), sao lưu và khôi phục bằng mã, nhắc học mỗi ngày, âm thanh hiệu ứng, rung, tốc độ đọc, thử micro.

## 3. Chạy thử trên máy tính

```bash
cd english-app/www
python3 -m http.server 8080
```

Mở `http://localhost:8080`, bấm F12 rồi chọn chế độ điện thoại.

## 4. Cấu trúc thư mục

| Thư mục / file | Việc của nó |
|---|---|
| `www/js/content/a0.js`, `a1.js` | Nội dung từng cấp: từ, câu ví dụ, hội thoại, câu hỏi nói, ngữ pháp |
| `www/js/content/stories.js` | Truyện trinh thám |
| `www/js/core.js` | Lưu tiến độ, 5 mức ghi nhớ, mở bài theo ngày, giọng đọc, nhận diện giọng nói, âm thanh, rung |
| `www/js/gen.js` | Tạo bài đọc, đoạn điền từ, đoạn nghe, câu hỏi từ những gì đã học |
| `www/js/exercises.js` | Vẽ từng dạng bài và hàm tạo bài |
| `www/js/flows.js` | Các luồng học: bài mới, ôn tập, ngữ pháp, bài tập, bài đọc, truyện |
| `www/js/screens.js` | Trang chủ, Luyện tập, Truyện, Cài đặt và các ngăn chọn chế độ |
| `www/js/ui.js`, `app.js` | Thành phần dùng chung, điều hướng, nút Back |
| `www/css/app.css` | Giao diện và hiệu ứng chuyển động |
| `www/fonts/` | Font Nunito (có dấu tiếng Việt, giấy phép OFL) |
| `scripts/validate-course.mjs` | Kiểm tra nội dung (chạy `npm run check`) |
| `scripts/make-icons.py` | Vẽ biểu tượng app và màn hình chào |
| `docs/PROMPT_TAO_NOI_DUNG.md` | Mẫu lệnh để AI viết thêm bài |

## 5. Thêm bài học mới (A2 trở đi)

1. Tạo file `www/js/content/a2.js` theo mẫu `a1.js` (dùng lệnh trong `docs/PROMPT_TAO_NOI_DUNG.md` để AI viết).
2. Thêm dòng `<script src="js/content/a2.js"></script>` vào `www/index.html` trước `stories.js`, và thêm `'a2.js'` vào danh sách file trong `scripts/validate-course.mjs`.
3. Chạy `npm run check`. Bộ kiểm tra báo lỗi nếu câu nào dùng từ chưa học, cụm ghép câu không khớp, bài không đủ 10 từ, từ bị lặp…
4. Đẩy mã lên nhánh làm việc. GitHub tự đóng gói APK mới.

## 6. Giọng nói

- Khi đóng gói, quy trình trên GitHub tải mô hình tiếng Anh nhỏ của Vosk (khoảng 40 MB) và đưa vào APK, nên điện thoại không cần mạng.
- Máy nhận diện chỉ nghe theo bộ từ của khóa học, nên nhận đúng hơn với người mới học.
- Nếu bản cài không có mô hình hoặc micro bị chặn, phần nói vẫn chạy và cho bạn tự đánh giá "Tôi đọc đúng / Chưa đúng".
- Đọc to dùng giọng có sẵn của điện thoại. Nên cài gói giọng tiếng Anh (Mỹ) ngoại tuyến trong Cài đặt → Chuyển văn bản thành giọng nói.

## 7. Giới hạn hiện tại

- Có A0 (10 bài) và A1 (15 bài): 250 từ, 25 điểm ngữ pháp, 4 truyện. A2–C2 sẽ thêm theo mục 5.
- Hình minh họa dùng emoji.
- Gỡ ứng dụng là mất tiến độ, hãy dùng "Sao lưu và khôi phục" trước khi đổi máy.
