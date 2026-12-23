# Học Tiếng Anh Mỗi Ngày (bản Android)

Ứng dụng học tiếng Anh trên điện thoại Android, đi từ A0 đến C2: 165 bài học (1.650 từ, 115 cấu trúc ngữ pháp) và một kho 3.600 từ nữa nhận dần từ rương thưởng mỗi ngày.
- Không cần mạng sau khi cài, không cần tài khoản. Tiến độ lưu ngay trên máy.
- Riêng **Bài tập tự chọn** và **Bài tập kiểm tra** dùng trí tuệ nhân tạo (AI) Claude để viết bài mới: cần mạng và khóa API (mã truy cập) của chính bạn, xem mục 7 và 8.
- Luyện đủ 4 kỹ năng: nghe, nói, đọc, viết. Nhận diện giọng nói dùng bộ nhận giọng của Android, dự phòng bằng Vosk (mã nguồn mở, chạy trên máy).
- Mọi bài đọc, hội thoại, câu hỏi chỉ dùng từ và ngữ pháp bạn đã học.
- Tab **Truyện** có 14 vụ án trinh thám cho đủ 7 trình độ A0–C2, viết sẵn trong app, chơi được khi không có mạng.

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
- Băng chuyền bài học: vuốt ngang để xem 165 bài. Không khóa bài: bài chưa học chỉ giấu từ vựng (dấu ?), học được ngay. Để app nhẹ, chỉ 4 thẻ mỗi bên của thẻ đang xem được vẽ nội dung và tải ảnh.
- Nút "Cấp độ" mở **Lộ trình**: 7 chương A0–C2, mở sẵn chương đang học, chạm tên chương khác để mở hoặc đóng.
- **Rương thưởng mỗi ngày** ở góc phải, dưới nút "Cấp độ" (chấm đỏ: chưa nhận). Mỗi ngày 1 rương; chưa nhận thì rương ở đó tới khi nhận, không cộng dồn. Bấm vào là vào bài gồm 4 màn: phần 1 học 10 từ bằng hai màn cột 5–5 (xem các cặp Anh – Việt, bấm "Xáo trộn" rồi ghép), phần 2 nghe bằng hai màn cột nghe 5–5. Xong cả 4 màn thì nhận 10 từ vào từ điển ở cấp "Đã học" (ghép sai vẫn nhận), tính vào số từ mới hôm nay và chuỗi ngày. Thoát giữa chừng thì rương còn nguyên, lần sau gặp lại đúng 10 từ đó và làm lại từ đầu.
  - 10 từ lấy ngẫu nhiên từ Kho từ, trong trình độ thấp nhất còn từ (hết A1 mới sang A2…), chỉ lấy từ chưa có trong từ điển. Hết 3.600 từ thì không còn rương.
- Mỗi bài có 3 sao = 3 phần, chạm vào sao để học phần đó, hoặc bấm nút trên thẻ để học phần tiếp theo:
  1. **Từ vựng** (10 từ, chia 2 đợt, mỗi đợt 5 từ). Mỗi đợt: hình và từ tiếng Anh, chọn 1 trong 2 nghĩa (nghĩa sai lấy ngẫu nhiên trong 9 từ còn lại của bài) → cột 5–5 (xem các cặp rồi bấm "Xáo trộn" để ghép) → nghe, chọn 1 trong 4 từ. Xong 2 đợt thì xáo cả 10 từ: 5 từ để nghe rồi nói theo, 5 từ còn lại để nghe rồi viết lên các gạch.
  2. **Ngữ pháp** (mỗi bài một cấu trúc, câu có từ đơn giản trước): thẻ giới thiệu → 5 câu chọn từ điền vào chỗ khuyết, luôn khuyết đúng điểm ngữ pháp đang học → 5 câu xếp từ → 2 câu tự viết từ tiếng Việt sang tiếng Anh. Bài C1 và C2 (116–165) không có cấu trúc mới: phần này ôn lại một cấu trúc cũ (ghi "Ôn: …"), bài số n ôn cấu trúc của bài n − 50; học các bài này không làm hạ cấp ngữ pháp đã có.
  3. **Thực hành** (dùng từ của bài trong cấu trúc của bài): cột nghe 5–5 → 5 câu xếp từ → hội thoại ngắn, máy nói trước, bạn nói 2 câu → 2 câu tự viết.
- Cả 3 phần đều kết thúc bằng việc làm lại các câu đã sai (mỗi câu một lần), trừ các bài cột 5–5. Câu nói đã bấm "Bỏ qua" không bị hỏi lại.
- Câu xếp và câu tự viết chấp nhận nhiều cách viết đúng (đổi chỗ từ chỉ thời gian…). Viết đúng nhưng khác câu mẫu thì app hiện thêm câu mẫu.
- **Từ viết tắt**: viết tắt hay viết đủ đều đúng (I'm = I am, what's = what is, I'll = I will, don't = do not…), có hay không có dấu ' cũng được ("im sorry" = "I'm sorry" = "I am sorry"). Câu nào có chữ viết tắt thì dưới kết quả có dòng nhắc dạng đầy đủ, ví dụ "I'm = I am". Bài càng về sau càng nhiều câu viết tắt: bài 1–5 viết đủ, sau đó tăng dần, từ bài 25 trở đi câu nào viết tắt được thì viết tắt. Ôn ngữ pháp tăng theo số bài đã học; bài do AI viết tăng theo trình độ A0–C2.
- Bài đã đủ 3 sao có một vòng xanh khép kín ở viền ngoài của thẻ bài (vừa học xong thì vòng chạy một lượt).
- Vòng % góc trái: tiến trình của chương đang học (số sao). Thanh mục tiêu ngày: bấm để xem phút học hôm nay/hôm qua, tuần này/tuần trước và đổi mục tiêu.
- Chuỗi ngày và 7 ngày trong tuần. Bấm biểu tượng cú để xem thống kê.

