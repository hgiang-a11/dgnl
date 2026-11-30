/*
 * ỨNG DỤNG: màn hình (Trang chủ, Luyện tập, Câu chuyện, Cài đặt) và các luồng học.
 */
(function () {
  'use strict';
  const { C, el, $, shuffle, S, save, resetAll, dayKey, today, addSeconds, markActive, accuracy, getWord, syncExtra,
    INDEX, introduceLesson, grade, pickReview, levelNo, nextLesson, learnedGrammar, learnedIds, learnedWords, Voice } = window.Core;
  const Ex = window.Ex;
  const { ICON } = Ex;

  const SVG = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    dumbbell: '<svg viewBox="0 0 24 24"><path d="M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11v16H5.5A2.5 2.5 0 0 0 3 21.5zM21 5.5A2.5 2.5 0 0 0 18.5 3H13v16h5.5a2.5 2.5 0 0 1 2.5 2.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.8l1.7 2.7 3.1-.7.7 3.1 2.7 1.7-1.5 2.7 1.5 2.7-2.7 1.7-.7 3.1-3.1-.7L12 21.2l-1.7-2.7-3.1.7-.7-3.1-2.7-1.7 1.5-2.7-1.5-2.7 2.7-1.7.7-3.1 3.1.7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.6.7-5 4.6 1.4 6.6L12 17.3l-5.9 3.3 1.4-6.6-5-4.6 6.6-.7z" fill="currentColor"/></svg>',
    chest: '<svg viewBox="0 0 120 90"><rect x="8" y="34" width="104" height="48" rx="8" fill="#2f7de1"/><path d="M8 42a12 12 0 0 1 12-8h80a12 12 0 0 1 12 8v6H8z" fill="#5aa6ff"/><rect x="8" y="34" width="104" height="8" fill="#1f5fb8" opacity=".5"/><rect x="54" y="36" width="12" height="18" rx="2" fill="#ffd54a"/><circle cx="60" cy="46" r="3" fill="#8a5a00"/><rect x="18" y="44" width="6" height="32" fill="#ffd54a"/><rect x="96" y="44" width="6" height="32" fill="#ffd54a"/><path d="M30 26l8-6 8 6M74 26l8-6 8 6" fill="none" stroke="#ffd54a" stroke-width="3" stroke-linecap="round"/></svg>',
  };

  const sessionState = { active: false };
  const GLOSS = new Map();
  INDEX.forEach((w) => GLOSS.set(w.en.toLowerCase(), w.vi));

  // ---------- Khung chung ----------
  const view = () => $('#view');
  const overlay = () => $('#overlay');
  let tab = 'home';

  function toast(msg) {
    const t = el('div', { class: 'toast' }, msg);
    document.body.append(t);
    setTimeout(() => t.remove(), 2400);
  }

  function confirmBox(msg, okText, cancelText) {
    return new Promise((resolve) => {
      const close = (v) => { box.remove(); resolve(v); };
      const box = el('div', { class: 'modal' }, el('div', { class: 'modal-card' },
        el('p', {}, msg),
        el('div', { class: 'modal-btns' },
          el('button', { class: 'btn ghost', onclick: () => close(false) }, cancelText || 'Ở lại'),
          el('button', { class: 'btn primary', onclick: () => close(true) }, okText || 'Thoát'))));
      document.body.append(box);
    });
  }

  function sheet(title, content) {
    const close = () => back.remove();
    const back = el('div', { class: 'sheet-back', onclick: (e) => { if (e.target === back) close(); } },
      el('div', { class: 'sheet' },
        el('div', { class: 'sheet-head' }, el('h2', {}, title), el('button', { class: 'x', onclick: close, 'aria-label': 'Đóng' }, '✕')),
        content));
    document.body.append(back);
    return { close };
  }

  function openOverlay(node) {
    document.body.classList.add('in-flow');
    overlay().replaceChildren(node);
    overlay().hidden = false;
    overlay().scrollTop = 0;
  }
  function closeOverlay() {
    overlay().hidden = true;
    overlay().replaceChildren();
    document.body.classList.remove('in-flow');
    renderTab();
  }

  function speakerBtn(text) {
    return el('button', { class: 'speaker-big', 'aria-label': 'Nghe', onclick: () => Voice.speak(text) }, el('span', { html: ICON.speaker }));
  }
  function footer(onExit, nextLabel, onNext, extra) {
    return el('div', { class: 'ex-foot' },
      el('button', { class: 'round-btn', 'aria-label': 'Thoát', onclick: onExit }, el('span', { html: ICON.back })),
      el('button', { class: 'main-btn', onclick: onNext }, nextLabel || 'Tiếp Theo'),
      extra || null);
  }

  // Chạy một dãy bài tập; trả về { exited, done, correct, answers }
  async function runSession(items, opts) {
    let exitRes;
    const exitP = new Promise((r) => { exitRes = r; });
    const onExit = async () => {
      const yes = await confirmBox('Bạn muốn thoát? Tiến độ đã làm vẫn được lưu.', 'Thoát', 'Tiếp tục học');
      if (yes) exitRes({ exit: true });
    };
    const queue = items.map((ex) => ({ ex, attempt: 0 }));
    let done = 0, gem = 0, correct = 0, answers = 0;
    sessionState.active = true;
    try {
      while (queue.length) {
        const item = queue.shift();
        item.attempt++;
        const total = done + queue.length + 1;
        const res = await Ex.render(item.ex, { progress: done / total, gem, onExit, exit: exitP });
        if (res.exit) return { exited: true, done, correct, answers };
        answers++;
        if (res.ok) { correct++; gem++; }
        if (opts && opts.onAnswer) opts.onAnswer(item.ex, res, item.attempt === 1);
        if (!res.ok && item.attempt === 1) queue.push(item); // sai lần đầu: làm lại cuối bài
        else done++;
      }
    } finally {
      sessionState.active = false;
    }
    return { exited: false, done, correct, answers };
  }

  // Màn hình kết quả chung
  function summary(opts) {
    const node = el('div', { class: 'summary' },
      el('div', { class: 'sum-icon' }, opts.icon || '🎉'),
      el('h1', {}, opts.title),
      opts.sub ? el('p', { class: 'sum-sub' }, opts.sub) : null,
      el('div', { class: 'sum-grid' }, (opts.stats || []).map((s) =>
        el('div', { class: 'sum-stat' }, el('b', {}, s[1]), el('span', {}, s[0])))),
      el('button', { class: 'main-btn wide', onclick: () => { closeOverlay(); } }, opts.btn || 'Về trang chủ'));
    openOverlay(node);
  }

  // ---------- Bài học ----------
  function introCard(lesson, w, i, n) {
    return new Promise((resolve) => {
      const bar = el('div', { class: 'bar-fill', style: { width: ((i / n) * 100) + '%' } });
      const node = el('div', { class: 'intro' },
        el('div', { class: 'ex-top' }, el('div', { class: 'progress' }, bar)),
        el('div', { class: 'intro-tag' }, 'Bài ' + lesson.no + ' · ' + lesson.title + ' · từ ' + (i + 1) + '/' + n),
        el('div', { class: 'intro-emoji' }, w.emoji),
        el('div', { class: 'intro-word' }, w.en),
        el('div', { class: 'ipa' }, w.ipa),
        el('div', { class: 'audio-row' }, speakerBtn(w.en)),
        el('div', { class: 'intro-vi' }, w.vi),
        w.ex ? el('div', { class: 'intro-ex' }, el('div', { class: 'ex-en' }, w.ex.en), el('div', { class: 'ex-vi' }, w.ex.vi)) : null,
        footer(async () => {
          const yes = await confirmBox('Bạn muốn thoát bài học? Bạn có thể học lại sau.', 'Thoát', 'Ở lại');
          if (yes) resolve(false);
        }, i === n - 1 ? 'Bắt đầu luyện' : 'Tiếp Theo', () => resolve(true)));
      openOverlay(node);
      setTimeout(() => Voice.speak(w.en), 300);
    });
  }

  function splash(lesson) {
    return new Promise((resolve) => {
      const stars = [0, 1, 2].map((i) => el('span', { class: 'big-star s' + i, html: SVG.star }));
      const node = el('div', { class: 'splash' },
        el('div', { class: 'stars' }, stars),
        el('h1', {}, 'Từ vựng mới'),
        el('p', { class: 'splash-sub' }, el('b', {}, 'Các hình minh họa của chúng tôi'), ' sẽ giúp bạn ghi nhớ từ mới lâu dài.'),
        el('button', { class: 'main-btn wide', onclick: () => resolve() }, 'Tiếp tục'));
      openOverlay(node);
    });
  }

  async function startLesson(lesson) {
    introduceLesson(lesson.no);
    await splash(lesson);
    for (let i = 0; i < lesson.words.length; i++) {
      const w = window.Core.getWord(`L${lesson.no}-${i + 1}`);
      const next = await introCard(lesson, w, i, lesson.words.length);
      if (!next) { closeOverlay(); return; }
    }
    const { exercises } = Ex.lessonExercises(lesson.no);
    const r = await runSession(exercises, {
      onAnswer: (ex, res, first) => { if (first) res.words.forEach((w) => grade(w.id, w.ok, 'learn')); },
    });
    if (r.exited) { closeOverlay(); return; }
    // Hoàn thành bài
    S.lessonsDone.push(lesson.id);
    S.lastDoneDay = dayKey();
    if (!S.gram[lesson.grammarId]) S.gram[lesson.grammarId] = { level: 1 };
    today().lessons++;
    markActive();
    save();
    summary({
      icon: '🏆', title: 'Hoàn thành Bài ' + lesson.no,
      sub: lesson.title + ' · ' + lesson.words.length + ' từ mới · ' + lesson.grammarId.toUpperCase() + ' đã mở khóa',
      stats: [['Câu đúng', r.correct + '/' + r.answers], ['Chuỗi ngày', S.streak.count], ['Đã học', learnedIds().length + ' từ']],
    });
  }

  // ---------- Ôn tập ----------
  async function startReview() {
    const ids = pickReview(20);
    if (!ids.length) { toast('Chưa có từ nào để ôn. Hãy mở rương từ vựng trước.'); return; }
    const exs = Ex.reviewExercises(ids);
    let promoted = 0, wrong = 0;
    const r = await runSession(exs, {
      onAnswer: (ex, res, first) => {
        if (!first) return;
        res.words.forEach((w) => {
          if (w.ok) promoted++; else wrong++;
          grade(w.id, w.ok, 'review');
        });
      },
    });
    if (r.exited) { closeOverlay(); return; }
    markActive();
    summary({
      icon: '💪', title: 'Ôn tập xong',
      sub: 'Trả lời đúng thì từ lên một mức. Trả lời sai thì giữ nguyên mức.',
      stats: [['Lên mức', promoted], ['Cần ôn lại', wrong], ['Chính xác', (r.answers ? Math.round((100 * r.correct) / r.answers) : 0) + '%']],
    });
  }

  // ---------- Ngữ pháp ----------
  async function startGrammar() {
    const learned = learnedGrammar();
    if (!learned.length) { toast('Hãy học xong một bài để mở ngữ pháp.'); return; }
    const picks = shuffle(learned).sort((a, b) => S.gram[a.id].level - S.gram[b.id].level).slice(0, 2);
    const stats = {};
    let items = [];
    picks.forEach((g) => {
      const lvl = S.gram[g.id].level || 1;
      stats[g.id] = { ok: 0, total: 0, level: lvl };
      items = items.concat(Ex.grammarExercises(g, lvl));
    });
    const r = await runSession(items, {
      onAnswer: (ex, res, first) => {
        if (!first || !res.words.length) return;
        // Câu ngữ pháp thuộc cấu trúc nào: lấy theo bài của từ đó
        const g = picks.find((p) => p.lessonNo === window.Core.getWord(res.words[0].id).lessonNo);
        if (!g) return;
        stats[g.id].total++;
        if (res.words[0].ok) stats[g.id].ok++;
        today().grammar++;
        save();
      },
    });
    if (r.exited) { closeOverlay(); return; }
    const lines = picks.map((g) => {
      const s = stats[g.id];
      const pct = s.total ? s.ok / s.total : 0;
      if (pct >= 0.8 && S.gram[g.id].level < 3) S.gram[g.id].level++;
      return g.title + ': ' + Math.round(pct * 100) + '%';
    });
    markActive();
    save();
    summary({ icon: '📘', title: 'Ôn ngữ pháp xong', sub: 'Đạt 80% trở lên thì lên độ khó. ' + lines.join(' · '), stats: [['Câu đã làm', r.answers], ['Chính xác', (r.answers ? Math.round((100 * r.correct) / r.answers) : 0) + '%']] });
  }

  // ---------- Luyện tập tự do ----------
  async function startPractice() {
    const words = learnedWords().filter((w) => w.ex);
    if (!words.length) { toast('Hãy học bài đầu tiên để có câu luyện tập.'); return; }
    const items = Ex.practiceExercises(6);
    const r = await runSession(items, {});
    if (r.exited) { closeOverlay(); return; }
    markActive();
    summary({ icon: '🎯', title: 'Luyện xong', stats: [['Câu đúng', r.correct + '/' + r.answers], ['Chuỗi ngày', S.streak.count]] });
  }

  // ---------- Truyện trinh thám ----------
  function storyStars(s) { return S.stars[s.id] || 0; }
  function storyUnlocked(s) { return S.lessonsDone.includes(C.lessons.find((l) => l.no === s.requiresLesson).id); }

  function tokensNode(text, onWord) {
    return el('p', { class: 'story-line' }, text.split(/([A-Za-z']+)/).map((part) => {
      if (!/^[A-Za-z']+$/.test(part)) return part;
      return el('span', { class: 'tok', onclick: (e) => { e.stopPropagation(); onWord(part); } }, part);
    }));
  }

  function openStory(s) {
    S.lastStory = s.id;
    save();
    let earned = 0;
    const max = 10;
    const showProgress = () => `${Math.min(max, Math.max(earned, storyStars(s)))}/${max} sao`;
    const keepStars = () => { S.stars[s.id] = Math.max(storyStars(s), earned); save(); };

    // Bước 1: đọc
    function stepRead() {
      const list = el('div', { class: 'story-list' });
      s.lines.forEach((ln) => {
        const vi = el('div', { class: 'story-vi', hidden: true }, ln.vi);
        const row = el('div', { class: 'story-row', onclick: () => { vi.hidden = !vi.hidden; } },
          tokensNode(ln.en, (w) => {
            const key = w.toLowerCase();
            toast(GLOSS.has(key) ? w + ' = ' + GLOSS.get(key) : w + ' (từ ngữ pháp)');
          }), vi);
        list.append(row);
      });
      const node = el('div', { class: 'story' },
        el('div', { class: 'story-head' }, el('span', {}, s.icon + ' ' + s.title), el('span', { class: 'stars-txt' }, showProgress())),
        el('div', { class: 'story-hint' }, 'Bước 1 · Đọc. Bấm vào câu để xem nghĩa, bấm vào từ để xem nghĩa từ.'),
        list,
        footer(() => closeOverlay(), 'Đọc xong', () => {
          if (earned < 1) earned = 1;
          keepStars();
          stepListen();
        }));
      openOverlay(node);
    }

    // Bước 2: nghe
    function stepListen() {
      let idx = -1;
      const cur = el('div', { class: 'story-now' }, 'Bấm "Nghe cả đoạn" để bắt đầu');
      const playBtn = el('button', { class: 'main-btn wide' }, 'Nghe cả đoạn');
      const foot = footer(() => closeOverlay(), 'Tiếp Theo', () => {
        if (mainBtn.disabled) return;
        if (earned < 2) earned = 2;
        keepStars();
        stepQuiz();
      });
      const mainBtn = foot.querySelector('.main-btn');
      mainBtn.disabled = true;
      let playing = false;
      playBtn.onclick = async () => {
        if (playing) return;
        playing = true;
        playBtn.disabled = true;
        for (idx = 0; idx < s.lines.length; idx++) {
          cur.textContent = s.lines[idx].en;
          await Voice.speak(s.lines[idx].en, 0.85);
        }
        cur.textContent = 'Đã nghe xong cả đoạn';
        playing = false;
        playBtn.disabled = false;
        playBtn.textContent = 'Nghe lại';
        mainBtn.disabled = false;
      };
      const node = el('div', { class: 'story' },
        el('div', { class: 'story-head' }, el('span', {}, s.icon + ' ' + s.title), el('span', { class: 'stars-txt' }, showProgress())),
        el('div', { class: 'story-hint' }, 'Bước 2 · Nghe. Nghe cả đoạn rồi trả lời câu hỏi.'),
        el('div', { class: 'big-speaker-wrap' }, el('button', { class: 'speaker-big huge', onclick: () => playBtn.click() }, el('span', { html: ICON.speaker }))),
        cur,
        el('div', { class: 'story-actions' }, playBtn),
        foot);
      openOverlay(node);
    }

    // Bước 3: trắc nghiệm
    async function stepQuiz() {
      const items = s.questions.map((q, i) => Ex.storyChoice(q, i));
      let got = 0;
      const r = await runSession(items, {
        onAnswer: (ex, res, first) => { if (first && res.ok) got++; },
      });
      if (r.exited) { closeOverlay(); return; }
      earned = Math.max(earned, 2) + got * 2;
      const best = Math.max(storyStars(s), Math.min(max, earned));
      S.stars[s.id] = best;
      markActive();
      save();
      summary({ icon: best >= max ? '🕵️' : '🔎', title: best >= max ? 'Đã giải vụ án!' : 'Hoàn thành một phần',
        sub: s.title, stats: [['Trả lời đúng', got + '/' + s.questions.length], ['Số sao', best + '/' + max]], btn: 'Về danh sách truyện' });
    }
    stepRead();
  }

  // ---------- Nhập từ bên ngoài ----------
  function parseWords(text) {
    const out = [];
    text.split(/\r?\n/).forEach((line) => {
      const parts = line.split(/\t|;|\|| - | = |,/).map((p) => p.trim()).filter(Boolean);
      if (parts.length < 2) return;
      const en = parts[0], vi = parts.slice(1).join(', ');
      if (!/[a-zA-Z]/.test(en) || /^(en|english|tiếng anh|word)$/i.test(en)) return;
      out.push({ en, vi });
    });
    return out;
  }
  function importWords(list) {
    const existing = new Set([...INDEX.values()].map((w) => w.en.toLowerCase()));
    let n = 0;
    const now = Date.now();
    list.forEach((item, i) => {
      const key = item.en.toLowerCase();
      if (existing.has(key)) return;
      existing.add(key);
      const id = 'X' + now.toString(36) + i;
      S.extra.push({ id, en: item.en, vi: item.vi, ipa: '', emoji: '📝', ex: null });
      S.words[id] = { level: 2, due: now, ok: 0, bad: 0 };
      n++;
    });
    syncExtra();
    today().newWords += n;
    save();
    return n;
  }
  function importSheet() {
    const area = el('textarea', { class: 'import-area', rows: 8, placeholder: 'Mỗi dòng một từ, ví dụ:\napple; quả táo\nbreakfast = bữa sáng' });
    const sh = sheet('Nạp từ bên ngoài', el('div', {},
      el('p', { class: 'muted' }, 'Viết mỗi dòng: tiếng Anh, dấu ; (hoặc | hay dấu =), rồi nghĩa tiếng Việt. Từ nạp vào sẽ được ôn ngay.'),
      area,
      el('button', { class: 'main-btn wide', onclick: () => {
        const list = parseWords(area.value);
        if (!list.length) { toast('Chưa đọc được từ nào. Kiểm tra lại định dạng.'); return; }
        const n = importWords(list);
        sh.close();
        toast(n ? `Đã nạp ${n} từ mới` : 'Các từ này đã có trong kho');
        renderTab();
      } }, 'Nạp từ')));
  }

  // ---------- Màn hình ----------
  function ring(pct, label) {
    const r = 58, c = 2 * Math.PI * r;
    return el('div', { class: 'ring' },
      el('svg', { viewBox: '0 0 140 140' },
        el('circle', { cx: 70, cy: 70, r, class: 'ring-bg' }),
        el('circle', { cx: 70, cy: 70, r, class: 'ring-fg', style: { strokeDasharray: `${c * pct} ${c}` } })),
      el('div', { class: 'ring-in' }, label));
  }

  function homeScreen() {
    const minutes = Math.floor(today().sec / 60);
    const goal = S.goal || 15;
    const acc = accuracy();
    const nxt = nextLesson();
    const doneToday = S.lastDoneDay === dayKey();
    const pctDay = Math.min(100, Math.round((minutes / goal) * 100));
    const streakPos = ((S.streak.count - 1) % 7 + 1) / 7;

    let chestBody;
    if (!nxt) {
      chestBody = [el('div', { class: 'chest-title' }, 'Bạn đã học hết nội dung hiện có'),
        el('p', { class: 'muted' }, 'Các phần mới sẽ được thêm sau.'),
        el('button', { class: 'main-btn wide', onclick: startReview }, 'Ôn lại các từ')];
    } else if (doneToday) {
      chestBody = [el('div', { class: 'chest-title' }, 'Hôm nay bạn đã mở rương rồi'),
        el('p', { class: 'muted' }, 'Ngày mai có bài mới. Bây giờ bạn có thể ôn lại.'),
        el('button', { class: 'main-btn wide', onclick: startReview }, 'Ôn lại các từ')];
    } else {
      chestBody = [el('div', { class: 'chest-title' }, 'Mở rương chứa từ vựng trong ngày'),
        el('div', { class: 'chest', html: SVG.chest }),
        el('p', { class: 'muted' }, 'Bài ' + nxt.no + ': ' + nxt.title + ' · 10 từ mới'),
        el('button', { class: 'open-btn', onclick: () => startLesson(nxt) }, 'Mở')];
    }

    return el('section', { class: 'screen home' },
      el('div', { class: 'top-row' },
        el('button', { class: 'badge-acc', title: 'Tỷ lệ đúng gần đây', onclick: () => toast('Tỷ lệ trả lời đúng gần đây: ' + (acc === null ? 'chưa có' : acc + '%')) },
          el('b', {}, acc === null ? '–' : acc + '%')),
        el('div', { class: 'goal-pill' },
          el('div', { class: 'goal-row' }, el('span', {}, 'Mục tiêu ngày'), el('b', {}, goal + ' phút')),
          el('div', { class: 'goal-bar' }, el('i', { style: { width: pctDay + '%' } }))),
        el('button', { class: 'avatar', 'aria-label': 'Cài đặt', onclick: () => { tab = 'settings'; renderTab(); } }, '🦉')),
      el('div', { class: 'streak-area' },
        ring(streakPos, el('div', { class: 'streak-in' },
          el('div', { class: 'flame' }, '🔥'),
          el('div', { class: 'streak-n' }, String(S.streak.count)),
          el('div', { class: 'streak-l' }, 'CHUỖI NGÀY'))),
        el('button', { class: 'level-btn', onclick: levelSheet }, 'Cấp độ ' + levelNo())),
      el('div', { class: 'chest-card' }, chestBody));
  }

  function levelSheet() {
    const rows = C.lessons.map((l, i) => {
      const done = S.lessonsDone.includes(l.id);
      const isNext = nextLesson() && nextLesson().id === l.id;
      return el('div', { class: 'lesson-row' + (done ? ' done' : isNext ? ' next' : ' locked') },
        el('span', { class: 'lesson-ico' }, done ? '✅' : isNext ? '▶️' : '🔒'),
        el('div', { class: 'lesson-txt' }, el('b', {}, 'Bài ' + l.no + ' · ' + l.title), el('span', {}, l.words.length + ' từ · ' + l.grammarId.toUpperCase())));
    });
    sheet('Cấp A0 · Lộ trình', el('div', {}, el('p', { class: 'muted' }, 'Mỗi ngày học một bài. Hoàn thành bài này mới mở bài sau.'), rows,
      el('p', { class: 'muted small' }, 'Các cấp A1 đến C2 sẽ được thêm sau.')));
  }

  function practiceScreen() {
    const todayS = today();
    const words = learnedIds().length, gr = learnedGrammar().length;
    const sample = learnedWords().filter((w) => w.ex)[0];
    const due = learnedWords().slice(0, 3).map((w) => w.en).join(', ') || 'Chưa có từ';
    const cards = [
      ['Từ mới', todayS.newWords, 10],
      ['Từ đã ôn tập', todayS.reviewed, 20],
      ['Ngữ pháp', todayS.grammar, 10],
    ];
    const minutes = Math.floor(todayS.sec / 60);
    return el('section', { class: 'screen practice' },
      el('h1', { class: 'screen-title' }, 'Mài dũa kỹ năng'),
      el('button', { class: 'card-grad', onclick: startPractice },
        el('div', {}, el('div', { class: 'card-t' }, 'Bài học thực hành'),
          el('span', { class: 'pill' }, sample ? sample.ex.en : 'Học bài đầu tiên để mở')),
        el('div', { class: 'sparkle', 'aria-hidden': 'true' }, '✨')),
      el('button', { class: 'card-dark', onclick: startReview },
        el('div', {}, el('div', { class: 'card-t' }, 'Ôn lại các từ'),
          el('span', { class: 'pill purple' }, due)),
        el('div', { class: 'dumb', 'aria-hidden': 'true' }, '🏋️')),
      el('h2', { class: 'sec-title' }, 'Bộ sưu tập của bạn'),
      el('div', { class: 'coll' },
        el('div', { class: 'coll-card' }, el('b', {}, String(words)), el('span', {}, 'từ')),
        el('div', { class: 'coll-card' }, el('b', {}, String(gr)), el('span', {}, 'quy tắc'))),
      el('div', { class: 'sec-head' }, el('h2', { class: 'sec-title' }, 'Hôm nay'),
        el('span', { class: 'time-pill' }, '⏱ ' + (minutes < 1 ? 'dưới 1 phút' : minutes + ' phút'))),
      el('div', { class: 'stat-row' }, cards.map((c) => {
        const ok = c[1] >= c[2];
        return el('div', { class: 'stat-card' },
          el('div', { class: 'stat-badge ' + (ok ? 'great' : 'try') }, ok ? 'TUYỆT VỜI' : 'CỐ LÊN'),
          el('div', { class: 'stat-n' }, String(c[1])),
          el('div', { class: 'stat-l' }, c[0]),
          el('div', { class: 'dots' }, Array.from({ length: 10 }, (_, i) => el('i', { class: i < Math.round(Math.min(1, c[1] / c[2]) * 10) ? 'on' : '' }))));
      })),
      el('button', { class: 'linkish', onclick: startGrammar }, 'Ôn ngữ pháp (2 cấu trúc, mỗi cấu trúc 10 câu)'),
      el('button', { class: 'linkish', onclick: importSheet }, 'Nạp từ bên ngoài'));
  }

  function storiesScreen() {
    const solved = C.stories.filter((s) => storyStars(s) >= 10).length;
    const last = C.stories.find((s) => s.id === S.lastStory);
    const tile = (s) => {
      const open = storyUnlocked(s);
      return el('button', { class: 'tile' + (open ? '' : ' locked'), onclick: () => (open ? openStory(s) : toast('Hoàn thành Bài ' + s.requiresLesson + ' để mở truyện này')) },
        el('div', { class: 'tile-art' }, open ? s.icon : '🔒'),
        el('div', { class: 'tile-t' }, s.title),
        el('div', { class: 'tile-s' }, open ? '★ ' + storyStars(s) + '/10' : 'Bài ' + s.requiresLesson));
    };
    const placeholder = () => el('div', { class: 'tile locked' }, el('div', { class: 'tile-art' }, '🔒'), el('div', { class: 'tile-t' }, 'Sắp có'), el('div', { class: 'tile-s' }, 'B1'));
    return el('section', { class: 'screen stories' },
      el('div', { class: 'stories-head' },
        el('h1', {}, 'Những câu chuyện trinh thám'),
        el('p', {}, 'Chọn vụ án, đọc và nghe để cải thiện kỹ năng đọc và nghe của bạn.')),
      el('div', { class: 'sec-head' }, el('div', {}, el('span', { class: 'lvl-badge a0' }, 'A0'), el('h2', { class: 'sec-title' }, 'Dành cho lính mới')),
        el('span', { class: 'muted small' }, 'Số vụ đã giải ' + solved + '/' + C.stories.length)),
      el('div', { class: 'tiles' }, C.stories.map(tile)),
      el('div', { class: 'sec-head' }, el('div', {}, el('span', { class: 'lvl-badge b1' }, 'B1'), el('h2', { class: 'sec-title' }, 'Thử thách hơn nữa'))),
      el('div', { class: 'tiles' }, placeholder(), placeholder(), placeholder()),
      last ? el('div', { class: 'mini-bar' },
        el('div', { class: 'mini-t' }, el('small', {}, 'Đang đọc'), el('b', {}, last.title), el('small', {}, storyStars(last) + '/10 sao')),
        el('button', { class: 'main-btn', onclick: () => openStory(last) }, 'Tiếp tục')) : null);
  }

  function settingsScreen() {
    const sel = el('select', { class: 'select', onchange: (e) => { S.goal = Number(e.target.value); save(); renderTab(); } },
      [10, 15, 20, 30].map((m) => el('option', { value: m, selected: m === (S.goal || 15) }, m + ' phút mỗi ngày')));
    const speech = { unknown: 'Chưa kiểm tra', loading: 'Đang tải…', ready: 'Đã cài và sẵn sàng', missing: 'Chưa cài (xem README để thêm mô hình)', error: 'Lỗi khi tải mô hình' }[Voice.state] || 'Chưa kiểm tra';
    return el('section', { class: 'screen settings' },
      el('h1', { class: 'screen-title' }, 'Cài đặt'),
      el('div', { class: 'set-card' },
        el('div', { class: 'set-row' }, el('span', {}, 'Mục tiêu học mỗi ngày'), sel)),
      el('div', { class: 'set-card' },
        el('button', { class: 'set-row btnrow', onclick: importSheet }, el('span', {}, 'Nạp từ bên ngoài'), el('b', {}, '›')),
        el('div', { class: 'set-row' }, el('span', {}, 'Nhận diện giọng nói'), el('small', { class: 'muted' }, speech))),
      el('div', { class: 'set-card' },
        el('button', { class: 'set-row btnrow danger', onclick: async () => {
          const yes = await confirmBox('Xóa toàn bộ tiến độ trên máy này? Việc này không hoàn tác được.', 'Xóa hết', 'Hủy');
          if (yes) { resetAll(); toast('Đã xóa tiến độ'); renderTab(); }
        } }, el('span', {}, 'Xóa toàn bộ tiến độ'), el('b', {}, '›'))),
      el('p', { class: 'muted small center' }, 'Ứng dụng chạy hoàn toàn trên máy. Không cần mạng và không cần tài khoản.'));
  }

  const SCREENS = { home: homeScreen, practice: practiceScreen, stories: storiesScreen, settings: settingsScreen };

  function renderTab() {
    view().replaceChildren(SCREENS[tab]());
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
    view().scrollTop = 0;
  }

  function buildNav() {
    const items = [['home', 'home', 'Trang chủ'], ['practice', 'dumbbell', 'Luyện tập'], ['stories', 'book', 'Truyện'], ['settings', 'gear', 'Cài đặt']];
    const nav = $('#nav');
    nav.replaceChildren(...items.map(([t, ic, label]) => el('button', { class: 'nav-btn', 'data-tab': t, 'aria-label': label,
      onclick: () => { tab = t; renderTab(); } }, el('span', { html: SVG[ic] }))));
  }

  function boot() {
    buildNav();
    renderTab();
    setInterval(() => { if (sessionState.active && !document.hidden) addSeconds(10); }, 10000);
    setTimeout(() => { Voice.model().then(() => { if (tab === 'settings') renderTab(); }); }, 800);
  }

  window.App = { boot, toast };
  document.addEventListener('DOMContentLoaded', boot);
})();
