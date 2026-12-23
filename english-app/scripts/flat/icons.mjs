// Biểu tượng giao diện vẽ phẳng 2D (thay cho emoji/ảnh 3D): biểu tượng bài học, chế độ ôn, cài đặt, thông báo…
// Khóa là chính emoji mà mã nguồn dùng; ảnh xuất ra www/img/pic/<mã>.webp nên pic('🎧') tự lấy đúng hình.
import { P, C, E, R, Pth, L, Ln, T, at, svg, person, head, baby, star, heart, spark, CAST } from './kit.mjs';
import * as O from './objs.mjs';
import { ICONS2 } from './icons2.mjs';

const thumbUp = (fill = P.yellow, fill2 = P.yellow2) => Pth('M62 92Q70 72 82 52Q88 40 98 44Q108 48 104 64L98 84H140Q154 84 152 98L144 148Q140 160 126 160H74Q64 160 62 150Z', fill) + Pth('M128 84H140Q154 84 152 98L144 148Q140 160 126 160H112Q130 156 134 140L142 100Q142 88 128 84Z', fill2, ' opacity=".7"') + R(32, 88, 28, 76, 8, P.blue) + R(32, 88, 10, 76, 5, P.blue2) + Ln('M104 106h40M102 126h36', fill2, 3);
const bookIcon = (c, c2) => at(100, 104, 1.9, O.book(0, 0, 1, c, c2));
const plant = (stage) => {
  const pot = Pth('M64 140H136L126 184H74Z', '#d9734a') + R(58, 132, 84, 14, 6, '#c45f38') + Pth('M110 146H136L126 184H110Z', 'rgba(0,0,0,.1)');
  if (stage === 0) return pot + Ln('M100 134V100', P.green2, 7) + Pth('M100 104Q70 104 64 76Q94 74 100 104Z', P.green) + Pth('M100 100Q126 96 138 66Q106 66 100 100Z', '#58d07a');
  if (stage === 1) return pot + Ln('M100 134V44', P.green2, 7) + [[60, -1, '#58d07a'], [80, 1, P.green], [100, -1, P.green], [120, 1, '#58d07a']].map(([y, d, c]) => Pth(`M100 ${y + 14}Q${100 + d * 44} ${y + 10} ${100 + d * 48} ${y - 18}Q${100 + d * 10} ${y - 18} 100 ${y + 14}Z`, c)).join('') + Pth('M100 52Q90 30 100 18Q110 30 100 52Z', P.lime);
  return R(92, 120, 16, 64, 6, P.brown) + R(100, 120, 8, 64, 4, P.brown2) + C(100, 80, 50, P.green) + C(66, 104, 30, P.green) + C(134, 104, 30, P.green) + C(116, 70, 30, '#58d07a', ' opacity=".7"') + C(80, 60, 8, P.red) + C(130, 96, 8, P.red) + C(84, 112, 7, P.red);
};
const bubbleQ = (c, txt) => R(30, 30, 140, 140, 70, c) + T(100, 132, txt, 100, P.white);

