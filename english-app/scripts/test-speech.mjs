// Kiểm thử bộ chấm đọc từ và câu (speechScore, wordEq, scoreHeard, speechPass trong www/js/core.js)
// và phần bật micro (Voice.listen) với bộ nhận giọng Android giả lập.
// Chạy: npm test  (không cần trình duyệt; nạp nội dung khóa học và core.js trong một môi trường giả lập)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
import { contentFiles } from './content-files.mjs';

const js = join(dirname(fileURLToPath(import.meta.url)), '..', 'www', 'js');
const window = {};
const ctx = vm.createContext({ window, console, setTimeout, clearTimeout });
for (const f of [...contentFiles(), 'core.js']) {
  vm.runInContext(readFileSync(join(js, f), 'utf8'), ctx, { filename: f });
}
const { SPEECH, speechScore, scoreHeard, speechPass, wordEq, Voice } = window.Core;

let failed = 0, passed = 0;
function check(name, cond, info) {
  if (cond) { passed++; return; }
  failed++;
  console.error('  ✗ ' + name + (info ? '  → ' + info : ''));
}
// "đọc" câu target, máy nghe được heard → mong đợi đạt / không đạt
function expectPass(target, heard, want) {
  const r = speechScore(target, heard);
  check(`"${target}" / "${heard}" ${want ? 'đạt' : 'không đạt'}`, r.pass === want, `đúng ${r.correct}/${r.total} (${r.pct}%), pass=${r.pass}`);
  return r;
}

console.log('Chấm đọc từ và câu:');
// Yêu cầu: không đạt
expectPass('think', 'thin', false);
expectPass('nice', 'nine', false);
expectPass('friends', 'friend', false);
const fine = expectPass('I have five books', 'I have fine book', false);
// Yêu cầu: đạt
expectPass('I have five books', 'I have 5 books', true);
expectPass('two', 'too', true);
expectPass('I am Lan', "I'm Lan", true);

