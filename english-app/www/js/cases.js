/* Vụ án (tab Truyện): truyện trinh thám kể bằng tin nhắn. Nội dung viết sẵn ở js/content/cases-*.js, chơi được khi không có mạng.
   Phần "Luật chơi" không đụng tới giao diện, để scripts/check-cases.mjs chạy thử được mọi thứ tự hỏi. */
(() => {
  const { C, S } = window.Core;

  // ================= Luật chơi =================
  const TITLES = ['Mr', 'Mrs', 'Miss', 'Ms', 'Dr', 'Professor', 'Father', 'Mother', 'Grandfather', 'Grandmother']; // không phải tên riêng
  const keyOf = (p, q) => p.id + '.' + q.id;
  // step: intro (mở đầu), ask (điều tra), solve (giải mã), wrong (kết luận sai), end (đoạn kết), done (đã giải). at: số tin đã hiện. who: người đang hỏi.
  const fresh = (old) => ({ step: 'intro', at: 0, asked: [], clues: [], who: '', twist: false, tries: 0, solved: !!(old && old.solved) });
  const cluesOf = (c) => c.people.flatMap((p) => p.asks.filter((q) => q.clue).map((q) => ({ ...q.clue, who: p.id, ask: keyOf(p, q) })));
  const cluesOfPerson = (p) => p.asks.filter((q) => q.clue).map((q) => q.clue.id);
  const isAsked = (st, p, q) => st.asked.includes(keyOf(p, q));
  const isOpen = (st, q) => (q.need || []).every((k) => st.clues.includes(k));
  const got = (p, st) => cluesOfPerson(p).filter((k) => st.clues.includes(k)).length;
  const missing = (c, st) => cluesOf(c).filter((k) => !st.clues.includes(k.id)).length;
  const canSolve = (c, st) => missing(c, st) === 0;
  // Biến cố: kể khi đã có từ một nửa số manh mối, đúng một lần
  const twistDue = (c, st) => !st.twist && st.clues.length * 2 >= cluesOf(c).length;
  // Hỏi một câu: ghi lại câu đã hỏi, manh mối (nếu có) và cho biết những câu vừa được mở khóa
  function ask(c, st, p, q) {
    if (isAsked(st, p, q) || !isOpen(st, q)) return null;
    const locked = lockedAsks(c, st);
    st.asked.push(keyOf(p, q));
    const clue = q.clue && !st.clues.includes(q.clue.id) ? q.clue : null;
    if (clue) st.clues.push(clue.id);
    const now = lockedAsks(c, st);
    return { clue, opened: locked.filter((k) => !now.includes(k)) };
  }
  const lockedAsks = (c, st) => c.people.flatMap((p) => p.asks.filter((q) => !isOpen(st, q)).map((q) => keyOf(p, q)));
  // Bảng nghĩa khi chơi: A0, A1 chỉ dùng bảng riêng của vụ án; từ A2 thêm bảng từ chung của các vụ án
  const glossFor = (c) => (/^A[01]$/.test(c.level) ? { ...c.gloss } : { ...(C.caseWords || {}), ...c.gloss });
  const namesOf = (c) => [...new Set([...c.people.flatMap((p) => p.name.split(/[^A-Za-z']+/)), ...(c.names || [])])].filter((n) => n && !TITLES.includes(n));

  // Bỏ câu hỏi, manh mối đã lưu mà bản app mới không còn (khi nội dung vụ án được sửa)
  function tidy(c, st) {
    const asks = new Set(c.people.flatMap((p) => p.asks.map((q) => keyOf(p, q))));
    const clues = new Set(cluesOf(c).map((k) => k.id));
    st.asked = (st.asked || []).filter((k) => asks.has(k));
    st.clues = (st.clues || []).filter((k) => clues.has(k));
    if (!c.people.some((p) => p.id === st.who)) st.who = '';
    return st;
  }
  // Câu hỏi vừa mở khóa nhờ manh mối của người khác mà chưa hỏi: báo ở danh sách nhân vật
  const newAsks = (p, st) => p.asks.filter((q) => (q.need || []).length && isOpen(st, q) && !isAsked(st, p, q)).length;

  const Rules = { fresh, keyOf, cluesOf, cluesOfPerson, isAsked, isOpen, got, missing, canSolve, twistDue, ask, lockedAsks, newAsks, tidy, glossFor, namesOf };

  // ================= Dùng chung cho các màn hình =================
  const { el, pic, save, Sfx, Voice, Native, shuffle, markActive, buzz } = window.Core;
  const { ICON } = window.Ex;
  const { toast, confirm, sheet, page, closeFlow } = window.UI;
  const Flow = window.Flow;
  const PITCH = { F: 1.25, M: 0.8 };  // giọng nữ cao hơn, giọng nam trầm hơn; lời kể đọc giọng thường
  const PACE = { A0: 520, A1: 470, A2: 420, B1: 360, B2: 330, C1: 300, C2: 290 };  // thời gian chờ cho mỗi từ (mili giây)
  const LOCK = '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.6" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const LENS = '<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.8" fill="rgba(170,215,255,.3)" stroke="currentColor" stroke-width="2.7"/><path d="M15.2 15.2l5.6 5.6" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>';
  const BOOK = '<svg viewBox="0 0 24 24"><path d="M6.5 3.5H18a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 8h3M3.5 12h3M3.5 16h3M10.5 8.5h5M10.5 12h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const state = (c) => S.cases[c.id];
  const person = (c, id) => c.people.find((p) => p.id === id);
  const countWords = (t) => t.split(/\s+/).filter(Boolean).length;
  const bottom = (box, smooth) => box.scrollTo({ top: box.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });

  // Đang nghe, đang xem nghĩa hoặc đang mở Sổ manh mối thì tin nhắn mới chờ, không tự trôi
  let holdUntil = 0;
  const hold = (ms) => { holdUntil = Math.max(holdUntil, Date.now() + ms); };
  const holding = () => Date.now() < holdUntil || !!document.querySelector('.case-page .playing, .sheet-back, .modal');

  const lens = () => el('span', { class: 'ico', html: LENS });
  const tally = (p, st) => el('span', { class: 'cs-count', 'aria-label': 'Manh mối' }, lens(), got(p, st) + '/' + cluesOfPerson(p).length);
  function ico(svg, label, fn, cls) {
    const b = el('button', { class: 'sp-ico' + (cls ? ' ' + cls : ''), 'aria-label': label, title: label, onclick: (e) => { e.stopPropagation(); fn(b); } }, el('span', { class: 'ico', html: svg }));
    return b;
  }
  let playSeq = 0;
  async function play(btn, text, pitch) {
    const t = ++playSeq;
    const again = btn.classList.contains('playing');
    quiet();
    if (again) return; // chạm lần nữa để dừng đọc
    btn.classList.add('playing');
    await Voice.speak(text, undefined, pitch);
    if (t === playSeq) btn.classList.remove('playing');
  }
  function quiet() {
    document.querySelectorAll('.playing').forEach((x) => x.classList.remove('playing'));
    Voice.stop();
  }
  // Câu tiếng Anh chạm được từng từ, kèm nút nghe và nút dịch (nghĩa mặc định ẩn)
  function talkBits(line, pitch) {
    const vi = el('div', { class: 'bb-vi', hidden: true }, line.vi);
    return [el('div', { class: 'bb-text' }, Flow.wordNodes(line.en)), vi,
      el('div', { class: 'bb-tools' }, ico(ICON.speaker, 'Nghe', (b) => play(b, line.en, pitch)),
        ico(ICON.translate, 'Dịch', (b) => {
          vi.hidden = !vi.hidden;
          b.classList.toggle('on', !vi.hidden);
          if (vi.hidden) return;
          hold(1500 + countWords(line.vi) * 280); // để kịp đọc nghĩa trước khi tin mới hiện
          b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }))];
  }
  const bubble = (line, o) => el('div', { class: 'bb ' + (o.right ? 'right' : 'left') + (o.cls ? ' ' + o.cls : '') }, o.tag ? el('div', { class: 'cs-tag' }, o.tag) : null, talkBits(line, o.pitch));
  const tell = (line) => bubble(line, { cls: 'tell' });
  const clueCard = (k) => el('div', { class: 'cs-clue' }, el('div', { class: 'cs-tag' }, lens(), 'New clue'), talkBits(k));

  // Kể lần lượt từng tin: "đang gõ…" rồi tới tin nhắn, chờ theo độ dài câu. Chạm khung chat để hiện ngay tin kế tiếp.
  // items: [{ make: () => Node, words, right, now (hiện luôn, không gõ), then (chạy khi đã hiện) }]
  // typing: chữ cạnh ba chấm (khung hỏi chuyện dùng tiếng Anh, phần kể chuyện dùng tiếng Việt)
  function teller(c, chat, typing) {
    let wake = null;
    const alive = () => chat.isConnected;
    const rest = (ms) => new Promise((ok) => {
      let left = ms;
      const end = (tapped) => { clearInterval(t); wake = null; ok(tapped); };
      const t = setInterval(() => {
        if (!alive()) { end(false); return; }
        if (holding()) { left = Math.max(left, 1000); return; }
        left -= 100;
        if (left <= 0) end(false);
      }, 100);
      wake = () => end(true);
    });
    const skip = () => { if (wake) wake(); };
    chat.addEventListener('click', (e) => { if (e.target.closest('.tok')) hold(2600); }, true);
    chat.addEventListener('click', skip);
    async function run(items) {
      let tapped = false;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (!tapped && !it.now) {
          const dots = el('div', { class: 'bb left cs-typing' + (it.cls ? ' ' + it.cls : ''), 'aria-label': 'Đang gõ' }, el('i'), el('i'), el('i'), el('span', {}, typing || 'đang gõ…'));
          chat.append(dots);
          bottom(chat, true);
          await rest(Math.min(1700, 600 + it.words * 55));
          dots.remove();
        }
        if (!alive()) return false;
        const n = it.make();
        n.classList.add('new');
        chat.append(n);
        bottom(chat, true);
        if (it.then) it.then();
        tapped = i < items.length - 1 ? await rest(it.now ? 500 : 500 + it.words * PACE[c.level]) : false;
        if (!alive()) return false;
      }
      return true;
    }
    return { run, skip };
  }
  const hintBar = (tl, text) => el('button', { class: 'cs-hint', onclick: () => tl.skip() }, text || 'Chạm màn hình để hiện ngay');

  // ================= Khung trang =================
  let cur = null;
  function show(c, title, body, back) {
    if (cur) cur.dispose();
    quiet();
    holdUntil = 0;
    cur = page(title, body, { fit: true, back, right: noteBtn(c) });
    cur.root.classList.add('case-page');
    return cur;
  }
  const head = (a, b, face) => el('span', { class: 'cs-h' }, face || null, el('span', {}, el('b', {}, a), b ? el('small', {}, b) : null));
  function leave() {
    if (cur) cur.dispose();
    cur = null;
    quiet();
    Flow.useGloss(null);
    closeFlow();
  }
  function noteBtn(c) {
    const n = state(c).clues.length;
    return el('button', { class: 'icon-btn cs-note', 'aria-label': 'Sổ manh mối', title: 'Sổ manh mối', onclick: () => notebook(c) }, el('span', { html: BOOK }), n ? el('em', {}, String(n)) : null);
  }
  const redrawNote = (c) => { const b = cur && cur.root.querySelector('.cs-note'); if (b) b.replaceWith(noteBtn(c)); };

  // ================= Sổ manh mối =================
  function notebook(c) {
    const st = state(c);
    const all = cluesOf(c);
    Sfx.play('open');
    sheet('Sổ manh mối · ' + st.clues.length + '/' + all.length, el('div', { class: 'cs-book' }, c.people.map((p) => {
      const have = all.filter((k) => k.who === p.id && st.clues.includes(k.id));
      const left = cluesOfPerson(p).length - have.length;
      return el('section', {}, el('header', {}, el('span', { class: 'cs-face' }, pic(p.icon)), el('b', {}, p.name), el('small', {}, have.length + '/' + (have.length + left))),
        have.map((k) => el('div', { class: 'cs-item' }, talkBits(k))),
        left ? el('p', { class: 'cs-left' }, have.length ? 'Còn ' + left + ' manh mối chưa tìm ra.' : 'Chưa có manh mối nào từ người này.') : null);
    })), { cls: 'cs-sheet', onClose: quiet });
  }

  // ================= Kể chuyện: mở đầu, biến cố, đoạn kết =================
  // o: { sub (dòng nhỏ dưới tên vụ án), lines, mission, from (số tin đã hiện), seen(n), btn, next, back }
  function scene(c, o) {
    const chat = el('div', { class: 'chat cs-chat' });
    const foot = el('div', { class: 'cs-foot' });
    const lines = o.lines.map((x) => ({ make: () => tell(x), words: countWords(x.en), cls: 'tell' }));
    if (o.mission) lines.push({ make: () => bubble(o.mission, { cls: 'mission', tag: 'NHIỆM VỤ CỦA BẠN' }), words: countWords(o.mission.en), cls: 'tell', then: () => Sfx.play('open') });
    const from = Math.min(o.from || 0, lines.length);
    lines.slice(0, from).forEach((x) => chat.append(x.make()));
    const tl = teller(c, chat);
    const main = el('button', { class: 'btn-main', onclick: () => { Sfx.play('tap'); o.next(); } }, o.btn || 'Tiếp tục');
    foot.append(from < lines.length ? hintBar(tl) : main);
    show(c, head(c.title, o.sub), [chat, foot], o.back || leave);
    bottom(chat);
    lines.forEach((x, i) => { const then = x.then; x.then = () => { if (o.seen) o.seen(i + 1); if (then) then(); }; });
    if (from < lines.length) tl.run(lines.slice(from)).then((ok) => { if (ok) { foot.replaceChildren(main); bottom(chat, true); } });
  }
  function intro(c) {
    const st = state(c);
    scene(c, { sub: 'Mở đầu', lines: c.intro, mission: c.mission, from: st.at, seen: (n) => { st.at = n; save(); },
      next: () => { st.step = 'ask'; st.at = 0; save(); list(c); } });
  }
  function twist(c) {
    const st = state(c);
    Sfx.play('open');
    scene(c, { sub: 'Biến cố', lines: c.twist, next: () => { st.twist = true; save(); list(c); } });
  }
  function ending(c) {
    const st = state(c);
    scene(c, { sub: 'Sự thật', lines: c.ending, from: st.at, seen: (n) => { st.at = n; save(); }, btn: 'Khép lại vụ án', next: () => finish(c) });
  }
  // Đọc lại phần truyện đã kể
  function reread(c) {
    const chat = el('div', { class: 'chat cs-chat' }, c.intro.map(tell), bubble(c.mission, { cls: 'mission', tag: 'NHIỆM VỤ CỦA BẠN' }),
      state(c).twist ? [el('div', { class: 'cs-sys' }, 'Biến cố'), c.twist.map(tell)] : null);
    show(c, head(c.title, 'Đọc lại truyện'), [chat, el('div', { class: 'cs-foot' }, el('button', { class: 'btn-main', onclick: () => list(c) }, 'Quay lại điều tra'))], () => list(c));
  }

  // ================= Điều tra: danh sách nhân vật =================
  function list(c) {
    const st = state(c);
    st.step = 'ask';
    st.who = '';
    save();
    if (twistDue(c, st)) { twist(c); return; }
    const all = cluesOf(c).length, miss = missing(c, st);
    const rows = c.people.map((p, i) => {
      const n = got(p, st), t = cluesOfPerson(p).length;
      const left = p.asks.filter((q) => !isAsked(st, p, q)).length;
      return el('button', { class: 'cs-person' + (n === t ? ' full' : ''), style: { '--i': i }, onclick: () => { Sfx.play('tap'); talk(c, p); } },
        el('span', { class: 'cs-face' }, pic(p.icon)),
        el('span', { class: 'cs-who' }, el('b', {}, p.name), el('span', {}, p.role.en)),
        el('span', { class: 'cs-n' }, newAsks(p, st) ? el('em', {}, 'Câu hỏi mới') : null, tally(p, st), left ? null : el('small', {}, 'Đã hỏi hết')));
    });
    const go = el('button', { class: 'btn-main cs-solve' + (miss ? '' : ' glow'), disabled: miss > 0, onclick: () => { Sfx.play('open'); solve(c); } },
      miss ? el('span', { class: 'ico', html: LOCK }) : null, el('span', {}, 'Giải mã'), miss ? el('small', {}, 'Còn thiếu ' + miss + ' manh mối') : null);
    const body = el('div', { class: 'cs-scroll' },
      el('div', { class: 'cs-file' }, el('div', { class: 'cs-cover' }, pic(c.icon)),
        el('div', { class: 'cs-file-in' }, el('div', { class: 'cs-tag' }, 'CÂU HỎI CỦA VỤ ÁN'), talkBits(c.question))),
      el('div', { class: 'cs-bar' }, el('i', { style: { width: (100 * (all - miss)) / all + '%' } })),
      el('div', { class: 'cs-row' }, el('p', {}, miss ? 'Chạm vào một người để hỏi chuyện.' : 'Bạn đã có đủ manh mối. Hãy giải mã vụ án!'), el('button', { class: 'chip-btn', onclick: () => { Sfx.play('tap'); reread(c); } }, 'Đọc lại truyện')),
      el('div', { class: 'cs-people' }, rows));
    show(c, head(c.title, 'Điều tra · ' + (all - miss) + '/' + all + ' manh mối'), [body, el('div', { class: 'cs-foot' }, go)], leave);
  }

  // ================= Điều tra: hỏi chuyện một người =================
  // Màn này không hiện tiếng Việt ở mọi trình độ: nghĩa chỉ có khi bấm nút dịch hoặc chạm vào từ
  function talk(c, p) {
    const st = state(c);
    st.step = 'ask';
    st.who = p.id;
    save();
    const pitch = PITCH[p.sex];
    const chat = el('div', { class: 'chat cs-chat' },
      el('div', { class: 'cs-profile' }, el('span', { class: 'cs-face big' }, pic(p.icon)), el('b', {}, p.name), el('span', {}, Flow.wordNodes(p.role.en))));
    const answer = (x) => bubble(x, { pitch });
    // Vẽ lại những câu đã hỏi người này, đúng thứ tự đã hỏi
    const marks = {};
    st.asked.forEach((k) => {
      const q = p.asks.find((x) => keyOf(p, x) === k);
      if (!q) return;
      marks[q.id] = bubble(q.q, { right: true });
      chat.append(marks[q.id], ...q.a.map(answer));
      if (q.clue) chat.append(clueCard(q.clue));
    });
    const tl = teller(c, chat, 'typing…');
    const panel = el('div', { class: 'cs-asks' });
    const back = () => { Sfx.play('tap'); list(c); };
    const askBtn = (q) => {
      const vi = el('small', { hidden: true }, q.q.vi);
      const b = el('button', { class: 'cs-ask', onclick: () => choose(q) }, el('span', {}, q.q.en), vi);
      return el('div', { class: 'cs-ask-row' }, b, ico(ICON.translate, 'Dịch câu hỏi', (t) => { vi.hidden = !vi.hidden; t.classList.toggle('on', !vi.hidden); }));
    };
    const lockBtn = () => el('button', { class: 'cs-ask lock', onclick: () => toast('Talk to the other people first', '🔎') }, el('span', { class: 'ico', html: LOCK }), el('span', {}, 'You need more clues'));
    const doneBtn = (q) => el('button', { class: 'cs-ask done', onclick: () => { if (marks[q.id]) marks[q.id].scrollIntoView({ block: 'start', behavior: 'smooth' }); } }, el('span', { class: 'ico', html: ICON.check }), el('span', {}, q.q.en));
    function draw() {
      const open = p.asks.filter((q) => !isAsked(st, p, q) && isOpen(st, q));
      const locked = p.asks.filter((q) => !isOpen(st, q));
      const done = p.asks.filter((q) => isAsked(st, p, q));
      panel.replaceChildren(
        el('div', { class: 'cs-asks-head' }, el('b', {}, open.length ? 'Choose a question' : locked.length ? 'No more questions for now' : 'No more questions'), tally(p, st)),
        el('div', { class: 'cs-asks-list' }, open.map(askBtn), locked.map(lockBtn), done.map(doneBtn)));
      if (!open.length) panel.append(el('button', { class: 'btn-main', onclick: back }, canSolve(c, st) ? 'Solve the case' : 'Talk to another person'));
    }
    let busy = false;
    async function choose(q) {
      if (busy) return;
      const r = ask(c, st, p, q);
      if (!r) return;
      busy = true;
      save();
      Sfx.play('tap');
      quiet();
      panel.replaceChildren(hintBar(tl, 'Tap to see it now'));
      const items = [{ now: true, make: () => (marks[q.id] = bubble(q.q, { right: true })), words: 1 }]
        .concat(q.a.map((x) => ({ make: () => answer(x), words: countWords(x.en) })));
      if (r.clue) items.push({ now: true, make: () => clueCard(r.clue), words: 1, then: () => { Sfx.play('star'); redrawNote(c); } });
      const who = [...new Set(r.opened.map((k) => k.split('.')[0]))].map((id) => person(c, id).name);
      if (who.length) items.push({ now: true, make: () => el('div', { class: 'cs-sys' }, 'New question for ' + who.join(', ')), words: 1 });
      const ok = await tl.run(items);
      busy = false;
      if (!ok) return;
      draw();
      bottom(chat, true);
    }
    draw();
    show(c, head(p.name, p.role.en, el('span', { class: 'cs-face mini' }, pic(p.icon))), [chat, panel], () => list(c));
    bottom(chat);
  }

  // ================= Giải mã =================
  function solve(c) {
    const st = state(c);
    if (!canSolve(c, st)) { list(c); return; }
    st.step = 'solve';
    st.who = '';
    save();
    let pick = null;
    const ok = el('button', { class: 'btn-main', disabled: true, onclick: decide }, 'Kết luận');
    const cards = shuffle(c.people).map((p) => {
      const b = el('button', { class: 'cs-card', 'data-who': p.id, 'aria-pressed': 'false', onclick: () => {
        pick = p;
        cards.forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
        ok.disabled = false;
        Sfx.play('tap');
      } }, el('span', { class: 'cs-face' }, pic(p.icon)), el('b', {}, p.name), el('small', {}, p.role.en));
      return b;
    });
    async function decide() {
      if (!pick) return;
      const p = pick;
      if (!(await confirm('Bạn chọn ' + p.name + '. Kết luận vụ án chứ?', 'Kết luận', 'Nghĩ thêm'))) return;
      st.tries++;
      if (p.id === c.truth.culprit) {
        st.step = 'end';
        st.at = 0;
        save();
        Sfx.play('ok');
        ending(c);
      } else {
        st.step = 'wrong';
        st.who = p.id;
        save();
        Sfx.play('bad');
        buzz('bad');
        wrong(c, p);
      }
    }
    show(c, head('Giải mã', c.title), [
      el('div', { class: 'cs-scroll' },
        el('div', { class: 'cs-quest' }, talkBits(c.question)),
        el('p', { class: 'cs-tip' }, 'Chỉ có 1 người đúng. Người đó đã nói sai ít nhất một điều, và lời của người khác cho thấy điều đó.'),
        el('div', { class: 'cs-cards' }, cards)),
      el('div', { class: 'cs-foot two' }, el('button', { class: 'btn-soft', onclick: () => notebook(c) }, 'Sổ manh mối'), ok)], () => list(c));
  }
  function wrong(c, p) {
    show(c, head('Chưa đúng người', c.title), [
      el('div', { class: 'cs-scroll cs-wrong' },
        el('span', { class: 'cs-face huge' }, pic(p.icon)),
        el('h2', {}, 'Không phải ' + p.name),
        el('p', { class: 'cs-tip' }, 'Vụ án vẫn chưa khép lại. Hãy đọc kỹ lý do dưới đây.'),
        bubble(p.wrong, { cls: 'tell' })),
      el('div', { class: 'cs-foot col' },
        el('button', { class: 'btn-main', onclick: () => { list(c); notebook(c); } }, 'Xem lại manh mối'),
        el('button', { class: 'btn-soft', onclick: () => again(c) }, 'Làm lại từ đầu'))], () => list(c));
  }
  async function again(c) {
    if (!(await confirm('Xóa hết manh mối của vụ này và chơi lại từ đầu?', 'Làm lại', 'Không', true))) return;
    S.cases[c.id] = fresh(state(c));
    save();
    intro(c);
  }
  async function finish(c) {
    const st = state(c);
    st.solved = true;
    st.step = 'done';
    st.at = 0;
    st.who = '';
    save();
    markActive();
    if (cur) cur.dispose();
    cur = null;
    quiet();
    const all = cluesOf(c).length;
    await Flow.summary({ icon: '🕵️', title: 'Phá án thành công!', sub: c.title, stats: [['Manh mối', st.clues.length, '/' + all], ['Câu đã hỏi', st.asked.length], ['Số lần đoán', st.tries]],
      confetti: true, note: 'Bạn đã phá ' + solvedCount() + '/' + C.cases.length + ' vụ án.', btn: 'Về danh sách vụ án' });
    leave();
  }

  // ================= Mở vụ án, tiến độ để hiện ở tab Truyện =================
  async function open(c) {
    if (state(c) && state(c).step === 'done') {
      if (!(await confirm('Vụ án này đã giải. Bạn muốn chơi lại từ đầu?', 'Chơi lại', 'Để sau'))) return;
      S.cases[c.id] = fresh(state(c));
    }
    if (!state(c)) S.cases[c.id] = fresh();
    const st = tidy(c, state(c));
    save();
    Flow.useGloss(glossFor(c), namesOf(c));
    if (st.step === 'intro') intro(c);
    else if (st.step === 'end') ending(c);
    else if (st.step === 'solve') solve(c);
    else if (st.step === 'wrong' && st.who) wrong(c, person(c, st.who));
    else if (st.who) talk(c, person(c, st.who));
    else list(c);
  }
  const isSolved = (c) => !!(state(c) && state(c).solved);
  const solvedCount = () => C.cases.filter(isSolved).length;
  function progress(c) {
    const st = state(c), all = cluesOf(c).length;
    if (!st) return { text: 'Chưa điều tra', part: 0, solved: false };
    if (st.step === 'done') return { text: 'ĐÃ GIẢI', part: 1, solved: true };
    const n = st.clues.length;
    return { text: (st.solved ? 'Chơi lại ' : 'Đang điều tra ') + n + '/' + all + ' manh mối', part: n / all, solved: !!st.solved, going: true };
  }

  window.Cases = { Rules, open, progress, isSolved, solvedCount };
})();
