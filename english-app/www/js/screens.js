/*
 * MÀN HÌNH CHÍNH (4 tab):
 * Trang chủ · Ôn tập · Truyện · Cài đặt
 * và các trang phụ: Thống kê, Ôn từ vựng, Ngữ pháp, Từ điển, Bài tập tự chọn, Bài tập kiểm tra, Giọng nói, Dữ liệu.
 */
(function () {
  'use strict';
  const { C, S, el, pic, save, fold, LEVELS, INDEX, getWord, lessonWords, levelOf, poolIds, levelCounts, dueCount, skillsOf,
    today, week, streakNow, accuracy, currentLesson, lessonState, starsOf, levelNo, learnedGrammar, grammarOf,
    syncExtra, importWords, resetAll, exportCode, importCode, Sfx, Voice, Native, PART_NAMES, partsOf, nextPart, phaseProgress, studyStats } = window.Core;
  const UI = window.UI;
  const { toast, confirm, sheet, page, ring, segmented, countUp } = UI;
  const { ICON } = window.Ex;
  const Flow = window.Flow;

  const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.6.7-5 4.6 1.4 6.6L12 17.3l-5.9 3.3 1.4-6.6-5-4.6 6.6-.7z" fill="currentColor"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const HUES = [[262, 230], [200, 170], [330, 290], [28, 350], [150, 190], [45, 15], [280, 320], [190, 230]];
  const minutesToday = () => Math.floor(today().sec / 60);
  const remember = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('hta-ui-' + k)); localStorage.setItem('hta-ui-' + k, JSON.stringify(v)); } catch (e) { return null; } return v; };

  // ================= TRANG CHỦ =================
  const carouselState = { idx: null, done: null }; // done: các bài đã xong ở lần vẽ trước, để biết bài nào vừa học xong
  function home() {
    const goal = S.set.goal;
    const min = minutesToday();
    const pct = Math.min(1, min / goal);
    const streak = streakNow();
    const wk = week();
    const pp = phaseProgress();
    const top = el('div', { class: 'top-row' },
      // Vòng tròn %: tiến trình chương (cấp độ) đang học, tính theo số sao
      el('button', { class: 'acc-badge chapter', 'aria-label': 'Tiến trình chương', onclick: pathSheet },
        ring({ size: 56, stroke: 6, pct: pp.pct, color: pp.phase.color, inner: el('div', { class: 'chap-in' }, el('b', {}, Math.round(pp.pct * 100) + '%'), el('small', {}, pp.phase.id)) })),
      el('button', { class: 'goal-pill' + (pct >= 1 ? ' done' : ''), onclick: goalPage },
        el('div', { class: 'goal-row' }, el('span', {}, 'Mục tiêu ngày'), el('b', {}, goal + ' phút')),
        el('div', { class: 'goal-bar' }, el('i', { style: { width: Math.round(pct * 100) + '%' } })),
        pct >= 1 ? el('span', { class: 'goal-spark' }, '✨') : null),
      el('button', { class: 'orb', 'aria-label': 'Thống kê', onclick: statsPage }, el('span', {}, pic('📊'))));
    const streakBlock = el('div', { class: 'streak' },
      ring({ size: 180, stroke: 13, pct: wk.filter((d) => d.active).length / 7, cls: 'streak-ring', inner: el('div', { class: 'streak-in' },
        el('div', { class: 'flame' + (streak ? ' lit' : '') }, '🔥'), el('div', { class: 'streak-n' }, String(streak)), el('div', { class: 'streak-l' }, 'CHUỖI NGÀY')) }),
      el('div', { class: 'streak-side' },
        el('div', { class: 'week' }, wk.map((d) => el('div', { class: 'wday' + (d.active ? ' on' : '') + (d.today ? ' today' : '') }, el('i', {}, d.active ? '✓' : ''), el('small', {}, d.label)))),
        el('button', { class: 'level-pill', onclick: pathSheet }, 'Cấp độ ' + levelNo(), el('span', { class: 'lp-arrow' }, '›'))));
    return el('section', { class: 'screen fit home' }, top, streakBlock, lessonCarousel());
  }

  // Băng chuyền bài học: mỗi bài là một khung trống đúng kích thước, chỉ các thẻ quanh thẻ đang xem mới có nội dung (165 bài vẫn nhẹ).
  // Khi cuộn chỉ ghi kiểu cho vài thẻ gần giữa, không đọc lại vị trí từng thẻ, chỉ thẻ đang xem có hiệu ứng
  const NEAR = 4; // số thẻ có nội dung ở mỗi bên của thẻ đang xem
  function lessonCarousel() {
    const lessons = C.lessons;
    const cur = currentLesson();
    const curIdx = cur ? lessons.indexOf(cur) : lessons.length - 1;
    const track = el('div', { class: 'car-track' });
    const stateOf = (les) => { const n = starsOf(les); return n === 3 ? 'done' : les === cur ? 'next' : n ? 'started' : 'open'; };
    const states = lessons.map(stateOf);
    const before = carouselState.done;
    carouselState.done = new Set(lessons.filter((_, i) => states[i] === 'done'));
    const fresh = new Set(before ? [...carouselState.done].filter((les) => !before.has(les)) : []); // vừa học xong: vòng xanh chạy một lượt
    const cards = lessons.map((_, i) => el('div', { class: 'lcard ' + states[i] }));
    const filled = new Set();
    const fill = (i) => { if (i < 0 || i >= lessons.length || filled.has(i)) return; filled.add(i); cards[i].replaceChildren(...lessonCard(lessons[i], i, states[i], fresh.delete(lessons[i]))); };
    // Thẻ thấy được trên màn hình thì vẽ ngay. Thẻ xa hơn vẽ dần, mỗi khung hình một thẻ, để vuốt nhanh không bị khựng
    let later = 0;
    function fillAround(idx) {
      fill(idx); fill(idx + 1); fill(idx - 1);
      if (!later) later = requestAnimationFrame(fillNext);
    }
    function fillNext() {
      later = 0;
      const next = Array.from({ length: NEAR - 1 }, (_, j) => j + 2).flatMap((k) => [active + k, active - k]).find((i) => i >= 0 && i < lessons.length && !filled.has(i));
      const far = next === undefined ? [...filled].find((i) => Math.abs(i - active) > NEAR + 2) : undefined;
      if (next === undefined && far === undefined) return;
      if (next !== undefined) fill(next); else { filled.delete(far); cards[far].replaceChildren(); }
      later = requestAnimationFrame(fillNext);
    }
    // Thẻ cuối: các trình độ chưa có bài
    const soon = C.phases.filter((p) => p.soon).map((p) => p.id);
    if (soon.length) cards.push(el('div', { class: 'lcard' }, el('div', { class: 'portal soon' }, el('div', { class: 'soon-ico' }, '🚀'), el('div', { class: 'portal-text' }, el('small', {}, 'Sắp ra mắt'),
      el('h3', {}, 'Cấp ' + soon[0] + (soon.length > 1 ? ' → ' + soon[soon.length - 1] : ''))))));
    track.append(...cards);
    const fab = el('button', { class: 'car-fab', 'aria-label': 'Về bài cần học', hidden: true }, el('span', { html: ARROW }));
    const wrap = el('div', { class: 'carousel' }, el('div', { class: 'clouds' }), track, fab, window.Chest.button());
    let cs = 280, raf = 0, active = -1;
    function measure() {
      const w = track.clientWidth, h = track.clientHeight;
      if (!w || !h) return;
      cs = Math.round(Math.max(150, Math.min(w * 0.74, h - 14)));
      track.style.setProperty('--cs', cs + 'px');
      const pad = Math.round((w - cs) / 2) + 'px';
      track.style.paddingLeft = pad; track.style.paddingRight = pad;
    }
    function update(full) {
      raf = 0;
      const f = track.scrollLeft / cs;
      const idx = Math.max(0, Math.min(cards.length - 1, Math.round(f)));
      // Chỉ ghi kiểu cho vài thẻ quanh thẻ đang xem (không đọc lại bố cục → cuộn mượt)
      const from = full ? 0 : Math.max(0, idx - 3), to = full ? cards.length - 1 : Math.min(cards.length - 1, idx + 3);
      for (let i = from; i <= to; i++) {
        const d = Math.abs(i - f), a = Math.min(1, d);
        const c = cards[i];
        c.style.transform = 'scale(' + (1 - a * 0.16).toFixed(3) + ')';
        c.style.opacity = (1 - a * 0.42).toFixed(3);
        c.classList.toggle('near', d < 2.5);
      }
      if (idx !== active) {
        if (cards[active]) cards[active].classList.remove('active');
        fillAround(idx);
        cards[idx].classList.add('active');
        active = idx;
        carouselState.idx = idx;
        fab.hidden = idx === curIdx;
        fab.classList.toggle('right', idx < curIdx);
      }
    }
    track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => update(false)); }, { passive: true });
    track.addEventListener('scrollend', () => update(true), { passive: true });
    // Đi xa thì nhảy tới gần đó trước rồi mới trượt, để không phải vẽ mọi thẻ ở giữa đường
    function scrollTo(i, smooth) {
      const here = Math.round(track.scrollLeft / cs);
      if (smooth && Math.abs(i - here) > NEAR) track.scrollTo({ left: (i + (here < i ? -NEAR : NEAR)) * cs, behavior: 'auto' });
      track.scrollTo({ left: i * cs, behavior: smooth ? 'smooth' : 'auto' });
    }
    fab.onclick = () => { Sfx.play('tap'); scrollTo(curIdx, true); };
    window.App.onMounted(() => {
      measure();
      scrollTo(Math.min(carouselState.idx !== null ? carouselState.idx : curIdx, cards.length - 1), false);
      update(true);
    });
    carouselState.scrollTo = (i, smooth) => scrollTo(i, smooth);
    carouselState.measure = () => { const i = active; measure(); if (i >= 0) scrollTo(i, false); update(true); };
    return wrap;
  }

  // Bài đã xong (đủ 3 sao): một vòng xanh khép kín ở viền ngoài. fresh: vừa học xong, vòng chạy một lượt rồi đứng yên
  const doneRing = (fresh) => el('svg:svg', { class: 'done-ring' + (fresh ? ' fresh' : ''), viewBox: '0 0 100 100', 'aria-hidden': 'true' },
    el('svg:circle', { cx: 50, cy: 50, r: 49, pathLength: 100 }));
  // Nội dung của một thẻ (khung thẻ do lessonCarousel tạo). st: done, next, started, open
  function lessonCard(les, i, st, fresh) {
    const parts = partsOf(les);
    const nk = nextPart(les);
    const [h1, h2] = HUES[i % HUES.length];
    // Chưa học phần Từ vựng: ẩn từ (dấu ?), vẫn học được ngay. Học xong: hiện hình các từ
    const art = parts[0]
      ? lessonWords(les.no).slice(0, 6).map((w, k) => el('span', { class: 'float f' + k, style: { '--d': (k * 0.6) + 's' } }, pic(w.emoji, true)))
      : [el('span', { class: 'mystery' }, '?'), el('span', { class: 'mystery m2' }, '?')];
    const label = nk < 0 ? 'Ôn lại' : (nk === 0 && st !== 'next' ? 'Học bài này' : (nk + 1) + ' · ' + PART_NAMES[nk]);
    // 3 sao = 3 phần: Từ vựng · Ngữ pháp · Thực hành. Chạm vào sao để học phần đó
    const stars = el('div', { class: 'pstars' }, [0, 1, 2].map((k) => el('button', { class: 'pstar' + (parts[k] ? ' on' : '') + (k === nk ? ' next' : ''),
      'aria-label': 'Phần ' + (k + 1) + ': ' + PART_NAMES[k], onclick: (e) => { e.stopPropagation(); Sfx.play('tap'); Flow.lesson(les, k); } }, el('span', { html: STAR }))));
    return [
      el('div', { class: 'portal', style: { '--h1': h1, '--h2': h2 } },
        el('div', { class: 'portal-art' }, art, el('span', { class: 'portal-icon' }, pic(les.icon))),
        el('div', { class: 'portal-text' }, el('small', {}, 'Bài học ' + les.no + ' · ' + les.phase), el('h3', {}, les.title)),
        stars,
        el('button', { class: 'portal-btn ' + st, onclick: (e) => { e.stopPropagation(); Sfx.play('tap'); Flow.lesson(les); } }, label)),
      st === 'done' ? doneRing(fresh) : null].filter(Boolean);
  }

  // Lộ trình: mở sẵn chương đang học, các chương khác thu gọn, chạm vào tên chương để mở hoặc đóng
  function pathSheet() {
    const body = el('div', { class: 'path' });
    const pp = phaseProgress(), cur = currentLesson();
    C.phases.forEach((p) => {
      const ls = C.lessons.filter((l) => l.phase === p.id);
      const done = ls.filter((l) => starsOf(l) === 3).length;
      const rows = el('div', { class: 'phase-rows', hidden: true });
      const head = el(p.soon ? 'div' : 'button', { class: 'phase-head', onclick: p.soon ? null : () => { Sfx.play('tap'); toggle(rows.hidden); } },
        el('span', { class: 'phase-badge' }, p.id), el('div', {}, el('b', {}, p.name), el('small', {}, p.soon ? 'Sắp có' : done + '/' + ls.length + ' bài · ' + p.desc)),
        p.soon ? null : el('span', { class: 'phase-chev', html: CHEV }));
      const block = el('div', { class: 'phase' + (p.soon ? ' soon' : ''), style: { '--c': p.color } }, head,
        p.soon ? null : el('div', { class: 'phase-bar' }, el('i', { style: { width: (ls.length ? (100 * done) / ls.length : 0) + '%' } })), rows);
      function toggle(on) {
        if (on && !rows.childElementCount) rows.append(...ls.map(lessonRow)); // danh sách bài chỉ vẽ khi mở chương
        rows.hidden = !on;
        block.classList.toggle('on', on);
        if (!p.soon) head.setAttribute('aria-expanded', String(on));
      }
      const lessonRow = (l) => {
        const st = lessonState(l), g = grammarOf(l.grammarId);
        return el('button', { class: 'lrow ' + st, onclick: () => { sh.close(); if (carouselState.scrollTo) carouselState.scrollTo(C.lessons.indexOf(l), true); setTimeout(() => Flow.lesson(l), 250); } },
          el('span', { class: 'lrow-ico' }, st === 'done' ? '✅' : st === 'next' ? '▶️' : st === 'started' ? '📗' : '📘'),
          el('div', { class: 'lrow-t' }, el('b', {}, l.no + '. ' + l.title), el('small', {}, (l.review ? 'Ôn: ' : '') + g.title)),
          el('span', { class: 'lrow-stars' }, '★'.repeat(starsOf(l)) + '☆'.repeat(3 - starsOf(l))));
      };
      if (!p.soon) toggle(p.id === pp.phase.id);
      body.append(block);
    });
    const sh = sheet('Lộ trình học A0 → C2', el('div', {},
      el('p', { class: 'muted' }, 'Chương đang học: ' + pp.phase.name + ' · ' + pp.got + '/' + pp.total + ' sao (' + Math.round(pp.pct * 100) + '%). Mỗi bài có 3 sao = 3 phần: Từ vựng, Ngữ pháp, Thực hành. Học bài nào, phần nào cũng được.'), body), { bottom: true });
    // Đưa bài cần học tiếp vào giữa khung nhìn (chương dài 30 bài)
    const next = body.querySelector('.lrow.next');
    if (next && C.lessons.filter((l) => l.phase === cur.phase).indexOf(cur) > 3) requestAnimationFrame(() => next.scrollIntoView({ block: 'center' }));
  }

  // ================= TAB ÔN TẬP =================
  // ================= TAB ÔN TẬP (gộp Ôn tập và Luyện tập) =================
  const CHEV = '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function reviewTab() {
    const total = poolIds().length;
    const due = dueCount();
    const saved = window.AI ? window.AI.loadItems().filter((x) => x.saved).length : 0;
    // Thẻ gọn: số nằm cạnh biểu tượng, dưới là tên và một dòng mô tả ngắn
    const card = (cls, icon, num, title, sub, onClick) => el('button', { class: 'rv-card ' + cls, onclick: () => { Sfx.play('tap'); onClick(); } },
      el('span', { class: 'rv-top' }, el('span', { class: 'rv-ico' }, pic(icon)), el('b', { class: 'rv-n' }, String(num)), el('span', { class: 'rv-chev', html: CHEV })),
      el('span', { class: 'rv-t' }, title), el('small', {}, sub));
    return el('section', { class: 'screen review stats-page rv-fit' },
      el('div', { class: 'tab-head' }, el('h1', { class: 'screen-title' }, 'Ôn tập'),
        el('p', { class: 'muted' }, total ? (due ? due + ' từ đến hạn ôn · ' : '') + total + ' từ đã học' : 'Học bài đầu tiên ở Trang chủ để mở phần ôn tập')),
      el('div', { class: 'rv-grid' },
        card('c1', '🔤', due || total, 'Từ vựng', due ? 'từ cần ôn hôm nay' : 'từ để ôn lại', vocabPage),
        card('c2', '📘', learnedGrammar().length, 'Ngữ pháp', 'cấu trúc đã học', grammarPage),
        card('c3', '📖', total, 'Từ điển', 'tra từ đã học', wordBankPage),
        card('c4', '🎯', saved || 3, 'Bài tập tự chọn', saved ? 'bài AI đã lưu' : 'dạng bài dùng AI', () => window.AI.workoutPage()),
        el('button', { class: 'rv-card rv-test', onclick: () => { Sfx.play('tap'); testPage(); } },
          el('span', { class: 'rv-ico' }, pic('📋')), el('span', { class: 'rv-t' }, 'Bài tập kiểm tra'),
          el('small', { class: 'rv-sub' }, '4 kỹ năng · có đồng hồ'), el('span', { class: 'rv-chev', html: CHEV }))),
      ...todayWeek());
  }
  function levelBar(counts) {
    return el('div', { class: 'lvl-dist' },
      el('div', { class: 'lvl-bar' }, [1, 2, 3, 4, 5].map((l) => el('i', { style: { flex: String(counts[l] || 0), background: LEVELS[l].color } }))),
      el('div', { class: 'lvl-legend' }, [1, 2, 3, 4, 5].map((l) => el('span', {}, el('i', { style: { background: LEVELS[l].color } }), LEVELS[l].name + ' ', el('b', {}, String(counts[l] || 0))))));
  }

  // Ôn từ vựng: chọn 1 trong 4 loại, rồi chọn độ khó và số từ (hộp nổi giữa màn hình)
  const VOCAB_DESC = {
    meaning: ['Ghép 5 từ tiếng Anh với 5 nghĩa tiếng Việt', 'Nhìn nghĩa tiếng Việt, gõ từ tiếng Anh (có gợi ý)', 'Nhìn nghĩa tiếng Việt, tự gõ từng chữ cái'],
    listen: ['Nghe rồi ghép với từ tiếng Anh', 'Nghe rồi chọn từ đúng', 'Nghe rồi tự viết lại từ tiếng Anh'],
    speak: ['Nghe máy đọc rồi đọc theo', 'Tự đọc từ, không nghe trước', 'Nhìn nghĩa tiếng Việt, tự nhớ và nói từ tiếng Anh'],
    mix: ['Trộn ngẫu nhiên các dạng Dễ của 3 kỹ năng', 'Trộn ngẫu nhiên các dạng Trung bình', 'Trộn ngẫu nhiên các dạng Khó'],
  };
  const DIFF_SEG = [{ value: 'easy', label: 'Dễ', icon: '🌱' }, { value: 'mid', label: 'Trung bình', icon: '🌿' }, { value: 'hard', label: 'Khó', icon: '🌳' }];
  function vocabPage() {
    const total = poolIds().length;
    if (!total) { toast('Chưa có từ để ôn. Hãy học bài đầu tiên!', '📚'); return; }
    const modes = [['meaning', '🔤', 'Từ và nghĩa', 'Ghép nghĩa, gõ từ tiếng Anh'], ['listen', '🎧', 'Nghe', 'Nghe rồi ghép, chọn hoặc viết lại'],
      ['speak', '🎤', 'Nói', 'Đọc theo, tự đọc, tự nhớ từ'], ['mix', '🧩', 'Tổng hợp', 'Trộn ngẫu nhiên cả 3 kỹ năng']];
    const pg = page('Ôn từ vựng', el('div', { class: 'vm' },
      el('p', { class: 'muted' }, total + ' từ đã học' + (dueCount() ? ', ' + dueCount() + ' từ đến hạn ôn' : '') + '. Từ lên cấp khi luyện đủ 3 kỹ năng: Từ và nghĩa, Nghe, Nói.'),
      el('div', { class: 'vm-grid' }, modes.map(([v, ic, t, d], i) => el('button', { class: 'vm-card c' + (i + 1), onclick: () => { Sfx.play('tap'); setup(v, t); } },
        el('span', { class: 'vm-ico' }, pic(ic)), el('b', {}, t), el('small', {}, d)))),
      el('p', { class: 'vm-rule' }, '🌱 Dễ: lên tới Đã ôn · 🌿 Trung bình: lên tới Đã thuộc · 🌳 Khó: lên Thông thạo')), { fit: true });
    function setup(mode, title) {
      const saved = remember('review') || {};
      const o = { mode, level: ['easy', 'mid', 'hard'].includes(saved.level) ? saved.level : 'easy', size: [10, 20, 30].includes(saved.size) ? saved.size : 10 };
      const desc = el('p', { class: 'mode-desc' });
      const start = el('button', { class: 'btn-main wide' });
      const draw = () => { desc.textContent = VOCAB_DESC[mode][{ easy: 0, mid: 1, hard: 2 }[o.level]]; start.textContent = 'Bắt đầu ôn ' + Math.min(o.size, total) + ' từ'; };
      const sh = sheet(title, el('div', { class: 'setup' },
        el('div', { class: 'field-label' }, 'Độ khó'),
        segmented(DIFF_SEG, o.level, (v) => { o.level = v; draw(); }),
        desc,
        el('div', { class: 'field-label' }, 'Số từ'),
        segmented([{ value: 10, label: '10' }, { value: 20, label: '20' }, { value: 30, label: '30' }], o.size, (v) => { o.size = v; draw(); }),
        start));
      start.onclick = () => { remember('review', o); sh.close(); UI.launch(pg, vocabPage, () => Flow.review(Object.assign({}, o))); };
      draw();
    }
  }

  // Bài tập kiểm tra: 4 kỹ năng Nghe, Nói, Đọc, Viết, có đồng hồ (xem exam.js)
  function testPage() { window.Exam.page(); }

  // ================= Ôn ngữ pháp: nút lớn "Ôn lại ngữ pháp" + danh sách cấu trúc đã học (5 cấp như từ) =================
  const glv = (g) => (S.gram[g.id] && S.gram[g.id].level) || 1;
  // Tên cấp của cấu trúc ngữ pháp: giống từ, riêng cấp 1 gọi là "Mới" (không phải "Từ mới")
  const gName = (g) => (glv(g) <= 1 ? 'Mới' : LEVELS[glv(g)].name);
  const GRAM_DESC = { easy: 'Đọc câu tiếng Việt, chọn từ đúng điền vào câu tiếng Anh', mid: 'Đọc câu tiếng Việt, xếp các mảnh từ thành câu tiếng Anh',
    hard: 'Đọc câu tiếng Việt, tự gõ cả câu tiếng Anh', mix: 'Trộn ngẫu nhiên cả 3 dạng Dễ, Trung bình, Khó' };
  function grammarPage() {
    const gs = learnedGrammar();
    if (!gs.length) { toast('Học phần Ngữ pháp của một bài để mở ôn ngữ pháp', '📘'); return; }
    const reopen = grammarPage;
    const pg = page('Ôn ngữ pháp', el('div', { class: 'gp' },
      el('button', { class: 'ai-big gp-big', onclick: () => { Sfx.play('tap'); gramDialog(pg, reopen, null); } },
        el('span', { class: 'ai-big-ico' }, pic('📘')), el('div', {}, el('b', {}, 'Ôn lại ngữ pháp'), el('small', {}, 'Mỗi lần 2 cấu trúc, ưu tiên cấu trúc cấp thấp'))),
      el('div', { class: 'sec-head' }, el('h2', {}, 'Cấu trúc đã học'), el('small', { class: 'muted' }, gs.length + ' cấu trúc')),
      el('div', { class: 'gram-list' }, gs.map((g) => el('button', { class: 'gram-row', onclick: () => { Sfx.play('tap'); gramDialog(pg, reopen, [g]); } },
        el('div', { class: 'gram-row-t' }, el('b', {}, g.title), el('small', {}, 'Bài ' + g.lessonNo + ' · ' + g.pattern)),
        el('span', { class: 'lvl-chip', style: { '--c': LEVELS[glv(g)].color } }, gName(g))))),
      el('p', { class: 'vm-rule' }, 'Đúng hết các câu của một cấu trúc ngay lần đầu thì cấu trúc lên cấp. 🌱 Dễ: tới Đã ôn · 🌿 Trung bình: tới Đã thuộc · 🌳 Khó: lên Thông thạo')));
  }
  // Hộp tạo bài ngữ pháp. only = [g]: ôn riêng một cấu trúc (10 câu, không chọn số câu)
  function gramDialog(pg, reopen, only) {
    const saved = remember('gram2') || {};
    const o = { diff: ['easy', 'mid', 'hard', 'mix'].includes(saved.diff) ? saved.diff : 'easy', count: only ? 10 : [10, 20, 30].includes(saved.count) ? saved.count : 10 };
    // Hai cấu trúc cấp thấp nhất (cùng cấp thì ngẫu nhiên); "Đổi" lấy cặp tiếp theo
    const order = window.Core.shuffle(learnedGrammar()).sort((a, b) => glv(a) - glv(b));
    let at = 0;
    const pair = () => (only || (order.length <= 2 ? order : [order[at % order.length], order[(at + 1) % order.length]]));
    const box = el('div', { class: 'gd-list' });
    const drawPair = () => box.replaceChildren(...pair().map((g) => el('div', { class: 'gd-row' }, el('span', {}, '📘'),
      el('div', { class: 'gd-t' }, el('b', {}, g.title), el('small', {}, g.pattern)),
      el('span', { class: 'lvl-chip', style: { '--c': LEVELS[glv(g)].color } }, gName(g)))));
    drawPair();
    const desc = el('p', { class: 'mode-desc' });
    const go = el('button', { class: 'btn-main wide' }, 'Tạo');
    const draw = () => { desc.textContent = GRAM_DESC[o.diff]; };
    const tip = only ? el('div', { class: 'tip' }, el('div', { class: 'tip-t' }, '📘 ' + only[0].pattern), el('div', { class: 'tip-b' }, only[0].tip)) : null;
    const sh = sheet(only ? 'Ôn: ' + only[0].title : 'Ôn lại ngữ pháp', el('div', { class: 'setup' },
      el('div', { class: 'field-label' }, only ? 'Cấu trúc' : 'Cấu trúc trong bài ôn'),
      box,
      !only && order.length > 2 ? el('button', { class: 'chip-btn gd-swap', onclick: () => { at += 2; Sfx.play('tap'); drawPair(); } }, '↻ Đổi cấu trúc khác') : null,
      tip,
      el('div', { class: 'field-label' }, 'Độ khó'),
      segmented(DIFF_SEG.concat([{ value: 'mix', label: 'Tổng hợp', icon: '🧩' }]), o.diff, (v) => { o.diff = v; draw(); }),
      desc,
      only ? null : el('div', { class: 'field-label' }, 'Số câu'),
      only ? null : segmented([{ value: 10, label: '10' }, { value: 20, label: '20' }, { value: 30, label: '30' }], o.count, (v) => { o.count = v; }),
      go), { cls: 'gd-sheet' });
    go.onclick = () => {
      if (!only) remember('gram2', { diff: o.diff, count: o.count }); else remember('gram2', Object.assign({}, saved, { diff: o.diff }));
      const gids = pair().map((g) => g.id);
      sh.close();
      UI.launch(pg, reopen, () => Flow.grammar({ gids, diff: o.diff, count: o.count }));
    };
    draw();
  }

  // ================= Từ điển: sắp xếp, từ loại, kỹ năng đã luyện =================
  const POS_ABBR = { n: 'n', v: 'v', adj: 'adj', adv: 'adv', num: 'num', int: 'int', phr: 'phr', pv: 'phr v', q: 'q', pron: 'pron', prep: 'prep', conj: 'conj', det: 'det', mod: 'modal v' };
  const SORTS = [['az', 'A → Z'], ['za', 'Z → A'], ['old', 'Cũ → mới', 'theo thứ tự đã học'], ['new', 'Mới → cũ', 'từ vừa học lên đầu'], ['hi', 'Cấp cao → thấp'], ['lo', 'Cấp thấp → cao']];
  const SKILL_ICO = {
    m: '<svg viewBox="0 0 24 24"><text x="12" y="17" text-anchor="middle" font-size="13" font-weight="900" fill="currentColor" font-family="inherit">Aa</text></svg>',
    l: '<svg viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0 1 16 0v2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="3" y="13" width="5" height="7" rx="2" fill="currentColor"/><rect x="16" y="13" width="5" height="7" rx="2" fill="currentColor"/></svg>',
    s: ICON.mic,
  };
  const SKILL_LABEL = { m: 'Từ và nghĩa', l: 'Nghe', s: 'Nói' };
  const DIFF_LABEL = ['Chưa luyện', 'Dễ', 'Trung bình', 'Khó'];
  // Biểu tượng 3 kỹ năng: màu theo mức cao nhất từng đạt (xám chưa luyện · xanh lá Dễ · xanh dương Trung bình · cam Khó), chấm trắng = đã luyện trong đợt lên cấp này
  const skillDots = (id) => {
    const { rd, sk } = skillsOf(id);
    return el('span', { class: 'sk-row' }, ['m', 'l', 's'].map((k) => el('i', { class: 'sk d' + sk[k] + (rd[k] ? ' rd' : ''), title: SKILL_LABEL[k] + ': ' + DIFF_LABEL[sk[k]], html: SKILL_ICO[k] })));
  };
  const posTag = (w) => (w.pos && POS_ABBR[w.pos] ? el('span', { class: 'wb-pos' }, '(' + POS_ABBR[w.pos] + ')') : null);
  function wordBankPage() {
    let filter = 0, q = '';
    let sort = SORTS.some((x) => x[0] === remember('wb-sort')) ? remember('wb-sort') : 'old';
    const list = el('div', { class: 'wb-list' });
    const input = el('input', { class: 'field', type: 'search', placeholder: 'Tìm từ tiếng Anh hoặc tiếng Việt…' });
    const chips = el('div', { class: 'wb-chips' });
    const sortLabel = el('span', {}, '');
    const sortBtn = el('button', { class: 'chip-btn wb-sort', 'aria-label': 'Sắp xếp', onclick: () => sortDialog() }, el('span', { class: 'ico', html: SORT_ICO }), sortLabel);
    const sorted = (ids) => {
      const lvl = (id) => levelOf(id);
      const low = new Map(ids.map((id) => [id, getWord(id).en.toLowerCase()])), en = (id) => low.get(id);
      const pos = new Map(ids.map((id, i) => [id, i]));
      const abc = new Intl.Collator('en').compare;
      const by = {
        az: (a, b) => abc(en(a), en(b)), za: (a, b) => abc(en(b), en(a)),
        old: (a, b) => pos.get(a) - pos.get(b), new: (a, b) => pos.get(b) - pos.get(a),
        hi: (a, b) => lvl(b) - lvl(a) || abc(en(a), en(b)), lo: (a, b) => lvl(a) - lvl(b) || abc(en(a), en(b)),
      }[sort];
      return ids.slice().sort(by);
    };
    const draw = () => {
      sortLabel.textContent = SORTS.find((x) => x[0] === sort)[1];
      chips.replaceChildren(...[0, 1, 2, 3, 4, 5].map((l) => el('button', { class: 'wb-chip' + (filter === l ? ' on' : ''), style: { '--c': l ? LEVELS[l].color : '#fff' }, onclick: () => { filter = l; draw(); } }, l ? LEVELS[l].name : 'Tất cả')));
      const fq = fold(q);
      const rows = sorted(poolIds()).map(getWord).filter((w) => (!filter || levelOf(w.id) === filter) && (!fq || fold(w.en).includes(fq) || fold(w.vi).includes(fq)));
      rest = rows.slice();
      list.replaceChildren();
      more();
      if (!rows.length) list.append(el('p', { class: 'muted center' }, poolIds().length ? 'Không có từ phù hợp' : 'Chưa có từ nào. Học phần Từ vựng của một bài để mở khóa từ mới.'));
    };
    // Danh sách dài: mỗi lần vẽ 100 từ, cuộn gần hết thì vẽ tiếp
    let rest = [];
    const more = () => {
      list.append(...rest.splice(0, 100).map((w) => {
        const lv = levelOf(w.id);
        return el('button', { class: 'wb-row', onclick: () => { Voice.speak(w.en); wordDialog(w); } },
          el('div', { class: 'wb-t' }, el('b', {}, w.en, posTag(w)), el('small', {}, w.vi + (w.ipa ? '  ·  ' + w.ipa : ''))),
          skillDots(w.id),
          el('span', { class: 'lvl-chip', style: { '--c': LEVELS[lv].color } }, LEVELS[lv].name));
      }));
    };
    list.addEventListener('scroll', () => { if (rest.length && list.scrollTop + list.clientHeight > list.scrollHeight - 600) more(); }, { passive: true });
    function sortDialog() {
      const sh = sheet('Sắp xếp từ', el('div', { class: 'sort-list' }, SORTS.map(([v, label, sub]) => el('button', { class: 'sort-row' + (v === sort ? ' on' : ''), onclick: () => {
        sort = v; remember('wb-sort', v); Sfx.play('tap'); sh.close(); draw(); list.scrollTop = 0;
      } }, el('span', { class: 'sort-dot' }), el('div', {}, el('b', {}, label), sub ? el('small', {}, sub) : null)))), { cls: 'sort-sheet' });
    }
    input.addEventListener('input', () => { q = input.value; draw(); });
    draw();
    page('Từ điển', el('div', { class: 'wb' }, levelBar(levelCounts()), input, chips,
      el('div', { class: 'sk-legend' }, el('span', {}, el('i', { class: 'sk d1', html: SKILL_ICO.m }), 'Từ & nghĩa'), el('span', {}, el('i', { class: 'sk d1', html: SKILL_ICO.l }), 'Nghe'),
        el('span', {}, el('i', { class: 'sk d1', html: SKILL_ICO.s }), 'Nói'), el('span', { class: 'sk-key' }, el('b', { class: 'k1' }), 'Dễ', el('b', { class: 'k2' }), 'TB', el('b', { class: 'k3' }), 'Khó'),
        el('span', { class: 'sk-key' }, el('b', { class: 'kd' }), 'đã luyện đợt này')),
      list,
      el('button', { class: 'btn-soft wide', onclick: importSheet }, '＋ Nạp thêm từ từ bên ngoài')), { fit: true, right: sortBtn });
  }
  // Chi tiết một từ: nghĩa, ví dụ, 3 kỹ năng và điều kiện để lên cấp tiếp
  function wordDialog(w) {
    const lv = levelOf(w.id);
    const { rd, sk } = skillsOf(w.id);
    const need = lv <= 2 ? 1 : lv === 3 ? 2 : 3;
    const miss = ['m', 'l', 's'].filter((k) => rd[k] < need).map((k) => SKILL_LABEL[k]);
    const next = lv >= 5 ? 'Từ này đã ở cấp cao nhất (Thông thạo).'
      : 'Để lên ' + LEVELS[window.Core.nextLevel(lv, need)].name + ': luyện đủ 3 kỹ năng ở mức ' + DIFF_LABEL[need] + (need < 3 ? ' trở lên' : '') + '.'
        + (miss.length ? ' Đợt này còn thiếu: ' + miss.join(', ') + '.' : '');
    const fullPos = w.pos && C.posNames ? C.posNames[w.pos] : '';
    sheet(w.en, el('div', { class: 'wd' },
      el('div', { class: 'wd-top' }, window.Ex.sayBtn(w.en, 'mini'), el('div', {}, el('b', {}, w.vi), el('small', {}, [fullPos, w.ipa].filter(Boolean).join(' · '))),
        el('span', { class: 'lvl-chip', style: { '--c': LEVELS[lv].color } }, LEVELS[lv].name)),
      w.ex ? el('div', { class: 'wd-ex' }, el('div', {}, el('span', {}, w.ex.en), window.Ex.sayBtn(w.ex.en, 'mini')), el('small', {}, w.ex.vi)) : null,
      el('div', { class: 'wd-sk' }, ['m', 'l', 's'].map((k) => el('div', { class: 'wd-sk-row' },
        el('i', { class: 'sk d' + sk[k] + (rd[k] ? ' rd' : ''), html: SKILL_ICO[k] }), el('b', {}, SKILL_LABEL[k]),
        el('span', {}, 'Cao nhất: ' + DIFF_LABEL[sk[k]]), el('small', {}, rd[k] ? 'Đợt này: đã luyện mức ' + DIFF_LABEL[rd[k]] : 'Đợt này: chưa luyện')))),
      el('p', { class: 'wd-next' }, next)), { cls: 'wd-sheet' });
  }
  const SORT_ICO = '<svg viewBox="0 0 24 24"><path d="M7 4v15M7 19l-3-3M7 19l3-3M17 20V5M17 5l-3 3M17 5l3 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // Phần "Hôm nay" và "7 ngày qua" (dùng ở tab Ôn tập và trang Thống kê)
  function todayWeek() {
    const t = today();
    const wk = week();
    const maxMin = Math.max(S.set.goal, ...wk.map((d) => d.min), 1);
    const stat = (label, val, target) => {
      const ok = val >= target;
      return el('div', { class: 'stat' },
        el('div', { class: 'stat-badge ' + (ok ? 'great' : val ? 'go' : 'idle') }, ok ? 'TUYỆT VỜI' : val ? 'CỐ LÊN' : 'CHƯA BẮT ĐẦU'),
        countUp(el('div', { class: 'stat-n' }, '0'), val), el('div', { class: 'stat-l' }, label),
        el('div', { class: 'stat-dots' }, Array.from({ length: 10 }, (_, k) => el('i', { class: k < Math.round(Math.min(1, val / target) * 10) ? 'on' : '' }))));
    };
    return [
      el('div', { class: 'sec-head' }, el('h2', {}, 'Hôm nay'), el('span', { class: 'time-pill' }, '⏱ ' + (minutesToday() < 1 ? 'dưới 1 phút' : minutesToday() + ' phút'))),
      el('div', { class: 'stats' }, stat('Từ mới', t.newWords, 10), stat('Từ đã ôn tập', t.reviewed, 20), stat('Câu ngữ pháp', t.grammar, 10)),
      el('div', { class: 'sec-head' }, el('h2', {}, '7 ngày qua'), el('small', { class: 'muted' }, 'phút học mỗi ngày')),
      el('div', { class: 'chart' }, wk.map((d, i) => el('div', { class: 'bar-col' + (d.today ? ' today' : '') },
        el('span', { class: 'bar-v' }, d.min ? String(d.min) : ''), el('div', { class: 'bar' }, el('i', { style: { height: Math.round((100 * d.min) / maxMin) + '%', '--i': i } })), el('small', {}, d.label))))];
  }

  function statsPage() {
    const acc = accuracy();
    const big = (icon, val, label) => el('div', { class: 'big-stat' }, el('span', {}, icon), el('b', {}, String(val)), el('small', {}, label));
    page('Thống kê', el('div', { class: 'stats-page' },
      el('div', { class: 'big-stats' }, big('🔥', streakNow(), 'chuỗi ngày'), big('📚', S.lessonsDone.length, 'bài đã học'), big('🔤', poolIds().length, 'từ trong kho'), big('🎯', acc === null ? '–' : acc + '%', 'tỷ lệ đúng')),
      ...todayWeek()));
  }

  // Trang mục tiêu ngày: hôm nay so với hôm qua, tuần này so với tuần trước, đổi mục tiêu
  function goalPage() {
    const st = studyStats();
    const goal = S.set.goal;
    const met = st.today >= goal;
    const trend = (a, b) => el('span', { class: 'trend ' + (a > b ? 'up' : a < b ? 'down' : 'same') }, a > b ? '↑' : a < b ? '↓' : '=');
    const goalNum = el('em', {}, String(goal));
    const card = (cls, badge, ico, label, val, prev, prevLabel) => el('div', { class: 'gcard ' + cls },
      badge ? el('span', { class: 'gbadge' }, badge) : null,
      el('div', { class: 'gcard-h' }, el('span', {}, ico), el('small', {}, label)),
      el('div', { class: 'gcard-v' }, countUp(el('b', {}, '0'), val), el('b', {}, ' phút'), trend(val, prev)),
      el('small', { class: 'gcard-prev' }, prevLabel + ': ' + prev + ' phút'));
    const runner = el('div', { class: 'runner' },
      el('div', { class: 'speed' }, [0, 1, 2, 3, 4].map((i) => el('i', { style: { '--i': i } }))),
      el('span', { class: 'runner-emoji' }, pic(met ? '🐆' : '🐢')));
    const pg = page('Mục tiêu ngày', el('div', { class: 'goal-page' },
      runner,
      el('h2', { class: 'goal-title' }, 'Học ', goalNum, ' phút mỗi ngày để tiến bộ nhanh hơn'),
      el('p', { class: 'muted center' }, met ? 'Hôm nay bạn đã đạt mục tiêu. Tuyệt vời!' : 'Hôm nay còn ' + Math.max(0, goal - st.today) + ' phút nữa là đạt mục tiêu.'),
      el('div', { class: 'gcards' },
        card(met ? 'met' : '', met ? 'TUYỆT VỜI!' : 'CỐ LÊN!', '⏱️', 'Đã học hôm nay', st.today, st.yesterday, 'Hôm qua'),
        card('', null, '📅', 'Đã học tuần này', st.week, st.lastWeek, 'Tuần trước')),
      el('button', { class: 'link-btn', onclick: () => {
        const sh = sheet('Đổi mục tiêu mỗi ngày', el('div', { class: 'setup' },
          el('p', { class: 'muted' }, 'Chọn số phút muốn học mỗi ngày.'),
          segmented([5, 10, 15, 20, 30].map((v) => ({ value: v, label: v + ' phút' })), S.set.goal, (v) => {
            S.set.goal = v; save(); goalNum.textContent = String(v); setTimeout(() => sh.close(), 200); toast('Mục tiêu mới: ' + v + ' phút mỗi ngày', '🎯');
          })));
      } }, 'Thay đổi mục tiêu'),
      el('button', { class: 'btn-main wide', onclick: () => pg.close() }, 'Tiếp tục')), { fit: true });
  }

  // ================= TAB TRUYỆN =================
  // Vụ án chia theo trình độ (js/cases.js)
  function stories() {
    const { Cases } = window;
    const caseTile = (c, color) => {
      const p = Cases.progress(c);
      return el('button', { class: 'story-tile case-tile' + (p.solved ? ' solved' : '') + (p.going ? ' going' : ''), 'data-case': c.id, style: { '--a1': c.art[0], '--a2': c.art[1], '--c': color }, onclick: () => { Sfx.play('tap'); Cases.open(c); } },
        el('div', { class: 'st-art photo' }, pic(c.icon), p.solved ? el('span', { class: 'st-solved' }, 'ĐÃ GIẢI') : null),
        el('b', {}, c.title),
        el('div', { class: 'st-bar' }, el('i', { style: { width: p.part * 100 + '%' } })),
        el('small', {}, p.text));
    };
    const levels = C.phases.map((p) => {
      const list = C.cases.filter((c) => c.level === p.id);
      return list.length ? el('section', { class: 'cs-level' },
        el('header', {}, el('span', { class: 'phase-badge', style: { '--c': p.color } }, p.id), el('b', {}, p.name.split(' · ')[1]), el('small', {}, list.filter(Cases.isSolved).length + '/' + list.length + ' vụ')),
        el('div', { class: 'cs-grid' }, list.map((c) => caseTile(c, p.color)))) : null;
    });
    return el('section', { class: 'screen stories' },
      el('div', { class: 'st-hero' }, el('div', {}, el('h1', {}, 'Vụ án'), el('p', {}, 'Bạn là thám tử. Đã phá ' + Cases.solvedCount() + '/' + C.cases.length + ' vụ án')), el('div', { class: 'mascot' }, '🕵️')),
      levels);
  }

  // ================= TAB CÀI ĐẶT =================
  function toggle(on, onChange) {
    const b = el('button', { class: 'switch' + (on ? ' on' : ''), role: 'switch', 'aria-checked': String(on), onclick: () => { on = !on; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); Sfx.play('tap'); onChange(on); } }, el('i'));
    return b;
  }
  const row = (title, control, stack) => el('div', { class: 'set-row' + (stack ? ' stack' : '') }, el('b', { class: 'set-t' }, title), control);
  const linkRow = (icon, title, sub, onClick, danger) => el('button', { class: 'set-row link' + (danger ? ' danger' : ''), onclick: onClick },
    el('span', { class: 'set-ico' }, pic(icon)), el('div', { class: 'set-t' }, el('b', {}, title), sub ? el('small', {}, sub) : null), el('span', { class: 'chev' }, '›'));
  function settings() {
    const set = S.set;
    const time = el('input', { class: 'time', type: 'time', value: String(set.remind.h).padStart(2, '0') + ':' + String(set.remind.m).padStart(2, '0') });
    const applyRemind = async () => {
      const res = await Native.remind(set.remind.on, set.remind.h, set.remind.m);
      if (res === 'unsupported') toast('Nhắc học chỉ có trong ứng dụng cài trên điện thoại', 'ℹ️');
      else if (res === 'denied') { toast('Bạn chưa cho phép thông báo', '🔕'); set.remind.on = false; save(); window.App.refresh(); }
      else if (res === 'on') toast('Sẽ nhắc học lúc ' + time.value + ' mỗi ngày', '⏰');
    };
    time.addEventListener('change', () => { const [h, m] = time.value.split(':').map(Number); set.remind.h = h; set.remind.m = m; save(); if (set.remind.on) applyRemind(); });
    const engineName = { auto: 'Tự động', android: 'Android', vosk: 'Vosk' }[set.speech || 'auto'];
    const foot = el('p', { class: 'muted center small foot-note' }, 'Học Tiếng Anh Mỗi Ngày · ' + C.lessons.length + ' bài · ' + INDEX.size + ' từ · chạy trên máy, không cần tài khoản');
    const A = Native.P.App;
    if (A && A.getInfo) A.getInfo().then((i) => { foot.textContent += ' · bản ' + i.version; }).catch(() => {});
    return el('section', { class: 'screen fit settings' },
      el('div', { class: 'tab-head' }, el('h1', { class: 'screen-title' }, 'Cài đặt')),
      el('div', { class: 'set-group' },
        row('Mục tiêu mỗi ngày', segmented([5, 10, 15, 20, 30].map((v) => ({ value: v, label: v + "'" })), set.goal, (v) => { set.goal = v; save(); }), true),
        row('Tốc độ đọc', segmented([{ value: 0.7, label: 'Chậm' }, { value: 0.9, label: 'Vừa' }, { value: 1.1, label: 'Nhanh' }], set.rate, (v) => { set.rate = v; save(); Voice.speak('Hello, my friend.'); }), true)),
      el('div', { class: 'set-group' },
        row('Âm thanh hiệu ứng', toggle(set.sfx, (v) => { set.sfx = v; save(); })),
        row('Rung khi trả lời', toggle(set.vibe, (v) => { set.vibe = v; save(); })),
        el('div', { class: 'set-row' }, el('b', { class: 'set-t' }, 'Nhắc học mỗi ngày'), time, toggle(set.remind.on, (v) => { set.remind.on = v; save(); applyRemind(); }))),
      el('div', { class: 'set-group' },
        linkRow('🎙️', 'Giọng nói', 'Bộ nhận giọng: ' + engineName + ' · thử micro', voicePage),
        linkRow('🤖', 'Trợ lý AI', window.AI && window.AI.getKey() ? 'Đã có khóa API Claude' : 'Nhập khóa API Claude cho Bài tập tự chọn', () => window.AI.settingsPage()),
        linkRow('💾', 'Dữ liệu', 'Nạp từ, sao lưu, khôi phục, xóa tiến độ', dataPage)),
      foot);
  }

  function voicePage() {
    const set = S.set;
    const info = el('div', { class: 'voice-info' });
    const drawInfo = async () => {
      const native = await Voice.nativeReady();
      const voskTxt = { unknown: 'chưa mở', checking: 'đang kiểm tra', loading: 'đang mở', ready: 'sẵn sàng', missing: 'không có trong bản cài', error: 'lỗi khi mở' }[Voice.state] || Voice.state;
      info.replaceChildren(
        el('div', {}, el('b', {}, 'Android: '), native ? 'có sẵn trên máy' : 'không có (hoặc không chạy trong trình duyệt)'),
        el('div', {}, el('b', {}, 'Vosk: '), voskTxt),
        Voice.engineUsed ? el('div', {}, el('b', {}, 'Lần nghe gần nhất dùng: '), Voice.engineUsed === 'android' ? 'Android' : 'Vosk') : '',
        Voice.lastError ? el('div', { class: 'err' }, el('b', {}, 'Lỗi gần nhất: '), Voice.lastError) : '');
    };
    const status = el('p', { class: 'status' }, 'Bấm micro và nói một câu tiếng Anh, ví dụ: "Hello, my name is Lan."');
    const out = el('div', { class: 'heard big' });
    let busy = false;
    const mic = window.Ex.micButton(async () => {
      if (busy) { Voice.stopListen(); return; }
      busy = true; mic.classList.add('rec'); status.textContent = 'Đang nghe…';
      const r = await Voice.listen({ maxMs: 6000, onLevel: mic.level, expect: ['Hello, my name is Lan.'] });
      busy = false; mic.classList.remove('rec'); mic.level(0);
      if (!r) status.textContent = 'Vosk chưa dùng được (' + ({ missing: 'không có trong bản cài', error: 'lỗi khi mở' }[Voice.state] || Voice.state) + ').' + (set.speech === 'vosk' ? ' Hãy chọn Tự động hoặc Android.' : ' Máy cũng không có bộ nhận giọng nói của Android.');
      else if (r.error) status.textContent = window.Ex.explainFail(r).replace(' Hãy tự đánh giá bên dưới.', '');
      else { status.textContent = 'Máy nghe được (' + (r.engine === 'android' ? 'Android' : 'Vosk') + '):'; out.textContent = r.text || '(không nghe rõ)'; }
      drawInfo();
    });
    drawInfo();
    page('Giọng nói', el('div', { class: 'setup' },
      el('div', { class: 'field-label' }, 'Bộ nhận giọng nói'),
      segmented([{ value: 'auto', label: 'Tự động' }, { value: 'android', label: 'Android' }, { value: 'vosk', label: 'Vosk' }], set.speech || 'auto', (v) => { set.speech = v; Voice.nativeFailed = false; save(); drawInfo(); }),
      el('p', { class: 'mode-desc' }, 'Tự động: dùng bộ nhận giọng của Android (nhanh, chính xác; cần mạng nếu máy chưa tải gói tiếng Anh ngoại tuyến), lỗi thì chuyển sang Vosk. Vosk: chạy hoàn toàn trên máy, không cần mạng, lần đầu mở mất 10–30 giây.'),
      info,
      el('div', { class: 'field-label' }, 'Thử micro'),
      el('div', { class: 'mic-zone' }, mic), status, out));
  }

  function dataPage() {
    const pg = page('Dữ liệu', el('div', { class: 'set-group' },
      linkRow('📥', 'Nạp từ bên ngoài', 'Dán danh sách hoặc chọn file .txt, .csv', importSheet),
      linkRow('💾', 'Sao lưu và khôi phục', 'Chuyển tiến độ sang máy khác', backupSheet),
      linkRow('🗑️', 'Xóa toàn bộ tiến độ', 'Không thể hoàn tác', async () => {
        if (await confirm('Xóa toàn bộ tiến độ trên máy này? Không thể hoàn tác.', 'Xóa hết', 'Hủy', true)) { resetAll(); syncExtra(); carouselState.idx = null; toast('Đã xóa tiến độ', '🗑️'); pg.close(); }
      }, true)));
  }

  // ================= NẠP TỪ, SAO LƯU =================
  function parseWords(text) {
    const out = [];
    text.split(/\r?\n/).forEach((line) => {
      const parts = line.split(/\t|;|\||\s+-\s+|\s*=\s*|,(?=\s*[^\x00-\x7F])/).map((p) => p.trim().replace(/^"|"$/g, '')).filter(Boolean);
      if (parts.length < 2) return;
      const en = parts[0], vi = parts.slice(1).join(', ');
      if (!/[a-zA-Z]/.test(en) || /^(en|english|tiếng anh|word|từ)$/i.test(en)) return;
      out.push({ en, vi });
    });
    return out;
  }
  function importSheet() {
    const area = el('textarea', { class: 'field long', rows: 7, placeholder: 'Mỗi dòng một từ, ví dụ:\nbreakfast; bữa sáng\numbrella = cái ô\nkitchen | nhà bếp' });
    const file = el('input', { type: 'file', accept: '.txt,.csv,text/plain,text/csv', hidden: true });
    const preview = el('p', { class: 'muted' });
    const upd = () => { const n = parseWords(area.value).length; preview.textContent = n ? 'Đọc được ' + n + ' từ' : ''; };
    area.addEventListener('input', upd);
    file.addEventListener('change', () => { const f = file.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { area.value = String(r.result); upd(); }; r.readAsText(f); });
    const sh = sheet('Nạp từ bên ngoài', el('div', { class: 'setup' },
      el('p', { class: 'muted' }, 'Mỗi dòng: từ tiếng Anh, dấu ; (hoặc = hay |), rồi nghĩa tiếng Việt. Từ nạp vào ở mức "Từ mới" và được đưa vào ôn tập ngay.'),
      area, preview,
      el('button', { class: 'btn-soft wide', onclick: () => file.click() }, '📄 Chọn file .txt / .csv'), file,
      el('button', { class: 'btn-main wide', onclick: () => {
        const list = parseWords(area.value);
        if (!list.length) { toast('Chưa đọc được từ nào, kiểm tra lại định dạng', '⚠️'); return; }
        const n = importWords(list);
        sh.close();
        toast(n ? 'Đã nạp ' + n + ' từ mới' : 'Các từ này đã có trong từ điển của bạn', n ? '✅' : 'ℹ️');
      } }, 'Nạp từ')));
  }
  function backupSheet() {
    const code = el('textarea', { class: 'field long mono', rows: 4, readonly: true }, exportCode());
    const restore = el('textarea', { class: 'field long mono', rows: 3, placeholder: 'Dán mã sao lưu (bắt đầu bằng HTA1:) vào đây' });
    const sh = sheet('Sao lưu và khôi phục', el('div', { class: 'setup' },
      el('div', { class: 'field-label' }, 'Mã sao lưu của bạn'), code,
      el('button', { class: 'btn-soft wide', onclick: async () => {
        try { await navigator.clipboard.writeText(code.value); toast('Đã chép mã sao lưu', '📋'); } catch (e) { code.select(); document.execCommand('copy'); toast('Đã chọn mã, hãy chép lại', '📋'); }
      } }, '📋 Chép mã'),
      el('div', { class: 'field-label' }, 'Khôi phục từ mã'), restore,
      el('button', { class: 'btn-main wide', onclick: async () => {
        if (!restore.value.trim()) return;
        if (!(await confirm('Thay toàn bộ tiến độ hiện tại bằng dữ liệu trong mã này?', 'Khôi phục', 'Hủy', true))) return;
        try { importCode(restore.value); sh.close(); toast('Đã khôi phục tiến độ', '✅'); } catch (e) { toast('Mã không hợp lệ', '⚠️'); }
      } }, 'Khôi phục')));
  }

  window.Screens = { home, review: reviewTab, stories, settings, pathSheet, statsPage, goalPage, wordBankPage, grammarPage, vocabPage, testPage, importSheet, carouselState };
})();
