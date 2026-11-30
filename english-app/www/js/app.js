/*
 * KHỞI ĐỘNG ỨNG DỤNG: điều hướng 5 tab, thanh dưới, đếm thời gian học, nút Back của Android.
 */
(function () {
  'use strict';
  const { $, el, S, addSeconds, Voice, Native, Sfx } = window.Core;

  const NAV = [
    ['home', 'Trang chủ', '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor"/></svg>'],
    ['review', 'Ôn tập', '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 4v6h-6l2.3-2.3A6 6 0 1 0 18 12h2a8 8 0 0 1-16 0z" fill="currentColor"/><path d="M11 8h2v4.6l3 1.8-1 1.7-4-2.4z" fill="currentColor"/></svg>'],
    ['practice', 'Luyện tập', '<svg viewBox="0 0 24 24"><path d="M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'],
    ['stories', 'Truyện', '<svg viewBox="0 0 24 24"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11v16H5.5A2.5 2.5 0 0 0 3 21.5zM21 5.5A2.5 2.5 0 0 0 18.5 3H13v16h5.5a2.5 2.5 0 0 1 2.5 2.5z" fill="currentColor"/></svg>'],
    ['settings', 'Cài đặt', '<svg viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.9 2.1-2-.4a7 7 0 0 0-.7-1.6l1.2-1.7-2.3-2.3-1.7 1.2a7 7 0 0 0-1.6-.7l-.4-2h-3.2l-.4 2a7 7 0 0 0-1.6.7L6.5 4.6 4.2 6.9l1.2 1.7a7 7 0 0 0-.7 1.6l-2 .4v3.2l2 .4c.2.6.4 1.1.7 1.6l-1.2 1.7 2.3 2.3 1.7-1.2c.5.3 1 .5 1.6.7l.4 2h3.2l.4-2c.6-.2 1.1-.4 1.6-.7l1.7 1.2 2.3-2.3-1.2-1.7c.3-.5.5-1 .7-1.6l2-.4z" fill="currentColor"/></svg>'],
  ];
  let tab = 'home';
  let mounted = [];
  let day = window.Core.dayKey();

  function render() {
    const view = $('#view');
    view.replaceChildren(window.Screens[tab]());
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
    const cbs = mounted;
    mounted = [];
    requestAnimationFrame(() => cbs.forEach((f) => { try { f(); } catch (e) { /* bỏ qua */ } }));
  }
  function go(t) {
    if (t === tab) {
      if (t === 'home' && window.Screens.carouselState.scrollTo) { const c = window.Core.currentLesson(); window.Screens.carouselState.scrollTo(c ? window.Core.C.lessons.indexOf(c) : 0, true); }
      return;
    }
    tab = t;
    Sfx.play('tap');
    render();
    $('#view').scrollTop = 0;
  }
  function refresh() {
    const v = $('#view');
    const top = v.scrollTop;
    render();
    v.scrollTop = top;
  }
  function onMounted(f) { mounted.push(f); }

  function buildNav() {
    $('#nav').replaceChildren(...NAV.map(([t, label, icon]) => el('button', { class: 'nav-btn', 'data-tab': t, 'aria-label': label, onclick: () => go(t) },
      el('span', { class: 'nav-ico', html: icon }), el('small', {}, label))));
  }

  // Nút Back của Android: đóng hộp thoại/ngăn kéo/bài học trước, rồi về Trang chủ, cuối cùng mới thoát
  function onBack() {
    const st = Native.backStack;
    if (st.length) { st[st.length - 1](); return; }
    const ov = document.getElementById('overlay');
    if (!ov.hidden) { window.UI.closeFlow(); return; }
    if (tab !== 'home') { go('home'); return; }
    const A = Native.P.App;
    if (A && A.exitApp) A.exitApp();
  }

  function boot() {
    buildNav();
    render();
    // Đếm thời gian học khi đang làm bài và ứng dụng đang mở
    setInterval(() => { if (document.body.classList.contains('in-flow') && !document.hidden) addSeconds(10); }, 10000);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) return;
      const k = window.Core.dayKey();
      if (k !== day) { day = k; if (document.getElementById('overlay').hidden) refresh(); }
    });
    const A = Native.P.App;
    if (A && A.addListener) A.addListener('backButton', onBack);
    // Ghi trạng thái bộ nhận giọng nói vào nhật ký (giúp kiểm tra trên máy thật / máy ảo)
    Voice.listeners.add((st) => console.log('[voice] ' + st + (Voice.lastError ? ' ' + Voice.lastError : '')));
    // Chỉ mở sẵn Vosk (nặng) khi máy không có bộ nhận giọng nói của Android hoặc người học chọn Vosk
    setTimeout(async () => { if (S.set.speech === 'vosk' || (S.set.speech !== 'android' && !(await Voice.nativeReady()))) Voice.model(); }, 4000);
    // Xoay màn hình hoặc đổi cỡ cửa sổ: tính lại kích thước thẻ bài học
    let rz = 0;
    window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (tab === 'home' && window.Screens.carouselState.measure) window.Screens.carouselState.measure(); }, 150); });
    if (S.set.remind.on) Native.remind(true, S.set.remind.h, S.set.remind.m);
  }

  window.App = { go, refresh, onMounted, boot };
  document.addEventListener('DOMContentLoaded', boot);
})();
