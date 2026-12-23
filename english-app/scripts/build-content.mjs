/*
 * Ghép dữ liệu Excel (data/excel.json, do scripts/import-excel.py tạo) với phần viết thêm (data/noi-dung/*.txt)
 * thành nội dung của app. Không sửa tay các file được tạo ra: hãy sửa file nguồn rồi chạy lại.
 *
 *   node scripts/build-content.mjs           ghi các file dưới đây
 *   node scripts/build-content.mjs --check   chỉ kiểm tra các file có khớp với nguồn không (npm run check dùng)
 *
 * Tạo mới:      www/js/content/a2.js, b1.js, b2.js, c1.js, c2.js, bank.js
 * Ghi phần sau: www/js/content/readings.js, drills.js, pos.js (chỉ phần nằm giữa hai dòng đánh dấu, phần của bài 1–25 giữ nguyên)
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readSource } from './content-source.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'www', 'js', 'content');
const CHECK = process.argv.includes('--check');
const LEVELS = [['A2', 'TIỀN TRUNG CẤP'], ['B1', 'TRUNG CẤP'], ['B2', 'TRUNG CAO CẤP'], ['C1', 'CAO CẤP'], ['C2', 'THÀNH THẠO']];
const REVIEW_FROM = 116; // bài C1, C2 không có ngữ pháp mới: bài n ôn cấu trúc g(n − 50)

const X = JSON.parse(readFileSync(join(ROOT, 'data', 'excel.json'), 'utf8'));
const { lessons: SRC, errors } = readSource(join(ROOT, 'data', 'noi-dung'));
const q = (s) => (String(s).includes("'") ? '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"' : "'" + String(s).replace(/\\/g, '\\\\') + "'").replace(/\n/g, '\\n');
const arr = (a) => '[' + a.map(q).join(', ') + ']';
const lessonId = (l) => l.level + '-' + String(l.no).padStart(2, '0');

const ready = []; // các bài đã viết xong
for (const l of X.lessons) {
  const s = SRC.get(l.no);
  if (!s) continue;
  const bad = (m) => errors.push(`${s.at} bài ${l.no}: ${m}`);
  if (s.words.length !== 10) bad(`có ${s.words.length} dòng từ, cần 10`);
  l.words.forEach((w, i) => { if (s.words[i] && s.words[i].en !== w.en) bad(`dòng từ ${i + 1} là "${s.words[i].en}", trong Excel là "${w.en}"`); });
  if (!s.ask || !s.ask.sample) bad('thiếu câu hỏi nói hoặc câu trả lời mẫu');
  if (!s.title) bad('thiếu bài đọc');
  if (l.no < REVIEW_FROM ? !s.easy.length : s.easy.length) bad(l.no < REVIEW_FROM ? 'thiếu câu easy' : 'bài ôn không cần câu easy');
  ready.push({ ...l, src: s });
}
for (const no of SRC.keys()) if (!X.lessons.some((l) => l.no === no)) errors.push(`Bài ${no} không có trong Excel`);
if (errors.length) { console.error(errors.map((e) => 'LỖI: ' + e).join('\n')); process.exit(1); }

// ---------- Bài học và ngữ pháp của từng trình độ ----------
const files = {};
const NOTE = 'Tạo tự động bởi scripts/build-content.mjs từ data/excel.json và data/noi-dung/ — không sửa tay.';
for (const [lv, name] of LEVELS) {
  const ls = ready.filter((l) => l.level === lv);
  const all = X.lessons.filter((l) => l.level === lv);
  const file = lv.toLowerCase() + '.js';
  const out = [`/*\n * CẤP ${lv} – ${name} (bài ${all[0].no}–${all.at(-1).no}). ${NOTE}\n */`, '(function () {',
    '  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [] });',
    '  const W = (en, vi, ipa, emoji, exEn, exVi, enCh, viCh) => ({ en, vi, ipa, emoji, ex: { en: exEn, vi: exVi, enChunks: enCh, viChunks: viCh } });',
    '  const L = (no, title, icon, grammarId, words, more) => D.lessons.push({',
    `    id: '${lv}-' + String(no).padStart(2, '0'), no, phase: '${lv}', title, icon, grammarId, words,`,
    '    extra: more.extra || [], dialog: more.dialog, ask: more.ask, review: !!more.review,', '  });',
    '  const G = (g) => D.grammar.push(g);', ''];
  for (const l of ls) {
    const review = l.no >= REVIEW_FROM;
    out.push(`  L(${l.no}, ${q(l.title)}, ${q(l.icon)}, 'g${review ? l.no - 50 : l.no}', [`);
    l.words.forEach((w, i) => {
      const s = l.src.words[i];
      out.push(`    W(${q(w.en)}, ${q(w.vi)}, ${q(w.ipa)}, ${q(s.emoji)}, ${q(s.enChunks.join(' '))}, ${q(s.viChunks.join(' '))}, ${arr(s.enChunks)}, ${arr(s.viChunks)}),`);
    });
    const { ask } = l.src;
    const extra = review ? [] : X.grammar.find((g) => g.no === l.no).allow;
    out.push('  ], {', ...(extra.length ? [`    extra: ${arr(extra)},`] : []), `    dialog: [${l.src.dialog.map((d) => arr(d)).join(', ')}],`,
      `    ask: { q: ${q(ask.q)}, vi: ${q(ask.vi)}, sample: ${q(ask.sample)} },`, ...(review ? ['    review: true,'] : []), '  });', '');
  }
  X.grammar.filter((g) => ls.some((l) => l.no === g.no)).forEach((g) => out.push(
    `  G({ id: '${g.id}', lessonNo: ${g.no}, title: ${q(g.title)}, pattern: ${q(g.pattern)},`,
    `    explain: ${q(g.explain)},`, `    tip: ${q(g.tip)},`,
    `    examples: [${g.examples.map(([en, vi]) => `{ en: ${q(en)}, vi: ${q(vi)} }`).join(', ')}], allow: ${arr(g.allow)} });`));
  files[file] = out.join('\n') + '\n})();\n';
}

// ---------- Kho từ ----------
{
  const by = {};
  let first = 1;
  const out = [`/*\n * KHO TỪ: ${X.bank.length} từ thêm của rương thưởng mỗi ngày và phần nạp từ. ${NOTE}`,
    ' * Mỗi dòng: từ | nghĩa | phiên âm | mã loại từ. Mã từ là K + số thứ tự 4 chữ số, đếm liền từ dòng đầu tiên (K0001).\n */',
    '(function () {', '  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [] });', '  D.bank = {};'];
  X.bank.forEach((r) => (by[r[1]] = by[r[1]] || []).push(r));
  for (const [lv, rows] of Object.entries(by)) {
    rows.forEach((r, i) => { if (r[0] !== 'K' + String(first + i).padStart(4, '0')) throw new Error('Mã kho từ không liền mạch: ' + r[0]); });
    out.push(`  // ${lv}: ${rows[0][0]}–${rows.at(-1)[0]}`, `  D.bank.${lv} = \`${rows.map((r) => [r[2], r[4], r[3], r[5]].join('|').replace(/[`\\$]/g, '\\$&')).join('\n')}\`;`);
    first += rows.length;
  }
  files['bank.js'] = out.join('\n') + '\n})();\n';
}

