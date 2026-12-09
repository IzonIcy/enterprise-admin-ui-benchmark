/* ChấmCông Pro shared behaviour: shell, pager, status badge, dates, states, tabs, chips, toast, confirm dialog. */
const EAUI = (() => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const fmtIso = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4);

  /* ---------- Shell ---------- */
  const ico = (d) => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  const ICONS = {
    users: ico('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
    clock: ico('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    cal: ico('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
    chart: ico('<path d="M3 3v18h18M8 17V9M13 17V5M18 17v-6"/>'),
    gear: ico('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>'),
    plus: ico('<path d="M12 5v14M5 12h14"/>'),
    down: ico('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'),
    x: '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  };
  const NAV = [
    ['Chấm công', [['employees.html', 'Nhân viên', 'users'], ['timesheets.html', 'Bảng chấm công', 'clock'], ['leave-requests.html', 'Đơn nghỉ phép', 'cal']]],
    ['Tổng hợp', [['reports.html', 'Báo cáo', 'chart']]],
    ['Hệ thống', [['settings.html', 'Cài đặt', 'gear']]],
  ];
  function shell(current) {
    const el = $('shell');
    el.className = 'sidebar';
    el.innerHTML = '<div class="logo"><i>' + ICONS.clock + '</i><span>ChấmCông Pro</span></div><nav aria-label="Điều hướng chính">' +
      NAV.map(([g, items]) => '<div class="group-label">' + g + '</div>' + items.map(([h, t, i]) => '<a href="' + h + '"' + (h === current ? ' aria-current="page"' : '') + '>' + ICONS[i] + '<span>' + t + '</span></a>').join('')).join('') + '</nav>';
    const live = document.createElement('div');
    live.id = 'live'; live.setAttribute('role', 'status'); live.className = 'toast-host';
    document.body.appendChild(live);
  }

  /* ---------- Status vocabulary: one tone per status, always with text ---------- */
  const TONES = {
    'Đang làm': 'success', 'Thử việc': 'info', 'Nghỉ phép': 'info', 'Nghỉ thai sản': 'info', 'Tạm hoãn': 'warning', 'Đã nghỉ': 'neutral',
    'Đúng giờ': 'success', 'Đi muộn': 'warning', 'Vắng': 'danger', 'Làm thêm': 'info',
    'Chờ duyệt': 'info', 'Đã duyệt': 'success', 'Từ chối': 'danger', 'Đã hủy': 'neutral',
  };
  const badge = (s) => '<span class="badge tone-' + (TONES[s] || 'neutral') + '">' + esc(s) + '</span>';

  /* ---------- Mock state from the URL: ?state=empty|error|loading ---------- */
  const mockState = () => new URLSearchParams(location.search).get('state');

  /* Data region flow: loading skeleton -> data, with first-use, error and held-loading reachable by URL. */
  function flow(o) {
    const f = { phase: 'loading' };
    const st = mockState();
    const showState = (html) => { $('state').innerHTML = html; $('state').hidden = false; $('tablewrap').hidden = true; o.pager.host.hidden = true; $('empty').hidden = true; };
    f.apply = () => {
      $('state').hidden = true; $('tablewrap').hidden = false; o.pager.host.hidden = false;
      if (f.phase === 'loading') {
        $('rows').innerHTML = Array.from({ length: 6 }, () => '<tr aria-hidden="true">' + Array.from({ length: o.cols }, () => '<td><span class="skel"></span></td>').join('') + '</tr>').join('');
        $('empty').hidden = true; o.pager.host.hidden = true; $('tablewrap').setAttribute('aria-busy', 'true');
        return false;
      }
      $('tablewrap').removeAttribute('aria-busy');
      if (f.phase === 'error') { showState('<div role="alert"><strong>Không tải được ' + o.noun + '</strong>Đã có lỗi khi tải dữ liệu. Các bộ lọc của bạn vẫn được giữ.<br><button type="button" class="btn" id="retry">Thử lại</button></div>'); $('retry').addEventListener('click', () => { history.replaceState(null, '', location.pathname); f.phase = 'ready'; o.render(); }); return false; }
      if (f.phase === 'empty') { showState('<strong>Chưa có ' + o.noun + '</strong>' + o.firstUse + '<br>' + (o.action ? '<button type="button" class="btn">' + o.action + '</button>' : '')); return false; }
      return true;
    };
    if (st === 'loading') f.phase = 'loading';
    else if (st === 'error') f.phase = 'error';
    else if (st === 'empty') f.phase = 'empty';
    else setTimeout(() => { f.phase = 'ready'; o.render(); }, 300);
    return f;
  }

  /* ---------- Pager: range and total left; rows per page and Previous / Next right ---------- */
  function pager(hostId, noun, onChange) {
    const host = $(hostId);
    host.className = 'pager';
    host.innerHTML = '<span id="range" role="status"></span><div class="right"><label for="size">Số dòng mỗi trang</label><select id="size"><option>10</option><option selected>20</option><option>50</option></select><button type="button" class="btn secondary sm" id="prev">Trước</button><button type="button" class="btn secondary sm" id="next">Sau</button></div>';
    const p = { host, page: 1, size: 20 };
    p.slice = (all) => {
      p.size = +$('size').value;
      const pages = Math.max(1, Math.ceil(all.length / p.size));
      if (p.page > pages) p.page = pages;
      $('range').textContent = all.length ? (p.page - 1) * p.size + 1 + '–' + Math.min(p.page * p.size, all.length) + ' trên ' + all.length + ' ' + noun : '0 ' + noun;
      $('prev').disabled = p.page <= 1;
      $('next').disabled = p.page >= pages;
      return all.slice((p.page - 1) * p.size, p.page * p.size);
    };
    p.reset = () => { p.page = 1; };
    $('prev').addEventListener('click', () => { p.page--; onChange(); });
    $('next').addEventListener('click', () => { p.page++; onChange(); });
    $('size').addEventListener('change', () => { p.page = 1; onChange(); });
    return p;
  }

  /* ---------- Status tabs with counts ---------- */
  function tabs(hostId, items, onSelect) {
    const host = $(hostId);
    host.className = 'tabs chips';
    host.setAttribute('role', 'group');
    host.setAttribute('aria-label', 'Lọc theo trạng thái');
    host.innerHTML = items.map(([v, l]) => '<button type="button" data-s="' + esc(v) + '" aria-pressed="' + (v === '') + '">' + esc(l) + '<span class="count"></span></button>').join('');
    const t = { value: '' };
    host.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b) return; t.set(b.dataset.s); onSelect(); });
    t.set = (v) => { t.value = v; host.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.s === v))); };
    t.counts = (fn) => host.querySelectorAll('button').forEach((b) => { b.querySelector('.count').textContent = fn(b.dataset.s); });
    return t;
  }

  /* ---------- Applied filter chips + Clear all ---------- */
  function chips(hostId, list, onClearAll) {
    const host = $(hostId);
    host.hidden = !list.length;
    host.innerHTML = list.map((c, i) => '<button type="button" class="chip" data-i="' + i + '" aria-label="Bỏ bộ lọc ' + esc(c.label) + '">' + esc(c.label) + '<span class="x">' + ICONS.x + '</span></button>').join('') + '<button type="button" class="linkbtn" id="clearall">Xóa tất cả</button>';
    host.onclick = (ev) => {
      const c = ev.target.closest('.chip'); if (c) { list[+c.dataset.i].clear(); return; }
      if (ev.target.id === 'clearall') onClearAll();
    };
  }

  /* ---------- Toast (names the record, optional Undo) ---------- */
  let timer;
  function toast(msg, undo) {
    const host = $('live');
    host.innerHTML = '<div class="toast"><span>' + esc(msg) + '</span>' + (undo ? '<button type="button" id="undo">Hoàn tác</button>' : '') + '</div>';
    if (undo) $('undo').addEventListener('click', () => { host.innerHTML = ''; undo(); });
    clearTimeout(timer); timer = setTimeout(() => { host.innerHTML = ''; }, 6000);
  }

  /* ---------- Confirmation: names the record and the consequence; focus starts on Cancel ---------- */
  function confirmDialog({ title, body, ok, danger, reason }) {
    return new Promise((resolve) => {
      const d = document.createElement('dialog');
      d.setAttribute('aria-labelledby', 'dlg-t');
      d.innerHTML = '<h2 id="dlg-t">' + esc(title) + '</h2><p>' + esc(body) + '</p>' + (reason ? '<label class="field"><span class="lbl">Lý do từ chối *</span><textarea id="dlg-r" rows="3" required></textarea><span class="err" id="dlg-e" hidden>Nhập lý do từ chối.</span></label>' : '') + '<div class="foot"><button type="button" class="btn secondary" id="dlg-c">Hủy</button><button type="button" class="btn' + (danger ? ' danger' : '') + '" id="dlg-o">' + esc(ok) + '</button></div>';
      document.body.appendChild(d);
      const done = (v) => { d.close(); d.remove(); resolve(v); };
      d.querySelector('#dlg-c').addEventListener('click', () => done(null));
      d.addEventListener('cancel', (e) => { e.preventDefault(); done(null); });
      d.querySelector('#dlg-o').addEventListener('click', () => {
        const r = reason ? d.querySelector('#dlg-r').value.trim() : '';
        if (reason && !r) { d.querySelector('#dlg-e').hidden = false; d.querySelector('#dlg-r').focus(); return; }
        done({ reason: r });
      });
      d.showModal();
      d.querySelector('#dlg-c').focus();
    });
  }

  return { $, esc, norm, fmtIso, ICONS, shell, badge, mockState, flow, pager, tabs, chips, toast, confirmDialog };
})();
