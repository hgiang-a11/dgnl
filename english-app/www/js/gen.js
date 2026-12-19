/*
 * TẠO NỘI DUNG TỰ ĐỘNG TỪ NHỮNG GÌ ĐÃ HỌC
 * Bài đọc, đoạn văn điền từ, đoạn nghe, câu hỏi trắc nghiệm đều ghép từ câu ví dụ / hội thoại
 * của các bài đã học, nên không bao giờ có từ ngoài phạm vi. Luôn ưu tiên từ ở mức thấp nhất.
 */
(function () {
  'use strict';
  const { C, shuffle, pick, uniqBy, getWord, learnedWords, learnedLessons, lessonByNo, lessonWords, pickReview, tokens } = window.Core;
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

  // Các dạng của một từ trong câu: shoe → shoes, dance → dancing, get up → gets up …
  function forms(en) {
    const [first, ...rest] = en.split(' ');
    const tail = rest.length ? ' ' + rest.join(' ') : '';
    const f = first;
    const v = [f, f + 's', f + 'es', f + 'ing', f + 'ed', f.replace(/e$/, '') + 'ing', f.replace(/e$/, '') + 'ed', f + f.slice(-1) + 'ing', f.replace(/y$/, 'ies')];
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
    const toks = new Set(tokens(text));
    return words.filter((w) => {
      const f = forms(w.en.toLowerCase());
      return f.some((x) => (x.includes(' ') ? text.toLowerCase().includes(x) : toks.has(x)));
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

  // ---------- Hỏi – đáp từ các đoạn hội thoại (bài Nghe – khó) ----------
  const sentencesOf = (t) => (t.match(/[^.!?]+[.!?]+/g) || [t]).map((x) => x.trim().replace(/^"|"$/g, ''));
  const QWORD = /^(what|where|who|when|why|which|how|is|are|am|was|were|do|does|can)\b/i;
  // Hội thoại nhập vai đã mở: đủ số bài đã học
  const openTalks = () => { const n = learnedLessons().length; return (C.talks || []).filter((t) => t.requiresLesson <= n); };
  // Cặp hỏi – đáp trong một đoạn hội thoại: câu hỏi (câu cuối có dấu ?) → câu trả lời ngay sau đó của người kia
  function qaPairsOf(lines, src, words) {
    const out = [];
    for (let i = 0; i < lines.length - 1; i++) {
      const [w1, en1] = lines[i], [w2, en2, vi2] = lines[i + 1];
      if (w1 === w2) continue;
      // Bỏ lời gọi tên phía trước ("Mai, what…" → "What…"); bỏ câu hỏi cụt không có ngữ cảnh ("And you?")
      let q = sentencesOf(en1).filter((x) => x.endsWith('?')).pop();
      if (!q) continue;
      q = q.replace(/^(?:[A-Z][a-z]+|Sorry),\s+/, '');
      q = q.charAt(0).toUpperCase() + q.slice(1);
      if (!QWORD.test(q) || q.split(' ').length < 3) continue;
      const a = sentencesOf(en2).find((x) => !x.endsWith('?'));
      if (!a || a.split(' ').length < 2) continue;
      out.push({ q, a, vi: vi2, src, no: Number(String(src).replace(/\D/g, '')) || 0, key: q.split(' ')[0].toLowerCase(), wordIds: words ? wordIdsIn(q + ' ' + a, words) : [] });
    }
    return out;
  }
  // Mọi cặp hỏi – đáp của các bài đã học và hội thoại nhập vai đã mở
  function qaPairs(words) {
    const src = learnedLessons().map((l) => ({ id: 'L' + l.no, lines: l.dialog })).concat(openTalks().map((t) => ({ id: t.id, lines: t.lines })));
    return uniqBy(src.flatMap((d) => qaPairsOf(d.lines, d.id, words)), (x) => x.q);
  }
  let allPairsCache = null;
  const allPairs = () => allPairsCache || (allPairsCache = uniqBy(C.lessons.flatMap((l) => qaPairsOf(l.dialog, 'L' + l.no))
    .concat((C.talks || []).flatMap((t) => qaPairsOf(t.lines, t.id))), (x) => x.q));
  // Câu trả lời sai cho một câu hỏi: lấy từ câu hỏi kiểu khác (what/where/is/can…) ở đoạn hội thoại khác,
  // ưu tiên các bài đã học (xáo ngẫu nhiên); thiếu thì lấy thêm từ các bài đầu khóa học
  function qaDistractors(pair, pool) {
    const fits = (o) => o.key !== pair.key && o.src !== pair.src && o.a !== pair.a;
    const first = shuffle((pool || []).filter(fits));
    const seen = new Set(first.map((o) => o.a));
    const more = allPairs().filter((o) => fits(o) && !seen.has(o.a)).sort((x, y) => x.no - y.no);
    return first.concat(more);
  }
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
  function grammarSentences(g) {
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

  window.Gen = { lowWords, linesOf, allLines, split, forms, cloze, wordIdsIn, listenSegments, comprehension, askFor, passage, readingsFor, passageCloze, qaPairs, qaPairsOf, qaDistractors, talkFor, FOCUS, FILLERS, grammarSentences, grammarBlank, variants };
})();
