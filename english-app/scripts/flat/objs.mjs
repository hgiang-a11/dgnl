// Đồ vật vẽ phẳng dùng chung cho các cảnh (khung 200×200, vẽ quanh gốc tọa độ để đặt bằng at()).
import { P, C, E, R, Pth, L, Ln, T, at, g, star, heart, spark } from './kit.mjs';

// Bong bóng lời nói: tâm (x,y), rộng w, cao h, đuôi chỉ về (tx,ty)
export const bubble = (x, y, w, h, tx, ty, fill = P.white, inner = '') =>
  Pth(`M${x - w / 2 + 12} ${y - h / 2}H${x + w / 2 - 12}Q${x + w / 2} ${y - h / 2} ${x + w / 2} ${y - h / 2 + 12}V${y + h / 2 - 12}Q${x + w / 2} ${y + h / 2} ${x + w / 2 - 12} ${y + h / 2}H${(x + tx) / 2 + 6}L${tx} ${ty}L${(x + tx) / 2 - 6} ${y + h / 2}H${x - w / 2 + 12}Q${x - w / 2} ${y + h / 2} ${x - w / 2} ${y + h / 2 - 12}V${y - h / 2 + 12}Q${x - w / 2} ${y - h / 2} ${x - w / 2 + 12} ${y - h / 2}Z`, fill) + inner;
export const think = (x, y, w, h, tx, ty, inner = '') => E(x, y, w / 2, h / 2, P.white) + C((x + tx) / 2 + 2, (y + h / 2 + ty) / 2, 4, P.white) + C(tx, ty, 2.6, P.white) + inner;
export const check = (x, y, r = 18) => C(x, y, r, P.green) + Ln(`M${x - r * .45} ${y}l${r * .3} ${r * .32}l${r * .55} ${r * .6 * -1}`, P.white, r * .26);
export const cross = (x, y, r = 18) => C(x, y, r, P.red) + Ln(`M${x - r * .38} ${y - r * .38}l${r * .76} ${r * .76}M${x + r * .38} ${y - r * .38}l${r * -.76} ${r * .76}`, P.white, r * .26);
export const qmark = (x, y, s = 1, fill = P.blue) => at(x, y, s, C(0, 0, 18, fill) + T(0, 9, '?', 26, P.white));
export const motion = (x, y, dir = -1, color = 'rgba(80,60,40,.35)') => Ln(`M${x} ${y}h${dir * 16}M${x + dir * 4} ${y + 9}h${dir * 12}M${x} ${y + 18}h${dir * 16}`, color, 3);
export const zz = (x, y, s = 1) => at(x, y, s, T(0, 0, 'z', 16, P.blue) + T(11, -12, 'z', 12, P.blue) + T(19, -21, 'z', 9, P.blue));
export const sweat = (x, y, s = 1) => at(x, y, s, Pth('M0 -7Q5 0 5 3A5 5 0 0 1 -5 3Q-5 0 0 -7Z', P.sky));
export const steam = (x, y, s = 1, c = 'rgba(255,255,255,.9)') => at(x, y, s, Ln('M-8 0q-5 -7 0 -13t0 -13M0 -2q-5 -7 0 -13t0 -13M8 0q-5 -7 0 -13t0 -13', c, 3));
export const shine = (x, y, s = 1) => at(x, y, s, Ln('M0 -14v-8M10 -10l6 -6M-10 -10l-6 -6M14 0h8M-14 0h-8', P.yellow, 3));