export const ICONS = {
  '👋': svg(at(100, 108, 2.2, Pth('M-22 30V-4Q-22 -10 -16 -10Q-10 -10 -10 -4V-26Q-10 -32 -4 -32Q2 -32 2 -26V-30Q2 -36 8 -36Q14 -36 14 -30V-24Q14 -30 20 -30Q26 -30 26 -24V12Q26 34 4 36Q-22 36 -22 30Z', P.yellow) + Pth('M-22 30Q-30 10 -38 4Q-42 -4 -34 -6Q-26 -6 -20 8Z', P.yellow) + Pth('M26 -24V12Q26 34 4 36Q20 26 20 6V-28Q26 -30 26 -24Z', P.yellow2, ' opacity=".7"'), -12) + Ln('M40 52q-14 14 0 28M28 44q-22 22 0 44M164 52q14 14 0 28', P.orange, 6)),
  '👪': svg(at(62, 116, 1.5, head(CAST.dad, { mouth: 'smile' })) + at(138, 116, 1.45, head(CAST.mom, { mouth: 'smile' })) + at(100, 152, 1.15, head(CAST.lan, { mouth: 'big' }))),
  '🔢': svg([[0, '1', P.red], [1, '2', P.blue], [2, '3', P.green]].map(([i, d, c]) => at(46 + i * 54, 100 + (i === 1 ? -14 : 8), 1, R(-26, -32, 52, 64, 14, c) + R(-26, 22, 52, 10, 5, 'rgba(0,0,0,.12)') + T(0, 20, d, 46, P.white))).join('')),
  '🎨': svg(Pth('M100 26C150 26 182 60 178 100C176 124 156 124 142 118C128 112 118 122 124 138C130 156 120 176 96 174C52 172 22 140 22 100C22 58 56 26 100 26Z', '#e8b77c') + Pth('M150 120C130 112 118 122 124 138C130 156 120 176 96 174C120 168 120 150 116 136C112 120 132 108 150 120Z', '#c9904f') + C(62, 74, 15, P.red) + C(100, 54, 15, P.yellow) + C(140, 70, 15, P.green) + C(56, 120, 15, P.blue) + C(90, 144, 12, P.purple)),
  '🍽️': svg(C(100, 104, 62, '#e6ebf3') + C(100, 104, 46, P.white) + C(100, 104, 46, 'none', ' stroke="#dfe5ee" stroke-width="4"') + R(18, 40, 8, 128, 4, P.grey2) + Ln('M14 40v30q0 10 8 10q8 0 8 -10v-30', P.grey2, 5) + Pth('M174 40Q190 70 180 100H174V168H182V100', P.grey2) + R(174, 40, 8, 128, 4, P.grey2)),
  '🏠': svg(O.house(100, 130, 1.6, '#ffe2a8', P.red, P.brown)),
  '🏃': svg(person('nam', 108, 186, 1.32, { pose: 'run', mouth: 'open', rot: 8 }) + O.motion(46, 96, -1)),
  '🐾': svg([[70, 130, -15], [134, 74, 15]].map(([x, y, r]) => at(x, y, 1, E(0, 12, 22, 19, P.brown) + E(-22, -14, 8, 10, P.brown) + E(-7, -24, 8, 10, P.brown) + E(9, -24, 8, 10, P.brown) + E(23, -12, 8, 10, P.brown), r)).join('')),
  '☀️': svg(O.sun(100, 100, 2.1)),
  '🧍': svg(person('lan', 100, 188, 1.38, { pose: 'stand', mouth: 'smile' })),
  '📅': svg(O.calPage(100, 104, 2.2, P.red, '17', '', P.ink)),
  '⏰': svg(at(100, 110, 1, C(-46, -58, 20, P.red) + C(46, -58, 20, P.red) + Ln('M-42 56l-14 18M42 56l14 18', P.red2, 10)) + O.clock(100, 110, 1.9, 7, 0, P.white, P.red)),
  '💼': svg(at(100, 112, 1.9, R(-40, -22, 80, 54, 10, P.brown) + R(-40, -22, 80, 20, 10, '#c98a4f') + Pth('M-14 -22v-10q0 -6 6 -6h16q6 0 6 6v10', 'none', ` stroke="${P.brown2}" stroke-width="5"`) + R(-8, -6, 16, 10, 3, P.yellow))),
  '🏙️': svg(R(20, 84, 36, 100, 6, P.blue) + R(62, 40, 40, 144, 6, P.purple) + R(108, 96, 32, 88, 6, P.teal) + R(146, 64, 38, 120, 6, P.orange) + [[28, 96, 2, 6], [70, 52, 2, 9], [114, 108, 2, 5], [154, 76, 2, 7]].map(([x, y, c, r]) => { let s = ''; for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) s += R(x + i * 14, y + j * 13, 8, 8, 2, 'rgba(255,255,255,.65)'); return s; }).join('')),
  '👕': svg(at(100, 104, 1.9, Pth('M-20 -40L-46 -26L-36 -4L-24 -10V42H24V-10L36 -4L46 -26L20 -40Q0 -28 -20 -40Z', P.blue) + Pth('M24 -10V42H10V-12Z', P.blue2, ' opacity=".5"') + Pth('M-20 -40Q0 -28 20 -40Q0 -18 -20 -40Z', P.blue2))),
  '⚽': svg(O.ball(100, 100, 3.4)),
  '😊': svg(C(100, 100, 76, P.yellow) + Pth('M150 50A76 76 0 0 1 100 176A80 80 0 0 0 150 50Z', P.yellow2, ' opacity=".6"') + Ln('M62 90q12 -14 24 0M114 90q12 -14 24 0', P.ink, 8) + Pth('M64 116Q100 160 136 116Z', P.mouth) + E(56, 120, 12, 8, P.blush, ' opacity=".8"') + E(144, 120, 12, 8, P.blush, ' opacity=".8"')),
  '🚌': svg(at(100, 150, 1.15, R(-76, -82, 152, 76, 14, P.yellow) + R(-76, -24, 152, 18, 6, P.yellow2) + [-64, -36, -8, 20].map((x) => R(x, -72, 22, 26, 4, '#bfe6ff')).join('') + R(48, -72, 20, 56, 4, '#bfe6ff') + R(-76, -40, 152, 6, 0, P.red) + C(-46, -4, 15, P.ink) + C(-46, -4, 7, P.grey) + C(46, -4, 15, P.ink) + C(46, -4, 7, P.grey))),
  '🛍️': svg(at(76, 116, 1.4, O.bag(0, 0, 1, P.pink, P.pink2)) + at(132, 128, 1.15, O.bag(0, 0, 1, P.teal, P.teal2))),
  '🤔': svg(C(100, 100, 76, P.yellow) + Pth('M150 50A76 76 0 0 1 100 176A80 80 0 0 0 150 50Z', P.yellow2, ' opacity=".6"') + Ln('M60 72q14 -10 28 -2M118 64q14 -4 26 8', P.ink, 6) + E(74, 94, 7, 10, P.ink) + E(128, 92, 7, 10, P.ink) + Ln('M86 134q22 -10 40 2', P.mouth, 7) + at(66, 150, 1, R(-22, -16, 44, 32, 14, P.yellow2) + R(-8, -40, 14, 34, 7, P.yellow2))),
  '🎒': svg(at(100, 108, 1, Pth('M-30 -50Q-30 -72 0 -72Q30 -72 30 -50', 'none', ` stroke="${P.red2}" stroke-width="10"`) + R(-56, -52, 112, 132, 30, P.red) + R(-56, -52, 112, 50, 26, P.red2) + R(-36, 22, 72, 44, 14, P.red2) + R(-14, 14, 28, 12, 5, P.yellow) + R(-10, -16, 20, 10, 4, P.yellow))),
  '🍗': svg(at(98, 104, 2.2, Pth('M-32 10C-40 -14 -20 -34 2 -30C24 -26 30 -6 18 8C10 16 -2 18 -12 16Z', '#e08a3c') + Pth('M-20 -20C-10 -30 10 -28 16 -18C4 -22 -10 -20 -20 -20Z', '#f3b06a') + R(12, 6, 26, 9, 4, '#fff3d6', ' transform="rotate(35 12 6)"') + C(36, 28, 6, '#fff3d6') + C(30, 34, 6, '#fff3d6'))),
  '🧑': svg(at(100, 108, 2.8, head(CAST.nam, { mouth: 'smile' }))),
  '🎧': svg(at(100, 104, 1.6, Ln('M-44 6Q-44 -54 0 -54Q44 -54 44 6', P.ink2, 10) + R(-58, -4, 26, 46, 12, P.purple) + R(32, -4, 26, 46, 12, P.purple) + R(-52, 2, 14, 34, 7, P.purple2) + R(38, 2, 14, 34, 7, P.purple2))),
  '⏳': svg(at(100, 100, 2, R(-26, -40, 52, 8, 4, '#a76a35') + R(-26, 32, 52, 8, 4, '#a76a35') + Pth('M-20 -32H20Q20 -8 4 0Q20 8 20 32H-20Q-20 8 -4 0Q-20 -8 -20 -32Z', '#d6eeff') + Pth('M-12 -18H12Q8 -6 0 0Q-8 -6 -12 -18Z', P.yellow) + Pth('M-16 32Q-12 16 0 14Q12 16 16 32Z', P.yellow) + Ln('M0 0v14', P.yellow2, 2))),
  '🥛': svg(O.glass(100, 104, 2.3, P.white, .8)),
  '🐶': svg(at(100, 104, 2.6, C(0, 0, 26, '#d99a5c') + Pth('M-16 -18C-34 -16 -36 10 -26 18C-18 14 -14 -4 -6 -14Z', '#8a5530') + Pth('M16 -18C34 -16 36 10 26 18C18 14 14 -4 6 -14Z', '#8a5530') + E(0, 11, 14, 10, '#f3d1a6') + E(0, 5, 6, 4.4, P.ink) + E(-10, -6, 3, 3.8, P.ink) + E(10, -6, 3, 3.8, P.ink) + Pth('M-5 14q5 6 10 0q-2 8 -5 10q-3 -2 -5 -10z', P.tongue))),
  '👜': svg(O.bag(100, 116, 2.2, P.purple, P.purple2)),
  '🎂': svg(at(100, 118, 1.55, E(0, 30, 56, 9, '#e6ebf3') + R(-48, -10, 96, 40, 10, '#ffb3c6') + R(-48, -10, 96, 12, 6, P.white) + R(-36, -10, 6, 40, 0, 'rgba(255,255,255,.25)') + [-20, 0, 20].map((x, i) => R(x - 3, -40, 6, 30, 2, [P.blue, P.yellow, P.green][i]) + E(x, -46, 5, 8, P.orange) + E(x, -45, 2.4, 4, P.yellow)).join(''))),
  '🔥': svg(Pth('M100 18C112 52 150 70 152 118C154 156 130 182 100 182C70 182 46 156 48 120C50 92 66 80 74 60C82 76 86 86 94 88C98 64 92 40 100 18Z', P.orange) + Pth('M100 92C108 112 128 124 128 146C128 166 116 180 100 180C84 180 72 166 72 148C72 132 82 124 88 112C92 122 96 124 100 124C102 112 98 104 100 92Z', P.yellow) + Pth('M100 18C112 52 150 70 152 118C154 156 130 182 100 182C124 172 136 150 134 120C132 82 110 60 100 18Z', P.red, ' opacity=".35"')),
  '📘': svg(bookIcon(P.blue, P.blue2)),
  '📗': svg(bookIcon(P.green, P.green2)),
  '👍': svg(thumbUp()),
  '👎': svg(`<g transform="rotate(180 100 100)">${thumbUp()}</g>`),
  '🎉': svg(Pth('M28 178L74 70L130 126Z', P.yellow) + Pth('M28 178L56 112L90 146Z', P.orange) + Ln('M44 140L66 160M54 112L94 150', P.red, 6) + Ln('M120 70q10 -24 30 -20M134 100q24 -6 34 12M98 50q-6 -22 6 -32', P.pink, 6) + R(152, 30, 10, 16, 3, P.blue, ' transform="rotate(30 157 38)"') + R(168, 140, 10, 16, 3, P.green, ' transform="rotate(-20 173 148)"') + C(110, 26, 6, P.purple) + C(176, 84, 6, P.red) + star(146, 150, 10, P.yellow)),
  '⏭': svg(R(26, 26, 148, 148, 34, P.blue) + Pth('M58 64L102 100L58 136Z', P.white) + Pth('M100 64L144 100L100 136Z', P.white) + R(140, 64, 12, 72, 4, P.white)),
  '⬆️': svg(R(26, 26, 148, 148, 34, P.green) + Pth('M100 46L152 104H120V156H80V104H48Z', P.white)),
  '📖': svg(O.openBook(100, 106, 2, P.red)),
  '📚': svg(at(100, 168, 1, R(-64, -20, 128, 20, 5, P.green) + R(-60, -16, 8, 12, 2, P.green2) + R(-56, -42, 116, 22, 5, P.purple) + R(-62, -64, 120, 22, 5, P.orange)) + at(104, 74, 1.4, O.book(0, 0, 1, P.red, P.red2), 8)),
  '🏆': svg(Pth('M56 40H144V84Q144 128 100 132Q56 128 56 84Z', P.yellow) + Pth('M120 40H144V84Q144 128 100 132Q128 118 128 84V40Z', P.yellow2, ' opacity=".7"') + Ln('M56 56H34Q28 88 60 100M144 56H166Q172 88 140 100', P.yellow2, 9) + R(90, 128, 20, 24, 3, P.yellow2) + R(64, 150, 72, 14, 5, P.brown) + R(56, 162, 88, 18, 6, P.brown2) + star(100, 82, 20, P.white) + R(66, 44, 10, 40, 5, 'rgba(255,255,255,.45)')),
  '💪': svg(at(0, 0, 1, (() => { const k = P.skinB, k2 = P.skinB2;
    return R(46, 124, 110, 48, 24, k) + E(96, 124, 38, 28, k) + Ln('M138 146L126 76', k, 42) + R(96, 26, 60, 52, 20, k)
      + Pth('M96 52Q96 26 122 26H134Q156 26 156 50Z', 'rgba(255,255,255,.18)') + Ln('M112 40v22M126 38v24M140 40v22', k2, 4) + E(104, 70, 16, 11, k)
      + Ln('M64 128Q92 100 122 118', k2, 4) + Pth('M120 160Q150 170 160 148Q160 168 140 172H110Z', k2, ' opacity=".55"')
      + R(16, 116, 46, 64, 12, P.blue) + R(16, 116, 14, 64, 7, P.blue2); })())),
  '🚀': svg(at(100, 100, 1, Pth('M0 -76C28 -54 34 -10 26 34H-26C-34 -10 -28 -54 0 -76Z', '#e8edf5') + Pth('M0 -76C28 -54 34 -10 26 34H10C16 -10 14 -50 0 -76Z', '#c9d2e3') + Pth('M0 -76C12 -66 20 -54 24 -40H-24C-20 -54 -12 -66 0 -76Z', P.red) + C(0, -12, 14, P.blue) + C(0, -12, 8, '#bfe6ff') + Pth('M-26 0L-50 30V48L-26 34Z', P.red) + Pth('M26 0L50 30V48L26 34Z', P.red) + Pth('M-16 34H16L10 50H-10Z', P.ink2) + Pth('M-12 50Q0 96 12 50Z', P.orange) + Pth('M-6 50Q0 76 6 50Z', P.yellow), 35)),
  '🎯': svg(C(100, 104, 74, P.red) + C(100, 104, 58, P.white) + C(100, 104, 42, P.red) + C(100, 104, 26, P.white) + C(100, 104, 12, P.red) + Ln('M100 104L168 36', P.ink2, 6) + Pth('M168 36l-4 -22l22 4l-6 12z', P.blue) + Pth('M168 36l22 -4l-4 22l-12 -6z', P.blue2)),
  '🇻🇳': svg(R(16, 44, 168, 112, 14, '#da251d') + star(100, 100, 40, '#ffcd00')),
  '🕵️': svg(at(100, 112, 2.5, head({ ...CAST.dad, glasses: false }, { mouth: 'flat', hat: E(0, -18, 40, 8, P.brown2) + Pth('M-24 -18C-24 -46 24 -46 24 -18Z', P.brown) + R(-24, -26, 48, 7, 2, P.ink) }) ) + at(146, 148, 1, C(0, 0, 22, 'none', ` stroke="${P.ink2}" stroke-width="8"`) + C(0, 0, 18, '#bfe6ff', ' opacity=".6"') + Ln('M16 16l20 20', P.ink2, 10))),
  '🔎': svg(at(92, 92, 1, C(0, 0, 50, '#bfe6ff', ' opacity=".7"') + C(0, 0, 50, 'none', ` stroke="${P.blue}" stroke-width="14"`) + Pth('M-26 -14A30 30 0 0 1 -6 -30', 'none', ` stroke="${P.white}" stroke-width="7" stroke-linecap="round"`) + Ln('M38 38L74 74', P.ink2, 20))),
  '✨': svg(spark(84, 110, 6, P.yellow) + spark(150, 52, 3, P.yellow2) + spark(150, 154, 2.4, P.orange)),
  '✅': svg(R(26, 26, 148, 148, 36, P.green) + Ln('M60 102l28 28l54 -58', P.white, 20)),
  '▶️': svg(C(100, 100, 76, P.blue) + Pth('M80 60L140 100L80 140Z', P.white, ' stroke="#fff" stroke-width="10" stroke-linejoin="round"')),
  '🪄': svg(at(86, 116, 1, R(-9, -70, 18, 140, 8, P.ink2) + R(-9, -70, 18, 34, 8, P.white), 40) + spark(146, 54, 3.4, P.yellow) + spark(96, 36, 1.6, P.pink) + spark(168, 108, 1.6, P.sky) + C(128, 92, 4, P.yellow)),
  '🔤': svg(R(24, 30, 152, 140, 30, P.blue) + R(24, 136, 152, 34, 18, P.blue2) + R(24, 130, 152, 14, 0, P.blue2) + T(100, 120, 'abc', 62, P.white)),
  '🎤': svg(at(100, 100, 1, R(-10, 10, 20, 70, 8, P.ink2) + R(-24, 4, 48, 14, 6, P.grey2) + C(0, -30, 40, P.grey) + C(-12, -42, 12, 'rgba(255,255,255,.5)') + Ln('M-36 -30h72M-30 -10h60M-36 -50h72M-24 -66h48', 'rgba(110,120,140,.4)', 3), 30)),
  '🎙️': svg(at(100, 92, 1, R(-30, -66, 60, 100, 30, P.grey) + Ln('M-30 -30h60M-30 -10h60M-30 10h60', 'rgba(110,120,140,.45)', 4) + Pth('M-48 6Q-48 60 0 60Q48 60 48 6', 'none', ` stroke="${P.ink2}" stroke-width="9"`) + R(-5, 58, 10, 28, 3, P.ink2) + R(-34, 84, 68, 12, 6, P.ink2))),
  '🧩': svg(Pth('M40 60H80Q74 30 100 30Q126 30 120 60H160V100Q186 94 186 120Q186 146 160 140V180H40V140Q66 146 66 120Q66 94 40 100Z', P.green) + Pth('M120 60H160V100Q186 94 186 120Q186 146 160 140V180H110V60Z', P.green2, ' opacity=".5"')),
  '🌱': svg(plant(0)),
  '🌿': svg(plant(1)),
  '🌳': svg(plant(2)),
  '🗂️': svg(R(28, 52, 144, 120, 16, P.orange2) + Pth('M28 64Q28 40 46 40H80L94 56H154Q172 56 172 74V80H28Z', P.orange2) + R(44, 70, 112, 22, 6, P.white) + R(36, 86, 128, 86, 14, P.orange) + R(52, 108, 64, 10, 5, 'rgba(255,255,255,.6)')),
  '📊': svg(R(24, 24, 152, 152, 30, P.white) + R(48, 108, 24, 48, 6, P.blue) + R(88, 72, 24, 84, 6, P.green) + R(128, 50, 24, 106, 6, P.orange) + R(40, 156, 120, 6, 3, P.grey)),
  '💬': svg(O.bubble(100, 92, 150, 116, 64, 176, P.blue) + C(64, 92, 10, P.white) + C(100, 92, 10, P.white) + C(136, 92, 10, P.white)),
  '☝️': svg(at(100, 110, 1, R(-36, -10, 72, 74, 24, P.yellow) + R(-14, -76, 28, 80, 14, P.yellow) + R(14, -4, 22, 66, 12, P.yellow2, ' opacity=".6"') + Ln('M-36 16h50M-36 36h50', P.yellow2, 4) + R(-36, 60, 72, 22, 8, P.blue))),
  '📝': svg(at(100, 100, 1, R(-56, -70, 112, 140, 12, P.white) + R(-56, -70, 112, 22, 10, P.yellow) + Ln('M-36 -26h72M-36 -4h72M-36 18h50M-36 40h40', P.grey, 6)) + O.pencil(150, 120, 1.2, 35)),
  '❔': svg(bubbleQ('#b9c2d6', '?')),
  '⏱': svg(at(100, 110, 1.2, C(0, 0, 54, P.blue) + C(0, 0, 44, P.white) + R(-9, -72, 18, 16, 4, P.blue2) + R(-16, -78, 32, 9, 4, P.blue) + Pth('M0 0V-36A36 36 0 0 1 31 -18Z', P.orange) + Ln('M0 0v-34', P.ink, 5) + C(0, 0, 5, P.red))),
  '🐆': svg((() => { const y = '#f5b642', y2 = '#dd9a2a', sp = P.brown2;
    const leg = (d, c) => Ln(d, c, 13);
    return O.motion(36, 92, -1, 'rgba(255,255,255,.0)') + at(100, 110, 1,
      leg('M-44 18L-74 38L-92 34', y2) + leg('M34 16L60 40L84 38', y2)
      + Ln('M-62 -8Q-96 -12 -100 -44', y, 10)
      + E(-6, 0, 64, 28, y) + Pth('M-60 10Q-6 34 52 12Q20 30 -6 30Q-40 30 -60 10Z', '#fff3d6')
      + [[-40, -10], [-22, -16], [-4, -12], [14, -16], [30, -6], [-30, 4], [-10, 4], [10, 2]].map(([x, yy]) => C(x, yy, 4.5, sp)).join('')
      + leg('M-38 20L-56 52L-48 62', y) + leg('M40 18L28 52L40 62', y)
      + at(64, -22, 1, C(-16, -22, 9, y) + C(16, -22, 9, y) + C(-16, -22, 4, y2) + C(16, -22, 4, y2) + C(0, 0, 27, y)
        + E(0, 12, 15, 11, '#fff3d6') + C(-10, -4, 6, P.white) + C(10, -4, 6, P.white) + C(-9, -3, 3.6, P.ink) + C(11, -3, 3.6, P.ink)
        + C(-8, -5, 1.2, P.white) + C(12, -5, 1.2, P.white) + Pth('M-5 6H5L0 11Z', P.ink) + Ln('M-6 15q6 5 12 0', P.mouth, 2.4)
        + C(-20, 8, 5, P.blush, ' opacity=".7"') + C(20, 8, 5, P.blush, ' opacity=".7"')));
  })()),
  '🐢': svg(at(100, 118, 1, E(-56, 26, 14, 10, '#6fcf7a') + E(52, 26, 14, 10, '#6fcf7a') + at(76, -4, 1, C(0, 0, 20, '#6fcf7a') + E(6, -4, 3.4, 4.4, P.ink) + Ln('M2 8q6 4 12 0', P.mouth, 2.4)) + Pth('M-66 20Q-62 -52 0 -52Q62 -52 66 20Z', P.green2) + Pth('M-40 -16L-16 -36H16L40 -16L26 14H-26Z', P.green) + Pth('M-60 0L-40 -16M-26 14L-30 20M40 -16L60 0M26 14L30 20', 'none', ` stroke="${P.green}" stroke-width="5"`) + R(-70, 14, 140, 12, 6, '#4f9a55'))),
  'ℹ️': svg(R(26, 26, 148, 148, 36, P.blue) + C(100, 64, 13, P.white) + R(88, 88, 24, 62, 10, P.white)),
  '🔕': svg(at(100, 100, 1, Pth('M-50 40C-40 24 -40 4 -40 -14C-40 -44 -22 -60 0 -60C22 -60 40 -44 40 -14C40 4 40 24 50 40Z', P.yellow) + R(-56, 36, 112, 14, 7, P.yellow2) + C(0, 60, 12, P.yellow2) + C(0, -64, 7, P.yellow2) + Ln('M-64 -62L64 66', P.red, 14))),
  '💾': svg(at(100, 100, 1, Pth('M-66 -60Q-66 -70 -56 -70H46L70 -46V60Q70 70 60 70H-56Q-66 70 -66 60Z', P.purple) + R(-40, -70, 74, 46, 6, '#e8edf5') + R(10, -62, 14, 30, 3, P.purple2) + R(-46, 6, 92, 64, 8, P.white) + Ln('M-30 26h60M-30 46h60', P.grey, 5))),
  '📥': svg(at(100, 110, 1, Pth('M-70 0H-30L-20 20H20L30 0H70V50Q70 62 58 62H-58Q-70 62 -70 50Z', P.teal) + Pth('M-70 0L-50 -40H50L70 0', 'none', ` stroke="${P.teal2}" stroke-width="8" stroke-linejoin="round"`) + Ln('M0 -86V-20', P.orange, 14) + Pth('M-26 -36L0 -6L26 -36Z', P.orange))),
  '🗑️': svg(at(100, 108, 1, Pth('M-46 -40H46L38 64Q37 72 28 72H-28Q-37 72 -38 64Z', P.grey2) + R(-56, -58, 112, 18, 8, '#7d879e') + R(-18, -72, 36, 16, 6, '#7d879e') + Ln('M-20 -20V52M0 -20V52M20 -20V52', 'rgba(255,255,255,.55)', 7))),
  '📄': svg(at(100, 100, 1, Pth('M-54 -72H26L56 -42V72H-54Z', P.white) + Pth('M26 -72V-42H56Z', '#dfe5ee') + Ln('M-34 -30h50M-34 -8h68M-34 14h68M-34 36h50', P.grey, 6) + Pth('M-54 -72H26L56 -42V72H-54Z', 'none', ' stroke="#dfe5ee" stroke-width="3"'))),
  '⚠️': svg(Pth('M100 26L180 166H20Z', P.yellow, ' stroke="#ffcd2e" stroke-width="16" stroke-linejoin="round"') + R(92, 70, 16, 54, 8, P.ink) + C(100, 142, 9, P.ink)),
  '📋': svg(at(100, 108, 1, R(-56, -66, 112, 140, 14, P.brown) + R(-44, -50, 88, 114, 8, P.white) + R(-26, -78, 52, 26, 8, P.grey2) + Ln('M-28 -20h56M-28 4h56M-28 28h40', P.grey, 6))),
  '↔': svg(Ln('M40 100H160', P.blue, 14) + Pth('M24 100L58 70V130Z', P.blue) + Pth('M176 100L142 70V130Z', P.blue)),
};
// Các emoji cùng hình
ICONS['⏱️'] = ICONS['⏱'];
// Biểu tượng bài 26–165 (icons2.mjs); biểu tượng đã có ở trên thì giữ nguyên
for (const [e, s] of Object.entries(ICONS2)) if (!ICONS[e]) ICONS[e] = s;
