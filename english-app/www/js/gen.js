/*
 * TẠO NỘI DUNG TỰ ĐỘNG TỪ NHỮNG GÌ ĐÃ HỌC
 * Bài đọc, đoạn văn điền từ, đoạn nghe, câu hỏi trắc nghiệm đều ghép từ câu ví dụ / hội thoại
 * của các bài đã học, nên không bao giờ có từ ngoài phạm vi. Luôn ưu tiên từ ở mức thấp nhất.
 */
(function () {
  'use strict';
  const { C, shuffle, pick, uniqBy, norm, getWord, learnedWords, learnedLessons, lessonByNo, lessonWords, pickReview, tokens, shortText, shortNotes, findWord, findForm } = window.Core;
  // (bài đọc mạch lạc nằm ở les.reading – xem content/readings.js)

  // Từ để luyện: đến hạn trước, mức thấp trước
  const lowWords = (n, filter) => pickReview(n, filter).map(getWord);

  // Câu ví dụ của các từ
  const linesOf = (words) => uniqBy(words.filter((w) => w.ex), (w) => w.ex.en).map((w) => ({ en: w.ex.en, vi: w.ex.vi, wordIds: [w.id] }));

  // Mọi câu đã học (dùng làm đáp án nhiễu)
  function allLines() {
    const out = [];
    learnedLessons().forEach((l) => {
      l.words.forEach((w) => out.push({ en: w.ex.en, vi: w.ex.vi }));
      (l.dialog || []).forEach((d) => out.push({ en: d[1], vi: d[2] }));
      if (l.reading) l.reading.lines.forEach((x) => out.push({ en: x.en, vi: x.vi }));
    });
    return uniqBy(out, (x) => x.en);
  }

  // Chọn bài đọc mạch lạc (của các bài đã học) chứa nhiều từ cần ôn nhất
  function readingsFor(words, n) {
    const ls = learnedLessons().filter((l) => l.reading);
    if (!ls.length) return [];
    const score = (l) => wordIdsIn(l.reading.lines.map((x) => x.en).join(' '), words).length;
    return shuffle(ls).sort((a, b) => score(b) - score(a)).slice(0, n || 1);
  }
  // Đoạn văn điền từ từ bài đọc mạch lạc: câu có từ cần ôn thành ô trống, các câu khác giữ nguyên
  function passageCloze(words, maxBoxes) {
    const out = [];
    const used = new Set();
    readingsFor(words, 2).forEach((les) => {
      const own = learnedWords().filter((w) => w.lessonNo === les.no);
      const items = [];
      let boxes = 0;
      les.reading.lines.forEach((ln) => {
        let hit = null;
        if (boxes < (maxBoxes || 6)) {
          for (const w of words.concat(own)) {
            if (used.has(w.id)) continue;
            const p = split(ln.en, w);
            if (p) { hit = { w, p }; break; }
          }
        }
        if (!hit) { items.push({ plain: ln.en }); return; }
        used.add(hit.w.id);
        boxes++;
        items.push({ wordId: hit.w.id, before: hit.p.before, after: hit.p.after, vi: hit.w.vi, accept: [hit.p.target, hit.w.en], answer: hit.p.target });
      });
      if (boxes >= 2) out.push({ title: les.reading.title, items });
    });
    return { passages: out, used };
  }

  // Các dạng của một từ trong câu: shoe → shoes, dance → dancing, get up → gets up, child → children, go → went, big → bigger, slow → slowly…
  const NO_LY = /^(?:hard|near|late|high|short|bare|like)$/; // hardly, nearly, lately… có nghĩa khác hẳn
  function forms(en) {
    const [first, ...rest] = en.split(' ');
    const tail = rest.length ? ' ' + rest.join(' ') : '';
    const f = first, cut = f.replace(/e$/, ''), twin = f + f.slice(-1), low = f.toLowerCase(), I = C.irregular || {};
    const v = [f, f + 's', f + 'es', f + 'ing', f + 'ed', cut + 'ing', cut + 'ed', twin + 'ing', f.replace(/y$/, 'ies'),
      twin + 'ed', f.replace(/y$/, 'ied'), f.replace(/ie$/, 'ying')]
      .concat((I.plural || {})[low] || [], (I.verb || {})[low] || []);
    const w = findWord(en);
    // So sánh hơn, so sánh nhất và trạng từ -ly: chỉ của tính từ và trạng từ (teacher không phải là dạng của teach)
    if (w && !tail && /^ad[jv]$/.test(w.pos)) {
      const y = f.replace(/y$/, 'i');
      v.push(...['er', 'est'].flatMap((x) => [y + x, cut + x, twin + x]), ...((I.comp || {})[low] || []));
      if (w.pos === 'adj' && !NO_LY.test(low)) v.push(y + 'ly', f.replace(/le$/, 'ly'), f.replace(/ic$/, 'ically'));
    }
    return [...new Set(v)].map((x) => x + tail).sort((a, b) => b.length - a.length);
  }
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Tách câu thành [trước, từ đích, sau]
  function split(sentence, word) {
    const re = new RegExp('(^|[^A-Za-z\'])(' + forms(word.en).map(esc).join('|') + ')(?![A-Za-z])', 'i');
    const m = sentence.match(re);
    if (!m) return null;
    const start = m.index + m[1].length;
    return { before: sentence.slice(0, start), target: m[2], after: sentence.slice(start + m[2].length) };
  }

  // Đoạn văn điền từ (ô trống hiện nghĩa tiếng Việt, gõ từ tiếng Anh)
  function cloze(words, perPassage) {
    perPassage = perPassage || 5;
    const items = [];
    words.filter((w) => w.ex).forEach((w) => {
      const p = split(w.ex.en, w);
      if (p) items.push({ wordId: w.id, before: p.before, after: p.after, vi: w.vi, accept: [p.target, w.en], answer: p.target, en: w.ex.en, sentVi: w.ex.vi });
    });
    const groups = [];
    for (let i = 0; i < items.length; i += perPassage) groups.push(items.slice(i, i + perPassage));
    return groups;
  }

  // Câu dùng chữ của từ (để biết câu nào chứa từ nào khi chấm điểm)
  function wordIdsIn(text, words) {
    const toks = new Set(tokens(text).flatMap((t) => [t, t.replace(/'s$/, '')])); // the boy's dog có từ boy
    return words.filter((w) => {
      const f = forms(w.en.toLowerCase());
      return f.some((x) => (/[ -]/.test(x) ? text.toLowerCase().includes(x) : toks.has(x))); // ice cream, T-shirt
    }).map((w) => w.id);
  }

  // Đoạn nghe: hội thoại của bài chứa các từ + câu ví dụ
  function listenSegments(words, count) {
    const lessonsNo = [...new Set(words.map((w) => w.lessonNo).filter(Boolean))];
    const segs = [];
    shuffle(lessonsNo).forEach((no) => {
      const les = lessonByNo(no);
      (les.dialog || []).forEach((d) => segs.push({ en: d[1], vi: d[2], who: d[0] }));
      if (les.reading) les.reading.lines.forEach((x) => segs.push({ en: x.en, vi: x.vi }));
    });
    linesOf(words).forEach((l) => segs.push(l));
    // Câu hỏi không dùng cho bài "chọn nghĩa của câu" (câu hỏi thì luyện bằng bài hỏi – đáp)
    const out = uniqBy(segs, (s) => s.en).filter((s) => !/\?\s*$/.test(s.en)).map((s) => Object.assign(s, { wordIds: wordIdsIn(s.en, words) }));
    // Ưu tiên đoạn có chứa từ cần ôn
    out.sort((a, b) => b.wordIds.length - a.wordIds.length);
    return out.slice(0, count);
  }

  // Câu hỏi đọc hiểu / nghe hiểu cho một đoạn
  function comprehension(lines, count) {
    const others = allLines().filter((x) => !lines.some((l) => l.en === x.en));
    const qs = [];
    const inPassage = shuffle(lines);
    if (others.length >= 3) {
      const l = inPassage[0];
      qs.push({ q: 'Câu nào có trong đoạn?', options: shuffle([l.en, ...shuffle(others).slice(0, 3).map((o) => o.en)]), answer: l.en, wordIds: l.wordIds || [] });
    }
    inPassage.slice(1).forEach((l) => {
      const wrong = shuffle(others.concat(lines.filter((x) => x.en !== l.en))).filter((o) => o.vi !== l.vi).slice(0, 3).map((o) => o.vi);
      if (wrong.length === 3) qs.push({ q: 'Câu "' + l.en + '" nghĩa là gì?', options: shuffle([l.vi, ...wrong]), answer: l.vi, wordIds: l.wordIds || [] });
    });
    return qs.slice(0, count);
  }

  // Câu hỏi nói: lấy từ các bài đã học, ưu tiên bài của các từ đang ôn
  function askFor(words) {
    const nos = new Set(words.map((w) => w.lessonNo));
    const ls = learnedLessons().filter((l) => l.ask);
    const pref = ls.filter((l) => nos.has(l.no));
    const l = pick(pref.length ? pref : ls);
    return l ? l.ask : null;
  }

  // Đoạn văn từ câu ví dụ của các từ (bài đọc / bài nghe)
  function passage(words, n) {
    return shuffle(linesOf(words)).slice(0, n || 5);
  }

  // Hội thoại nhập vai đã mở: đủ số bài đã học
  const openTalks = () => { const n = learnedLessons().length; return (C.talks || []).filter((t) => t.requiresLesson <= n); };
  // Hội thoại để luyện nói theo cấp độ: hội thoại nhập vai dài nhất đã mở, chưa có thì dùng hội thoại của bài đã học
  function talkFor(words) {
    const open = openTalks();
    if (open.length) { const t = pick(open.slice(-2)); return { title: t.title, lines: t.lines }; }
    const nos = new Set(words.map((w) => w.lessonNo));
    const ls = learnedLessons();
    const les = pick(ls.filter((l) => nos.has(l.no)).length ? ls.filter((l) => nos.has(l.no)) : ls);
    return les ? { title: les.title, lines: les.dialog } : null;
  }

  // ================= Ngữ pháp: câu luyện và chỗ trống theo cấu trúc =================
  // Từ "chốt" của từng cấu trúc: chỗ trống ưu tiên rơi vào các từ này, đáp án nhiễu lấy trong cùng nhóm.
  // Cấu trúc không có từ chốt (số nhiều, động từ thêm -s, V-ing…): chỗ trống là từ vựng, nhiễu là các dạng khác của từ đó.
  const FOCUS = {
    g01: ['am', 'is', 'are'], g02: ['this', 'that', 'these', 'those'], g03: ['a', 'an'], g04: ['is', 'are', 'am'],
    g06: ['in', 'on', 'at', 'under'], g09: ['is', 'are'], g10: ['can', "can't"], g11: ['on', 'in', 'at'],
    g12: ['at', 'in', 'on'], g13: ['a', 'an'], g14: ['to', 'go', 'goes'], g15: ['these', 'those', 'this', 'that'],
    g17: ['not', "isn't", "aren't"], g18: ['by', 'on', 'in'], g19: ['is', 'are'], g20: ['do', 'does'],
    g21: ["don't", "doesn't"], g22: ['some', 'any'], g23: ['have', 'has'], g24: ['am', 'is', 'are'], g25: ['was', 'were'],
  };
  // Từ cùng loại để bù cho đủ 4 lựa chọn
  const FILLERS = [['am', 'is', 'are', 'was', 'were', 'be'], ['a', 'an', 'the', 'some'], ['in', 'on', 'at', 'to', 'by', 'under'],
    ['this', 'that', 'these', 'those'], ['do', 'does', 'did', 'is'], ["don't", "doesn't", "isn't", "aren't", 'not'],
    ['have', 'has', 'had', 'is'], ['can', "can't", 'do', 'does'], ['some', 'any', 'a', 'many'], ['go', 'goes', 'to', 'going']];
  // Câu luyện của một cấu trúc: câu ví dụ của 10 từ trong bài + ví dụ của cấu trúc + hội thoại của bài
  // Từ g26 trở đi (không có trong FOCUS): dùng thẳng các câu soạn sẵn của sao 2 và sao 3, đã có chỗ khuyết và đáp án sai
  function grammarSentences(g) {
    if (g.lessonNo > 25 && C.drills[g.id]) {
      const D = drills(g);
      return D.easy.concat(D.mix).map((x) => Object.assign(x, { focus: true }));
    }
    const les = lessonByNo(g.lessonNo);
    const W = les ? lessonWords(les.no) : [];
    const focus = FOCUS[g.id] || [];
    const list = W.filter((w) => w && w.ex).map((w) => ({ en: w.ex.en, vi: w.ex.vi, wordId: w.id }))
      .concat((g.examples || []).map((e) => ({ en: e.en, vi: e.vi })))
      .concat(((les && les.dialog) || []).map((d) => ({ en: d[1], vi: d[2] })));
    return uniqBy(list.filter((x) => { const n = tokens(x.en).length; return n >= 2 && n <= 12 && x.vi; }), (x) => x.en.toLowerCase())
      .map((x) => Object.assign({}, x, { focus: tokens(x.en).some((t) => focus.includes(t)) }));
  }
  // Các dạng của một từ để làm đáp án nhiễu: danh từ (số ít / số nhiều), động từ (nguyên mẫu / thêm -s / V-ing)
  function variants(w) {
    const [f, ...rest] = w.en.split(' ');
    const tail = rest.length ? ' ' + rest.join(' ') : '';
    const s3 = /(s|x|z|ch|sh|o)$/.test(f) ? f + 'es' : /[^aeiou]y$/.test(f) ? f.slice(0, -1) + 'ies' : f + 's';
    const ing = /ie$/.test(f) ? f.slice(0, -2) + 'ying' : /[^e]e$/.test(f) ? f.slice(0, -1) + 'ing' : /^[^aeiou]*[aeiou][bdgmnprt]$/.test(f) ? f + f.slice(-1) + 'ing' : f + 'ing';
    const v = w.pos === 'v' || w.pos === 'pv' ? [f, s3, ing] : w.pos === 'n' ? [f, s3] : [f];
    return v.map((x) => x + tail);
  }
  // Chỗ trống cho câu x của cấu trúc g → { before, target, after, options (4 lựa chọn, có đáp án) }
  function grammarBlank(g, x, pool) {
    // Câu của sao 2: chỗ khuyết và 3 đáp án sai đã soạn sẵn
    if (x.wrong) return { before: x.before, target: x.target, after: x.after, options: shuffle([x.target].concat(x.wrong)) };
    const focus = FOCUS[g.id] || [];
    const m = focus.length ? x.en.match(new RegExp("(^|[^A-Za-z'])(" + focus.map(esc).join('|') + ")(?![A-Za-z'])", 'i')) : null;
    if (m) {
      const start = m.index + m[1].length, target = m[2], low = target.toLowerCase();
      const fill = (FILLERS.find((f) => f.includes(low)) || []).filter((y) => y !== low && !focus.includes(y));
      const cap = (y) => (start === 0 ? y[0].toUpperCase() + y.slice(1) : y);
      const others = shuffle(focus.filter((y) => y !== low)).concat(shuffle(fill)).slice(0, 3).map(cap);
      return { before: x.en.slice(0, start), target, after: x.en.slice(start + target.length), options: shuffle([target].concat(others)) };
    }
    const w = x.wordId ? getWord(x.wordId) : null;
    const p = w ? split(x.en, w) : null;
    if (!p) return null;
    const t = p.target.toLowerCase();
    const others = uniqBy(variants(w).concat(shuffle((pool || []).filter((y) => y.id !== w.id)).map((y) => y.en)), (y) => y.toLowerCase())
      .filter((y) => y.toLowerCase() !== t).slice(0, 3);
    return { before: p.before, target: p.target, after: p.after, options: shuffle([p.target].concat(others)) };
  }

  // ================= Câu luyện của sao 2 và sao 3 (content/drills.js) =================
  // Từ chỉ thời gian đứng đầu hay cuối câu đều đúng
  const DAYPART = 'noon|midnight|dawn|dusk|midday';
  const WHEN = ['yesterday|today|tomorrow|tonight', 'last [a-z]+', '(?:every|next|this) (?:day|week|month|year|morning|afternoon|evening|night|weekend|summer|winter|[a-z]+day)'].join('|');
  const TIME = new RegExp('^(?:' + [WHEN, 'now|soon', 'in the (?:morning|afternoon|evening)', 'in (?:the )?(?:summer|winter)', 'on [a-z]+day(?: and (?:on )?[a-z]+day)?',
    "at (?:one|two|three|four|five|six|seven|eight|nine|ten)(?: o'clock)?", '[a-z]+ [a-z]+ ago', 'at (?:night|the weekend|the moment|' + DAYPART + ')', '(?:at )?this time (?:tomorrow|next [a-z]+)',
    '(?:by|since|until|before) (?:' + WHEN + '|' + DAYPART + '|breakfast|lunch|dinner|morning|[a-z]+day)'].join('|') + ')$', 'i');
  const BE = /^(?:am|is|are|was|were)$/i;
  // "I was busy last week" → "last week I was busy" · "On Sunday, we eat fish" → "we eat fish On Sunday" · "Two eggs, please" → "please Two eggs"
  function moved(en) {
    const t = en.replace(/[.!?]+$/, '').split(' ');
    for (let i = 1; i < t.length; i++) {
      const head = t.slice(0, i), tail = t.slice(i);
      const timeLast = TIME.test(tail.join(' ')) || (tail.join(' ') === 'please' && head[i - 1].endsWith(','));
      if (!timeLast && !TIME.test(head.join(' ').replace(/,$/, ''))) continue;
      // Phần còn lại phải là một câu trọn vẹn, một vế ("Today is Friday" hay câu có hai vế thì không đổi chỗ được)
      const rest = timeLast ? head : tail;
      if (tail[0] !== 'please' && (BE.test(rest[0]) || BE.test(rest[rest.length - 1]) || rest.includes('and') || rest.slice(0, -1).some((w) => /[,.]$/.test(w)))) continue;
      return tail.concat(head).join(' ');
    }
    return null;
  }
  // Câu có mệnh đề phụ: "If it rains, I will stay" ↔ "I will stay if it rains". Đặt mệnh đề nào trước cũng đúng
  const LINK = 'if|when|before|after|because|although|though|even though|even if|while|unless|until|as soon as|as long as|provided that|by the time|in case|once|since|whereas|despite|in spite of|due to|thanks to';
  const FRONT = new RegExp('^(' + LINK + ') ([^,]+), ([^,]+)$', 'i'), BACK = new RegExp('^([^,]+?),? (' + LINK + ') ([^,]+)$', 'i');
  function swapped(en) {
    const t = en.replace(/[.!?]+$/, '');
    if (/[.!?] /.test(t)) return null; // hai câu riêng
    let m = t.match(FRONT);
    if (m) return m[3] + ' ' + m[1] + ' ' + m[2];
    m = t.match(BACK);
    return m && m[1].includes(' ') && m[3].includes(' ') && !BE.test(m[1].split(' ').pop()) ? m[2] + ' ' + m[3] + ' ' + m[1] : null;
  }
  // Các cách nói như nhau: although = though = even though · "He said that he was tired" bỏ được "that" (sau động từ kể, biết, mong… và trước chủ ngữ)
  const CONCEDE = /\b(?:even though|although|though)\b/i;
  const SAY_THAT = new RegExp("\\b((?:say|says|said|know|knows|knew|hope|hopes|hoped|promise|promised|suggest|suggested|recommend|recommended|insist|insisted|request|requested|important|true|infer|inferred|boast|boasts|boasted"
    + "|(?:tell|tells|told) (?:me|you|him|her|us|them|the [a-z]+|my [a-z]+)) )that (?=(?:i|you|he|she|it|we|they|there|everyone|each|the|a|an|my|your|his|her|our|their|" + (C.names || []).join('|') + ')\\b)', 'i');
  function reworded(en) {
    const out = CONCEDE.test(en) ? ['although', 'though', 'even though'].map((x) => en.replace(CONCEDE, x)) : [en];
    return SAY_THAT.test(en) ? out.concat(out.map((x) => x.replace(SAY_THAT, '$1'))) : out;
  }
  // the → a/an và a/an → one: nghĩa tiếng Việt thường không cho biết phải dùng từ nào, nên đều được chấm đúng
  const NO_AN = /^(?:morning|afternoon|evening|summer|winter|water|milk|bread|rice|juice|week|day|time|police|sun|moon|sky|sea|world|internet|past|future)$/; // không đổi được (a milk, seven days one week, by a time…)
  // Mạo từ ở vị trí i đi với danh từ đếm được số ít thì mới đổi được (không có "a children", "an information", "a biggest shop", "a same day")
  const ONLY_THE = /^(?:first|second|third|last|next|same|only|other|lot|few|little|most|least|best|worst|more|many)$/;
  const PLURALS = new Set(Object.entries((C.irregular || {}).plural || {}).flatMap(([one, many]) => many.filter((x) => x !== one)));
  const UNCOUNT = new Set(C.uncountable || []);
  function single(t, i) {
    for (let j = i + 1; j < t.length; j++) {
      const w = t[j].toLowerCase().replace(/[^a-z'-]/g, '');
      if (!w || ONLY_THE.test(w) || PLURALS.has(w) || UNCOUNT.has(w)) return false;
      const x = findForm(w);
      if (x && x.pos === 'adj') { if (/est$/.test(w) && x.en.toLowerCase() !== w) return false; continue; }
      return !/[^su]s$/.test(w);
    }
    return true;
  }
  function articles(en, one) {
    const t = en.split(' ');
    let out = [''];
    t.forEach((w, i) => {
      const low = w.toLowerCase(), next = (t[i + 1] || '').toLowerCase().replace(/[^a-z']/g, '');
      const alt = [w], plural = /[^su]s$/.test(next);
      if (low === 'the' && next && !plural && !NO_AN.test(next) && single(t, i)) alt.push(/^[aeiou]/.test(next) ? 'an' : 'a');
      if ((low === 'a' || low === 'an') && one && !NO_AN.test(next) && !ONLY_THE.test(next)) alt.push('one');
      out = out.flatMap((s) => alt.map((x) => (s ? s + ' ' + x : x)));
    });
    return out;
  }
  // les: bài đang học (không có: bài của cấu trúc g). Bài C1, C2 ôn lại cấu trúc cũ: câu easy là của cấu trúc, còn mix và talk
  // viết riêng theo từ của bài đó nên ghi theo mã bài (vd C.drills['C1-116']).
  // Câu của cấu trúc g: { easy: [câu], mix: [câu], talk }. Câu: { en, vi, before, target, after (chỗ khuyết), wrong: [3 đáp án sai],
  // accept: [mọi cách viết được chấm đúng], wordIds: từ của bài có trong câu }
  function drills(g, les) {
    const own = C.drills[g.id] || { easy: [], mix: [], talk: [] };
    const D = (les && les.review && C.drills[les.id]) || own;
    const aboutArticle = /^g(?:03|13|38|97)$/.test(g.id); // đang học chính a / an / the (g97: the more… the more): phải viết đúng
    const parse = (W) => ([src, vi, wrong, alt]) => {
      const m = src.match(/^([^[]*)\[([^\]]+)\](.*)$/);
      const en = m[1] + m[2] + m[3];
      let accept = [en].concat(alt || []);
      accept = accept.concat(accept.map(moved).filter(Boolean), accept.map(swapped).filter(Boolean)).flatMap(reworded);
      accept = accept.concat(accept.filter((a) => / o'clock/.test(a)).map((a) => a.replace(/ o'clock/, '')));
      if (!aboutArticle) accept = accept.flatMap((a) => articles(a, /một/i.test(vi)));
      return { en, vi, before: m[1], target: m[2], after: m[3], wrong: wrong.split('/'), accept: uniqBy(accept, norm), wordIds: wordIdsIn(en, W) };
    };
    return { easy: own.easy.map(parse(lessonWords(g.lessonNo))), mix: D.mix.map(parse(lessonWords(les ? les.no : g.lessonNo))), talk: D.talk };
  }

  // ================= Viết tắt theo trình độ: I am → I'm, it is → it's, is not → isn't… =================
  // Trong các câu viết tắt được, bao nhiêu phần được viết tắt. no: số thứ tự của bài (khi ôn tập: số bài đã học)
  // Bài 1–5 viết đủ để quen cấu trúc, sau đó tăng dần: bài 10 một phần tư, bài 15 một nửa, từ bài 25 trở đi là tất cả.
  const shortShare = (no) => Math.min(1, Math.max(0, (no - 5) / 20));
  const hasShort = (x) => !!shortNotes(shortText(x.en)); // câu có (hoặc viết được thành) từ viết tắt
  // Câu luyện x viết tắt cả câu, cho bài xếp câu và tự viết. Không viết tắt được thì trả về chính x.
  //   note: "It's = It is", hiện sau khi kiểm tra · bare: chữ dễ lấy nhầm khi quên viết tắt (It's → It, isn't → not), làm mảnh gây nhiễu
  function short(x) {
    const en = shortText(x.en);
    if (en === x.en) return x;
    const had = x.en.split(' ');
    const bare = en.split(' ').filter((w) => w.includes("'") && !had.includes(w)).map((w) => (/n't\b/.test(w) ? 'not' : w.split("'")[0]));
    return Object.assign({}, x, { en, bare, note: shortNotes(en) });
  }
  // Bài điền từ: chỉ viết tắt ngoài chỗ trống. "She is _____ teacher." → "She's _____ teacher."
  const GAP = '_____';
  function shortAround(x) {
    const s = shortText(x.before + GAP + x.after);
    if (s === x.before + GAP + x.after) return x;
    const [before, after] = s.split(GAP);
    return Object.assign({}, x, { before, after, en: before + x.target + after, note: shortNotes(s) });
  }
  // Hội thoại: mỗi dòng [ai nói, tiếng Anh, tiếng Việt]
  const shortLine = (l) => { const en = shortText(l[1]); return en === l[1] ? l : [l[0], en, l[2]]; };
  // Viết tắt đúng tỉ lệ của bài no trong các câu viết tắt được (chọn ngẫu nhiên), các câu khác giữ nguyên. how: short, shortAround hoặc shortLine
  function shortSome(list, no, how) {
    const out = list.map(how);
    const can = shuffle(list.map((_, i) => i).filter((i) => out[i] !== list[i]));
    can.slice(Math.ceil(can.length * shortShare(no))).forEach((i) => { out[i] = list[i]; });
    return out;
  }

  window.Gen = { shortShare, hasShort, short, shortAround, shortLine, shortSome, lowWords, linesOf, allLines, split, forms, cloze, wordIdsIn, listenSegments, comprehension, askFor, passage, readingsFor, passageCloze, talkFor, FOCUS, FILLERS, grammarSentences, grammarBlank, variants, drills };
})();
