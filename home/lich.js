// Lịch Quang Thủy (17/12/2026, theo yêu cầu của Thủy): bấm sâu tím ra lịch của Thủy, sâu hồng ra lịch của anh Quang (23/12: em là tím, anh là hồng ở mọi chỗ),
// và một mục so sánh chỉ ra lúc cả hai cùng rảnh để "em sẽ gọi anh".
// - Lịch anh: chỉ đọc, lấy từ lich.json trên GitHub (đầu não tự cập nhật; không tải được thì đọc lich.ics như cũ).
//   Mỗi việc một khối đúng giờ, trùng giờ thì xếp cạnh nhau; bấm vào xem chi tiết. Khối ghi tieu_de (dạy ai, học gì),
//   bảng chi tiết thêm dia_diem (anh Quang đồng ý cho hiện, 18/12). Màu theo loại: dạy / thi / đi học. ban=false (nhắc giấy tờ) thì bỏ.
// - Lịch Thủy: mỗi tuần một khác, em tự thêm / sửa / xoá theo từng ngày; có nút chép tuần trước sang.
//   Lưu ở Firebase lpn/players/thuy/lich/{mã} = { d: 'YYYY-MM-DD', s: phút bắt đầu, e: phút kết thúc, t: việc, at }.
//   Bản xem thử (lpn:preview = '1') chỉ lưu trên máy, không ghi Firebase.
// - Mọi giờ tính theo giờ Việt Nam (+07), dù máy để múi giờ nào.
'use strict';
(() => {
  const DB = 'https://yeult-diary-default-rtdb.asia-southeast1.firebasedatabase.app/lpn/players/thuy/lich';
  const ICS = 'https://shime-68kk.github.io/lich-quang/lich.ics';
  const JSON_Q = 'https://shime-68kk.github.io/lich-quang/lich.json';
  const PREVIEW = (() => { try { return localStorage.getItem('lpn:preview') === '1'; } catch (e) { return false; } })();
  const K_THUY = PREVIEW ? 'lpn:lich-thuy-thu' : 'lpn:lich-thuy';
  const K_QUANG = 'lpn:lich-quang';
  const VN = 7 * 3600e3, NGAY = 86400e3;
  const THUC = 7 * 60, NGU = 23 * 60;   // giờ thức để tính lúc cùng rảnh
  const TRUC_DAU = 6 * 60, TRUC_CUOI = 24 * 60; // trục giờ hiển thị
  const IT_NHAT = 30;                     // khoảng rảnh ngắn hơn 30 phút thì bỏ
  const $ = (id) => document.getElementById(id);
  const load = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };

  // ---------- ngày giờ (số ngày kể từ 1/1/1970 theo giờ VN) ----------
  const homNay = () => Math.floor((Date.now() + VN) / NGAY);
  const bayGio = () => Math.floor(((Date.now() + VN) % NGAY) / 60000);
  const thu = (dn) => (dn + 3) % 7; // 0 = thứ Hai
  const dauTuan = (dn) => dn - thu(dn);
  const khoa = (dn) => new Date(dn * NGAY).toISOString().slice(0, 10);
  const tuKhoa = (s) => Math.round(Date.parse(s + 'T00:00:00Z') / NGAY);
  const ngThg = (dn) => { const d = new Date(dn * NGAY); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); };
  const TEN_THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const TEN_THU_DAI = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
  const tenNgay = (dn) => dn === homNay() ? 'Hôm nay' : dn === homNay() + 1 ? 'Ngày mai' : TEN_THU_DAI[thu(dn)] + ' ' + ngThg(dn);
  const hhmm = (m) => String(Math.floor(m / 60) % 24 === 0 && m >= 1440 ? 24 : Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const phut = (s) => { const [h, m] = String(s).split(':').map(Number); return h * 60 + (m || 0); };
  // Lúc cùng rảnh: ai đang xem thì người đó gọi (anh Quang xem: "Anh sẽ gọi em", Thủy xem: "Em sẽ gọi anh").
  const loiGoi = () => { let w = null; try { w = localStorage.getItem('lpn:who'); } catch (e) { /* bỏ qua */ } return w === 'quang' ? 'Anh sẽ gọi em' : 'Em sẽ gọi anh'; };
  const doDai = (m) => { const h = Math.floor(m / 60), p = m % 60; return (h ? h + ' tiếng' : '') + (h && p ? ' ' : '') + (p ? p + ' phút' : ''); };

  // ---------- hình hai con sâu ----------
  let soHinh = 0;
  const MAU = {
    thuy: { a: '#DCCBFC', b: '#A182E8', ben: '#7A58C8', mat: '#2A1C4E', ma: '#FF8FB0' },
    quang: { a: '#FFC2D2', b: '#F27DA0', ben: '#D95A84', mat: '#3A1F33', ma: '#FF6F98' },
  };
  function sau(ai, nho) {
    const c = MAU[ai], id = 'g' + (++soHinh);
    const no = ai === 'thuy'
      ? `<g transform="translate(91 27) rotate(18)"><path d="M0 0 L-11 -7 Q-14 0 -11 7 Z M0 0 L11 -7 Q14 0 11 7 Z" fill="#FF93B6" stroke="#D95A84" stroke-width="1.2" stroke-linejoin="round"/><circle r="3.2" fill="#F2709C"/></g>`
      : `<path d="M73 25 C70 15 77 9 83 12 C88 15 85 21 80 19" fill="none" stroke="${c.ben}" stroke-width="3.4" stroke-linecap="round"/>`;
    const rau = ai === 'thuy'
      ? `<path d="M70 27 Q64 16 60 11" /><path d="M82 26 Q88 15 94 12" /><circle cx="60" cy="11" r="3.4" fill="#FFD36B" stroke="none"/><circle cx="94" cy="12" r="3.4" fill="#FFD36B" stroke="none"/>`
      : `<path d="M68 28 Q61 18 56 14" /><circle cx="56" cy="14" r="3.4" fill="#FFD36B" stroke="none"/>`;
    return `<svg viewBox="0 0 120 100" aria-hidden="true">
      <defs><radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${c.a}"/><stop offset="1" stop-color="${c.b}"/></radialGradient></defs>
      <ellipse cx="58" cy="92" rx="40" ry="5" fill="#000" opacity=".08"/>
      <g fill="${c.ben}"><ellipse cx="28" cy="86" rx="5" ry="3.4"/><ellipse cx="48" cy="87" rx="5" ry="3.4"/><ellipse cx="68" cy="87" rx="5" ry="3.4"/></g>
      <circle cx="28" cy="72" r="14" fill="url(#${id})"/>
      <circle cx="48" cy="64" r="17" fill="url(#${id})"/>
      <g fill="none" stroke="${c.ben}" stroke-width="2.6" stroke-linecap="round">${rau}</g>
      <circle cx="76" cy="48" r="23" fill="url(#${id})"/>
      <ellipse cx="68" cy="37" rx="7" ry="4" fill="#fff" opacity=".45" transform="rotate(-25 68 37)"/>
      ${no}
      <g fill="${c.mat}"><ellipse cx="69" cy="48" rx="2.7" ry="3.3"/><ellipse cx="85" cy="48" rx="2.7" ry="3.3"/></g>
      ${ai === 'thuy' ? `<path d="M66.4 46 l-3.4 -1.9 M67.4 44.6 l-2.3 -3 M87.6 46 l3.4 -1.9 M86.6 44.6 l2.3 -3" fill="none" stroke="${c.mat}" stroke-width="1.5" stroke-linecap="round"/>` : ''}
      <g fill="#fff"><circle cx="70" cy="46.8" r="1"/><circle cx="86" cy="46.8" r="1"/></g>
      ${nho ? '' : `<g fill="${c.ma}" opacity=".7"><ellipse cx="63" cy="56" rx="4.6" ry="2.8"/><ellipse cx="91" cy="56" rx="4.6" ry="2.8"/></g>`}
      <path d="M72 56 Q77 61 82 56" fill="none" stroke="${c.mat}" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`;
  }
  function logo() {
    const x = 'var(--x)', h = 'var(--h)';
    let o = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      const cx = 52 + c * 24, cy = 82 + r * 17, vang = r === 1 && c === 2;
      o += vang ? `<rect x="${cx - 9}" y="${cy - 6.5}" width="18" height="13" rx="4" fill="#FFD36B"/><path d="M${cx} ${cy + 3.6} l-3.8 -3.6 a2.3 2.3 0 0 1 3.8 -2.6 a2.3 2.3 0 0 1 3.8 2.6 z" fill="#E0507A"/>`
        : `<rect x="${cx - 9}" y="${cy - 6.5}" width="18" height="13" rx="4" fill="${c < 2 ? x : c > 2 ? h : '#E9DFF5'}" opacity="${(r + c) % 3 === 0 ? .55 : .22}"/>`;
    }
    return `<svg viewBox="0 0 200 150">
      <defs><clipPath id="lg-dau"><rect x="28" y="52" width="144" height="94" rx="20"/></clipPath></defs>
      <rect x="28" y="52" width="144" height="94" rx="20" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>
      <g clip-path="url(#lg-dau)"><rect x="28" y="52" width="72" height="18" fill="${x}"/><rect x="100" y="52" width="72" height="18" fill="${h}"/></g>
      <rect x="64" y="45" width="7" height="16" rx="3.5" fill="var(--ink)" opacity=".7"/><rect x="129" y="45" width="7" height="16" rx="3.5" fill="var(--ink)" opacity=".7"/>
      ${o}
      <g transform="translate(8 0) scale(.62)">${sau('quang', true).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
      <g transform="translate(192 2) scale(-.62 .62)">${sau('thuy', true).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
      <path d="M100 32 l-6 -5.6 a3.6 3.6 0 0 1 6 -4 a3.6 3.6 0 0 1 6 4 z" fill="#FF6F8E"/>
    </svg>`;
  }

  // ---------- lịch anh (đọc lich.ics) ----------
  // Chỉ giữ loại việc; bỏ các dòng nhắc việc giấy tờ (nhắc thi, lương, báo nghỉ…) vì không phải lúc bận thật.
  function loai(t) {
    if (/^(nhắc|lương|xoá|xóa|báo|kiểm tra lương)/i.test(t)) return null;
    if (/^dạy/i.test(t)) return 'Dạy học';
    if (/^thi\b/i.test(t)) return 'Thi';
    if (/^ôn/i.test(t)) return 'Ôn thi';
    if (/^(học|lên lớp)/i.test(t)) return 'Đi học';
    if (/xe|di chuyển|^đi /i.test(t)) return 'Di chuyển';
    if (/làm|ca /i.test(t)) return 'Đi làm';
    return 'Bận';
  }
  function docIcs(txt) {
    const dong = txt.replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
    const ra = []; let ev = null;
    const gio = (v) => { // trả về phút theo giờ VN kể từ 1/1/1970
      const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/.exec(v.trim()); if (!m) return null;
      const dn = Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / NGAY);
      if (!m[4]) return { p: dn * 1440, caNgay: true };
      let p = dn * 1440 + (+m[4]) * 60 + (+m[5]);
      if (m[7]) p += 7 * 60;
      return { p };
    };
    for (const l of dong) {
      if (l === 'BEGIN:VEVENT') ev = {};
      else if (l === 'END:VEVENT') { if (ev && ev.a && ev.t) ra.push(ev); ev = null; }
      else if (ev) {
        const i = l.indexOf(':'); if (i < 0) continue;
        const ten = l.slice(0, i).split(';')[0], v = l.slice(i + 1);
        if (ten === 'DTSTART') { const g = gio(v); if (g) { ev.a = g.p; ev.caNgay = g.caNgay; } }
        else if (ten === 'DTEND') { const g = gio(v); if (g) ev.b = g.p; }
        else if (ten === 'SUMMARY') ev.t = v.replace(/\\,/g, ',');
      }
    }
    const kq = [];
    for (const e of ra) {
      const t = loai(e.t); if (!t || e.caNgay) continue;
      const b = e.b && e.b > e.a ? e.b : e.a + 60;
      for (let dn = Math.floor(e.a / 1440); dn * 1440 < b; dn++) { // cắt việc qua đêm thành từng ngày
        const s = Math.max(e.a, dn * 1440) - dn * 1440, en = Math.min(b, (dn + 1) * 1440) - dn * 1440;
        if (en > s) kq.push({ d: dn, s, e: en, t });
      }
    }
    return kq;
  }
  let quang = (load(K_QUANG) || {}).ev || [];
  let quangLuc = (load(K_QUANG) || {}).at || 0;
  // lich.json: mỗi dòng một việc riêng với đúng giờ bắt đầu / kết thúc
  function docJson(j) {
    const kq = [];
    for (const v of (j && j.su_kien) || []) {
      if (!v || v.ban === false || !v.ngay || !v.bat_dau) continue;
      const d0 = tuKhoa(v.ngay), a = phut(v.bat_dau); let b = v.ket_thuc ? phut(v.ket_thuc) : a + 60;
      if (b <= a) b += 1440; // qua nửa đêm
      for (let k = 0; a + 0 < b && k < 2; k++) { // cắt phần sau 24:00 sang ngày hôm sau
        const s = Math.max(a, k * 1440) - k * 1440, e = Math.min(b, (k + 1) * 1440) - k * 1440;
        if (e > s) kq.push({ d: d0 + k, s, e, t: String(v.tieu_de || v.nhan || 'Bận').slice(0, 80), nhan: String(v.nhan || ''), o: String(v.dia_diem || ''), gc: String(v.ghi_chu || ''), loai: v.loai || '' });
      }
    }
    return kq;
  }
  async function taiQuang() {
    try {
      const r = await fetch(JSON_Q + '?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) throw new Error(r.status);
      quang = docJson(await r.json()); quangLuc = Date.now();
      save(K_QUANG, { ev: quang, at: quangLuc, v: 4 });
      return;
    } catch (e) { /* thử lich.ics */ }
    try {
      const r = await fetch(ICS + '?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) throw new Error(r.status);
      quang = docIcs(await r.text()); quangLuc = Date.now();
      save(K_QUANG, { ev: quang, at: quangLuc });
    } catch (e) { /* mạng yếu: dùng bản lưu trên máy */ }
  }

  // ---------- lịch Thủy ----------
  let thuy = load(K_THUY) || {};
  async function taiThuy() {
    if (PREVIEW) return;
    try {
      const r = await fetch(DB + '.json', { cache: 'no-store' });
      if (!r.ok) throw new Error(r.status);
      thuy = (await r.json()) || {}; save(K_THUY, thuy);
    } catch (e) { /* dùng bản lưu trên máy */ }
  }
  const maMoi = () => 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  async function ghi(cap) { // cap: { mã: mục | null }
    for (const [k, v] of Object.entries(cap)) { if (v) thuy[k] = v; else delete thuy[k]; }
    save(K_THUY, thuy);
    if (PREVIEW) return true;
    try {
      const r = await fetch(DB + '.json', { method: 'PATCH', body: JSON.stringify(cap) });
      return r.ok;
    } catch (e) { return false; }
  }
  const cuaThuy = (dn) => Object.entries(thuy).filter(([, v]) => v && v.d === khoa(dn)).map(([id, v]) => ({ id, d: dn, s: v.s, e: v.e, t: v.t || '' })).sort((a, b) => a.s - b.s);
  // Việc của anh: mỗi việc một khối riêng, đúng giờ của nó. Việc trùng giờ thì chia cột xếp cạnh nhau
  // như Google Calendar: cot = cột của việc, so = số cột của cụm việc chồng nhau ấy.
  const cuaQuang = (dn) => {
    const ds = quang.filter((v) => v.d === dn).map((v, i) => ({ ...v, d: dn, id: 'q' + dn + '-' + i })).sort((a, b) => a.s - b.s || b.e - a.e);
    let cum = [], het = -1;
    const xong = () => { const so = Math.max(1, ...cum.map((v) => v.cot + 1)); cum.forEach((v) => { v.so = so; }); cum = []; };
    for (const v of ds) {
      if (cum.length && v.s >= het) xong();
      const dung = new Set(cum.filter((u) => u.e > v.s).map((u) => u.cot));
      let c = 0; while (dung.has(c)) c++;
      v.cot = c; cum.push(v); het = Math.max(het, v.e);
    }
    if (cum.length) xong();
    return ds;
  };

  // ---------- lúc cùng rảnh ----------
  function ranhChung(dn) {
    let tu = THUC;
    if (dn < homNay()) return [];
    if (dn === homNay()) tu = Math.max(tu, Math.ceil(bayGio() / 15) * 15);
    const ban = [...cuaQuang(dn), ...cuaThuy(dn)].map((v) => [v.s, v.e]).sort((a, b) => a[0] - b[0]);
    const kq = []; let c = tu;
    for (const [s, e] of ban) { if (s > c) kq.push([c, Math.min(s, NGU)]); c = Math.max(c, e); if (c >= NGU) break; }
    if (c < NGU) kq.push([c, NGU]);
    return kq.filter(([a, b]) => b - a >= IT_NHAT);
  }
  function ganNhat() {
    const d0 = homNay();
    for (let dn = d0; dn < d0 + 14; dn++) { const r = ranhChung(dn); if (r.length) return [dn, r[0]]; }
    return null;
  }

  // ---------- giao diện ----------
  const st = { che: 'cua', tuan: dauTuan(homNay()), ngay: homNay() };
  const xem = $('xem'), truc = $('truc');
  $('logo').innerHTML = logo();
  document.querySelectorAll('[data-sau]').forEach((el) => { el.innerHTML = sau(el.dataset.sau); });

  function tomTat() {
    const t0 = dauTuan(homNay());
    let nT = 0, nQ = 0;
    for (let i = 0; i < 7; i++) { nT += cuaThuy(t0 + i).length; nQ += cuaQuang(t0 + i).length; }
    $('tom-thuy').textContent = nT ? 'Tuần này: ' + nT + ' lúc bận' : 'em tự điền';
    $('tom-quang').textContent = quang.length ? (nQ ? 'Tuần này: ' + nQ + ' lúc bận' : 'Tuần này rảnh') : 'tự cập nhật';
    const g = ganNhat();
    $('ganh-nhat').textContent = g ? 'Gần nhất: ' + tenNgay(g[0]) + ', ' + hhmm(g[1][0]) + ' – ' + hhmm(g[1][1]) : 'Hai tuần tới chưa thấy lúc nào cùng rảnh';
  }

  function moChe(che, giuNgay) {
    st.che = che;
    $('cua').hidden = che !== 'cua';
    xem.hidden = che === 'cua';
    xem.className = 'xem ' + che;
    document.querySelector('.lq').classList.toggle('dang-xem', che !== 'cua');
    $('top-ten').textContent = che === 'thuy' ? 'Lịch của Thủy' : che === 'quang' ? 'Lịch của anh Quang' : che === 'chung' ? 'Lúc cả hai cùng rảnh' : '';
    $('them').hidden = che !== 'thuy';
    if (!giuNgay && che !== 'cua') { st.ngay = homNay(); st.tuan = dauTuan(st.ngay); }
    if (che === 'cua') tomTat(); else ve();
    window.scrollTo(0, 0);
  }

  function ve() {
    const t0 = st.tuan;
    $('tuan-ten').textContent = (t0 === dauTuan(homNay()) ? 'Tuần này · ' : t0 === dauTuan(homNay()) + 7 ? 'Tuần sau · ' : t0 === dauTuan(homNay()) - 7 ? 'Tuần trước · ' : '') + ngThg(t0) + ' – ' + ngThg(t0 + 6);
    // hàng ngày
    const hang = $('ngay-hang'); hang.innerHTML = '';
    for (let i = 0; i < 7; i++) {
      const dn = t0 + i, b = document.createElement('button');
      b.type = 'button'; b.className = 'ngay' + (dn === homNay() ? ' nay' : '') + (dn === st.ngay ? ' chon' : '');
      b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', dn === st.ngay);
      let cham = '';
      if (st.che === 'thuy') cham = cuaThuy(dn).slice(0, 3).map(() => '<i class="h"></i>').join('');
      else if (st.che === 'quang') cham = cuaQuang(dn).slice(0, 3).map(() => '<i class="x"></i>').join('');
      else cham = ranhChung(dn).slice(0, 3).map(() => '<i class="g"></i>').join('');
      b.innerHTML = `<small>${TEN_THU[i]}</small><b>${new Date(dn * NGAY).getUTCDate()}</b><span class="cham">${cham}</span>`;
      b.onclick = () => { st.ngay = dn; ve(); };
      hang.appendChild(b);
    }
    // ghi chú + chép tuần
    const tuanNay = Array.from({ length: 7 }, (_, i) => cuaThuy(t0 + i)).flat();
    const tuanTruoc = Array.from({ length: 7 }, (_, i) => cuaThuy(t0 - 7 + i)).flat();
    $('chep').hidden = !(st.che === 'thuy' && tuanTruoc.length && t0 >= dauTuan(homNay()));
    $('chep-chu').textContent = tuanNay.length ? 'Chép thêm lịch tuần trước vào tuần này' : 'Chép lịch tuần trước sang tuần này';
    const ghi = $('ghi');
    if (st.che === 'thuy') ghi.textContent = tuanNay.length ? 'Bấm vào giờ trống để thêm, bấm vào ô tím để sửa. Mỗi tuần một lịch riêng.' : 'Tuần này em chưa điền gì. Bấm vào giờ em bận để thêm.';
    else if (st.che === 'quang') ghi.textContent = quang.length ? 'Lịch anh tự cập nhật' + (quangLuc ? ' (lần cuối ' + new Date(quangLuc).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ')' : '') + '. Chỉ hiện anh bận việc gì.' : 'Chưa tải được lịch của anh. Mở lại khi có mạng nhé.';
    else ghi.textContent = 'Phần vàng là lúc cả hai cùng rảnh, tính từ 7:00 đến 23:00.';
    // danh sách lúc cùng rảnh
    const list = $('ranh-list');
    list.hidden = st.che !== 'chung';
    if (st.che === 'chung') {
      const r = ranhChung(st.ngay);
      list.innerHTML = r.length
        ? r.map(([a, b]) => `<div class="ranh"><span><span class="gio-ranh">${hhmm(a)} – ${hhmm(b)}</span><br><span class="dai">${doDai(b - a)}</span></span><span class="goi">${loiGoi()}</span></div>`).join('')
        : `<div class="ranh-trong">${st.ngay < homNay() ? 'Ngày này qua rồi.' : tenNgay(st.ngay) + ' chưa có lúc nào cùng rảnh.'}</div>`;
    }
    veTruc();
  }

  function veTruc() {
    const G = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gio')) || 46;
    const y = (m) => (Math.max(TRUC_DAU, Math.min(TRUC_CUOI, m)) - TRUC_DAU) / 60 * G;
    truc.style.height = y(TRUC_CUOI) + 'px';
    let o = '';
    for (let h = TRUC_DAU / 60; h <= TRUC_CUOI / 60; h++) o += `<div class="dong-gio" style="top:${y(h * 60)}px"><span>${String(h).padStart(2, '0')}:00</span></div>`;
    const khoi = (v, lop, trai, rong, bam) => {
      const top = y(v.s), cao = Math.max(18, y(v.e) - top - 2), nho = cao < 34;
      if (lop === 'x' && v.so > 1) { trai = `calc(${trai} + (${rong}) * ${v.cot / v.so} + 1px)`; rong = `calc((${rong}) / ${v.so} - 2px)`; } // việc trùng giờ: chia cột
      if (lop === 'x') { bam = true; lop += ' q' + (['thi', 'hoc', 'day', 'viec'].includes(v.loai) ? ' ' + v.loai : ''); }
      return `<${bam ? 'button type="button"' : 'div'} class="khoi ${lop}${nho ? ' nho' : ''}" ${bam ? `data-id="${v.id}"` : ''} style="top:${top + 1}px;height:${cao}px;left:${trai};width:${rong}">
        <b>${esc(v.t || (lop === 'h' ? 'Em bận' : 'Bận'))}</b><span>${hhmm(v.s)} – ${hhmm(v.e)}</span></${bam ? 'button' : 'div'}>`;
    };
    const dn = st.ngay;
    if (st.che === 'thuy') {
      o += `<div class="cham-trong" id="cham-trong"></div>`;
      o += cuaThuy(dn).map((v) => khoi(v, 'h', '4px', 'calc(100% - 8px)', true)).join('');
    } else if (st.che === 'quang') {
      o += cuaQuang(dn).map((v) => khoi(v, 'x', '4px', 'calc(100% - 8px)')).join('');
    } else {
      o += ranhChung(dn).map(([s, e]) => khoi({ s, e, t: 'Cùng rảnh' }, 'g', '0px', '100%')).join('');
      o += `<span class="lan-ten" style="left:10%">Anh</span><span class="lan-ten" style="left:58%">Em</span>`;
      o += cuaQuang(dn).map((v) => khoi(v, 'x', '4%', '44%')).join('');
      o += cuaThuy(dn).map((v) => khoi(v, 'h', '52%', '44%')).join('');
    }
    if (dn === homNay()) { const m = bayGio(); if (m >= TRUC_DAU) o += `<div class="bay-gio" style="top:${y(m)}px"></div>`; }
    truc.innerHTML = o;
    if (st.che === 'thuy') {
      $('cham-trong').onclick = (e) => {
        const r = truc.getBoundingClientRect(), m = TRUC_DAU + Math.floor((e.clientY - r.top) / G) * 60;
        moBang(null, Math.min(m, 22 * 60), Math.min(m, 22 * 60) + 60);
      };
      truc.querySelectorAll('.khoi.h[data-id]').forEach((b) => { b.onclick = () => moBang(b.dataset.id); });
    }
    const qs = cuaQuang(dn);
    truc.querySelectorAll('.khoi.q[data-id]').forEach((b) => { b.onclick = () => { const v = qs.find((x) => x.id === b.dataset.id); if (v) chiTiet(v); }; });
    // cuộn tới giờ đang diễn ra (hôm nay) hoặc việc đầu tiên
    const dau = dn === homNay() ? bayGio() - 60 : ((st.che === 'quang' ? cuaQuang(dn) : st.che === 'thuy' ? cuaThuy(dn) : []).map((v) => v.s)[0] ?? 7 * 60) - 30;
    const wrap = $('truc-wrap');
    requestAnimationFrame(() => { const top = wrap.getBoundingClientRect().top + scrollY + y(dau) - $('dinh').getBoundingClientRect().height - 80; if (st.cuon !== dn + st.che) { st.cuon = dn + st.che; window.scrollTo({ top: Math.max(0, top), behavior: 'instant' in window ? 'instant' : 'auto' }); } });
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // ---------- bảng thêm / sửa ----------
  let dangSua = null;
  function moBang(id, s, e) {
    dangSua = id;
    const v = id ? thuy[id] : null;
    $('bang-ten').textContent = id ? 'Sửa giờ bận' : 'Thêm giờ bận';
    $('bang-ngay').textContent = tenNgay(st.ngay);
    $('o-tu').value = hhmm(v ? v.s : s ?? 8 * 60);
    $('o-den').value = hhmm(Math.min(v ? v.e : e ?? 9 * 60, 1439)).replace('24:00', '23:59');
    $('o-viec').value = v ? v.t || '' : '';
    $('xoa').hidden = !id; $('loi').hidden = true; denTuChinh = !!id;
    $('man').hidden = false; $('bang').hidden = false;
  }
  // Giờ kết thúc tự đi theo giờ bắt đầu (+1 tiếng) cho tới khi em tự chỉnh ô "Đến".
  let denTuChinh = false;
  ['input', 'change'].forEach((ev) => {
    $('o-den').addEventListener(ev, () => { denTuChinh = true; });
    $('o-tu').addEventListener(ev, () => {
      if (denTuChinh || !$('o-tu').value) return;
      $('o-den').value = hhmm(Math.min(phut($('o-tu').value) + 60, 23 * 60 + 59));
    });
  });
  function dongBang() { $('man').hidden = true; $('bang').hidden = true; dangSua = null; const c = $('chi-tiet'); if (c) c.hidden = true; }
  // bấm vào một việc của anh: xem chi tiết như lịch thường (chỉ nhãn việc và giờ)
  function chiTiet(v) {
    let c = $('chi-tiet');
    if (!c) { c = document.createElement('div'); c.id = 'chi-tiet'; c.className = 'bang chi-tiet'; c.hidden = true; document.body.appendChild(c); }
    const trung = cuaQuang(v.d).filter((u) => u.id !== v.id && u.s < v.e && u.e > v.s);
    c.innerHTML = `<div class="bang-dau"><b></b><span></span></div><p class="ct-gio"></p>${v.o ? '<p class="ct-o"></p>' : ''}${v.gc ? '<p class="ct-gc"></p>' : ''}${v.nhan && v.nhan !== v.t ? '<p class="ct-loai"></p>' : ''}${trung.length ? '<p class="ct-trung"></p>' : ''}<div class="bang-nut"><button type="button" class="nut chinh">Đóng</button></div>`;
    c.querySelector('b').textContent = v.t; c.querySelector('.bang-dau span').textContent = tenNgay(v.d);
    c.querySelector('.ct-gio').textContent = hhmm(v.s) + ' – ' + hhmm(v.e) + ' · ' + doDai(v.e - v.s);
    c.className = 'bang chi-tiet ' + (v.loai || '');
    if (v.o) c.querySelector('.ct-o').textContent = v.o;
    if (v.gc) c.querySelector('.ct-gc').textContent = v.gc;
    if (v.nhan && v.nhan !== v.t) c.querySelector('.ct-loai').textContent = v.nhan;
    if (trung.length) c.querySelector('.ct-trung').textContent = 'Cùng lúc: ' + trung.map((u) => u.t + ' (' + hhmm(u.s) + ' – ' + hhmm(u.e) + ')').join(', ');
    c.querySelector('button').onclick = dongBang;
    $('man').hidden = false; c.hidden = false;
  }
  $('man').onclick = dongBang; $('huy').onclick = dongBang;
  document.querySelectorAll('.nhanh-nut').forEach((b) => { b.onclick = () => { $('o-tu').value = b.dataset.tu; $('o-den').value = b.dataset.den; denTuChinh = true; }; });
  $('them').onclick = () => { const m = st.ngay === homNay() ? Math.min(22 * 60, Math.ceil(bayGio() / 60) * 60) : 8 * 60; moBang(null, m, Math.min(m + 60, 23 * 60 + 59)); };
  $('bang').onsubmit = async (ev) => {
    ev.preventDefault();
    const s = phut($('o-tu').value), e0 = phut($('o-den').value), e = e0 === 23 * 60 + 59 ? 1440 : e0;
    if (!$('o-tu').value || !$('o-den').value) { $('loi').textContent = 'Em chọn đủ giờ bắt đầu và kết thúc nhé.'; $('loi').hidden = false; return; }
    if (!(e > s)) { $('loi').textContent = 'Giờ kết thúc phải sau giờ bắt đầu.'; $('loi').hidden = false; return; }
    const id = dangSua || maMoi();
    const ok = await ghi({ [id]: { d: khoa(st.ngay), s, e, t: $('o-viec').value.trim().slice(0, 40), at: Date.now() } });
    dongBang(); ve(); if (!ok) baoLoi();
  };
  $('xoa').onclick = async () => { const id = dangSua; if (!id) return; const ok = await ghi({ [id]: null }); dongBang(); ve(); if (!ok) baoLoi(); };
  $('chep').onclick = async () => {
    const t0 = st.tuan, cap = {};
    const daCo = new Set(Array.from({ length: 7 }, (_, i) => cuaThuy(t0 + i)).flat().map((v) => thu(v.d) + '|' + v.s + '|' + v.e));
    for (let i = 0; i < 7; i++) for (const v of cuaThuy(t0 - 7 + i)) {
      if (daCo.has(i + '|' + v.s + '|' + v.e)) continue;
      cap[maMoi()] = { d: khoa(t0 + i), s: v.s, e: v.e, t: v.t, at: Date.now() };
    }
    if (!Object.keys(cap).length) { $('ghi').textContent = 'Tuần này đã có đủ các giờ của tuần trước rồi.'; return; }
    const ok = await ghi(cap); ve(); if (!ok) baoLoi();
    else $('ghi').textContent = 'Đã chép ' + Object.keys(cap).length + ' lúc bận từ tuần trước. Chỗ nào khác thì em bấm vào sửa nhé.';
  };
  function baoLoi() { $('ghi').textContent = 'Chưa lưu lên mạng được (mạng yếu?). Máy này vẫn giữ, mở lại khi có mạng em lưu lại nhé.'; }

  // ---------- chuyển tuần, điều hướng ----------
  $('tuan-truoc').onclick = () => { st.tuan -= 7; st.ngay = st.tuan + Math.min(thu(st.ngay), 6); ve(); };
  $('tuan-sau').onclick = () => { st.tuan += 7; st.ngay = st.tuan + Math.min(thu(st.ngay), 6); ve(); };
  document.querySelectorAll('[data-mo]').forEach((b) => { b.onclick = () => { history.pushState({ che: b.dataset.mo }, '', '#' + b.dataset.mo); moChe(b.dataset.mo); }; });
  $('ve').onclick = (e) => { if (st.che !== 'cua') { e.preventDefault(); if (history.state && history.state.che) history.back(); else { history.replaceState(null, '', location.pathname); moChe('cua'); } } };
  addEventListener('popstate', () => { const c = (location.hash || '').slice(1); moChe(['thuy', 'quang', 'chung'].includes(c) ? c : 'cua'); });

  // ---------- mở trang ----------
  const dau = (location.hash || '').slice(1);
  moChe(['thuy', 'quang', 'chung'].includes(dau) ? dau : 'cua');
  async function lamMoi() { await Promise.all([taiQuang(), taiThuy()]); if (st.che === 'cua') tomTat(); else if ($('bang').hidden) ve(); }
  lamMoi();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) lamMoi(); });
  // Đồng hồ: giờ đang trôi thì vạch đỏ và "lúc cùng rảnh hôm nay" cũng trôi theo
  setInterval(() => { if (document.hidden || !$('bang').hidden) return; if (st.che === 'cua') tomTat(); else if (st.ngay === homNay()) { st.cuon = st.ngay + st.che; ve(); } }, 60e3);
})();
