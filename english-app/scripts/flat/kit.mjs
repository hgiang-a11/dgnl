// Bộ vẽ tranh phẳng 2D (tự vẽ, không viền, mảng màu phẳng + mảng tối/sáng) cho ảnh minh họa từ vựng.
// Mọi cảnh dùng khung 200×200. Nhân vật là dàn nhân vật riêng của app: Lan, Nam, mẹ, bố, bà, ông, em bé.

// ---------- Bảng màu ----------
export const P = {
  ink: '#2b2d42', ink2: '#454a66', white: '#ffffff', paper: '#f7f4ec', grey: '#c9cfdc', grey2: '#9aa3b8', shadow: 'rgba(60,40,20,.13)',
  red: '#ff4f5e', red2: '#d93445', orange: '#ff9a2e', orange2: '#e57a10', yellow: '#ffcd2e', yellow2: '#eaa90c',
  green: '#3cc46b', green2: '#259a4f', lime: '#9be15d', teal: '#20c4b4', teal2: '#139a8d', sky: '#7fd0ff',
  blue: '#3d8bff', blue2: '#2563d6', navy: '#2f3f6b', purple: '#9d6bff', purple2: '#7646e0', pink: '#ff7eb6', pink2: '#e2558f',
  brown: '#a8693a', brown2: '#7e4a24', tan: '#e8b77c', tan2: '#c9904f', cream: '#fff3d6',
  skin: '#ffcfa6', skin2: '#f0ad80', skinB: '#e2a273', skinB2: '#c98252', blush: '#ff9d9d', mouth: '#8a2d3b', tongue: '#ff7c8a',
};

const f = (n) => Math.round(n * 100) / 100;
export const g = (body, t = '') => `<g${t ? ` transform="${t}"` : ''}>${body}</g>`;
export const at = (x, y, s = 1, body, r = 0) => g(body, `translate(${f(x)} ${f(y)})${s !== 1 ? ` scale(${s})` : ''}${r ? ` rotate(${r})` : ''}`);
export const C = (cx, cy, r, fill, extra = '') => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}"${extra}/>`;
export const E = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"${extra}/>`;
export const R = (x, y, w, h, rr, fill, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(rr)}" fill="${fill}"${extra}/>`;
export const Pth = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
export const L = (pts, color, w, extra = '') => `<polyline points="${pts.map((p) => f(p[0]) + ',' + f(p[1])).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
export const Ln = (d, color, w, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
export const T = (x, y, txt, size, fill, extra = '') => `<text x="${f(x)}" y="${f(y)}" font-family="Nunito" font-weight="900" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${txt}</text>`;
export const ground = (cx = 100, cy = 186, rx = 62, ry = 7) => E(cx, cy, rx, ry, P.shadow);
// Mảng nền mềm sau cảnh (giống tấm phông tròn)
export const blob = (fill, cx = 100, cy = 100, r = 84) => Pth(`M${cx} ${cy - r}C${cx + r * .62} ${cy - r} ${cx + r} ${cy - r * .58} ${cx + r * .98} ${cy - r * .02}C${cx + r * .96} ${cy + r * .6} ${cx + r * .55} ${cy + r} ${cx - r * .02} ${cy + r * .97}C${cx - r * .6} ${cy + r * .94} ${cx - r} ${cy + r * .55} ${cx - r * .97} ${cy}C${cx - r * .94} ${cy - r * .6} ${cx - r * .58} ${cy - r} ${cx} ${cy - r}Z`, fill);
export const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${body}</svg>`;
// lấp lánh 4 cánh
export const spark = (x, y, s = 1, fill = P.yellow) => at(x, y, s, Pth('M0 -8 Q1.4 -1.4 8 0 Q1.4 1.4 0 8 Q-1.4 1.4 -8 0 Q-1.4 -1.4 0 -8Z', fill));
export const heart = (x, y, s = 1, fill = P.red) => at(x, y, s, Pth('M0 6 C-14 -3 -9 -14 0 -7 C9 -14 14 -3 0 6Z', fill));
export const star = (x, y, r, fill = P.yellow, rot = 0) => {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = (Math.PI / 5) * i - Math.PI / 2 + rot; const rr = i % 2 ? r * .48 : r; d += (i ? 'L' : 'M') + f(x + rr * Math.cos(a)) + ' ' + f(y + rr * Math.sin(a)); }
  return Pth(d + 'Z', fill, ' stroke-linejoin="round"');
};

