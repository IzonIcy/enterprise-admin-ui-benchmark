/* Shared building blocks: sidebar, status badges, dates, pager, tabs, chips, states, toast.
   Every page loads this file; nothing here is page specific. */
(function () {
  const ICONS = {
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'
  };
  const icon = (n) => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>';
  const NAV = [
    ['employees.html', 'users', 'Nhân viên'], ['timesheets.html', 'clock', 'Bảng chấm công'],
    ['leave-requests.html', 'calendar', 'Đơn nghỉ phép'], ['reports.html', 'chart', 'Báo cáo'], ['settings.html', 'sliders', 'Cài đặt']
  ];
  const here = location.pathname.split('/').pop() || 'employees.html';
  document.body.insertAdjacentHTML('afterbegin',
    '<a class="skip" href="#main">Bỏ qua điều hướng</a><aside class="sidebar"><div class="logo"><i>' + icon('clock') + '</i><span>ChấmCông Pro</span></div><nav aria-label="Điều hướng chính">' +
    NAV.map((n) => '<a href="' + n[0] + '"' + (n[0] === here ? ' aria-current="page"' : '') + '>' + icon(n[1]) + n[2] + '</a>').join('') + '</nav></aside>');
  const mainEl = document.querySelector('main'); if (mainEl) mainEl.id = 'main';

  // One status vocabulary (DESIGN.md): text label + one of five tones.
  const TONE = {
    'Đang làm': 'success', 'Thử việc': 'info', 'Nghỉ phép': 'info', 'Nghỉ thai sản': 'info', 'Tạm hoãn': 'warning', 'Đã nghỉ': 'neutral',
    'Đúng giờ': 'success', 'Đi muộn': 'warning', 'Vắng': 'danger', 'Làm thêm': 'info',
    'Chờ duyệt': 'info', 'Đã duyệt': 'success', 'Từ chối': 'danger', 'Đã hủy': 'neutral'
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const badge = (s) => '<span class="badge tone-' + (TONE[s] || 'neutral') + '">' + esc(s) + '</span>';
  const fmtDate = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4);
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const nf = new Intl.NumberFormat('vi-VN');
  const $ = (id) => document.getElementById(id);
  const MODE = new URLSearchParams(location.search).get('state') || '';

  function pager(el, o) {
    const pages = Math.max(1, Math.ceil(o.total / o.size));
    el.hidden = !o.total;
    if (!o.total) { el.innerHTML = ''; return; }
    const from = (o.page - 1) * o.size + 1, to = Math.min(o.page * o.size, o.total);
    el.innerHTML = '<span id="range" role="status">Hiển thị ' + from + '–' + to + ' trên ' + nf.format(o.total) + ' ' + esc(o.noun) + '</span><div class="right"><label>Số dòng mỗi trang <select id="size">' +
      [10, 20, 50].map((n) => '<option' + (n === o.size ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></label>' +
      '<button type="button" class="btn sec sm" id="prev"' + (o.page <= 1 ? ' disabled' : '') + '>‹ Trước</button>' +
      '<button type="button" class="btn sec sm" id="next"' + (o.page >= pages ? ' disabled' : '') + '>Sau ›</button></div>';
    $('size').addEventListener('change', (e) => o.onSize(+e.target.value));
    $('prev').addEventListener('click', () => o.onPage(o.page - 1));
    $('next').addEventListener('click', () => o.onPage(o.page + 1));
  }
  function tabs(el, items, active, onSelect) {
    el.innerHTML = items.map((t) => '<button type="button" aria-pressed="' + (t.v === active) + '" data-s="' + esc(t.v) + '">' + esc(t.label) + '<span class="n">' + t.count + '</span></button>').join('');
    el.onclick = (ev) => { const b = ev.target.closest('button'); if (b) onSelect(b.dataset.s); };
  }
  function chips(el, items, onRemove, onClear) {
    el.hidden = !items.length;
    el.innerHTML = items.map((c) => '<span class="chip">' + esc(c.label) + '<button type="button" data-k="' + c.key + '" aria-label="Bỏ lọc ' + esc(c.label) + '">×</button></span>').join('') +
      (items.length ? '<button type="button" class="btn link" data-clear>Xóa tất cả</button>' : '');
    el.onclick = (ev) => { const b = ev.target.closest('button'); if (!b) return; if (b.hasAttribute('data-clear')) onClear(); else onRemove(b.dataset.k); };
  }
  function skeleton(tbody, cols, n) {
    let h = '';
    for (let i = 0; i < (n || 8); i++) { h += '<tr class="sk">'; for (let c = 0; c < cols; c++) h += '<td><span class="sk-bar" style="width:' + (50 + ((i + c) * 17) % 40) + '%"></span></td>'; h += '</tr>'; }
    tbody.innerHTML = h;
  }
  // One data-region lifecycle: loading skeleton, ?state=loading|empty|error, then data.
  // o: { tbody, cols, region, error, render(emptyForced) }
  function boot(o) {
    const tb = $(o.tbody), region = $(o.region), err = $(o.error);
    err.innerHTML = '<strong>Không tải được dữ liệu</strong>Đã xảy ra lỗi khi tải. Dữ liệu cũ vẫn được giữ nguyên.<br><button type="button" class="btn" id="retry">Thử lại</button>';
    err.setAttribute('role', 'alert');
    err.onclick = (ev) => { if (ev.target.id === 'retry') location.href = location.pathname; };
    if (MODE === 'error') { region.hidden = true; err.hidden = false; return; }
    region.setAttribute('aria-busy', 'true');
    skeleton(tb, o.cols);
    if (MODE === 'loading') return;
    setTimeout(() => { region.removeAttribute('aria-busy'); o.render(MODE === 'empty'); }, 250);
  }
  function toast(msg) {
    let t = $('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false;
    clearTimeout(t._h); t._h = setTimeout(() => { t.hidden = true; }, 4000);
  }
  window.EAUI = { icon, badge, esc, fmtDate, norm, nf, pager, tabs, chips, skeleton, boot, toast, MODE, $ };
})();
