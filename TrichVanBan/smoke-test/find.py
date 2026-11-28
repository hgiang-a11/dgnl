"""Tìm toạ độ giữa của phần tử có chữ (hoặc mô tả) khớp với chữ cần tìm trên màn hình."""
import re
import sys
import xml.etree.ElementTree as ET

path, target = sys.argv[1], sys.argv[2].casefold().strip()
nodes = list(ET.parse(path).getroot().iter("node"))


def center(node):
    x1, y1, x2, y2 = map(int, re.findall(r"-?\d+", node.get("bounds")))
    return f"{(x1 + x2) // 2} {(y1 + y2) // 2}"


for exact in (True, False):
    for node in nodes:
        for attr in ("text", "content-desc"):
            value = (node.get(attr) or "").casefold().strip()
            if value and (value == target if exact else target in value):
                print(center(node))
                sys.exit(0)
sys.exit(1)
