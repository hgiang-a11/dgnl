// Kiểm thử Bài tập kiểm tra (www/js/exam.js): chọn từ, kiểm tra đề AI trả về, tách câu, chấm điểm, lịch sử,
// gọi AI đúng số lần (AI giả, không gọi mạng, không cần khóa API thật). Chạy: npm test
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const js = join(dirname(fileURLToPath(import.meta.url)), '..', 'www', 'js');
const FILES = ['content/a0.js', 'content/a1.js', 'content/readings.js', 'content/talks.js', 'content/pos.js', 'content/drills.js', 'content/course.js',
  'core.js', 'gen.js', 'exercises.js', 'ui.js', 'flows.js', 'ai.js', 'exam.js'];
const store = new Map();
const localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const window = { localStorage, matchMedia: () => ({ matches: false }) };
const navigator = {};
const ctx = vm.createContext({ window, localStorage, console, setTimeout, clearTimeout, navigator, TextEncoder });
for (const f of FILES) vm.runInContext(readFileSync(join(js, f), 'utf8'), ctx, { filename: f });
const { Core, AI, Exam } = window;

let failed = 0, passed = 0;
function check(name, cond, info) {
  if (cond) { passed++; return; }
  failed++;
  console.error('  ✗ ' + name + (info ? '  → ' + info : ''));
}
const throws = (f) => { try { f(); return false; } catch (e) { return true; } };
const W = (...ens) => ens.map((en) => [...Core.INDEX.values()].find((w) => w.en === en));
const setLevels = (map) => { Object.keys(Core.S.words).forEach((k) => delete Core.S.words[k]); Object.entries(map).forEach(([id, level]) => { Core.S.words[id] = { level, due: 0, ok: 0, bad: 0 }; }); };
const lessonIds = (no) => Core.C.lessons.find((l) => l.no === no).words.map((_, i) => 'L' + no + '-' + (i + 1));

console.log('Chọn từ (app chọn, không phải AI):');
{
  const P = Exam.planCounts;
  const eq = (a, b) => [2, 3, 4, 5].every((L) => a[L] === b[L]);
  check('đủ từ: mỗi cấp 5 từ', eq(P({ 2: 9, 3: 9, 4: 9, 5: 9 }, 5), { 2: 5, 3: 5, 4: 5, 5: 5 }));
  check('cấp thiếu mượn cấp cao hơn kế bên trước', eq(P({ 2: 2, 3: 9, 4: 9, 5: 9 }, 5), { 2: 2, 3: 8, 4: 5, 5: 5 }), JSON.stringify(P({ 2: 2, 3: 9, 4: 9, 5: 9 }, 5)));
  check('cấp cao nhất thiếu thì mượn cấp thấp hơn kế bên', eq(P({ 2: 9, 3: 9, 4: 9, 5: 1 }, 5), { 2: 5, 3: 5, 4: 9, 5: 1 }), JSON.stringify(P({ 2: 9, 3: 9, 4: 9, 5: 1 }, 5)));
  check('kế bên không có thì mượn xa hơn', eq(P({ 2: 0, 3: 0, 4: 0, 5: 20 }, 5), { 2: 0, 3: 0, 4: 0, 5: 20 }));
  check('tổng không đủ: lấy hết số có', eq(P({ 2: 3, 3: 1, 4: 0, 5: 2 }, 5), { 2: 3, 3: 1, 4: 0, 5: 2 }));
  check('bài một kỹ năng: mỗi cấp 2 từ', eq(P({ 2: 9, 3: 9, 4: 9, 5: 9 }, 2), { 2: 2, 3: 2, 4: 2, 5: 2 }));
  check('dòng số từ "20 từ: mỗi cấp 5 từ"', Exam.wordsLine({ 2: 5, 3: 5, 4: 5, 5: 5 }, 5) === '20 từ: mỗi cấp 5 từ');
  check('dòng số từ khi lệch cấp', Exam.wordsLine({ 2: 2, 3: 8, 4: 5, 5: 5 }, 5) === '20 từ: Đã học 2 · Đã ôn 8 · Đã thuộc 5 · Thông thạo 5', Exam.wordsLine({ 2: 2, 3: 8, 4: 5, 5: 5 }, 5));

  // Cấp 1 (Từ mới) không được chọn
  const map = {};
  lessonIds(1).forEach((id) => { map[id] = 1; });
  lessonIds(2).forEach((id) => { map[id] = 2; });
  lessonIds(3).forEach((id) => { map[id] = 3; });
  lessonIds(4).forEach((id) => { map[id] = 4; });
  lessonIds(6).forEach((id) => { map[id] = 5; });
  setLevels(map);
  const p = Exam.pickWords(5);
  check('20 từ, không trùng', p.ids.length === 20 && new Set(p.ids).size === 20);
  check('không lấy từ cấp 1 (Từ mới)', p.ids.every((id) => Core.levelOf(id) >= 2));
  check('mỗi cấp 5 từ', [2, 3, 4, 5].every((L) => p.ids.filter((id) => Core.levelOf(id) === L).length === 5));
  const sp = Exam.splitSkills(p.ids);
  check('chia 4 phần × 5 từ', ['l', 'r', 's', 'w'].every((k) => sp[k].length === 5) && new Set([...sp.l, ...sp.r, ...sp.s, ...sp.w]).size === 20);
  check('mỗi phần có đủ 4 cấp', ['l', 'r', 's', 'w'].every((k) => new Set(sp[k].map(Core.levelOf)).size === 4), JSON.stringify(Object.fromEntries(['l', 'r', 's', 'w'].map((k) => [k, sp[k].map(Core.levelOf)]))));
  const one = Exam.pickWords(2);
  check('bài một kỹ năng: 8 từ, mỗi cấp 2', one.ids.length === 8 && [2, 3, 4, 5].every((L) => one.ids.filter((id) => Core.levelOf(id) === L).length === 2));
  const few = {};
  lessonIds(1).slice(0, 7).forEach((id) => { few[id] = 3; });
  lessonIds(2).forEach((id) => { few[id] = 1; });
  setLevels(few);
  const g = Exam.levelGroups();
  check('chỉ có 7 từ cấp 2 trở lên → dưới 8 từ (khóa nút Bắt đầu)', [2, 3, 4, 5].reduce((n, L) => n + g[L].length, 0) === 7);
}

