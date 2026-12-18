/*
 * THÀNH PHẦN GIAO DIỆN DÙNG CHUNG: thông báo, hộp xác nhận, ngăn kéo từ dưới lên,
 * lớp phủ toàn màn hình, vòng tiến độ, nút chọn nhiều mức, số đếm chạy.
 */
(function () {
  'use strict';
  const { el, pic, Native, Sfx } = window.Core;

  function toast(msg, icon) {
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    const t = el('div', { class: 'toast' }, icon ? el('span', { class: 'toast-ico' }, icon) : null, el('span', {}, msg));
    document.body.append(t);
    setTimeout(() => t.classList.add('out'), 2300);
    setTimeout(() => t.remove(), 2700);
  }

  function confirm(msg, okText, cancelText, danger) {
    return new Promise((resolve) => {
      const close = (v) => { unBack(); box.classList.add('out'); setTimeout(() => box.remove(), 200); resolve(v); };
      const box = el('div', { class: 'modal' }, el('div', { class: 'modal-card' },
        el('p', {}, msg),
        el('div', { class: 'modal-btns' },
          el('button', { class: 'btn-soft', onclick: () => close(false) }, cancelText || 'Hủy'),
          el('button', { class: 'btn-main small' + (danger ? ' danger' : ''), onclick: () => close(true) }, okText || 'Đồng ý'))));
      const unBack = Native.onBack(() => close(false));
      document.body.append(box);
    });
  }

  function sheet(title, content, opts) {
    opts = opts || {};
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      unBack();
      back.classList.add('out');
      setTimeout(() => back.remove(), 260);
      if (opts.onClose) opts.onClose();
    };
    const back = el('div', { class: 'sheet-back', onclick: (e) => { if (e.target === back) close(); } },
      el('div', { class: 'sheet' },
        el('div', { class: 'sheet-grip' }),
        el('div', { class: 'sheet-head' }, el('h2', {}, title), el('button', { class: 'icon-btn', onclick: close, 'aria-label': 'Đóng' }, el('span', { html: window.Ex.ICON.close }))),
        el('div', { class: 'sheet-body' }, content)));
    const unBack = Native.onBack(close);
    document.body.append(back);
    return { close, root: back };
  }

  // Lớp phủ toàn màn hình (bài học, ôn tập, truyện…)
  function openFlow(node) {
    const ov = document.getElementById('overlay');
    ov.replaceChildren(node);
    ov.hidden = false;
    ov.scrollTop = 0;
    document.body.classList.add('in-flow');
  }
  function closeFlow() {
    const ov = document.getElementById('overlay');
    ov.hidden = true;
    ov.replaceChildren();
    document.body.classList.remove('in-flow');
    if (window.App) window.App.refresh();
  }

  // Vòng tiến độ (SVG), có hiệu ứng chạy khi xuất hiện
  function ring(o) {
    const size = o.size || 120, sw = o.stroke || 12, r = (size - sw) / 2, c = 2 * Math.PI * r;
    const fg = el('svg:circle', { cx: size / 2, cy: size / 2, r, class: 'ring-fg', stroke: o.color || 'url(#gradRing)', 'stroke-width': sw,
      'stroke-dasharray': c, 'stroke-dashoffset': c, 'stroke-linecap': 'round' });
    const svg = el('svg:svg', { viewBox: `0 0 ${size} ${size}`, class: 'ring-svg' },
      el('svg:defs', {}, el('svg:linearGradient', { id: 'gradRing', x1: '0', y1: '0', x2: '1', y2: '1' },
        el('svg:stop', { offset: '0%', 'stop-color': '#ffd54a' }), el('svg:stop', { offset: '100%', 'stop-color': '#ff8a3d' }))),
      el('svg:circle', { cx: size / 2, cy: size / 2, r, class: 'ring-bg', 'stroke-width': sw }), fg);
    const node = el('div', { class: 'ring ' + (o.cls || ''), style: { width: size + 'px', height: size + 'px' } }, svg, el('div', { class: 'ring-in' }, o.inner));
    requestAnimationFrame(() => requestAnimationFrame(() => fg.setAttribute('stroke-dashoffset', String(c * (1 - Math.max(0, Math.min(1, o.pct)))))));
    return node;
  }

  // Nút chọn một trong nhiều (vd: Dễ / Trung bình / Khó)
  function segmented(options, value, onChange) {
    const wrap = el('div', { class: 'seg' });
    const draw = () => {
      wrap.replaceChildren(...options.map((o) => el('button', { class: 'seg-btn' + (o.value === value ? ' on' : ''), onclick: () => { value = o.value; Sfx.play('tap'); draw(); onChange(value); } },
        o.icon ? el('span', { class: 'seg-ico' }, pic(o.icon)) : null, el('b', {}, o.label), o.sub ? el('small', {}, o.sub) : null)));
    };
    draw();
    return wrap;
  }

  function countUp(node, to, ms) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { node.textContent = String(to); return node; }
    const start = performance.now();
    ms = ms || 700;
    const step = (t) => {
      const p = Math.min(1, (t - start) / ms);
      node.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    return node;
  }

  // Trang phụ toàn màn hình có nút quay lại (Thống kê, Kho từ, Ngữ pháp…)
  const BACK = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function page(title, content, opts) {
    opts = opts || {};
    let gone = false;
    const dispose = () => { if (!gone) { gone = true; unBack(); } };
    const close = () => { dispose(); closeFlow(); };
    const node = el('div', { class: 'page' + (opts.fit ? ' fit' : '') },
      el('header', { class: 'page-head' }, el('button', { class: 'icon-btn', onclick: close, 'aria-label': 'Quay lại' }, el('span', { html: BACK })), el('h1', {}, title), opts.right || el('span')),
      el('div', { class: 'page-body' + (opts.fit ? ' fit' : '') }, content));
    const unBack = Native.onBack(close);
    openFlow(node);
    return { close, dispose, root: node };
  }

  window.UI = { toast, confirm, sheet, page, openFlow, closeFlow, ring, segmented, countUp };
})();
