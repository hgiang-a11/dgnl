// Kiểm thử quy tắc lên cấp theo 3 kỹ năng (creditSkill trong www/js/core.js) và phần chuyển dữ liệu cũ.
// Chạy: npm test
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const js = join(dirname(fileURLToPath(import.meta.url)), '..', 'www', 'js');
const FILES = ['content/a0.js', 'content/a1.js', 'content/readings.js', 'content/talks.js', 'content/pos.js', 'content/stories.js', 'content/course.js', 'core.js'];
// Nạp core.js với một bộ nhớ (localStorage) giả, có thể đặt sẵn dữ liệu cũ
function boot(saved) {
  const store = new Map(saved ? [['hoc-tieng-anh-v1', JSON.stringify(saved)]] : []);
  const localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
  const window = { localStorage };
  const ctx = vm.createContext({ window, localStorage, console, setTimeout, clearTimeout });
  for (const f of FILES) vm.runInContext(readFileSync(join(js, f), 'utf8'), ctx, { filename: f });
  return window.Core;
}

let failed = 0, passed = 0;
function check(name, cond, info) {
  if (cond) { passed++; return; }
  failed++;
  console.error('  ✗ ' + name + (info ? '  → ' + info : ''));
}

console.log('Lên cấp theo 3 kỹ năng:');
{
  const { S, creditSkill, nextLevel, skillsOf } = boot();
  const add = (id, level) => { S.words[id] = { level, due: 0, ok: 0, bad: 0 }; };
  // Bảng quy tắc
  check('Từ mới + Dễ → Đã học', nextLevel(1, 1) === 2);
  check('Đã học + Dễ → Đã ôn', nextLevel(2, 1) === 3);
  check('Đã ôn + Dễ → vẫn Đã ôn (chặn ở mốc)', nextLevel(3, 1) === 3);
  check('Đã ôn + Trung bình → Đã thuộc', nextLevel(3, 2) === 4);
  check('Đã thuộc + Trung bình → vẫn Đã thuộc (chặn ở mốc)', nextLevel(4, 2) === 4);
  check('Đã thuộc + Khó → Thông thạo', nextLevel(4, 3) === 5);
  check('Từ mới + Khó → nhảy thẳng Thông thạo', nextLevel(1, 3) === 5);
  check('Từ mới + Trung bình → nhảy lên Đã thuộc', nextLevel(1, 2) === 4);
  check('Thông thạo + Dễ → không xuống cấp', nextLevel(5, 1) === 5);

  // Chưa đủ 3 kỹ năng: chưa lên cấp
  add('L1-1', 1);
  creditSkill('L1-1', 'm', 3, true);
  creditSkill('L1-1', 'l', 3, true);
  check('mới làm 2 kỹ năng → chưa lên cấp', S.words['L1-1'].level === 1);
  check('vòng đang làm ghi đúng độ khó', JSON.stringify(skillsOf('L1-1').rd) === '{"m":3,"l":3,"s":0}', JSON.stringify(skillsOf('L1-1').rd));
  // Ví dụ của yêu cầu: nghe và đọc cấp khó, nói chỉ cấp dễ → chỉ lên Đã học
  const r = creditSkill('L1-1', 's', 1, true);
  check('nghe + đọc khó, nói dễ → Đã học', S.words['L1-1'].level === 2 && r.after === 2, JSON.stringify(r));
  check('xong vòng → vòng mới trống', JSON.stringify(skillsOf('L1-1').rd) === '{"m":0,"l":0,"s":0}');
  check('mức cao nhất từng đạt của từng kỹ năng được giữ', JSON.stringify(skillsOf('L1-1').sk) === '{"m":3,"l":3,"s":1}', JSON.stringify(skillsOf('L1-1').sk));
  check('xong vòng → đặt hạn ôn tiếp theo', S.words['L1-1'].due > Date.now() - 1000);

  // Nhảy cấp: Từ mới, khó cả 3 kỹ năng → Thông thạo
  add('L1-2', 1);
  ['m', 'l', 's'].forEach((k) => creditSkill('L1-2', k, 3, true));
  check('khó cả 3 kỹ năng → Thông thạo', S.words['L1-2'].level === 5);

  // Làm sai: không lên cấp, không xóa phần đã làm của vòng
  add('L1-3', 2);
  creditSkill('L1-3', 'm', 2, true);
  const bad = creditSkill('L1-3', 'l', 2, false);
  check('làm sai → giữ cấp', bad.after === 2 && S.words['L1-3'].level === 2);
  check('làm sai → không mất phần đã làm của vòng', skillsOf('L1-3').rd.m === 2 && skillsOf('L1-3').rd.l === 0);
  check('làm sai → đến hạn ôn ngay', S.words['L1-3'].due <= Date.now());
  // Trong một vòng làm cùng kỹ năng nhiều lần: lấy độ khó cao nhất
  creditSkill('L1-3', 'm', 1, true);
  check('cùng kỹ năng nhiều lần → giữ độ khó cao nhất', skillsOf('L1-3').rd.m === 2);
  creditSkill('L1-3', 'l', 2, true);
  creditSkill('L1-3', 's', 2, true);
  check('Đã học + vòng Trung bình → Đã thuộc', S.words['L1-3'].level === 4);
  // Kỹ năng lạ / từ chưa có trong kho: bỏ qua
  check('kỹ năng không hợp lệ → bỏ qua', creditSkill('L1-3', 'x', 1, true) === null);
  check('từ chưa có trong kho → bỏ qua', creditSkill('L9-9', 'm', 1, true) === null);
}

