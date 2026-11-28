#!/usr/bin/env bash
# Chạy thử ứng dụng trên máy ảo Android: mở app, chia sẻ ảnh thử, cắt, trích chữ, chụp nhanh.
# Mọi ảnh chụp màn hình và nhật ký được lưu vào thư mục smoke-out.
set -u
PKG=com.trichvanban.app
OUT=smoke-out
mkdir -p "$OUT"
STEP=0

shot() { adb exec-out screencap -p > "$OUT/$1.png"; echo "Đã chụp màn hình: $1"; }
ui() {
  for _ in 1 2 3; do
    if adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1; then
      adb pull /sdcard/ui.xml "$OUT/ui_$1.xml" >/dev/null 2>&1 && return 0
    fi
    sleep 2
  done
  return 1
}
tap_text() {
  STEP=$((STEP + 1))
  ui "truoc_bam_$STEP" || { echo "Không đọc được màn hình"; return 1; }
  local xy
  xy=$(python3 smoke-test/find.py "$OUT/ui_truoc_bam_$STEP.xml" "$1") || { echo "Không thấy nút: $1"; return 1; }
  echo "Bấm \"$1\" tại $xy"
  adb shell input tap $xy
}

adb shell input keyevent 82
adb logcat -c
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb shell pm grant $PKG android.permission.CAMERA

# 1. Mở ứng dụng
adb shell am start -W -n $PKG/.MainActivity
sleep 5
shot 01_mo_ung_dung

# 2. Chia sẻ ảnh thử sang ứng dụng -> màn hình cắt
cat smoke-test/anh_phim_thu.png | adb shell "run-as $PKG sh -c 'mkdir -p files && cat > files/anh_phim_thu.png'"
adb shell am start -W -a android.intent.action.SEND -t image/png \
  --eu android.intent.extra.STREAM "file:///data/user/0/$PKG/files/anh_phim_thu.png" \
  -n $PKG/.MainActivity
sleep 6
shot 02_man_hinh_cat

# 3. Bấm "Trích chữ" -> kết quả theo từng khung
tap_text "Trích chữ"
sleep 12
shot 03_ket_qua_khung
ui ket_qua_khung
adb shell input swipe 540 1900 540 700 500
sleep 2
shot 04_ket_qua_cuon_xuong
ui ket_qua_cuon_xuong

# 4. Chạm vào chỗ biển hiệu trên ảnh (khung đó phải được tô đậm và danh sách cuộn tới)
adb shell input swipe 540 700 540 2000 300
adb shell input swipe 540 700 540 2000 300
sleep 2
if ui anh_ket_qua; then
  XY=$(python3 - "$OUT/ui_anh_ket_qua.xml" <<'PY'
import re, sys, xml.etree.ElementTree as ET
for n in ET.parse(sys.argv[1]).getroot().iter("node"):
    if n.get("resource-id", "").endswith(":id/resultImage"):
        x1, y1, x2, y2 = map(int, re.findall(r"-?\d+", n.get("bounds")))
        print(int(x1 + (x2 - x1) * 0.5), int(y1 + (y2 - y1) * 0.29))
        break
PY
)
  if [ -n "$XY" ]; then
    echo "Chạm vào ảnh tại $XY"
    adb shell input tap $XY
    sleep 2
    shot 04b_cham_vao_khung
  fi
  adb shell input swipe 540 700 540 2000 300
  adb shell input swipe 540 700 540 2000 300
  sleep 1
fi

# 5. Chuyển sang chế độ lấy toàn bộ
tap_text "Toàn bộ một lần"
sleep 3
adb shell input swipe 540 1900 540 700 500
sleep 2
shot 05_toan_bo
ui toan_bo
adb shell input swipe 540 700 540 2000 300
adb shell input swipe 540 700 540 2000 300
tap_text "Theo từng khung"
sleep 2

# 6. Chụp nhanh
tap_text "Chụp nhanh"
sleep 6
shot 06_man_hinh_chup_nhanh
tap_text "Chụp ảnh"
sleep 12
shot 07_sau_khi_chup

# 7. Xoay ngang màn hình rồi quay lại để chắc không bị mất kết quả / không lỗi
adb shell settings put system accelerometer_rotation 0
adb shell settings put system user_rotation 1
sleep 4
shot 08_xoay_ngang
adb shell settings put system user_rotation 0
sleep 3

python3 smoke-test/report.py "$OUT" 01_mo_ung_dung 02_man_hinh_cat 03_ket_qua_khung 04_ket_qua_cuon_xuong \
  04b_cham_vao_khung 05_toan_bo 06_man_hinh_chup_nhanh 07_sau_khi_chup 08_xoay_ngang

adb logcat -d > "$OUT/logcat.txt"
if grep -q "FATAL EXCEPTION" "$OUT/logcat.txt"; then
  echo "ỨNG DỤNG BỊ LỖI:"
  grep -A 40 "FATAL EXCEPTION" "$OUT/logcat.txt"
  exit 1
fi
echo "Chạy thử xong, không có lỗi văng ứng dụng."
