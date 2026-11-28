"""In chữ trên màn hình và ảnh chụp màn hình thu nhỏ (dạng base64) ra nhật ký để xem lại."""
import base64
import io
import os
import sys
import xml.etree.ElementTree as ET

from PIL import Image

out = sys.argv[1]

print("===== CHU TREN MAN HINH =====")
for name in ("ket_qua_khung", "ket_qua_cuon_xuong", "toan_bo", "sau_khi_chup", "sau_khi_chup_cuon_xuong", "xoay_ngang"):
    path = os.path.join(out, f"ui_{name}.xml")
    if not os.path.exists(path):
        print(f"[{name}] (khong co)")
        continue
    print(f"[{name}]")
    for node in ET.parse(path).getroot().iter("node"):
        rid = node.get("resource-id", "")
        if rid.endswith((":id/title", ":id/text", ":id/resultTitle", ":id/noTextMessage", ":id/statusText")):
            print("   ", rid.split("/")[-1], "=", repr(node.get("text")))
        elif rid.endswith((":id/resultImage", ":id/emptyState", ":id/previewView")):
            print("   ", rid.split("/")[-1], "hien o", node.get("bounds"))

for name in sys.argv[2:]:
    path = os.path.join(out, f"{name}.png")
    if not os.path.exists(path):
        continue
    img = Image.open(path).convert("RGB")
    w = 300
    img = img.resize((w, int(img.height * w / img.width)), Image.LANCZOS)
    buf = io.BytesIO()
    img.save(buf, "JPEG", quality=55)
    data = base64.b64encode(buf.getvalue()).decode()
    print(f"=== ANH {name} ===")
    for i in range(0, len(data), 3000):
        print(data[i:i + 3000])
    print(f"=== HET {name} ===")
