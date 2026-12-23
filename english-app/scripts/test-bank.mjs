// Kiểm thử Kho từ (content/bank.js), nạp từ và rương thưởng mỗi ngày: chọn từ, giữ rương chưa mở, nhận thưởng, sang ngày mới, sao lưu,
// giữ nguyên tiến độ của người đang học dở. Các màn của rương trong app: js/chest.js. Chạy: npm test
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { WWW, contentFiles } from './content-files.mjs';

const KEY = 'hoc-tieng-anh-v1', DAY = 864e5;
const code = [...contentFiles(), 'core.js', 'gen.js', 'exercises.js', 'ui.js', 'flows.js', 'chest.js'].map((f) => [f, new vm.Script(readFileSync(join(WWW, 'js', f), 'utf8'), { filename: f })]);
// Mở app với dữ liệu đã lưu (store), vào một ngày cách hôm nay "days" ngày. Dùng lại store để thử "thoát app rồi mở lại"
function boot(store = new Map(), days = 0) {
  const localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => { store.set(k, String(v)); store.saves = (store.saves || 0) + 1; }, removeItem: (k) => store.delete(k) };
  const window = { localStorage, matchMedia: () => ({ matches: false }) };
  const ctx = vm.createContext({ window, localStorage, console, setTimeout, clearTimeout, navigator: {}, TextEncoder, TextDecoder, btoa, atob, document: { addEventListener() {} } });
  vm.runInContext(`{ const D = Date; globalThis.shift = ${days * DAY}; globalThis.Date = class extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + globalThis.shift); } static now() { return D.now() + globalThis.shift; } }; }`, ctx);
  code.forEach(([, s]) => s.runInContext(ctx));
  return Object.assign({ store, to: (d) => vm.runInContext('globalThis.shift = ' + d * DAY, ctx), saved: () => JSON.parse(store.get(KEY) || '{}') }, window.Core, { Ex: window.Ex, Gen: window.Gen, Flow: window.Flow, Chest: window.Chest, C: window.COURSE });
}
const memory = (data) => new Map([[KEY, JSON.stringify(data)]]);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

let failed = 0, passed = 0;
function check(name, cond, info) {
  if (cond) { passed++; return; }
  failed++;
  console.error('  ✗ ' + name + (info === undefined ? '' : '  → ' + info));
}
const levelsOf = (W) => W.map((w) => w.level).join(' ');

console.log('Kho từ:');
{
  const A = boot();
  const K = A.BANK.map(A.getWord);
  check('đủ 3.600 từ, mã K0001–K3600', K.length === 3600 && K[0].id === 'K0001' && K[3599].id === 'K3600' && K.every((w, i) => w.id === 'K' + String(i + 1).padStart(4, '0')));
  check('đủ các trường, không có câu ví dụ', K.every((w) => w.en && w.vi && w.ipa && w.pos && /^[ABC][12]$/.test(w.level) && w.emoji === '📝' && w.ex === null && w.bank && !w.extra && w.lessonNo === 0));
  check('mọi loại từ đều có tên tiếng Việt', K.every((w) => A.C.posNames[w.pos]), [...new Set(K.filter((w) => !A.C.posNames[w.pos]).map((w) => w.pos))].join(' '));
  check('không có sẵn trong từ điển của người học', A.learnedWords().length === 0 && Object.keys(A.S.words).length === 0);
  const all = [...A.INDEX.values()].map((w) => w.en.toLowerCase());
  check('không trùng nhau và không trùng từ của bài học', new Set(all).size === all.length && all.length === 1650 + 3600, all.length);
  check('tra được nghĩa khi chạm vào từ', A.findWord(K[0].en).id === 'K0001' && A.findWord('KITCHEN').id === 'L28-1' && A.findWord('không có') === null);
}

