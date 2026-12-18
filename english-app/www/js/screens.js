/*
 * MÀN HÌNH CHÍNH (4 tab, mỗi tab vừa một màn hình, không cuộn):
 * Trang chủ · Ôn tập · Truyện · Cài đặt
 * và các trang phụ: Thống kê, Ôn từ vựng, Ngữ pháp, Từ điển, Bài tập tự chọn, Bài tập kiểm tra, Giọng nói, Dữ liệu.
 */
(function () {
  'use strict';
  const { C, S, el, pic, save, fold, LEVELS, INDEX, getWord, lessonWords, levelOf, poolIds, levelCounts, dueCount,
    today, week, streakNow, accuracy, currentLesson, lessonState, starsOf, levelNo, learnedGrammar, grammarOf,
    syncExtra, resetAll, exportCode, importCode, Sfx, Voice, Native, PART_NAMES, partsOf, nextPart, phaseProgress, studyStats } = window.Core;
  const { toast, confirm, sheet, page, ring, segmented, countUp } = window.UI;
  const { ICON } = window.Ex;
  const Flow = window.Flow;

  const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.6.7-5 4.6 1.4 6.6L12 17.3l-5.9 3.3 1.4-6.6-5-4.6 6.6-.7z" fill="currentColor"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const HUES = [[262, 230], [200, 170], [330, 290], [28, 350], [150, 190], [45, 15], [280, 320], [190, 230]];
  const minutesToday = () => Math.floor(today().sec / 60);
  const remember = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('hta-ui-' + k)); localStorage.setItem('hta-ui-' + k, JSON.stringify(v)); } catch (e) { return null; } return v; };

  // ================= TRANG CHỦ =================
  const carouselState = { idx: null };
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

  // Băng chuyền bài học: chỉ tính lại vài thẻ gần giữa, không đọc lại vị trí từng thẻ, chỉ thẻ đang xem có hiệu ứng
  function lessonCarousel() {
    const lessons = C.lessons;
    const cur = currentLesson();
    const curIdx = cur ? lessons.indexOf(cur) : lessons.length - 1;
    const track = el('div', { class: 'car-track' });
    const cards = lessons.map((les, i) => lessonCard(les, i));
    cards.push(el('div', { class: 'lcard' }, el('div', { class: 'portal soon' }, el('div', { class: 'soon-ico' }, '🚀'), el('div', { class: 'portal-text' }, el('small', {}, 'Sắp ra mắt'), el('h3', {}, 'Cấp A2 → C2')))));
    cards.forEach((c) => track.append(c));
    const fab = el('button', { class: 'car-fab', 'aria-label': 'Về bài cần học', hidden: true }, el('span', { html: ARROW }));
    const wrap = el('div', { class: 'carousel' }, el('div', { class: 'clouds' }), track, fab);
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
        cards[idx].classList.add('active');
        active = idx;
        carouselState.idx = idx;
        fab.hidden = idx === curIdx;
        fab.classList.toggle('right', idx < curIdx);
      }
    }
    track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => update(false)); }, { passive: true });
    track.addEventListener('scrollend', () => update(true), { passive: true });
    const scrollTo = (i, smooth) => track.scrollTo({ left: i * cs, behavior: smooth ? 'smooth' : 'auto' });
    fab.onclick = () => { Sfx.play('tap'); scrollTo(curIdx, true); };
    window.App.onMounted(() => {
      measure();
      scrollTo(carouselState.idx !== null ? carouselState.idx : curIdx, false);
      update(true);
    });
    carouselState.scrollTo = (i, smooth) => scrollTo(i, smooth);
    carouselState.measure = () => { measure(); update(true); };
    return wrap;
  }

  function lessonCard(les, i) {
    const st = lessonState(les);
    const parts = partsOf(les);
    const nk = nextPart(les);
    const [h1, h2] = HUES[i % HUES.length];
    // Chưa học phần Từ vựng: ẩn từ (dấu ?), vẫn học được ngay. Học xong: hiện hình các từ
    const art = parts[0]
      ? lessonWords(les.no).slice(0, 6).map((w, k) => el('span', { class: 'float f' + k, style: { '--d': (k * 0.6) + 's' } }, pic(w.emoji)))
      : [el('span', { class: 'mystery' }, '?'), el('span', { class: 'mystery m2' }, '?')];
    const label = nk < 0 ? 'Ôn lại' : (nk === 0 && st !== 'next' ? 'Học bài này' : (nk + 1) + ' · ' + PART_NAMES[nk]);
    // 3 sao = 3 phần: Từ vựng · Ngữ pháp · Luyện tập. Chạm vào sao để học phần đó
    const stars = el('div', { class: 'pstars' }, [0, 1, 2].map((k) => el('button', { class: 'pstar' + (parts[k] ? ' on' : '') + (k === nk ? ' next' : ''),
      'aria-label': 'Phần ' + (k + 1) + ': ' + PART_NAMES[k], onclick: (e) => { e.stopPropagation(); Sfx.play('tap'); Flow.lesson(les, k); } }, el('span', { html: STAR }))));
    return el('div', { class: 'lcard ' + st },
      el('div', { class: 'portal', style: { '--h1': h1, '--h2': h2 } },
        el('div', { class: 'portal-art' }, art, el('span', { class: 'portal-icon' }, pic(les.icon))),
        el('div', { class: 'portal-text' }, el('small', {}, 'Bài học ' + les.no + ' · ' + les.phase), el('h3', {}, les.title)),
        stars,
        el('button', { class: 'portal-btn ' + st, onclick: (e) => { e.stopPropagation(); Sfx.play('tap'); Flow.lesson(les); } }, label),
        st === 'done' ? el('span', { class: 'done-tag' }, '✓') : null));
  }

  function pathSheet() {
    const body = el('div', { class: 'path' });
    C.phases.forEach((p) => {
      const ls = C.lessons.filter((l) => l.phase === p.id);
      const done = ls.filter((l) => starsOf(l) === 3).length;
      const block = el('div', { class: 'phase' + (p.soon ? ' soon' : ''), style: { '--c': p.color } },
        el('div', { class: 'phase-head' }, el('span', { class: 'phase-badge' }, p.id), el('div', {}, el('b', {}, p.name), el('small', {}, p.soon ? 'Sắp có' : done + '/' + ls.length + ' bài · ' + p.desc))),
        p.soon ? null : el('div', { class: 'phase-bar' }, el('i', { style: { width: (ls.length ? (100 * done) / ls.length : 0) + '%' } })));
      ls.forEach((l) => {
        const st = lessonState(l);
        block.append(el('button', { class: 'lrow ' + st, onclick: () => { sh.close(); if (carouselState.scrollTo) carouselState.scrollTo(C.lessons.indexOf(l), true); setTimeout(() => Flow.lesson(l), 250); } },
          el('span', { class: 'lrow-ico' }, st === 'done' ? '✅' : st === 'next' ? '▶️' : st === 'started' ? '📗' : '📘'),
          el('div', { class: 'lrow-t' }, el('b', {}, l.no + '. ' + l.title), el('small', {}, grammarOf(l.grammarId).title)),
          el('span', { class: 'lrow-stars' }, '★'.repeat(starsOf(l)) + '☆'.repeat(3 - starsOf(l)))));
      });
      body.append(block);
    });
    const pp = phaseProgress();
    const sh = sheet('Lộ trình học A0 → C2', el('div', {},
      el('p', { class: 'muted' }, 'Chương đang học: ' + pp.phase.name + ' · ' + pp.got + '/' + pp.total + ' sao (' + Math.round(pp.pct * 100) + '%). Mỗi bài có 3 sao = 3 phần: Từ vựng, Ngữ pháp, Luyện tập. Học bài nào, phần nào cũng được.'), body));
  }

  // ================= TAB ÔN TẬP =================
  // ================= TAB ÔN TẬP (gộp Ôn tập và Luyện tập) =================
  const LOCK = '<svg viewBox="0 0 24 24"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z" fill="currentColor"/></svg>';
  const CHEV = '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function reviewTab() {
    const total = poolIds().length;
    const due = dueCount();
    const card = (cls, icon, num, title, sub, onClick) => el('button', { class: 'rv-card ' + cls, onclick: () => { Sfx.play('tap'); onClick(); } },
      el('span', { class: 'rv-top' }, el('span', { class: 'rv-ico' }, pic(icon)), el('span', { class: 'rv-chev', html: CHEV })),
      el('b', { class: 'rv-n' }, String(num)), el('span', { class: 'rv-t' }, title), el('small', {}, sub));
    return el('section', { class: 'screen fit review' },
      el('div', { class: 'tab-head' }, el('h1', { class: 'screen-title' }, 'Ôn tập'),
        el('p', { class: 'muted' }, total ? (due ? due + ' từ đến hạn ôn · ' : '') + total + ' từ đã học' : 'Học bài đầu tiên ở Trang chủ để mở phần ôn tập')),
      el('div', { class: 'rv-grid' },
        card('c1', '🔤', due || total, 'Từ vựng', due ? 'từ cần ôn hôm nay' : 'từ để ôn lại', vocabPage),
        card('c2', '📘', learnedGrammar().length, 'Ngữ pháp', 'cấu trúc đã học', grammarPage),
        card('c3', '📖', total, 'Từ điển', 'tra từ đã học', wordBankPage),
        card('c4', '🎯', 6, 'Bài tập tự chọn', 'dạng bài để chọn', workoutPage),
        el('button', { class: 'rv-card rv-test', onclick: () => { Sfx.play('tap'); testPage(); } },
          el('span', { class: 'rv-top' }, el('span', { class: 'rv-ico' }, pic('📋')), el('span', { class: 'rv-soon' }, el('i', { html: LOCK }), 'Sắp ra mắt')),
          el('span', { class: 'rv-t' }, 'Bài tập kiểm tra'),
          el('div', { class: 'rv-skills' }, [['🎧', 'Nghe'], ['🎤', 'Nói'], ['📖', 'Đọc'], ['📝', 'Viết']].map(([ic, t]) => el('span', {}, pic(ic), t))))));
  }
  function levelBar(counts) {
    return el('div', { class: 'lvl-dist' },
      el('div', { class: 'lvl-bar' }, [1, 2, 3, 4, 5].map((l) => el('i', { style: { flex: String(counts[l] || 0), background: LEVELS[l].color } }))),
      el('div', { class: 'lvl-legend' }, [1, 2, 3, 4, 5].map((l) => el('span', {}, el('i', { style: { background: LEVELS[l].color } }), LEVELS[l].name + ' ', el('b', {}, String(counts[l] || 0))))));
  }

  // Ôn từ vựng: chọn 1 trong 4 loại, rồi chọn độ khó và số câu
  function vocabPage() {
    const total = poolIds().length;
    if (!total) { toast('Chưa có từ để ôn. Hãy học bài đầu tiên!', '📚'); return; }
    const saved = remember('review') || {};
    const modes = [['meaning', '🔤', 'Từ và nghĩa', 'Chọn nghĩa, ghép cặp, gõ từ'], ['listen', '🎧', 'Nghe', 'Nghe rồi chọn hoặc gõ lại'],
      ['speak', '🎤', 'Nói', 'Đọc to, máy chấm phát âm'], ['mix', '🧩', 'Tổng hợp', 'Trộn đủ các dạng bài']];
    const pg = page('Ôn từ vựng', el('div', { class: 'vm' },
      el('p', { class: 'muted' }, 'Chọn cách ôn. ' + total + ' từ đã học' + (dueCount() ? ', ' + dueCount() + ' từ đến hạn ôn.' : '.')),
      el('div', { class: 'vm-grid' }, modes.map(([v, ic, t, d], i) => el('button', { class: 'vm-card c' + (i + 1), onclick: () => { Sfx.play('tap'); setup(v, t); } },
        el('span', { class: 'vm-ico' }, pic(ic)), el('b', {}, t), el('small', {}, d))))), { fit: true });
    function setup(mode, title) {
      const o = { mode, level: ['easy', 'mid', 'hard'].includes(saved.level) ? saved.level : 'easy', dir: saved.dir || 'en2vi', size: [10, 20, 30].includes(saved.size) ? saved.size : 10 };
      const dirWrap = el('div', { class: 'opt-block' }, el('div', { class: 'field-label' }, 'Chiều hỏi (Anh/Việt)'),
        segmented([{ value: 'en2vi', label: 'A → V' }, { value: 'vi2en', label: 'V → A' }, { value: 'mix', label: 'Trộn' }], o.dir, (v) => { o.dir = v; }));
      const start = el('button', { class: 'btn-main wide' });
      const draw = () => { dirWrap.hidden = !(mode === 'meaning' && o.level === 'easy'); start.textContent = 'Bắt đầu ' + Math.min(o.size, total) + ' câu'; };
      const sh = sheet(title, el('div', { class: 'setup' },
        el('div', { class: 'field-label' }, 'Độ khó'),
        segmented([{ value: 'easy', label: 'Dễ', icon: '🌱' }, { value: 'mid', label: 'Trung bình', icon: '🌿' }, { value: 'hard', label: 'Khó', icon: '🌳' }], o.level, (v) => { o.level = v; draw(); }),
        dirWrap,
        el('div', { class: 'field-label' }, 'Số câu'),
        segmented([{ value: 10, label: '10' }, { value: 20, label: '20' }, { value: 30, label: '30' }], o.size, (v) => { o.size = v; draw(); }),
        start));
      start.onclick = () => { remember('review', o); sh.close(); pg.dispose(); Flow.review(Object.assign({}, o)); };
      draw();
    }
  }

  // Bài tập kiểm tra: 4 phần Nghe, Nói, Đọc, Viết. Hiện mới có giao diện, phần thi sẽ làm sau.
  function testPage() {
    const parts = [['🎧', 'Nghe', 'Nghe hội thoại và đoạn văn, trả lời câu hỏi'], ['🎤', 'Nói', 'Đọc to và trả lời bằng giọng nói'],
      ['📖', 'Đọc', 'Đọc hiểu đoạn văn, điền từ còn thiếu'], ['📝', 'Viết', 'Viết câu và đoạn ngắn theo gợi ý']];
    page('Bài tập kiểm tra', el('div', { class: 'tp' },
      el('div', { class: 'tp-hero' }, el('span', { class: 'tp-ico' }, pic('📋')),
        el('p', {}, 'Bài kiểm tra tổng hợp đi qua 4 phần, dùng từ và ngữ pháp bạn đã học để đánh giá trình độ.')),
      el('div', { class: 'tp-list' }, parts.map(([ic, t, d], i) => el('div', { class: 'tp-row' },
        el('span', { class: 'tp-no' }, String(i + 1)), el('span', { class: 'tp-pic' }, pic(ic)),
        el('div', { class: 'tp-txt' }, el('b', {}, t), el('small', {}, d)), el('i', { class: 'tp-lock', html: LOCK })))),
      el('button', { class: 'btn-main wide', disabled: true }, 'Sắp ra mắt')), { fit: true });
  }

  function grammarPage() {
    const gs = learnedGrammar();
    if (!gs.length) { toast('Học xong bài đầu tiên để mở ngữ pháp', '📘'); return; }
    let level = remember('gram') || 'auto';
    const LV = ['', 'Dễ', 'Trung bình', 'Khó'];
    const pg = page('Ôn ngữ pháp', el('div', { class: 'setup' },
      el('p', { class: 'muted' }, 'Mỗi lần ôn 2 cấu trúc, mỗi cấu trúc 10 câu, dùng các từ bạn đã học. Đạt từ 80% trở lên thì cấu trúc đó lên độ khó.'),
      el('div', { class: 'gram-list' }, gs.map((g) => el('div', { class: 'gram-row' }, el('b', {}, g.title), el('span', { class: 'lvl-tag l' + S.gram[g.id].level }, LV[S.gram[g.id].level])))),
      el('div', { class: 'field-label' }, 'Độ khó'),
      segmented([{ value: 'auto', label: 'Tự động' }, { value: 1, label: 'Dễ' }, { value: 2, label: 'TB' }, { value: 3, label: 'Khó' }], level, (v) => { level = v; }),
      el('p', { class: 'mode-desc' }, 'Dễ: chọn từ đúng theo cấu trúc. Trung bình: chọn từ đúng rồi chọn nghĩa tiếng Việt của câu. Khó: viết lại câu tiếng Anh từ câu tiếng Việt.'),
      el('button', { class: 'btn-main wide', onclick: () => { remember('gram', level); pg.dispose(); Flow.grammar({ level }); } }, 'Bắt đầu')));
  }

  function workoutPage() {
    if (!poolIds().length) { toast('Chưa có từ để làm bài tập. Hãy học bài đầu tiên!', '📚'); return; }
    const saved = remember('workout') || { types: ['vocab', 'grammar', 'listen'], count: 10 };
    const sel = new Set(saved.types);
    let count = saved.count;
    const types = [['vocab', '🔤', 'Trắc nghiệm từ vựng'], ['grammar', '📘', 'Trắc nghiệm ngữ pháp'], ['reading', '📖', 'Bài đọc'], ['dialog', '💬', 'Hội thoại'], ['listen', '🎧', 'Bài nghe'], ['speak', '🎤', 'Bài nói']];
    const grid = el('div', { class: 'type-grid' });
    const draw = () => grid.replaceChildren(...types.map(([v, ic, label]) => el('button', { class: 'type-card' + (sel.has(v) ? ' on' : ''), onclick: () => { sel.has(v) ? sel.delete(v) : sel.add(v); Sfx.play('tap'); draw(); } }, el('span', {}, pic(ic)), el('b', {}, label), el('i', { class: 'tick' }, '✓'))));
    draw();
    const pg = page('Bài tập tự chọn', el('div', { class: 'setup' },
      el('p', { class: 'muted' }, 'Câu hỏi tạo từ ngữ pháp và từ bạn đã học, lấy từ ở mức thấp nhất trước. Chọn các dạng câu hỏi:'),
      grid,
      el('div', { class: 'field-label' }, 'Số câu'), segmented([{ value: 10, label: '10' }, { value: 20, label: '20' }, { value: 30, label: '30' }], count, (v) => { count = v; }),
      el('div', { class: 'field-label' }, 'Hoặc làm nhanh'),
      el('div', { class: 'quick-row' },
        el('button', { class: 'btn-soft', onclick: () => { pg.dispose(); Flow.reading(); } }, pic('📖'), ' Bài đọc hôm nay'),
        el('button', { class: 'btn-soft', onclick: () => { pg.dispose(); Flow.review({ mode: 'speak', level: 'easy', size: 10 }); } }, pic('🎤'), ' Luyện nói 10 từ')),
      el('button', { class: 'btn-main wide', onclick: () => {
        if (!sel.size) { toast('Hãy chọn ít nhất một dạng câu hỏi', '☝️'); return; }
        remember('workout', { types: [...sel], count }); pg.dispose(); Flow.workout({ types: [...sel], count });
      } }, 'Bắt đầu')));
  }

  function wordBankPage() {
    let filter = 0, q = '';
    const list = el('div', { class: 'wb-list' });
    const input = el('input', { class: 'field', type: 'search', placeholder: 'Tìm từ tiếng Anh hoặc tiếng Việt…' });
    const chips = el('div', { class: 'wb-chips' });
    const ids = () => poolIds(); // chỉ những từ đã mở khóa (đã học hoặc đã nạp)
    const draw = () => {
      chips.replaceChildren(...[0, 1, 2, 3, 4, 5].map((l) => el('button', { class: 'wb-chip' + (filter === l ? ' on' : ''), style: { '--c': l ? LEVELS[l].color : '#fff' }, onclick: () => { filter = l; draw(); } }, l ? LEVELS[l].name : 'Tất cả')));
      const fq = fold(q);
      const rows = ids().map(getWord).filter((w) => (!filter || (S.words[w.id] && levelOf(w.id) === filter)) && (!fq || fold(w.en).includes(fq) || fold(w.vi).includes(fq)));
      list.replaceChildren(...rows.slice(0, 200).map((w) => {
        const learned = !!S.words[w.id];
        const lv = levelOf(w.id);
        return el('button', { class: 'wb-row' + (learned ? '' : ' future'), onclick: () => Voice.speak(w.en) },
          el('span', { class: 'wb-emoji' }, pic(learned ? (w.emoji || '📝') : '❔')),
          el('div', { class: 'wb-t' }, el('b', {}, w.en), el('small', {}, learned ? w.vi + (w.ipa ? '  ·  ' + w.ipa : '') : 'Bài ' + w.lessonNo + ' · chưa học')),
          el('span', { class: 'lvl-chip', style: { '--c': LEVELS[lv].color } }, learned ? LEVELS[lv].name : 'Chưa học'));
      }));
      if (!rows.length) list.append(el('p', { class: 'muted center' }, poolIds().length ? 'Không có từ phù hợp' : 'Chưa có từ nào. Học phần Từ vựng của một bài để mở khóa từ mới.'));
    };
    input.addEventListener('input', () => { q = input.value; draw(); });
    draw();
    page('Từ điển', el('div', { class: 'wb' }, levelBar(levelCounts()), input, chips, list,
      el('button', { class: 'btn-soft wide', onclick: importSheet }, '＋ Nạp thêm từ từ bên ngoài')), { fit: true });
  }

  function statsPage() {
    const t = today();
    const wk = week();
    const maxMin = Math.max(S.set.goal, ...wk.map((d) => d.min), 1);
    const acc = accuracy();
    const stat = (label, val, target) => {
      const ok = val >= target;
      return el('div', { class: 'stat' },
        el('div', { class: 'stat-badge ' + (ok ? 'great' : val ? 'go' : 'idle') }, ok ? 'TUYỆT VỜI' : val ? 'CỐ LÊN' : 'CHƯA BẮT ĐẦU'),
        countUp(el('div', { class: 'stat-n' }, '0'), val), el('div', { class: 'stat-l' }, label),
        el('div', { class: 'stat-dots' }, Array.from({ length: 10 }, (_, k) => el('i', { class: k < Math.round(Math.min(1, val / target) * 10) ? 'on' : '' }))));
    };
    const big = (icon, val, label) => el('div', { class: 'big-stat' }, el('span', {}, icon), el('b', {}, String(val)), el('small', {}, label));
    page('Thống kê', el('div', { class: 'stats-page' },
      el('div', { class: 'big-stats' }, big('🔥', streakNow(), 'chuỗi ngày'), big('📚', S.lessonsDone.length, 'bài đã học'), big('🔤', poolIds().length, 'từ trong kho'), big('🎯', acc === null ? '–' : acc + '%', 'tỷ lệ đúng')),
      el('div', { class: 'sec-head' }, el('h2', {}, 'Hôm nay'), el('span', { class: 'time-pill' }, '⏱ ' + (minutesToday() < 1 ? 'dưới 1 phút' : minutesToday() + ' phút'))),
      el('div', { class: 'stats' }, stat('Từ mới', t.newWords, 10), stat('Từ đã ôn tập', t.reviewed, 20), stat('Câu ngữ pháp', t.grammar, 10)),
      el('div', { class: 'sec-head' }, el('h2', {}, '7 ngày qua'), el('small', { class: 'muted' }, 'phút học mỗi ngày')),
      el('div', { class: 'chart' }, wk.map((d, i) => el('div', { class: 'bar-col' + (d.today ? ' today' : '') },
        el('span', { class: 'bar-v' }, d.min ? String(d.min) : ''), el('div', { class: 'bar' }, el('i', { style: { height: Math.round((100 * d.min) / maxMin) + '%', '--i': i } })), el('small', {}, d.label))))));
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
  function stories() {
    const tile = (s) => {
      const stars = Flow.storyStars(s);
      return el('button', { class: 'story-tile', style: { '--a1': s.art[0], '--a2': s.art[1] }, onclick: () => Flow.story(s) },
        el('div', { class: 'st-art' }, el('span', { class: 'st-emoji' }, pic(s.icon)), el('span', { class: 'st-level' }, s.level), stars >= 10 ? el('span', { class: 'st-solved' }, 'ĐÃ GIẢI') : null),
        el('b', {}, s.title),
        el('div', { class: 'st-bar' }, el('i', { style: { width: stars * 10 + '%' } })),
        el('small', {}, '★ ' + stars + '/10 sao'));
    };
    const soon = () => el('div', { class: 'story-tile soon' }, el('div', { class: 'st-art' }, el('span', { class: 'st-emoji' }, pic('❔')), el('span', { class: 'st-level' }, 'A2')), el('b', {}, 'Vụ án mới'), el('div', { class: 'st-bar' }), el('small', {}, 'Sắp có'));
    const solved = C.stories.filter((s) => Flow.storyStars(s) >= 10).length;
    const list = C.stories.map(tile);
    while (list.length < 6) list.push(soon());
    return el('section', { class: 'screen fit stories' },
      el('div', { class: 'st-hero' }, el('div', {}, el('h1', {}, 'Truyện trinh thám'), el('p', {}, 'Đọc, nghe rồi phá án · Đã giải ' + solved + '/' + C.stories.length + ' vụ')), el('div', { class: 'mascot' }, '🕵️')),
      el('div', { class: 'st-grid' }, list.slice(0, 6)));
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
      const r = await Voice.listen({ maxMs: 6000, onLevel: mic.level });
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
        const have = new Set([...INDEX.values()].map((w) => w.en.toLowerCase()));
        let n = 0;
        const now = Date.now();
        list.forEach((it, i) => {
          if (have.has(it.en.toLowerCase())) return;
          have.add(it.en.toLowerCase());
          const id = 'X' + now.toString(36) + i;
          S.extra.push({ id, en: it.en, vi: it.vi, ipa: '', emoji: '📝', ex: null });
          S.words[id] = { level: 1, due: now, ok: 0, bad: 0 };
          n++;
        });
        syncExtra(); save(); sh.close();
        toast(n ? 'Đã nạp ' + n + ' từ mới' : 'Các từ này đã có trong kho', n ? '✅' : 'ℹ️');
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

  window.Screens = { home, review: reviewTab, stories, settings, pathSheet, statsPage, goalPage, wordBankPage, grammarPage, workoutPage, vocabPage, testPage, importSheet, carouselState };
})();
