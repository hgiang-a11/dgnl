/*
 * CÁC LUỒNG HỌC: bài học mới (mở rương), ôn tập theo chế độ & độ khó, ngữ pháp,
 * bài tập tự chọn, bài đọc hôm nay, truyện trinh thám, màn kết quả.
 */
(function () {
  'use strict';
  const { C, S, el, pic, shuffle, pick, uniqBy, save, fold, getWord, INDEX, lessonWords, levelOf, LEVELS, introduceLesson, completeLesson,
    countAnswer, applyReview, pickReview, learnedWords, learnedGrammar, learnedLessons, grammarOf, lessonState, starsOf,
    PART_NAMES, partsOf, nextPart, completePart, Sfx, buzz, Fx, Voice, Native, markActive } = window.Core;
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
    let done = 0, gem = 0, correct = 0, answers = 0, combo = 0, bestCombo = 0, skipped = 0;
    const shared = { tips: new Set() }; // nhớ trong phiên: hộp ngữ pháp đã xem
    session.active = true;
    let instant = false;
    try {
      while (queue.length) {
        const it = queue.shift();
        it.attempt++;
        const total = done + queue.length + 1;
        const res = await window.Ex.render(it.ex, { progress: done / total, gem, combo, onExit, exit: exitP, retry: it.attempt > 1, shared, instant });
        instant = false;
        if (res.exit) return { exited: true, answers, correct, results, bestCombo, skipped };
        // Vừa bấm "Không nghe được" / "Nghe được rồi": vẽ lại câu này ngay tại chỗ, không có hiệu ứng chuyển cảnh
        if (res.redo) { it.attempt--; queue.unshift(it); instant = true; continue; }
        if (res.info) { done++; continue; }
        if (res.skip) { skipped++; done++; continue; } // câu nói bỏ qua: không tính đúng, không tính sai
        answers++;
        countAnswer(res.ok);
        if (res.ok) { correct++; gem++; combo++; bestCombo = Math.max(bestCombo, combo); } else combo = 0;
        if (it.attempt === 1) (res.words || []).forEach((w) => results.set(w.id, (results.has(w.id) ? results.get(w.id) : true) && w.ok));
        if (opts.onAnswer) opts.onAnswer(it.ex, res, it.attempt === 1);
        if (!res.ok && it.attempt === 1 && opts.retry !== false && !res.noRetry) queue.push(it);
        else done++;
      }
    } finally {
      session.active = false;
      unBack();
      save();
    }
    return { exited: false, answers, correct, results, bestCombo, skipped };
  }

  // Áp kết quả lên mức ghi nhớ: đúng → lên 1 mức, sai → giữ nguyên
  function applyResults(results) {
    const changes = [];
    results.forEach((ok, id) => {
      if (!getWord(id) || !S.words[id]) return; // chỉ từ đã có trong kho ôn tập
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
      // Thẻ số liệu: nhãn màu ở đầu thẻ, từng thẻ bật ra lần lượt, số đếm tăng dần rồi lấp lánh
      const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const tiles = el('div', { class: 'sum-grid' }, (o.stats || []).map(([label, value, suffix], i) => {
        const b = el('b', {}, '0');
        const at = 650 + i * 420;
        const card = el('div', { class: 'sum-stat c' + (i % 3), style: { '--d': at + 'ms' } },
          el('div', { class: 'sum-lab' }, label),
          el('div', { class: 'sum-val' }, b, suffix ? el('small', {}, suffix) : null));
        if (typeof value !== 'number' || still) b.textContent = String(value);
        else setTimeout(() => {
          if (!card.isConnected) return;
          Sfx.play('pop');
          countUp(b, value, 650);
          setTimeout(() => card.append(el('i', { class: 'sum-spark', 'aria-hidden': 'true' }, [0, 1, 2, 3].map((k) => el('i', { style: { '--k': k } })))), 520);
        }, at + 120);
        return card;
      }));
      const changes = (o.changes || []).filter((c) => c.after > c.before).slice(0, 12);
      const node = el('div', { class: 'summary' },
        el('div', { class: 'sum-glow' }),
        still ? null : el('div', { class: 'sum-sweep', 'aria-hidden': 'true' }, el('i')),
        el('div', { class: 'sum-icon' }, pic(o.icon || '🎉')),
        el('h1', {}, o.title),
        o.sub ? el('p', { class: 'sum-sub' }, o.sub) : null,
        stars, tiles,
        o.skipped ? el('p', { class: 'sum-skip' }, '⏭ Đã bỏ qua ' + o.skipped + ' câu nói (không tính đúng)') : null,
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

  // ================= Bài học: 3 phần = 3 sao (Từ vựng · Ngữ pháp · Luyện tập) =================
  // Phần 1 – Từ vựng: từ mới (chọn bản dịch) → xáo từ (ghép cặp) → nghe → nói
  function vocabItems(les) {
    const W = lessonWords(les.no);
    const pool = uniqBy(W.concat(learnedWords()), (w) => w.id);
    const mix = shuffle(W);
    return [
      ...W.map((w) => make.newWord(w, pool)),
      make.study(W.slice(0, 5)), make.study(W.slice(5, 10)),
      make.match(mix.slice(0, 5), 'audio', 'en'),
      make.listenPick(mix[5], pool), make.listenMeaning(mix[6], pool), make.listenPick(mix[7], pool),
      make.dictation(mix[8]), make.dictation(mix[9]),
      ...shuffle(W).slice(0, 5).map((w) => make.speakWord(w, 'easy')),
    ];
  }
  // Phần 2 – Ngữ pháp: giới thiệu cấu trúc + 10 câu ghép (Việt → Anh và Anh → Việt xen kẽ)
  function grammarItems(les) {
    const W = shuffle(lessonWords(les.no));
    return [make.gIntro(grammarOf(les.grammarId))].concat(W.map((w, i) => Object.assign(make.build(w, i % 2 ? 'en2vi' : 'vi2en', W), { gid: les.grammarId })));
  }
  // Phần 3 – Luyện tập: đoạn văn của bài, hội thoại, nghe câu, nói câu, trả lời bằng giọng nói, viết câu
  function practiceItems(les) {
    const W = lessonWords(les.no);
    const rd = les.reading;
    const dlg = les.dialog.map((d) => ({ en: d[1], vi: d[2], who: d[0], wordIds: Gen.wordIdsIn(d[1], W) }));
    const own = rd.lines.map((l) => ({ en: l.en, vi: l.vi })).concat(dlg);
    const others = uniqBy(Gen.allLines().concat(own), (x) => x.en);
    // Nghe hội thoại: câu hỏi → chọn câu trả lời tiếng Anh; câu kể → chọn nghĩa
    const qas = shuffle(Gen.qaPairsOf(les.dialog, 'L' + les.no, W)).slice(0, 2);
    const pool = Gen.qaPairs(learnedWords());
    const statements = dlg.filter((x) => !/\?\s*$/.test(x.en));
    return [
      ...rd.questions.map((q) => make.question({ q: q.q, options: shuffle(q.options), answer: q.options[q.answer], wordIds: [] }, { title: 'Đọc hiểu · ' + rd.title })),
      ...qas.map((p) => make.listenQA(p, Gen.qaDistractors(p, pool))),
      ...shuffle(statements).slice(0, Math.max(1, 3 - qas.length)).map((x) => make.listenLine(x, others)),
      ...shuffle(W).slice(0, 2).map((w) => make.listenBuild(w, W)),
      make.talk(les.title, les.dialog, W),
      make.speakSentence(pick(W)),
      make.openSpeak(les.ask),
      Object.assign(make.gTranslate(grammarOf(les.grammarId), pick(W)), { title: 'Dịch sang tiếng Anh' }),
    ];
  }

  // Chạy một phần của bài; trả về null nếu thoát giữa chừng
  async function runPart(les, k) {
    if (k === 2 && !(await readScreen({ title: '📖 ' + les.reading.title, hint: 'Phần 3 · Luyện tập. Đọc đoạn văn, chạm vào câu để xem nghĩa, chạm vào từ để tra nghĩa.', lines: les.reading.lines, button: 'Trả lời câu hỏi' }))) return null;
    const items = k === 0 ? vocabItems(les) : k === 1 ? grammarItems(les) : practiceItems(les);
    const r = await runSession(items, {
      onAnswer: (ex, res, first) => { if (k === 1 && first && ex.gid) window.Core.today().grammar++; },
    });
    if (r.exited) return null;
    const again = partsOf(les)[k];
    completePart(les, k);
    const changes = again || k > 0 ? applyResults(r.results) : [];
    return { r, again, changes };
  }

  // Mở bài: học phần chưa xong đầu tiên (hoặc phần được chọn); xong phần nào có nút học tiếp phần sau
  async function lesson(les, part) {
    let k = part === undefined || part === null ? nextPart(les) : part;
    if (k < 0) k = await choosePart(les);
    if (k === null || k < 0) return;
    for (;;) {
      const res = await runPart(les, k);
      if (!res) { closeFlow(); return; }
      const { r } = res;
      const stars = starsOf(les);
      const nk = nextPart(les);
      const pct = r.answers ? Math.round((100 * r.correct) / r.answers) : 0;
      const v = await summary({ icon: ['📚', '📘', '🏆'][k], title: 'Xong phần ' + (k + 1) + ': ' + PART_NAMES[k] + '!',
        sub: 'Bài ' + les.no + ' · ' + les.title + (k === 0 && !res.again ? ' · 10 từ mới đã vào kho ôn tập' : ''),
        stars, confetti: stars === 3 || pct >= 80, changes: res.changes, skipped: r.skipped,
        stats: [['Câu đúng', r.correct, '/' + r.answers], ['Đúng liên tiếp', r.bestCombo], ['Số sao', stars, '/3']],
        btn: nk >= 0 ? 'Học tiếp phần ' + (nk + 1) + ': ' + PART_NAMES[nk] : 'Hoàn thành', alt: nk >= 0 ? 'Để sau' : null });
      if (nk >= 0 && v === 'ok') { k = nk; continue; }
      closeFlow();
      return;
    }
  }
  // Bài đã đủ 3 sao: chọn phần muốn ôn lại
  function choosePart(les) {
    return new Promise((resolve) => {
      let picked = null;
      const sh = window.UI.sheet('Bài ' + les.no + ' · ' + les.title, el('div', { class: 'part-list' },
        el('p', { class: 'muted' }, 'Chọn phần muốn học lại. Trả lời đúng sẽ giúp từ lên mức ghi nhớ.'),
        PART_NAMES.map((name, i) => el('button', { class: 'part-row' + (partsOf(les)[i] ? ' done' : ''), onclick: () => { picked = i; sh.close(); } },
          el('span', { class: 'part-star', html: STAR }), el('div', {}, el('b', {}, 'Phần ' + (i + 1) + ': ' + name), el('small', {}, PART_DESC[i])), el('span', { class: 'chev' }, '›')))),
      { onClose: () => setTimeout(() => resolve(picked), 0) });
    });
  }
  const PART_DESC = ['Từ mới, xáo từ, nghe, nói', 'Cấu trúc ngữ pháp + 10 câu ghép Anh ↔ Việt', 'Đọc đoạn văn, hội thoại, nghe và nói câu'];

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
        { // Khó: chỉ gồm các đoạn văn mạch lạc có ô tiếng Việt (làm xong đoạn văn là kết thúc, không có từ lẻ)
          const pc = Gen.passageCloze(W, 6);
          const list = pc.passages.map((p) => Object.assign(make.cloze(p.items), { title: 'Điền từ · ' + p.title }));
          return list.length ? list : Gen.cloze(withEx, 6).slice(0, 2).map((items) => Object.assign(make.cloze(items), { title: 'Điền từ vào đoạn văn' }));
        }
      case 'listen': {
        if (L === 'easy') return groups(W, 5).map((g) => (g.length >= 3 ? make.match(g, 'audio', 'en') : g.map((w) => make.listenPick(w, pool)))).flat();
        if (L === 'mid') return W.map((w) => make.listenPick(w, pool));
        // Khó: máy đọc một câu hỏi tiếng Anh, chọn câu trả lời tiếng Anh phù hợp (không có từ lẻ)
        const all = Gen.qaPairs(W);
        const n = Math.max(6, Math.ceil(W.length / 2));
        const chosen = shuffle(all).sort((a, b) => b.wordIds.length - a.wordIds.length).slice(0, n);
        const items = chosen.map((p) => make.listenQA(p, Gen.qaDistractors(p, all)));
        if (items.length >= 3) return shuffle(items);
        // Mới học ít bài, chưa đủ câu hỏi: nghe câu và chọn nghĩa
        return Gen.listenSegments(W, n).map((x) => make.listenLine(x, Gen.allLines()));
      }
      case 'speak':
        if (L === 'easy') return W.map((w) => make.speakWord(w, 'easy'));
        if (L === 'mid') return W.map((w) => make.speakWord(w, 'mid'));
        { // Khó: hội thoại nhập vai, máy hỏi – bạn đáp; dài ngắn theo cấp độ
          const t = Gen.talkFor(W);
          return t ? [make.talk(t.title, t.lines, learnedWords())] : withEx.slice(0, 10).map(make.speakSentence);
        }
      case 'mix': {
        if (L === 'easy') return W.flatMap((w) => [make.choiceEnVi(w, pool), make.speakWord(w, 'easy')]).concat(W.map((w) => make.listenMeaning(w, pool)));
        if (L === 'mid') return W.flatMap((w) => [make.typeWord(w), make.speakWord(w, 'mid')]).concat(W.map((w) => make.listenMeaning(w, pool)));
        const pc = Gen.passageCloze(W, 5);
        const cloze = pc.passages.slice(0, 1).map((p) => Object.assign(make.cloze(p.items), { title: 'Điền từ · ' + p.title }));
        const ask = Gen.askFor(W);
        // Phần nghe: một đoạn văn mạch lạc khác (nếu có) và câu hỏi của đoạn đó
        const les = Gen.readingsFor(W, 2).slice(-1)[0];
        const listen = les ? (() => {
          const text = les.reading.lines.map((l) => l.en).join(' ');
          return les.reading.questions.map((q) => make.question({ q: q.q, options: shuffle(q.options), answer: q.options[q.answer] }, { title: 'Nghe đoạn văn rồi trả lời', audio: text, autoplay: false }));
        })() : [];
        return cloze
          .concat(ask ? [make.openSpeak(ask)] : [])
          .concat(listen);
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
      if (t === 'reading') {
        Gen.readingsFor(W, 2).forEach((les) => items.push(...les.reading.questions.map((q) => make.question({ q: q.q, options: shuffle(q.options), answer: q.options[q.answer] },
          { title: 'Đọc hiểu · ' + les.reading.title, passage: les.reading.lines.map((l) => l.en) }))));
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
    const low = token.toLowerCase();
    const G = C.gloss || {};
    if (G[low]) return G[low];
    const t = low.replace(/'s$/, '');
    if (GLOSS.has(t)) return GLOSS.get(t);
    if (G[t]) return G[t];
    for (const [en, vi] of GLOSS) if (!en.includes(' ') && Gen.forms(en).includes(t)) return vi;
    for (const en of Object.keys(G)) if (Gen.forms(en).includes(t)) return G[en];
    if (C.names.includes(t)) return 'tên riêng';
    return null;
  }
  function lineNode(text, vi, opts) {
    const viEl = el('div', { class: 'line-vi', hidden: true }, vi);
    const toks = text.split(/([A-Za-z']+)/).map((p) => (/^[A-Za-z']+$/.test(p)
      ? el('span', { class: 'tok', onclick: (e) => { e.stopPropagation(); const g = glossOf(p); toast(g ? p + ' = ' + g : p, '📖'); Voice.speak(p); } }, p) : p));
    return el('div', { class: 'line' + (opts && opts.who ? ' who-' + opts.who : ''), onclick: () => { viEl.hidden = !viEl.hidden; } },
      opts && opts.who ? el('span', { class: 'who' }, opts.who) : null, el('p', {}, toks), viEl);
  }
  // Đoạn văn liền mạch: chạm vào câu để xem nghĩa câu đó, chạm vào từ để tra nghĩa
  function paragraphNode(lines) {
    const vi = el('div', { class: 'para-vi' }, el('span', { class: 'muted' }, 'Chạm vào một câu để xem nghĩa tiếng Việt.'));
    let all = false;
    const sents = lines.map((l, i) => {
      const toks = l.en.split(/([A-Za-z']+)/).map((p) => (/^[A-Za-z']+$/.test(p)
        ? el('span', { class: 'tok', onclick: (e) => { e.stopPropagation(); const g = glossOf(p); toast(g ? p + ' = ' + g : p, '📖'); Voice.speak(p); } }, p) : p));
      return el('span', { class: 'sent', onclick: () => {
        sents.forEach((x, j) => x.classList.toggle('on', j === i));
        all = false;
        vi.replaceChildren(el('b', {}, l.en), el('span', {}, l.vi), sayBtn(l.en, 'mini'));
        Voice.speak(l.en);
      } }, toks, ' ');
    });
    const toggle = el('button', { class: 'chip-btn', onclick: () => {
      all = !all;
      sents.forEach((x) => x.classList.remove('on'));
      vi.replaceChildren(all ? el('span', { class: 'para-all' }, lines.map((l) => l.vi).join(' ')) : el('span', { class: 'muted' }, 'Chạm vào một câu để xem nghĩa tiếng Việt.'));
      toggle.lastChild.textContent = all ? 'Ẩn bản dịch' : 'Dịch cả đoạn';
    } }, el('span', {}, '🇻🇳 '), el('span', {}, 'Dịch cả đoạn'));
    return el('div', { class: 'para-wrap' }, el('div', { class: 'para' }, sents), el('div', { class: 'para-tools' }, toggle), vi);
  }
  function readScreen(o) {
    return new Promise((resolve) => {
      const unBack = Native.onBack(() => done(false));
      const done = (v) => { unBack(); resolve(v); };
      const dialog = o.lines.some((l) => l.who);
      const node = el('div', { class: 'reader' },
        el('header', { class: 'ex-top' }, el('button', { class: 'icon-btn', onclick: () => done(false), 'aria-label': 'Đóng' }, el('span', { html: ICON.close })),
          el('div', { class: 'reader-title' }, o.title), o.right || el('span')),
        el('div', { class: 'reader-hint' }, o.hint),
        dialog ? el('div', { class: 'reader-lines' }, o.lines.map((l, i) => { const n = lineNode(l.en, l.vi, l); n.style.setProperty('--i', i); return n; })) : paragraphNode(o.lines),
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

  // ================= Bài đọc hôm nay: đoạn văn mạch lạc chứa nhiều từ cần ôn nhất =================
  async function reading() {
    const W = Gen.lowWords(20);
    const les = Gen.readingsFor(W, 1)[0];
    if (!les) { toast('Học xong phần Từ vựng của bài đầu tiên để mở bài đọc', '📖'); return; }
    const rd = les.reading;
    if (!(await readScreen({ title: '📖 ' + rd.title, hint: 'Bài đọc hôm nay (bài ' + les.no + '). Chạm vào câu để xem nghĩa, chạm vào từ để tra nghĩa và nghe phát âm.', lines: rd.lines }))) { closeFlow(); return; }
    const text = rd.lines.map((l) => l.en).join(' ');
    const inText = Gen.wordIdsIn(text, learnedWords()).map(getWord);
    const copy = shuffle(inText).sort((a, b) => levelOf(a.id) - levelOf(b.id)).slice(0, 3);
    const items = rd.questions.map((q) => make.question({ q: q.q, options: shuffle(q.options), answer: q.options[q.answer] }, { title: 'Đọc hiểu', passage: rd.lines.map((l) => l.en) }))
      .concat(copy.map((w) => Object.assign(make.typeWord(w), { title: 'Viết từ trong bài đọc' })));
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
    const copy = ids.map((id) => Object.assign(make.typeWord(getWord(id)), { title: 'Bước 3/4 · Viết từ trong truyện', tag: 'copy' }));
    const items = copy
      .concat(s.questions.map((q, i) => make.question({ q: q.q, options: shuffle(q.options), answer: q.options[q.answer] }, { title: 'Bước 4/4 · Phá án · Câu ' + (i + 1) })));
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

  window.Flow = { runSession, applyResults, summary, lesson, review, grammar, workout, reading, story, storyStars, MODE_NAMES, LEVEL_NAMES, session };
})();
