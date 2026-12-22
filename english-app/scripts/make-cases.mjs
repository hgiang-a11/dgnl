// Vẽ bìa và chân dung nhân vật của các vụ án (tab Truyện) ra www/img/case/<mã>.webp.
// Cảnh vẽ bằng SVG trong scripts/flat/case-covers.mjs (bìa 320×200) và scripts/flat/case-faces.mjs (chân dung 200×200).
// Cách dùng (chỉ chạy khi sửa hình, kết quả đã lưu sẵn trong mã nguồn): node scripts/make-cases.mjs [--sheet thu-muc-xem-truoc]
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';
import { COVERS } from './flat/case-covers.mjs';
import { FACES } from './flat/case-faces.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const sheetAt = process.argv.indexOf('--sheet');
const sheet = sheetAt > 0 ? process.argv[sheetAt + 1] : '';

// Mỗi vụ án, mỗi nhân vật phải có đúng một hình
const window = {};
const ctx = vm.createContext({ window });
for (const l of ['a0', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'www/js/content/cases-' + l + '.js'), 'utf8'), ctx);
const cases = window.COURSE_DATA.cases;
const want = { cover: cases.map((c) => c.icon.slice(5)), face: cases.flatMap((c) => c.people.map((p) => p.icon.slice(5))) };
const bad = [...want.cover.filter((k) => !COVERS[k]), ...want.face.filter((k) => !FACES[k])].map((k) => 'thiếu hình ' + k)
  .concat(Object.keys(COVERS).filter((k) => !want.cover.includes(k)), Object.keys(FACES).filter((k) => !want.face.includes(k)));
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }

const fontCss = fs.readFileSync(path.join(ROOT, 'www/css/app.css'), 'utf8').split('\n').filter((l) => l.startsWith('@font-face'))
  .map((l) => l.replace(/url\(\.\.\/fonts\//g, 'url(' + pathToFileURL(path.join(ROOT, 'www/fonts')).href + '/')).join('\n');
const tmp = path.join(fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'cases-')), 'stage.html');
fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${fontCss} body{margin:0} #st{position:relative;overflow:hidden} #st>svg{position:absolute;left:0;top:0;width:100%;height:100%}</style><div id="st"></div>`);
const out = path.join(ROOT, 'www/img/case');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 700, height: 500 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(tmp).href);
let total = 0;
async function draw(name, body, w, h) {
  await page.evaluate(async ([b, W, H]) => {
    const st = document.getElementById('st'); st.style.width = W + 'px'; st.style.height = H + 'px'; st.innerHTML = b;
    await document.fonts.load('900 20px Nunito', 'ABCĐẬTHỨ0123456789'); await document.fonts.ready;
  }, [body, w, h]);
  const png = await page.locator('#st').screenshot();
  const webp = await page.evaluate(async (b64) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0);
    return c.toDataURL('image/webp', 0.86).split(',')[1];
  }, png.toString('base64'));
  const buf = Buffer.from(webp, 'base64');
  fs.writeFileSync(path.join(out, name + '.webp'), buf);
  total += buf.length;
}
for (const k of want.cover) await draw(k, COVERS[k], 576, 360);
for (const k of want.face) await draw(k, FACES[k], 240, 240);

if (sheet) { // bảng xem trước để kiểm tra bằng mắt
  const cell = (k, w, h) => `<figure style="width:${w}px"><img src="${pathToFileURL(path.join(out, k + '.webp')).href}" style="width:${w}px;height:${h}px;border-radius:14px"><figcaption>${k}</figcaption></figure>`;
  const sp = await browser.newPage({ viewport: { width: 1290, height: 800 } });
  for (const [file, body] of [['bia.png', want.cover.map((k) => cell(k, 310, 194)).join('')], ['mat.png', want.face.map((k) => cell(k, 134, 134)).join('')]]) {
    const f = path.join(path.dirname(tmp), 'sheet.html');
    fs.writeFileSync(f, `<!doctype html><meta charset="utf-8"><style>body{margin:8px;font:12px sans-serif;display:flex;flex-wrap:wrap;gap:8px;background:#14141f;color:#fff}figure{margin:0}figcaption{text-align:center}</style>${body}`);
    await sp.goto(pathToFileURL(f).href);
    await sp.screenshot({ path: path.join(sheet, file), fullPage: true });
  }
}
await browser.close();
console.log(`Đã vẽ ${want.cover.length} bìa và ${want.face.length} chân dung, tổng ${Math.round(total / 1024)} KB`);
