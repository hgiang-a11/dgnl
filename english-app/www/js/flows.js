/*
 * CÁC LUỒNG HỌC: bài học (3 phần), ôn từ vựng theo kỹ năng & độ khó, ôn ngữ pháp,
 * bài đọc, truyện trinh thám, màn kết quả. (Bài tập tự chọn bằng AI nằm ở ai.js.)
 */
(function () {
  'use strict';
  const { C, S, el, pic, shuffle, pick, uniqBy, save, fold, getWord, INDEX, lessonWords, levelOf, LEVELS, introduceLesson, completeLesson,
    countAnswer, creditSkill, skillsOf, SKILLS, CAP, nextLevel, today, pickReview, learnedWords, learnedGrammar, learnedLessons, grammarOf, lessonState, starsOf,
    PART_NAMES, partsOf, nextPart, completePart, Sfx, buzz, Fx, Voice, Native, markActive } = window.Core;
  const { make, sayBtn, emojiCard, ICON } = window.Ex;
  const { toast, confirm, openFlow, closeFlow, countUp } = window.UI;
  const Gen = window.Gen;

  const session = { active: false };
  const MODE_NAMES = { auto: 'Tổng hợp', meaning: 'Từ và nghĩa', listen: 'Nghe', speak: 'Nói', mix: 'Tổng hợp' };
  const LEVEL_NAMES = { easy: 'Dễ', mid: 'Trung bình', hard: 'Khó', mix: 'Tổng hợp' };
  const DIFF = { easy: 1, mid: 2, hard: 3 };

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
    const credits = []; // { id, skill, diff, ok }: lần làm đầu của câu có gắn kỹ năng (dùng để lên cấp từ)
    const gstat = {}; // gid → { ok, total, diff }: câu ôn ngữ pháp, lần làm đầu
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
        if (res.exit) return { exited: true, answers, correct, results, credits, gstat, bestCombo, skipped };
        // Vừa bấm "Không nghe được" / "Nghe được rồi": vẽ lại câu này ngay tại chỗ, không có hiệu ứng chuyển cảnh
        if (res.redo) { it.attempt--; queue.unshift(it); instant = true; continue; }
        if (res.info) { done++; continue; }
        if (res.skip) { skipped++; done++; continue; } // câu nói bỏ qua: không tính đúng, không tính sai
        answers++;
        countAnswer(res.ok);
        if (res.ok) { correct++; gem++; combo++; bestCombo = Math.max(bestCombo, combo); } else combo = 0;
        if (it.attempt === 1) {
          (res.words || []).forEach((w) => results.set(w.id, (results.has(w.id) ? results.get(w.id) : true) && w.ok));
          // Bài nghe đang tắt tiếng ("Không nghe được") thì không tính kỹ năng Nghe
          const ex = it.ex;
          if (ex.skill && ex.diff && !(ex.skill === 'l' && window.Ex.isMuted())) (res.words || []).forEach((w) => credits.push({ id: w.id, skill: ex.skill, diff: ex.diff, ok: w.ok }));
          if (ex.gid && ex.gdiff) {
            const g = gstat[ex.gid] || (gstat[ex.gid] = { ok: 0, total: 0, diff: 0 });
            g.total++;
            if (res.ok) g.ok++;
            g.diff = Math.max(g.diff, ex.gdiff);
          }
        }
        if (opts.onAnswer) opts.onAnswer(it.ex, res, it.attempt === 1);
        if (!res.ok && it.attempt === 1 && opts.retry !== false && !res.noRetry) queue.push(it);
        else done++;
      }
    } finally {
      session.active = false;
      unBack();
      save();
    }
    return { exited: false, answers, correct, results, credits, gstat, bestCombo, skipped };
  }

  // Ghi kết quả phiên vào cấp của từ (r = kết quả runSession). Từ lên cấp khi đủ 3 kỹ năng trong một vòng (xem core.js).
  // Trả về các từ đã đổi cấp: [{ id, before, after }]
  function applyResults(r) {
    const changes = new Map();
    ((r && r.credits) || []).forEach((c) => {
      if (!getWord(c.id) || !S.words[c.id]) return; // chỉ từ đã có trong kho ôn tập
      const x = creditSkill(c.id, c.skill, c.diff, c.ok);
      if (!x) return;
      const prev = changes.get(c.id);
      changes.set(c.id, { id: c.id, before: prev ? prev.before : x.before, after: x.after });
    });
    let n = 0;
    ((r && r.results) || new Map()).forEach((ok, id) => { if (S.words[id]) n++; });
    if (n) today().reviewed += n;
    save();
    return [...changes.values()].filter((c) => c.after !== c.before);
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
      const changes = (o.changes || []).filter((c) => c.after > c.before).slice(0, 12)
        .map((c) => ({ label: getWord(c.id).en, level: c.after })).concat(o.ups || []);
      const node = el('div', { class: 'summary' },
        el('div', { class: 'sum-glow' }),
        still ? null : el('div', { class: 'sum-sweep', 'aria-hidden': 'true' }, el('i')),
        el('div', { class: 'sum-icon' }, pic(o.icon || '🎉')),
        el('h1', {}, o.title),
        o.sub ? el('p', { class: 'sum-sub' }, o.sub) : null,
        stars, tiles,
        o.skipped ? el('p', { class: 'sum-skip' }, '⏭ Đã bỏ qua ' + o.skipped + ' câu nói (không tính đúng)') : null,
        changes.length ? el('div', { class: 'sum-ups' }, el('div', { class: 'sum-ups-t' }, o.upsTitle || '⬆️ Từ lên cấp'),
          el('div', { class: 'chips' }, changes.map((c) => el('span', { class: 'lvl-chip', style: { '--c': LEVELS[c.level].color } }, c.label + ' · ' + LEVELS[c.level].name)))) : null,
        o.note ? el('p', { class: 'sum-note' }, o.note) : null,
        o.extra || null,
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
    const changes = again || k > 0 ? applyResults(r) : [];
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

  // ================= Ôn từ vựng theo kỹ năng và độ khó =================
  // Từ và nghĩa: Dễ ghép 5 cặp Anh – Việt · Trung bình gõ từ tiếng Anh có gợi ý (Việt → Anh) · Khó gõ vào ô chữ
  // Nghe: Dễ nghe rồi ghép · Trung bình nghe rồi chọn từ · Khó nghe rồi viết lại
  // Nói: Dễ nghe rồi đọc theo · Trung bình tự đọc · Khó nhìn nghĩa tiếng Việt, tự nói từ tiếng Anh
  // Chia từ thành các nhóm đều nhau 3–5 từ (bài ghép cặp cần ít nhất 3 cặp)
  function matchGroups(arr) {
    if (arr.length < 3) return [];
    const k = Math.ceil(arr.length / 5);
    return Array.from({ length: k }, (_, i) => arr.slice(Math.round((i * arr.length) / k), Math.round(((i + 1) * arr.length) / k)));
  }
  function skillItems(skill, d, words, pool) {
    if (!words.length) return [];
    if (skill === 'm') {
      if (d === 1) return words.length >= 3 ? matchGroups(words).map((g) => make.match(g, 'text', 'vi')) : words.map((w) => make.choiceEnVi(w, pool));
      if (d === 2) return words.map((w) => make.suggest(w, 'vi2en', pool));
      return words.map((w) => make.typeWord(w));
    }
    if (skill === 'l') {
      if (d === 1) return words.length >= 3 ? matchGroups(words).map((g) => make.match(g, 'audio', 'en')) : words.map((w) => Object.assign(make.listenPick(w, pool), { diff: 1 }));
      if (d === 2) return words.map((w) => make.listenPick(w, pool));
      return words.map((w) => make.dictation(w));
    }
    if (d === 1) return words.map((w) => make.speakWord(w, 'easy'));
    if (d === 2) return words.map((w) => make.speakWord(w, 'mid'));
    return words.map((w) => make.speakMeaning(w));
  }
  const MODE_SKILL = { meaning: 'm', listen: 'l', speak: 's' };
  function buildReview(o, ids) {
    const W = ids.map(getWord);
    const pool = learnedWords();
    const d = DIFF[o.level] || 1;
    const skill = MODE_SKILL[o.mode];
    if (skill) return skillItems(skill, d, W, pool);
    // Tổng hợp: mỗi từ một dạng ngẫu nhiên, ưu tiên kỹ năng từ đó còn thiếu trong vòng hiện tại
    const by = { m: [], l: [], s: [] };
    W.forEach((w) => {
      const rd = skillsOf(w.id).rd;
      const need = SKILLS.filter((k) => rd[k] < d);
      by[pick(need.length ? need : SKILLS)].push(w);
    });
    return shuffle(SKILLS.flatMap((k) => skillItems(k, d, by[k], pool)));
  }

  async function review(o) {
    o = Object.assign({ mode: 'mix', level: 'easy', size: 10 }, o);
    const ids = pickReview(o.size, { skill: MODE_SKILL[o.mode], diff: DIFF[o.level] || 1 });
    if (!ids.length) { toast('Chưa có từ để ôn. Hãy học bài đầu tiên ở Trang chủ!', '📚'); return; }
    const r = await runSession(buildReview(o, ids));
    const changes = applyResults(r);
    if (r.exited) { closeFlow(); if (changes.length) toast(changes.length + ' từ đã lên cấp', '⬆️'); return; }
    markActive();
    const pct = r.answers ? Math.round((100 * r.correct) / r.answers) : 0;
    // Gợi ý khi không có từ nào lên cấp: đã chạm mốc của độ khó này, hoặc chưa đủ 3 kỹ năng
    const d = DIFF[o.level] || 1;
    const capped = d < 3 && ids.some((id) => levelOf(id) >= CAP[d]);
    const allTop = ids.every((id) => levelOf(id) >= 5);
    const missed = r.answers > r.correct ? ' Câu trả lời sai chưa được tính.' : '';
    const note = changes.length || allTop ? null : capped ? 'Mức ' + LEVEL_NAMES[o.level] + ' chỉ giúp từ lên tới ' + LEVELS[CAP[d]].name + '. Chọn mức khó hơn để từ lên cấp tiếp.'
      : 'Từ chỉ lên cấp khi đã luyện đủ 3 kỹ năng: Từ và nghĩa, Nghe và Nói. Chạm vào một từ trong Từ điển để xem từ đó còn thiếu kỹ năng nào.' + missed;
    await summary({ icon: '💪', title: 'Ôn tập xong!', sub: MODE_NAMES[o.mode] + ' · ' + LEVEL_NAMES[o.level] + ' · ' + r.results.size + ' từ',
      stats: [['Từ đã ôn', r.results.size], ['Lên cấp', changes.length], ['Chính xác', pct, '%']], changes, confetti: pct >= 80, note });
    closeFlow();
  }

  // ================= Ôn ngữ pháp: 1–2 cấu trúc, Dễ / Trung bình / Khó / Tổng hợp =================
  // Dễ: câu tiếng Việt + câu tiếng Anh có chỗ trống, chọn 1 trong 4 từ · Trung bình: xếp các mảnh từ thành câu
  // Khó: tự gõ câu tiếng Anh · Tổng hợp: trộn ngẫu nhiên 3 dạng
  function grammarSet(g, n, diff, pool) {
    const ss = Gen.grammarSentences(g);
    // Câu có từ "chốt" của cấu trúc (am/is/are, in/on/at…) lên trước
    const order = shuffle(ss.filter((x) => x.focus)).concat(shuffle(ss.filter((x) => !x.focus)));
    const out = [];
    for (let i = 0; out.length < n && i < order.length * 2; i++) {
      const x = order[i % order.length];
      const d = diff === 'mix' ? 1 + (Math.random() * 3 | 0) : DIFF[diff] || 1;
      const ex = d === 1 ? make.gFillVi(g, x, pool) : d === 2 ? make.gBuild(g, x) : make.gType(g, x);
      if (ex) out.push(ex);
    }
    return out;
  }
  // o: { gids: [id…], diff: 'easy' | 'mid' | 'hard' | 'mix', count }
  async function grammar(o) {
    o = Object.assign({ diff: 'easy', count: 10 }, o);
    const gs = (o.gids || []).map(grammarOf).filter((g) => g && S.gram[g.id]);
    if (!gs.length) { toast('Học phần Ngữ pháp của một bài để mở ôn ngữ pháp', '📘'); return; }
    const pool = learnedWords();
    const per = Math.floor(o.count / gs.length);
    const items = gs.flatMap((g, i) => grammarSet(g, i === gs.length - 1 ? o.count - per * (gs.length - 1) : per, o.diff, pool));
    if (!items.length) { toast('Chưa đủ câu để ôn cấu trúc này', '📘'); return; }
    const r = await runSession(items, { onAnswer: (ex, res, first) => { if (first && ex.gid) today().grammar++; } });
    if (r.exited) { closeFlow(); return; }
    // Đúng hết các câu của một cấu trúc ngay lần đầu → lên cấp (cùng quy tắc với từ: Dễ tối đa Đã ôn, Trung bình tối đa Đã thuộc)
    const ups = [];
    let capped = 0;
    gs.forEach((g) => {
      const s = r.gstat[g.id], st = S.gram[g.id];
      if (!s) return;
      st.ok = (st.ok || 0) + s.ok;
      st.total = (st.total || 0) + s.total;
      if (s.total && s.ok === s.total) {
        const before = st.level || 1;
        st.level = nextLevel(before, s.diff);
        if (st.level > before) ups.push({ label: g.title, level: st.level });
        else if (before < 5) capped = CAP[s.diff];
      }
    });
    markActive();
    save();
    const pct = r.answers ? Math.round((100 * r.correct) / r.answers) : 0;
    await summary({ icon: '📘', title: 'Ôn ngữ pháp xong!', sub: gs.map((g) => g.title).join(' · ') + ' · ' + LEVEL_NAMES[o.diff],
      stats: [['Câu đã làm', r.answers], ['Chính xác', pct, '%'], ['Lên cấp', ups.length]], confetti: pct >= 80,
      ups, upsTitle: '⬆️ Cấu trúc lên cấp',
      note: ups.length ? null : capped ? 'Đúng hết rồi! Mức này chỉ giúp cấu trúc lên tới ' + LEVELS[capped].name + '. Chọn mức khó hơn để lên cấp tiếp.'
        : 'Cấu trúc lên cấp khi làm đúng tất cả các câu của cấu trúc đó ngay lần đầu.' });
    closeFlow();
  }

  // ================= Màn đọc (bài đọc, truyện) =================
  const GLOSS = (() => { const m = new Map(); INDEX.forEach((w) => m.set(w.en.toLowerCase(), w.vi)); return m; })();
  // Bảng nghĩa riêng của vụ án đang chơi (js/cases.js đặt khi mở vụ án, bỏ khi thoát): tra trước từ điển của khóa học
  let caseGloss = null; // { map: { từ: nghĩa }, names: Set tên riêng }
  function useGloss(map, names) { caseGloss = map ? { map, names: new Set(names || []) } : null; }
  // Các dạng gốc có thể có của một từ: walked → walk, making → make, stopped → stop, stories → story…
  function baseForms(t) {
    const out = [];
    const cut = (n, tail) => out.push(t.slice(0, t.length - n) + (tail || ''));
    if (/ies$/.test(t)) cut(3, 'y');
    if (/es$/.test(t)) cut(2);
    if (/s$/.test(t) && !/ss$/.test(t)) cut(1);
    if (/ied$/.test(t)) cut(3, 'y');
    if (/ed$/.test(t)) { cut(1); cut(2); if (/(.)\1ed$/.test(t)) cut(3); }
    if (/ing$/.test(t)) { cut(3); cut(3, 'e'); if (/(.)\1ing$/.test(t)) cut(4); }
    return out.filter((x) => x.length > 2);
  }
  function lookIn(map, low) {
    if (map[low]) return map[low];
    const t = low.replace(/'s?$/, '');
    if (map[t]) return map[t];
    const b = baseForms(t).find((x) => map[x]);
    return b ? map[b] : null;
  }
  function glossOf(token) {
    const low = token.toLowerCase().replace(/^'+/, '');
    if (caseGloss) {
      // Tên nhân vật viết hoa (Bell, Grey…) là tên riêng, dù trùng với một từ thường
      if (caseGloss.names.has(token.replace(/^'+|'s?$/g, ''))) return 'tên riêng';
      const own = lookIn(caseGloss.map, low);
      if (own) return own;
    }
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
  // Chữ tiếng Anh tách từng từ: chạm vào từ để xem nghĩa và nghe đọc
  const wordNodes = (text) => text.split(/([A-Za-z']+)/).map((p) => (/^[A-Za-z']+$/.test(p) && /[A-Za-z]/.test(p)
    ? el('span', { class: 'tok', onclick: (e) => { e.stopPropagation(); const g = glossOf(p); toast(g ? p + ' = ' + g : p, '📖'); Voice.speak(p); } }, p) : p));
  // translate (không bắt buộc): bài AI không kèm nghĩa, chạm vào câu mới tạo nghĩa (xem Ex.fillVi)
  function lineNode(text, vi, opts, translate) {
    const viEl = el('div', { class: 'line-vi', hidden: true }, vi);
    const toks = wordNodes(text);
    return el('div', { class: 'line' + (opts && opts.who ? ' who-' + opts.who : ''), onclick: () => {
      viEl.hidden = !viEl.hidden;
      if (!viEl.hidden && translate) window.Ex.fillVi(viEl, opts, translate);
    } }, opts && opts.who ? el('span', { class: 'who' }, opts.who) : null, el('p', {}, toks), viEl);
  }
  // Đoạn văn liền mạch: chạm vào câu để xem nghĩa câu đó, chạm vào từ để tra nghĩa
  function paragraphNode(lines, translate) {
    const vi = el('div', { class: 'para-vi' }, el('span', { class: 'muted' }, 'Chạm vào một câu để xem nghĩa tiếng Việt.'));
    let all = false;
    const sents = lines.map((l, i) => {
      const pick = (speak) => {
        sents.forEach((x, j) => x.classList.toggle('on', j === i));
        all = false;
        const viText = el('span', {}, l.vi);
        vi.replaceChildren(el('b', {}, l.en), viText, sayBtn(l.en, 'mini'));
        if (translate) window.Ex.fillVi(viText, l, translate);
        if (speak) Voice.speak(l.en);
      };
      // Bài AI (không có nút "Dịch cả đoạn"): chạm vào từ vẫn tra nghĩa từ, đồng thời mở nghĩa của câu chứa từ đó (không đọc cả câu)
      const toks = l.en.split(/([A-Za-z']+)/).map((p) => (/^[A-Za-z']+$/.test(p)
        ? el('span', { class: 'tok', onclick: (e) => { e.stopPropagation(); const g = glossOf(p); toast(g ? p + ' = ' + g : p, '📖'); Voice.speak(p); if (translate) pick(false); } }, p) : p));
      return el('span', { class: 'sent', onclick: () => pick(true) }, toks, ' ');
    });
    const toggle = el('button', { class: 'chip-btn', hidden: !!translate && !lines.every((l) => l.vi), onclick: () => { // không dịch hàng loạt
      all = !all;
      sents.forEach((x) => x.classList.remove('on'));
      vi.replaceChildren(all ? el('span', { class: 'para-all' }, lines.map((l) => l.vi).join(' ')) : el('span', { class: 'muted' }, 'Chạm vào một câu để xem nghĩa tiếng Việt.'));
      toggle.lastChild.textContent = all ? 'Ẩn bản dịch' : 'Dịch cả đoạn';
    } }, el('span', {}, '🇻🇳 '), el('span', {}, 'Dịch cả đoạn'));
    // Bài AI: ô nghĩa bám ở đáy khung đọc để chạm câu nào cũng thấy nghĩa ngay, không phải cuộn xuống
    return el('div', { class: 'para-wrap' + (translate ? ' live' : '') }, el('div', { class: 'para' }, sents), el('div', { class: 'para-tools', hidden: toggle.hidden }, toggle), vi);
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
        dialog ? el('div', { class: 'reader-lines' }, o.lines.map((l, i) => { const n = lineNode(l.en, l.vi, l, l.tr === false ? null : o.translate); n.style.setProperty('--i', i); return n; }))
          : paragraphNode(o.lines, o.translate),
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
    const changes = applyResults(r);
    if (r.exited) { closeFlow(); return; }
    markActive();
    await summary({ icon: '📖', title: 'Đọc xong rồi!', stats: [['Câu đúng', r.correct, '/' + r.answers], ['Lên cấp', changes.length]], changes, confetti: r.correct === r.answers });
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
    const changes = applyResults(r);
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

  window.Flow = { runSession, applyResults, summary, lesson, review, grammar, reading, story, storyStars, readScreen, listenScreen, paragraphNode, lineNode, wordNodes, glossOf, useGloss, MODE_NAMES, LEVEL_NAMES, session };
})();
