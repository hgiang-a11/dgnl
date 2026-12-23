/*
 * BÀI TẬP TỰ CHỌN DÙNG AI (Claude Haiku 5.5): Bài đọc · Hội thoại · Nghe hội thoại.
 * - Khóa API do người học tự nhập trong Cài đặt → Trợ lý AI. Khóa chỉ nằm trên máy này (localStorage 'hta-ai-key'),
 *   không có trong mã nguồn, không có trong mã sao lưu.
 * - Tạo bài cần internet. Bài vừa tạo được giữ tạm trên máy (làm được cả khi mất mạng) và tự xóa khi làm xong,
 *   trừ khi bấm nút Lưu cạnh tiêu đề.
 * - Bộ kết nối Claude (vendor/anthropic-sdk.js) chỉ được nạp khi cần, để mở ứng dụng nhanh.
 * - Tiết kiệm token: AI chỉ viết tiếng Anh. Nghĩa tiếng Việt của một câu chỉ được tạo khi người học chạm vào câu đó
 *   (translateLine), rồi lưu lại để lần sau không phải gọi AI nữa.
 * - Số token của mỗi lần gọi được ghi trên máy (localStorage 'hta-ai-usage', 20 lần gần nhất), không gửi đi đâu.
 * - Bài tập kiểm tra (exam.js) dùng chung phần gọi AI ở đây (ask, explain, CEFR, translateLine…).
 */