console.log('Nạp từ:');
{
  const A = boot(), bank = A.getWord('K0005'), les = A.getWord('L30-2');
  const n = A.importWords([{ en: bank.en.toUpperCase(), vi: 'nghĩa tự ghi' }, { en: les.en, vi: 'x' }, { en: 'zorblax', vi: 'từ lạ' }, { en: 'Zorblax', vi: 'từ lạ' }]);
  check('từ của kho và của bài chưa học vẫn nạp được, dùng mã có sẵn', n === 3 && !!A.S.words.K0005 && !!A.S.words['L30-2'] && A.S.extra.length === 1 && A.S.extra[0].en === 'zorblax', n + ' từ, ' + A.S.extra.length + ' mã mới');
  check('nạp vào ở cấp Từ mới, giữ nghĩa của kho', A.S.words.K0005.level === 1 && A.getWord('K0005').vi === bank.vi);
  check('nạp lại thì không thêm lần hai', A.importWords([{ en: bank.en, vi: 'a' }, { en: 'zorblax', vi: 'b' }, { en: les.en, vi: 'c' }]) === 0 && A.learnedWords().length === 3);
  check('có trong từ điển và trong bộ từ để ôn', ['K0005', 'L30-2', A.S.extra[0].id].every((id) => A.poolIds().includes(id)));
  const B = boot(A.store);
  check('mở lại app vẫn còn', B.learnedWords().map((w) => w.en).sort().join() === A.learnedWords().map((w) => w.en).sort().join());
  B.introduceLesson(30);
  check('học bài 30 sau khi đã nạp trước một từ của bài: từ đó lên Đã học, không tạo bản trùng', B.S.words['L30-2'].level === 2 && B.today().newWords === 9 && B.learnedWords().filter((w) => w.en === les.en).length === 1, B.today().newWords);
  B.resetAll(); B.syncExtra();
  check('xóa tiến độ thì từ tự nạp cũng mất, kho vẫn đủ', B.learnedWords().length === 0 && !B.findWord('zorblax') && B.BANK.length === 3600);
}