console.log('Lời nhắc và khuôn trả lời của AI:');
{
  const words = { l: W('hello', 'friend'), r: W('mother', 'family'), s: W('red', 'water'), w: W('table', 'phone') };
  const pr = Exam.examPrompt(['l', 'r', 's', 'w'], 'B1', words);
  check('có đủ 4 phần', ['LISTEN part', 'READ part', 'SPEAK part', 'WRITE part'].every((t) => pr.includes(t)));
  check('đúng trình độ', pr.includes('CEFR level B1') && pr.includes('at or below level B1'));
  check('chủ đề kiểu TOEIC', /meetings, emails, appointments, orders, notices, business travel/.test(pr));
  check('dùng đúng dạng từ', pr.includes('exactly as given'));
  check('mỗi phần chỉ dùng từ của phần đó', pr.includes('Each part uses ONLY its own target words'));
  check('Nghe: hội thoại 8-10 dòng, 3 câu hỏi, 4 đáp án', pr.includes('8-10 lines') && pr.includes('exactly 3 multiple-choice') && pr.includes('index (0-3)'));
  check('Đọc: chỗ trống [[ ]], 3 đáp án sai, chỉ 1 đáp án đúng', pr.includes('e.g. [[order]]') && pr.includes('3 wrong options') && pr.includes('no wrong option may also be correct'));
  check('Nói: 2 đoạn 30-45 từ', pr.includes('exactly 2 short texts') && pr.includes('30-45 words'));
  check('Viết: helper, scene, model', pr.includes('"helper"') && pr.includes('"scene"') && pr.includes('"model"'));
  check('kèm nghĩa tiếng Việt của từ để AI hiểu đúng nghĩa', pr.includes('mother (' + words.r[0].vi + ')'));
  check('không đòi AI viết tiếng Việt', !/write.*Vietnamese|in Vietnamese/i.test(pr));
  const one = Exam.examPrompt(['r'], 'A2', words);
  check('bài một kỹ năng: chỉ có phần đó', one.includes('READ part') && !one.includes('LISTEN part') && !one.includes('ONLY its own'));
  const keys = (o, out = []) => { if (o && typeof o === 'object') Object.entries(o).forEach(([k, v]) => { if (k === 'properties') out.push(...Object.keys(v)); keys(v, out); }); return out; };
  const sc = Exam.schemaFor(['l', 'r', 's', 'w']);
  check('khuôn trả lời: listen, read, speak, write', JSON.stringify(Object.keys(sc.properties)) === '["listen","read","speak","write"]');
  check('khuôn trả lời không có tiếng Việt (vi)', !keys(sc).some((k) => /vi/.test(k)), keys(sc).join(','));
  check('khuôn bài lẻ chỉ có phần đó', JSON.stringify(Object.keys(Exam.schemaFor(['w']).properties)) === '["write"]');
  check('mức trần token: tổng hợp 8000, Nghe 5000, Đọc 3500, Nói 2500, Viết 3500', JSON.stringify(Exam.CAPS) === JSON.stringify({ all: 8000, l: 5000, r: 3500, s: 2500, w: 3500 }));
}

