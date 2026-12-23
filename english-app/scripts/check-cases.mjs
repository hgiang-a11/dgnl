// Kiểm tra 14 vụ án của tab Truyện (www/js/content/cases-*.js): node scripts/check-cases.mjs
// Dùng đúng luật chơi (js/cases.js) và đúng hàm tra nghĩa (Flow.glossOf) của app. Sai → thoát với mã 1.
//   --clues [mã vụ]   chỉ in các manh mối, để đọc lại xem có suy ra đúng 1 thủ phạm không
//   --words [mã vụ]   in nghĩa của từng từ theo nguồn (bảng của vụ án, bảng chung, từ điển của khóa học)
import { readFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const www = join(dirname(fileURLToPath(import.meta.url)), '..', 'www');
const html = readFileSync(join(www, 'index.html'), 'utf8');
const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const CASE_FILES = ['cases-gloss', ...LEVELS.map((l) => 'cases-' + l.toLowerCase())].map((f) => 'content/' + f + '.js');
const FILES = ['content/a0.js', 'content/a1.js', 'content/readings.js', 'content/talks.js', 'content/pos.js', 'content/drills.js', 'content/forms.js',
  ...CASE_FILES, 'content/course.js', 'core.js', 'gen.js', 'exercises.js', 'ui.js', 'flows.js', 'cases.js'];
const store = new Map();
const localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const window = { localStorage, matchMedia: () => ({ matches: false }) };
const ctx = vm.createContext({ window, localStorage, console, setTimeout, clearTimeout, navigator: {}, TextEncoder });
for (const f of FILES) {
  if (!existsSync(join(www, 'js', f))) { console.error('Thiếu file js/' + f); process.exitCode = 1; continue; }
  vm.runInContext(readFileSync(join(www, 'js', f), 'utf8'), ctx, { filename: f });
}
const { Core, Flow } = window;
const R = window.Cases.Rules;
const cases = window.COURSE.cases;

// Bảng ở mục 4 của yêu cầu: số tin mở đầu, số nhân vật, số câu hỏi mỗi người, số từ mỗi câu, số câu mỗi lời khai
const TABLE = {
  A0: { intro: 8, people: 3, asks: 3, words: [3, 8], sents: [1, 2] },
  A1: { intro: 10, people: 3, asks: 3, words: [5, 10], sents: [1, 3] },
  A2: { intro: 12, people: 3, asks: 4, words: [6, 12], sents: [2, 3] },
  B1: { intro: 14, people: 4, asks: 4, words: [8, 16], sents: [2, 4] },
  B2: { intro: 16, people: 4, asks: 4, words: [10, 20], sents: [3, 4] },
  C1: { intro: 18, people: 4, asks: 5, words: [12, 24], sents: [3, 5] },
  C2: { intro: 20, people: 5, asks: 5, words: [12, 28], sents: [3, 5] },
};
const MAX_NEW = 8; // A0, A1: tối đa 8 từ mới mỗi vụ

const errors = [];
const only = process.argv[3];
const mode = process.argv[2] || '';

// Tách câu: hết câu là . ! ? … (có thể kèm dấu đóng ngoặc kép) rồi tới chữ hoa, dấu mở ngoặc kép hoặc hết đoạn
const sentences = (t) => t.replace(/(\d)\.(\d)/g, '$1·$2').replace(/\b(Mr|Mrs|Ms|Dr)\./g, '$1').split(/(?<=[.!?…]["”]?)\s+(?=["“A-Z0-9])/).map((x) => x.trim()).filter(Boolean);
const countWords = (t) => t.split(/[\s–—]+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
const TOKEN = /[A-Za-z']+/g;
const tokensOf = (t) => (t.match(TOKEN) || []).filter((x) => /[A-Za-z]/.test(x));
// Từ đã có trong khóa học A0, A1 (kể cả từng tiếng của cụm "get up", "thank you", "how much")
const PHRASES = new Set([...Core.INDEX.values()].filter((w) => w.en.includes(' ')).flatMap((w) => w.en.toLowerCase().split(' ')));
const inCourse = (tok) => { Flow.useGloss(null); return !!Flow.glossOf(tok) || PHRASES.has(tok.toLowerCase()); };

// Mọi đoạn có cặp { en, vi } trong một vụ án, kèm chỗ của nó
function texts(c) {
  const out = [];
  const add = (where, x, kind) => out.push({ where, kind, en: x && x.en, vi: x && x.vi });
  (c.intro || []).forEach((x, i) => add('mở đầu ' + (i + 1), x, 'line'));
  add('nhiệm vụ', c.mission, 'line');
  (c.twist || []).forEach((x, i) => add('biến cố ' + (i + 1), x, 'line'));
  (c.people || []).forEach((p) => {
    add(p.id + ' vai trò', p.role, 'label');
    (p.asks || []).forEach((q) => {
      add(p.id + '.' + q.id + ' câu hỏi', q.q, 'line');
      (q.a || []).forEach((x, i) => add(p.id + '.' + q.id + ' trả lời ' + (i + 1), x, 'line'));
      if (q.clue) add(p.id + '.' + q.id + ' manh mối ' + q.clue.id, q.clue, 'clue');
    });
    if (p.wrong) add(p.id + ' kết luận sai', p.wrong, 'line');
  });
  add('câu hỏi của vụ án', c.question, 'line');
  (c.ending || []).forEach((x, i) => add('kết ' + (i + 1), x, 'line'));
  return out;
}

// Thử mọi thứ tự hỏi: duyệt hết các tập câu đã hỏi có thể đạt tới (mỗi bit là một câu)
function everyOrder(c, err) {
  const asks = c.people.flatMap((p) => p.asks.map((q) => ({ p, q, key: R.keyOf(p, q) })));
  const n = asks.length;
  const giver = new Map(asks.flatMap((a, i) => (a.q.clue ? [[a.q.clue.id, i]] : [])));
  const need = asks.map((a) => (a.q.need || []).reduce((m, k) => (giver.has(k) ? m | (1 << giver.get(k)) : m), 0));
  const full = 2 ** n - 1;
  const seen = new Uint8Array(2 ** n);
  seen[0] = 1;
  let states = 0, dead = 0;
  for (let m = 0; m <= full; m++) {
    if (!seen[m]) continue;
    states++;
    let open = 0;
    for (let i = 0; i < n; i++) if (!(m & (1 << i)) && (m & need[i]) === need[i]) { open++; seen[m | (1 << i)] = 1; }
    if (!open && m !== full) dead++;
  }
  if (dead) err('có ' + dead + ' thứ tự hỏi làm câu hỏi bị khóa vĩnh viễn');
  if (!seen[full]) err('không có thứ tự nào hỏi được hết các câu');
  return states;
}
// Chơi thử theo đúng hàm của app, thứ tự ngẫu nhiên
function playRandom(c, err) {
  const st = R.fresh();
  let twists = 0, twistAt = 0;
  for (let step = 0; step < 100; step++) {
    const open = c.people.flatMap((p) => p.asks.filter((q) => !R.isAsked(st, p, q) && R.isOpen(st, q)).map((q) => [p, q]));
    if (!open.length) break;
    if (R.canSolve(c, st) !== (R.missing(c, st) === 0)) err('nút Giải mã sai trạng thái');
    const [p, q] = open[Math.floor(Math.random() * open.length)];
    R.ask(c, st, p, q);
    if (R.twistDue(c, st)) { st.twist = true; twists++; twistAt = st.clues.length; }
  }
  const total = R.cluesOf(c).length;
  if (!R.canSolve(c, st) || st.clues.length !== total) err('chơi thử không lấy đủ manh mối: ' + st.clues.length + '/' + total);
  if (twists !== 1) err('biến cố phải kể đúng 1 lần, đang kể ' + twists);
  if (twistAt * 2 < total || twistAt >= total) err('biến cố kể sai lúc: ' + twistAt + '/' + total + ' manh mối');
}

const info = [];
const order = [];
for (const c of cases) {
  if (only && c.id !== only) continue;
  const err = (m) => { const s = c.id + ': ' + m; if (!errors.includes(s)) errors.push(s); };
  const T = TABLE[c.level];
  if (!T) { err('trình độ lạ: ' + c.level); continue; }
  if (!new RegExp('^c-' + c.level.toLowerCase() + '-[12]$').test(c.id)) err('mã vụ án sai mẫu');
  if (!c.title || !c.titleEn || !c.icon || !Array.isArray(c.art) || c.art.length !== 2) err('thiếu tên, hình hoặc màu');

  // Số tin, nhân vật, câu hỏi
  const people = c.people || [];
  if ((c.intro || []).length !== T.intro) err('mở đầu có ' + (c.intro || []).length + ' tin, cần ' + T.intro);
  if (people.length !== T.people) err('có ' + people.length + ' nhân vật, cần ' + T.people);
  people.forEach((p) => { if (p.asks.length !== T.asks) err(p.id + ' có ' + p.asks.length + ' câu hỏi, cần ' + T.asks); });
  if (!(c.twist || []).length) err('thiếu biến cố');
  if (!(c.ending || []).length) err('thiếu đoạn kết');
  if (new Set(people.map((p) => p.id)).size !== people.length) err('trùng mã nhân vật');
  people.forEach((p) => {
    if (!p.name || !p.icon || !['M', 'F'].includes(p.sex)) err(p.id + ' thiếu tên, hình hoặc giới tính');
    if (new Set(p.asks.map((q) => q.id)).size !== p.asks.length) err(p.id + ' trùng mã câu hỏi');
    if (!p.asks.some((q) => q.clue)) err(p.id + ' không có manh mối nào');
  });

  // Mọi câu en đều có vi, độ dài câu theo bảng
  const all = texts(c);
  for (const t of all) {
    if (!t.en || !String(t.en).trim()) { err(t.where + ': thiếu tiếng Anh'); continue; }
    if (!t.vi || !String(t.vi).trim() || t.vi === t.en) err(t.where + ': thiếu nghĩa tiếng Việt');
    if (/[’‘`]/.test(t.en)) err(t.where + ': dùng dấu nháy cong, từ sẽ bị cắt đôi: ' + t.en);
    if (/[^\x20-\x7E“”–—…£€°·]/.test(t.en)) err(t.where + ': có ký tự lạ trong tiếng Anh: ' + t.en.replace(/[\x20-\x7E“”–—…£€°·]/g, ''));
    if ((t.en.match(/“/g) || []).length !== (t.en.match(/”/g) || []).length) err(t.where + ': thiếu dấu ngoặc kép: ' + t.en);
    if (t.kind === 'label') continue;
    const ss = sentences(t.en);
    if (t.kind === 'clue' && ss.length !== 1) err(t.where + ': manh mối phải là đúng 1 câu');
    ss.forEach((s) => {
      const n = countWords(s);
      if (!/[.!?…]["”]?$/.test(s)) err(t.where + ': câu thiếu dấu kết: ' + s);
      if (n < T.words[0] || n > T.words[1]) err(t.where + ': câu dài ' + n + ' từ, cần ' + T.words.join('–') + ': ' + s);
    });
  }
  people.forEach((p) => p.asks.forEach((q) => {
    const n = q.a.reduce((s, x) => s + sentences(x.en).length, 0);
    if (n < T.sents[0] || n > T.sents[1]) err(p.id + '.' + q.id + ': lời khai ' + n + ' câu, cần ' + T.sents.join('–'));
  }));

  // Ngữ pháp A0: hiện tại đơn; A1: thêm am/is/are + V-ing và was/were (đúng các mục ngữ pháp của app)
  const PAST = /\b(did|didn't|had|went|came|saw|took|said|made|got|gave|found|knew|thought|told|ate|drank|ran|sat|stood|wrote|read it|bought|sold|slept|heard|left|put it)\b/i;
  if (c.level === 'A0' || c.level === 'A1') all.forEach((t) => {
    if (PAST.test(t.en)) err(t.where + ': ' + c.level + ' không dùng quá khứ đơn: ' + t.en);
    if (/\b(will|won't|would|could|should|must|been|going to)\b/i.test(t.en)) err(t.where + ': ' + c.level + ' dùng cấu trúc quá khó: ' + t.en);
    if (c.level === 'A0' && /\b(was|were|wasn't|weren't)\b/i.test(t.en)) err(t.where + ': A0 chỉ dùng hiện tại đơn: ' + t.en);
    if (c.level === 'A0' && /\b(am|is|are|isn't|aren't|'m|not)\s+\w+ing\b/i.test(t.en)) err(t.where + ': A0 chỉ dùng hiện tại đơn: ' + t.en);
  });

  // Thủ phạm
  const tr = c.truth || {};
  const culprit = people.find((p) => p.id === tr.culprit);
  if (typeof tr.culprit !== 'string' || !culprit) { err('thủ phạm "' + tr.culprit + '" không có trong danh sách nhân vật'); continue; }
  order.push(people.indexOf(culprit) + 1 + '/' + people.length);
  if (!tr.motive || !tr.how || !(tr.timeline || []).length || !tr.why) err('phần truth thiếu lý do, cách làm, dòng thời gian hoặc lập luận');
  const clues = R.cluesOf(c);
  const owner = new Map(clues.map((k) => [k.id, k.who]));
  if (owner.size !== clues.length) err('trùng mã manh mối');
  const known = (ks, what) => (ks || []).filter((k) => { if (!owner.has(k)) err(what + ' nhắc tới manh mối không có: ' + k); return owner.has(k); });

  // Khóa câu hỏi: A0, A1 không khóa; từ A2 có câu cần manh mối của người khác
  let locks = 0;
  people.forEach((p) => p.asks.forEach((q) => {
    if (!Array.isArray(q.need)) err(p.id + '.' + q.id + ' thiếu need');
    const ks = known(q.need, p.id + '.' + q.id);
    if (ks.some((k) => owner.get(k) !== p.id)) locks++;
    if (ks.length && ks.every((k) => owner.get(k) === p.id)) err(p.id + '.' + q.id + ': câu khóa phải cần manh mối từ người khác');
  }));
  if (/^A[01]$/.test(c.level) ? locks : !locks) err(/^A[01]$/.test(c.level) ? 'A0, A1 không dùng câu hỏi khóa' : 'chưa có câu hỏi nào cần manh mối từ người khác');
  people.forEach((p) => { if (!p.asks.some((q) => !(q.need || []).length)) err(p.id + ' không có câu nào hỏi được ngay'); });

  // Suy luận: ít nhất 2 người khác chỉ về thủ phạm, mỗi người vô tội được người vô tội khác loại trừ, lời nói dối bị bác bỏ
  const points = known(tr.points, 'truth.points');
  const from = new Set(points.map((k) => owner.get(k)).filter((w) => w !== culprit.id));
  if (from.size < 2) err('cần manh mối từ ít nhất 2 người khác nhau chỉ về thủ phạm, đang có ' + from.size);
  const clears = tr.clears || {};
  people.forEach((p) => {
    const ks = known(clears[p.id], 'truth.clears.' + p.id);
    if (p.id === culprit.id) { if (ks.length) err('thủ phạm lại có manh mối loại trừ'); return; }
    if (!ks.some((k) => owner.get(k) !== p.id && owner.get(k) !== culprit.id)) err(p.id + ' chưa được một người vô tội khác loại trừ');
  });
  const lie = tr.lie || {};
  const lieAsk = culprit.asks.find((q) => R.keyOf(culprit, q) === lie.by);
  if (!lieAsk) err('truth.lie.by phải là một câu trả lời của thủ phạm');
  else if (!lieAsk.clue) err('lời nói dối phải được ghi vào Sổ manh mối');
  if (!known(lie.refuted, 'truth.lie.refuted').some((k) => owner.get(k) !== culprit.id)) err('lời nói dối chưa bị manh mối của người khác bác bỏ');
  if (/^[BC]/.test(c.level)) {
    const h = tr.hides || {};
    if (!people.some((p) => p.id === h.who) || h.who === culprit.id || !h.what) err('cần 1 người vô tội giấu chuyện riêng (truth.hides)');
  }

  // Chọn sai: có lời giải thích, không để lộ thủ phạm
  people.forEach((p) => {
    if (p === culprit) return;
    if (!p.wrong) { err(p.id + ' thiếu lời giải thích khi chọn sai'); return; }
    if (sentences(p.wrong.en).length > 2) err(p.id + ': giải thích khi chọn sai chỉ 1–2 câu');
    const name = culprit.name.split(' ').filter((w) => !['Mr', 'Mrs', 'Dr', 'Professor'].includes(w));
    if (name.some((w) => new RegExp('\\b' + w + '\\b').test(p.wrong.en) || p.wrong.vi.includes(w))) err(p.id + ': giải thích khi chọn sai nhắc tên thủ phạm');
  });

  // Mọi thứ tự hỏi
  const states = everyOrder(c, err);
  for (let i = 0; i < 300; i++) playRandom(c, err);

  // Mọi từ tra được nghĩa; A0, A1 tối đa 8 từ mới
  const used = [...new Set(all.flatMap((t) => (t.en ? tokensOf(t.en) : [])))];
  const fresh = new Set();
  const names = R.namesOf(c);
  Flow.useGloss(R.glossFor(c), names);
  const lost = used.filter((t) => !Flow.glossOf(t));
  if (lost.length) err(lost.length + ' từ chưa có nghĩa: ' + [...new Set(lost.map((t) => t.toLowerCase()))].sort().join(' '));
  if (/^A[01]$/.test(c.level)) {
    used.forEach((t) => {
      if (names.includes(t.replace(/'s?$/, '')) || inCourse(t)) return;
      const low = t.toLowerCase().replace(/'s?$/, '');
      const base = Object.keys(c.gloss).find((g) => g === low || [g + 's', g + 'es', g + 'ing', g.replace(/e$/, '') + 'ing'].includes(low));
      fresh.add(base || low);
    });
    if (fresh.size > MAX_NEW) err('có ' + fresh.size + ' từ mới, tối đa ' + MAX_NEW + ': ' + [...fresh].join(' '));
  }
  Flow.useGloss(null);

  // Hình của vụ án và của từng nhân vật
  [c.icon, ...people.map((p) => p.icon)].forEach((i) => {
    const f = join(www, 'img', 'case', String(i).replace(/^case:/, '') + '.webp');
    if (!String(i).startsWith('case:') || !existsSync(f) || statSync(f).size < 500) err('thiếu hình ' + i);
  });
  info.push(c.id + ' ' + c.titleEn + ': ' + clues.length + ' manh mối, ' + locks + ' câu khóa, ' + states + ' trạng thái đã thử'
    + (fresh.size ? ', ' + fresh.size + ' từ mới (' + [...fresh].join(', ') + ')' : ''));

  if (mode === '--clues') {
    console.log('\n' + c.id + ' · ' + c.title + ' · ' + c.question.en);
    people.forEach((p) => {
      console.log('  ' + p.name + ' (' + p.role.en + ')');
      clues.filter((k) => k.who === p.id).forEach((k) => console.log('    ' + k.id + '  ' + k.en + '  |  ' + k.vi));
    });
    console.log('  → ' + culprit.name + ': ' + tr.why);
  }
  if (mode === '--words') {
    const src = { 'vụ án': [], chung: [], 'từ điển': [] };
    const low = [...new Set(used.map((t) => (names.includes(t.replace(/'s?$/, '')) ? null : t.toLowerCase())).filter(Boolean))].sort();
    low.forEach((t) => {
      Flow.useGloss(c.gloss, []); const own = Flow.glossOf(t);
      Flow.useGloss(null); const dic = Flow.glossOf(t);
      Flow.useGloss(R.glossFor(c), []); const real = Flow.glossOf(t);
      const k = real === dic ? 'từ điển' : real === own ? 'vụ án' : 'chung';
      src[k].push(t + ' = ' + real);
    });
    Flow.useGloss(null);
    Object.entries(src).forEach(([k, list]) => console.log('\n' + c.id + ' · ' + k + ' (' + list.length + ')\n  ' + list.join('\n  ')));
  }
}

if (!only) {
  LEVELS.forEach((l) => { const n = cases.filter((c) => c.level === l).length; if (n !== 2) errors.push('trình độ ' + l + ' có ' + n + ' vụ án, cần 2'); });
  if (cases.length !== 14) errors.push('có ' + cases.length + ' vụ án, cần 14');
  if (new Set(cases.map((c) => c.id)).size !== cases.length) errors.push('trùng mã vụ án');
  if (new Set(order.map((x) => x.split('/')[0])).size < 3) errors.push('thủ phạm hay ở cùng một vị trí: ' + order.join(' '));
  // Nạp đúng thứ tự trong index.html: nội dung vụ án trước course.js, cases.js sau flows.js và trước screens.js
  const at = (f) => html.indexOf('js/' + f);
  CASE_FILES.forEach((f) => { if (at(f) < 0 || at(f) > at('content/course.js')) errors.push('index.html chưa nạp ' + f + ' trước course.js'); });
  if (at('cases.js') < 0 || at('cases.js') < at('flows.js') || at('cases.js') > at('screens.js')) errors.push('index.html phải nạp cases.js sau flows.js và trước screens.js');
}
if (mode === '' || errors.length) info.forEach((x) => console.log(x));
if (errors.length) { console.error('\nVỤ ÁN: ' + errors.length + ' lỗi:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log('Vụ án: ' + cases.length + ' vụ, vị trí thủ phạm ' + order.join(' ') + ' ✓');
