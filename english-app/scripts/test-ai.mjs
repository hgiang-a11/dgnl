// Kiểm thử phần đọc bài AI trả về (www/js/ai.js): kiểm tra dữ liệu, biến [[từ]] thành ô trống.
// Không gọi mạng, không cần khóa API. Chạy: npm test
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const js = join(dirname(fileURLToPath(import.meta.url)), '..', 'www', 'js');
const FILES = ['content/a0.js', 'content/a1.js', 'content/readings.js', 'content/talks.js', 'content/pos.js', 'content/drills.js', 'content/course.js',
  'core.js', 'gen.js', 'exercises.js', 'ui.js', 'flows.js', 'ai.js'];
const store = new Map();
const localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const window = { localStorage, matchMedia: () => ({ matches: false }) };
const navigator = {};
const ctx = vm.createContext({ window, localStorage, console, setTimeout, clearTimeout, navigator, TextEncoder });
for (const f of FILES) vm.runInContext(readFileSync(join(js, f), 'utf8'), ctx, { filename: f });
const { Core, AI, Gen } = window;
// Học 5 bài đầu
Core.C.lessons.slice(0, 5).forEach((l) => l.words.forEach((_, i) => { Core.S.words['L' + l.no + '-' + (i + 1)] = { level: 4, due: 0, ok: 0, bad: 0 }; }));

let failed = 0, passed = 0;
function check(name, cond, info) {
  if (cond) { passed++; return; }
  failed++;
  console.error('  ✗ ' + name + (info ? '  → ' + info : ''));
}
const id = (en) => [...Core.INDEX.values()].find((w) => w.en === en).id;
const throws = (f) => { try { f(); return false; } catch (e) { return true; } };

