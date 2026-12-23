// Người và nghề nghiệp dùng chung cho các cảnh bài 26–165: mũ, quần áo, vai (ROLES) và hàm M() để vẽ nhanh một nhân vật.
import { P, C, E, R, Pth, L, Ln, T, at, g, person, head, star, heart, CAST } from './kit.mjs';
import { HATS } from './s11.mjs';

export const W = (base, over) => ({ ...CAST[base], ...over });
export const crown = (x, y, s = 1, c = P.yellow) => at(x, y, s, Pth('M-26 14L-31 -14L-14 -1L0 -22L14 -1L31 -14L26 14Z', c, ` stroke="${c}" stroke-width="3" stroke-linejoin="round"`) + R(-27, 9, 54, 8, 3, P.yellow2) + C(-31, -15, 4, P.red) + C(0, -23, 4.5, P.blue) + C(31, -15, 4, P.red) + C(-13, 13, 2.6, P.red) + C(0, 13, 2.6, P.green) + C(13, 13, 2.6, P.red));

// ---------- Mũ (vẽ theo tọa độ của đầu: tâm (0,0), bán kính 24) ----------
export const HAT = {
  ...HATS,
  police: Pth('M-27 -14C-31 -32 -16 -40 0 -40C16 -40 31 -32 27 -14Z', '#2c4687') + R(-25, -19, 50, 7, 3, '#1d2850') + Pth('M-19 -13Q0 -5 19 -13L17 -17H-17Z', P.ink) + star(0, -28, 6),
  fire: Pth('M-26 -12C-28 -40 28 -40 26 -12Z', P.red) + R(-33, -15, 66, 7, 3.5, P.red2) + R(-4, -38, 8, 24, 3, P.red2) + Pth('M-8 -30h16v9q-3 6 -8 7q-5 -1 -8 -7z', P.yellow),
  army: Pth('M-28 -8C-31 -38 31 -38 28 -8Z', '#6b8e4e') + R(-30, -12, 60, 6, 3, '#587640') + C(-10, -24, 5, '#587640') + C(9, -28, 6, '#587640') + C(16, -18, 4, '#587640'),
  navy: Pth('M-24 -16C-24 -30 24 -30 24 -16Z', P.white) + R(-26, -19, 52, 7, 3, P.navy) + C(0, -26, 4, P.blue),
  pilot: Pth('M-27 -14C-31 -32 -16 -38 0 -38C16 -38 31 -32 27 -14Z', P.white) + R(-25, -19, 50, 7, 3, P.navy) + Pth('M-19 -13Q0 -5 19 -13L17 -17H-17Z', P.ink) + Pth('M-10 -28h20l-6 5h-8z', P.yellow),
  crown: at(0, -36, .8, crown(0, 0)),
  tiara: Pth('M-18 -20Q0 -30 18 -20L16 -26L9 -27L6 -35L0 -29L-6 -35L-9 -27L-16 -26Z', P.yellow) + C(0, -27, 2.6, P.pink),
  wig: [[-25, -6], [-27, 6], [-24, 17], [25, -6], [27, 6], [24, 17], [-18, -20], [-6, -26], [7, -26], [18, -20]].map(([x, y]) => C(x, y, 8, '#eef0f5') + C(x + 1, y + 1, 4, '#d5dae6')).join(''),
  fedora: E(0, -17, 38, 7, P.brown2) + Pth('M-22 -17C-24 -44 -8 -42 0 -38C8 -42 24 -44 22 -17Z', P.brown) + R(-22, -24, 44, 6, 2, P.ink),
  safari: E(0, -14, 38, 8, '#d9c08a') + Pth('M-24 -14C-26 -42 26 -42 24 -14Z', '#e8d3a2') + R(-24, -20, 48, 5, 2, P.brown),
  beret: Pth('M-26 -14C-34 -34 2 -46 26 -28C34 -20 20 -12 6 -16Z', P.red) + Ln('M4 -38l3 -7', P.red2, 4),
  santa: Pth('M-24 -14C-20 -44 10 -52 32 -28C22 -30 20 -22 23 -12Z', P.red) + R(-28, -18, 56, 9, 4.5, P.white) + C(34, -26, 7, P.white),
  party: Pth('M-14 -24L4 -60L18 -22Z', P.purple) + Ln('M-8 -34l20 4M-2 -46l12 3', P.yellow, 4) + C(4, -60, 5, P.yellow),
  top: E(0, -20, 32, 6, P.ink) + R(-20, -56, 40, 36, 4, P.ink) + R(-20, -30, 40, 7, 0, P.red),
  phones: Ln('M-26 0C-28 -40 28 -40 26 0', P.ink2, 5) + R(-32, -8, 10, 20, 5, P.purple) + R(22, -8, 10, 20, 5, P.purple),
  bandage: Pth('M-25 -8C-22 -20 20 -24 25 -10L24 -3C14 -14 -14 -12 -24 0Z', P.white) + R(6, -18, 11, 9, 2, P.red, ' transform="rotate(8 11 -13)"'),
  sick: at(0, -21, 1, R(-15, -5, 30, 10, 5, P.sky) + E(-3, -2, 6, 2, 'rgba(255,255,255,.6)')),
  helmet: Pth('M-28 -4C-32 -40 32 -40 28 -4Q14 -14 0 -14Q-14 -14 -28 -4Z', P.red) + Pth('M-22 -24Q-8 -36 10 -33', 'none', ` stroke="rgba(255,255,255,.55)" stroke-width="5" stroke-linecap="round"`) + Ln('M-27 -4q2 18 12 26M27 -4q-2 18 -12 26', P.ink2, 2.6),
  space: C(0, 0, 33, 'rgba(190,230,255,.28)') + C(0, 0, 33, 'none', ` stroke="${P.white}" stroke-width="7"`) + Pth('M-20 -14Q-12 -24 0 -25', 'none', ` stroke="${P.white}" stroke-width="4" stroke-linecap="round"`),
  knight: Pth('M-27 18V-6C-27 -40 27 -40 27 -6V18Q0 32 -27 18Z', P.grey2) + Pth('M8 -31C22 -28 27 -18 27 -6V18Q20 22 12 24Z', '#7d879e') + R(-18, -7, 36, 7, 3, P.ink) + Ln('M-8 8v10M0 8v12M8 8v10', P.ink2, 3) + Pth('M0 -32Q-4 -54 -26 -50Q-14 -44 -10 -30Z', P.red),
  pharaoh: Pth('M-26 -8C-28 -36 28 -36 26 -8L38 30H22L20 -2H-20L-22 30H-38Z', P.yellow) + Ln('M-28 2l-6 24M-24 -14h48M28 2l6 24M-20 -22h40', P.blue, 4) + C(0, -30, 4, P.red),
  chefTall: HATS.chef,
  mask: R(-24, -9, 48, 13, 6, P.ink) + E(-8.5, -2.4, 4.6, 4.2, P.white) + E(8.5, -2.4, 4.6, 4.2, P.white) + C(-7.5, -2, 2.2, P.ink) + C(9.5, -2, 2.2, P.ink) + Pth('M-25 -8C-27 -34 27 -34 25 -8Z', '#3a3d55') + R(-25, -13, 50, 6, 3, P.ink2),
  medmask: Pth('M-19 3Q0 -2 19 3L16 17Q0 26 -16 17Z', '#bfe6ff') + Ln('M-19 4l-5 -3M19 4l5 -3M-12 9h24M-11 14h22', '#8fc8ea', 2),
  scarf: Pth('M-27 8C-32 -38 32 -38 27 8C24 -14 12 -18 0 -18C-12 -18 -24 -14 -27 8Z', P.teal) + Pth('M-10 22Q0 28 10 22L6 34H-6Z', P.teal2),
  wizard: Pth('M-26 -14L4 -64L26 -14Z', P.purple) + E(0, -14, 34, 7, P.purple2) + star(2, -32, 7) + star(-10, -20, 4),
  goggles: R(-22, -10, 44, 15, 7, P.ink2) + E(-9, -2.5, 8, 5.5, '#bfe6ff') + E(9, -2.5, 8, 5.5, '#bfe6ff') + C(-9, -2, 2.6, P.ink) + C(9, -2, 2.6, P.ink),
  snorkel: R(-22, -11, 44, 17, 8, P.ink2) + R(-18, -7, 36, 9, 5, '#bfe6ff') + C(-8, -2, 2.6, P.ink) + C(8, -2, 2.6, P.ink) + Ln('M26 8V-34', P.orange, 6) + Ln('M10 14q12 6 16 -4', P.orange, 5),
  chain: '',
};