**Khi làm bài**: màn làm bài luôn vừa một màn hình (không trượt), câu hỏi nằm ngay dưới tiêu đề. Chạm đáp án rồi bấm "Kiểm tra", xem xong bấm "Tiếp tục".
- Thoát giữa chừng hay làm xong đều quay về đúng trang đã mở bài đó (ví dụ trang "Ôn từ vựng", "Bài đọc"), không về thẳng tab Ôn tập.
- Các hộp chọn (chọn độ khó, số câu, tạo bài…) hiện nổi giữa màn hình. Riêng "Lộ trình học" vẫn là danh sách kéo từ dưới lên.
- Mọi chỗ gõ chữ dùng bàn phím riêng của app (có phím cách); gõ nghĩa tiếng Việt không dấu cũng được và chọn từ khung gợi ý. Từ tiếng Anh gõ thẳng lên các gạch.
- Từ mới và bài nghe chọn từ: kiểm tra xong hiện khung từ che kín đáp án (xanh nếu đúng, đỏ nếu sai) gồm từ, loại từ, phiên âm, nghĩa, câu ví dụ.
- Bài nghe có nút "Không nghe được" ở góc phải trên cùng: bấm là đổi ngay sang làm bằng chữ.
- Bài nối cột: nút "Tiếp tục" xám cho tới khi ghép đúng hết; chọn sai chỉ hiện đỏ rồi tự bỏ chọn.
- Bài nói: chấm theo từng từ, từ đọc đúng chuyển xanh, sai chuyển đỏ ngay trên câu cần đọc, bên cạnh là % từ đúng; dòng "Máy nghe được" là đúng câu máy đã chấm. Cách chấm xem mục 6. Hội thoại (sao 3 của bài học): máy nói bên trái, bạn đọc câu bên phải.
- Bài nghe có nút vuông hình loa ở góc phải (đối diện nút X): bấm để đổi sang làm bằng chữ trong 15 phút, nút chuyển thành loa bị chặn; bấm lần nữa để nghe lại. Câu nói bấm "Bỏ qua" được tính là bỏ qua, không tính đúng.

**Tab Ôn tập** trình bày giống trang Thống kê, vừa một màn hình, không cuộn: 4 ô và 1 ô rộng ở trên, bên dưới là phần Hôm nay (số phút, từ mới, từ đã ôn, câu ngữ pháp) và biểu đồ 7 ngày qua (màn hình thấp thì biểu đồ tự ngắn lại):
- **Từ vựng**: chọn 1 trong 4 loại (Từ và nghĩa, Nghe, Nói, Tổng hợp), rồi chọn độ khó và số từ (10, 20, 30).
- **Ngữ pháp**: nút lớn "Ôn lại ngữ pháp" và danh sách các cấu trúc đã học kèm cấp của từng cấu trúc.
- **Từ điển**: các từ đã học, có ô tìm từ, nút sắp xếp và biểu tượng kỹ năng.
- **Bài tập tự chọn**: Bài đọc, Hội thoại, Nghe hội thoại do AI viết riêng cho bạn (mục 7).
- **Bài tập kiểm tra**: bài thi có đồng hồ theo kiểu TOEIC, 4 kỹ năng Nghe, Đọc, Nói, Viết, đề do AI soạn từ các từ bạn đã học (mục 8).

**Cấp của từ**: Từ mới → Đã học → Đã ôn → Đã thuộc → Thông thạo. Mỗi từ được luyện theo 3 kỹ năng: Từ và nghĩa, Nghe, Nói.
- Từ chỉ lên cấp khi đã làm đúng **đủ 3 kỹ năng** (gọi là xong 1 đợt). Ví dụ Từ và nghĩa, Nghe làm ở mức Khó nhưng Nói chỉ ở mức Dễ thì đợt đó tính là Dễ.
- Mỗi đợt lên 1 cấp, nhưng bị chặn ở mốc của độ khó: Dễ tối đa tới **Đã ôn**, Trung bình tối đa tới **Đã thuộc**, chỉ Khó mới lên được **Thông thạo**.
- Làm khó thì được nhảy cấp: một đợt Trung bình đưa từ lên ít nhất Đã thuộc, một đợt Khó đưa thẳng lên Thông thạo (kể cả từ mới).
- Trả lời sai: từ giữ nguyên cấp và được đưa vào ôn lại sớm; câu sai không được tính vào đợt. Từ không bao giờ bị hạ cấp.
- Mỗi lần ôn ưu tiên từ còn thiếu kỹ năng đang ôn (và chưa chạm mốc), rồi tới từ đến hạn ôn và từ ở cấp thấp. Từ càng thuộc càng được hẹn ôn lâu hơn (1, 3, 14 ngày).
- Màn kết quả cho biết từ nào lên cấp; nếu không từ nào lên, có dòng nhắc lý do (chưa đủ 3 kỹ năng, hoặc đã chạm mốc của độ khó này).

| Loại | Dễ | Trung bình | Khó |
|---|---|---|---|
| Từ và nghĩa | Nối 5 cặp: tiếng Anh bên trái, tiếng Việt bên phải | Hiện nghĩa tiếng Việt, gõ từ tiếng Anh và chọn trong khung gợi ý | Hiện nghĩa tiếng Việt, tự gõ từ tiếng Anh lên các gạch |
| Nghe | Nhiều loa và các từ, nghe rồi nối | Một loa, chọn từ vừa nghe | Nghe từ tiếng Anh rồi gõ lại từ đó |
| Nói | Nghe mẫu rồi đọc theo | Chỉ có từ và phiên âm, tự đọc | Chỉ thấy nghĩa tiếng Việt, nói từ tiếng Anh |
| Tổng hợp | Trộn ngẫu nhiên cả 3 kỹ năng ở mức Dễ; mỗi từ được giao kỹ năng nó còn thiếu trong đợt | Như vậy, ở mức Trung bình | Như vậy, ở mức Khó |

