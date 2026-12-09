/* Shared behaviour for every ChấmCông Pro screen: pager, status tabs, filter chips, states, toast, dialog. */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const nf = new Intl.NumberFormat('vi-VN');
  const fmtDate = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4);

  // One status vocabulary: every status maps to one of five tones (DESIGN.md).
  const TONES = {
    'Đang làm': 'success', 'Thử việc': 'info', 'Nghỉ phép': 'info', 'Nghỉ thai sản': 'info', 'Tạm hoãn': 'warning', 'Đã nghỉ': 'neutral',
    'Chờ duyệt': 'info', 'Đã duyệt': 'success', 'Từ chối': 'danger', 'Đã hủy': 'neutral',
    'Đúng giờ': 'success', 'Đi muộn': 'warning', 'Vắng': 'danger', 'Làm thêm': 'info'
  };
  const badge = (s) => '<span class="badge tone-' + (TONES[s] || 'neutral') + '">' + esc(s) + '</span>';

  function tabs(el, items, current, onChange) {
    el.innerHTML = items.map((t) => '<button type="button" data-s="' + esc(t.value) + '" aria-pressed="' + (t.value === current) + '">' + esc(t.label) + '<span class="count">' + nf.format(t.count) + '</span></button>').join('');
    el.onclick = (ev) => { const b = ev.target.closest('button'); if (b) onChange(b.dataset.s); };
  }

  // chips: [{label, clear()}]
  function chips(el, items, onClearAll) {
    el.innerHTML = items.map((c, i) => '<span class="chip">' + esc(c.label) + '<button type="button" data-i="' + i + '" aria-label="Bỏ bộ lọc ' + esc(c.label) + '">×</button></span>').join('') + (items.length ? '<button type="button" class="link-btn" data-all="1">Xóa tất cả</button>' : '');
    el.onclick = (ev) => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.all) onClearAll(); else items[+b.dataset.i].clear();
    };
  }

  // The app's one pager: range and total on the left, rows per page and Previous / Next on the right.
  function pager(el, o) {
    const pages = Math.max(1, Math.ceil(o.total / o.size));
    const from = o.total ? (o.page - 1) * o.size + 1 : 0, to = Math.min(o.page * o.size, o.total);
    el.className = 'pager';
    el.innerHTML = '<span class="tnum" id="page-range">' + (o.total ? from + '–' + to + ' trên ' + nf.format(o.total) + ' ' + o.noun : '') + '</span>' +
      '<div class="right"><label for="page-size">Số dòng mỗi trang</label><select id="page-size">' + [25, 50, 100].map((n) => '<option' + (n === o.size ? ' selected' : '') + '>' + n + '</option>').join('') + '</select>' +
      '<button type="button" class="btn" id="prev"' + (o.page <= 1 ? ' disabled' : '') + '>Trước</button>' +
      '<button type="button" class="btn" id="next"' + (o.page >= pages || !o.total ? ' disabled' : '') + '>Sau</button></div>';
    el.querySelector('#page-size').onchange = (e) => o.onChange(1, +e.target.value);
    el.querySelector('#prev').onclick = () => o.onChange(o.page - 1, o.size);
    el.querySelector('#next').onclick = () => o.onChange(o.page + 1, o.size);
    return pages;
  }

  // Region states: ready | empty | loading | error. `?state=` reaches each one.
  const mode = new URLSearchParams(location.search).get('state');
  function show(region, name) {
    region.querySelectorAll('[data-state]').forEach((n) => { n.hidden = n.dataset.state !== name; });
    const p = region.querySelector('.pager'); if (p) p.hidden = name !== 'ready';
    region.setAttribute('aria-busy', String(name === 'loading'));
  }
  function skeleton(el, cols, rows) {
    const tr = '<tr class="skel">' + Array.from({ length: cols }, (_, i) => '<td><i style="width:' + (50 + (i * 17) % 40) + '%"></i></td>').join('') + '</tr>';
    el.innerHTML = Array.from({ length: rows || 8 }, () => tr).join('');
  }
  // start(region, cols, render): handles ?state= and the first-load skeleton, then calls render().
  function start(region, cols, render, setEmptyData) {
    const body = region.querySelector('[data-state=loading] tbody');
    if (body) skeleton(body, cols, 8);
    region.querySelectorAll('[data-retry]').forEach((b) => { b.onclick = () => { const u = new URL(location.href); u.searchParams.delete('state'); location.href = u.toString(); }; });
    if (mode === 'loading') return show(region, 'loading');
    if (mode === 'error') return show(region, 'error');
    if (mode === 'empty') { setEmptyData(); return render(); }
    show(region, 'loading');
    setTimeout(render, 300);
  }

  function toast(msg) {
    let t = $('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
    const n = document.createElement('div'); n.textContent = msg; t.appendChild(n);
    setTimeout(() => n.remove(), 4000);
  }

  // Dialog: names the record and the consequence; focus starts on Cancel. opts.reason adds a required reason field.
  function dialog(o) {
    const back = document.createElement('div'); back.className = 'backdrop';
    const d = document.createElement('div'); d.className = 'dialog'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'dlg-t'); d.setAttribute('aria-describedby', 'dlg-d');
    d.innerHTML = '<h2 id="dlg-t">' + esc(o.title) + '</h2><p id="dlg-d">' + esc(o.text) + '</p>' +
      (o.reason ? '<label class="field" style="margin:0"><span class="label">Lý do từ chối *</span><textarea id="dlg-reason" rows="3" style="width:100%"></textarea><div class="field-error" id="dlg-err" role="alert"></div></label>' : '') +
      '<div class="actions"><button type="button" class="btn" id="dlg-cancel">Hủy</button><button type="button" class="btn ' + (o.danger ? 'btn-danger' : 'btn-primary') + '" id="dlg-ok">' + esc(o.ok) + '</button></div>';
    const prev = document.activeElement;
    const close = () => { back.remove(); d.remove(); document.removeEventListener('keydown', key); if (prev && prev.focus) prev.focus(); };
    const key = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { const f = [...d.querySelectorAll('button,textarea')]; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    };
    document.addEventListener('keydown', key);
    document.body.append(back, d);
    d.querySelector('#dlg-cancel').onclick = close;
    d.querySelector('#dlg-ok').onclick = () => {
      let reason = '';
      if (o.reason) { reason = d.querySelector('#dlg-reason').value.trim(); if (!reason) { d.querySelector('#dlg-err').textContent = 'Nhập lý do từ chối.'; d.querySelector('#dlg-reason').focus(); return; } }
      close(); o.onOk(reason);
    };
    d.querySelector('#dlg-cancel').focus();
  }

  window.EAUI = { $, esc, norm, nf, fmtDate, badge, tabs, chips, pager, show, start, toast, dialog };
})();
