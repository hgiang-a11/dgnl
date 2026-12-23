/*
 * Đọc phần viết thêm của các bài 26–165 (data/noi-dung/*.txt) — dùng cho build-content.mjs.
 *
 * Mỗi bài viết gọn như sau (thứ tự từ phải giống file Excel; nghĩa, phiên âm, loại từ, ngữ pháp lấy từ data/excel.json):
 *
 *   # 26
 *   man 👨 That man | is | my father. = Người đàn ông đó | là | bố tôi.      ← 10 dòng: từ, emoji, câu ví dụ chia cụm bằng |
 *   > hội thoại (A nói trước, lần lượt A – B – A – B)
 *   Hello, Lan! = Chào Lan!
 *   ? Who is that man? = Người đàn ông đó là ai?                             ← câu hỏi nói, dòng ngay sau là câu trả lời mẫu
 *   That man is my father. He is kind.
 *   @ Tiêu đề bài đọc
 *   This is my family. = Đây là gia đình tôi.
 *   - Câu hỏi đọc hiểu? | đáp án đúng | sai | sai | sai
 *   easy                                                                     ← câu luyện của sao 2 (bài C1, C2 không có phần này)
 *   The [boy's] book is new. = Quyển sách của cậu bé mới. | boys/boy/boy is | cách viết khác ; cách khác nữa
 *   mix                                                                      ← câu luyện của sao 3
 *   talk                                                                     ← hội thoại của sao 3 (A – B – A – B hoặc A – B – A – B – A)
 *   more: từ, từ                                                             ← (hiếm khi dùng) từ ngoài phạm vi được phép trong câu luyện
 *
 * Dòng bắt đầu bằng // là ghi chú.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const EMOJI = /\p{RGI_Emoji}/v;

export function readSource(dir) {
  const lessons = new Map(), errors = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.txt')).sort()) {
    const rows = readFileSync(join(dir, file), 'utf8').split('\n');
    let les = null, mode = '';
    rows.forEach((raw, i) => {
      const s = raw.trim(), at = `${file}:${i + 1}`;
      const bad = (m) => errors.push(`${at}: ${m} — "${s}"`);
      if (!s || s.startsWith('//')) return;
      let m;
      if ((m = /^# (\d+)$/.exec(s))) {
        const no = Number(m[1]);
        if (lessons.has(no)) bad(`bài ${no} đã có`);
        lessons.set(no, (les = { no, at, words: [], dialog: [], ask: null, title: '', text: [], qs: [], easy: [], mix: [], talk: [], more: [] }));
        mode = 'words';
        return;
      }
      if (!les) { bad('chưa có dòng "# số bài"'); return; }
      if (s.startsWith('>')) { mode = 'dialog'; return; }
      if (/^(easy|mix|talk)$/.test(s)) { mode = s; return; }
      if (s.startsWith('more:')) { les.more = s.slice(5).split(',').map((x) => x.trim()).filter(Boolean); return; }
      if (s.startsWith('? ')) { const p = pair(s.slice(2)); if (!p) bad('câu hỏi nói cần "tiếng Anh = tiếng Việt"'); else les.ask = { q: p[0], vi: p[1], sample: '' }; mode = 'sample'; return; }
      if (s.startsWith('@ ')) { les.title = s.slice(2).trim(); mode = 'text'; return; }
      if (s.startsWith('- ') && mode === 'text') { const q = s.slice(2).split('|').map((x) => x.trim()); if (q.length !== 5 || q.some((x) => !x)) bad('câu hỏi đọc hiểu cần: câu hỏi | đúng | sai | sai | sai'); else les.qs.push(q); return; }
      if (mode === 'sample') { les.ask.sample = s; mode = ''; return; }
      if (mode === 'words') {
        const e = EMOJI.exec(s);
        const p = e && pair(s.slice(e.index + e[0].length));
        if (!p) { bad('dòng từ cần: từ emoji câu ví dụ = nghĩa'); return; }
        const [en, vi] = p.map((x) => x.split('|').map((y) => y.trim()));
        les.words.push({ en: s.slice(0, e.index).trim(), emoji: e[0], enChunks: en, viChunks: vi, at });
        return;
      }
      if (mode === 'dialog' || mode === 'talk' || mode === 'text') {
        const p = pair(s);
        if (!p) { bad('cần "tiếng Anh = tiếng Việt"'); return; }
        les[mode].push(mode === 'text' ? p : ['AB'[les[mode].length % 2], ...p]);
        return;
      }
      if (mode === 'easy' || mode === 'mix') {
        const [a, wrong, alt] = s.split(/\s*\|\s*/);
        const p = pair(a);
        if (!p || !wrong) { bad('câu luyện cần: câu có [chỗ khuyết] = nghĩa | sai/sai/sai'); return; }
        const d = [p[0], p[1], wrong.trim()];
        if (alt) d.push(alt.split(';').map((x) => x.trim()).filter(Boolean));
        les[mode].push(d);
        return;
      }
      bad('không hiểu dòng này');
    });
  }
  return { lessons, errors };
}

function pair(s) {
  const k = s.indexOf(' = ');
  if (k < 0) return null;
  const a = s.slice(0, k).trim(), b = s.slice(k + 3).trim();
  return a && b ? [a, b] : null;
}
