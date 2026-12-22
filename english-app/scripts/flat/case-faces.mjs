// Chân dung nhân vật của các vụ án (tab Truyện), vẽ phẳng 2D cùng bộ vẽ với ảnh từ vựng. Khung 200×200, nửa người.
// Mỗi người có kiểu tóc, trang phục riêng theo nghề và tính cách trong truyện. Không vẽ chi tiết nào là manh mối.
import { P, C, E, R, Pth, L, Ln, T, at, g, svg, head, CAST } from './kit.mjs';

// ---------- Tóc thêm (đơn vị của đầu: tâm 0,0, bán kính 24) ----------
const HAIR = {
  part: { f: (h) => Pth('M-24 -2C-28 -24 -12 -33 4 -32C19 -31 27 -20 24 -1C22 -9 19 -15 15 -18C4 -14 -8 -16 -14 -23C-16 -15 -21 -8 -24 -2Z', h) },
  slick: { f: (h) => Pth('M-24 -2C-27 -20 -17 -33 0 -33C17 -33 27 -20 24 -2C22.500 -11 19 -18 14 -21.500C6 -25 -6 -25 -14 -21.500C-19 -18 -22.500 -11 -24 -2Z', h) + Ln('M-12 -27q12 -5 24 0', 'rgba(255,255,255,.22)', 2) },
  quiff: { f: (h) => Pth('M-24 -2C-27 -18 -21 -26 -13 -28C-8 -40 16 -41 23 -30C27 -23 26 -11 24 -2C21 -11 16 -17 8 -19C-1 -15 -15 -15 -24 -2Z', h) + Ln('M-8 -29q12 -7 26 -1', 'rgba(255,255,255,.25)', 2.4) },
  buzz: { f: (h) => Pth('M-23.600 -4C-25 -21 -13 -28 0 -28C13 -28 25 -21 23.600 -4C20 -14 12 -19 0 -19C-12 -19 -20 -14 -23.600 -4Z', h) },
  messy: { f: (h) => Pth('M-24 -1C-30 -12 -27 -24 -19 -25C-20 -32 -9 -37 -3 -32C2 -39 14 -37 15 -30C25 -30 30 -17 24 -1C23 -9 20 -12 17 -10C15 -16 9 -17 6 -13C2 -19 -5 -18 -7 -12C-12 -17 -19 -14 -24 -1Z', h) },
  pixie: { f: (h) => Pth('M-24 1C-28 -22 -14 -33 2 -32C19 -31 28 -19 24 4C22 -4 19 -10 14 -13C2 -7 -10 -9 -17 -16C-19 -10 -22 -4 -24 1Z', h) },
  curly: { f: (h) => [[-22, -7, 7], [-18, -18, 9], [-8, -26, 10], [4, -28, 10], [15, -22, 9.5], [22, -11, 8], [-2, -20, 8], [9, -17, 6]].map(([x, y, r]) => C(x, y, r, h)).join('') },
  curlyLong: { b: (h) => [[-24, -10, 11], [-29, 4, 11], [-28, 18, 11], [24, -10, 11], [29, 4, 11], [28, 18, 11], [-14, -26, 12], [14, -26, 12], [0, -30, 12], [-20, 28, 9], [20, 28, 9]].map(([x, y, r]) => C(x, y, r, h)).join(''),
    f: (h) => [[-20, -12, 7], [-12, -21, 8.5], [0, -24, 9], [12, -21, 8.5], [20, -12, 7]].map(([x, y, r]) => C(x, y, r, h)).join('') },
  afro: { b: (h) => C(0, -13, 34, h) + C(-26, 2, 14, h) + C(26, 2, 14, h), f: (h) => Pth('M-24 -1C-26 -20 -14 -28 0 -28C14 -28 26 -20 24 -1C20 -12 12 -18 0 -18C-12 -18 -20 -12 -24 -1Z', h) },
  wavy: { b: (h) => Pth('M-24 -8C-31 -28 -14 -36 0 -36C14 -36 31 -28 24 -8C31 0 26 8 31 15C34 24 26 32 18 29C8 33 -8 33 -18 29C-26 32 -34 24 -31 15C-26 8 -31 0 -24 -8Z', h),
    f: (h) => Pth('M-24 2C-28 -22 -14 -32 0 -32C16 -32 28 -21 24 4C22 -7 17 -13 10 -19C4 -11 -12 -7 -24 2Z', h) },
  fringe: { b: (h) => Pth('M-25 -4C-28 -27 -14 -34 0 -34C14 -34 28 -27 25 -4L29 34C20 38 14 36 12 30H-12C-14 36 -20 38 -29 34Z', h),
    f: (h) => Pth('M-24.500 4C-28 -24 -12 -31 0 -31C12 -31 28 -24 24.500 4C23.500 -2 22.500 -7 21 -10C10 -7 -10 -7 -21 -10C-22.500 -7 -23.500 -2 -24.500 4Z', h) },
  lowbun: { b: (h) => C(19, 17, 10, h), f: (h) => Pth('M-24.500 3C-27 -22 -12 -30.500 0 -30.500C12 -30.500 27 -22 24.500 3C22 -8 14 -19 0 -23C-14 -19 -22 -8 -24.500 3Z', h) },
  updo: { b: (h) => E(0, -33, 15, 11, h) + C(-9, -30, 8, h) + C(10, -31, 8, h), f: (h) => Pth('M-24.500 2C-27 -22 -12 -30 0 -30C14 -30 27 -21 24.500 2C21 -9 13 -17 2 -20C-6 -13 -16 -8 -24.500 2Z', h) },
  braid: { b: (h) => Pth('M-25 -2C-27 -26 -14 -34 0 -34C14 -34 27 -26 25 -2L24 10H-24Z', h), f: (h) => Pth('M-24 0C-26 -22 -12 -31 0 -31C14 -31 26 -22 24 2C20 -9 12 -16 -2 -18C-9 -11 -16 -6 -24 0Z', h) },
  pigtails: { b: (h) => Pth('M-22 -10C-38 -14 -42 4 -36 16C-33 24 -27 20 -28 12C-30 2 -28 -4 -20 -4ZM22 -10C38 -14 42 4 36 16C33 24 27 20 28 12C30 2 28 -4 20 -4Z', h), f: (h) => Pth('M-24 0C-26 -22 -12 -31 0 -31C12 -31 26 -22 24 0C20 -11 12 -17 0 -19C-12 -17 -20 -11 -24 0Z', h) },
  sides: { f: (h) => Pth('M-24 1C-29 -8 -27 -19 -21 -20C-19 -13 -19 -5 -24 1ZM24 1C29 -8 27 -19 21 -20C19 -13 19 -5 24 1Z', h) },
};
const beard = (h, big) => Pth(big ? 'M-24.500 -2C-26 22 -13 34 0 34C13 34 26 22 24.500 -2C20 8 15 14.500 8 15.500C4 14.500 -4 14.500 -8 15.500C-15 14.500 -20 8 -24.500 -2Z' : 'M-24.200 0C-25 19 -12 27.500 0 27.500C12 27.500 25 19 24.200 0C20 9 15 15 8 15.800C4 15 -4 15 -8 15.800C-15 15 -20 9 -24.200 0Z', h);
const stubble = (h) => `<g opacity=".28">${beard(h)}</g>`;
const mus = (h, w = 9) => Pth(`M${-w} 7q${w / 2} -4.500 ${w} -1.200q${w / 2} -3.300 ${w} 1.200q${-w / 2} 3.200 ${-w} .2q${-w / 2} 3 ${-w} -.2z`, h);
const goatee = (h) => Pth('M-6 17.500Q0 15.500 6 17.500Q5 28 0 29Q-5 28 -6 17.500Z', h);
const freckles = C(-13, 3, 1, '#d98a5c') + C(-9.500, 5, 1, '#d98a5c') + C(-16, 5.500, 1, '#d98a5c') + C(13, 3, 1, '#d98a5c') + C(9.500, 5, 1, '#d98a5c') + C(16, 5.500, 1, '#d98a5c');
const lips = (c = '#d6304a') => Pth('M-6 9.500Q-3 7 0 8.600Q3 7 6 9.500Q0 15.500 -6 9.500Z', c);
const wrinkles = Ln('M-19 6q2 3 1 6M19 6q-2 3 -1 6', 'rgba(120,70,50,.35)', 1.4);
const ringL = (c = P.yellow) => C(-24, 10, 2.8, c) + C(24, 10, 2.8, c);

