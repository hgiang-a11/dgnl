# TảiVideo – tải video từ link

Ứng dụng tải video từ **YouTube, Facebook, Instagram, TikTok, X (Twitter), Vimeo, Reddit, Twitch, SoundCloud…** và hơn 1000 trang web khác.

Cách dùng rất đơn giản:

1. Dán link video vào ô nhập rồi bấm **Tải**. Ứng dụng **chưa tải gì**, chỉ đọc thông tin: hiện ảnh bìa, tiêu đề và phát xem trước video ngay bên dưới.
2. Chọn tệp muốn lấy (chọn được nhiều tệp cùng lúc):
   - **Video có tiếng**, chọn độ phân giải (144p … 4K, có ghi dung lượng dự kiến);
   - **Video không tiếng**, chỉ có hình;
   - **Chỉ âm thanh**, dạng MP3 hoặc M4A;
   - **Ảnh bìa**, dạng JPG.
3. Bấm **Tải về**. Mỗi tệp có thanh tiến độ riêng (có nút Hủy), xong thì tự lưu vào máy.

Ứng dụng chạy ngay trên máy của bạn: không quảng cáo, không giới hạn số lần tải.
Có **hai bản**: bản máy tính (Windows / macOS / Linux, mục 1–6) và **bản điện thoại Android (APK, mục 7)**.

---

## 1. Cài đặt (chỉ làm một lần)

Bạn chỉ cần cài **Python** (bản 3.10 trở lên):

- Tải tại <https://www.python.org/downloads/>
- **Windows:** khi cài, nhớ tick ô **“Add python.exe to PATH”** ở màn hình đầu tiên.

Mọi thứ khác (bộ tải yt-dlp, ffmpeg để ghép hình và tiếng, Deno để đọc được YouTube) sẽ **tự động cài** ở lần chạy đầu.

## 2. Mở ứng dụng

| Máy | Cách mở |
|---|---|
| **Windows** | Bấm đúp vào tệp `run.bat` |
| **macOS / Linux** | Mở Terminal tại thư mục này, gõ `bash run.sh` rồi Enter |

- Lần đầu mất khoảng 1–2 phút để tải các thành phần cần thiết. Những lần sau mở rất nhanh.
- Trình duyệt sẽ tự mở trang **http://127.0.0.1:8000**. Nếu không thấy, hãy tự mở địa chỉ đó.
- **Giữ cửa sổ đen (cửa sổ dòng lệnh) mở** trong lúc dùng. Đóng cửa sổ đó là tắt ứng dụng.
- Mỗi lần mở, bộ tải sẽ tự cập nhật lên bản mới nhất. Nhờ vậy khi YouTube hay Facebook thay đổi, ứng dụng vẫn tải được.

## 3. Chọn tệp và chất lượng

| Lựa chọn | Khi nào nên dùng |
|---|---|
| Video có tiếng – **1080p** (mặc định) | Cân bằng giữa độ đẹp và dung lượng, mở được trên mọi thiết bị. |
| Video có tiếng – 1440p / 2160p (4K) | Muốn bản đẹp nhất. Tệp rất nặng. |
| Video có tiếng – 720p / 480p / 360p | Cần tệp nhẹ để gửi qua tin nhắn hoặc mạng yếu. |
| Video không tiếng | Lấy riêng phần hình để dựng video, chèn nhạc khác… |
| Chỉ âm thanh – MP3 / M4A | Chỉ lấy phần tiếng (nhạc, podcast…). M4A giữ nguyên chất lượng gốc, MP3 mở được ở mọi nơi. |
| Ảnh bìa | Lấy ảnh đại diện của video (JPG). |

Danh sách độ phân giải lấy đúng theo những gì video đó có. Video có tiếng được lưu dạng **MP4** (hình H.264, tiếng AAC – định dạng phổ biến nhất, mở được trên điện thoại, máy tính, TV).

## 4. Video riêng tư hoặc cần đăng nhập

Một số video (nhóm kín Facebook, tài khoản Instagram khóa, video giới hạn độ tuổi) chỉ xem được khi đã đăng nhập. Để tải những video này:

1. Cài tiện ích **“Get cookies.txt LOCALLY”** cho Chrome / Edge / Firefox.
2. Đăng nhập trang web đó (Facebook, Instagram…) trên trình duyệt.
3. Bấm vào tiện ích → **Export** để lưu tệp.
4. Đổi tên tệp thành `cookies.txt` và đặt vào **cùng thư mục với `app.py`**.
5. Tắt rồi mở lại ứng dụng.

> ⚠️ Tệp `cookies.txt` chứa thông tin đăng nhập của bạn. **Không gửi tệp này cho người khác.**

## 5. Dùng trên điện thoại (cùng mạng Wi-Fi)

Có thể mở ứng dụng từ điện thoại khi điện thoại và máy tính dùng chung Wi-Fi:

- **Windows:** mở cửa sổ dòng lệnh tại thư mục này rồi gõ
  `set HOST=0.0.0.0` → Enter, sau đó gõ `run.bat` → Enter.
- **macOS / Linux:** gõ `HOST=0.0.0.0 bash run.sh`

Trên điện thoại, mở `http://<địa-chỉ-IP-máy-tính>:8000` (ví dụ `http://192.168.1.5:8000`).
Chỉ làm vậy ở mạng nhà mình, không làm ở Wi-Fi công cộng.

## 6. Gặp lỗi?

