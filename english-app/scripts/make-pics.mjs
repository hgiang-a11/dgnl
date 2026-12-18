// Vẽ biểu tượng giao diện phẳng 2D (scripts/flat/icons.mjs) ra www/img/pic/<mã>.webp và ghi danh sách vào www/js/content/pics.js.
// Quét các tệp www/js để lấy mọi emoji app đang dùng (trừ emoji của từ vựng — từ đã có ảnh riêng trong www/img/art).
// Emoji nào chưa có hình vẽ thì báo lỗi để vẽ thêm.
// Cách chạy (cần Playwright):  node scripts/make-pics.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ICONS } from './flat/icons.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const www = path.join(ROOT, 'www');
const out = path.join(www, 'img', 'pic');
const picKey = (e) => [...e].map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== 'fe0f').join('-');

const used = new Set();
const scan = (dir) => fs.readdirSync(dir).forEach((f) => {
  const p = path.join(dir, f);
  if (fs.statSync(p).isDirectory()) return scan(p);
  if (!f.endsWith('.js') || f === 'pics.js' || f === 'art.js') return;
  // bỏ emoji ở trường thứ 4 của từ vựng W('en', 'vi', 'ipa', 'emoji', …)
  const src = fs.readFileSync(p, 'utf8').replace(/W\((['"]).+?\1,\s*'[^']*',\s*'[^']*',\s*'[^']+'/g, '');
  for (const m of src.matchAll(/\p{RGI_Emoji}|↔/gv)) used.add(m[0]);
});
scan(path.join(www, 'js'));
const byKey = new Map(Object.entries(ICONS).map(([e, s]) => [picKey(e), s]));
const missing = [...used].filter((e) => !byKey.has(picKey(e)));
if (missing.length) { console.error('Chưa có hình vẽ cho: ' + missing.join(' ')); process.exit(1); }

const keys = [...new Set([...used].map(picKey))];
const fontCss = fs.readFileSync(path.join(www, 'css/app.css'), 'utf8').split('\n').filter((l) => l.startsWith('@font-face'))
  .map((l) => l.replace(/url\(\.\.\/fonts\//g, 'url(' + pathToFileURL(path.join(www, 'fonts')).href + '/')).join('\n');
const SIZE = 160;
const tmp = path.join(fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'pic-')), 'stage.html');
fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${fontCss} body{margin:0;background:transparent} #st{width:${SIZE}px;height:${SIZE}px} #st>svg{width:100%;height:100%;display:block}</style><div id="st"></div>`);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: SIZE, height: SIZE } });
await page.goto(pathToFileURL(tmp).href);
let bytes = 0;
for (const k of keys) {
  await page.evaluate(async (b) => { document.getElementById('st').innerHTML = b; await document.fonts.load('900 20px Nunito', 'abc0123456789?'); await document.fonts.ready; }, byKey.get(k));
  const png = await page.locator('#st').screenshot({ omitBackground: true });
  const webp = await page.evaluate(async (b64) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0);
    return c.toDataURL('image/webp', 0.88).split(',')[1];
  }, png.toString('base64'));
  const buf = Buffer.from(webp, 'base64');
  fs.writeFileSync(path.join(out, k + '.webp'), buf);
  bytes += buf.length;
}
await browser.close();
fs.writeFileSync(path.join(www, 'js/content/pics.js'),
  '// Tạo tự động bởi scripts/make-pics.mjs — biểu tượng giao diện vẽ phẳng 2D trong www/img/pic (scripts/flat/icons.mjs)\nwindow.PICS = new Set(' + JSON.stringify(keys.sort()) + ');\n');
console.log(`Đã vẽ ${keys.length} biểu tượng, tổng ${Math.round(bytes / 1024)} KB`);