// --- thức ăn, đồ uống ---
export const apple = (x, y, s = 1, fill = P.red, fill2 = P.red2) => at(x, y, s, Pth('M0 -12C-6 -17 -20 -16 -21 0C-22 14 -10 22 0 18C10 22 22 14 21 0C20 -16 6 -17 0 -12Z', fill) + Pth('M10 -12C17 -9 21 -3 21 2C20 13 12 20 4 19C14 13 17 2 10 -12Z', fill2, ' opacity=".55"') + E(-10, -5, 3.5, 6, 'rgba(255,255,255,.45)', ' transform="rotate(25 -10 -5)"') + Ln('M0 -12q0 -6 3 -10', P.brown, 3) + Pth('M3 -16q8 -9 14 -4q-6 7 -14 4z', P.green));
export const glass = (x, y, s = 1, liquid = P.sky, level = .75, extra = '') => at(x, y, s, Pth('M-16 -30H16L13 26Q12 30 8 30H-8Q-12 30 -13 26Z', 'rgba(210,236,255,.75)') + Pth(`M${-16 + 3 * (1 - level)} ${30 - 60 * level}H${16 - 3 * (1 - level)}L13 26Q12 30 8 30H-8Q-12 30 -13 26Z`, liquid) + Pth('M-12 -26h4l-3 50h-3z', 'rgba(255,255,255,.6)') + extra);
export const mug = (x, y, s = 1, body = P.white, drink = P.brown, band = P.blue) => at(x, y, s, Pth('M17 -12q15 0 15 13q0 13 -16 13', 'none', ` stroke="${body}" stroke-width="6"`) + R(-20, -20, 40, 44, 10, body) + R(-20, -20, 40, 10, 5, drink) + R(-20, 4, 40, 6, 0, band) + R(10, -10, 7, 30, 3, 'rgba(0,0,0,.07)'));
export const plate = (x, y, s = 1, w = 34) => at(x, y, s, E(0, 0, w, w * .3, '#e6ebf3') + E(0, -2, w * .78, w * .22, P.white));
export const bowl = (x, y, s = 1, fill = P.blue, inner = '') => at(x, y, s, inner + Pth('M-30 -4H30Q28 22 0 24Q-28 22 -30 -4Z', fill) + Pth('M14 -4H30Q28 22 4 24Q20 14 14 -4Z', 'rgba(0,0,0,.12)') + R(-30, -6, 60, 5, 2.5, 'rgba(255,255,255,.35)'));
export const egg = (x, y, s = 1) => at(x, y, s, Pth('M0 -18C10 -18 15 0 15 6C15 15 8 20 0 20C-8 20 -15 15 -15 6C-15 0 -10 -18 0 -18Z', '#fff8ea') + Pth('M6 -12C12 -6 15 2 15 6C15 15 8 20 0 20C10 14 11 2 6 -12Z', '#efe2c8'));
export const friedEgg = (x, y, s = 1) => at(x, y, s, Pth('M-26 0C-30 -14 -14 -20 -4 -16C6 -24 26 -18 24 -4C34 6 20 20 4 16C-10 22 -30 14 -26 0Z', P.white) + C(-1, -1, 10, P.yellow) + C(-4, -4, 3, 'rgba(255,255,255,.6)'));
export const bread = (x, y, s = 1) => at(x, y, s, Pth('M-34 8C-36 -10 -24 -20 0 -20C24 -20 36 -10 34 8Q34 16 26 16H-26Q-34 16 -34 8Z', P.tan) + Pth('M-34 8C-36 -10 -24 -20 0 -20C24 -20 36 -10 34 8Q20 0 0 0Q-20 0 -34 8Z', '#d99a4e') + Ln('M-16 -14l8 10M-2 -16l8 10M12 -14l8 10', '#f3c98d', 3));
export const leaf = (x, y, s = 1, r = 0, fill = P.green) => at(x, y, s, Pth('M0 0Q8 -14 0 -26Q-8 -14 0 0Z', fill) + Ln('M0 -2v-20', 'rgba(255,255,255,.4)', 1.4), r);

// --- đồ vật ---
export const calPage = (x, y, s = 1, head = P.red, big = '', small = '', bigColor = P.ink) => at(x, y, s,
  R(-34, -32, 68, 72, 10, 'rgba(0,0,0,.12)', ' transform="translate(3 4)"') + R(-34, -32, 68, 72, 10, P.white) + Pth('M-34 -22Q-34 -32 -24 -32H24Q34 -32 34 -22V-8H-34Z', head) +
  C(-18, -32, 4, P.ink2) + C(18, -32, 4, P.ink2) + R(-20, -38, 4, 12, 2, P.grey2) + R(16, -38, 4, 12, 2, P.grey2) +
  (small ? T(0, -13, small, 11, P.white) : '') + (big ? T(0, 29, big, 34, bigColor) : ''));
