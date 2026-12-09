/* Shared patterns for every screen: status tones, dates, pager, states, toast, confirm dialog. */
(function () {
  var TONES = {
    // employees
    'Đang làm': 'success', 'Thử việc': 'info', 'Nghỉ phép': 'neutral', 'Nghỉ thai sản': 'neutral', 'Tạm hoãn': 'warning', 'Đã nghỉ': 'neutral',
    // attendance
    'Đúng giờ': 'success', 'Đi muộn': 'warning', 'Vắng': 'danger', 'Làm thêm': 'info',
    // approvals and leave requests
    'Chờ duyệt': 'info', 'Đã duyệt': 'success', 'Từ chối': 'danger', 'Đã hủy': 'neutral'
  };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var E = window.EAUI = {
    esc: esc,
    $: function (id) { return document.getElementById(id); },
    badge: function (status) { return '<span class="badge tone-' + (TONES[status] || 'neutral') + '">' + esc(status) + '</span>'; },
    fmtDate: function (iso) { return iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4); },
    num: function (n) { return new Intl.NumberFormat('vi-VN').format(n); },
    norm: function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); },
    mode: function () { return new URLSearchParams(location.search).get('state') || ''; },
    skeleton: function (cols, rows) {
      var tr = '<tr class="skel-row animate-pulse" aria-busy="true">' + new Array(cols + 1).join('<td><i style="display:block;height:12px;border-radius:2px;background:#f1f5f9"></i></td>') + '</tr>';
      return new Array((rows || 6) + 1).join(tr);
    },
    // kind: first | none | error. o: {noun, createLabel, onCreate id}
    stateHtml: function (kind, o) {
      if (kind === 'error') return '<div class="state" role="alert"><strong>Không tải được ' + esc(o.noun) + '</strong>Đã xảy ra lỗi khi tải dữ liệu. Dữ liệu đã nhập không bị mất.<br><button type="button" class="btn secondary" data-state-action="retry">Thử lại</button></div>';
      if (kind === 'none') return '<div class="state" role="status"><strong>Không có ' + esc(o.noun) + ' nào khớp bộ lọc</strong>Thử bỏ bớt bộ lọc hoặc đổi từ khóa tìm kiếm.<br><button type="button" class="btn secondary" data-state-action="clear">Xóa bộ lọc</button></div>';
      return '<div class="state" role="status"><strong>Chưa có ' + esc(o.noun) + ' nào</strong>' + esc(o.firstUse || '') + (o.createLabel ? '<br><button type="button" class="btn" data-state-action="create">' + esc(o.createLabel) + '</button>' : '') + '</div>';
    },
    // Pager: "Hiển thị 1–10 trên 48 nhân viên" + rows per page + Trước / Sau
    pager: function (el, o) {
      var pages = Math.max(1, Math.ceil(o.total / o.size));
      if (!o.total) { el.innerHTML = ''; return; }
      var from = (o.page - 1) * o.size + 1, to = Math.min(o.page * o.size, o.total);
      el.className = 'pager';
      el.innerHTML = '<span>Hiển thị ' + from + '–' + to + ' trên ' + E.num(o.total) + ' ' + esc(o.noun) + '</span>' +
        '<div class="ctl"><label for="pg-size">Số dòng mỗi trang</label><select id="pg-size" aria-label="Số dòng mỗi trang">' +
        [10, 20, 50].map(function (n) { return '<option' + (n === o.size ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select>' +
        '<button type="button" class="btn secondary" id="pg-prev"' + (o.page <= 1 ? ' disabled' : '') + '>Trước</button>' +
        '<span>Trang ' + o.page + ' / ' + pages + '</span>' +
        '<button type="button" class="btn secondary" id="pg-next"' + (o.page >= pages ? ' disabled' : '') + '>Sau</button></div>';
      el.querySelector('#pg-size').onchange = function () { o.onSize(+this.value); };
      el.querySelector('#pg-prev').onclick = function () { o.onPage(o.page - 1); };
      el.querySelector('#pg-next').onclick = function () { o.onPage(o.page + 1); };
    },
    toast: function (msg) {
      var t = document.createElement('div');
      t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
      document.body.appendChild(t);
      setTimeout(function () { t.remove(); }, 4000);
    },
    // Confirmation dialog: names the record and the consequence, focus starts on Cancel. o: {title, body, confirm, danger, reason}
    confirm: function (o) {
      return new Promise(function (resolve) {
        var d = document.createElement('dialog');
        d.setAttribute('aria-labelledby', 'dlg-t');
        d.innerHTML = '<h2 id="dlg-t">' + esc(o.title) + '</h2><p style="margin:0">' + esc(o.body) + '</p>' +
          (o.reason ? '<label class="field" for="dlg-reason" style="margin-top:12px">Lý do *</label><textarea id="dlg-reason" rows="3" style="width:100%" aria-describedby="dlg-err"></textarea><p class="field-error" id="dlg-err" role="alert" hidden>Nhập lý do từ chối.</p>' : '') +
          '<div class="actions"><button type="button" class="btn secondary" data-r="0">Hủy</button><button type="button" class="btn' + (o.danger ? ' danger' : '') + '" data-r="1">' + esc(o.confirm) + '</button></div>';
        document.body.appendChild(d);
        var done = function (v) { d.close(); d.remove(); resolve(v); };
        d.addEventListener('click', function (ev) {
          var b = ev.target.closest('button[data-r]'); if (!b) return;
          if (b.dataset.r === '0') return done(null);
          var val = true;
          if (o.reason) {
            val = d.querySelector('#dlg-reason').value.trim();
            if (!val) { d.querySelector('#dlg-err').hidden = false; d.querySelector('#dlg-reason').setAttribute('aria-invalid', 'true'); d.querySelector('#dlg-reason').focus(); return; }
          }
          done(val);
        });
        d.addEventListener('cancel', function (ev) { ev.preventDefault(); done(null); });
        d.showModal();
        d.querySelector('[data-r="0"]').focus();
      });
    }
  };
})();