console.log('Bài đọc AI → ô trống:');
{
  const data = AI.clean('reading', { title: 'At the market', sentences: [
    'Lan goes to the market with her [[mother]].',
    'They buy [[apples]] and [[bread]].',
    'She likes the [[red,]] sweet apples.',
    'It is [[purple-ish]] and nice.',
    'They drink water at home.',
    '   ',
  ] });
  check('bài đọc: câu là chuỗi, bỏ câu rỗng, nghĩa để trống chờ người học chạm', data.sentences.length === 5 && data.sentences.every((x) => typeof x.en === 'string' && x.vi === '') && !('title_vi' in data));
  const items = AI.clozeItems(data, [id('mother'), id('apple'), id('bread'), id('red'), id('water')]);
  const boxes = items.filter((x) => !x.plain);
  check('có 5 ô (4 từ đánh dấu + 1 từ AI quên đánh dấu)', boxes.length === 5, boxes.map((b) => b.answer).join(','));
  check('dạng số nhiều apples → từ apple', boxes.some((b) => b.answer === 'apples' && b.wordId === id('apple')));
  check('ô hiện nghĩa tiếng Việt', boxes.find((b) => b.wordId === id('mother')).vi === Core.getWord(id('mother')).vi);
  check('chấp nhận cả từ gốc', boxes.find((b) => b.answer === 'apples').accept.includes('apple'));
  const two = items.filter((x) => x.wordId === id('apple') || x.wordId === id('bread'));
  check('2 ô trong một câu: ô đầu nối liền ô sau', two[0].join === true && two[0].after === '' && two[1].before === ' and ' && two[1].after === '.');
  const red = items.find((x) => x.wordId === id('red'));
  check('dấu phẩy trong [[red,]] được đưa ra ngoài ô', red.answer === 'red' && red.after.startsWith(', sweet'), JSON.stringify(red));
  check('từ không có trong từ điển giữ nguyên chữ', items.some((x) => x.plain && x.plain.includes('purple-ish')));
  check('AI quên đánh dấu "water" → app tự tìm', boxes.some((b) => b.wordId === id('water') && b.answer === 'water'));
  check('không còn dấu [[ ]] trong bài', !JSON.stringify(items).includes('[['));
}
console.log('Kiểm tra dữ liệu AI trả về:');
{
  check('bài đọc thiếu tiêu đề bị từ chối', throws(() => AI.clean('reading', { sentences: ['a', 'c'] })));
  check('bài đọc 1 câu bị từ chối', throws(() => AI.clean('reading', { title: 't', sentences: ['a'] })));
  const t = AI.clean('talk', { title: 't', lines: [{ role: 'Q', en: 'Hi?' }, { role: 'A', en: 'Hello.' }, { role: 'Z', en: 'Odd' }, { role: 'A', en: '' }] });
  check('hội thoại: bỏ dòng rỗng, vai lạ coi là máy hỏi', t.lines.length === 3 && t.lines[2].role === 'Q');
  check('hội thoại: mỗi dòng có vi rỗng (dịch khi chạm)', t.lines.every((l) => l.vi === ''));
  check('hội thoại không có câu của người học bị từ chối', throws(() => AI.clean('talk', { title: 't', lines: [{ role: 'Q', en: 'Hi?' }, { role: 'Q', en: 'Yo?' }] })));
  const L = { title: 't', lines: [{ who: 'F', en: 'Hi.' }, { who: 'M', en: 'Hello.' }], questions: [
    { q: 'Q1', options: ['a', 'b', 'c', 'd'], answer: 1 }, { q: 'Q2', options: ['a', 'b', 'c', 'd'], answer: 3 },
    { q: 'Q3', options: ['a', 'a', 'c', 'd'], answer: 0 }, { q: 'Q4', options: ['a', 'b', 'c'], answer: 0 }, { q: 'Q5', options: ['a', 'b', 'c', 'd'], answer: 7 }, { q: 'Q6', options: ['w', 'x', 'y', 'z'], answer: 0 }] };
  const l = AI.clean('listen', L);
  check('bài nghe: bỏ câu hỏi trùng lựa chọn, thiếu lựa chọn, sai đáp án', l.questions.length === 3 && l.questions.map((q) => q.q).join() === 'Q1,Q2,Q6');
  check('bài nghe ít hơn 3 câu hỏi bị từ chối', throws(() => AI.clean('listen', Object.assign({}, L, { questions: L.questions.slice(0, 2) }))));
  check('bài nghe: dòng thoại có vi rỗng', l.lines.every((x) => x.vi === ''));
}
console.log('Bớt token: khuôn trả lời, mức trần, lời nhắc:');
{
  const keys = (o, out = []) => { if (o && typeof o === 'object') Object.entries(o).forEach(([k, v]) => { if (k === 'properties') out.push(...Object.keys(v)); keys(v, out); }); return out; };
  ['reading', 'talk', 'listen'].forEach((m) => {
    const ks = keys(AI.MODES[m].schema);
    check(m + ': khuôn trả lời không còn vi / title_vi', !ks.includes('vi') && !ks.includes('title_vi'), ks.join(','));
    check(m + ': không còn mức trần cố định', !('tokens' in AI.MODES[m]));
  });
  check('bài đọc: câu là mảng chuỗi', AI.MODES.reading.schema.properties.sentences.items.type === 'string');
  const want = { reading: { A0: 2000, A1: 2000, A2: 2000, B1: 3000, B2: 3000, C1: 4000, C2: 4000 }, talk: { A0: 2400, C2: 2400 }, listen: { A0: 4000, C2: 4000 } };
  Object.entries(want).forEach(([m, lv]) => Object.entries(lv).forEach(([l, n]) => check('mức trần ' + m + ' ' + l + ' = ' + n, AI.tokensFor(m, l) === n, String(AI.tokensFor(m, l)))));
  const W = [Core.getWord(id('apple')), Core.getWord(id('mother'))];
  const pr = Object.fromEntries(['reading', 'talk', 'listen'].map((m) => [m, AI.MODES[m].prompt(W, 'A1')]));
  Object.entries(pr).forEach(([m, p]) => {
    check(m + ': lời nhắc không đòi bản dịch tiếng Việt', !/Vietnamese/i.test(p));
    check(m + ': lời nhắc bắt dùng đúng dạng từ', /exactly as given \(do not change the form/.test(p) && !/any form/.test(p));
    check(m + ': vẫn kèm nghĩa tiếng Việt của từ trong danh sách', p.includes('apple (' + W[0].vi + ')'));
    check(m + ': từ khác không vượt trình độ', /at or below level A1/.test(p));
  });
  // Trình độ càng cao càng nhiều từ viết tắt: mỗi trình độ một lời dặn, có trong lời nhắc của cả 3 dạng bài
  const abbr = AI.CEFR_LIST.map((l) => AI.CEFR[l].abbr);
  check('mỗi trình độ có lời dặn riêng về từ viết tắt', abbr.every(Boolean) && new Set(abbr).size === 7 && /full forms/.test(abbr[0]) && /full range/.test(abbr[6]), abbr.join(' | '));
  AI.CEFR_LIST.forEach((l) => ['reading', 'talk', 'listen'].forEach((m) => check(m + ' ' + l + ': có lời dặn về từ viết tắt', AI.MODES[m].prompt(W, l).includes('Contractions: ' + AI.CEFR[l].abbr))));
  check('bài đọc: ví dụ [[apple]], không đổi dạng số nhiều/thì', pr.reading.includes('e.g. [[apple]]') && pr.reading.includes('(do not change the form: no plural, no tense change)'));
  check('hội thoại: từ mục tiêu CHỈ ở lời người học', pr.talk.includes("ONLY in A lines (the learner's lines), never in Q lines") && !/mostly in A lines/.test(pr.talk));
  check('bài nghe: 5 câu hỏi, đáp án 0-3', pr.listen.includes('exactly 5 multiple-choice') && pr.listen.includes("'answer' is the index (0-3)"));
}
console.log('Dịch khi chạm vào câu:');
await (async () => {
  const item = { id: 'aitest', mode: 'reading', level: 'A1', words: [], data: AI.clean('reading', { title: 'T', sentences: ['I like [[apples]].', 'It is red.'] }) };
  item.data.sentences[0].vi = 'Tôi thích táo.';
  const v = await AI.translateLine(item, 'I like apples.');
  check('câu đã dịch rồi thì lấy lại, không gọi AI', v === 'Tôi thích táo.');
  navigator.onLine = false;
  let msg = '';
  try { await AI.translateLine(item, 'It is red.'); } catch (e) { msg = e.viMsg; }
  navigator.onLine = undefined;
  check('mất mạng: báo "Cần internet để xem nghĩa"', msg === 'Cần internet để xem nghĩa', msg);
  check('mất mạng: không ghi gì vào bài', item.data.sentences[1].vi === '');
})();
console.log('Câu ôn ngữ pháp:');
{
  let total = 0, bad = 0;
  Core.C.grammar.forEach((g) => {
    const ss = Gen.grammarSentences(g);
    let fill = 0;
    ss.forEach((x) => {
      const ex = window.Ex.make.gFillVi(g, x, Core.lessonWords(g.lessonNo));
      if (!ex) return;
      fill++; total++;
      const labels = ex.options.map((o) => o.label.toLowerCase());
      if (ex.options.length !== 4 || new Set(labels).size !== 4 || !ex.options.some((o) => o.id === ex.correctId) || !ex.big.includes('_____')) bad++;
    });
    check(g.id + ': đủ 10 câu chọn từ', fill >= 10, String(fill));
    check(g.id + ': đủ câu xếp từ và gõ câu', ss.filter((x) => window.Ex.make.gBuild(g, x)).length >= 10);
  });
  check('mọi câu chọn từ có đúng 4 lựa chọn khác nhau và có đáp án', bad === 0, bad + '/' + total);
}

if (failed) { console.error(failed + ' kiểm thử KHÔNG đạt (' + passed + ' đạt).'); process.exit(1); }
console.log('Tất cả ' + passed + ' kiểm thử đều đạt.');
