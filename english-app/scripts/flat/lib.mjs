// Gom mọi thứ cần để vẽ cảnh bài 26–165: import * as q from './lib.mjs'
import { P, C, E, R, Pth, L, Ln, T, at, g, svg, ground, spark, heart, star } from './kit.mjs';
import * as O from './objs.mjs';
import { sc, flat, land } from './lib-nature.mjs';
import { METAL, METAL2, WD, WD2, rep } from './lib-things.mjs';
import { M as MM } from './lib-people.mjs';
export * from './kit.mjs';
export * as O from './objs.mjs';
export * from './lib-things.mjs';
export * from './lib-nature.mjs';
export * from './lib-people.mjs';
export { chair, table, bed, couch, thermo, ring, arrowTo, dog, cat, bird, fish, horse, cow, pig, duck, rabbit, snake } from './s06.mjs';
export { meal, HATS } from './s11.mjs';
export { note, thumb, bulb, tag, note$, coin, wheel } from './s16.mjs';
export { board, desk, paper, ruler, hourglass, balloon, cakeBig } from './s21.mjs';

// ---------- Khung cảnh ----------
export const S = (...a) => svg(ground() + a.join(''));            // có bóng đất
export const SW = (...a) => svg(ground(100, 186, 84) + a.join('')); // bóng đất rộng
export const Z = (...a) => svg(a.join(''));                       // không bóng
export const bub = (x, y, w, h, tx, ty, inner = '', fill = P.white) => O.bubble(x, y, w, h, tx, ty, fill, inner ? at(x, y, 1, inner) : '');
export const thk = (x, y, w, h, tx, ty, inner = '') => O.think(x, y, w, h, tx, ty, inner ? at(x, y, 1, inner) : '');
export const ok = O.check, bad = O.cross;
export const fade = (body, o = .35) => `<g opacity="${o}">${body}</g>`;
// Phòng có tường và sàn; ngoài trời có đất
export const rm = (inner, c = 'roomB', f = '#d9b184', y = 142) => sc(c, flat(y, f) + R(0, y, 200, 4, 0, 'rgba(0,0,0,.08)') + inner);
export const out = (inner, c = 'day', gr = '#7cc66a', y = 142) => sc(c, land(y, gr) + inner);
// Ô tròn phóng to một chi tiết
let n = 0;
export const lens = (x, y, r, inner, bg = '#eaf5ff', rim = P.orange) => { const id = 'l' + (++n % 1000); return `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs>` + C(x, y, r + 4, rim) + C(x, y, r, bg) + `<g clip-path="url(#${id})">${at(x, y, 1, inner)}</g>`; };
export const dash = (d, c = P.grey2, w = 4) => Ln(d, c, w, ' stroke-dasharray="1 9"');
export const dbl = (x1, y1, x2, y2, c = P.orange, w = 5) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 11, tip = (x, y, t) => Ln(`M${x + h * Math.cos(t + .6)} ${y + h * Math.sin(t + .6)}L${x} ${y}L${x + h * Math.cos(t - .6)} ${y + h * Math.sin(t - .6)}`, c, w); return Ln(`M${x1} ${y1}L${x2} ${y2}`, c, w) + tip(x1, y1, a) + tip(x2, y2, a + Math.PI); };
// Dáng tay trái (nhìn từ người xem) cho nhân vật đứng bên phải
export const WL = { al: [125, 165], ar: [16, 8] }, GL = { al: [55, 95], ar: [16, 8] }, PL = { al: [88, 90], ar: [16, 8] }, PUL = { al: [150, 172], ar: [16, 8] }, UP = { al: [16, 8], ar: [168, 176] };

