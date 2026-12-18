# Học Tiếng Anh Mỗi Ngày (bản Android)

Ứng dụng học tiếng Anh trên điện thoại Android, đi từ A0 đến C2 (hiện có A0 và A1).
- Không cần mạng sau khi cài, không cần tài khoản. Tiến độ lưu ngay trên máy.
- Luyện đủ 4 kỹ năng: nghe, nói, đọc, viết. Nhận diện giọng nói dùng bộ nhận giọng của Android, dự phòng bằng Vosk (mã nguồn mở, chạy trên máy).
- Mọi bài đọc, hội thoại, câu hỏi chỉ dùng từ và ngữ pháp bạn đã học.

## 1. Cài lên điện thoại

Mở link sau ngay trên điện thoại (không cần đăng nhập), tải xong thì mở file để cài:

https://github.com/hgiang-a11/dgnl/releases/download/hoc-tieng-anh-apk/hoc-tieng-anh.apk

Nếu điện thoại hỏi, bật "Cho phép từ nguồn này". Nếu Google Play Protect cảnh báo, chọn "Chi tiết khác" → "Vẫn cài đặt".
Mỗi lần mã nguồn được cập nhật, file ở link trên tự được thay bằng bản mới nhất.

Các bản build ký cùng một khóa thì bản mới cài đè lên bản cũ và giữ nguyên tiến độ. Khóa được lấy từ khóa bí mật `HTA_KEYSTORE_B64` (Settings → Secrets and variables → Actions) nếu có; nếu không, khóa được tạo một lần và giữ trong bộ nhớ đệm riêng của GitHub Actions, nhưng bộ nhớ đệm này bị xóa nếu hơn 7 ngày không có lần build nào và khi đó khóa mới được tạo.

Mã định danh của app gắn với khóa ký (`com.hoctienganh.k` + 8 ký tự đầu dấu vân tay của khóa). Vì vậy khi khóa đổi, bản mới không báo "gói không hợp lệ" mà cài thành một app riêng bên cạnh app cũ. Chuyển tiến độ: mở app cũ → Cài đặt → (Dữ liệu →) Sao lưu và khôi phục → Chép mã; mở app mới → Cài đặt → Dữ liệu → Sao lưu và khôi phục → dán mã → Khôi phục; rồi gỡ app cũ. Muốn khóa không bao giờ đổi thì thêm khóa bí mật nói trên.

Trước khi đăng link, GitHub cài thử APK lên máy Android ảo theo đúng đường cập nhật (cài bản đang có trên link tải, rồi cài đè bản mới lên), mở app để chắc chắn chạy được, và sau khi đăng thì tải lại file trên link để so từng byte với file vừa đóng gói. APK được ký cả kiểu cũ (v1) lẫn kiểu mới (v2), vì trình cài đặt của một số hãng điện thoại vẫn đọc chữ ký kiểu cũ khi cài đè. Khi kho thư viện Maven Central báo quá tải, bước đóng gói tự thử lại tối đa 3 lần.

Nếu điện thoại báo **"gói có vẻ không hợp lệ"**:
1. Xóa các file `hoc-tieng-anh.apk` cũ trong mục Tải xuống, tải lại từ link rồi mở file mới.
2. Vẫn lỗi thì giữ tiến độ rồi cài lại: mở app → Cài đặt → Dữ liệu → Sao lưu và khôi phục → Chép mã (dán tạm vào Ghi chú) → gỡ app → cài file mới → mở app → Cài đặt → Dữ liệu → Sao lưu và khôi phục → dán mã → Khôi phục.
3. Số phiên bản đang cài hiện ở cuối trang Cài đặt của app (ví dụ "bản 2.3.12").

## 2. Ứng dụng có gì

Thanh dưới có 4 tab: Trang chủ, Ôn tập, Truyện, Cài đặt.

