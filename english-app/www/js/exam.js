/*
 * BÀI TẬP KIỂM TRA (Ôn tập → Bài tập kiểm tra): 4 kỹ năng Nghe · Đọc · Nói · Viết, có đồng hồ đếm ngược.
 * - AI (Claude Haiku 5.5, gọi qua AI.ask trong ai.js) CHỈ viết chữ tiếng Anh. App làm mọi phần còn lại:
 *   chọn từ, xáo đáp án, tạo chỗ trống, chấm điểm, tính giờ, lưu kết quả.
 * - Từ dùng trong đề: các từ ở cấp Đã học → Thông thạo (cấp 2–5), không lấy Từ mới.
 *   Bài tổng hợp: mỗi cấp 5 từ = 20 từ, chia cho 4 phần. Bài một kỹ năng: mỗi cấp 2 từ = 8 từ.
 * - Bài tổng hợp gọi AI đúng 1 lần cho cả 4 phần. Phần nào AI viết sai (thiếu từ, đáp án trùng…) thì gọi lại
 *   RIÊNG phần đó đúng 1 lần; vẫn sai thì bỏ phần đó, báo cho người học và chấm các phần còn lại.
 * - Đồng hồ: một mốc hết giờ cho cả bài (so với giờ máy, không đếm từng giây), nằm ở góc phải trên mọi màn của bài,
 *   đúng chỗ nút "Không nghe được" của các bài ôn khác. Hết giờ: dừng đọc / dừng nghe, câu chưa làm tính sai,
 *   câu đang viết dở vẫn được chấm, chuyển ngay sang màn kết quả.
 * - Không đổi cấp của từ, không lưu đề. Chỉ lưu 20 kết quả gần nhất trên máy (localStorage 'hta-test-history').
 */