// ---------- Mũ và đồ đeo trên đầu ----------
const HAT = {
  chef: C(-14, -40, 12, P.white) + C(14, -40, 12, P.white) + C(0, -46, 14, P.white) + R(-21, -36, 42, 17, 4, P.white) + R(-21, -25, 42, 6, 3, '#dfe5ee'),
  baker: Pth('M-26 -22C-34 -42 -12 -50 0 -48C14 -50 34 -42 26 -22Z', P.white) + R(-25, -26, 50, 8, 4, '#dfe5ee'),
  cloth: (c, c2) => Pth('M-25 -8C-27 -27 -13 -33 0 -33C13 -33 27 -27 25 -8C14 -17 -14 -17 -25 -8Z', c) + Pth('M23 -12l12 -5l-3 8l7 4l-14 1Z', c2),
  cap: (c, c2, badge) => Pth('M-25 -14C-27 -34 -14 -38 0 -38C14 -38 27 -34 25 -14Z', c) + Pth('M-25 -18Q0 -26 25 -18L27 -10Q0 -19 -27 -10Z', c2) + (badge ? C(0, -27, 4.500, P.yellow) : ''),
  peaked: (c, c2) => Pth('M-31 -27C-26 -42 26 -42 31 -27L24 -17H-24Z', c) + R(-24, -22, 48, 7, 2, c2) + Pth('M-22 -15Q0 -23 22 -15Q14 -6 0 -7Q-14 -6 -22 -15Z', P.ink) + C(0, -29, 4.500, P.yellow),
  straw: E(0, -18, 38, 8, '#eac46a') + Pth('M-20 -19C-20 -38 -12 -42 0 -42C12 -42 20 -38 20 -19Z', '#f3d583') + Pth('M-20 -24Q0 -18 20 -24V-19Q0 -13 -20 -19Z', P.red),
  beret: (c) => Pth('M-27 -16C-33 -34 -8 -40 6 -37C26 -36 32 -24 25 -15C10 -23 -12 -23 -27 -16Z', c) + R(2, -42, 4, 7, 2, c),
  knit: (c, c2) => Pth('M-25 -14C-27 -36 -14 -41 0 -41C14 -41 27 -36 25 -14Z', c) + R(-27, -20, 54, 11, 5, c2) + [-18, -9, 0, 9, 18].map((x) => R(x - 1, -19, 2, 9, 1, 'rgba(0,0,0,.14)')).join('') + C(0, -43, 6, c2),
  lady: Pth('M-22 -20C-24 -40 -12 -44 0 -44C12 -44 24 -40 22 -20Z', '#b48ad6') + E(0, -19, 33, 6.500, '#9a6fc0') + C(15, -27, 5.500, P.pink) + C(15, -27, 2.200, P.yellow),
  headset: Ln('M-25 -4C-27 -40 27 -40 25 -4', P.ink, 4) + R(-31, -7, 10, 17, 5, P.ink) + R(21, -7, 10, 17, 5, P.ink) + Ln('M-26 10q2 10 12 9', P.ink, 2.600) + C(-13, 19, 3, P.ink),
  band: (c) => Pth('M-25 -8C-24 -15 -20 -21 -16 -24C-6 -30 6 -30 16 -24C20 -21 24 -15 25 -8L22 -5C20 -12 17 -16 13 -19C5 -23 -5 -23 -13 -19C-17 -16 -20 -12 -22 -5Z', c),
  scarf: (c, c2) => Pth('M-25 -7C-27 -28 -13 -34 0 -34C13 -34 27 -28 25 -7C17 -19 -17 -19 -25 -7Z', c) + C(-10, -26, 2.200, c2) + C(2, -29, 2.200, c2) + C(13, -25, 2.200, c2) + Pth('M-24 -8l-11 9l4 2l-2 8l11 -13Z', c),
  loupe: Ln('M-24 -14Q0 -26 24 -14', '#5b4636', 4) + at(13, -22, 1, C(0, 0, 7.500, '#5b4636') + C(0, 0, 5, '#cfe9ff')),
};