**Trang chủ**
- Băng chuyền bài học: vuốt ngang để xem các bài. Không khóa bài: bài chưa học chỉ giấu từ vựng (dấu ?), học được ngay.
- Mỗi bài có 3 sao = 3 phần, chạm vào sao để học phần đó, hoặc bấm nút trên thẻ để học phần tiếp theo:
  1. **Từ vựng**: từ mới (chọn bản dịch, có hình lớn) → xáo từ (xem các cặp rồi bấm "Xáo trộn" để ghép) → nghe → nói.
  2. **Ngữ pháp**: giới thiệu cấu trúc + 10 câu ghép Việt → Anh và Anh → Việt; chạm vào cụm có gạch chấm để xem nghĩa.
  3. **Luyện tập**: đọc đoạn văn của bài (liền mạch, có câu hỏi), nghe hội thoại, nghe và ghép câu, đọc to câu, trả lời bằng giọng nói, viết câu.
- Vòng % góc trái: tiến trình của chương đang học (số sao). Thanh mục tiêu ngày: bấm để xem phút học hôm nay/hôm qua, tuần này/tuần trước và đổi mục tiêu.
- Chuỗi ngày và 7 ngày trong tuần. Bấm biểu tượng cú để xem thống kê.

**Khi làm bài**: màn làm bài luôn vừa một màn hình (không trượt), từ/hình/câu hỏi nằm giữa theo chiều dọc. Chạm đáp án rồi bấm "Kiểm tra", xem xong bấm "Tiếp tục".
- Mọi chỗ gõ chữ dùng bàn phím riêng của app (có phím cách); gõ nghĩa tiếng Việt không dấu cũng được và chọn từ khung gợi ý. Từ tiếng Anh gõ thẳng lên các gạch.
- Từ mới và bài nghe chọn từ: kiểm tra xong hiện khung từ che kín đáp án (xanh nếu đúng, đỏ nếu sai) gồm từ, loại từ, phiên âm, nghĩa, câu ví dụ.
- Bài nghe có nút "Không nghe được" ở góc phải trên cùng: bấm là đổi ngay sang làm bằng chữ.
- Bài nối cột: nút "Tiếp tục" xám cho tới khi ghép đúng hết; chọn sai chỉ hiện đỏ rồi tự bỏ chọn.
- Bài nói: chấm theo từng từ, từ đọc đúng chuyển xanh, sai chuyển đỏ ngay trên câu cần đọc, bên cạnh là % từ đúng; dòng "Máy nghe được" là đúng câu máy đã chấm. Cách chấm xem mục 6. Mức Khó là hội thoại nhập vai: máy hỏi bên trái, bạn đọc câu bên phải, dài ngắn theo cấp độ.
- Nghe – Khó và phần Luyện tập của bài học: khi câu nghe là câu hỏi (ví dụ "What's your name?"), bạn chọn câu trả lời tiếng Anh phù hợp ("My name is Lan.") chứ không chọn nghĩa. Bài nghe có nút vuông hình loa ở góc phải (đối diện nút X): bấm để đổi sang làm bằng chữ trong 15 phút, nút chuyển thành loa bị chặn; bấm lần nữa để nghe lại. Câu nói bấm "Bỏ qua" được tính là bỏ qua, không tính đúng.

**Tab Ôn tập** (gộp Ôn tập và Luyện tập cũ) trình bày giống trang Thống kê: 4 ô và 1 ô rộng ở trên, bên dưới là phần Hôm nay (số phút, từ mới, từ đã ôn, câu ngữ pháp) và biểu đồ 7 ngày qua:
- **Từ vựng**: chọn 1 trong 4 loại (Từ và nghĩa, Nghe, Nói, Tổng hợp), rồi chọn độ khó và số câu (10, 20, 30).
- **Ngữ pháp**: ôn các cấu trúc đã học.
- **Từ điển**: các từ đã học, có ô tìm từ và lọc theo mức.
- **Bài tập tự chọn**: chọn dạng câu hỏi và số câu.
- **Bài tập kiểm tra**: 4 phần Nghe, Nói, Đọc, Viết. Hiện mới có giao diện, đang khóa (Sắp ra mắt).