(function () {
  'use strict';
  const { el, pic, shuffle, getWord, poolIds, levelOf, LEVELS, Sfx, Voice, Native, markActive, fullText } = window.Core;
  const Ex = window.Ex;
  const { make, ICON } = Ex;
  const UI = window.UI;
  const { toast, sheet, page, closeFlow, segmented } = UI;
  const Flow = window.Flow;
  const Gen = window.Gen;
  const AI = window.AI;

  const SKILLS = ['l', 'r', 's', 'w']; // thứ tự làm bài tổng hợp: Nghe → Đọc → Nói → Viết
  const NAMES = { all: 'Bài tổng hợp', l: 'Nghe', r: 'Đọc', s: 'Nói', w: 'Viết' };
  const ICONS = { all: '📋', l: '🎧', r: '📖', s: '🎤', w: '📝' };
  const DESC = {
    l: 'Nghe 1 hội thoại (chỉ được nghe 1 lần), trả lời 3 câu hỏi',
    s: 'Đọc to 2 đoạn văn ngắn, máy chấm phát âm',
    r: 'Chọn từ đúng điền vào chỗ trống trong câu',
    w: 'Viết câu có từ đã học và một từ phụ cho sẵn',
  };
  const KEYS = { l: 'listen', r: 'read', s: 'speak', w: 'write' }; // tên từng phần trong JSON AI trả về
  const MINUTES = [5, 10, 15, 20, 30];
  const PER_LEVEL = { all: 5, one: 2 }; // số từ lấy ở mỗi cấp
  const MIN_WORDS = 8;
  const CAPS = { all: 8000, l: 5000, r: 3500, s: 2500, w: 3500 }; // mức trần token AI được viết ra
  const HIST = 'hta-test-history';
  const MAX_HIST = 20;

  // ================= Chọn từ (app chọn, không phải AI) =================
  // have: số từ đang có ở từng cấp 2–5 → số từ lấy ở từng cấp (mỗi cấp "per" từ).
  // Cấp nào thiếu thì mượn cấp kế bên (ưu tiên cấp cao hơn, rồi thấp hơn, rồi xa dần); tổng không đủ thì lấy hết số đang có.
  function planCounts(have, per) {
    const take = {};
    [2, 3, 4, 5].forEach((L) => { take[L] = Math.min(per, have[L] || 0); });
    [2, 3, 4, 5].forEach((L) => {
      let need = per - Math.min(per, have[L] || 0);
      for (let d = 1; d <= 3 && need > 0; d++) {
        [L + d, L - d].forEach((M) => {
          if (M < 2 || M > 5 || need <= 0) return;
          const k = Math.min((have[M] || 0) - take[M], need);
          if (k > 0) { take[M] += k; need -= k; }
        });
      }
    });
    return take;
  }
  // Các từ trong kho ôn tập theo cấp 2–5 (bỏ cấp 1 Từ mới)
  function levelGroups(ids) {
    const g = { 2: [], 3: [], 4: [], 5: [] };
    (ids || poolIds()).forEach((id) => { const L = levelOf(id); if (g[L]) g[L].push(id); });
    return g;
  }
  const countsOf = (g) => ({ 2: g[2].length, 3: g[3].length, 4: g[4].length, 5: g[5].length });
  const sumOf = (take) => take[2] + take[3] + take[4] + take[5];
  // Chọn ngẫu nhiên theo kế hoạch trên. ids xếp theo cấp (thấp → cao)
  function pickWords(per, groups) {
    const g = groups || levelGroups();
    const take = planCounts(countsOf(g), per);
    return { ids: [2, 3, 4, 5].flatMap((L) => shuffle(g[L].slice()).slice(0, take[L])), take };
  }
  // Bài tổng hợp: chia lần lượt từng từ (đã xếp theo cấp) cho 4 phần, nên phần nào cũng có đủ các cấp
  function splitSkills(ids) {
    const hands = [[], [], [], []];
    ids.forEach((id, i) => hands[i % 4].push(id));
    const h = shuffle(hands).map((x) => shuffle(x));
    return { l: h[0], r: h[1], s: h[2], w: h[3] };
  }
  // Dòng nhỏ trong hộp chọn: "20 từ: mỗi cấp 5 từ"
  function wordsLine(take, per) {
    const total = sumOf(take);
    if ([2, 3, 4, 5].every((L) => take[L] === per)) return total + ' từ: mỗi cấp ' + per + ' từ';
    return total + ' từ: ' + [2, 3, 4, 5].filter((L) => take[L]).map((L) => LEVELS[L].name + ' ' + take[L]).join(' · ');
  }

  // ================= Đề do AI viết (chỉ tiếng Anh) =================
  const EXAM_SYSTEM = 'You write English test material in the style of the TOEIC test for a Vietnamese learner. '
    + 'Match the requested CEFR level exactly in vocabulary, grammar and length. Write natural, correct English. '
    + 'Keep the content suitable for all ages. Write English only, no translations.';
  function examPrompt(parts, lv, W) {
    const c = AI.CEFR[lv];
    const many = parts.length > 1;
    const P = { // chỉ dựng lời nhắc cho các phần được yêu cầu (bài một kỹ năng chỉ có từ của phần đó)
      l: () => 'LISTEN part (like TOEIC Part 3). Target words: ' + AI.wordList(W.l) + '.\n'
        + 'Write one natural conversation between a man (M) and a woman (F), 8-10 lines, using every target word at least once. '
        + 'Then exactly 3 multiple-choice questions about the conversation. Each question has 4 options and "answer" is the index (0-3) of the only correct option. '
        + 'The questions must need careful listening (details, reasons, plans); wrong options must be clearly wrong. Do not use brackets.',
      r: () => 'READ part (like TOEIC Part 5). Target words: ' + AI.wordList(W.r) + '.\n'
        + 'Write exactly ' + W.r.length + ' separate sentences ("s"), one for each target word, in the same order. '
        + 'In each sentence wrap the target word in double square brackets, e.g. [[order]]; it becomes the blank. Bracket nothing else. '
        + 'Give 3 wrong options for the blank ("wrong"): the same part of speech with a wrong meaning, or a wrong form of the same word, like TOEIC Part 5. '
        + 'Exactly one option (the target word) can fit the blank; no wrong option may also be correct.',
      s: () => 'SPEAK part (read aloud). Target words: ' + AI.wordList(W.s) + '.\n'
        + 'Write exactly 2 short texts to read aloud (for example an announcement, a voicemail message or a short notice), each 30-45 words. '
        + 'Together they use every target word at least once. Do not use brackets.',
      w: () => 'WRITE part. Target words: ' + AI.wordList(W.w) + '.\n'
        + 'Write exactly ' + W.w.length + ' items, one for each target word, in the same order. Each item has: '
        + '"helper" = one common helper word the learner must also use (for example because, after, before, always, usually, when, but, so, if), a different one for each item and never a target word; '
        + '"scene" = one short English sentence describing a situation (at most 15 words); '
        + '"model" = one model sentence of 8-15 words for that scene, using the target word and the helper word.',
    };
    return 'Task: write ' + (many ? 'an English test with ' + parts.length + ' parts' : 'one part of an English test') + '. CEFR level ' + lv + ' (' + c.style + '). Contractions: ' + c.abbr + '.\n'
      + 'Topics: TOEIC-style work and daily-life situations (meetings, emails, appointments, orders, notices, business travel).\n'
      + 'Rules:\n- Use each target word exactly as given (same spelling and form: no plural, no tense change).\n'
      + (many ? '- Each part uses ONLY its own target words; never use a target word of another part.\n' : '')
      + '- All other words at or below level ' + lv + '.\n\n'
      + parts.map((k) => P[k]()).join('\n\n')
      + '\n\nReturn JSON with ' + parts.map((k) => '"' + KEYS[k] + '"').join(', ') + '.';
  }
  function schemaFor(parts) {
    const { obj, S_ } = AI;
    const S = {
      l: obj({
        title: S_,
        lines: { type: 'array', items: obj({ who: { type: 'string', enum: ['M', 'F'] }, en: S_ }) },
        questions: { type: 'array', items: obj({ q: S_, options: { type: 'array', items: S_ }, answer: { type: 'integer', enum: [0, 1, 2, 3] } }) },
      }),
      r: { type: 'array', items: obj({ s: S_, wrong: { type: 'array', items: S_ } }) },
      s: { type: 'array', items: S_ },
      w: { type: 'array', items: obj({ helper: S_, scene: S_, model: S_ }) },
    };
    const props = {};
    parts.forEach((k) => { props[KEYS[k]] = S[k]; });
    return obj(props);
  }

  // ---------- Kiểm tra đề AI trả về (sai thì ném lỗi để gọi lại riêng phần đó) ----------
  const str = (x) => typeof x === 'string' && x.trim().length > 0;
  const bad = (msg) => new AI.AIError('bad', msg);
  const MARK = /\[\[([^[\]]+)\]\]/g;
  const unmark = (t) => String(t).replace(MARK, '$1');
  // Câu có từ w không (dạng nào cũng được, theo Gen.forms; không phân biệt hoa thường)
  const has = (text, w) => !!(w && text && Gen.split(String(text), typeof w === 'string' ? { en: w } : w));
  const countWords = (t) => (String(t || '').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
  const missing = (W, ok) => W.filter((w) => !ok(w)).map((w) => w.en);

  // Nghe: dùng lại AI.clean (tiêu đề, dòng thoại, câu hỏi 4 đáp án khác nhau, chỉ số 0–3), rồi đòi đủ từ đích và 3 câu hỏi
  function checkListen(d, W) {
    const out = AI.clean('listen', d);
    if (out.lines.length < 4) throw bad('Hội thoại quá ngắn');
    const text = out.lines.map((l) => l.en).join('\n');
    const miss = missing(W, (w) => has(text, w));
    if (miss.length) throw bad('Hội thoại thiếu từ: ' + miss.join(', '));
    out.questions = out.questions.slice(0, 3);
    return out;
  }
  // Đọc: mỗi câu đúng 1 chỗ [[từ đích]], 3 đáp án sai, 4 đáp án khác nhau; mỗi từ đích có đúng 1 câu
  function checkRead(d, W) {
    if (!Array.isArray(d)) throw bad('Phần Đọc không đúng dạng');
    const found = new Map();
    d.forEach((x) => {
      if (!x || !str(x.s) || !Array.isArray(x.wrong)) return;
      const marks = [...x.s.matchAll(MARK)];
      if (marks.length !== 1) return;
      const m = marks[0];
      const p = m[1].match(/^\s*(.*?)([.,!?;:"]*)\s*$/);
      const answer = (p ? p[1] : m[1]).trim();
      if (!answer) return;
      const low = answer.toLowerCase();
      const w = W.find((y) => !found.has(y.id) && (y.en.toLowerCase() === low || Gen.forms(y.en.toLowerCase()).includes(low)));
      if (!w) return;
      const wrong = x.wrong.filter(str).map((o) => unmark(o).trim()).slice(0, 3);
      if (wrong.length < 3 || new Set([answer, ...wrong].map((o) => o.toLowerCase())).size !== 4) return;
      const before = x.s.slice(0, m.index);
      const after = ((p && p[2]) || '') + x.s.slice(m.index + m[0].length);
      found.set(w.id, { wordId: w.id, before, after, answer, wrong, sentence: (before + answer + after).replace(/\s+/g, ' ').trim() });
    });
    const miss = missing(W, (w) => found.has(w.id));
    if (miss.length) throw bad('Phần Đọc thiếu từ: ' + miss.join(', '));
    return W.map((w) => found.get(w.id));
  }
  // Nói: 2 đoạn văn (khoảng 30–45 từ), cùng nhau có đủ từ đích
  function checkSpeak(d, W) {
    const texts = (Array.isArray(d) ? d : []).filter(str).map((t) => unmark(t).replace(/\s+/g, ' ').trim());
    if (texts.length < 2) throw bad('Phần Nói thiếu đoạn văn');
    const two = texts.slice(0, 2);
    if (two.some((t) => countWords(t) < 12 || countWords(t) > 80)) throw bad('Đoạn văn phần Nói quá ngắn hoặc quá dài');
    const miss = missing(W, (w) => two.some((t) => has(t, w)));
    if (miss.length) throw bad('Phần Nói thiếu từ: ' + miss.join(', '));
    return two;
  }
  // Viết: mỗi từ đích một mục { từ phụ, tình huống, câu mẫu có cả 2 từ }
  function checkWrite(d, W) {
    const list = (Array.isArray(d) ? d : []).filter((x) => x && str(x.helper) && str(x.scene) && str(x.model))
      .map((x) => ({ helper: x.helper.trim().replace(/[.,!?;:"]+$/, ''), scene: unmark(x.scene).trim(), model: unmark(x.model).trim() }))
      .filter((x) => /^[A-Za-z][A-Za-z' -]{0,30}$/.test(x.helper) && x.helper.split(/\s+/).length <= 3 && has(x.model, x.helper));
    const taken = new Set();
    const out = [];
    W.forEach((w, i) => {
      const fits = (x, j) => !taken.has(j) && has(x.model, w) && x.helper.toLowerCase() !== w.en.toLowerCase();
      const j = list[i] && fits(list[i], i) ? i : list.findIndex(fits);
      if (j < 0) return;
      taken.add(j);
      out.push(Object.assign({ wordId: w.id }, list[j]));
    });
    if (out.length < W.length) throw bad('Phần Viết thiếu từ');
    return out;
  }
  const CHECK = { l: checkListen, r: checkRead, s: checkSpeak, w: checkWrite };

  // Tách đoạn văn thành câu để đọc từng câu (không tách ở Mr. / Dr. / 9 a.m. / 3.5);
  // câu quá ngắn (dưới 3 từ, vd "Hello!") gộp vào câu bên cạnh
  const DOT = '\u2024';
  function sentencesOf(text) {
    const t = String(text || '').replace(/\s+/g, ' ').trim()
      .replace(/\b(Mr|Mrs|Ms|Dr|St|Prof|Jr|Sr|vs|etc|Inc|Ltd|Co|Ave|Rd|Dept)\./g, '$1' + DOT)
      .replace(/\b([ap])\.m\./gi, '$1' + DOT + 'm' + DOT)
      .replace(/\b(e)\.g\./gi, '$1' + DOT + 'g' + DOT).replace(/\b(i)\.e\./gi, '$1' + DOT + 'e' + DOT)
      .replace(/(\d)\.(\d)/g, '$1' + DOT + '$2');
    const parts = (t.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || []).map((x) => x.trim()).filter(Boolean);
    const out = [];
    parts.forEach((x) => { if (out.length && countWords(x) < 3) out[out.length - 1] += ' ' + x; else out.push(x); });
    if (out.length > 1 && countWords(out[0]) < 3) out.splice(0, 2, out[0] + ' ' + out[1]);
    return out.map((x) => x.split(DOT).join('.'));
  }

  // Gọi AI soạn đề. Tổng hợp: 1 lần gọi cho cả 4 phần (chờ tối đa 90 giây). Phần lỗi: gọi lại riêng phần đó 1 lần.
  async function buildExam(type, level, words, signal) {
    const parts = type === 'all' ? SKILLS.slice() : [type];
    const W = {};
    parts.forEach((k) => { W[k] = (words[k] || []).map(getWord).filter(Boolean); });
    const info = { mode: 'exam', level, system: EXAM_SYSTEM };
    const first = await AI.ask(examPrompt(parts, level, W), schemaFor(parts), type === 'all' ? CAPS.all : CAPS[type], signal,
      Object.assign({ timeout: type === 'all' ? 90000 : undefined }, info));
    const data = {}, dropped = [];
    let lastErr = null;
    const fails = [];
    parts.forEach((k) => { try { data[k] = CHECK[k](first[KEYS[k]], W[k]); } catch (e) { fails.push(k); lastErr = e; } });
    await Promise.all(fails.map(async (k) => {
      try {
        const again = await AI.ask(examPrompt([k], level, W), schemaFor([k]), CAPS[k], signal, info);
        data[k] = CHECK[k](again[KEYS[k]], W[k]);
      } catch (e) {
        if (AI.explain(e) === null) throw e; // người học bấm Hủy
        lastErr = e;
        dropped.push(k);
      }
    }));
    const order = parts.filter((k) => data[k]);
    if (!order.length) {
      if (lastErr && !(lastErr instanceof AI.AIError && lastErr.code === 'bad')) throw lastErr;
      throw bad('AI chưa soạn được đề. Hãy thử lại.');
    }
    return { data, order, dropped: parts.filter((k) => dropped.includes(k)) };
  }
  // Đề đã kiểm tra → trạng thái một lần làm bài
  function makeExam(type, o, words, built) {
    const X = { type, level: o.level, min: o.min, words, data: built.data, order: built.order, dropped: built.dropped };
    X.sents = X.data.s ? X.data.s.flatMap(sentencesOf) : [];
    X.count = { l: X.data.l ? 1 + X.data.l.questions.length : 0, r: X.data.r ? X.data.r.length : 0, s: X.sents.length, w: X.data.w ? X.data.w.length : 0 };
    X.total = X.order.reduce((n, k) => n + X.count[k], 0);
    X.res = { l: [], r: [], s: [], w: [] };
    X.skipped = {};
    X.done = 0;
    return X;
  }

  // ================= Chấm điểm (app chấm, không phải AI) =================
  // Viết: dùng từ đã học (dạng nào cũng được) 40 · dùng từ phụ 25 · viết hoa đầu câu VÀ có dấu chấm câu ở cuối 20 · dài 5–25 từ 15
  function gradeWrite(text, w, helper) {
    const t = String(text || '').trim();
    const full = fullText(t, true); // từ viết tắt tính như viết đủ: "I'll" có will, "dont" có not
    const usedWord = has(t, w) || has(full, w);
    const usedHelper = has(t, helper) || has(full, fullText(helper));
    const form = /^[A-Z]/.test(t) && /[.!?]["')\]]*$/.test(t);
    const n = countWords(t);
    const len = n >= 5 && n <= 25;
    return { score: (usedWord ? 40 : 0) + (usedHelper ? 25 : 0) + (form ? 20 : 0) + (len ? 15 : 0), usedWord, usedHelper, form, len, n };
  }
  // Điểm từng phần (0–100): Nghe, Đọc = % câu đúng · Nói = trung bình % từ đọc đúng · Viết = trung bình điểm câu.
  // Câu chưa làm tính 0. Phần Nói bỏ qua (không có micro…) = null, không tính. Tổng = trung bình các phần được chấm.
  function scoreExam(X) {
    const pct = (a, n) => (n ? Math.round((100 * a) / n) : 0);
    const avg = (n, f) => (n ? Math.round(Array.from({ length: n }, (_, i) => f(i)).reduce((a, b) => a + b, 0) / n) : 0);
    const scores = {};
    X.order.forEach((k) => {
      const r = X.res[k];
      if (X.skipped[k]) scores[k] = null;
      else if (k === 'l') scores.l = pct(r.filter((x) => x && x.ok).length, X.data.l.questions.length);
      else if (k === 'r') scores.r = pct(r.filter((x) => x && x.ok).length, X.data.r.length);
      else if (k === 's') scores.s = avg(X.sents.length, (i) => (r[i] && r[i].pct) || 0);
      else scores.w = avg(X.data.w.length, (i) => (r[i] && r[i].score) || 0);
    });
    const done = X.order.filter((k) => typeof scores[k] === 'number');
    const total = done.length ? Math.round(done.reduce((n, k) => n + scores[k], 0) / done.length) : 0;
    return { scores, done, total };
  }
  // Từ cần ôn thêm: từ của câu làm sai
  function missedWords(X) {
    const ids = new Set();
    const W = (k) => (X.words[k] || []).map(getWord).filter(Boolean);
    if (X.data.l && X.order.includes('l')) X.data.l.questions.forEach((q, i) => {
      if (X.res.l[i] && X.res.l[i].ok) return;
      W('l').forEach((w) => { if (has(q.q + ' ' + q.options[q.answer], w)) ids.add(w.id); });
    });
    if (X.data.r && X.order.includes('r')) X.data.r.forEach((it, i) => { if (!(X.res.r[i] && X.res.r[i].ok)) ids.add(it.wordId); });
    if (X.order.includes('s') && !X.skipped.s) X.sents.forEach((t, i) => {
      const r = X.res.s[i];
      W('s').forEach((w) => { if (has(t, w) && !(r && has(r.heard, w))) ids.add(w.id); });
    });
    if (X.data.w && X.order.includes('w')) X.data.w.forEach((it, i) => { if (!(X.res.w[i] && X.res.w[i].usedWord)) ids.add(it.wordId); });
    return [...ids].map(getWord).filter(Boolean);
  }

  // ================= Lịch sử (20 lần gần nhất, chỉ trên máy này) =================
  function loadHistory() { try { const a = JSON.parse(localStorage.getItem(HIST) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function saveHistory(rec) { try { localStorage.setItem(HIST, JSON.stringify(loadHistory().concat([rec]).slice(-MAX_HIST))); } catch (e) { /* bộ nhớ đầy: bỏ qua */ } }
  // Điểm gần nhất của một loại: 'all' = điểm tổng của bài tổng hợp; l/r/s/w = điểm kỹ năng đó (ở bài tổng hợp hoặc bài lẻ)
  function latestScore(k, hist) {
    const h = (hist || loadHistory()).slice().reverse().find((x) => (k === 'all' ? x.type === 'all' && typeof x.total === 'number' : typeof (x.scores || {})[k] === 'number'));
    return h ? (k === 'all' ? h.total : h.scores[k]) : null;
  }
  const mmss = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const partText = (v) => (typeof v === 'number' ? String(v) : v === null ? 'bỏ qua' : '—');
  function historySheet() {
    const all = loadHistory().slice().reverse();
    const when = (t) => new Date(t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
    const rows = all.map((h) => {
      const main = h.type === 'all' ? h.total : (h.scores || {})[h.type];
      return el('div', { class: 'xh-row' },
        el('div', { class: 'xh-top' }, el('b', {}, (NAMES[h.type] || h.type) + ' · ' + h.level), el('span', { class: 'xh-score' }, partText(main))),
        el('small', {}, when(h.at) + ' · ' + h.min + ' phút · làm trong ' + mmss((h.used || 0) * 1000) + (h.timeUp ? ' · hết giờ' : '')),
        h.type === 'all' ? el('div', { class: 'xh-parts' }, SKILLS.map((k) => el('span', {}, NAMES[k] + ' ' + partText((h.scores || {})[k])))) : null);
    });
    const sh = sheet('Lịch sử kiểm tra', el('div', { class: 'use-list' },
      el('p', { class: 'muted small' }, MAX_HIST + ' lần gần nhất, mới nhất ở trên. Điểm ước lượng trong app (0–100), không phải điểm TOEIC. Chỉ lưu trên máy này.'),
      rows.length ? el('div', { class: 'use-rows' }, rows) : el('p', { class: 'muted center' }, 'Chưa có lần kiểm tra nào.'),
      el('button', { class: 'btn-main wide', onclick: () => sh.close() }, 'Đóng')), { cls: 'use-sheet' });
  }

  // ================= Màn chính =================
  function examPage() {
    const hist = loadHistory();
    const score = (k) => {
      const v = latestScore(k, hist);
      if (v === null) return el('span', { class: 'tp-score none' }, el('b', {}, '—'), el('small', {}, 'chưa làm'));
      return el('button', { class: 'tp-score', 'aria-label': 'Điểm gần nhất ' + v + ', bấm để xem lịch sử', onclick: () => { Sfx.play('tap'); historySheet(); } },
        el('b', {}, String(v)), el('small', {}, 'gần nhất'));
    };
    const open = (k) => () => { Sfx.play('tap'); setup(k, pg); };
    const key = AI.getKey();
    const pg = page('Bài tập kiểm tra', el('div', { class: 'tp xp' },
      el('div', { class: 'tp-bigrow' },
        el('button', { class: 'tp-big', onclick: open('all') }, el('span', { class: 'tp-big-ico' }, pic(ICONS.all)),
          el('div', {}, el('b', {}, 'Bài tổng hợp'), el('small', {}, 'Nghe → Đọc → Nói → Viết · 20 từ · một đồng hồ cho cả bài'))),
        score('all')),
      el('div', { class: 'field-label' }, 'Từng kỹ năng · 8 từ'),
      el('div', { class: 'tp-list' }, ['l', 's', 'r', 'w'].map((k, i) => el('div', { class: 'tp-row on' },
        el('button', { class: 'tp-main', onclick: open(k) }, el('span', { class: 'tp-no' }, String(i + 1)), el('span', { class: 'tp-pic' }, pic(ICONS[k])),
          el('div', { class: 'tp-txt' }, el('b', {}, NAMES[k]), el('small', {}, DESC[k]))),
        score(k)))),
      key ? null : el('button', { class: 'ai-warn', onclick: () => { pg.dispose(); AI.settingsPage({ back: examPage }); } },
        el('span', {}, '🔑'), el('div', {}, el('b', {}, 'Chưa có khóa API Claude'), el('small', {}, 'Bấm để nhập khóa trong Trợ lý AI')), el('span', { class: 'chev' }, '›')),
      el('p', { class: 'muted small tp-note' }, 'AI soạn đề mới mỗi lần (cần internet) từ các từ bạn đã học. Điểm chỉ là ước lượng trong app, không phải điểm TOEIC chính thức.')), { fit: true });
  }

  // Hộp chọn trước khi làm: trình độ, thời gian, số từ, nút Bắt đầu
  function setup(type, pg) {
    const one = type !== 'all';
    const saved = AI.remember('exam-' + type) || {};
    const o = { level: AI.CEFR_LIST.includes(saved.level) ? saved.level : AI.defaultLevel(), min: MINUTES.includes(saved.min) ? saved.min : (one ? 10 : 20) };
    const per = one ? PER_LEVEL.one : PER_LEVEL.all;
    const groups = levelGroups();
    const take = planCounts(countsOf(groups), per);
    const enough = sumOf(take) >= MIN_WORDS;
    const line = el('p', { class: 'exam-words' + (enough ? '' : ' warn') }, enough ? wordsLine(take, per)
      : 'Cần học thêm từ để làm bài kiểm tra (đang có ' + sumOf(take) + ' từ ở cấp Đã học trở lên, cần ít nhất ' + MIN_WORDS + ' từ).');
    const err = el('p', { class: 'ai-err', hidden: true });
    const go = el('button', { class: 'btn-main wide', disabled: !enough }, 'Bắt đầu');
    let ctrl = null;
    const cancel = el('button', { class: 'btn-ghost wide', hidden: true, onclick: () => { if (ctrl) ctrl.abort(); } }, 'Hủy');
    const showErr = (m) => { err.textContent = m || ''; err.hidden = !m; };
    const busy = (on) => {
      go.disabled = on || !enough;
      go.classList.toggle('busy', on);
      go.replaceChildren(...(on ? [el('span', { class: 'spin' }), el('span', {}, 'AI đang soạn đề…')] : [el('span', {}, 'Bắt đầu')]));
      cancel.hidden = !on;
    };
    go.onclick = async () => {
      showErr('');
      if (navigator.onLine === false) { showErr('Không có internet. Hãy bật mạng rồi bấm Bắt đầu lại.'); toast('Không có internet', '📵'); return; }
      if (!AI.getKey()) { showErr('Chưa có khóa API Claude. Vào Cài đặt → Trợ lý AI để nhập khóa.'); return; }
      AI.remember('exam-' + type, o);
      ctrl = new AbortController();
      busy(true);
      try {
        const picked = pickWords(per, groups);
        const words = one ? { [type]: shuffle(picked.ids.slice()) } : splitSkills(picked.ids);
        const built = await buildExam(type, o.level, words, ctrl.signal);
        ctrl = null;
        sh.close();
        const X = makeExam(type, o, words, built);
        if (X.dropped.length) toast('AI không tạo được phần ' + X.dropped.map((k) => NAMES[k]).join(', ') + ' nên bài bỏ qua phần này', '⚠️');
        Sfx.play('pop');
        UI.launch(pg, examPage, () => runExam(X));
      } catch (e) {
        ctrl = null;
        busy(false);
        const msg = AI.explain(e);
        if (msg) showErr(msg);
      }
    };
    const sh = sheet(NAMES[type], el('div', { class: 'setup ai-setup exam-setup' },
      el('p', { class: 'muted small' }, one ? DESC[type] + '.' : 'Nghe → Đọc → Nói → Viết. Một đồng hồ cho cả bài, bắt đầu chạy khi đề đã soạn xong.'),
      el('div', { class: 'field-label' }, 'Trình độ'),
      segmented(AI.CEFR_LIST.map((v) => ({ value: v, label: v })), o.level, (v) => { o.level = v; }),
      el('div', { class: 'field-label' }, 'Thời gian (phút)'),
      segmented(MINUTES.map((v) => ({ value: v, label: String(v) })), o.min, (v) => { o.min = v; }),
      line, err, go, cancel), { cls: 'ai-sheet', onClose: () => { if (ctrl) ctrl.abort(); } });
  }

  // ================= Làm bài =================
  const CLOCK = '<svg viewBox="0 0 24 24"><circle cx="12" cy="13.5" r="7.6" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M12 13.5V9.6M9.4 2.9h5.2M18.7 6.3l1.5-1.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>';
  function timerNode(X) {
    const left = X.deadline - Date.now();
    return el('div', { class: 'exam-timer' + (left < 60000 ? ' low' : ''), role: 'timer', 'aria-label': 'Thời gian còn lại' },
      el('span', { class: 'ico', html: CLOCK }), el('b', {}, mmss(left)));
  }
  // Mỗi 1/4 giây: tính thời gian còn lại theo mốc hết giờ, cập nhật mọi đồng hồ đang hiện; tới mốc thì hết giờ
  function paint(X) {
    if (X.over) return;
    const left = X.deadline - Date.now();
    document.querySelectorAll('.exam-timer').forEach((n) => { n.lastChild.textContent = mmss(left); n.classList.toggle('low', left < 60000); });
    if (left <= 0) timeUp(X);
  }
  function timeUp(X) {
    if (X.over) return;
    X.timeUp = true;
    const s = X.slot;
    if (s && X.res[s.k][s.i] === undefined) record(X, s.k, s.i, null); // câu đang làm: chấm phần đã làm
    X.stop({ timeUp: true });
  }
  // Ghi kết quả một câu. Lấy từ màn đang hiện (X.partial, do exercises.js gắn): đáp án đang chọn, lần đọc tốt nhất, câu đang viết
  function record(X, k, i, res) {
    const p = X.partial ? X.partial() : null;
    if (p && p.leave) p.leave();
    if (k === 'l' || k === 'r') X.res[k][i] = { ok: p ? !!p.ok : !!(res && res.ok), pick: p ? p.pick : null };
    else if (k === 's') X.res.s[i] = { pct: p ? p.pct : (res && res.score) || 0, heard: p ? p.heard : '', skip: !!(res && res.skip) };
    else {
      const it = X.data.w[i];
      const text = p ? p.text : '';
      X.res.w[i] = Object.assign({ text }, gradeWrite(text, getWord(it.wordId), it.helper));
    }
  }
  // Hộp hỏi thoát (đóng được khi hết giờ)
  function askExit(X) {
    return new Promise((resolve) => {
      const close = (v) => {
        if (X.modal !== m) return;
        X.modal = null;
        unBack();
        box.classList.add('out');
        setTimeout(() => box.remove(), 200);
        resolve(v);
      };
      const m = { close };
      const box = el('div', { class: 'modal' }, el('div', { class: 'modal-card' },
        el('p', {}, 'Thoát bài kiểm tra? Kết quả sẽ không được lưu'),
        el('div', { class: 'modal-btns' },
          el('button', { class: 'btn-soft', onclick: () => close(false) }, 'Làm tiếp'),
          el('button', { class: 'btn-main small danger', onclick: () => close(true) }, 'Thoát'))));
      const unBack = Native.onBack(() => close(false));
      X.modal = m;
      document.body.append(box);
    });
  }

  async function runExam(X) {
    let stopRes;
    X.stopP = new Promise((r) => { stopRes = r; });
    X.over = false;
    X.stop = (why) => {
      if (X.over) return;
      X.over = true;
      X.why = why;
      if (X.modal) X.modal.close(false);
      Voice.stop();
      Voice.stopListen();
      stopRes(why);
    };
    X.onExit = async () => { if (X.over || X.modal) return; if (await askExit(X)) X.stop({ exit: true }); };
    X.timer = () => timerNode(X);
    X.started = Date.now(); // đồng hồ chạy từ lúc đề đã soạn xong
    X.deadline = X.started + X.min * 60000;
    const unBack = Native.onBack(() => X.onExit());
    Ex.examMode(true);
    const tick = setInterval(() => paint(X), 250);
    try {
      for (let p = 0; p < X.order.length && !X.over; p++) await runPart(X, X.order[p], p);
    } finally {
      clearInterval(tick);
      X.ended = Math.min(Date.now(), X.deadline);
      X.over = true;
      unBack();
      Ex.examMode(false);
      Voice.stop();
      if (X.modal) X.modal.close(false);
    }
    if (X.why && X.why.exit) { closeFlow(); return; } // thoát giữa chừng: không lưu gì
    await showResults(X);
    closeFlow();
  }

  async function runPart(X, k, p) {
    const tag = X.order.length > 1 ? 'Phần ' + (p + 1) + '/' + X.order.length + ' · ' + NAMES[k] : 'Kỹ năng ' + NAMES[k];
    X.slot = null;
    X.partial = null;
    if (k === 'l') {
      await Promise.race([listenScreen(X, X.data.l, tag), X.stopP]);
      if (X.over) return;
      X.done++;
    }
    const items = buildItems(X, k, tag);
    for (let i = 0; i < items.length; i++) {
      if (X.over) return;
      X.slot = { k, i };
      X.partial = null;
      const res = await Ex.render(items[i], { progress: X.done / X.total, gem: 0, combo: 0, onExit: X.onExit, exit: X.stopP, retry: false, instant: false, exam: X });
      if (X.over) return;
      record(X, k, i, res);
      X.slot = null;
      X.done++;
      if (res && res.skipPart) { X.skipped[k] = true; X.done += items.length - i - 1; return; }
    }
  }
  // Câu hỏi của từng phần (dùng các dạng bài có sẵn: make.question, 'speak'; thêm dạng 'write')
  function buildItems(X, k, tag) {
    const no = (i, n) => tag + ' · Câu ' + (i + 1) + '/' + n;
    if (k === 'l') {
      const qs = X.data.l.questions;
      return qs.map((q, i) => make.question({ q: q.q, options: shuffle(q.options.slice()), answer: q.options[q.answer] }, { title: no(i, qs.length), oneCol: true }));
    }
    if (k === 'r') {
      const d = X.data.r;
      return d.map((it, i) => make.question({ q: 'Chọn từ đúng điền vào chỗ trống', options: shuffle([it.answer].concat(it.wrong)), answer: it.answer },
        { title: no(i, d.length), big: it.before + '_____' + it.after, explain: it.sentence, wordIds: [it.wordId] }));
    }
    if (k === 's') {
      return X.sents.map((t, i) => ({ kind: 'speak', title: no(i, X.sents.length), text: t, sentence: true, allowListen: false, autoplay: false, wordIds: [],
        maxMs: Math.min(25000, Math.max(12000, 4000 + countWords(t) * 700)) }));
    }
    const d = X.data.w;
    return d.map((it, i) => {
      const w = getWord(it.wordId);
      return { kind: 'write', title: no(i, d.length), word: w, helper: it.helper, scene: it.scene, model: it.model, grade: (t) => gradeWrite(t, w, it.helper) };
    });
  }

  // Nghe kiểu TOEIC Part 3: hội thoại nam – nữ, CHỈ NGHE 1 LẦN (không có nút nghe lại), rồi trả lời câu hỏi bằng chữ
  function listenScreen(X, d, tag) {
    return new Promise((resolve) => {
      let playing = false, heard = false;
      const rate = /^A/.test(X.level) ? 0.85 : 0.95;
      const first = d.lines[0].who;
      const second = first === 'F' ? 'M' : 'F';
      const av = (who, n) => el('div', { class: 'lt-av ' + (who === 'F' ? 'f' : 'm') }, el('b', {}, n), el('small', {}, who === 'F' ? 'Nữ' : 'Nam'));
      const people = { [first]: av(first, '1'), [second]: av(second, '2') };
      const wave = Ex.wave();
      const count = el('span', {}, '');
      const main = el('button', { class: 'btn-main', disabled: true, onclick: () => { if (heard) resolve(true); } }, 'Trả lời câu hỏi');
      const play = el('button', { class: 'lt-play', 'aria-label': 'Nghe hội thoại' }, el('span', { class: 'ico', html: ICON.speaker }));
      const draw = () => {
        count.textContent = playing ? 'Đang phát… (chỉ nghe được 1 lần)' : heard ? 'Đã nghe xong' : 'Bấm để nghe · chỉ được nghe 1 lần';
        play.disabled = playing || heard;
        node.classList.toggle('playing', playing);
      };
      play.onclick = async () => {
        if (playing || heard || X.over) return;
        playing = true;
        draw();
        for (const l of d.lines) {
          if (X.over || !node.isConnected) return;
          Object.entries(people).forEach(([k, n]) => n.classList.toggle('on', k === l.who));
          await Voice.speak(l.en, rate, l.who === 'F' ? 1.25 : 0.8);
        }
        if (X.over || !node.isConnected) return;
        Object.values(people).forEach((n) => n.classList.remove('on'));
        playing = false;
        heard = true;
        main.disabled = false;
        draw();
      };
      const node = el('div', { class: 'reader lt exam-lt' },
        el('header', { class: 'ex-top' }, el('button', { class: 'icon-btn', onclick: () => X.onExit(), 'aria-label': 'Thoát' }, el('span', { html: ICON.close })),
          el('div', { class: 'reader-title' }, '🎧 ' + tag), X.timer()),
        el('div', { class: 'reader-hint' }, 'Nghe hội thoại giữa 2 người. Chỉ được nghe 1 lần, không nghe lại. Sau đó trả lời '
          + d.questions.length + ' câu hỏi (câu hỏi hiện bằng chữ, không đọc lên).'),
        el('div', { class: 'lt-stage' }, el('div', { class: 'lt-people' }, Object.values(people)), wave, play, el('div', { class: 'lt-count' }, count)),
        el('footer', { class: 'ex-foot' }, main));
      draw();
      UI.openFlow(node);
    });
  }

  // ================= Kết quả =================
  async function showResults(X) {
    const sc = scoreExam(X);
    const used = Math.max(0, Math.round((X.ended - X.started) / 1000));
    if (sc.done.length) {
      saveHistory({ at: Date.now(), type: X.type, level: X.level, min: X.min, used, scores: sc.scores, total: sc.total, timeUp: !!X.timeUp });
      markActive();
    }
    const multi = X.type === 'all';
    const unit = (k) => (k === 'w' ? '/100' : '%');
    const tile = (k) => (typeof sc.scores[k] === 'number' ? [NAMES[k], sc.scores[k], unit(k)] : [NAMES[k], sc.scores[k] === null ? 'Bỏ qua' : '—']);
    let stats;
    if (multi) stats = [['Tổng', sc.done.length ? sc.total : '—', sc.done.length ? '/100' : ''], tile('l'), tile('r'), tile('s'), tile('w'), ['Thời gian', mmss(used * 1000)]];
    else {
      const k = X.order[0];
      const r = X.res[k];
      const extra = k === 'l' ? ['Câu đúng', r.filter((x) => x && x.ok).length, '/' + X.data.l.questions.length]
        : k === 'r' ? ['Câu đúng', r.filter((x) => x && x.ok).length, '/' + X.data.r.length]
          : k === 's' ? ['Câu đã đọc', r.filter((x) => x && x.heard).length, '/' + X.sents.length]
            : ['Câu đã viết', r.filter((x) => x && x.text.trim()).length, '/' + X.data.w.length];
      stats = [typeof sc.scores[k] === 'number' ? ['Điểm', sc.scores[k], unit(k)] : ['Điểm', 'Bỏ qua'], extra, ['Thời gian', mmss(used * 1000)]];
    }
    const notes = [];
    if (multi && sc.done.length >= 2) {
      const sorted = sc.done.slice().sort((a, b) => sc.scores[b] - sc.scores[a]);
      const hi = sorted[0], lo = sorted[sorted.length - 1];
      notes.push(sc.scores[hi] === sc.scores[lo] ? 'Các phần đều nhau: ' + sc.scores[hi] + ' điểm.'
        : '💪 Mạnh nhất: ' + NAMES[hi] + ' (' + sc.scores[hi] + ') · 🎯 Cần luyện: ' + NAMES[lo] + ' (' + sc.scores[lo] + ')');
    }
    if (X.timeUp) notes.push('Hết giờ: câu chưa làm tính sai' + (X.order.includes('w') ? ', câu đang viết dở vẫn được chấm.' : '.'));
    if (X.skipped.s) notes.push('Phần Nói đã bỏ qua nên không tính vào tổng.');
    if (X.dropped.length) notes.push('AI không tạo được phần ' + X.dropped.map((k) => NAMES[k]).join(', ') + ' nên phần này không có điểm.');
    notes.push('Đây là điểm ước lượng trong app, không phải điểm TOEIC chính thức.'
      + (X.order.includes('s') && !X.skipped.s ? ' Điểm Nói chỉ là ước lượng từ bộ nhận giọng nói.' : '')
      + (X.order.includes('w') ? ' Phần Viết: app chỉ kiểm tra cách dùng từ và hình thức câu, không chấm ngữ pháp.' : ''));
    const fb = feedbackBlock(X);
    for (;;) {
      const v = await Flow.summary({
        icon: X.timeUp ? '⏱️' : '📋', title: X.timeUp ? 'Hết giờ!' : 'Xong bài kiểm tra!',
        sub: NAMES[X.type] + ' · ' + X.level + ' · ' + X.min + ' phút', stats, confetti: sc.done.length > 0 && sc.total >= 80,
        extra: el('div', { class: 'exam-extra' }, el('div', { class: 'exam-notes' }, notes.map((t) => el('p', {}, t))), fb),
        alt: 'Xem lại', btn: 'Xong' });
      if (v !== 'alt') break;
      await review(X, sc);
    }
  }

  // Nút tùy chọn "Nhờ AI nhận xét ngữ pháp": chỉ gọi AI khi người học bấm, 1 lần cho tất cả câu đã viết
  const FB_SYSTEM = 'You are a kind English teacher for a Vietnamese learner. Write in Vietnamese. Be short and clear.';
  function feedbackBlock(X) {
    if (!X.order.includes('w')) return null;
    const items = X.data.w.map((it, i) => ({ it, r: X.res.w[i] })).filter((x) => x.r && x.r.text.trim());
    if (!items.length) return null;
    const err = el('p', { class: 'ai-err', hidden: true });
    const label = () => [el('span', {}, X.fb ? '✨ Xem nhận xét của AI' : '✨ Nhờ AI nhận xét ngữ pháp')];
    const btn = el('button', { class: 'btn-soft wide exam-fb-btn' }, label());
    btn.onclick = async () => {
      err.hidden = true;
      if (X.fb) { showFeedback(X, items); return; }
      if (navigator.onLine === false) { err.textContent = 'Cần internet để AI nhận xét.'; err.hidden = false; return; }
      btn.disabled = true;
      btn.replaceChildren(el('span', { class: 'spin' }), el('span', {}, 'AI đang đọc bài…'));
      try {
        const prompt = 'For each numbered English sentence written by a Vietnamese learner, write ONE short comment in Vietnamese about its grammar. '
          + 'If there is a mistake, explain it briefly and give the corrected sentence. If it is correct, say so briefly. '
          + 'Contractions are fine and a missing apostrophe (im, dont) is not a mistake. '
          + 'Return exactly ' + items.length + ' comments in the same order.\n' + items.map((x, i) => (i + 1) + '. ' + x.r.text.trim()).join('\n');
        const r = await AI.ask(prompt, AI.obj({ comments: { type: 'array', items: AI.S_ } }), 800, undefined, { mode: 'exam-fb', level: X.level, system: FB_SYSTEM, noThink: true });
        const list = (r && Array.isArray(r.comments) ? r.comments : []).map((c) => String(c || '').trim());
        if (!list.some(Boolean)) throw bad('AI chưa nhận xét được. Hãy thử lại.');
        X.fb = list;
        showFeedback(X, items);
      } catch (e) {
        const msg = e && e.code === 'cut' ? 'Nhận xét quá dài nên bị cắt. Hãy thử lại.' : AI.explain(e);
        if (msg) { err.textContent = msg; err.hidden = false; }
      }
      btn.disabled = false;
      btn.replaceChildren(...label());
    };
    return el('div', { class: 'exam-fb' }, btn, err);
  }
  function showFeedback(X, items) {
    const sh = sheet('AI nhận xét ngữ pháp', el('div', { class: 'use-list' },
      el('div', { class: 'use-rows xfb-rows' }, items.map((x, i) => el('div', { class: 'xfb-row' },
        el('b', {}, (i + 1) + '. ' + x.r.text.trim()), el('p', {}, X.fb[i] || 'AI không nhận xét câu này.')))),
      el('p', { class: 'muted small' }, 'Nhận xét do AI viết, có thể chưa hoàn toàn chính xác.'),
      el('button', { class: 'btn-main wide', onclick: () => sh.close() }, 'Đóng')), { cls: 'use-sheet' });
  }

  // "Xem lại": lời thoại phần Nghe (chạm câu để xem nghĩa) + đáp án, đáp án phần Đọc, điểm phần Nói, câu mẫu phần Viết, từ cần ôn thêm
  function review(X, sc) {
    return new Promise((resolve) => {
      const done = () => { unBack(); Voice.stop(); resolve(); };
      const unBack = Native.onBack(done);
      const rows = [];
      const item = { id: 'exam' + X.started, mode: 'listen', level: X.level, data: { lines: rows } }; // để dịch câu khi chạm (không lưu lên máy)
      const tr = (l) => AI.translateLine(item, l.en);
      const sec = (k, title, sub, kids) => el('section', { class: 'xr-sec' }, el('h2', {}, pic(ICONS[k] || '🔁'), ' ' + title, sub ? el('small', {}, sub) : null), kids);
      const mine = (r) => (r && r.pick ? 'Bạn chọn: ' + r.pick : 'Chưa trả lời');
      const parts = [];
      const score = (k) => (typeof sc.scores[k] === 'number' ? sc.scores[k] + (k === 'w' ? '/100' : '%') : sc.scores[k] === null ? 'bỏ qua' : '');
      if (X.order.includes('l')) {
        const d = X.data.l;
        parts.push(sec('l', 'Nghe', d.title + ' · ' + score('l'), [
          el('p', { class: 'xr-hint' }, 'Lời thoại: chạm vào câu để xem nghĩa tiếng Việt.'),
          el('div', { class: 'reader-lines xr-lines' }, d.lines.map((l) => {
            const r = { en: l.en, vi: '', who: l.who === d.lines[0].who ? 'A' : 'B' };
            rows.push(r);
            const n = Flow.lineNode(l.en, '', r, tr);
            // Chạm vào một từ: vẫn tra nghĩa từ đó, đồng thời mở nghĩa của cả câu (như màn bài đọc AI)
            n.addEventListener('click', (e) => {
              const v = n.querySelector('.line-vi');
              if (e.target.classList && e.target.classList.contains('tok') && v && v.hidden) { v.hidden = false; Ex.fillVi(v, r, tr); }
            }, true);
            return n;
          })),
          d.questions.map((q, i) => { const r = X.res.l[i]; return el('div', { class: 'xr-qa ' + (r && r.ok ? 'ok' : 'bad') },
            el('b', {}, (i + 1) + '. ' + q.q), el('span', {}, '✓ ' + q.options[q.answer]), r && r.ok ? null : el('small', {}, mine(r))); }),
        ]));
      }
      if (X.order.includes('r')) {
        parts.push(sec('r', 'Đọc', score('r'), X.data.r.map((it, i) => { const r = X.res.r[i]; return el('div', { class: 'xr-qa ' + (r && r.ok ? 'ok' : 'bad') },
          el('p', {}, (i + 1) + '. ' + it.before.trimStart(), el('mark', {}, it.answer), it.after), r && r.ok ? null : el('small', {}, mine(r))); })));
      }
      if (X.order.includes('s')) {
        parts.push(sec('s', 'Nói', X.skipped.s ? 'đã bỏ qua' : score('s'), X.sents.map((t, i) => { const r = X.res.s[i];
          return el('div', { class: 'xr-qa ' + (r && r.pct >= 80 ? 'ok' : 'bad') }, el('p', {}, t), el('small', {}, r && r.heard ? 'Đọc đúng ' + r.pct + '% số từ' : 'Chưa đọc')); })));
      }
      if (X.order.includes('w')) {
        parts.push(sec('w', 'Viết', score('w'), X.data.w.map((it, i) => { const r = X.res.w[i]; const w = getWord(it.wordId);
          return el('div', { class: 'xr-qa ' + (r && r.score >= 60 ? 'ok' : 'bad') },
            el('b', {}, (i + 1) + '. ' + w.en + ' + ' + it.helper), el('small', {}, it.scene),
            el('p', {}, r && r.text.trim() ? 'Bạn viết: ' + r.text.trim() + ' (' + r.score + '/100)' : 'Chưa viết'),
            el('span', {}, 'Câu mẫu: ' + it.model)); })));
      }
      const miss = missedWords(X);
      parts.push(sec('', 'Từ cần ôn thêm', miss.length ? miss.length + ' từ' : '', miss.length
        ? el('div', { class: 'chips xr-chips' }, miss.map((w) => el('span', { class: 'lvl-chip', style: { '--c': LEVELS[levelOf(w.id)].color } }, w.en + ' · ' + w.vi)))
        : el('p', { class: 'muted' }, 'Không có từ nào làm sai. Tuyệt vời!')));
      const node = el('div', { class: 'reader exam-review' },
        el('header', { class: 'ex-top' }, el('button', { class: 'icon-btn', onclick: done, 'aria-label': 'Đóng' }, el('span', { html: ICON.close })),
          el('div', { class: 'reader-title' }, '📋 Xem lại bài'), el('span')),
        el('div', { class: 'xr-scroll' }, parts),
        el('footer', { class: 'ex-foot' }, el('button', { class: 'btn-main', onclick: done }, 'Xong')));
      UI.openFlow(node);
    });
  }

  window.Exam = {
    page: examPage,
    // dùng cho kiểm thử (scripts/test-exam.mjs)
    planCounts, levelGroups, pickWords, splitSkills, wordsLine, examPrompt, schemaFor, checkListen, checkRead, checkSpeak, checkWrite,
    sentencesOf, buildExam, makeExam, gradeWrite, scoreExam, missedWords, loadHistory, saveHistory, latestScore, mmss, CAPS, MINUTES, HIST,
  };
})();
