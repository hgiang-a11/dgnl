// Cảnh bài 36–45 (A2): động vật, côn trùng, thiên nhiên, thời tiết, địa điểm, giao thông, chỉ đường, đi lại, động tác tay, trò chuyện
import * as q from './lib.mjs';
const { P, C, E, R, Pth, L, Ln, T, at, g, ground, spark, heart, star, CAST, head, person, baby, O, M, H, S, SW, Z, bub, thk, fade, rm, out, WL, GL, PL, UP, WD, WD2, METAL, METAL2, rep } = q;

export default function () {
  const s = {};
  const tufts = q.grassT(26, 186, .8) + q.grassT(176, 187, .7, P.lime);
  // ===== 36 Động vật hoang dã =====
  s.lion = SW(q.lion(95, 184, 1.34), tufts);
  s.tiger = SW(q.tiger(95, 184, 1.34), tufts);
  s.elephant = SW(q.elephant(88, 184, 1.3), tufts);
  s.monkey = S(q.monkeyB(92, 182, 1.5), q.banana(158, 58, .8, -30));
  s.bear = SW(q.bearB(88, 184, 1.46), tufts);
  s.wolf = Z(q.sc('night', q.STARS + O.moon(152, 58, .95) + q.land(150, '#3f6f5c') + q.wolf(82, 172, 1.22)));
  s.giraffe = S(q.giraffe(80, 186, 1.1), at(166, 60, 1, C(0, 0, 24, P.green) + C(-12, 14, 15, P.green) + C(10, 14, 14, P.green2)) + R(162, 70, 9, 116, 3, WD2));
  s.kangaroo = S(q.roo(106, 184, 1.34));
  s.crocodile = SW(q.croc(92, 168, .98), Pth('M10 164Q26 156 42 164T74 164T106 164T138 164T170 164T192 164V184Q100 196 10 184Z', '#6cc2f7', ' opacity=".9"'));
  s.zebra = SW(q.zebra(82, 184, 1.36), tufts);
  // ===== 37 Côn trùng =====
  s.bee = S(O.flower(48, 184, 1.7), O.flower(150, 184, 1.4, P.sky), q.bee(106, 84, 1.8), Ln('M42 104q-14 12 -4 24', P.grey2, 3, ' stroke-dasharray="1 8"'));
  s.ant = S(q.ant(90, 164, 2), at(158, 58, 1, O.bread(0, 0, .72)) + Ln('M150 78q-4 12 -10 18', P.grey2, 3, ' stroke-dasharray="1 7"'));
  s.butterfly = S(q.butterfly(100, 98, 1.9), spark(38, 40, .8), spark(164, 36, .7));
  s.spider = Z(Ln('M100 10V190M10 100H190M36 36L164 164M164 36L36 164', P.white, 2.600) + [30, 54, 78].map((r) => Ln(rep(8, (i) => { const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4, m = (a + b) / 2; return `M${100 + r * Math.cos(a)} ${100 + r * Math.sin(a)}Q${100 + r * .78 * Math.cos(m)} ${100 + r * .78 * Math.sin(m)} ${100 + r * Math.cos(b)} ${100 + r * Math.sin(b)}`; }), P.white, 2.600)).join('') + q.spider(100, 98, 1.6));
  s.mosquito = S(q.mosq(92, 98, 2), O.drop(168, 142, .9, P.red));
  s.frog = SW(E(100, 172, 84, 14, '#5fb8f0') + E(100, 164, 62, 13, P.green2) + E(98, 162, 56, 10, '#4fae62') + q.frog(100, 158, 2), O.flower(168, 170, .8, P.pink));
  s.mouse = SW(q.mouse(86, 176, 1.8), q.cheeseO(162, 168, .55));
  s.turtle = SW(q.turtle(94, 180, 1.75), tufts);
  s.worm = S(Pth('M20 150Q60 134 100 146T180 142V176Q100 190 20 176Z', '#8a5a34') + C(50, 164, 3, '#a9713f') + C(120, 170, 3, '#a9713f') + C(154, 160, 3, '#a9713f') + q.worm(98, 138, 1.7), q.sprout(160, 146, 1));
  s.snail = SW(q.snailO(98, 182, 1.7), O.leaf(34, 110, 1.6, -30));
  // ===== 38 Thiên nhiên =====
  s.mountain = Z(out(O.sun(158, 52, .4) + q.mount(142, 152, .9, '#93a3c6', '#7d8fb3') + q.mount(80, 154, 1.2) + q.pine(34, 160, .5) + q.pine(170, 162, .5) + q.pine(124, 166, .42)));
  s.river = Z(out(q.mount(150, 112, .5, '#93a3c6', '#7d8fb3') + q.mount(112, 112, .42) + Pth('M96 108C140 118 60 132 74 146C88 160 150 160 120 200H200V200H40C20 170 60 160 48 146C36 128 100 122 86 108Z', '#3fa7ee') + Ln('M70 134q8 -4 16 0M76 164q10 -5 20 0M66 182q10 -5 20 0', '#a9dcff', 3) + q.pine(34, 146, .5) + q.pine(152, 150, .55) + q.pine(174, 160, .5) + q.rocksO(128, 150, .35), 'day', '#7cc66a', 112));
  s.sea = Z(q.sc('day', O.sun(152, 54, .42) + O.cloud(56, 50, .6) + q.water(104) + q.sail(100, 140, .72) + q.fishB(52, 160, .5) + q.fishB(150, 168, .42, P.yellow, P.yellow2, -1)));
  s.beach = Z(q.sc('day', O.sun(56, 50, .42) + q.water(96) + Pth('M0 138Q60 122 110 136T200 128V200H0Z', '#f3d79a') + q.palm(156, 156, .98) + q.umb(74, 128, .72, P.red, P.red2, -10) + E(76, 164, 26, 6, P.sky) + q.crab(128, 170, .42) + star(38, 168, 7, P.orange)));
  s.forest = Z(out(q.pine(30, 142, .95) + q.pine(170, 140, .95) + O.tree(66, 148, 1.05) + O.tree(136, 148, 1.05) + q.pine(100, 156, 1.2) + q.pine(48, 170, .8) + O.tree(152, 176, .85) + q.rabbit(98, 176, .32), 'day', '#6db35c', 134));
  s.lake = Z(out(q.mount(60, 112, .6) + q.mount(120, 112, .72, '#93a3c6', '#7d8fb3') + q.pine(28, 122, .55) + q.pine(172, 122, .6) + E(100, 150, 72, 24, '#3fa7ee') + E(100, 147, 62, 17, '#6cc2f7') + Ln('M70 148q8 -4 16 0M112 156q8 -4 16 0', P.white, 3) + q.boat(104, 146, .42), 'day', '#7cc66a', 112));
  s.island = Z(q.sc('day', O.sun(48, 50, .4) + q.water(104) + E(102, 142, 62, 17, '#f3d79a') + E(102, 137, 42, 11, '#7cc66a') + q.palm(98, 138, 1.02) + q.rocksO(140, 146, .4) + O.cloud(152, 50, .5)));
  s.tree = S(O.tree(100, 184, 2.35), O.apple(74, 88, .42), O.apple(120, 104, .42), O.apple(112, 66, .42));
  s.flower = S(at(100, 184, 1, Ln('M0 0V-84', P.green2, 8) + O.leaf(0, -22, 1.700, 60) + O.leaf(0, -36, 1.700, -58) + rep(8, (i) => E(0, -30, 13, 21, P.pink, ` transform="translate(0 -104) rotate(${i * 45})"`)) + C(0, -104, 17, P.yellow) + C(5, -100, 10, P.yellow2, ' opacity=".5"')));
  s.grass = Z(Pth('M14 176Q100 158 186 176Q186 188 172 188H28Q14 188 14 176Z', '#8a5a34') + rep(13, (i) => { const x = 20 + i * 13.300, h = 60 + ((i * 37) % 46), d = ((i * 29) % 22) - 11; return Pth(`M${x - 7} 176Q${x - 3} ${176 - h * .6} ${x + d} ${176 - h}Q${x + 5} ${176 - h * .5} ${x + 7} 176Z`, [P.green, P.green2, P.lime][i % 3]); }) + q.bee(150, 56, .45) + O.flower(58, 174, 1.1, P.yellow, P.orange));
  // ===== 39 Thời tiết =====
  s.weather = Z(R(16, 16, 80, 80, 16, '#8fd3ff') + R(104, 16, 80, 80, 16, '#93a5c4') + R(16, 104, 80, 80, 16, '#c9dcf3') + R(104, 104, 80, 80, 16, '#55617d') + O.sun(56, 56, .68, true) + q.rainC(144, 48, .72, '#e4eaf4') + q.snowC(56, 132, .72) + O.cloud(144, 126, .7, '#8d9ab6') + q.bolt(146, 154, .55));
  s.sky = Z(q.sc('day', O.sun(54, 62, .56) + O.cloud(130, 56, .9) + O.cloud(70, 124, .7) + O.cloud(152, 116, .55) + Ln('M96 88q8 -9 14 0q6 -9 14 0M122 146q6 -7 11 0q5 -7 11 0M34 156q6 -7 11 0q5 -7 11 0', P.ink2, 3.500)));
  s.star = S(star(100, 104, 78, P.yellow2), star(100, 100, 74, P.yellow), Pth('M80 84Q88 64 98 50', 'none', ' stroke="rgba(255,255,255,.7)" stroke-width="7" stroke-linecap="round"'), spark(34, 40, 1), spark(168, 44, .8));
  s.moon = Z(q.sc('night', q.STARS + O.moon(100, 100, 2) + star(154, 60, 9) + star(46, 52, 7) + O.cloud(54, 156, .7, '#55639a') + O.cloud(152, 150, .6, '#55639a')));
  s.storm = Z(q.sc('storm', q.land(156, '#4f7a55') + O.cloud(66, 52, 1.1, '#5d6a86') + O.cloud(136, 56, 1.1, '#77849f') + q.bolt(106, 100, .8) + q.RAIN + at(152, 164, 1, g(Ln('M0 0Q4 -30 -8 -54', '#7a5230', 7) + Pth('M-8 -54Q-40 -66 -56 -44Q-30 -50 -8 -50ZM-8 -54Q-34 -84 -58 -72Q-30 -68 -8 -52ZM-8 -54Q-20 -92 -44 -98Q-22 -78 -6 -52Z', '#3f8a55'))) + Ln('M22 150q24 -8 40 0M18 164q18 -6 30 0', '#dfe6f2', 4)));
  s.fog = Z(q.sc('storm', q.fade(q.pine(52, 160, 1.1, '#5f7a80', '#53696f') + q.pine(150, 156, 1, '#5f7a80', '#53696f') + O.house(100, 122, .7, '#cfd6e2', '#8d97ab', '#7d879c'), .6) + [60, 84, 108, 132, 156].map((y, i) => R(i % 2 ? 40 : -10, y, 150 + (i % 3) * 20, 15, 7.500, 'rgba(255,255,255,.62)')).join(''), 'storm'));
  s.lightning = S(O.cloud(100, 52, 1.9, '#77849f'), q.bolt(100, 126, 1.35), q.fade(q.bolt(48, 116, .6), .8), q.fade(q.bolt(154, 116, .6), .8));
  s.thunder = S(O.cloud(128, 44, 1.3, '#77849f'), q.bolt(140, 96, .8), M('lan', 66, 184, 1.12, { pose: 'ears', eyes: 'closed', brows: 'sad', mouth: 'wavy' }), T(154, 158, 'BOOM!', 21, P.red));
  s.temperature = S(q.thermo(100, 112, 2, .62), O.sun(158, 60, .5), O.flake(42, 128, 1.3, P.sky), T(150, 130, '30°', 26, P.red), T(46, 64, '10°', 24, P.blue));
  s.umbrella = S(q.umb(104, 112, 1.6), q.rain([[34, 34], [62, 22], [146, 22], [172, 40], [22, 74], [184, 82]], P.blue, 5));
  // ===== 40 Địa điểm =====
  s.bridge = Z(q.sc('day', q.water(128) + R(0, 84, 200, 14, 0, '#d9734a') + Ln('M0 86Q50 20 100 84Q150 20 200 86', P.red2, 6) + Ln('M20 70V84M36 54V84M52 50V84M68 56V84M84 68V84M116 68V84M132 56V84M148 50V84M164 54V84M180 70V84', P.red2, 3) + R(44, 40, 12, 108, 2, P.red) + R(144, 40, 12, 108, 2, P.red) + q.car(100, 84, .34) + q.sail(100, 160, .36)));
  s.church = S(R(46, 104, 108, 80, 3, P.cream) + Pth('M38 108L100 70L162 108Z', P.blue) + R(78, 62, 44, 122, 3, '#fffaf0') + Pth('M72 66L100 26L128 66Z', P.blue2) + q.cross$(100, 16, .8) + Pth('M88 184V152Q88 138 100 138Q112 138 112 152V184Z', WD) + C(100, 98, 11, P.sky) + C(100, 98, 11, 'none', ` stroke="${P.yellow}" stroke-width="3"`) + [58, 134].map((x) => Pth(`M${x - 6} 158V136Q${x} 126 ${x + 6} 136V158Z`, P.sky)).join(''));
  s.museum = SW(q.greek(100, 178, 1.5), q.vase(48, 168, .42), at(152, 160, .5, q.bone(0, 0, 1, 90)), R(92, 122, 16, 56, 2, P.brown2));
  s.library = Z(rm(q.shelfO(62, 154, 84, 122, 4) + q.shelfO(148, 154, 66, 122, 4) + R(60, 156, 84, 7, 3, WD) + R(66, 162, 6, 24, 1, WD2) + R(132, 162, 6, 24, 1, WD2) + H('lan', 102, 128, .86, { eyes: 'closed' }) + O.openBook(102, 150, .62, P.red), 'room', '#c98a4f', 152));
  s.airport = Z(out(R(16, 116, 96, 30, 4, '#dfe7f3') + R(16, 122, 96, 12, 0, '#8fd3ff') + R(126, 76, 16, 70, 2, METAL) + Pth('M112 54H156L148 78H120Z', P.blue) + R(114, 58, 40, 9, 1, '#dcefff') + R(0, 148, 200, 40, 0, '#5b6178') + Ln('M10 168H190', P.white, 3, ' stroke-dasharray="14 10"') + q.plane(74, 62, .86, -18), 'day', '#7cc66a', 140));
  s.station = Z(q.sc('roomB', R(0, 150, 200, 50, 0, '#b9c3d6') + R(0, 150, 200, 5, 0, P.yellow) + R(0, 30, 200, 9, 0, P.ink2) + O.clock(154, 68, .62, 8, 0) + R(148, 36, 5, 16, 0, P.ink2) + R(40, 48, 74, 22, 4, P.blue) + T(77, 64, 'STATION', 14, P.white) + q.train(88, 140, 1.12) + M('nam', 166, 186, .62, { pose: 'wave' })));
  s.factory = SW(q.factory(100, 182, 1.32));
  s.hotel = S(q.bld(48, 184, 104, 140, '#f2b45a', 4, 5) + R(84, 152, 32, 32, 3, P.brown2) + R(74, 146, 52, 7, 2, P.red) + R(56, 20, 88, 26, 6, P.red) + T(100, 40, 'HOTEL', 20, P.white) + star(76, 12, 6) + star(100, 10, 7) + star(124, 12, 6), q.plant(34, 184, .6), q.plant(166, 184, .6));
  s['post-office'] = S(R(34, 78, 132, 106, 4, P.cream) + R(28, 66, 144, 18, 5, P.red) + R(84, 126, 32, 58, 3, P.blue) + R(44, 108, 30, 28, 3, P.sky) + R(126, 108, 30, 28, 3, P.sky) + T(100, 81, 'POST OFFICE', 14, P.white), q.envelope(100, 38, .95), at(174, 184, 1, R(-13, -46, 26, 46, 6, P.red) + R(-8, -36, 16, 4, 2, P.ink)));
  s.corner = Z(q.sc('day', R(0, 0, 200, 200, 0, '#9bd884') + R(0, 118, 200, 44, 0, '#5b6178') + R(104, 0, 44, 200, 0, '#5b6178') + Ln('M4 140H96M156 140H196M126 24V110M126 170V196', P.white, 3, ' stroke-dasharray="10 9"') + R(18, 34, 78, 76, 4, P.orange) + R(18, 34, 78, 76, 4, 'none', ` stroke="${P.white}" stroke-width="4"`) + O.house(57, 74, .7) + O.tree(172, 104, .7) + O.tree(172, 190, .6)) + C(98, 112, 20, 'none', ` stroke="${P.red}" stroke-width="7"`) + q.arrow(58, 172, 86, 130, P.red, 8));
  // ===== 41 Giao thông =====
  s.road = Z(out(q.roadUp(100, 104, 184, 7, 74) + O.tree(36, 134, .7) + O.tree(168, 132, .7) + O.sun(158, 52, .36), 'day', '#7cc66a', 106));
  s.traffic = Z(q.sc('day', R(0, 96, 200, 100, 0, '#5b6178') + Ln('M0 140H200', P.white, 3, ' stroke-dasharray="14 10"') + q.bld(20, 96, 34, 58, '#c3d3ea', 3, 5) + q.bld(62, 96, 30, 44, '#e2cbb0', 3, 4) + q.bld(146, 96, 36, 64, '#c9c3ea', 3, 5) + q.bus(58, 134, .62) + q.car(140, 134, .66, P.blue, P.blue2) + q.car(50, 176, .66) + q.moto(108, 176, .55) + q.car(158, 176, .62, P.green, P.green2)));
  s['traffic-light'] = S(q.tlight(100, 74, 1.3, 'ryg'));
  s.helmet = S(at(100, 112, 1.45, Pth('M-50 16C-54 -40 -18 -54 4 -54C40 -54 54 -24 50 10L46 22H-6L-12 10L-46 26Z', P.red) + Pth('M22 -51C46 -44 54 -20 50 10L46 22H30Q42 -16 22 -51Z', P.red2, ' opacity=".6"') + Pth('M-50 16C-52 -10 -44 -30 -30 -42C-18 -22 -14 -4 -12 10L-46 26Z', '#2b2d42') + Pth('M-44 8C-44 -10 -38 -24 -30 -32C-22 -18 -20 -6 -18 4Z', '#6cc8ff') + Ln('M2 -40Q24 -40 34 -22', 'rgba(255,255,255,.6)', 6) + Ln('M-6 24Q10 42 28 24', P.ink2, 5)));
  s.truck = SW(q.truck(96, 184, 1.5, P.orange, P.white, at(-22, -42, 1, C(0, 0, 13, P.green) + O.leaf(0, 8, .6, 0, P.white))));
  s.ship = Z(q.sc('day', O.cloud(48, 48, .5) + O.sun(158, 50, .36) + q.ship(100, 142, 1.12) + q.water(138) + q.fishB(60, 176, .4)));
  s.subway = Z(q.sc('dark', Pth('M30 180V92C30 40 170 40 170 92V180Z', '#1c1a30') + Pth('M52 172V96C52 60 148 60 148 96V172Z', P.blue) + R(62, 82, 76, 42, 8, '#bfe6ff') + R(97, 82, 6, 42, 0, P.blue) + R(76, 64, 48, 13, 4, P.ink) + T(100, 75, 'LINE 1', 11, P.yellow) + C(68, 148, 9, P.yellow) + C(132, 148, 9, P.yellow) + R(88, 142, 24, 12, 3, P.white) + R(50, 164, 100, 10, 3, P.ink2) + Ln('M60 180L34 200M140 180L166 200', METAL2, 5)));
  s.passenger = Z(rm(R(20, 40, 160, 52, 10, '#bfe6ff') + R(96, 40, 8, 52, 0, P.white) + O.cloud(56, 62, .42) + O.cloud(146, 70, .36) + [48, 100, 152].map((x, i) => R(x - 22, 96, 44, 76, 9, [P.teal, P.teal, P.teal][i])).join('') + M('grandma', 48, 182, .82, { pose: 'sit' }) + M('nam', 100, 182, .86, { pose: 'sit', eyes: 'happy', mouth: 'big' }) + M('bizman', 152, 182, .8, { pose: 'sit' }) + Ln('M14 28H186', METAL2, 5) + [74, 126].map((x) => Ln(`M${x} 28V40`, P.ink2, 2.500) + C(x, 46, 6, 'none', ` stroke="${P.orange}" stroke-width="3"`)).join(''), 'roomB', '#9fb0cc', 158));
  s['parking-lot'] = Z(q.sc('storm', R(0, 0, 200, 200, 0, '#6d7690') + Ln('M20 76V186M74 76V186M128 76V186M182 76V186', P.white, 4) + [[47, P.red, P.red2], [155, P.blue, P.blue2]].map(([x, c, c2]) => at(x, 130, 1, R(-19, -38, 38, 76, 13, c) + R(-14, -20, 28, 15, 5, '#bfe6ff') + R(-14, 14, 28, 11, 4, '#bfe6ff') + R(-15, -5, 30, 18, 4, c2) + R(-17, -37, 9, 5, 2, P.yellow) + R(8, -37, 9, 5, 2, P.yellow))).join('') + R(76, 26, 48, 48, 10, P.blue) + T(100, 64, 'P', 42, P.white)) + q.arrow(101, 172, 101, 122, P.yellow, 8));
  s['gas-station'] = SW(R(14, 34, 172, 20, 6, P.red) + T(100, 50, 'GAS STATION', 14, P.white) + R(24, 54, 9, 130, 1, METAL2) + R(166, 54, 9, 130, 1, METAL2) + q.pump(66, 184, 1, P.yellow) + q.car(134, 184, .84, P.blue, P.blue2));
  // ===== 42 Chỉ đường =====
  s.left = S(q.signC(100, 74, 1.12, P.blue, q.arrow(28, 0, -30, 0, P.white, 12)), '');
  s.right = S(q.signC(100, 74, 1.12, P.blue, q.arrow(-28, 0, 30, 0, P.white, 12)));
  s.straight = Z(out(q.roadUp(100, 104, 184, 9, 80) + O.tree(32, 130, .6) + O.tree(172, 130, .6), 'day', '#7cc66a', 106), q.arrow(100, 168, 100, 44, P.orange, 15));
  s.north = S(q.compass(100, 100, 1.14, 'N'));
  s.south = S(q.compass(100, 100, 1.14, 'S'));
  s.east = S(q.compass(100, 100, 1.14, 'E'));
  s.west = S(q.compass(100, 100, 1.14, 'W'));
  s.map = S(q.mapS(100, 116, 1.65), q.pin(140, 72, 1.5));
  s.turn = Z(q.sc('day', R(0, 0, 200, 200, 0, '#9bd884') + Pth('M76 200V108Q76 60 124 60H200V108H132Q124 108 124 116V200Z', '#5b6178') + Ln('M100 196V116Q100 84 132 84H196', P.white, 3, ' stroke-dasharray="10 9"') + O.tree(36, 100, .8) + O.tree(160, 176, .8)) + Ln('M100 172V118Q100 84 134 84H140', P.orange, 13) + Pth('M176 84L142 62V106Z', P.orange, ` stroke="${P.orange}" stroke-width="5" stroke-linejoin="round"`));
  s.near = SW(O.house(66, 140, 1.06), q.pin(66, 58, 1), M('nam', 142, 184, .86, { limbs: PL }), q.dbl(112, 74, 178, 74, P.orange, 6), T(146, 58, '10 m', 26, P.orange));
  // ===== 43 Đi lại =====
  s.come = SW(M('lan', 42, 184, 1.04, { pose: 'cheer', eyes: 'happy', mouth: 'big' }), M('nam', 146, 184, 1.04, { pose: 'walk', look: -3, limbs: { al: [80, 110], ar: [20, 10], ll: [30, 6], lr: [10, -20] } }), q.arrow(122, 52, 78, 52, P.orange, 9), O.motion(170, 120, 1));
  s.leave = SW(q.doorO(74, 184, 1.36, 1), M('nam', 144, 184, 1.02, { pose: 'walk', look: 3 }), q.arrow(130, 40, 184, 40, P.orange, 9));
  s.arrive = SW(R(20, 178, 160, 6, 3, '#5b6178'), q.signB(48, 92, 1.1, P.green, T(0, 7, 'HANOI', 19, P.white), 72, 40), q.pin(48, 44, 1), M('girl', 120, 182, 1.14, { pose: 'cheer', eyes: 'happy', mouth: 'big' }), q.suitcaseO(166, 160, .7, P.blue, P.blue2));
  s.drive = SW(q.openCar(100, 184, 1.45, P.red, P.red2, M('dad', -8, -18, .74, { limbs: { al: [-50, -80], ar: [50, 85] } }) + at(20, -48, .3, q.steer(0, 0))), O.motion(16, 120, -1), O.cloud(150, 40, .6));
  s.ride = SW(q.cyclist('lan', 100, 184, 1.45, { eyes: 'happy', mouth: 'big' }), O.motion(18, 130, -1));
  s.fly = Z(q.sc('day', O.cloud(46, 60, .6) + O.cloud(150, 150, .7) + O.sun(160, 48, .36) + at(94, 100, 1, q.bird(0, 0, 1.4)) + Ln('M24 140h26M18 154h20', P.white, 5)));
  s.climb = S(R(118, 14, 30, 170, 10, WD) + Ln('M126 40v18M138 80v20M126 120v18M138 150v16', WD2, 3) + C(134, 40, 30, P.green) + C(106, 42, 18, P.green2) + C(164, 42, 20, P.green2), M('nam', 92, 178, 1, { limbs: { al: [150, -170], ar: [110, 130], ll: [60, -50], lr: [62, 20] }, look: 3, mouth: 'open' }), q.arrow(40, 150, 40, 70, P.orange, 9));
  s.follow = SW(q.duck(136, 176, 1), q.duckT(68, 172, .9), q.duckT(40, 174, .8), q.duckT(16, 176, .7), Ln('M20 122Q64 96 104 112', P.orange, 5, ' stroke-dasharray="1 10"'), q.arrow(100, 110, 116, 118, P.orange, 5));
  s.carry = S(M('nam', 92, 184, 1.24, { limbs: { al: [30, -60], ar: [30, -60] }, mouth: 'teeth' }), q.box(92, 158, 1.12), O.sweat(140, 56, 1.2), O.motion(164, 120, 1));
  s.stop = S(q.stopS(70, 74, 1.12), at(150, 104, 1, q.hand(0, 0, 1.25)));
  // ===== 44 Động tác tay =====
  s.take = SW(q.table(140, 184, .98), O.bowl(142, 106, .78, P.blue, O.apple(-12, -10, .6) + O.apple(12, -8, .6, P.green, P.green2)), M('lan', 56, 184, 1.14, { pose: 'give', item: O.apple(0, -8, .8), eyes: 'happy' }), q.arcA(112, 84, 22, -20, -150, P.orange, 6));
  s.give = SW(M('nam', 46, 184, 1.12, { pose: 'give', eyes: 'happy', item: O.gift(12, -10, .75) }), M('lan', 154, 184, 1.12, { limbs: GL, eyes: 'happy', mouth: 'big' }), q.arrow(76, 60, 126, 60, P.orange, 8), heart(100, 34, 1.1, P.pink));
  s.put = SW(q.table(134, 184, 1.02), M('nam', 48, 184, 1.14, { pose: 'give', item: O.book(14, -14, .62) }), O.book(138, 98, .72, P.green, P.green2), q.arrow(138, 32, 138, 66, P.orange, 9));
  s.push = SW(q.box(136, 184, 1.7), M('nam', 56, 184, 1.12, { pose: 'push', mouth: 'teeth' }), q.arrow(118, 84, 178, 84, P.orange, 9));
  s.pull = SW(q.box(44, 184, 1.35), Ln('M80 150L118 128', P.tan2, 6), M('lan', 142, 184, 1.12, { limbs: { al: [66, 74], ar: [-60, -74], ll: [-10, -26], lr: [32, 30] }, lean: 14, mouth: 'teeth' }), q.arrow(30, 72, 110, 72, P.orange, 9));
  s.throw = SW(M('nam', 58, 184, 1.16, { limbs: { al: [30, 20], ar: [130, 160], ll: [26, 8], lr: [30, -6] }, mouth: 'big' }), O.ball(154, 72, .85), Ln('M96 66Q118 38 136 54', P.orange, 5, ' stroke-dasharray="1 10"'), q.arrow(166, 92, 178, 112, P.orange, 6));
  s.catch = SW(M('lan', 128, 184, 1.18, { pose: 'holdUp', limbs: { al: [112, 172], ar: [150, 200] }, mouth: 'big', look: -3 }), O.ball(86, 58, .95), Ln('M20 104Q34 46 62 48', P.orange, 5, ' stroke-dasharray="1 10"'), spark(108, 34, 1));
  s.hold = S(M('girl', 100, 184, 1.32, { pose: 'hold', eyes: 'happy' }), at(100, 142, .55, q.cat(0, 24, 1)), heart(156, 60, 1.2, P.pink));
  s.cut = S(R(36, 96, 128, 76, 6, P.white) + q.dash('M100 98V170', P.grey2, 4), q.scis(100, 76, 1.5, 180, P.red), Ln('M44 114h40M44 128h34M116 114h40M116 128h34', P.grey, 4));
  s.touch = S(at(74, 96, .95, q.cactus(40, 78, 1.5) + Pth('M18 78H62L56 108H24Z', '#d9734a')), at(60, 104, 1, g(R(-60, -12, 48, 24, 8, P.blue) + R(-18, -11, 40, 23, 9, P.skin) + R(14, -9, 34, 11, 5.500, P.skin) + R(-10, 6, 24, 9, 4.500, P.skin2))), star(112, 100, 12, P.yellow), spark(134, 64, .8));
  // ===== 45 Trò chuyện =====
  s.say = S(M('nam', 66, 184, 1.24, { mouth: 'open', pose: 'give' }), bub(136, 48, 92, 54, 94, 86, T(0, 9, 'Hello!', 24, P.blue)));
  s.tell = SW(M('grandma', 50, 184, 1.02, { mouth: 'open', pose: 'give' }), M('boy', 154, 184, .96, { pose: 'sit', eyes: 'happy' }), R(132, 162, 44, 22, 4, P.orange), bub(120, 50, 118, 76, 68, 92, q.castle(-22, 32, .52) + q.dino(32, 32, .55)));
  s.talk = SW(M('lan', 46, 184, 1.1, { mouth: 'open', pose: 'give' }), M('nam', 154, 184, 1.1, { mouth: 'big', limbs: GL }), bub(64, 36, 66, 40, 60, 64, q.dots(0, 0, 1.1, P.blue)), bub(140, 52, 56, 34, 146, 76, q.dots(0, 0, .9, P.orange), '#fff3d6'));
  s.shout = S(M('nam', 70, 184, 1.26, { eyes: 'closed', brows: 'angry', mouth: 'big', limbs: { al: [80, 190], ar: [80, 190] } }), T(146, 62, 'HEY!', 34, P.red), q.speak(112, 92, 1.1, 1, P.orange));
  s.laugh = S(M('lan', 100, 184, 1.3, { eyes: 'happy', mouth: 'big', limbs: { al: [30, -70], ar: [30, -70] }, tilt: -8 }), T(42, 56, 'Ha!', 22, P.orange, ' transform="rotate(-14 42 56)"'), T(158, 52, 'Ha!', 24, P.orange, ' transform="rotate(12 158 52)"'), T(164, 98, 'Ha!', 18, P.yellow2), O.drop(66, 74, .5, P.sky), O.drop(132, 74, .5, P.sky));
  s.cry = S(q.puddle(100, 184, 60), M('girl', 100, 184, 1.3, { eyes: 'closed', brows: 'sad', mouth: 'open' }), Ln('M86 74Q74 92 66 118M114 74Q126 92 134 118', P.sky, 7), O.drop(62, 136, .8), O.drop(138, 136, .8), O.drop(54, 160, .6), O.drop(146, 160, .6));
  s.smile = Z(H('boy', 100, 104, 2.7, { eyes: 'happy', mouth: 'smile' }), spark(28, 46, 1), spark(174, 52, .9));
  s.whisper = SW(M('girl', 62, 184, 1.18, { limbs: { al: [16, 8], ar: [70, 178] }, look: 3, mouth: 'o', lean: 6 }), M('nam', 136, 184, 1.18, { eyes: 'wide', brows: 'up', mouth: 'smile' }), T(102, 34, 'psst…', 20, P.purple));
  s.invite = S(M('lan', 62, 184, 1.18, { pose: 'give', eyes: 'happy', mouth: 'big' }), q.envelope(140, 108, 1.1, P.pink), at(140, 70, 1, R(-30, -26, 60, 46, 4, P.white) + T(0, -6, 'PARTY', 14, P.purple) + q.balloon(-14, 8, .4) + q.balloon(12, 8, .4, P.blue, P.blue2)), heart(140, 106, .9, P.red));
  s.agree = SW(M('nam', 50, 184, 1.14, { pose: 'give', eyes: 'happy' }), M('girl', 150, 184, 1.14, { limbs: GL, eyes: 'happy' }), bub(56, 34, 50, 38, 54, 60, O.check(0, 0, 13)), bub(144, 34, 50, 38, 146, 60, O.check(0, 0, 13)));
  return s;
}
