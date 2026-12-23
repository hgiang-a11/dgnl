# In từ và ngữ pháp của các bài trong data/excel.json để viết nội dung: python3 -I scripts/print-excel.py 41 55
import json, os, sys
a, b = int(sys.argv[1]), int(sys.argv[2])
x = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'excel.json'), encoding='utf8'))
for l in x['lessons']:
    if a <= l['no'] <= b:
        print('#', l['no'], l['title'], l['icon'], ':', ', '.join(f"{w['en']} ({w['pos']}) {w['vi']}" for w in l['words']))
for g in x['grammar']:
    if a <= g['no'] <= b:
        print(g['id'], g['title'], '|', g['pattern'], '|', g['explain'], '|', g['tip'].replace('\n', ' // '), '|', ' ; '.join(p + ' = ' + q for p, q in g['examples']), '| THÊM:', ', '.join(g['allow']))
