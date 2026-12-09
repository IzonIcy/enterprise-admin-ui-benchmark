/* ChấmCông Pro - shared behaviour: shell, badges, dates, tabs, chips, pager, states, toast. */
const App = (() => {
  const NAV = [['employees.html', 'Nhân viên'], ['timesheets.html', 'Bảng chấm công'], ['leave-requests.html', 'Đơn nghỉ phép'], ['reports.html', 'Báo cáo'], ['settings.html', 'Cài đặt']];
  const TONE = {
    'Đang làm': 'success', 'Thử việc': 'info', 'Nghỉ phép': 'info', 'Nghỉ thai sản': 'info', 'Tạm hoãn': 'warning', 'Đã nghỉ': 'neutral',
    'Chờ duyệt': 'info', 'Đã duyệt': 'success', 'Từ chối': 'danger', 'Đã hủy': 'neutral',
    'Đúng giờ': 'success', 'Đi muộn': 'warning', 'Vắng': 'danger', 'Làm thêm': 'neutral'
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = (id) => document.getElementById(id);
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const fmtDate = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4);
  const badge = (s) => '<span class="badge t-' + (TONE[s] || 'neutral') + '">' + esc(s) + '</span>';
  const nf = new Intl.NumberFormat('vi-VN');

  function shell(active) {
    document.body.insertAdjacentHTML('afterbegin',
      '<aside class="sidebar"><div class="logo"><i aria-hidden="true">CC</i>ChấmCông Pro</div><div class="group">Chấm công</div><nav aria-label="Điều hướng chính">' +
      NAV.map((n) => '<a href="' + n[0] + '"' + (n[0] === active ? ' aria-current="page"' : '') + '>' + n[1] + '</a>').join('') + '</nav></aside>' +
      '<div class="toasts" id="toasts" role="status" aria-live="polite"></div>');
  }
  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
    $('toasts').appendChild(t); setTimeout(() => t.remove(), 4000);
  }
  function tabs(el, items, current, onSelect) {
    el.setAttribute('role', 'tablist');
    el.innerHTML = items.map((i) => '<button type="button" role="tab" aria-selected="' + (i.value === current) + '" data-v="' + esc(i.value) + '">' + esc(i.label) + '<span class="n">' + i.count + '</span></button>').join('');
    el.onclick = (ev) => { const b = ev.target.closest('button'); if (b) onSelect(b.dataset.v); };
  }
  function chips(el, items, clearAll) {
    el.hidden = !items.length;
    el.innerHTML = items.map((c, i) => '<span class="chip">' + esc(c.label) + '<button type="button" data-i="' + i + '" aria-label="Bỏ lọc ' + esc(c.label) + '">×</button></span>').join('') + (items.length ? '<button type="button" class="linkbtn" data-clear="1">Xóa tất cả bộ lọc</button>' : '');
    el.onclick = (ev) => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.clear) clearAll(); else items[+b.dataset.i].remove();
    };
  }
  /* One pager for every list: range + total, rows per page, Trước / Sau. */
  function pager(el, o) {
    const pages = Math.max(1, Math.ceil(o.total / o.size));
    el.hidden = !o.total;
    const from = (o.page - 1) * o.size + 1, to = Math.min(o.page * o.size, o.total);
    el.innerHTML = '<span>' + from + '–' + to + ' trên ' + nf.format(o.total) + ' ' + o.noun + '</span><div class="r"><label>Số dòng mỗi trang <select class="size" aria-label="Số dòng mỗi trang">' +
      [10, 20, 50].map((n) => '<option' + (n === o.size ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></label>' +
      '<span>Trang ' + o.page + '/' + pages + '</span><button type="button" class="btn prev"' + (o.page <= 1 ? ' disabled' : '') + '>‹ Trước</button><button type="button" class="btn next"' + (o.page >= pages ? ' disabled' : '') + '>Sau ›</button></div>';
    el.querySelector('.prev').onclick = () => o.onChange(o.page - 1, o.size);
    el.querySelector('.next').onclick = () => o.onChange(o.page + 1, o.size);
    el.querySelector('.size').onchange = (e) => o.onChange(1, +e.target.value);
  }
  /* States: ?state=empty | error | loading; otherwise a skeleton for ~400 ms. */
  let loading = true;
  const stateParam = () => new URLSearchParams(location.search).get('state') || '';
  function boot(render) {
    const s = stateParam();
    loading = s === 'loading' || s === '';
    render();
    if (s === '') setTimeout(() => { loading = false; render(); }, 400);
    App.retry = () => { const u = new URL(location.href); u.searchParams.delete('state'); history.replaceState(null, '', u); loading = true; render(); setTimeout(() => { loading = false; render(); }, 400); };
  }
  /* cfg: tbody, cols, box, pager, total (all records), noun, firstUse {text, action}, clear(). Returns true when it drew a non-data state. */
  function guard(cfg, filtered) {
    const s = stateParam(), box = cfg.box;
    box.className = 'statebox'; box.removeAttribute('role');
    const show = (html, role) => { box.hidden = false; box.innerHTML = html; if (role) box.setAttribute('role', role); cfg.pager.hidden = true; };
    if (loading) {
      cfg.tbody.innerHTML = Array.from({ length: 8 }, () => '<tr>' + '<td><span class="sk" style="width:' + 60 + '%"></span></td>'.repeat(cfg.cols) + '</tr>').join('');
      box.hidden = true; cfg.pager.hidden = true; cfg.tbody.setAttribute('aria-busy', 'true'); return true;
    }
    cfg.tbody.removeAttribute('aria-busy');
    if (s === 'error') { cfg.tbody.innerHTML = ''; box.classList.add('error'); show('<p class="t">Không tải được ' + cfg.noun + '.</p><p>Kiểm tra kết nối rồi thử lại.</p><button type="button" class="btn" id="retry">Thử lại</button>', 'alert'); $('retry').onclick = () => App.retry(); return true; }
    if (s === 'empty' || !cfg.total) { cfg.tbody.innerHTML = ''; show('<p class="t">' + cfg.firstUse.title + '</p><p>' + cfg.firstUse.text + '</p><button type="button" class="btn primary">' + cfg.firstUse.action + '</button>', 'status'); return true; }
    if (!filtered) { cfg.tbody.innerHTML = ''; show('<p class="t">Không có ' + cfg.noun + ' khớp bộ lọc.</p><button type="button" class="btn" id="clearf">Xóa bộ lọc</button>', 'status'); $('clearf').onclick = cfg.clear; return true; }
    box.hidden = true; return false;
  }
  return { shell, toast, tabs, chips, pager, boot, guard, badge, fmtDate, norm, esc, $, nf };
})();