console.log('Rương thưởng:');
{
  const A = boot();
  check('mở app lần đầu: có rương', A.chestReady());
  const W = A.chestWords(), ids = W.map((w) => w.id);
  check('10 từ khác nhau của kho, trình độ A1', W.length === 10 && new Set(ids).size === 10 && W.every((w) => w.bank && w.level === 'A1'), levelsOf(W));
  check('chọn xong lưu ngay, chưa nhận từ nào', same(A.saved().chest, { last: '', ids }) && A.learnedWords().length === 0);
  check('thoát rồi mở lại: đúng 10 từ đó', same(boot(A.store).chestWords().map((w) => w.id), ids));
  check('để sang hôm sau, tuần sau: vẫn một rương đó', [1, 7].every((d) => { const B = boot(new Map(A.store), d); return B.chestReady() && same(B.chestWords().map((w) => w.id), ids); }));
  const items = A.Chest.items(W), K = (x) => x.pairs.map((p) => p.id);
  check('4 màn: hai màn học từ (xem rồi ghép), hai màn nghe', items.length === 4 && items.every((x) => x.kind === 'match') && items[0].study && items[1].study && !items[2].study && items[2].left === 'audio' && items[3].left === 'audio' && items[2].right === 'en');
  check('màn 1, 3 là 5 từ đầu, màn 2, 4 là 5 từ sau', same(K(items[0]), ids.slice(0, 5)) && same(K(items[2]), ids.slice(0, 5)) && same(K(items[1]), ids.slice(5)) && same(K(items[3]), ids.slice(5)));
  check('tiêu đề ghi Phần 1/2, Phần 2/2', items.map((x) => x.title).join('|') === 'Rương thưởng · Phần 1/2|Rương thưởng · Phần 1/2|Rương thưởng · Phần 2/2|Rương thưởng · Phần 2/2');

  const before = Date.now(), n0 = A.store.saves, got = A.claimChest();
  const st = A.saved();
  check('nhận đủ 10 từ ở cấp Đã học, đến hạn ôn ngay', got.length === 10 && ids.every((id) => st.words[id] && st.words[id].level === 2 && st.words[id].due >= before && st.words[id].due <= Date.now()));
  check('cộng 10 từ mới hôm nay, tính chuỗi ngày', st.days[A.dayKey()].newWords === 10 && st.days[A.dayKey()].active && st.streak.count === 1 && st.streak.last === A.dayKey());
  check('ghi ngày nhận và xóa rương trong một lần lưu', same(st.chest, { last: A.dayKey(), ids: [] }) && A.store.saves === n0 + 1, (A.store.saves - n0) + ' lần lưu');
  check('nhận xong: hết rương, bấm nhận lần nữa không được gì', !A.chestReady() && A.claimChest().length === 0 && A.today().newWords === 10 && Object.keys(A.S.words).length === 10);
  check('mở lại app trong ngày: vẫn chưa có rương mới', !boot(A.store).chestReady());
  A.to(1);
  check('app đang mở mà sang ngày mới: có rương mới', A.chestReady());
  const W2 = A.chestWords();
  check('rương mới không lặp từ đã nhận', W2.length === 10 && !W2.some((w) => ids.includes(w.id)));
  A.claimChest();
  check('nhận hai ngày liền: chuỗi 2 ngày', A.S.streak.count === 2 && A.learnedWords().length === 20);
  A.to(9);
  const W3 = A.chestWords();
  check('bỏ một tuần: chỉ có 1 rương 10 từ', A.chestReady() && W3.length === 10);
  A.claimChest();
  check('nhận xong trong ngày đó là hết, chuỗi ngày tính lại từ 1', !A.chestReady() && A.S.streak.count === 1);
}
{
  // Người học tự nạp trước các từ của kho: rương không đưa lại. Kể cả khi từ đó nằm trong từ điển dưới mã khác (dữ liệu bản cũ)
  const old = { v: 3, words: { Xa1: { level: 3, due: 1, ok: 4, bad: 0 } }, extra: [{ id: 'Xa1', en: boot().getWord('K0003').en, vi: 'nghĩa tự ghi', ipa: '', emoji: '📝', ex: null }], lessonsDone: [], lessonDays: {}, days: {}, parts: {}, streak: { count: 0, last: '' }, gram: {}, cases: {}, recent: [], set: {} };
  const A = boot(memory(old));
  check('từ đã tự nạp ở bản cũ: không nằm trong rương nữa', !A.chestPool().includes('K0003') && A.chestPool().length === 3599);
  check('và nạp lại cũng không tạo bản trùng', A.importWords([{ en: A.getWord('K0003').en, vi: 'x' }]) === 0);
  const W = A.chestWords(), id = W[4].id;
  A.importWords([{ en: W[4].en, vi: 'x' }]);
  const W2 = A.chestWords();
  check('đang mở dở mà tự nạp một từ trong rương: thay từ đó, giữ 9 từ còn lại', W2.length === 10 && !W2.some((w) => w.id === id) && W.filter((w) => w.id !== id).every((w) => W2.includes(w)));
}
{
  // Ở bản cũ người học tự nạp "kitchen", "knife" (mã X). Nay học bài 28 có hai từ đó: giữ cấp độ, từ điển không có hai dòng giống nhau
  const x = (id, en, vi) => ({ id, en, vi, ipa: '', emoji: '📝', ex: null });
  const old = { v: 3, words: { Xa0: { level: 4, due: 1, ok: 9, bad: 2, sk: { m: 2, l: 1, s: 1 } }, Xa1: { level: 1, due: 1, ok: 0, bad: 0 }, Xa2: { level: 3, due: 1, ok: 4, bad: 0 } },
    extra: [x('Xa0', 'Kitchen', 'nhà bếp'), x('Xa1', 'knife', 'dao'), x('Xa2', 'zorblax', 'từ lạ')], lessonsDone: [], lessonDays: {}, days: {}, parts: {}, streak: { count: 0, last: '' }, gram: {}, cases: {}, recent: [], set: {} };
  const A = boot(memory(old)), ids = A.lessonWords(28).filter((w) => /^(kitchen|knife)$/.test(w.en)).map((w) => w.id);
  check('mở bản mới, chưa học bài 28: từ tự nạp còn nguyên', A.poolIds().length === 3 && A.S.words.Xa0.level === 4 && A.S.extra.length === 3);
  A.introduceLesson(28);
  const names = A.learnedWords().map((w) => w.en.toLowerCase());
  check('học bài 28: từ tự nạp thành từ của bài, giữ cấp 4 và số lần đúng', ids.length === 2 && A.S.words[ids[0]].level === 4 && A.S.words[ids[0]].ok === 9 && A.S.words[ids[1]].level === 2);
  check('từ điển không trùng, từ lạ vẫn còn', names.length === 11 && new Set(names).size === 11 && A.S.words.Xa2.level === 3 && A.S.extra.length === 1 && !A.getWord('Xa0'));
  check('chỉ 8 từ tính là từ mới hôm nay', A.today().newWords === 8, String(A.today().newWords));
}
{
  // Hết dần các trình độ
  const A = boot(), own = (ids) => ids.forEach((id) => { A.S.words[id] = { level: 2, due: 0, ok: 0, bad: 0 }; });
  const of = (lv) => A.BANK.filter((id) => A.getWord(id).level === lv);
  own(of('A1').slice(4));
  check('A1 còn 4 từ: lấy đủ 4, thêm 6 từ A2', levelsOf(A.chestWords()) === 'A1 A1 A1 A1 A2 A2 A2 A2 A2 A2', levelsOf(A.chestWords()));
  A.claimChest(); A.to(1);
  check('hết A1: chỉ còn A2', A.chestWords().every((w) => w.level === 'A2'));
  A.S.chest.ids = []; own(['A2', 'B1', 'B2', 'C1'].flatMap(of));
  check('hết tới C1: lấy C2', A.chestWords().every((w) => w.level === 'C2'));
  A.S.chest.ids = []; own(of('C2').slice(3));
  const last = A.chestWords();
  check('kho còn 3 từ: rương có 3 từ, vẫn đủ 4 màn hoặc ít hơn, không lỗi', last.length === 3 && A.Chest.items(last).length === 4 && A.Chest.items(last).every((x) => x.pairs.length));
  check('nhận nốt: hết từ thì hết rương, kể cả hôm sau', A.claimChest().length === 3 && (A.to(2), !A.chestReady()) && A.chestWords().length === 0 && A.claimChest().length === 0);
}
{
  // 60 rương liên tiếp: không lặp từ, không bao giờ nhảy cóc trình độ
  const A = boot(), order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], bad = [];
  let top = 0;
  for (let d = 0; d < 60; d++) {
    A.to(d);
    const W = A.chestWords(), lv = W.map((w) => order.indexOf(w.level));
    if (W.length !== 10 || W.some((w) => A.S.words[w.id]) || Math.min(...lv) < top || Math.max(...lv) - Math.min(...lv) > 1) bad.push('ngày ' + d + ': ' + levelsOf(W));
    top = Math.min(...lv);
    if (A.claimChest().length !== 10) bad.push('ngày ' + d + ' không nhận đủ');
  }
  check('60 ngày liền nhận 600 từ khác nhau, đúng thứ tự trình độ', !bad.length && A.learnedWords().length === 600 && A.S.streak.count === 60, bad.slice(0, 3).join('; '));
  // Hai từ cùng nghĩa hoặc cùng cách đọc trong một cột thì không biết ghép với từ nào
  let twin = 0;
  const B = boot();
  for (let i = 0; i < 200; i++) { B.S.chest.ids = []; const W = B.chestWords(); if (W.some((a, x) => W.some((b, y) => y > x && (B.sameVi(a, b) || B.sameSound(a, b))))) twin++; }
  check('trong một rương không có hai từ giống hệt nghĩa hoặc cách đọc', twin === 0, twin + '/200 rương');
}

