/*
 * CÁC LUỒNG HỌC: bài học (3 phần), ôn từ vựng theo kỹ năng & độ khó, ôn ngữ pháp,
 * bài đọc, truyện trinh thám, màn kết quả. (Bài tập tự chọn bằng AI nằm ở ai.js.)
 */
(function () {
  'use strict';
  const { C, S, el, pic, shuffle, pick, save, fold, getWord, findWord, findForm, lessonWords, levelOf, LEVELS, introduceLesson, completeLesson,
    countAnswer, creditSkill, skillsOf, SKILLS, CAP, nextLevel, today, pickReview, learnedWords, learnedGrammar, learnedLessons, grammarOf, lessonState, starsOf,
    PART_NAMES, partsOf, nextPart, completePart, Sfx, buzz, Fx, Voice, Native, markActive, CONTRACTIONS, fullText } = window.Core;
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
      const yes = await confirm(opts.exitText || 'Thoát bây giờ? Những câu đã làm vẫn được lưu.', 'Thoát', 'Học tiếp');
      if (yes) exitRes({ exit: true });
    };
    const unBack = Native.onBack(onExit);
    const queue = items.filter(Boolean).map((ex) => ({ ex, attempt: 0 }));
    const results = new Map();
    const credits = []; // { id, skill, diff, ok }: lần làm đầu của câu có gắn kỹ năng (dùng để lên cấp từ)
    const gstat = {}; // gid → { ok, total, diff }: câu ôn ngữ pháp, lần làm đầu
    let done = 0, gem = 0, correct = 0, answers = 0, combo = 0, bestCombo = 0, skipped = 0;
    session.active = true;
    let instant = false;
    try {
      while (queue.length) {
        const it = queue.shift();
        it.attempt++;
        const total = done + queue.length + 1;
        const res = await window.Ex.render(it.ex, { progress: done / total, gem, combo, onExit, exit: exitP, retry: it.attempt > 1, instant });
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
        // Hội thoại của sao 3: chỉ hỏi lại những câu chưa đạt, cũng ở cuối phiên
        if (it.attempt === 1 && res.again) queue.push(...res.again.map((ex) => ({ ex, attempt: 1 })));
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
        el('div', { class: 'sum-icon' }, o.icon && o.icon.nodeType ? o.icon : pic(o.icon || '🎉')), // icon: biểu tượng, hoặc hình vẽ riêng (rương thưởng)
        el('h1', {}, o.title),
        o.sub ? el('p', { class: 'sum-sub' }, o.sub) : null,
        stars, o.stats && o.stats.length ? tiles : null,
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

  // ================= Bài học: 3 phần = 3 sao (Từ vựng · Ngữ pháp · Thực hành) =================
  // Thứ tự các câu trong mỗi sao là cố định. Câu làm sai được làm lại ở cuối (runSession), trừ các bài cột 5–5.
  // Sao 1 – Từ vựng: 10 từ chia 2 đợt, mỗi đợt 5 từ: hình + 2 nghĩa → cột 5–5 → nghe, chọn 1 trong 4 từ.
  // Sau đó xáo cả 10 từ: 5 từ để nghe rồi nói theo, 5 từ còn lại để nghe rồi viết lên gạch
  function vocabItems(les) {
    const W = lessonWords(les.no), mix = shuffle(W);
    const round = (five, met) => [
      ...five.map((w) => make.newWord(w, W)), // nghĩa sai: ngẫu nhiên trong 9 từ còn lại của bài
      make.study(five),
      ...shuffle(five).map((w) => make.listenPick(w, met)), // từ sai: chỉ những từ đã gặp trong bài
    ];
    return [
      ...round(W.slice(0, 5), W.slice(0, 5)),
      ...round(W.slice(5), W),
      ...mix.slice(0, 5).map((w) => make.speakWord(w, 'easy')),
      ...mix.slice(5).map((w) => make.dictation(w)),
    ];
  }
  // 2 câu để tự gõ: ngẫu nhiên trong 4 câu ngắn nhất
  const twoToWrite = (list) => shuffle(shuffle(list).sort((a, b) => a.en.length - b.en.length).slice(0, 4)).slice(0, 2);
  // Sao 2 và sao 3: bài càng về sau càng nhiều câu viết tắt (I'm, it's, isn't…), xem Gen.shortShare
  // Sao 2 – Ngữ pháp: một cấu trúc, câu có từ đơn giản trước. Thẻ giới thiệu → 5 câu điền từ → 5 câu xếp từ → 2 câu tự viết
  function grammarItems(les) {
    const g = grammarOf(les.grammarId);
    const all = Gen.drills(g, les).easy; // đã xếp từ dễ tới khó
    const S = les.review || partsOf(les)[1] ? shuffle(all) : all; // học lại hoặc bài ôn (C1, C2): xáo để không lặp y như lần trước
    const fill = S.slice(0, 5), fresh = S.slice(5, 10);
    const seen = shuffle(fill), k = 5 - fresh.length; // thiếu câu mới thì xếp lại k câu vừa điền
    const next = Gen.shortSome([...seen.slice(0, k), ...fresh, ...twoToWrite(seen.slice(k).concat(fresh))], les.no, Gen.short); // 2 câu tự viết: câu mới gặp một lần
    return [
      make.gIntro(g, les.review),
      ...Gen.shortSome(fill, les.no, Gen.shortAround).map((x) => make.gFillVi(g, x)),
      ...next.slice(0, 5).map((x) => make.gBuild(g, x)),
      ...next.slice(5).map((x) => make.gType(g, x)),
    ];
  }
  // Sao 3 – Thực hành: đưa từ của bài vào cấu trúc của bài. Cột nghe 5–5 → 5 câu xếp từ → hội thoại ngắn (nói 2 câu) → 2 câu tự viết
  function practiceItems(les) {
    const g = grammarOf(les.grammarId), W = lessonWords(les.no), D = Gen.drills(g, les);
    const write = twoToWrite(D.mix);
    // Trong 7 câu có ít nhất: bài 10 một câu viết tắt được, bài 15 hai câu, bài 20 ba câu, bài 25 bốn câu
    const rest = shuffle(D.mix.filter((x) => !write.includes(x)));
    const need = Math.max(0, Math.round(4 * Gen.shortShare(les.no)) - write.filter(Gen.hasShort).length);
    const first = rest.filter(Gen.hasShort).slice(0, need);
    const build = shuffle(first.concat(rest.filter((x) => !first.includes(x))).slice(0, 5));
    const sents = Gen.shortSome(build.concat(write), les.no, Gen.short);
    // Cột nghe: ưu tiên những từ sẽ gặp trong các câu ngay sau đó
    const soon = new Set(sents.flatMap((x) => x.wordIds));
    const five = shuffle(W).sort((a, b) => soon.has(b.id) - soon.has(a.id)).slice(0, 5);
    return [
      make.match(five, 'audio', 'en'),
      ...sents.slice(0, 5).map((x) => make.gBuild(g, x)),
      Object.assign(make.talk(les.title, Gen.shortSome(D.talk, les.no, Gen.shortLine), W), { redo: true }),
      ...sents.slice(5).map((x) => make.gType(g, x)),
    ];
  }
  const lessonItems = (les, k) => [vocabItems, grammarItems, practiceItems][k](les);

  // Chạy một phần của bài; trả về null nếu thoát giữa chừng
  async function runPart(les, k) {
    Voice.lesson = les; // để máy nghe nhận đúng từ của bài đang học (xem Voice.vocab)
    let r;
    try { r = await runSession(lessonItems(les, k), { onAnswer: (ex, res, first) => { if (first && ex.gid) today().grammar++; } }); } finally { Voice.lesson = null; }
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
  const PART_DESC = ['Mỗi đợt 5 từ: xem hình, ghép cột, nghe. Sau đó nói và nghe viết', 'Một cấu trúc: điền từ, xếp câu, tự viết câu', 'Ghép cột nghe, xếp câu, hội thoại ngắn, tự viết câu'];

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
  // Khó: tự gõ câu tiếng Anh · Tổng hợp: trộn ngẫu nhiên 3 dạng. Học càng nhiều bài, câu viết tắt càng nhiều (Gen.shortShare)
  function grammarSet(g, n, diff, pool) {
    const ss = Gen.grammarSentences(g);
    // Câu có từ "chốt" của cấu trúc (am/is/are, in/on/at…) lên trước
    const order = shuffle(ss.filter((x) => x.focus)).concat(shuffle(ss.filter((x) => !x.focus)));
    const out = [], share = Gen.shortShare(learnedLessons().length);
    for (let i = 0; out.length < n && i < order.length * 2; i++) {
      const x = order[i % order.length], abbr = Math.random() < share;
      const d = diff === 'mix' ? 1 + (Math.random() * 3 | 0) : DIFF[diff] || 1;
      const y = d === 1 || !abbr ? x : Gen.short(x);
      const ex = d === 1 ? make.gFillVi(g, x, pool, abbr) : d === 2 ? make.gBuild(g, y) : make.gType(g, y);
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
    const G = C.gloss || {};
    const short = CONTRACTIONS[low] && fullText(token); // they're = they are
    if (caseGloss) {
      // Tên nhân vật viết hoa (Bell, Grey…) là tên riêng, dù trùng với một từ thường
      if (caseGloss.names.has(token.replace(/^'+|'s?$/g, ''))) return 'tên riêng';
      const own = short ? caseGloss.map[low] : lookIn(caseGloss.map, low);
      if (own) return own;
    }
    if (G[low]) return G[low];
    if (short) return short;
    const t = low.replace(/'s$/, '');
    if (C.names.includes(t) && /^'*[A-Z]/.test(token)) return 'tên riêng'; // Lucky (tên con chó) khác với lucky (may mắn)
    const w = findWord(t);
    if (w) return w.vi;
    if (G[t]) return G[t];
    const f = findForm(t);
    if (f) return f.vi;
    const b = C.baseForms(t).find(([x]) => G[x]);
    if (b) return G[b[0]];
    return C.names.includes(t) ? 'tên riêng' : null;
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

  window.Flow = { runSession, applyResults, summary, lesson, lessonItems, review, grammar, grammarSet, reading, readScreen, paragraphNode, lineNode, wordNodes, glossOf, useGloss, MODE_NAMES, LEVEL_NAMES, session };
})();