// ---------- Thân trên (tọa độ khung 200) ----------
const base = (c) => Pth('M14 204C14 170 44 156 76 150H124C156 156 186 170 186 204Z', c);
const shade = Pth('M150 160C172 167 186 180 186 204H160Q166 178 150 160Z', 'rgba(0,0,0,.1)');
const neck = (c) => R(82, 124, 36, 40, 14, c.skin2);
const BODY = {
  tee: (c) => base(c.top) + shade + E(100, 152, 24, 11, c.top2) + E(100, 149, 20, 10, c.skin2),
  shirt: (c) => base(c.top) + shade + Pth('M78 150L100 170L122 150L112 142H88Z', c.skin2) + Pth('M76 148L100 170L86 180L68 154ZM124 148L100 170L114 180L132 154Z', c.top2) + C(100, 184, 2.600, 'rgba(255,255,255,.75)') + C(100, 196, 2.600, 'rgba(255,255,255,.75)'),
  open: (c) => base(c.top) + shade + Pth('M80 148L100 184L120 148L112 140H88Z', c.skin) + Pth('M78 147L98 184L84 184L66 154ZM122 147L102 184L116 184L134 154Z', c.top2),
  suit: (c) => base(c.top) + shade + Pth('M78 149L100 204L122 149L110 143H90Z', c.in || P.white) + (c.tie === 'bow' ? Pth('M100 164L84 155V173ZM100 164L116 155V173Z', c.tieC || P.red) + C(100, 164, 3.600, c.tieC2 || P.red2) : c.tie === false ? '' : Pth('M94 158H106L103 168L109 204H91L97 168Z', c.tieC || P.red)) + Pth('M77 148L99 204H74L60 160Z', c.top2) + Pth('M123 148L101 204H126L140 160Z', c.top2),
  coat: (c) => base('#f5f8fd') + shade + Pth('M78 149L100 204L122 149L110 143H90Z', c.top) + (c.neckIn ? R(82, 142, 36, 18, 8, c.top) : Pth('M86 146L100 162L114 146Z', c.skin2)) + Pth('M77 148L97 204H72L58 160Z', '#dde5f0') + Pth('M123 148L103 204H128L142 160Z', '#dde5f0') + R(136, 184, 24, 4, 2, '#c3cfdf'),
  jacketCook: (c) => base(P.white) + shade + Pth('M82 146H118L122 156L100 170L78 156Z', c.top || P.red) + Pth('M96 166L88 204H112L104 166Z', '#e9eef6') + [[80, 178], [80, 194], [120, 178], [120, 194]].map(([x, y]) => C(x, y, 3, '#b9c4d4')).join(''),
  apron: (c) => base(c.top) + shade + E(100, 150, 21, 10, c.skin2) + Pth('M62 158L74 154L78 178H122L126 154L138 158L134 204H66Z', c.ap || P.cream) + R(78, 178, 44, 4, 2, 'rgba(0,0,0,.12)'),
  overall: (c) => base(c.top) + shade + E(100, 150, 20, 9, c.skin2) + Pth('M56 162L70 156L76 180H124L130 156L144 162L142 204H58Z', c.ap || '#3f6fb5') + C(76, 182, 4, P.yellow) + C(124, 182, 4, P.yellow),
  turtle: (c) => base(c.top) + shade + R(78, 134, 44, 26, 11, c.top2),
  dress: (c) => base(c.skin) + Pth('M14 204C15 178 34 165 58 160Q74 182 100 183Q126 182 142 160C166 165 185 178 186 204Z', c.top) + Pth('M150 166C172 171 185 182 186 204H162Q166 182 150 166Z', 'rgba(0,0,0,.1)'),
  cardigan: (c) => base(c.top) + shade + Pth('M80 148L100 200L120 148L110 142H90Z', c.in || P.white) + Pth('M79 147L99 204H86L66 154ZM121 147L101 204H114L134 154Z', c.top2) + C(94, 196, 0, P.white),
  uniform: (c) => base(c.top) + shade + Pth('M78 149L100 176L122 149L110 143H90Z', P.white) + Pth('M95 160H105L103 168L107 190H93L97 168Z', c.tieC || P.ink) + Pth('M76 148L98 178L80 186L62 158ZM124 148L102 178L120 186L138 158Z', c.top2) + C(134, 182, 5, P.yellow) + C(100, 196, 2.600, P.yellow),
  hoodie: (c) => Pth('M52 162C52 132 148 132 148 162L128 172H72Z', c.top2) + base(c.top) + shade + Pth('M70 154Q100 186 130 154L118 148H82Z', c.top2) + E(100, 150, 20, 9, c.skin2) + Ln('M88 168v18M112 168v18', P.white, 3),
  parka: (c) => base(c.top) + shade + Pth('M54 160C48 134 72 126 84 140Q100 168 116 140C128 126 152 134 146 160Q124 182 100 182Q76 182 54 160Z', c.fur || '#efe3cf') + R(97, 180, 6, 24, 0, 'rgba(0,0,0,.18)'),
  vest: (c) => base(c.in || P.white) + shade + Pth('M78 150L100 170L122 150L112 142H88Z', c.skin2) + Pth('M76 148L100 170L88 178L70 155ZM124 148L100 170L112 178L130 155Z', '#e3e9f2') + Pth('M58 160L76 154L100 194L124 154L142 160V204H58Z', c.top) + C(100, 200, 2.600, P.yellow),
};
// ---------- Đồ kèm trên người ----------
const ADD = {
  steth: Ln('M80 150C76 178 90 186 96 190M120 150C124 172 118 178 118 184', P.ink2, 4) + C(118, 189, 6, P.grey2) + C(118, 189, 3, P.white),
  pearls: [-24, -17, -9, 0, 9, 17, 24].map((x) => C(100 + x, 160 + 10 - (x * x) / 60, 3.600, P.white)).join(''),
  chain: Ln('M78 154Q100 184 122 154', P.yellow, 2.600) + C(100, 170, 4, P.yellow),
  tape: Ln('M74 154C70 176 74 190 72 204M126 154C130 176 126 190 128 204', P.yellow, 9) + [164, 174, 184, 194].map((y) => R(69, y, 5, 1.800, 0, P.ink2) + R(126, y, 5, 1.800, 0, P.ink2)).join(''),
  scarfN: (c, c2) => Pth('M70 146Q100 166 130 146L134 160Q100 182 66 160Z', c) + Pth('M112 164L132 158L138 200H118Z', c2),
  badge: (c) => Ln('M82 152L98 184M118 152L102 184', c, 3) + R(88, 182, 24, 18, 3, P.white) + C(95, 189, 3.400, c) + R(101, 186, 8, 2.400, 1, P.grey2) + R(101, 191, 8, 2.400, 1, P.grey2),
  straps: (c) => Pth('M52 162L68 156L72 204H52Z', c) + Pth('M148 162L132 156L128 204H148Z', c),
  mic: at(150, 170, 1, R(-4, 0, 8, 30, 4, P.ink2) + C(0, -5, 10, P.grey2) + C(-3, -8, 3, 'rgba(255,255,255,.6)'), 18),
  spots: [[62, 176, 6, P.red], [80, 192, 5, P.yellow], [134, 180, 6, P.blue], [122, 194, 4, P.green], [150, 192, 4, P.pink]].map(([x, y, r, c]) => C(x, y, r, c)).join(''),
  brush: at(152, 178, 1, R(-3, -6, 6, 38, 3, P.tan) + R(-4, -12, 8, 8, 1, P.grey2) + Pth('M-4 -12Q-5 -22 0 -28Q5 -22 4 -12Z', P.red), 22),
  braidS: (h, c) => [0, 1, 2, 3].map((i) => E(136 + i * 1.500, 122 + i * 15, 10 - i * .8, 10, h)).join('') + R(131, 174, 18, 6, 3, c) + Pth('M133 180h15l-4 14h-7z', h),
  vis: Pth('M46 164L62 158L70 204H50Z', '#ffe14d') + Pth('M154 164L138 158L130 204H150Z', '#ffe14d'),
  lines: [166, 176, 186, 196].map((y) => Ln(`M${y > 180 ? 18 : 26} ${y}Q100 ${y + 14} ${y > 180 ? 182 : 174} ${y}`, 'rgba(255,255,255,.55)', 4)).join(''),
  checks: [40, 60, 140, 160].map((x) => R(x, 160, 4, 44, 0, 'rgba(255,255,255,.25)')).join('') + [172, 188].map((y) => R(16, y, 168, 4, 0, 'rgba(255,255,255,.2)')).join(''),
};

