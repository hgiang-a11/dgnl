// Cảnh bài 1–5: chào hỏi, gia đình, số đếm, màu sắc, đồ ăn và đồ uống
import { P, C, E, R, Pth, L, Ln, T, at, g, svg, ground, person, baby, star, heart, spark, CAST } from './kit.mjs';
import * as O from './objs.mjs';

const spot = (x, y, r = 48, fill = '#ffffff') => C(x, y, r, fill, ' opacity=".55"');
const hiWaves = (x, y) => Ln(`M${x} ${y}q6 -6 0 -12M${x + 7} ${y + 3}q9 -9 0 -18`, P.orange, 2.6);
const COLORS = {
  red: [P.red, P.red2], blue: [P.blue, P.blue2], green: [P.green, P.green2], yellow: [P.yellow, P.yellow2], black: ['#30323f', '#1c1d26'],
  white: ['#ffffff', '#d5dbe6'], orange: [P.orange, P.orange2], pink: [P.pink, P.pink2], brown: [P.brown, P.brown2], purple: [P.purple, P.purple2],
};
// vệt sơn loang + hộp sơn + cọ
function paint(c, c2) {
  return svg(
    Pth('M40 150C20 140 26 112 48 110C52 84 84 76 100 92C120 72 160 82 156 112C182 116 182 148 160 156C150 176 118 178 104 166C84 182 50 176 40 150Z', c) +
    Pth('M60 160C76 168 92 170 104 166C118 178 150 176 160 156C140 160 120 162 104 156C90 162 74 162 60 160Z', c2, ' opacity=".7"') +
    C(166, 92, 8, c) + C(36, 104, 6, c) + C(150, 178, 5, c) +
    E(78, 116, 10, 6, 'rgba(255,255,255,.35)', ' transform="rotate(-20 78 116)"') +
    at(120, 64, 1, R(-20, -30, 40, 46, 6, '#dfe5ee') + R(-20, -30, 40, 10, 5, '#c3ccd9') + Pth('M-20 -22H20V-10Q14 0 10 -10Q6 2 0 -10Q-6 4 -12 -10Q-16 -4 -20 -10Z', c) + R(-12, -4, 24, 14, 3, c) + Ln('M-22 -28q22 -26 44 0', P.grey2, 3)) +
    at(64, 70, 1, R(-4, -40, 8, 40, 3, P.tan) + R(-6, -2, 12, 8, 2, P.grey2) + Pth('M-6 6H6Q8 20 0 26Q-8 20 -6 6Z', c), -28));
}
// số lớn + hàng đồ vật
function num(n, color, color2, item) {
  const big = at(100, 66, 1, T(3, 30, String(n), 78, color2) + T(0, 26, String(n), 78, color));
  const perRow = n <= 5 ? n : Math.ceil(n / 2);
  const rows = Math.ceil(n / perRow);
  const gap = Math.min(46, 168 / perRow);
  const sz = Math.min(1.25, gap / 34);
  let items = '';
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / perRow), cIdx = i % perRow, inRow = Math.min(perRow, n - r * perRow);
    const x = 100 + (cIdx - (inRow - 1) / 2) * gap;
    const y = (rows === 1 ? 140 : 126) + r * gap * 1.02;
    items += item(x, y, sz);
  }
  return svg(ground(100, 184, 80, 6) + big + items);
}
const ITEMS = {
  balloon: (x, y, s) => at(x, y, s, Ln('M0 16q-4 8 2 16', P.grey2, 1.8) + E(0, 0, 14, 17, P.red) + Pth('M-3 16h6l-3 4z', P.red2) + E(-5, -6, 3, 5, 'rgba(255,255,255,.5)')),
  bird: (x, y, s) => at(x, y, s, E(0, 2, 15, 13, P.sky) + C(9, -6, 9, P.sky) + Pth('M16 -6l8 3l-8 3z', P.orange) + C(11, -8, 2.2, P.ink) + Pth('M-6 0q-8 -10 -14 0q8 6 14 0z', '#58b5ee')),
  fish: (x, y, s) => at(x, y, s, Pth('M-16 0C-8 -14 10 -14 16 0C10 14 -8 14 -16 0Z', P.orange) + Pth('M-14 0l-10 -10v20z', P.orange2) + C(8, -3, 2.6, P.ink) + Ln('M-2 -8q4 8 0 16', P.orange2, 2)),
  flower: (x, y, s) => at(x, y + 14, s * .9, O.flower(0, 0, 1, P.pink)),
  star: (x, y, s) => star(x, y, 16 * s, P.yellow),
  apple: (x, y, s) => O.apple(x, y, s * .8),
  heart: (x, y, s) => heart(x, y + 3, s * 1.4, P.pink),
  ball: (x, y, s) => O.ball(x, y, s * .7),
  duck: (x, y, s) => at(x, y, s, E(0, 4, 16, 11, P.yellow) + C(8, -8, 8, P.yellow) + Pth('M15 -8l8 2l-8 3z', P.orange) + C(10, -10, 1.8, P.ink) + Pth('M-10 2q6 8 12 0z', P.yellow2)),
  cake: (x, y, s) => at(x, y, s, R(-14, -6, 28, 20, 4, P.pink) + R(-14, -6, 28, 6, 3, P.white) + R(-1.5, -16, 3, 10, 1, P.sky) + E(0, -19, 2.5, 4, P.orange)),
};