console.log('Sao lưu và khôi phục:');
{
  const A = boot();
  A.introduceLesson(1); A.chestWords(); A.claimChest(); A.importWords([{ en: 'zorblax', vi: 'từ lạ' }]); A.to(1); A.chestWords(); // ngày hai: rương mở dở
  const B = boot(new Map(), 1);
  B.importCode(A.exportCode());
  check('sang máy khác: giữ nguyên từ đã nhận, từ tự nạp và rương đang mở dở', same(B.S, A.S) && same(B.chestWords().map((w) => w.id), A.S.chest.ids) && B.learnedWords().length === 21, B.learnedWords().length);
  B.claimChest();
  const C = boot(new Map(), 1);
  C.importCode(B.exportCode());
  check('đã nhận rồi mới sao lưu: máy kia không cho nhận lần hai trong ngày', !C.chestReady() && C.learnedWords().length === 31);
  const old = A.saved(); delete old.chest;
  C.importCode('HTA1:' + Buffer.from(JSON.stringify(old), 'utf8').toString('base64'));
  check('bản sao lưu của app bản cũ (chưa có rương) vẫn dùng được', C.chestReady() && same(C.S.words, old.words));
  const odd = boot(memory({ ...old, chest: { last: 5, ids: 'hỏng' } }));
  check('dữ liệu rương bị hỏng: coi như chưa mở', same(odd.S.chest, { last: '', ids: [] }) && odd.chestWords().length === 10);
  const gone = boot(memory({ ...old, chest: { last: '', ids: ['K9999', 'L1-1', 'K0001', 'K0001'] } }));
  check('rương có mã lạ, từ của bài học, mã lặp: tự bỏ, bù đủ 10 từ của kho', gone.chestWords().length === 10 && gone.chestWords()[0].id === 'K0001' && gone.chestWords().every((w) => w.bank));
}