console.log('Chuyển dữ liệu cũ:');
{
  // Dữ liệu bản 2.3.20: ngữ pháp 3 độ khó, từ chưa có thông tin kỹ năng
  const old = {
    v: 2, words: { 'L1-1': { level: 4, due: 0, ok: 3, bad: 0 } }, extra: [], lessonsDone: ['A0-01', 'A0-02', 'A0-03'], lessonDays: {}, days: {},
    parts: { 'A0-01': [true, true, true], 'A0-02': [true, false, false], 'A0-03': [true, true, false] },
    streak: { count: 2, last: '' }, gram: { g01: { level: 3, ok: 9, total: 10 }, g02: { level: 1, ok: 0, total: 0 }, g03: { level: 1, ok: 0, total: 0 } },
    stars: {}, recent: [], lastStory: '', set: { goal: 20 },
  };
  const { S, skillsOf, levelOf } = boot(old);
  check('phiên bản dữ liệu lên 3', S.v === 3);
  check('ngữ pháp độ khó cũ 3 → Đã thuộc', S.gram.g01.level === 4, S.gram.g01.level);
  check('ngữ pháp chưa học phần Ngữ pháp → Mới', S.gram.g02.level === 1, S.gram.g02.level);
  check('ngữ pháp đã học phần Ngữ pháp → Đã học', S.gram.g03.level === 2, S.gram.g03.level);
  check('cấp của từ giữ nguyên', levelOf('L1-1') === 4);
  check('từ cũ chưa có kỹ năng → coi như chưa làm', JSON.stringify(skillsOf('L1-1').rd) === '{"m":0,"l":0,"s":0}');
  check('mục tiêu ngày giữ nguyên', S.set.goal === 20);
  check('không chạy lại phần chuyển của bản đầu tiên', S.parts['A0-02'][1] === false);
}
{
  // Dữ liệu đã ở bản 3: không chuyển lần nữa
  const cur = { v: 3, words: {}, extra: [], lessonsDone: [], lessonDays: {}, days: {}, parts: {}, streak: { count: 0, last: '' }, gram: { g01: { level: 2, ok: 0, total: 0 } }, stars: {}, recent: [], lastStory: '', set: {} };
  const { S } = boot(cur);
  check('dữ liệu bản 3 giữ nguyên cấp ngữ pháp', S.gram.g01.level === 2, S.gram.g01.level);
}

console.log(failed ? `\nKhông đạt: ${failed} lỗi, ${passed} đúng.` : `Tất cả ${passed} kiểm thử đều đạt.`);
process.exit(failed ? 1 : 0);