// ---------- Nhân vật ----------
// Dàn nhân vật (màu riêng, kiểu tóc riêng)
export const CAST = {
  lan: { skin: P.skin, skin2: P.skin2, hair: '#2f2a3d', hairStyle: 'bob', clip: P.pink, top: P.yellow, top2: P.yellow2, low: P.blue, low2: P.blue2, lowType: 'skirt', shoe: P.red },
  nam: { skin: P.skinB, skin2: P.skinB2, hair: '#3b2a22', hairStyle: 'spiky', top: P.blue, top2: P.blue2, low: P.navy, low2: '#243256', lowType: 'pants', shoe: P.orange },
  mom: { skin: P.skin, skin2: P.skin2, hair: '#4a2c2a', hairStyle: 'long', top: P.green, top2: P.green2, low: P.green, low2: P.green2, lowType: 'dress', shoe: P.brown, tall: 1.12 },
  dad: { skin: P.skinB, skin2: P.skinB2, hair: '#2b2d42', hairStyle: 'short', top: P.orange, top2: P.orange2, low: P.navy, low2: '#243256', lowType: 'pants', shoe: P.ink2, glasses: true, tall: 1.16, beard: false },
  grandma: { skin: P.skin, skin2: P.skin2, hair: '#dfe3ec', hairStyle: 'bun', top: P.purple, top2: P.purple2, low: '#6e5a9e', low2: '#55447e', lowType: 'skirt', shoe: P.brown, glasses: true, tall: 1.02, old: true },
  grandpa: { skin: P.skinB, skin2: P.skinB2, hair: '#e9ecf2', hairStyle: 'bald', top: P.teal, top2: P.teal2, low: '#7a6650', low2: '#5e4d3b', lowType: 'pants', shoe: P.ink2, mustache: true, tall: 1.06, old: true },
  boy: { skin: P.skin, skin2: P.skin2, hair: '#5a3b26', hairStyle: 'short', top: P.red, top2: P.red2, low: P.navy, low2: '#243256', lowType: 'pants', shoe: P.blue },
  girl: { skin: P.skinB, skin2: P.skinB2, hair: '#2f2a3d', hairStyle: 'pony', clip: P.yellow, top: P.purple, top2: P.purple2, low: P.pink, low2: P.pink2, lowType: 'skirt', shoe: P.purple },
};

const rad = (d) => (d * Math.PI) / 180;
// điểm cuối của chi theo góc (0 = thẳng xuống, dương = sang phải người xem)
const seg = (p, len, ang) => [p[0] + len * Math.sin(rad(ang)), p[1] + len * Math.cos(rad(ang))];