Phần Nói đã được nới cho dễ đạt hơn: app xét tới 5 kết quả máy nghe được và lấy kết quả tốt nhất, coi chữ cái đọc giống từ là đúng (c = see, u = you…), chấp nhận cách viết Anh/Mỹ (colour = color) và tự ghép từ bị máy tách đôi (good bye = goodbye).

**Từ điển**: không còn ảnh, mỗi từ có loại từ viết tắt (n) danh từ, (v) động từ, (adj) tính từ…
- Nút sắp xếp cạnh tiêu đề: A→Z, Z→A, cũ→mới, mới→cũ, cấp cao→thấp, cấp thấp→cao (app nhớ lựa chọn).
- Mỗi dòng có 3 biểu tượng kỹ năng (Aa = Từ và nghĩa, tai nghe = Nghe, micro = Nói): màu cho biết mức cao nhất từng làm đúng (xám chưa làm, xanh lá Dễ, xanh dương Trung bình, vàng Khó); chấm nhỏ là kỹ năng đã luyện trong đợt hiện tại.
- Chạm vào một từ để xem chi tiết và còn thiếu kỹ năng nào để lên cấp tiếp.

**Ngữ pháp**: mỗi cấu trúc cũng có 5 cấp như từ. Bấm "Ôn lại ngữ pháp" để chọn:
- 2 cấu trúc đang ở cấp thấp nhất (bấm "Đổi cấu trúc khác" để đổi), độ khó và số câu (10, 20, 30), rồi bấm "Tạo".
- Dễ: câu tiếng Việt và câu tiếng Anh có chỗ trống, chọn 1 trong 4 từ. Trung bình: xếp các mảnh từ thành câu tiếng Anh. Khó: tự gõ câu tiếng Anh. Tổng hợp: trộn ngẫu nhiên 3 dạng.
- Chạm một cấu trúc trong danh sách để ôn riêng cấu trúc đó (tự lấy 10 câu).
- Cấu trúc lên cấp khi làm đúng tất cả các câu của nó trong lần ôn, cùng mốc chặn và nhảy cấp như từ (Tổng hợp tính theo dạng khó nhất đã gặp). Nút "Xem cấu trúc" trong bài để xem lại công thức.

**Tab Truyện**: 14 truyện trinh thám kể bằng tin nhắn, mỗi trình độ (A0, A1, A2, B1, B2, C1, C2) có 2 vụ. Mở hết, không khóa theo bài học, không cần mạng, không dùng AI. Bạn là thám tử:
1. **Mở đầu**: tin nhắn kể chuyện hiện lần lượt ("đang gõ…"), chờ lâu hay mau tùy câu dài ngắn; chạm màn hình để hiện ngay. Cuối phần này bạn được giao nhiệm vụ.
2. **Điều tra**: chạm vào một nhân vật rồi chọn câu hỏi có sẵn (không nói, không gõ), đổi người lúc nào cũng được. Câu trả lời có manh mối thì hiện thẻ "New clue" (manh mối mới) và tự ghi vào Sổ manh mối (nút góc phải trên cùng). Từ A2, một số câu bị khóa "You need more clues" (cần thêm manh mối) cho tới khi bạn tìm ra điều liên quan từ người khác; mở được câu mới thì tên người đó có nhãn "Câu hỏi mới". Được khoảng nửa số manh mối thì có biến cố.
3. **Giải mã**: đủ mọi manh mối mới bấm được. Chọn một người rồi "Kết luận". Đúng thì xem đoạn kết và vụ án được đánh dấu "ĐÃ GIẢI"; sai thì app cho biết vì sao không phải người đó (không lộ thủ phạm), rồi bạn chọn "Xem lại manh mối" hoặc "Làm lại từ đầu".
- Mỗi tin nhắn có nút nghe và nút dịch (nghĩa mặc định ẩn); chạm vào từ để xem nghĩa. Giọng nữ cao hơn, giọng nam trầm hơn.
- Khung hỏi chuyện chỉ hiện tiếng Anh ở mọi trình độ (cả câu hỏi, nút bấm, thẻ manh mối); nghĩa tiếng Việt chỉ hiện khi bấm nút dịch hoặc chạm vào từ.
- Thoát giữa chừng thì lần sau vào tiếp đúng chỗ. Vụ đã giải chơi lại được mà không mất dấu "ĐÃ GIẢI". Chơi vụ án không làm đổi cấp của từ vựng.

**Khác**: nạp từ bên ngoài (dán danh sách hoặc file .txt/.csv; từ có sẵn trong bài học hay trong Kho từ thì dùng luôn từ đó, có đủ phiên âm và loại từ, không tạo bản trùng), sao lưu và khôi phục bằng mã, nhắc học mỗi ngày, âm thanh hiệu ứng, rung, tốc độ đọc, chọn bộ nhận giọng nói và thử micro (Cài đặt → Giọng nói), nhập khóa AI (Cài đặt → Trợ lý AI).

## 3. Chạy thử trên máy tính

```bash
cd english-app/www
python3 -m http.server 8080
```

Mở `http://localhost:8080`, bấm F12 rồi chọn chế độ điện thoại.

## 4. Cấu trúc thư mục

