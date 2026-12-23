// Danh sách file nội dung (www/js/content) theo đúng thứ tự nạp trong www/index.html, dùng chung cho các bộ kiểm tra.
// Mặc định bỏ các file vụ án (cases-*). Muốn lấy cả vụ án: contentFiles(true).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const WWW = join(dirname(fileURLToPath(import.meta.url)), '..', 'www');
const html = readFileSync(join(WWW, 'index.html'), 'utf8');
export const contentFiles = (cases) => [...html.matchAll(/<script src="js\/(content\/[\w-]+\.js)"><\/script>/g)].map((m) => m[1]).filter((f) => cases || !/cases-/.test(f));
