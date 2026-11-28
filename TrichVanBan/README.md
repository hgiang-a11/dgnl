# Trích Văn Bản – ứng dụng Android lấy chữ từ ảnh

## Tải về và cài đặt

1. Vào trang **Releases** của kho này trên GitHub (mục *Releases* ở cột bên phải trang chính).
2. Mở bản mới nhất, tải tệp `TrichVanBan-v1.0.x.apk` trong mục *Assets* về điện thoại.
3. Mở tệp vừa tải và bấm *Cài đặt*. Nếu điện thoại hỏi, cho phép "Cài ứng dụng không rõ nguồn gốc".

Yêu cầu: Android 7.0 trở lên. Việc nhận dạng chữ chạy ngay trên máy, **không cần mạng**.

## Tính năng

- **Tải ảnh lên** → ứng dụng mở màn hình cắt để bạn kéo khung quanh phần có chữ (có thể tắt bước cắt trong phần tuỳ chọn).
- **Đóng khung và đánh số**: những chỗ có chữ nằm xa nhau được khung riêng (ví dụ ảnh phim: chữ trong cảnh và phụ đề là 2 khung). Danh sách bên dưới hiện chữ của từng khung kèm nút **Sao chép**.
- Chạm vào khung trên ảnh để nhảy tới đúng đoạn chữ của khung đó.
- **Mức gộp khung**: kéo thanh trượt để tách nhỏ hơn hoặc gộp nhiều hơn.
- **Toàn bộ một lần**: lấy thẳng toàn bộ chữ trong ảnh thành một đoạn.
- **Chụp nhanh**: mở máy ảnh, chụp là lấy chữ ngay (chạm màn hình để lấy nét, có nút bật đèn). Muốn cắt lại thì bấm biểu tượng cắt trên thanh tiêu đề.
- Ngôn ngữ: Việt/Anh (mặc định), Trung, Nhật, Hàn.
- Có thể chia sẻ ảnh từ thư viện ảnh sang ứng dụng (mục *Trích chữ từ ảnh*).

## Cách GitHub tự đóng gói APK

Mỗi lần mã trong thư mục `TrichVanBan/` thay đổi, GitHub Actions (tệp `.github/workflows/build-apk.yml`) sẽ chạy kiểm tra, dựng tệp APK và tạo một bản phát hành mới để tải về.

Tệp `app/signing/trichvanban.jks` là khoá ký ứng dụng (giúp bản mới cài đè lên bản cũ mà không phải gỡ). Khoá này để công khai cho tiện, nên chỉ phù hợp cho dùng cá nhân.