// ---------- Chi tiết trên áo (gốc: giữa hai vai) ----------
export const FRONT = {
  tie: Pth('M-9 -1L0 11L9 -1Z', P.white) + Pth('M-3.500 4h7l-1.500 5l3.500 14l-5.500 6l-5.500 -6l3.500 -14z', P.red),
  suit: Pth('M-10 -1L0 19L10 -1Z', P.white) + Pth('M-3 4h6l-1.500 4l2.500 10l-4 4l-4 -4l2.500 -10z', P.red) + Ln('M-10 0L0 20L10 0M0 20V33', 'rgba(0,0,0,.28)', 1.8) + C(0, 26, 1.4, 'rgba(255,255,255,.7)'),
  suitF: Pth('M-9 -1L0 17L9 -1Z', P.white) + Ln('M-9 0L0 18L9 0M0 18V33', 'rgba(0,0,0,.25)', 1.8) + C(0, 25, 1.4, 'rgba(255,255,255,.7)'),
  badge: star(9, 11, 6) + Ln('M0 2v30', 'rgba(0,0,0,.2)', 1.6) + C(0, 12, 1.3, P.yellow) + C(0, 20, 1.3, P.yellow),
  coat: Pth('M-9 -1L0 15L9 -1Z', P.sky) + Ln('M-9 0L0 16L9 0M0 16V34', P.grey, 1.8) + R(5, 18, 9, 9, 2, '#e3e8f0'),
  steth: Pth('M-9 -1L0 15L9 -1Z', P.sky) + Ln('M0 16V34', P.grey, 1.8) + Ln('M-9 0q-1 17 7 18q8 -1 11 -18', P.ink2, 2.6) + C(-2, 21, 4, P.grey2),
  apron: Pth('M-10 9H10V22H15V36H-15V22H-10Z', P.white) + Ln('M-10 9L-8 -1M10 9L8 -1', P.white, 2.4) + R(-7, 24, 14, 7, 2, '#dfe5ee'),
  vest: R(-15, 1, 7, 33, 2, P.yellow) + R(8, 1, 7, 33, 2, P.yellow) + R(-16, 18, 32, 5, 1, P.yellow),
  cross: R(-3, 8, 6, 16, 1, P.red) + R(-8, 13, 16, 6, 1, P.red),
  stripes: Ln('M-15 6h30M-16 15h32M-16 24h32', P.ink, 4.4),
  sash: Pth('M-16 1L-7 -1L16 27V34H11L-16 10Z', P.red) + Pth('M-16 4L16 33V31L-12 0Z', P.yellow),
  medal: Pth('M4 4h9l-2 9h-5z', P.red) + C(8.500, 17, 5, P.yellow) + star(8.500, 17, 3, P.white),
  number: T(0, 23, '7', 20, P.white),
  ten: T(0, 22, '10', 16, P.white),
  robe: Ln('M-10 0L2 22V34M10 0L-6 24', '#d98222', 3),
  collar: Pth('M-12 -2Q0 6 12 -2L10 8Q0 14 -10 8Z', P.white),
  overall: R(-11, 12, 22, 24, 4, P.blue) + Ln('M-9 14L-11 0M9 14L11 0', P.blue, 5) + C(-8, 15, 1.8, P.yellow) + C(8, 15, 1.8, P.yellow) + R(-5, 18, 10, 7, 2, P.blue2),
  card: Ln('M-8 0L0 14L8 0', P.blue, 2.2) + R(-7, 14, 14, 11, 2, P.white) + C(-3, 19, 2, P.tan) + Ln('M1 18h4M1 21h4', P.grey2, 1.4),
  armor: Pth('M-17 0H17V20Q0 40 -17 20Z', P.grey2) + Pth('M6 0H17V20Q12 28 5 30Z', '#7d879e') + Ln('M0 2v28M-14 10q14 6 28 0', '#6d778e', 2),
  heart: heart(0, 17, .9, P.white),
  camera: Ln('M-10 0L0 14L10 0', P.ink2, 2.4) + R(-10, 13, 20, 14, 3, P.ink) + C(0, 20, 5, P.grey) + C(0, 20, 2.600, P.blue),
  wrap: R(-16, 14, 32, 14, 3, P.white) + R(2, 17, 9, 8, 2, P.red),
};
export const BACK = {
  pack: R(-26, 2, 52, 34, 13, P.green2) + R(-22, -6, 44, 14, 7, P.tan2),
  cape: Pth('M-15 -1L-34 62Q0 74 34 62L15 -1Z', P.red2),
  royal: Pth('M-16 -1L-36 64Q0 78 36 64L16 -1Z', P.red2) + Pth('M-34 58Q0 72 34 58L36 65Q0 80 -36 65Z', P.white),
  wings: Pth('M-10 6C-50 -40 -66 -4 -48 14C-40 30 -20 26 -10 20ZM10 6C50 -40 66 -4 48 14C40 30 20 26 10 20Z', P.white),
  tank: R(-13, -8, 26, 40, 9, P.yellow) + R(-5, -15, 10, 8, 3, P.ink2),
};

