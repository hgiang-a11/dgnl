/*
 * BÀI TẬP: vẽ từng dạng bài và hàm tạo bài (make.*).
 * Mỗi bài trả về { ok, words:[{id, ok}] } để ghi nhận mức ghi nhớ.
 */
(function () {
  'use strict';
  const { C, el, pic, shuffle, pick, uniqBy, norm, fold, tokens, SPEECH, scoreHeard, speechPass, speechUnits, getWord, grammarOf, lessonWords, Voice, Sfx, buzz } = window.Core;

  const ICON = {
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    speaker: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    slow: '<svg viewBox="0 0 24 24"><path d="M4 15c0-4 3-7 7-7 3 0 5 2 6 4h3l-2 3H6a2 2 0 0 1-2 0z" fill="currentColor"/><circle cx="17.5" cy="9" r="1.6" fill="currentColor"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cross: '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    gem: '<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" fill="#5ad1ff"/><path d="M2 9h20L12 21z" fill="#2f9be0"/><path d="M6 3l3 6h6l3-6" fill="#9be8ff"/></svg>',
    skip: '<svg viewBox="0 0 24 24"><path d="M6 6l7 6-7 6zM14 6l7 6-7 6z" fill="currentColor"/></svg>',
    mute: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    translate: '<svg viewBox="0 0 24 24"><path d="M3 5h9M7.5 3v2M5 5c.6 3.2 2.6 5.8 5.5 7.4M10 5c-.9 3.6-3.4 6.5-7 8.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12.5 21l4-10 4 10M14 17.5h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24"><path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
    bookmarkOn: '<svg viewBox="0 0 24 24"><path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
    bulb: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const PRAISE = ['Chính xác!', 'Tuyệt vời!', 'Giỏi lắm!', 'Quá đỉnh!', 'Rất tốt!', 'Xuất sắc!'];

  // ---------- Thành phần dùng chung ----------
  // ---------- Chữ sáng dần theo lời đọc ----------
  // Máy đọc không báo đang đọc tới từ nào, nên ước lượng theo số âm tiết của từng từ và tốc độ đọc.
  // Lúc chưa đọc chữ vẫn sáng bình thường; khi bắt đầu đọc thì mờ đi rồi sáng dần từng từ; đọc xong sáng hết.
  const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const syl = (w) => { const x = w.toLowerCase().replace(/[^a-z]/g, ''); return Math.max(1, (x.match(/[aeiouy]+/g) || []).length - (/[^aeiouy]e$/.test(x) && x.length > 3 ? 1 : 0)); };
  function karWords(node, text) {
    text.split(/(\s+)/).forEach((p) => { if (p) node.append(/^\s+$/.test(p) ? p : el('span', { class: 'kw' }, p)); });
    return node;
  }
  const karText = (text) => karWords(el('span', { class: 'kar', 'data-kar': norm(text) }), text);
  let karSeq = 0;
  function karaoke(text, rate) {
    const seq = ++karSeq, key = norm(text);
    const all = [...document.querySelectorAll('.kar')];
    const nodes = all.filter((n) => n.dataset.kar === key);
    const lightAll = (n) => { n.classList.remove('run'); n.querySelectorAll('.kw').forEach((w) => w.classList.add('on')); };
    all.filter((n) => !nodes.includes(n)).forEach(lightAll);
    if (!nodes.length || reduceMotion()) return () => {};
    const per = 250 / (rate || window.Core.S.set.rate || 0.9);
    const words = [...nodes[0].querySelectorAll('.kw')].map((w) => w.textContent);
    let t = 220;
    const times = words.map((w) => { const at = t; t += syl(w) * per + (/[.!?]$/.test(w) ? 320 : /[,;:]$/.test(w) ? 200 : 40); return at; });
    nodes.forEach((n) => { n.classList.add('run'); n.querySelectorAll('.kw').forEach((w) => w.classList.remove('on')); });
    const timers = times.map((at, i) => setTimeout(() => {
      if (seq !== karSeq) return;
      nodes.forEach((n) => { const w = n.querySelectorAll('.kw')[i]; if (w) w.classList.add('on'); });
    }, at));
    return () => { timers.forEach(clearTimeout); if (seq === karSeq) nodes.forEach(lightAll); };
  }
  async function speak(text, rate) {
    const end = karaoke(text, rate);
    try { await Voice.speak(text, rate); } finally { end(); }
  }

  function sayBtn(text, cls) {
    const b = el('button', { class: 'say ' + (cls || ''), 'aria-label': 'Nghe' }, el('span', { class: 'ico', html: ICON.speaker }));
    b.onclick = async (e) => {
      e.stopPropagation();
      b.classList.add('playing');
      await speak(text);
      b.classList.remove('playing');
    };
    return b;
  }
  // Sóng âm: đứng yên, chỉ chuyển động khi đang phát (lớp "playing" ở ô chứa nó)
  const wave = () => el('span', { class: 'wave', 'aria-hidden': 'true' }, [8, 16, 24, 12, 20, 28, 14, 22, 10, 18, 26, 12].map((h, i) => el('i', { style: { height: h + 'px', '--d': i * 70 + 'ms' } })));
  const emojiCard = (e, small) => el('div', { class: 'emoji-card' + (small ? ' small' : '') }, el('span', { class: 'emoji-main' }, pic(e)), el('i', { class: 'spark s1' }), el('i', { class: 'spark s2' }), el('i', { class: 'spark s3' }));
  // Phát âm có hiệu ứng (sóng, nút sáng) chỉ trong lúc đang đọc
  let playSeq = 0;
  async function playWith(host, text, rate) {
    const t = ++playSeq;
    document.querySelectorAll('.playing').forEach((x) => x.classList.remove('playing'));
    Voice.stop();
    host.classList.add('playing');
    await speak(text, rate);
    if (t === playSeq) host.classList.remove('playing');
  }
  // Nghĩa tiếng Việt của một câu. Câu có sẵn nghĩa thì hiện luôn. Bài AI không kèm nghĩa: hiện "Đang dịch…",
  // gọi translate(line) (trả về Promise nghĩa tiếng Việt) rồi điền vào. Lỗi thì hiện câu báo (e.viMsg), chạm lại để thử lại.
  function fillVi(target, line, translate) {
    if (line.vi || !translate) { target.textContent = line.vi || ''; return; }
    target.replaceChildren(el('span', { class: 'muted' }, 'Đang dịch…'));
    if (!line._tr) line._tr = translate(line).then((v) => { line.vi = v; return v; }).finally(() => { line._tr = null; });
    line._tr.then((v) => { target.textContent = v; },
      (e) => { target.replaceChildren(el('span', { class: 'muted' }, (e && e.viMsg) || 'Chưa dịch được câu này. Chạm lại để thử lại.')); });
  }
  const audioHero = (text, autoplay) => {
    const node = el('div', { class: 'audio-hero' });
    const big = el('button', { class: 'say big', 'aria-label': 'Nghe' }, el('span', { class: 'ico', html: ICON.speaker }));
    const slow = el('button', { class: 'say slow', 'aria-label': 'Nghe chậm' }, el('span', { class: 'ico', html: ICON.slow }));
    big.onclick = (e) => { e.stopPropagation(); playWith(node, text); };
    slow.onclick = (e) => { e.stopPropagation(); playWith(node, text, 0.6); };
    node.append(big, wave(), slow);
    if (autoplay !== false) setTimeout(() => { if (node.isConnected) playWith(node, text); }, 450);
    return node;
  };
  // Viết tắt → viết đầy đủ để so câu gõ (I'm fine = I am fine)
  const expand = (t) => norm(t).split(' ').map((w) => window.Core.CONTRACTIONS[w] || w).join(' ');
  const wordsOf = (ex, ok) => (ex.wordIds || (ex.wordId ? [ex.wordId] : [])).map((id) => ({ id, ok }));
  const posName = (w) => (w && w.pos && C.posNames && C.posNames[w.pos]) || '';

  // ---------- Khung chung của mọi bài: cao đúng một màn hình, không trượt ----------
  // [thoát · tiến độ · (bài nghe) nút "Không nghe được"] [tiêu đề] [vùng giữa căn dọc] [đáp án / bàn phím] [nút chính]
  let overlay = null;
  function mount(root) {
    if (!overlay) overlay = document.getElementById('overlay');
    overlay.replaceChildren(root);
    overlay.hidden = false;
    document.body.classList.add('in-flow');
    overlay.scrollTop = 0;
  }
  // Tắt bài nghe tạm thời (người học bấm "Không nghe được"), giữ trong 15 phút.
  // Trong Bài tập kiểm tra (exam.js) luôn tính là nghe được: không có nút này, góc phải là đồng hồ đếm ngược.
  let muteUntil = 0;
  let examOn = false;
  const muted = () => !examOn && Date.now() < muteUntil;
  const examMode = (on) => { examOn = !!on; };

  function shell(ex, ctx, resolve, o) {
    o = o || {};
    let finished = false;
    const bar = el('i', { style: { width: Math.round(ctx.progress * 100) + '%' } });
    // Góc phải (thay cho kim cương): nút "Không nghe được" ở bài nghe. Bấm là đổi ngay tại chỗ, không chuyển cảnh
    const toggleMute = (on) => {
      if (finished) return;
      muteUntil = on ? Date.now() + 15 * 60 * 1000 : 0;
      Voice.stop();
      Sfx.play('tap');
      finished = true;
      resolve({ redo: true });
    };
    // Một nút vuông như nút X: hình loa = đang nghe được (bấm để chuyển sang làm bằng chữ); loa bị chặn = đang tắt nghe.
    // Bài kiểm tra (ctx.exam): đúng chỗ này là đồng hồ đếm ngược của cả bài, không có nút loa.
    const corner = ctx.exam ? ctx.exam.timer()
      : o.listen
      ? (muted()
        ? el('button', { class: 'icon-btn mute-btn on', 'aria-label': 'Nghe được rồi', title: 'Nghe được rồi', onclick: () => toggleMute(false) }, el('span', { html: ICON.mute }))
        : el('button', { class: 'icon-btn mute-btn', 'aria-label': 'Không nghe được', title: 'Không nghe được', onclick: () => toggleMute(true) }, el('span', { html: ICON.speaker })))
      : null;
    const top = el('header', { class: 'ex-top' },
      el('button', { class: 'icon-btn', 'aria-label': 'Thoát', onclick: () => ctx.onExit() }, el('span', { html: ICON.close })),
      el('div', { class: 'progress' }, bar), corner);
    const sameSay = (t) => o.say && norm(o.say) === norm(t);
    const promptText = o.chunks ? chunkText(o.chunks, o.say) : el('span', { class: 'prompt-text' }, sameSay(o.prompt) ? karText(o.prompt) : o.prompt);
    const prompt = o.prompt ? el('div', { class: 'ex-prompt' }, o.say ? sayBtn(o.say, 'mini') : el('span', { class: 'bubble' }), promptText) : null;
    const stage = el('div', { class: 'ex-stage' + (o.stage ? ' ' + o.stage : '') }, o.before || null, prompt);
    const body = el('div', { class: 'ex-body' }, stage);
    const main = el('button', { class: 'btn-main', disabled: true }, o.mainLabel || 'Kiểm tra');
    const foot = el('footer', { class: 'ex-foot' }, o.left || null, main, o.right || null);
    const fb = el('div', { class: 'fb', role: 'status' });
    const title = el('h1', { class: 'ex-title' }, ex.title);
    const root = el('section', { class: 'ex' + (ctx.instant ? ' instant' : ' enter') + (o.cls ? ' ' + o.cls : '') }, top,
      ctx.retry ? el('div', { class: 'retry-tag' }, '↻ Làm lại câu chưa đúng') : null,
      ex.save ? el('div', { class: 'ex-title-row' }, title, saveToggle(ex.save)) : title, body, foot, fb);

    function feedback(ok, f) {
      return new Promise((done) => {
        const next = el('button', { class: 'btn-main fb-next' }, 'Tiếp tục');
        const ico = f.skip ? ICON.skip : ok ? ICON.check : ICON.cross;
        const head = el('div', { class: 'fb-head' }, el('span', { class: 'fb-ico', html: ico }), el('b', {}, f.title || (ok ? pick(PRAISE) : 'Chưa đúng rồi')));
        let parts;
        if (f.card) {
          // Khung từ: che kín phần đáp án. Từ đúng, loại từ (bên phải), phiên âm, nghĩa, câu ví dụ
          const w = f.card;
          parts = [head, el('div', { class: 'wfb' },
            el('div', { class: 'wfb-top' }, el('div', { class: 'wfb-word' }, el('span', {}, w.en), sayBtn(w.en, 'mini')), posName(w) ? el('span', { class: 'wfb-pos' }, posName(w)) : null),
            w.ipa ? el('div', { class: 'wfb-ipa' }, w.ipa) : null,
            el('div', { class: 'wfb-vi' }, w.vi),
            w.ex ? el('div', { class: 'wfb-ex' }, el('div', { class: 'wfb-ex-en' }, el('span', {}, w.ex.en), sayBtn(w.ex.en, 'mini')), el('div', { class: 'wfb-ex-vi' }, w.ex.vi)) : null),
          next];
          root.classList.add('teach-fb');
        } else {
          // Chỉ thêm những phần có nội dung (tránh hiện chữ "null")
          parts = [head,
            f.detail ? el('div', { class: 'fb-detail' }, f.detail, f.say ? sayBtn(f.say, 'mini') : null) : null,
            f.sub ? el('div', { class: 'fb-sub' }, f.sub) : null,
            next];
        }
        fb.replaceChildren(el('i', { class: 'fb-wave', html: WAVE }), ...parts.filter(Boolean));
        fb.className = 'fb show ' + (f.skip ? 'skip' : ok ? 'ok' : 'bad') + (f.card ? ' card' : '');
        root.classList.add('has-fb');
        if (ok && !f.skip && !reduceMotion()) {
          fb.append(el('div', { class: 'fb-bits', 'aria-hidden': 'true' }, Array.from({ length: 16 }, () => el('i', { style: {
            '--x': (4 + Math.random() * 92).toFixed(1) + '%', '--h': (50 + Math.random() * 90).toFixed(0) + 'px', '--dx': ((Math.random() - 0.5) * 70).toFixed(0) + 'px',
            '--r': (Math.random() * 360).toFixed(0) + 'deg', '--d': (Math.random() * 140).toFixed(0) + 'ms', '--s': (5 + Math.random() * 5).toFixed(1) + 'px', '--c': pick(BIT_COLORS) } }))));
          root.querySelectorAll('.opt.right, .opt.picked').forEach((n) => n.classList.add('shine'));
        }
        // Không tự chuyển câu: người học bấm "Tiếp tục" khi đã xem xong. Bấm xong cả màn trượt sang trái rồi câu mới trượt vào
        let leaving = false;
        next.onclick = () => {
          if (leaving) return;
          leaving = true;
          if (reduceMotion()) { done(); return; }
          root.classList.add('leave');
          setTimeout(done, 230);
        };
        setTimeout(() => next.focus({ preventScroll: true }), 50);
      });
    }
    async function finish(ok, words, f) {
      if (finished) return;
      finished = true;
      f = f || {};
      if (f.skip) { // Bỏ qua: không tính đúng, không tính sai (f.skipPart: bài kiểm tra bỏ qua cả phần Nói)
        await feedback(false, f);
        resolve({ ok: false, skip: true, skipPart: !!f.skipPart, words: [] });
        return;
      }
      if (!f.silent) { Sfx.play(ok ? 'ok' : 'bad'); buzz(ok ? 'ok' : 'bad'); }
      if (ok) {
        const streak = (ctx.combo || 0) + 1;
        if (streak >= 5 && streak % 5 === 0) { root.append(comboFx(streak)); setTimeout(() => Sfx.play('star'), 120); }
      } else root.classList.add('shake-once');
      await feedback(ok, f);
      resolve({ ok, words: words || [], noRetry: !!f.noRetry, score: f.score });
    }
    return { root, body, stage, main, foot, finish, fb };
  }
  // Nút lưu bài cạnh tiêu đề: s.get() → đã lưu chưa, s.set(bool) → lưu / bỏ lưu
  function saveToggle(s) {
    const b = el('button', { class: 'save-btn', 'aria-label': 'Lưu bài' });
    const draw = () => { const on = s.get(); b.classList.toggle('on', on); b.innerHTML = on ? ICON.bookmarkOn : ICON.bookmark; b.setAttribute('aria-pressed', String(on)); };
    b.onclick = () => { const on = !s.get(); s.set(on); Sfx.play('tap'); draw(); if (window.UI) window.UI.toast(on ? 'Đã lưu bài, xem lại trong danh sách bài đã lưu' : 'Đã bỏ lưu, bài sẽ tự xóa khi làm xong', on ? '🔖' : 'ℹ️'); };
    draw();
    return b;
  }
  // Mép trên gợn sóng của băng kết quả và màu các mảnh giấy bay lên
  const WAVE = '<svg viewBox="0 0 400 20" preserveAspectRatio="none"><path d="M0 20 V12 C40 2 80 2 120 10 S200 18 240 9 S330 1 400 11 V20 Z" fill="currentColor"/></svg>';
  const BIT_COLORS = ['#7cf3b0', '#34d17a', '#ffd54a', '#2dd4bf', '#a3e635'];
  // Hiệu ứng khi đúng liên tiếp 5, 10, 15… câu: tia chớp vàng vẽ từ trên xuống, nhãn ×N bật ra rồi mờ dần
  function comboFx(n) {
    const bolt = '<svg viewBox="0 0 100 400" preserveAspectRatio="none"><path class="cb-glow" pathLength="1" d="M78 -10 L22 132 L66 142 L16 268 L62 278 L30 410"/><path class="cb-bolt" pathLength="1" d="M78 -10 L22 132 L66 142 L16 268 L62 278 L30 410"/></svg>';
    const node = el('div', { class: 'combo-fx', 'aria-hidden': 'true' },
      el('div', { class: 'cb-wrap', html: bolt }),
      el('div', { class: 'combo-tag' }, el('b', {}, '×' + n), el('span', {}, 'đúng liên tiếp')));
    setTimeout(() => node.remove(), 1700);
    return node;
  }
  // Câu có gạch chấm dưới từng cụm: chạm để xem nghĩa cụm đó
  function chunkText(chunks, say) {
    const full = chunks.map((c) => c[0]).join(' ');
    const kar = say && norm(say) === norm(full);
    const wrap = el('span', { class: 'prompt-text chunks' + (kar ? ' kar' : '') });
    if (kar) wrap.dataset.kar = norm(full);
    chunks.forEach(([text, hint], i) => {
      const c = kar ? karWords(el('span', { class: 'chunk' + (hint ? ' has-hint' : '') }), text) : el('span', { class: 'chunk' + (hint ? ' has-hint' : '') }, text);
      if (hint) c.onclick = (e) => {
        e.stopPropagation();
        const open = c.querySelector('.chunk-tip');
        wrap.querySelectorAll('.chunk-tip').forEach((t) => t.remove());
        if (!open) { c.append(el('span', { class: 'chunk-tip' }, hint)); Sfx.play('tap'); }
      };
      wrap.append(c, i < chunks.length - 1 ? ' ' : '');
    });
    return wrap;
  }

  // ---------- Bàn phím riêng của app ----------
  // Luôn nằm gọn dưới màn hình, không đẩy giao diện như bàn phím điện thoại. Có phím cách; gõ bằng bàn phím máy tính cũng được.
  const KB_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
  // h.full (Bài kiểm tra – Viết): thêm phím ⇧ (viết hoa chữ cái gõ tiếp theo) và các dấu câu , ' . ? !
  function keyboard(h) {
    const key = (label, cls, fn, aria) => {
      const b = el('button', { class: 'kb-key' + (cls ? ' ' + cls : ''), type: 'button', tabindex: '-1', 'aria-label': aria || label }, label);
      b.addEventListener('pointerdown', (e) => e.preventDefault()); // không lấy tiêu điểm (không hiện viền sau khi bấm)
      b.addEventListener('click', (e) => { e.preventDefault(); fn(); });
      return b;
    };
    let shift = false;
    const letters = [];
    const letter = (c) => {
      const b = key(c, '', () => { h.type(shift ? c.toUpperCase() : c); if (shift) setShift(false); });
      letters.push([b, c]);
      return b;
    };
    const shiftKey = h.full ? key('⇧', 'wide shift', () => setShift(!shift), 'Viết hoa chữ tiếp theo') : null;
    function setShift(on) {
      shift = on;
      shiftKey.classList.toggle('on', on);
      letters.forEach(([b, c]) => { b.textContent = on ? c.toUpperCase() : c; });
    }
    const mark = (ch, aria) => key(ch, 'punct', () => h.type(ch), aria);
    const bottom = h.full
      ? [mark(',', 'Dấu phẩy'), mark("'", 'Dấu nháy'), key('dấu cách', 'space', () => h.type(' '), 'Dấu cách'), mark('.', 'Dấu chấm'), mark('?', 'Dấu hỏi'), mark('!', 'Dấu chấm than')]
      : [h.apos ? key("'", 'wide', () => h.type("'"), 'Dấu nháy') : null, key('dấu cách', 'space', () => h.type(' '), 'Dấu cách')];
    return el('div', { class: 'kb' + (h.full ? ' full' : '') },
      el('div', { class: 'kb-row' }, [...KB_ROWS[0]].map(letter)),
      el('div', { class: 'kb-row mid' }, [...KB_ROWS[1]].map(letter)),
      el('div', { class: 'kb-row' }, shiftKey, [...KB_ROWS[2]].map(letter), key('⌫', 'wide back', () => h.back(), 'Xóa')),
      el('div', { class: 'kb-row' }, bottom));
  }
  // Bàn phím máy tính (khi chạy trên máy tính / khi kiểm thử). h.full: giữ chữ hoa, nhận thêm dấu câu
  function bindKeys(root, h) {
    const onKey = (e) => {
      if (!root.isConnected) { document.removeEventListener('keydown', onKey); return; }
      if (root.classList.contains('has-fb') || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if (/^[a-zA-Z]$/.test(k)) h.type(h.full ? k : k.toLowerCase());
      else if (k === 'Backspace') h.back();
      else if (k === 'Enter') h.enter();
      else if (k === ' ' || k === "'") h.type(k);
      else if (h.full && /^[.,!?;:"-]$/.test(k)) h.type(k);
      else return;
      e.preventDefault();
    };
    document.addEventListener('keydown', onKey);
  }

  // Ô gõ chữ dạng gạch: mỗi gạch một chữ cái; khoảng trắng và dấu nháy hiện sẵn; chữ hiện thẳng, không hiệu ứng
  const isLetter = (ch) => /[A-Za-z0-9\u00C0-\u1EF9]/.test(ch);
  function slotBox(answer, onChange) {
    const chars = [...answer];
    const n = chars.filter(isLetter).length;
    const row = el('div', { class: 'slot-row' });
    row.style.setProperty('--n', String(chars.length));
    const wrap = el('div', { class: 'slots typing' + (n > 9 ? ' small' : '') }, row);
    let letters = '', locked = false;
    function draw() {
      let k = 0;
      row.replaceChildren(...chars.map((ch) => {
        if (ch === ' ') return el('i', { class: 'gap' });
        if (!isLetter(ch)) return el('i', { class: 'fixed' }, ch);
        const c = letters[k];
        const cls = (c ? 'f' : '') + (!locked && k === letters.length ? ' cur' : '');
        k++;
        return el('i', { class: cls.trim() }, c || '');
      }));
    }
    const changed = () => { draw(); if (onChange) onChange(letters); };
    draw();
    return {
      node: wrap,
      type(ch) { if (locked || !isLetter(ch) || letters.length >= n) return; letters += ch; changed(); },
      back() { if (locked || !letters.length) return; letters = letters.slice(0, -1); changed(); },
      filled: () => letters.length,
      // Ghép lại thành từ theo đúng vị trí khoảng trắng / dấu của đáp án
      value() { let k = 0; return chars.map((ch) => (isLetter(ch) ? letters[k++] || '' : ch)).join(''); },
      fill(text) { letters = [...text].filter(isLetter).join('').slice(0, n); changed(); },
      lock(ok) { locked = true; draw(); wrap.classList.add(ok ? 'right' : 'wrong'); },
    };
  }
  // Ô gõ chữ tự do (câu, hoặc một dòng có gợi ý), gõ bằng bàn phím của app
  function textBox(onChange, o) {
    o = o || {};
    let text = '', locked = false;
    const view = el('div', { class: 'type-box' + (o.line ? ' line' : '') });
    function draw() {
      // Ô trống: con trỏ đứng đầu, chữ gợi ý mờ phía sau. Đã gõ: chữ rồi tới con trỏ. Khóa: không còn con trỏ.
      const caret = locked ? null : el('i', { class: 'caret' });
      const parts = text ? [el('span', {}, text), caret] : [caret, el('span', { class: 'ph' }, o.placeholder || 'Viết câu tiếng Anh…')];
      view.replaceChildren(...parts.filter(Boolean));
    }
    const changed = () => { draw(); if (onChange) onChange(text); };
    draw();
    return {
      node: view,
      type(ch) {
        if (locked) return;
        if (ch === ' ' && (!text || text.endsWith(' '))) return;
        if (o.max && text.length >= o.max) return;
        text += ch; changed();
      },
      back() { if (locked || !text) return; text = text.slice(0, -1); changed(); },
      value: () => text,
      fill(t) { text = t; changed(); },
      lock(ok) { locked = true; draw(); view.classList.add(ok ? 'right' : 'wrong'); },
    };
  }

  // ---------- Các dạng bài ----------
  // 1) Chọn đáp án: chạm để chọn (đổi được), bấm "Kiểm tra" để chấm.
  //    ex.card: sau khi kiểm tra hiện khung từ (từ, loại từ, phiên âm, nghĩa, câu ví dụ) che kín phần đáp án.
  function renderChoice(ex, ctx) {
    return new Promise((resolve) => {
      const off = ex.audio && muted();
      const sh = shell(ex, ctx, resolve, { prompt: off && ex.mute ? ex.mute.prompt || ex.prompt : ex.prompt, say: ex.say, mainLabel: 'Kiểm tra', listen: !!ex.audio, before: ex.tipG ? gramTip(ex.tipG) : null });
      if (off && ex.mute && ex.mute.title) sh.root.querySelector('.ex-title').textContent = ex.mute.title;
      if (ex.passage) sh.stage.append(el('div', { class: 'passage' }, ex.passage.map((l) => el('p', {}, l))));
      if (ex.big) sh.stage.append(el('div', { class: 'big-text' }, ex.big));
      if (ex.art) sh.stage.append(el('div', { class: 'art-card' }, el('span', { class: 'art-emoji' }, pic(ex.art)), el('i', { class: 'art-glow' })));
      else if (ex.emoji) sh.stage.append(emojiCard(ex.emoji));
      if (ex.audio && off) sh.stage.append(el('div', { class: 'big-text muted-text' + ((ex.mute ? ex.mute.text : ex.audio).length > 60 ? ' long' : '') }, ex.mute ? ex.mute.text : ex.audio));
      else if (ex.audio) sh.stage.append(audioHero(ex.audio, ex.autoplay));
      if (ex.say && ex.autosay !== false) setTimeout(() => { if (sh.root.isConnected) speak(ex.say); }, 350);
      const long = ex.oneCol || ex.options.some((o) => o.label.length > 16);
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
      // Bài kiểm tra: hết giờ thì đáp án đang chọn (dù chưa bấm Kiểm tra) vẫn được chấm
      if (ctx.exam) ctx.exam.partial = () => ({ ok: !!picked && picked.id === ex.correctId, pick: picked ? picked.label : null });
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
        if (ex.card) sh.finish(ok, wordsOf(ex, ok), { card: ex.card, title: ok ? null : 'Chưa đúng rồi' });
        else sh.finish(ok, wordsOf(ex, ok), { detail: ok ? ex.explain || null : 'Đáp án: ' + right.label, say: ex.sayAfter, sub: ok ? null : ex.explain });
      };
      mount(sh.root);
    });
  }

  // 2) Ghép cặp 5 trái – 5 phải (chữ hoặc âm thanh ↔ nghĩa), luôn nằm giữa màn hình.
  //    ex.study: hiện sẵn từng cặp đúng để học ("Từ vựng mới"), bấm "Xáo trộn" rồi mới ghép.
  //    Nút "Tiếp tục" luôn ở dưới: xám khi chưa ghép xong, có màu khi đã ghép đúng hết.
  function renderMatch(ex, ctx) {
    return new Promise((resolve) => {
      const audio = ex.left === 'audio' && !muted();
      const sh = shell(ex, ctx, resolve, { prompt: ex.study ? null : ex.prompt, mainLabel: ex.study ? 'Xáo trộn' : 'Tiếp tục', cls: 'match-ex', listen: ex.left === 'audio' });
      if (ex.left === 'audio' && !audio) sh.root.querySelector('.ex-title').textContent = 'Ghép từ tương ứng';
      const colL = el('div', { class: 'col' }), colR = el('div', { class: 'col' });
      const grid = el('div', { class: 'match' + (ex.study ? ' study' : '') }, colL, colR);
      sh.stage.append(grid);
      const matched = new Set(), wrong = new Set();
      let sel = null, playing = !ex.study;
      // Khi không nghe được: ô âm thanh hiện chữ (nghĩa ở cột còn lại) để vẫn giải được
      const leftLabel = (p) => (ex.left === 'audio' ? (audio ? [el('span', { class: 'mt-ico', html: ICON.speaker }), wave()] : (ex.right === 'en' ? p.vi : p.en)) : p.en);
      const L = ex.pairs.map((p) => {
        const b = el('button', { class: 'mt' + (audio ? ' audio' : '') }, leftLabel(p));
        b.onclick = () => {
          if (!playing) { speak(p.en); return; }
          if (matched.has(p.id)) return;
          if (sel) sel.b.classList.remove('sel');
          sel = { p, b };
          b.classList.add('sel');
          Sfx.play('tap');
          if (audio) playWith(b, p.en); // sóng chỉ chuyển động ở ô vừa bấm, trong lúc đang đọc
          else if (ex.study) speak(p.en);
        };
        return b;
      });
      function done() {
        const result = { ok: wrong.size === 0, words: ex.pairs.map((q) => ({ id: q.id, ok: !wrong.has(q.id) })), noRetry: true };
        Sfx.play('ok');
        sh.main.disabled = false;
        sh.main.onclick = () => resolve(result);
      }
      const R = ex.pairs.map((p) => {
        const b = el('button', { class: 'mt' }, ex.right === 'en' ? p.en : p.vi);
        b.onclick = () => {
          if (!playing || !sel || matched.has(p.id)) return;
          const s = sel;
          sel = null;
          if (s.p.id === p.id) {
            matched.add(p.id);
            [s.b, b].forEach((x) => { x.classList.remove('sel', 'playing'); x.classList.add('done'); x.disabled = true; });
            Sfx.play('pop');
            if (matched.size === ex.pairs.length) done();
          } else {
            // Sai: hai ô hiện đỏ, rung nhẹ rồi tự bỏ chọn (không có hiệu ứng nhảy lên)
            wrong.add(s.p.id);
            [s.b, b].forEach((x) => { x.classList.remove('sel', 'playing'); x.classList.add('wrong'); });
            Sfx.play('bad'); buzz('bad');
            setTimeout(() => [s.b, b].forEach((x) => x.classList.remove('wrong')), 520);
          }
        };
        return b;
      });
      if (ex.study) {
        // Học trước: mỗi hàng là một cặp đúng, chạm từ tiếng Anh để nghe
        L.forEach((b) => colL.append(b));
        R.forEach((b) => colR.append(b));
        sh.main.disabled = false;
        sh.main.classList.add('shuffle-btn');
        sh.main.onclick = () => {
          Sfx.play('open');
          shuffleInto(colL, L);
          shuffleInto(colR, R);
          grid.classList.remove('study');
          playing = true;
          sh.root.querySelector('.ex-title').textContent = 'Ghép từ với nghĩa';
          sh.main.classList.remove('shuffle-btn');
          sh.main.textContent = 'Tiếp tục';
          sh.main.disabled = true;
          sh.main.onclick = null;
        };
      } else {
        shuffle(L).forEach((b) => colL.append(b));
        shuffle(R).forEach((b) => colR.append(b));
      }
      mount(sh.root);
    });
  }
  // Xáo thứ tự các ô có hiệu ứng trượt (FLIP: ghi vị trí cũ → đổi chỗ → trượt từ vị trí cũ về chỗ mới)
  function shuffleInto(col, nodes) {
    const first = new Map(nodes.map((n) => [n, n.getBoundingClientRect().top]));
    let order = shuffle(nodes);
    if (nodes.length > 1) while (order.every((n, i) => n === nodes[i])) order = shuffle(nodes);
    order.forEach((n) => col.append(n));
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    order.forEach((n) => {
      const dy = first.get(n) - n.getBoundingClientRect().top;
      n.style.transition = 'none';
      n.style.transform = 'translateY(' + dy + 'px)';
    });
    requestAnimationFrame(() => requestAnimationFrame(() => order.forEach((n, i) => {
      n.style.transition = 'transform .45s cubic-bezier(.2,.8,.2,1) ' + i * 30 + 'ms';
      n.style.transform = '';
    })));
  }

  // 3) Gõ có gợi ý (Từ & nghĩa – dễ): từ to đậm ở giữa, gõ bằng bàn phím của app (không dấu cũng được),
  //    ngay dưới ô gõ luôn chừa sẵn khung gợi ý.
  function renderSuggest(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell(ex, ctx, resolve, { mainLabel: 'Kiểm tra', cls: 'suggest-ex' });
      const isEn = ex.dir === 'en2vi';
      sh.stage.append(el('div', { class: 'word-hero' }, el('div', { class: 'word-big' }, ex.show), isEn ? sayBtn(ex.show, 'mini') : null));
      const list = el('div', { class: 'suggest' });
      const hint = el('div', { class: 'suggest-hint' }, isEn ? 'Gõ vài chữ cái (không dấu cũng được) để hiện gợi ý' : 'Gõ vài chữ cái để hiện gợi ý');
      const box = textBox(() => draw(), { line: true, placeholder: isEn ? 'Gõ nghĩa tiếng Việt…' : 'Gõ từ tiếng Anh…' });
      sh.stage.append(box.node, el('div', { class: 'suggest-area' }, hint, list));
      function draw() {
        const v = box.value();
        const q = fold(v).trim();
        list.replaceChildren();
        hint.hidden = !!q;
        sh.main.disabled = !v.trim();
        if (!q) return;
        const m = ex.suggestions.filter((s) => fold(s).includes(q))
          .sort((a, b) => (fold(a).startsWith(q) ? 0 : 1) - (fold(b).startsWith(q) ? 0 : 1) || a.length - b.length).slice(0, 4);
        m.forEach((s) => list.append(el('button', { class: 'sug' + (fold(s) === fold(v) ? ' on' : ''), onclick: () => { box.fill(s); Sfx.play('tap'); } }, s)));
        if (!m.length) list.append(el('div', { class: 'suggest-none' }, 'Không có gợi ý phù hợp'));
      }
      draw();
      const h = { type: (c) => box.type(c), back: () => box.back(), enter: () => { if (!sh.main.disabled) sh.main.click(); }, apos: !isEn };
      sh.body.append(keyboard(h));
      bindKeys(sh.root, h);
      sh.main.onclick = () => {
        const v = box.value();
        const answers = isEn ? [ex.answer, ...ex.answer.split(',')].map((a) => fold(a).trim()) : [norm(ex.answer)];
        const ok = isEn ? answers.includes(fold(v).trim()) : answers.includes(norm(v));
        box.lock(ok);
        sh.finish(ok, wordsOf(ex, ok), { detail: ok ? null : 'Đáp án: ' + ex.answer, say: isEn ? ex.show : ex.answer });
      };
      mount(sh.root);
    });
  }

  // 4) Gõ chữ bằng bàn phím của app: từ ngắn gõ thẳng lên các gạch; câu dài gõ vào ô câu.
  //    ex.bigWord: nghĩa tiếng Việt to đậm ở giữa (giống mức dễ), bên dưới là các gạch để gõ.
  function renderType(ex, ctx) {
    return new Promise((resolve) => {
      const off = ex.audio && muted();
      const long = ex.free || (ex.answer.includes(' ') && ex.answer.length > 14);
      const sh = shell(ex, ctx, resolve, { prompt: ex.bigWord ? null : (off ? ex.answerVi || ex.prompt : ex.prompt), say: ex.say, mainLabel: 'Kiểm tra', cls: 'type-ex', listen: !!ex.audio, before: ex.tipG ? gramTip(ex.tipG) : null });
      if (off) sh.root.querySelector('.ex-title').textContent = 'Viết từ tiếng Anh';
      if (ex.bigWord) sh.stage.append(el('div', { class: 'word-hero' }, el('div', { class: 'word-big' }, ex.bigWord)));
      else if (ex.emoji) sh.stage.append(emojiCard(ex.emoji, true));
      if (ex.audio && !off) sh.stage.append(audioHero(ex.audio));
      const accept = (ex.accept || [ex.answer]).map(norm);
      const box = long ? textBox((v) => { sh.main.disabled = !v.trim(); }) : slotBox(ex.answer, (v) => { sh.main.disabled = !v.length; });
      let hints = 0;
      const hintBtn = el('button', { class: 'chip-btn', onclick: () => {
        hints++;
        if (long) { const w = ex.answer.split(' '); box.fill(w.slice(0, Math.min(w.length - 1, hints)).join(' ') + ' '); }
        else box.fill([...ex.answer].filter(isLetter).slice(0, Math.min(hints, [...ex.answer].filter(isLetter).length - 1)).join(''));
        Sfx.play('tap');
      } }, el('span', { class: 'ico', html: ICON.bulb }), 'Trợ giúp');
      sh.stage.append(box.node, el('div', { class: 'hint-row' }, hintBtn));
      const h = { type: (c) => box.type(c), back: () => box.back(), enter: () => { if (!sh.main.disabled) sh.main.click(); }, apos: long };
      sh.body.append(keyboard(h));
      bindKeys(sh.root, h);
      sh.main.onclick = () => {
        const v = norm(box.value());
        const ok = accept.includes(v) || accept.some((a) => a.replace(/ /g, '') === v.replace(/ /g, '')) || (ex.loose && accept.some((a) => expand(a) === expand(v)));
        box.lock(ok);
        sh.finish(ok, wordsOf(ex, ok), { detail: ok ? null : 'Đáp án: ' + ex.answer, sub: ex.answerVi || null, say: ex.answer });
      };
      mount(sh.root);
    });
  }

  // 5) Đoạn văn điền ô trống (Từ & nghĩa – khó). Đoạn văn nằm trong khung riêng (dài thì cuộn trong khung),
  //    ô gõ và bàn phím của app cố định bên dưới. Chạm ô màu để chọn ô cần điền.
  function renderCloze(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell(ex, ctx, resolve, { mainLabel: 'Xác nhận', stage: 'fill', cls: 'cloze-ex' });
      const results = new Map();
      const items = ex.items.filter((it) => !it.plain);
      let active = 0, slot = null;
      const boxes = [];
      const para = el('div', { class: 'cloze' });
      ex.items.forEach((it) => {
        if (it.plain) { para.append(el('span', { class: 'csent plain' }, it.plain, ' ')); return; }
        const i = boxes.length;
        const box = el('button', { class: 'cbox', onclick: () => setActive(i) }, it.vi);
        boxes.push(box);
        para.append(el('span', { class: 'csent' }, it.before, box, it.after, it.join ? '' : ' '));
      });
      const slotWrap = el('div', { class: 'cloze-slot' });
      sh.stage.append(el('div', { class: 'cloze-frame' }, para));
      const h = { type: (c) => slot && slot.type(c), back: () => slot && slot.back(), enter: () => { if (!sh.main.disabled) sh.main.click(); } };
      sh.body.append(el('div', { class: 'cloze-editor' }, slotWrap), keyboard(h));
      bindKeys(sh.root, h);
      function setActive(i) {
        if (results.has(i)) return;
        active = i;
        boxes.forEach((b, j) => b.classList.toggle('active', j === i));
        boxes[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        slot = slotBox(items[i].answer, (v) => { sh.main.disabled = !v.length; });
        slotWrap.replaceChildren(slot.node);
        sh.main.disabled = true;
      }
      sh.main.onclick = () => {
        const it = items[active];
        const v = norm(slot.value());
        const ok = it.accept.map(norm).includes(v);
        results.set(active, ok);
        const b = boxes[active];
        b.textContent = it.answer;
        b.classList.remove('active');
        b.classList.add(ok ? 'ok' : 'bad');
        b.disabled = true;
        Sfx.play(ok ? 'pop' : 'bad');
        if (!ok) buzz('bad');
        const next = items.findIndex((_, j) => !results.has(j));
        if (next >= 0) { setActive(next); return; }
        slot.lock(true);
        const right = [...results.values()].filter(Boolean).length;
        const allOk = right === items.length;
        sh.finish(allOk, items.map((x, j) => ({ id: x.wordId, ok: results.get(j) })),
          { title: allOk ? 'Hoàn hảo!' : 'Đúng ' + right + '/' + items.length + ' ô', detail: allOk ? null : 'Ô sai đã hiện đáp án đúng', noRetry: true });
      };
      mount(sh.root);
      setActive(0);
    });
  }

  // 6) Ghép câu bằng các mảnh
  function renderBuild(ex, ctx) {
    return new Promise((resolve) => {
      const shared = ctx.shared || { tips: new Set() };
      const tipBox = ex.tip ? el('div', { class: 'tip' }, el('div', { class: 'tip-t' }, '📘 ' + ex.tip.title), el('div', { class: 'tip-b' }, ex.tip.text)) : null;
      const firstTip = !!ex.tip && !shared.tips.has(ex.tip.title);
      // Câu đầu: hộp ngữ pháp nằm trên câu hỏi. Các câu sau: ẩn đi, nút "Xem lại ngữ pháp" vẫn nằm trên câu hỏi
      let before = ex.tipG ? gramTip(ex.tipG) : null;
      if (ex.tipG) { /* bài ngữ pháp: nút "Xem cấu trúc" */ } else if (ex.tip && firstTip) before = tipBox;
      else if (ex.tip) {
        tipBox.hidden = true;
        before = el('div', { class: 'tip-wrap' }, el('button', { class: 'chip-btn tip-toggle', onclick: () => { tipBox.hidden = !tipBox.hidden; } }, '📘 Xem lại ngữ pháp'), tipBox);
      }
      const off = ex.audio && muted();
      const sh = shell(ex, ctx, resolve, { prompt: off ? ex.answerVi : ex.prompt, chunks: off ? null : ex.chunks, say: ex.say, mainLabel: 'Kiểm tra', before, listen: !!ex.audio });
      if (off) sh.root.querySelector('.ex-title').textContent = 'Dịch sang tiếng Anh';
      if (ex.audio && !off) sh.stage.append(audioHero(ex.audio));
      const answer = el('div', { class: 'answer-row' });
      const bank = el('div', { class: 'bank' });
      sh.stage.append(answer);
      sh.body.append(bank);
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
    return { checking: 'Đang chuẩn bị bộ nhận giọng nói…', loading: 'Đang mở bộ nhận giọng nói Vosk (lần đầu có thể mất 10–30 giây)…', ready: 'Chạm để Nói', missing: 'Máy chưa có bộ nhận giọng nói. Hãy tự đánh giá bên dưới.', error: 'Không mở được bộ nhận giọng nói. Hãy tự đánh giá bên dưới.' }[s] || 'Chạm để Nói';
  }
  // Diễn giải kết quả nghe cho người học
  function explainFail(r) {
    if (r === null) return voiceStatusText(Voice.state === 'unknown' ? 'missing' : Voice.state);
    if (r.error === 'mic') return 'Ứng dụng chưa được dùng micro. Vào Cài đặt điện thoại → Ứng dụng → Học Tiếng Anh → Quyền → bật Micro.';
    if (r.error === 'busy') return 'Micro đang bận một chút. Chạm để nói lại nhé';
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
  // Nút micro vuông lớn "Chạm để Nói"
  function micSquare(onTap) {
    const b = el('button', { class: 'mic-sq', 'aria-label': 'Chạm để nói' }, el('span', { class: 'mic-sq-ring' }), el('span', { class: 'ico', html: ICON.mic }));
    b.onclick = onTap;
    b.level = (v) => b.style.setProperty('--lvl', String(v));
    return b;
  }

  // ---------- Chấm đọc: dùng chung bộ chấm và ngưỡng đạt trong core.js (Core.SPEECH, scoreHeard, speechPass) ----------
  // Câu cần đọc: mỗi từ là một ô, đọc đúng tô xanh, sai tô đỏ
  function speakText(text, cls) {
    const node = el('div', { class: 'sp-text ' + (cls || 'sentence') });
    const units = speechUnits(text).map((u) => {
      if (!u.idx.length) { node.append(u.raw); return null; }
      const sp = el('span', {}, u.raw);
      node.append(sp);
      return { el: sp, idx: u.idx };
    }).filter(Boolean);
    return {
      node,
      paint(hit) { units.forEach((u) => { u.el.className = u.idx.every((i) => hit.has(i)) ? 'ok' : 'bad'; }); },
      all(ok) { units.forEach((u) => { u.el.className = ok ? 'ok' : 'bad'; }); },
    };
  }
  // Kết quả một lần đọc → màu điểm, âm thanh, câu thông báo (theo đúng một ngưỡng đạt)
  const passText = (total) => (total < SPEECH.SHORT ? 'cần đọc đúng tất cả các từ' : 'cần đúng ít nhất ' + SPEECH.PASS_PCT + '% số từ');
  function showScore(node, res) {
    node.hidden = false;
    node.textContent = res.pct + '%';
    node.className = 'sp-pct ' + (res.pass ? 'good' : 'low');
    Sfx.play(res.pass ? 'ok' : 'bad');
  }
  const resultMsg = (res) => (res.pass ? 'Đạt! Bấm Tiếp tục, hoặc chạm để nói lại' : 'Chưa đạt: ' + passText(res.total) + '. Chạm để nói lại');
  // Kết quả tự đánh giá (khi máy không có bộ nhận giọng)
  const selfResult = (text, ok) => { const total = speechUnits(text).reduce((n, u) => n + u.idx.length, 0); return { hit: new Set(), correct: ok ? total : 0, total, pct: ok ? 100 : 0, pass: ok }; };
  const better = (a, b) => (!a ? b : b.pass && !a.pass ? b : b.correct > a.correct && b.pass === a.pass ? b : a);
  const iconBtn = (icon, label, fn) => { const b = el('button', { class: 'sp-ico', 'aria-label': label }, el('span', { class: 'ico', html: icon })); b.onclick = (e) => { e.stopPropagation(); fn(b); }; return b; };
  // Nút micro: chống bấm đúp (mới bật dưới 0,8 giây thì không tắt ngang)
  function listenGuard() {
    let busy = false, since = 0;
    return {
      get busy() { return busy; },
      tapWhileBusy() { if (Date.now() - since > 800) Voice.stopListen(); },
      start() { busy = true; since = Date.now(); },
      end() { busy = false; },
    };
  }

  // 7) Nói: đọc từ hoặc câu. Từ đọc đúng chuyển xanh, sai chuyển đỏ, bên cạnh là % từ đúng.
  //    Bài kiểm tra (ctx.exam): không nghe mẫu, không tự đánh giá; điểm câu = % từ đúng của lần đọc tốt nhất.
  //    Máy không nghe được (chưa cho dùng micro, không có bộ nhận giọng, bộ nhận giọng lỗi) thì cho bỏ qua cả phần Nói.
  function renderSpeak(ex, ctx) {
    return new Promise((resolve) => {
      const exam = ctx.exam || null;
      const say = (t) => (exam ? String(t).replace('Hãy tự đánh giá bên dưới.', 'Bạn có thể bấm "Bỏ qua phần Nói".') : t);
      const skip = el('button', { class: 'btn-ghost', onclick: () => {
        Voice.listeners.delete(onState);
        sh.finish(false, [], exam
          ? { skip: true, title: 'Đã bỏ qua câu này', detail: best ? 'Tính theo lần đọc tốt nhất: ' + best.pct + '%' : 'Câu này được tính 0%' }
          : { skip: true, title: 'Đã bỏ qua', detail: 'Câu này được tính là bỏ qua, không tính đúng' });
      } }, 'Bỏ qua');
      const sh = shell(ex, ctx, resolve, { mainLabel: 'Tiếp tục', left: skip, cls: 'speak-ex' });
      const txt = speakText(ex.text, ex.sentence ? 'sentence' : 'word');
      const pct = el('span', { class: 'sp-pct', hidden: true });
      const listenTools = () => el('div', { class: 'sp-tools' }, iconBtn(ICON.speaker, 'Nghe', (b) => playWith(b, ex.text)), iconBtn(ICON.slow, 'Nghe chậm', (b) => playWith(b, ex.text, 0.6)));
      const hide = !!ex.hideText;
      // Ẩn chữ: mỗi chữ cái là một gạch (biết từ dài bao nhiêu), có nút gợi ý chữ cái đầu
      const dashes = hide ? [...ex.text].map((ch) => (ch === ' ' ? el('b', { class: 'gap' }) : /[A-Za-z]/.test(ch) ? el('i') : el('b', {}, ch))) : [];
      const mask = hide ? el('div', { class: 'sp-mask' }, dashes) : null;
      const hintBtn = hide ? el('button', { class: 'chip-btn', onclick: () => { const d = dashes.find((x) => x.tagName === 'I'); if (d) d.textContent = ex.text.trim()[0]; hintBtn.disabled = true; Sfx.play('tap'); } },
        el('span', { class: 'ico', html: ICON.bulb }), 'Gợi ý chữ đầu') : null;
      const tools = hide ? el('div', { class: 'sp-tools' }, hintBtn) : ex.allowListen ? listenTools()
        : el('div', { class: 'sp-note' }, exam ? 'Tự đọc, không nghe mẫu · điểm Nói chỉ là ước lượng' : 'Tự đọc, không nghe mẫu');
      if (hide) txt.node.hidden = true;
      const reveal = () => { if (!hide || !txt.node.hidden) return; txt.node.hidden = false; mask.hidden = true; tools.replaceWith(listenTools()); };
      const card = el('div', { class: 'sp-card' + (hide ? ' hide' : '') },
        hide ? el('div', { class: 'sp-vi big' }, ex.vi) : null,
        mask,
        el('div', { class: 'sp-row' }, txt.node, pct),
        ex.ipa && !hide ? el('div', { class: 'sp-ipa' }, ex.ipa) : null,
        ex.vi && !hide ? el('div', { class: 'sp-vi' }, ex.vi) : null,
        tools);
      const status = el('div', { class: 'sp-status' }, 'Chạm để Nói');
      const heard = el('div', { class: 'heard' });
      const self = exam ? null : el('div', { class: 'self', hidden: true },
        el('button', { class: 'opt right-soft', onclick: () => selfCheck(true) }, '👍 Tôi đọc đúng'),
        el('button', { class: 'opt wrong-soft', onclick: () => selfCheck(false) }, '👎 Chưa đúng'));
      const skipPart = exam ? el('button', { class: 'btn-soft wide sp-skip-part', hidden: true, onclick: () => {
        Voice.listeners.delete(onState);
        sh.finish(false, [], { skip: true, skipPart: true, title: 'Đã bỏ qua phần Nói', detail: 'Phần Nói không tính vào tổng điểm' });
      } }, 'Bỏ qua phần Nói') : null;
      let best = null;
      const g = listenGuard();
      const mic = micSquare(async () => {
        if (g.busy) { g.tapWhileBusy(); return; }
        g.start();
        mic.classList.add('rec');
        status.textContent = 'Đang nghe… nói xong máy tự dừng';
        const r = await Voice.listen({ maxMs: ex.maxMs || (ex.sentence ? 12000 : 7000), onLevel: mic.level });
        g.end();
        mic.classList.remove('rec');
        mic.level(0);
        if (exam && exam.over) return; // hết giờ trong lúc đang nghe: bài đã chuyển sang màn kết quả
        if (!r || r.error) { status.textContent = say(explainFail(r)); if (!r || r.error !== 'busy') (exam ? skipPart : self).hidden = false; return; }
        const res = scoreHeard(ex.text, r.alts && r.alts.length ? r.alts : [r.text]);
        if (!res) { status.textContent = 'Máy chưa nghe thấy bạn nói. Chạm micro rồi nói ngay nhé'; heard.textContent = ''; return; }
        reveal();
        txt.paint(res.hit);
        showScore(pct, res);
        best = better(best, res);
        heard.textContent = 'Máy nghe được: "' + res.heard + '"'; // đúng câu đã được chấm
        status.textContent = resultMsg(res);
        sh.main.disabled = false;
      });
      function selfCheck(ok) {
        const res = selfResult(ex.text, ok);
        best = better(best, res);
        self.hidden = true;
        reveal();
        txt.all(ok);
        showScore(pct, res);
        status.textContent = ok ? 'Bạn tự đánh giá: đọc đúng' : 'Bạn tự đánh giá: chưa đúng';
        sh.main.disabled = false;
      }
      const onState = (st) => { if (!g.busy && Voice.engineUsed === 'vosk') status.textContent = say(voiceStatusText(st)); };
      Voice.listeners.add(onState);
      // Bài kiểm tra: hết giờ thì lấy lần đọc tốt nhất của câu đang làm
      if (exam) exam.partial = () => ({ pct: best ? best.pct : 0, heard: best ? best.heard || '' : '', leave: () => Voice.listeners.delete(onState) });
      sh.stage.append(card, el('div', { class: 'sp-mic' }, status, mic), heard, exam ? skipPart : self);
      sh.main.onclick = () => {
        Voice.listeners.delete(onState);
        const ok = !!(best && best.pass);
        sh.finish(ok, wordsOf(ex, ok), { title: ok ? 'Phát âm tốt!' : 'Cần luyện thêm', detail: best ? 'Đúng ' + best.correct + '/' + best.total + ' từ (' + best.pct + '%)' : null, silent: true, score: best ? best.pct : 0 });
      };
      if (ex.allowListen && ex.autoplay) setTimeout(() => { if (sh.root.isConnected && !g.busy) speak(ex.text); }, 450);
      mount(sh.root);
    });
  }

  // 7b) Hội thoại nhập vai (Nói – khó): bên trái máy hỏi (máy tự đọc), bên phải là câu của bạn.
  //     Nói xong, từ đọc đúng chuyển xanh, sai chuyển đỏ; bấm Tiếp tục để máy nói câu tiếp theo.
  //     Mỗi câu dùng cùng ngưỡng đạt; cả hội thoại cũng dùng ngưỡng đó trên số câu đạt.
  function renderTalk(ex, ctx) {
    return new Promise((resolve) => {
      const lines = ex.lines;
      let i = 0, cur = null, over = false;
      const g = listenGuard();
      const results = [];
      const skip = el('button', { class: 'btn-ghost', onclick: () => {
        if (!cur || g.busy || over) return;
        cur.node.classList.add('skipped');
        results.push({ res: null, ids: cur.line.wordIds });
        cur = null;
        next();
      } }, 'Bỏ qua');
      const sh = shell(ex, ctx, resolve, { mainLabel: 'Tiếp tục', left: skip, stage: 'fill', cls: 'talk-ex' });
      const chat = el('div', { class: 'chat' });
      sh.stage.append(chat);
      const status = el('div', { class: 'sp-status' }, 'Chạm để Nói');
      const self = el('div', { class: 'self', hidden: true },
        el('button', { class: 'opt right-soft', onclick: () => selfCheck(true) }, '👍 Tôi đọc đúng'),
        el('button', { class: 'opt wrong-soft', onclick: () => selfCheck(false) }, '👎 Chưa đúng'));
      const mic = micSquare(onMic);
      mic.disabled = true; // chỉ bật khi tới lượt bạn nói
      sh.body.append(el('div', { class: 'talk-mic' }, status, self, mic));
      function bubble(line, side) {
        const vi = el('div', { class: 'bb-vi', hidden: true }, line.vi);
        const txt = side === 'right' ? speakText(line.en, 'sentence') : null;
        const pct = el('span', { class: 'sp-pct', hidden: true });
        const heard = el('div', { class: 'bb-heard', hidden: true });
        const say = iconBtn(ICON.speaker, 'Nghe', (b) => playWith(b, line.en));
        const tr = iconBtn(ICON.translate, 'Dịch', () => { vi.hidden = !vi.hidden; if (!vi.hidden && ex.translate) fillVi(vi, line, ex.translate); });
        const node = el('div', { class: 'bb ' + side }, el('div', { class: 'bb-text' }, txt ? txt.node : karText(line.en)), vi, heard, el('div', { class: 'bb-tools' }, say, pct, tr));
        chat.append(node);
        node.scrollIntoView({ block: 'end', behavior: 'smooth' });
        return { node, txt, pct, say, heard };
      }
      async function next() {
        sh.main.disabled = true;
        mic.disabled = true;
        self.hidden = true;
        while (i < lines.length && lines[i].who === 'A') {
          const line = lines[i++];
          const b = bubble(line, 'left');
          await playWith(b.say, line.en);
          if (!sh.root.isConnected) return;
        }
        if (i >= lines.length) { done(); return; }
        const line = lines[i++];
        const b = bubble(line, 'right');
        cur = { line, node: b.node, txt: b.txt, pct: b.pct, heard: b.heard, best: null };
        mic.disabled = false;
        status.textContent = 'Chạm để Nói';
      }
      async function onMic() {
        if (!cur || over) return;
        if (g.busy) { g.tapWhileBusy(); return; }
        g.start();
        mic.classList.add('rec');
        status.textContent = 'Đang nghe… nói xong máy tự dừng';
        const r = await Voice.listen({ maxMs: 12000, onLevel: mic.level });
        g.end();
        mic.classList.remove('rec');
        mic.level(0);
        if (!cur) return;
        if (!r || r.error) { status.textContent = explainFail(r); if (!r || r.error !== 'busy') self.hidden = false; return; }
        const res = scoreHeard(cur.line.en, r.alts && r.alts.length ? r.alts : [r.text]);
        if (!res) { status.textContent = 'Máy chưa nghe thấy bạn nói. Chạm micro rồi nói ngay nhé'; return; }
        cur.txt.paint(res.hit);
        showScore(cur.pct, res);
        cur.heard.hidden = false;
        cur.heard.textContent = 'Máy nghe được: "' + res.heard + '"';
        cur.best = better(cur.best, res);
        status.textContent = resultMsg(res);
        sh.main.disabled = false;
      }
      function selfCheck(ok) {
        if (!cur) return;
        const res = selfResult(cur.line.en, ok);
        cur.best = better(cur.best, res);
        cur.txt.all(ok);
        showScore(cur.pct, res);
        self.hidden = true;
        sh.main.disabled = false;
      }
      sh.main.onclick = () => {
        if (over || !cur) return;
        results.push({ res: cur.best, ids: cur.line.wordIds });
        cur = null;
        next();
      };
      function done() {
        over = true;
        mic.disabled = true;
        const scored = results.filter((x) => x.res);
        if (!scored.length) { sh.finish(false, [], { skip: true, title: 'Đã bỏ qua hội thoại', detail: 'Hội thoại này được tính là bỏ qua' }); return; }
        const passed = scored.filter((x) => x.res.pass).length;
        const ok = speechPass(passed, scored.length);
        const words = [];
        scored.forEach((x) => (x.ids || []).forEach((id) => words.push({ id, ok: x.res.pass })));
        sh.finish(ok, words, { title: ok ? 'Hội thoại tốt lắm!' : 'Cần luyện thêm', detail: 'Đạt ' + passed + '/' + scored.length + ' câu', silent: true, noRetry: true });
      }
      mount(sh.root);
      setTimeout(next, 300);
    });
  }

  // 8) Trả lời câu hỏi bằng giọng nói (Tổng hợp – khó)
  function renderOpenSpeak(ex, ctx) {
    return new Promise((resolve) => {
      const skip = el('button', { class: 'btn-ghost', onclick: () => sh.finish(false, [], { skip: true, title: 'Đã bỏ qua', detail: 'Câu này được tính là bỏ qua, không tính đúng' }) }, 'Bỏ qua');
      const sh = shell(ex, ctx, resolve, { mainLabel: 'Tiếp tục', left: skip });
      const sample = el('div', { class: 'sample', hidden: true }, el('b', {}, 'Trả lời mẫu: '), ex.sample, sayBtn(ex.sample, 'mini'));
      sh.stage.append(el('div', { class: 'question-card' },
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
      sh.stage.append(el('div', { class: 'mic-zone' }, mic), status, heard, self);
      sh.main.onclick = () => sh.finish(ok, [], { title: ok ? 'Câu trả lời tốt!' : 'Cố gắng nói dài hơn nhé', detail: 'Trả lời mẫu: ' + ex.sample, say: ex.sample, silent: true });
      setTimeout(() => { if (sh.root.isConnected) speak(ex.question); }, 450);
      mount(sh.root);
    });
  }

  // 9) Thẻ giới thiệu (ngữ pháp, đoạn văn) – không tính điểm
  function renderInfo(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell(ex, ctx, resolve, { mainLabel: ex.button || 'Bắt đầu' });
      sh.main.disabled = false;
      sh.stage.append(ex.node());
      sh.main.onclick = () => resolve({ ok: true, words: [], info: true });
      mount(sh.root);
    });
  }

  // 10) Viết câu (Bài kiểm tra – Viết): cho 1 từ đã học (kèm nghĩa), 1 từ phụ và một tình huống ngắn;
  //     người học gõ 1 câu có cả 2 từ (đổi dạng từ, đổi thứ tự đều được). ex.grade(câu) do exam.js chấm
  //     (cách dùng từ và hình thức câu, không chấm ngữ pháp). Nộp xong hiện câu mẫu của AI.
  function renderWrite(ex, ctx) {
    return new Promise((resolve) => {
      const sh = shell(ex, ctx, resolve, { mainLabel: 'Nộp câu này', cls: 'type-ex write-ex' });
      const card = el('div', { class: 'wr-card' },
        el('div', { class: 'wr-words' },
          el('span', { class: 'wr-chip main' }, el('b', {}, ex.word.en), el('small', {}, ex.word.vi)),
          el('span', { class: 'wr-plus' }, '+'),
          el('span', { class: 'wr-chip' }, el('b', {}, ex.helper), el('small', {}, 'từ phụ'))),
        el('div', { class: 'wr-scene' }, el('small', {}, 'Tình huống'), el('span', {}, ex.scene)));
      const box = textBox((v) => { sh.main.disabled = !v.trim(); }, { placeholder: 'Viết 1 câu tiếng Anh có cả 2 từ…', max: 220 });
      sh.stage.append(card, box.node, el('p', { class: 'wr-note' }, 'App chỉ kiểm tra cách dùng từ và hình thức câu, không chấm ngữ pháp'));
      const h = { type: (c) => box.type(c), back: () => box.back(), enter: () => { if (!sh.main.disabled) sh.main.click(); }, full: true };
      sh.body.append(keyboard(h));
      bindKeys(sh.root, h);
      // Bài kiểm tra: hết giờ thì câu đang viết dở vẫn được chấm
      if (ctx.exam) ctx.exam.partial = () => ({ text: box.value() });
      sh.main.onclick = () => {
        const g = ex.grade(box.value());
        const ok = g.score >= 60;
        box.lock(ok);
        const mark = (on, label, pts) => (on ? '✓ ' : '✗ ') + label + ' ' + (on ? pts : 0) + '/' + pts;
        sh.finish(ok, [], { title: g.score + '/100 điểm', detail: 'Câu mẫu: ' + ex.model, say: ex.model, noRetry: true, score: g.score,
          sub: [mark(g.usedWord, 'Từ đã học', 40), mark(g.usedHelper, 'Từ phụ', 25), mark(g.form, 'Viết hoa đầu câu, có dấu chấm câu', 20), mark(g.len, 'Dài 5–25 từ', 15)].join(' · ') });
      };
      mount(sh.root);
    });
  }

  function render(ex, ctx) {
    const fn = { choice: renderChoice, match: renderMatch, suggest: renderSuggest, type: renderType, cloze: renderCloze,
      build: renderBuild, speak: renderSpeak, talk: renderTalk, openSpeak: renderOpenSpeak, info: renderInfo, write: renderWrite }[ex.kind];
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
  // Nút "Xem cấu trúc" (ẩn sẵn) phía trên câu hỏi của bài ôn ngữ pháp
  function gramTip(g) {
    const box = el('div', { class: 'tip', hidden: true }, el('div', { class: 'tip-t' }, '📘 ' + g.title), el('div', { class: 'tip-b' }, g.pattern + '\n' + g.tip));
    return el('div', { class: 'tip-wrap' }, el('button', { class: 'chip-btn tip-toggle', onclick: () => { box.hidden = !box.hidden; Sfx.play('tap'); } }, '📘 Xem cấu trúc'), box);
  }

  const make = {
    // skill / diff: kỹ năng (m Từ và nghĩa · l Nghe · s Nói) và độ khó (1 Dễ · 2 Trung bình · 3 Khó) dùng để lên cấp từ
    choiceEnVi: (w, pool) => ({ kind: 'choice', title: 'Chọn nghĩa đúng', prompt: w.en, say: w.en, emoji: w.emoji, options: opts(w, distract(w, 3, pool, 'vi'), 'vi'), correctId: w.id, wordId: w.id, skill: 'm', diff: 1 }),
    choiceViEn: (w, pool) => ({ kind: 'choice', title: 'Chọn từ tiếng Anh', prompt: w.vi, emoji: w.emoji, options: opts(w, distract(w, 3, pool, 'en'), 'en'), correctId: w.id, wordId: w.id, sayAfter: w.en, skill: 'm', diff: 1 }),
    // Kiểm tra xong hiện khung từ (từ, loại từ, phiên âm, nghĩa, câu ví dụ) che kín phần đáp án
    listenPick: (w, pool) => ({ kind: 'choice', title: 'Nghe và chọn từ', audio: w.en, options: opts(w, distract(w, 3, pool, 'en'), 'en'), correctId: w.id, wordId: w.id,
      mute: { title: 'Chọn từ tiếng Anh', text: w.vi }, card: w, skill: 'l', diff: 2 }),
    listenMeaning: (w, pool) => ({ kind: 'choice', title: 'Nghe và chọn nghĩa', audio: w.en, options: opts(w, distract(w, 3, pool, 'vi'), 'vi'), correctId: w.id, wordId: w.id,
      mute: { title: 'Chọn nghĩa đúng', text: w.en }, card: w, skill: 'l', diff: 2 }),
    // Từ mới: từ + hình lớn + 2 lựa chọn nghĩa
    newWord: (w, pool) => ({ kind: 'choice', title: 'Chọn bản dịch', prompt: w.en, say: w.en, art: w.emoji, oneCol: true,
      options: opts(w, distract(w, 1, pool, 'vi'), 'vi'), correctId: w.id, wordId: w.id, card: w, skill: 'm', diff: 1 }),
    // Nghe câu hỏi tiếng Anh, chọn câu trả lời tiếng Anh phù hợp
    listenQA: (pair, others) => {
      // others: các câu trả lời sai đã xếp theo thứ tự ưu tiên (Gen.qaDistractors)
      const wrong = uniqBy(others.filter((o) => norm(o.a) !== norm(pair.a)), (o) => norm(o.a)).slice(0, 3).map((o) => o.a);
      const all = shuffle([pair.a, ...wrong]);
      return { kind: 'choice', title: 'Nghe câu hỏi, chọn câu trả lời', audio: pair.q, options: all.map((v, i) => ({ id: 'o' + i, label: v })),
        correctId: 'o' + all.indexOf(pair.a), wordIds: pair.wordIds || [], explain: 'Câu hỏi: ' + pair.q, oneCol: true,
        mute: { title: 'Đọc câu hỏi, chọn câu trả lời', text: pair.q } };
    },
    // Hội thoại nhập vai: A máy nói, B người học đọc
    talk: (title, lines, pool) => ({ kind: 'talk', title: 'Hội thoại · ' + title, skill: 's', diff: 3,
      lines: lines.map(([who, en, vi]) => ({ who, en, vi, wordIds: who === 'B' && pool ? window.Gen.wordIdsIn(en, pool) : [] })) }),
    // Từ vựng mới: hiện sẵn các cặp để học, bấm "Xáo trộn" rồi ghép
    study: (words) => ({ kind: 'match', title: 'Từ vựng mới', study: true, left: 'text', right: 'vi', pairs: words.map((w) => ({ id: w.id, en: w.en, vi: w.vi })), skill: 'm', diff: 1 }),
    match: (words, left, right) => ({ kind: 'match', title: left === 'audio' ? 'Nghe và ghép từ' : 'Ghép từ với nghĩa', left: left || 'text', right: right || 'vi',
      pairs: words.map((w) => ({ id: w.id, en: w.en, vi: w.vi })), skill: left === 'audio' ? 'l' : 'm', diff: 1 }),
    suggest: (w, dir, pool) => ({ kind: 'suggest', title: dir === 'en2vi' ? 'Nghĩa tiếng Việt là gì?' : 'Từ tiếng Anh là gì?', dir, skill: 'm', diff: dir === 'vi2en' ? 2 : 1,
      show: dir === 'en2vi' ? w.en : w.vi, answer: dir === 'en2vi' ? w.vi : w.en, wordId: w.id,
      suggestions: uniqBy(pool.concat([w]), (x) => (dir === 'en2vi' ? x.vi : x.en)).map((x) => (dir === 'en2vi' ? x.vi : x.en)) }),
    typeWord: (w) => ({ kind: 'type', title: 'Viết từ tiếng Anh', bigWord: w.vi, answer: w.en, answerVi: null, wordId: w.id, skill: 'm', diff: 3 }),
    dictation: (w) => ({ kind: 'type', title: 'Nghe và viết lại', audio: w.en, answer: w.en, answerVi: w.vi, wordId: w.id, skill: 'l', diff: 3 }),
    build: (w, dir, pool) => {
      const toEn = dir === 'vi2en';
      const right = toEn ? w.ex.enChunks : w.ex.viChunks;
      const others = shuffle(pool.filter((x) => x.id !== w.id && x.ex).flatMap((x) => (toEn ? x.ex.enChunks : x.ex.viChunks)))
        .filter((c) => !right.includes(c));
      // Câu hỏi có gạch chấm dưới từng cụm, chạm để xem nghĩa cụm (cụm tiếng Anh và tiếng Việt tương ứng theo thứ tự)
      const src = toEn ? w.ex.viChunks : w.ex.enChunks;
      const hint = toEn ? w.ex.enChunks : w.ex.viChunks;
      const chunks = src.length === hint.length ? src.map((c, i) => [c, hint[i]]) : null;
      return { kind: 'build', title: toEn ? 'Dịch sang tiếng Anh' : 'Dịch sang tiếng Việt', prompt: toEn ? w.ex.vi : w.ex.en, say: toEn ? null : w.ex.en, chunks,
        answer: right.join(' '), answerVi: toEn ? null : w.ex.en, sayAnswer: w.ex.en, bank: shuffle(right.concat([...new Set(others)].slice(0, 2))), tip: tipOf(w), wordId: w.id };
    },
    listenBuild: (w, pool) => {
      const others = shuffle(pool.filter((x) => x.id !== w.id && x.ex).flatMap((x) => x.ex.enChunks)).filter((c) => !w.ex.enChunks.includes(c));
      return { kind: 'build', title: 'Bạn nghe thấy gì?', audio: w.ex.en, answer: w.ex.en, answerVi: w.ex.vi, bank: shuffle(w.ex.enChunks.concat([...new Set(others)].slice(0, 2))), wordId: w.id };
    },
    typeSentence: (w) => ({ kind: 'type', title: 'Dịch sang tiếng Anh', prompt: w.ex.vi, answer: w.ex.en, wordId: w.id }),
    speakWord: (w, mode) => ({ kind: 'speak', title: mode === 'mid' ? 'Tự đọc từ này' : 'Nghe rồi đọc theo', text: w.en, ipa: w.ipa, vi: w.vi,
      allowListen: mode !== 'mid', autoplay: mode !== 'mid', wordId: w.id, skill: 's', diff: mode === 'mid' ? 2 : 1 }),
    // Nói – khó: nhìn nghĩa tiếng Việt, tự nhớ và nói từ tiếng Anh
    speakMeaning: (w) => ({ kind: 'speak', title: 'Nói từ tiếng Anh có nghĩa này', text: w.en, vi: w.vi, hideText: true, allowListen: false, autoplay: false, wordId: w.id, skill: 's', diff: 3 }),
    speakLine: (l, words) => ({ kind: 'speak', title: 'Đọc to câu này', text: l.en, vi: l.vi, sentence: true, allowListen: true, autoplay: false,
      wordIds: words ? window.Gen.wordIdsIn(l.en, words) : [] }),
    speakSentence: (w) => ({ kind: 'speak', title: 'Đọc to câu này', text: w.ex.en, vi: w.ex.vi, sentence: true, allowListen: true, autoplay: false, wordId: w.id }),
    cloze: (items) => ({ kind: 'cloze', title: 'Điền từ vào đoạn văn', items, skill: 'm', diff: 3 }),
    listenLine: (seg, others) => {
      const wrong = shuffle(others.filter((o) => o.vi !== seg.vi)).slice(0, 3).map((o) => o.vi);
      const all = shuffle([seg.vi, ...wrong]);
      return { kind: 'choice', title: 'Nghe và chọn nghĩa của câu', audio: seg.en, options: all.map((v, i) => ({ id: 'o' + i, label: v })),
        correctId: 'o' + all.indexOf(seg.vi), wordIds: seg.wordIds || [], explain: seg.en, mute: { title: 'Chọn nghĩa của câu', text: seg.en } };
    },
    question: (q, extra) => Object.assign({ kind: 'choice', title: 'Câu hỏi', prompt: q.q,
      options: q.options.map((o, i) => ({ id: 'o' + i, label: o })), correctId: 'o' + q.options.indexOf(q.answer), wordIds: q.wordIds || [] },
      extra || {}, extra && extra.audio ? { mute: { title: 'Đọc rồi trả lời', text: extra.audio } } : {}),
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
    // Ôn ngữ pháp (x = câu luyện { en, vi } của Gen.grammarSentences). gdiff: 1 Dễ · 2 Trung bình · 3 Khó
    // Dễ: câu tiếng Việt + câu tiếng Anh có chỗ trống + 4 từ tiếng Anh để chọn
    gFillVi: (g, x, pool) => {
      const b = window.Gen.grammarBlank(g, x, pool);
      if (!b) return null;
      return { kind: 'choice', title: 'Chọn từ điền vào chỗ trống', prompt: x.vi, big: b.before + '_____' + b.after,
        options: b.options.map((o, i) => ({ id: 'o' + i, label: o })), correctId: 'o' + b.options.indexOf(b.target),
        gid: g.id, gdiff: 1, explain: x.en, sayAfter: x.en, tipG: g };
    },
    // Trung bình: câu tiếng Việt + các mảnh từ tiếng Anh để xếp thành câu (thêm tối đa 2 từ nhiễu cùng cấu trúc)
    gBuild: (g, x) => {
      const words = x.en.replace(/[.!?]+\s*$/, '').replace(/[,;:!?.]/g, ' ').split(/\s+/).filter(Boolean);
      if (words.length < 2) return null;
      const low = new Set(words.map((t) => t.toLowerCase()));
      const extra = shuffle((window.Gen.FOCUS[g.id] || []).filter((f) => !low.has(f))).slice(0, 2);
      return { kind: 'build', title: 'Sắp xếp thành câu tiếng Anh', prompt: x.vi, answer: x.en, sayAnswer: x.en,
        bank: shuffle(words.concat(extra)), gid: g.id, gdiff: 2, tipG: g };
    },
    // Khó: câu tiếng Việt, tự gõ cả câu tiếng Anh (chấp nhận viết tắt / viết đủ: I'm = I am)
    gType: (g, x) => ({ kind: 'type', title: 'Viết câu tiếng Anh', prompt: x.vi, answer: x.en, loose: true, free: true, gid: g.id, gdiff: 3, tipG: g }),
    gIntro: (g) => ({ kind: 'info', title: 'Cấu trúc: ' + g.title, button: 'Bắt đầu 10 câu', node: () => el('div', { class: 'gram-card' },
      el('div', { class: 'gram-pattern' }, g.pattern),
      el('p', { class: 'gram-explain' }, g.explain),
      el('div', { class: 'tip' }, el('div', { class: 'tip-b' }, g.tip)),
      el('div', { class: 'gram-ex' }, g.examples.map((e) => el('div', { class: 'gram-ex-row' }, sayBtn(e.en, 'mini'), el('div', {}, el('b', {}, e.en), el('small', {}, e.vi)))))) }),
  };

  window.Ex = { render, make, ICON, sayBtn, emojiCard, wave, mount, explainFail, micButton, isMuted: muted, examMode, chunkText, fillVi };
})();