const SK = { a: [P.skin, P.skin2], b: [P.skinB, P.skinB2], c: ['#f7dcc0', '#e6b893'], d: ['#a5683f', '#86502c'], e: ['#7a4a2e', '#5e3620'], f: ['#c98d5e', '#ab7044'] };
// o: bg (nền), sk (màu da), h (màu tóc), st (kiểu tóc), body, top, top2…, face {eyes, mouth, brows}, gl (kính), over (vẽ trên mặt), hat, add (đồ trên người), scale
function bust(o) {
  const [skin, skin2] = SK[o.sk || 'a'];
  const c = { skin, skin2, hair: o.h, ...o };
  const own = HAIR[o.st];
  const hd = (own && own.b ? own.b(o.h) : '') + head({ skin, skin2, hair: o.h, hairStyle: own ? 'none' : o.st || 'none', clip: o.clip, glasses: o.gl, mustache: o.mu },
    { ...(o.face || {}), nose: true, hat: (o.over || '') + (own && own.f ? own.f(o.h) : '') + (o.gl && own ? '' : '') + (o.hat || '') });
  return svg(R(0, 0, 200, 200, 0, o.bg) + C(100, 92, 84, 'rgba(255,255,255,.22)') + (o.back || '') + neck(c) + BODY[o.body](c) + at(100, 92, o.scale || 2.12, hd) + (o.add || ''));
}

