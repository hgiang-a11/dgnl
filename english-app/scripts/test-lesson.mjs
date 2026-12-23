// Kiểm thử quy trình học 3 sao ở Trang chủ (Flow.lessonItems và Flow.runSession trong www/js/flows.js) trên mọi bài:
// đúng thứ tự, đúng số câu, đúng từ, và câu sai được làm lại ở cuối; từ viết tắt (I'm = im = I am). Chạy: npm test
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
import { contentFiles } from './content-files.mjs';

const js = join(dirname(fileURLToPath(import.meta.url)), '..', 'www', 'js');
const FILES = [...contentFiles(), 'core.js', 'gen.js', 'exercises.js', 'ui.js', 'flows.js'];
const store = new Map();
const localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const window = { localStorage, matchMedia: () => ({ matches: false }) };
const ctx = vm.createContext({ window, localStorage, console, setTimeout, clearTimeout, navigator: {}, TextEncoder });
for (const f of FILES) vm.runInContext(readFileSync(join(js, f), 'utf8'), ctx, { filename: f });
const { Core, Ex, Flow, Gen } = window;
const { C, S, norm, tokens, lessonWords, grammarOf, fullText, shortText, shortNotes, writtenForms, matchWritten } = Core;

let failed = 0, passed = 0;
function check(name, cond, info) {
  if (cond) { passed++; return; }
  failed++;
  console.error('  ✗ ' + name + (info ? '  → ' + info : ''));
}
const runs = (les) => (les.no <= 25 ? 30 : 5); // các bài có phần ngẫu nhiên: thử nhiều lần
const N = C.lessons.length;
const uniq = (a) => new Set(a).size === a.length;
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const sameSet = (a, b) => same([...a].sort(), [...b].sort());

// Tên từng loại màn, và thứ tự của 3 sao đúng như yêu cầu
const typeOf = (ex) => ({
  choice: ex.art ? 'hình + 2 nghĩa' : ex.audio ? 'nghe chọn từ' : ex.gdiff === 1 ? 'điền từ' : '?',
  match: ex.study ? 'cột 5–5' : ex.left === 'audio' ? 'cột nghe 5–5' : '?',
  speak: 'nghe rồi nói', type: ex.audio ? 'nghe rồi viết' : ex.gdiff === 3 ? 'tự viết câu' : '?',
  build: 'xếp câu', talk: 'hội thoại', info: 'giới thiệu',
}[ex.kind] || '?');
const x5 = (t) => Array(5).fill(t);
const round = [...x5('hình + 2 nghĩa'), 'cột 5–5', ...x5('nghe chọn từ')];
const ORDER = [
  [...round, ...round, ...x5('nghe rồi nói'), ...x5('nghe rồi viết')],
  ['giới thiệu', ...x5('điền từ'), ...x5('xếp câu'), 'tự viết câu', 'tự viết câu'],
  ['cột nghe 5–5', ...x5('xếp câu'), 'hội thoại', 'tự viết câu', 'tự viết câu'],
];
const of = (items, t) => items.filter((ex) => typeOf(ex) === t);

