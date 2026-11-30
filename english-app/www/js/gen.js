/*
 * TẠO NỘI DUNG TỰ ĐỘNG TỪ NHỮNG GÌ ĐÃ HỌC
 * Bài đọc, đoạn văn điền từ, đoạn nghe, câu hỏi trắc nghiệm đều ghép từ câu ví dụ / hội thoại
 * của các bài đã học, nên không bao giờ có từ ngoài phạm vi. Luôn ưu tiên từ ở mức thấp nhất.
 */
(function () {
  'use strict';
  const { shuffle, pick, uniqBy, getWord, learnedWords, learnedLessons, lessonByNo, pickReview, tokens } = window.Core;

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
    });
    return uniqBy(out, (x) => x.en);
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
    shuffle(lessonsNo).forEach((no) => (lessonByNo(no).dialog || []).forEach((d) => segs.push({ en: d[1], vi: d[2], who: d[0] })));
    linesOf(words).forEach((l) => segs.push(l));
    const out = uniqBy(segs, (s) => s.en).map((s) => Object.assign(s, { wordIds: wordIdsIn(s.en, words) }));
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

  window.Gen = { lowWords, linesOf, allLines, split, forms, cloze, wordIdsIn, listenSegments, comprehension, askFor, passage };
})();
