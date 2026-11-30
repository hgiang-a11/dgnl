/*
 * BÀI TẬP: vẽ từng dạng bài và hàm tạo bài (make.*).
 * Mỗi bài trả về { ok, words:[{id, ok}] } để ghi nhận mức ghi nhớ.
 */
(function () {
  'use strict';
  const { C, el, shuffle, pick, uniqBy, norm, fold, tokens, speechScore, getWord, grammarOf, lessonWords, Voice, Sfx, buzz } = window.Core;

  const ICON = {
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    speaker: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    slow: '<svg viewBox="0 0 24 24"><path d="M4 15c0-4 3-7 7-7 3 0 5 2 6 4h3l-2 3H6a2 2 0 0 1-2 0z" fill="currentColor"/><circle cx="17.5" cy="9" r="1.6" fill="currentColor"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cross: '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    gem: '<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" fill="#5ad1ff"/><path d="M2 9h20L12 21z" fill="#2f9be0"/><path d="M6 3l3 6h6l3-6" fill="#9be8ff"/></svg>',
    bulb: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const PRAISE = ['Chính xác!', 'Tuyệt vời!', 'Giỏi lắm!', 'Quá đỉnh!', 'Rất tốt!', 'Xuất sắc!'];

  // ---------- Thành phần dùng chung ----------
  function sayBtn(text, cls) {
    const b = el('button', { class: 'say ' + (cls || ''), 'aria-label': 'Nghe' }, el('span', { class: 'ico', html: ICON.speaker }));
    b.onclick = async (e) => {
      e.stopPropagation();
      b.classList.add('playing');
      await Voice.speak(text);
      b.classList.remove('playing');
    };
    return b;
  }
  function slowBtn(text) {
    const b = el('button', { class: 'say slow', 'aria-label': 'Nghe chậm' }, el('span', { class: 'ico', html: ICON.slow }));
    b.onclick = async (e) => { e.stopPropagation(); b.classList.add('playing'); await Voice.speak(text, 0.6); b.classList.remove('playing'); };
    return b;
  }
  const wave = () => el('span', { class: 'wave', 'aria-hidden': 'true' }, [8, 16, 24, 12, 20, 28, 14, 22, 10, 18, 26, 12].map((h, i) => el('i', { style: { height: h + 'px', '--d': i * 70 + 'ms' } })));
  const emojiCard = (e, small) => el('div', { class: 'emoji-card' + (small ? ' small' : '') }, el('span', { class: 'emoji-main' }, e), el('i', { class: 'spark s1' }), el('i', { class: 'spark s2' }), el('i', { class: 'spark s3' }));
  const audioHero = (text, autoplay) => {
    const node = el('div', { class: 'audio-hero' }, sayBtn(text, 'big'), wave(), slowBtn(text));
    if (autoplay !== false) setTimeout(() => { if (node.isConnected) Voice.speak(text); }, 450);
    return node;
  };
  const wordsOf = (ex, ok) => (ex.wordIds || (ex.wordId ? [ex.wordId] : [])).map((id) => ({ id, ok }));

  // ---------- Khung chung của mọi bài ----------
  let stage = null;
  function mount(root) {
    if (!stage) stage = document.getElementById('overlay');
    stage.replaceChildren(root);
    stage.hidden = false;
    document.body.classList.add('in-flow');
    stage.scrollTop = 0;
  }

  function shell(ex, ctx, resolve, o) {
    o = o || {};
    const bar = el('i', { style: { width: Math.round(ctx.progress * 100) + '%' } });
    const gemNum = el('b', {}, String(ctx.gem || 0));
    const gem = el('div', { class: 'gem' }, el('span', { class: 'gem-ico', html: ICON.gem }), gemNum);
    const top = el('header', { class: 'ex-top' },
      el('button', { class: 'icon-btn', 'aria-label': 'Thoát', onclick: () => ctx.onExit() }, el('span', { html: ICON.close })),
      el('div', { class: 'progress' }, bar), gem);
    const prompt = o.prompt ? el('div', { class: 'ex-prompt' }, o.say ? sayBtn(o.say, 'mini') : el('span', { class: 'bubble' }), el('span', { class: 'prompt-text' }, o.prompt)) : null;
    const body = el('div', { class: 'ex-body' });
    const main = el('button', { class: 'btn-main', disabled: true }, o.mainLabel || 'Kiểm tra');
    const foot = el('footer', { class: 'ex-foot' }, o.left || null, main, o.right || null);
    const fb = el('div', { class: 'fb', role: 'status' });
    const root = el('section', { class: 'ex enter' }, top,
      ctx.retry ? el('div', { class: 'retry-tag' }, '↻ Làm lại câu chưa đúng') : null,
      el('h1', { class: 'ex-title' }, ex.title), o.before || null, prompt, body, foot, fb);
    let finished = false;

    function feedback(ok, f) {
      return new Promise((done) => {
        const next = el('button', { class: 'btn-main fb-next' }, 'Tiếp tục');
        fb.replaceChildren(
          el('div', { class: 'fb-head' }, el('span', { class: 'fb-ico', html: ok ? ICON.check : ICON.cross }), el('b', {}, f.title || (ok ? pick(PRAISE) : 'Chưa đúng rồi'))),
          f.detail ? el('div', { class: 'fb-detail' }, f.detail, f.say ? sayBtn(f.say, 'mini') : null) : null,
          f.sub ? el('div', { class: 'fb-sub' }, f.sub) : null,
          next);
        fb.className = 'fb show ' + (ok ? 'ok' : 'bad');
        root.classList.add('has-fb');
        // Không tự chuyển câu: người học bấm "Tiếp tục" khi đã xem xong
        next.onclick = () => done();
        setTimeout(() => next.focus({ preventScroll: true }), 50);
      });
    }
    async function finish(ok, words, f) {
      if (finished) return;
      finished = true;
      f = f || {};
      if (!f.silent) { Sfx.play(ok ? 'ok' : 'bad'); buzz(ok ? 'ok' : 'bad'); }
      if (ok) {
        gemNum.textContent = String((ctx.gem || 0) + 1);
        gem.classList.add('bump');
        const streak = (ctx.combo || 0) + 1;
        if (streak >= 3) root.append(el('div', { class: 'combo' }, '🔥 ' + streak + ' câu đúng liên tiếp'));
      } else root.classList.add('shake-once');
      await feedback(ok, f);
      resolve({ ok, words: words || [] });
    }
    return { root, body, main, foot, finish, fb };
  }

  // ---------- Các dạng bài ----------
  // 1) Chọn đáp án: chạm để chọn (đổi được), bấm "Kiểm tra" để chấm
  function renderChoice(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell(ex, ctx, resolve, { prompt: ex.prompt, say: ex.say, mainLabel: 'Kiểm tra' });
      if (ex.passage) sh.body.append(el('div', { class: 'passage' }, ex.passage.map((l) => el('p', {}, l))));
      if (ex.big) sh.body.append(el('div', { class: 'big-text' }, ex.big));
      if (ex.emoji) sh.body.append(emojiCard(ex.emoji));
      if (ex.audio) sh.body.append(audioHero(ex.audio, ex.autoplay));
      if (ex.say && ex.autosay !== false) setTimeout(() => { if (sh.root.isConnected) Voice.speak(ex.say); }, 350);
      const long = ex.options.some((o) => o.label.length > 16);
      const grid = el('div', { class: 'opts' + (long ? ' one-col' : '') });
      let picked = null, locked = false;
      const btns = ex.options.map((o, i) => {
        const b = el('button', { class: 'opt', style: { '--i': i } }, el('span', {}, o.label));
        b.onclick = () => {
          if (locked) return;
          picked = o;
          btns.forEach((x) => x.classList.toggle('picked', x === b));
          Sfx.play('tap');
          sh.main.disabled = false;
        };
        grid.append(b);
        return b;
      });
      sh.body.append(grid);
      sh.main.onclick = () => {
        if (!picked || locked) return;
        locked = true;
        const ok = picked.id === ex.correctId;
        const mine = btns[ex.options.indexOf(picked)];
        mine.classList.remove('picked');
        mine.classList.add(ok ? 'right' : 'wrong');
        const right = ex.options.find((x) => x.id === ex.correctId);
        if (!ok) btns[ex.options.indexOf(right)].classList.add('right', 'reveal');
        btns.forEach((x) => { x.disabled = true; });
        sh.finish(ok, wordsOf(ex, ok), { detail: ok ? ex.explain || null : 'Đáp án: ' + right.label, say: ex.sayAfter, sub: ok ? null : ex.explain });
      };
      mount(sh.root);
    });
  }

  // 2) Ghép cặp (chữ hoặc âm thanh ↔ nghĩa)
  function renderMatch(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell(ex, ctx, resolve, { prompt: ex.prompt });
      sh.foot.hidden = true;
      const colL = el('div', { class: 'col' }), colR = el('div', { class: 'col' });
      sh.body.append(el('div', { class: 'match' }, colL, colR));
      const matched = new Set(), wrong = new Set();
      let sel = null;
      shuffle(ex.pairs).forEach((p, i) => {
        const b = el('button', { class: 'mt' + (ex.left === 'audio' ? ' audio' : ''), style: { '--i': i } },
          ex.left === 'audio' ? [el('span', { class: 'mt-ico', html: ICON.speaker }), wave()] : p.en);
        b.onclick = () => {
          if (matched.has(p.id)) return;
          if (sel) sel.b.classList.remove('sel');
          sel = { p, b };
          b.classList.add('sel');
          Sfx.play('tap');
          if (ex.left === 'audio') Voice.speak(p.en);
        };
        colL.append(b);
      });
      shuffle(ex.pairs).forEach((p, i) => {
        const b = el('button', { class: 'mt', style: { '--i': i + 0.5 } }, ex.right === 'en' ? p.en : p.vi);
        b.onclick = () => {
          if (!sel || matched.has(p.id)) return;
          const s = sel;
          sel = null;
          if (s.p.id === p.id) {
            matched.add(p.id);
            [s.b, b].forEach((x) => { x.classList.remove('sel'); x.classList.add('done'); x.disabled = true; });
            Sfx.play('pop');
            if (matched.size === ex.pairs.length) {
              setTimeout(() => sh.finish(wrong.size === 0, ex.pairs.map((q) => ({ id: q.id, ok: !wrong.has(q.id) })),
                { title: wrong.size ? 'Đã ghép xong' : 'Ghép đúng hết!', detail: wrong.size ? 'Có ' + wrong.size + ' cặp ghép sai ở lần đầu' : null, silent: false }), 350);
            }
          } else {
            wrong.add(s.p.id);
            [s.b, b].forEach((x) => x.classList.add('wrong'));
            Sfx.play('bad'); buzz('bad');
            setTimeout(() => [s.b, b].forEach((x) => x.classList.remove('wrong', 'sel')), 520);
          }
        };
        colR.append(b);
      });
      mount(sh.root);
    });
  }

  // 3) Nhập có gợi ý (Từ & nghĩa – dễ)
  function renderSuggest(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell(ex, ctx, resolve, { mainLabel: 'Kiểm tra' });
      const isEn = ex.dir === 'en2vi';
      sh.body.append(el('div', { class: 'word-hero' }, el('div', { class: 'word-big' }, ex.show), isEn ? sayBtn(ex.show, 'mini') : null));
      if (ex.emoji) sh.body.append(emojiCard(ex.emoji, true));
      const input = el('input', { class: 'field', type: 'text', placeholder: isEn ? 'Gõ nghĩa tiếng Việt…' : 'Gõ từ tiếng Anh…', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
      const list = el('div', { class: 'suggest' });
      const hint = el('div', { class: 'suggest-hint' }, 'Gõ vài chữ cái để hiện gợi ý từ các từ đã học');
      sh.body.append(el('div', { class: 'field-wrap' }, input), hint, list);
      const draw = () => {
        const q = fold(input.value);
        list.replaceChildren();
        hint.hidden = !!q;
        sh.main.disabled = !input.value.trim();
        if (!q) return;
        const m = ex.suggestions.filter((s) => fold(s).includes(q))
          .sort((a, b) => (fold(a).startsWith(q) ? 0 : 1) - (fold(b).startsWith(q) ? 0 : 1) || a.length - b.length).slice(0, 6);
        m.forEach((s, i) => list.append(el('button', { class: 'sug' + (fold(s) === fold(input.value) ? ' on' : ''), style: { '--i': i },
          onclick: () => { input.value = s; Sfx.play('tap'); draw(); } }, s)));
        if (!m.length) list.append(el('div', { class: 'suggest-none' }, 'Không có gợi ý phù hợp'));
      };
      input.addEventListener('input', draw);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !sh.main.disabled) sh.main.click(); });
      sh.main.onclick = () => {
        const v = input.value;
        const answers = isEn ? [ex.answer, ...ex.answer.split(',')].map((a) => fold(a)) : [norm(ex.answer)];
        const ok = isEn ? answers.includes(fold(v)) : answers.includes(norm(v));
        input.disabled = true;
        input.classList.add(ok ? 'right' : 'wrong');
        sh.finish(ok, wordsOf(ex, ok), { detail: ok ? null : 'Đáp án: ' + ex.answer, say: isEn ? ex.show : ex.answer });
      };
      mount(sh.root);
      setTimeout(() => input.focus(), 300);
    });
  }

  // 4) Gõ chữ (từ hoặc câu)
  function renderType(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell(ex, ctx, resolve, { prompt: ex.prompt, say: ex.say, mainLabel: 'Kiểm tra' });
      const long = ex.answer.includes(' ') && ex.answer.length > 14;
      if (ex.emoji) sh.body.append(emojiCard(ex.emoji, true));
      if (ex.audio) sh.body.append(audioHero(ex.audio));
      const input = long
        ? el('textarea', { class: 'field long', rows: 3, placeholder: 'Viết câu tiếng Anh…' })
        : el('input', { class: 'field', type: 'text', placeholder: 'Viết bằng tiếng Anh…' });
      ['autocomplete', 'autocapitalize', 'autocorrect'].forEach((a) => input.setAttribute(a, 'off'));
      input.setAttribute('spellcheck', 'false');
      const slots = long ? null : el('div', { class: 'slots', 'aria-hidden': 'true' });
      const drawSlots = () => {
        if (!slots) return;
        const typed = input.value;
        slots.replaceChildren(...[...ex.answer].map((ch, i) => (ch === ' ' ? el('i', { class: 'gap' })
          : el('i', { class: typed[i] ? 'f' : '' }, typed[i] || ''))));
      };
      let hints = 0;
      const hintBox = el('div', { class: 'hint-box' });
      const hintBtn = el('button', { class: 'chip-btn', onclick: () => {
        hints++;
        const words = ex.answer.split(' ');
        hintBox.textContent = long ? 'Gợi ý: ' + words.slice(0, Math.min(words.length, hints)).join(' ') + ' …'
          : 'Gợi ý: ' + ex.answer.slice(0, Math.min(ex.answer.length - 1, hints)) + '…';
        Sfx.play('tap');
      } }, el('span', { class: 'ico', html: ICON.bulb }), 'Trợ giúp');
      sh.body.append(el('div', { class: 'field-wrap' }, input), slots, el('div', { class: 'hint-row' }, hintBtn), hintBox);
      drawSlots();
      input.addEventListener('input', () => { sh.main.disabled = !input.value.trim(); drawSlots(); });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !long && !sh.main.disabled) sh.main.click(); });
      sh.main.onclick = () => {
        const accept = (ex.accept || [ex.answer]).map(norm);
        const ok = accept.includes(norm(input.value));
        input.disabled = true;
        input.classList.add(ok ? 'right' : 'wrong');
        sh.finish(ok, wordsOf(ex, ok), { detail: ok ? null : 'Đáp án: ' + ex.answer, sub: ex.answerVi || null, say: ex.answer });
      };
      mount(sh.root);
      setTimeout(() => input.focus(), 300);
    });
  }

  // 5) Đoạn văn điền ô trống (Từ & nghĩa – khó)
  function renderCloze(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell(ex, ctx, resolve, { prompt: 'Chạm vào ô màu, gõ từ tiếng Anh có nghĩa đó', mainLabel: 'Xác nhận' });
      const results = new Map();
      let active = 0;
      const boxes = [];
      const para = el('div', { class: 'cloze' });
      ex.items.forEach((it, i) => {
        const box = el('button', { class: 'cbox', onclick: () => setActive(i) }, it.vi);
        boxes.push(box);
        para.append(el('span', { class: 'csent' }, it.before, box, it.after, ' '));
      });
      const label = el('div', { class: 'cloze-label' });
      const input = el('input', { class: 'field', type: 'text', placeholder: 'Gõ từ tiếng Anh…', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
      const count = el('div', { class: 'cloze-count' });
      sh.body.append(para, el('div', { class: 'cloze-editor' }, label, el('div', { class: 'field-wrap' }, input), count));
      function setActive(i) {
        if (results.has(i)) return;
        active = i;
        boxes.forEach((b, j) => b.classList.toggle('active', j === i));
        label.textContent = 'Ô ' + (i + 1) + ': "' + ex.items[i].vi + '" trong tiếng Anh là gì?';
        input.value = '';
        sh.main.disabled = true;
        input.focus();
      }
      const drawCount = () => { count.textContent = 'Đã điền ' + results.size + '/' + ex.items.length; };
      input.addEventListener('input', () => { sh.main.disabled = !input.value.trim(); });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !sh.main.disabled) sh.main.click(); });
      sh.main.onclick = () => {
        const it = ex.items[active];
        const ok = it.accept.map(norm).includes(norm(input.value));
        results.set(active, ok);
        const b = boxes[active];
        b.textContent = it.answer;
        b.classList.remove('active');
        b.classList.add(ok ? 'ok' : 'bad');
        b.disabled = true;
        Sfx.play(ok ? 'pop' : 'bad');
        if (!ok) buzz('bad');
        drawCount();
        const next = ex.items.findIndex((_, j) => !results.has(j));
        if (next >= 0) { setActive(next); return; }
        input.disabled = true;
        const right = [...results.values()].filter(Boolean).length;
        const allOk = right === ex.items.length;
        sh.finish(allOk, ex.items.map((x, j) => ({ id: x.wordId, ok: results.get(j) })),
          { title: allOk ? 'Hoàn hảo!' : 'Đúng ' + right + '/' + ex.items.length + ' ô', detail: allOk ? null : 'Ô sai đã hiện đáp án đúng', auto: allOk });
      };
      drawCount();
      mount(sh.root);
      setTimeout(() => setActive(0), 300);
    });
  }

  // 6) Ghép câu bằng các mảnh
  function renderBuild(ex, ctx) {
    return new Promise((resolve) => {
      const shared = ctx.shared || { tips: new Set() };
      const tipBox = ex.tip ? el('div', { class: 'tip' }, el('div', { class: 'tip-t' }, '📘 ' + ex.tip.title), el('div', { class: 'tip-b' }, ex.tip.text)) : null;
      const firstTip = !!ex.tip && !shared.tips.has(ex.tip.title);
      const sh = shell(ex, ctx, resolve, { prompt: ex.prompt, say: ex.say, mainLabel: 'Kiểm tra', before: firstTip ? tipBox : null });
      if (ex.tip && !firstTip) {
        // Đã xem ngữ pháp ở câu trước: ẩn để câu thoáng hơn, bấm nếu muốn xem lại
        tipBox.hidden = true;
        sh.body.append(el('button', { class: 'chip-btn tip-toggle', onclick: () => { tipBox.hidden = !tipBox.hidden; } }, '📘 Xem lại ngữ pháp'), tipBox);
      }
      if (ex.audio) sh.body.append(audioHero(ex.audio));
      const answer = el('div', { class: 'answer-row' });
      const bank = el('div', { class: 'bank' });
      sh.body.append(answer, bank);
      const chosen = [];
      let locked = false;
      const chips = ex.bank.map((t, i) => el('button', { class: 'chip', style: { '--i': i }, onclick: () => {
        if (locked) return;
        chips[i].classList.add('used'); chosen.push(i); Sfx.play('tap'); draw();
      } }, t));
      chips.forEach((c) => bank.append(c));
      function draw() {
        answer.replaceChildren(...chosen.map((i) => el('button', { class: 'chip on', onclick: () => {
          if (locked) return;
          chosen.splice(chosen.indexOf(i), 1); chips[i].classList.remove('used'); Sfx.play('tap'); draw();
        } }, ex.bank[i])));
        if (!chosen.length) answer.append(el('span', { class: 'placeholder' }, 'Chạm vào các mảnh bên dưới để ghép'));
        sh.main.disabled = !chosen.length;
      }
      draw();
      sh.main.onclick = () => {
        locked = true;
        const ok = norm(chosen.map((i) => ex.bank[i]).join(' ')) === norm(ex.answer);
        if (ex.tip) shared.tips.add(ex.tip.title);
        answer.classList.add(ok ? 'right' : 'wrong');
        sh.finish(ok, wordsOf(ex, ok), { detail: ok ? null : 'Đáp án: ' + ex.answer, sub: ex.answerVi || null, say: ex.sayAnswer });
      };
      mount(sh.root);
    });
  }

  // Trạng thái bộ nhận giọng nói (dùng chung cho các bài nói)
  function voiceStatusText(s) {
    return { checking: 'Đang chuẩn bị bộ nhận giọng nói…', loading: 'Đang mở bộ nhận giọng nói Vosk (lần đầu có thể mất 10–30 giây)…', ready: 'Bấm micro rồi đọc to, rõ ràng', missing: 'Máy chưa có bộ nhận giọng nói. Hãy tự đánh giá bên dưới.', error: 'Không mở được bộ nhận giọng nói. Hãy tự đánh giá bên dưới.' }[s] || 'Bấm micro rồi đọc to, rõ ràng';
  }
  // Diễn giải kết quả nghe cho người học
  function explainFail(r) {
    if (r === null) return voiceStatusText(Voice.state === 'unknown' ? 'missing' : Voice.state);
    if (r.error === 'mic') return 'Ứng dụng chưa được dùng micro. Vào Cài đặt điện thoại → Ứng dụng → Học Tiếng Anh → Quyền → bật Micro.';
    const m = (r.message || '').toLowerCase();
    if (/network|server/.test(m)) return 'Bộ nhận giọng nói của Android cần mạng hoặc gói tiếng Anh ngoại tuyến. Hãy bật mạng, hoặc chọn Vosk trong Cài đặt → Giọng nói.';
    return 'Không nhận được giọng nói (' + (r.message || 'lỗi') + '). Hãy tự đánh giá bên dưới.';
  }
  function micButton(onTap) {
    const ring = el('span', { class: 'mic-ring' });
    const b = el('button', { class: 'mic', 'aria-label': 'Ghi âm' }, ring, el('span', { class: 'ico', html: ICON.mic }));
    b.onclick = onTap;
    b.level = (v) => b.style.setProperty('--lvl', String(v));
    return b;
  }
  const bestScore = (expected, alts) => alts.reduce((m, a) => Math.max(m, speechScore(expected, a)), 0);
  const bestAlt = (expected, alts) => alts.slice().sort((x, y) => speechScore(expected, y) - speechScore(expected, x))[0] || '';

  // 7) Nói: đọc từ hoặc câu, máy chấm % đúng
  function renderSpeak(ex, ctx) {
    return new Promise((resolve) => {
      const skip = el('button', { class: 'btn-ghost', onclick: () => sh.finish(true, [], { title: 'Đã bỏ qua', detail: 'Bài nói này không tính điểm', silent: true }) }, 'Bỏ qua');
      const sh = shell(ex, ctx, resolve, { mainLabel: 'Tiếp tục', left: skip });
      sh.body.append(el('div', { class: 'speak-card' },
        el('div', { class: ex.sentence ? 'speak-sentence' : 'word-big' }, ex.text),
        ex.ipa ? el('div', { class: 'ipa' }, ex.ipa) : null,
        ex.vi ? el('div', { class: 'speak-vi' }, ex.vi) : null,
        ex.allowListen ? el('div', { class: 'speak-listen' }, sayBtn(ex.text, 'mini'), el('span', {}, 'Nghe mẫu')) : el('div', { class: 'speak-note' }, 'Tự đọc, không nghe mẫu')));
      const score = el('div', { class: 'score-ring' }, el('b', {}, '–'), el('small', {}, 'điểm'));
      const status = el('div', { class: 'status' }, 'Bấm micro rồi đọc to, rõ ràng');
      const heard = el('div', { class: 'heard' });
      const self = el('div', { class: 'self', hidden: true },
        el('button', { class: 'opt right-soft', onclick: () => selfCheck(true) }, '👍 Tôi đọc đúng'),
        el('button', { class: 'opt wrong-soft', onclick: () => selfCheck(false) }, '👎 Chưa đúng'));
      let best = -1, busy = false;
      const mic = micButton(async () => {
        if (busy) { Voice.stopListen(); return; }
        busy = true;
        mic.classList.add('rec');
        status.textContent = 'Đang nghe… đọc xong máy tự dừng (hoặc bấm micro lần nữa)';
        const r = await Voice.listen({ maxMs: ex.sentence ? 9000 : 5000, onLevel: mic.level });
        busy = false;
        mic.classList.remove('rec');
        mic.level(0);
        if (!r || r.error) { status.textContent = explainFail(r); self.hidden = false; return; }
        const sc = bestScore(ex.text, r.alts);
        best = Math.max(best, sc);
        showScore(sc);
        heard.textContent = r.text ? 'Máy nghe được: "' + bestAlt(ex.text, r.alts) + '"' : 'Máy chưa nghe rõ, hãy nói gần micro hơn';
        status.textContent = sc >= 70 ? 'Tốt lắm! Bấm Tiếp tục, hoặc thử lại để cao điểm hơn' : 'Thử đọc lại chậm và rõ hơn nhé';
        sh.main.disabled = false;
      });
      function showScore(v) {
        score.querySelector('b').textContent = v + '%';
        score.style.setProperty('--p', String(v));
        score.className = 'score-ring show ' + (v >= 70 ? 'good' : 'low');
        Sfx.play(v >= 70 ? 'ok' : 'tap');
      }
      function selfCheck(ok) { best = ok ? 100 : 0; self.hidden = true; showScore(best); status.textContent = ok ? 'Bạn tự đánh giá: đọc đúng' : 'Bạn tự đánh giá: chưa đúng'; sh.main.disabled = false; }
      const onState = (st) => { if (!busy && Voice.engineUsed === 'vosk') status.textContent = voiceStatusText(st); };
      Voice.listeners.add(onState);
      sh.body.append(el('div', { class: 'mic-zone' }, mic, score), status, heard, self);
      sh.main.onclick = () => {
        Voice.listeners.delete(onState);
        const ok = best >= 70;
        sh.finish(ok, wordsOf(ex, ok), { title: ok ? 'Phát âm tốt!' : 'Cần luyện thêm', detail: 'Điểm cao nhất: ' + Math.max(0, best) + '%', silent: true });
      };
      if (ex.allowListen && ex.autoplay) setTimeout(() => { if (sh.root.isConnected) Voice.speak(ex.text); }, 450);
      mount(sh.root);
    });
  }

  // 8) Trả lời câu hỏi bằng giọng nói (Tổng hợp – khó)
  function renderOpenSpeak(ex, ctx) {
    return new Promise((resolve) => {
      const skip = el('button', { class: 'btn-ghost', onclick: () => sh.finish(true, [], { title: 'Đã bỏ qua', silent: true }) }, 'Bỏ qua');
      const sh = shell(ex, ctx, resolve, { mainLabel: 'Tiếp tục', left: skip });
      const sample = el('div', { class: 'sample', hidden: true }, el('b', {}, 'Trả lời mẫu: '), ex.sample, sayBtn(ex.sample, 'mini'));
      sh.body.append(el('div', { class: 'question-card' },
        el('div', { class: 'q-en' }, ex.question, sayBtn(ex.question, 'mini')),
        el('div', { class: 'q-vi' }, ex.vi),
        el('div', { class: 'q-note' }, 'Trả lời khoảng 3 câu bằng tiếng Anh'),
        el('button', { class: 'chip-btn', onclick: () => { sample.hidden = !sample.hidden; } }, el('span', { class: 'ico', html: ICON.bulb }), 'Xem gợi ý'), sample));
      const status = el('div', { class: 'status' }, 'Bấm micro rồi trả lời');
      const heard = el('div', { class: 'heard big' });
      const self = el('div', { class: 'self', hidden: true },
        el('button', { class: 'opt right-soft', onclick: () => done(true) }, '👍 Tôi đã trả lời'),
        el('button', { class: 'opt wrong-soft', onclick: () => done(false) }, '👎 Chưa trả lời được'));
      let ok = false, busy = false;
      const mic = micButton(async () => {
        if (busy) { Voice.stopListen(); return; }
        busy = true;
        mic.classList.add('rec');
        status.textContent = 'Đang nghe… nói xong máy tự dừng (hoặc bấm micro lần nữa)';
        const r = await Voice.listen({ maxMs: 20000, onLevel: mic.level, free: true });
        busy = false;
        mic.classList.remove('rec'); mic.level(0);
        if (!r || r.error) { status.textContent = explainFail(r); self.hidden = false; return; }
        const n = tokens(r.text).length;
        ok = n >= 6;
        heard.textContent = r.text ? '"' + r.text + '"' : '';
        status.textContent = ok ? 'Tuyệt! Bạn đã nói ' + n + ' từ.' : 'Mới nghe được ' + n + ' từ. Hãy nói dài hơn (khoảng 3 câu).';
        sh.main.disabled = false;
        Sfx.play(ok ? 'ok' : 'tap');
      });
      function done(v) { ok = v; self.hidden = true; sh.main.disabled = false; sh.main.click(); }
      sh.body.append(el('div', { class: 'mic-zone' }, mic), status, heard, self);
      sh.main.onclick = () => sh.finish(ok, [], { title: ok ? 'Câu trả lời tốt!' : 'Cố gắng nói dài hơn nhé', detail: 'Trả lời mẫu: ' + ex.sample, say: ex.sample, silent: true });
      setTimeout(() => { if (sh.root.isConnected) Voice.speak(ex.question); }, 450);
      mount(sh.root);
    });
  }

  // 9) Thẻ giới thiệu (ngữ pháp, đoạn văn) – không tính điểm
  function renderInfo(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell(ex, ctx, resolve, { mainLabel: ex.button || 'Bắt đầu' });
      sh.main.disabled = false;
      sh.body.append(ex.node());
      sh.main.onclick = () => resolve({ ok: true, words: [], info: true });
      mount(sh.root);
    });
  }

  function render(ex, ctx) {
    const fn = { choice: renderChoice, match: renderMatch, suggest: renderSuggest, type: renderType, cloze: renderCloze,
      build: renderBuild, speak: renderSpeak, openSpeak: renderOpenSpeak, info: renderInfo }[ex.kind];
    return Promise.race([fn(ex, ctx), ctx.exit]);
  }

  // ================= Hàm tạo bài =================
  const allCourse = () => C.lessons.flatMap((l) => lessonWords(l.no));
  function distract(target, n, pool, key) {
    const src = pool.length > n + 2 ? pool : pool.concat(allCourse());
    const seen = new Set([norm(target[key])]);
    const out = [];
    for (const w of shuffle(src)) {
      if (w.id === target.id || seen.has(norm(w[key]))) continue;
      seen.add(norm(w[key])); out.push(w);
      if (out.length === n) break;
    }
    return out;
  }
  const opts = (w, others, key) => shuffle([w, ...others]).map((x) => ({ id: x.id, label: x[key] }));
  const tipOf = (w) => { const g = grammarOf(w.grammarId); return g ? { title: g.title, text: g.tip } : null; };

  const make = {
    choiceEnVi: (w, pool) => ({ kind: 'choice', title: 'Chọn nghĩa đúng', prompt: w.en, say: w.en, emoji: w.emoji, options: opts(w, distract(w, 3, pool, 'vi'), 'vi'), correctId: w.id, wordId: w.id }),
    choiceViEn: (w, pool) => ({ kind: 'choice', title: 'Chọn từ tiếng Anh', prompt: w.vi, emoji: w.emoji, options: opts(w, distract(w, 3, pool, 'en'), 'en'), correctId: w.id, wordId: w.id, sayAfter: w.en }),
    listenPick: (w, pool) => ({ kind: 'choice', title: 'Nghe và chọn từ', audio: w.en, options: opts(w, distract(w, 3, pool, 'en'), 'en'), correctId: w.id, wordId: w.id }),
    listenMeaning: (w, pool) => ({ kind: 'choice', title: 'Nghe và chọn nghĩa', audio: w.en, options: opts(w, distract(w, 3, pool, 'vi'), 'vi'), correctId: w.id, wordId: w.id, sayAfter: w.en }),
    match: (words, left, right) => ({ kind: 'match', title: left === 'audio' ? 'Nghe và ghép từ' : 'Ghép từ tương ứng', left: left || 'text', right: right || 'vi',
      pairs: words.map((w) => ({ id: w.id, en: w.en, vi: w.vi })) }),
    suggest: (w, dir, pool) => ({ kind: 'suggest', title: dir === 'en2vi' ? 'Nghĩa tiếng Việt là gì?' : 'Từ tiếng Anh là gì?', dir,
      show: dir === 'en2vi' ? w.en : w.vi, answer: dir === 'en2vi' ? w.vi : w.en, emoji: w.emoji, wordId: w.id,
      suggestions: uniqBy(pool.concat([w]), (x) => (dir === 'en2vi' ? x.vi : x.en)).map((x) => (dir === 'en2vi' ? x.vi : x.en)) }),
    typeWord: (w) => ({ kind: 'type', title: 'Viết từ tiếng Anh', prompt: w.vi, emoji: w.emoji, answer: w.en, wordId: w.id }),
    dictation: (w) => ({ kind: 'type', title: 'Nghe và viết lại', audio: w.en, answer: w.en, answerVi: w.vi, wordId: w.id }),
    build: (w, dir, pool) => {
      const toEn = dir === 'vi2en';
      const right = toEn ? w.ex.enChunks : w.ex.viChunks;
      const others = shuffle(pool.filter((x) => x.id !== w.id && x.ex).flatMap((x) => (toEn ? x.ex.enChunks : x.ex.viChunks)))
        .filter((c) => !right.includes(c));
      return { kind: 'build', title: 'Ghép thành câu', prompt: toEn ? w.ex.vi : w.ex.en, say: toEn ? null : w.ex.en,
        answer: right.join(' '), answerVi: toEn ? null : w.ex.en, sayAnswer: w.ex.en, bank: shuffle(right.concat([...new Set(others)].slice(0, 2))), tip: tipOf(w), wordId: w.id };
    },
    listenBuild: (w, pool) => {
      const others = shuffle(pool.filter((x) => x.id !== w.id && x.ex).flatMap((x) => x.ex.enChunks)).filter((c) => !w.ex.enChunks.includes(c));
      return { kind: 'build', title: 'Bạn nghe thấy gì?', audio: w.ex.en, answer: w.ex.en, answerVi: w.ex.vi, bank: shuffle(w.ex.enChunks.concat([...new Set(others)].slice(0, 2))), wordId: w.id };
    },
    typeSentence: (w) => ({ kind: 'type', title: 'Dịch sang tiếng Anh', prompt: w.ex.vi, answer: w.ex.en, wordId: w.id }),
    speakWord: (w, mode) => ({ kind: 'speak', title: mode === 'mid' ? 'Tự đọc từ này' : 'Nghe rồi đọc theo', text: w.en, ipa: w.ipa, vi: w.vi,
      allowListen: mode !== 'mid', autoplay: mode !== 'mid', wordId: w.id }),
    speakSentence: (w) => ({ kind: 'speak', title: 'Đọc to câu này', text: w.ex.en, vi: w.ex.vi, sentence: true, allowListen: true, autoplay: false, wordId: w.id }),
    cloze: (items) => ({ kind: 'cloze', title: 'Điền từ vào đoạn văn', items }),
    listenLine: (seg, others) => {
      const wrong = shuffle(others.filter((o) => o.vi !== seg.vi)).slice(0, 3).map((o) => o.vi);
      const all = shuffle([seg.vi, ...wrong]);
      return { kind: 'choice', title: 'Nghe và chọn nghĩa của câu', audio: seg.en, options: all.map((v, i) => ({ id: 'o' + i, label: v })),
        correctId: 'o' + all.indexOf(seg.vi), wordIds: seg.wordIds || [], explain: seg.en };
    },
    question: (q, extra) => Object.assign({ kind: 'choice', title: 'Câu hỏi', prompt: q.q,
      options: q.options.map((o, i) => ({ id: 'o' + i, label: o })), correctId: 'o' + q.options.indexOf(q.answer), wordIds: q.wordIds || [] }, extra || {}),
    openSpeak: (ask) => ({ kind: 'openSpeak', title: 'Trả lời câu hỏi', question: ask.q, vi: ask.vi, sample: ask.sample }),
    // Ngữ pháp
    gFill: (g, w, pool) => {
      const parts = window.Gen.split(w.ex.en, w);
      return { kind: 'choice', title: 'Điền từ đúng theo cấu trúc', prompt: g.pattern, big: parts.before + '_____' + parts.after,
        options: opts(w, distract(w, 3, pool, 'en'), 'en'), correctId: w.id, wordId: w.id, gid: g.id, explain: w.ex.vi, sayAfter: w.ex.en };
    },
    gMeaning: (g, w, sameLesson) => {
      const others = shuffle(sameLesson.filter((x) => x.id !== w.id && x.ex.vi !== w.ex.vi)).slice(0, 3);
      return { kind: 'choice', title: 'Chọn nghĩa đúng của câu', prompt: g.pattern, big: w.ex.en, say: w.ex.en, autosay: false,
        options: shuffle([w, ...others]).map((x) => ({ id: x.id, label: x.ex.vi })), correctId: w.id, wordId: w.id, gid: g.id };
    },
    gTranslate: (g, w) => ({ kind: 'type', title: 'Viết câu tiếng Anh theo cấu trúc', prompt: w.ex.vi, answer: w.ex.en, wordId: w.id, gid: g.id }),
    gIntro: (g) => ({ kind: 'info', title: 'Cấu trúc: ' + g.title, button: 'Bắt đầu 10 câu', node: () => el('div', { class: 'gram-card' },
      el('div', { class: 'gram-pattern' }, g.pattern),
      el('p', { class: 'gram-explain' }, g.explain),
      el('div', { class: 'tip' }, el('div', { class: 'tip-b' }, g.tip)),
      el('div', { class: 'gram-ex' }, g.examples.map((e) => el('div', { class: 'gram-ex-row' }, sayBtn(e.en, 'mini'), el('div', {}, el('b', {}, e.en), el('small', {}, e.vi)))))) }),
  };

  window.Ex = { render, make, ICON, sayBtn, emojiCard, wave, mount, explainFail, micButton };
})();
