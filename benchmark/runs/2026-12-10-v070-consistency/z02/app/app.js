/* Shared building blocks for every screen: shell and page header, status badges, formatting, states, toast,
   confirmation dialog and the one list component (tabs, filter bar, chips, table, pager). Loaded by every page. */
(function () {
  const LOCALE = 'vi-VN';
  const DEPTS = ['Kế toán', 'Nhân sự', 'Kinh doanh', 'Marketing', 'Kỹ thuật', 'Vận hành', 'Chăm sóc khách hàng', 'Kho vận', 'Pháp chế', 'Mua hàng', 'Sản xuất', 'Hành chính'];
  const NAV = [
    { id: 'employees', href: 'employees.html', label: 'Nhân viên', icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
    { id: 'timesheets', href: 'timesheets.html', label: 'Bảng chấm công', icon: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>' },
    { id: 'leave-requests', href: 'leave-requests.html', label: 'Đơn nghỉ phép', icon: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>' },
    { id: 'reports', href: 'reports.html', label: 'Báo cáo', icon: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>' },
    { id: 'settings', href: 'settings.html', label: 'Cài đặt', icon: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>' },
  ];
  // One status vocabulary for the whole app: five tones, always with text.
  const TONE = {
    'Đang làm': 'success', 'Thử việc': 'info', 'Nghỉ phép': 'info', 'Nghỉ thai sản': 'info', 'Tạm hoãn': 'warning', 'Đã nghỉ': 'neutral',
    'Chờ duyệt': 'info', 'Đã duyệt': 'success', 'Từ chối': 'danger', 'Đã hủy': 'neutral',
    'Đúng giờ': 'success', 'Đi muộn': 'warning', 'Vắng': 'danger', 'Làm thêm': 'info',
  };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  const fmtNum = (n, d = 0) => new Intl.NumberFormat(LOCALE, { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
  const fmtDate = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4);
  const fmtNow = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return `${p.day}/${p.month}/${p.year} ${p.hour}:${p.minute}`;
  };
  const badge = (status) => `<span class="badge tone-${TONE[status] || 'neutral'}">${esc(status)}</span>`;
  const svg = (inner) => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const forcedState = () => new URLSearchParams(location.search).get('state');

  // ---- toast (role="status")
  let toastTimer;
  function toast(html, undo) {
    const box = document.getElementById('toast');
    box.innerHTML = `<div class="toast"><span>${html}</span>${undo ? '<button type="button" class="btn link" data-undo>Hoàn tác</button>' : ''}</div>`;
    if (undo) box.querySelector('[data-undo]').onclick = () => { box.innerHTML = ''; undo(); };
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { box.innerHTML = ''; }, 8000);
  }

  // ---- confirmation dialog; focus starts on Cancel. opts.reason asks for a required reason (reject).
  function confirmDialog(opts) {
    return new Promise((resolve) => {
      const d = document.createElement('dialog');
      d.className = 'dialog';
      d.setAttribute('role', 'alertdialog');
      d.setAttribute('aria-labelledby', 'dlg-title');
      d.setAttribute('aria-describedby', 'dlg-text');
      d.innerHTML = `<h2 id="dlg-title">${esc(opts.title)}</h2><p id="dlg-text">${esc(opts.text)}</p>` +
        (opts.reason ? `<label for="dlg-reason">${esc(opts.reason)} <span aria-hidden="true">*</span></label><textarea id="dlg-reason" rows="3" aria-describedby="dlg-err"></textarea><p id="dlg-err" class="field-error" role="alert" hidden></p>` : '') +
        `<div class="buttons"><button type="button" class="btn" data-cancel>Hủy</button><button type="button" class="btn ${opts.danger ? 'danger' : 'primary'}" data-ok>${esc(opts.okLabel)}</button></div>`;
      document.body.appendChild(d);
      let done = false;
      const finish = (v) => { if (done) return; done = true; if (d.open) d.close(); d.remove(); resolve(v); };
      d.querySelector('[data-cancel]').onclick = () => finish(null);
      d.addEventListener('cancel', (e) => { e.preventDefault(); finish(null); });
      d.querySelector('[data-ok]').onclick = () => {
        let reason = '';
        if (opts.reason) {
          const t = d.querySelector('#dlg-reason');
          reason = t.value.trim();
          if (!reason) {
            const err = d.querySelector('#dlg-err');
            err.textContent = 'Nhập lý do từ chối.'; err.hidden = false;
            t.setAttribute('aria-invalid', 'true'); t.focus();
            return;
          }
        }
        finish({ reason });
      };
      d.showModal();
      d.querySelector('[data-cancel]').focus();
    });
  }

  // ---- shell: sidebar + page header. cfg: { active, title, sub, primary: {id,label}, secondary: [{id,label}] }
  function page(cfg) {
    const main = document.querySelector('main');
    main.id = 'content';
    const skip = document.createElement('a');
    skip.className = 'skip'; skip.href = '#content'; skip.textContent = 'Chuyển đến nội dung';
    const aside = document.createElement('aside');
    aside.className = 'sidebar';
    aside.innerHTML = `<div class="brand">ChấmCông Pro</div><nav aria-label="Điều hướng chính">${NAV.map((n) => `<a href="${n.href}"${n.id === cfg.active ? ' aria-current="page"' : ''}>${svg(n.icon)}<span>${n.label}</span></a>`).join('')}</nav>`;
    document.body.prepend(skip);
    document.body.insertBefore(aside, main);
    const header = document.createElement('header');
    header.className = 'page-header';
    header.innerHTML = `<div><h1 id="page-title">${esc(cfg.title)}</h1>${cfg.sub ? `<p class="sub" id="page-sub">${esc(cfg.sub)}</p>` : ''}</div><div class="actions">` +
      (cfg.secondary || []).map((b) => `<button type="button" class="btn" id="${b.id}">${esc(b.label)}</button>`).join('') +
      (cfg.primary ? `<button type="button" class="btn primary" id="${cfg.primary.id}">${esc(cfg.primary.label)}</button>` : '') + '</div>';
    main.prepend(header);
    const t = document.createElement('div');
    t.id = 'toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite');
    document.body.appendChild(t);
  }

  // ---- state markup shared by every data region
  const emptyHtml = (title, text, action) => `<div class="state"><p class="title">${esc(title)}</p><p>${esc(text)}</p>${action ? `<button type="button" class="btn ${action.primary ? 'primary' : ''}" data-empty-action>${esc(action.label)}</button>` : ''}</div>`;
  const errorHtml = (what) => `<div class="state error" role="alert"><p class="title">${esc(what)} không tải được.</p><p>Kiểm tra kết nối rồi thử lại. Dữ liệu đã tải trước đó không bị mất.</p><button type="button" class="btn" data-retry>Thử lại</button></div>`;
  const skeletonHtml = (rows = 8) => `<div class="skeleton" aria-busy="true" aria-label="Đang tải">${Array.from({ length: rows }, () => '<div class="row"><div class="bar" style="width:80px"></div><div class="bar" style="width:180px"></div><div class="bar" style="width:120px"></div><div class="bar" style="width:90px;margin-left:auto"></div></div>').join('')}</div>`;

  // ---- the list component. cfg:
  // noun ('nhân viên'), data, columns [{label, num, trunc, actions, html(row)}], search {placeholder, text(row)},
  // tab {key, label, values}, filters [{key,label,all,options,test?,type?,more?}], sort(a,b), summary(rows) -> extra text,
  // first {title, text, action}, rowId(row)
  function list(mount, cfg) {
    const params = new URLSearchParams(location.search);
    let forced = params.get('state');
    const ui = { tab: params.get('status') || '', q: params.get('q') || '', page: Math.max(1, +params.get('page') || 1), size: 25, f: {} };
    cfg.filters.forEach((f) => { ui.f[f.key] = params.get(f.key) || ''; });
    const more = cfg.filters.filter((f) => f.more), inline = cfg.filters.filter((f) => !f.more);
    const NOUN = cfg.noun;
    const ctl = (f) => f.type === 'date'
      ? `<label>${esc(f.label)}<input type="date" id="${f.key}" ${f.attrs || ''}></label>`
      : `<label>${esc(f.label)}<select id="${f.key}"><option value="">${esc(f.all)}</option>${f.options.map((o) => `<option>${esc(o)}</option>`).join('')}</select></label>`;
    mount.innerHTML = `
      ${cfg.tab ? `<div class="tabs" id="tabs" role="group" aria-label="${esc(cfg.tab.label)}"></div>` : ''}
      <div class="filter-bar">
        <input type="search" id="q" placeholder="${esc(cfg.search.placeholder)}" aria-label="${esc(cfg.search.label)}">
        ${inline.map((f) => `<select id="${f.key}" aria-label="${esc(f.label)}"><option value="">${esc(f.all)}</option>${f.options.map((o) => `<option>${esc(o)}</option>`).join('')}</select>`).join('')}
        ${more.length ? '<button type="button" class="btn" id="more-toggle" aria-expanded="false" aria-controls="more-panel">Bộ lọc khác</button>' : ''}
      </div>
      ${more.length ? `<div class="more-panel" id="more-panel" role="group" aria-label="Bộ lọc khác" hidden>${more.map(ctl).join('')}</div>` : ''}
      <div class="chips" id="chips"></div>
      <p class="summary" id="summary" role="status"></p>
      <div id="region">
        <div data-state="ready" class="table-wrap"><table data-total-rows="0"><caption class="sr-only">Danh sách ${esc(NOUN)}</caption>
          <thead><tr>${cfg.columns.map((c) => `<th scope="col"${c.num ? ' class="num"' : ''}>${c.actions ? `<span class="sr-only">${esc(c.label)}</span>` : esc(c.label)}</th>`).join('')}</tr></thead>
          <tbody id="rows"></tbody></table></div>
        <div data-state="empty" id="empty" hidden></div>
        <div data-state="loading" hidden></div>
        <div data-state="error" hidden></div>
      </div>
      <div class="pager" id="pager"><span class="tnum" id="range"></span><div class="controls">
        <label for="size">Số dòng mỗi trang</label>
        <select id="size"><option>25</option><option>50</option><option>100</option></select>
        <button type="button" class="btn" id="prev">Trước</button><button type="button" class="btn" id="next">Sau</button></div></div>`;
    const $ = (id) => mount.querySelector('#' + id);
    $('q').value = ui.q;
    cfg.filters.forEach((f) => { $(f.key).value = ui.f[f.key]; });
    let data = forced === 'empty' ? [] : cfg.data;
    const panes = (s) => mount.querySelectorAll('#region [data-state]').forEach((e) => { e.hidden = e.dataset.state !== s; });

    const base = (skipTab) => {
      const q = norm(ui.q.trim());
      return data.filter((r) => (!q || norm(cfg.search.text(r)).includes(q))
        && cfg.filters.every((f) => !ui.f[f.key] || (f.test ? f.test(r, ui.f[f.key]) : r[f.field || f.key] === ui.f[f.key]))
        && (skipTab || !cfg.tab || !ui.tab || r[cfg.tab.key] === ui.tab));
    };
    const syncUrl = () => {
      const p = new URLSearchParams();
      if (ui.tab) p.set('status', ui.tab);
      if (ui.q) p.set('q', ui.q);
      cfg.filters.forEach((f) => { if (ui.f[f.key]) p.set(f.key, ui.f[f.key]); });
      if (ui.page > 1) p.set('page', ui.page);
      if (forced) p.set('state', forced);
      history.replaceState(null, '', p.toString() ? '?' + p : location.pathname);
    };
    const chipLabel = (f, v) => `${f.label}: ${f.type === 'date' ? fmtDate(v) : v}`;
    const activeChips = () => {
      const c = [];
      if (ui.q) c.push(['q', `Tìm: ${ui.q}`]);
      cfg.filters.forEach((f) => { if (ui.f[f.key]) c.push([f.key, chipLabel(f, ui.f[f.key])]); });
      return c;
    };
    const clearAll = () => {
      ui.q = ''; ui.tab = ''; ui.page = 1; $('q').value = '';
      cfg.filters.forEach((f) => { ui.f[f.key] = ''; $(f.key).value = ''; });
      render(); $('q').focus();
    };

    function render() {
      syncUrl();
      if (forced === 'loading' || forced === 'error') {
        panes(forced);
        mount.querySelector(`[data-state="${forced}"]`).innerHTML = forced === 'loading' ? skeletonHtml() : errorHtml('Danh sách ' + NOUN);
        $('pager').hidden = true; $('summary').textContent = '';
        return;
      }
      if (cfg.tab) {
        const rest = base(true);
        const values = ['', ...cfg.tab.values];
        $('tabs').innerHTML = values.map((v) => `<button type="button" data-tab="${esc(v)}" aria-pressed="${ui.tab === v}">${v ? esc(v) : 'Tất cả'}<span class="count tnum">${fmtNum(v ? rest.filter((r) => r[cfg.tab.key] === v).length : rest.length)}</span></button>`).join('');
      }
      const chips = activeChips();
      $('chips').innerHTML = chips.map(([k, t]) => `<span class="chip">${esc(t)}<button type="button" data-chip="${k}" aria-label="Bỏ bộ lọc ${esc(t)}">×</button></span>`).join('') + (chips.length ? '<button type="button" class="btn link" id="clear-all">Xóa tất cả</button>' : '');
      if (more.length) {
        const n = more.filter((f) => ui.f[f.key]).length;
        $('more-toggle').textContent = n ? `Bộ lọc khác (${n})` : 'Bộ lọc khác';
      }
      const rows = base().sort(cfg.sort);
      mount.querySelector('table').dataset.totalRows = rows.length;
      if (cfg.onRows) cfg.onRows(rows);
      $('summary').textContent = `${fmtNum(rows.length)} ${NOUN}` + (cfg.summary ? ' · ' + cfg.summary(rows) : '');
      if (!rows.length) {
        const first = !data.length;
        $('empty').innerHTML = first ? emptyHtml(cfg.first.title, cfg.first.text, cfg.first.action) : emptyHtml(`Không có ${NOUN} nào khớp bộ lọc`, 'Thử đổi từ khóa hoặc bộ lọc.', { label: 'Xóa bộ lọc' });
        panes('empty'); $('pager').hidden = true;
        return;
      }
      panes('ready'); $('pager').hidden = false;
      const pages = Math.max(1, Math.ceil(rows.length / ui.size));
      ui.page = Math.min(ui.page, pages);
      const start = (ui.page - 1) * ui.size, shown = rows.slice(start, start + ui.size);
      $('rows').innerHTML = shown.map((r) => `<tr${cfg.rowId ? ` data-id="${esc(cfg.rowId(r))}"` : ''}>${cfg.columns.map((c) => `<td class="${[c.num && 'num', c.trunc && 'trunc', c.actions && 'actions'].filter(Boolean).join(' ')}"${c.trunc ? ` title="${esc(c.trunc(r))}"` : ''}>${c.html(r)}</td>`).join('')}</tr>`).join('');
      $('range').textContent = `${fmtNum(start + 1)}–${fmtNum(start + shown.length)} trên ${fmtNum(rows.length)}`;
      $('prev').disabled = ui.page <= 1;
      $('next').disabled = ui.page >= pages;
    }

    mount.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab]');
      if (t) { ui.tab = t.dataset.tab; ui.page = 1; render(); return; }
      const c = e.target.closest('[data-chip]');
      if (c) {
        if (c.dataset.chip === 'q') { ui.q = ''; $('q').value = ''; } else { ui.f[c.dataset.chip] = ''; $(c.dataset.chip).value = ''; }
        ui.page = 1; render(); return;
      }
      if (e.target.closest('#clear-all')) { clearAll(); return; }
      if (e.target.closest('[data-retry]')) { forced = null; load(); return; }
      if (e.target.closest('[data-empty-action]')) {
        if (!data.length) { const b = document.getElementById(cfg.first.action.id); if (b) b.click(); } else clearAll();
      }
    });
    $('q').addEventListener('input', (e) => { ui.q = e.target.value; ui.page = 1; render(); });
    cfg.filters.forEach((f) => $(f.key).addEventListener('change', (e) => { ui.f[f.key] = e.target.value; ui.page = 1; render(); }));
    if (more.length) $('more-toggle').addEventListener('click', function () { const p = $('more-panel'); p.hidden = !p.hidden; this.setAttribute('aria-expanded', String(!p.hidden)); });
    $('size').addEventListener('change', (e) => { ui.size = +e.target.value; ui.page = 1; render(); });
    $('prev').addEventListener('click', () => { ui.page--; render(); });
    $('next').addEventListener('click', () => { ui.page++; render(); });
    if (more.some((f) => ui.f[f.key])) { $('more-panel').hidden = false; $('more-toggle').setAttribute('aria-expanded', 'true'); }

    // No ?state: a skeleton on first load that resolves to the data. ?state=loading holds it.
    function load() {
      if (forced === 'loading' || forced === 'error') { render(); return; }
      panes('loading'); mount.querySelector('[data-state="loading"]').innerHTML = skeletonHtml(); $('pager').hidden = true;
      setTimeout(render, 300);
    }
    load();
    return { render, rows: () => data, setData: (d) => { data = d; render(); } };
  }

  window.EAUI = { DEPTS, TONE, esc, norm, fmtNum, fmtDate, fmtNow, badge, svg, forcedState, toast, confirmDialog, page, list, emptyHtml, errorHtml, skeletonHtml };
})();
