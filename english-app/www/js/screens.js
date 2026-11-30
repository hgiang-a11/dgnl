/*
 * MÀN HÌNH CHÍNH: Trang chủ (băng chuyền bài học), Luyện tập, Truyện, Cài đặt
 * và các ngăn kéo cài đặt phiên học (chế độ, độ khó, số câu…).
 */
(function () {
  'use strict';
  const { C, S, el, $, $$, shuffle, save, fold, norm, LEVELS, INDEX, getWord, lessonWords, levelOf, poolIds, levelCounts, dueCount,
    today, dayOf, week, streakNow, accuracy, currentLesson, lessonState, starsOf, levelNo, learnedGrammar, grammarOf,
    syncExtra, resetAll, exportCode, importCode, Sfx, Voice, Native } = window.Core;
  const { toast, confirm, sheet, ring, segmented, countUp } = window.UI;
  const { ICON, sayBtn } = window.Ex;
  const Flow = window.Flow;

  const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.6.7-5 4.6 1.4 6.6L12 17.3l-5.9 3.3 1.4-6.6-5-4.6 6.6-.7z" fill="currentColor"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const HUES = [[262, 230], [200, 170], [330, 290], [28, 350], [150, 190], [45, 15], [280, 320], [190, 230]];
  const minutesToday = () => Math.floor(today().sec / 60);

  // ================= TRANG CHỦ =================
  let carouselState = { idx: null };
  function home() {
    const goal = S.set.goal;
    const min = minutesToday();
    const pct = Math.min(1, min / goal);
    const acc = accuracy();
    const streak = streakNow();
    const wk = week();
    const activeDays = wk.filter((d) => d.active).length;

    const top = el('div', { class: 'top-row rise', style: { '--i': 0 } },
      el('button', { class: 'acc-badge', onclick: () => toast('Tỷ lệ trả lời đúng gần đây: ' + (acc === null ? 'chưa có' : acc + '%'), '🎯') },
        ring({ size: 62, stroke: 6, pct: acc === null ? 0 : acc / 100, color: '#34d17a', inner: el('b', {}, acc === null ? '–' : acc + '%') })),
      el('button', { class: 'goal-pill' + (pct >= 1 ? ' done' : ''), onclick: () => toast('Hôm nay đã học ' + min + '/' + goal + ' phút', '⏱️') },
        el('div', { class: 'goal-row' }, el('span', {}, 'Mục tiêu ngày'), el('b', {}, goal + ' phút')),
        el('div', { class: 'goal-bar' }, el('i', { style: { width: Math.round(pct * 100) + '%' } })),
        pct >= 1 ? el('span', { class: 'goal-spark' }, '✨') : null),
      el('button', { class: 'orb', 'aria-label': 'Cài đặt', onclick: () => window.App.go('settings') }, el('span', {}, '🦉')));

    const streakBlock = el('div', { class: 'streak rise', style: { '--i': 1 } },
      ring({ size: 210, stroke: 14, pct: activeDays / 7, cls: 'streak-ring', inner: el('div', { class: 'streak-in' },
        el('div', { class: 'flame' + (streak ? ' lit' : '') }, '🔥'), el('div', { class: 'streak-n' }, String(streak)), el('div', { class: 'streak-l' }, 'CHUỖI NGÀY')) }),
      el('div', { class: 'week' }, wk.map((d) => el('div', { class: 'wday' + (d.active ? ' on' : '') + (d.today ? ' today' : '') }, el('i', {}, d.active ? '✓' : ''), el('small', {}, d.label)))),
      el('button', { class: 'level-pill', onclick: pathSheet }, 'Cấp độ ' + levelNo(), el('span', { class: 'lp-arrow' }, '›')));

    const carousel = lessonCarousel();
    const due = dueCount();
    const quick = el('div', { class: 'quick rise', style: { '--i': 3 } },
      quickTile('💪', 'Ôn tập', due ? due + ' từ đến hạn' : 'Ôn 20 từ', () => reviewSheet(), due),
      quickTile('📘', 'Ngữ pháp', learnedGrammar().length + ' cấu trúc', () => grammarSheet()),
      quickTile('📖', 'Bài đọc', 'Hôm nay', () => Flow.reading()));
    return el('section', { class: 'screen home' }, top, streakBlock, carousel, quick);
  }
  function quickTile(icon, title, sub, onClick, badge) {
    return el('button', { class: 'qtile', onclick: onClick }, el('span', { class: 'qt-ico' }, icon), el('b', {}, title), el('small', {}, sub), badge ? el('span', { class: 'badge' }, String(badge > 99 ? '99+' : badge)) : null);
  }

  function lessonCarousel() {
    const lessons = C.lessons;
    const cur = currentLesson();
    const curIdx = cur ? lessons.indexOf(cur) : lessons.length - 1;
    const track = el('div', { class: 'car-track' });
    lessons.forEach((les, i) => track.append(lessonCard(les, i)));
    track.append(el('div', { class: 'lcard soon-card' }, el('div', { class: 'portal soon' }, el('div', { class: 'portal-text' }, el('small', {}, 'Sắp ra mắt'), el('h3', {}, 'Cấp A2 → C2')), el('div', { class: 'soon-ico' }, '🚀'))));
    const fab = el('button', { class: 'car-fab', 'aria-label': 'Về bài hiện tại', hidden: true }, el('span', { html: ARROW }));
    const wrap = el('div', { class: 'carousel rise', style: { '--i': 2 } }, el('div', { class: 'clouds' }), track, fab);
    let raf = 0;
    const cards = () => Array.from(track.children);
    function update() {
      raf = 0;
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0, bestD = Infinity;
      cards().forEach((c, i) => {
        const center = c.offsetLeft + c.offsetWidth / 2;
        const d = (center - mid) / c.offsetWidth;
        const a = Math.min(1, Math.abs(d));
        c.style.setProperty('--s', String(1 - a * 0.2));
        c.style.setProperty('--o', String(1 - a * 0.45));
        c.style.setProperty('--r', String(d * -8) + 'deg');
        if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
      });
      carouselState.idx = best;
      const off = best !== curIdx;
      fab.hidden = !off;
      fab.classList.toggle('right', best < curIdx);
    }
    track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    const scrollTo = (i, smooth) => {
      const c = cards()[i];
      if (!c) return;
      track.scrollTo({ left: c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' });
    };
    fab.onclick = () => { Sfx.play('tap'); scrollTo(curIdx, true); };
    window.App.onMounted(() => { scrollTo(carouselState.idx !== null ? carouselState.idx : curIdx, false); update(); });
    carouselState.scrollTo = scrollTo;
    return wrap;
  }

  function lessonCard(les, i) {
    const st = lessonState(les);
    const stars = starsOf(les);
    const [h1, h2] = HUES[i % HUES.length];
    const em = lessonWords(les.no).map((w) => w.emoji);
    const floats = [0, 1, 2, 3, 4, 5].map((k) => el('span', { class: 'float f' + k, style: { '--d': (k * 0.7) + 's' } }, em[(k * 3 + i) % em.length]));
    const label = { current: 'Bắt đầu', done: 'Ôn lại', tomorrow: 'Mở vào ngày mai', locked: 'Đã khóa' }[st];
    const btn = el('button', { class: 'portal-btn ' + st, onclick: (e) => { e.stopPropagation(); Sfx.play('tap'); Flow.lesson(les); } },
      st === 'tomorrow' || st === 'locked' ? el('span', { class: 'lock' }, '🔒') : null, label);
    return el('div', { class: 'lcard ' + st, 'data-i': i },
      el('div', { class: 'portal', style: { '--h1': h1, '--h2': h2 } },
        el('div', { class: 'portal-art' }, floats, el('span', { class: 'portal-icon' }, les.icon)),
        el('div', { class: 'portal-text' }, el('small', {}, 'Bài học ' + les.no + ' · ' + les.phase), el('h3', {}, les.title)),
        el('div', { class: 'pstars' }, [0, 1, 2].map((k) => el('span', { class: 'pstar' + (k < stars ? ' on' : ''), style: { '--k': k }, html: STAR }))),
        btn));
  }

  function pathSheet() {
    const body = el('div', { class: 'path' });
    C.phases.forEach((p) => {
      const ls = C.lessons.filter((l) => l.phase === p.id);
      const done = ls.filter((l) => S.lessonsDone.includes(l.id)).length;
      const block = el('div', { class: 'phase' + (p.soon ? ' soon' : ''), style: { '--c': p.color } },
        el('div', { class: 'phase-head' }, el('span', { class: 'phase-badge' }, p.id), el('div', {}, el('b', {}, p.name), el('small', {}, p.soon ? 'Sắp có' : done + '/' + ls.length + ' bài · ' + p.desc))),
        p.soon ? null : el('div', { class: 'phase-bar' }, el('i', { style: { width: (ls.length ? (100 * done) / ls.length : 0) + '%' } })));
      ls.forEach((l) => {
        const st = lessonState(l);
        block.append(el('button', { class: 'lrow ' + st, onclick: () => { sh.close(); const i = C.lessons.indexOf(l); if (carouselState.scrollTo) carouselState.scrollTo(i, true); if (st === 'current' || st === 'done') setTimeout(() => Flow.lesson(l), 250); } },
          el('span', { class: 'lrow-ico' }, st === 'done' ? '✅' : st === 'current' ? '▶️' : '🔒'),
          el('div', { class: 'lrow-t' }, el('b', {}, l.no + '. ' + l.title), el('small', {}, grammarOf(l.grammarId).title)),
          el('span', { class: 'lrow-stars' }, '★'.repeat(starsOf(l)) + '☆'.repeat(3 - starsOf(l)))));
      });
      body.append(block);
    });
    const sh = sheet('Lộ trình học A0 → C2', el('div', {}, el('p', { class: 'muted' }, 'Mỗi ngày mở ' + S.set.perDay + ' bài mới (đổi trong Cài đặt). Sao của bài: 1 sao khi học xong, 2 sao khi mọi từ "Đã ôn", 3 sao khi mọi từ "Đã thuộc".'), body));
  }

  // ================= NGĂN KÉO: ÔN TẬP =================
  const REVIEW_DESC = {
    auto: 'Máy tự chọn dạng bài theo mức ghi nhớ của từng từ: từ mới làm bài dễ, từ đã thuộc làm bài khó.',
    meaning: { easy: 'Hiện từ (kèm hình). Gõ nghĩa rồi chọn đúng gợi ý lấy từ kho từ đã học, sau đó bấm Kiểm tra.', mid: 'Hiện nghĩa tiếng Việt, bạn gõ từ tiếng Anh rồi kiểm tra.', hard: 'Một đoạn văn có các ô tiếng Việt. Chạm từng ô, gõ từ tiếng Anh đến khi điền hết.' },
    listen: { easy: 'Nhiều loa phát âm và các từ tiếng Anh. Bấm loa để nghe rồi ghép đúng từ.', mid: 'Một loa phát âm, chọn đúng từ tiếng Anh vừa nghe.', hard: 'Nghe từng câu trong đoạn hội thoại hoặc đoạn văn ngắn, chọn nghĩa tiếng Việt A, B, C, D.' },
    speak: { easy: 'Nghe mẫu rồi đọc theo. Micro ghi âm và chấm % đúng.', mid: 'Chỉ có từ và phiên âm, tự đọc mà không nghe mẫu.', hard: 'Đọc to một câu dài dùng các từ đã học.' },
    mix: { easy: 'Chọn nghĩa rồi phát âm từng từ. Hết lượt từ là phần nghe chọn nghĩa.', mid: 'Viết từ tiếng Anh rồi nói (không nghe mẫu). Hết lượt từ là phần nghe.', hard: 'Điền từ vào đoạn văn → trả lời câu hỏi bằng giọng nói (khoảng 3 câu) → nghe đoạn văn và làm trắc nghiệm.' },
  };
  const remember = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('hta-ui-' + k)); localStorage.setItem('hta-ui-' + k, JSON.stringify(v)); } catch (e) { return null; } return v; };

  function reviewSheet(preset) {
    const o = Object.assign({ mode: 'auto', level: 'easy', dir: 'en2vi', size: 20 }, remember('review') || {}, preset || {});
    const total = poolIds().length;
    if (!total) { toast('Chưa có từ để ôn. Hãy mở rương bài học đầu tiên!', '📚'); return; }
    const desc = el('p', { class: 'mode-desc' });
    const lvlWrap = el('div', {}), dirWrap = el('div', {});
    const startBtn = el('button', { class: 'btn-main wide' });
    const modes = [['auto', '🪄', 'Tự động'], ['meaning', '🔤', 'Từ và nghĩa'], ['listen', '🎧', 'Nghe'], ['speak', '🗣️', 'Nói'], ['mix', '🧩', 'Tổng hợp']];
    const modeGrid = el('div', { class: 'mode-grid' });
    const draw = () => {
      modeGrid.replaceChildren(...modes.map(([v, ic, label]) => el('button', { class: 'mode-card' + (o.mode === v ? ' on' : ''), onclick: () => { o.mode = v; Sfx.play('tap'); draw(); } }, el('span', {}, ic), el('b', {}, label))));
      lvlWrap.hidden = o.mode === 'auto';
      dirWrap.hidden = !(o.mode === 'meaning' && o.level === 'easy');
      desc.textContent = o.mode === 'auto' ? REVIEW_DESC.auto : REVIEW_DESC[o.mode][o.level];
      const n = Math.min(o.size, total);
      startBtn.textContent = 'Bắt đầu ôn ' + n + ' từ';
    };
    lvlWrap.append(el('div', { class: 'field-label' }, 'Độ khó'), segmented([{ value: 'easy', label: 'Dễ', icon: '🌱' }, { value: 'mid', label: 'Trung bình', icon: '🌿' }, { value: 'hard', label: 'Khó', icon: '🌳' }], o.level, (v) => { o.level = v; draw(); }));
    dirWrap.append(el('div', { class: 'field-label' }, 'Chiều hỏi'), segmented([{ value: 'en2vi', label: 'Anh → Việt' }, { value: 'vi2en', label: 'Việt → Anh' }, { value: 'mix', label: 'Trộn' }], o.dir, (v) => { o.dir = v; }));
    const counts = levelCounts();
    const dist = levelBar(counts);
    startBtn.onclick = () => { remember('review', o); sh.close(); setTimeout(() => Flow.review(o), 200); };
    draw();
    const sh = sheet('Ôn tập từ vựng', el('div', { class: 'setup' },
      el('p', { class: 'muted' }, 'Mỗi lần ôn chọn ngẫu nhiên các từ, ưu tiên từ ở mức thấp nhất. Đúng thì lên 1 mức, sai thì giữ nguyên.'),
      dist,
      el('div', { class: 'field-label' }, 'Chế độ'), modeGrid, lvlWrap, dirWrap, desc,
      el('div', { class: 'field-label' }, 'Số từ mỗi lần'), segmented([{ value: 10, label: '10 từ' }, { value: 20, label: '20 từ' }], o.size, (v) => { o.size = v; draw(); }),
      startBtn));
  }
  function levelBar(counts) {
    const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
    return el('div', { class: 'lvl-dist' },
      el('div', { class: 'lvl-bar' }, [1, 2, 3, 4, 5].map((l) => el('i', { style: { flex: String(counts[l] || 0), background: LEVELS[l].color } }))),
      el('div', { class: 'lvl-legend' }, [1, 2, 3, 4, 5].map((l) => el('span', {}, el('i', { style: { background: LEVELS[l].color } }), LEVELS[l].name + ' ', el('b', {}, String(counts[l] || 0))))));
  }

  // ================= NGĂN KÉO: NGỮ PHÁP =================
  function grammarSheet() {
    const gs = learnedGrammar();
    if (!gs.length) { toast('Học xong bài đầu tiên để mở ngữ pháp', '📘'); return; }
    let level = remember('gram') || 'auto';
    const LV = ['', 'Dễ', 'Trung bình', 'Khó'];
    const sh = sheet('Ôn ngữ pháp', el('div', { class: 'setup' },
      el('p', { class: 'muted' }, 'Mỗi lần ôn 2 cấu trúc, mỗi cấu trúc 10 câu, dùng các từ bạn đã học. Đạt từ 80% trở lên thì cấu trúc đó lên độ khó.'),
      el('div', { class: 'gram-list' }, gs.map((g) => el('div', { class: 'gram-row' }, el('b', {}, g.title), el('span', { class: 'lvl-tag l' + S.gram[g.id].level }, LV[S.gram[g.id].level])))),
      el('div', { class: 'field-label' }, 'Độ khó'),
      segmented([{ value: 'auto', label: 'Tự động' }, { value: 1, label: 'Dễ' }, { value: 2, label: 'TB' }, { value: 3, label: 'Khó' }], level, (v) => { level = v; }),
      el('p', { class: 'mode-desc' }, 'Dễ: chọn từ đúng theo cấu trúc. Trung bình: chọn từ đúng rồi chọn nghĩa tiếng Việt của câu. Khó: viết lại câu tiếng Anh từ câu tiếng Việt.'),
      el('button', { class: 'btn-main wide', onclick: () => { remember('gram', level); sh.close(); setTimeout(() => Flow.grammar({ level }), 200); } }, 'Bắt đầu')));
  }

  // ================= NGĂN KÉO: BÀI TẬP TỰ CHỌN =================
  function workoutSheet() {
    if (!poolIds().length) { toast('Chưa có từ để làm bài tập. Hãy học bài đầu tiên!', '📚'); return; }
    const saved = remember('workout') || { types: ['vocab', 'grammar', 'listen'], count: 10 };
    const sel = new Set(saved.types);
    let count = saved.count;
    const types = [['vocab', '🔤', 'Trắc nghiệm từ vựng'], ['grammar', '📘', 'Trắc nghiệm ngữ pháp'], ['reading', '📖', 'Bài đọc'], ['dialog', '💬', 'Hội thoại'], ['listen', '🎧', 'Bài nghe'], ['speak', '🗣️', 'Bài nói']];
    const grid = el('div', { class: 'type-grid' });
    const draw = () => grid.replaceChildren(...types.map(([v, ic, label]) => el('button', { class: 'type-card' + (sel.has(v) ? ' on' : ''), onclick: () => { sel.has(v) ? sel.delete(v) : sel.add(v); Sfx.play('tap'); draw(); } }, el('span', {}, ic), el('b', {}, label), el('i', { class: 'tick' }, '✓'))));
    draw();
    const sh = sheet('Bài tập tự chọn', el('div', { class: 'setup' },
      el('p', { class: 'muted' }, 'Câu hỏi tạo từ ngữ pháp và từ bạn đã học, lấy từ ở mức thấp nhất trước. Chọn dạng câu hỏi bạn muốn:'),
      grid,
      el('div', { class: 'field-label' }, 'Số câu'), segmented([{ value: 10, label: '10' }, { value: 20, label: '20' }, { value: 30, label: '30' }], count, (v) => { count = v; }),
      el('button', { class: 'btn-main wide', onclick: () => {
        if (!sel.size) { toast('Hãy chọn ít nhất một dạng câu hỏi', '☝️'); return; }
        remember('workout', { types: [...sel], count }); sh.close(); setTimeout(() => Flow.workout({ types: [...sel], count }), 200);
      } }, 'Bắt đầu')));
  }

  // ================= NGĂN KÉO: KHO TỪ =================
  function wordBankSheet() {
    let filter = 0, q = '';
    const list = el('div', { class: 'wb-list' });
    const input = el('input', { class: 'field', type: 'search', placeholder: 'Tìm từ tiếng Anh hoặc tiếng Việt…' });
    const chips = el('div', { class: 'wb-chips' });
    const ids = () => poolIds().concat(C.lessons.flatMap((l) => lessonWords(l.no).map((w) => w.id)).filter((id) => !S.words[id]));
    const draw = () => {
      chips.replaceChildren(...[0, 1, 2, 3, 4, 5].map((l) => el('button', { class: 'wb-chip' + (filter === l ? ' on' : ''), style: { '--c': l ? LEVELS[l].color : '#fff' }, onclick: () => { filter = l; draw(); } }, l ? LEVELS[l].name : 'Tất cả')));
      const fq = fold(q);
      const rows = ids().map(getWord).filter((w) => (!filter || levelOf(w.id) === filter) && (!fq || fold(w.en).includes(fq) || fold(w.vi).includes(fq)));
      list.replaceChildren(...rows.slice(0, 150).map((w) => {
        const lv = levelOf(w.id);
        const learned = !!S.words[w.id];
        return el('button', { class: 'wb-row' + (learned ? '' : ' future'), onclick: () => Voice.speak(w.en) },
          el('span', { class: 'wb-emoji' }, w.emoji || '📝'),
          el('div', { class: 'wb-t' }, el('b', {}, w.en), el('small', {}, w.vi + (w.ipa ? '  ·  ' + w.ipa : ''))),
          el('span', { class: 'lvl-chip', style: { '--c': LEVELS[lv].color } }, learned ? LEVELS[lv].name : 'Chưa học'));
      }));
      if (!rows.length) list.append(el('p', { class: 'muted center' }, 'Không có từ phù hợp'));
    };
    input.addEventListener('input', () => { q = input.value; draw(); });
    draw();
    sheet('Kho từ của tôi', el('div', { class: 'setup' }, levelBar(levelCounts()), input, chips, list,
      el('button', { class: 'btn-soft wide', onclick: importSheet }, '＋ Nạp thêm từ từ bên ngoài')));
  }

  // ================= LUYỆN TẬP =================
  function practice() {
    const t = today();
    const counts = levelCounts();
    const total = poolIds().length;
    const due = dueCount();
    const wk = week();
    const maxMin = Math.max(S.set.goal, ...wk.map((d) => d.min));
    const tile = (icon, title, sub, onClick, i, cls) => el('button', { class: 'ptile rise ' + (cls || ''), style: { '--i': i }, onclick: onClick }, el('span', { class: 'pt-ico' }, icon), el('b', {}, title), el('small', {}, sub));
    const stat = (label, val, target, i) => {
      const ok = val >= target;
      return el('div', { class: 'stat rise', style: { '--i': i } },
        el('div', { class: 'stat-badge ' + (ok ? 'great' : val ? 'go' : 'idle') }, ok ? 'TUYỆT VỜI' : val ? 'CỐ LÊN' : 'CHƯA BẮT ĐẦU'),
        countUp(el('div', { class: 'stat-n' }, '0'), val),
        el('div', { class: 'stat-l' }, label),
        el('div', { class: 'stat-dots' }, Array.from({ length: 10 }, (_, k) => el('i', { class: k < Math.round(Math.min(1, val / target) * 10) ? 'on' : '' }))));
    };
    return el('section', { class: 'screen practice' },
      el('h1', { class: 'screen-title rise' }, 'Mài dũa kỹ năng'),
      el('button', { class: 'hero-card rise', style: { '--i': 1 }, onclick: () => reviewSheet() },
        el('div', { class: 'hero-top' }, el('div', {}, el('div', { class: 'hero-t' }, 'Ôn tập từ vựng'), el('div', { class: 'hero-sub' }, total ? (due ? due + ' từ đến hạn ôn · ' : '') + total + ' từ trong kho' : 'Học bài đầu tiên để bắt đầu')), el('span', { class: 'hero-ico' }, '💪')),
        total ? levelBar(counts) : null,
        el('div', { class: 'hero-modes' }, ['🔤 Từ & nghĩa', '🎧 Nghe', '🗣️ Nói', '🧩 Tổng hợp'].map((m) => el('span', {}, m)))),
      el('div', { class: 'ptiles' },
        tile('📘', 'Ngữ pháp', learnedGrammar().length + ' cấu trúc đã học', grammarSheet, 2),
        tile('🎯', 'Bài tập tự chọn', 'Trắc nghiệm, đọc, nghe, nói', workoutSheet, 3),
        tile('📖', 'Bài đọc hôm nay', 'Ghép từ các từ cần ôn', () => Flow.reading(), 4),
        tile('🗣️', 'Luyện nói nhanh', '10 từ, nghe rồi nói theo', () => Flow.review({ mode: 'speak', level: 'easy', size: 10 }), 5)),
      el('button', { class: 'bank-row rise', style: { '--i': 6 }, onclick: wordBankSheet },
        el('span', { class: 'bank-ico' }, '🗂️'), el('div', {}, el('b', {}, 'Kho từ của tôi'), el('small', {}, total + ' từ · ' + learnedGrammar().length + ' quy tắc')), el('span', { class: 'chev' }, '›')),
      el('div', { class: 'sec-head' }, el('h2', {}, 'Hôm nay'), el('span', { class: 'time-pill' }, '⏱ ' + (minutesToday() < 1 ? 'dưới 1 phút' : minutesToday() + ' phút'))),
      el('div', { class: 'stats' }, stat('Từ mới', t.newWords, 10, 7), stat('Từ đã ôn tập', t.reviewed, 20, 8), stat('Câu ngữ pháp', t.grammar, 10, 9)),
      el('div', { class: 'sec-head' }, el('h2', {}, '7 ngày qua'), el('small', { class: 'muted' }, 'phút học mỗi ngày')),
      el('div', { class: 'chart rise', style: { '--i': 10 } }, wk.map((d, i) => el('div', { class: 'bar-col' + (d.today ? ' today' : '') },
        el('span', { class: 'bar-v' }, d.min ? String(d.min) : ''),
        el('div', { class: 'bar' }, el('i', { style: { height: Math.round((100 * d.min) / maxMin) + '%', '--i': i } })),
        el('small', {}, d.label)))));
  }

  // ================= TRUYỆN =================
  function stories() {
    const tile = (s, i) => {
      const lesson = C.lessons.find((l) => l.no === s.requiresLesson);
      const open = S.lessonsDone.includes(lesson.id);
      const stars = Flow.storyStars(s);
      return el('button', { class: 'story-tile rise' + (open ? '' : ' locked'), style: { '--i': i, '--a1': s.art[0], '--a2': s.art[1] },
        onclick: () => (open ? Flow.story(s) : toast('Học xong bài ' + s.requiresLesson + ' để mở vụ án này', '🔒')) },
        el('div', { class: 'st-art' }, el('span', { class: 'st-emoji' }, s.icon), open ? null : el('span', { class: 'st-lock' }, '🔒'), stars >= 10 ? el('span', { class: 'st-solved' }, 'ĐÃ GIẢI') : null),
        el('b', {}, s.title),
        el('div', { class: 'st-bar' }, el('i', { style: { width: stars * 10 + '%' } })),
        el('small', {}, open ? '★ ' + stars + '/10 sao' : 'Mở sau bài ' + s.requiresLesson));
    };
    const groups = C.phases.filter((p) => !p.soon).map((p, gi) => {
      const ss = C.stories.filter((s) => s.level === p.id);
      if (!ss.length) return null;
      const solved = ss.filter((s) => Flow.storyStars(s) >= 10).length;
      return el('div', { class: 'st-group' },
        el('div', { class: 'sec-head' }, el('div', { class: 'sec-title' }, el('span', { class: 'phase-badge', style: { '--c': p.color } }, p.id), el('h2', {}, gi === 0 ? 'Dành cho lính mới' : 'Thử thách hơn nữa')), el('small', { class: 'muted' }, 'Đã giải ' + solved + '/' + ss.length)),
        el('div', { class: 'st-grid' }, ss.map(tile)));
    });
    const last = C.stories.find((s) => s.id === S.lastStory);
    return el('section', { class: 'screen stories' },
      el('div', { class: 'st-hero rise' }, el('div', {}, el('h1', {}, 'Những câu chuyện trinh thám'), el('p', {}, 'Chọn vụ án, đọc và nghe để luyện kỹ năng đọc và nghe. Truyện chỉ dùng những từ bạn đã học.')), el('div', { class: 'mascot' }, '🕵️')),
      groups,
      el('div', { class: 'st-group' }, el('div', { class: 'sec-head' }, el('div', { class: 'sec-title' }, el('span', { class: 'phase-badge', style: { '--c': '#8b5cf6' } }, 'A2+'), el('h2', {}, 'Sắp ra mắt'))),
        el('div', { class: 'st-grid' }, [0, 1, 2].map(() => el('div', { class: 'story-tile soon' }, el('div', { class: 'st-art' }, el('span', { class: 'st-emoji' }, '❔')), el('b', {}, 'Vụ án bí ẩn'), el('small', {}, 'Sắp có'))))),
      last ? el('div', { class: 'continue-bar rise' }, el('span', { class: 'cb-emoji' }, last.icon),
        el('div', { class: 'cb-t' }, el('small', {}, 'Đang đọc'), el('b', {}, last.title), el('small', {}, Flow.storyStars(last) + '/10 sao')),
        el('button', { class: 'btn-main small', onclick: () => Flow.story(last) }, 'Tiếp tục')) : null);
  }

  // ================= CÀI ĐẶT =================
  function toggle(on, onChange) {
    const b = el('button', { class: 'switch' + (on ? ' on' : ''), role: 'switch', 'aria-checked': String(on), onclick: () => { on = !on; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); Sfx.play('tap'); onChange(on); } }, el('i'));
    return b;
  }
  function settings() {
    const set = S.set;
    const row = (title, sub, control) => el('div', { class: 'set-row' }, el('div', { class: 'set-t' }, el('b', {}, title), sub ? el('small', {}, sub) : null), control);
    const voiceTxt = { unknown: 'Chưa kiểm tra', checking: 'Đang kiểm tra…', loading: 'Đang mở…', ready: 'Sẵn sàng (chạy không cần mạng)', missing: 'Chưa có trong bản cài này', error: 'Lỗi khi mở' };
    const voiceState = el('small', { class: 'voice-state' }, voiceTxt[Voice.state] || '');
    if (!settings.listening) {
      settings.listening = true;
      Voice.listeners.add((s) => { const n = document.querySelector('.voice-state'); if (n) n.textContent = voiceTxt[s] || ''; });
    }
    const time = el('input', { class: 'time', type: 'time', value: String(set.remind.h).padStart(2, '0') + ':' + String(set.remind.m).padStart(2, '0') });
    const applyRemind = async () => {
      const res = await Native.remind(set.remind.on, set.remind.h, set.remind.m);
      if (res === 'unsupported') toast('Nhắc học chỉ có trong ứng dụng cài trên điện thoại', 'ℹ️');
      else if (res === 'denied') { toast('Bạn chưa cho phép thông báo', '🔕'); set.remind.on = false; save(); window.App.refresh(); }
      else if (res === 'on') toast('Sẽ nhắc học lúc ' + time.value + ' mỗi ngày', '⏰');
    };
    time.addEventListener('change', () => { const [h, m] = time.value.split(':').map(Number); set.remind.h = h; set.remind.m = m; save(); if (set.remind.on) applyRemind(); });
    return el('section', { class: 'screen settings' },
      el('h1', { class: 'screen-title rise' }, 'Cài đặt'),
      el('div', { class: 'set-group rise', style: { '--i': 1 } }, el('div', { class: 'set-h' }, 'Học tập'),
        row('Mục tiêu mỗi ngày', 'Thời gian học bạn muốn đạt', segmented([10, 15, 20, 30].map((v) => ({ value: v, label: v + "'" })), set.goal, (v) => { set.goal = v; save(); })),
        row('Bài mới mỗi ngày', 'Mỗi bài 10 từ', segmented([1, 2, 3].map((v) => ({ value: v, label: String(v) })), set.perDay, (v) => { set.perDay = v; save(); })),
        row('Tốc độ đọc', 'Giọng đọc tiếng Anh', segmented([{ value: 0.7, label: 'Chậm' }, { value: 0.9, label: 'Vừa' }, { value: 1.1, label: 'Nhanh' }], set.rate, (v) => { set.rate = v; save(); Voice.speak('Hello, my friend.'); }))),
      el('div', { class: 'set-group rise', style: { '--i': 2 } }, el('div', { class: 'set-h' }, 'Âm thanh và nhắc nhở'),
        row('Hiệu ứng âm thanh', 'Tiếng khi trả lời đúng, sai', toggle(set.sfx, (v) => { set.sfx = v; save(); })),
        row('Rung', 'Rung nhẹ khi trả lời', toggle(set.vibe, (v) => { set.vibe = v; save(); })),
        row('Nhắc học mỗi ngày', 'Thông báo vào giờ đã chọn', toggle(set.remind.on, (v) => { set.remind.on = v; save(); applyRemind(); })),
        row('Giờ nhắc', null, time)),
      el('div', { class: 'set-group rise', style: { '--i': 3 } }, el('div', { class: 'set-h' }, 'Giọng nói'),
        row('Nhận diện giọng nói', null, voiceState),
        el('button', { class: 'set-row link', onclick: micTestSheet }, el('div', { class: 'set-t' }, el('b', {}, 'Thử micro')), el('span', { class: 'chev' }, '›'))),
      el('div', { class: 'set-group rise', style: { '--i': 4 } }, el('div', { class: 'set-h' }, 'Dữ liệu'),
        el('button', { class: 'set-row link', onclick: importSheet }, el('div', { class: 'set-t' }, el('b', {}, 'Nạp từ bên ngoài'), el('small', {}, 'Dán danh sách hoặc chọn file .txt, .csv')), el('span', { class: 'chev' }, '›')),
        el('button', { class: 'set-row link', onclick: backupSheet }, el('div', { class: 'set-t' }, el('b', {}, 'Sao lưu và khôi phục'), el('small', {}, 'Chuyển tiến độ sang máy khác')), el('span', { class: 'chev' }, '›')),
        el('button', { class: 'set-row link danger', onclick: async () => {
          if (await confirm('Xóa toàn bộ tiến độ trên máy này? Không thể hoàn tác.', 'Xóa hết', 'Hủy', true)) { resetAll(); syncExtra(); toast('Đã xóa tiến độ', '🗑️'); window.App.refresh(); }
        } }, el('div', { class: 'set-t' }, el('b', {}, 'Xóa toàn bộ tiến độ')), el('span', { class: 'chev' }, '›'))),
      el('p', { class: 'muted center small' }, 'Học Tiếng Anh Mỗi Ngày · ' + C.lessons.length + ' bài, ' + INDEX.size + ' từ · Chạy hoàn toàn trên máy, không cần mạng, không cần tài khoản.'));
  }

  function micTestSheet() {
    const status = el('p', { class: 'status' }, 'Bấm micro và nói một câu tiếng Anh, ví dụ: "Hello, my name is Lan."');
    const out = el('div', { class: 'heard big' });
    let busy = false;
    const mic = el('button', { class: 'mic' }, el('span', { class: 'mic-ring' }), el('span', { class: 'ico', html: ICON.mic }));
    mic.onclick = async () => {
      if (busy) { Voice.stopListen(); return; }
      busy = true; mic.classList.add('rec'); status.textContent = 'Đang nghe…';
      const t = await Voice.listen({ maxMs: 6000, onLevel: (v) => mic.style.setProperty('--lvl', String(v)) });
      busy = false; mic.classList.remove('rec');
      if (t === null) status.textContent = 'Bản cài này chưa có bộ nhận giọng nói (' + Voice.state + ').';
      else if (typeof t === 'object') status.textContent = 'Chưa có quyền dùng micro. Hãy cho phép trong cài đặt điện thoại.';
      else { status.textContent = 'Máy nghe được:'; out.textContent = t || '(không nghe rõ)'; }
    };
    sheet('Thử micro', el('div', { class: 'setup center' }, el('div', { class: 'mic-zone' }, mic), status, out));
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
        window.App.refresh();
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
        try { importCode(restore.value); sh.close(); toast('Đã khôi phục tiến độ', '✅'); window.App.refresh(); } catch (e) { toast('Mã không hợp lệ', '⚠️'); }
      } }, 'Khôi phục')));
  }

  window.Screens = { home, practice, stories, settings, reviewSheet, grammarSheet, workoutSheet, wordBankSheet, importSheet, pathSheet };
})();