console.log('Người đang học dở ở bản 2.4.3:');
{
  const key = (d) => boot().dayKey(new Date(Date.now() - d * DAY));
  const words = {}, parts = {}, gram = {}, lessonDays = {}, days = {};
  for (let no = 1; no <= 12; no++) for (let i = 1; i <= 10; i++) words[`L${no}-${i}`] = { level: 1 + ((no + i) % 5), due: Date.now() + (i - 5) * DAY, ok: i, bad: no % 3, rd: { m: i % 3, l: 0, s: 1 }, sk: { m: 2, l: 1, s: i % 4 } };
  const les = boot().C.lessons;
  les.slice(0, 11).forEach((l, i) => { parts[l.id] = [true, true, i !== 7]; gram[l.grammarId] = { level: 1 + (i % 5), ok: 3 * i, total: 4 * i }; lessonDays[l.id] = key(12 - i); });
  parts[les[11].id] = [true, false, false];
  for (let d = 0; d < 9; d++) days[key(d)] = { sec: 600 + d, newWords: 10, reviewed: 20, grammar: 5, ok: 30, total: 33, lessons: 1, active: true };
  words.Xab0 = { level: 4, due: 5, ok: 2, bad: 0 };
  const old = { v: 3, words, extra: [{ id: 'Xab0', en: 'zorblax', vi: 'từ lạ', ipa: '', emoji: '📝', ex: null }], lessonsDone: les.slice(0, 11).filter((l, i) => i !== 7).map((l) => l.id), lessonDays, days, parts,
    streak: { count: 9, last: key(0) }, gram, cases: { 'c-a0-1': { done: true } }, recent: [1, 1, 0, 1], set: { goal: 20, sfx: false, vibe: true, rate: 0.8, speech: 'auto', remind: { on: true, h: 20, m: 15 } } };
  const store = memory(old), A = boot(store);
  const { chest, ...rest } = JSON.parse(JSON.stringify(A.S));
  check('mở bản mới: mọi dữ liệu giữ nguyên, chỉ thêm rương', same(Object.keys(old).sort(), Object.keys(rest).sort()) && Object.keys(old).every((k) => same(rest[k], old[k])) && same(chest, { last: '', ids: [] }), Object.keys(rest).filter((k) => !same(rest[k], old[k])).join(', '));
  check('cấp của từng từ, số từ trong từ điển và chuỗi ngày như cũ', A.learnedWords().length === 121 && Object.keys(words).every((id) => A.levelOf(id) === words[id].level) && A.streakNow() === 9);
  check('không có từ nào của bài mới hay của kho lọt vào từ điển', A.poolIds().every((id) => /^(?:L([1-9]|1[0-2])-|X)/.test(id)));
  check('mã của 165 bài và 115 ngữ pháp đúng thứ tự, không đổi', les.every((l, i) => l.no === i + 1 && l.id === (i < 10 ? 'A0-' : i < 25 ? 'A1-' : i < 55 ? 'A2-' : i < 85 ? 'B1-' : i < 115 ? 'B2-' : i < 140 ? 'C1-' : 'C2-') + String(i + 1).padStart(2, '0')
    && l.grammarId === 'g' + String(l.no > 115 ? l.no - 50 : l.no).padStart(2, '0')), les.map((l) => l.id + ':' + l.grammarId).join(' ').slice(0, 200));
  A.save();
  check('lưu lại rồi mở lần nữa vẫn y nguyên', same(boot(store).S, A.S));
}

