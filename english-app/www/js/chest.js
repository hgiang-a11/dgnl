/*
 * RƯƠNG THƯỞNG MỖI NGÀY (Trang chủ): mỗi ngày 1 rương, 10 từ của Kho từ (content/bank.js).
 * Chọn từ, giữ rương chưa mở và nhận thưởng: chestReady, chestWords, claimChest ở core.js. File này lo hình vẽ và các bước khi mở rương:
 *   Phần 1 – Học từ: hai cột 5–5 (xem cặp Anh – Việt, xáo trộn rồi ghép) · Phần 2 – Nghe: hai cột nghe 5–5 · nhận 10 từ.
 * Chỉ khi xong cả 4 màn mới nhận từ. Thoát giữa chừng thì rương vẫn còn, mở lại gặp đúng 10 từ đó.
 */
(function () {
  'use strict';
  const { el, sleep, Sfx, Voice, chestReady, chestWords, claimChest } = window.Core;
  const { make } = window.Ex;
  const { closeFlow, toast } = window.UI;
  const Flow = window.Flow;

  // Hình vẽ phẳng cùng bảng màu với các biểu tượng của app
  const BODY = '<ellipse cx="50" cy="91" rx="37" ry="5" fill="#000" opacity=".22"/>'
    + '<path d="M13 50h74v31a9 9 0 0 1-9 9H22a9 9 0 0 1-9-9z" fill="#b8652f"/><path d="M13 66h74v4H13zM13 80h74v3H13z" fill="#9c5124"/>'
    + '<path d="M23 50h10v40H23zM67 50h10v40H67z" fill="#ffc83d"/><path d="M23 50h4v40h-4zM67 50h4v40h-4z" fill="#ffdf85"/>';
  const RIM = '<rect x="9" y="46" width="82" height="10" rx="5" fill="#ffb020"/><rect x="9" y="46" width="82" height="4" rx="2" fill="#ffdf85"/>';
  const LOCK = '<rect x="40" y="43" width="20" height="22" rx="6" fill="#ffe7a3"/><rect x="40" y="43" width="20" height="22" rx="6" fill="none" stroke="#f0a010" stroke-width="2"/>'
    + '<circle cx="50" cy="52" r="3.6" fill="#8a4a1d"/><path d="M48.4 53h3.2l1.2 7h-5.6z" fill="#8a4a1d"/>';
  const CLOSED = '<svg viewBox="0 0 100 100" aria-hidden="true">' + BODY
    + '<path d="M13 50V38c0-15 12-24 26-24h22c14 0 26 9 26 24v12z" fill="#d07a3c"/><path d="M13 50V38c0-15 12-24 26-24h22c14 0 26 9 26 24v2c0-13-12-20-26-20H39c-14 0-26 7-26 20z" fill="#e8995a"/>'
    + '<path d="M23 50V20.500c3-2 6.500-3.500 10-4.500v34zM77 50V20.500c-3-2-6.500-3.500-10-4.500v34z" fill="#ffc83d"/><path d="M23 50V20.500c1.300-.9 2.600-1.600 4-2.300V50zM67 50V16c1.400.3 2.700.8 4 1.300V50z" fill="#ffdf85"/>'
    + RIM + LOCK + '</svg>';
  const SPARK = (x, y, r, c) => `<path d="M${x} ${y - r}l${r * 0.28} ${r * 0.72} ${r * 0.72} ${r * 0.28}-${r * 0.72} ${r * 0.28}-${r * 0.28} ${r * 0.72}-${r * 0.28}-${r * 0.72}-${r * 0.72}-${r * 0.28} ${r * 0.72}-${r * 0.28}z" fill="${c}"/>`;
  const CARD = (x, y, a, c, t) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-10" y="-13" width="20" height="26" rx="4" fill="#fff"/><rect x="-10" y="-13" width="20" height="7" rx="3.500" fill="${c}"/>`
    + `<text x="0" y="8" text-anchor="middle" font-size="13" font-weight="900" font-family="inherit" fill="#3a3a52">${t}</text></g>`;
  const OPENED = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="44" r="40" fill="#ffd54a" opacity=".16"/><circle cx="50" cy="46" r="29" fill="#ffd54a" opacity=".22"/>'
    + '<path d="M17 47l5-24c1.500-7 7-11 14-11h28c7 0 12.500 4 14 11l5 24z" fill="#8a4a1d"/><path d="M22 47l4.600-21c1.200-5 4.800-8 10.400-8h26c5.600 0 9.200 3 10.400 8L78 47z" fill="#6d3813"/>'
    + '<path d="M17 47l5-24c1.500-7 7-11 14-11h28c7 0 12.500 4 14 11l5 24h-5l-4.600-21c-1.200-5-4.800-8-10.400-8H37c-5.600 0-9.200 3-10.400 8L22 47z" fill="#ffc83d"/>'
    + CARD(34, 34, -16, '#3d8bff', 'A') + CARD(66, 34, 16, '#34d17a', 'C') + CARD(50, 29, 0, '#ff6b81', 'B') + BODY + RIM + LOCK
    + SPARK(14, 26, 7, '#fff2c2') + SPARK(87, 22, 8, '#fff2c2') + SPARK(50, 8, 6, '#fff2c2') + '</svg>';
  const picture = (open) => el('span', { class: 'chest-pic', html: open ? OPENED : CLOSED });

  const calm = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let busy = false;

  // Nút rương ở Trang chủ; null khi hôm nay đã nhận hoặc kho đã hết từ
  function button() {
    if (!chestReady()) return null;
    const b = el('button', { class: 'chest-btn', 'aria-label': 'Rương thưởng hôm nay: 10 từ mới', onclick: () => open(b) },
      el('span', { class: 'chest-a' }, picture(false)), el('span', { class: 'chest-b' }, picture(true)), el('i', { class: 'chest-dot' }));
    return b;
  }

  // Các màn của rương: cột 5–5 của 5 từ đầu, của 5 từ sau, rồi cột nghe cũng theo thứ tự đó
  function items(W) {
    const half = Math.ceil(W.length / 2);
    const five = [W.slice(0, half), W.slice(half)].filter((x) => x.length);
    const titled = (ex, n) => Object.assign(ex, { title: 'Rương thưởng · Phần ' + n + '/2', keepTitle: true });
    return [...five.map((x) => titled(make.study(x), 1)), ...five.map((x) => titled(make.match(x, 'audio', 'en'), 2))];
  }

  async function open(btn) {
    if (busy) return;
    const W = chestWords(); // chọn và lưu ngay 10 từ (hoặc lấy lại đúng các từ của rương đang mở dở)
    if (!W.length) { toast('Bạn đã nhận hết từ trong kho!', '🎉'); window.App.refresh(); return; }
    busy = true;
    try {
      if (btn) { btn.classList.add('open'); Sfx.play('open'); await sleep(calm() ? 150 : 700); }
      const r = await Flow.runSession(items(W), { exitText: 'Thoát bây giờ? Rương vẫn còn ở Trang chủ, lần sau mở lại sẽ học lại từ đầu với đúng các từ này.' });
      if (r.exited) { closeFlow(); return; }
      const got = claimChest();
      await Flow.summary({ icon: picture(true), title: 'Bạn nhận được ' + got.length + ' từ mới!', confetti: true, btn: 'Tuyệt vời',
        extra: el('div', { class: 'chest-words' }, got.map((w) => el('button', { onclick: () => Voice.speak(w.en) }, el('b', {}, w.en), el('small', {}, w.vi)))) });
      closeFlow();
    } finally { busy = false; }
  }

  window.Chest = { button, open, items };
})();
