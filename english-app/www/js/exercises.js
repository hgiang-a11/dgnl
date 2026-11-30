/*
 * BÀI TẬP: tạo danh sách bài (bài học, ôn tập, ngữ pháp, luyện tập) và vẽ từng loại bài.
 * Mỗi bài trả về kết quả { ok, words:[{id, ok}] } để app ghi nhận.
 */
(function () {
  'use strict';
  const { C, el, shuffle, norm, speechScore, S, getWord, lessonWords, learnedWords, levelOf, Voice } = window.Core;

  const ICON = {
    back: '<svg viewBox="0 0 24 24"><path d="M15 5h4v14h-4M10 8l-4 4 4 4M6 12h10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    speaker: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    mute: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  };

  const wave = () => el('span', { class: 'wave', 'aria-hidden': 'true' },
    ...[6, 14, 22, 10, 18, 26, 12, 20, 8, 16, 24, 10, 14, 6].map((h) => el('i', { style: { height: h + 'px' } })));
  const speakerBtn = (text) => el('button', { class: 'speaker-big', 'aria-label': 'Nghe', onclick: () => Voice.speak(text) }, el('span', { html: ICON.speaker }));

  // Khung chung của mọi bài: thanh tiến độ, ngọc (điểm), tiêu đề, nội dung, phản hồi, nút dưới
  function shell(o) {
    const bar = el('div', { class: 'bar-fill', style: { width: (o.progress * 100) + '%' } });
    const gem = el('div', { class: 'gem' }, String(o.gem || 0));
    const top = el('div', { class: 'ex-top' }, el('div', { class: 'progress' }, bar), gem);
    const title = el('h1', { class: 'ex-title' }, o.title);
    const sub = o.sub ? el('div', { class: 'ex-sub' }, el('span', { class: 'bubble' }), el('span', { class: 'ex-prompt' }, o.sub)) : null;
    const body = el('div', { class: 'ex-body' });
    const fb = el('div', { class: 'fb' });
    const main = el('button', { class: 'main-btn', disabled: true }, o.mainLabel || 'Tiếp Theo');
    const exit = el('button', { class: 'round-btn', 'aria-label': 'Thoát', onclick: () => o.onExit && o.onExit() }, el('span', { html: ICON.back }));
    const mute = o.mute ? el('button', { class: 'round-btn', 'aria-label': 'Tắt âm', onclick: () => Voice.stop() }, el('span', { html: ICON.mute })) : null;
    const foot = el('div', { class: 'ex-foot' }, exit, main, mute);
    const root = el('div', { class: 'ex' }, top, title, sub, body, fb, foot);
    return {
      root, body, fb, main,
      feedback(ok, text) { fb.className = 'fb show ' + (ok ? 'ok' : 'bad'); fb.textContent = text; },
    };
  }

  // ---------- Vẽ từng loại bài ----------
  // Chọn bằng nút: chọn xong tự chấm (như ảnh "Chọn bản dịch")
  function renderChoice(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell({ title: ex.title, sub: ex.sub, progress: ctx.progress, gem: ctx.gem, onExit: ctx.onExit, mute: !!ex.audio });
      if (ex.big) sh.body.append(el('div', { class: 'big-text' }, ex.big));
      if (ex.emoji) sh.body.append(el('div', { class: 'emoji-card' }, ex.emoji));
      if (ex.audio) {
        sh.body.append(el('div', { class: 'audio-row' }, speakerBtn(ex.audio), wave()));
        setTimeout(() => Voice.speak(ex.audio), 350);
      }
      const grid = el('div', { class: 'opts' + (ex.options.some((o) => o.label.length > 14) ? ' one-col' : '') });
      sh.body.append(grid);
      let answered = false;
      const btns = ex.options.map((o) => {
        const b = el('button', { class: 'opt', onclick: () => pick(o) }, o.label);
        grid.append(b);
        return { o, b };
      });
      function pick(o) {
        if (answered) return;
        answered = true;
        const ok = o.id === ex.correctId;
        const mine = btns.find((x) => x.o.id === o.id).b;
        mine.classList.add(ok ? 'right' : 'wrong');
        const right = btns.find((x) => x.o.id === ex.correctId);
        if (!ok) right.b.classList.add('right');
        btns.forEach((x) => { x.b.disabled = true; });
        sh.feedback(ok, ok ? 'Chính xác!' : 'Đáp án đúng: ' + right.o.label);
        setTimeout(() => resolve({ ok, words: ex.wordId ? [{ id: ex.wordId, ok }] : [] }), ok ? 800 : 1500);
      }
      sh.root.classList.add('is-choice');
      mount(sh);
    });
  }

  // Ghép cặp: chọn một bên trái, rồi chọn nghĩa bên phải
  function renderMatch(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell({ title: ex.title, progress: ctx.progress, gem: ctx.gem, onExit: ctx.onExit, mute: !!ex.audio });
      const grid = el('div', { class: 'match' });
      const colL = el('div', { class: 'col' }), colR = el('div', { class: 'col' });
      grid.append(colL, colR);
      sh.body.append(grid);
      let sel = null;
      const matched = new Set(), wrong = new Set();
      const lefts = shuffle(ex.pairs);
      const rights = shuffle(ex.pairs);
      lefts.forEach((p) => {
        const b = el('button', { class: 'mt' + (ex.audio ? ' audio' : '') },
          ex.audio ? [el('span', { html: ICON.speaker, class: 'mt-ico' }), wave()] : p.en);
        b.onclick = () => {
          if (matched.has(p.id)) return;
          if (sel) sel.b.classList.remove('sel');
          sel = { p, b };
          b.classList.add('sel');
          if (ex.audio) Voice.speak(p.en);
        };
        colL.append(b);
      });
      rights.forEach((p) => {
        const b = el('button', { class: 'mt' }, p.vi);
        b.onclick = () => {
          if (!sel || matched.has(p.id)) return;
          const s = sel;
          if (s.p.id === p.id) {
            matched.add(p.id);
            s.b.classList.remove('sel'); s.b.classList.add('done'); s.b.disabled = true;
            b.classList.add('done'); b.disabled = true;
            sel = null;
            if (matched.size === ex.pairs.length) sh.main.disabled = false;
          } else {
            wrong.add(s.p.id);
            s.b.classList.add('wrong'); b.classList.add('wrong');
            sel = null;
            setTimeout(() => { s.b.classList.remove('wrong', 'sel'); b.classList.remove('wrong'); }, 500);
          }
        };
        colR.append(b);
      });
      sh.main.onclick = () => resolve({ ok: wrong.size === 0, words: ex.pairs.map((p) => ({ id: p.id, ok: !wrong.has(p.id) })) });
      mount(sh);
    });
  }

  // Nhập chữ: gõ đáp án (từ hoặc câu)
  function renderType(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell({ title: ex.title, sub: ex.prompt ? ex.prompt : null, progress: ctx.progress, gem: ctx.gem, onExit: ctx.onExit, mainLabel: 'Kiểm Tra' });
      const isSentence = ex.kind === 'type_sentence';
      if (ex.audio) {
        sh.body.append(el('div', { class: 'audio-row' }, speakerBtn(ex.audio), wave()));
        setTimeout(() => Voice.speak(ex.audio), 350);
      }
      const input = isSentence
        ? el('textarea', { class: 'answer-input long', rows: 3, placeholder: 'Viết câu tiếng Anh…' })
        : el('input', { class: 'answer-input', type: 'text', placeholder: 'Viết bằng tiếng Anh' });
      input.setAttribute('autocapitalize', 'off');
      input.setAttribute('autocorrect', 'off');
      input.setAttribute('spellcheck', 'false');
      input.setAttribute('autocomplete', 'off');
      const hintBox = el('div', { class: 'hint-box' });
      const hint = el('button', { class: 'hint-btn', onclick: () => {
        const first = ex.expected.split(' ')[0];
        hintBox.textContent = isSentence ? 'Gợi ý: bắt đầu bằng "' + first + '"' : 'Gợi ý: chữ cái đầu là "' + ex.expected[0] + '" (' + ex.expected.length + ' chữ cái)';
      } }, 'Trợ giúp');
      sh.body.append(input, hint, hintBox);
      let checked = false;
      input.addEventListener('input', () => { if (!checked) sh.main.disabled = !input.value.trim(); });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !isSentence && !sh.main.disabled) sh.main.click(); });
      sh.main.onclick = () => {
        if (!checked) {
          checked = true;
          const ok = norm(input.value) === norm(ex.expected);
          input.disabled = true;
          input.classList.add(ok ? 'right' : 'wrong');
          hint.disabled = true;
          sh.feedback(ok, ok ? 'Chính xác!' : 'Đáp án đúng: ' + ex.expected);
          sh.main.textContent = 'Tiếp Theo';
          sh.main.disabled = false;
          sh.main.onclick = () => resolve({ ok, words: ex.wordId ? [{ id: ex.wordId, ok }] : [] });
        }
      };
      mount(sh);
      setTimeout(() => input.focus(), 250);
    });
  }

  // Ghép câu: bấm các cụm từ để xếp đúng thứ tự
  function renderBuild(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell({ title: ex.title, sub: ex.kind === 'build' ? ex.prompt : null, progress: ctx.progress, gem: ctx.gem, onExit: ctx.onExit, mute: ex.kind === 'listen_build', mainLabel: 'Kiểm Tra' });
      if (ex.tip) {
        sh.body.append(el('div', { class: 'tip' },
          el('div', { class: 'tip-t' }, 'Ngữ pháp: ' + ex.tip.title),
          el('pre', { class: 'tip-b' }, ex.tip.text)));
      }
      if (ex.audio) {
        sh.body.append(el('div', { class: 'audio-row' }, speakerBtn(ex.audio), wave()));
        setTimeout(() => Voice.speak(ex.audio), 350);
      }
      const answerRow = el('div', { class: 'answer-row' });
      const bankRow = el('div', { class: 'bank' });
      sh.body.append(answerRow, bankRow);
      const chosen = [];
      const used = new Array(ex.bank.length).fill(false);
      const bankBtns = ex.bank.map((text, i) => el('button', { class: 'chip', onclick: () => choose(i) }, text));
      bankBtns.forEach((b) => bankRow.append(b));
      function redraw() {
        answerRow.replaceChildren(...chosen.map((i) => el('button', { class: 'chip on', onclick: () => unchoose(i) }, ex.bank[i])));
        if (!chosen.length) answerRow.append(el('span', { class: 'placeholder' }, 'Bấm các từ bên dưới để ghép câu'));
        sh.main.disabled = chosen.length === 0;
      }
      function choose(i) {
        if (sh.main.textContent === 'Tiếp Theo') return;
        used[i] = true; bankBtns[i].hidden = true; chosen.push(i); redraw();
      }
      function unchoose(i) {
        if (sh.main.textContent === 'Tiếp Theo') return;
        used[i] = false; bankBtns[i].hidden = false;
        chosen.splice(chosen.indexOf(i), 1); redraw();
      }
      redraw();
      sh.main.onclick = () => {
        if (sh.main.textContent === 'Tiếp Theo') return;
        const built = chosen.map((i) => ex.bank[i]).join(' ');
        const ok = norm(built) === norm(ex.expected);
        answerRow.classList.add(ok ? 'right' : 'wrong');
        bankRow.querySelectorAll('.chip').forEach((b) => { b.disabled = true; });
        answerRow.querySelectorAll('.chip').forEach((b) => { b.disabled = true; });
        sh.feedback(ok, ok ? 'Chính xác!' : 'Đáp án đúng: ' + ex.expected);
        sh.main.textContent = 'Tiếp Theo';
        sh.main.onclick = () => resolve({ ok, words: ex.wordId ? [{ id: ex.wordId, ok }] : [] });
      };
      mount(sh);
    });
  }

  // Nói: đọc to, micro chấm % đúng (nếu chưa có mô hình thì tự kiểm tra)
  function renderSpeak(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell({ title: ex.title, sub: ex.sub || null, progress: ctx.progress, gem: ctx.gem, onExit: ctx.onExit, mainLabel: 'Tiếp Theo' });
      const scoreEl = el('div', { class: 'score' });
      const status = el('div', { class: 'status' }, 'Nghe mẫu, rồi bấm micro và đọc theo');
      const mic = el('button', { class: 'mic', 'aria-label': 'Ghi âm' }, el('span', { html: ICON.mic }));
      const self = el('div', { class: 'self', hidden: true },
        el('button', { class: 'opt right', onclick: () => selfCheck(true) }, 'Tôi đọc đúng'),
        el('button', { class: 'opt wrong', onclick: () => selfCheck(false) }, 'Tôi đọc chưa đúng'));
      sh.body.append(
        el('div', { class: ex.big ? 'big-text' : 'word-big' }, ex.expected),
        ex.ipa ? el('div', { class: 'ipa' }, ex.ipa) : null,
        el('div', { class: 'audio-row' }, speakerBtn(ex.expected)),
        el('div', { class: 'mic-wrap' }, mic),
        scoreEl, status, self);
      let best = -1, busy = false;
      function selfCheck(ok) {
        best = ok ? 100 : 0;
        self.hidden = true;
        scoreEl.textContent = best + '%';
        status.textContent = ok ? 'Bạn tự đánh giá: đọc đúng' : 'Bạn tự đánh giá: chưa đúng, hãy thử lại sau';
        sh.main.disabled = false;
      }
      async function onMic() {
        if (busy) return;
        busy = true;
        mic.classList.add('rec');
        status.textContent = 'Đang nghe… hãy đọc to và rõ';
        const text = await Voice.listen(7000);
        busy = false;
        mic.classList.remove('rec');
        if (text && typeof text === 'object') { status.textContent = 'Chưa cho phép dùng micro. Hãy bật quyền micro cho ứng dụng.'; return; }
        if (text === null) {
          status.textContent = 'Chưa cài mô hình giọng nói nên không tự chấm được. Hãy tự kiểm tra bên dưới.';
          self.hidden = false;
          return;
        }
        const sc = speechScore(ex.expected, text);
        best = Math.max(best, sc);
        scoreEl.textContent = sc + '%';
        scoreEl.className = 'score ' + (sc >= 70 ? 'good' : 'low');
        status.textContent = 'Bạn đọc: "' + (text || 'không nghe rõ') + '"';
        sh.main.disabled = false;
      }
      mic.onclick = onMic;
      sh.main.onclick = () => {
        const ok = best >= 70;
        resolve({ ok, words: ex.wordId ? [{ id: ex.wordId, ok }] : [] });
      };
      mount(sh);
    });
  }

  // Khung hiển thị: đưa bài vào màn hình toàn màn hình
  let stage = null;
  function mount(sh) {
    if (!stage) stage = document.getElementById('overlay');
    stage.replaceChildren(sh.root);
    stage.hidden = false;
    stage.scrollTop = 0;
  }

  function render(ex, ctx) {
    const fn = { choose: renderChoice, match: renderMatch, type: renderType, type_sentence: renderType, dictation: renderType,
      build: renderBuild, listen_build: renderBuild, speak: renderSpeak }[ex.kind];
    return Promise.race([fn(ex, ctx), ctx.exit]);
  }

  // ---------- Tạo bài ----------
  const pickDistract = (target, n, pool, key) => {
    const seen = new Set([target[key]]);
    const out = [];
    for (const w of shuffle(pool)) {
      if (w.id === target.id || seen.has(w[key])) continue;
      seen.add(w[key]); out.push(w);
      if (out.length === n) break;
    }
    return out;
  };
  const courseWords = () => C.lessons.flatMap((l) => lessonWords(l.no));

  const choiceFor = (w, dir, pool) => {
    const en2vi = dir === 'en2vi';
    const distract = pickDistract(w, 3, pool.length >= 4 ? pool : courseWords(), en2vi ? 'vi' : 'en');
    const options = shuffle([w, ...distract]).map((x) => ({ id: x.id, label: en2vi ? x.vi : x.en }));
    return { kind: 'choose', title: en2vi ? 'Chọn bản dịch' : 'Chọn từ tiếng Anh',
      sub: en2vi ? w.en : w.vi, emoji: w.emoji, options, correctId: w.id, wordId: w.id };
  };
  const listenPick = (w, pool) => {
    const distract = pickDistract(w, 3, pool.length >= 4 ? pool : courseWords(), 'en');
    return { kind: 'choose', title: 'Nghe và chọn từ', audio: w.en,
      options: shuffle([w, ...distract]).map((x) => ({ id: x.id, label: x.en })), correctId: w.id, wordId: w.id };
  };
  const matchOf = (words, audio) => ({ kind: 'match', title: 'Ghép từ tương ứng', audio: !!audio,
    pairs: words.map((w) => ({ id: w.id, en: w.en, vi: w.vi })) });
  const typeWord = (w) => ({ kind: 'type', title: 'Nhập vào bản dịch', prompt: w.vi, expected: w.en, wordId: w.id });
  const dictation = (w) => ({ kind: 'dictation', title: 'Nghe và viết lại', audio: w.en, expected: w.en, wordId: w.id });
  const speakWord = (w) => ({ kind: 'speak', title: 'Nói theo', expected: w.en, ipa: w.ipa, wordId: w.id });
  const tipFor = (w) => {
    const g = C.grammar.find((x) => x.id === w.grammarId);
    return g ? { title: g.title, text: g.tip } : null;
  };
  // Ghép câu từ câu ví dụ của bài
  function buildFor(w, dir, lessonPool) {
    const toEn = dir === 'vi2en';
    const correct = toEn ? w.ex.enChunks : w.ex.viChunks;
    const others = lessonPool.filter((x) => x.id !== w.id && x.ex)
      .flatMap((x) => (toEn ? x.ex.enChunks : x.ex.viChunks))
      .filter((c) => !correct.includes(c));
    const distract = shuffle([...new Set(others)]).slice(0, 2);
    return { kind: 'build', title: 'Tạo một cụm từ', prompt: toEn ? w.ex.vi : w.ex.en,
      expected: correct.join(' '), bank: shuffle([...correct, ...distract]), tip: tipFor(w), wordId: w.id };
  }
  const listenBuild = (w, lessonPool) => {
    const others = lessonPool.filter((x) => x.id !== w.id && x.ex).flatMap((x) => x.ex.enChunks).filter((c) => !w.ex.enChunks.includes(c));
    const distract = shuffle([...new Set(others)]).slice(0, 2);
    return { kind: 'listen_build', title: 'Bạn nghe thấy gì?', audio: w.ex.en, expected: w.ex.en,
      bank: shuffle([...w.ex.enChunks, ...distract]), tip: null, wordId: w.id };
  };
  const typeSentence = (w) => ({ kind: 'type_sentence', title: 'Nhập vào bản dịch', prompt: w.ex.vi, expected: w.ex.en, wordId: w.id });
  const speakSentence = (w) => ({ kind: 'speak', title: 'Đọc câu này', big: w.ex.en, expected: w.ex.en, wordId: w.id });

  // Bài học mới: 10 từ → 24 bài tập (dễ đến khó)
  function lessonExercises(no) {
    const W = lessonWords(no);
    const pool = W.concat(learnedWords());
    const lesson = C.lessons.find((l) => l.no === no);
    const list = [];
    list.push(matchOf(W.slice(0, 5)), matchOf(W.slice(5, 10)));
    for (let i = 0; i < 6; i++) list.push(choiceFor(W[i], i % 2 === 0 ? 'en2vi' : 'vi2en', pool));
    list.push(matchOf(W.slice(0, 4), true));
    list.push(listenPick(W[4], pool), listenPick(W[5], pool));
    list.push(typeWord(W[6]), typeWord(W[7]));
    list.push(dictation(W[8]), dictation(W[9]));
    [0, 2, 4].forEach((i) => list.push(buildFor(W[i], i % 2 === 0 ? 'vi2en' : 'en2vi', W)));
    [6, 7].forEach((i) => list.push(listenBuild(W[i], W)));
    [1, 3, 5].forEach((i) => list.push(speakWord(W[i])));
    return { lesson, exercises: list };
  }

  // Ôn tập: mỗi từ một bài, chọn theo mức (mức cao → bài khó hơn)
  function reviewExercises(ids) {
    const pool = learnedWords();
    const byLevel = {
      2: ['choose_en2vi', 'listen_pick', 'listen_match'],
      3: ['choose_vi2en', 'type', 'dictation'],
      4: ['type', 'dictation', 'build_vi2en', 'speak'],
      5: ['build_en2vi', 'speak_sentence', 'type_sentence', 'listen_build'],
    };
    const list = [];
    const groupAudio = [];
    ids.forEach((id) => {
      const w = getWord(id);
      const lvl = Math.min(5, Math.max(2, levelOf(id)));
      const hasEx = !!w.ex;
      let options = byLevel[lvl].filter((t) => hasEx || !/build|sentence|listen_build/.test(t));
      if (!options.length) options = ['type', 'dictation'];
      const type = options[Math.floor(Math.random() * options.length)];
      switch (type) {
        case 'choose_en2vi': list.push(choiceFor(w, 'en2vi', pool)); break;
        case 'choose_vi2en': list.push(choiceFor(w, 'vi2en', pool)); break;
        case 'listen_pick': list.push(listenPick(w, pool)); break;
        case 'listen_match': groupAudio.push(w); break;
        case 'type': list.push(typeWord(w)); break;
        case 'dictation': list.push(dictation(w)); break;
        case 'speak': list.push(speakWord(w)); break;
        case 'build_vi2en': list.push(buildFor(w, 'vi2en', pool)); break;
        case 'build_en2vi': list.push(buildFor(w, 'en2vi', pool)); break;
        case 'type_sentence': list.push(typeSentence(w)); break;
        case 'speak_sentence': list.push(speakSentence(w)); break;
        case 'listen_build': list.push(listenBuild(w, pool)); break;
        default: list.push(typeWord(w));
      }
    });
    // Nghe–ghép: gom 4 từ thành một bài
    for (let i = 0; i < groupAudio.length; i += 4) {
      const g = groupAudio.slice(i, i + 4);
      if (g.length === 4) list.push(matchOf(g, true));
      else g.forEach((w) => list.push(listenPick(w, pool)));
    }
    return shuffle(list);
  }

  // Ngữ pháp: 10 câu cho một điểm ngữ pháp. level 1 dễ, 2 trung bình, 3 khó
  function grammarExercises(g, level) {
    const W = lessonWords(g.lessonNo);
    const pool = learnedWords();
    const list = [];
    const blankOf = (w) => {
      const re = new RegExp(w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      return w.ex.en.replace(re, '____');
    };
    if (level === 1 || level === 2) {
      const items = level === 1 ? W : W.slice(0, 5);
      items.forEach((w) => {
        const distract = pickDistract(w, 3, pool.length >= 4 ? pool : courseWords(), 'en');
        const fill = {
          kind: 'choose', title: 'Điền từ đúng', sub: g.pattern, big: blankOf(w),
          options: shuffle([w, ...distract]).map((x) => ({ id: x.id, label: x.en })), correctId: w.id, wordId: w.id,
        };
        list.push(fill);
        if (level === 2) {
          const otherVi = pickDistract(w, 3, W, 'ex');
          list.push({
            kind: 'choose', title: 'Chọn nghĩa đúng', sub: null, big: w.ex.en,
            options: shuffle([w, ...otherVi]).map((x) => ({ id: x.id, label: x.ex.vi })), correctId: w.id, wordId: w.id,
          });
        }
      });
    } else {
      W.forEach((w) => list.push({ kind: 'type_sentence', title: 'Dịch câu', prompt: w.ex.vi, expected: w.ex.en, wordId: w.id }));
    }
    return list;
  }

  // Luyện tập tự do: các câu đã học
  function practiceExercises(count) {
    const words = learnedWords().filter((w) => w.ex);
    const pool = learnedWords();
    const kinds = ['build_vi2en', 'build_en2vi', 'listen_build', 'type_sentence', 'speak_sentence'];
    const list = [];
    for (let i = 0; i < count && words.length; i++) {
      const w = words[i % words.length];
      const k = kinds[i % kinds.length];
      if (k === 'build_vi2en') list.push(buildFor(w, 'vi2en', pool));
      else if (k === 'build_en2vi') list.push(buildFor(w, 'en2vi', pool));
      else if (k === 'listen_build') list.push(listenBuild(w, pool));
      else if (k === 'type_sentence') list.push(typeSentence(w));
      else list.push(speakSentence(w));
    }
    return shuffle(list);
  }

  // Trắc nghiệm truyện: dùng lại khung bài chọn
  // Đáp án được xáo ngẫu nhiên; id vẫn là chỉ số gốc để nhận đúng đáp án
  const storyChoice = (q, qi) => ({
    kind: 'choose', title: 'Câu hỏi ' + (qi + 1), sub: q.q,
    options: shuffle(q.options.map((o, i) => i)).map((i) => ({ id: String(i), label: q.options[i] })),
    correctId: String(q.answer),
  });

  window.Ex = { render, lessonExercises, reviewExercises, grammarExercises, practiceExercises, storyChoice, ICON };
})();
