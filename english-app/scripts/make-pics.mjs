// Tạo bộ ảnh 3D cho app từ Fluent Emoji (Microsoft, giấy phép MIT), bản WebP của gói npm @lobehub/fluent-emoji-3d.
// Chỉ lấy đúng những hình app đang dùng (quét các tệp trong www/js), chép vào www/img/pic/<mã>.webp
// và ghi danh sách vào www/js/content/pics.js. Emoji không có ảnh thì app vẫn hiện emoji chữ như cũ.
// Cách chạy (chỉ cần chạy lại khi thêm từ có emoji mới):
//   npm pack @lobehub/fluent-emoji-3d@1.1.0 && tar -xzf lobehub-fluent-emoji-3d-1.1.0.tgz -C /tmp/f3d
//   node scripts/make-pics.mjs /tmp/f3d/package/assets
import { readFileSync, writeFileSync, readdirSync, mkdirSync, copyFileSync, rmSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = process.argv[2];
if (!src) { console.error('Cần đường dẫn tới thư mục assets của @lobehub/fluent-emoji-3d'); process.exit(1); }
const www = join(dirname(fileURLToPath(import.meta.url)), '..', 'www');
const out = join(www, 'img', 'pic');
// Mã của một emoji: các mã Unicode dạng hex nối bằng "-", bỏ ký tự biến thể FE0F
const picKey = (e) => [...e].map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== 'fe0f').join('-');

const used = new Set();
const scan = (dir) => readdirSync(dir).forEach((f) => {
  const p = join(dir, f);
  if (statSync(p).isDirectory()) return scan(p);
  if (f.endsWith('.js') && f !== 'pics.js') for (const m of readFileSync(p, 'utf8').matchAll(/\p{RGI_Emoji}/gv)) used.add(m[0]);
});
scan(join(www, 'js'));

const assets = new Map(readdirSync(src).filter((f) => f.endsWith('.webp')).map((f) => [f.replace('.webp', '').split('-').filter((h) => h !== 'fe0f').join('-'), f]));
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const have = [], missing = [];
let bytes = 0;
for (const e of used) {
  const k = picKey(e);
  const f = assets.get(k);
  if (!f) { missing.push(e); continue; }
  copyFileSync(join(src, f), join(out, k + '.webp'));
  bytes += statSync(join(out, k + '.webp')).size;
  have.push(k);
}
have.sort();
writeFileSync(join(www, 'js', 'content', 'pics.js'),
  '// Tạo tự động bởi scripts/make-pics.mjs — các emoji đã có ảnh 3D trong www/img/pic (Fluent Emoji, Microsoft, MIT)\n' +
  'window.PICS = new Set(' + JSON.stringify(have) + ');\n');
writeFileSync(join(out, 'LICENSE.txt'), `Ảnh trong thư mục này là Fluent Emoji 3D của Microsoft (https://github.com/microsoft/fluentui-emoji),
bản WebP từ gói @lobehub/fluent-emoji-3d. Giấy phép MIT:

MIT License

Copyright (c) Microsoft Corporation.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`);
console.log(`Đã có ảnh: ${have.length}/${used.size} emoji, tổng ${(bytes / 1024).toFixed(0)} KB`);
if (missing.length) console.log('Chưa có ảnh (dùng emoji chữ): ' + missing.join(' '));