(function () {
  'use strict';
  const { C, el, pic, shuffle, fold, getWord, poolIds, levelOf, LEVELS, learnedWords, currentLesson, Sfx, Voice, Native, markActive } = window.Core;
  const { make, ICON } = window.Ex;
  const UI = window.UI;
  const { toast, confirm, sheet, page, closeFlow, segmented } = UI;
  const Flow = window.Flow;
  const Gen = window.Gen;

  const MODEL = 'claude-haiku-5-5';
  const KEY = 'hta-ai-key';
  const ITEMS = 'hta-ai-items';
  const MAX_WORDS = 10;
  const MAX_TEMP = 10; // số bài tạm (chưa lưu) giữ tối đa trên máy
  const USAGE = 'hta-ai-usage';
  const MAX_USAGE = 20; // số lần gọi AI được ghi lại

  // ---------- Lưu trên máy ----------
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* bỏ qua */ } },
  };
  const remember = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('hta-ui-' + k)); localStorage.setItem('hta-ui-' + k, JSON.stringify(v)); } catch (e) { return null; } return v; };
  const getKey = () => (store.get(KEY) || '').trim();
  const setKey = (v) => { v = (v || '').trim(); if (v) store.set(KEY, v); else store.del(KEY); };
  const maskKey = (k) => (k.length > 14 ? k.slice(0, 10) + '…' + k.slice(-4) : '••••');

  function loadItems() { try { const a = JSON.parse(store.get(ITEMS) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function storeItems(a) {
    // Giữ mọi bài đã lưu; bài tạm chỉ giữ MAX_TEMP bài mới nhất
    const temp = a.filter((x) => !x.saved).sort((x, y) => y.created - x.created).slice(MAX_TEMP).map((x) => x.id);
    const list = a.filter((x) => !temp.includes(x.id));
    if (!store.set(ITEMS, JSON.stringify(list))) toast('Bộ nhớ máy đầy, không lưu được bài', '⚠️');
  }
  const getItem = (id) => loadItems().find((x) => x.id === id) || null;
  const putItem = (it) => storeItems(loadItems().filter((x) => x.id !== it.id).concat([it]));
  const delItem = (id) => storeItems(loadItems().filter((x) => x.id !== id));
  const itemsOf = (mode) => loadItems().filter((x) => x.mode === mode).sort((a, b) => b.created - a.created);
  // Nút lưu cạnh tiêu đề: bật = giữ lâu dài; tắt = bài tạm (làm xong là tự xóa)
  const saveCtl = (it) => ({
    get: () => !!it.saved,
    set: (on) => {
      it.saved = on;
      if (on || !it.done) putItem(it); else delItem(it.id);
    },
  });
  // Làm xong một bài: bài tạm thì xóa, bài đã lưu thì ghi lại lần làm
  function finished(it, score) {
    it.done = true;
    it.last = { at: Date.now(), score };
    if (it.saved) putItem(it); else delItem(it.id);
  }

  // ---------- Gọi Claude ----------
  class AIError extends Error { constructor(code, msg) { super(msg); this.code = code; } }
  let sdkP = null;
  function loadSdk() {
    if (window.Anthropic) return Promise.resolve(window.Anthropic);
    if (!sdkP) {
      sdkP = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'vendor/anthropic-sdk.js';
        s.onload = () => (window.Anthropic ? resolve(window.Anthropic) : reject(new AIError('sdk', 'Không nạp được bộ kết nối AI. Hãy cài lại ứng dụng.')));
        s.onerror = () => { sdkP = null; reject(new AIError('sdk', 'Không nạp được bộ kết nối AI. Hãy cài lại ứng dụng.')); };
        document.head.append(s);
      });
    }
    return sdkP;
  }
  const SYSTEM = 'You create English practice material for a Vietnamese learner. Match the requested CEFR level exactly in vocabulary, '
    + 'grammar and length. Write natural, correct English. Keep the content friendly and suitable for all ages.';
  // Ghi số token của mỗi lần gọi AI (chỉ lưu trên máy, giữ MAX_USAGE lần gần nhất)
  function loadUsage() { try { const a = JSON.parse(store.get(USAGE) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function logUsage(msg, info) {
    const u = msg && msg.usage;
    if (!u) return;
    const rec = { at: Date.now(), mode: info.mode || 'other', level: info.level || '', in: u.input_tokens || 0, out: u.output_tokens || 0 };
    if ((msg.content || []).some((b) => b.type === 'thinking')) rec.think = true; // phần AI tự suy nghĩ cũng tính vào token ra
    if (msg.stop_reason && msg.stop_reason !== 'end_turn') rec.stop = msg.stop_reason;
    store.set(USAGE, JSON.stringify(loadUsage().concat([rec]).slice(-MAX_USAGE)));
  }
  // info: { mode, level } để ghi token; system: lời dặn riêng; noThink: tắt phần suy nghĩ (cho câu trả lời rất ngắn);
  // timeout: thời gian chờ tối đa (mili giây, mặc định 35000; đề Bài tập kiểm tra tổng hợp dài nên chờ 90000)
  async function ask(prompt, schema, maxTokens, signal, info) {
    info = info || {};
    const key = getKey();
    if (!key) throw new AIError('nokey', 'Chưa có khóa API Claude. Vào Cài đặt → Trợ lý AI để nhập khóa.');
    const Anthropic = await loadSdk();
    const client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true, maxRetries: 1, timeout: info.timeout || 35000 });
    const body = {
      model: MODEL,
      max_tokens: maxTokens,
      system: info.system || SYSTEM,
      messages: [{ role: 'user', content: prompt }],
      output_config: { effort: 'low', format: { type: 'json_schema', schema } },
    };
    if (info.noThink) body.thinking = { type: 'disabled' };
    const msg = await client.messages.create(body, { signal });
    logUsage(msg, info);
    if (msg.stop_reason === 'refusal') throw new AIError('refusal', 'AI từ chối tạo bài với các từ này. Hãy thử chọn từ khác.');
    if (msg.stop_reason === 'max_tokens') throw new AIError('cut', 'Bài tạo ra quá dài nên bị cắt ngang. Hãy thử lại hoặc chọn trình độ thấp hơn.');
    const text = (msg.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('').replace(/[‘’]/g, "'"); // I’m → I'm: chạm vào là tra được cả từ
    try { return JSON.parse(text); } catch (e) { throw new AIError('parse', 'AI trả về dữ liệu không đọc được. Hãy thử lại.'); }
  }
  // Lỗi → câu tiếng Việt dễ hiểu (null = người học tự hủy)
  function explain(e) {
    const A = window.Anthropic || {};
    const is = (name) => typeof A[name] === 'function' && e instanceof A[name];
    if (e instanceof AIError) return e.message;
    if (is('APIUserAbortError') || (e && e.name === 'AbortError')) return null;
    if (is('APIConnectionTimeoutError')) return 'Mạng chậm, quá thời gian chờ. Hãy thử lại.';
    if (is('APIConnectionError')) return 'Không có internet hoặc không kết nối được máy chủ AI.';
    if (is('AuthenticationError')) return 'Khóa API không đúng hoặc đã bị xóa. Kiểm tra lại trong Cài đặt → Trợ lý AI.';
    if (is('PaymentRequiredError') || (e && e.type === 'billing_error')) return 'Tài khoản Claude đã hết tiền. Nạp thêm tại platform.claude.com (mục Billing).';
    if (is('PermissionDeniedError')) return 'Khóa API này không được phép dùng mô hình Claude Haiku 5.5.';
    if (is('NotFoundError')) return 'Không tìm thấy mô hình AI. Hãy cập nhật ứng dụng.';
    if (is('RateLimitError')) return e.errorCode === 'enforced_spend_limit_reached' ? 'Đã chạm giới hạn chi tiêu hằng tháng của tài khoản Claude. Tăng giới hạn tại platform.claude.com.' : 'Gửi yêu cầu quá nhanh. Đợi một chút rồi thử lại.';
    if (is('InternalServerError')) return 'Máy chủ AI đang bận hoặc quá tải. Thử lại sau ít phút.';
    if (is('BadRequestError')) return 'Yêu cầu bị từ chối (mã ' + (e.status || 400) + '). Hãy cập nhật ứng dụng.';
    if (is('APIError')) return 'Máy chủ AI báo lỗi' + (e.status ? ' (mã ' + e.status + ')' : '') + '. Hãy thử lại.';
    return 'Có lỗi khi tạo bài. Hãy thử lại.';
  }

  // ---------- Trình độ và yêu cầu cho AI ----------
  const CEFR_LIST = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  // abbr: mức dùng từ viết tắt (I'm, don't…), trình độ càng cao càng nhiều
  const CEFR = {
    A0: { len: '40-60 words', style: 'very short simple sentences (3-8 words), present simple only, only very common everyday words', talk: 6, say: '2-6 words', listen: 6,
      abbr: 'use full forms (I am, it is, do not) with at most one or two contractions' },
    A1: { len: '60-90 words', style: 'short simple sentences, present simple and present continuous, common everyday words', talk: 6, say: '3-8 words', listen: 8,
      abbr: 'use some common contractions (I\'m, it\'s, don\'t)' },
    A2: { len: '90-130 words', style: 'simple and compound sentences (and, but, because), past simple and "going to", familiar topics', talk: 8, say: '4-10 words', listen: 8,
      abbr: 'use common contractions often (I\'m, she\'s, they\'re, didn\'t, I\'ll)' },
    B1: { len: '130-180 words', style: 'connected sentences with when / if / because, present perfect, everyday and work topics', talk: 8, say: '5-12 words', listen: 10,
      abbr: 'use contractions wherever people normally say them (I\'ve, we\'ll, can\'t, who\'s)' },
    B2: { len: '180-240 words', style: 'varied complex sentences, passive voice, conditionals, relative clauses, some abstract ideas', talk: 10, say: '6-14 words', listen: 10,
      abbr: 'use a wide range of contractions wherever natural (they\'ve, I\'d, wouldn\'t, it\'ll)' },
    C1: { len: '240-300 words', style: 'sophisticated complex sentences, idiomatic language, precise vocabulary', talk: 10, say: '6-16 words', listen: 12,
      abbr: 'use the full range of contractions a native speaker uses (she\'d, should\'ve, there\'ll)' },
    C2: { len: '280-350 words', style: 'near-native academic or literary style, rich idioms, subtle nuance', talk: 12, say: '6-16 words', listen: 12,
      abbr: 'use the full range of contractions a native speaker uses (she\'d, might\'ve, who\'d)' },
  };
  const TOPICS = ['school', 'family', 'travel', 'food', 'sport', 'weather', 'shopping', 'health', 'work', 'nature', 'a festival', 'animals', 'hobbies', 'city life', 'a birthday', 'the weekend'];
  const wordList = (W) => W.map((w) => w.en + ' (' + w.vi + ')').join('; ');
  const obj = (props, req) => ({ type: 'object', properties: props, required: req || Object.keys(props), additionalProperties: false });
  const S_ = { type: 'string' };
  // AI chỉ viết tiếng Anh (không kèm bản dịch) để bớt token. Nghĩa tiếng Việt tạo khi người học chạm vào câu.
  const MODES = {
    reading: {
      icon: '📖', name: 'Bài đọc', sub: 'Đoạn văn kiểu đề thi, điền từ còn thiếu', make: 'Tạo bài đọc mới',
      schema: obj({ title: S_, sentences: { type: 'array', items: S_ } }),
      prompt: (W, lv) => {
        const c = CEFR[lv];
        return 'Task: write an exam-style reading text (an article, email, notice or short story, like the reading part of an English exam). '
          + 'CEFR level ' + lv + '. Length: ' + c.len + '. Language: ' + c.style + '. Contractions: ' + c.abbr + '.\n'
          + 'Use EVERY target word at least once, exactly as given (do not change the form: no plural, no tense change). '
          + 'Wrap each use of a target word in double square brackets, e.g. [[apple]]. Do not bracket any other word.\n'
          + 'All other words must be at or below level ' + lv + '.\n'
          + 'Target words: ' + wordList(W) + '.\n'
          + 'Topic idea (ignore it if it does not fit the words): ' + TOPICS[Math.random() * TOPICS.length | 0] + '.\n'
          + 'Return a short English title and the text split into sentences.';
      },
    },
    talk: {
      icon: '💬', name: 'Hội thoại', sub: 'Nhập vai, máy hỏi và bạn nói câu trả lời', make: 'Tạo hội thoại mới',
      schema: obj({ title: S_, lines: { type: 'array', items: obj({ role: { type: 'string', enum: ['Q', 'A'] }, en: S_ }) } }),
      prompt: (W, lv) => {
        const c = CEFR[lv];
        return 'Task: write a role-play conversation for speaking practice. CEFR level ' + lv + ' (' + c.style + '). Contractions: ' + c.abbr + '.\n'
          + 'Q is the app, A is the learner. Exactly ' + c.talk + ' lines, alternating Q, A, Q, A... and starting with Q. '
          + 'Q asks a question or says something; A answers naturally. Each A line has ' + c.say + ' and is easy to say aloud.\n'
          + 'Use EVERY target word at least once, exactly as given (do not change the form), ONLY in A lines (the learner\'s lines), never in Q lines. '
          + 'Do not use brackets. All other words at or below level ' + lv + '.\n'
          + 'Target words: ' + wordList(W) + '.\n'
          + 'Return a short English title and the lines.';
      },
    },
    listen: {
      icon: '🎧', name: 'Nghe hội thoại', sub: 'Nghe 2 người nói, trả lời câu hỏi', make: 'Tạo bài nghe mới',
      schema: obj({
        title: S_,
        lines: { type: 'array', items: obj({ who: { type: 'string', enum: ['M', 'F'] }, en: S_ }) },
        questions: { type: 'array', items: obj({ q: S_, options: { type: 'array', items: S_ }, answer: { type: 'integer', enum: [0, 1, 2, 3] } }) },
      }),
      prompt: (W, lv) => {
        const c = CEFR[lv];
        return 'Task: write a listening test. CEFR level ' + lv + ' (' + c.style + '). Contractions: ' + c.abbr + '.\n'
          + 'First a natural conversation between a man (M) and a woman (F), exactly ' + c.listen + ' lines. '
          + 'Then exactly 5 multiple-choice comprehension questions in English about the conversation. Each question has 4 options and '
          + '\'answer\' is the index (0-3) of the only correct option. Questions must need careful listening; wrong options must be clearly wrong.\n'
          + 'Use EVERY target word at least once in the conversation, exactly as given (do not change the form). Do not use brackets. '
          + 'All other words at or below level ' + lv + '.\n'
          + 'Target words: ' + wordList(W) + '.\n'
          + 'Return a short English title, the conversation lines and the questions.';
      },
    },
  };
  // Mức trần token AI được viết ra cho một bài (bài càng dài theo trình độ thì trần càng cao)
  function tokensFor(mode, level) {
    if (mode === 'reading') return /^A/.test(level) ? 2000 : /^B/.test(level) ? 3000 : 4000;
    if (mode === 'talk') return 2400;
    return 4000;
  }

  // ---------- Kiểm tra và chuẩn hóa bài AI trả về ----------
  const str = (x) => typeof x === 'string' && x.trim().length > 0;
  // AI không gửi nghĩa tiếng Việt nữa: mỗi câu/dòng có vi = '' (điền sau, khi người học chạm vào câu)
  function clean(mode, d) {
    if (!d || !str(d.title)) throw new AIError('bad', 'AI trả về bài không đầy đủ. Hãy thử lại.');
    const out = { title: d.title.trim() };
    if (mode === 'reading') {
      out.sentences = (d.sentences || []).map((s) => (s && typeof s === 'object' ? s.en : s)).filter(str).map((en) => ({ en: en.trim(), vi: '' }));
      if (out.sentences.length < 2) throw new AIError('bad', 'AI trả về bài đọc quá ngắn. Hãy thử lại.');
    } else if (mode === 'talk') {
      out.lines = (d.lines || []).filter((l) => l && str(l.en)).map((l) => ({ role: l.role === 'A' ? 'A' : 'Q', en: l.en.trim(), vi: '' }));
      if (out.lines.filter((l) => l.role === 'A').length < 1 || out.lines.length < 2) throw new AIError('bad', 'AI trả về hội thoại không đầy đủ. Hãy thử lại.');
    } else {
      out.lines = (d.lines || []).filter((l) => l && str(l.en)).map((l) => ({ who: l.who === 'F' ? 'F' : 'M', en: l.en.trim(), vi: '' }));
      out.questions = (d.questions || []).filter((q) => q && str(q.q) && Array.isArray(q.options) && q.options.length === 4 && q.options.every(str)
        && new Set(q.options.map((o) => o.trim().toLowerCase())).size === 4 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3)
        .map((q) => ({ q: q.q.trim(), options: q.options.map((o) => o.trim()), answer: q.answer }));
      if (out.lines.length < 2 || out.questions.length < 3) throw new AIError('bad', 'AI trả về bài nghe không đầy đủ. Hãy thử lại.');
    }
    return out;
  }

  // ---------- Bài đọc: [[từ]] → ô trống hiện nghĩa tiếng Việt, gõ từ tiếng Anh ----------
  const MARK = /\[\[([^[\]]+)\]\]/g;
  const strip = (t) => t.replace(MARK, '$1');
  function findWord(t, list) {
    const x = t.toLowerCase();
    return list.find((w) => { const en = w.en.toLowerCase(); return en === x || Gen.forms(en).includes(x); }) || null;
  }
  function clozeItems(d, ids) {
    const W = ids.map(getWord).filter(Boolean);
    const all = learnedWords();
    const used = new Set();
    const out = [];
    d.sentences.forEach((s) => {
      const parts = s.en.split(MARK); // chữ, từ, chữ, từ, …, chữ
      let text = parts[0];
      const boxes = [];
      for (let i = 1; i < parts.length; i += 2) {
        const m = parts[i].match(/^\s*(.*?)([.,!?;:"]*)\s*$/);
        const t = m ? m[1] : parts[i];
        const w = t && (findWord(t, W) || findWord(t, all));
        if (w) { boxes.push({ before: text, w, target: t }); text = m[2] || ''; } else text += parts[i];
        text += parts[i + 1];
      }
      if (!boxes.length) { out.push({ plain: text }); return; }
      boxes.forEach((b, k) => {
        const last = k === boxes.length - 1;
        out.push({ wordId: b.w.id, before: b.before, after: last ? text : '', join: !last, vi: b.w.vi, accept: [b.target, b.w.en], answer: b.target });
        used.add(b.w.id);
      });
    });
    // AI quên đánh dấu từ nào thì tự tìm từ đó trong các câu chưa có ô trống
    W.filter((w) => !used.has(w.id)).forEach((w) => {
      const k = out.findIndex((x) => x.plain && Gen.split(x.plain, w));
      if (k < 0) return;
      const p = Gen.split(out[k].plain, w);
      out[k] = { wordId: w.id, before: p.before, after: p.after, vi: w.vi, accept: [p.target, w.en], answer: p.target };
      used.add(w.id);
    });
    return out;
  }

  // ---------- Nghĩa tiếng Việt của một câu: chỉ tạo khi người học chạm vào câu đó ----------
  // Lưu vào it.data (và lên máy nếu bài còn được giữ) để lần sau không gọi AI nữa. Không dịch hàng loạt.
  const TR_SYSTEM = 'You translate English into natural, simple Vietnamese for a Vietnamese learner of English. Keep the exact meaning.';
  const trWait = new Map(); // câu đang chờ dịch: chạm nhiều lần cũng chỉ gọi AI một lần
  const viErr = (m) => Object.assign(new Error(m), { viMsg: m });
  function translateLine(item, text) {
    const d = item.data;
    const rows = (item.mode === 'reading' ? d.sentences : d.lines) || [];
    const row = rows.find((r) => (item.mode === 'reading' ? strip(r.en) : r.en) === text) || null;
    if (row && row.vi) return Promise.resolve(row.vi);
    const NO_NET = 'Cần internet để xem nghĩa';
    if (navigator.onLine === false) return Promise.reject(viErr(NO_NET));
    const k = item.id + '\n' + text;
    if (!trWait.has(k)) {
      trWait.set(k, ask('Translate this English sentence into Vietnamese:\n' + text, obj({ vi: S_ }), 150, undefined,
        { mode: 'translate', level: item.level, system: TR_SYSTEM, noThink: true })
        .then((r) => {
          const vi = r && str(r.vi) ? r.vi.trim() : '';
          if (!vi) throw new AIError('bad', 'Chưa dịch được câu này. Chạm lại để thử lại.');
          if (row) { row.vi = vi; if (getItem(item.id)) putItem(item); } // bài tạm đã làm xong (đã tự xóa) thì không lưu lại
          return vi;
        }, (e) => {
          const A = window.Anthropic || {};
          const offline = navigator.onLine === false || (typeof A.APIConnectionError === 'function' && e instanceof A.APIConnectionError && !(typeof A.APIConnectionTimeoutError === 'function' && e instanceof A.APIConnectionTimeoutError));
          if (offline) throw viErr(NO_NET);
          if (e && e.code === 'cut') throw viErr('Câu này dài quá, chưa dịch được.');
          throw viErr(explain(e) || 'Đã hủy.');
        })
        .catch((e) => { throw e && e.viMsg ? e : viErr(explain(e) || 'Chưa dịch được câu này. Chạm lại để thử lại.'); })
        .finally(() => trWait.delete(k)));
    }
    return trWait.get(k);
  }

  // ---------- Chạy bài ----------
  async function runItem(it) {
    if (it.mode === 'reading') return runReading(it);
    if (it.mode === 'talk') return runTalk(it);
    return runListen(it);
  }
  const saveRow = (it) => {
    const s = saveCtl(it);
    const b = el('button', { class: 'btn-soft sum-save' });
    const draw = () => { b.classList.toggle('on', s.get()); b.replaceChildren(el('span', { class: 'ico', html: s.get() ? ICON.bookmarkOn : ICON.bookmark }), el('span', {}, s.get() ? 'Đã lưu bài này' : 'Lưu bài này')); };
    b.onclick = () => { s.set(!s.get()); Sfx.play('tap'); draw(); };
    draw();
    return b;
  };
  async function runReading(it) {
    const d = it.data;
    const items = clozeItems(d, it.words);
    if (!items.some((x) => !x.plain)) { toast('Bài này không có ô trống nào để điền', '⚠️'); return; }
    const ex = Object.assign(make.cloze(items), { title: d.title, save: saveCtl(it) });
    const r = await Flow.runSession([ex]);
    const changes = Flow.applyResults(r);
    if (r.exited) { closeFlow(); return; }
    const right = r.credits.filter((c) => c.ok).length, total = r.credits.length;
    finished(it, total ? Math.round((100 * right) / total) : 0);
    markActive();
    const v = await Flow.summary({ icon: '📖', title: 'Xong bài đọc!', sub: d.title + ' · ' + it.level, stats: [['Ô điền đúng', right, '/' + total], ['Lên cấp', changes.length]],
      changes, confetti: right === total, extra: saveRow(it), alt: 'Xem bài đọc', btn: 'Xong' });
    if (v === 'alt') await Flow.readScreen({ title: '📖 ' + d.title, hint: (d.title_vi ? d.title_vi + '. ' : '') + 'Chạm vào câu để xem nghĩa, chạm vào từ để tra nghĩa.', lines: d.sentences.map((s) => ({ en: strip(s.en), vi: s.vi })), button: 'Xong',
      translate: (l) => translateLine(it, l.en) });
    closeFlow();
  }
  async function runTalk(it) {
    const d = it.data;
    const W = it.words.map(getWord).filter(Boolean);
    const ex = Object.assign(make.talk(d.title, d.lines.map((l) => [l.role === 'Q' ? 'A' : 'B', l.en, l.vi]), W), { save: saveCtl(it), translate: (l) => translateLine(it, l.en) });
    const r = await Flow.runSession([ex]);
    const changes = Flow.applyResults(r);
    if (r.exited) { closeFlow(); return; }
    finished(it, r.correct ? 100 : 0);
    markActive();
    const v = await Flow.summary({ icon: '💬', title: 'Xong hội thoại!', sub: d.title + ' · ' + it.level, stats: [['Câu đã nói', d.lines.filter((l) => l.role === 'A').length], ['Lên cấp', changes.length]],
      changes, confetti: !!r.correct, skipped: r.skipped, extra: saveRow(it), alt: 'Xem lời thoại', btn: 'Xong' });
    if (v === 'alt') await Flow.readScreen({ title: '💬 ' + d.title, hint: 'A: máy nói · B: bạn nói. Chạm vào câu để xem nghĩa.', lines: d.lines.map((l) => ({ en: l.en, vi: l.vi, who: l.role === 'Q' ? 'A' : 'B' })), button: 'Xong',
      translate: (l) => translateLine(it, l.en) });
    closeFlow();
  }
  // Nghe hội thoại: được nghe tối đa 3 lần (giọng nam / nữ khác nhau), rồi trả lời câu hỏi, không nghe lại được nữa
  function listenTest(it) {
    const d = it.data;
    return new Promise((resolve) => {
      const unBack = Native.onBack(() => done(false));
      let left = 3, heard = 0, playing = false;
      const done = (v) => { unBack(); playing = false; Voice.stop(); resolve(v ? heard : false); };
      const rate = /^A/.test(it.level) ? 0.85 : 0.95;
      const first = d.lines[0].who;
      const av = (who, n) => el('div', { class: 'lt-av ' + (who === 'F' ? 'f' : 'm') }, el('b', {}, n), el('small', {}, who === 'F' ? 'Nữ' : 'Nam'));
      const people = { [first]: av(first, '1'), [first === 'F' ? 'M' : 'F']: av(first === 'F' ? 'M' : 'F', '2') };
      const wave = window.Ex.wave();
      const count = el('span', {}, '');
      const main = el('button', { class: 'btn-main', disabled: true, onclick: () => done(true) }, 'Tiếp tục');
      const play = el('button', { class: 'lt-play', 'aria-label': 'Nghe hội thoại' }, el('span', { class: 'ico', html: ICON.speaker }));
      const draw = () => {
        count.textContent = playing ? 'Đang phát…' : left ? 'Bấm để nghe · còn ' + left + ' lượt' : 'Đã hết lượt nghe';
        play.disabled = playing || !left;
        node.classList.toggle('playing', playing);
      };
      play.onclick = async () => {
        if (playing || !left) return;
        playing = true; left--; draw();
        for (const l of d.lines) {
          if (!playing || !node.isConnected) return;
          Object.entries(people).forEach(([k, n]) => n.classList.toggle('on', k === l.who));
          await Voice.speak(l.en, rate, l.who === 'F' ? 1.25 : 0.8);
        }
        if (!node.isConnected) return;
        Object.values(people).forEach((n) => n.classList.remove('on'));
        playing = false; heard++;
        main.disabled = false;
        draw();
      };
      const node = el('div', { class: 'reader lt' },
        el('header', { class: 'ex-top' }, el('button', { class: 'icon-btn', onclick: () => done(false), 'aria-label': 'Đóng' }, el('span', { html: ICON.close })),
          el('div', { class: 'reader-title' }, '🎧 ' + d.title), el('span')),
        el('div', { class: 'reader-hint' }, 'Nghe đoạn hội thoại giữa 2 người. Bạn được nghe tối đa 3 lần, sau đó trả lời ' + d.questions.length + ' câu hỏi và không nghe lại được nữa.'),
        el('div', { class: 'lt-stage' }, el('div', { class: 'lt-people' }, Object.values(people)), wave, play, el('div', { class: 'lt-count' }, count)),
        el('footer', { class: 'ex-foot' }, main));
      draw();
      UI.openFlow(node);
    });
  }
  async function runListen(it) {
    const d = it.data;
    const heard = await listenTest(it);
    if (heard === false) { closeFlow(); return; }
    const n = d.questions.length;
    const qs = d.questions.map((q, i) => make.question({ q: q.q, options: shuffle(q.options.slice()), answer: q.options[q.answer] },
      { title: 'Câu ' + (i + 1) + '/' + n + ' · ' + d.title, save: saveCtl(it), oneCol: true }));
    const r = await Flow.runSession(qs, { retry: false });
    if (r.exited) { closeFlow(); return; }
    finished(it, r.answers ? Math.round((100 * r.correct) / r.answers) : 0);
    markActive();
    const v = await Flow.summary({ icon: '🎧', title: 'Xong bài nghe!', sub: d.title + ' · ' + it.level, stats: [['Câu đúng', r.correct, '/' + r.answers], ['Lượt đã nghe', heard, '/3']],
      confetti: r.correct === r.answers, extra: saveRow(it), alt: 'Xem lời thoại', btn: 'Xong' });
    if (v === 'alt') await Flow.readScreen({ title: '🎧 ' + d.title, hint: 'Lời thoại và câu trả lời đúng. Chạm vào câu để xem nghĩa.',
      lines: d.lines.map((l) => ({ en: l.en, vi: l.vi, who: l.who === d.lines[0].who ? 'A' : 'B' }))
        .concat(d.questions.map((q, i) => ({ en: (i + 1) + '. ' + q.q + ' → ' + q.options[q.answer], vi: '', tr: false }))), button: 'Xong',
      translate: (l) => translateLine(it, l.en) });
    closeFlow();
  }

  // ---------- Trang Bài tập tự chọn ----------
  const defaultLevel = () => { const s = remember('ai-level'); if (CEFR_LIST.includes(s)) return s; const l = currentLesson(); return l ? l.phase : 'A1'; };
  // Tự chọn tối đa 10 từ ở cấp Đã thuộc / Thông thạo (thiếu thì lấy thêm các từ cấp cao nhất đang có)
  function autoWords() {
    const ids = shuffle(poolIds());
    const hi = ids.filter((id) => levelOf(id) >= 4);
    if (hi.length >= 3) return hi.slice(0, MAX_WORDS);
    return hi.concat(ids.filter((id) => levelOf(id) < 4).sort((a, b) => levelOf(b) - levelOf(a))).slice(0, 5);
  }
  function workoutPage() {
    if (!poolIds().length) { toast('Chưa có từ để làm bài tập. Hãy học bài đầu tiên!', '📚'); return; }
    const card = (mode, i) => {
      const m = MODES[mode];
      const saved = itemsOf(mode).filter((x) => x.saved).length;
      return el('button', { class: 'vm-card c' + (i + 1), onclick: () => { Sfx.play('tap'); pg.dispose(); modePage(mode); } },
        el('span', { class: 'vm-ico' }, pic(m.icon)), el('b', {}, m.name), el('small', {}, m.sub), saved ? el('span', { class: 'vm-badge' }, '🔖 ' + saved) : null);
    };
    const key = getKey();
    const pg = page('Bài tập tự chọn', el('div', { class: 'vm' },
      el('p', { class: 'muted' }, 'AI tạo bài mới theo các từ bạn chọn và trình độ A0 – C2. Cần internet khi tạo bài.'),
      el('div', { class: 'vm-grid three' }, ['reading', 'talk', 'listen'].map(card)),
      key ? null : el('button', { class: 'ai-warn', onclick: () => { pg.dispose(); settingsPage({ back: workoutPage }); } },
        el('span', {}, '🔑'), el('div', {}, el('b', {}, 'Chưa có khóa API Claude'), el('small', {}, 'Bấm để nhập khóa trong Trợ lý AI')), el('span', { class: 'chev' }, '›'))), { fit: true });
  }
  function modePage(mode) {
    const m = MODES[mode];
    const reopen = () => modePage(mode);
    const list = el('div', { class: 'ai-list' });
    const draw = () => {
      const all = itemsOf(mode);
      const temp = all.filter((x) => !x.saved), saved = all.filter((x) => x.saved);
      const row = (it) => el('div', { class: 'ai-row' },
        el('button', { class: 'ai-row-main', onclick: () => { Sfx.play('tap'); UI.launch(pg, reopen, () => runItem(it)); } },
          el('span', { class: 'ai-lv' }, it.level),
          el('div', { class: 'ai-row-t' }, el('b', {}, it.data.title),
            el('small', {}, [it.data.title_vi, it.words.length + ' từ', new Date(it.created).toLocaleDateString('vi-VN')].filter(Boolean).join(' · ')
              + (it.last ? ' · làm lần cuối ' + it.last.score + '%' : ''))),
          el('span', { class: 'chev' }, '›')),
        el('button', { class: 'ai-del', 'aria-label': 'Xóa bài', onclick: async () => {
          if (!(await confirm('Xóa bài "' + it.data.title + '"?', 'Xóa', 'Hủy', true))) return;
          delItem(it.id); draw();
        } }, '🗑'));
      list.replaceChildren(...[
        temp.length ? el('div', { class: 'sec-head' }, el('h2', {}, 'Đang làm dở'), el('small', { class: 'muted' }, 'tự xóa khi làm xong')) : null,
        ...temp.map(row),
        el('div', { class: 'sec-head' }, el('h2', {}, 'Bài đã lưu'), el('small', { class: 'muted' }, saved.length + ' bài')),
        ...(saved.length ? saved.map(row) : [el('p', { class: 'muted center ai-empty' }, 'Chưa có bài nào được lưu. Khi làm bài, bấm biểu tượng 🔖 cạnh tiêu đề để giữ bài lại.')]),
      ].filter(Boolean));
    };
    draw();
    const pg = page(m.name, el('div', { class: 'ai-page' },
      el('button', { class: 'ai-big', onclick: () => { Sfx.play('tap'); createDialog(mode, pg, reopen); } },
        el('span', { class: 'ai-big-ico' }, pic(m.icon)), el('div', {}, el('b', {}, '✨ ' + m.make), el('small', {}, m.sub))),
      list), { back: workoutPage });
  }

  // Hộp tạo bài: chọn từ (tự chọn sẵn tối đa 10 từ cấp 4–5), chọn trình độ, bấm Tạo
  function createDialog(mode, pg, reopen) {
    const m = MODES[mode];
    let words = autoWords();
    let level = defaultLevel();
    let ctrl = null;
    const chips = el('div', { class: 'ai-chips' });
    const err = el('p', { class: 'ai-err', hidden: true });
    const go = el('button', { class: 'btn-main wide' }, 'Tạo');
    const drawChips = () => {
      chips.replaceChildren(...words.map((id) => {
        const w = getWord(id);
        return el('span', { class: 'ai-chip', style: { '--c': LEVELS[levelOf(id)].color } }, w.en,
          el('button', { 'aria-label': 'Bỏ từ ' + w.en, onclick: () => { words = words.filter((x) => x !== id); drawChips(); } }, '×'));
      }), el('button', { class: 'ai-chip add', onclick: () => pickWords(words, (ids) => { words = ids; drawChips(); }) }, words.length ? '＋ Đổi từ' : '＋ Chọn từ'));
      go.disabled = !words.length || !!ctrl;
    };
    const showErr = (msg) => { err.textContent = msg || ''; err.hidden = !msg; };
    const busy = (on) => {
      go.disabled = on || !words.length;
      go.classList.toggle('busy', on); // vòng xoay và chữ nằm giữa nút, cách nhau một khoảng
      go.replaceChildren(...(on ? [el('span', { class: 'spin' }), el('span', {}, 'Đang tạo bài…')] : [el('span', {}, 'Tạo')]));
      cancel.hidden = !on;
    };
    const cancel = el('button', { class: 'btn-ghost wide', hidden: true, onclick: () => { if (ctrl) ctrl.abort(); } }, 'Hủy');
    go.onclick = async () => {
      showErr('');
      if (navigator.onLine === false) { showErr('Không có internet. Hãy bật mạng rồi bấm Tạo lại.'); toast('Không có internet', '📵'); return; }
      if (!getKey()) { showErr('Chưa có khóa API Claude. Vào Cài đặt → Trợ lý AI để nhập khóa.'); return; }
      remember('ai-level', level);
      ctrl = new AbortController();
      busy(true);
      try {
        const W = words.map(getWord).filter(Boolean);
        const data = clean(mode, await ask(m.prompt(W, level), m.schema, tokensFor(mode, level), ctrl.signal, { mode, level }));
        const it = { id: 'ai' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), mode, level, words: words.slice(), data, created: Date.now(), saved: false, done: false };
        if (mode === 'reading' && !clozeItems(data, it.words).some((x) => !x.plain)) throw new AIError('bad', 'AI chưa dùng từ nào bạn chọn. Hãy thử lại.');
        putItem(it);
        ctrl = null;
        sh.close();
        Sfx.play('pop');
        UI.launch(pg, reopen, () => runItem(it));
      } catch (e) {
        ctrl = null;
        busy(false);
        const msg = explain(e);
        if (msg) showErr(msg);
        if (e && e.code === 'nokey') return;
      }
    };
    const sh = sheet(m.make, el('div', { class: 'setup ai-setup' },
      el('div', { class: 'field-label' }, 'Từ cần dùng (tối đa ' + MAX_WORDS + ')'),
      el('p', { class: 'muted small' }, 'Đã chọn sẵn các từ ở cấp Đã thuộc và Thông thạo. Có thể đổi sang bất kỳ từ nào trong Từ điển.'),
      chips,
      el('div', { class: 'field-label' }, 'Trình độ'),
      segmented(CEFR_LIST.map((v) => ({ value: v, label: v })), level, (v) => { level = v; }),
      err, go, cancel), { cls: 'ai-sheet', onClose: () => { if (ctrl) ctrl.abort(); } });
    drawChips();
  }
  // Chọn từ trong Từ điển (tối đa 10 từ)
  function pickWords(current, onDone) {
    const sel = new Set(current);
    let q = '';
    const list = el('div', { class: 'pick-list' });
    const head = el('b', {}, '');
    const input = el('input', { class: 'field', type: 'search', placeholder: 'Tìm từ tiếng Anh hoặc tiếng Việt…' });
    const all = poolIds().map(getWord).sort((a, b) => levelOf(b.id) - levelOf(a.id) || a.en.localeCompare(b.en));
    const draw = () => {
      head.textContent = 'Đã chọn ' + sel.size + '/' + MAX_WORDS;
      const fq = fold(q);
      list.replaceChildren(...all.filter((w) => !fq || fold(w.en).includes(fq) || fold(w.vi).includes(fq)).slice(0, 300).map((w) => el('button', {
        class: 'pick-row' + (sel.has(w.id) ? ' on' : ''),
        onclick: () => {
          if (sel.has(w.id)) sel.delete(w.id);
          else if (sel.size >= MAX_WORDS) { toast('Chọn tối đa ' + MAX_WORDS + ' từ', '☝️'); return; } else sel.add(w.id);
          Sfx.play('tap'); draw();
        } }, el('span', { class: 'pick-box' }, sel.has(w.id) ? '✓' : ''), el('div', { class: 'pick-t' }, el('b', {}, w.en), el('small', {}, w.vi)),
        el('span', { class: 'lvl-chip', style: { '--c': LEVELS[levelOf(w.id)].color } }, LEVELS[levelOf(w.id)].name))));
    };
    input.addEventListener('input', () => { q = input.value; draw(); });
    draw();
    const sh = sheet('Chọn từ', el('div', { class: 'pick' }, el('div', { class: 'pick-head' }, head,
      el('button', { class: 'chip-btn', onclick: () => { sel.clear(); autoWords().forEach((id) => sel.add(id)); draw(); } }, '↻ Tự chọn')),
    input, list, el('button', { class: 'btn-main wide', onclick: () => { onDone([...sel]); sh.close(); } }, 'Xong')), { cls: 'pick-sheet' });
  }

  // ---------- Cài đặt → Trợ lý AI ----------
  const USE_NAMES = { reading: 'Bài đọc', talk: 'Hội thoại', listen: 'Nghe hội thoại', translate: 'Dịch câu', test: 'Kiểm tra khóa', exam: 'Bài kiểm tra', 'exam-fb': 'Nhận xét bài viết' };
  // Danh sách đơn giản: mỗi lần gọi AI gần đây dùng bao nhiêu token (mới nhất ở trên)
  function usageList() {
    const all = loadUsage().slice().reverse();
    const when = (t) => new Date(t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
    const rows = all.map((r) => el('div', { class: 'use-row' },
      el('div', { class: 'use-t' }, el('b', {}, (USE_NAMES[r.mode] || r.mode) + (r.level ? ' · ' + r.level : '')), el('small', {}, when(r.at))),
      el('div', { class: 'use-n' }, r.in + ' vào · ' + r.out + ' ra' + (r.think ? ' 💭' : '') + (r.stop === 'max_tokens' ? ' ✂️' : ''))));
    const flags = all.some((r) => r.think || r.stop === 'max_tokens')
      ? el('p', { class: 'muted small' }, [all.some((r) => r.think) ? '💭 = AI tự suy nghĩ trước khi viết, phần này cũng tính vào token ra.' : '',
        all.some((r) => r.stop === 'max_tokens') ? '✂️ = bị cắt vì chạm mức trần token.' : ''].filter(Boolean).join(' ')) : null;
    const sh = sheet(MAX_USAGE + ' lần gọi AI gần nhất', el('div', { class: 'use-list' },
      el('p', { class: 'muted small' }, 'Token vào: phần app gửi cho AI. Token ra: phần AI viết ra (đắt gấp 5 lần token vào). Chỉ lưu trên máy này.'),
      rows.length ? el('div', { class: 'use-rows' }, rows) : el('p', { class: 'muted center' }, 'Chưa có lần gọi nào.'), flags,
      el('button', { class: 'btn-main wide', onclick: () => sh.close() }, 'Đóng')), { cls: 'use-sheet' });
  }
  function settingsPage(opts) {
    opts = opts || {};
    const status = el('div', { class: 'ai-status' });
    const input = el('input', { class: 'field', type: 'password', placeholder: 'sk-ant-…', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
    const eye = el('button', { class: 'chip-btn', onclick: () => { input.type = input.type === 'password' ? 'text' : 'password'; eye.textContent = input.type === 'password' ? '👁 Hiện' : '🙈 Ẩn'; } }, '👁 Hiện');
    const msg = el('p', { class: 'ai-err', hidden: true });
    const note = (t, ok) => { msg.textContent = t; msg.hidden = !t; msg.classList.toggle('ok', !!ok); };
    const test = el('button', { class: 'btn-soft wide' }, 'Kiểm tra khóa');
    const del = el('button', { class: 'btn-soft wide danger' }, 'Xóa khóa khỏi máy');
    const draw = () => {
      const k = getKey();
      status.replaceChildren(el('span', {}, k ? '✅' : '🔑'), el('div', {}, el('b', {}, k ? 'Đã có khóa' : 'Chưa có khóa'), el('small', {}, k ? maskKey(k) : 'Nhập khóa để dùng Bài tập tự chọn')));
      test.hidden = del.hidden = !k;
    };
    const saveBtn = el('button', { class: 'btn-main wide', onclick: () => {
      const v = input.value.trim();
      if (!v) { note('Hãy dán khóa vào ô trên trước.'); return; }
      if (!/^sk-ant-/.test(v) || /\s/.test(v)) { note('Khóa API Claude thường bắt đầu bằng "sk-ant-" và không có dấu cách.'); return; }
      setKey(v); input.value = ''; note('Đã lưu khóa trên máy này.', true); Sfx.play('pop'); draw();
    } }, 'Lưu khóa');
    // Số token đã dùng (chỉ đọc từ máy này)
    const usage = el('div', { class: 'ai-usage' });
    const drawUsage = () => {
      const all = loadUsage();
      const last = all.slice().reverse().find((r) => MODES[r.mode] || r.mode === 'exam');
      usage.replaceChildren(el('span', {}, last ? 'Lần tạo gần nhất: ' + last.in + ' token vào, ' + last.out + ' token ra' : 'Chưa tạo bài nào bằng AI.'),
        all.length ? el('button', { class: 'chip-btn', onclick: usageList }, 'Xem ' + MAX_USAGE + ' lần gần nhất') : null);
    };
    test.onclick = async () => {
      if (navigator.onLine === false) { note('Không có internet.'); return; }
      test.disabled = true; test.replaceChildren(el('span', { class: 'spin' }), el('span', {}, 'Đang kiểm tra…'));
      try {
        await ask('Reply with ok = true.', obj({ ok: { type: 'boolean' } }), 300, undefined, { mode: 'test' });
        note('Khóa dùng được. Bạn có thể tạo bài trong Bài tập tự chọn.', true);
      } catch (e) { note(explain(e) || 'Đã hủy.'); }
      test.disabled = false; test.textContent = 'Kiểm tra khóa';
      drawUsage();
    };
    del.onclick = async () => {
      if (!(await confirm('Xóa khóa API khỏi máy này? Bài đã tạo vẫn còn.', 'Xóa', 'Hủy', true))) return;
      setKey(''); note('Đã xóa khóa.', true); draw();
    };
    draw();
    drawUsage();
    page('Trợ lý AI', el('div', { class: 'setup ai-set' },
      el('p', { class: 'muted' }, 'Bài tập tự chọn dùng AI Claude Haiku 5.5 để tạo bài đọc, hội thoại và bài nghe theo các từ bạn chọn. Cần internet khi tạo bài và khóa API của riêng bạn.'),
      status,
      el('div', { class: 'field-label' }, 'Khóa API Claude'),
      el('div', { class: 'ai-key-row' }, input, eye),
      saveBtn, msg, test, del, usage,
      el('div', { class: 'tip ai-help' }, el('div', { class: 'tip-t' }, '🔒 Khóa được giữ thế nào?'),
        el('div', { class: 'tip-b' }, 'Khóa chỉ lưu trên máy này, không nằm trong mã sao lưu và không gửi đi đâu ngoài máy chủ của Claude khi tạo bài. '
          + 'Đừng chia sẻ khóa cho người khác. Nếu lỡ để lộ, hãy xóa khóa đó và tạo khóa mới.')),
      el('div', { class: 'tip ai-help' }, el('div', { class: 'tip-t' }, '🗝️ Cách lấy khóa'),
        el('div', { class: 'tip-b' }, '1. Vào platform.claude.com và đăng nhập.\n2. Mục Billing: nạp tiền (ví dụ 5 USD).\n3. Mục API Keys: bấm Create Key, chép khóa.\n4. Dán khóa vào ô trên rồi bấm Lưu khóa.\nMỗi bài thường tốn chưa tới 0,002 USD.'))), opts.back ? { back: opts.back } : undefined);
  }

  window.AI = { workoutPage, modePage, settingsPage, getKey, setKey, loadItems, itemsOf, clozeItems, clean, explain, translateLine, tokensFor, loadUsage, MODES, CEFR_LIST,
    // dùng chung cho Bài tập kiểm tra (exam.js)
    ask, AIError, CEFR, wordList, obj, S_, defaultLevel, remember, saveRow };
})();