// Mặt: kiểu mắt và miệng
function face(o, look = 0) {
  const ex = 8.5, ey = -2, lx = look;
  let eyes;
  const em = o.eyes || 'open';
  if (em === 'closed') eyes = Ln(`M${-ex - 4 + lx} ${ey}q4 3.6 8 0M${ex - 4 + lx} ${ey}q4 3.6 8 0`, P.ink, 2.2);
  else if (em === 'happy') eyes = Ln(`M${-ex - 4 + lx} ${ey + 1}q4 -4.4 8 0M${ex - 4 + lx} ${ey + 1}q4 -4.4 8 0`, P.ink, 2.4);
  else if (em === 'tired') eyes = E(-ex + lx, ey + 1, 3, 2.2, P.ink) + E(ex + lx, ey + 1, 3, 2.2, P.ink) + Ln(`M${-ex - 4.5 + lx} ${ey - 1}h9M${ex - 4.5 + lx} ${ey - 1}h9`, o.skin2, 2.4);
  else if (em === 'wide') eyes = E(-ex + lx, ey, 4.2, 5, P.white) + E(ex + lx, ey, 4.2, 5, P.white) + C(-ex + lx, ey + .5, 2.2, P.ink) + C(ex + lx, ey + .5, 2.2, P.ink);
  else eyes = E(-ex + lx, ey, 3, 3.8, P.ink) + E(ex + lx, ey, 3, 3.8, P.ink) + C(-ex + 1 + lx, ey - 1.4, 1.1, P.white) + C(ex + 1 + lx, ey - 1.4, 1.1, P.white);
  let brows = '';
  if (o.brows === 'angry') brows = Ln(`M${-ex - 5 + lx} ${ey - 8}l9 3.4M${ex + 5 + lx} ${ey - 8}l-9 3.4`, P.ink, 2.6);
  else if (o.brows === 'sad') brows = Ln(`M${-ex - 4 + lx} ${ey - 6}l8 -3M${ex + 4 + lx} ${ey - 6}l-8 -3`, P.ink, 2.2);
  else if (o.brows === 'up') brows = Ln(`M${-ex - 4 + lx} ${ey - 9}q4 -3 8 0M${ex - 4 + lx} ${ey - 9}q4 -3 8 0`, P.ink, 2);
  const m = o.mouth || 'smile', mx = lx * .8, my = 9;
  let mouth;
  if (m === 'open') mouth = Pth(`M${mx - 6} ${my - 1}q6 0 12 0q-1 9 -6 9q-5 0 -6 -9z`, P.mouth) + Pth(`M${mx - 3.2} ${my + 5.4}q3.2 -2.6 6.4 0q-3.2 3 -6.4 0z`, P.tongue);
  else if (m === 'big') mouth = Pth(`M${mx - 8} ${my - 2}q8 0 16 0q-1.5 11 -8 11q-6.5 0 -8 -11z`, P.mouth) + Pth(`M${mx - 4} ${my + 5.6}q4 -3 8 0q-4 3.4 -8 0z`, P.tongue) + R(mx - 6, my - 2, 12, 2.6, 1, P.white);
  else if (m === 'sad') mouth = Ln(`M${mx - 5} ${my + 3}q5 -5 10 0`, P.mouth, 2.4);
  else if (m === 'o') mouth = E(mx, my + 1.5, 3, 3.8, P.mouth);
  else if (m === 'flat') mouth = Ln(`M${mx - 4.5} ${my + 1.5}h9`, P.mouth, 2.4);
  else if (m === 'wavy') mouth = Ln(`M${mx - 6} ${my + 2}q1.5 -2.5 3 0t3 0t3 0t3 0`, P.mouth, 2.2);
  else if (m === 'teeth') mouth = R(mx - 6, my - 1, 12, 7, 3, P.white) + Ln(`M${mx - 6} ${my + 2.5}h12`, P.grey2, 1);
  else if (m === 'tongue') mouth = Ln(`M${mx - 5} ${my}q5 5 10 0`, P.mouth, 2.4) + Pth(`M${mx - 1} ${my + 2.4}q2 6 5 1z`, P.tongue);
  else mouth = Ln(`M${mx - 5.5} ${my}q5.5 5.5 11 0`, P.mouth, 2.4);
  const blush = o.noBlush ? '' : E(-14 + lx, 5, 3.6, 2.4, P.blush, ' opacity=".7"') + E(14 + lx, 5, 3.6, 2.4, P.blush, ' opacity=".7"');
  return blush + eyes + brows + mouth;
}