console.log('Kiểm tra đề AI trả về:');
{
  const LW = W('hello', 'friend');
  const L = { title: 'At the office', lines: [{ who: 'M', en: 'Hello, Anna.' }, { who: 'F', en: 'Hi, Tom. Is your friend here?' }, { who: 'M', en: 'Yes, he is in the meeting room.' }, { who: 'F', en: 'Great, let us start.' }],
    questions: [{ q: 'Where is the friend?', options: ['In the meeting room', 'At home', 'In the car', 'At the bank'], answer: 0 },
      { q: 'Who speaks first?', options: ['Anna', 'Tom', 'A guest', 'A boss'], answer: 1 },
      { q: 'What will they do?', options: ['Go home', 'Eat lunch', 'Start', 'Sleep'], answer: 2 },
      { q: 'Extra?', options: ['a', 'b', 'c', 'd'], answer: 3 }] };
  const l = Exam.checkListen(L, LW);
  check('Nghe: đúng 3 câu hỏi', l.questions.length === 3);
  check('Nghe: giữ chỉ số đáp án của AI', l.questions[2].options[l.questions[2].answer] === 'Start');
  check('Nghe: thiếu từ đích bị từ chối', throws(() => Exam.checkListen(L, W('hello', 'family'))));
  check('Nghe: câu hỏi trùng đáp án bị loại → thiếu câu hỏi bị từ chối', throws(() => Exam.checkListen(Object.assign({}, L, { questions: [L.questions[0], L.questions[1], { q: 'x', options: ['a', 'a', 'b', 'c'], answer: 0 }] }), LW)));
  check('Nghe: hội thoại quá ngắn bị từ chối', throws(() => Exam.checkListen(Object.assign({}, L, { lines: L.lines.slice(0, 2) }), W('hello'))));

  const RW = W('mother', 'family', 'apple');
  const R = [
    { s: 'My [[mother]] works in the sales office.', wrong: ['motherly', 'mothered', 'mothering'] },
    { s: 'The company is like a big [[family.]]', wrong: ['famous', 'familiar', 'families'] },
    { s: 'She ordered two boxes of [[apples]] for the party.', wrong: ['oranges', 'apply', 'applied'] },
  ];
  const r = Exam.checkRead(R, RW);
  check('Đọc: mỗi từ một câu, đúng thứ tự từ đã giao', r.length === 3 && r.map((x) => x.wordId).join() === RW.map((w) => w.id).join());
  check('Đọc: dấu chấm trong [[family.]] đưa ra ngoài chỗ trống', r[1].answer === 'family' && r[1].after === '.', JSON.stringify(r[1]));
  check('Đọc: chấp nhận dạng AI viết (apples)', r[2].answer === 'apples');
  check('Đọc: có câu đầy đủ để xem lại', r[0].sentence === 'My mother works in the sales office.');
  check('Đọc: thiếu từ đích bị từ chối', throws(() => Exam.checkRead(R.slice(0, 2), RW)));
  check('Đọc: đáp án trùng nhau bị từ chối', throws(() => Exam.checkRead([R[0], R[1], { s: 'I like [[apple]] juice.', wrong: ['Apple', 'pear', 'plum'] }], RW)));
  check('Đọc: 2 chỗ trống trong 1 câu bị từ chối', throws(() => Exam.checkRead([R[0], R[1], { s: 'An [[apple]] and an [[apple]].', wrong: ['a', 'b', 'c'] }], RW)));
  check('Đọc: thiếu đáp án sai bị từ chối', throws(() => Exam.checkRead([R[0], R[1], { s: 'An [[apple]].', wrong: ['pear', 'plum'] }], RW)));

  const SW = W('red', 'water');
  const S = ['Attention, please. The red bus to the airport leaves in ten minutes from gate four. Please have your ticket ready.',
    'Hello, this is Mia from the front desk. Free water is now on the second floor near the meeting rooms. Thank you.'];
  check('Nói: 2 đoạn đủ từ', Exam.checkSpeak(S, SW).length === 2);
  check('Nói: thiếu từ bị từ chối', throws(() => Exam.checkSpeak(S, W('red', 'milk'))));
  check('Nói: chỉ 1 đoạn bị từ chối', throws(() => Exam.checkSpeak([S[0]], W('red'))));

  const WW = W('table', 'phone');
  const Wd = [{ helper: 'because', scene: 'Your boss calls you late at night.', model: 'I answered the phone because my boss needed help.' },
    { helper: 'after', scene: 'You prepare a room for a meeting.', model: 'After lunch, I cleaned the table in the meeting room.' }];
  const w = Exam.checkWrite(Wd, WW);
  check('Viết: ghép đúng mục với từ dù AI đổi thứ tự', w[0].wordId === WW[0].id && w[0].helper === 'after' && w[1].wordId === WW[1].id && w[1].helper === 'because');
  check('Viết: câu mẫu thiếu từ phụ bị từ chối', throws(() => Exam.checkWrite([Wd[0], { helper: 'always', scene: 'x', model: 'The table is clean.' }], WW)));
  check('Viết: câu mẫu thiếu từ đã học bị từ chối', throws(() => Exam.checkWrite([Wd[0], { helper: 'after', scene: 'x', model: 'After lunch I slept.' }], WW)));
}

