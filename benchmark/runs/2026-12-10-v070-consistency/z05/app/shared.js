/* Shared behaviour of every screen: shell, pager, status badges, list states, toast, formatting. */
(function () {
  const ICONS = {
    employees: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    timesheets: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'leave-requests': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    reports: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'
  };
  const NAV = [['employees', 'Nhân viên'], ['timesheets', 'Bảng chấm công'], ['leave-requests', 'Đơn nghỉ phép'], ['reports', 'Báo cáo'], ['settings', 'Cài đặt']];
  const svg = (k) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[k] + '</svg>';

  // Status vocabulary (DESIGN.md): five tones, always with text.
  const TONES = {
    'Đang làm': 'success', 'Thử việc': 'info', 'Nghỉ phép': 'info', 'Nghỉ thai sản': 'neutral', 'Tạm hoãn': 'warning', 'Đã nghỉ': 'neutral',
    'Chờ duyệt': 'info', 'Đã duyệt': 'success', 'Từ chối': 'danger', 'Đã hủy': 'neutral',
    'Đúng giờ': 'success', 'Đi muộn': 'warning', 'Vắng': 'danger', 'Làm thêm': 'info'
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const EAUI = {
    state: new URLSearchParams(location.search).get('state'),
    esc,
    badge: (status) => '<span class="badge tone-' + (TONES[status] || 'neutral') + '">' + esc(status) + '</span>',
    fmtDate: (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4),
    norm: (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'),
    num: (n) => new Intl.NumberFormat('vi-VN').format(n),

    shell(current) {
      const aside = document.querySelector('aside.sidebar');
      aside.innerHTML = '<div class="logo">' + svg('timesheets') + '<span>ChấmCông Pro</span></div><nav aria-label="Điều hướng chính">' +
        NAV.map(([k, t]) => '<a href="' + k + '.html"' + (k === current ? ' aria-current="page"' : '') + '>' + svg(k) + t + '</a>').join('') + '</nav>';
    },

    toast(msg) {
      let host = document.getElementById('toasts');
      if (!host) { host = document.createElement('div'); host.id = 'toasts'; host.setAttribute('role', 'status'); document.body.appendChild(host); }
      const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; host.appendChild(t);
      setTimeout(() => t.remove(), 4000);
    },

    // Chips for applied filters followed by "Xóa tất cả". filters: [{label, clear()}]
    chips(host, filters, clearAll) {
      host.innerHTML = filters.map((f, i) => '<span class="chip">' + esc(f.label) + '<button type="button" data-i="' + i + '" aria-label="Bỏ lọc ' + esc(f.label) + '">×</button></span>').join('') +
        (filters.length ? '<button type="button" class="clear">Xóa tất cả</button>' : '');
      host.onclick = (ev) => {
        const b = ev.target.closest('button'); if (!b) return;
        if (b.classList.contains('clear')) clearAll(); else filters[+b.dataset.i].clear();
      };
    },

    // Status tabs with counts. tabs: [{value, label, count}]
    tabs(host, tabs, current, onPick) {
      host.innerHTML = tabs.map((t) => '<button type="button" role="tab" aria-selected="' + (t.value === current) + '" data-v="' + esc(t.value) + '">' + esc(t.label) + ' ' + t.count + '</button>').join('');
      host.onclick = (ev) => { const b = ev.target.closest('button'); if (b) onPick(b.dataset.v); };
    },

    // The app's one pager: range and total, rows per page, Trước / Sau.
    pager(host, o) {
      const pages = Math.max(1, Math.ceil(o.total / o.size));
      const from = o.total ? (o.page - 1) * o.size + 1 : 0, to = Math.min(o.page * o.size, o.total);
      host.innerHTML = '<span>' + from + '–' + to + ' / ' + o.total + ' ' + o.noun + '</span><div class="right"><label>Số dòng mỗi trang <select aria-label="Số dòng mỗi trang">' +
        [10, 20, 50].map((n) => '<option' + (n === o.size ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></label>' +
        '<button type="button" class="btn secondary sm" data-p="-1"' + (o.page <= 1 ? ' disabled' : '') + '>Trước</button>' +
        '<button type="button" class="btn secondary sm" data-p="1"' + (o.page >= pages || !o.total ? ' disabled' : '') + '>Sau</button></div>';
      host.querySelector('select').onchange = (e) => o.onSize(+e.target.value);
      host.querySelectorAll('button[data-p]').forEach((b) => { b.onclick = () => o.onPage(o.page + +b.dataset.p); });
    },

    skeleton(tbody, cols, rows) {
      let h = '';
      for (let r = 0; r < (rows || 8); r++) h += '<tr aria-hidden="true">' + '<td><span class="skel"></span></td>'.repeat(cols) + '</tr>';
      tbody.innerHTML = h;
    },

    box(host, kind, c) {
      const t = { first: [c.firstTitle, c.firstText], none: [c.noneTitle, c.noneText], error: ['Không tải được dữ liệu', 'Không thể tải danh sách lúc này. Hãy thử lại.'] }[kind];
      const action = kind === 'error' ? '<button type="button" class="btn" data-act="retry">Thử lại</button>' : kind === 'none' ? '<button type="button" class="btn secondary" data-act="clear">Xóa bộ lọc</button>' : (c.action ? '<button type="button" class="btn" data-act="first">' + esc(c.action) + '</button>' : '');
      host.innerHTML = '<strong>' + esc(t[0]) + '</strong><p>' + esc(t[1]) + '</p>' + action;
      host.setAttribute('role', kind === 'error' ? 'alert' : 'status');
      host.hidden = false;
      host.onclick = (ev) => {
        const a = ev.target.closest('button'); if (!a) return;
        if (a.dataset.act === 'retry') { const u = new URL(location.href); u.searchParams.delete('state'); location.href = u.toString(); }
        else if (a.dataset.act === 'clear') c.onClear();
        else if (a.dataset.act === 'first' && c.onFirst) c.onFirst();
      };
    },

    // Start a list: ?state=loading holds the skeleton, ?state=error and ?state=empty show their state,
    // otherwise a skeleton resolves to the data. c: {tbody, cols, stateHost, pagerHost, toolbars[], first*, none*, onClear, ready()}
    boot(c) {
      const table = c.tbody.closest('table');
      const lock = (on) => { table.hidden = on; c.pagerHost.hidden = on; (c.toolbars || []).forEach((t) => { if (t) t.hidden = on; }); };
      if (EAUI.state === 'loading') { EAUI.skeleton(c.tbody, c.cols); c.tbody.closest('.tablewrap').setAttribute('aria-busy', 'true'); return; }
      if (EAUI.state === 'error') { lock(true); EAUI.box(c.stateHost, 'error', c); return; }
      if (EAUI.state === 'empty') { lock(true); EAUI.box(c.stateHost, 'first', c); return; }
      EAUI.skeleton(c.tbody, c.cols);
      setTimeout(c.ready, 400);
    },
    // Show rows or the no-results state.
    result(c, count) {
      const none = count === 0;
      c.tbody.closest('table').hidden = none; c.pagerHost.hidden = none;
      if (none) EAUI.box(c.stateHost, 'none', c); else c.stateHost.hidden = true;
    }
  };
  window.EAUI = EAUI;
})();
