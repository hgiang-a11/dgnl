// Kiểm tra nội dung khóa học: node scripts/validate-course.mjs
// Quy tắc chính: mọi câu tiếng Anh (câu ví dụ, hội thoại, câu hỏi nói, truyện) chỉ dùng từ đã học
// tính đến bài đó: từ vựng các bài trước + bài hiện tại, từ ngữ pháp (allow), từ bổ sung (extra), tên riêng.
// Biến thể -s, -es, -ing, -ed, 's của từ đã học được chấp nhận. Lỗi → thoát với mã 1.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'www', 'js', 'content');
const win = {};
for (const f of ['a0.js', 'a1.js', 'readings.js', 'talks.js', 'pos.js', 'drills.js', 'course.js']) new Function('window', readFileSync(join(dir, f), 'utf8'))(win);
const C = win.COURSE;

const errors = [];
const err = (m) => errors.push(m);
const tokens = (s) => (s.toLowerCase().replace(/[’`]/g, "'").match(/[a-z']+/g) || [])
  .map((t) => t.replace(/^'+|'+$/g, '')).filter(Boolean);

function known(t, set) {
  if (set.has(t)) return true;
  const c = [];
  if (t.endsWith("'s")) c.push(t.slice(0, -2));
  if (t.endsWith('s')) c.push(t.slice(0, -1));
  if (t.endsWith('es')) c.push(t.slice(0, -2));
  if (t.endsWith('ies')) c.push(t.slice(0, -3) + 'y');
  if (t.endsWith('ing')) {
    const b = t.slice(0, -3);
    c.push(b, b + 'e');
    if (b.length > 2 && b.at(-1) === b.at(-2)) c.push(b.slice(0, -1));
  }
  if (t.endsWith('ed')) {
    const b = t.slice(0, -2);
    c.push(b, t.slice(0, -1));
    if (b.length > 2 && b.at(-1) === b.at(-2)) c.push(b.slice(0, -1));
  }
  return c.some((x) => set.has(x));
}

function allowedUpTo(n) {
  const set = new Set(C.names);
  C.lessons.filter((l) => l.no <= n).forEach((l) => {
    l.words.forEach((w) => tokens(w.en).forEach((t) => set.add(t)));
    (l.extra || []).forEach((t) => set.add(t.toLowerCase()));
  });
  C.grammar.filter((g) => g.lessonNo <= n).forEach((g) => g.allow.forEach((t) => set.add(t.toLowerCase())));
  return set;
}
function checkScope(text, n, where, more) {
  const set = allowedUpTo(n);
  (more || []).forEach((t) => set.add(t));
  const bad = [...new Set(tokens(text).filter((t) => !known(t, set)))];
  if (bad.length) err(`${where}: dùng từ chưa học (tính đến bài ${n}): ${bad.join(', ')} — "${text}"`);
}

// 1. Bài học
const seen = new Map();
C.lessons.forEach((les, i) => {
  if (les.no !== i + 1) err(`Thứ tự bài không liền mạch tại ${les.id} (số ${les.no}, cần ${i + 1}).`);
  if (les.words.length !== 10) err(`${les.id}: có ${les.words.length} từ, cần đúng 10.`);
  if (!C.grammar.find((g) => g.id === les.grammarId && g.lessonNo === les.no)) err(`${les.id}: thiếu hoặc sai ngữ pháp ${les.grammarId}.`);
  les.words.forEach((w) => {
    const key = w.en.toLowerCase();
    if (seen.has(key)) err(`Từ "${w.en}" bị lặp ở ${seen.get(key)} và ${les.id}.`);
    seen.set(key, les.id);
    if (!w.emoji || !w.ipa || !w.vi) err(`${les.id} "${w.en}": thiếu emoji, phiên âm hoặc nghĩa.`);
    if (w.ex.enChunks.join(' ') !== w.ex.en) err(`${les.id} "${w.en}": enChunks không ghép thành "${w.ex.en}".`);
    if (w.ex.viChunks.join(' ') !== w.ex.vi) err(`${les.id} "${w.en}": viChunks không ghép thành "${w.ex.vi}".`);
    const head = new Set([tokens(w.en)[0]]);
    if (!tokens(w.ex.en).some((t) => known(t, head))) err(`${les.id} "${w.en}": câu ví dụ không chứa từ này.`);
    checkScope(w.ex.en, les.no, `${les.id} "${w.en}"`);
  });
  if (!les.dialog || les.dialog.length < 3) err(`${les.id}: cần hội thoại ít nhất 3 câu.`);
  (les.dialog || []).forEach(([who, en, vi]) => {
    if (!/^[AB]$/.test(who) || !en || !vi) err(`${les.id}: dòng hội thoại sai định dạng.`);
    checkScope(en, les.no, `${les.id} hội thoại`);
  });
  // Bài đọc mạch lạc của bài (Bài đọc hôm nay)
  const rd = les.reading;
  if (!rd || !rd.title || !rd.lines || rd.lines.length < 5) err(`${les.id}: cần bài đọc ít nhất 5 câu (readings.js).`);
  else {
    rd.lines.forEach((ln) => { if (!ln.en || !ln.vi) err(`${les.id}: câu bài đọc thiếu tiếng Anh hoặc tiếng Việt.`); checkScope(ln.en, les.no, `${les.id} bài đọc`); });
    if (!rd.questions || rd.questions.length < 3) err(`${les.id}: bài đọc cần ít nhất 3 câu hỏi.`);
    (rd.questions || []).forEach((q) => {
      if (!q.q || !q.options || q.options.length !== 4 || q.answer !== 0) err(`${les.id}: câu hỏi bài đọc sai định dạng: ${q.q}`);
      if (new Set(q.options).size !== q.options.length) err(`${les.id}: câu hỏi bài đọc có đáp án trùng: ${q.q}`);
    });
  }
  if (!les.ask || !les.ask.q || !les.ask.sample) err(`${les.id}: thiếu câu hỏi nói (ask).`);
  else { checkScope(les.ask.q, les.no, `${les.id} câu hỏi nói`); checkScope(les.ask.sample, les.no, `${les.id} câu trả lời mẫu`); }
});

// 2. Ngữ pháp (ví dụ được dùng từ của cả khóa)
const last = C.lessons.length;
C.grammar.forEach((g) => {
  if (!g.examples || g.examples.length < 2) err(`${g.id}: cần ít nhất 2 ví dụ.`);
  g.examples.forEach((e) => checkScope(e.en, last, `${g.id} ví dụ`));
});

// 2b. Câu luyện của sao 2 (easy) và sao 3 (mix, talk) – drills.js
// Cấu trúc gắn liền với từ của chính bài (It is + màu, on + thứ, a/an + nghề…): câu dễ được dùng luôn từ của bài.
// Các cấu trúc khác: 5 câu đầu của sao 2 chỉ dùng từ của các bài trước ("học ngữ pháp mới với từ đơn giản trước").
const OWN_WORDS = new Set([1, 4, 6, 7, 11, 12, 13, 14, 16, 18, 19]);
Object.keys(C.drills).filter((id) => !C.grammar.some((g) => g.id === id)).forEach((id) => err(`drills.js: không có cấu trúc ${id}.`));
let drillCount = 0;
C.grammar.forEach((g) => {
  const D = C.drills[g.id], n = g.lessonNo;
  if (!D || !D.easy || !D.mix || !D.talk) { err(`${g.id}: thiếu câu luyện easy, mix hoặc talk (drills.js).`); return; }
  const les = C.lessons.find((l) => l.no === n);
  const seenEn = new Set(), seenVi = new Set(), used = new Set();
  const lessonSet = new Map(les.words.map((w) => [w.en, new Set(tokens(w.en))]));
  const one = (raw, where) => {
    const [src, vi, wrong, alt] = raw;
    drillCount++;
    const m = /^([^[\]]*)\[([^[\]]+)\]([^[\]]*)$/.exec(src || '');
    if (!m) { err(`${where}: cần đúng một chỗ khuyết trong [ngoặc vuông] — "${src}"`); return ''; }
    const en = m[1] + m[2] + m[3];
    if (!/^[A-Z]/.test(en) || !/[.?!]$/.test(en) || !vi || !/[.?!]$/.test(vi) || en.endsWith('?') !== vi.endsWith('?')) err(`${where}: sai chữ hoa đầu câu hoặc dấu cuối câu — "${en}" / "${vi}"`);
    const bad = String(wrong || '').split('/');
    if (bad.length !== 3 || new Set(bad.concat(m[2]).map((x) => x.trim().toLowerCase())).size !== 4) err(`${where}: cần 3 đáp án sai khác nhau và khác đáp án đúng — "${src}"`);
    const upper = (x) => /^[A-Z]/.test(x) && !/^(I\b|[A-Z][a-z]+day\b)/.test(x);
    if (bad.some((x) => upper(x) !== upper(m[2]) && x !== 'I')) err(`${where}: chữ hoa của đáp án sai không giống đáp án đúng — "${src}"`);
    if (alt !== undefined && (!Array.isArray(alt) || !alt.length)) err(`${where}: cách viết khác phải là danh sách — "${src}"`);
    if (seenEn.has(en.toLowerCase())) err(`${where}: câu bị lặp — "${en}"`);
    if (seenVi.has(vi.toLowerCase())) err(`${where}: hai câu có cùng nghĩa tiếng Việt — "${vi}"`);
    seenEn.add(en.toLowerCase()); seenVi.add(vi.toLowerCase());
    checkScope(en, n, where, D.more);
    if (tokens(en).length > 11) err(`${where}: câu dài quá 11 từ — "${en}"`);
    return en;
  };
  if (D.easy.length < 8 || D.mix.length < 8) err(`${g.id}: cần ít nhất 8 câu easy và 8 câu mix (đang có ${D.easy.length} và ${D.mix.length}).`);
  D.easy.forEach((raw, i) => {
    const en = one(raw, `${g.id} easy ${i + 1}`);
    if (i >= 5 || !en || OWN_WORDS.has(n)) return;
    const early = allowedUpTo(n - 1);
    g.allow.concat(les.extra || [], D.more || []).forEach((t) => early.add(t.toLowerCase()));
    const own = tokens(en).filter((t) => !known(t, early));
    if (own.length) err(`${g.id} easy ${i + 1}: 5 câu đầu chỉ dùng từ của các bài trước, câu này có: ${own.join(', ')} — "${en}"`);
  });
  D.mix.forEach((raw, i) => {
    const en = one(raw, `${g.id} mix ${i + 1}`);
    const has = les.words.filter((w) => [...lessonSet.get(w.en)].every((t) => tokens(en).some((x) => known(x, new Set([t])))));
    if (!has.length) err(`${g.id} mix ${i + 1}: câu phải có ít nhất một từ của bài — "${en}"`);
    has.forEach((w) => used.add(w.en));
  });
  if (used.size < 7) err(`${g.id}: các câu mix mới dùng ${used.size}/10 từ của bài, cần ít nhất 7.`);
  // Hội thoại của sao 3: máy nói trước, hai người nói xen kẽ, người học nói đúng 2 lượt
  const who = D.talk.map((x) => x[0]).join('');
  if (!/^(AB){2}A?$/.test(who)) err(`${g.id} talk: cần dạng A-B-A-B hoặc A-B-A-B-A, đang là ${who}.`);
  D.talk.forEach(([w, en, vi]) => {
    if (!en || !vi || !/[.?!]$/.test(en) || !/[.?!]$/.test(vi)) err(`${g.id} talk: câu thiếu nghĩa hoặc dấu cuối câu — "${en}"`);
    checkScope(en, n, `${g.id} talk`);
    if (w === 'B' && tokens(en).length > 10) err(`${g.id} talk: câu người học nói dài quá 10 từ — "${en}"`);
  });
  if (!D.talk.some((x) => x[0] === 'B' && les.words.some((w) => [...lessonSet.get(w.en)].every((t) => tokens(x[1]).some((y) => known(y, new Set([t]))))))) err(`${g.id} talk: câu người học nói phải có từ của bài.`);
});

// 3. Hội thoại nhập vai (phần Nói – Khó)
C.talks.forEach((t) => {
  if (t.requiresLesson > last) err(`${t.id}: cần bài ${t.requiresLesson} nhưng chỉ có ${last} bài.`);
  if (!t.lines || t.lines.length < 6) err(`${t.id}: hội thoại cần ít nhất 6 câu.`);
  (t.lines || []).forEach(([who, en, vi]) => {
    if (!/^[AB]$/.test(who) || !en || !vi) err(`${t.id}: dòng hội thoại sai định dạng.`);
    checkScope(en, t.requiresLesson, `${t.id} "${t.title}"`);
  });
});

// 4. Loại từ: từ nào cũng phải có
C.lessons.forEach((les) => les.words.forEach((w) => {
  const code = C.pos[w.en.toLowerCase()];
  if (!code || !C.posNames[code]) err(`${les.id} "${w.en}": thiếu loại từ (pos.js).`);
}));

if (errors.length) {
  errors.forEach((m) => console.error('LỖI: ' + m));
  console.error(`\nKhông đạt: ${errors.length} lỗi.`);
  process.exit(1);
}
const words = C.lessons.reduce((n, l) => n + l.words.length, 0);
const byPhase = C.phases.filter((p) => !p.soon).map((p) => `${p.id}: ${C.lessons.filter((l) => l.phase === p.id).length} bài`).join(', ');
// Ảnh 3D cho emoji của từ (không chặn build: thiếu ảnh thì app hiện emoji chữ)
new Function('window', readFileSync(join(dir, 'pics.js'), 'utf8'))(win);
const picKey = (e) => [...String(e)].map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== 'fe0f').join('-');
const pics = C.lessons.flatMap((l) => l.words.map((w) => w.emoji)).filter(Boolean);
const noPic = [...new Set(pics.filter((e) => !win.PICS.has(picKey(e))))];
if (noPic.length) console.warn('Chú ý: các emoji chưa có ảnh 3D (chạy lại scripts/make-pics.mjs): ' + noPic.join(' '));
console.log(`Nội dung hợp lệ: ${C.lessons.length} bài (${byPhase}), ${words} từ, ${C.grammar.length} ngữ pháp, ${C.lessons.filter((l) => l.reading).length} bài đọc, ${C.talks.length} hội thoại nhập vai, ${drillCount} câu luyện ngữ pháp.`);
