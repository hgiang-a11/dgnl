// Gom cảnh của cả 165 bài: { slug: '<svg…>' }. Bài 1–25: s01…s21 · A2: a2a…a2c · B1: b1a…b1c · B2: b2a…b2c · C1: c1a, c1b · C2: c2a, c2b
import fs from 'node:fs';

export const artSlug = (en) => en.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
const here = new URL('./', import.meta.url);
const FILES = fs.readdirSync(here).filter((f) => /^(s|a2|b1|b2|c1|c2)\w*\.mjs$/.test(f)).map((f) => f.replace('.mjs', '')).sort((a, b) => (a[0] === 's' ? 0 : 1) - (b[0] === 's' ? 0 : 1) || (a < b ? -1 : 1));
const MODS = await Promise.all(FILES.map((f) => import(new URL(f + '.mjs', here).href)));

// parts: chỉ lấy cảnh của một số file (vd ['a2a']), bỏ trống = tất cả
export function makeScenes(parts) {
  const all = {};
  MODS.forEach((m, i) => {
    if (parts && !parts.includes(FILES[i])) return;
    for (const [k, v] of Object.entries(m.default())) {
      if (all[k]) throw new Error('Cảnh bị trùng: ' + k + ' (' + FILES[i] + ')');
      if (/undefined|NaN/.test(v)) throw new Error('Cảnh có số lỗi: ' + k + ' (' + FILES[i] + ')');
      all[k] = v;
    }
  });
  return all;
}