Từ có 5 mức: Từ mới → Đã học → Đã ôn → Đã thuộc → Thông thạo. Mức Khó của "Từ và nghĩa" chỉ gồm các đoạn văn (đoạn văn nằm trong khung riêng, dài thì cuộn trong khung); mức Khó của "Nghe" chỉ gồm các câu trong hội thoại/đoạn văn.
- Mỗi lần ôn chọn ngẫu nhiên 10 hoặc 20 từ, luôn ưu tiên từ ở mức thấp nhất.
- Đúng thì lên 1 mức, sai thì giữ nguyên mức. Từ càng thuộc càng được hẹn ôn lâu hơn (1, 3, 14 ngày).
- Chế độ và độ khó:

| Chế độ | Dễ | Trung bình | Khó |
|---|---|---|---|
| Từ và nghĩa | Gõ nghĩa, chọn gợi ý từ kho đã học (Anh→Việt hoặc ngược lại) | Hiện nghĩa tiếng Việt, gõ từ tiếng Anh | Đoạn văn có ô tiếng Việt, chạm từng ô và gõ từ tiếng Anh |
| Nghe | Nhiều loa và các từ, nghe rồi ghép | Một loa, chọn từ vừa nghe | Nghe từng câu trong hội thoại/đoạn văn, chọn nghĩa A–D |
| Nói | Nghe mẫu rồi đọc theo, chấm % | Chỉ có từ và phiên âm, tự đọc | Đọc to một câu dài |
| Tổng hợp | Chọn nghĩa rồi nói, sau đó phần nghe | Viết từ rồi nói (không nghe mẫu), sau đó phần nghe | Điền đoạn văn → trả lời câu hỏi bằng giọng nói (~3 câu) → nghe và trắc nghiệm |

Trang Thống kê mở từ nút biểu đồ ở Trang chủ.

**Ngữ pháp**: mỗi lần 2 cấu trúc × 10 câu. Dễ: chọn từ đúng theo cấu trúc. Trung bình: chọn từ rồi chọn nghĩa câu. Khó: viết lại câu tiếng Anh từ câu tiếng Việt. Đạt từ 80% thì cấu trúc lên độ khó.

**Bài tập tự chọn**: chọn dạng câu hỏi (trắc nghiệm từ vựng, ngữ pháp, bài đọc, hội thoại, bài nghe, bài nói) và số câu (10/20/30).

**Bài đọc hôm nay**: đoạn văn liền mạch (của bài đã học) chứa nhiều từ cần ôn nhất; chạm câu để xem nghĩa, chạm từ để tra nghĩa, rồi đọc hiểu và viết từ.

**Truyện trinh thám** (không khóa): đọc → nghe (câu sáng lên khi được đọc) → chép từ → phá án (4 câu hỏi). Tối đa 10 sao mỗi truyện.