// Tóc: phần sau đầu (vẽ trước mặt) và phần trước (vẽ sau mặt)
function hairBack(c) {
  const h = c.hair;
  switch (c.hairStyle) {
    case 'bob': return Pth('M-25 -4C-27 -26 -14 -34 0 -34C14 -34 27 -26 25 -4L26 14C18 18 -18 18 -26 14Z', h);
    case 'long': return Pth('M-25 -4C-27 -27 -14 -34 0 -34C14 -34 27 -27 25 -4L28 30C16 36 -16 36 -28 30Z', h);
    case 'pony': return Pth('M20 -22C34 -26 40 -8 34 10C31 18 26 16 27 8C30 -4 26 -12 18 -12Z', h);
    case 'bun': return C(0, -30, 10, h) + C(-3, -33, 4, 'rgba(255,255,255,.35)');
    default: return '';
  }
}
function hairFront(c) {
  const h = c.hair;
  switch (c.hairStyle) {
    case 'bob': return Pth('M-24 -2C-26 -24 -12 -30 0 -30C14 -30 26 -22 24 -2C18 -14 8 -17 -2 -18C-8 -12 -16 -8 -24 -2Z', h) + (c.clip ? R(8, -24, 10, 5, 2.5, c.clip, ' transform="rotate(-24 13 -21.5)"') : '');
    case 'long': return Pth('M-24 0C-26 -24 -12 -30 0 -30C14 -30 26 -22 24 0C20 -12 12 -18 0 -18C-4 -10 -14 -4 -24 0Z', h);
    case 'pony': return Pth('M-23 -4C-24 -24 -12 -30 0 -30C14 -30 25 -22 23 -4C16 -14 2 -16 -8 -14C-12 -10 -18 -7 -23 -4Z', h) + C(22, -18, 4, c.clip || P.pink);
    case 'spiky': return Pth('M-24 -4C-28 -16 -22 -28 -14 -31L-12 -37L-4 -32L2 -39L8 -32L16 -36L17 -28C25 -24 27 -14 24 -4C18 -12 10 -16 0 -16C-10 -15 -18 -10 -24 -4Z', h);
    case 'short': return Pth('M-24 -3C-26 -22 -14 -31 0 -31C14 -31 26 -22 24 -3C22 -12 16 -18 6 -19C-2 -14 -14 -11 -24 -3Z', h);
    case 'bun': return Pth('M-24 -2C-25 -22 -12 -28 0 -28C12 -28 25 -22 24 -2C20 -12 10 -16 0 -16C-10 -16 -20 -12 -24 -2Z', h);
    case 'bald': return Pth('M-24 -2C-26 -10 -24 -16 -21 -18C-19 -12 -19 -6 -24 -2ZM24 -2C26 -10 24 -16 21 -18C19 -12 19 -6 24 -2Z', h);
    default: return '';
  }
}

export function head(c, o = {}) {
  const look = o.look || 0;
  let s = hairBack(c);
  s += E(-23, 2, 4.5, 6, c.skin2) + E(23, 2, 4.5, 6, c.skin2); // tai
  s += C(0, 0, 24, c.skin);
  s += Pth('M-24 2C-22 16 -10 24 2 24C-8 20 -16 12 -18 0Z', c.skin2, ' opacity=".35"');
  s += face({ ...c, ...o }, look);
  if (o.nose) s += Pth(`M${look - 3.5} 6q3.5 -9 7 0q-3.5 2.4 -7 0z`, c.skin2);
  if (c.mustache) s += Pth(`M${look - 9} 6.5q4.5 -4 9 -1q4.5 -3 9 1q-4.5 3 -9 0q-4.5 3 -9 0z`, c.hair);
  s += hairFront(c);
  if (c.glasses) s += `<g fill="none" stroke="${P.ink}" stroke-width="1.8">` + `<circle cx="${-8.5 + look}" cy="-2" r="6"/><circle cx="${8.5 + look}" cy="-2" r="6"/><path d="M${-2.5 + look} -2h5"/></g>`;
  if (o.hat) s += o.hat;
  return s;
}

