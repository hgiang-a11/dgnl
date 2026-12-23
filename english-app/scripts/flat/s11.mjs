// Cảnh bài 11–15: ngày trong tuần, thói quen, nghề nghiệp, nơi chốn, quần áo
import { P, C, E, R, Pth, L, Ln, T, at, g, svg, ground, person, head, star, heart, spark, CAST } from './kit.mjs';
import * as O from './objs.mjs';
import { table, chair, bed } from './s06.mjs';

// Tờ lịch lớn của một thứ: đầu đỏ, chữ "THỨ" + số to; dải tuần bên dưới tô ngày đó
const DAYS = ['2', '3', '4', '5', '6', '7', 'CN'];
const DAY_COLORS = [P.blue, P.red, P.green, P.purple, P.orange, P.teal, P.pink];
function dayPage(i, icon) {
  const c = DAY_COLORS[i];
  const big = i === 6 ? at(76, 112, 1, T(0, 0, 'CHỦ', 26, c) + T(0, 30, 'NHẬT', 26, c)) : at(76, 110, 1, T(0, 0, 'THỨ', 20, P.grey2) + T(0, 44, DAYS[i], 54, c));
  const page = at(76, 100, 1, R(-50, -58, 100, 116, 14, 'rgba(0,0,0,.12)', ' transform="translate(4 5)"') + R(-50, -58, 100, 116, 14, P.white) + Pth('M-50 -44Q-50 -58 -36 -58H36Q50 -58 50 -44V-30H-50Z', c) + C(-26, -58, 5, P.ink2) + C(26, -58, 5, P.ink2) + R(-29, -68, 6, 18, 3, P.grey2) + R(23, -68, 6, 18, 3, P.grey2));
  let strip = '';
  DAYS.forEach((d, k) => {
    const x = 22 + k * 26, on = k === i;
    strip += R(x - 11, 166, 22, 22, 7, on ? c : 'rgba(255,255,255,.7)') + T(x, 182, d, d === 'CN' ? 9 : 12, on ? P.white : P.grey2);
  });
  return svg(page + big + at(160, 118, 1, C(0, 0, 30, P.white, ' opacity=".7"') + icon) + strip);
}
// Ba tờ lịch: hôm qua · hôm nay · ngày mai; tô tờ cần nói
function threeDays(which) {
  const cols = [P.grey2, P.grey2, P.grey2];
  const xs = [42, 100, 158];
  let s = '';
  xs.forEach((x, k) => {
    const on = k === which;
    const sc = on ? 1.1 : .78;
    s += at(x, 96, sc, R(-26, -30, 52, 60, 9, 'rgba(0,0,0,.1)', ' transform="translate(3 4)"') + R(-26, -30, 52, 60, 9, on ? P.white : '#f1ece2') + Pth('M-26 -21Q-26 -30 -17 -30H17Q26 -30 26 -21V-14H-26Z', on ? [P.purple, P.red, P.green][k] : '#cfc6b6') + T(0, 18, String(14 + k), 26, on ? P.ink : '#bfb6a6'));
  });
  if (which === 0) s += Ln('M150 156H62', P.purple, 7) + Pth('M50 156l16 -12v24z', P.purple);
  if (which === 2) s += Ln('M50 156H138', P.green, 7) + Pth('M150 156l-16 -12v24z', P.green);
  if (which === 1) s += at(100, 32, 1, Pth('M0 22C-12 6 -16 0 -16 -8A16 16 0 0 1 16 -8C16 0 12 6 0 22Z', P.red) + C(0, -8, 6, P.white)) + R(70, 150, 60, 10, 5, P.red, ' opacity=".9"');
  return svg(s);
}
// Khung bầu trời theo giờ trong ngày
export const skyPanel = (top, bottom, inner, groundC = '#7cc66a') => `<defs><linearGradient id="sk${top.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>` + R(18, 22, 164, 150, 28, `url(#sk${top.slice(1)})`) + inner + Pth('M18 140Q70 124 120 136Q160 128 182 136V144Q182 172 154 172H46Q18 172 18 144Z', groundC);
export const meal = (x, y, s, food) => at(x, y, s, O.plate(0, 0, 1, 40) + food);
// Mũ/khăn cho nghề nghiệp (vẽ theo tọa độ của đầu)
export const HATS = {
  chef: Pth('M-18 -22H18V-34H-18Z', P.white) + C(-12, -40, 10, P.white) + C(0, -46, 12, P.white) + C(12, -40, 10, P.white) + R(-18, -26, 36, 6, 2, '#e6ebf3'),
  nurse: Pth('M-16 -26H16L12 -38H-12Z', P.white) + R(-3, -36, 6, 10, 1, P.red) + R(-6, -33, 12, 4, 1, P.red),
  hard: Pth('M-27 -10C-27 -36 27 -36 27 -10Z', P.yellow) + R(-31, -12, 62, 7, 3, P.yellow2) + R(-4, -36, 8, 26, 3, P.yellow2),
  straw: E(0, -18, 38, 8, '#f3cf72') + Pth('M-20 -18C-20 -40 20 -40 20 -18Z', '#e8bb52') + R(-20, -22, 40, 5, 2, P.red),
  cap: Pth('M-24 -14C-24 -38 24 -38 24 -14Z', P.blue) + Pth('M18 -16h22q2 6 -4 6h-18z', P.blue2),
  grad: Pth('M-30 -30L0 -42L30 -30L0 -18Z', P.ink) + R(-14, -28, 28, 10, 2, P.ink) + Ln('M24 -30v16', P.yellow, 2),
};
const who = (base, over) => ({ ...CAST[base], ...over });