export const clock = (x, y, s = 1, h = 10, m = 0, face = P.white, rim = P.blue) => {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  let ticks = '';
  for (let i = 0; i < 12; i++) ticks += R(-1.5, -26, 3, i % 3 ? 4 : 7, 1.5, i % 3 ? P.grey2 : P.ink2, ` transform="rotate(${i * 30})"`);
  return at(x, y, s, C(0, 0, 34, rim) + C(0, 0, 28, face) + ticks + Ln('M0 0v-14', P.ink, 4.5, ` transform="rotate(${ha})"`) + Ln('M0 0v-21', P.ink2, 3.2, ` transform="rotate(${ma})"`) + C(0, 0, 3.5, P.red));
};
export const book = (x, y, s = 1, cover = P.blue, cover2 = P.blue2) => at(x, y, s, R(-24, -30, 48, 60, 6, cover2) + R(-20, -30, 44, 56, 6, cover) + R(-24, 22, 46, 8, 3, P.paper) + R(-14, -18, 28, 8, 4, 'rgba(255,255,255,.5)') + R(-24, -30, 7, 60, 3, cover2));
export const openBook = (x, y, s = 1, cover = P.blue) => at(x, y, s, Pth('M-44 -18Q-22 -26 0 -18Q22 -26 44 -18V22Q22 14 0 22Q-22 14 -44 22Z', cover) + Pth('M-40 -20Q-20 -28 0 -20V18Q-20 10 -40 18Z', P.white) + Pth('M40 -20Q20 -28 0 -20V18Q20 10 40 18Z', P.paper) + Ln('M-32 -10q14 -5 26 0M-32 -2q14 -5 26 0M-32 6q14 -5 26 0M8 -10q14 -5 26 0M8 -2q14 -5 26 0M8 6q14 -5 26 0', P.grey, 2.2));
export const phone = (x, y, s = 1, body = P.ink, screen = P.sky) => at(x, y, s, R(-15, -28, 30, 56, 7, body) + R(-12, -22, 24, 42, 3, screen) + R(-5, -26, 10, 2.4, 1.2, P.ink2) + C(0, 24, 2.2, P.ink2));
export const pencil = (x, y, s = 1, r = 0, body = P.yellow) => at(x, y, s, R(-5, -30, 10, 46, 1.5, body) + R(-5, -30, 4, 46, 1.5, 'rgba(255,255,255,.35)') + R(-5, -36, 10, 7, 3, P.pink) + R(-5, -31, 10, 4, 0, P.grey2) + Pth('M-5 16H5L0 30Z', P.tan) + Pth('M-2 25H2L0 30Z', P.ink), r);
export const pen = (x, y, s = 1, r = 0, body = P.blue) => at(x, y, s, R(-5, -30, 10, 44, 5, body) + R(2, -26, 3, 18, 1.5, P.grey) + Pth('M-5 12H5L2 24H-2Z', P.grey) + Pth('M-1.5 22h3l-1.5 6z', P.ink), r);
export const bag = (x, y, s = 1, body = P.red, body2 = P.red2) => at(x, y, s, Pth('M-12 -18Q-12 -32 0 -32Q12 -32 12 -18', 'none', ` stroke="${body2}" stroke-width="5"`) + R(-28, -20, 56, 48, 10, body) + R(-28, -20, 56, 18, 9, body2) + R(-6, -6, 12, 8, 3, P.yellow));
export const ball = (x, y, s = 1) => at(x, y, s, C(0, 0, 22, P.white) + Pth('M0 -8l8 6l-3 9h-10l-3 -9z', P.ink) + Pth('M-8 -20l8 4l8 -4M-21 -4l5 3M21 -4l-5 3M-12 18l3 -6M12 18l-3 -6', 'none', ` stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"`) + Pth('M0 -22a22 22 0 0 1 22 22a22 22 0 0 1 -6 15a24 24 0 0 0 -16 -37z', 'rgba(0,0,0,.08)'));
export const gift = (x, y, s = 1, box = P.purple, rib = P.yellow) => at(x, y, s, R(-24, -12, 48, 36, 5, box) + R(-27, -20, 54, 12, 4, P.purple2) + R(-5, -20, 10, 44, 0, rib) + Pth('M0 -20C-12 -36 -26 -26 -14 -20ZM0 -20C12 -36 26 -26 14 -20Z', rib));
export const house = (x, y, s = 1, wall = P.cream, roof = P.red, door = P.brown) => at(x, y, s, Pth('M-46 -14L0 -50L46 -14Z', roof) + R(-38, -16, 76, 56, 4, wall) + R(-10, 8, 20, 32, 4, door) + R(-30, -4, 16, 16, 3, P.sky) + R(14, -4, 16, 16, 3, P.sky) + R(22, -46, 10, 18, 2, P.ink2));
export const cloud = (x, y, s = 1, fill = P.white) => at(x, y, s, Pth('M-30 12C-42 12 -42 -6 -28 -6C-28 -22 -6 -26 0 -12C6 -24 28 -20 26 -4C40 -4 40 12 28 12Z', fill) + Pth('M-30 12H28C34 12 37 8 36 4C30 8 -24 8 -38 6C-38 10 -34 12 -30 12Z', 'rgba(150,170,200,.35)'));
export const sun = (x, y, s = 1, face = false) => {
  let rays = '';
  for (let i = 0; i < 8; i++) rays += R(-4, -42, 8, 14, 4, P.orange, ` transform="rotate(${i * 45})"`);
  return at(x, y, s, rays + C(0, 0, 26, P.yellow) + C(6, 6, 18, 'rgba(255,170,0,.25)') + (face ? E(-8, -3, 2.6, 3.4, P.ink) + E(8, -3, 2.6, 3.4, P.ink) + Ln('M-6 6q6 6 12 0', P.mouth, 2.4) + E(-14, 4, 3.4, 2.2, P.blush, ' opacity=".8"') + E(14, 4, 3.4, 2.2, P.blush, ' opacity=".8"') : ''));
};
export const moon = (x, y, s = 1) => at(x, y, s, Pth('M8 -26A26 26 0 1 0 26 8A20 20 0 1 1 8 -26Z', P.yellow) + C(-6, 4, 3.5, 'rgba(230,160,0,.4)') + C(4, 14, 2.5, 'rgba(230,160,0,.4)'));
export const drop = (x, y, s = 1, fill = P.sky) => at(x, y, s, Pth('M0 -14Q9 -2 9 4A9 9 0 0 1 -9 4Q-9 -2 0 -14Z', fill) + E(-3, 3, 2, 3.4, 'rgba(255,255,255,.6)'));
export const flake = (x, y, s = 1, c = P.white) => at(x, y, s, Ln('M0 -12v24M-10.4 -6l20.8 12M-10.4 6l20.8 -12M-3 -9l3 3l3 -3M-3 9l3 -3l3 3', c, 3));
export const tree = (x, y, s = 1, leafC = P.green, leaf2 = P.green2) => at(x, y, s, R(-6, -20, 12, 22, 4, P.brown) + C(0, -40, 26, leafC) + C(-14, -30, 16, leafC) + C(14, -30, 16, leafC) + C(10, -36, 14, leaf2, ' opacity=".5"'));
export const flower = (x, y, s = 1, petal = P.pink, mid = P.yellow) => at(x, y, s, Ln('M0 0v-26', P.green2, 3) + leaf(0, -10, .6, 50) + [0, 72, 144, 216, 288].map((a) => E(0, -38, 6, 9, petal, ` transform="rotate(${a} 0 -30)"`)).join('') + C(0, -30, 6, mid));
export const heartBig = heart;
export const starBig = star;
export { spark };