// ---------- Vai ----------
const pants = (top, top2, low = P.navy, low2 = '#243256') => ({ top, top2, low, low2, lowType: 'pants', long: true });
export const ROLES = {
  man: { c: W('dad', { glasses: false, top: P.blue, top2: P.blue2 }) },
  woman: { c: W('mom', { top: P.pink, top2: P.pink2 }) },
  boss: { c: W('dad', { ...pants(P.navy, '#243256') }), front: FRONT.suit },
  bizman: { c: W('dad', { ...pants('#54607f', '#414b67', '#54607f', '#414b67'), glasses: false, hair: '#4a2c2a' }), front: FRONT.suit },
  bizwoman: { c: W('mom', { ...pants(P.purple, P.purple2, '#4b4566', '#3b3652') }), front: FRONT.suitF },
  old: { c: W('grandpa', {}) },
  police: { c: W('dad', { ...pants('#3d5fb5', '#2c4687', '#2b3a67'), glasses: false }), hat: HAT.police, front: FRONT.badge },
  fire: { c: W('nam', { ...pants('#f0a42a', '#cf8714', '#5a4a3a'), tall: 1.14 }), hat: HAT.fire, front: Ln('M-16 14h32M-16 24h32', P.yellow, 4) },
  army: { c: W('nam', { ...pants('#7da35c', '#648548', '#6b8e4e'), tall: 1.14, shoe: P.ink }), hat: HAT.army },
  navy: { c: W('boy', { ...pants(P.white, '#dfe5ee', P.white), tall: 1.12 }), hat: HAT.navy, front: Pth('M-12 -1H12L0 16Z', P.navy) + Pth('M-3 12h6l3 12h-12z', P.red) },
  chef: { c: W('dad', { ...pants(P.white, '#dfe5ee', '#454a66'), glasses: false }), hat: HAT.chef, front: C(-5, 12, 1.6, P.grey2) + C(5, 12, 1.6, P.grey2) + C(-5, 20, 1.6, P.grey2) + C(5, 20, 1.6, P.grey2) },
  doctor: { c: W('dad', { ...pants(P.white, '#dfe5ee', '#5b89c9') }), front: FRONT.steth },
  doctorF: { c: W('mom', { ...pants(P.white, '#dfe5ee', '#5b89c9') }), front: FRONT.steth },
  surgeon: { c: W('dad', { ...pants('#5fc4b8', '#3da598', '#5fc4b8'), glasses: false }), hat: Pth('M-25 -8C-28 -34 28 -34 25 -8Z', '#3da598') + HAT.medmask },
  nurse: { c: W('mom', { top: P.white, top2: '#ffd9e4', hairStyle: 'bun', hair: '#4a2c2a' }), hat: HAT.nurse, front: FRONT.cross },
  sci: { c: W('dad', { ...pants(P.white, '#dfe5ee', '#6b7390'), hair: '#5a3b26', hairStyle: 'spiky' }), front: FRONT.coat },
  sciF: { c: W('mom', { ...pants(P.white, '#dfe5ee', '#6b7390'), hairStyle: 'pony', hair: '#5a3b26', glasses: true }), front: FRONT.coat },
  judge: { c: W('grandpa', { ...pants('#2f3148', '#23253a', '#2f3148'), glasses: true, mustache: false }), hat: HAT.wig, front: FRONT.collar + Pth('M-4 7h8l3 14h-14z', P.white) },
  lawyer: { c: W('mom', { ...pants('#2f3148', '#23253a', '#2f3148'), hairStyle: 'bun', hair: '#5a3b26', glasses: true }), front: FRONT.collar },
  king: { c: W('grandpa', { ...pants(P.purple, P.purple2, P.purple2), tall: 1.14 }), hat: HAT.crown, back: BACK.royal, front: Pth('M-14 -1Q0 8 14 -1L12 8Q0 15 -12 8Z', P.white) + C(0, 16, 4, P.yellow) },
  queen: { c: W('mom', { top: P.purple, top2: P.purple2, hair: '#7e4a24' }), hat: HAT.crown, back: BACK.royal, front: Pth('M-14 -1Q0 8 14 -1L12 8Q0 15 -12 8Z', P.white) + C(0, 16, 4, P.yellow) },
  monk: { c: W('grandpa', { ...pants(P.orange, P.orange2, P.orange2), hairStyle: 'none', mustache: false, long: false }), front: FRONT.robe },
  farmer: { c: W('nam', { ...pants(P.red, P.red2, P.blue, P.blue2), tall: 1.12 }), hat: HAT.straw, front: FRONT.overall },
  worker: { c: W('nam', { ...pants(P.orange, P.orange2, P.navy), tall: 1.12 }), hat: HAT.hard, front: FRONT.vest },
  engineer: { c: W('mom', { ...pants(P.orange, P.orange2, P.navy), hairStyle: 'long' }), hat: HAT.hard, front: FRONT.vest },
  mech: { c: W('nam', { ...pants(P.blue, P.blue2, P.blue, P.blue2), tall: 1.12 }), hat: HAT.cap, front: FRONT.overall },
  pilot: { c: W('dad', { ...pants(P.white, '#dfe5ee', P.navy), glasses: false }), hat: HAT.pilot, front: FRONT.tie + R(-16, -1, 8, 4, 1, P.yellow) + R(8, -1, 8, 4, 1, P.yellow) },
  thief: { c: W('nam', { ...pants(P.white, '#dfe5ee', P.ink2, P.ink), tall: 1.06 }), hat: HAT.mask, front: FRONT.stripes },
  prisoner: { c: W('nam', { ...pants(P.orange, P.orange2, P.orange, P.orange2), tall: 1.06 }), front: R(-9, 12, 18, 9, 2, P.white) + T(0, 19.500, '0275', 7, P.ink) },
  astro: { c: W('nam', { ...pants(P.white, '#dfe5ee', P.white), shoe: P.grey2, tall: 1.05 }), hat: HAT.space, front: R(-9, 9, 18, 13, 3, P.blue) + C(-4, 15, 2, P.red) + C(3, 15, 2, P.yellow), back: R(-22, -4, 44, 38, 8, P.grey) },
  explorer: { c: W('nam', { ...pants('#d9c08a', '#bfa56d', '#a98d58'), long: false, tall: 1.06 }), hat: HAT.safari, back: BACK.pack, front: Ln('M-10 0V30M10 0V30', P.green2, 4.500) },
  explorerF: { c: W('lan', { ...pants('#d9c08a', '#bfa56d', '#a98d58'), long: false }), hat: HAT.safari, back: BACK.pack, front: Ln('M-10 0V30M10 0V30', P.green2, 4.500) },
  knight: { c: W('dad', { ...pants(P.grey2, '#7d879e', P.grey2), glasses: false, shoe: P.ink2 }), hat: HAT.knight, front: FRONT.armor },
  artist: { c: W('dad', { ...pants(P.white, '#dfe5ee', P.navy), glasses: false, mustache: true }), hat: HAT.beret, front: Pth('M-12 8H12V36H-15Z', P.tan) + C(-4, 18, 2.6, P.red) + C(5, 24, 2.6, P.blue) + C(-3, 29, 2.6, P.yellow) },
  waiter: { c: W('nam', { ...pants(P.white, '#dfe5ee', P.ink2), tall: 1.12 }), front: R(-15, 4, 30, 30, 5, P.ink2) + Pth('M-9 -1L0 17L9 -1Z', P.white) + Pth('M-7 1l7 3l7 -3v7l-7 -3l-7 3z', P.red) },
  grad: { c: W('lan', { ...pants(P.navy, '#243256', P.navy) }), hat: HAT.grad, front: Pth('M-10 -1L0 24L10 -1L5 -1L0 14L-5 -1Z', P.yellow) },
  gradB: { c: W('nam', { ...pants(P.navy, '#243256', P.navy) }), hat: HAT.grad, front: Pth('M-10 -1L0 24L10 -1L5 -1L0 14L-5 -1Z', P.yellow) },
  prof: { c: W('grandpa', { ...pants('#8a6a48', '#6e5236', '#5e4d3b'), glasses: true }), front: FRONT.suit },
  patient: { c: W('nam', { ...pants('#a9d7f5', '#86bfe4', '#a9d7f5'), shoe: P.white }) },
  pirate: { c: W('dad', { ...pants(P.white, '#dfe5ee'), glasses: false }), hat: HAT.bandage, front: FRONT.stripes },
  peasant: { c: W('dad', { ...pants('#b08a5b', '#94703f', '#7a6650'), glasses: false }), front: R(-16, 26, 32, 5, 2, P.brown2) },
  rich: { c: W('grandpa', { ...pants('#2f3148', '#23253a', '#2f3148') }), hat: HAT.top, front: FRONT.suit + C(10, 8, 3, P.red) },
  poor: { c: W('nam', { ...pants('#a59a86', '#8c8170', '#7a7060'), long: false, noBlush: true }), front: R(-10, 10, 10, 9, 1, '#c2703d', ' transform="rotate(-8 -5 14)"') + R(3, 22, 9, 8, 1, '#7b8a5a') },
  poorF: { c: W('lan', { top: '#b59d86', top2: '#97826d', low: '#8c8170', low2: '#7a7060' }), front: R(-10, 10, 10, 9, 1, '#c2703d', ' transform="rotate(-8 -5 14)"') + R(3, 20, 9, 8, 1, '#7b8a5a') },
  pharaoh: { c: W('dad', { ...pants(P.white, '#e8e0cf', P.white), long: false, glasses: false }), hat: HAT.pharaoh, front: Pth('M-15 -2Q0 12 15 -2L13 8Q0 20 -13 8Z', P.blue) + Ln('M-13 3Q0 15 13 3', P.yellow, 2.4) },
  hacker: { c: W('nam', { ...pants('#3a3d55', '#2b2d42', '#2b2d42') }), hat: Pth('M-29 14C-36 -44 36 -44 29 14C24 -16 14 -20 0 -20C-14 -20 -24 -16 -29 14Z', '#3a3d55') },
  coach: { c: W('dad', { ...pants(P.red, P.red2, P.ink2), glasses: false }), hat: HAT.cap, front: Ln('M-8 0L0 14L8 0', P.yellow, 2) + C(0, 16, 4, P.grey) },
  player: { c: W('nam', { top: P.red, top2: P.red2, low: P.white, low2: P.grey }), front: FRONT.number },
  host: { c: W('mom', { ...pants(P.red, P.red2, P.ink2) }), front: FRONT.suitF },
  spy: { c: W('dad', { ...pants('#b08a5b', '#94703f', '#5e4d3b'), glasses: false }), hat: HAT.fedora + R(-19, -8, 17, 10, 4, P.ink) + R(2, -8, 17, 10, 4, P.ink) + Ln('M-3 -4h6', P.ink, 3), front: Ln('M-9 0L0 14L9 0M0 14v20', P.brown2, 2.4) + R(-16, 24, 32, 5, 2, P.brown2) },
};
// Vẽ nhân vật theo tên vai (ROLES) hoặc theo dàn nhân vật của app (lan, nam, mom…)
export const M = (name, x, y, s = 1, o = {}) => {
  const r = ROLES[name];
  return r ? person(r.c, x, y, s, { hat: r.hat, front: r.front, back: r.back, ...o }) : person(name, x, y, s, o);
};
// Chỉ vẽ cái đầu
export const H = (name, x, y, s = 1, o = {}) => { const r = ROLES[name]; return at(x, y, s, head(r ? r.c : CAST[name], { hat: r && r.hat, ...o })); };
// Nằm ngang trên mặt phẳng (đầu ở bên trái), chăn tùy chọn
export const lie = (name, x, y, s = 1, o = {}, blanket = '') => { const r = ROLES[name], c = r ? r.c : CAST[name]; return at(x, y, s, R(-24, -20, 78, 24, 12, c.top) + R(46, -16, 40, 10, 5, c.lowType === 'pants' ? c.low : c.skin) + R(46, -7, 40, 10, 5, c.lowType === 'pants' ? c.low : c.skin) + E(90, -14, 5, 8, c.shoe) + E(90, -3, 5, 8, c.shoe) + Ln('M-10 -2L16 4', c.skin, 8) + (blanket ? R(-20, -26, 108, 30, 12, blanket) + R(-20, -26, 108, 7, 5, 'rgba(255,255,255,.3)') : '') + g(head(c, { hat: r && r.hat, ...o }), 'translate(-46 -10) rotate(-78)')); };
// Bò bằng tay và gối (đầu ở bên phải)
export const crawl = (name, x, y, s = 1, o = {}) => { const r = ROLES[name], c = r ? r.c : CAST[name], leg = c.lowType === 'pants' ? c.low : c.skin; return at(x, y, s, L([[-30, -34], [-34, -8], [-60, -6]], leg, 11) + L([[22, -32], [28, -4]], c.skin2, 8.5) + R(-42, -52, 74, 30, 14, c.top) + (c.lowType === 'pants' ? R(-44, -50, 24, 28, 11, c.low) : Pth('M-44 -48H-18V-22H-48Z', c.low)) + L([[-26, -32], [-22, -8], [-48, -4]], leg, 11) + E(-52, -4, 5, 8, c.shoe) + E(-64, -6, 5, 8, c.shoe) + L([[14, -30], [16, -2]], c.skin, 8.5) + C(16, -2, 5.4, c.skin) + C(28, -4, 5.4, c.skin2) + at(46, -58, 1, head(c, { look: 3, ...o }))); };
// Nhiều người đứng hàng
export const row = (names, y, s, o = {}, x0 = 100, gap = 40) => names.map((n, i) => M(n, x0 + (i - (names.length - 1) / 2) * gap, y, s, typeof o === 'function' ? o(i) : o)).join('');
// Bóng người một màu (đám đông, người lạ)
export const shade = (x, y, s = 1, c = P.grey2) => at(x, y, s, C(0, -46, 15, c) + Pth('M-24 0V-10C-24 -34 24 -34 24 -10V0Z', c));
export const crowd = (y, n, s, colors, x0 = 100, gap = 24) => Array.from({ length: n }, (_, i) => shade(x0 + (i - (n - 1) / 2) * gap, y, s, colors[i % colors.length])).join('');
// Khán giả nhìn từ sau lưng
export const viewers = (y = 190, n = 5, gap = 38, s = 1) => Array.from({ length: n }, (_, i) => at(100 + (i - (n - 1) / 2) * gap, y, s, C(0, -20, 14, ['#3b2a22', '#5a3b26', '#2f2a3d', '#4a2c2a', '#7e4a24'][i % 5]) + Pth('M-20 14V2C-20 -12 20 -12 20 2V14Z', [P.blue, P.red, P.green, P.orange, P.purple][i % 5]))).join('');
// Bàn tay (nhìn mu tay), và tay đưa ra từ bên phải / trái
export const hand = (x, y, s = 1, c = P.skin, c2 = P.skin2, rot = 0) => at(x, y, s, R(-17, -4, 34, 34, 14, c) + R(-17, -30, 8, 34, 4, c) + R(-8, -36, 8, 40, 4, c) + R(1, -34, 8, 38, 4, c) + R(10, -27, 7.500, 32, 3.700, c) + Pth('M-15 20C-30 14 -32 2 -30 -4C-26 -8 -22 0 -14 8Z', c) + Ln('M-8.500 -4v8M.5 -4v8M9.500 -4v8', c2, 1.6), rot);
// Cánh tay từ mép ảnh tới (x,y), nắm lại: dir 1 = từ bên phải vào, -1 = từ bên trái
export const armIn = (x, y, dir = 1, sleeve = P.blue, skin = P.skin, s = 1) => at(x, y, s, g(R(40, -13, 60, 26, 8, sleeve) + R(12, -10, 32, 20, 8, skin) + R(-12, -13, 30, 26, 11, skin) + Ln('M-6 -5h12M-7 1.500h13M-5 8h11', 'rgba(150,80,40,.35)', 2), dir < 0 ? 'scale(-1 1)' : ''));
// Bắt tay
export const shake = (x, y, s = 1, c1 = P.blue, c2 = P.green) => at(x, y, s, R(-70, -13, 34, 26, 5, c1) + R(36, -13, 34, 26, 5, c2) + R(-40, -10, 44, 20, 9, P.skin) + R(-2, -10, 42, 20, 9, P.skinB) + Pth('M-14 -10Q2 -18 14 -8L10 6Q0 -2 -10 2Z', P.skin) + Ln('M-8 8h10M-6 3h10M-6 13h8', P.skinB2, 3.600));