const BG = { peach: '#ffd2a1', sky: '#a9dcff', mint: '#b5ecc8', lilac: '#d5c4ff', rose: '#ffc3d3', sand: '#f3dfb0', teal: '#9fe3dc', slate: '#b7c3da', gold: '#ffdf85', coral: '#ffb8a3' };
const cast = (n, o) => { const c = CAST[n]; return { sk: c.skin === P.skin ? 'a' : 'b', h: c.hair, st: c.hairStyle, clip: c.clip, gl: c.glasses, mu: c.mustache, top: c.top, top2: c.top2, ...o }; };

export const FACES = {
  // A0
  'c-a0-1-p1': bust(cast('grandpa', { bg: BG.teal, body: 'cardigan', in: '#e9f7f4', face: { mouth: 'smile' }, over: wrinkles })),
  'c-a0-1-p2': bust(cast('girl', { bg: BG.rose, sk: 'a', body: 'tee', face: { mouth: 'smile', look: -2 }, add: Ln('M60 160L128 204', P.red2, 8) })),
  'c-a0-1-p3': bust(cast('nam', { bg: BG.sky, body: 'hoodie', face: { mouth: 'open' } })),
  'c-a0-2-p1': bust(cast('grandma', { bg: BG.lilac, body: 'cardigan', in: '#efe6ff', face: { mouth: 'smile' }, over: wrinkles })),
  'c-a0-2-p2': bust({ bg: BG.mint, sk: 'b', h: '#7b4a2b', st: 'short', body: 'overall', top: P.red, top2: P.red2, over: beard('#7b4a2b'), hat: HAT.straw, add: ADD.checks, face: { mouth: 'smile' } }),
  'c-a0-2-p3': bust({ bg: BG.gold, sk: 'a', h: '#e0a04a', st: 'pigtails', body: 'dress', top: P.pink, top2: P.pink2, over: freckles + C(-25, -8, 4, P.red) + C(25, -8, 4, P.red), face: { mouth: 'big' } }),
  // A1
  'c-a1-1-p1': bust({ bg: BG.coral, sk: 'a', h: '#d9dde6', st: 'sides', body: 'jacketCook', top: P.red, over: wrinkles + mus('#d9dde6', 12), hat: HAT.chef, face: { mouth: 'smile', brows: 'angry' } }),
  'c-a1-1-p2': bust({ bg: BG.mint, sk: 'a', h: '#26222f', st: 'bob', body: 'jacketCook', top: P.teal, hat: HAT.cloth(P.teal, P.teal2), face: { mouth: 'smile' } }),
  'c-a1-1-p3': bust({ bg: BG.lilac, sk: 'b', h: '#2b2433', st: 'quiff', body: 'suit', top: '#6b3fd1', top2: '#5530ad', tie: 'bow', tieC: P.yellow, tieC2: P.yellow2, add: ADD.mic, face: { mouth: 'big', brows: 'up' } }),
  'c-a1-2-p1': bust({ bg: BG.sky, sk: 'b', h: '#2f2a3d', st: 'messy', body: 'shirt', top: P.white, top2: '#dfe7f3', add: ADD.straps(P.orange), face: { mouth: 'open', brows: 'up' } }),
  'c-a1-2-p2': bust({ bg: BG.rose, sk: 'a', h: '#5a3322', st: 'fringe', body: 'shirt', top: P.white, top2: '#dfe7f3', gl: true, add: Pth('M100 170L86 162V180ZM100 170L114 162V180Z', P.red) + C(100, 171, 3.600, P.red2), face: { mouth: 'flat' } }),
  'c-a1-2-p3': bust({ bg: BG.sand, sk: 'f', h: '#4a4552', st: 'short', body: 'shirt', top: '#5b8f72', top2: '#477359', over: mus('#4a4552', 10), hat: HAT.cap('#4c7a61', '#3c624d'), face: { mouth: 'smile' } }),
  // A2
  'c-a2-1-p1': bust({ bg: BG.peach, sk: 'c', h: '#b5632d', st: 'curly', body: 'apron', top: '#6fa8dc', top2: '#558fc4', ap: P.white, over: freckles, hat: HAT.baker, face: { mouth: 'smile' } }),
  'c-a2-1-p2': bust({ bg: BG.mint, sk: 'c', h: '#cfd4df', st: 'bun', body: 'cardigan', top: '#3f8f6b', top2: '#317355', in: '#f4efe0', gl: true, over: wrinkles, add: ADD.pearls, face: { mouth: 'flat', brows: 'up' } }),
  'c-a2-1-p3': bust({ bg: BG.gold, sk: 'b', h: '#2b2430', st: 'slick', body: 'suit', top: '#38405f', top2: '#2a314c', tieC: P.yellow2, over: mus('#2b2430', 8), face: { mouth: 'flat', brows: 'angry' } }),
  'c-a2-2-p1': bust({ bg: BG.gold, sk: 'c', h: '#8a5a34', st: 'messy', body: 'tee', top: '#f0b03a', top2: '#d8962a', add: ADD.spots + ADD.brush, face: { mouth: 'open' } }),
  'c-a2-2-p2': bust({ bg: BG.slate, sk: 'f', h: '#2a2230', st: 'lowbun', body: 'uniform', top: '#34508a', top2: '#294173', hat: HAT.peaked('#34508a', '#22345c'), face: { mouth: 'flat', brows: 'up' } }),
  'c-a2-2-p3': bust({ bg: BG.sky, sk: 'c', h: '#b9bfcc', st: 'part', body: 'suit', top: '#4c5468', top2: '#3a4153', tie: 'bow', tieC: '#7a2b3e', tieC2: '#5f1f2f', gl: true, over: wrinkles, face: { mouth: 'smile' } }),
  // B1
  'c-b1-1-p1': bust({ bg: BG.slate, sk: 'a', h: '#6a4a35', st: 'short', body: 'uniform', top: '#2f4a7f', top2: '#253b67', tieC: '#7a2b3e', over: mus('#6a4a35', 10), hat: HAT.peaked('#2f4a7f', '#7a2b3e'), face: { mouth: 'flat', brows: 'sad' } }),
  'c-b1-1-p2': bust({ bg: BG.sand, sk: 'b', h: '#33261f', st: 'slick', body: 'suit', top: '#5a5148', top2: '#463f38', tieC: '#8c2f45', over: stubble('#33261f'), face: { mouth: 'smile', brows: 'sad' } }),
  'c-b1-1-p3': bust({ bg: BG.rose, sk: 'c', h: '#1f1b28', st: 'long', body: 'dress', top: '#c62843', top2: '#a21d36', over: ringL(P.white) + lips(), face: { mouth: 'none', brows: 'angry' }, add: ADD.chain }),
  'c-b1-1-p4': bust({ bg: BG.lilac, sk: 'c', h: '#eceff5', st: 'curly', body: 'cardigan', top: '#8e6bb5', top2: '#75559a', in: '#f6f0ff', gl: true, over: wrinkles, hat: HAT.lady, face: { mouth: 'smile' }, add: ADD.pearls }),
  'c-b1-2-p1': bust({ bg: BG.mint, sk: 'c', h: '#c1441f', st: 'wavy', body: 'dress', top: '#17805f', top2: '#11664b', over: ringL() + lips('#c22f45'), face: { mouth: 'none', brows: 'up' }, add: ADD.chain }),
  'c-b1-2-p2': bust({ bg: BG.sand, sk: 'a', h: '#5f4633', st: 'sides', body: 'suit', top: '#7b5a3e', top2: '#634730', tieC: '#2f6b5b', over: beard('#5f4633'), face: { mouth: 'flat', brows: 'sad' } }),
  'c-b1-2-p3': bust({ bg: BG.sky, sk: 'e', h: '#1d1a22', st: 'buzz', body: 'tee', top: '#30323f', top2: '#23252f', hat: HAT.headset, face: { mouth: 'smile' } }),
  'c-b1-2-p4': bust({ bg: BG.rose, sk: 'c', h: '#a08d83', st: 'updo', body: 'shirt', top: '#b0678c', top2: '#955475', gl: true, over: wrinkles, add: ADD.tape, face: { mouth: 'smile' } }),
  // B2
  'c-b2-1-p1': bust({ bg: BG.peach, sk: 'c', h: '#b98a4e', st: 'messy', body: 'apron', top: P.white, top2: '#dfe5ee', ap: '#7a4a2e', face: { mouth: 'flat', brows: 'up' } }),
  'c-b2-1-p2': bust({ bg: BG.lilac, sk: 'd', h: '#1f1a24', st: 'long', body: 'suit', top: '#e07b2e', top2: '#c56620', in: '#fff4e2', tie: false, over: ringL(), face: { mouth: 'flat' }, add: ADD.chain }),
  'c-b2-1-p3': bust({ bg: BG.gold, sk: 'c', h: '#e2b55b', st: 'quiff', body: 'suit', top: '#2f7fe0', top2: '#2466bb', tieC: P.pink2, face: { mouth: 'big', brows: 'up' } }),
  'c-b2-1-p4': bust({ bg: BG.slate, sk: 'c', h: '#d6c9a8', st: 'pixie', body: 'shirt', top: '#4d6377', top2: '#3d5061', gl: true, over: wrinkles, add: ADD.vis, face: { mouth: 'flat', brows: 'angry' } }),
  'c-b2-2-p1': bust({ bg: BG.sky, sk: 'c', h: '#d9c48f', st: 'lowbun', body: 'parka', top: '#e8622e', top2: '#c94f20', over: wrinkles, face: { mouth: 'flat', brows: 'up' } }),
  'c-b2-2-p2': bust({ bg: BG.slate, sk: 'e', h: '#17151c', st: 'buzz', body: 'parka', top: '#2f5fa8', top2: '#264e8b', fur: '#d8dfeb', over: beard('#17151c'), hat: HAT.knit('#d8a52e', '#b98a1f'), face: { mouth: 'flat', brows: 'angry' } }),
  'c-b2-2-p3': bust({ bg: BG.rose, sk: 'a', h: '#1f1c28', st: 'bob', body: 'coat', top: '#5aa79b', neckIn: true, gl: true, add: ADD.steth, face: { mouth: 'smile' } }),
  'c-b2-2-p4': bust({ bg: BG.mint, sk: 'c', h: '#c9622b', st: 'curly', body: 'turtle', top: '#4a7d5a', top2: '#3a6548', over: freckles + beard('#c9622b'), face: { mouth: 'smile' } }),
  // C1
  'c-c1-1-p1': bust({ bg: BG.coral, sk: 'c', h: '#8e3b2a', st: 'curlyLong', body: 'open', top: '#e9e2d2', top2: '#d6cdb9', over: ringL(P.teal), hat: HAT.scarf('#2f8f86', P.yellow), add: ADD.spots, face: { mouth: 'open', brows: 'angry' } }),
  'c-c1-1-p2': bust({ bg: BG.slate, sk: 'c', h: '#3a2a26', st: 'part', body: 'suit', top: '#6a2f45', top2: '#562437', tieC: '#c9a24b', over: stubble('#3a2a26'), face: { mouth: 'flat', brows: 'sad', eyes: 'tired' } }),
  'c-c1-1-p3': bust({ bg: BG.sand, sk: 'c', h: '#a9adba', st: 'bun', body: 'shirt', top: '#2c2f3e', top2: P.white, over: wrinkles, face: { mouth: 'flat', brows: 'angry' } }),
  'c-c1-1-p4': bust({ bg: BG.mint, sk: 'c', h: '#c7ccd8', st: 'slick', body: 'suit', top: '#2f3b4a', top2: '#25303d', tieC: '#54708f', gl: true, over: wrinkles, face: { mouth: 'smile' }, add: [28, 44, 156, 172].map((x) => R(x, 172, 1.600, 32, 0, 'rgba(255,255,255,.3)')).join('') }),
  'c-c1-2-p1': bust({ bg: BG.gold, sk: 'c', h: '#eef0f5', st: 'messy', body: 'suit', top: '#8a6f4e', top2: '#73593c', tie: 'bow', tieC: '#2f6f8f', tieC2: '#23566f', over: wrinkles + beard('#eef0f5'), face: { mouth: 'smile', brows: 'up' } }),
  'c-c1-2-p2': bust({ bg: BG.teal, sk: 'e', h: '#221b20', st: 'afro', body: 'coat', top: '#c74f6b', add: ADD.steth, over: ringL(), face: { mouth: 'smile', brows: 'sad' } }),
  'c-c1-2-p3': bust({ bg: BG.sky, sk: 'f', h: '#1f1a1e', st: 'curly', body: 'hoodie', top: '#5a6ba8', top2: '#48578c', add: ADD.badge(P.orange), face: { mouth: 'flat', eyes: 'tired' } }),
  'c-c1-2-p4': bust({ bg: BG.lilac, sk: 'c', h: '#e8cf8a', st: 'bob', body: 'turtle', top: '#33364a', top2: '#262939', gl: true, add: ADD.badge(P.red), face: { mouth: 'flat', brows: 'up' } }),
  // C2
  'c-c2-1-p1': bust({ bg: BG.rose, sk: 'c', h: '#eef0f5', st: 'pixie', body: 'cardigan', top: '#8a3348', top2: '#72283a', in: '#f8eee4', gl: true, over: wrinkles, add: Ln('M64 104C52 130 62 150 78 152M136 104C148 130 138 150 122 152', P.yellow, 1.800), face: { mouth: 'flat', brows: 'sad' } }),
  'c-c2-1-p2': bust({ bg: BG.slate, sk: 'a', h: '#7d8391', st: 'short', body: 'turtle', top: '#2b3a55', top2: '#212e45', over: wrinkles + beard('#7d8391', true), hat: HAT.cap('#2b3a55', '#1f2b40', true), face: { mouth: 'flat' } }),
  'c-c2-1-p3': bust({ bg: BG.sand, sk: 'c', h: '#c3c8d3', st: 'part', body: 'suit', top: '#5f6b46', top2: '#4d5738', in: '#f3ead6', tie: false, over: wrinkles + mus('#c3c8d3', 9) + goatee('#c3c8d3'), add: ADD.scarfN('#a8442f', '#8e3726'), face: { mouth: 'smile', brows: 'up' } }),
  'c-c2-1-p4': bust({ bg: BG.mint, sk: 'c', h: '#6d4226', st: 'braid', body: 'apron', top: '#7fa3c7', top2: '#668bb0', ap: '#d8c39a', hat: HAT.loupe, add: ADD.braidS('#6d4226', P.red), face: { mouth: 'smile' } }),
  'c-c2-1-p5': bust({ bg: BG.gold, sk: 'a', h: '#4b3527', st: 'sides', body: 'suit', top: '#7a2438', top2: '#621b2c', tieC: P.yellow2, over: mus('#4b3527', 13), face: { mouth: 'smile', brows: 'up' }, scale: 2.24 }),
  'c-c2-2-p1': bust({ bg: BG.slate, sk: 'f', h: '#2a2228', st: 'part', body: 'turtle', top: '#5f7590', top2: '#4d6179', over: stubble('#2a2228'), face: { mouth: 'flat', brows: 'sad' } }),
  'c-c2-2-p2': bust({ bg: BG.mint, sk: 'c', h: '#c9592b', st: 'curlyLong', body: 'overall', top: '#f3f6fb', top2: '#dbe3ee', ap: '#2f5d86', over: freckles, face: { mouth: 'big' } }),
  'c-c2-2-p3': bust({ bg: BG.sky, sk: 'c', h: '#d9a950', st: 'short', body: 'apron', top: '#f2f5fa', top2: '#dbe3ee', ap: '#345c8c', over: beard('#d9a950', true), hat: HAT.cloth(P.red, P.red2), face: { mouth: 'smile' }, scale: 2.22 }),
  'c-c2-2-p4': bust({ bg: BG.rose, sk: 'b', h: '#1e1a24', st: 'fringe', body: 'dress', top: '#5a3fb0', top2: '#472f92', over: ringL(P.red) + lips(), add: ADD.scarfN(P.red, P.red2), face: { mouth: 'none' } }),
  'c-c2-2-p5': bust({ bg: BG.gold, sk: 'c', h: '#a8733d', st: 'quiff', body: 'open', top: '#8ec5ef', top2: '#6fb0e0', face: { mouth: 'smile', eyes: 'happy' } }),
};
