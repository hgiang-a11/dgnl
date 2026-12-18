// Gom cảnh của cả 25 bài: { slug: '<svg…>' }
import s01 from './s01.mjs';
import s06 from './s06.mjs';
import s11 from './s11.mjs';
import s16 from './s16.mjs';
import s21 from './s21.mjs';

export const artSlug = (en) => en.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
export function makeScenes() {
  const all = {};
  for (const part of [s01, s06, s11, s16, s21]) {
    for (const [k, v] of Object.entries(part())) {
      if (all[k]) throw new Error('Cảnh bị trùng: ' + k);
      all[k] = v;
    }
  }
  return all;
}
