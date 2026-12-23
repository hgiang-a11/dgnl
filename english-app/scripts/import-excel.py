#!/usr/bin/env python3
"""Đọc file Excel "5000 từ và ngữ pháp A2–C2" rồi ghi ra data/excel.json (không gõ lại bằng tay).

Chạy:  python3 -I scripts/import-excel.py <file.xlsx>
Sau đó: node scripts/build-content.mjs   (ghép với phần viết thêm trong data/noi-dung/ thành js/content/*.js)

Giữ nguyên: số bài (26–165), mã từ (L26-1…), mã ngữ pháp (g26–g115), mã kho từ (K0001–K3600).
Báo lỗi và dừng nếu thiếu cột, thiếu nghĩa / phiên âm, trùng từ, sai mã.
"""
import json
import re
import sys
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
POS = {'n', 'v', 'adj', 'adv', 'num', 'int', 'phr', 'pv', 'q', 'pron', 'prep', 'conj', 'det', 'mod'}


def slug(en):  # giống artSlug trong js/core.js
    return re.sub(r'^-|-$', '', re.sub(r'[^a-z]+', '-', en.lower()))


def rows(wb, name, cols):
    ws = wb[name]
    it = ws.iter_rows(values_only=True)
    head = [str(c).strip() if c is not None else '' for c in next(it)]
    for c in cols:
        if c not in head:
            sys.exit(f'Trang "{name}" thiếu cột "{c}" (đang có: {head})')
    at = [head.index(c) for c in cols]
    out = []
    for r in it:
        if r is None or all(x is None for x in r):
            continue
        out.append([re.sub(r'[ \t]+', ' ', str(r[i])).strip() if r[i] is not None else '' for i in at])
    return out


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    wb = openpyxl.load_workbook(sys.argv[1], read_only=True, data_only=True)
    err = []

    lessons = {}
    for no, lv, title, icon, _gram in rows(wb, 'Danh sách bài', ['Bài', 'Trình độ', 'Tên bài', 'Biểu tượng', 'Ngữ pháp của bài']):
        lessons[int(no)] = {'no': int(no), 'level': lv, 'title': title, 'icon': icon, 'words': []}
    for wid, no, lv, title, en, _p, ipa, vi, pos, art in rows(wb, 'Từ theo bài', ['Mã từ', 'Bài', 'Trình độ', 'Tên bài', 'Từ tiếng Anh', 'Loại từ',
                                                                                 'Phiên âm', 'Nghĩa tiếng Việt', 'Mã loại từ', 'Tên file ảnh']):
        les = lessons[int(no)]
        les['words'].append({'en': en, 'vi': vi, 'ipa': ipa, 'pos': pos})
        if wid != f"L{no}-{len(les['words'])}":
            err.append(f'{wid}: mã từ không khớp thứ tự trong bài {no}')
        if lv != les['level'] or title != les['title']:
            err.append(f'{wid}: trình độ hoặc tên bài khác trang "Danh sách bài"')
        if re.sub(r'\.webp$', '', art) != slug(en):
            err.append(f'{wid} "{en}": tên file ảnh "{art}" khác quy tắc artSlug ({slug(en)})')

    grammar = []
    cols = ['Mã', 'Bài', 'Trình độ', 'Cấu trúc', 'Công thức', 'Giải thích', 'Mẹo nhớ', 'Ví dụ 1', 'Nghĩa 1', 'Ví dụ 2', 'Nghĩa 2', 'Ví dụ 3', 'Nghĩa 3', 'Từ được phép dùng thêm']
    for r in rows(wb, 'Ngữ pháp', cols):
        gid, no, _lv, title, pattern, explain, tip, *ex, allow = r
        if gid != f'g{no}' or int(no) not in lessons:
            err.append(f'{gid}: mã ngữ pháp không khớp bài {no}')
        grammar.append({'id': gid, 'no': int(no), 'title': title, 'pattern': pattern, 'explain': explain, 'tip': tip,
                        'examples': [[ex[i], ex[i + 1]] for i in range(0, len(ex), 2) if ex[i]],
                        'allow': [a.strip().lower() for a in allow.split(',') if a.strip()]})

    bank = [r for r in rows(wb, 'Kho từ', ['Mã từ', 'Trình độ', 'Từ tiếng Anh', 'Phiên âm', 'Nghĩa tiếng Việt', 'Mã loại từ'])]

    # Kiểm tra: đủ số lượng, không trùng, không thiếu
    seen = {}
    def one(where, en, vi, ipa, pos):
        k = en.lower()
        if k in seen:
            err.append(f'{where}: từ "{en}" trùng với {seen[k]}')
        seen[k] = where
        if not en or not vi or not re.match(r'^/.+/$', ipa):
            err.append(f'{where} "{en}": thiếu nghĩa hoặc phiên âm ({vi!r}, {ipa!r})')
        if pos not in POS:
            err.append(f'{where} "{en}": mã loại từ lạ "{pos}"')
    for no in sorted(lessons):
        les = lessons[no]
        if len(les['words']) != 10:
            err.append(f"Bài {no}: có {len(les['words'])} từ, cần đúng 10")
        for i, w in enumerate(les['words']):
            one(f'L{no}-{i + 1}', w['en'], w['vi'], w['ipa'], w['pos'])
    for i, (kid, lv, en, ipa, vi, pos) in enumerate(bank):
        if kid != f'K{i + 1:04d}' or lv not in LEVELS:
            err.append(f'{kid}: sai mã hoặc trình độ')
        one(kid, en, vi, ipa, pos)
    if sorted(lessons) != list(range(26, 166)):
        err.append('Số bài không liền mạch từ 26 đến 165')
    if [g['id'] for g in grammar] != [f'g{n}' for n in range(26, 116)]:
        err.append('Mã ngữ pháp không liền mạch từ g26 đến g115')
    if err:
        print('\n'.join('LỖI: ' + e for e in err), file=sys.stderr)
        sys.exit(1)

    out = {'lessons': [lessons[n] for n in sorted(lessons)], 'grammar': grammar, 'bank': bank}
    dest = ROOT / 'data' / 'excel.json'
    dest.parent.mkdir(exist_ok=True)
    # Mỗi mục một dòng: dễ xem thay đổi khi file Excel được sửa
    line = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    parts = [f'"{k}":[\n' + ',\n'.join(line(x) for x in v) + '\n]' for k, v in out.items()]
    dest.write_text('{' + ',\n'.join(parts) + '}\n', encoding='utf-8')
    print(f"Đã ghi {dest.relative_to(ROOT)}: {len(lessons)} bài, {sum(len(l['words']) for l in lessons.values())} từ, {len(grammar)} cấu trúc, {len(bank)} từ trong kho")


main()
