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
  const MIN_BYTES = 512; // bản thu thật ≥0.8s luôn lớn hơn nhiều; tránh lưu/đè bản rỗng hay cụt 5 byte
  const LA_SAFARI = /iP(ad|hone|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || (/Safari/.test(navigator.userAgent) && !/Chrome|CriOS|FxiOS|Edg|Android/i.test(navigator.userAgent));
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
  // Đọc bản thu (tương thích cả kiểu mới { buf: ArrayBuffer, type } lẫn kiểu cũ { blob: Blob } trên máy)
  const layBlob = (v) => {
    if (!v) return null;
    if (v.buf) {
      const u = v.buf instanceof ArrayBuffer ? v.buf : ArrayBuffer.isView(v.buf) ? v.buf : null;
      if (u && u.byteLength >= MIN_BYTES) return new Blob([u], { type: v.type || 'audio/mp4' });
    }
    if (v.blob instanceof Blob && v.blob.size >= MIN_BYTES) return v.blob;
    return null;
  };
  const thanhBuf = (blob) => blob.arrayBuffer ? blob.arrayBuffer() : new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => no(f.error); f.readAsArrayBuffer(blob); });
  const tuDataUrl = (d) => {
    if (typeof d !== 'string') return null;
    const m = d.match(/^data:([^;,]+)(?:;[^,]*)?,(.*)$/);
    if (!m) return null;
    try {
      const bin = atob(m[2]), u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      if (u.byteLength < MIN_BYTES) return null;
      const type = m[1] || 'audio/mp4';
      return { buf: u.buffer, type, blob: new Blob([u.buffer], { type }) };
    } catch (e) { return null; }
  };
  // Chỉ lưu ArrayBuffer + type (không lưu Blob vào IndexedDB vì iOS Safari hay làm hỏng Blob sau khi thoát app)
  async function luuMay(id, v) {
    if (!v) return false;
    if (!v.buf && v.blob instanceof Blob) {
      try { v.buf = await thanhBuf(v.blob); v.type = v.type || v.blob.type || 'audio/mp4'; } catch (e) { return false; }
    }
    if (!v.buf || v.buf.byteLength < MIN_BYTES) return false;
    const o = { buf: v.buf, type: v.type || 'audio/mp4', len: v.len, at: v.at };
    if (v.up) o.up = 1;
    try { await khoDat(id, o); return true; } catch (e) { return false; }
  }

  // ---------- Firebase ----------
  const mang = async (path, method = 'GET', body) => {
    const r = await fetch(DB + path + '.json', { method, headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) throw new Error('mạng ' + r.status); return r.json();
  };
  const thanhChu = (blob) => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => no(f.error); f.readAsDataURL(blob); });
  async function guiLen(id, v) {
    if (KHONG_GUI) return true;
    const b = layBlob(v);
    if (!b) return false;
    try { await mang(id, 'PUT', { d: await thanhChu(b), len: v.len, at: v.at, ai: AI || 'thuy' }); v.len_up = v.at; return true; } catch (e) { return false; }
  }

  // ---------- dữ liệu ----------
  let CAU = [], MAY = {}, XA = {}; // MAY: bản trên máy này; XA: những câu đã có trên Firebase (thu ở máy khác cũng tính)
  const daThu = (id) => !!(layBlob(MAY[id]) || XA[id]);

  // ---------- phát âm thanh ----------
  const loa = new Audio(); loa.preload = 'none'; let dangPhat = null, urlCu = null;
  function phat(id, src, nut, im) {
    if (dangPhat && dangPhat.nut === nut && !loa.paused) { loa.pause(); return Promise.resolve(true); }
    loa.pause(); if (dangPhat) dangPhat.nut.classList.remove('dang-phat');
    if (typeof src === 'string' && src.indexOf('data:') === 0) {
      const tu = tuDataUrl(src);
      if (!tu) { if (!im) bao('Bản thu bị hỏng, em thu lại nhé'); return Promise.resolve(false); }
      src = tu.blob;
    }
    const urlMoi = src instanceof Blob ? URL.createObjectURL(src) : null;
    loa.src = urlMoi || src; loa.load();
    if (urlCu) URL.revokeObjectURL(urlCu);
    urlCu = urlMoi;
    dangPhat = { id, nut }; nut.classList.add('dang-phat');
    return loa.play().then(() => true, () => {
      nut.classList.remove('dang-phat');
      if (dangPhat && dangPhat.nut === nut) dangPhat = null;
      if (!im) bao('Chưa phát được, em bấm lại nhé');
      return false;
    });
  }
  loa.onended = loa.onpause = () => { if (dangPhat) dangPhat.nut.classList.remove('dang-phat'); };

  // ---------- micro ----------
  let mic = null, ghi = null, dangThu = null;
  async function layMic() {
    if (mic && mic.getTracks().some((t) => t.readyState === 'live')) return mic;
    mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } });
    return mic;
  }
  const kieu = () => {
    const ds = LA_SAFARI
      ? ['audio/mp4', 'audio/mp4;codecs=mp4a.40.2', 'audio/webm;codecs=opus', 'audio/webm']
      : ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg;codecs=opus'];
    return ds.find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
  };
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
      const type = rec.mimeType || m || (LA_SAFARI ? 'audio/mp4' : 'audio/webm');
      const blob = new Blob(parts, { type });
      let buf = null; try { buf = await thanhBuf(blob); } catch (e) { buf = null; }
      if (!buf || buf.byteLength < MIN_BYTES) { bao('Bản thu bị lỗi, em thu lại câu ' + id + ' nhé', 4000); return; }
      const v = { buf, type, len: Math.round(len * 10) / 10, at: Date.now() };
      MAY[id] = v; const daLuu = await luuMay(id, v); veThe(id); veTienDo();
      bao(daLuu ? 'Đã lưu câu ' + id : 'Đã thu câu ' + id + ' (bộ nhớ máy hơi đầy)');
      if (await guiLen(id, v)) { v.up = 1; XA[id] = 1; await luuMay(id, v); } else bao('Đã lưu trên máy, có mạng sẽ tự gửi anh');
      veThe(id);
    };
    rec.start(); veThe(id);
    doMuc(s, the.querySelector('.muc-am i'));
    const dongHo = () => { if (!dangThu || dangThu.id !== id) return; const b = the.querySelector('.thu'); if (b) b.textContent = 'Dừng · ' + Math.floor((performance.now() - t0) / 1000) + 's'; setTimeout(dongHo, 250); }; dongHo();
  }
  const dung = () => { if (dangThu && dangThu.rec.state !== 'inactive') dangThu.rec.stop(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { dung(); loa.pause(); if (mic && !dangThu) { mic.getTracks().forEach((t) => t.stop()); mic = null; } } });

  // ---------- nghe lại (ưu tiên máy, mất hoặc hỏng thì tải từ Firebase rồi lưu lại) ----------
  async function ngheLai(id, nut) {
    if (dangPhat && dangPhat.nut === nut && !loa.paused) { loa.pause(); return; }
    const b = layBlob(MAY[id]);
    if (b && (await phat(id, b, nut, true))) return;
    if (CHI_XEM) { bao('Chưa phát được bản thử, anh bấm lại nhé'); return; }
    if (!XA[id]) { bao('Bản thu câu ' + id + ' chưa phát được, em thu lại nhé', 4000); return; }
    bao('Đang tải câu ' + id + '…', 2000);
    try {
      const x = await mang(id);
      const tu = x && x.d ? tuDataUrl(x.d) : null;
      if (!tu) { bao('Bản thu câu ' + id + ' bị hỏng, em thu lại nhé', 4000); return; }
      const v = { buf: tu.buf, type: tu.type, len: x.len || 0, at: x.at || Date.now(), up: 1 };
      MAY[id] = v; await luuMay(id, v); veThe(id);
      if (!(await phat(id, tu.blob, nut, true))) bao('Đã tải câu ' + id + ' về máy, em bấm Nghe lại lần nữa nhé', 3500);
    } catch (er) {
      bao('Chưa tải được, em kiểm tra mạng rồi thử lại nhé');
    }
  }

  // ---------- vẽ danh sách ----------
  function veThe(id) {
    const the = document.getElementById('c-' + id); if (!the) return;
    const co = daThu(id), v = MAY[id], coMay = !!layBlob(v), thu = dangThu && dangThu.id === id;
    the.classList.toggle('xong', co);
    the.querySelector('.trang').textContent = thu ? 'đang thu…' : !co ? 'chưa thu' : coMay && !v.up && !KHONG_GUI ? 'đã lưu · chờ gửi' : coMay ? (CHI_XEM ? (XA[id] ? 'Thủy đã thu · có bản thử của anh' : 'bản thử của anh') : 'đã thu' + (v.len ? ' · ' + v.len + 's' : '')) : (CHI_XEM ? 'Thủy đã thu' : 'đã thu (trên mạng)');
    const nut = the.querySelector('.nut'); nut.innerHTML = '';
    const mk = (chu, cls, f, tat) => { const b = document.createElement('button'); b.textContent = chu; if (cls) b.className = cls; b.disabled = !!tat; b.onclick = f; nut.appendChild(b); return b; };
    mk('Nghe mẫu', '', (e) => phat(id, 'am/ke/' + id + '.mp3?v=' + MAU_V, e.currentTarget), thu);
    if (thu) mk('Dừng', 'thu dung', dung);
    else mk(co ? 'Thu lại' : 'Thu', 'thu', () => batDau(id, the), !!dangThu);
    if (co && !thu) {
      if (CHI_XEM && XA[id]) mk('Nghe giọng Thủy', '', async (e) => { const b = e.currentTarget; try { const x = await mang(id); if (x && x.d) { if (!(await phat(id, x.d, b, true))) bao('Bản thu câu ' + id + ' bị hỏng hoặc chưa phát được', 3500); } else bao('Chưa có dữ liệu câu ' + id); } catch (er) { bao('Chưa tải được, anh thử lại nhé'); } }, !!dangThu);
      if (!CHI_XEM || coMay) mk(CHI_XEM ? 'Nghe bản thử' : 'Nghe lại', '', (e) => ngheLai(id, e.currentTarget), !!dangThu);
      if (!CHI_XEM || coMay) mk('Xoá', '', async () => { if (!confirm('Xoá bản thu câu ' + id + '?')) return; delete MAY[id]; if (!CHI_XEM) delete XA[id]; await khoXoa(id).catch(() => {}); if (!KHONG_GUI) mang(id, 'DELETE').catch(() => {}); veThe(id); veTienDo(); bao('Đã xoá'); }, !!dangThu);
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
  async function guiBu() { if (KHONG_GUI) return; for (const [id, v] of Object.entries(MAY)) if (!v.up && layBlob(v) && (await guiLen(id, v))) { v.up = 1; XA[id] = 1; await luuMay(id, v); veThe(id); } veTienDo(); }
  addEventListener('online', guiBu);

  $('#toi-cau').onclick = () => { const c = CAU.find((x) => !daThu(x.id)); if (c) document.getElementById('c-' + c.id).scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  $('#gui').onclick = async () => {
    const n = CAU.filter((c) => daThu(c.id)).length;
    if (!n) { bao('Em chưa thu câu nào cả'); return; }
    await guiBu();
    const chua = Object.values(MAY).filter((v) => !v.up && layBlob(v)).length;
    if (chua && !PREVIEW) { bao('Còn ' + chua + ' câu chưa gửi được, em kiểm tra mạng rồi bấm lại nhé', 4000); return; }
    try { if (!PREVIEW) await mang('_xong', 'PUT', { at: Date.now(), n, ai: AI || 'thuy' }); $('#cuoi-chu').textContent = 'Anh nhận được ' + n + ' câu rồi. Cảm ơn em nhiều lắm.'; bao('Đã gửi cho anh'); }
    catch (e) { bao('Chưa gửi được, em thử lại khi có mạng nhé'); }
  };
  // nhớ chỗ đang đọc dở
  let cuonT = 0; addEventListener('scroll', () => { clearTimeout(cuonT); cuonT = setTimeout(() => { try { localStorage.setItem('lpn:giong:cuon', String(scrollY)); } catch (e) { /* bỏ qua */ } }, 300); });

  (async () => {
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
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