console.log('Tách câu phần Nói:');
{
  const s = Exam.sentencesOf('Hello! This is Anna from Sun Travel. Your flight leaves at 9 a.m. on Monday. Please call Mr. Lee back.');
  check('không tách ở a.m. / Mr., câu quá ngắn gộp vào câu bên cạnh', JSON.stringify(s) === JSON.stringify(['Hello! This is Anna from Sun Travel.', 'Your flight leaves at 9 a.m. on Monday.', 'Please call Mr. Lee back.']), JSON.stringify(s));
  const d = Exam.sentencesOf('The price is 3.5 dollars. Thank you very much.');
  check('không tách ở số thập phân', JSON.stringify(d) === JSON.stringify(['The price is 3.5 dollars.', 'Thank you very much.']), JSON.stringify(d));
}

console.log('Chấm phần Viết (app chấm, không chấm ngữ pháp):');
{
  const [mother] = W('mother');
  const g = (t) => Exam.gradeWrite(t, mother, 'because');
  check('đủ 4 tiêu chí = 100', g('I visit my mother because she is sick.').score === 100);
  check('không viết hoa, không dấu chấm câu: mất 20', g('i visit my mother because she is sick').score === 80);
  check('dạng khác của từ vẫn tính (mothers)', g('Our mothers smile because we work hard.').usedWord);
  check('thiếu từ phụ: mất 25', g('I visit my mother every day.').score === 75);
  check('thiếu từ đã học: mất 40', g('I stay home because it rains.').score === 60);
  check('quá ngắn (dưới 5 từ): mất 15', g('Mother because.').score === 85);
  check('quá dài (trên 25 từ): mất 15', g('I ' + 'really '.repeat(24) + 'love my mother because she is kind.').score === 85);
  check('câu trống = 0', g('').score === 0 && g('   ').score === 0);
  // Từ phụ nằm trong từ viết tắt vẫn được tính, có hay không có dấu '
  const h = (t, helper) => Exam.gradeWrite(t, mother, helper);
  check('"I\'ll" / "she\'ll" có từ phụ "will"', h("I'll visit my mother every day.", 'will').usedHelper && h("My mother said she'll come here.", 'will').usedHelper);
  check('"dont" / "isn\'t" có từ phụ "not"', h('I dont see my mother every day.', 'not').usedHelper && h("My mother isn't at home today.", 'not').usedHelper);
  check('không có từ phụ thì vẫn không được tính', !h('I visit my mother every day.', 'will').usedHelper && !h('I ill see my mother every day.', 'will').usedHelper);
  check('dấu chấm hỏi / chấm than cũng được', g('Is your mother here because of me?').form && g('My mother came because I called!').form);
}