**Khác**: kho từ của tôi (tìm kiếm, lọc theo mức), nạp từ bên ngoài (dán danh sách hoặc file .txt/.csv), sao lưu và khôi phục bằng mã, nhắc học mỗi ngày, âm thanh hiệu ứng, rung, tốc độ đọc, chọn bộ nhận giọng nói và thử micro (Cài đặt → Giọng nói).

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
| `www/js/content/readings.js` | Đoạn văn liền mạch, câu hỏi đọc hiểu và hội thoại của từng bài (tự viết) |
| `www/js/content/talks.js` | Hội thoại nhập vai cho phần Nói – Khó (tự viết, dài dần theo cấp độ) |
| `www/js/content/pos.js` | Loại từ của từng từ (danh từ, động từ, tính từ…) |
| `www/js/content/stories.js` | Truyện trinh thám |
| `www/js/core.js` | Lưu tiến độ, 5 mức ghi nhớ, giọng đọc, nhận diện giọng nói (Android + Vosk), âm thanh, rung |
| `www/js/gen.js` | Tạo bài đọc, đoạn điền từ, đoạn nghe, câu hỏi từ những gì đã học |
| `www/js/exercises.js` | Vẽ từng dạng bài và hàm tạo bài |
| `www/js/flows.js` | Các luồng học: bài mới, ôn tập, ngữ pháp, bài tập, bài đọc, truyện |
| `www/js/screens.js` | 4 tab (Trang chủ, Ôn tập, Truyện, Cài đặt) và các trang phụ |
| `www/js/ui.js`, `app.js` | Thành phần dùng chung, điều hướng, nút Back |
| `www/css/app.css` | Giao diện và hiệu ứng chuyển động (băng kết quả trồi lên có mép gợn sóng và giấy màu, vệt sáng trên đáp án đúng, chuyển câu trượt ngang, tia chớp khi đúng liên tiếp 5, 10, 15… câu, thẻ số liệu bật lần lượt ở màn kết quả, chữ sáng dần theo lời đọc) |
| `www/fonts/` | Font Nunito (có dấu tiếng Việt, giấy phép OFL) |
| `www/img/pic/` | 74 biểu tượng giao diện vẽ phẳng 2D cùng phong cách với ảnh từ vựng (chế độ ôn, độ khó, biểu tượng bài học, cúp, ngọn lửa, cài đặt, thông báo…). Chữ có emoji trong app tự được thay bằng hình này |
| `www/img/art/` | 250 ảnh minh họa phẳng 2D tự vẽ cho cả 250 từ (màu tươi, khối tròn, không viền; dàn nhân vật riêng của app: Lan, Nam, bố, mẹ, ông, bà, em bé). Thứ trong tuần là tờ lịch đúng ngày, số đếm kèm đồ vật, màu là vệt sơn, bộ phận cơ thể có vòng khoanh… |
| `www/js/content/art.js` | Danh sách từ đã có ảnh minh họa riêng (tạo tự động) |
| `www/js/content/pics.js` | Danh sách emoji đã có ảnh 3D (emoji không có ảnh thì app hiện emoji chữ như cũ) |
| `scripts/validate-course.mjs` | Kiểm tra nội dung (chạy `npm run check`) |
| `scripts/test-speech.mjs` | Kiểm thử tự động bộ chấm đọc từ và câu và phần bật micro (chạy `npm test`) |
| `scripts/flat/`, `scripts/make-art.mjs` | Bộ vẽ tranh phẳng (`kit.mjs`: bảng màu, nhân vật, dáng người; `objs.mjs`: đồ vật dùng chung; `s01`…`s21.mjs`: cảnh của từng nhóm 5 bài) và chương trình xuất ảnh (chạy: `node scripts/make-art.mjs --sheet xem-truoc.png`, cần Playwright) |
| `scripts/make-pics.mjs` | Chép ảnh 3D cho mọi emoji app đang dùng và tạo `pics.js` |
| `scripts/make-icons.py` | Vẽ biểu tượng app và màn hình chào |
| `docs/PROMPT_TAO_NOI_DUNG.md` | Mẫu lệnh để AI viết thêm bài |

## 5. Thêm bài học mới (A2 trở đi)

1. Tạo file `www/js/content/a2.js` theo mẫu `a1.js` (dùng lệnh trong `docs/PROMPT_TAO_NOI_DUNG.md` để AI viết).
2. Thêm dòng `<script src="js/content/a2.js"></script>` vào `www/index.html` trước `stories.js`, và thêm `'a2.js'` vào danh sách file trong `scripts/validate-course.mjs`.
3. Vẽ cảnh cho từ mới trong `scripts/flat/` rồi chạy `node scripts/make-art.mjs` (chương trình báo lỗi nếu còn từ chưa có cảnh). Nếu mã nguồn dùng emoji giao diện mới, vẽ thêm hình trong `scripts/flat/icons.mjs` rồi chạy `node scripts/make-pics.mjs` (cũng báo lỗi nếu thiếu hình).
4. Chạy `npm run check` và `npm test`. Bộ kiểm tra báo lỗi nếu câu nào dùng từ chưa học, cụm ghép câu không khớp, bài không đủ 10 từ, từ bị lặp…; `npm test` kiểm tra bộ chấm đọc.
5. Đẩy mã lên nhánh làm việc. GitHub tự đóng gói APK mới.

## 6. Giọng nói

