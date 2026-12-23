/*
 * LÕI ỨNG DỤNG
 * - Tiện ích giao diện (el, $, ...), xử lý chữ (bỏ dấu, so khớp gần đúng)
 * - Lưu tiến độ trên máy (không cần tài khoản), 5 mức ghi nhớ, mở bài theo ngày
 * - Đọc thành tiếng (giọng máy) và nhận diện giọng nói (Vosk, mã nguồn mở, chạy không cần mạng)
 * - Âm thanh hiệu ứng, rung, pháo giấy, nút Back của Android, nhắc học hằng ngày
 */
(function () {
  'use strict';
  const C = window.COURSE;
  const DAY = 86400000;
  const KEY = 'hoc-tieng-anh-v1';
  // Số ngày chờ trước lần ôn sau, theo mức vừa đạt
  const GAP = { 1: 0, 2: 0, 3: 1, 4: 3, 5: 14 };
  const LEVELS = [null,
    { name: 'Từ mới', short: 'Mới', color: '#8b8ba7' },
    { name: 'Đã học', short: 'Học', color: '#3d8bff' },
    { name: 'Đã ôn', short: 'Ôn', color: '#2dd4bf' },
    { name: 'Đã thuộc', short: 'Thuộc', color: '#ffc940' },
    { name: 'Thông thạo', short: 'Thạo', color: '#34d17a' }];
  // LÊN CẤP THEO 3 KỸ NĂNG: Từ và nghĩa (m) · Nghe (l) · Nói (s). Độ khó: 1 Dễ · 2 Trung bình · 3 Khó.
  // Một "vòng" xong khi cả 3 kỹ năng đều đã làm đúng; vòng tính theo độ khó THẤP NHẤT trong 3 kỹ năng (D).
  // Xong vòng: cấp mới = min(TRẦN[D], max(cấp + 1, NHẢY[D])) – mỗi vòng lên 1 cấp, bị chặn ở các mốc, làm khó thì nhảy cấp.
  // Không bao giờ xuống cấp. Ngữ pháp dùng cùng quy tắc (ôn 1 lần đúng hết các câu của cấu trúc = xong 1 vòng).
  const SKILLS = ['m', 'l', 's'];
  const SKILL_NAMES = { m: 'Từ và nghĩa', l: 'Nghe', s: 'Nói' };
  const DIFF_NAMES = { 1: 'Dễ', 2: 'Trung bình', 3: 'Khó' };
  const JUMP = { 1: 2, 2: 4, 3: 5 }; // Dễ → ít nhất Đã học · Trung bình → ít nhất Đã thuộc · Khó → Thông thạo
  const CAP = { 1: 3, 2: 4, 3: 5 }; // Dễ: tối đa Đã ôn · Trung bình: tối đa Đã thuộc · Khó: tối đa Thông thạo
  const nextLevel = (level, d) => Math.max(level, Math.min(CAP[d], Math.max(level + 1, JUMP[d])));

  // ================= Tiện ích =================
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  function el(tag, props, ...kids) {
    const svg = tag.startsWith('svg:');
    const n = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') n.setAttribute('class', v);
      else if (k === 'html') n.innerHTML = v; // chỉ dùng cho biểu tượng SVG cố định trong mã
      else if (k === 'hidden') n.hidden = !!v;
      else if (k === 'style' && typeof v === 'object') Object.entries(v).forEach(([p, val]) => (p.startsWith('--') ? n.style.setProperty(p, val) : (n.style[p] = val)));
      else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else if (k === 'value' && !svg) n.value = v;
      else n.setAttribute(k, v === true ? '' : String(v));
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid === null || kid === undefined || kid === false) continue;
      if (kid instanceof Node) n.append(kid);
      else if (typeof kid === 'string' && !svg && EMO.test(kid)) n.append(...withPics(kid));
      else n.append(document.createTextNode(String(kid)));
    }
    return n;
  }
  // Ảnh 3D thay cho emoji (Fluent Emoji, đóng gói trong www/img/pic, xem scripts/make-pics.mjs).
  // Ảnh rộng 1em nên to đúng bằng cỡ chữ của khung chứa; emoji chưa có ảnh thì giữ nguyên chữ.
  // Chữ có emoji (vd. '📋 Chép mã', '🔥'): thay từng emoji bằng hình vẽ phẳng của app nếu có
  const EMO_G = /\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*|[\u{1F1E6}-\u{1F1FF}]{2}|↔/gu;
  const EMO = { test: (t) => { EMO_G.lastIndex = 0; return EMO_G.test(t); } };
  function withPics(text) {
    const outp = [];
    let last = 0;
    EMO_G.lastIndex = 0;
    for (const m of text.matchAll(EMO_G)) {
      if (m.index > last) outp.push(text.slice(last, m.index));
      outp.push(pic(m[0]));
      last = m.index + m[0].length;
    }
    if (last < text.length) outp.push(text.slice(last));
    return outp.map((x) => (typeof x === 'string' ? document.createTextNode(x) : x));
  }
  const picKey = (e) => [...String(e)].map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== 'fe0f').join('-');
  // lazy: ảnh chỉ tải khi sắp hiện trên màn hình (các thẻ bài học ở hai bên của Trang chủ)
  function pic(e, lazy) {
    if (!e) return '';
    // Ảnh minh họa riêng cho từ (vẽ sẵn trong www/img/art, xem scripts/make-art.mjs)
    if (String(e).startsWith('art:')) return el('img', { class: 'pic art', loading: lazy ? 'lazy' : 'eager', src: 'img/art/' + String(e).slice(4) + '.webp', alt: '', draggable: 'false', decoding: 'async' });
    // Bìa và chân dung nhân vật của các vụ án (www/img/case, xem scripts/make-cases.mjs)
    if (String(e).startsWith('case:')) return el('img', { class: 'pic case', src: 'img/case/' + String(e).slice(5) + '.webp', alt: '', draggable: 'false', decoding: 'async' });
    const k = picKey(e);
    if (!(window.PICS && window.PICS.has(k))) return e;
    return el('img', { class: 'pic', src: 'img/pic/' + k + '.webp', alt: e, draggable: 'false', decoding: 'async' });
  }
  const rnd = (n) => Math.floor(Math.random() * n);
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const pick = (a) => a[rnd(a.length)];
  const uniqBy = (a, f) => { const m = new Map(); a.forEach((x) => { const k = f(x); if (!m.has(k)) m.set(k, x); }); return [...m.values()]; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const norm = (s) => (s || '').toLowerCase().replace(/[’`]/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim();
  const fold = (s) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
  const tokens = (s) => (norm(s).match(/[a-z']+/g) || []).map((t) => t.replace(/^'+|'+$/g, '')).filter(Boolean);

  function lev(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }

  // ================= Chấm đọc từ và câu =================
  // MỌI QUY ĐỊNH CHẤM NẰM Ở ĐÂY: số kết quả của bộ nhận giọng được xét và ngưỡng đạt.
  // Ngưỡng đạt (speechPass) được dùng chung cho màu điểm, âm thanh, câu thông báo và kết quả của bài nói.
  const SPEECH = {
    ALTS: 5, // xét tối đa 5 kết quả của bộ nhận giọng (kết quả chính + dự phòng), lấy kết quả tốt nhất: ít bị "không nhận từ"
    SHORT: 5, // câu dưới 5 từ: phải đúng hết
    PASS_PCT: 80, // câu từ 5 từ trở lên: đúng ít nhất 80% số từ
    NAME_SLACK: 0.25, // riêng tên riêng (C.names): cho lệch tối đa 1/4 số chữ cái
  };
  // Từ đồng âm: mỗi nhóm được coi là một từ khi chấm. Thêm nhóm mới vào danh sách này.
  const HOMOPHONES = [
    ['two', 'too', 'to'], ['no', 'know'], ['see', 'sea', 'c'], ['four', 'for'], ['one', 'won'], ['eight', 'ate'],
    ['right', 'write'], ['hear', 'here'], ['there', 'their'], ['buy', 'by', 'bye'], ['son', 'sun'], ['wear', 'where'],
    ['hour', 'our'], ['meet', 'meat'], ['week', 'weak'], ['new', 'knew'], ['eye', 'i'], ['nose', 'knows'],
    ['which', 'witch'], ['wait', 'weight'], ['sell', 'cell'], ['be', 'bee', 'b'], ['blue', 'blew'], ['hi', 'high'],
    // Bộ nhận giọng hay viết từ ngắn thành chữ cái, hoặc theo cách viết Anh / Mỹ khác nhau
    ['tea', 'tee', 't'], ['you', 'u'], ['are', 'r'], ['why', 'y'], ['oh', 'o'], ['okay', 'ok'], ['mom', 'mum'],
    ['gray', 'grey'], ['color', 'colour'], ['favorite', 'favourite'],
  ];
  // Viết tắt → viết đầy đủ (I'm = I am). Sở hữu cách như "Lan's" không bị đổi.
  const CONTRACTIONS = {
    "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are',
    "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is', "what's": 'what is', "where's": 'where is',
    "who's": 'who is', "there's": 'there is', "here's": 'here is', "how's": 'how is', "when's": 'when is', "why's": 'why is',
    "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "don't": 'do not', "doesn't": 'does not',
    "didn't": 'did not', "can't": 'can not', cannot: 'can not', "couldn't": 'could not', "won't": 'will not', "wouldn't": 'would not',
    "shouldn't": 'should not', "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not', "mustn't": 'must not', "needn't": 'need not',
    "i'll": 'i will', "you'll": 'you will', "he'll": 'he will', "she'll": 'she will', "we'll": 'we will', "they'll": 'they will', "it'll": 'it will',
    "that'll": 'that will', "there'll": 'there will', "who'll": 'who will', "what'll": 'what will',
    "it'd": 'it would', "that'd": 'that would', "who'd": 'who would', "what're": 'what are', "where're": 'where are', "how're": 'how are', "there're": 'there are',
    "should've": 'should have', "could've": 'could have', "would've": 'would have', "might've": 'might have', "must've": 'must have', "who've": 'who have',
    "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
    "i'd": 'i would', "you'd": 'you would', "he'd": 'he would', "she'd": 'she would', "we'd": 'we would', "they'd": 'they would',
    "let's": 'let us',
  };
  // Viết thiếu dấu ' (im, dont, whats…). Bỏ những chữ trùng với từ khác: ill, well, were, wed, shell, hell, shed, id
  const NO_APOS = new Map(Object.keys(CONTRACTIONS).filter((k) => k.includes("'")).map((k) => [k.replace("'", ''), CONTRACTIONS[k]])
    .filter(([k]) => !/^(?:ill|well|were|wed|shell|hell|shed|hed|id)$/.test(k)));
  // It's = It is hoặc It has · I'd = I would hoặc I had: khi chấm đọc, nghe ra cách nào cũng đúng (viết là "is|has")
  const EITHER = { is: 'is|has', would: 'would|had' };
  const HOMO = new Map();
  HOMOPHONES.forEach((g) => g.forEach((w) => HOMO.set(w, g[0])));
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  // Chữ số → chữ viết số (5 → five, 25 → twenty five), dùng cho số đến 9999
  function numberWords(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '');
    if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + numberWords(n % 100) : '');
    if (n < 10000) return numberWords(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + numberWords(n % 1000) : '');
    return String(n);
  }
  // Chuẩn hóa một từ (đã viết thường) thành các từ để so: bỏ dấu câu, tách viết tắt, đổi số, gom từ đồng âm
  function canonWord(raw) {
    let w = String(raw).toLowerCase().replace(/[’‘`´]/g, "'").replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '').replace(/^'+|'+$/g, '');
    if (!w) return [];
    let m = w.match(/^(\d{1,2}):(\d{2})$/); // giờ: 7:00 → seven o'clock
    if (m) return canonWord(m[1]).concat(m[2] === '00' ? ['oclock'] : canonWord(String(Number(m[2]))));
    if (w === "o'clock" || w === 'oclock') return ['oclock'];
    const whole = CONTRACTIONS[w] || NO_APOS.get(w); // bộ nhận giọng có khi viết "dont", "its"
    if (whole) return whole.split(' ').map((x, i) => (i && EITHER[x] && /[sd]$/.test(w) ? EITHER[x] : HOMO.get(x) || x));
    if (/[^\p{L}\p{N}']/u.test(w)) return w.split(/[^\p{L}\p{N}']+/u).flatMap(canonWord); // twenty-five, T-shirt…
    if (/^\d+$/.test(w)) return numberWords(Number(w)).split(' ');
    return [HOMO.get(w) || w];
  }
  // Các từ hiển thị của câu cần đọc, mỗi từ kèm vị trí của nó trong danh sách từ đã chuẩn hóa (để tô màu)
  function speechUnits(text) {
    const units = [];
    let k = 0;
    String(text || '').split(/(\s+)/).forEach((tok) => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) { units.push({ raw: tok, idx: [] }); return; }
      const words = canonWord(tok);
      units.push({ raw: tok, words, idx: words.map(() => k++) });
    });
    return units;
  }
  // Toàn bộ câu máy nghe được → danh sách từ đã chuẩn hóa ("o clock" ghép lại thành một từ)
  const speechWords = (text) => String(text || '').toLowerCase().replace(/\bo\s+clock\b/g, "o'clock").split(/\s+/).flatMap(canonWord);
  const isName = (w) => (C.names || []).includes(w);
  // Từ phải khớp đúng (sau khi chuẩn hóa). Chỉ tên riêng mới được lệch tối đa 1/4 số chữ cái.
  const wordEq = (target, heard) => target === heard || (isName(target) && lev(target, heard) / Math.max(target.length, heard.length) <= SPEECH.NAME_SLACK)
    || ((target + heard).includes('|') && target.split('|').some((x) => heard.split('|').includes(x)));
  // Ngưỡng đạt (dùng chung mọi nơi): dưới 5 từ phải đúng hết, từ 5 từ trở lên đúng ít nhất 80%
  const speechPass = (correct, total) => total > 0 && (total < SPEECH.SHORT ? correct === total : (100 * correct) / total >= SPEECH.PASS_PCT);
  // Chấm một câu: so từng từ theo đúng thứ tự (dãy con chung dài nhất).
  // Trả về: hit = vị trí các từ đọc đúng (để tô xanh), correct/total, pct (% từ đúng), pass (đạt hay không)
  // Bộ nhận giọng hay tách từ ghép (goodbye → "good bye", grandmother → "grand mother"): ghép lại nếu câu cần đọc có từ đó
  const bare = (w) => String(w).toLowerCase().replace(/[^a-z']/g, '');
  function joinSplit(heard, want) {
    const set = new Set(want);
    const parts = String(heard || '').split(/\s+/).filter(Boolean);
    const out = [];
    for (let i = 0; i < parts.length; i++) {
      const x = bare(parts[i]), y = i + 1 < parts.length ? bare(parts[i + 1]) : '';
      if (x && y && set.has(x + y) && !set.has(x)) { out.push(x + y); i++; } else out.push(parts[i]);
    }
    return out.join(' ');
  }
  function speechScore(expected, heard) {
    const a = speechUnits(expected).flatMap((u) => u.words || []);
    const b = speechWords(joinSplit(heard, speechUnits(expected).map((u) => bare(u.raw)).filter(Boolean)));
    const n = a.length, m = b.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = wordEq(a[i], b[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const hit = new Set();
    for (let i = 0, j = 0; i < n && j < m;) {
      if (wordEq(a[i], b[j])) { hit.add(i); i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
    }
    const correct = hit.size;
    return { hit, correct, total: n, pct: n ? Math.round((100 * correct) / n) : 0, pass: speechPass(correct, n), heard: String(heard || '') };
  }
  // Chấm kết quả của bộ nhận giọng: chỉ xét SPEECH.ALTS kết quả đầu tiên, lấy kết quả tốt nhất trong số đó.
  // "heard" là đúng câu đã được chấm (để hiện "Máy nghe được").
  function scoreHeard(expected, alts) {
    const list = (alts || []).filter((x) => x && String(x).trim()).slice(0, SPEECH.ALTS);
    if (!list.length) return null;
    return list.map((h) => speechScore(expected, h)).reduce((x, y) => (y.correct > x.correct ? y : x));
  }

  // ================= Từ viết tắt trong câu: I am = I'm · what is = what's · I will = I'll · do not = don't =================
  // Câu gõ được so theo chữ cái, không xét dấu ' và khoảng trắng: "I'm sorry", "im sorry", "i m sorry" đều đúng với "I am sorry".
  const squash = (t) => norm(t).replace(/[' ]/g, '');
  // Quá khứ phân từ (V3): seen, been, worked… Sau have / has / had là V3 thì have là trợ động từ, viết tắt được: I've seen. Không phải: I've a dog
  const V3 = new Set(['got'].concat(Object.values((C.irregular || {}).verb || {}).map((f) => f[f.length - 1])));
  const SAME_V3 = new Set(Object.entries((C.irregular || {}).verb || {}).filter(([b, f]) => f[f.length - 1] === b).map(([b]) => b)); // cut, put, come: V3 giống động từ gốc
  const isV3 = (w) => V3.has(w) || (/..ed$/.test(w) && !/^(?:red|bed|shed|sled|need|seed|weed|speed|feed|greed|breed|hundred|naked|sacred|wicked|indeed)$/.test(w));
  const ADV = /^(?:never|always|already|just|also|ever|still|recently|finally)$/; // trạng từ hay đứng giữa have và V3
  const isPart = (w) => w === 'not' || ADV.test(w) || isV3(w);
  // Dạng đầy đủ của một từ viết tắt (chữ thường), nhìn hai từ đứng sau: it's been = it has · it's cold = it is · I'd seen, I'd better = I had · I'd like = I would
  function expand(w, c, d) {
    const f = CONTRACTIONS[w];
    if (!f) return null;
    const x = ADV.test(c) ? d : c;
    if (/'s$/.test(w) && / is$/.test(f) && (/^(?:been|got|had|gone|come|become|begun|happened|arrived|disappeared)$/.test(x) || (x !== c && V3.has(x)))) return f.replace(/is$/, 'has');
    if (/'d$/.test(w) && (x === 'better' || (isV3(x) && !SAME_V3.has(x)))) return f.replace(/would$/, 'had');
    return f;
  }
  // Viết đủ mọi từ viết tắt, giữ chữ hoa và dấu câu: "I'm fine. Don't run!" → "I am fine. Do not run!"
  const keepCase = (from, to) => (/^[A-Z]/.test(from) ? to[0].toUpperCase() + to.slice(1) : to);
  // loose: hiểu cả chữ viết thiếu dấu ' (dont → do not), chỉ dùng cho câu người học tự gõ
  const fullText = (t, loose) => String(t || '').replace(/[’`]/g, "'").replace(/[A-Za-z]+(?:'[A-Za-z]+)?/g, (w, at, all) =>
    fullForm(w, all.slice(at + w.length)) || (loose && NO_APOS.has(w.toLowerCase()) ? keepCase(w, NO_APOS.get(w.toLowerCase()).replace(/^i\b/, 'I')) : w));
  // Dạng đầy đủ của từ viết tắt w (after: phần câu đứng ngay sau nó). Không phải từ viết tắt: trả về null
  function fullForm(w, after) {
    const [, c, d] = String(after || '').toLowerCase().match(/^ +([a-z']+)(?: +([a-z']+))?/) || [];
    const f = expand(w.toLowerCase(), c || '', d || '');
    return f && keepCase(w, f.replace(/^i\b/, 'I'));
  }
  const NEG = { is: "isn't", are: "aren't", was: "wasn't", were: "weren't", do: "don't", does: "doesn't", did: "didn't", have: "haven't", has: "hasn't", had: "hadn't",
    can: "can't", could: "couldn't", will: "won't", would: "wouldn't", should: "shouldn't", must: "mustn't", need: "needn't" };
  // Danh từ + is: my name's Lan. Không áp dụng cho từ kết thúc bằng âm s, và các từ không làm chủ ngữ
  const NO_S = /(?:s|x|z|ch|sh|ce|ge|se|ze)$|^(?:these|those|much|many|i|you|we|they|am|are|were|not|and|or|but|so|to|the|a|an|my|your|her|our|their|in|on|at|by|yesterday)$/;
  // Các cách viết tắt của hai từ a + b đứng cạnh nhau (c, d: hai từ ngay sau, last: b là từ cuối câu). usual: chỉ lấy cách thường dùng khi viết
  function shortOf(a, b, c, d, last, usual) {
    const out = [];
    if (b === 'not' && NEG[a]) out.push(NEG[a]);
    if (last) return out; // "Yes, I am." không viết tắt được
    const pro = /^(?:he|she|it|that|there|here|what|where|who|how|when|why)$/.test(a);
    if (a === 'i' && b === 'am') out.push("i'm");
    if (b === 'is' && (pro || (!usual && !NO_S.test(a)))) out.push(a + "'s");
    if (b === 'are' && (usual ? /^(?:you|we|they)$/ : /^(?:you|we|they|there|what|where|how|when|why)$/).test(a)) out.push(a + "'re");
    if (b === 'will' && /^(?:i|you|he|she|it|we|they|that|there|who|what)$/.test(a)) out.push(a + "'ll");
    const aux = usual ? isV3(ADV.test(c) ? d : c) : isPart(c); // have / has / had là trợ động từ
    if (b === 'have' && /^(?:i|you|we|they)$/.test(a) && (!usual || aux)) out.push(a + "'ve");
    if (b === 'have' && !usual && /^(?:could|should|would|must|might)$/.test(a)) out.push(a + "'ve");
    if (b === 'has' && pro && aux) out.push(a + "'s");
    if ((b === 'would' || (b === 'had' && (aux || c === 'better'))) && (usual ? /^(?:i|you|he|she|we|they)$/ : /^(?:i|you|he|she|it|we|they)$/).test(a)) out.push(a + "'d");
    if (a === 'let' && b === 'us') out.push("let's");
    // App chỉ tự viết tắt khi người đọc hiểu đúng lại được: "She has finished" không viết thành "She's finished" (dễ hiểu là She is finished)
    return usual ? out.filter((s) => /n't$/.test(s) || expand(s, c, d) === a + ' ' + b) : out;
  }
  // Tách câu thành từ để ghép cặp: { w: nguyên văn, k: chữ thường không dấu câu, end: có dấu câu ngay sau }
  const wordParts = (t) => t.split(' ').filter(Boolean).map((w) => ({ w, k: w.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, ''), end: /[^A-Za-z']$/.test(w) }));
  // Ghép hai từ x + y thành dạng viết tắt s, giữ chữ hoa của x và dấu câu của y
  const glue = (x, y, s) => keepCase(x.w, s.replace(/^i\b/, 'I')) + y.w.replace(/^[A-Za-z']+/, '');
  // Mọi cách viết của một câu: viết đủ, và viết tắt ở từng chỗ có thể
  function writtenForms(text) {
    const t = wordParts(fullText(text));
    const at = Array.from({ length: t.length + 1 }, () => []); // at[i]: các cách viết của i từ đầu câu
    at[0].push('');
    t.forEach((x, i) => {
      const y = t[i + 1], z = t[i + 2];
      const add = (n, s) => at[i].forEach((head) => at[i + n].push(head ? head + ' ' + s : s));
      add(1, x.w);
      if (y && !x.end) shortOf(x.k, y.k, z ? z.k : '', '', !z, false).forEach((s) => add(2, glue(x, y, s)));
    });
    return at[t.length];
  }
  // Câu gõ có đúng với một trong các đáp án không. Đúng: trả về cách viết khớp, đủ dấu ' ("im sorry" → "I'm sorry."). Sai: null
  function matchWritten(typed, answers) {
    const v = squash(typed);
    if (!v) return null;
    for (const a of answers) {
      const f = writtenForms(a).find((x) => squash(x) === v);
      if (f) return f;
    }
    return null;
  }
  // Viết gọn một câu theo cách nói tự nhiên: "It is cold and I am tired." → "It's cold and I'm tired."
  function shortText(text) {
    const t = wordParts(String(text).replace(/\b(c)annot\b/gi, '$1an not')), out = [];
    for (let i = 0; i < t.length; i++) {
      const x = t[i], y = t[i + 1], z = t[i + 2];
      const keep = !y || x.end || (y.end && y.k !== 'not') // hết câu, hết vế: "Yes, it is."
        || (z && z.k === 'not' && NEG[y.k]) // "She is not" → để is + not thành isn't
        || (y.k === 'have' && i && /^(?:will|would|can|could|should|may|might|must|do|did)$/.test(t[i - 1].k)) // "Will you have finished?"
        || (/^wh|^how$/.test(x.k) && z && z.end && /^(?:it|he|she)$/.test(z.k)); // "What is it?"
      const s = keep ? null : shortOf(x.k, y.k, z ? z.k : '', t[i + 3] ? t[i + 3].k : '', !z, true)[0];
      if (s) { out.push(glue(x, y, s)); i++; } else out.push(x.w);
    }
    return out.join(' ');
  }
  // Các từ viết tắt có trong câu kèm nghĩa đầy đủ: "It's = It is · don't = do not"
  function shortNotes(text) {
    const t = String(text || '').replace(/[’`]/g, "'"), out = [];
    t.replace(/[A-Za-z]+'[A-Za-z]+/g, (w, at) => { if (CONTRACTIONS[w.toLowerCase()]) out.push(w + ' = ' + fullForm(w, t.slice(at + w.length)).replace('can not', 'cannot')); });
    return uniqBy(out, (x) => x.toLowerCase()).join(' · ');
  }

  // ================= Lưu trữ =================
  const defaults = () => ({ goal: 15, sfx: true, vibe: true, rate: 0.9, speech: 'auto', remind: { on: false, h: 19, m: 30 } });
  const blank = () => ({
    v: 3, words: {}, extra: [], lessonsDone: [], lessonDays: {}, days: {}, parts: {},
    streak: { count: 0, last: '' }, gram: {}, cases: {}, recent: [], set: defaults(),
    chest: { last: '', ids: [] }, // rương thưởng: ngày nhận gần nhất, các từ của rương đang mở
  });
  function migrate(s) {
    const b = blank();
    const out = Object.assign(b, s);
    out.set = Object.assign(defaults(), s.set || {});
    out.set.remind = Object.assign(defaults().remind, (s.set && s.set.remind) || {});
    const ch = s.chest || {};
    out.chest = { last: typeof ch.last === 'string' ? ch.last : '', ids: Array.isArray(ch.ids) ? ch.ids : [] };
    if (!s.v || s.v < 2) { // từ bản đầu tiên
      if (s.goal) out.set.goal = s.goal;
      out.lessonDays = s.lessonDays || {};
      if (s.lastDoneDay && s.lessonsDone && s.lessonsDone.length) out.lessonDays[s.lessonsDone[s.lessonsDone.length - 1]] = s.lastDoneDay;
      delete out.goal; delete out.lastDoneDay; delete out.lessonDay;
    }
    // Mỗi bài có 3 phần (3 sao): Từ vựng · Ngữ pháp · Thực hành. Bài đã học ở bản cũ: coi như xong 2 phần đầu
    if (!s.parts) {
      out.parts = {};
      (out.lessonsDone || []).forEach((id) => { out.parts[id] = [true, true, false]; });
    }
    // Bản 2.3.21: ngữ pháp có 5 cấp như từ vựng (trước đây 3 độ khó). Giữ tiến độ, không hạ cấp:
    // độ khó cũ 3 → Đã thuộc · 2 → Đã ôn · 1 → Đã học (nếu đã học phần Ngữ pháp của bài) hoặc Mới
    if (!s.v || s.v < 3) {
      Object.keys(out.gram || {}).forEach((gid) => {
        const g = out.gram[gid];
        const les = C.lessons.find((l) => l.grammarId === gid);
        const partDone = !!(les && out.parts[les.id] && out.parts[les.id][1]);
        const old = g.level || 1;
        g.level = old >= 3 ? 4 : old === 2 ? 3 : partDone ? 2 : 1;
      });
    }
    out.v = 3;
    return out;
  }
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) return migrate(JSON.parse(raw)); } catch (e) { /* bỏ qua */ }
    return blank();
  }
  const S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* bỏ qua */ } }
  function resetAll() { Object.keys(S).forEach((k) => delete S[k]); Object.assign(S, blank()); save(); }
  function exportCode() {
    const bytes = new TextEncoder().encode(JSON.stringify(S));
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return 'HTA1:' + btoa(bin);
  }
  function importCode(code) {
    const raw = (code || '').trim().replace(/^HTA1:/, '');
    const bin = atob(raw);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const data = migrate(JSON.parse(new TextDecoder().decode(bytes)));
    if (!data.words || !data.lessonsDone) throw new Error('Mã không hợp lệ');
    Object.keys(S).forEach((k) => delete S[k]);
    Object.assign(S, data);
    save();
    syncExtra();
  }

  // ================= Ngày, chuỗi ngày, thời gian học =================
  const pad = (n) => String(n).padStart(2, '0');
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const emptyDay = () => ({ sec: 0, newWords: 0, reviewed: 0, grammar: 0, ok: 0, total: 0, lessons: 0, active: false });
  function today() { const k = dayKey(); if (!S.days[k]) S.days[k] = emptyDay(); return S.days[k]; }
  function dayOf(k) { return S.days[k] || emptyDay(); }
  function addSeconds(s) { today().sec += s; save(); }
  function markActive() {
    const k = dayKey();
    today().active = true;
    if (S.streak.last !== k) {
      const y = dayKey(new Date(Date.now() - DAY));
      S.streak.count = S.streak.last === y ? S.streak.count + 1 : 1;
      S.streak.last = k;
    }
    save();
  }
  // Chuỗi đang hiển thị: nếu bỏ lỡ hôm qua thì chuỗi về 0
  function streakNow() {
    const y = dayKey(new Date(Date.now() - DAY));
    return S.streak.last === dayKey() || S.streak.last === y ? S.streak.count : 0;
  }
  function week() {
    const names = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const out = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * DAY);
      const k = dayKey(d);
      out.push({ key: k, label: names[d.getDay()], active: dayOf(k).active, today: i === 0, min: Math.floor(dayOf(k).sec / 60) });
    }
    return out;
  }
  function accuracy() {
    if (!S.recent.length) return null;
    return Math.round((100 * S.recent.reduce((a, b) => a + b, 0)) / S.recent.length);
  }

  // ================= Kho từ =================
  const INDEX = new Map();
  const artSlug = (en) => en.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  C.lessons.forEach((les) => les.words.forEach((w, i) => {
    const id = `L${les.no}-${i + 1}`;
    const art = artSlug(w.en);
    INDEX.set(id, { ...w, emoji: window.ART && window.ART.has(art) ? 'art:' + art : w.emoji, id, lessonNo: les.no, lessonId: les.id, phase: les.phase, grammarId: les.grammarId, extra: false, pos: (C.pos || {})[w.en.toLowerCase()] || '' });
  }));
  // Kho từ (content/bank.js): có trong INDEX để tra nghĩa và nạp từ, nhưng chỉ vào từ điển của người học (S.words) khi nhận được từ rương
  // thưởng hoặc tự nạp. Không có câu ví dụ (ex: null). BANK: mã từ xếp từ A1 tới C2.
  const BANK = [];
  Object.entries(C.bank || {}).forEach(([level, text]) => text.split('\n').forEach((row) => {
    const [en, vi, ipa, pos] = row.split('|');
    const id = 'K' + String(BANK.length + 1).padStart(4, '0');
    BANK.push(id);
    INDEX.set(id, { id, en, vi, ipa, pos, level, emoji: '📝', ex: null, lessonNo: 0, extra: false, bank: true });
  }));
  let byEn = null, byTwin = null; // chữ thường → từ. Một chữ có ở nhiều nơi thì lấy theo thứ tự: bài học, kho từ, từ tự nạp
  function syncExtra() {
    INDEX.forEach((w, id) => { if (w.extra) INDEX.delete(id); }); // bỏ từ tự nạp của dữ liệu cũ (sau khi xóa tiến độ hoặc khôi phục)
    S.extra.forEach((w) => INDEX.set(w.id, { ...w, extra: true, lessonNo: 0 }));
    byEn = byTwin = null;
  }
  syncExtra();
  function findWord(en) {
    if (!byEn) { byEn = new Map(); INDEX.forEach((w) => { const k = w.en.toLowerCase(); if (!byEn.has(k)) byEn.set(k, w); }); }
    return byEn.get(String(en).toLowerCase()) || null;
  }
  // Các từ khác có nghĩa tiếng Việt giống hệt (mother – mom: "mẹ") hoặc đọc giống hệt (sun – son).
  // Có hơn 5.000 từ nên hay gặp: không dùng làm đáp án sai của nhau, và gõ hay nói từ nào cũng đúng
  const sameVi = (a, b) => a.vi.toLowerCase() === b.vi.toLowerCase();
  const sameSound = (a, b) => !!a.ipa && a.ipa === b.ipa;
  function twins(w, how) {
    if (!byTwin) {
      byTwin = new Map();
      INDEX.forEach((x) => ['v:' + x.vi.toLowerCase(), x.ipa && 's:' + x.ipa].forEach((k) => { if (k) (byTwin.get(k) || byTwin.set(k, []).get(k)).push(x.en); }));
    }
    return (byTwin.get(how === 'sound' ? 's:' + w.ipa : 'v:' + w.vi.toLowerCase()) || []).filter((en) => en.toLowerCase() !== w.en.toLowerCase());
  }
  // Tìm từ theo một dạng bất kỳ: children → child, went → go, bigger → big. Không thấy: null
  function findForm(en) {
    const t = String(en).toLowerCase();
    const w = findWord(t);
    if (w) return w;
    for (const [b, kind] of C.baseForms(t)) {
      const x = findWord(b);
      // -er, -est, -ly chỉ tính khi từ gốc là tính từ hoặc trạng từ (corner không phải là corn + er)
      if (x && (!/^(?:comp|ly)$/.test(kind) || /^ad[jv]$/.test(x.pos))) return x;
    }
    return null;
  }
  const getWord = (id) => INDEX.get(id);
  const lessonByNo = (no) => C.lessons.find((l) => l.no === no);
  const lessonWords = (no) => lessonByNo(no).words.map((_, i) => INDEX.get(`L${no}-${i + 1}`));
  const levelOf = (id) => (S.words[id] && S.words[id].level) || 1;
  const poolIds = () => Object.keys(S.words).filter((id) => INDEX.has(id));
  const learnedWords = () => poolIds().map((id) => INDEX.get(id));
  function levelCounts() {
    const c = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    poolIds().forEach((id) => { c[levelOf(id)]++; });
    return c;
  }
  // Chữ người học đã tự nạp (mã X) từ trước khi app có bài này: chuyển cấp độ đang có sang từ của bài
  // rồi bỏ bản tự nạp, để từ điển không có hai dòng giống nhau
  function adoptExtra(w) {
    const own = S.extra.filter((x) => x.en.toLowerCase() === w.en.toLowerCase());
    own.forEach((x) => {
      const st = S.words[x.id];
      if (st && !(levelOf(w.id) >= st.level && S.words[w.id])) S.words[w.id] = st;
      delete S.words[x.id];
    });
    if (own.length) { S.extra = S.extra.filter((x) => !own.includes(x)); syncExtra(); }
  }
  function introduceLesson(no) {
    let n = 0;
    lessonWords(no).forEach((w) => {
      adoptExtra(w);
      const st = S.words[w.id];
      if (!st) { S.words[w.id] = { level: 2, due: Date.now(), ok: 0, bad: 0 }; n++; } else if (st.level < 2) st.level = 2; // từ đã tự nạp trước khi học bài
    });
    today().newWords += n;
    save();
  }
  function completeLesson(les) {
    if (!S.lessonsDone.includes(les.id)) {
      S.lessonsDone.push(les.id);
      S.lessonDays[les.id] = dayKey();
      today().lessons++;
    }
    // Bài C1, C2 (review) ôn lại một cấu trúc cũ: chưa học tới phần Ngữ pháp thì chưa ghi gì
    if (!les.review && !S.gram[les.grammarId]) S.gram[les.grammarId] = { level: 1, ok: 0, total: 0 };
    markActive();
  }
  // Nạp từ người học tự nhập: list = [{ en, vi }]. Từ có sẵn trong app (kho từ, bài học) mà chưa có trong từ điển
  // thì dùng mã có sẵn, không tạo bản trùng; từ lạ thì tạo mã X mới. Trả về số từ đã thêm
  function importWords(list) {
    const now = Date.now();
    const have = new Set(learnedWords().map((w) => w.en.toLowerCase()));
    let n = 0;
    list.forEach((it, i) => {
      const k = it.en.toLowerCase();
      if (have.has(k)) return;
      have.add(k);
      const known = findWord(k);
      const id = known ? known.id : 'X' + now.toString(36) + i;
      if (!known) S.extra.push({ id, en: it.en, vi: it.vi, ipa: '', emoji: '📝', ex: null });
      S.words[id] = { level: 1, due: now, ok: 0, bad: 0 };
      n++;
    });
    syncExtra();
    save();
    return n;
  }

  // ================= Rương thưởng: mỗi ngày 1 rương, 10 từ của Kho từ =================
  const CHEST_SIZE = 10;
  const BANK_LEVELS = Object.keys(C.bank || {}); // A1 → C2
  // Từ trong kho chưa có trong từ điển (kể cả khi người học đã tự nạp chữ đó)
  function chestPool() {
    const have = new Set(learnedWords().map((w) => w.en.toLowerCase()));
    return BANK.filter((id) => !S.words[id] && !have.has(INDEX.get(id).en.toLowerCase()));
  }
  // Có rương để mở không: hôm nay chưa nhận, và kho còn từ. Rương chưa nhận thì còn nguyên, không cộng dồn
  const chestReady = () => S.chest.last !== dayKey() && chestPool().length > 0;
  // Từ của rương đang mở. Lần đầu: chọn ngẫu nhiên trong trình độ thấp nhất còn từ, thiếu thì lấy thêm ở trình độ kế tiếp, rồi lưu ngay.
  // Trong một rương tránh lấy hai từ giống hệt nghĩa hoặc giống hệt cách đọc (khó ghép cột).
  // Những lần sau trả về đúng các từ đó; từ nào nay đã có trong từ điển (mới nạp, mới khôi phục) thì thay bằng từ khác
  function chestWords() {
    const free = new Set(chestPool());
    const ids = uniqBy(S.chest.ids.filter((id) => free.has(id)), (x) => x).slice(0, CHEST_SIZE);
    ids.forEach((id) => free.delete(id));
    const alike = (id) => ids.some((x) => { const a = INDEX.get(x), b = INDEX.get(id); return sameVi(a, b) || sameSound(a, b); });
    for (const lv of BANK_LEVELS) {
      const list = shuffle([...free].filter((id) => INDEX.get(id).level === lv)), later = [];
      list.forEach((id) => { if (ids.length < CHEST_SIZE) (alike(id) ? later : ids).push(id); });
      ids.push(...later.slice(0, CHEST_SIZE - ids.length)); // trình độ này chỉ còn các từ giống nhau
      if (ids.length >= CHEST_SIZE) break;
    }
    S.chest.ids = ids;
    save();
    return ids.map(getWord);
  }
  // Nhận thưởng: từ vào từ điển, tính từ mới, tính chuỗi ngày, đóng rương. Tất cả trong một lần lưu (markActive gọi save)
  function claimChest() {
    if (S.chest.last === dayKey() || !S.chest.ids.length) return [];
    const got = S.chest.ids.filter((id) => INDEX.has(id) && !S.words[id]);
    got.forEach((id) => { S.words[id] = { level: 2, due: Date.now(), ok: 0, bad: 0 }; });
    today().newWords += got.length;
    S.chest = { last: dayKey(), ids: [] };
    markActive();
    return got.map(getWord);
  }
  // Đếm câu trả lời (thống kê và tỷ lệ đúng)
  function countAnswer(ok) {
    const t = today();
    t.total++;
    if (ok) t.ok++;
    S.recent.push(ok ? 1 : 0);
    if (S.recent.length > 100) S.recent.shift();
  }
  // Trạng thái kỹ năng của một từ: rd = vòng đang làm, sk = độ khó cao nhất từng làm đúng (0 = chưa làm)
  const zero3 = () => ({ m: 0, l: 0, s: 0 });
  function wordSt(id) {
    const st = S.words[id];
    if (!st) return null;
    if (!st.rd) st.rd = zero3();
    if (!st.sk) st.sk = zero3();
    return st;
  }
  const skillsOf = (id) => { const st = S.words[id]; return { rd: Object.assign(zero3(), st && st.rd), sk: Object.assign(zero3(), st && st.sk) }; };
  // Ghi một lần làm bài của một từ ở một kỹ năng (m/l/s) và độ khó (1–3).
  // Đúng: ghi vào vòng; đủ 3 kỹ năng thì lên cấp theo quy tắc ở đầu file. Sai: giữ cấp, từ đến hạn ôn lại ngay.
  function creditSkill(id, skill, diff, ok) {
    const st = wordSt(id);
    if (!st || !SKILLS.includes(skill)) return null;
    const before = st.level;
    if (!ok) { st.bad++; st.due = Date.now(); return { before, after: before }; }
    st.ok++;
    st.sk[skill] = Math.max(st.sk[skill], diff);
    st.rd[skill] = Math.max(st.rd[skill], diff);
    if (SKILLS.every((k) => st.rd[k] > 0)) {
      const d = Math.min(...SKILLS.map((k) => st.rd[k]));
      st.level = nextLevel(st.level, d);
      st.rd = zero3();
      st.due = Date.now() + GAP[st.level] * DAY;
      return { before, after: st.level, round: d };
    }
    return { before, after: st.level };
  }
  // Chọn từ để ôn. Thứ tự: từ còn tiến bộ được ở kỹ năng / độ khó đang chọn (vòng chưa có kỹ năng đó ở độ khó này,
  // cấp chưa chạm trần) → từ đến hạn → cấp thấp → ngẫu nhiên. o có thể là hàm lọc (cách gọi cũ).
  function pickReview(n, o) {
    o = typeof o === 'function' ? { filter: o } : o || {};
    const now = Date.now();
    let ids = poolIds();
    if (o.filter) ids = ids.filter((id) => o.filter(INDEX.get(id)));
    const gain = (id) => {
      if (!o.diff) return 0;
      if (levelOf(id) >= CAP[o.diff]) return 2;
      const rd = skillsOf(id).rd;
      return (o.skill ? [o.skill] : SKILLS).some((k) => rd[k] < o.diff) ? 0 : 1;
    };
    return shuffle(ids).map((id) => ({ id, a: gain(id), b: S.words[id].due <= now ? 0 : 1, c: levelOf(id) }))
      .sort((x, y) => x.a - y.a || x.b - y.b || x.c - y.c).slice(0, n).map((x) => x.id);
  }
  const dueCount = () => poolIds().filter((id) => S.words[id].due <= Date.now()).length;

  // ================= Bài học: 3 phần = 3 sao, học bài nào / phần nào cũng được, không khóa =================
  const PART_NAMES = ['Từ vựng', 'Ngữ pháp', 'Thực hành'];
  const doneToday = () => Object.values(S.lessonDays).filter((d) => d === dayKey()).length;
  const partsOf = (les) => (S.parts[les.id] || [false, false, false]).slice(0, 3);
  const starsOf = (les) => partsOf(les).filter(Boolean).length;
  const nextPart = (les) => partsOf(les).indexOf(false);
  // Đánh dấu xong một phần; phần Từ vựng xong thì từ của bài vào kho ôn tập. Trả về true nếu là lần đầu
  function completePart(les, k) {
    const p = partsOf(les);
    const first = !p[k];
    p[k] = true;
    S.parts[les.id] = p;
    if (k === 0) { introduceLesson(les.no); completeLesson(les); }
    if (k === 1) {
      const g = S.gram[les.grammarId] || (S.gram[les.grammarId] = { level: 1, ok: 0, total: 0 });
      g.level = Math.max(g.level || 1, 2);
    }
    markActive();
    save();
    return first;
  }
  const currentLesson = () => C.lessons.find((l) => starsOf(l) < 3) || null;
  // done: đủ 3 sao · next: bài gợi ý học tiếp · started: đã học một phần · open: chưa học (ẩn từ vựng, vẫn học được)
  function lessonState(les) {
    const n = starsOf(les);
    if (n === 3) return 'done';
    const cur = currentLesson();
    if (cur && cur.id === les.id) return 'next';
    return n ? 'started' : 'open';
  }
  // Tiến trình chương (cấp độ) đang học: số sao đã có / tổng số sao của chương
  function phaseProgress() {
    const cur = currentLesson() || C.lessons[C.lessons.length - 1];
    const ls = C.lessons.filter((l) => l.phase === cur.phase);
    const got = ls.reduce((n, l) => n + starsOf(l), 0);
    const phase = C.phases.find((p) => p.id === cur.phase);
    return { phase, got, total: ls.length * 3, pct: got / (ls.length * 3), done: ls.filter((l) => starsOf(l) === 3).length, lessons: ls.length };
  }
  // Phút học: hôm nay/hôm qua, tuần này (từ thứ Hai)/tuần trước
  function studyStats() {
    const min = (d) => Math.floor(dayOf(dayKey(d)).sec / 60);
    const now = new Date();
    const back = (n) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - n);
    const dow = (now.getDay() + 6) % 7; // thứ Hai = 0
    let week = 0, last = 0;
    for (let i = 0; i <= dow; i++) week += min(back(i));
    for (let i = dow + 1; i <= dow + 7; i++) last += min(back(i));
    return { today: min(now), yesterday: min(back(1)), week, lastWeek: last };
  }
  const levelNo = () => 1 + Math.floor(S.lessonsDone.length / 3);
  const grammarOf = (id) => C.grammar.find((g) => g.id === id);
  const learnedGrammar = () => C.grammar.filter((g) => S.gram[g.id]);
  const learnedLessons = () => C.lessons.filter((l) => S.lessonsDone.includes(l.id));

  // ================= Âm thanh hiệu ứng, rung =================
  const Sfx = {
    ctx: null,
    tone(freq, start, dur, type, vol) {
      const ctx = this.ctx;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, ctx.currentTime + start);
      g.gain.setValueAtTime(0.0001, ctx.currentTime + start);
      g.gain.exponentialRampToValueAtTime(vol || 0.18, ctx.currentTime + start + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + start);
      o.stop(ctx.currentTime + start + dur + 0.02);
    },
    play(name) {
      if (!S.set.sfx) return;
      try {
        if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const t = (f, s, d, ty, v) => this.tone(f, s, d, ty, v);
        if (name === 'ok') { t(660, 0, 0.12); t(990, 0.09, 0.22); }
        else if (name === 'bad') { t(200, 0, 0.18, 'square', 0.08); t(150, 0.12, 0.25, 'square', 0.07); }
        else if (name === 'tap') t(1200, 0, 0.04, 'triangle', 0.06);
        else if (name === 'pop') t(520, 0, 0.09, 'sine', 0.12);
        else if (name === 'done') [523, 659, 784, 1047].forEach((f, i) => t(f, i * 0.09, 0.3));
        else if (name === 'star') [1319, 1568, 2093].forEach((f, i) => t(f, i * 0.07, 0.25, 'triangle', 0.1));
        else if (name === 'open') { t(300, 0, 0.2, 'sawtooth', 0.05); [784, 988, 1175, 1568].forEach((f, i) => t(f, 0.25 + i * 0.08, 0.35)); }
      } catch (e) { /* thiết bị không hỗ trợ âm thanh */ }
    },
  };
  function buzz(kind) {
    if (!S.set.vibe) return;
    try {
      const H = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics;
      if (H) {
        if (kind === 'bad') H.notification({ type: 'ERROR' });
        else if (kind === 'ok') H.impact({ style: 'LIGHT' });
        else H.impact({ style: 'MEDIUM' });
        return;
      }
      if (navigator.vibrate) navigator.vibrate(kind === 'bad' ? [40, 40, 40] : 18);
    } catch (e) { /* bỏ qua */ }
  }

  // ================= Pháo giấy =================
  const Fx = {
    confetti(opts) {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const o = Object.assign({ x: window.innerWidth / 2, y: window.innerHeight / 3, count: 70, spread: 1 }, opts);
      const cv = el('canvas', { class: 'fx-canvas' });
      const dpr = window.devicePixelRatio || 1;
      cv.width = window.innerWidth * dpr; cv.height = window.innerHeight * dpr;
      document.body.append(cv);
      const ctx = cv.getContext('2d');
      ctx.scale(dpr, dpr);
      const colors = ['#ffc940', '#3d8bff', '#34d17a', '#f472b6', '#8b5cf6', '#ff9f43', '#2dd4bf'];
      const ps = Array.from({ length: o.count }, () => {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * o.spread;
        const v = 6 + Math.random() * 7;
        return { x: o.x, y: o.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 3 + Math.random() * 4, c: pick(colors), rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, life: 0 };
      });
      let frame = 0;
      const step = () => {
        frame++;
        ctx.clearRect(0, 0, cv.width, cv.height);
        ps.forEach((p) => {
          p.vy += 0.28; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, 1 - p.life / 110);
          ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
          ctx.restore();
        });
        if (frame < 115) requestAnimationFrame(step); else cv.remove();
      };
      requestAnimationFrame(step);
    },
  };

  // ================= Đọc thành tiếng & nhận diện giọng nói =================
  const absUrl = (p) => new URL(p, window.location.href).href;
  const Voice = {
    state: 'unknown', // unknown | checking | loading | ready | missing | error
    _model: null,
    _loading: null,
    _finish: null,
    listeners: new Set(),
    setState(s) { this.state = s; this.listeners.forEach((f) => { try { f(s); } catch (e) { /* bỏ qua */ } }); },
    plugin() { const P = window.Capacitor && window.Capacitor.Plugins; return (P && P.TextToSpeech) || null; },
    speak(text, rate, pitch) {
      rate = rate || S.set.rate || 0.9;
      pitch = pitch || 1.0;
      return new Promise((resolve) => {
        let done = false;
        const finish = () => { if (!done) { done = true; clearTimeout(guard); resolve(); } };
        const guard = setTimeout(finish, 4000 + text.length * 160);
        const p = this.plugin();
        try {
          if (p) { p.speak({ text, lang: 'en-US', rate, pitch, volume: 1.0, category: 'ambient' }).then(finish, finish); return; }
          if ('speechSynthesis' in window) {
            speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'en-US'; u.rate = rate; u.pitch = pitch;
            const en = speechSynthesis.getVoices().find((v) => /^en(-|_)US/i.test(v.lang)) || speechSynthesis.getVoices().find((v) => /^en/i.test(v.lang));
            if (en) u.voice = en;
            u.onend = finish; u.onerror = finish;
            speechSynthesis.speak(u);
            return;
          }
        } catch (e) { /* bỏ qua */ }
        finish();
      });
    },
    stop() {
      try { const p = this.plugin(); if (p && p.stop) p.stop(); } catch (e) { /* bỏ qua */ }
      try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* bỏ qua */ }
    },
    // Mô hình được đóng gói khi build (model/model.json + model/model.tgz)
    model() {
      if (this._model) return Promise.resolve(this._model);
      if (this.state === 'missing' || this.state === 'error') return Promise.resolve(null);
      if (this._loading) return this._loading;
      this._loading = (async () => {
        if (!window.Vosk) { this.setState('missing'); return null; }
        this.setState('checking');
        try {
          const r = await fetch('model/model.json', { cache: 'no-store' });
          if (!r.ok) throw new Error('no model');
          const info = await r.json();
          if (!info || !info.ok) throw new Error('no model');
        } catch (e) { this.setState('missing'); return null; }
        this.setState('loading');
        // Tự nghe cả "load" và "error" (hàm createModel của thư viện chỉ chờ "load" nên có thể treo mãi khi lỗi)
        const load = (url) => new Promise((res, rej) => {
          const m = new window.Vosk.Model(url);
          // Chỉ dừng luồng nhận diện khi quá thời gian (lúc lỗi tải, luồng đã tự dừng và gọi terminate sẽ gây lỗi phụ)
          const fail = (why, kill) => { clearTimeout(t); if (kill) { try { m.terminate(); } catch (e) { /* bỏ qua */ } } rej(new Error(why)); };
          const t = setTimeout(() => fail('timeout', true), 180000);
          m.on('load', (msg) => { if (msg.result) { clearTimeout(t); res(m); } else fail('load'); });
          m.on('error', (msg) => fail((msg && msg.error) || 'error'));
        });
        try {
          // Đọc file mô hình trong app trước, rồi đưa cho luồng nhận diện qua đường dẫn tạm (blob)
          const resp = await fetch('model/model.tgz');
          if (!resp.ok) throw new Error('fetch');
          const blobUrl = URL.createObjectURL(await resp.blob());
          try { this._model = await load(blobUrl); } catch (e) { this._model = await load(absUrl('model/model.tgz')); }
          this.setState('ready');
          return this._model;
        } catch (e) { this.lastError = 'Vosk: ' + e.message; this.setState('error'); return null; }
      })();
      return this._loading;
    },
    // Bộ từ cho máy nhận diện, càng gọn càng nhận đúng: từ trong từ điển của người học (kèm từ ngữ pháp của các bài đã học),
    // từ của bài đang mở và câu hoặc hội thoại đang luyện (expect: [câu, …]). Không nạp cả 5.000 từ của app.
    lesson: null, // bài đang mở (js/flows.js đặt khi vào bài, bỏ khi ra)
    vocab(expect) {
      const set = new Set(C.names);
      const add = (t) => tokens(t).forEach((x) => set.add(x));
      learnedWords().forEach((w) => add(w.en));
      const les = learnedLessons().filter((l) => l !== this.lesson);
      les.forEach((l) => (l.extra || []).forEach(add));
      C.grammar.forEach((g) => { if (S.gram[g.id] || (this.lesson && this.lesson.grammarId === g.id)) g.allow.forEach(add); });
      if (this.lesson) {
        const l = this.lesson, d = (C.drills || {})[l.review ? l.id : l.grammarId];
        l.words.forEach((w) => add(w.en + ' ' + w.ex.en));
        (l.extra || []).forEach(add);
        (l.dialog || []).concat(d ? d.talk : []).forEach((x) => add(x[1] + ' ' + shortText(x[1]))); // viết đủ và viết tắt
      }
      (expect || []).forEach((t) => add([t, fullText(t), ...writtenForms(t)].join(' '))); // câu đang chờ đọc: mọi cách viết đủ và viết tắt
      return [...set].filter((t) => /^[a-z']+$/.test(t)).concat(['[unk]']);
    },
    // Bộ nhận giọng nói của Android (plugin mã nguồn mở @capacitor-community/speech-recognition)
    nativeSR() { const P = window.Capacitor && window.Capacitor.Plugins; return (P && P.SpeechRecognition) || null; },
    lastError: '',
    engineUsed: '',
    nativeFailed: false,
    async nativeReady() {
      const SR = this.nativeSR();
      if (!SR) return false;
      try { const a = await SR.available(); return !!(a && a.available); } catch (e) { return false; }
    },
    async listenNative(SR, o) {
      let perm = await SR.checkPermissions();
      if (perm.speechRecognition !== 'granted') perm = await SR.requestPermissions();
      if (perm.speechRecognition !== 'granted') return { error: 'mic' };
      let stopped = false;
      const stop = () => { if (!stopped) { stopped = true; try { SR.stop().catch(() => {}); } catch (e) { /* bỏ qua */ } } };
      this._finish = stop;
      const timer = setTimeout(stop, o.maxMs);
      // Phòng khi bộ nhận giọng không trả lời gì: tự kết thúc sau maxMs + 5 giây (nút micro không bị kẹt)
      let guard;
      const hang = new Promise((res) => { guard = setTimeout(() => { stop(); res({ text: '', alts: [], engine: 'android', timeout: true }); }, o.maxMs + 5000); });
      const t0 = Date.now();
      try {
        const r = await Promise.race([SR.start({ language: 'en-US', maxResults: 5, popup: false, partialResults: false }), hang]);
        if (r && r.timeout) return r;
        const alts = ((r && r.matches) || []).filter(Boolean);
        return { text: alts[0] || '', alts, engine: 'android' };
      } catch (e) {
        const msg = String((e && e.message) || e || '');
        // Không nghe thấy gì / không nhận ra: không phải lỗi máy, cho nói lại.
        // Nếu vừa bật (dưới 1,5 giây) đã báo vậy mà người học chưa bấm dừng thì thường là bộ nhận giọng trục trặc
        // (micro "vừa bật đã tắt") → đánh dấu quick để listen() tự bật lại một lần
        if (/no match|no speech|speech timeout|didn't understand/i.test(msg)) return { text: '', alts: [], engine: 'android', quick: !stopped && Date.now() - t0 < 1500 };
        throw new Error(msg || 'Lỗi nhận giọng nói của Android');
      } finally {
        clearTimeout(timer);
        clearTimeout(guard);
        this._finish = null;
      }
    },
    // Lỗi thoáng qua của bộ nhận giọng Android (đang bận, lỗi phía máy, lỗi thu âm): thử lại được, không đổi bộ nhận giọng
    transientError: (msg) => /busy|client side|audio recording|recognitionservice/i.test(msg || ''),
    // opts.expect: các câu đang luyện (để máy biết trước những từ có thể gặp, xem vocab)
    // Trả về: { text, alts, engine } khi nghe xong · null nếu máy không có bộ nhận giọng nói · { error } nếu micro bị chặn / lỗi
    async listen(opts) {
      const o = Object.assign({ maxMs: 8000, onLevel: null, free: false }, opts);
      // Dừng giọng đọc mẫu trước khi bật micro (tránh máy tự nghe chính giọng đọc hoặc báo bận)
      this.stop();
      await sleep(250);
      const pref = S.set.speech || 'auto';
      if (pref !== 'vosk' && !(pref === 'auto' && this.nativeFailed) && (await this.nativeReady())) {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            this.engineUsed = 'android';
            const r = await this.listenNative(this.nativeSR(), o);
            if (r && r.quick && attempt === 0) { await sleep(400); continue; } // vừa bật đã tắt: tự bật lại một lần
            return r;
          } catch (e) {
            this.lastError = 'Android: ' + e.message;
            if (this.transientError(e.message)) {
              if (attempt === 0) { await sleep(600); continue; } // thử lại một lần
              return { error: 'busy', message: e.message }; // vẫn lỗi: báo bấm lại, KHÔNG chuyển hẳn sang Vosk
            }
            if (pref === 'android') return { error: 'engine', message: e.message };
            this.nativeFailed = true; // mạng / ngôn ngữ không hỗ trợ: chế độ Tự động chuyển sang Vosk
            break;
          }
        }
      } else if (pref === 'android') {
        this.lastError = 'Máy không có bộ nhận giọng nói của Android';
        return { error: 'engine', message: this.lastError };
      }
      this.engineUsed = 'vosk';
      const r = await this.listenVosk(o);
      return r && typeof r === 'string' ? { text: r, alts: [r], engine: 'vosk' } : r === '' ? { text: '', alts: [], engine: 'vosk' } : r;
    },
    // Nhận giọng nói bằng Vosk (chạy hoàn toàn trên máy)
    async listenVosk(o) {
      const model = await this.model();
      if (!model) return null;
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } });
      } catch (e) { return { error: 'mic' }; }
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      let rec;
      try {
        rec = o.free ? new model.KaldiRecognizer(ctx.sampleRate) : new model.KaldiRecognizer(ctx.sampleRate, JSON.stringify(this.vocab(o.expect)));
      } catch (e) {
        rec = new model.KaldiRecognizer(ctx.sampleRate);
      }
      const src = ctx.createMediaStreamSource(stream);
      const node = ctx.createScriptProcessor(4096, 1, 1);
      const an = ctx.createAnalyser();
      an.fftSize = 512;
      src.connect(an);
      const buf = new Uint8Array(an.fftSize);
      let raf = 0;
      const meter = () => {
        an.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; sum += v * v; }
        if (o.onLevel) o.onLevel(Math.min(1, Math.sqrt(sum / buf.length) * 4));
        raf = requestAnimationFrame(meter);
      };
      return new Promise((resolve) => {
        let parts = [], last = '', finished = false, timer = null, closing = false;
        const finish = () => {
          if (finished) return;
          finished = true;
          clearTimeout(timer);
          cancelAnimationFrame(raf);
          Voice._finish = null;
          try { node.disconnect(); src.disconnect(); an.disconnect(); } catch (e) { /* bỏ qua */ }
          try { rec.remove(); } catch (e) { /* bỏ qua */ }
          stream.getTracks().forEach((t) => t.stop());
          ctx.close().catch(() => {});
          resolve(parts.concat(last ? [last] : []).join(' ').replace(/\[unk\]/g, '').replace(/\s+/g, ' ').trim());
        };
        rec.on('result', (m) => {
          const t = (m.result && m.result.text) || '';
          if (t) parts.push(t);
          last = '';
          if (closing) finish();
        });
        rec.on('partialresult', (m) => { last = (m.result && m.result.partial) || last; });
        node.onaudioprocess = (e) => { try { rec.acceptWaveform(e.inputBuffer); } catch (err) { /* bỏ qua */ } };
        src.connect(node);
        node.connect(ctx.destination);
        meter();
        const close = () => {
          if (closing) return;
          closing = true;
          try { rec.retrieveFinalResult(); } catch (e) { finish(); }
          setTimeout(finish, 800);
        };
        Voice._finish = close;
        timer = setTimeout(close, o.maxMs);
      });
    },
    stopListen() { if (this._finish) this._finish(); },
  };

  // ================= Tính năng của điện thoại (Capacitor) =================
  const Native = {
    get P() { return (window.Capacitor && window.Capacitor.Plugins) || {}; },
    isNative() { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); },
    backStack: [],
    // Đăng ký hành động cho nút Back; trả về hàm hủy
    onBack(fn) { this.backStack.push(fn); return () => { const i = this.backStack.lastIndexOf(fn); if (i >= 0) this.backStack.splice(i, 1); }; },
    async remind(on, h, m) {
      const LN = this.P.LocalNotifications;
      if (!LN) return 'unsupported';
      try {
        await LN.cancel({ notifications: [{ id: 7001 }] });
        if (!on) return 'off';
        const perm = await LN.requestPermissions();
        if (perm.display !== 'granted') return 'denied';
        await LN.schedule({ notifications: [{
          id: 7001, title: 'Đến giờ học tiếng Anh rồi! 🔥',
          body: 'Mở rương từ vựng hôm nay và giữ chuỗi ngày của bạn nhé.',
          schedule: { on: { hour: h, minute: m }, allowWhileIdle: true },
        }] });
        return 'on';
      } catch (e) { return 'error'; }
    },
  };

  window.Core = {
    C, DAY, GAP, LEVELS, $, $$, el, pic, rnd, shuffle, pick, uniqBy, sleep, norm, fold, tokens,
    SPEECH, HOMOPHONES, CONTRACTIONS, fullText, fullForm, shortText, shortNotes, writtenForms, matchWritten, speechScore, scoreHeard, speechPass, speechUnits, speechWords, wordEq,
    S, save, resetAll, exportCode, importCode,
    dayKey, today, dayOf, addSeconds, markActive, streakNow, week, accuracy,
    INDEX, BANK, artSlug, getWord, findWord, findForm, sameVi, sameSound, twins, syncExtra, importWords, lessonByNo, lessonWords, levelOf, poolIds, learnedWords, levelCounts,
    chestPool, chestReady, chestWords, claimChest,
    introduceLesson, completeLesson, countAnswer, creditSkill, skillsOf, pickReview, dueCount,
    SKILLS, SKILL_NAMES, DIFF_NAMES, JUMP, CAP, nextLevel,
    doneToday, currentLesson, lessonState, starsOf, levelNo, grammarOf, learnedGrammar, learnedLessons,
    PART_NAMES, partsOf, nextPart, completePart, phaseProgress, studyStats,
    Sfx, buzz, Fx, Voice, Native,
  };
})();
