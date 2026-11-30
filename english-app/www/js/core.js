/*
 * LÕI: tiện ích DOM, lưu tiến độ (trên máy, không cần tài khoản), 5 mức ghi nhớ,
 * đọc thành tiếng (giọng máy) và nhận diện giọng nói (Vosk – mã nguồn mở).
 */
(function () {
  'use strict';
  const C = window.COURSE;
  const DAY = 86400000;
  const KEY = 'hoc-tieng-anh-v1';
  // Số ngày chờ trước khi ôn lại, theo mức MỚI đạt được
  const GAP = { 2: 0, 3: 1, 4: 3, 5: 14 };

  // ---------- Tiện ích ----------
  const $ = (s, r = document) => r.querySelector(s);
  function el(tag, props, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v; // chỉ dùng cho biểu tượng SVG cố định
      else if (k === 'hidden') n.hidden = !!v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (k === 'style') Object.assign(n.style, v);
      else n.setAttribute(k, v === true ? '' : String(v));
    }
    for (const kid of kids.flat()) {
      if (kid === null || kid === undefined || kid === false) continue;
      n.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    }
    return n;
  }
  const rnd = (n) => Math.floor(Math.random() * n);
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const norm = (s) => (s || '').toLowerCase().replace(/[’`]/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim();

  function lev(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }
  const wordEq = (x, y) => x === y || lev(x, y) / Math.max(x.length, y.length) <= 0.25;
  // Điểm phát âm (%): số từ đọc đúng theo thứ tự, so khớp gần đúng
  function speechScore(expected, heard) {
    const a = norm(expected).split(' ').filter(Boolean);
    const b = norm(heard).split(' ').filter(Boolean);
    if (!a.length) return 0;
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      dp[i][j] = wordEq(a[i - 1], b[j - 1]) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
    return Math.round((100 * dp[m][n]) / m);
  }

  // ---------- Lưu trữ ----------
  const blank = () => ({
    v: 1, words: {}, extra: [], lessonsDone: [], lessonDay: '', days: {},
    streak: { count: 0, last: '' }, gram: {}, stars: {}, recent: [], goal: 15, lastStory: '',
  });
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return Object.assign(blank(), JSON.parse(raw));
    } catch (e) { /* máy không cho lưu: dùng tạm */ }
    return blank();
  }
  const S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* bỏ qua */ } }
  function resetAll() { Object.assign(S, blank()); save(); }

  const pad = (n) => String(n).padStart(2, '0');
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  function today() {
    const k = dayKey();
    if (!S.days[k]) S.days[k] = { sec: 0, newWords: 0, reviewed: 0, grammar: 0, ok: 0, total: 0, lessons: 0 };
    return S.days[k];
  }
  function addSeconds(s) { today().sec += s; save(); }
  function markActive() {
    const k = dayKey();
    if (S.streak.last === k) return;
    const y = dayKey(new Date(Date.now() - DAY));
    S.streak.count = S.streak.last === y ? S.streak.count + 1 : 1;
    S.streak.last = k;
    save();
  }
  function accuracy() {
    if (!S.recent.length) return null;
    return Math.round((100 * S.recent.reduce((a, b) => a + b, 0)) / S.recent.length);
  }

  // ---------- Kho từ ----------
  const INDEX = new Map();
  C.lessons.forEach((les) => les.words.forEach((w, i) => {
    const id = `L${les.no}-${i + 1}`;
    INDEX.set(id, { ...w, id, lessonNo: les.no, lessonId: les.id, lessonTitle: les.title, grammarId: les.grammarId, extra: false });
  }));
  function syncExtra() {
    S.extra.forEach((w) => INDEX.set(w.id, { ...w, extra: true }));
  }
  syncExtra();
  const getWord = (id) => INDEX.get(id);
  const lessonWords = (no) => C.lessons.find((l) => l.no === no).words.map((_, i) => INDEX.get(`L${no}-${i + 1}`));
  const levelOf = (id) => (S.words[id] && S.words[id].level) || 1;
  function learnedIds() {
    return Object.keys(S.words).filter((id) => S.words[id].level >= 2 && INDEX.has(id));
  }
  function learnedWords() { return learnedIds().map((id) => INDEX.get(id)); }
  function introduceLesson(no) {
    const now = Date.now();
    let n = 0;
    lessonWords(no).forEach((w) => {
      if (!S.words[w.id]) { S.words[w.id] = { level: 2, due: now, ok: 0, bad: 0 }; n++; }
    });
    today().newWords += n;
    S.lessonDay = dayKey();
    save();
  }
  // Ghi kết quả: mode 'review' thì thay đổi mức, mode 'learn' chỉ đếm
  function grade(id, ok, mode) {
    const t = today();
    t.total++;
    if (ok) t.ok++;
    S.recent.push(ok ? 1 : 0);
    if (S.recent.length > 100) S.recent.shift();
    const st = S.words[id] || (S.words[id] = { level: 2, due: Date.now(), ok: 0, bad: 0 });
    if (mode === 'review') {
      t.reviewed++;
      if (ok) {
        st.level = Math.min(5, st.level + 1);
        st.due = Date.now() + GAP[st.level] * DAY;
        st.ok++;
      } else {
        st.bad++;
        st.due = Date.now(); // sai: giữ nguyên mức, ôn lại sớm
      }
    } else {
      ok ? st.ok++ : st.bad++;
    }
    save();
  }
  // Chọn 20 từ ôn: đến hạn trước, mức thấp trước, còn lại ngẫu nhiên
  function pickReview(n = 20) {
    const now = Date.now();
    const ids = learnedIds();
    const byLevel = (a, b) => S.words[a].level - S.words[b].level;
    const due = shuffle(ids.filter((id) => S.words[id].due <= now)).sort(byLevel);
    const later = shuffle(ids.filter((id) => S.words[id].due > now)).sort(byLevel);
    return due.concat(later).slice(0, n);
  }

  // ---------- Bài học & ngữ pháp ----------
  const levelNo = () => 1 + Math.floor(S.lessonsDone.length / 3);
  const nextLesson = () => C.lessons.find((l) => !S.lessonsDone.includes(l.id)) || null;
  const grammarOf = (id) => C.grammar.find((g) => g.id === id);
  const learnedGrammar = () => C.grammar.filter((g) => S.gram[g.id]);

  // ---------- Đọc thành tiếng & nhận diện giọng nói ----------
  const Voice = {
    state: 'unknown', // unknown | loading | ready | missing | error
    _model: null,
    _finish: null,
    plugin() {
      const P = window.Capacitor && window.Capacitor.Plugins;
      return (P && P.TextToSpeech) || null;
    },
    speak(text, rate) {
      rate = rate || 0.9;
      return new Promise((resolve) => {
        let finished = false;
        const finish = () => { if (!finished) { finished = true; clearTimeout(guard); resolve(); } };
        const guard = setTimeout(finish, 5000 + text.length * 150);
        const p = this.plugin();
        try {
          if (p) { p.speak({ text, lang: 'en-US', rate, pitch: 1.0, volume: 1.0, category: 'ambient' }).then(finish, finish); return; }
          if ('speechSynthesis' in window) {
            speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'en-US'; u.rate = rate;
            u.onend = finish; u.onerror = finish;
            speechSynthesis.speak(u);
            return;
          }
        } catch (e) { /* bỏ qua lỗi âm thanh */ }
        finish();
      });
    },
    stop() {
      try { const p = this.plugin(); if (p && p.stop) p.stop(); } catch (e) { /* bỏ qua */ }
      try { speechSynthesis.cancel(); } catch (e) { /* bỏ qua */ }
    },
    async model() {
      if (this._model) return this._model;
      if (this.state === 'missing' || this.state === 'error') return null;
      if (!window.Vosk) { this.state = 'missing'; return null; }
      try {
        const r = await fetch('model/model.tar.gz', { method: 'HEAD', cache: 'no-store' });
        if (!r.ok) { this.state = 'missing'; return null; }
      } catch (e) { this.state = 'missing'; return null; }
      this.state = 'loading';
      try {
        this._model = await window.Vosk.createModel('model/model.tar.gz');
        this.state = 'ready';
        return this._model;
      } catch (e) { this.state = 'error'; return null; }
    },
    // Trả về: chuỗi (đã nghe), null (chưa có mô hình), {error} (không có micro)
    async listen(maxMs) {
      const model = await this.model();
      if (!model) return null;
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } });
      } catch (e) { return { error: 'mic' }; }
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const rec = new model.KaldiRecognizer();
      const src = ctx.createMediaStreamSource(stream);
      const node = ctx.createScriptProcessor(4096, 1, 1);
      return new Promise((resolve) => {
        let last = '', finished = false, timer = null;
        const finish = (text) => {
          if (finished) return;
          finished = true;
          clearTimeout(timer);
          Voice._finish = null;
          try { node.disconnect(); src.disconnect(); } catch (e) { /* bỏ qua */ }
          try { rec.remove(); } catch (e) { /* bỏ qua */ }
          stream.getTracks().forEach((t) => t.stop());
          ctx.close().catch(() => {});
          resolve(text || '');
        };
        rec.on('result', (m) => finish((m.result && m.result.text) || last));
        rec.on('partialresult', (m) => { last = (m.result && m.result.partial) || last; });
        node.onaudioprocess = (e) => { try { rec.acceptWaveform(e.inputBuffer); } catch (err) { /* bỏ qua khung lỗi */ } };
        src.connect(node);
        node.connect(ctx.destination);
        Voice._finish = () => { try { rec.retrieveFinalResult(); } catch (e) { finish(last); } };
        timer = setTimeout(() => {
          try { rec.retrieveFinalResult(); } catch (e) { finish(last); }
          setTimeout(() => finish(last), 700);
        }, maxMs);
      });
    },
    cancelListen() { if (this._finish) this._finish(); },
  };

  window.Core = {
    C, DAY, GAP, $, el, rnd, shuffle, norm, speechScore,
    S, save, resetAll, dayKey, today, addSeconds, markActive, accuracy,
    INDEX, getWord, syncExtra, lessonWords, levelOf, learnedIds, learnedWords,
    introduceLesson, grade, pickReview, levelNo, nextLesson, grammarOf, learnedGrammar,
    Voice,
  };
})();
