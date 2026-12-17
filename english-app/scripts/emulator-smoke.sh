#!/usr/bin/env bash
# Cài thử APK lên máy Android ảo, mở app, kiểm tra app không bị đóng đột ngột
# và xem bộ nhận giọng nói Vosk có mở được không. Chạy trong GitHub Actions (thư mục english-app).
set -euo pipefail
APK="$1"
PREV="${2:-}" # bản đang có trên link tải (bản trước), nếu có: thử đúng đường cập nhật trên điện thoại
PKG="${APP_ID:-$(node -p "require('./capacitor.config.json').appId")}"
echo "Gói: $PKG"
vcode() { adb shell dumpsys package "$PKG" | grep -m1 -o "versionCode=[0-9]*" | cut -d= -f2; }

adb wait-for-device
if [ -n "$PREV" ] && [ -s "$PREV" ]; then
  echo "Thử cập nhật: cài bản đang có trên link tải trước"
  adb install "$PREV"
  if adb shell pm list packages | grep -q "^package:$PKG$"; then
    echo "Bản cũ đã cài: versionCode $(vcode)"
    echo "Cài đè bản mới lên bản cũ (giống bấm Cập nhật trên điện thoại):"
    adb install -r "$APK"
  else
    echo "Bản trên link tải có mã định danh khác (khóa ký đã đổi), bản mới sẽ là app riêng."
    adb install -r "$APK"
  fi
else
  adb install -r "$APK"
fi
adb shell pm list packages | grep -q "^package:$PKG$"
adb shell dumpsys package "$PKG" | grep -E "versionCode|versionName" | head -2
if [ -n "${GITHUB_RUN_NUMBER:-}" ] && [ "$(vcode)" != "$GITHUB_RUN_NUMBER" ]; then
  echo "LỖI: sau khi cài, versionCode là $(vcode), không phải bản mới $GITHUB_RUN_NUMBER"
  exit 1
fi
echo "Cài lại lần nữa (cùng bản):"
adb install -r "$APK"

adb logcat -c
adb shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1 >/dev/null
# Chờ app chạy; theo dõi trạng thái Vosk trong nhật ký (tối đa ~2 phút)
STATE=""
for i in $(seq 1 40); do
  sleep 3
  if [ -z "$(adb shell pidof "$PKG" | tr -d '\r')" ]; then
    echo "LỖI: app bị đóng sau khi mở"
    adb logcat -d | grep -iE "AndroidRuntime|FATAL|Capacitor" | tail -80 || true
    exit 1
  fi
  STATE=$(adb logcat -d -s Capacitor/Console:* | grep -o "\[voice\] [a-z]*" | tail -1 || true)
  case "$STATE" in *ready|*error|*missing) break ;; esac
done
echo "App vẫn đang chạy sau khi mở."
echo "Trạng thái Vosk: ${STATE:-không thấy}"
echo "---- Nhật ký trang web trong app ----"
adb logcat -d -s Capacitor/Console:* | tail -40 || true
if adb logcat -d | grep -q "FATAL EXCEPTION"; then
  echo "LỖI: có lỗi nghiêm trọng trong nhật ký"
  adb logcat -d | grep -A 30 "FATAL EXCEPTION" | head -60
  exit 1
fi
