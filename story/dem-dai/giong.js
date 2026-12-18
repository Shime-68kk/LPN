'use strict';
// Trang thu giọng kể cho "Đêm dài nhất năm".
// Mỗi câu: nghe giọng mẫu (am/ke/<mã>.mp3), thu giọng của Thủy, nghe lại, thu lại hay xoá.
// Bản thu lưu ngay trên máy (IndexedDB) để thoát ra vào lại vẫn còn, đồng thời gửi lên Firebase
// diary/_giong/<mã> = { d: dữ liệu âm thanh (data URL), len, at, ai } để anh Quang lấy về ghép vào game
// (tools/dem-dai/lay-giong.mjs). Bấm "Gửi cho anh" ghi diary/_giong/_xong.
// Máy xem thử (lpn:preview = 1) chỉ lưu trên máy, không gửi gì lên.
(() => {
  const DB = 'https://yeult-diary-default-rtdb.asia-southeast1.firebasedatabase.app/diary/_giong/';
  const MAU_V = 7; // trùng số phiên bản giọng mẫu trong ke.js
  const PREVIEW = (() => { try { return localStorage.getItem('lpn:preview') === '1'; } catch (e) { return false; } })();
  const AI = (() => { try { return localStorage.getItem('lpn:who') || ''; } catch (e) { return ''; } })();
  const CHI_XEM = AI === 'quang' && !PREVIEW; // máy anh Quang: xem và nghe giọng Thủy đã thu, thu thử chỉ nằm trên máy anh, không gửi, không xoá của Thủy
  const KHONG_GUI = PREVIEW || CHI_XEM;
  const $ = (s) => document.querySelector(s);
  const bao = (s, ms = 2600) => { const b = $('#bao'); b.textContent = s; b.classList.add('hien'); clearTimeout(bao.t); bao.t = setTimeout(() => b.classList.remove('hien'), ms); };

  // ---------- kho trên máy (IndexedDB) ----------
  let dbp = null;
  const kho = () => dbp || (dbp = new Promise((ok, no) => {
    const r = indexedDB.open('lpn-giong', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('cau');
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  }));
  const tx = async (mode, f) => { const db = await kho(); return new Promise((ok, no) => { const t = db.transaction('cau', mode), s = t.objectStore('cau'); const r = f(s); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); }); };
  const khoLay = (id) => tx('readonly', (s) => s.get(id));
  const khoDat = (id, v) => tx('readwrite', (s) => s.put(v, id));
  const khoXoa = (id) => tx('readwrite', (s) => s.delete(id));
  const khoHet = async () => { const db = await kho(); return new Promise((ok) => { const out = {}; const c = db.transaction('cau').objectStore('cau').openCursor(); c.onsuccess = () => { const x = c.result; if (x) { out[x.key] = x.value; x.continue(); } else ok(out); }; c.onerror = () => ok(out); }); };

  // ---------- Firebase ----------
  const mang = async (path, method = 'GET', body) => {
    const r = await fetch(DB + path + '.json', { method, headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) throw new Error('mạng ' + r.status); return r.json();
  };
  const thanhChu = (blob) => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => no(f.error); f.readAsDataURL(blob); });
  async function guiLen(id, v) {
    if (KHONG_GUI) return true;
    try { await mang(id, 'PUT', { d: await thanhChu(v.blob), len: v.len, at: v.at, ai: AI || 'thuy' }); v.len_up = v.at; return true; } catch (e) { return false; }
  }

  // ---------- dữ liệu ----------
  let CAU = [], MAY = {}, XA = {}; // MAY: bản trên máy này; XA: những câu đã có trên Firebase (thu ở máy khác cũng tính)
  const daThu = (id) => !!(MAY[id] || XA[id]);

  // ---------- phát âm thanh ----------
  const loa = new Audio(); loa.preload = 'none'; let dangPhat = null, urlCu = null;
  function phat(id, src, nut) {
    if (dangPhat && dangPhat.nut === nut && !loa.paused) { loa.pause(); return; }
    loa.pause(); if (dangPhat) dangPhat.nut.classList.remove('dang-phat');
    if (urlCu) { URL.revokeObjectURL(urlCu); urlCu = null; }
    if (src instanceof Blob) { urlCu = URL.createObjectURL(src); src = urlCu; }
    loa.src = src; dangPhat = { id, nut }; nut.classList.add('dang-phat');
    loa.play().catch(() => { nut.classList.remove('dang-phat'); bao('Chưa phát được, em bấm lại nhé'); });
  }
  loa.onended = loa.onpause = () => { if (dangPhat) dangPhat.nut.classList.remove('dang-phat'); };

  // ---------- micro ----------
  let mic = null, ghi = null, dangThu = null;
  async function layMic() {
    if (mic && mic.getTracks().some((t) => t.readyState === 'live')) return mic;
    mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } });
    return mic;
  }
  const kieu = () => ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg;codecs=opus'].find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
  let ac = null, may = null;
  function doMuc(stream, thanh) { // vạch mức tiếng: để em thấy micro đang nghe
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      const src = ac.createMediaStreamSource(stream), an = ac.createAnalyser(); an.fftSize = 512; src.connect(an);
      const buf = new Uint8Array(an.fftSize);
      const f = () => { if (!dangThu) { src.disconnect(); return; } an.getByteTimeDomainData(buf); let m = 0; for (const v of buf) m = Math.max(m, Math.abs(v - 128)); thanh.style.width = Math.min(100, m / 1.1) + '%'; requestAnimationFrame(f); };
      f();
    } catch (e) { /* không có vạch mức cũng không sao */ }
  }
  async function batDau(id, the) {
    if (dangThu) return;
    loa.pause();
    let s; try { s = await layMic(); } catch (e) { bao('Em cho phép dùng micro để thu nhé (bấm “Cho phép”)', 4200); return; }
    const m = kieu(); let rec; try { rec = new MediaRecorder(s, m ? { mimeType: m, audioBitsPerSecond: 96000 } : undefined); } catch (e) { rec = new MediaRecorder(s); }
    const parts = []; const t0 = performance.now();
    dangThu = { id, rec, the, t0 }; the.classList.add('dang-thu');
    rec.ondataavailable = (e) => { if (e.data && e.data.size) parts.push(e.data); };
    rec.onstop = async () => {
      const len = (performance.now() - t0) / 1000; the.classList.remove('dang-thu'); dangThu = null; veThe(id);
      if (len < 0.8 || !parts.length) { bao('Bản thu ngắn quá, em thu lại nhé'); return; }
      const v = { blob: new Blob(parts, { type: rec.mimeType || m || 'audio/webm' }), len: Math.round(len * 10) / 10, at: Date.now() };
      MAY[id] = v; await khoDat(id, v).catch(() => {}); veThe(id); veTienDo();
      bao('Đã lưu câu ' + id);
      if (await guiLen(id, v)) { v.up = 1; XA[id] = 1; await khoDat(id, v).catch(() => {}); } else bao('Đã lưu trên máy, có mạng sẽ tự gửi anh');
      veThe(id);
    };
    rec.start(250); veThe(id);
    doMuc(s, the.querySelector('.muc-am i'));
    const dongHo = () => { if (!dangThu || dangThu.id !== id) return; const b = the.querySelector('.thu'); if (b) b.textContent = 'Dừng · ' + Math.floor((performance.now() - t0) / 1000) + 's'; setTimeout(dongHo, 250); }; dongHo();
  }
  const dung = () => { if (dangThu && dangThu.rec.state !== 'inactive') dangThu.rec.stop(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { dung(); loa.pause(); if (mic && !dangThu) { mic.getTracks().forEach((t) => t.stop()); mic = null; } } });

  // ---------- vẽ danh sách ----------
  function veThe(id) {
    const the = document.getElementById('c-' + id); if (!the) return;
    const co = daThu(id), v = MAY[id], thu = dangThu && dangThu.id === id;
    the.classList.toggle('xong', co);
    the.querySelector('.trang').textContent = thu ? 'đang thu…' : !co ? 'chưa thu' : v && !v.up && !KHONG_GUI ? 'đã lưu · chờ gửi' : v ? (CHI_XEM ? (XA[id] ? 'Thủy đã thu · có bản thử của anh' : 'bản thử của anh') : 'đã thu' + (v.len ? ' · ' + v.len + 's' : '')) : (CHI_XEM ? 'Thủy đã thu' : 'đã thu (trên máy khác)');
    const nut = the.querySelector('.nut'); nut.innerHTML = '';
    const mk = (chu, cls, f, tat) => { const b = document.createElement('button'); b.textContent = chu; if (cls) b.className = cls; b.disabled = !!tat; b.onclick = f; nut.appendChild(b); return b; };
    mk('Nghe mẫu', '', (e) => phat(id, 'am/ke/' + id + '.mp3?v=' + MAU_V, e.currentTarget), thu);
    if (thu) mk('Dừng', 'thu dung', dung);
    else mk(co ? 'Thu lại' : 'Thu', 'thu', () => batDau(id, the), !!dangThu);
    if (co && !thu) {
      if (CHI_XEM && XA[id]) mk('Nghe giọng Thủy', '', async (e) => { const b = e.currentTarget; try { const x = await mang(id); if (x && x.d) phat(id, x.d, b); } catch (er) { bao('Chưa tải được, anh thử lại nhé'); } }, !!dangThu);
      if (!CHI_XEM || MAY[id]) mk(CHI_XEM ? 'Nghe bản thử' : 'Nghe lại', '', async (e) => { const b = e.currentTarget; if (MAY[id]) return phat(id, MAY[id].blob, b); try { const x = await mang(id); if (x && x.d) phat(id, x.d, b); } catch (er) { bao('Chưa tải được, em thử lại nhé'); } }, !!dangThu);
      if (!CHI_XEM || MAY[id]) mk('Xoá', '', async () => { if (!confirm('Xoá bản thu câu ' + id + '?')) return; delete MAY[id]; if (!CHI_XEM) delete XA[id]; await khoXoa(id).catch(() => {}); if (!KHONG_GUI) mang(id, 'DELETE').catch(() => {}); veThe(id); veTienDo(); bao('Đã xoá'); }, !!dangThu);
    }
  }
  function veTienDo() {
    const n = CAU.filter((c) => daThu(c.id)).length;
    $('#dem').textContent = n + ' / ' + CAU.length + ' câu'; $('#vach').style.width = (100 * n / (CAU.length || 1)) + '%';
    $('#toi-cau').style.display = n < CAU.length ? '' : 'none';
  }
  function veHet() {
    const ds = $('#ds'); ds.innerHTML = ''; let nhom = '';
    for (const c of CAU) {
      if (c.nhom !== nhom) { nhom = c.nhom; const h = document.createElement('h3'); h.className = 'nhom'; const [a, b] = nhom.split(' · '); h.innerHTML = b ? `<small>${a}</small>${b}` : nhom; ds.appendChild(h); }
      const the = document.createElement('div'); the.className = 'the giay'; the.id = 'c-' + c.id;
      the.innerHTML = '<div class="the-dau"><span class="ma"></span><span class="trang"></span></div>' + (c.canh ? '<p class="canh"></p>' : '') + '<p class="chu"></p><div class="nut"></div><div class="muc-am"><i></i></div>';
      the.querySelector('.ma').textContent = c.id; if (c.canh) the.querySelector('.canh').textContent = 'cảnh: ' + c.canh; the.querySelector('.chu').textContent = c.chu;
      ds.appendChild(the); veThe(c.id);
    }
    veTienDo();
  }

  // gửi lại những bản đã lưu trên máy mà chưa gửi được (mất mạng lúc thu)
  async function guiBu() { if (KHONG_GUI) return; for (const [id, v] of Object.entries(MAY)) if (!v.up && (await guiLen(id, v))) { v.up = 1; XA[id] = 1; await khoDat(id, v).catch(() => {}); veThe(id); } veTienDo(); }
  addEventListener('online', guiBu);

  $('#toi-cau').onclick = () => { const c = CAU.find((x) => !daThu(x.id)); if (c) document.getElementById('c-' + c.id).scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  $('#gui').onclick = async () => {
    const n = CAU.filter((c) => daThu(c.id)).length;
    if (!n) { bao('Em chưa thu câu nào cả'); return; }
    await guiBu();
    const chua = Object.values(MAY).filter((v) => !v.up).length;
    if (chua && !PREVIEW) { bao('Còn ' + chua + ' câu chưa gửi được, em kiểm tra mạng rồi bấm lại nhé', 4000); return; }
    try { if (!PREVIEW) await mang('_xong', 'PUT', { at: Date.now(), n, ai: AI || 'thuy' }); $('#cuoi-chu').textContent = 'Anh nhận được ' + n + ' câu rồi. Cảm ơn em nhiều lắm.'; bao('Đã gửi cho anh'); }
    catch (e) { bao('Chưa gửi được, em thử lại khi có mạng nhé'); }
  };
  // nhớ chỗ đang đọc dở
  let cuonT = 0; addEventListener('scroll', () => { clearTimeout(cuonT); cuonT = setTimeout(() => { try { localStorage.setItem('lpn:giong:cuon', String(scrollY)); } catch (e) { /* bỏ qua */ } }, 300); });

  (async () => {
    if (CHI_XEM) { const h = $('#huong-dan'); h.insertAdjacentHTML('afterbegin', '<p class="anh-xem"><b>Anh đang xem trang của Thủy.</b> Câu nào Thủy thu rồi sẽ có nút “Nghe giọng Thủy”. Anh bấm Thu thử cũng được: bản đó chỉ nằm trên máy anh, không gửi lên, không đè giọng Thủy.</p>'); document.querySelector('.cuoi').style.display = 'none'; }
    try { CAU = await (await fetch('am/ke/kich-ban.json?v=1')).json(); } catch (e) { $('#ds').textContent = 'Chưa tải được kịch bản, em tải lại trang nhé.'; return; }
    try { MAY = await khoHet(); } catch (e) { MAY = {}; }
    veHet();
    const y = +(localStorage.getItem('lpn:giong:cuon') || 0); if (y > 0) scrollTo(0, y);
    if (!PREVIEW) { try { const x = await (await fetch(DB.slice(0, -1) + '.json?shallow=true')).json(); if (x) for (const k of Object.keys(x)) if (k[0] !== '_') XA[k] = 1; } catch (e) { /* không có mạng: chỉ hiện bản trên máy */ } }
    CAU.forEach((c) => veThe(c.id)); veTienDo(); guiBu();
    if (!window.MediaRecorder || !navigator.mediaDevices) bao('Máy này chưa thu được, em mở bằng Safari/Chrome bản mới nhé', 5000);
  })();
})();
