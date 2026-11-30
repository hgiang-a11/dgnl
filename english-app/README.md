# Học Tiếng Anh Mỗi Ngày (bản Android)

Ứng dụng học tiếng Anh trên điện thoại Android. Giao diện và cách bấm nút làm theo ảnh mẫu.
- Không cần mạng sau khi cài.
- Không cần tài khoản. Tiến độ lưu ngay trên máy.
- Nhận diện giọng nói dùng thư viện Vosk (mã nguồn mở, giấy phép Apache-2.0).

## 1. Cài lên điện thoại

1. Vào GitHub, mở repo `hgiang-a11/dgnl`, chọn tab **Actions**, mở lần chạy mới nhất của "Đóng gói APK Android".
2. Kéo xuống phần **Artifacts**, tải `hoc-tieng-anh-apk` về máy tính rồi giải nén. Bên trong có file `app-debug.apk`.
3. Chép file APK sang điện thoại, mở file và cài. Android sẽ hỏi cho phép "cài từ nguồn không xác định" thì bấm cho phép.

Đây là bản thử (gọi là bản debug). Muốn đưa lên CH Play cần bản phát hành có chữ ký riêng.

## 2. Chạy thử trên máy tính

```bash
cd english-app/www
python3 -m http.server 8080
```

Mở trình duyệt vào `http://localhost:8080`. Chế độ giao diện điện thoại: bấm F12 rồi chọn biểu tượng điện thoại.

## 3. Cấu trúc thư mục

| Thư mục / file | Việc của nó |
|---|---|
| `www/index.html` | Trang chính, nơi tải các phần còn lại |
| `www/js/course.js` | **Toàn bộ nội dung bài học**: từ, câu ví dụ, ngữ pháp, truyện |
| `www/js/core.js` | Lưu tiến độ, 5 mức ghi nhớ, đọc to, nhận diện giọng nói |
| `www/js/exercises.js` | Tạo và vẽ từng loại bài tập |
| `www/js/app.js` | Các màn hình: Trang chủ, Luyện tập, Truyện, Cài đặt, luồng học |
| `www/css/app.css` | Giao diện |
| `www/vendor/vosk.js` | Thư viện nhận diện giọng nói (Vosk) |
| `www/model/` | Chỗ đặt mô hình giọng nói (xem mục 5) |
| `scripts/validate-course.mjs` | Kiểm tra nội dung trước khi đóng gói |
| `docs/PROMPT_TAO_NOI_DUNG.md` | Mẫu lệnh để AI viết thêm bài mới |
| `capacitor.config.json` | Cấu hình đóng gói thành ứng dụng Android |

## 4. Cách học hoạt động

- **Mỗi ngày mở một rương**: một bài mới gồm 10 từ cùng chủ đề, kèm điểm ngữ pháp. Mỗi ngày chỉ mở được một rương.
- **Bài học** gồm: giới thiệu từ, ghép đôi, chọn nghĩa, nghe chọn từ, nhập chữ, nghe và viết, ghép câu, nói theo.
- **5 mức ghi nhớ**: Từ mới → Đã học → Đã ôn → Đã thuộc → Thông thạo.
  - Ôn tập chọn ngẫu nhiên 20 từ, ưu tiên từ ở mức thấp.
  - Trả lời đúng thì lên một mức. Trả lời sai thì giữ nguyên mức.
  - Từ càng lên cao càng được ôn sau (1, 3, 7, 14 ngày). Đây là cách lặp lại ngắt quãng để nhớ lâu hơn.
- **Ngữ pháp**: mỗi lần ôn 2 cấu trúc, mỗi cấu trúc 10 câu. Đạt 80% trở lên thì lên độ khó: điền từ → chọn nghĩa → dịch câu.
- **Truyện trinh thám**: chỉ dùng các từ đã học. Đọc, nghe, rồi trả lời 4 câu trắc nghiệm. Mỗi phần cho sao, đủ 10 sao là "giải xong vụ án".
- **Nạp từ bên ngoài**: vào Cài đặt, dán danh sách theo dạng `tiếng Anh; nghĩa tiếng Việt`, mỗi dòng một từ.
- **Chuỗi ngày và thời gian học**: hiển thị trên Trang chủ và Luyện tập.

## 5. Giọng nói (nhận diện khi nói)

- Khi đóng gói, quy trình trên GitHub tự tải mô hình tiếng Anh nhỏ của Vosk (khoảng 40 MB) rồi đưa vào APK. Sau đó điện thoại không cần mạng.
- Nếu không tải được mô hình, phần "Nói theo" vẫn chạy, nhưng máy không tự chấm %. Khi đó bạn tự bấm "Tôi đọc đúng" hoặc "Tôi đọc chưa đúng".
- Tự thêm mô hình: tải `vosk-model-small-en-us-0.15.zip` từ alphacephei.com, đổi tên thư mục bên trong thành `model`, nén lại thành `model.tar.gz` rồi đặt vào `www/model/`.
- Đọc to từ dùng giọng có sẵn của điện thoại. Nên cài gói giọng tiếng Anh (Mỹ) ngoại tuyến trong phần **Cài đặt > Chuyển văn bản thành giọng nói** của Android.

## 6. Thêm bài học mới

1. Dùng mẫu trong `docs/PROMPT_TAO_NOI_DUNG.md` để AI viết bài mới theo đúng định dạng.
2. Dán nội dung vào cuối mảng `lessons` và `grammar` trong `www/js/course.js`.
3. Chạy `npm run check`. Nếu có lỗi (ví dụ câu chuyện dùng từ chưa học) thì sửa cho đến khi báo "Nội dung hợp lệ".
4. Đẩy code lên nhánh làm việc. GitHub tự đóng gói APK mới.

## 7. Giới hạn hiện tại

- Mới có cấp **A0** (10 bài, 100 từ, 10 điểm ngữ pháp, 2 truyện). Cấp A1 đến C2 sẽ thêm theo mẫu ở mục 6.
- Hình minh họa đang dùng emoji, chưa có tranh riêng.
- Dữ liệu lưu trong máy. Gỡ ứng dụng là mất tiến độ. Chưa có chức năng sao lưu.
- Phần nhận diện giọng nói phụ thuộc mô hình và máy. Chưa thử trên điện thoại thật.