// ---------- Phần nối thêm vào readings.js, drills.js, pos.js ----------
const BEGIN = '  // ===== TỪ BÀI 26: tạo tự động bởi scripts/build-content.mjs, không sửa tay =====';
const END = '  // ===== HẾT PHẦN TẠO TỰ ĐỘNG =====';
function splice(file, lines, before) {
  const old = readFileSync(join(OUT, file), 'utf8');
  const block = [BEGIN, ...lines, END].join('\n');
  const a = old.indexOf(BEGIN), b = old.indexOf(END);
  if (a >= 0) { files[file] = old.slice(0, a) + block + old.slice(b + END.length); return; }
  const k = old.lastIndexOf(before);
  if (k < 0) throw new Error(`${file}: không thấy chỗ chèn "${before}"`);
  files[file] = old.slice(0, k) + block + '\n' + old.slice(k);
}
splice('readings.js', ready.flatMap(({ no, src }) => [`  R(${no}, {`, `    title: ${q(src.title)},`, '    text: [',
  ...src.text.map((t) => `      ${arr(t)},`), '    ],', '    qs: [', ...src.qs.map((t) => `      ${arr(t)},`), '    ],', '  });']), '})();');
const line = ([en, vi, wrong, alt]) => `        [${q(en)}, ${q(vi)}, ${q(wrong)}${alt ? ', ' + arr(alt) : ''}],`;
splice('drills.js', ['  Object.assign(D.drills, {', ...ready.flatMap((l) => {
  const s = l.src, review = l.no >= REVIEW_FROM;
  return [`    // ${l.no}. ${l.title}` + (review ? ` (ôn g${l.no - 50})` : ': ' + X.grammar.find((g) => g.no === l.no).title), `    ${review ? q(lessonId(l)) : 'g' + l.no}: {`,
    ...(review ? [] : ['      easy: [', ...s.easy.map(line), '      ],']), '      mix: [', ...s.mix.map(line), '      ],',
    '      talk: [', ...s.talk.map((t) => `        ${arr(t)},`), '      ],', ...(s.more.length ? [`      more: ${arr(s.more)},`] : []), '    },'];
}), '  });'], '})();');
{
  const by = new Map();
  ready.forEach((l) => l.words.forEach((w) => { if (!by.has(w.pos)) by.set(w.pos, []); by.get(w.pos).push(w.en.toLowerCase()); }));
  const out = [];
  for (const [code, list] of by) for (let i = 0; i < list.length; i += 20) out.push(`  add('${code}', ${q(list.slice(i, i + 20).join(', '))});`);
  splice('pos.js', out, '  D.pos = P;');
}

let changed = 0;
for (const [f, text] of Object.entries(files)) {
  const p = join(OUT, f);
  if (existsSync(p) && readFileSync(p, 'utf8') === text) continue;
  changed++;
  if (CHECK) console.error(`LỖI: ${f} không khớp với nguồn. Hãy chạy: npm run build:content`);
  else writeFileSync(p, text);
}
if (CHECK && changed) process.exit(1);
const left = X.lessons.filter((l) => !SRC.has(l.no)).map((l) => l.no);
console.log((CHECK ? 'Nội dung khớp với nguồn' : `Đã ghi ${changed} file`) + `: ${ready.length}/${X.lessons.length} bài mới, ${X.bank.length} từ trong kho.`
  + (left.length ? ` Chưa viết: bài ${left[0]}–${left.at(-1)} (${left.length} bài).` : ''));
