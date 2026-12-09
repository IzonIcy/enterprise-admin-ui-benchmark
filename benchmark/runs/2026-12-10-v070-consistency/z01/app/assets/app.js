/* Shared behaviour for every screen: shell, status badges, formats, states, toast, and the one list component
   (status tabs, filter bar with chips, table, pager). */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const nf = new Intl.NumberFormat('vi-VN');
  const nf1 = new Intl.NumberFormat('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const fmtDate = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4);
  const stateParam = () => new URLSearchParams(location.search).get('state') || '';

  /* One status vocabulary: five tones, always with text (DESIGN.md). */
  const TONES = {
    'Đang làm': 'success', 'Thử việc': 'info', 'Nghỉ phép': 'info', 'Nghỉ thai sản': 'info', 'Tạm hoãn': 'warning', 'Đã nghỉ': 'neutral',
    'Chờ duyệt': 'info', 'Đã duyệt': 'success', 'Từ chối': 'danger', 'Đã hủy': 'neutral',
    'Đúng giờ': 'success', 'Đi muộn': 'warning', 'Vắng': 'danger', 'Làm thêm': 'info'
  };
  const badge = (s) => '<span class="badge tone-' + (TONES[s] || 'neutral') + '">' + esc(s) + '</span>';

  const NAV = [['employees.html', 'Nhân viên'], ['timesheets.html', 'Bảng chấm công'], ['leave-requests.html', 'Đơn nghỉ phép'], ['reports.html', 'Báo cáo'], ['settings.html', 'Cài đặt']];
  function shell() {
    const cur = location.pathname.split('/').pop() || 'employees.html';
    const html = '<a class="skip" href="#main">Bỏ qua điều hướng</a><aside class="sidebar"><div class="logo">ChấmCông Pro</div><nav aria-label="Điều hướng chính">' +
      NAV.map((n) => '<a href="' + n[0] + '"' + (n[0] === cur ? ' aria-current="page"' : '') + '>' + n[1] + '</a>').join('') + '</nav></aside>';
    document.body.insertAdjacentHTML('afterbegin', html);
  }

  function toast(msg) {
    let box = $('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); document.body.appendChild(box); }
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; box.appendChild(t);
    setTimeout(() => t.remove(), 5000);
  }

  const skeleton = (n, cols) => '<div role="status" aria-busy="true"><span class="sr-only">Đang tải…</span>' + Array.from({ length: n }, () => '<div class="skel">' + '<i></i>'.repeat(cols || 5) + '</div>').join('') + '</div>';

  /* States: no parameter = skeleton then data; ?state=empty | error | loading. */
  function guard(host, show, o) {
    const data = $('[data-data]', host);
    const slot = document.createElement('div'); slot.className = 'state'; host.appendChild(slot);
    function run() {
      const s = stateParam();
      data.hidden = true; slot.hidden = false;
      if (s === 'error') {
        slot.innerHTML = '<div class="error" role="alert"><p>' + esc(o.errorText || 'Không tải được dữ liệu.') + '</p><button type="button" class="btn" id="retry">Thử lại</button></div>';
        $('#retry', slot).addEventListener('click', () => { const u = new URL(location.href); u.searchParams.delete('state'); history.replaceState(null, '', u); run(); });
        return;
      }
      slot.innerHTML = skeleton(o.rows || 6, o.cols);
      if (s === 'loading') return;
      if (s === 'empty' || (o.isEmpty && o.isEmpty())) {
        slot.innerHTML = '<div class="empty"><p>' + esc(o.firstUse) + '</p>' + (o.firstAction ? '<button type="button" class="btn primary" id="first-action">' + esc(o.firstAction) + '</button>' : '<button type="button" class="btn" id="first-action">Tải lại dữ liệu</button>') + '</div>';
        $('#first-action', slot).addEventListener('click', () => { if (o.firstAction) return; const u = new URL(location.href); u.searchParams.delete('state'); history.replaceState(null, '', u); run(); });
        return;
      }
      setTimeout(() => { slot.hidden = true; data.hidden = false; show(); }, 400);
    }
    run();
    return run;
  }

  /* The one list: tabs with counts, search + filters + More filters, chips with Clear all, table, pager. */
  function list(o) {
    const root = $(o.root);
    const sizes = [25, 50, 100];
    const st = { q: '', tab: '', f: {}, page: 1, size: 25 };
    (o.filters || []).forEach((f) => { st.f[f.id] = ''; });
    const inline = (o.filters || []).slice(0, 3 - 0).filter((f) => !f.more);
    const more = (o.filters || []).filter((f) => f.more);
    const ctl = (f) => {
      if (f.type === 'date') return '<label>' + esc(f.label) + '<input type="date" data-f="' + f.id + '"' + (f.min ? ' min="' + f.min + '" max="' + f.max + '"' : '') + '></label>';
      return '<label class="' + (f.more ? '' : 'sr-wrap') + '"><span class="' + (f.more ? '' : 'sr-only') + '">' + esc(f.label) + '</span><select data-f="' + f.id + '"><option value="">' + esc(f.all) + '</option>' + f.options.map((x) => '<option>' + esc(x) + '</option>').join('') + '</select></label>';
    };
    root.innerHTML =
      '<div data-data hidden>' +
      (o.tabs ? '<div class="tabs" role="tablist" aria-label="Trạng thái"></div>' : '') +
      '<div class="filter-bar"><input type="search" data-q placeholder="' + esc(o.searchPlaceholder) + '" aria-label="' + esc(o.searchPlaceholder) + '">' +
      inline.map(ctl).join('') +
      (more.length ? '<button type="button" class="btn" data-more-btn aria-expanded="false" aria-controls="more-panel">Bộ lọc khác</button>' : '') + '</div>' +
      (more.length ? '<div class="more-panel" id="more-panel" hidden>' + more.map(ctl).join('') + '</div>' : '') +
      '<div class="chips" data-chips aria-live="polite"></div>' +
      '<p class="summary" data-summary></p>' +
      '<div class="table-wrap"><table><thead><tr>' + o.columns.map((c) => '<th scope="col"' + (c.num ? ' class="num"' : '') + '>' + esc(c.label) + '</th>').join('') + '</tr></thead><tbody data-rows></tbody></table></div>' +
      '<div class="empty" data-none hidden><p>' + esc(o.noResults) + '</p><button type="button" class="btn" data-clear>Xóa bộ lọc</button></div>' +
      '<div class="pager"><span data-range></span><div class="right"><label>Số dòng mỗi trang <select data-size>' + sizes.map((s) => '<option>' + s + '</option>').join('') + '</select></label>' +
      '<button type="button" class="btn" data-prev>Trước</button><button type="button" class="btn" data-next>Sau</button></div></div></div>';

    const match = (r, skipTab) => {
      if (st.q && !norm(o.searchText(r)).includes(norm(st.q))) return false;
      for (const f of o.filters || []) {
        const v = st.f[f.id]; if (!v) continue;
        if (f.type === 'date') { if (f.op === 'from' ? r[f.field] < v : r[f.field] > v) return false; } else if (r[f.field] !== v) return false;
      }
      return skipTab || !st.tab || r[o.tabs.field] === st.tab;
    };
    function render() {
      const base = o.data.filter((r) => match(r, true));
      const rows = base.filter((r) => !st.tab || r[o.tabs && o.tabs.field] === st.tab).sort(o.sort);
      if (o.tabs) {
        const tabs = [['', o.tabs.allLabel || 'Tất cả']].concat(o.tabs.values.map((v) => [v, v]));
        $('.tabs', root).innerHTML = tabs.map((t) => '<button type="button" role="tab" data-tab="' + esc(t[0]) + '" aria-selected="' + (t[0] === st.tab) + '">' + esc(t[1]) + '<span class="n">' + (t[0] ? base.filter((r) => r[o.tabs.field] === t[0]).length : base.length) + '</span></button>').join('');
      }
      const pages = Math.max(1, Math.ceil(rows.length / st.size));
      if (st.page > pages) st.page = pages;
      const from = (st.page - 1) * st.size, view = rows.slice(from, from + st.size);
      $('[data-rows]', root).innerHTML = view.map((r) => '<tr>' + o.columns.map((c) => '<td' + (c.num ? ' class="num"' : '') + '>' + c.cell(r) + '</td>').join('') + '</tr>').join('');
      $('.table-wrap', root).hidden = !view.length; $('[data-none]', root).hidden = view.length > 0;
      $('[data-range]', root).textContent = rows.length ? (from + 1) + '–' + (from + view.length) + ' / ' + nf.format(rows.length) : '0 / 0';
      $('[data-prev]', root).disabled = st.page <= 1; $('[data-next]', root).disabled = st.page >= pages;
      $('[data-summary]', root).textContent = o.summary ? o.summary(rows) : nf.format(rows.length) + ' ' + o.noun;
      const chips = [];
      if (st.q) chips.push(['q', 'Từ khóa: ' + st.q]);
      (o.filters || []).forEach((f) => { if (st.f[f.id]) chips.push([f.id, f.label + ': ' + (f.type === 'date' ? fmtDate(st.f[f.id]) : st.f[f.id])]); });
      $('[data-chips]', root).innerHTML = chips.map((c) => '<span class="chip">' + esc(c[1]) + '<button type="button" data-rm="' + c[0] + '" aria-label="Bỏ bộ lọc ' + esc(c[1]) + '">×</button></span>').join('') + (chips.length ? '<button type="button" class="link-btn" data-clear>Xóa tất cả</button>' : '');
      const mc = more.filter((f) => st.f[f.id]).length;
      const mb = $('[data-more-btn]', root); if (mb) mb.textContent = 'Bộ lọc khác' + (mc ? ' (' + mc + ')' : '');
      if (o.onRender) o.onRender(view);
    }
    const clear = () => { st.q = ''; st.tab = ''; Object.keys(st.f).forEach((k) => { st.f[k] = ''; }); $('[data-q]', root).value = ''; root.querySelectorAll('[data-f]').forEach((e) => { e.value = ''; }); st.page = 1; render(); };
    root.addEventListener('click', (ev) => {
      const t = ev.target.closest('button'); if (!t) return;
      if (t.dataset.tab !== undefined) { st.tab = t.dataset.tab; st.page = 1; render(); }
      else if (t.matches('[data-clear]')) clear();
      else if (t.dataset.rm) { if (t.dataset.rm === 'q') { st.q = ''; $('[data-q]', root).value = ''; } else { st.f[t.dataset.rm] = ''; $('[data-f="' + t.dataset.rm + '"]', root).value = ''; } st.page = 1; render(); }
      else if (t.matches('[data-prev]')) { st.page--; render(); }
      else if (t.matches('[data-next]')) { st.page++; render(); }
      else if (t.matches('[data-more-btn]')) { const p = $('#more-panel', root); p.hidden = !p.hidden; t.setAttribute('aria-expanded', String(!p.hidden)); }
    });
    $('[data-q]', root).addEventListener('input', (e) => { st.q = e.target.value.trim(); st.page = 1; render(); });
    root.querySelectorAll('[data-f]').forEach((e) => e.addEventListener('input', () => { st.f[e.dataset.f] = e.value; st.page = 1; render(); }));
    $('[data-size]', root).addEventListener('change', (e) => { st.size = +e.target.value; st.page = 1; render(); });
    return guard(root, render, { rows: 8, cols: o.columns.length, firstUse: o.firstUse, firstAction: o.firstAction, isEmpty: () => !o.data.length });
  }

  window.EAUI = { $, esc, norm, nf, nf1, fmtDate, badge, shell, toast, guard, list, stateParam, skeleton };
  shell();
})();