// Dáng: góc tay (vai→khuỷu, khuỷu→bàn tay), chân (hông→gối, gối→bàn chân)
const POSES = {
  // góc tuyệt đối của từng đoạn (0 = thẳng xuống, 90 = ngang ra ngoài, 180 = thẳng lên); dương = ra phía ngoài, cho cả hai bên
  stand: { al: [16, 8], ar: [16, 8], ll: [4, 2], lr: [4, 2] },
  wave: { al: [16, 8], ar: [125, 165], ll: [4, 2], lr: [4, 2] },
  wave2: { al: [125, 165], ar: [125, 165], ll: [6, 3], lr: [6, 3] },
  hips: { al: [60, -35], ar: [60, -35], ll: [8, 4], lr: [8, 4] },
  point: { al: [16, 8], ar: [88, 90], ll: [4, 2], lr: [4, 2] },
  give: { al: [16, 8], ar: [55, 95], ll: [4, 2], lr: [4, 2] },
  hold: { al: [22, -100], ar: [22, -100], ll: [4, 2], lr: [4, 2] },
  holdUp: { al: [125, 200], ar: [125, 200], ll: [5, 2], lr: [5, 2] },
  walk: { al: [-12, -4], ar: [32, 22], ll: [16, -4], lr: [-6, 8] },
  run: { al: [55, 150], ar: [30, -50], ll: [55, -15], lr: [-5, 15] },
  jump: { al: [140, 165], ar: [140, 165], ll: [40, -15], lr: [40, -15] },
  sit: { al: [22, -60], ar: [22, -60], ll: [0, 0], lr: [0, 0], sit: true },
  cheer: { al: [150, 172], ar: [150, 172], ll: [8, 4], lr: [8, 4] },
  shrug: { al: [70, 150], ar: [70, 150], ll: [4, 2], lr: [4, 2] },
  think: { al: [16, 8], ar: [28, -160], ll: [4, 2], lr: [4, 2] },
  cover: { al: [24, -168], ar: [24, -168], ll: [4, 2], lr: [4, 2] },
  sad: { al: [6, 2], ar: [6, 2], ll: [2, 1], lr: [2, 1] },
  phone: { al: [16, 8], ar: [30, -170], ll: [4, 2], lr: [4, 2] },
  dance: { al: [125, 165], ar: [60, -15], ll: [30, -5], lr: [6, 3] },
  // hip: độ cao của hông so với chân (2 = đứng thẳng) · lean: thân nghiêng (dương = sang phải người xem)
  push: { al: [-78, -86], ar: [78, 86], ll: [34, 10], lr: [-14, 14], hip: 1.86, lean: 14 },
  pull: { al: [-70, -80], ar: [70, 80], ll: [-14, -30], lr: [34, 30], hip: 1.84, lean: -14 },
  salute: { al: [16, 8], ar: [100, 215], ll: [2, 1], lr: [2, 1] },
  fold: { al: [34, -82], ar: [34, -82], ll: [6, 3], lr: [6, 3] },
  bow: { al: [-30, -40], ar: [30, 40], ll: [2, 1], lr: [2, 1], lean: 52 },
  kneel: { al: [16, 8], ar: [16, 8], ll: [40, 60], lr: [70, 0], hip: 1.16 },
  beg: { al: [-60, -140], ar: [60, 140], ll: [40, 70], lr: [20, 80], hip: 1.0 },
  squat: { al: [30, 60], ar: [30, 60], ll: [78, -30], lr: [78, -30], hip: 1.12 },
  sprint: { al: [70, 160], ar: [40, -60], ll: [70, 60], lr: [58, -30], hip: 1.72, lean: 22 },
  tiptoe: { al: [70, 40], ar: [70, 40], ll: [10, 0], lr: [44, -50] },
  climb: { al: [140, 178], ar: [165, 175], ll: [70, -30], lr: [16, 4] },
  reach: { al: [16, 8], ar: [150, 172], ll: [4, 2], lr: [4, 2] },
  heavy: { al: [-4, -8], ar: [4, 8], ll: [30, -12], lr: [30, -12], hip: 1.72 },
  faint: { al: [120, 80], ar: [120, 80], ll: [10, 4], lr: [10, 4] },
  ears: { al: [112, 214], ar: [112, 214], ll: [4, 2], lr: [4, 2] },
};