console.log('Tính điểm:');
{
  const X = { order: ['l', 'r', 's', 'w'], skipped: {}, data: { l: { questions: [{}, {}, {}] }, r: [{}, {}, {}, {}, {}], w: [{}, {}] }, sents: ['a', 'b', 'c', 'd'],
    res: { l: [{ ok: true }, { ok: false }, { ok: true }], r: [{ ok: true }, { ok: true }, undefined, { ok: false }, { ok: true }], s: [{ pct: 100 }, { pct: 50 }, undefined, { pct: 70 }], w: [{ score: 100 }, { score: 40 }] } };
  const sc = Exam.scoreExam(X);
  check('Nghe = % câu đúng (2/3 = 67)', sc.scores.l === 67);
  check('Đọc: câu chưa làm tính sai (3/5 = 60)', sc.scores.r === 60);
  check('Nói = trung bình % từ đúng, câu chưa đọc = 0 (55)', sc.scores.s === 55);
  check('Viết = trung bình điểm câu (70)', sc.scores.w === 70);
  check('Tổng = trung bình các phần (63)', sc.total === 63, String(sc.total));
  X.skipped.s = true;
  const sk = Exam.scoreExam(X);
  check('bỏ qua phần Nói: không tính vào tổng (66)', sk.scores.s === null && sk.total === 66 && !sk.done.includes('s'), JSON.stringify(sk));
  const Y = { order: ['r'], skipped: {}, data: { r: [{}, {}] }, sents: [], res: { l: [], r: [], s: [], w: [] } };
  check('hết giờ trước khi làm câu nào: 0 điểm', Exam.scoreExam(Y).total === 0 && Exam.scoreExam(Y).done.length === 1);
}

console.log('Lịch sử 20 lần gần nhất:');
{
  for (let i = 0; i < 25; i++) Exam.saveHistory({ at: i, type: i % 2 ? 'all' : 'r', level: 'A1', min: 10, used: 60, scores: i % 2 ? { l: i, r: i, s: null, w: i } : { r: i }, total: i });
  const h = Exam.loadHistory();
  check('chỉ giữ 20 lần', h.length === 20 && h[0].at === 5 && h[19].at === 24);
  check('lưu đúng chỗ (hta-test-history)', Exam.HIST === 'hta-test-history' && store.has('hta-test-history'));
  check('điểm gần nhất của bài tổng hợp = điểm tổng', Exam.latestScore('all') === 23);
  check('điểm gần nhất của Đọc lấy cả bài lẻ', Exam.latestScore('r') === 24);
  check('điểm gần nhất của Nói bỏ qua lần bị bỏ qua', Exam.latestScore('s') === null);
  check('đồng hồ mm:ss', Exam.mmss(20 * 60000) === '20:00' && Exam.mmss(59001) === '01:00' && Exam.mmss(9500) === '00:10' && Exam.mmss(-5) === '00:00');
}

