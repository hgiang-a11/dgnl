// Kiểm thử phần đọc bài AI trả về (www/js/ai.js): kiểm tra dữ liệu, biến [[từ]] thành ô trống.
// Không gọi mạng, không cần khóa API. Chạy: npm test
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const js = join(dirname(fileURLToPath(import.meta.url)), '..', 'www', 'js');
const FILES = ['content/a0.js', 'content/a1.js', 'content/readings.js', 'content/talks.js', 'content/pos.js', 'content/stories.js', 'content/course.js',
  'core.js', 'gen.js', 'exercises.js', 'ui.js', 'flows.js', 'ai.js'];
const store = new Map();
const localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const window = { localStorage, matchMedia: () => ({ matches: false }) };
const ctx = vm.createContext({ window, localStorage, console, setTimeout, clearTimeout, navigator: {}, TextEncoder });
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
  const data = AI.clean('reading', { title: 'At the market', title_vi: 'Ở chợ', sentences: [
    { en: 'Lan goes to the market with her [[mother]].', vi: 'a' },
    { en: 'They buy [[apples]] and [[bread]].', vi: 'b' },
    { en: 'She likes the [[red,]] sweet apples.', vi: 'c' },
    { en: 'It is [[purple-ish]] and nice.', vi: 'd' },
    { en: 'They drink water at home.', vi: 'e' },
  ] });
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
  check('bài đọc thiếu tiêu đề bị từ chối', throws(() => AI.clean('reading', { sentences: [{ en: 'a', vi: 'b' }, { en: 'c', vi: 'd' }] })));
  check('bài đọc 1 câu bị từ chối', throws(() => AI.clean('reading', { title: 't', sentences: [{ en: 'a', vi: 'b' }] })));
  const t = AI.clean('talk', { title: 't', lines: [{ role: 'Q', en: 'Hi?', vi: 'x' }, { role: 'A', en: 'Hello.', vi: 'y' }, { role: 'Z', en: 'Odd', vi: 'z' }, { role: 'A', en: '', vi: '' }] });
  check('hội thoại: bỏ dòng rỗng, vai lạ coi là máy hỏi', t.lines.length === 3 && t.lines[2].role === 'Q');
  check('hội thoại không có câu của người học bị từ chối', throws(() => AI.clean('talk', { title: 't', lines: [{ role: 'Q', en: 'Hi?', vi: '' }, { role: 'Q', en: 'Yo?', vi: '' }] })));
  const L = { title: 't', lines: [{ who: 'F', en: 'Hi.', vi: '' }, { who: 'M', en: 'Hello.', vi: '' }], questions: [
    { q: 'Q1', options: ['a', 'b', 'c', 'd'], answer: 1 }, { q: 'Q2', options: ['a', 'b', 'c', 'd'], answer: 3 },
    { q: 'Q3', options: ['a', 'a', 'c', 'd'], answer: 0 }, { q: 'Q4', options: ['a', 'b', 'c'], answer: 0 }, { q: 'Q5', options: ['a', 'b', 'c', 'd'], answer: 7 }, { q: 'Q6', options: ['w', 'x', 'y', 'z'], answer: 0 }] };
  const l = AI.clean('listen', L);
  check('bài nghe: bỏ câu hỏi trùng lựa chọn, thiếu lựa chọn, sai đáp án', l.questions.length === 3 && l.questions.map((q) => q.q).join() === 'Q1,Q2,Q6');
  check('bài nghe ít hơn 3 câu hỏi bị từ chối', throws(() => AI.clean('listen', Object.assign({}, L, { questions: L.questions.slice(0, 2) }))));
}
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
