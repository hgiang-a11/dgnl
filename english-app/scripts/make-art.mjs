// Vẽ ảnh minh họa phẳng 2D (tự vẽ bằng SVG, cảnh trong scripts/flat/) cho từng từ ra www/img/art/<từ>.webp
// và tạo www/js/content/art.js (danh sách từ đã có ảnh). Từ chưa có cảnh vẫn dùng được: app tạm hiện emoji.
// Cách dùng (chỉ cần chạy khi thêm hoặc sửa cảnh, kết quả đã được lưu sẵn trong mã nguồn):
//   node scripts/make-art.mjs                      vẽ những từ có cảnh mà chưa có ảnh (ảnh cũ giữ nguyên)
//   node scripts/make-art.mjs --only lion,tiger    vẽ lại đúng các từ này
//   node scripts/make-art.mjs --file a2a,b1b       vẽ lại mọi cảnh trong các file này của scripts/flat
//   node scripts/make-art.mjs --all                vẽ lại tất cả
//   thêm --sheet bang-xem-truoc.png                xuất bảng xem trước các ảnh vừa vẽ
// Cần Playwright (trình duyệt Chromium) trên máy.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { makeScenes, artSlug } from './flat/index.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] || '' : ''; };
const sheet = arg('--sheet'), only = arg('--only').split(',').filter(Boolean), files = arg('--file').split(',').filter(Boolean);
const scenes = makeScenes();

// Mọi từ của bài học (kho từ không làm ảnh)
const words = new Set();
for (const f of ['a0', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2']) {
  const p = path.join(ROOT, 'www/js/content', f + '.js');
  if (fs.existsSync(p)) for (const m of fs.readFileSync(p, 'utf8').matchAll(/\bW\((['"])(.+?)\1,/g)) words.add(artSlug(m[2].replace(/\\/g, '')));
}
const unknown = Object.keys(scenes).filter((k) => !words.has(k));
if (unknown.length) { console.error('Cảnh không khớp từ nào: ' + unknown.join(', ')); process.exit(1); }
const missing = [...words].filter((k) => !scenes[k]);

const out = path.join(ROOT, 'www/img/art');
fs.mkdirSync(out, { recursive: true });
const file = (k) => path.join(out, k + '.webp');
const part = files.length ? new Set(Object.keys(makeScenes(files))) : null;
const bad = only.filter((k) => !scenes[k]);
if (bad.length) { console.error('Không có cảnh: ' + bad.join(', ')); process.exit(1); }
const todo = Object.keys(scenes).filter((k) => (process.argv.includes('--all') ? true : only.length ? only.includes(k) : part ? part.has(k) : !fs.existsSync(file(k))));

const fontCss = fs.readFileSync(path.join(ROOT, 'www/css/app.css'), 'utf8').split('\n').filter((l) => l.startsWith('@font-face'))
  .map((l) => l.replace(/url\(\.\.\/fonts\//g, 'url(' + pathToFileURL(path.join(ROOT, 'www/fonts')).href + '/')).join('\n');
const SIZE = 384;
const html = `<!doctype html><meta charset="utf-8"><style>${fontCss}
  body{margin:0;background:transparent} #st{position:relative;width:${SIZE}px;height:${SIZE}px;overflow:hidden}
  #st>svg{position:absolute;left:0;top:0;width:100%;height:100%}</style><div id="st"></div>`;
const tmp = path.join(fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'art-')), 'stage.html');
fs.writeFileSync(tmp, html);

const browser = await chromium.launch();
let next = 0;
const draw = async () => { // nhiều trang vẽ cùng lúc cho nhanh
  const page = await browser.newPage({ viewport: { width: SIZE, height: SIZE }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(tmp).href);
  while (next < todo.length) {
    const slug = todo[next++];
    await page.evaluate(async (b) => {
      const st = document.getElementById('st'); st.innerHTML = b;
      await document.fonts.load('900 20px Nunito', 'ABCĐẬTHỨ0123456789');
      await document.fonts.ready;
    }, scenes[slug]);
    const png = await page.locator('#st').screenshot({ omitBackground: true });
    const webp = await page.evaluate(async (b64) => {
      const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0);
      return c.toDataURL('image/webp', 0.86).split(',')[1];
    }, png.toString('base64'));
    fs.writeFileSync(file(slug), Buffer.from(webp, 'base64'));
  }
  await page.close();
};
await Promise.all([1, 2, 3, 4].map(draw));

if (sheet && todo.length) { // bảng xem trước trên nền tối và nền sáng như trong app
  const cells = todo.map((s) => { const u = pathToFileURL(file(s)).href; return `<figure><div class="d"><img src="${u}"></div><div class="l"><img src="${u}"></div><figcaption>${s}</figcaption></figure>`; }).join('');
  const sp = await browser.newPage({ viewport: { width: 1500, height: 800 } });
  const sheetHtml = path.join(path.dirname(tmp), 'sheet.html');
  fs.writeFileSync(sheetHtml, `<!doctype html><meta charset="utf-8"><style>body{margin:8px;font:12px sans-serif;display:flex;flex-wrap:wrap;gap:6px;background:#888}figure{margin:0;width:180px}figure>div{display:inline-grid;place-items:center;width:88px;height:88px;border-radius:10px}.d{background:#121a2c}.l{background:#f3e2b6}img{width:80px;height:80px}figcaption{text-align:center}</style>${cells}`);
  await sp.goto(pathToFileURL(sheetHtml).href);
  await sp.screenshot({ path: sheet, fullPage: true });
}
await browser.close();

const done = Object.keys(scenes).filter((k) => fs.existsSync(file(k)));
const stray = fs.readdirSync(out).filter((f) => !done.includes(f.replace('.webp', '')));
if (stray.length) console.warn('Ảnh không có cảnh tương ứng (nên xóa): ' + stray.join(', '));
fs.writeFileSync(path.join(ROOT, 'www/js/content/art.js'),
  '// Tạo tự động bởi scripts/make-art.mjs — các từ có ảnh minh họa riêng trong www/img/art\nwindow.ART = new Set(' + JSON.stringify(done) + ');\n');
const kb = (l) => Math.round(l.reduce((t, k) => t + fs.statSync(file(k)).size, 0) / 1024);
console.log(`Vừa vẽ ${todo.length} ảnh (${kb(todo)} KB). Tất cả: ${done.length}/${words.size} từ có ảnh, tổng ${kb(done)} KB`);
if (missing.length) console.log(`Còn ${missing.length} từ chưa có ảnh (app tạm hiện emoji): ${missing.join(', ')}`);