console.log('Gọi AI đúng số lần (AI giả):');
await (async () => {
  // Đọc danh sách từ của từng phần trong lời nhắc rồi viết đề hợp lệ
  const wordsIn = (prompt, part) => { const m = prompt.match(new RegExp(part + ' part[^\\n]*Target words: ([^\\n]+)\\.\\n')); return m ? m[1].split('; ').map((x) => x.replace(/ \(.*$/, '')) : []; };
  const good = {
    listen: (ws) => ({ title: 'Office talk', lines: [{ who: 'M', en: 'Good day.' }].concat(ws.map((w, i) => ({ who: i % 2 ? 'M' : 'F', en: 'We talked about ' + w + ' today.' })), [{ who: 'F', en: 'See you later.' }, { who: 'M', en: 'Bye now.' }]),
      questions: [0, 1, 2].map((i) => ({ q: 'Question ' + i + '?', options: ['one', 'two', 'three', 'four'], answer: i })) }),
    read: (ws) => ws.map((w) => ({ s: 'We need the [[' + w + ']] for the meeting.', wrong: ['zzz', 'yyy', 'xxx'] })),
    speak: (ws) => ['Attention please. ' + ws.slice(0, 1).map((w) => 'Today we talk about ' + w + '.').join(' ') + ' The office opens at nine and closes at five every day.',
      'Hello, this is the front desk. ' + ws.slice(1).map((w) => 'Please bring ' + w + '.').join(' ') + ' Thank you and have a nice day at work.'],
    write: (ws) => ws.map((w) => ({ helper: 'because', scene: 'At the office.', model: 'I need the ' + w + ' because it is useful.' })),
  };
  const PART = { listen: 'LISTEN', read: 'READ', speak: 'SPEAK', write: 'WRITE' };
  let breakRead = 0; // số lần còn trả phần Đọc sai
  const calls = [];
  window.Anthropic = class {
    constructor(o) { this.o = o; this.messages = { create: async (body) => {
      calls.push({ body, timeout: o.timeout });
      const text = body.messages[0].content;
      const out = {};
      Object.keys(body.output_config.format.schema.properties).forEach((k) => { out[k] = good[k](wordsIn(text, PART[k])); });
      if (out.read && breakRead > 0) { breakRead--; out.read = out.read.slice(1); } // thiếu 1 từ
      return { content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: JSON.stringify(out) }], stop_reason: 'end_turn', usage: { input_tokens: 900, output_tokens: 3000 } };
    } }; }
  };
  AI.setKey('sk-ant-test-0000-dummy-key-for-browser-test');
  const map = {};
  [2, 3, 4, 6].forEach((no, i) => lessonIds(no).forEach((id) => { map[id] = i + 2; }));
  setLevels(map);
  const words = Exam.splitSkills(Exam.pickWords(5).ids);

  calls.length = 0;
  const all = await Exam.buildExam('all', 'B1', words);
  check('bài tổng hợp: đúng 1 lần gọi cho cả 4 phần', calls.length === 1, String(calls.length));
  check('bài tổng hợp: trần 8000 token, chờ tối đa 90 giây', calls[0].body.max_tokens === 8000 && calls[0].timeout === 90000);
  check('bài tổng hợp: vẫn để AI tự suy nghĩ (không tắt thinking)', !('thinking' in calls[0].body));
  check('bài tổng hợp: đủ 4 phần theo thứ tự Nghe → Đọc → Nói → Viết', all.order.join() === 'l,r,s,w' && !all.dropped.length);
  check('dùng mô hình Claude Haiku 5.5', calls[0].body.model === 'claude-haiku-5-5');
  const use = AI.loadUsage().slice(-1)[0];
  check('ghi token vào "20 lần gọi AI gần nhất" với loại "exam"', use.mode === 'exam' && use.level === 'B1' && use.in === 900 && use.out === 3000 && use.think === true, JSON.stringify(use));

  calls.length = 0;
  breakRead = 1;
  const again = await Exam.buildExam('all', 'B1', words);
  check('phần Đọc sai → gọi lại RIÊNG phần Đọc đúng 1 lần', calls.length === 2 && Object.keys(calls[1].body.output_config.format.schema.properties).join() === 'read', String(calls.length));
  check('gọi lại: trần 3500 token, chờ 35 giây', calls[1].body.max_tokens === 3500 && calls[1].timeout === 35000);
  check('gọi lại: lời nhắc chỉ có phần Đọc', calls[1].body.messages[0].content.includes('READ part') && !calls[1].body.messages[0].content.includes('LISTEN part'));
  check('gọi lại được: đủ 4 phần', again.order.join() === 'l,r,s,w' && !again.dropped.length);

  calls.length = 0;
  breakRead = 2;
  const drop = await Exam.buildExam('all', 'B1', words);
  check('vẫn sai → bỏ phần Đọc, chấm các phần còn lại (không gọi lần 3)', calls.length === 2 && drop.order.join() === 'l,s,w' && drop.dropped.join() === 'r');

  calls.length = 0;
  const single = await Exam.buildExam('w', 'A2', { w: Exam.pickWords(2).ids });
  check('bài một kỹ năng: 1 lần gọi, chỉ phần đó, trần 3500', calls.length === 1 && calls[0].body.max_tokens === 3500 && calls[0].timeout === 35000 && single.order.join() === 'w');
  check('Viết dùng cả 8 từ', single.data.w.length === 8);

  calls.length = 0;
  breakRead = 2;
  let err = null;
  try { await Exam.buildExam('r', 'A2', { r: Exam.pickWords(2).ids }); } catch (e) { err = e; }
  check('bài một kỹ năng lỗi 2 lần → báo lỗi, không tạo đề', err && err.code === 'bad' && calls.length === 2, err && err.message);

  const X = Exam.makeExam('all', { level: 'B1', min: 20 }, words, all);
  check('đề: Nói tách thành từng câu', X.sents.length >= 4 && X.sents.every((s) => /[.!?]$/.test(s)), JSON.stringify(X.sents));
  check('đề: tổng số bước = 1 màn nghe + 3 câu + Đọc + câu Nói + Viết', X.total === 4 + X.data.r.length + X.sents.length + X.data.w.length);
})();

if (failed) { console.error(failed + ' kiểm thử KHÔNG đạt (' + passed + ' đạt).'); process.exit(1); }
console.log('Tất cả ' + passed + ' kiểm thử đều đạt.');