// Vẽ người: x,y = điểm giữa hai bàn chân; s = tỉ lệ. o: pose, face (eyes, mouth, brows, look), item (vẽ ở tay phải người xem), itemL
export function person(who, x, y, s = 1, o = {}) {
  const c = typeof who === 'string' ? CAST[who] : who;
  const p = { ...POSES[o.pose || 'stand'], ...(o.limbs || {}) };
  const k = (c.tall || 1);
  const legLen = 18 * k, torsoH = 34 * k, armLen = 15 * k;
  const hip = p.sit ? -legLen - 6 : -legLen * (p.hip || 2);
  const lean = o.lean === undefined ? p.lean || 0 : o.lean; // nghiêng phần thân trên quanh hông
  const sh = hip - torsoH + 6;
  const parts = [];
  const leg = (side, a) => {
    const ang = [a[0] * side, a[1] * side];
    const h0 = [side * 7, hip];
    const knee = p.sit ? [side * 9, hip + 4] : seg(h0, legLen, ang[0]);
    const foot = p.sit ? [side * 10, hip + 4 + legLen] : seg(knee, legLen, ang[1]);
    const pantColor = c.lowType === 'pants' ? c.low : c.skin;
    return L([h0, knee, foot], pantColor, 11) + E(foot[0] + side * 2, foot[1] + 2, 8, 5, c.shoe);
  };
  const arm = (side, a) => {
    const ang = [a[0] * side, a[1] * side];
    const s0 = [side * 14, sh + 4];
    const el = seg(s0, armLen, ang[0]);
    const hand = seg(el, armLen, ang[1]);
    return { svg: L([s0, el], c.top, 9.5) + L([el, hand], c.long ? c.top : c.skin, 8.5) + C(hand[0], hand[1], 5.2, c.skin), hand }; // long: áo dài tay
  };
  // chân
  const legs = leg(-1, p.ll) + leg(1, p.lr);
  if (!lean) parts.push(legs);
  // thân
  const bw = 17;
  let torso = '';
  if (c.lowType === 'dress') torso = Pth(`M${-bw} ${sh}Q0 ${sh - 4} ${bw} ${sh}L${bw + 9} ${hip + 6}Q0 ${hip + 12} ${-bw - 9} ${hip + 6}Z`, c.top) + Pth(`M${bw} ${sh}L${bw + 9} ${hip + 6}Q${bw} ${hip + 9} ${bw - 6} ${hip + 9}L${bw - 7} ${sh + 4}Z`, c.top2, ' opacity=".55"');
  else {
    torso = R(-bw, sh, bw * 2, hip - sh + 4, 12, c.top) + Pth(`M${bw - 7} ${sh + 3}h4q3 0 3 6v${hip - sh - 8}q0 6 -6 6h-1Z`, c.top2, ' opacity=".6"');
    if (c.lowType === 'skirt') torso += Pth(`M${-bw - 1} ${hip - 4}H${bw + 1}L${bw + 7} ${hip + 9}Q0 ${hip + 13} ${-bw - 7} ${hip + 9}Z`, c.low);
    else torso += R(-bw, hip - 6, bw * 2, 11, 5, c.low);
  }
  if (c.old && c.lowType !== 'dress') torso += C(0, sh + 12, 1.8, 'rgba(255,255,255,.7)') + C(0, sh + 20, 1.8, 'rgba(255,255,255,.7)');
  const aL = arm(-1, p.al), aR = arm(1, p.ar);
  const behind = o.armsBehind ? aL.svg + aR.svg : '';
  if (o.back) parts.push(at(0, sh, 1, o.back)); // vật đeo sau lưng (vẽ quanh điểm giữa hai vai)
  parts.push(behind, torso);
  if (o.front) parts.push(at(0, sh, 1, o.front)); // chi tiết trên áo
  // đầu
  parts.push(at(0, sh - 22 * k, 1, o.tilt ? g(head(c, o), `rotate(${o.tilt})`) : head(c, o)));
  // tay
  if (!o.armsBehind) parts.push(aL.svg, aR.svg);
  if (o.itemL) parts.push(at(aL.hand[0], aL.hand[1], 1, o.itemL));
  if (o.item) parts.push(at(aR.hand[0], aR.hand[1], 1, o.item));
  const body = lean ? legs + g(parts.join(''), `rotate(${lean} 0 ${f(hip)})`) : parts.join('');
  return at(x, y, s, body, o.rot || 0);
}

// Em bé
export function baby(x, y, s = 1, o = {}) {
  const c = { skin: P.skin, skin2: P.skin2, hair: '#3b2a22', hairStyle: 'none' };
  let b = E(0, -16, 20, 17, '#8fd7ff') + E(8, -14, 9, 13, '#6cc2f2', ' opacity=".6"') + C(-17, -10, 6, c.skin) + C(17, -10, 6, c.skin) + E(-10, -1, 8, 5, c.skin) + E(10, -1, 8, 5, c.skin);
  b += at(0, -46, 1, C(0, 0, 21, c.skin) + E(-20, 2, 4, 5, c.skin2) + E(20, 2, 4, 5, c.skin2) + Pth('M-3 -20q4 -8 8 -2q-4 -2 -5 4z', c.hair) + face({ eyes: o.eyes || 'open', mouth: o.mouth || 'o', skin2: c.skin2 }));
  return at(x, y, s, b);
}