export default function () {
  const s = {};
  // ===== Bài 11: ngày trong tuần (icon nhỏ lấy từ câu ví dụ) =====
  const icons = [
    at(0, 4, .62, O.bag(0, 0, 1, P.blue, P.blue2)),
    at(0, 0, .6, O.book(0, 0, 1, P.red, P.red2)),
    at(0, 4, .45, O.bowl(0, 0, 1, P.blue, Pth('M-28 -4C-28 -22 28 -22 28 -4Z', P.white))),
    O.pencil(0, 2, .7, 30),
    at(0, 2, .48, O.mug(0, 0, 1, P.red, '#5b3520', P.red2)),
    at(0, -4, .5, O.cloud(0, 0, 1, '#9aa9c4') + O.drop(-12, 28, 1, P.blue) + O.drop(10, 30, 1, P.blue)),
    at(0, 0, .8, O.moon(0, 0, .7) + T(18, -10, 'z', 12, P.blue)),
  ];
  ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].forEach((d, i) => { s[d] = dayPage(i, icons[i]); });
  s.yesterday = threeDays(0);
  s.today = threeDays(1);
  s.tomorrow = threeDays(2);

  // ===== Bài 12: thói quen hằng ngày =====
  s.breakfast = svg(skyPanel('#ffd6a0', '#fff1d0', O.sun(56, 120, .7)) + table(100, 184, 1.2) + meal(84, 112, .9, O.friedEgg(0, -6, .7)) + O.glass(130, 98, .5, P.white, .8) + O.bread(124, 116, .4));
  s.lunch = svg(skyPanel('#7fd0ff', '#d6f0ff', O.sun(100, 52, .7)) + table(100, 184, 1.2) + O.bowl(80, 108, .6, P.red, Pth('M-28 -4C-28 -22 28 -22 28 -4Z', P.white)) + meal(130, 116, .65, at(0, -6, 1, E(-8, 0, 10, 6, '#c97a3a') + E(8, -2, 9, 6, P.green))));
  s.dinner = svg(skyPanel('#2f3a6b', '#5a4c8e', O.moon(150, 56, .6) + star(60, 50, 4, P.white) + star(96, 40, 3, P.white)) + table(100, 184, 1.2) + meal(100, 114, .9, at(0, -8, 1, E(0, 0, 16, 9, '#c97a3a') + E(-10, -4, 6, 5, P.green) + E(10, -4, 5, 4, P.red))) + at(60, 100, 1, R(-3, -18, 6, 20, 2, P.white) + E(0, -22, 3, 5, P.orange)) + at(146, 100, 1, R(-3, -18, 6, 20, 2, P.white) + E(0, -22, 3, 5, P.orange)));
  s.afternoon = svg(skyPanel('#8fd0ff', '#ffe2a8', O.sun(140, 88, .65)) + O.clock(62, 74, .7, 3, 0, P.white, P.orange) + person('lan', 74, 170, .7, { pose: 'walk', mouth: 'smile' }) + O.tree(150, 150, .6));
  s.evening = svg(skyPanel('#ff8a5c', '#ffd27a', at(100, 128, 1, C(0, 0, 30, P.yellow, ' opacity=".9"')) + O.cloud(150, 58, .5, '#ffb38a')) + O.clock(56, 64, .62, 7, 0, P.white, P.purple) + at(100, 172, 1, R(-60, -30, 40, 30, 3, '#5a4c8e') + R(-14, -44, 30, 44, 3, '#6d5ca8') + R(26, -24, 36, 24, 3, '#5a4c8e') + R(-8, -36, 6, 6, 1, P.yellow) + R(4, -24, 6, 6, 1, P.yellow) + R(-52, -20, 6, 6, 1, P.yellow)));
  s.night = svg(skyPanel('#14183a', '#2f3a6b', O.moon(130, 70, 1) + star(52, 48, 5, P.yellow) + star(80, 84, 3.5, P.white) + star(160, 120, 3, P.white) + star(150, 40, 3, P.white) + star(40, 104, 3, P.white), '#2b4a3a') + O.zz(64, 146, 1.1));
  s.early = svg(skyPanel('#ffc58f', '#fff3d6', at(100, 140, 1, C(0, 0, 26, P.yellow)) + O.cloud(150, 60, .5)) + O.clock(58, 66, .66, 6, 0, P.white, P.green) + person('lan', 128, 170, .85, { pose: 'cheer', eyes: 'happy', mouth: 'big' }) + O.check(166, 46, 14));
  s.late = svg(ground(100, 184, 76) + O.clock(150, 56, .8, 9, 30, P.white, P.red) + person('nam', 82, 184, 1.15, { pose: 'run', brows: 'sad', mouth: 'open', rot: 10, item: '' }) + O.bag(62, 110, .45, P.red, P.red2) + O.sweat(110, 62, 1.2) + O.motion(26, 110, -1) + Ln('M128 22l4 -8M150 16v-8M172 22l-4 -8', P.red, 3));
  s['get-up'] = svg(ground(100, 184, 86) + bed(110, 178, 1.05, P.green) + person('nam', 82, 140, .95, { pose: 'cheer', eyes: 'closed', mouth: 'big', armsBehind: false }) + R(30, 120, 120, 34, 12, P.green) + R(30, 120, 120, 9, 8, 'rgba(255,255,255,.3)') + O.clock(164, 92, .45, 6, 30, P.white, P.red) + Ln('M150 66l-4 -6M164 62v-7M178 66l4 -6', P.red, 2.6) + O.sun(40, 40, .45));
  s['o-clock'] = svg(O.clock(100, 100, 2.2, 3, 0, P.white, P.blue) + spark(160, 40, .9) + spark(40, 160, .7));

  // ===== Bài 13: nghề nghiệp =====
  const board = at(140, 90, 1, R(-46, -40, 92, 68, 8, '#8a5530') + R(-40, -34, 80, 56, 4, '#2f6b4f') + T(-18, -6, 'A', 18, P.white) + T(2, -6, 'B', 18, P.yellow) + T(22, -6, 'C', 18, P.pink) + Ln('M-28 8h56', 'rgba(255,255,255,.6)', 2.6));
  s.teacher = svg(ground(100, 184, 80) + board + person(who('mom', { top: P.purple, top2: P.purple2, low: P.purple, low2: P.purple2, glasses: true }), 58, 184, 1.08, { pose: 'point', mouth: 'open', limbs: { ar: [100, 95] } }));
  s.doctor = svg(ground() + person(who('dad', { top: P.white, top2: '#dfe5ee', low: P.navy }), 96, 184, 1.22, { pose: 'hold', mouth: 'smile', item: '' }) + Ln('M84 92q0 22 12 24q12 -2 12 -24', P.ink2, 2.6) + C(96, 116, 4, P.grey2) + R(106, 100, 10, 12, 2, P.blue) + at(158, 64, 1, R(-18, -6, 36, 12, 4, P.red) + R(-6, -18, 12, 36, 4, P.red)));
  s.student = svg(ground() + person(who('nam', {}), 100, 184, 1.28, { pose: 'wave', mouth: 'big', hat: '' }) + at(68, 108, .5, O.bag(0, 0, 1, P.red, P.red2)) + O.book(150, 150, .6, P.green, P.green2));
  s.nurse = svg(ground() + person(who('lan', { top: P.pink, top2: P.pink2, low: P.white, low2: '#dfe5ee', lowType: 'skirt' }), 100, 184, 1.28, { pose: 'hold', mouth: 'smile', hat: HATS.nurse }) + at(146, 120, 1, R(-10, -14, 20, 28, 4, P.white) + R(-3, -10, 6, 14, 1, P.red) + R(-7, -6, 14, 6, 1, P.red)));
  s.farmer = svg(R(18, 130, 164, 52, 20, '#9be15d') + Ln('M30 150h20M70 158h22M110 150h22M150 158h20M40 170h22M90 172h22M140 170h20', P.green2, 3) + person(who('dad', { top: P.green, top2: P.green2, low: P.brown, low2: P.brown2, glasses: false }), 96, 184, 1.18, { pose: 'give', mouth: 'smile', hat: HATS.straw, item: at(0, 0, 1, R(-2, -40, 4, 70, 2, P.brown2) + Pth('M-2 26h-14l2 10h12z', P.grey2)) }));
  s.driver = svg(ground(100, 186, 84) + at(100, 168, 1, R(-78, -40, 156, 40, 16, P.red) + Pth('M-50 -40L-36 -76H36L52 -40Z', P.red) + Pth('M-42 -42L-32 -70H-4V-42Z', '#bfe6ff') + Pth('M4 -42V-70H32L44 -42Z', '#bfe6ff') + C(-46, 0, 16, P.ink) + C(-46, 0, 7, P.grey) + C(46, 0, 16, P.ink) + C(46, 0, 7, P.grey) + R(64, -32, 12, 8, 3, P.yellow)) + at(126, 128, .62, head(CAST.nam, { mouth: 'smile', look: 3, hat: HATS.cap })) + C(150, 140, 9, 'none', ` stroke="${P.ink2}" stroke-width="4"`));
  s.cook = svg(ground() + person(who('dad', { top: P.white, top2: '#dfe5ee', glasses: false, low: P.ink2 }), 86, 184, 1.22, { pose: 'give', mouth: 'big', hat: HATS.chef, item: at(16, -4, 1, E(0, 0, 20, 7, P.ink) + R(18, -3, 24, 6, 3, P.ink2) + E(0, -6, 12, 5, P.yellow)) }) + O.steam(122, 80, .8, 'rgba(160,170,190,.6)'));
  s.singer = svg(ground() + person('lan', 94, 184, 1.26, { pose: 'phone', eyes: 'closed', mouth: 'open', item: at(0, 0, 1, R(-3, 0, 6, 26, 3, P.ink2) + C(0, -4, 8, P.grey2)) }) + at(150, 60, 1, Ln('M0 0v-24l14 -4v24', P.purple, 3.6) + E(-4, 0, 6, 4.6, P.purple) + E(10, -4, 6, 4.6, P.purple)) + at(40, 80, 1, Ln('M0 0v-22l8 6', P.pink, 3.6) + E(-4, 0, 6, 4.6, P.pink)) + spark(160, 110, .7, P.yellow));
  s.worker = svg(ground() + at(150, 176, 1, R(-30, -16, 28, 14, 2, '#d9684a') + R(2, -16, 28, 14, 2, '#d9684a') + R(-16, -32, 28, 14, 2, '#c95a3c')) + person(who('nam', { top: P.orange, top2: P.orange2, low: P.navy }), 82, 184, 1.22, { pose: 'give', mouth: 'smile', hat: HATS.hard, item: at(0, 0, 1, R(-3, -26, 6, 30, 2, P.grey2) + Pth('M-12 -34h24v10h-24z', P.grey)) }) + R(68, 90, 28, 8, 2, P.yellow, ' opacity=".9"'));
  s.job = svg(ground(100, 184, 60) + at(100, 128, 1.5, R(-40, -22, 80, 54, 10, P.brown) + R(-40, -22, 80, 20, 10, '#c98a4f') + Pth('M-14 -22v-10q0 -6 6 -6h16q6 0 6 6v10', 'none', ` stroke="${P.brown2}" stroke-width="5"`) + R(-8, -6, 16, 10, 3, P.yellow)) + at(40, 52, .55, head(CAST.dad, { hat: HATS.chef })) + at(100, 36, .55, head(CAST.lan, { hat: HATS.nurse })) + at(160, 52, .55, head(CAST.nam, { hat: HATS.hard })));

  // ===== Bài 14: nơi chốn =====
  const bld = (x, y, w, h, wall, roof, inner = '') => R(x - w / 2, y - h, w, h, 6, wall) + (roof ? Pth(`M${x - w / 2 - 6} ${y - h + 2}L${x} ${y - h - 28}L${x + w / 2 + 6} ${y - h + 2}Z`, roof) : '') + inner;
  const wins = (x0, y0, cols, rows, gap = 22, c = P.sky) => { let w = ''; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) w += R(x0 + i * gap, y0 + j * gap, 14, 14, 3, c); return w; };
  s.school = svg(ground(100, 184, 86) + bld(100, 180, 140, 80, '#ffe2a8', P.red, wins(42, 112, 2, 2) + wins(130, 112, 2, 2) + R(88, 136, 24, 44, 4, P.brown) + O.clock(100, 96, .36, 8, 0, P.white, P.blue)) + Ln('M150 72V34', P.ink2, 3) + Pth('M150 34h24l-6 8l6 8h-24z', P.red));
  s.hospital = svg(ground(100, 184, 86) + bld(100, 180, 140, 110, P.white, '', wins(42, 104, 2, 3, 22, '#bfe6ff') + wins(130, 104, 2, 3, 22, '#bfe6ff') + R(84, 140, 32, 40, 4, P.sky) + Ln('M100 140v40', P.white, 2)) + C(100, 56, 22, P.white) + R(93, 40, 14, 32, 3, P.red) + R(84, 49, 32, 14, 3, P.red));
  s.market = svg(ground(100, 184, 86) + R(26, 100, 148, 82, 6, '#c98a4f') + Pth('M18 70H182L174 100H26Z', P.red) + [0, 1, 2, 3, 4, 5, 6, 7].map((k) => Pth(`M${18 + k * 20.5} 70h10.2l-1 30h-10.2z`, P.white)).join('') + R(34, 120, 132, 36, 6, '#a76a35') + O.apple(52, 118, .45) + O.apple(66, 116, .45) + at(100, 116, 1, C(-8, 0, 8, P.orange) + C(8, 0, 8, P.orange) + C(0, -8, 8, P.orange)) + at(140, 118, .5, Pth('M-24 4Q-10 -8 0 -24Q8 -6 24 6Q4 12 -24 4Z', P.yellow) + Pth('M-20 6Q0 -4 18 6Z', P.yellow2)));
  s.park = svg(R(18, 120, 164, 62, 26, '#9be15d') + Pth('M70 182Q90 150 130 120H144Q110 150 100 182Z', '#f3d9a8') + O.tree(46, 140, .9) + O.tree(160, 124, .7, '#58d07a', P.green) + at(120, 166, 1, R(-26, -16, 52, 6, 3, P.brown) + R(-26, -8, 52, 6, 3, P.brown) + R(-22, -2, 4, 12, 2, P.ink2) + R(18, -2, 4, 12, 2, P.ink2)) + O.flower(80, 140, .5, P.red) + O.flower(170, 168, .5, P.yellow, P.orange) + O.sun(150, 46, .55) + O.cloud(66, 52, .55));
  s.shop = svg(ground(100, 184, 80) + R(30, 70, 140, 112, 8, P.white) + R(30, 70, 140, 16, 6, P.teal) + Pth('M22 86H178L172 108H28Z', P.teal) + [0, 1, 2, 3, 4, 5].map((k) => Pth(`M${22 + k * 26} 86h13l-1 22h-13z`, P.white)).join('') + R(42, 118, 62, 56, 4, '#bfe6ff') + R(116, 118, 42, 64, 4, P.teal2) + C(150, 150, 3, P.yellow) + at(62, 160, .5, O.bag(0, 0, 1, P.pink, P.pink2)) + at(88, 160, .4, O.gift(0, 0, 1)) + R(66, 50, 68, 18, 8, P.yellow) + at(100, 59, 1, Pth('M-12 -4h24l-4 10h-16z', P.white) + C(-8, 9, 2.4, P.white) + C(8, 9, 2.4, P.white)));
  s.bank = svg(ground(100, 184, 86) + Pth('M24 72L100 30L176 72Z', '#9aa9c4') + R(28, 70, 144, 12, 3, '#c9d2e3') + [46, 78, 110, 142].map((x) => R(x, 84, 14, 76, 4, P.white)).join('') + R(22, 160, 156, 16, 4, '#c9d2e3') + C(100, 56, 12, P.yellow) + T(100, 62, '$', 16, P.yellow2) + at(160, 150, .8, C(0, 0, 14, P.yellow) + C(0, 0, 10, 'none', ` stroke="${P.yellow2}" stroke-width="2"`)));
  s.restaurant = svg(ground(100, 184, 86) + R(26, 64, 148, 118, 8, '#ffe2a8') + Pth('M18 64H182L174 90H26Z', P.red) + R(38, 104, 50, 44, 6, '#bfe6ff') + R(112, 104, 50, 78, 4, P.brown) + C(152, 144, 3, P.yellow) + at(100, 46, 1, C(0, 0, 18, P.white) + Ln('M-6 -10v20M-10 -10v6q0 4 4 4q4 0 4 -4v-6M6 -10q6 4 0 12v8', P.ink2, 2.4)) + at(63, 136, 1, E(0, 0, 18, 5, P.white) + E(0, -3, 10, 5, P.orange)));
  s.street = svg(R(18, 96, 164, 86, 20, '#6c7490') + R(18, 132, 164, 6, 3, P.white, ' opacity=".8"') + [0, 1, 2, 3, 4].map((k) => R(66 + k * 14, 150, 8, 30, 2, P.white)).join('') + R(18, 84, 164, 14, 6, '#c9d2e3') + at(66, 128, .5, R(-60, -28, 120, 28, 12, P.blue) + Pth('M-40 -28L-26 -54H30L44 -28Z', P.blue) + R(-30, -50, 56, 20, 4, '#bfe6ff') + C(-34, 0, 12, P.ink) + C(34, 0, 12, P.ink)) + at(150, 90, 1, R(-2, -64, 4, 64, 2, P.ink2) + Pth('M-2 -64q0 -8 10 -8h6', 'none', ` stroke="${P.ink2}" stroke-width="4"`) + E(16, -70, 6, 4, P.yellow)) + at(40, 86, 1, R(-14, -60, 28, 60, 3, '#ffb38a') + wins(-10, -52, 2, 2, 12, '#fff3d6')));
  s.home = svg(ground(100, 184, 76) + O.house(100, 140, 1.5, '#ffe2a8', P.red, P.brown) + heart(100, 58, 1.2, P.white));
  s.city = svg(R(18, 70, 164, 112, 24, '#cfe9ff') + R(30, 90, 30, 92, 4, P.blue) + wins(36, 98, 2, 3, 12, '#bfe6ff') + R(64, 54, 32, 128, 4, P.purple) + wins(70, 62, 2, 5, 12, '#e4d6ff') + R(100, 100, 30, 82, 4, P.teal) + wins(106, 108, 2, 3, 12, '#c7f3ec') + R(134, 74, 36, 108, 4, P.orange) + wins(140, 82, 2, 4, 14, '#ffe2a8') + R(18, 170, 164, 14, 6, '#6c7490') + O.sun(160, 46, .4));

  // ===== Bài 15: quần áo =====
  const shirt = (c, c2) => Pth('M-20 -40L-44 -28L-36 -6L-24 -12V40H24V-12L36 -6L44 -28L20 -40Q0 -30 -20 -40Z', c) + Pth('M-20 -40Q0 -30 20 -40L10 -28L0 -20L-10 -28Z', c2) + Ln('M0 -20v58', c2, 2) + C(0, -6, 2.4, P.white) + C(0, 8, 2.4, P.white) + C(0, 22, 2.4, P.white) + R(10, -6, 10, 10, 2, c2, ' opacity=".6"');
  s.shirt = svg(ground(100, 184, 56) + at(100, 104, 1.7, shirt(P.blue, P.blue2)));
  s.dress = svg(ground(100, 184, 56) + at(100, 104, 1.6, Pth('M-14 -44h28l2 16q12 8 6 20l18 50Q0 52 -34 42L-16 -8q-6 -12 6 -20Z', P.pink) + Pth('M-16 -8L-34 42Q-20 46 -8 46L0 -6Z', P.pink2, ' opacity=".4"') + R(-18, -12, 36, 6, 3, P.purple) + C(-10, 16, 3, P.white) + C(8, 26, 3, P.white) + C(-2, 34, 3, P.white) + C(18, 40, 3, P.white)));
  s.shoe = svg(ground(100, 176, 70) + at(100, 140, 1.5, Pth('M-46 18V-8Q-46 -20 -34 -20H-16L-4 -6L20 2Q46 8 48 18Z', P.red) + Pth('M-16 -20L-4 -6L-20 -6Z', P.white) + R(-48, 14, 98, 10, 5, P.white) + Ln('M-10 -12l6 6M-4 -16l8 6', P.white, 2.6) + R(-46, -8, 14, 20, 4, P.red2, ' opacity=".4"')));
  s.hat = svg(ground(100, 176, 70) + at(100, 128, 1.6, E(0, 18, 54, 12, P.yellow2) + Pth('M-30 18C-30 -26 30 -26 30 18Z', P.yellow) + R(-30, 4, 60, 10, 3, P.red) + E(-10, -6, 6, 10, 'rgba(255,255,255,.35)')));
  s.coat = svg(ground(100, 184, 56) + at(100, 104, 1.55, Pth('M-18 -44L-46 -30L-42 40H-26V44H26V40H42L46 -30L18 -44L0 -34Z', P.orange) + Pth('M-18 -44L0 -34L18 -44L12 -24L0 -16L-12 -24Z', P.orange2) + Ln('M0 -16v60', P.orange2, 3) + C(-6, -2, 3, P.brown) + C(-6, 14, 3, P.brown) + C(-6, 30, 3, P.brown) + R(-38, 10, 14, 10, 3, P.orange2) + R(24, 10, 14, 10, 3, P.orange2)));
  s.sock = svg(ground(100, 184, 50) + at(100, 104, 1.6, Pth('M-14 -44H14V12L30 26Q38 34 30 42Q24 48 12 44L-10 30Q-14 26 -14 18Z', P.white) + R(-14, -44, 28, 10, 3, P.red) + R(-14, -28, 28, 6, 2, P.blue) + R(-14, -16, 28, 6, 2, P.red) + Pth('M18 30Q30 32 30 42Q24 48 12 44Z', P.blue)));
  s.jeans = svg(ground(100, 184, 56) + at(100, 104, 1.6, Pth('M-28 -44H28L32 50H8L0 -6L-8 50H-32Z', '#3f6fc0') + R(-28, -44, 56, 10, 2, '#2f589e') + Ln('M0 -34v26', '#2f589e', 2) + Ln('M-22 -30q8 8 16 0M22 -30q-8 8 -16 0', '#2f589e', 2) + C(0, -39, 2.4, P.yellow)));
  s.bag = svg(ground(100, 184, 60) + O.bag(100, 120, 1.7, P.purple, P.purple2));
  s.clothes = svg(Ln('M20 46H180', P.ink2, 4) + at(52, 106, .9, Ln('M0 -58v-10', P.ink2, 3) + shirt(P.blue, P.blue2)) + at(104, 100, .85, Ln('M0 -50v-14', P.ink2, 3) + Pth('M-14 -44h28l2 16q12 8 6 20l18 50Q0 52 -34 42L-16 -8q-6 -12 6 -20Z', P.pink)) + at(156, 104, .82, Ln('M0 -52v-12', P.ink2, 3) + Pth('M-28 -44H28L32 50H8L0 -6L-8 50H-32Z', '#3f6fc0')));
  s.wear = svg(ground() + person('lan', 96, 184, 1.26, { pose: 'holdUp', eyes: 'happy', mouth: 'big', hat: at(0, -16, 1, E(0, -10, 34, 7, P.yellow2) + Pth('M-20 -10C-20 -38 20 -38 20 -10Z', P.yellow) + R(-20, -18, 40, 6, 2, P.red)) }) + spark(156, 40, .8) + spark(40, 60, .6) + Ln('M58 52q-6 -10 0 -18M136 52q6 -10 0 -18', P.orange, 3));
  return s;
}