| Thư mục / file | Việc của nó |
|---|---|
| `www/js/content/a0.js`, `a1.js` | Nội dung bài 1–25 (viết tay): từ, câu ví dụ, hội thoại, câu hỏi nói, ngữ pháp |
| `www/js/content/a2.js`, `b1.js`, `b2.js`, `c1.js`, `c2.js` | Nội dung bài 26–165, cùng cấu trúc. **Tạo tự động** từ thư mục `data/` (mục 5), không sửa tay |
| `www/js/content/bank.js` | Kho từ: 3.600 từ (mã `K0001`–`K3600`) có nghĩa, phiên âm, loại từ, trình độ; không có câu ví dụ và ảnh. Tạo tự động từ `data/excel.json` |
| `data/excel.json` | Dữ liệu lấy từ file Excel "5000 từ và ngữ pháp A2–C2": tên bài, từ, nghĩa, phiên âm, loại từ, ngữ pháp, kho từ |
| `data/noi-dung/*.txt` | Phần viết thêm cho bài 26–165: câu ví dụ chia cụm, emoji, hội thoại, câu hỏi nói, bài đọc, câu luyện của sao 2 và sao 3 |
| `www/js/content/drills.js` | Câu luyện của sao 2 và sao 3 cho 115 cấu trúc ngữ pháp, và câu luyện riêng của 50 bài C1–C2 (ghi theo mã bài, ví dụ `C1-116`): chỗ khuyết, đáp án sai, các cách viết khác cũng đúng, hội thoại ngắn (tự viết). Phần của bài 26–165 nằm giữa hai dòng đánh dấu và được tạo tự động |
| `www/js/content/readings.js` | Đoạn văn liền mạch, câu hỏi đọc hiểu (từ bản 2.4.2 chưa có màn nào mở) và hội thoại của từng bài (tự viết) |
| `www/js/content/talks.js` | Hội thoại nhập vai cho phần Nói – Khó (tự viết, dài dần theo cấp độ) |
| `www/js/content/pos.js` | Loại từ của từng từ (danh từ, động từ, tính từ…) |
| `www/js/content/cases-a0.js` … `cases-c2.js` | 14 vụ án, mỗi trình độ một file 2 vụ (tự viết). Mỗi vụ có phần `truth` ghi sự thật (thủ phạm, lý do, cách làm, ai ở đâu lúc mấy giờ, vì sao suy ra được), rồi tới lời kể, nhân vật, câu hỏi, manh mối, đoạn kết và bảng nghĩa `gloss` |
| `www/js/content/cases-gloss.js` | Nghĩa của các từ hay gặp trong vụ án từ A2 trở lên (app chưa có từ điển cho các cấp này) |
| `www/js/core.js` | Lưu tiến độ, 5 mức ghi nhớ, từ viết tắt (`fullText` viết đủ, `shortText` viết tắt tự nhiên, `matchWritten` so câu người học gõ), giọng đọc, nhận diện giọng nói (Android + Vosk), âm thanh, rung |
| `www/js/gen.js` | Chọn câu luyện của từng bài; tạo bài đọc, đoạn điền từ, đoạn nghe, câu hỏi từ những gì đã học; chọn câu nào viết tắt theo bài (`shortShare`, `shortSome`) |
| `www/js/exercises.js` | Vẽ từng dạng bài và hàm tạo bài |
| `www/js/flows.js` | Các luồng học: bài mới, ôn từ vựng, ôn ngữ pháp, bài đọc, màn kết quả |
| `www/js/chest.js` | Rương thưởng mỗi ngày: hình vẽ, nút ở Trang chủ, 4 màn học và màn nhận từ. Cách chọn từ và nhận thưởng nằm ở `core.js` (`chestWords`, `claimChest`) |
| `www/js/cases.js` | Vụ án: luật chơi (mở khóa câu hỏi, đủ manh mối, biến cố), kể tin nhắn, hỏi chuyện, Sổ manh mối, giải mã, lưu chỗ đang chơi |
| `www/js/ai.js` | Bài tập tự chọn bằng AI: hộp tạo bài, gọi Claude, kiểm tra bài AI trả về, lưu bài, dịch câu khi chạm, ghi số token, trang nhập khóa. Phần gọi Claude và ghi token dùng chung cho Bài tập kiểm tra |
| `www/js/exam.js` | Bài tập kiểm tra: màn chính, hộp chọn, chọn từ theo cấp, gọi AI soạn đề, kiểm tra đề AI trả về, 4 phần thi, đồng hồ đếm ngược, chấm điểm, màn kết quả, xem lại, lịch sử 20 lần |
| `www/vendor/anthropic-sdk.js` | Thư viện chính thức của Anthropic để gọi Claude (đóng gói từ `@anthropic-ai/sdk` bằng `npm run build:sdk`, chỉ được tải khi tạo bài) |
| `www/js/screens.js` | 4 tab (Trang chủ, Ôn tập, Truyện, Cài đặt) và các trang phụ |
| `www/js/ui.js`, `app.js` | Thành phần dùng chung, điều hướng, nút Back |
| `www/css/app.css` | Giao diện và hiệu ứng chuyển động (băng kết quả trồi lên có mép gợn sóng và giấy màu, vệt sáng trên đáp án đúng, chuyển câu trượt ngang, tia chớp khi đúng liên tiếp 5, 10, 15… câu, thẻ số liệu bật lần lượt ở màn kết quả, chữ sáng dần theo lời đọc) |
| `www/fonts/` | Font Nunito (có dấu tiếng Việt, giấy phép OFL) |
| `www/img/pic/` | 192 biểu tượng giao diện vẽ phẳng 2D cùng phong cách với ảnh từ vựng (chế độ ôn, độ khó, biểu tượng bài học, cúp, ngọn lửa, cài đặt, thông báo…). Chữ có emoji trong app tự được thay bằng hình này |
| `www/img/art/` | 1.650 ảnh minh họa phẳng 2D tự vẽ cho mọi từ của 165 bài (màu tươi, khối tròn, không viền; dàn nhân vật riêng của app: Lan, Nam, bố, mẹ, ông, bà, em bé). Thứ trong tuần là tờ lịch đúng ngày, số đếm kèm đồ vật, màu là vệt sơn, bộ phận cơ thể có vòng khoanh… |
| `www/img/case/` | 14 bìa vụ án và 52 chân dung nhân vật, vẽ phẳng 2D cùng phong cách |
| `www/js/content/art.js` | Danh sách từ đã có ảnh minh họa riêng (tạo tự động) |
| `www/js/content/pics.js` | Danh sách emoji đã có hình vẽ (emoji không có ảnh thì app hiện emoji chữ như cũ) |
| `scripts/import-excel.py` | Đọc file Excel, kiểm tra mã và ghi ra `data/excel.json` (chạy: `python3 -I scripts/import-excel.py <file.xlsx>`, cần openpyxl) |
| `scripts/build-content.mjs`, `content-source.mjs` | Ghép `data/excel.json` với `data/noi-dung/*.txt` thành các file trong `www/js/content` (chạy: `npm run build:content`). `npm run check` báo lỗi nếu file tạo ra không còn khớp với nguồn |
| `scripts/print-excel.py` | In từ và ngữ pháp của một số bài để tiện viết nội dung (chạy: `python3 -I scripts/print-excel.py 41 55`) |
| `scripts/validate-course.mjs` | Kiểm tra nội dung (chạy `npm run check`): mỗi bài đủ 10 từ và đủ câu luyện, không trùng từ giữa các bài và kho, câu chỉ dùng từ được phép, mọi từ có nghĩa và phiên âm; nhắc các từ và bài còn thiếu hình |
| `scripts/check-cases.mjs` | Kiểm tra 14 vụ án (chạy cùng `npm run check`): đủ số tin, nhân vật, câu hỏi và độ dài câu theo trình độ; đúng 1 thủ phạm; thử hết mọi thứ tự hỏi xem có câu nào bị khóa mãi không; mọi từ đều có nghĩa; đủ hình. `node scripts/check-cases.mjs --clues c-b1-1` in riêng các manh mối để đọc lại |
| `scripts/test-speech.mjs` | Kiểm thử tự động bộ chấm đọc từ và câu và phần bật micro (chạy `npm test`) |
| `scripts/test-levels.mjs` | Kiểm thử quy tắc lên cấp theo 3 kỹ năng, mốc chặn, nhảy cấp, chuyển dữ liệu cũ (chạy `npm test`) |
| `scripts/test-lesson.mjs` | Kiểm thử quy trình 3 sao của cả 165 bài: đúng thứ tự, đúng số câu, đúng từ, câu sai được làm lại ở cuối, đáp án sai không thành câu đúng; từ viết tắt được chấm đúng (có hay không có dấu ') và tăng dần theo bài (chạy `npm test`) |
| `scripts/test-bank.mjs` | Kiểm thử Kho từ, nạp từ và rương thưởng: chọn từ, thoát giữa chừng, nhận xong, sang ngày mới, bỏ vài ngày, sao lưu rồi khôi phục, giữ nguyên dữ liệu của bản cũ (chạy `npm test`) |
| `scripts/test-ai.mjs` | Kiểm thử phần đọc bài AI trả về (ô trống, câu hỏi hỏng), khuôn trả lời, mức trần token, lời nhắc gửi AI, dịch khi chạm (lấy lại nghĩa đã lưu, báo khi mất mạng) và câu ôn ngữ pháp của cả 115 cấu trúc (chạy `npm test`, không cần mạng) |
| `scripts/test-exam.mjs` | Kiểm thử Bài tập kiểm tra: chọn từ theo cấp, lời nhắc và khuôn trả lời gửi AI, kiểm tra đề AI trả về, tách câu phần Nói, chấm phần Viết, tính điểm, lịch sử, số lần gọi AI và mức trần token (dùng AI giả, chạy `npm test`, không cần mạng) |
| `scripts/flat/`, `scripts/make-art.mjs` | Bộ vẽ tranh phẳng (`kit.mjs`: bảng màu, nhân vật, dáng người; `objs.mjs`, `lib*.mjs`: đồ vật, con vật, cảnh dùng chung; `s01`…`s21.mjs`: cảnh của bài 1–25; `a2a`…`c2c.mjs`: cảnh của bài 26–165) và chương trình xuất ảnh, chỉ vẽ từ chưa có ảnh (chạy: `node scripts/make-art.mjs`, cần Playwright; vẽ lại một từ: `--only lion`, xem trước: `--sheet xem-truoc.png`) |
| `scripts/flat/case-covers.mjs`, `case-faces.mjs`, `scripts/make-cases.mjs` | Tranh bìa, chân dung của các vụ án và chương trình xuất ảnh (chạy: `node scripts/make-cases.mjs`, cần Playwright) |
| `scripts/make-pics.mjs` | Xuất hình cho mọi emoji app đang dùng (vẽ trong `scripts/flat/icons.mjs`, `icons2.mjs`) và tạo `pics.js` |
| `scripts/make-icons.py` | Vẽ biểu tượng app và màn hình chào |
| `docs/PROMPT_TAO_NOI_DUNG.md` | Mẫu lệnh để AI viết thêm bài |

## 5. Sửa hoặc thêm bài học

Bài 26–165 và Kho từ được tạo tự động từ thư mục `data/`, đừng sửa thẳng các file `a2.js`…`c2.js`, `bank.js`.

1. **Đổi từ, nghĩa, phiên âm, ngữ pháp**: sửa file Excel rồi chạy `python3 -I scripts/import-excel.py <file.xlsx>`. Giữ nguyên số bài và các mã (`L26-1`, `g26`, `K0001`…) để người đang học không mất tiến độ.
2. **Đổi câu ví dụ, hội thoại, bài đọc, câu luyện**: sửa file trong `data/noi-dung/`. Cách viết ghi ở đầu `scripts/content-source.mjs`; muốn nhờ AI viết thì dùng mẫu lệnh trong `docs/PROMPT_TAO_NOI_DUNG.md`.
3. Chạy `npm run build:content` để tạo lại các file trong `www/js/content`.
4. Từ mới thì vẽ cảnh trong `scripts/flat/` rồi chạy `node scripts/make-art.mjs`. Biểu tượng bài học mới thì vẽ trong `scripts/flat/icons2.mjs` rồi chạy `node scripts/make-pics.mjs`. Từ chưa có ảnh vẫn học được, app tạm hiện emoji.
5. Chạy `npm run check` và `npm test`. Bộ kiểm tra báo lỗi nếu câu nào dùng từ chưa học, cụm ghép câu không khớp, bài không đủ 10 từ, từ bị lặp…
6. Đẩy mã lên nhánh làm việc. GitHub tự đóng gói APK mới.

**Thêm hoặc sửa vụ án**: sửa file `www/js/content/cases-<trình độ>.js`. Viết phần `truth` trước, rồi mới viết lời khai cho khớp. Nhân vật hay vụ mới thì vẽ thêm trong `scripts/flat/case-faces.mjs`, `case-covers.mjs` và chạy `node scripts/make-cases.mjs`. Sau đó chạy `npm run check`: bộ kiểm tra chỉ ra câu quá dài, từ chưa có nghĩa, câu hỏi không bao giờ mở được… Giữ nguyên mã câu hỏi (`q1`…) và mã manh mối (`k1`…) thì người đang chơi dở không mất tiến độ.

## 6. Giọng nói

- Cài đặt → Giọng nói có 3 lựa chọn: **Tự động** (mặc định), **Android**, **Vosk**, kèm nút thử micro và lỗi gần nhất nếu có.
- Bộ nhận giọng của Android (qua plugin mã nguồn mở `@capacitor-community/speech-recognition`): nhanh và chính xác. Cần mạng, trừ khi máy đã tải gói tiếng Anh ngoại tuyến (Cài đặt điện thoại → Google → Giọng nói / Nhận dạng giọng nói ngoại tuyến).
- Vosk: khi đóng gói, quy trình trên GitHub tải mô hình tiếng Anh nhỏ (khoảng 40 MB, file `model/model.tgz`; không dùng đuôi `.tar.gz` vì công cụ đóng gói Android tự giải nén và đổi tên file `.gz`) và đưa vào APK, nên chạy không cần mạng; lần đầu mở mất 10–30 giây. Máy chỉ nghe theo các từ trong từ điển của bạn, từ của bài đang mở và hội thoại liên quan (không nạp cả 5.000 từ) nên nhận đúng hơn.
- Chế độ Tự động dùng Android trước, lỗi thì chuyển sang Vosk. Vosk chỉ được mở sẵn khi máy không có bộ nhận của Android, để app không bị nặng.
- Chống lỗi micro "vừa bật đã tắt": trước khi nghe, app tắt giọng đọc và chờ một chút để micro rảnh; nếu bộ nhận của Android báo đang bận, hoặc vừa bật (dưới 1,5 giây) đã báo không nghe thấy, thì app tự bật lại một lần; vẫn bận thì nhắc bạn chạm lại (không chuyển hẳn sang Vosk). Mới bật micro dưới 0,8 giây thì chạm thêm không làm tắt micro (tránh chạm đúp). Nếu bộ nhận treo, app tự dừng sau thời gian nghe tối đa.
- Nếu bản cài không có mô hình hoặc micro bị chặn, phần nói vẫn chạy và cho bạn tự đánh giá "Tôi đọc đúng / Chưa đúng".

**Cách chấm đọc từ và câu** (trong `www/js/core.js`, các hàm `speechScore`, `wordEq`, `speechPass`; phần trả lời câu hỏi bằng giọng nói không dùng cách chấm này):
- Từ phải khớp đúng: "five" mà máy nghe "fine", "books" mà máy nghe "book", "think" mà máy nghe "thin" đều là sai. Chỉ tên riêng trong danh sách `names` của khóa học (Lan, Nam, Lucky…) được lệch tối đa 1/4 số chữ cái.
- Trước khi so, cả câu mẫu và câu máy nghe được đều được đưa về cùng một dạng để không bắt lỗi oan: chữ số và chữ viết số là một (5 = five, 7:00 = seven o'clock); viết tắt và viết đầy đủ là một (I'm = I am, don't = do not); các từ đồng âm là một (two = too = to, no = know, see = sea = c, you = u…; cả cách viết Anh/Mỹ như colour = color). Danh sách từ đồng âm là `HOMOPHONES`, danh sách viết tắt là `CONTRACTIONS`, đều ở đầu phần chấm trong `core.js`; muốn bổ sung chỉ cần thêm một dòng.
- Xét tối đa 5 kết quả của bộ nhận giọng (kết quả chính và các kết quả dự phòng), lấy kết quả tốt nhất. Số này là hằng số `SPEECH.ALTS`.
- Từ ghép bị máy tách đôi được ghép lại trước khi chấm ("good bye" → goodbye, "grand mother" → grandmother), nếu câu cần đọc có từ ghép đó.
- Đạt khi: câu dưới 5 từ phải đúng hết; câu từ 5 từ trở lên đúng ít nhất 80%. Hai con số này là `SPEECH.SHORT` và `SPEECH.PASS_PCT`, dùng chung cho màu điểm, âm thanh, câu thông báo, kết quả cuối và cả hội thoại nhập vai (hội thoại đạt khi số câu đạt cũng theo đúng quy tắc này).
- Đọc to dùng giọng có sẵn của điện thoại. Nên cài gói giọng tiếng Anh (Mỹ) ngoại tuyến trong Cài đặt → Chuyển văn bản thành giọng nói.

## 7. Bài tập tự chọn bằng AI (Claude)

Ba loại bài, mỗi loại có nút lớn để tạo bài mới và danh sách bài đã lưu:
- **Bài đọc**: AI viết một bài đọc kiểu đề thi có chứa các từ bạn chọn. Mỗi từ đó thành một ô trống hiện nghĩa tiếng Việt, bạn gõ từ tiếng Anh lên các gạch.
- **Hội thoại**: AI viết hội thoại hỏi – đáp. Máy đọc câu hỏi (bên trái), bạn nói câu trả lời (bên phải).
- **Nghe hội thoại**: AI viết hội thoại của 2 người (giọng nữ và giọng nam) cùng khoảng 5 câu hỏi trắc nghiệm. Bạn được nghe tối đa 3 lần, bấm "Tiếp tục" thì hiện câu hỏi và không nghe lại được nữa.

Khi tạo bài: app tự chọn tối đa 10 từ ở cấp Đã thuộc và Thông thạo (bấm "Đổi từ" để chọn từ khác trong Từ điển), chọn trình độ A0–C2 rồi bấm "Tạo".
- Không có mạng thì app báo "Không có internet".
- Bài mới được giữ tạm trên máy (làm được cả khi tắt mạng) và tự xóa khi làm xong. Bấm nút lưu cạnh tiêu đề để giữ lại lâu dài.
- Màn kết quả có nút xem lại toàn bộ bài đọc hoặc lời thoại.
- AI chỉ viết tiếng Anh, không kèm bản dịch, để bớt token (đơn vị tính tiền của AI). Muốn xem nghĩa câu nào thì chạm vào câu đó (trong Hội thoại là nút Dịch): app nhờ AI dịch riêng câu đó (cần mạng) rồi lưu lại, lần sau chạm hiện ngay, không tốn thêm. App không dịch cả bài một lúc. Mất mạng thì hiện "Cần internet để xem nghĩa".
- Bài đọc và Hội thoại được tính vào kỹ năng của từ như phần ôn tập: điền đúng một ô = Từ và nghĩa mức Khó, nói đạt một câu = Nói mức Khó. Nghe hội thoại không tính, vì câu hỏi không gắn với từng từ.

**Khóa API** (mã để app được dùng Claude, tính tiền vào tài khoản của bạn):
1. Tạo tài khoản tại platform.claude.com, nạp tiền (mục Billing), rồi tạo khóa ở mục API keys. Khóa bắt đầu bằng `sk-ant-`.
2. Trong app: Cài đặt → Trợ lý AI → dán khóa → Lưu khóa → Kiểm tra khóa.
- Khóa chỉ được lưu trên điện thoại của bạn, không nằm trong mã nguồn, không nằm trong file cài và không đi theo mã sao lưu. Không bao giờ đưa khóa vào mã nguồn: kho mã và link tải đều công khai.
- App gửi yêu cầu thẳng từ điện thoại tới máy chủ của Anthropic, dùng mẫu Claude Haiku 5.5 (rẻ nhất) với mức suy nghĩ thấp và câu trả lời theo khuôn cố định để tiết kiệm. Mỗi bài thường tốn khoảng 0,001–0,002 USD.
- Mỗi bài có mức trần token AI được viết ra: Bài đọc 2000 (A0–A2), 3000 (B1–B2), 4000 (C1–C2); Hội thoại 2400; Nghe hội thoại 4000; dịch một câu 150. Mức trần cao vì AI được tự suy nghĩ trước khi viết, phần này cũng tính vào token ra. Bài dài quá mức trần thì app báo bị cắt ngang để bạn tạo lại.
- Cài đặt → Trợ lý AI có dòng "Lần tạo gần nhất: X token vào, Y token ra" và nút "Xem 20 lần gần nhất". Token ra đắt gấp 5 lần token vào. Số liệu này chỉ lưu trên máy, không gửi đi đâu.
- Nên đặt hạn mức chi tiêu hằng tháng trong platform.claude.com để không bị trừ quá tay.

## 8. Bài tập kiểm tra

Ôn tập → Bài tập kiểm tra. Đề do AI viết mới mỗi lần, từ các từ bạn đã học (cần internet và khóa API như mục 7). AI chỉ viết chữ tiếng Anh; app tự chọn từ, xáo đáp án, tạo chỗ trống, chấm điểm, bấm giờ và lưu kết quả.

- **Bài tổng hợp** (nút lớn trên cùng): Nghe → Đọc → Nói → Viết, 20 từ, một đồng hồ cho cả bài. Bên dưới là 4 dòng Nghe, Nói, Đọc, Viết để làm riêng từng kỹ năng (8 từ). Mỗi dòng hiện điểm gần nhất; bấm vào điểm để xem lịch sử.
- **Hộp chọn** trước khi làm: trình độ A0–C2, thời gian 5 · 10 · 15 · 20 · 30 phút (mặc định 20 phút cho bài tổng hợp, 10 phút cho một kỹ năng; app nhớ lựa chọn lần trước) và dòng số từ, ví dụ "20 từ: mỗi cấp 5 từ".
- **Chọn từ** (app chọn, không phải AI): chỉ lấy từ ở cấp Đã học, Đã ôn, Đã thuộc, Thông thạo. Bài tổng hợp lấy mỗi cấp 5 từ, bài một kỹ năng mỗi cấp 2 từ; cấp nào thiếu thì lấy bù ở cấp bên cạnh (ưu tiên cấp cao hơn). Dưới 8 từ thì app báo "Cần học thêm từ để làm bài kiểm tra" và khóa nút Bắt đầu. Bài tổng hợp chia 20 từ cho 4 phần, phần nào cũng có đủ các cấp.
- **4 dạng bài**:
  - **Nghe** (giống TOEIC Part 3): hội thoại nam – nữ, **chỉ được nghe 1 lần**, không nghe lại. Sau đó trả lời 3 câu hỏi trắc nghiệm hiện bằng chữ (không đọc lên); thứ tự đáp án được xáo trộn.
  - **Đọc** (giống TOEIC Part 5): mỗi câu có một chỗ trống, chọn 1 trong 4 đáp án; đáp án đúng là từ đã học.
  - **Nói**: đọc to 2 đoạn ngắn (30–45 từ), app tách thành từng câu và chấm % số từ đọc đúng, không có giọng đọc mẫu. Nếu micro hoặc bộ nhận giọng nói bị lỗi, bấm "Bỏ qua phần Nói": phần này không tính vào tổng. Điểm Nói chỉ là ước lượng.
  - **Viết**: mỗi câu cho 1 từ đã học (kèm nghĩa), 1 từ phụ và một tình huống ngắn; bạn gõ 1 câu tiếng Anh bằng bàn phím của app (có phím viết hoa và hàng dấu câu). App chấm: dùng từ đã học 40 điểm (dạng nào cũng được), dùng từ phụ 25, viết hoa đầu câu và có dấu chấm câu ở cuối 20, dài 5–25 từ 15. Nộp xong hiện câu mẫu của AI. App chỉ kiểm tra cách dùng từ và hình thức câu, không chấm ngữ pháp.
- **Đồng hồ** nằm ở góc phải trên cùng của mọi màn trong bài, đúng chỗ nút "Không nghe được" ở các bài thường (trong bài kiểm tra không có nút đó). Đồng hồ chạy từ lúc đề đã soạn xong (thời gian AI soạn đề không tính), còn dưới 1 phút thì chuyển đỏ.
  - Hết giờ: app dừng ngay (kể cả đang phát hội thoại hay đang nghe micro) và sang màn kết quả. Câu chưa làm tính sai; đáp án đang chọn và câu đang viết dở vẫn được chấm.
  - Bấm X giữa chừng: app hỏi "Thoát bài kiểm tra? Kết quả sẽ không được lưu".
- **Điểm** (0–100): Nghe, Đọc = % câu đúng; Nói = trung bình % từ đọc đúng; Viết = trung bình điểm các câu; Tổng = trung bình các phần đã làm. Màn kết quả có điểm từng phần, thời gian đã làm và dòng "Mạnh nhất… · Cần luyện…". Đây là điểm ước lượng trong app, không phải điểm TOEIC chính thức (app không quy đổi sang thang 10–990).
- **Xem lại**: lời thoại phần Nghe (chạm câu để xem nghĩa) và đáp án đúng, đáp án phần Đọc, % từng câu phần Nói, câu mẫu phần Viết và danh sách "Từ cần ôn thêm".
- **Nhờ AI nhận xét ngữ pháp** (không bắt buộc): chỉ khi bạn bấm nút này, app mới gửi các câu bạn đã viết cho AI, 1 lần cho cả bài, và hiện nhận xét tiếng Việt cho từng câu (có câu sửa nếu sai). App không tự gọi.
- Bài kiểm tra không làm thay đổi cấp của từ và không lưu đề. App chỉ lưu điểm của 20 lần gần nhất trên máy.
- **Gọi AI**: bài tổng hợp đúng 1 lần gọi cho cả 4 phần (mức trần 8000 token, chờ tối đa 90 giây); bài một kỹ năng 1 lần gọi (mức trần Nghe 5000, Đọc 3500, Nói 2500, Viết 3500). Phần nào AI viết sai, app gọi lại riêng phần đó đúng 1 lần; vẫn sai thì bỏ phần đó, báo bằng tiếng Việt và chấm các phần còn lại. Nhận xét ngữ pháp: mức trần 800, không suy nghĩ ngầm. Số token được ghi vào "20 lần gọi AI gần nhất" với tên "Bài kiểm tra" và "Nhận xét bài viết". Một bài tổng hợp tốn tối đa khoảng 0,004 USD.

## 9. Giới hạn hiện tại

- Có đủ 165 bài từ A0 đến C2 (1.650 từ, 115 cấu trúc ngữ pháp), 3.600 từ trong Kho từ và 14 vụ án. Từ của Kho từ không có câu ví dụ và không có ảnh.
- Vụ án dùng giọng đọc có sẵn của điện thoại, giọng nam và nữ chỉ khác nhau ở độ cao.
- Điểm Bài tập kiểm tra chỉ là ước lượng trong app: điểm Nói dựa vào bộ nhận giọng nói, phần Viết không chấm ngữ pháp (trừ khi bấm nhờ AI nhận xét). Cần internet để soạn đề.
- Gỡ ứng dụng là mất tiến độ, hãy dùng "Sao lưu và khôi phục" trước khi đổi máy. Khóa AI cũng không nằm trong mã sao lưu, đổi máy thì nhập lại.