| Hiện tượng | Cách xử lý |
|---|---|
| Báo “Chưa cài Python” | Cài Python theo mục 1, nhớ tick “Add python.exe to PATH”. |
| Link trước tải được, giờ lỗi | Tắt và mở lại ứng dụng để bộ tải tự cập nhật. |
| YouTube báo “xác minh bạn không phải máy” | Đợi vài phút rồi thử lại, hoặc dùng `cookies.txt` (mục 4). |
| “Video riêng tư hoặc cần đăng nhập” | Dùng `cookies.txt` (mục 4). |
| Khung xem trước báo “Không xem trước được” | Một số trang chỉ phát được qua dạng luồng đặc biệt. Vẫn bấm **Tải về** bình thường; tải xong video sẽ phát trong khung. |

Video tải về được lưu tạm trong thư mục `downloads/` và **tự xóa sau 2 giờ** (hoặc khi mở lại ứng dụng) để không làm đầy ổ đĩa. Tệp đã tải về máy nằm trong thư mục *Tải xuống (Downloads)* của trình duyệt, không bị xóa.

## 7. Bản điện thoại Android (APK)

Bản Android chạy độc lập trên điện thoại, **không cần máy tính**. Bên trong đã có sẵn bộ tải yt-dlp, Python và ffmpeg.

### Cài đặt

1. Tải tệp **`TaiVideo-1.1.0-arm64.apk`** về điện thoại (dùng cho gần như mọi điện thoại từ năm 2017 trở lại đây).
   Nếu máy báo *“Ứng dụng không tương thích”* (máy rất cũ), hãy dùng bản **`TaiVideo-1.1.0-armv7-may-cu.apk`**.
2. Mở tệp vừa tải. Nếu điện thoại hỏi, hãy bật **“Cho phép cài ứng dụng từ nguồn này”**.
3. Nếu Google Play Protect cảnh báo *“ứng dụng không rõ”* (vì ứng dụng không phát hành trên CH Play), bấm **Chi tiết → Vẫn cài đặt**.
4. Lần mở đầu tiên mất vài giây để chuẩn bị bộ tải. Khi có mạng, ứng dụng tự cập nhật bộ tải lên bản mới nhất.

Yêu cầu: Android 7.0 trở lên, trống khoảng 250 MB.

### Cách dùng trên điện thoại

- **Cách nhanh nhất:** trong YouTube, TikTok, Facebook… bấm **Chia sẻ → TảiVideo**. Ứng dụng tự mở và tải thông tin video.
- Hoặc mở TảiVideo, bấm nút **Dán** (biểu tượng bảng kẹp) rồi bấm **Tải**.
- Xem thử video, chọn tệp cần lấy rồi bấm **Tải về**. Tệp tải xong tự lưu vào máy:
  video vào **Movies/TaiVideo** (hiện trong *Thư viện ảnh*), âm thanh vào **Music/TaiVideo**, ảnh bìa vào **Pictures/TaiVideo**.
- Mỗi tệp đã tải có nút **Chia sẻ** để gửi thẳng sang Zalo, Messenger…
- Có thể chuyển sang ứng dụng khác trong lúc tải; thanh thông báo hiện tiến độ và báo khi xong.

Giới hạn hiện tại: bản điện thoại chỉ tải được **video công khai**. Video cần đăng nhập hãy dùng bản máy tính kèm `cookies.txt` (mục 4).

### Tự đóng gói APK (dành cho người lập trình)

Cần JDK 17 trở lên và Android SDK (nền tảng 35, build-tools 35.0.1):

```
cd video-downloader/android
./gradlew assembleRelease          # Windows: gradlew.bat assembleRelease
```

Tệp APK nằm trong `android/app/build/outputs/apk/release/`. Giao diện dùng chung thư mục `static/` với bản máy tính.

- Muốn ký bằng khóa riêng, tạo tệp `android/keystore.properties` gồm `storeFile`, `storePassword`, `keyAlias`, `keyPassword`. Nếu không có tệp này, APK được ký bằng khóa thử nghiệm (debug). Khi đó, muốn cài một bản đóng gói ở máy khác thì có thể phải gỡ bản cũ trước.
- Kiểm thử: `./gradlew testReleaseUnitTest`. Đặt thêm biến `TV_YTDLP` (đường dẫn tới yt-dlp) và `TV_MEDIA_BASE` (địa chỉ máy chủ có video mẫu) để chạy cả phần thử tải thật.

## 8. Lưu ý bản quyền

Chỉ tải video của chính bạn, video được phép tải lại, hoặc để xem cá nhân. Không đăng lại hay dùng cho mục đích thương mại khi chưa được tác giả cho phép.

---

### Dành cho người muốn tìm hiểu thêm

```
video-downloader/
├── app.py            # Máy chủ: đọc thông tin video, phát xem trước, tải từng tệp đã chọn
├── requirements.txt  # Danh sách thư viện Python cần cài
├── run.bat / run.sh  # Tệp mở nhanh cho Windows / macOS-Linux
├── static/           # Giao diện dùng chung: index.html, style.css, app.js
└── android/          # Bản Android (Kotlin): khung hiển thị giao diện + máy chủ nội bộ + yt-dlp
```

Có thể đổi một số thiết lập bằng biến môi trường (environment variable – giá trị cài đặt đặt trước khi chạy):

| Tên | Mặc định | Ý nghĩa |
|---|---|---|
| `PORT` | `8000` | Cổng mở trang (nếu bận, tự chọn cổng kế tiếp) |
| `HOST` | `127.0.0.1` | Đặt `0.0.0.0` để máy khác trong mạng truy cập được |
| `JOB_TTL` | `7200` | Số giây giữ tệp tạm trước khi tự xóa |
| `MAX_PARALLEL` | `3` | Số video được tải cùng lúc |
| `NO_BROWSER` | (trống) | Đặt `1` để không tự mở trình duyệt |
