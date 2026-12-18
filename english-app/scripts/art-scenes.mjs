/*
 * Cảnh minh họa cho từng từ (vẽ bằng SVG + ghép ảnh 3D Fluent Emoji).
 * Mỗi cảnh là đoạn HTML trong khung vuông; tọa độ tính theo phần trăm (0–100).
 * Dùng bởi scripts/make-art.mjs. Từ nào không có cảnh thì app dùng ảnh emoji như cũ.
 */
export function makeScenes(asset) {
  // ---------- công cụ vẽ ----------
  const E = (emo, x, y, s, st = '') => `<img class="e" src="${asset(emo)}" style="left:${x - s / 2}%;top:${y - s / 2}%;width:${s}%;height:${s}%;${st}">`;
  const S = (...inner) => `<svg viewBox="0 0 100 100">${inner.join('')}</svg>`;
  const DIM = 'opacity:.45;filter:grayscale(.6);';
  const V = (e) => e + '\u{1F3FB}'; // người tóc đen (giống người Việt), con gái có bím tóc dễ phân biệt
  const FLIP = 'transform:scaleX(-1);';
  const T = (x, y, txt, size, fill = '#1f2937', o = {}) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Nunito" font-weight="${o.w || 900}" font-size="${size}" fill="${fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1.2}" paint-order="stroke"` : ''}>${txt}</text>`;
  const rad = (d) => (d * Math.PI) / 180;
  const pt = (cx, cy, len, deg) => [cx + len * Math.sin(rad(deg)), cy - len * Math.cos(rad(deg))];
  const shadow = (cx, cy, rx, ry = rx * 0.22) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="rgba(0,0,0,.2)"/>`;
  let gid = 0;
  const glow = (cx, cy, r, color = '#fde047') => { const id = 'gl' + (++gid); return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity=".95"/><stop offset=".55" stop-color="${color}" stop-opacity=".45"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>`; };
  const ring = (cx, cy, r, color = '#f43f5e') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-width="4.6"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="2.6" stroke-dasharray="5 2.6"/>`;
  function arrow(x1, y1, x2, y2, color = '#f43f5e', w = 3, bend = 0) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    const cx = mx - (dy / L) * bend, cy = my + (dx / L) * bend;
    const a = Math.atan2(y2 - cy, x2 - cx), hl = w * 2.6;
    const p1 = [x2 - hl * Math.cos(a - 0.5), y2 - hl * Math.sin(a - 0.5)], p2 = [x2 - hl * Math.cos(a + 0.5), y2 - hl * Math.sin(a + 0.5)];
    const ex = x2 - (hl * 0.6) * Math.cos(a), ey = y2 - (hl * 0.6) * Math.sin(a);
    const line = (st, sw) => `<path d="M${x1} ${y1} Q${cx} ${cy} ${ex} ${ey}" fill="none" stroke="${st}" stroke-width="${sw}" stroke-linecap="round"/>`;
    const head = (st, sw) => `<path d="M${x2} ${y2} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]} Z" fill="${color}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    return line('#fff', w + 2.4) + head('#fff', 2.4) + line(color, w) + head(color, 0.01);
  }
  const card = (x, y, w, h, fill = '#fff', r = 5) => `<rect x="${x}" y="${y + 1.8}" width="${w}" height="${h}" rx="${r}" fill="rgba(0,0,0,.22)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;

  // Tờ lịch có dải màu phía trên
  function cal(x, y, w, h, o = {}) {
    const hh = o.hh ?? h * 0.26, c = o.color || '#ef4444', r = o.r ?? Math.min(6, w * 0.12);
    let s = card(x, y, w, h, '#fff', r);
    s += `<path d="M${x} ${y + hh} V${y + r} Q${x} ${y} ${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + hh} Z" fill="${c}"/>`;
    const rw = Math.max(1.6, w * 0.035);
    s += `<rect x="${x + w * 0.27 - rw / 2}" y="${y - hh * 0.22}" width="${rw}" height="${hh * 0.5}" rx="${rw / 2}" fill="#475569"/><rect x="${x + w * 0.73 - rw / 2}" y="${y - hh * 0.22}" width="${rw}" height="${hh * 0.5}" rx="${rw / 2}" fill="#475569"/>`;
    if (o.head) s += T(x + w / 2, y + hh * 0.56, o.head, o.headSize || hh * 0.48, '#fff');
    if (o.body) s += T(x + w / 2, y + hh + (h - hh) * (o.bodyY ?? 0.5), o.body, o.bodySize || (h - hh) * 0.5, o.bodyColor || '#1f2937');
    return s;
  }
  const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  function week(x, y, w, hl, color = '#ef4444', h = 10) {
    const cw = w / 7; let s = '';
    DAYS.forEach((d, i) => {
      const on = hl.includes(i);
      s += `<rect x="${x + i * cw + 0.5}" y="${y}" width="${cw - 1}" height="${h}" rx="2" fill="${on ? color : '#eef2f7'}"/>` + T(x + i * cw + cw / 2, y + h / 2 + 0.3, d, h * 0.44, on ? '#fff' : '#64748b');
    });
    return s;
  }
  function clock(cx, cy, r, h, m, o = {}) {
    const rim = o.rim || '#3b82f6'; let s = '';
    if (o.alarm) {
      for (const d of [-38, 38]) { const [bx, by] = pt(cx, cy, r * 1.02, d); s += `<circle cx="${bx}" cy="${by}" r="${r * 0.3}" fill="${rim}" stroke="#fff" stroke-width="1"/>`; }
      for (const d of [-140, 140]) { const [a, b] = pt(cx, cy, r * 0.8, d), [c2, d2] = pt(cx, cy, r * 1.18, d); s += `<line x1="${a}" y1="${b}" x2="${c2}" y2="${d2}" stroke="#475569" stroke-width="${r * 0.12}" stroke-linecap="round"/>`; }
      if (o.ring) for (const sd of [-1, 1]) s += `<path d="M${cx + sd * r * 1.35} ${cy - r * 0.95} q${sd * r * 0.25} ${r * 0.3} 0 ${r * 0.6}" fill="none" stroke="#f59e0b" stroke-width="${r * 0.1}" stroke-linecap="round"/><path d="M${cx + sd * r * 1.58} ${cy - r * 1.15} q${sd * r * 0.35} ${r * 0.5} 0 ${r * 1}" fill="none" stroke="#f59e0b" stroke-width="${r * 0.1}" stroke-linecap="round"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy + r * 0.06}" r="${r * 1.07}" fill="rgba(0,0,0,.2)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${rim}" stroke-width="${r * 0.14}"/>`;
    if (o.arc) s += o.arc;
    for (let i = 0; i < 12; i++) { const big = i % 3 === 0, [a, b] = pt(cx, cy, r * (big ? 0.66 : 0.72), i * 30), [c2, d2] = pt(cx, cy, r * 0.84, i * 30); s += `<line x1="${a}" y1="${b}" x2="${c2}" y2="${d2}" stroke="${big ? '#334155' : '#94a3b8'}" stroke-width="${r * (big ? 0.08 : 0.05)}" stroke-linecap="round"/>`; }
    const [hx, hy] = pt(cx, cy, r * 0.45, ((h % 12) + m / 60) * 30), [mx, my] = pt(cx, cy, r * 0.68, m * 6);
    s += `<line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="#1f2937" stroke-width="${r * 0.13}" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#1f2937" stroke-width="${r * 0.08}" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r * 0.08}" fill="#ef4444"/>`;
    return s;
  }
  function sky(top, bottom, body, hill = '#4ade80', hill2 = '#22c55e') {
    const id = 'sk' + (++gid);
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient><clipPath id="${id}c"><rect x="6" y="8" width="88" height="84" rx="14"/></clipPath></defs>
      <rect x="6" y="9.8" width="88" height="84" rx="14" fill="rgba(0,0,0,.22)"/>
      <g clip-path="url(#${id}c)"><rect x="6" y="8" width="88" height="84" fill="url(#${id})"/>${body}
      <path d="M6 76 Q28 62 50 74 T94 70 V92 H6Z" fill="${hill}"/><path d="M6 84 Q40 74 70 84 T94 82 V92 H6Z" fill="${hill2}"/></g>`;
  }
  const sun = (cx, cy, r, c = '#fbbf24') => { let s = ''; for (let i = 0; i < 12; i++) { const [a, b] = pt(cx, cy, r * 1.3, i * 30), [c2, d2] = pt(cx, cy, r * 1.7, i * 30); s += `<line x1="${a}" y1="${b}" x2="${c2}" y2="${d2}" stroke="${c}" stroke-width="${r * 0.22}" stroke-linecap="round"/>`; } return s + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`; };
  function therm(cx, top, bot, level, color) {
    let s = `<rect x="${cx - 5}" y="${top - 1}" width="10" height="${bot - top + 6}" rx="5" fill="#fff" stroke="#94a3b8" stroke-width="1.2"/><circle cx="${cx}" cy="${bot + 6}" r="8" fill="${color}" stroke="#94a3b8" stroke-width="1.2"/>`;
    s += `<rect x="${cx - 2.4}" y="${bot - (bot - top) * level}" width="4.8" height="${(bot - top) * level + 6}" rx="2.4" fill="${color}"/>`;
    for (let i = 1; i < 5; i++) { const y = top + ((bot - top) * i) / 5; s += `<line x1="${cx + 5}" y1="${y}" x2="${cx + 8}" y2="${y}" stroke="#94a3b8" stroke-width="1"/>`; }
    return s;
  }
  function tag(cx, cy, w, txt, color, rot = 0, fs) {
    const h = w * 0.5, x = cx - w / 2, y = cy - h / 2, n = h * 0.5;
    return `<g transform="rotate(${rot} ${cx} ${cy})"><path d="M${x + n} ${y + 1.5} H${x + w} V${y + h + 1.5} H${x + n} L${x} ${cy + 1.5} Z" fill="rgba(0,0,0,.22)"/>
      <path d="M${x + n} ${y} H${x + w - 2} Q${x + w} ${y} ${x + w} ${y + 2} V${y + h - 2} Q${x + w} ${y + h} ${x + w - 2} ${y + h} H${x + n} L${x} ${cy} Z" fill="${color}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="${x + n * 0.72}" cy="${cy}" r="${h * 0.1}" fill="#fff"/><path d="M${x + n * 0.72} ${cy} q-${w * 0.18} -${h * 0.7} -${w * 0.05} -${h * 1.1}" fill="none" stroke="#a16207" stroke-width="1.1"/>
      ${T(cx + n * 0.3, cy + 0.4, txt, fs || h * 0.44, '#fff')}</g>`;
  }
  function bubble(x, y, w, h, tail = 'left', thought = false) {
    const st = 'fill="#fff" stroke="#cbd5e1" stroke-width="1.3"';
    let s = `<rect x="${x}" y="${y + 1.6}" width="${w}" height="${h}" rx="${h * 0.42}" fill="rgba(0,0,0,.18)"/>`;
    const tx = tail === 'left' ? x + w * 0.22 : x + w * 0.78, dir = tail === 'left' ? -1 : 1;
    if (thought) s += `<circle cx="${tx + dir * 2}" cy="${y + h + 3.5}" r="3" ${st}/><circle cx="${tx + dir * 6}" cy="${y + h + 9}" r="2" ${st}/>`;
    else s += `<path d="M${tx - 4} ${y + h - 2} L${tx + dir * 7} ${y + h + 8} L${tx + 5} ${y + h - 2}" ${st} stroke-linejoin="round"/>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h * 0.42}" ${st}/>`;
    if (!thought) s += `<rect x="${tx - 3.4}" y="${y + h - 3}" width="8" height="3" fill="#fff"/>`;
    return s;
  }
  const qmark = (x, y, size, color = '#f43f5e') => T(x, y, '?', size, color, { stroke: '#fff', sw: size * 0.08 });
  function splat(cx, cy, k, color) {
    const d = 'M50 16 C62 12 68 24 77 22 C89 20 91 35 84 43 C93 52 87 67 76 64 C74 77 61 85 51 78 C41 87 26 80 27 68 C14 66 11 51 21 46 C13 35 23 22 34 27 C38 18 44 18 50 16Z';
    return `<g transform="translate(${cx - 50 * k} ${cy - 50 * k}) scale(${k})"><path d="${d}" fill="rgba(0,0,0,.2)" transform="translate(0 2)"/><path d="${d}" fill="${color}" stroke="#94a3b8" stroke-width="1.4"/>
      <circle cx="90" cy="24" r="4" fill="${color}" stroke="#94a3b8" stroke-width="1.2"/><circle cx="14" cy="76" r="5" fill="${color}" stroke="#94a3b8" stroke-width="1.2"/><circle cx="86" cy="80" r="3" fill="${color}" stroke="#94a3b8" stroke-width="1.2"/>
      <ellipse cx="40" cy="36" rx="9" ry="5" fill="#fff" opacity=".35" transform="rotate(-30 40 36)"/></g>`;
  }
  function pencil(x1, x2, y, h, dim) {
    const op = dim ? ' opacity=".4"' : '';
    return `<g${op}><rect x="${x1}" y="${y - h / 2 + 1.5}" width="${x2 - x1 + h}" height="${h}" rx="2" fill="rgba(0,0,0,.2)"/>
      <rect x="${x1}" y="${y - h / 2}" width="${h * 0.9}" height="${h}" rx="2" fill="#f9a8d4"/><rect x="${x1 + h * 0.8}" y="${y - h / 2}" width="${h * 0.6}" height="${h}" fill="#cbd5e1"/>
      <rect x="${x1 + h * 1.4}" y="${y - h / 2}" width="${x2 - x1 - h * 1.4}" height="${h}" fill="#facc15"/><rect x="${x1 + h * 1.4}" y="${y - h / 2}" width="${x2 - x1 - h * 1.4}" height="${h * 0.33}" fill="#fde047"/>
      <path d="M${x2} ${y - h / 2} L${x2 + h * 1.3} ${y} L${x2} ${y + h / 2} Z" fill="#f5d0a9"/><path d="M${x2 + h * 0.85} ${y - h * 0.17} L${x2 + h * 1.3} ${y} L${x2 + h * 0.85} ${y + h * 0.17} Z" fill="#334155"/></g>`;
  }
  function board(x, y, w, h, txt, fs) {
    return card(x - 2, y - 2, w + 4, h + 4, '#a16207', 3) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#166534"/>` + T(x + w / 2, y + h / 2, txt, fs || h * 0.45, '#f0fdf4', { w: 800 }) + `<rect x="${x + w * 0.62}" y="${y + h - 2}" width="${w * 0.16}" height="2.4" rx="1" fill="#e5e7eb"/>`;
  }
  function door(open) {
    let s = shadow(50, 91, 30, 3);
    s += `<rect x="28" y="10" width="44" height="82" rx="2" fill="#7c2d12"/>`;
    if (open) {
      s += `<rect x="32" y="14" width="36" height="78" fill="#fde68a"/><path d="M32 92 L68 92 L84 96 L14 96 Z" fill="#fde68a" opacity=".55"/>`;
      s += `<path d="M32 14 L14 8 L14 98 L32 92 Z" fill="#b45309" stroke="#7c2d12" stroke-width="1.2"/><circle cx="19" cy="55" r="2" fill="#fbbf24"/>`;
      s += arrow(50, 50, 22, 36, '#22c55e', 3.4, -10);
    } else {
      s += `<rect x="32" y="14" width="36" height="78" fill="#b45309"/><rect x="36" y="20" width="28" height="28" rx="2" fill="none" stroke="#92400e" stroke-width="1.6"/><rect x="36" y="56" width="28" height="30" rx="2" fill="none" stroke="#92400e" stroke-width="1.6"/><circle cx="62" cy="54" r="2.4" fill="#fbbf24"/>`;
      s += arrow(8, 38, 30, 52, '#f43f5e', 3.4, 10);
    }
    return s;
  }
  // Người vẽ nét (dùng cho ngồi, nhảy)
  function fig(p, side) {
    const skin = '#f6c59b', shirt = '#3b82f6', shirtB = '#2563eb', pants = '#1e3a8a', pantsB = '#172554';
    const pl = (pts, c, w) => `<polyline points="${pts.map((q) => q.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const arm = (a, sc) => pl([p.sh, a[0]], sc, 6.2) + pl([a[0], a[1]], skin, 4.6) + `<circle cx="${a[1][0]}" cy="${a[1][1]}" r="2.8" fill="${skin}"/>`;
    const leg = (l, pc) => pl([p.hip, l[0], l[1]], pc, 7.4) + `<ellipse cx="${l[1][0] + (side ? 2.2 : 0)}" cy="${l[1][1] + 2}" rx="${side ? 4.6 : 3.6}" ry="2.4" fill="#111827"/>`;
    const [hx, hy] = p.head;
    let face;
    if (side) face = `<circle cx="${hx + 3.6}" cy="${hy - 0.6}" r="1.2" fill="#1f2937"/><path d="M${hx + 2.6} ${hy + 3.4} q2 1.2 4 -0.4" fill="none" stroke="#b45309" stroke-width="1" stroke-linecap="round"/>`;
    else face = `<circle cx="${hx - 3}" cy="${hy - 0.4}" r="1.2" fill="#1f2937"/><circle cx="${hx + 3}" cy="${hy - 0.4}" r="1.2" fill="#1f2937"/><path d="M${hx - 3} ${hy + 3} q3 3 6 0" fill="none" stroke="#b45309" stroke-width="1.1" stroke-linecap="round"/>`;
    const hair = side ? `<path d="M${hx - 8.4} ${hy + 2} A8.4 8.4 0 0 1 ${hx + 6} ${hy - 6.4} Q${hx} ${hy - 3} ${hx - 2} ${hy + 1} Q${hx - 4} ${hy + 6} ${hx - 8.4} ${hy + 2}Z" fill="#3b2a20"/>`
      : `<path d="M${hx - 8.6} ${hy + 1} A8.6 8.6 0 0 1 ${hx + 8.6} ${hy + 1} Q${hx + 4} ${hy - 5} ${hx - 8.6} ${hy + 1}Z" fill="#3b2a20"/>`;
    return leg(p.l2, pantsB) + arm(p.a2, shirtB) + pl([p.neck, p.hip], shirt, 12) + leg(p.l1, pants) + arm(p.a1, shirt)
      + `<rect x="${p.neck[0] - 1.8}" y="${p.neck[1] - 4}" width="3.6" height="5" fill="${skin}"/><circle cx="${hx}" cy="${hy}" r="8" fill="${skin}"/>${hair}${face}`;
  }
  function cubes() {
    const cube = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -10 L12 -4 L0 2 L-12 -4Z" fill="#ffffff" stroke="#cbd5e1" stroke-width=".8"/><path d="M-12 -4 L0 2 L0 16 L-12 10Z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width=".8"/><path d="M12 -4 L0 2 L0 16 L12 10Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width=".8"/>
      <circle cx="-5" cy="-4" r=".8" fill="#e2e8f0"/><circle cx="3" cy="-6" r=".8" fill="#e2e8f0"/><circle cx="-6" cy="6" r=".8" fill="#cbd5e1"/></g>`;
    return shadow(50, 86, 34, 4) + cube(36, 68, 1.2) + cube(64, 68, 1.2) + cube(50, 48, 1.2);
  }

  // ---------- các khuôn cảnh ----------
  const DAY_COL = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#f97316'];
  const DAY_NAME = ['THỨ HAI', 'THỨ BA', 'THỨ TƯ', 'THỨ NĂM', 'THỨ SÁU', 'THỨ BẢY', 'CHỦ NHẬT'];
  const day = (i) => S(cal(10, 10, 80, 82, { head: DAY_NAME[i], color: DAY_COL[i], hh: 22, headSize: 10 }), T(50, 52, DAYS[i], 28, DAY_COL[i]), week(14, 72, 72, [i], DAY_COL[i], 11));
  function threeDays(target) {
    const col = '#8b5cf6', xs = [18, 50, 82], nums = ['17', '18', '19'];
    let s = '';
    xs.forEach((x, i) => {
      const on = i === target, w = on ? 30 : 24, h = on ? 38 : 31;
      s += `<g${on ? '' : ' opacity=".45"'}>` + cal(x - w / 2, 58 - h / 2 + (on ? 0 : 3), w, h, { color: on ? col : '#94a3b8', hh: h * 0.24, body: nums[i], bodySize: on ? 16 : 13 }) + '</g>';
    });
    if (target !== 1) s += arrow(50, 30, xs[target] + (target === 0 ? 4 : -4), 36, '#f43f5e', 3, target === 0 ? -8 : 8);
    return S(s) + E('📍', 50, 22, 18);
  }
  function family(target, others) { // target: [emoji, x, size]; others: [[emoji,x,size]]
    return S(shadow(50, 90, 40, 4), glow(target[1], 58, 34)) + others.map(([e, x, s]) => E(e, x, 90 - s / 2, s, DIM)).join('') + E(target[0], target[1], 90 - target[2] / 2, target[2]);
  }
  function compare(big, emoTarget, emoOther) { // cao/thấp
    const tallS = 86, shortS = 46;
    const t = big ? [emoTarget, 36, tallS] : [emoTarget, 66, shortS], o = big ? [emoOther, 70, shortS] : [emoOther, 34, tallS];
    return S(shadow(50, 92, 42, 4), glow(t[1], 92 - t[2] / 2, t[2] * 0.62)) + E(o[0], o[1], 92 - o[2] / 2, o[2], DIM) + E(t[0], t[1], 92 - t[2] / 2, t[2])
      + S(arrow(t[1] + (big ? -24 : 18), 90, t[1] + (big ? -24 : 18), 92 - t[2] + 2, '#f43f5e', 2.6), arrow(t[1] + (big ? -24 : 18), 92 - t[2] / 2, t[1] + (big ? -24 : 18), 90, '#f43f5e', 2.6));
  }
  const NUM = [['🍎'], ['🍌'], ['🐟'], ['🌸'], ['⭐'], ['🍓'], ['🎈'], ['🍪'], ['🐞'], ['🖍️']];
  const NUM_COL = ['#ef4444', '#f59e0b', '#3b82f6', '#ec4899', '#eab308', '#e11d48', '#8b5cf6', '#b45309', '#dc2626', '#10b981'];
  function number(n) {
    const e = NUM[n - 1][0], rows = n <= 5 ? [n] : [Math.ceil(n / 2), Math.floor(n / 2)], size = n <= 3 ? 26 : n <= 5 ? 18 : 17;
    let out = S(T(50, 25, String(n), 40, NUM_COL[n - 1], { stroke: '#fff', sw: 3 }));
    rows.forEach((cnt, r) => { const y = rows.length === 1 ? 70 : 59 + r * 21; for (let i = 0; i < cnt; i++) out += E(e, 50 + (i - (cnt - 1) / 2) * (size + 1), y, size); });
    return out;
  }
  const color = (c, emo) => S(splat(42, 46, 0.78, c)) + E(emo, 74, 72, 34);
  function timeOfDay(kind) {
    if (kind === 'morning') return S(sky('#93c5fd', '#fde68a', sun(30, 70, 9, '#fb923c')), clock(72, 30, 13, 7, 0, { rim: '#f59e0b' }));
    if (kind === 'afternoon') return S(sky('#38bdf8', '#fed7aa', sun(66, 40, 9, '#fbbf24')), clock(26, 28, 12, 3, 0, { rim: '#f59e0b' }));
    if (kind === 'evening') return S(sky('#7c3aed', '#fb923c', sun(70, 76, 11, '#f97316'), '#3f6212', '#365314'), clock(26, 28, 12, 6, 0, { rim: '#8b5cf6' }));
    let stars = ''; [[20, 52], [44, 22], [56, 46], [84, 52], [80, 20], [36, 60]].forEach(([x, y]) => { stars += `<circle cx="${x}" cy="${y}" r="1.2" fill="#fef9c3"/>`; });
    return S(sky('#0f172a', '#1e3a8a', stars, '#14532d', '#052e16'), clock(26, 28, 12, 10, 0, { rim: '#6366f1' })) + E('🌙', 70, 32, 24);
  }
  const meal = (foods, h, skyEmo) => S(shadow(48, 86, 36, 5), `<ellipse cx="48" cy="80" rx="36" ry="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>`, clock(80, 22, 13, h, 0, { rim: '#10b981' })) + E(skyEmo, 20, 20, 22) + foods.map(([e, x, y, s]) => E(e, x, y, s)).join('');
  function trade(sellerOn) {
    const vend = E('🧑‍🌾', 24, 56, 40, sellerOn ? '' : DIM), cust = E('🧑', 78, 56, 40, sellerOn ? DIM : '');
    const g = sellerOn ? glow(24, 56, 26) : glow(78, 56, 26);
    return S(shadow(50, 84, 42, 4), g) + vend + cust + S(arrow(38, 34, 64, 34, '#22c55e', 2.8, -4), arrow(64, 74, 38, 74, '#f59e0b', 2.8, -4)) + E('🍎', 51, 24, 16) + E('💵', 51, 64, 18);
  }

  // ---------- danh sách cảnh theo từ ----------
  const sc = {};
  // Bài 1: chào hỏi
  sc['goodbye'] = S(shadow(60, 90, 34, 3)) + E('🚪', 80, 52, 50) + E('🚶', 50, 56, 56, FLIP) + E('👋', 20, 26, 28);
  sc['thank-you'] = S(shadow(50, 88, 40, 4)) + E('🎁', 30, 62, 40) + E('🙏', 70, 56, 46) + E('💖', 50, 20, 20);
  sc['please'] = E('🥺', 50, 40, 54) + E('🙏', 50, 82, 32);
  sc['sorry'] = S(shadow(50, 90, 30, 4)) + E('🙇', 50, 56, 70) + E('💦', 82, 22, 16);
  sc['yes'] = S(shadow(42, 90, 28, 4)) + E('🙆', 42, 58, 62) + E('✅', 80, 24, 30);
  sc['no'] = S(shadow(42, 90, 28, 4)) + E('🙅', 42, 58, 62) + E('❌', 80, 24, 30);
  sc['name'] = S(`<path d="M50 6 L50 20" stroke="#64748b" stroke-width="2"/><circle cx="50" cy="6" r="2.4" fill="#64748b"/>`, card(10, 20, 80, 62, '#fff', 8),
    `<path d="M10 42 V28 Q10 20 18 20 H82 Q90 20 90 28 V42 Z" fill="#ef4444"/>`, T(50, 31.5, 'TÊN', 13, '#fff'), T(50, 62, 'Lan', 26, '#1f2937', { w: 800 }), `<rect x="26" y="74" width="48" height="1.6" fill="#cbd5e1"/>`);
  sc['good-morning'] = timeOfDay('morning') + E('👋', 72, 70, 26);
  // Bài 2: gia đình
  const [man, woman, boy, girl] = ['👨', '👩', '👦', '👧'].map(V);
  sc['mother'] = family([woman, 52, 62], [[man, 22, 56], [girl, 82, 38]]);
  sc['father'] = family([man, 52, 62], [[woman, 22, 56], [boy, 82, 38]]);
  sc['sister'] = family([girl, 64, 52], [[boy, 32, 52]]);
  sc['brother'] = family([boy, 64, 52], [[girl, 32, 52]]);
  sc['baby'] = S(glow(48, 54, 34)) + E(V('👶'), 46, 52, 58) + E('🍼', 80, 74, 26);
  sc['son'] = family([boy, 50, 44], [[man, 18, 54], [woman, 82, 54]]);
  sc['daughter'] = family([girl, 50, 44], [[man, 18, 54], [woman, 82, 54]]);
  sc['grandmother'] = family([V('👵'), 44, 64], [[girl, 82, 38]]);
  sc['grandfather'] = family([V('👴'), 44, 64], [[boy, 82, 38]]);
  // Bài 3: số
  ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'].forEach((w, i) => { sc[w] = number(i + 1); });
  // Bài 4: màu
  sc['red'] = color('#ef4444', '🍎'); sc['blue'] = color('#3b82f6', '🐳'); sc['green'] = color('#22c55e', '🐸'); sc['yellow'] = color('#facc15', '🍌');
  sc['black'] = color('#111827', '🐈‍⬛'); sc['white'] = color('#ffffff', '🐑'); sc['orange'] = color('#f97316', '🍊'); sc['pink'] = color('#f472b6', '🌸');
  sc['brown'] = color('#92400e', '🐻'); sc['purple'] = color('#8b5cf6', '🍇');
  // Bài 5: đồ uống
  sc['water'] = S(shadow(46, 90, 22, 3), `<path d="M28 22 L64 22 L60 88 Q46 92 32 88 Z" fill="#e0f2fe" stroke="#94a3b8" stroke-width="1.6" stroke-linejoin="round"/><path d="M30.5 44 L61.5 44 L59.6 86 Q46 90 32.4 86 Z" fill="#38bdf8" opacity=".85"/><ellipse cx="46" cy="44" rx="15.5" ry="2.6" fill="#7dd3fc"/><path d="M35 28 L36.5 80" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`) + E('💧', 78, 26, 26);
  // Bài 6: đồ đạc
  sc['table'] = S(shadow(50, 91, 42, 4), `<path d="M14 50 L86 50 L94 58 L6 58 Z" fill="#d48a4b"/><rect x="6" y="58" width="88" height="6" rx="1.5" fill="#a35f28"/><rect x="20" y="58" width="4" height="20" fill="#8a4b1c"/><rect x="76" y="58" width="4" height="20" fill="#8a4b1c"/><rect x="9" y="64" width="5" height="26" rx="1" fill="#a35f28"/><rect x="86" y="64" width="5" height="26" rx="1" fill="#a35f28"/>`) + E('🍎', 36, 44, 16) + E('☕', 60, 43, 18);
  sc['chair'] = S(shadow(50, 90, 30, 4)) + E('🪑', 50, 52, 76);
  sc['fridge'] = S(shadow(50, 93, 26, 3), card(27, 6, 46, 86, '#e8eef6', 7), `<rect x="27" y="36" width="46" height="2" fill="#94a3b8"/><rect x="31" y="14" width="3" height="16" rx="1.5" fill="#64748b"/><rect x="31" y="44" width="3" height="22" rx="1.5" fill="#64748b"/><rect x="66" y="8" width="5" height="82" rx="2" fill="#fff" opacity=".6"/>`) + E('❄️', 58, 22, 14) + E('🍎', 56, 58, 12);
  sc['lamp'] = S(glow(50, 62, 40, '#fde68a'), shadow(50, 90, 18, 3), `<rect x="47.5" y="44" width="5" height="40" fill="#64748b"/><ellipse cx="50" cy="86" rx="16" ry="4.5" fill="#475569"/><path d="M33 16 L67 16 L78 46 L22 46 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.4" stroke-linejoin="round"/><path d="M38 20 L44 20 L38 42 L30 42 Z" fill="#fff" opacity=".35"/>`);
  // Bài 7: hành động
  sc['sit'] = S(shadow(48, 90, 30, 3), `<line x1="30" y1="28" x2="30" y2="88" stroke="#92400e" stroke-width="4.4" stroke-linecap="round"/><line x1="30" y1="62" x2="62" y2="62" stroke="#b45309" stroke-width="5.4" stroke-linecap="round"/><line x1="60" y1="62" x2="60" y2="88" stroke="#92400e" stroke-width="4.4" stroke-linecap="round"/>`,
    fig({ head: [40, 24], neck: [38, 33], sh: [38, 37], hip: [38, 57], a1: [[46, 48], [56, 52]], a2: [[44, 49], [54, 54]], l1: [[62, 57], [64, 84]], l2: [[60, 58], [61, 85]] }, true));
  sc['jump'] = S(shadow(50, 92, 14, 2.6), `<line x1="40" y1="78" x2="40" y2="86" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/><line x1="50" y1="80" x2="50" y2="89" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/><line x1="60" y1="78" x2="60" y2="86" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>`,
    fig({ head: [50, 16], neck: [50, 26], sh: [50, 29], hip: [50, 50], a1: [[64, 18], [70, 7]], a2: [[36, 18], [30, 7]], l1: [[60, 60], [56, 70]], l2: [[40, 60], [44, 70]] }, false));
  sc['eat'] = E('😋', 50, 28, 40) + E('🍜', 50, 70, 50);
  sc['drink'] = E('😊', 36, 44, 46) + E('🥤', 70, 58, 46);
  sc['sleep'] = E('🛌', 48, 60, 74) + E('💤', 78, 22, 28);
  sc['read'] = E('🤓', 50, 28, 40) + E('📖', 50, 70, 56);
  sc['write'] = E('📝', 44, 52, 62) + E('✍️', 70, 66, 40);
  // Bài 9: thời tiết
  sc['wind'] = E('🌬️', 36, 44, 56) + E('🍃', 76, 36, 20) + E('🍃', 82, 62, 16) + E('🍃', 66, 76, 14);
  sc['snow'] = S(`<ellipse cx="50" cy="86" rx="40" ry="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>`) + E('🌨️', 50, 40, 62) + E('❄️', 20, 72, 14) + E('❄️', 82, 76, 12);
  sc['hot'] = S(therm(80, 22, 70, 0.92, '#ef4444')) + E('☀️', 24, 24, 34) + E('🥵', 44, 64, 50);
  sc['cold'] = S(therm(80, 22, 70, 0.15, '#3b82f6')) + E('❄️', 24, 24, 28) + E('🥶', 44, 64, 50);
  sc['warm'] = S(therm(80, 22, 70, 0.55, '#f97316')) + E('🌤️', 24, 24, 32) + E('😊', 44, 64, 48);
  // Bài 10: cơ thể
  sc['head'] = S(shadow(50, 94, 20, 3)) + E('🧍', 50, 52, 90) + S(ring(50, 18, 13));
  sc['hair'] = E('👱‍♀️', 46, 56, 76) + S(arrow(92, 10, 66, 24, '#f43f5e', 3, 6));
  // Bài 11: ngày trong tuần
  ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].forEach((w, i) => { sc[w] = day(i); });
  sc['today'] = threeDays(1); sc['tomorrow'] = threeDays(2); sc['yesterday'] = threeDays(0);
  // Bài 12: bữa ăn, giờ
  sc['breakfast'] = meal([['🍳', 36, 64, 34], ['🥖', 62, 66, 30], ['🥛', 82, 58, 22]], 7, '🌅');
  sc['lunch'] = meal([['🍱', 44, 62, 44], ['🍵', 76, 64, 22]], 12, '☀️');
  sc['dinner'] = meal([['🍝', 40, 64, 40], ['🍗', 70, 64, 28]], 7, '🌙');
  sc['afternoon'] = timeOfDay('afternoon'); sc['evening'] = timeOfDay('evening'); sc['night'] = timeOfDay('night');
  sc['early'] = S(clock(40, 54, 28, 5, 0, { alarm: true, rim: '#10b981' })) + E('🌅', 80, 24, 28) + E('🐓', 80, 76, 26);
  sc['late'] = S(clock(30, 36, 22, 9, 30, { alarm: true, rim: '#ef4444' })) + E('🏃', 66, 64, 52) + E('💦', 88, 40, 14);
  sc['get-up'] = S(clock(76, 24, 13, 6, 0, { alarm: true, ring: true, rim: '#f59e0b' })) + E('🛏️', 46, 72, 56) + E('🥱', 40, 38, 34) + S(arrow(64, 62, 64, 40, '#22c55e', 3));
  // Bài 13: nghề
  sc['driver'] = S(`<g stroke-linecap="round"><circle cx="38" cy="42" r="24" fill="none" stroke="#fff" stroke-width="9"/><line x1="16" y1="44" x2="60" y2="44" stroke="#fff" stroke-width="8"/><line x1="38" y1="46" x2="38" y2="64" stroke="#fff" stroke-width="8"/>
    <circle cx="38" cy="42" r="24" fill="none" stroke="#475569" stroke-width="6"/><line x1="16" y1="44" x2="60" y2="44" stroke="#475569" stroke-width="5"/><line x1="38" y1="46" x2="38" y2="64" stroke="#475569" stroke-width="5"/><circle cx="38" cy="43" r="7" fill="#ef4444" stroke="#fff" stroke-width="1.6"/></g>`) + E('🚕', 70, 74, 46);
  sc['singer'] = E('🧑‍🎤', 48, 54, 76) + E('🎶', 82, 22, 24);
  // Bài 14: nơi chốn
  sc['market'] = S(shadow(50, 92, 42, 3), `<rect x="14" y="30" width="3" height="58" fill="#92400e"/><rect x="83" y="30" width="3" height="58" fill="#92400e"/>`,
    `<path d="M8 14 H92 L94 32 H6 Z" fill="#ef4444"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${14 + i * 16} 14 H${22 + i * 16} L${22.6 + i * 16} 32 H${13.4 + i * 16} Z" fill="#fff"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => `<circle cx="${10.4 + i * 7.92}" cy="32" r="4" fill="${i % 2 ? '#fff' : '#ef4444'}"/>`).join('')}`,
    `<rect x="8" y="66" width="84" height="22" rx="2" fill="#b45309"/><rect x="8" y="66" width="84" height="4" fill="#d97706"/>`) + E('👩‍🌾', 50, 48, 28) + E('🍅', 20, 62, 16) + E('🥬', 36, 61, 18) + E('🍌', 64, 61, 18) + E('🥕', 80, 62, 16);
  sc['park'] = S(`<ellipse cx="50" cy="84" rx="46" ry="10" fill="#86efac"/>`, `<rect x="30" y="64" width="40" height="4" rx="1" fill="#b45309"/><rect x="30" y="56" width="40" height="3.4" rx="1" fill="#b45309"/><rect x="30" y="50" width="40" height="3.4" rx="1" fill="#b45309"/><rect x="33" y="50" width="3" height="32" fill="#78350f"/><rect x="64" y="50" width="3" height="32" fill="#78350f"/>`) + E('🌳', 18, 46, 40) + E('🌳', 84, 42, 36) + E('🌷', 82, 78, 14) + E('🌼', 16, 80, 12);
  sc['restaurant'] = S(shadow(50, 92, 42, 3), `<rect x="12" y="36" width="76" height="54" fill="#fef3c7" stroke="#d6b77a" stroke-width="1.2"/><rect x="18" y="50" width="30" height="26" rx="2" fill="#bae6fd" stroke="#78350f" stroke-width="1.6"/><rect x="56" y="50" width="22" height="40" rx="2" fill="#92400e"/><circle cx="73" cy="70" r="1.6" fill="#fbbf24"/>`,
    `<path d="M8 30 H92 L90 42 H10 Z" fill="#16a34a"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${10 + i * 10} 30 H${15 + i * 10} L${15 + i * 10} 42 H${10 + i * 10} Z" fill="#fff"/>`).join('')}`, card(26, 6, 48, 22, '#1f2937', 4)) + E('🍽️', 50, 17, 18) + E('🍜', 33, 64, 16);
  sc['street'] = S(`<path d="M6 92 L38 52 L62 52 L94 92 Z" fill="#64748b"/><path d="M6 92 L38 52 L33 52 L2 92Z" fill="#cbd5e1"/><path d="M94 92 L62 52 L67 52 L98 92Z" fill="#cbd5e1"/>`, `<path d="M50 54 L50 60 M50 66 L50 74 M50 80 L50 92" stroke="#fde047" stroke-width="2.6"/>`) + E('🏠', 16, 40, 30) + E('🏢', 84, 34, 36) + E('🚦', 30, 26, 18) + E('🚗', 60, 80, 22);
  sc['city'] = E('🏙️', 50, 50, 84);
  // Bài 15: quần áo
  sc['clothes'] = S(shadow(50, 90, 40, 4)) + E('👕', 30, 40, 38) + E('👖', 70, 44, 40) + E('👗', 48, 70, 36);
  sc['wear'] = S(shadow(40, 92, 22, 3)) + E('🧍', 38, 56, 74) + E('🧥', 78, 38, 34) + S(arrow(72, 58, 50, 62, '#22c55e', 3, 6));
  // Bài 16: sở thích
  sc['like'] = E('🥰', 48, 50, 64) + E('👍', 82, 76, 26);
  sc['music'] = E('🎸', 40, 58, 58) + E('🎵', 76, 28, 24) + E('🎶', 82, 60, 22);
  sc['sport'] = E('⚽', 28, 32, 30) + E('🏀', 72, 30, 30) + E('🏸', 30, 72, 30) + E('🏆', 72, 72, 32);
  sc['movie'] = S(card(10, 10, 80, 46, '#1f2937', 4), `<rect x="14" y="14" width="72" height="38" rx="2" fill="#38bdf8"/><path d="M42 24 L60 33 L42 42Z" fill="#fff"/>`) + E('🍿', 30, 76, 32) + E('🎬', 70, 76, 30);
  sc['song'] = E('🎤', 38, 58, 54) + E('🎶', 74, 30, 32);
  sc['play'] = E('🪁', 74, 26, 34) + E('🧒', 38, 56, 54) + E('⚽', 74, 78, 22);
  // Bài 17: cảm xúc, trạng thái
  sc['hungry'] = S(bubble(52, 6, 42, 34, 'left', true)) + E('😩', 34, 66, 48) + E('🍗', 73, 23, 24);
  sc['thirsty'] = S(bubble(52, 6, 42, 34, 'left', true)) + E('😮‍💨', 34, 66, 48) + E('🥤', 73, 23, 24) + E('💦', 14, 40, 14);
  sc['fine'] = E('😄', 42, 48, 58) + E('👍', 78, 74, 30);
  // Bài 18: đi lại
  sc['motorbike'] = S(shadow(50, 86, 36, 4)) + E('🛵', 50, 52, 80);
  sc['travel'] = E('🧳', 32, 64, 46) + E('✈️', 70, 28, 36) + E('🗺️', 74, 74, 30);
  // Bài 19: mua sắm
  sc['buy'] = trade(false); sc['sell'] = trade(true);
  sc['money'] = E('💰', 50, 52, 76);
  sc['price'] = E('👕', 40, 46, 60) + S(tag(66, 74, 44, '50k', '#3b82f6', -12, 10));
  sc['cheap'] = S(tag(46, 50, 62, '5k', '#16a34a', -10, 16), arrow(84, 24, 84, 72, '#16a34a', 4)) + E('😊', 18, 20, 22);
  sc['expensive'] = S(tag(46, 54, 66, '999k', '#dc2626', -10, 14), arrow(86, 76, 86, 22, '#dc2626', 4)) + E('😱', 18, 20, 24);
  sc['pay'] = E('💵', 26, 52, 36) + S(arrow(44, 52, 58, 52, '#22c55e', 3.4)) + E('🧾', 76, 52, 40);
  sc['cash'] = E('👛', 34, 62, 42) + E('💵', 66, 40, 40) + E('🪙', 74, 74, 22);
  sc['how-much'] = S(tag(50, 50, 66, '? đ', '#f59e0b', -10, 18)) + E('💵', 78, 80, 22) + E('🤔', 20, 22, 24);
  sc['want'] = S(bubble(50, 6, 44, 36, 'left', true)) + E('🤩', 32, 66, 46) + E('🧸', 72, 24, 26);
  // Bài 20: câu hỏi
  sc['where'] = E('🗺️', 46, 60, 66) + E('📍', 54, 40, 26) + S(qmark(84, 22, 28));
  sc['when'] = S(cal(8, 34, 40, 46, { color: '#3b82f6', hh: 12, body: '?', bodySize: 22, bodyColor: '#3b82f6' }), clock(70, 56, 20, 3, 0, { rim: '#3b82f6' }), qmark(84, 18, 26));
  sc['who'] = S(`<circle cx="44" cy="56" r="34" fill="#e2e8f0" stroke="#fff" stroke-width="2"/>`) + E('👤', 44, 58, 60) + S(qmark(80, 26, 38));
  sc['why'] = E('🤔', 42, 60, 58) + S(qmark(78, 22, 30), qmark(90, 42, 20, '#f59e0b'));
  sc['which'] = S(shadow(50, 86, 40, 4)) + E('🍎', 26, 70, 30) + E('🍌', 74, 70, 30) + E('🤔', 50, 26, 32) + S(qmark(50, 70, 18), arrow(42, 40, 30, 54, '#f59e0b', 2.4, 4), arrow(58, 40, 70, 54, '#f59e0b', 2.4, -4));
  sc['question'] = S(bubble(28, 8, 64, 50, 'left')) + S(T(60, 33, '?', 40, '#f43f5e')) + E('🙋', 24, 74, 38);
  sc['answer'] = S(bubble(6, 6, 34, 26, 'left'), T(23, 19, '?', 18, '#94a3b8'), bubble(36, 34, 58, 36, 'right'), T(65, 52, '!', 26, '#22c55e')) + E('🧑', 18, 76, 26, DIM) + E('🙋', 82, 84, 26);
  sc['ask'] = S(bubble(56, 6, 36, 30, 'left'), T(74, 21, '?', 22, '#f43f5e')) + E('🙋‍♀️', 40, 62, 60);
  sc['know'] = S(bubble(54, 6, 40, 32, 'left', true)) + E('😌', 34, 64, 48) + E('✅', 74, 22, 22);
  sc['understand'] = S(glow(60, 22, 20)) + E('🤓', 44, 64, 50) + E('💡', 62, 22, 30);
  // Bài 21: trường lớp
  sc['classroom'] = S(board(14, 8, 72, 34, 'A B C', 14), `<rect x="12" y="62" width="30" height="5" rx="1" fill="#b45309"/><rect x="58" y="62" width="30" height="5" rx="1" fill="#b45309"/><rect x="14" y="67" width="2.6" height="20" fill="#78350f"/><rect x="38" y="67" width="2.6" height="20" fill="#78350f"/><rect x="60" y="67" width="2.6" height="20" fill="#78350f"/><rect x="84" y="67" width="2.6" height="20" fill="#78350f"/>`) + E('👦', 27, 54, 18) + E('👧', 73, 54, 18);
  sc['homework'] = E('🏠', 26, 30, 36) + E('📝', 58, 62, 52) + E('✏️', 86, 40, 22);
  sc['lesson'] = S(board(16, 6, 68, 32, 'Bài 1', 14)) + E('📖', 50, 70, 52);
  sc['test'] = S(`<g transform="rotate(-6 46 52)">${card(16, 10, 60, 80, '#fff', 4)}${[0, 1, 2, 3].map((i) => `<rect x="22" y="${26 + i * 15}" width="8" height="8" rx="1.5" fill="none" stroke="#94a3b8" stroke-width="1.4"/><path d="M23 ${30 + i * 15} l2.6 3 l5 -7" fill="none" stroke="#16a34a" stroke-width="2"/><rect x="34" y="${28.5 + i * 15}" width="${32 - (i % 2) * 8}" height="3" rx="1.5" fill="#cbd5e1"/>`).join('')}</g>`,
    `<circle cx="76" cy="22" r="14" fill="#fff" stroke="#dc2626" stroke-width="2.6"/>`, T(76, 22.5, '10', 14, '#dc2626')) + E('✏️', 78, 76, 26);
  sc['learn'] = E('🧑‍🎓', 38, 58, 60) + E('📚', 76, 70, 32) + E('✨', 76, 28, 22);
  sc['teach'] = S(board(30, 8, 62, 34, 'A B C', 13)) + E('👨‍🏫', 30, 62, 58);
  sc['english'] = S(bubble(44, 6, 50, 34, 'left'), T(69, 23, 'ABC', 15, '#2563eb')) + E('🇬🇧', 32, 66, 52);
  // Bài 22: đồ ăn
  sc['vegetable'] = S(shadow(50, 84, 40, 4)) + E('🥬', 26, 58, 40) + E('🥕', 54, 62, 40) + E('🥦', 78, 56, 36);
  sc['fruit'] = S(shadow(50, 84, 40, 4)) + E('🍎', 26, 62, 34) + E('🍌', 54, 54, 40) + E('🍇', 80, 62, 32);
  sc['sugar'] = S(cubes()) + E('🥄', 82, 30, 26);
  // Bài 23: tính từ
  sc['tall'] = compare(true, '🧍', '🧍'); sc['short'] = compare(false, '🧍', '🧍');
  sc['young'] = S(shadow(50, 90, 40, 4), glow(32, 58, 30)) + E(V('🧑'), 32, 58, 52) + E(V('👴'), 74, 62, 44, DIM);
  sc['beautiful'] = S(glow(50, 52, 40, '#fbcfe8')) + E('💐', 50, 56, 66) + E('✨', 82, 22, 22) + E('✨', 18, 30, 16);
  sc['kind'] = E('😇', 40, 44, 52) + E('💝', 74, 70, 34);
  sc['long'] = S(pencil(8, 82, 40, 10, false), arrow(50, 60, 90, 60, '#f43f5e', 2.6), arrow(50, 60, 10, 60, '#f43f5e', 2.6), pencil(30, 52, 80, 8, true));
  sc['smart'] = E('🤓', 42, 58, 56) + E('🧠', 78, 26, 30) + E('✨', 22, 22, 18);
  sc['thin'] = S(shadow(50, 92, 40, 4), glow(32, 52, 28)) + E('🧍', 32, 50, 82, 'transform:scaleX(.55);') + E('🧍', 72, 50, 82, DIM + 'transform:scaleX(1.25);');
  // Bài 24: động từ
  sc['watch'] = E('📺', 58, 44, 56) + E('👀', 20, 28, 24) + E('🍿', 20, 72, 28);
  sc['listen'] = E('🎧', 44, 54, 60) + E('🎵', 80, 26, 22) + E('🎶', 84, 60, 20);
  sc['speak'] = S(bubble(48, 8, 46, 30, 'left'), `<circle cx="61" cy="23" r="3" fill="#94a3b8"/><circle cx="71" cy="23" r="3" fill="#94a3b8"/><circle cx="81" cy="23" r="3" fill="#94a3b8"/>`) + E('😃', 34, 64, 50);
  sc['clean'] = E('🧹', 42, 52, 66) + E('✨', 78, 30, 24) + E('✨', 72, 74, 18);
  sc['wash'] = E('🙌', 44, 60, 52) + E('🫧', 74, 28, 28) + E('🧼', 78, 76, 24) + E('🫧', 22, 26, 18);
  sc['open'] = S(door(true)); sc['close'] = S(door(false));
  sc['help'] = S(shadow(50, 90, 40, 4)) + E(V('👵'), 32, 60, 46) + E(V('🧑'), 68, 56, 52) + E('❤️', 50, 20, 18);
  sc['wait'] = S(shadow(36, 92, 20, 3), clock(72, 32, 16, 3, 0, { rim: '#8b5cf6' })) + E('🧍', 34, 56, 70) + E('⏳', 74, 72, 24);
  sc['call'] = S(`<path d="M70 32 q8 10 0 20 M76 26 q13 16 0 32 M82 20 q18 22 0 44" fill="none" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>`) + E('📱', 42, 50, 62);
  // Bài 25: thời gian
  sc['hour'] = S(clock(50, 46, 32, 3, 0, { rim: '#3b82f6', arc: `<path d="M50 9 A37 37 0 1 1 46 9.2" fill="none" stroke="#22c55e" stroke-width="3.4" stroke-linecap="round"/>` }), T(50, 90, '1 giờ', 12, '#2563eb', { stroke: '#fff', sw: 3 }));
  sc['minute'] = S(clock(50, 46, 32, 3, 0, { rim: '#f59e0b', arc: `<path d="M50 46 L50 18 A28 28 0 0 1 52.9 18.15 Z" fill="#f43f5e" opacity=".85"/>` }), T(50, 90, '1 phút', 12, '#d97706', { stroke: '#fff', sw: 3 }));
  sc['month'] = S(cal(8, 10, 84, 82, { head: 'THÁNG 5', color: '#10b981', hh: 20, headSize: 10 }), [...Array(31)].map((_, i) => { const c = i % 7, r = Math.floor(i / 7); return `<rect x="${12.5 + c * 11}" y="${34 + r * 11}" width="9.4" height="9.4" rx="1.6" fill="#ecfdf5"/>` + T(17.2 + c * 11, 39 + r * 11, String(i + 1), 4.2, '#047857', { w: 800 }); }).join(''));
  sc['party'] = E('🥳', 50, 58, 54) + E('🎉', 20, 26, 28) + E('🎈', 82, 28, 30) + E('🎊', 82, 80, 20);
  sc['holiday'] = E('🏝️', 46, 58, 72) + E('😎', 80, 22, 26);
  sc['weekend'] = S(cal(10, 18, 80, 62, { color: '#f97316', hh: 16 }), week(14, 46, 72, [5, 6], '#f97316', 14)) + E('😎', 74, 18, 20) + E('🎈', 22, 16, 18);
  sc['last'] = S(card(10, 16, 80, 26, '#fff', 4), week(13, 23, 74, [0, 1, 2, 3, 4, 5, 6], '#8b5cf6', 12), `<g opacity=".45">${card(10, 58, 80, 26, '#fff', 4)}${week(13, 65, 74, [], '#8b5cf6', 12)}</g>`, arrow(94, 70, 94, 30, '#f43f5e', 3, 8)) + E('📍', 8, 64, 14);
  sc['ago'] = S(clock(46, 52, 30, 10, 0, { rim: '#64748b', arc: `<path d="M84 52 A38 38 0 0 0 46 14" fill="none" stroke="#f43f5e" stroke-width="3.4" stroke-linecap="round"/><path d="M46 8 L38 14 L47 20 Z" fill="#f43f5e"/>` })) + E('⏪', 84, 84, 18);
  sc['busy'] = E('😵‍💫', 48, 56, 48) + E('📞', 16, 22, 22) + E('📧', 82, 18, 22) + E('📋', 84, 72, 24) + E('⏰', 16, 78, 22);
  return sc;
}

// Khóa tệp ảnh của một từ: "thank you" -> "thank-you"
export const artSlug = (en) => en.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