- Cài đặt → Giọng nói có 3 lựa chọn: **Tự động** (mặc định), **Android**, **Vosk**, kèm nút thử micro và lỗi gần nhất nếu có.
- Bộ nhận giọng của Android (qua plugin mã nguồn mở `@capacitor-community/speech-recognition`): nhanh và chính xác. Cần mạng, trừ khi máy đã tải gói tiếng Anh ngoại tuyến (Cài đặt điện thoại → Google → Giọng nói / Nhận dạng giọng nói ngoại tuyến).
- Vosk: khi đóng gói, quy trình trên GitHub tải mô hình tiếng Anh nhỏ (khoảng 40 MB, file `model/model.tgz`; không dùng đuôi `.tar.gz` vì công cụ đóng gói Android tự giải nén và đổi tên file `.gz`) và đưa vào APK, nên chạy không cần mạng; lần đầu mở mất 10–30 giây. Máy chỉ nghe theo bộ từ của khóa học nên nhận đúng hơn với người mới học.
- Chế độ Tự động dùng Android trước, lỗi thì chuyển sang Vosk. Vosk chỉ được mở sẵn khi máy không có bộ nhận của Android, để app không bị nặng.
- Chống lỗi micro "vừa bật đã tắt": trước khi nghe, app tắt giọng đọc và chờ một chút để micro rảnh; nếu bộ nhận của Android báo đang bận, hoặc vừa bật (dưới 1,5 giây) đã báo không nghe thấy, thì app tự bật lại một lần; vẫn bận thì nhắc bạn chạm lại (không chuyển hẳn sang Vosk). Mới bật micro dưới 0,8 giây thì chạm thêm không làm tắt micro (tránh chạm đúp). Nếu bộ nhận treo, app tự dừng sau thời gian nghe tối đa.
- Nếu bản cài không có mô hình hoặc micro bị chặn, phần nói vẫn chạy và cho bạn tự đánh giá "Tôi đọc đúng / Chưa đúng".

**Cách chấm đọc từ và câu** (trong `www/js/core.js`, các hàm `speechScore`, `wordEq`, `speechPass`; phần trả lời câu hỏi bằng giọng nói không dùng cách chấm này):
- Từ phải khớp đúng: "five" mà máy nghe "fine", "books" mà máy nghe "book", "think" mà máy nghe "thin" đều là sai. Chỉ tên riêng trong danh sách `names` của khóa học (Lan, Nam, Lucky…) được lệch tối đa 1/4 số chữ cái.
- Trước khi so, cả câu mẫu và câu máy nghe được đều được đưa về cùng một dạng để không bắt lỗi oan: chữ số và chữ viết số là một (5 = five, 7:00 = seven o'clock); viết tắt và viết đầy đủ là một (I'm = I am, don't = do not); các từ đồng âm là một (two = too = to, no = know, see = sea…). Danh sách từ đồng âm là `HOMOPHONES`, danh sách viết tắt là `CONTRACTIONS`, đều ở đầu phần chấm trong `core.js`; muốn bổ sung chỉ cần thêm một dòng.
- Chỉ chấm kết quả đầu tiên của bộ nhận giọng. Số kết quả được xét là hằng số `SPEECH.ALTS` (mặc định 1).
- Đạt khi: câu dưới 5 từ phải đúng hết; câu từ 5 từ trở lên đúng ít nhất 80%. Hai con số này là `SPEECH.SHORT` và `SPEECH.PASS_PCT`, dùng chung cho màu điểm, âm thanh, câu thông báo, kết quả cuối và cả hội thoại nhập vai (hội thoại đạt khi số câu đạt cũng theo đúng quy tắc này).
- Đọc to dùng giọng có sẵn của điện thoại. Nên cài gói giọng tiếng Anh (Mỹ) ngoại tuyến trong Cài đặt → Chuyển văn bản thành giọng nói.

## 7. Giới hạn hiện tại

- Có A0 (10 bài) và A1 (15 bài): 250 từ, 25 điểm ngữ pháp, 4 truyện. A2–C2 sẽ thêm theo mục 5.
- Hình minh họa dùng emoji.
- Gỡ ứng dụng là mất tiến độ, hãy dùng "Sao lưu và khôi phục" trước khi đổi máy.
