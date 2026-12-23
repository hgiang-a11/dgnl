// Kiểm tra nội dung khóa học: node scripts/validate-course.mjs
// Quy tắc chính: mọi câu tiếng Anh (câu ví dụ, hội thoại, câu hỏi nói, truyện) chỉ dùng từ đã học
// tính đến bài đó: từ vựng các bài trước + bài hiện tại, từ ngữ pháp (allow), từ bổ sung (extra), tên riêng.
// Biến thể -s, -es, -ing, -ed, 's của từ đã học được chấp nhận. Từ bài 26: các dạng khác (quá khứ, so sánh hơn, -ly…) chỉ được dùng
// từ bài dạy dạng đó trở đi (bảng SINCE). Lỗi → thoát với mã 1.
//   --warn   in thêm những chỗ nên đọc lại (không chặn đóng gói)
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { WWW, contentFiles } from './content-files.mjs';

const dir = join(WWW, 'js', 'content');
const win = {};
const ctx = vm.createContext({ window: win, console, setTimeout, clearTimeout });
for (const f of [...contentFiles(), 'core.js']) vm.runInContext(readFileSync(join(WWW, 'js', f), 'utf8'), ctx, { filename: f });
const C = win.COURSE;
const { shortText } = win.Core;

const errors = [];
const err = (m) => errors.push(m);
const tokens = (s) => (s.toLowerCase().replace(/[’`]/g, "'").match(/[a-z']+/g) || [])
  .map((t) => t.replace(/^'+|'+$/g, '')).filter(Boolean);

// Từ bài 26: dạng nào của từ được dùng từ bài nào (theo bài ngữ pháp dạy dạng đó)
const NEW_FROM = 26;
const SINCE = { ed: 43, past: 44, part: 60, er: 27, est: 36, ly: 50 };
const ADJ = new Set(['old', 'nice', 'good', 'favorite', 'little', 'many', 'much', 'fast', 'near', 'careful', 'dangerous', 'famous']); // tính từ, trạng từ không nằm trong pos.js
const isAdj = (en) => ADJ.has(en) || /^ad[jv]$/.test(C.pos[en] || '');
function knownNew(t, set, n) {
  if (set.has(t)) return true;
  return C.baseForms(t).some(([b, kind]) => {
    if (kind === 'own') return knownNew(b, set, n); // the children's: children → child
    if (!set.has(b)) return false;
    if (kind === 'comp' || kind === 'ly') {
      if (!isAdj(b)) return false;
      kind = kind === 'ly' ? 'ly' : /est$|^(?:best|worst|most|least|farthest|furthest)$/.test(t) ? 'est' : 'er';
    }
    return n >= (SINCE[kind] || 0);
  });
}
function known(t, set, n) {
  if (n >= NEW_FROM) return knownNew(t, set, n);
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

// Dạng phủ định viết liền của cấu trúc mới, được dùng từ bài dạy cấu trúc đó
const NEGATIVE = [[60, ["haven't", "hasn't"]], [81, ["wouldn't", "couldn't"]], [99, ["hadn't"]]];
const cache = new Map();
function allowedUpTo(n) {
  if (!cache.has(n)) cache.set(n, collect(n));
  return new Set(cache.get(n));
}
function collect(n) {
  const set = new Set(C.names);
  C.lessons.filter((l) => l.no <= n).forEach((l) => {
    l.words.forEach((w) => tokens(w.en).forEach((t) => set.add(t)));
    (l.extra || []).forEach((t) => set.add(t.toLowerCase()));
  });
  C.grammar.filter((g) => g.lessonNo <= n).forEach((g) => g.allow.forEach((t) => tokens(t).forEach((x) => set.add(x))));
  NEGATIVE.filter(([no]) => no <= n).forEach(([, list]) => list.forEach((t) => set.add(t)));
  return set;
}
function checkScope(text, n, where, more) {
  const set = allowedUpTo(n);
  (more || []).forEach((t) => set.add(t));
  const bad = [...new Set(tokens(text).filter((t) => !known(t, set, n)))];
  if (bad.length) err(`${where}: dùng từ chưa học (tính đến bài ${n}): ${bad.join(', ')} — "${text}"`);
  if (n >= NEW_FROM) ahead(text, n, where);
}

// Lỗi trình bày hay gặp của nội dung mới (bài 26 trở đi)
const warns = [];
const VOWEL_AN = /^(?:hour|honest|honor|heir|mp|x-ray)/, CONS_A = /^(?:uni|use|usual|useful|user|euro|one|once|ufo|utopia|unanimous)/;
function style(en, vi, where) {
  if (/\s{2,}|\s[,.?!]/.test(en) || /\s{2,}|\s[,.?!]/.test(vi || '')) err(`${where}: thừa khoảng trắng — "${en}" / "${vi}"`);
  if (/\bi\b/.test(en.replace(/\bi\.e\b/, ''))) err(`${where}: "i" phải viết hoa — "${en}"`);
  if (/[À-ỹ]/.test(en)) err(`${where}: câu tiếng Anh có chữ tiếng Việt — "${en}"`);
  if (vi !== undefined && !/[À-ỹ]/.test(vi)) warns.push(`${where}: nghĩa tiếng Việt không có dấu? — "${vi}"`);
  for (const m of en.matchAll(/\b(an?) ([A-Za-z-]+)/gi)) {
    const w = m[2].toLowerCase(), an = VOWEL_AN.test(w) || (/^[aeiou]/.test(w) && !CONS_A.test(w));
    if (an !== (m[1].toLowerCase() === 'an')) (/^[a-z]$/.test(w) ? warns : errors).push(`${where}: sai a / an — "${m[0]}" trong "${en}"`);
  }
}
// Cấu trúc chưa học: từ thì đã biết nhưng cách dùng này mới được dạy ở bài sau (bài 26 trở đi)
const V3 = new Set(Object.values(C.irregular.verb).map((f) => f[f.length - 1]));
const isV3 = (t) => /ed$/.test(t) || V3.has(t);
const EARLY = [
  [40, 'There was / were', (t) => /\bthere (was|were|wasn't|weren't)\b/.test(t)],
  [47, 'too / enough + tính từ', (t) => [...t.matchAll(/\btoo (\w+)/g)].some((m) => isAdj(m[1])) || [...t.matchAll(/\b(\w+) enough\b/g)].some((m) => isAdj(m[1]))],
  [49, 'be going to + động từ', (t) => [...t.matchAll(/\bgoing to (\w+)/g)].some((m) => C.pos[m[1]] === 'v' || ['be', 'have', 'go', 'do'].includes(m[1]))],
  [56, 'It is + tính từ + to V', (t) => [...t.matchAll(/\b(?:it is|it's|it was) (?:not |very |so )?(\w+) (?:for \w+ )?to \w+/g)].some((m) => isAdj(m[1]))],
  [58, 'mệnh đề who / which / that', (t) => /\b(?:people|person|man|woman|men|women|boy|girl|child|children|friend|teacher|doctor|neighbor|student)s? who\b|\b(?:dog|cat|book|car|house|thing|place|shop)s? (?:which|that) \w+/.test(t)],
  [60, 'hiện tại hoàn thành', (t) => [...t.matchAll(/\b(?:have|has|haven't|hasn't) (?:never |just |already |not |\w+ ever )?(\w+)/g)].some((m) => isV3(m[1]) && !['read', 'cut', 'put'].includes(m[1]) && C.pos[m[1]] !== 'adj' && C.pos[m[1]] !== 'n')],
  [66, 'câu bị động', (t) => [...t.matchAll(/\b(?:am|is|are|isn't|aren't) (?:not |often |always |usually |never )?(\w+)/g)].some((m) => isV3(m[1]) && !/^ad[jv]$|^n$/.test(C.pos[m[1]] || ''))],
  [70, 'quá khứ tiếp diễn', (t) => [...t.matchAll(/\b(?:was|were|wasn't|weren't) (?:not )?(\w+ing)\b/g)].some((m) => !/^adj$|^n$/.test(C.pos[m[1]] || '') && !['boring', 'exciting', 'surprising', 'confusing', 'tiring', 'nothing', 'something', 'everything', 'anything', 'evening', 'morning'].includes(m[1]))],
  [77, 'bị động quá khứ', (t) => [...t.matchAll(/\b(?:was|were|wasn't|weren't) (?:not )?(\w+)/g)].some((m) => isV3(m[1]) && !/^ad[jv]$|^n$/.test(C.pos[m[1]] || ''))],
  [82, 'câu hỏi đuôi', (t) => /, (?:is|are|was|were|do|does|did|can|will|have|has|should|isn't|aren't|wasn't|weren't|don't|doesn't|didn't|can't|won't|haven't|hasn't|shouldn't) (?:i|you|he|she|it|we|they|there)\?$/.test(t)],
  [92, 'hiện tại hoàn thành tiếp diễn', (t) => /\b(?:have|has|haven't|hasn't) (?:not )?been \w+ing\b/.test(t)],
  [95, 'tương lai tiếp diễn', (t) => /\b(?:will|won't) be (?!boring|exciting|surprising|confusing|tiring|interesting|nothing|something|everything)\w+ing\b/.test(t)],
  [99, 'quá khứ hoàn thành', (t) => [...t.matchAll(/\b(?:had|hadn't) (?:never |just |already |not )?(\w+)/g)].some((m) => isV3(m[1]) && !/^adj$|^n$/.test(C.pos[m[1]] || ''))],
  [115, 'tương lai hoàn thành', (t) => /\b(?:will|won't) have \w+(?:ed|en)\b/.test(t)],
];
const ahead = (en, n, where) => EARLY.forEach(([no, name, has]) => { if (n < no && has(en.toLowerCase().replace(/’/g, "'"))) err(`${where}: dùng "${name}" trước bài ${no} — "${en}"`); });
const canShort = (en) => shortText(en) !== en || /[a-z]n't\b/i.test(en); // câu viết tắt được (hoặc đang có từ viết tắt)

// 1. Bài học
const seen = new Map();
C.lessons.forEach((les, i) => {
  if (les.no !== i + 1) err(`Thứ tự bài không liền mạch tại ${les.id} (số ${les.no}, cần ${i + 1}).`);
  if (les.words.length !== 10) err(`${les.id}: có ${les.words.length} từ, cần đúng 10.`);
  // Bài C1, C2 (review) ôn lại cấu trúc của bài đứng trước 50 bài: bài 116 ôn g66… bài 165 ôn g115
  if (!!les.review !== les.no > 115) err(`${les.id}: chỉ bài 116–165 là bài ôn ngữ pháp.`);
  if (!C.grammar.find((g) => g.id === les.grammarId && g.lessonNo === (les.review ? les.no - 50 : les.no))) err(`${les.id}: thiếu hoặc sai ngữ pháp ${les.grammarId}.`);
  if (les.no >= NEW_FROM) {
    if ((les.dialog || []).length < 4) err(`${les.id}: hội thoại cần ít nhất 4 câu.`);
    if (!les.reading || les.reading.lines.length < 7) err(`${les.id}: bài đọc cần ít nhất 7 câu.`);
    les.words.forEach((w) => { style(w.ex.en, w.ex.vi, `${les.id} "${w.en}"`); if (!/^[A-Z]/.test(w.ex.en) || !/[.?!]$/.test(w.ex.en) || !/[.?!]$/.test(w.ex.vi)) err(`${les.id} "${w.en}": sai chữ hoa hoặc dấu cuối câu.`); if (w.ex.enChunks.length < 2) err(`${les.id} "${w.en}": câu ví dụ phải chia từ 2 cụm.`); });
    (les.dialog || []).forEach((d) => style(d[1], d[2], `${les.id} hội thoại`));
    if (les.reading) { les.reading.lines.forEach((l) => style(l.en, l.vi, `${les.id} bài đọc`)); les.reading.questions.forEach((q) => { if (!/[?…]$/.test(q.q)) err(`${les.id}: câu hỏi bài đọc thiếu dấu hỏi — "${q.q}"`); }); }
    if (les.ask) { style(les.ask.q, les.ask.vi, `${les.id} câu hỏi nói`); style(les.ask.sample, undefined, `${les.id} câu trả lời mẫu`); }
  }
  les.words.forEach((w) => {
    const key = w.en.toLowerCase();
    if (seen.has(key)) err(`Từ "${w.en}" bị lặp ở ${seen.get(key)} và ${les.id}.`);
    seen.set(key, les.id);
    if (!w.emoji || !w.ipa || !w.vi) err(`${les.id} "${w.en}": thiếu emoji, phiên âm hoặc nghĩa.`);
    if (w.ex.enChunks.join(' ') !== w.ex.en) err(`${les.id} "${w.en}": enChunks không ghép thành "${w.ex.en}".`);
    if (w.ex.viChunks.join(' ') !== w.ex.vi) err(`${les.id} "${w.en}": viChunks không ghép thành "${w.ex.vi}".`);
    const head = new Set([tokens(w.en)[0]]);
    if (!tokens(w.ex.en).some((t) => known(t, head, les.no)) && !(les.no >= NEW_FROM && w.ex.en.toLowerCase().includes(w.en.toLowerCase()))) err(`${les.id} "${w.en}": câu ví dụ không chứa từ này.`);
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

// 2. Ngữ pháp (ví dụ được dùng từ của cả khóa; từ g26 ví dụ lấy nguyên trong file Excel nên không xét phạm vi từ)
const last = C.lessons.length;
C.grammar.forEach((g) => {
  if (!g.examples || g.examples.length < 2) err(`${g.id}: cần ít nhất 2 ví dụ.`);
  if (g.lessonNo < NEW_FROM) g.examples.forEach((e) => checkScope(e.en, last, `${g.id} ví dụ`));
  else if (!g.title || !g.pattern || !g.explain || !g.tip || g.examples.some((e) => !e.en || !e.vi)) err(`${g.id}: thiếu công thức, giải thích, mẹo nhớ hoặc ví dụ.`);
});

// 2b. Câu luyện của sao 2 (easy) và sao 3 (mix, talk) – drills.js
// Cấu trúc gắn liền với từ của chính bài (It is + màu, on + thứ, a/an + nghề…): câu dễ được dùng luôn từ của bài.
// Các cấu trúc khác: 5 câu đầu của sao 2 chỉ dùng từ của các bài trước ("học ngữ pháp mới với từ đơn giản trước").
const OWN_WORDS = new Set([1, 4, 6, 7, 11, 12, 13, 14, 16, 18, 19]);
Object.keys(C.drills).filter((id) => !C.grammar.some((g) => g.id === id) && !C.lessons.some((l) => l.review && l.id === id)).forEach((id) => err(`drills.js: không có cấu trúc ${id}.`));
let drillCount = 0;
// Bài ôn (C1, C2) có mix và talk riêng, ghi theo mã bài; easy dùng lại của cấu trúc cũ
const maxLen = (no) => (no <= 85 ? 11 : no <= 115 ? 12 : 13), maxSay = (no) => (no <= 85 ? 10 : 12);
C.lessons.forEach((les) => {
  const n = les.no, g = { id: les.review ? les.id : les.grammarId, allow: (C.grammar.find((x) => x.id === les.grammarId) || { allow: [] }).allow };
  const D = les.review ? { easy: [], ...C.drills[les.id] } : C.drills[g.id];
  if (!D || !D.easy || !D.mix || !D.talk) { err(`${g.id}: thiếu câu luyện easy, mix hoặc talk (drills.js).`); return; }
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
    if (n >= NEW_FROM) style(en, vi, where);
    if (tokens(en).length > maxLen(n)) err(`${where}: câu dài quá ${maxLen(n)} từ — "${en}"`);
    return en;
  };
  if ((!les.review && D.easy.length < 8) || D.mix.length < 8) err(`${g.id}: cần ít nhất 8 câu easy và 8 câu mix (đang có ${D.easy.length} và ${D.mix.length}).`);
  D.easy.forEach((raw, i) => {
    const en = one(raw, `${g.id} easy ${i + 1}`);
    if (i >= 5 || !en || OWN_WORDS.has(n)) return;
    const early = allowedUpTo(n - 1);
    g.allow.concat(les.extra || [], D.more || []).forEach((t) => tokens(t).forEach((x) => early.add(x)));
    NEGATIVE.forEach(([no, list]) => { if (no === n) list.forEach((t) => early.add(t)); });
    const own = tokens(en).filter((t) => !known(t, early, n));
    if (own.length) err(`${g.id} easy ${i + 1}: 5 câu đầu chỉ dùng từ của các bài trước, câu này có: ${own.join(', ')} — "${en}"`);
  });
  D.mix.forEach((raw, i) => {
    const en = one(raw, `${g.id} mix ${i + 1}`);
    const has = les.words.filter((w) => [...lessonSet.get(w.en)].every((t) => tokens(en).some((x) => known(x, new Set([t]), n))));
    if (!has.length) err(`${g.id} mix ${i + 1}: câu phải có ít nhất một từ của bài — "${en}"`);
    has.forEach((w) => used.add(w.en));
  });
  if (used.size < 7) err(`${g.id}: các câu mix mới dùng ${used.size}/10 từ của bài, cần ít nhất 7.`);
  // Bài 25 trở đi luôn có câu viết tắt (Gen.shortShare): cần đủ câu viết tắt được để chọn
  if (n >= NEW_FROM) [['easy', 2], ['mix', 3]].forEach(([k, need]) => { const c = D[k].filter((x) => canShort(x[0].replace(/[[\]]/g, ''))).length; if (D[k].length && c < need) err(`${g.id} ${k}: mới có ${c} câu viết tắt được, cần ít nhất ${need}.`); });
  // Hội thoại của sao 3: máy nói trước, hai người nói xen kẽ, người học nói đúng 2 lượt
  const who = D.talk.map((x) => x[0]).join('');
  if (!/^(AB){2}A?$/.test(who)) err(`${g.id} talk: cần dạng A-B-A-B hoặc A-B-A-B-A, đang là ${who}.`);
  D.talk.forEach(([w, en, vi]) => {
    if (!en || !vi || !/[.?!]$/.test(en) || !/[.?!]$/.test(vi)) err(`${g.id} talk: câu thiếu nghĩa hoặc dấu cuối câu — "${en}"`);
    checkScope(en, n, `${g.id} talk`);
    if (n >= NEW_FROM) style(en, vi, `${g.id} talk`);
    if (w === 'B' && tokens(en).length > maxSay(n)) err(`${g.id} talk: câu người học nói dài quá ${maxSay(n)} từ — "${en}"`);
  });
  if (!D.talk.some((x) => x[0] === 'B' && les.words.some((w) => [...lessonSet.get(w.en)].every((t) => tokens(x[1]).some((y) => known(y, new Set([t]), n)))))) err(`${g.id} talk: câu người học nói phải có từ của bài.`);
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

// 5. Kho từ (bank.js): đủ từ, nghĩa, phiên âm, loại từ, trình độ; không trùng nhau và không trùng từ của các bài học
let bankCount = 0;
{
  const inBank = new Map(), order = C.phases.map((p) => p.id);
  Object.entries(C.bank).forEach(([level, text]) => {
    if (!order.includes(level)) err(`Kho từ: trình độ lạ "${level}".`);
    text.split('\n').forEach((row) => {
      const [en, vi, ipa, pos, ...more] = row.split('|'), key = (en || '').toLowerCase();
      bankCount++;
      if (!en || !vi || more.length || !/^\/.+\/$/.test(ipa || '') || !C.posNames[pos]) err(`Kho từ ${level}: dòng sai hoặc thiếu nghĩa, phiên âm, loại từ — "${row}"`);
      if (inBank.has(key)) err(`Kho từ: "${en}" bị lặp ở ${inBank.get(key)} và ${level}.`);
      if (seen.has(key)) err(`Từ "${en}" có cả ở ${seen.get(key)} và Kho từ ${level}.`);
      inBank.set(key, level);
    });
  });
  if (bankCount !== 3600) err(`Kho từ có ${bankCount} từ, cần đúng 3600.`);
  if (win.Core.BANK.length !== bankCount || win.Core.BANK.some((id, i) => id !== 'K' + String(i + 1).padStart(4, '0'))) err('Kho từ: mã K0001–K3600 không liền mạch.');
}

if (errors.length) {
  errors.forEach((m) => console.error('LỖI: ' + m));
  console.error(`\nKhông đạt: ${errors.length} lỗi.`);
  process.exit(1);
}
const words = C.lessons.reduce((n, l) => n + l.words.length, 0);
const byPhase = C.phases.filter((p) => !p.soon).map((p) => `${p.id}: ${C.lessons.filter((l) => l.phase === p.id).length} bài`).join(', ');
if (process.argv.includes('--warn')) warns.forEach((w) => console.warn('Đọc lại: ' + w));
// Hình vẽ (không chặn việc đóng gói: thiếu hình thì app tạm hiện emoji)
const load = (f) => new Function('window', readFileSync(join(dir, f), 'utf8'))(win);
load('pics.js'); load('art.js');
const list = (a) => a.slice(0, 30).join(', ') + (a.length > 30 ? '…' : '');
const img = join(dir, '..', '..', 'img');
const picKey = (e) => [...String(e)].map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== 'fe0f').join('-');
const noArt = C.lessons.flatMap((l) => l.words.map((w) => [w.en, win.Core.artSlug(w.en)])).filter(([, k]) => !win.ART.has(k) || !existsSync(join(img, 'art', k + '.webp'))).map(([en]) => en);
if (noArt.length) console.warn(`Chú ý: ${noArt.length} từ chưa có ảnh, chạy scripts/make-art.mjs (tạm hiện emoji): ${list(noArt)}`);
const noIcon = C.lessons.filter((l) => !win.PICS.has(picKey(l.icon)) || !existsSync(join(img, 'pic', picKey(l.icon) + '.webp'))).map((l) => l.id + ' ' + l.icon);
if (noIcon.length) console.warn(`Chú ý: ${noIcon.length} bài chưa có hình biểu tượng, chạy scripts/make-pics.mjs: ${list(noIcon)}`);
console.log(`Nội dung hợp lệ: ${C.lessons.length} bài (${byPhase}), ${words} từ, ${C.grammar.length} ngữ pháp, ${C.lessons.filter((l) => l.reading).length} bài đọc, ${C.talks.length} hội thoại nhập vai, ${drillCount} câu luyện ngữ pháp, ${bankCount} từ trong kho.`);