console.log('Dùng từ của kho ở mọi dạng bài:');
{
  const A = boot(), { make } = A.Ex, bad = [];
  A.introduceLesson(1); A.introduceLesson(2);
  for (let d = 0; d < 6; d++) { A.to(d); A.chestWords(); A.claimChest(); }
  const pool = A.learnedWords(), K = pool.filter((w) => w.bank);
  const kinds = { choiceEnVi: (w) => make.choiceEnVi(w, pool), choiceViEn: (w) => make.choiceViEn(w, pool), listenPick: (w) => make.listenPick(w, pool), newWord: (w) => make.newWord(w, pool), suggest1: (w) => make.suggest(w, 'en2vi', pool), suggest2: (w) => make.suggest(w, 'vi2en', pool),
    typeWord: make.typeWord, dictation: make.dictation, speakWord: make.speakWord, speakMid: (w) => make.speakWord(w, 'mid'), speakMeaning: make.speakMeaning };
  K.forEach((w) => Object.entries(kinds).forEach(([name, f]) => {
    try {
      const x = f(w);
      if (x.wordId !== w.id) bad.push(name + ' ' + w.en + ': thiếu mã từ');
      if (x.options && (x.options.length !== (name === 'newWord' ? 2 : 4) || new Set(x.options.map((o) => o.label)).size !== x.options.length || !x.options.some((o) => o.id === x.correctId))) bad.push(name + ' ' + w.en + ': đáp án sai');
      if (JSON.stringify(x).includes('undefined')) bad.push(name + ' ' + w.en + ': có chữ undefined');
    } catch (e) { bad.push(name + ' ' + w.en + ': ' + e.message); }
  }));
  check('60 từ của kho dùng được ở 11 dạng câu hỏi', K.length === 60 && !bad.length, bad.slice(0, 4).join('; '));
  // Người học chỉ có từ của kho (chưa học bài nào): các hàm lấy câu ví dụ, bài đọc, bài điền từ không được lỗi
  const only = K.slice(0, 20), tries = { linesOf: () => A.Gen.linesOf(only), cloze: () => A.Gen.cloze(only, 5), listenSegments: () => A.Gen.listenSegments(only, 3), wordIdsIn: () => A.Gen.wordIdsIn('I am a ' + only[0].en, only), readingsFor: () => A.Gen.readingsFor(only), talkFor: () => A.Gen.talkFor(only) };
  Object.entries(tries).forEach(([name, f]) => { try { f(); } catch (e) { bad.push(name + ': ' + e.message); } });
  check('chỉ có từ của kho: tạo bài đọc, điền từ, nghe không lỗi', !bad.length, bad.join('; '));
  check('luyện đủ 3 kỹ năng thì từ của kho lên cấp như từ của bài học', ['m', 'l', 's'].map((s) => A.creditSkill(K[0].id, s, 1, true)).pop().after === 3 && A.levelOf(K[0].id) === 3);
}

if (failed) { console.error(`${failed} kiểm thử KHÔNG đạt (${passed} đạt).`); process.exit(1); }
console.log(`Tất cả ${passed} kiểm thử đều đạt.`);
