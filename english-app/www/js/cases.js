/* Vụ án (tab Truyện): truyện trinh thám kể bằng tin nhắn. Nội dung viết sẵn ở js/content/cases-*.js, chơi được khi không có mạng.
   Phần "Luật chơi" không đụng tới giao diện, để scripts/check-cases.mjs chạy thử được mọi thứ tự hỏi. */
(() => {
  const { C, S } = window.Core;

  // ================= Luật chơi =================
  const TITLES = ['Mr', 'Mrs', 'Miss', 'Ms', 'Dr', 'Professor', 'Father', 'Mother', 'Grandfather', 'Grandmother']; // không phải tên riêng
  const keyOf = (p, q) => p.id + '.' + q.id;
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

  const Rules = { fresh, keyOf, cluesOf, cluesOfPerson, isAsked, isOpen, got, missing, canSolve, twistDue, ask, lockedAsks, glossFor, namesOf };
  window.Cases = { Rules };
})();