// Từng sao của một bài: trả về các lỗi tìm thấy
const CHECKS = [
  (les, items) => {
    const err = [], W = lessonWords(les.no).map((w) => w.id), five = [W.slice(0, 5), W.slice(5)];
    const isWord = (o) => W.includes(o.id);
    [0, 1].forEach((r) => {
      const part = items.slice(r * 11, r * 11 + 11), pics = part.slice(0, 5), pick = part.slice(6);
      if (!same(pics.map((e) => e.wordId), five[r])) err.push('đợt ' + (r + 1) + ': hình không đúng 5 từ của đợt');
      if (!pics.every((e) => e.options.length === 2 && uniq(e.options.map((o) => o.label)) && e.options.every(isWord) && e.options.some((o) => o.id === e.wordId) && e.correctId === e.wordId)) err.push('hình: phải có 1 nghĩa đúng và 1 nghĩa sai trong 9 từ còn lại của bài');
      if (!sameSet(part[5].pairs.map((p) => p.id), five[r])) err.push('cột 5–5 không đúng 5 từ của đợt');
      if (!sameSet(pick.map((e) => e.wordId), five[r])) err.push('phần nghe không đúng 5 từ của đợt');
      const met = r ? W : five[0];
      if (!pick.every((e) => e.options.length === 4 && uniq(e.options.map((o) => o.label)) && e.options.every((o) => met.includes(o.id)) && e.options.some((o) => o.id === e.wordId))) err.push('nghe: phải có 4 từ đã gặp trong bài');
    });
    const say = of(items, 'nghe rồi nói'), write = of(items, 'nghe rồi viết');
    if (!sameSet(say.concat(write).map((e) => e.wordId), W)) err.push('5 từ nói và 5 từ viết phải chia đúng 10 từ, không trùng');
    if (!say.every((e) => e.autoplay && e.allowListen)) err.push('phần nói phải tự đọc mẫu và nghe lại được');
    if (!write.every((e) => e.audio === e.answer && e.skill === 'l' && e.diff === 3)) err.push('phần viết phải là mức Khó của phần Nghe');
    return err;
  },
  (les, items, replay) => {
    const err = [], easy = Gen.drills(grammarOf(les.grammarId)).easy.map((x) => fullText(x.en)); // so câu viết đủ: câu trong bài có thể đã viết tắt
    const fill = of(items, 'điền từ'), build = of(items, 'xếp câu'), type = of(items, 'tự viết câu');
    if (!items.slice(1).every((e) => e.gid === les.grammarId)) err.push('có câu của cấu trúc khác');
    if (!replay && !les.review && !same(fill.map((e) => fullText(e.explain)), easy.slice(0, 5))) err.push('lần đầu phải bắt đầu bằng 5 câu dễ nhất'); // bài C1, C2 ôn cấu trúc cũ: câu xáo trộn
    const F = fill.map((e) => fullText(e.explain)), B = build.map((e) => fullText(e.answer)), T = type.map((e) => fullText(e.answer)), seen = F.concat(B);
    if (!uniq(F) || !uniq(B) || !uniq(T)) err.push('có câu bị lặp trong cùng một phần');
    if (!T.every((t) => seen.filter((x) => x === t).length === 1)) err.push('câu tự viết phải là câu mới gặp một lần');
    if (!les.review && !easy.slice(0, 10).every((x) => replay || seen.includes(x))) err.push('còn câu chưa được luyện');
    return err;
  },
  (les, items) => {
    const err = [], W = lessonWords(les.no).map((w) => w.id), D = Gen.drills(grammarOf(les.grammarId), les);
    const pairs = items[0].pairs.map((p) => p.id), lines = of(items, 'hội thoại')[0].lines;
    const sent = items.filter((e) => e.gid), used = new Set(sent.flatMap((e) => e.wordIds));
    if (!uniq(pairs) || !pairs.every((id) => W.includes(id))) err.push('cột nghe phải là 5 từ của bài');
    if (pairs.filter((id) => used.has(id)).length < Math.min(5, used.size)) err.push('cột nghe chưa ưu tiên từ có trong các câu sau đó');
    if (!uniq(sent.map((e) => fullText(e.answer)))) err.push('5 câu xếp và 2 câu viết phải khác nhau');
    if (!sent.every((e) => e.gid === les.grammarId && e.wordIds.length && D.mix.some((x) => fullText(x.en) === fullText(e.answer)))) err.push('mỗi câu phải có từ của bài và đúng cấu trúc của bài');
    if (lines[0].who !== 'A' || lines.filter((l) => l.who === 'B').length !== 2 || !of(items, 'hội thoại')[0].redo) err.push('hội thoại: máy nói trước, bạn nói đúng 2 câu, câu chưa đạt được làm lại');
    return err;
  },
];