// ---------- Đồ nhỏ thêm ----------
export const kg = (x, y, s = 1, t = 'kg', c = P.ink2) => at(x, y, s, C(0, -34, 9, 'none', ` stroke="${c}" stroke-width="6"`) + Pth('M-18 -28H18L28 0H-28Z', c) + T(0, -7, t, t.length > 2 ? 13 : 17, P.white));
export const feather = (x, y, s = 1, r = 0, c = P.sky, c2 = '#4fb3ef') => at(x, y, s, Pth('M0 34C-22 18 -20 -18 6 -40C20 -18 18 16 0 34Z', c) + Pth('M6 -40C20 -18 18 16 0 34Q4 -4 6 -40Z', c2, ' opacity=".55"') + Ln('M4 -30Q2 8 -6 48', P.white, 3) + Ln('M-14 10l8 4M-12 -6l10 4', P.white, 2), r);
export const shirt = (x, y, s = 1, c = P.blue, c2 = P.blue2, inner = '') => at(x, y, s, Pth('M-16 -32Q0 -22 16 -32L40 -20L32 2L22 -3V34H-22V-3L-32 2L-40 -20Z', c, ` stroke="${c}" stroke-width="4" stroke-linejoin="round"`) + Pth('M10 -28L16 -32L40 -20L32 2L22 -3V34H10Z', c2, ' opacity=".4"') + inner);
export const trousers = (x, y, s = 1, c = P.navy, c2 = '#243256') => at(x, y, s, Pth('M-22 -38H22L26 38H6L0 -8L-6 38H-26Z', c, ` stroke="${c}" stroke-width="4" stroke-linejoin="round"`) + R(-24, -40, 48, 8, 3, c2));
export const shoeO = (x, y, s = 1, c = P.red, c2 = P.red2) => at(x, y, s, Pth('M-34 -26H-10Q-4 -10 14 -8Q34 -6 36 8H-34Z', c) + R(-36, 6, 74, 9, 4, P.white) + Ln('M-6 -16l8 -6M2 -11l8 -6', P.white, 3.400) + Pth('M-34 -26H-24V8H-34Z', c2, ' opacity=".6"'));
export const pillow = (x, y, s = 1, c = P.white, r = 0) => at(x, y, s, Pth('M-30 -18Q0 -24 30 -18Q36 0 30 18Q0 24 -30 18Q-36 0 -30 -18Z', c), r);
export const bubbles = (list, c = 'rgba(190,230,255,.85)') => list.map(([x, y, r]) => C(x, y, r, c) + C(x - r * .3, y - r * .35, r * .26, P.white)).join('');
export const fly = (x, y, s = 1) => at(x, y, s, E(-4, -4, 5, 3, 'rgba(200,220,240,.9)', ' transform="rotate(30 -4 -4)"') + E(4, -4, 5, 3, 'rgba(200,220,240,.9)', ' transform="rotate(-30 4 -4)"') + E(0, 0, 4, 5, P.ink));
export const mud = (list, c = '#7a5230') => list.map(([x, y, r]) => C(x, y, r, c) + C(x + r * .9, y + r * .5, r * .5, c) + C(x - r * .8, y + r * .7, r * .4, c)).join('');
export const puddle = (x, y, w = 40, c = '#8fd0ff') => E(x, y, w, w * .2, c) + E(x - w * .3, y - w * .04, w * .3, w * .06, 'rgba(255,255,255,.6)');
export const rain = (list, c = P.blue, w = 4) => list.map(([x, y]) => Ln(`M${x} ${y}l-4 12`, c, w)).join('');
export const RAIN = rain([[30, 50], [54, 70], [44, 100], [28, 130], [160, 50], [176, 82], [158, 104], [170, 138], [140, 66], [68, 44]]);
export const tileW = (x, y, w, h, st = 20, c = 'rgba(255,255,255,.7)') => Ln(rep(Math.floor(w / st) - 1, (i) => `M${x + (i + 1) * st} ${y}V${y + h}`) + rep(Math.floor(h / st) - 1, (i) => `M${x} ${y + (i + 1) * st}H${x + w}`), c, 2);
export const plant = (x, y, s = 1, pot = '#d9734a') => at(x, y, s, Ln('M0 -24Q-2 -44 -14 -54M0 -24Q2 -48 2 -62M0 -24Q4 -42 16 -50', P.green2, 3) + E(-16, -56, 7, 12, P.green, ' transform="rotate(-40 -16 -56)"') + E(2, -66, 7, 13, P.lime) + E(18, -53, 7, 12, P.green, ' transform="rotate(42 18 -53)"') + Pth('M-15 -26H15L11 0H-11Z', pot) + R(-18, -30, 36, 8, 3, '#c45f38'));
export const cupT = (x, y, s = 1, c = P.white, drink = '#b5703c', band = P.pink) => at(x, y, s, E(0, 28, 46, 9, '#dfe5ee') + E(0, 26, 34, 6, P.white) + Pth('M26 -12q22 -2 18 14q-4 14 -26 12', 'none', ` stroke="${c}" stroke-width="7"`) + Pth('M-32 -20H32Q32 24 8 26H-8Q-32 24 -32 -20Z', c) + E(0, -20, 32, 8, '#e6ebf3') + E(0, -19, 27, 5.500, drink) + Ln('M-30 -4Q0 6 30 -4', band, 5));
export const sink = (x, y, s = 1) => at(x, y, s, Ln('M0 -36V-50Q0 -58 10 -58Q18 -58 18 -50', METAL2, 6) + Pth('M-36 -38H36Q34 -14 14 -12H-14Q-34 -14 -36 -38Z', P.white) + R(-40, -42, 80, 8, 4, '#eef2f8') + R(-8, -14, 16, 40, 3, '#e6ebf3'));
export const tub = (x, y, s = 1, foam = true) => at(x, y, s, (foam ? C(-34, -46, 13, P.white) + C(-16, -52, 16, '#eef7ff') + C(6, -48, 14, P.white) + C(28, -50, 13, '#eef7ff') + C(44, -44, 9, P.white) : '') + Pth('M-62 -42H62Q60 -4 38 -2H-38Q-60 -4 -62 -42Z', '#eef2f8') + R(-68, -46, 136, 9, 4.500, P.white) + R(-44, -4, 10, 9, 4, P.yellow2) + R(34, -4, 10, 9, 4, P.yellow2) + Ln('M58 -46V-66Q58 -74 48 -74', METAL2, 6));
export const duckT = (x, y, s = 1) => at(x, y, s, Pth('M-18 0C-24 -14 -8 -16 0 -12C8 -14 18 -12 20 -8C20 6 8 10 -2 10C-12 10 -16 6 -18 0Z', P.yellow) + C(6, -18, 10, P.yellow) + Pth('M14 -18l10 2l-10 4z', P.orange) + C(8, -20, 1.900, P.ink));
export const lampH = (x, y, s = 1, c = P.yellow) => at(x, y, s, Ln('M0 0V34', P.ink2, 2.500) + Pth('M-20 54L-10 34H10L20 54Z', c) + E(0, 55, 10, 5, '#fff6c9'));
export const picF = (x, y, s = 1) => at(x, y, s, R(-24, -18, 48, 36, 3, WD) + R(-20, -14, 40, 28, 1, P.sky) + C(9, -5, 4, P.yellow) + Pth('M-20 14L-6 -2L4 8L10 2L20 14Z', P.green));
export const sofa1 = (x, y, s = 1, c = P.orange, c2 = P.orange2) => at(x, y, s, R(-34, -66, 68, 44, 14, c2) + R(-42, -46, 18, 40, 8, c) + R(24, -46, 18, 40, 8, c) + R(-28, -30, 56, 22, 6, c) + R(-32, -6, 7, 8, 2, WD2) + R(25, -6, 7, 8, 2, WD2));
export const fridge = (x, y, s = 1, c = P.sky) => at(x, y, s, R(-24, -100, 48, 100, 6, c) + R(-24, -66, 48, 3, 0, 'rgba(0,0,0,.18)') + R(12, -90, 5, 16, 2, P.white) + R(12, -56, 5, 24, 2, P.white));
export const cabinet = (x, y, w, h, n = 2, c = '#f0b56a') => R(x, y, w, h, 3, c) + rep(n, (i) => R(x + 3 + i * (w - 3) / n, y + 3, (w - 3) / n - 3, h - 6, 2, 'rgba(255,255,255,.35)') + C(x + 8 + i * (w - 3) / n, y + h / 2, 2, WD2));
export const tieR = (x, y, s = 1, c = P.red) => at(x, y, s, Pth('M0 0C-14 -18 -30 -8 -16 2ZM0 0C14 -18 30 -8 16 2Z', c) + Pth('M-3 0L-12 20L-4 18L0 4L4 18L12 20L3 0Z', c) + C(0, 0, 4.500, P.red2));
export const beam = (x, y, w, h, c = '#fff2b0') => Pth(`M${x} ${y}L${x - w} ${y + h}H${x + w}Z`, c, ' opacity=".5"');
export const road$ = (inner) => sc('day', land(122, '#9bd884') + R(0, 140, 200, 60, 0, '#5b6178') + rep(6, (i) => R(6 + i * 36, 160, 20, 4, 1, '#e9ecf3')) + inner);
export const banana = (x, y, s = 1, r = 0) => at(x, y, s, Pth('M-30 -16C-24 14 8 28 34 8C36 4 34 0 30 0C10 8 -10 -2 -18 -20C-20 -26 -30 -24 -30 -16Z', P.yellow) + Pth('M-30 -16C-24 14 8 28 34 8C18 14 -14 10 -30 -16Z', P.yellow2) + Ln('M-25 -20l-3 -8', WD2, 5), r);
export const compass = (x, y, s = 1, dir = 'N') => { const a = { N: 0, E: 90, S: 180, W: 270 }[dir], L4 = [['N', 0, -46], ['E', 47, 0], ['S', 0, 46], ['W', -47, 0]]; return at(x, y, s, C(0, 0, 70, P.brown2) + C(0, 0, 64, P.yellow2) + C(0, 0, 59, P.cream) + rep(24, (i) => R(-1, -57, 2, i % 6 ? 4 : 0, 1, P.tan2, ` transform="rotate(${i * 15})"`)) + L4.map(([t, a1, b1]) => (t === dir ? C(a1, b1, 14, P.red) : '') + T(a1, b1 + 7, t, 19, t === dir ? P.white : P.grey2)).join('') + g(Pth('M0 -30L9 0H-9Z', P.red) + Pth('M0 30L9 0H-9Z', P.grey2), a ? `rotate(${a})` : '') + C(0, 0, 5, P.ink)); };
export const tlight = (x, y, s = 1, on = 'r', pole = true) => at(x, y, s, (pole ? R(-5, 40, 10, 46, 3, METAL2) : '') + R(-24, -52, 48, 100, 14, P.ink) + [['r', -32, P.red], ['y', -2, P.yellow], ['g', 28, P.green]].map(([k, yy, c]) => C(0, yy, 13, on.includes(k) ? c : P.ink2) + (on.includes(k) ? C(-4, yy - 4, 4, 'rgba(255,255,255,.55)') : '')).join(''));
export const signC = (x, y, s = 1, c = P.blue, inner = '', pole = true) => at(x, y, s, (pole ? R(-5, 40, 10, 60, 2, METAL2) : '') + C(0, 0, 50, P.white) + C(0, 0, 45, c) + inner);
export const stopS = (x, y, s = 1, pole = true) => { const o = (r) => 'M' + rep(8, (i) => `${i ? 'L' : ''}${(r * Math.cos((i + .5) * Math.PI / 4)).toFixed(1)} ${(r * Math.sin((i + .5) * Math.PI / 4)).toFixed(1)}`) + 'Z'; return at(x, y, s, (pole ? R(-5, 40, 10, 60, 2, METAL2) : '') + Pth(o(52), P.white) + Pth(o(46), P.red) + T(0, 10, 'STOP', 29, P.white)); };
export const pump = (x, y, s = 1, c = P.red) => at(x, y, s, R(-26, -92, 52, 92, 7, c) + R(-19, -84, 38, 26, 4, '#dcefff') + R(-19, -50, 38, 12, 3, P.white) + T(0, -40.500, 'GAS', 10, P.ink) + Ln('M26 -40h6q8 0 8 -9V-66q0 -8 -9 -10', P.ink2, 5) + R(-32, -4, 64, 7, 2, P.ink2));
export const openCar = (x, y, s = 1, c = P.red, c2 = P.red2, inner = '') => at(x, y, s, Ln('M30 -38L18 -66', METAL2, 5) + inner + Pth('M-52 -38H18L52 -34Q58 -32 58 -24V-10H-58V-28Q-58 -38 -52 -38Z', c) + R(-58, -20, 116, 6, 3, c2) + R(50, -30, 8, 8, 3, P.yellow) + R(-58, -32, 6, 8, 2, P.white) + [-32, 32].map((a) => C(a, -8, 12, P.ink) + C(a, -8, 5.500, METAL)).join(''));
export const steer = (x, y, s = 1) => at(x, y, s, C(0, 0, 34, 'none', ` stroke="${P.ink}" stroke-width="9"`) + C(0, 0, 9, P.ink2) + Ln('M-32 0H32M0 0V32', P.ink2, 6));
export const cross$ = (x, y, s = 1, c = P.yellow) => at(x, y, s, R(-3, -16, 6, 32, 1, c) + R(-10, -8, 20, 6, 1, c));
export const cyclist = (who, x, y, s = 1, face = {}, bc = P.teal) => at(x, y, s, MM(who, -6, -21, .86, { limbs: { al: [-52, -74], ar: [58, 76], ll: [-30, 12], lr: [46, -16] }, look: 3, ...face }) + BIKE(bc));
const BIKE = (c) => [[-30], [30]].map(([a]) => C(a, -18, 18, 'none', ` stroke="${P.ink}" stroke-width="4.500"`) + C(a, -18, 3, P.ink)).join('') + Ln('M-30 -18L-12 -46H16L-2 -18H-30M-2 -18L-14 -50M30 -18L14 -54L22 -58M-20 -52H-6', c, 5);
