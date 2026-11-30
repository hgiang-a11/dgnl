// Kiểm tra nội dung khóa học: node scripts/validate-course.mjs
// Chạy trước mỗi lần build. Lỗi → thoát với mã 1.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, '..', 'www', 'js', 'course.js'), 'utf8');
const win = {};
new Function('window', src)(win);
const C = win.COURSE;

const errors = [];
const warn = [];
const err = (m) => errors.push(m);

const tokens = (s) => (s.toLowerCase().match(/[a-z']+/g) || []);
const NAMES = new Set(['lan']); // tên riêng được phép trong truyện

// 1. Bài học
if (C.lessons.length !== 10) err(`Số bài là ${C.lessons.length}, cần 10 cho cấp A0.`);
const seenEn = new Map();
C.lessons.forEach((les) => {
  if (les.words.length !== 10) err(`${les.id}: có ${les.words.length} từ, cần đúng 10.`);
  if (!C.grammar.find((g) => g.id === les.grammarId)) err(`${les.id}: thiếu ngữ pháp ${les.grammarId}.`);
  les.words.forEach((w) => {
    const key = w.en.toLowerCase();
    if (seenEn.has(key)) warn(`Từ "${w.en}" lặp ở ${seenEn.get(key)} và ${les.id}.`);
    seenEn.set(key, les.id);
    if (!w.emoji) err(`${les.id} "${w.en}": thiếu emoji.`);
    if (!w.ex) { err(`${les.id} "${w.en}": thiếu câu ví dụ.`); return; }
    if (w.ex.enChunks.join(' ') !== w.ex.en) err(`${les.id} "${w.en}": enChunks ghép không khớp câu "${w.ex.en}".`);
    if (w.ex.viChunks.join(' ') !== w.ex.vi) err(`${les.id} "${w.en}": viChunks ghép không khớp câu "${w.ex.vi}".`);
    if (!tokens(w.ex.en).some((t) => t === tokens(w.en)[0]) && !w.ex.en.toLowerCase().includes(w.en.toLowerCase()))
      err(`${les.id} "${w.en}": câu ví dụ không chứa từ này ("${w.ex.en}").`);
  });
});

// 2. Ngữ pháp
C.grammar.forEach((g) => {
  if (!g.examples || g.examples.length < 2) err(`${g.id}: cần ít nhất 2 ví dụ.`);
  const les = C.lessons.find((l) => l.no === g.lessonNo);
  if (!les || les.grammarId !== g.id) err(`${g.id}: không gắn đúng với bài ${g.lessonNo}.`);
});

// 3. Truyện: mọi từ tiếng Anh phải nằm trong phạm vi đã học
const allowedUpTo = (lessonNo) => {
  const set = new Set([...NAMES]);
  C.lessons.filter((l) => l.no <= lessonNo).forEach((l) => l.words.forEach((w) => {
    tokens(w.en).forEach((t) => set.add(t));
    tokens(w.ex.en).forEach((t) => set.add(t));
  }));
  C.grammar.filter((g) => g.lessonNo <= lessonNo).forEach((g) => {
    g.allow.forEach((t) => set.add(t.toLowerCase()));
    g.examples.forEach((e) => tokens(e.en).forEach((t) => set.add(t)));
  });
  return set;
};
C.stories.forEach((s) => {
  const ok = allowedUpTo(s.requiresLesson);
  const bad = new Set();
  const check = (text, where) => tokens(text).forEach((t) => { if (!ok.has(t)) bad.add(t); });
  s.lines.forEach((ln) => check(ln.en, `${s.id}`));
  s.questions.forEach((q) => {
    if (q.answer < 0 || q.answer >= q.options.length) err(`${s.id}: đáp án câu hỏi không hợp lệ.`);
    q.options.forEach((o) => { if (/^[\x00-\x7F]+$/.test(o)) check(o, s.id); });
  });
  if (bad.size) err(`${s.id} "${s.title}" dùng từ ngoài phạm vi bài ${s.requiresLesson}: ${[...bad].join(', ')}`);
  if (s.lines.length < 6) warn(`${s.id}: truyện có ít câu (${s.lines.length}).`);
});

warn.forEach((m) => console.log('CẢNH BÁO: ' + m));
if (errors.length) {
  errors.forEach((m) => console.error('LỖI: ' + m));
  console.error(`\nKhông đạt: ${errors.length} lỗi.`);
  process.exit(1);
}
const total = C.lessons.reduce((n, l) => n + l.words.length, 0);
console.log(`Nội dung hợp lệ: ${C.lessons.length} bài, ${total} từ, ${C.grammar.length} ngữ pháp, ${C.stories.length} truyện.`);