export default function () {
  const s = {};
  // ===== Bài 1: chào hỏi =====
  s.hello = svg(ground(100, 184, 80) + person('lan', 62, 184, 1.12, { pose: 'wave', mouth: 'open' }) + hiWaves(84, 70) + person('nam', 142, 184, 1.12, { pose: 'wave', mouth: 'big', look: -3 }) + O.bubble(100, 30, 40, 26, 92, 48, P.white, heart(100, 31, 1, P.red)));
  s.goodbye = svg(ground(100, 184, 84) + O.house(150, 150, .78) + person('lan', 146, 184, .9, { pose: 'wave', mouth: 'smile' }) + person('nam', 56, 184, 1.12, { pose: 'wave', mouth: 'open', look: 4, item: '' }) + O.motion(28, 120, -1) + Ln('M78 176q30 6 50 -2', 'rgba(120,90,60,.35)', 3, ' stroke-dasharray="2 7"'));
  s['thank-you'] = svg(ground(100, 184, 80) + person('nam', 60, 184, 1.1, { pose: 'give', item: O.gift(4, -4, .5) }) + person('lan', 142, 184, 1.1, { pose: 'hold', eyes: 'happy', mouth: 'open', look: -3 }) + heart(140, 36, 1.5, P.red) + spark(116, 30, .8) + spark(164, 48, .6));
  s.please = svg(ground() + person('nam', 100, 184, 1.32, { pose: 'hold', eyes: 'wide', brows: 'up', mouth: 'o' }) + spark(52, 60, .9, P.pink) + spark(150, 46, .7, P.pink) + heart(152, 78, 1, P.pink));
  s.sorry = svg(ground() + person('nam', 92, 184, 1.3, { pose: 'think', eyes: 'open', brows: 'sad', mouth: 'wavy', look: -3 }) + at(150, 176, 1, Pth('M-16 0L-12 -14L-2 -10L-4 0Z', P.sky) + Pth('M2 0L6 -16L16 -12L14 0Z', P.sky) + Pth('M-22 4L-18 -4L-12 2Z', '#58b5ee')) + O.sweat(122, 64, 1.2));
  s.yes = svg(ground() + person('lan', 86, 184, 1.32, { pose: 'cheer', eyes: 'happy', mouth: 'big' }) + O.check(154, 60, 24));
  s.no = svg(ground() + person('nam', 86, 184, 1.32, { pose: 'point', brows: 'angry', mouth: 'flat', limbs: { ar: [92, 140] } }) + O.cross(156, 58, 24));
  s.name = svg(ground(100, 184, 60) + person('lan', 66, 184, 1.12, { pose: 'point', mouth: 'smile', limbs: { ar: [80, 70] } }) +
    at(142, 104, 1, R(-36, -34, 72, 66, 10, 'rgba(0,0,0,.12)', ' transform="translate(3 4)"') + R(-36, -34, 72, 66, 10, P.white) + Pth('M-36 -24Q-36 -34 -26 -34H26Q36 -34 36 -24V-10H-36Z', P.blue) + C(-16, 8, 10, P.skin) + Pth('M-26 26q0 -12 10 -12q10 0 10 12z', P.yellow) + Pth('M-26 6c0 -14 20 -14 20 0q-6 -6 -14 -4z', '#2f2a3d') + R(2, 2, 26, 5, 2.5, P.grey) + R(2, 13, 18, 5, 2.5, P.grey) + R(-6, -42, 12, 14, 3, P.grey2)));
  s.friend = svg(ground(100, 184, 80) + person('lan', 72, 184, 1.15, { pose: 'wave', eyes: 'happy', mouth: 'open', limbs: { ar: [70, 60] } }) + person('nam', 128, 184, 1.15, { pose: 'wave', eyes: 'happy', mouth: 'big', limbs: { al: [70, 60] } }) + heart(100, 32, 1.6, P.pink) + spark(70, 26, .7) + spark(132, 22, .6));
  s['good-morning'] = svg(O.sun(100, 96, 1.35, true) + Pth('M10 150Q60 118 110 140Q150 120 190 140V190H10Z', '#9fdc7a') + Pth('M10 166Q70 146 120 162Q160 150 190 160V190H10Z', P.green) + person('lan', 100, 186, 1.1, { pose: 'cheer', eyes: 'happy', mouth: 'open' }) + O.cloud(40, 52, .6) + O.cloud(162, 40, .5));

  // ===== Bài 2: gia đình =====
  s.mother = svg(ground(100, 184, 76) + spot(100, 80, 58) + person('mom', 100, 184, 1.22, { pose: 'hold', eyes: 'happy', mouth: 'smile', item: '' }) + person('lan', 146, 184, .72, { pose: 'wave', mouth: 'open', look: -3 }) + heart(100, 18, 1.3, P.pink));
  s.father = svg(ground(100, 184, 76) + spot(100, 76, 58) + person('dad', 100, 184, 1.2, { pose: 'hips', mouth: 'big' }) + person('nam', 154, 184, .7, { pose: 'cheer', mouth: 'open', look: -3 }));
  s.sister = svg(ground(100, 184, 76) + spot(74, 98, 48) + person('lan', 74, 184, 1.12, { pose: 'wave', mouth: 'open' }) + person('nam', 140, 184, .92, { pose: 'point', look: -4, limbs: { ar: [-80, -80] } }) + heart(74, 28, 1, P.pink));
  s.brother = svg(ground(100, 184, 76) + spot(126, 98, 48) + person('nam', 126, 184, 1.12, { pose: 'wave', mouth: 'big' }) + person('lan', 60, 184, .92, { pose: 'point', look: 4, limbs: { ar: [80, 80] } }) + heart(126, 28, 1, P.blue));
  s.baby = svg(ground(100, 184, 50) + baby(100, 184, 1.75, { mouth: 'open', eyes: 'open' }) + at(152, 120, 1, R(-2, 0, 4, 30, 2, P.pink) + C(0, 0, 11, P.yellow) + C(0, 0, 5, P.orange)) + heart(50, 70, 1, P.pink));
  s.family = svg(ground(100, 186, 88) + Pth('M18 92L100 30L182 92Z', P.red) + Pth('M100 30L182 92H160L100 46Z', P.red2, ' opacity=".5"') + person('dad', 52, 186, .9, { pose: 'stand', mouth: 'big' }) + person('mom', 148, 186, .88, { pose: 'stand', mouth: 'big' }) + person('nam', 82, 186, .66, { pose: 'cheer', mouth: 'open' }) + person('lan', 118, 186, .66, { pose: 'cheer', mouth: 'open' }) + heart(100, 66, 1.2, P.white));
  s.son = svg(ground(100, 184, 76) + spot(132, 112, 40) + person('dad', 74, 184, 1.12, { pose: 'give', mouth: 'smile', look: 3, limbs: { ar: [60, 120] } }) + person('nam', 132, 184, .82, { pose: 'cheer', eyes: 'happy', mouth: 'big', look: -2 }));
  s.daughter = svg(ground(100, 184, 76) + spot(132, 112, 40) + person('mom', 72, 184, 1.12, { pose: 'give', mouth: 'smile', look: 3, limbs: { ar: [60, 120] } }) + person('lan', 132, 184, .82, { pose: 'cheer', eyes: 'happy', mouth: 'big', look: -2 }));
  s.grandmother = svg(ground() + person('grandma', 92, 184, 1.25, { pose: 'give', eyes: 'happy', mouth: 'smile', item: at(0, 0, 1, R(-2, -6, 4, 42, 2, P.brown2)) }) + at(146, 110, 1, C(0, 0, 13, P.pink) + Ln('M-10 -6q10 8 20 0M-12 2q12 8 24 0', P.pink2, 2)) + heart(50, 50, 1, P.pink));
  s.grandfather = svg(ground() + person('grandpa', 92, 184, 1.25, { pose: 'give', eyes: 'happy', mouth: 'smile', item: at(0, 0, 1, R(-2, -6, 4, 42, 2, P.brown2) + Ln('M0 -6q0 -8 -8 -8', P.brown2, 4)) }) + O.mug(152, 150, .6, P.white, P.green2, P.green) + O.steam(152, 128, .6, 'rgba(160,160,180,.6)'));

  // ===== Bài 3: số đếm =====
  const N = [['one', P.red, P.red2, 'balloon'], ['two', P.orange, P.orange2, 'bird'], ['three', P.yellow, P.yellow2, 'fish'], ['four', P.green, P.green2, 'flower'], ['five', P.teal, P.teal2, 'star'],
    ['six', P.blue, P.blue2, 'apple'], ['seven', P.purple, P.purple2, 'heart'], ['eight', P.pink, P.pink2, 'ball'], ['nine', P.brown, P.brown2, 'duck'], ['ten', P.red, P.red2, 'cake']];
  N.forEach(([w, c1, c2, it], i) => { s[w] = num(i + 1, c1, c2, ITEMS[it]); });

  // ===== Bài 4: màu sắc =====
  for (const [w, [c, c2]] of Object.entries(COLORS)) s[w] = paint(c, c2);

  // ===== Bài 5: đồ ăn và đồ uống =====
  s.water = svg(ground(100, 182, 46) + O.glass(100, 124, 1.8, '#6cc8ff', .7) + O.drop(160, 60, 1.6) + O.drop(42, 86, 1.1));
  s.milk = svg(ground(100, 182, 70) + at(76, 112, 1, Pth('M-26 -30L-14 -52H14L26 -30Z', '#dfe7f3') + R(-26, -30, 52, 98, 6, P.white) + R(-26, -4, 52, 34, 0, P.blue) + Pth('M-18 22q8 -18 18 -6q10 -12 18 6z', P.white) + R(14, -30, 12, 98, 4, 'rgba(0,0,0,.06)') + R(-8, -60, 16, 10, 3, P.blue2)) + O.glass(146, 152, .9, P.white, .8));
  s.bread = svg(ground(100, 180, 66) + O.bread(92, 140, 2.1) + at(156, 86, 1.1, R(-16, -18, 32, 34, 12, '#f3c98d') + R(-12, -14, 24, 28, 9, '#fff1d6')));
  s.rice = svg(ground(100, 180, 56) + O.bowl(100, 140, 1.5, P.blue, Pth('M-28 -4C-28 -26 28 -26 28 -4Z', P.white) + E(-10, -14, 3, 1.6, '#e8edf5') + E(6, -18, 3, 1.6, '#e8edf5') + E(14, -9, 3, 1.6, '#e8edf5')) + L([[120, 70], [178, 40]], P.brown, 5) + L([[126, 80], [182, 56]], P.brown2, 5) + O.steam(100, 92, 1, 'rgba(160,170,190,.55)'));
  s.egg = svg(ground(100, 180, 70) + O.plate(114, 146, 2) + O.friedEgg(116, 134, 1.7) + O.egg(42, 148, 1.4));
  s.apple = svg(ground(100, 182, 50) + O.apple(100, 116, 2.6));
  s.tea = svg(ground(100, 180, 74) + at(74, 130, 1.4, E(0, 0, 32, 28, P.green) + Pth('M30 -4q22 -10 22 -26l4 4q0 26 -22 34z', P.green) + Pth('M-30 -2q-18 0 -16 16q6 10 18 2', 'none', ` stroke="${P.green}" stroke-width="7"`) + R(-14, -34, 28, 8, 4, P.green2) + C(0, -36, 5, P.green2) + E(-12, -8, 6, 10, 'rgba(255,255,255,.3)')) + at(150, 158, 1.05, E(0, 14, 30, 7, '#e6ebf3') + Pth('M-22 -12H22Q22 16 0 16Q-22 16 -22 -12Z', P.white) + E(0, -12, 22, 6, '#c7914a') + Pth('M20 -6q12 0 10 10q-2 6 -12 6', 'none', ` stroke="${P.white}" stroke-width="5"`)) + O.steam(150, 128, .8, 'rgba(160,170,190,.55)'));
  s.coffee = svg(ground(100, 182, 60) + O.mug(92, 128, 2, P.red, '#5b3520', P.red2) + O.steam(92, 78, 1.2, 'rgba(150,130,120,.45)') + at(160, 170, 1, E(0, 0, 7, 9, P.brown2) + Ln('M0 -8q-3 8 0 16', '#c78a5b', 1.6)) + at(40, 172, 1, E(0, 0, 7, 9, P.brown2, ' transform="rotate(40)"')));
  s.juice = svg(ground(100, 182, 60) + O.glass(96, 134, 1.4, P.orange, .8) + L([[104, 96], [124, 50], [140, 50]], P.pink, 6) + at(130, 96, 1, C(0, 0, 18, P.orange) + C(0, 0, 14, '#ffd27a') + Ln('M0 -13v26M-13 0h26M-9 -9l18 18M9 -9l-18 18', P.orange, 1.6)) + at(52, 164, 1, C(0, 0, 14, P.orange) + C(-4, -4, 4, 'rgba(255,255,255,.4)') + leaf(0, -12, .5, 30)));
  s.beer = svg(ground(100, 182, 56) + at(96, 130, 1.4, Pth('M22 -14q18 0 18 16q0 16 -20 16', 'none', ` stroke="#e7c76b" stroke-width="7"`) + R(-24, -26, 48, 62, 8, '#ffbf2e') + R(-24, 8, 48, 28, 8, '#f5a90f') + Pth('M-28 -26C-30 -40 -14 -44 -8 -36C-2 -46 14 -44 16 -36C26 -42 32 -30 26 -24Q0 -18 -28 -26Z', P.white) + C(-10, 0, 2.4, 'rgba(255,255,255,.7)') + C(4, 14, 2, 'rgba(255,255,255,.7)') + C(12, -4, 1.6, 'rgba(255,255,255,.7)') + R(-20, -18, 6, 48, 3, 'rgba(255,255,255,.3)')));
  return s;
}
const leaf = O.leaf;
