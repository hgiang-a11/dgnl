/*
 * CÁC LUỒNG HỌC: bài học mới (mở rương), ôn tập theo chế độ & độ khó, ngữ pháp,
 * bài tập tự chọn, bài đọc hôm nay, truyện trinh thám, màn kết quả.
 */
(function () {
  'use strict';
  const { C, S, el, shuffle, pick, uniqBy, save, fold, getWord, INDEX, lessonWords, levelOf, LEVELS, introduceLesson, completeLesson,
    countAnswer, applyReview, pickReview, learnedWords, learnedGrammar, learnedLessons, grammarOf, lessonState, starsOf,
    Sfx, buzz, Fx, Voice, Native, markActive } = window.Core;
  const { make, sayBtn, emojiCard, ICON } = window.Ex;
  const { toast, confirm, openFlow, closeFlow, countUp } = window.UI;
  const Gen = window.Gen;

  const session = { active: false };
  const MODE_NAMES = { auto: 'Tự động', meaning: 'Từ và nghĩa', listen: 'Nghe', speak: 'Nói', mix: 'Tổng hợp' };
  const LEVEL_NAMES = { easy: 'Dễ', mid: 'Trung bình', hard: 'Khó' };

  // ================= Chạy một phiên bài tập =================
  async function runSession(items, opts) {
    opts = opts || {};
    let exitRes;
    const exitP = new Promise((r) => { exitRes = r; });
    const onExit = async () => {
      const yes = await confirm('Thoát bây giờ? Những câu đã làm vẫn được lưu.', 'Thoát', 'Học tiếp');
      if (yes) exitRes({ exit: true });
    };
    const unBack = Native.onBack(onExit);
    const queue = items.filter(Boolean).map((ex) => ({ ex, attempt: 0 }));
    const results = new Map();
    let done = 0, gem = 0, correct = 0, answers = 0, combo = 0, bestCombo = 0;
    const shared = { tips: new Set() }; // nhớ trong phiên: hộp ngữ pháp đã xem
    session.active = true;
    try {
      while (queue.length) {
        const it = queue.shift();
        it.attempt++;
        const total = done + queue.length + 1;
        const res = await window.Ex.render(it.ex, { progress: done / total, gem, combo, onExit, exit: exitP, retry: it.attempt > 1, shared });
        if (res.exit) return { exited: true, answers, correct, results, bestCombo };
        if (res.info) { done++; continue; }
        answers++;
        countAnswer(res.ok);
        if (res.ok) { correct++; gem++; combo++; bestCombo = Math.max(bestCombo, combo); } else combo = 0;
        if (it.attempt === 1) (res.words || []).forEach((w) => results.set(w.id, (results.has(w.id) ? results.get(w.id) : true) && w.ok));
        if (opts.onAnswer) opts.onAnswer(it.ex, res, it.attempt === 1);
        if (!res.ok && it.attempt === 1 && opts.retry !== false) queue.push(it);
        else done++;
      }
    } finally {
      session.active = false;
      unBack();
      save();
    }
    return { exited: false, answers, correct, results, bestCombo };
  }

  // Áp kết quả lên mức ghi nhớ: đúng → lên 1 mức, sai → giữ nguyên
  function applyResults(results) {
    const changes = [];
    results.forEach((ok, id) => {
      if (!getWord(id)) return;
      const r = applyReview(id, ok);
      if (r.after !== r.before) changes.push(Object.assign({ id }, r));
    });
    save();
    return changes;
  }

  // ================= Màn kết quả =================
  function summary(o) {
    return new Promise((done) => {
      const unBack = Native.onBack(() => resolve('ok'));
      const resolve = (v) => { unBack(); done(v); };
      const stars = o.stars !== undefined ? el('div', { class: 'sum-stars' }, [0, 1, 2].map((i) =>
        el('span', { class: 'sum-star' + (i < o.stars ? ' on' : ''), style: { '--i': i }, html: STAR }))) : null;
      const tiles = el('div', { class: 'sum-grid' }, (o.stats || []).map(([label, value, suffix], i) => {
        const b = el('b', {}, '0');
        const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (typeof value !== 'number' || still) b.textContent = String(value);
        else setTimeout(() => countUp(b, value, 800), 300 + i * 120);
        return el('div', { class: 'sum-stat', style: { '--i': i } }, el('div', { class: 'sum-val' }, b, suffix ? el('small', {}, suffix) : null), el('span', {}, label));
      }));
      const changes = (o.changes || []).filter((c) => c.after > c.before).slice(0, 12);
      const node = el('div', { class: 'summary' },
        el('div', { class: 'sum-glow' }),
        el('div', { class: 'sum-icon' }, o.icon || '🎉'),
        el('h1', {}, o.title),
        o.sub ? el('p', { class: 'sum-sub' }, o.sub) : null,
        stars, tiles,
        changes.length ? el('div', { class: 'sum-ups' }, el('div', { class: 'sum-ups-t' }, '⬆️ Từ lên mức'),
          el('div', { class: 'chips' }, changes.map((c) => el('span', { class: 'lvl-chip', style: { '--c': LEVELS[c.after].color } }, getWord(c.id).en + ' · ' + LEVELS[c.after].name)))) : null,
        el('div', { class: 'sum-actions' },
          o.alt ? el('button', { class: 'btn-soft', onclick: () => { resolve('alt'); } }, o.alt) : null,
          el('button', { class: 'btn-main', onclick: () => resolve('ok') }, o.btn || 'Tiếp tục')));
      openFlow(node);
      Sfx.play('done');
      if (o.stars) setTimeout(() => Sfx.play('star'), 500);
      if (o.confetti) setTimeout(() => Fx.confetti({ y: window.innerHeight * 0.3, count: 90 }), 200);
    });
  }
  const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.6.7-5 4.6 1.4 6.6L12 17.3l-5.9 3.3 1.4-6.6-5-4.6 6.6-.7z" fill="currentColor"/></svg>';

  // Thẻ chia phần trong một phiên (không tính điểm)
  const section = (icon, title, text, extra) => ({ kind: 'info', title, button: 'Tiếp tục', node: () => el('div', { class: 'section-card' },
    el('div', { class: 'section-ico' }, icon), el('p', {}, text), extra ? extra() : null) });

  // ================= Bài học mới: mở rương → thẻ từ → luyện tập =================
  function chest(les, words) {
    return new Promise((resolve) => {
      let opened = false;
      const cards = el('div', { class: 'chest-cards' });
      const btn = el('button', { class: 'btn-main glow' }, 'Mở rương');
      const box = el('div', { class: 'chest-box', html: CHEST });
      const node = el('div', { class: 'chest-screen' },
        el('button', { class: 'icon-btn close-tl', onclick: () => resolve(false), 'aria-label': 'Đóng' }, el('span', { html: ICON.close })),
        el('div', { class: 'chest-rays' }),
        el('div', { class: 'chest-head' }, el('small', {}, 'Bài học ' + les.no + ' · ' + les.phase), el('h1', {}, les.title)),
        box, cards,
        el('p', { class: 'chest-sub' }, '10 từ mới đang chờ bạn'), btn);
      btn.onclick = () => {
        if (opened) { resolve(true); return; }
        opened = true;
        node.classList.add('opening');
        Sfx.play('open'); buzz('mid');
        setTimeout(() => {
          node.classList.add('opened');
          words.forEach((w, i) => cards.append(el('div', { class: 'mini-card', style: { '--i': i } }, el('span', {}, w.emoji), el('b', {}, w.en))));
          Fx.confetti({ y: window.innerHeight * 0.42, count: 60, spread: 0.9 });
          btn.textContent = 'Bắt đầu học';
        }, 850);
      };
      const unBack = Native.onBack(() => resolve(false));
      openFlow(node);
      const done = resolve;
      resolve = (v) => { unBack(); done(v); };
    });
  }
  const CHEST = '<svg viewBox="0 0 160 130"><defs><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa8ff"/><stop offset="1" stop-color="#2f62d9"/></linearGradient><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffb020"/></linearGradient></defs>'
    + '<g class="chest-base"><rect x="14" y="58" width="132" height="62" rx="12" fill="url(#cb)"/><rect x="14" y="58" width="132" height="12" fill="#1d4bb0" opacity=".45"/><rect x="28" y="62" width="9" height="56" fill="url(#cg)"/><rect x="123" y="62" width="9" height="56" fill="url(#cg)"/><rect x="68" y="62" width="24" height="30" rx="5" fill="url(#cg)"/><circle cx="80" cy="76" r="5" fill="#7a4a00"/><rect x="78" y="78" width="4" height="9" rx="2" fill="#7a4a00"/></g>'
    + '<g class="chest-lid"><path d="M14 60V46a32 32 0 0 1 32-32h68a32 32 0 0 1 32 32v14z" fill="url(#cb)"/><path d="M28 60V40a22 22 0 0 1 9-17v37zM132 60V40a22 22 0 0 0-9-17v37z" fill="url(#cg)"/><path d="M60 22l8-8 8 8M84 22l8-8 8 8" fill="none" stroke="#ffe27a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';

  function introCards(les, words) {
    return new Promise((resolve) => {
      let i = 0;
      const unBack = Native.onBack(async () => { if (i > 0) { i--; draw(-1); } else if (await confirm('Dừng bài học? Bạn có thể học lại sau.', 'Dừng', 'Học tiếp')) finish(false); });
      const finish = (v) => { unBack(); resolve(v); };
      let sx = 0;
      function draw(dir) {
        const w = words[i];
        const parts = Gen.split(w.ex.en, w);
        const card = el('div', { class: 'wcard ' + (dir < 0 ? 'from-left' : 'from-right') },
          el('div', { class: 'wcard-art' }, el('span', {}, w.emoji)),
          el('div', { class: 'wcard-word' }, w.en),
          el('div', { class: 'wcard-ipa' }, w.ipa),
          el('div', { class: 'wcard-say' }, sayBtn(w.en, 'big'), (() => { const b = sayBtn(w.en, 'slow-btn'); b.onclick = async (e) => { e.stopPropagation(); b.classList.add('playing'); await Voice.speak(w.en, 0.55); b.classList.remove('playing'); }; b.querySelector('.ico').innerHTML = ICON.slow; return b; })()),
          el('div', { class: 'wcard-vi' }, w.vi),
          el('div', { class: 'wcard-ex' },
            el('div', { class: 'ex-en' }, el('span', {}, parts ? [parts.before, el('mark', {}, parts.target), parts.after] : w.ex.en), sayBtn(w.ex.en, 'mini')),
            el('div', { class: 'ex-vi' }, w.ex.vi)));
        card.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
        card.addEventListener('touchend', (e) => {
          const dx = e.changedTouches[0].clientX - sx;
          if (dx < -60) next(); else if (dx > 60 && i > 0) { i--; draw(-1); }
        });
        const node = el('div', { class: 'intro' },
          el('header', { class: 'ex-top' },
            el('button', { class: 'icon-btn', 'aria-label': 'Thoát', onclick: async () => { if (await confirm('Dừng bài học? Bạn có thể học lại sau.', 'Dừng', 'Học tiếp')) finish(false); } }, el('span', { html: ICON.close })),
            el('div', { class: 'dots' }, words.map((_, j) => el('i', { class: j < i ? 'done' : j === i ? 'on' : '' })))),
          el('div', { class: 'intro-tag' }, 'Từ mới ' + (i + 1) + '/' + words.length + ' · ' + les.title),
          card,
          el('footer', { class: 'ex-foot' },
            i > 0 ? el('button', { class: 'btn-soft', onclick: () => { i--; draw(-1); } }, 'Quay lại') : null,
            el('button', { class: 'btn-main', onclick: next }, i === words.length - 1 ? 'Bắt đầu luyện tập' : 'Tiếp theo')));
        openFlow(node);
        setTimeout(() => { if (node.isConnected) Voice.speak(w.en); }, 300);
      }
      function next() { Sfx.play('tap'); if (i < words.length - 1) { i++; draw(1); } else finish(true); }
      draw(1);
    });
  }

  function lessonExercises(no) {
    const W = lessonWords(no);
    const pool = uniqBy(W.concat(learnedWords()), (w) => w.id);
    return [
      make.match(W.slice(0, 5)), make.match(W.slice(5, 10)),
      ...W.slice(0, 6).map((w, i) => (i % 2 ? make.choiceViEn(w, pool) : make.choiceEnVi(w, pool))),
      make.match(W.slice(0, 4), 'audio', 'vi'),
      make.listenPick(W[4], pool), make.listenMeaning(W[5], pool),
      make.suggest(W[6], 'en2vi', pool),
      make.typeWord(W[7]), make.dictation(W[8]), make.dictation(W[9]),
      make.build(W[0], 'vi2en', W), make.build(W[2], 'en2vi', W), make.build(W[4], 'vi2en', W),
      make.listenBuild(W[6], W), make.listenBuild(W[7], W),
      make.speakWord(W[1], 'easy'), make.speakWord(W[3], 'easy'), make.speakSentence(W[5]),
    ];
  }

  async function lesson(les) {
    // Không khóa: bài nào cũng học được bất cứ lúc nào
    if (lessonState(les) === 'done') return lessonReplay(les);
    const words = lessonWords(les.no);
    if (!(await chest(les, words))) { closeFlow(); return; }
    introduceLesson(les.no);
    if (!(await introCards(les, words))) { closeFlow(); return; }
    const r = await runSession(lessonExercises(les.no));
    if (r.exited) { closeFlow(); return; }
    completeLesson(les);
    save();
    const g = grammarOf(les.grammarId);
    await summary({ icon: les.icon, title: 'Hoàn thành bài ' + les.no + '!', sub: les.title + ' · 10 từ mới · Mở khóa ngữ pháp "' + g.title + '"',
      stars: starsOf(les), confetti: true,
      stats: [['Câu đúng', r.correct, '/' + r.answers], ['Đúng liên tiếp', r.bestCombo], ['Chuỗi ngày', window.Core.streakNow()]] });
    closeFlow();
  }

  async function lessonReplay(les) {
    const W = lessonWords(les.no);
    const ok = await confirm('Ôn lại bài ' + les.no + ' "' + les.title + '"? Trả lời đúng sẽ giúp từ lên mức.', 'Ôn lại', 'Để sau');
    if (!ok) return;
    const items = shuffle(lessonExercises(les.no)).slice(0, 12);
    const r = await runSession(items);
    const changes = applyResults(r.results);
    if (r.exited) { closeFlow(); return; }
    markActive();
    await summary({ icon: les.icon, title: 'Ôn xong bài ' + les.no, sub: les.title, stars: starsOf(les), changes,
      stats: [['Câu đúng', r.correct, '/' + r.answers], ['Từ lên mức', changes.length]], confetti: r.correct === r.answers });
    closeFlow();
  }

  // ================= Ôn tập theo chế độ và độ khó =================
  function buildReview(o, ids) {
    const W = ids.map(getWord);
    const pool = learnedWords();
    const withEx = W.filter((w) => w.ex);
    const dirAt = (i) => (o.dir === 'mix' ? (i % 2 ? 'vi2en' : 'en2vi') : o.dir || 'en2vi');
    const groups = (arr, n) => { const out = []; for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n)); return out; };
    const L = o.level;
    switch (o.mode) {
      case 'meaning':
        if (L === 'easy') return W.map((w, i) => make.suggest(w, dirAt(i), pool));
        if (L === 'mid') return W.map((w) => make.typeWord(w));
        return Gen.cloze(withEx, 5).map(make.cloze).concat(W.filter((w) => !w.ex).map(make.typeWord));
      case 'listen': {
        if (L === 'easy') return groups(W, 5).map((g) => (g.length >= 3 ? make.match(g, 'audio', 'en') : g.map((w) => make.listenPick(w, pool)))).flat();
        if (L === 'mid') return W.map((w) => make.listenPick(w, pool));
        const segs = Gen.listenSegments(W, Math.max(6, Math.ceil(W.length / 2)));
        const covered = new Set(segs.flatMap((s) => s.wordIds));
        const others = Gen.allLines();
        return [section('🎧', 'Nghe đoạn hội thoại', 'Mỗi lần bạn nghe một câu trong đoạn hội thoại hoặc đoạn văn, rồi chọn nghĩa tiếng Việt đúng. Bấm loa để nghe lại, bấm rùa để nghe chậm.')]
          .concat(segs.map((s) => make.listenLine(s, others)), W.filter((w) => !covered.has(w.id)).map((w) => make.listenMeaning(w, pool)));
      }
      case 'speak':
        if (L === 'easy') return W.map((w) => make.speakWord(w, 'easy'));
        if (L === 'mid') return W.map((w) => make.speakWord(w, 'mid'));
        return withEx.slice(0, 10).map(make.speakSentence).concat(W.filter((w) => !w.ex).map((w) => make.speakWord(w, 'mid')));
      case 'mix': {
        const listenPart = section('🎧', 'Phần nghe', 'Bây giờ nghe từng từ và chọn nghĩa đúng.');
        if (L === 'easy') return W.flatMap((w) => [make.choiceEnVi(w, pool), make.speakWord(w, 'easy')]).concat([listenPart], W.map((w) => make.listenMeaning(w, pool)));
        if (L === 'mid') return W.flatMap((w) => [make.typeWord(w), make.speakWord(w, 'mid')]).concat([listenPart], W.map((w) => make.listenMeaning(w, pool)));
        const lines = Gen.passage(withEx, 5);
        const text = lines.map((l) => l.en).join(' ');
        const ask = Gen.askFor(W);
        return Gen.cloze(withEx, 5).map(make.cloze)
          .concat(ask ? [section('🗣️', 'Phần nói', 'Nghe câu hỏi và trả lời khoảng 3 câu bằng tiếng Anh.'), make.openSpeak(ask)] : [])
          .concat([section('🎧', 'Phần nghe', 'Nghe đoạn văn ngắn rồi trả lời câu hỏi. Có thể nghe lại ở mỗi câu hỏi.', () => el('div', { class: 'center-row' }, sayBtn(text, 'big')))])
          .concat(Gen.comprehension(lines, 3).map((q) => make.question(q, { title: 'Nghe và trả lời', audio: text, autoplay: false })));
      }
      default: { // Tự động: chọn dạng bài theo mức của từng từ
        const list = [];
        const audioGroup = [];
        W.forEach((w) => {
          const lv = levelOf(w.id);
          let kinds = lv <= 2 ? ['enVi', 'listenPick', 'audioMatch'] : lv === 3 ? ['viEn', 'typeWord', 'dictation', 'suggest']
            : lv === 4 ? ['typeWord', 'dictation', 'build', 'speak'] : ['buildVi', 'speakSentence', 'typeSentence', 'listenBuild'];
          if (!w.ex) kinds = kinds.filter((k) => !/build|Sentence|listenBuild/.test(k));
          if (!kinds.length) kinds = ['typeWord'];
          const k = pick(kinds);
          if (k === 'audioMatch') { audioGroup.push(w); return; }
          list.push({ enVi: () => make.choiceEnVi(w, pool), listenPick: () => make.listenPick(w, pool), viEn: () => make.choiceViEn(w, pool),
            typeWord: () => make.typeWord(w), dictation: () => make.dictation(w), suggest: () => make.suggest(w, 'en2vi', pool),
            build: () => make.build(w, 'vi2en', pool), speak: () => make.speakWord(w, 'easy'), buildVi: () => make.build(w, 'en2vi', pool),
            speakSentence: () => make.speakSentence(w), typeSentence: () => make.typeSentence(w), listenBuild: () => make.listenBuild(w, pool) }[k]());
        });
        groups(audioGroup, 4).forEach((g) => { if (g.length >= 3) list.push(make.match(g, 'audio', 'vi')); else g.forEach((w) => list.push(make.listenPick(w, pool))); });
        return shuffle(list);
      }
    }
  }

  async function review(o) {
    o = Object.assign({ mode: 'auto', level: 'easy', dir: 'en2vi', size: 20 }, o);
    const ids = pickReview(o.size);
    if (!ids.length) { toast('Chưa có từ để ôn. Hãy mở rương bài học đầu tiên!', '📚'); return; }
    const items = buildReview(o, ids);
    const r = await runSession(items);
    const changes = applyResults(r.results);
    if (r.exited) { closeFlow(); if (changes.length) toast(changes.length + ' từ đã lên mức', '⬆️'); return; }
    markActive();
    const pct = r.answers ? Math.round((100 * r.correct) / r.answers) : 0;
    await summary({ icon: '💪', title: 'Ôn tập xong!', sub: MODE_NAMES[o.mode] + (o.mode === 'auto' ? '' : ' · ' + LEVEL_NAMES[o.level]) + ' · ' + r.results.size + ' từ',
      stats: [['Từ đã ôn', r.results.size], ['Lên mức', changes.length], ['Chính xác', pct, '%']], changes, confetti: pct >= 80 });
    closeFlow();
  }

  // ================= Ngữ pháp: 2 cấu trúc × 10 câu =================
  function grammarSet(g, lvl) {
    const W = lessonWords(g.lessonNo);
    const pool = learnedWords();
    if (lvl === 1) return shuffle(W).map((w) => make.gFill(g, w, pool));
    if (lvl === 2) return shuffle(W).slice(0, 5).flatMap((w) => [make.gFill(g, w, pool), make.gMeaning(g, w, W)]);
    return shuffle(W).map((w) => make.gTranslate(g, w));
  }
  async function grammar(o) {
    o = Object.assign({ level: 'auto' }, o);
    const learned = learnedGrammar();
    if (!learned.length) { toast('Học xong bài đầu tiên để mở ngữ pháp', '📘'); return; }
    const picks = shuffle(learned).sort((a, b) => S.gram[a.id].level - S.gram[b.id].level).slice(0, 2);
    const stat = {};
    let items = [];
    picks.forEach((g) => {
      const lvl = o.level === 'auto' ? S.gram[g.id].level : o.level;
      stat[g.id] = { ok: 0, total: 0, lvl };
      items = items.concat([make.gIntro(g)], grammarSet(g, lvl));
    });
    const r = await runSession(items, {
      onAnswer: (ex, res, first) => {
        if (!first || !ex.gid) return;
        stat[ex.gid].total++;
        if (res.ok) stat[ex.gid].ok++;
        window.Core.today().grammar++;
      },
    });
    if (r.exited) { closeFlow(); return; }
    const ups = [];
    picks.forEach((g) => {
      const s = stat[g.id], st = S.gram[g.id];
      st.ok = (st.ok || 0) + s.ok; st.total = (st.total || 0) + s.total;
      if (s.total && s.ok / s.total >= 0.8 && s.lvl >= st.level && st.level < 3) { st.level++; ups.push(g.title); }
    });
    markActive();
    save();
    const pct = r.answers ? Math.round((100 * r.correct) / r.answers) : 0;
    await summary({ icon: '📘', title: 'Ôn ngữ pháp xong!', sub: picks.map((g) => g.title).join(' · '),
      stats: [['Câu đã làm', r.answers], ['Chính xác', pct, '%'], ['Lên độ khó', ups.length]], confetti: pct >= 80,
      btn: 'Tiếp tục' });
    if (ups.length) toast('Lên độ khó: ' + ups.join(', '), '🚀');
    closeFlow();
  }

  // ================= Bài tập tự chọn =================
  async function workout(o) {
    const types = o.types.length ? o.types : ['vocab'];
    const count = o.count || 10;
    const per = Math.max(1, Math.ceil(count / types.length));
    const W = Gen.lowWords(Math.max(count, 12));
    if (!W.length) { toast('Chưa có từ để làm bài tập. Hãy học bài đầu tiên!', '📚'); return; }
    const pool = learnedWords();
    const withEx = W.filter((w) => w.ex);
    const buckets = [];
    types.forEach((t) => {
      const items = [];
      if (t === 'vocab') items.push(...W.slice(0, per).map((w, i) => (i % 2 ? make.choiceViEn(w, pool) : make.choiceEnVi(w, pool))));
      if (t === 'grammar') {
        const gs = learnedGrammar();
        for (let i = 0; i < per && gs.length; i++) { const g = pick(gs); items.push(make.gFill(g, pick(lessonWords(g.lessonNo)), pool)); }
      }
      if (t === 'reading' && withEx.length >= 3) {
        const lines = Gen.passage(withEx, 5);
        items.push(...Gen.comprehension(lines, per).map((q) => make.question(q, { title: 'Đọc hiểu', passage: lines.map((l) => l.en) })));
      }
      if (t === 'dialog') {
        const nos = new Set(W.map((w) => w.lessonNo));
        const ls = learnedLessons();
        const les = pick(ls.filter((l) => nos.has(l.no)).length ? ls.filter((l) => nos.has(l.no)) : ls);
        if (les) {
          const lines = les.dialog.map((d) => ({ en: d[1], vi: d[2], wordIds: Gen.wordIdsIn(d[1], W) }));
          items.push(...Gen.comprehension(lines, per).map((q) => make.question(q, { title: 'Hội thoại', passage: les.dialog.map((d) => d[0] + ': ' + d[1]) })));
        }
      }
      if (t === 'listen') items.push(...W.slice(0, per).map((w, i) => (i % 2 ? make.listenMeaning(w, pool) : make.listenPick(w, pool))));
      if (t === 'speak') items.push(...withEx.slice(0, per).map(make.speakSentence));
      if (items.length) buckets.push(items);
    });
    // Lấy xen kẽ từng dạng để dạng nào đã chọn cũng có mặt
    const items = [];
    for (let k = 0; items.length < count && buckets.some((b) => b.length); k++) {
      const b = buckets[k % buckets.length];
      if (b.length) items.push(b.shift());
    }
    if (!items.length) { toast('Chưa đủ nội dung cho các dạng đã chọn. Hãy học thêm bài!', '📚'); return; }
    const r = await runSession(items);
    const changes = applyResults(r.results);
    if (r.exited) { closeFlow(); return; }
    markActive();
    const pct = r.answers ? Math.round((100 * r.correct) / r.answers) : 0;
    await summary({ icon: '🎯', title: 'Hoàn thành bài tập!', stats: [['Câu đúng', r.correct, '/' + r.answers], ['Chính xác', pct, '%'], ['Lên mức', changes.length]], changes, confetti: pct >= 80 });
    closeFlow();
  }

  // ================= Màn đọc (bài đọc, truyện) =================
  const GLOSS = (() => { const m = new Map(); INDEX.forEach((w) => m.set(w.en.toLowerCase(), w.vi)); return m; })();
  function glossOf(token) {
    const t = token.toLowerCase().replace(/'s$/, '');
    if (GLOSS.has(t)) return GLOSS.get(t);
    for (const [en, vi] of GLOSS) if (!en.includes(' ') && Gen.forms(en).includes(t)) return vi;
    return null;
  }
  function lineNode(text, vi, opts) {
    const viEl = el('div', { class: 'line-vi', hidden: true }, vi);
    const toks = text.split(/([A-Za-z']+)/).map((p) => (/^[A-Za-z']+$/.test(p)
      ? el('span', { class: 'tok', onclick: (e) => { e.stopPropagation(); const g = glossOf(p); toast(g ? p + ' = ' + g : p + ': từ ngữ pháp', '📖'); Voice.speak(p); } }, p) : p));
    return el('div', { class: 'line' + (opts && opts.who ? ' who-' + opts.who : ''), onclick: () => { viEl.hidden = !viEl.hidden; } },
      opts && opts.who ? el('span', { class: 'who' }, opts.who) : null, el('p', {}, toks), viEl);
  }
  function readScreen(o) {
    return new Promise((resolve) => {
      const unBack = Native.onBack(() => done(false));
      const done = (v) => { unBack(); resolve(v); };
      const node = el('div', { class: 'reader' },
        el('header', { class: 'ex-top' }, el('button', { class: 'icon-btn', onclick: () => done(false), 'aria-label': 'Đóng' }, el('span', { html: ICON.close })),
          el('div', { class: 'reader-title' }, o.title), o.right || el('span')),
        el('div', { class: 'reader-hint' }, o.hint),
        el('div', { class: 'reader-lines' }, o.lines.map((l, i) => { const n = lineNode(l.en, l.vi, l); n.style.setProperty('--i', i); return n; })),
        el('footer', { class: 'ex-foot' }, sayBtn(o.lines.map((l) => l.en).join(' '), 'round'), el('button', { class: 'btn-main', onclick: () => done(true) }, o.button || 'Đọc xong')));
      openFlow(node);
    });
  }
  function listenScreen(o) {
    return new Promise((resolve) => {
      const unBack = Native.onBack(() => done(false));
      const done = (v) => { unBack(); Voice.stop(); resolve(v); };
      const rows = o.lines.map((l) => el('div', { class: 'k-line' }, l.en));
      const main = el('button', { class: 'btn-main', disabled: true, onclick: () => done(true) }, 'Tiếp tục');
      let playing = false;
      const play = async (rate) => {
        if (playing) return;
        playing = true;
        playBtn.disabled = slowBtn.disabled = true;
        for (let i = 0; i < rows.length; i++) {
          if (!node.isConnected) return;
          rows.forEach((r, j) => r.classList.toggle('on', j === i));
          rows[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
          await Voice.speak(o.lines[i].en, rate);
        }
        rows.forEach((r) => r.classList.remove('on'));
        playing = false;
        playBtn.disabled = slowBtn.disabled = false;
        playBtn.lastChild.textContent = 'Nghe lại';
        main.disabled = false;
      };
      const playBtn = el('button', { class: 'btn-soft wide', onclick: () => play() }, el('span', { class: 'ico', html: ICON.speaker }), el('span', {}, 'Nghe cả đoạn'));
      const slowBtn = el('button', { class: 'btn-soft wide', onclick: () => play(0.65) }, el('span', { class: 'ico', html: ICON.slow }), el('span', {}, 'Nghe chậm'));
      const node = el('div', { class: 'reader' },
        el('header', { class: 'ex-top' }, el('button', { class: 'icon-btn', onclick: () => done(false), 'aria-label': 'Đóng' }, el('span', { html: ICON.close })),
          el('div', { class: 'reader-title' }, o.title), o.right || el('span')),
        el('div', { class: 'reader-hint' }, o.hint),
        el('div', { class: 'karaoke' }, rows),
        el('div', { class: 'listen-actions' }, playBtn, slowBtn),
        el('footer', { class: 'ex-foot' }, main));
      openFlow(node);
    });
  }

  // ================= Bài đọc hôm nay (tạo từ các từ mức thấp) =================
  async function reading() {
    const W = Gen.lowWords(10, (w) => !!w.ex);
    if (W.length < 3) { toast('Học thêm 1 bài nữa để mở bài đọc', '📖'); return; }
    const lines = Gen.passage(W, 6);
    if (!(await readScreen({ title: '📖 Bài đọc hôm nay', hint: 'Đọc đoạn văn. Chạm vào câu để xem nghĩa, chạm vào từ để tra nghĩa và nghe phát âm.', lines }))) { closeFlow(); return; }
    const copy = shuffle(W.filter((w) => lines.some((l) => l.wordIds.includes(w.id)))).slice(0, 3);
    const items = Gen.comprehension(lines, 3).map((q) => make.question(q, { title: 'Đọc hiểu', passage: lines.map((l) => l.en) }))
      .concat([section('✍️', 'Chép từ', 'Viết lại các từ tiếng Anh xuất hiện trong bài đọc.')], copy.map((w) => Object.assign(make.typeWord(w), { title: 'Chép từ trong bài đọc' })));
    const r = await runSession(items);
    const changes = applyResults(r.results);
    if (r.exited) { closeFlow(); return; }
    markActive();
    await summary({ icon: '📖', title: 'Đọc xong rồi!', stats: [['Câu đúng', r.correct, '/' + r.answers], ['Lên mức', changes.length]], changes, confetti: r.correct === r.answers });
    closeFlow();
  }

  // ================= Truyện trinh thám =================
  const storyStars = (s) => S.stars[s.id] || 0;
  async function story(s) {
    S.lastStory = s.id;
    save();
    let earned = 0;
    const keep = () => { S.stars[s.id] = Math.max(storyStars(s), Math.min(10, earned)); save(); };
    const right = () => el('span', { class: 'stars-pill' }, '★ ' + Math.max(earned, storyStars(s)) + '/10');
    if (!(await readScreen({ title: s.icon + ' ' + s.title, right: right(), hint: 'Bước 1/4 · Đọc truyện. Chạm vào câu để xem nghĩa, chạm vào từ để tra nghĩa.', lines: s.lines }))) { closeFlow(); return; }
    earned = 1; keep();
    if (!(await listenScreen({ title: s.icon + ' ' + s.title, right: right(), hint: 'Bước 2/4 · Nghe truyện, mỗi câu sáng lên khi được đọc.', lines: s.lines }))) { closeFlow(); return; }
    earned = 2; keep();
    const text = s.lines.map((l) => l.en).join(' ');
    const ids = shuffle([...new Set(Gen.wordIdsIn(text, learnedWords()))]).slice(0, 4);
    let got = 0;
    const copy = ids.length ? [section('✍️', 'Bước 3/4 · Chép từ', 'Viết lại các từ tiếng Anh có trong truyện.')]
      .concat(ids.map((id) => Object.assign(make.typeWord(getWord(id)), { title: 'Chép từ trong truyện', tag: 'copy' }))) : [];
    const items = copy
      .concat([section('🕵️', 'Bước 4/4 · Phá án', 'Trả lời 4 câu hỏi để giải vụ án!')])
      .concat(s.questions.map((q, i) => make.question({ q: q.q, options: shuffle(q.options), answer: q.options[q.answer] }, { title: 'Câu hỏi ' + (i + 1) })));
    const r = await runSession(items, { retry: false, onAnswer: (ex, res, first) => { if (first && res.ok) got++; } });
    const changes = applyResults(r.results);
    if (r.exited) { closeFlow(); return; }
    const asked = ids.length + s.questions.length;
    earned = 2 + Math.round((8 * got) / asked);
    keep();
    markActive();
    const best = storyStars(s);
    await summary({ icon: best >= 10 ? '🕵️' : '🔎', title: best >= 10 ? 'Đã giải xong vụ án!' : 'Hoàn thành ' + Math.min(10, earned) + '/10 sao',
      sub: s.title, stats: [['Câu đúng', got, '/' + (ids.length + s.questions.length)], ['Số sao', best, '/10']], changes, confetti: best >= 10, btn: 'Về danh sách truyện' });
    closeFlow();
  }

  window.Flow = { runSession, applyResults, lesson, review, grammar, workout, reading, story, storyStars, MODE_NAMES, LEVEL_NAMES, session };
})();