console.log('Thứ tự học của 3 sao (' + N + ' bài):');
C.lessons.forEach((les) => {
  [false, true].forEach((replay) => {
    S.parts[les.id] = [replay, replay, replay];
    [0, 1, 2].forEach((k) => {
      const err = new Set();
      for (let i = 0; i < runs(les); i++) {
        const items = Flow.lessonItems(les, k);
        const got = items.map((e) => (e ? typeOf(e) : 'trống'));
        if (!same(got, ORDER[k])) { err.add('sai thứ tự: ' + got.join(', ')); break; }
        CHECKS[k](les, items, replay).forEach((e) => err.add(e));
      }
      check('Bài ' + les.no + ' · sao ' + (k + 1) + (replay ? ' (học lại)' : ''), !err.size, [...err].join('; '));
    });
  });
  S.parts[les.id] = [false, false, false];
});

console.log('Phần ngẫu nhiên của sao 1:');
{
  const les = C.lessons[2], W = lessonWords(les.no).map((w) => w.id), wrong = new Map(W.map((id) => [id, new Set()])), say = new Set(), place = new Set();
  for (let i = 0; i < 400; i++) {
    const items = Flow.lessonItems(les, 0);
    of(items, 'hình + 2 nghĩa').forEach((e) => { wrong.get(e.wordId).add(e.options.find((o) => o.id !== e.wordId).id); place.add(e.options[0].id === e.wordId); });
    of(items, 'nghe rồi nói').forEach((e) => say.add(e.wordId));
  }
  check('nghĩa sai lần lượt là cả 9 từ còn lại của bài', [...wrong].every(([id, s]) => s.size === 9 && !s.has(id)), [...wrong].map(([, s]) => s.size).join(','));
  check('đáp án đúng lúc ở trên, lúc ở dưới', place.size === 2);
  check('từ nào cũng có lúc vào phần nói', say.size === 10);
}

