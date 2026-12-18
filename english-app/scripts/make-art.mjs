// Vẽ ảnh minh họa phẳng 2D (tự vẽ bằng SVG, cảnh trong scripts/flat/) cho từng từ ra www/img/art/<từ>.webp
// và tạo www/js/content/art.js (danh sách từ đã có ảnh).
// Cách dùng (chỉ cần chạy khi sửa cảnh, kết quả đã được lưu sẵn trong mã nguồn):
//   node scripts/make-art.mjs [--sheet bang-xem-truoc.png]
// Cần Playwright (trình duyệt Chromium) trên máy.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { makeScenes, artSlug } from './flat/index.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const sheetAt = process.argv.indexOf('--sheet');
const sheet = sheetAt > 0 ? process.argv[sheetAt + 1] : '';
const scenes = makeScenes();

// Mỗi từ trong khóa học phải có đúng một cảnh
const words = new Set();
for (const f of ['a0.js', 'a1.js']) for (const m of fs.readFileSync(path.join(ROOT, 'www/js/content', f), 'utf8').matchAll(/W\((['"])(.+?)\1/g)) words.add(artSlug(m[2]));
const unknown = Object.keys(scenes).filter((k) => !words.has(k));
if (unknown.length) { console.error('Cảnh không khớp từ nào: ' + unknown.join(', ')); process.exit(1); }
const missing = [...words].filter((k) => !scenes[k]);
if (missing.length) { console.error('Từ chưa có cảnh: ' + missing.join(', ')); process.exit(1); }

const fontCss = fs.readFileSync(path.join(ROOT, 'www/css/app.css'), 'utf8').split('\n').filter((l) => l.startsWith('@font-face'))
  .map((l) => l.replace(/url\(\.\.\/fonts\//g, 'url(' + pathToFileURL(path.join(ROOT, 'www/fonts')).href + '/')).join('\n');
const SIZE = 384;
const html = `<!doctype html><meta charset="utf-8"><style>${fontCss}
  body{margin:0;background:transparent} #st{position:relative;width:${SIZE}px;height:${SIZE}px;overflow:hidden}
  #st>svg{position:absolute;left:0;top:0;width:100%;height:100%}</style><div id="st"></div>`;
const tmp = path.join(fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'art-')), 'stage.html');
fs.writeFileSync(tmp, html);

const out = path.join(ROOT, 'www/img/art');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: SIZE, height: SIZE }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(tmp).href);
let total = 0;
const done = [];
for (const [slug, body] of Object.entries(scenes)) {
  await page.evaluate(async (b) => {
    const st = document.getElementById('st'); st.innerHTML = b;
    await document.fonts.load('900 20px Nunito', 'ABCĐẬTHỨ0123456789');
    await document.fonts.ready;
  }, body);
  const png = await page.locator('#st').screenshot({ omitBackground: true });
  const webp = await page.evaluate(async (b64) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0);
    return c.toDataURL('image/webp', 0.86).split(',')[1];
  }, png.toString('base64'));
  const buf = Buffer.from(webp, 'base64');
  fs.writeFileSync(path.join(out, slug + '.webp'), buf);
  total += buf.length; done.push(slug);
}

if (sheet) { // bảng xem trước trên nền tối và nền sáng như trong app
  const cells = done.map((s) => `<figure><div class="d"><img src="${pathToFileURL(path.join(out, s + '.webp')).href}"></div><div class="l"><img src="${pathToFileURL(path.join(out, s + '.webp')).href}"></div><figcaption>${s}</figcaption></figure>`).join('');
  const sp = await browser.newPage({ viewport: { width: 1500, height: 800 } });
  const sheetHtml = path.join(path.dirname(tmp), 'sheet.html');
  fs.writeFileSync(sheetHtml, `<!doctype html><meta charset="utf-8"><style>body{margin:8px;font:12px sans-serif;display:flex;flex-wrap:wrap;gap:6px;background:#888}figure{margin:0;width:180px}figure>div{display:inline-grid;place-items:center;width:88px;height:88px;border-radius:10px}.d{background:#121a2c}.l{background:#f3e2b6}img{width:80px;height:80px}figcaption{text-align:center}</style>${cells}`);
  await sp.goto(pathToFileURL(sheetHtml).href);
  await sp.screenshot({ path: sheet, fullPage: true });
}
await browser.close();
fs.writeFileSync(path.join(ROOT, 'www/js/content/art.js'),
  '// Tạo tự động bởi scripts/make-art.mjs — các từ có ảnh minh họa riêng trong www/img/art\nwindow.ART = new Set(' + JSON.stringify(done) + ');\n');
console.log(`Đã vẽ ${done.length} ảnh minh họa, tổng ${Math.round(total / 1024)} KB`);