// Bổ sung: chuẩn hóa số, viết tắt, từ đồng âm
expectPass("I'm fine", 'I am fine', true);
expectPass("I can't swim", 'I cannot swim', true);
// Bộ nhận giọng có khi viết thiếu dấu ' (dont, its, theyre); chữ trùng với từ khác thì giữ nguyên (well, were)
expectPass("I don't like tea", 'I dont like tea', true);
expectPass('It is cold', 'its cold', true);
expectPass("They're my friends", 'theyre my friends', true);
expectPass("What's your name", 'whats your name', true);
expectPass('We were late', 'we were late', true);
expectPass('We are late', 'were late', false);
expectPass('I will go home', "I'll go home", true);
expectPass("You should've called me", 'you should have called me', true);
// 's là is hoặc has, 'd là would hoặc had: tùy từ đứng sau
expectPass('It has been raining', "It's been raining", true);
expectPass('She has finished her homework', 'shes finished her homework', true);
expectPass("I'd already left", 'I had already left', true);
expectPass("I'd like some tea", 'I would like some tea', true);
expectPass('He has a car', 'He is a car', false);
expectPass("It is ten o'clock", "It's 10 o'clock", true);
expectPass("seven o'clock", '7:00', true);
expectPass('I am twenty five', 'I am 25', true);
expectPass('to', 'two', true);
expectPass('no', 'know', true);
expectPass('see', 'sea', true);
expectPass('Hello, my friend.', 'hello my friend', true); // dấu câu, chữ hoa không ảnh hưởng
// Bổ sung: từ phải khớp đúng
expectPass('hello', 'hallo', false);
expectPass('book', 'books', false);
expectPass('I have five books', 'I have five book', false); // dưới 5 từ: phải đúng hết
// Tên riêng: được lệch tối đa 1/4 số chữ cái
check('tên riêng Lucky ≈ Lucki', wordEq('lucky', 'lucki') === true);
check('tên riêng Lan ≠ Lun (lệch 1/3)', wordEq('lan', 'lun') === false);
check('từ thường không được lệch (house ≠ horse)', wordEq('house', 'horse') === false);
// Câu từ 5 từ trở lên: đúng ít nhất 80%
expectPass('My father goes to the bank', 'My father goes to bank', true); // 5/6 = 83%
expectPass('My father goes to the bank', 'father goes to bank', false); // 4/6 = 67%
// Tô màu: chỉ các từ đọc đúng nằm trong hit
check('"I have fine book" → chỉ "I", "have" xanh', [...fine.hit].join(',') === '0,1', [...fine.hit].join(','));
// Xét tối đa 5 kết quả của bộ nhận giọng (kết quả chính + dự phòng), lấy kết quả tốt nhất (bản 2.3.21: nói dễ hơn)
// Danh sách từ đưa cho bộ nhận giọng: từ đã có trong từ điển, từ của bài đang mở và câu đang chờ đọc. Không nạp cả 5.000 từ
{
  const { S, lessonByNo, getWord, BANK } = window.Core, has = (v, ...t) => t.every((x) => v.includes(x));
  const n0 = Voice.vocab().length;
  check('mới cài app: danh sách rất ngắn', n0 < 20, n0);
  Voice.lesson = lessonByNo(80);
  const v = Voice.vocab(['She has finished it.']);
  check('bài đang mở: có từ, câu ví dụ, hội thoại của bài và mọi cách viết của câu chờ đọc', has(v, ...lessonByNo(80).words[0].en.toLowerCase().split(' '), 'she', 'has', "she's", 'finished', '[unk]') && v.length < 400, v.length);
  Voice.lesson = null;
  const odd = getWord(BANK[3000]).en.toLowerCase().split(/[^a-z']+/)[0];
  check('từ trong kho chưa nhận thì không có trong danh sách', !has(Voice.vocab(), odd));
  S.words[BANK[3000]] = { level: 2, due: 0, ok: 0, bad: 0 };
  check('nhận rồi thì có', has(Voice.vocab(), odd), odd);
  for (let no = 1; no <= 165; no++) lessonByNo(no).words.forEach((w, i) => { S.words[`L${no}-${i + 1}`] = { level: 2, due: 0, ok: 0, bad: 0 }; });
  const all = Voice.vocab();
  check('học hết 165 bài: chỉ các từ đã học, dưới 2.000 mục', has(all, 'kitchen') && all.length < 2000, all.length);
  Object.keys(S.words).forEach((k) => delete S.words[k]);
}

check('xét tối đa 5 kết quả', SPEECH.ALTS === 5);
const best = scoreHeard('I have five books', ['I have fine book', 'I have five books']);
check('kết quả dự phòng đúng → đạt', best.pass === true);
check('"Máy nghe được" là đúng kết quả đã chấm', best.heard === 'I have five books', best.heard);
const sixth = scoreHeard('book', ['look', 'cook', 'hook', 'took', 'nook', 'book']);
check('kết quả thứ 6 không được xét', sixth.pass === false);
check('không nghe được gì → không có kết quả', scoreHeard('hello', ['', '  ']) === null);
// Từ ghép bị tách đôi, chữ cái thay cho từ ngắn, cách viết Anh / Mỹ
expectPass('Goodbye, my friend.', 'good bye my friend', true);
expectPass('grandmother', 'grand mother', true);
expectPass('I like tea', 'I like T', true);
expectPass('My favorite color is red', 'my favourite colour is red', true);
expectPass('I have a cat', 'I have a cat', true);
expectPass('good morning', 'good morning', true);
// Ngưỡng đạt dùng chung (cũng dùng cho cả đoạn hội thoại: số câu đạt / số câu)
check('ngưỡng: 3/4 không đạt', speechPass(3, 4) === false);
check('ngưỡng: 4/4 đạt', speechPass(4, 4) === true);
check('ngưỡng: 4/5 đạt (80%)', speechPass(4, 5) === true);
check('ngưỡng: 3/5 không đạt (60%)', speechPass(3, 5) === false);

// ---------- Micro: chống "vừa bật đã tắt" ----------
// Bộ nhận giọng Android giả: mỗi lần start() lấy một phản hồi trong danh sách (lỗi hoặc các câu nghe được)
function fakeSR(script) {
  const calls = { start: 0 };
  return {
    calls,
    available: async () => ({ available: true }),
    checkPermissions: async () => ({ speechRecognition: 'granted' }),
    requestPermissions: async () => ({ speechRecognition: 'granted' }),
    stop: async () => {},
    start: async () => { const step = script[Math.min(calls.start++, script.length - 1)]; if (step instanceof Error) throw step; return { matches: step }; },
  };
}
async function listenWith(script) {
  const SR = fakeSR(script);
  window.Capacitor = { Plugins: { SpeechRecognition: SR } };
  Voice.nativeFailed = false;
  const r = await Voice.listen({ maxMs: 3000 });
  return { r, starts: SR.calls.start, info: JSON.stringify(r) + ', bật ' + SR.calls.start + ' lần' };
}
let t = await listenWith([new Error('RecognitionService busy'), ['hello']]);
check('micro báo bận lần đầu → tự thử lại và nghe được', t.r.text === 'hello' && t.starts === 2, t.info);
t = await listenWith([new Error('Client side error'), new Error('Client side error')]);
check('micro vẫn bận → nhắc chạm lại, không chuyển hẳn sang Vosk', t.r.error === 'busy' && Voice.nativeFailed === false && t.starts === 2, t.info);
t = await listenWith([new Error('No match'), ['I have five books']]);
check('vừa bật đã báo "không nghe thấy" → tự bật lại một lần', t.r.text === 'I have five books' && t.starts === 2, t.info);
t = await listenWith([new Error('No match'), new Error('No match')]);
check('vẫn không nghe thấy → trả kết quả rỗng, không bật lại mãi', t.r.text === '' && !t.r.error && t.starts === 2, t.info);
t = await listenWith([['two books', 'too books']]);
check('nghe được ngay → trả về cả danh sách, dùng kết quả đầu tiên', t.r.text === 'two books' && t.r.alts.length === 2 && t.starts === 1, t.info);

console.log(failed ? `\nKhông đạt: ${failed} lỗi, ${passed} đúng.` : `Tất cả ${passed} kiểm thử đều đạt.`);
process.exit(failed ? 1 : 0);