console.log('Câu ngữ pháp soạn sẵn:');
C.lessons.forEach((les) => {
  const g = grammarOf(les.grammarId), D = Gen.drills(g, les), err = [];
  Core.Voice.lesson = les; // đang mở bài này (js/flows.js đặt)
  const known = new Set(Core.Voice.vocab());
  Core.Voice.lesson = null;
  D.easy.concat(D.mix).forEach((x) => {
    const ok = new Set(x.accept.map(norm));
    if (!ok.has(norm(x.en))) err.push('câu mẫu không được chấm đúng: ' + x.en);
    // Đáp án sai mà gõ ra vẫn được chấm đúng thì chỉ được phép khi khác nhau dấu ' (her's / hers), hoặc cùng một cách viết tắt ('s = is / has)
    x.wrong.forEach((w) => { const s = x.before + w + x.after; if (w.replace(/'/g, '') !== x.target.replace(/'/g, '') && (matchWritten(s, x.accept) || (w !== 'is' && matchWritten(shortText(s), x.accept)))) err.push('đáp án sai lại thành câu đúng: ' + s); });
    // Câu viết đủ và câu viết tắt đều phải thành bài hợp lệ
    [x, Gen.shortAround(x)].forEach((y) => {
      const fill = Ex.make.gFillVi(g, y);
      if (fill.options.length !== 4 || !uniq(fill.options.map((o) => norm(o.label))) || fill.big.replace('_____', fill.options.find((o) => o.id === fill.correctId).label) !== y.en) err.push('câu điền từ sai: ' + fill.big);
      if (fullText(y.en) !== fullText(x.en) || !fill.options.some((o) => o.label === x.target)) err.push('viết tắt làm đổi câu điền từ: ' + y.en);
    });
    [x, Gen.short(x)].forEach((y) => {
      const build = Ex.make.gBuild(g, y), type = Ex.make.gType(g, y);
      const bank = build.bank.flatMap(tokens).sort(), need = tokens(y.en).sort(); // T-shirt là một mảnh, hai từ
      need.forEach((t) => { const i = bank.indexOf(t); if (i < 0) err.push('thiếu mảnh "' + t + '": ' + y.en); else bank.splice(i, 1); });
      if (bank.length > 2 || bank.some((t) => need.includes(t))) err.push('mảnh thừa không hợp lệ (' + bank + '): ' + y.en);
      if (build.accept !== x.accept || type.accept !== x.accept) err.push('thiếu các cách viết được chấm đúng: ' + y.en);
      if (fullText(y.en) !== fullText(x.en)) err.push('viết tắt làm đổi câu: ' + y.en);
      if (y !== x && (!y.note || y.bare.some((w) => matchWritten(y.en.replace(/[A-Za-z]+'[A-Za-z]+/, w), [x.en])))) err.push('câu viết tắt thiếu ghi chú, hoặc quên viết tắt mà vẫn đúng: ' + y.en);
      // Gõ kiểu nào cũng đúng: viết đủ, viết tắt, bỏ dấu ', chữ thường, không dấu câu
      [fullText(y.en), shortText(y.en), shortText(y.en).replace(/'/g, ''), norm(y.en), norm(y.en).replace(/'/g, ' ')].forEach((t) => { if (!matchWritten(t, [y.en])) err.push('gõ "' + t + '" phải được chấm đúng'); });
    });
  });
  D.talk.forEach(([, en]) => tokens(en + ' ' + shortText(en)).forEach((t) => { if (!known.has(t)) err.push('máy nhận giọng nói chưa có từ "' + t + '"'); }));
  check(g.id + ' ' + g.title, !err.length, err.slice(0, 3).join('; '));
});

console.log('Cách nói khác cũng đúng (câu tự viết):');
{
  const all = C.lessons.flatMap((l) => { const D = Gen.drills(grammarOf(l.grammarId), l); return (l.review ? [] : D.easy).concat(D.mix); });
  const say = (en, typed, want) => {
    const x = all.find((y) => y.en === en);
    check('"' + typed + '" ' + (want ? '' : 'KHÔNG ') + 'đúng với "' + en + '"', x && !!matchWritten(typed, x.accept) === want, x ? x.accept.join(' ; ') : 'không có câu này');
  };
  say('He said that he was tired.', 'he said he was tired', true); // bỏ that
  say('She told me that the article was funny.', 'she told me the article was funny', true);
  say('The dog that followed me is black.', 'the dog followed me is black', false); // that làm chủ ngữ thì không bỏ được
  say('Although it was cold, we swam.', 'even though it was cold we swam', true); say('Although it was cold, we swam.', 'we swam though it was cold', true); say('Although it was cold, we swam.', 'despite it was cold we swam', false);
  say('By noon, we will have finished.', "we'll have finished by noon", true); say('This time tomorrow, I will be swimming in the sea.', "i'll be swimming in the sea this time tomorrow", true);
  say('By the time you called, I had left.', "i'd left by the time you called", true); say('I have to finish this by Friday.', 'by friday i have to finish this', true);
  say('He has worked for this employer since last year.', 'since last year he has worked for this employer', true); say('He has worked for this employer since last year.', 'last year he has worked for this employer since', false);
}

console.log('Từ viết tắt khi gõ câu (có hay không có dấu \' đều được):');
{
  const ok = (t, a, want) => { const m = matchWritten(t, [a]); check('"' + t + '" đúng với "' + a + '"', want ? m === want : !!m, String(m)); };
  const no = (t, a) => check('"' + t + '" KHÔNG đúng với "' + a + '"', matchWritten(t, [a]) === null, String(matchWritten(t, [a])));
  ok('im sorry', 'I am sorry.', "I'm sorry."); // đúng câu trong ảnh người học gửi
  ok("i'm sorry", 'I am sorry.', "I'm sorry."); ok('i m sorry', 'I am sorry.'); ok('i am sorry', "I'm sorry.", 'I am sorry.'); ok('I’m sorry', 'I am sorry.');
  ok('whats your name', 'What is your name?', "What's your name?"); ok("what's your name", 'What is your name?'); ok('what is your name', "What's your name?");
  ok('ill go home', 'I will go home.', "I'll go home."); ok("i'll go home", 'I will go home.'); ok('i will go home', "I'll go home.");
  ok('dont run', 'Do not run!'); ok('i do not like tea', "I don't like tea."); ok('he doesnt know', "He doesn't know."); ok('i cant swim', "I can't swim."); ok('i cannot swim', "I can't swim."); ok('i can not swim', "I can't swim.");
  ok('shes not angry', 'She is not angry.'); ok('she isnt angry', 'She is not angry.'); ok('she is not angry', "She isn't angry."); ok("she's not angry", "She isn't angry.");
  ok('theyre students', 'They are students.'); ok('were late', 'We are late.'); ok('youre my friend', 'You are my friend.'); ok('its cold', 'It is cold.'); ok('thats my dog', 'That is my dog.');
  ok('my names nam', 'My name is Nam.'); ok('theres some cake', 'There is some cake.'); ok('hows your mother', 'How is your mother?'); ok('lets go', 'Let us go!');
  ok('ive seen it', 'I have seen it.'); ok('id like tea', 'I would like tea.'); ok('i wasnt tired', "I wasn't tired."); ok('it was not my birthday', "It wasn't my birthday."); ok('wont go', 'Will not go.');
  ok('its cold and im tired', 'It is cold and I am tired.', "It's cold and I'm tired."); ok('it is cold and im tired', 'It is cold and I am tired.');
  no('i sorry', 'I am sorry.'); no('i is sorry', 'I am sorry.'); no('is sorry', 'I am sorry.'); no('im', 'Yes, I am.'); no('yes im', 'Yes, I am.'); no('yes its', 'Yes, it is.');
  no('she a teacher', 'She is a teacher.'); no('what your name', 'What is your name?'); no('hes a cat', 'He has a cat.'); no('shes two dogs', 'She has two dogs.'); no('she not angry', 'She is not angry.');
  no('i can swim', "I can't swim."); no('i dont like tea', 'I like tea.'); no('he dont know', "He doesn't know."); no('these is my hat', 'This is my hat.'); no('', 'I am sorry.'); no("'", 'I am sorry.');
  // Thì hoàn thành (bài 60 trở đi): 've, 's = has, 'd = had. Khi viết tắt 's hiểu được hai cách (She's finished) thì app viết đủ, nhưng gõ vẫn được chấm đúng
  ok('shes finished her homework', 'She has finished her homework.', "She's finished her homework."); ok("i'd never seen it", 'I had never seen it.'); ok('youd better go', 'You had better go.', "You'd better go."); ok('you shouldve told me', 'You should have told me.');
  ok('ill have finished by noon', 'I will have finished by noon.', "I'll have finished by noon."); ok('i wouldve helped you', 'I would have helped you.'); no('shes a car', 'She has a car.'); no('i had finish', 'I had finished.');
  check('một câu có vài cách viết', writtenForms('It is not cold.').slice().sort().join('|') === ["It is not cold.", "It isn't cold.", "It's not cold."].sort().join('|'), writtenForms('It is not cold.').join('|'));

  // Câu app tự viết tắt: chỉ ở chỗ người bản xứ hay viết tắt, giữ chữ hoa và dấu câu
  const s = (a, b) => check('viết tắt: ' + a, shortText(a) === b, shortText(a));
  s('It is cold and I am tired.', "It's cold and I'm tired."); s('She is not angry.', "She isn't angry."); s('I am not Nam.', "I'm not Nam."); s('We cannot swim.', "We can't swim."); s('What is your name?', "What's your name?"); s('What is that?', "What's that?");
  s('Yes, I am.', 'Yes, I am.'); s('Yes, it is.', 'Yes, it is.'); s('What is it?', 'What is it?'); s('Where is he?', 'Where is he?'); s('My father is a doctor.', 'My father is a doctor.'); s('This is my book.', 'This is my book.'); s('How much is it?', 'How much is it?');
  s('I have red shoes.', 'I have red shoes.'); s('They have chicken.', 'They have chicken.'); s('She has long hair.', 'She has long hair.'); s("It is Lan's hat.", "It's Lan's hat."); s('I have never seen it.', "I've never seen it."); s('I will call you.', "I'll call you.");
  s('It has been raining.', "It's been raining."); s('She has finished it.', 'She has finished it.'); s('He has a red car.', 'He has a red car.'); s('I had never met her.', "I'd never met her."); s('You had better not go.', "You'd better not go."); s('Will you have finished?', 'Will you have finished?');
  s('If I had known, I would have called you.', "If I'd known, I'd have called you."); s('They have already cleaned it.', "They've already cleaned it."); s('We have red shoes.', 'We have red shoes.');
  const full = (a, b) => check('đọc lại: ' + a, fullText(a) === b, fullText(a));
  full("She's been here. She's late.", 'She has been here. She is late.'); full("I'd seen it. I'd like it. You'd better go.", 'I had seen it. I would like it. You had better go.'); full("He's already eaten.", 'He has already eaten.'); full("It's made of wood.", 'It is made of wood.');
  check('ghi chú: It\'s = It has', shortNotes("It's been cold. I'd better go.") === "It's = It has · I'd = I had", shortNotes("It's been cold. I'd better go."));
  check('ghi chú: It\'s = It is', shortNotes("It's cold and I can't sleep. It's late.") === "It's = It is · can't = cannot", shortNotes("It's cold and I can't sleep. It's late."));

  // Trình độ càng cao càng nhiều câu viết tắt
  const share = C.lessons.map((l) => Gen.shortShare(l.no));
  check('bài 1–5 viết đủ, sau đó tăng dần, bài 25 trở đi viết tắt hết', share.slice(0, 5).every((x) => x === 0) && share.slice(5, 25).every((x, i) => x > share[i + 4]) && share.slice(24).every((x) => x === 1) && Gen.shortShare(0) === 0, share.join(' '));
  const count = (les) => { let n = 0, none = 0; for (let i = 0; i < 60; i++) { const c = [1, 2].map((k) => Flow.lessonItems(les, k).flatMap((e) => (e.kind === 'talk' ? e.lines.map((l) => l.en) : [e.explain || e.answer || ''])).filter(shortNotes).length); n += c[0] + c[1]; none += !c[0] || !c[1]; } return { n: n / 60, none }; };
  C.lessons.forEach((l) => { S.parts[l.id] = [false, false, false]; });
  const some = C.lessons.filter((l) => l.no <= 25 || l.no % 7 === 0); // 25 bài đầu, sau đó cách 7 bài xem một bài
  const per = some.map(count), avg = (a, b) => per.slice(a - 1, b).reduce((t, x) => t + x.n, 0) / (b - a + 1);
  check('bài 1–5 không có câu viết tắt nào', per.slice(0, 5).every((x) => x.n === 0));
  check('từ bài 9 trở đi, sao 2 và sao 3 lúc nào cũng có câu viết tắt', per.slice(8).every((x) => x.none === 0), per.map((x, i) => (i > 7 && x.none ? 'bài ' + some[i].no : '')).filter(Boolean).join(', '));
  check('càng về sau càng nhiều', avg(1, 5) < avg(6, 10) && avg(6, 10) < avg(11, 16) && avg(11, 16) < avg(17, 25), [avg(1, 5), avg(6, 10), avg(11, 16), avg(17, 25)].map((x) => x.toFixed(1)).join(' < '));
  // Ôn tập ngữ pháp: theo số bài đã học
  const learn = (n) => { S.gram = {}; S.lessonsDone = []; C.lessons.forEach((l) => { S.parts[l.id] = l.no <= n ? [true, true, true] : [false, false, false]; if (l.no <= n) { S.gram[l.grammarId] = { level: 2, ok: 0, total: 0 }; S.lessonsDone.push(l.id); l.words.forEach((_, i) => { S.words['L' + l.no + '-' + (i + 1)] = { level: 2, due: 0, ok: 0, bad: 0 }; }); } }); };
  const review = (n) => { learn(n); let c = 0, bad = 0; for (let i = 0; i < 40; i++) ['easy', 'mid', 'hard', 'mix'].forEach((d) => Flow.grammarSet(grammarOf('g04'), 10, d, Core.learnedWords()).forEach((e) => { if (shortNotes(e.explain || e.answer)) c++; if (e.kind === 'choice' && (!e.options.some((o) => o.id === e.correctId) || fullText(e.big.replace('_____', e.options.find((o) => o.id === e.correctId).label)) !== fullText(e.explain))) bad++; })); return { c, bad }; };
  const r = [5, 15, 25, N].map(review);
  check('Ôn tập ngữ pháp: mới học 5 bài thì viết đủ, học nhiều bài thì nhiều câu viết tắt hơn', r[0].c === 0 && r[1].c > 0 && r[2].c > r[1].c && r.every((x) => !x.bad), JSON.stringify(r));
  learn(0);
  check('chạm vào từ viết tắt hiện dạng đầy đủ', Flow.glossOf("They're") === 'They are' && Flow.glossOf("it's") === 'it is' && Flow.glossOf("can't") === 'không thể' && Flow.glossOf("Lan's") === 'tên riêng' && Flow.glossOf("It's", ' been cold') === 'It has' && Flow.glossOf("I'd", ' better go') === 'I had', [Flow.glossOf("They're"), Flow.glossOf("it's"), Flow.glossOf("can't"), Flow.glossOf("Lan's")].join(' | '));
}

// Chơi thử cả phiên, trả lời sai ngẫu nhiên: các màn hiện đúng thứ tự, câu sai được làm lại đúng một lần ở cuối, bài cột thì không
await (async () => {
  console.log('Làm lại câu sai ở cuối:');
  const real = Ex.render;
  for (const k of [0, 1, 2]) {
    const err = new Set();
    let redone = 0;
    for (let i = 0; i < 200; i++) {
      const items = Flow.lessonItems(C.lessons[(i * 7) % N], k), first = [], again = [], wrong = [];
      Ex.render = async (ex, c) => {
        if (c.retry) { again.push(ex); return { ok: Math.random() < 0.5, words: [] }; }
        if (again.length) err.add('làm lại trước khi học hết bài');
        first.push(ex);
        if (ex.kind === 'info') return { ok: true, info: true };
        const ok = Math.random() < 0.6;
        if (ex.kind === 'match') return { ok, words: [], noRetry: true };
        if (ex.kind === 'talk') { const more = ok ? [] : [Ex.make.speakLine(ex.lines.find((l) => l.who === 'B'))]; wrong.push(...more); return { ok, words: [], noRetry: true, again: more }; }
        if (ex.kind === 'speak' && Math.random() < 0.2) return { ok: false, skip: true, words: [] };
        if (!ok) wrong.push(ex);
        return { ok, words: [] };
      };
      const r = await Flow.runSession(items, {});
      if (!same(first, items)) err.add('các màn không hiện đúng thứ tự');
      if (!same(again, wrong)) err.add('phần làm lại không đúng các câu sai');
      if (again.some((e) => e.kind === 'match')) err.add('bài cột 5–5 bị làm lại');
      if (r.exited) err.add('phiên bị dừng giữa chừng');
      redone += again.length;
    }
    check('sao ' + (k + 1), !err.size && redone > 100, [...err].join('; ') || 'chỉ làm lại ' + redone + ' câu');
  }
  Ex.render = real;
})();

if (failed) { console.error(failed + ' kiểm thử KHÔNG đạt (' + passed + ' đạt).'); process.exit(1); }
console.log('Tất cả ' + passed + ' kiểm thử đều đạt.');
