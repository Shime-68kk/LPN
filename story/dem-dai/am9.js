'use strict';
// ÂM THANH TRANG THỨ CHÍN: nhạc cụ thật và tiếng thu thật thay cho tiếng tổng hợp. Nạp sau cùng.
// Tệp trong am/t9/ nướng bằng tools/xuong-am (mẫu CC0). Cả đêm chỉ một giai điệu "Jingle Bells" đội nhiều bộ mặt; mỗi câu đúng nghe thêm được một khúc.
const AM9 = { m: {}, cho: {}, chay: {}, ve: 9, canh: '', chim: 1 };
const o9 = () => /9$/.test(V.cur || '') || V.cur === 'cho2338';
function amTai(ten) { if (!ac) return Promise.resolve(null); if (AM9.m[ten]) return Promise.resolve(AM9.m[ten]); return AM9.cho[ten] || (AM9.cho[ten] = fetch(`am/t9/${ten}.mp3?v=${AM9.ve}`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => new Promise((ok, hong) => ac.decodeAudioData(b, ok, hong))).then((x) => (AM9.m[ten] = x)).catch(() => { delete AM9.cho[ten]; return null; })); }
const amNap = (...t) => Promise.all(t.map(amTai));
function amXa(giu) { for (const k in AM9.m) if (!giu.some((g) => k.startsWith(g)) && !AM9.chay[k]) { delete AM9.m[k]; delete AM9.cho[k]; } } // trả bộ nhớ nhạc các cảnh đã qua
const busNhac = () => { if (!AM9.bus) { AM9.bus = ac.createGain(); AM9.bus.connect(musBus()); } return AM9.bus; };
const nghieng = (v) => { const p = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(); if (p.pan) p.pan.value = clamp(v, -1, 1); return p; };
// ---------- tiếng động ----------
function fx9(ten, o = {}) { const b = AM9.m.fx, q = (window.FX9 || {})[ten]; if (!ac || !b || !q) return false; const t = ac.currentTime + (o.tre || 0), s = ac.createBufferSource(), e = ac.createGain(); s.buffer = b; s.playbackRate.value = (o.toc || 1) * (1 + (Math.random() - 0.5) * (o.lac ?? 0.06)); e.gain.value = o.to ?? 1; const p = nghieng(o.lech || 0); s.connect(e).connect(p); p.connect(o.bus || master); if (o.vang) { const w = ac.createGain(); w.gain.value = o.vang; p.connect(w).connect(verb); } s.start(t, Math.max(0, q[0] - 0.012), q[1] + 0.05); return true; }
const lechX = (x) => clamp((x - 800) / 1100, -0.7, 0.7); // chỗ đứng trên màn → trái phải
const motTrong = (...a) => a[Math.floor(Math.random() * a.length)];
// đàn chuông: nốt nào cũng lấy mẫu gần nhất rồi chỉnh cao độ
function cel9(t, m, to = 0.4, dai = 3, vang = 0.4, lech = 0) { const b = AM9.m.cel, C = window.CEL9; if (!ac || !b || !C) return false; let g = 0, kc = 99; for (const k in C) if (Math.abs(k - m) < kc) { kc = Math.abs(k - m); g = +k; } const s = ac.createBufferSource(), e = ac.createGain(); s.buffer = b; s.playbackRate.value = Math.pow(2, (m - g) / 12); e.gain.setValueAtTime(to, t); e.gain.setValueAtTime(to, t + dai * 0.6); e.gain.linearRampToValueAtTime(0.0001, t + dai); const p = nghieng(lech); s.connect(e).connect(p); p.connect(master); if (vang) { const w = ac.createGain(); w.gain.value = vang; p.connect(w).connect(verb); } s.start(t, C[g] - 0.012, 3.4); s.stop(t + dai + 0.1); return true; }
// ---------- nhạc ----------
function nhac9(ten, o = {}) { // phát một bản (vong: số giây một vòng nếu lặp). Trả về lời hứa có tay cầm {s,g}
  return amTai(ten).then((b) => { if (!b || (o.khi && !o.khi())) return null; nhacTat(ten, 0.4); const t = ac.currentTime + (o.tre || 0.02), s = ac.createBufferSource(), g = ac.createGain(), p = nghieng(o.lech || 0); s.buffer = b; if (o.vong) { s.loop = true; s.loopStart = 0.5; s.loopEnd = 0.5 + o.vong; } g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.to ?? 0.8, t + (o.vao ?? 0.02)); s.connect(g).connect(p); p.connect(o.bus || busNhac()); s.start(t, o.vong ? 0.5 : 0); const h = { s, g, to: o.to ?? 0.8, t0: t, ten }; AM9.chay[ten] = h; s.onended = () => { if (AM9.chay[ten] === h) delete AM9.chay[ten]; }; return h; });
}
function nhacTat(ten, ra = 2) { const h = AM9.chay[ten]; if (!h) return; delete AM9.chay[ten]; const t = ac.currentTime; h.g.gain.cancelScheduledValues(t); h.g.gain.setValueAtTime(h.g.gain.value, t); h.g.gain.linearRampToValueAtTime(0.0001, t + ra); try { h.s.stop(t + ra + 0.1); } catch (e) { /* đã dừng */ } }
function nhacTo(ten, to, giay = 1.2) { const h = AM9.chay[ten]; if (h) { h.to = to; ramp(h.g.gain, Math.max(0.0001, to), giay); } }
function nhacNhuong(giay = 2.6, con = 0.4) { if (!ac) return; const g = busNhac().gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(con, t + 0.12); g.setValueAtTime(con, t + giay * 0.7); g.linearRampToValueAtTime(1, t + giay * 1.35); } // nhạc nền né ra cho câu nhạc ngắn
// nhiều bè chạy cùng lúc, mở dần: ds = { tên: [độ to, trái phải] }
function nhacBe(ds, vong, vao = 2) { return amNap(...Object.keys(ds)).then((L) => { const t = ac.currentTime + 0.12; Object.keys(ds).forEach((ten, i) => { if (!L[i]) return; nhacTat(ten, 0.3); const s = ac.createBufferSource(), g = ac.createGain(), p = nghieng(ds[ten][1] || 0), to = ds[ten][0]; s.buffer = L[i]; s.loop = true; s.loopStart = 0.5; s.loopEnd = 0.5 + vong; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(Math.max(0.0001, to), t + vao); s.connect(g).connect(p); p.connect(busNhac()); s.start(t, 0.5); AM9.chay[ten] = { s, g, to, t0: t, ten }; }); return t; }); }
// ---------- câu nhạc ngắn ----------
function cau9(ten, to = 0.9, giay = 3) { nhacNhuong(giay, 0.32); amTai(ten).then((b) => { if (!b) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = to; s.connect(g).connect(master); s.start(); }); }
const dung9 = (k, n = 4) => { const i = k >= n ? 4 : clamp(Math.ceil(k / Math.max(1, n - 1) * 3), 1, 3); cau9('dung' + i, i === 4 ? 0.95 : 0.9, [0, 2.6, 2.8, 3.6, 6][i]); }; // đúng câu thứ k trên n
const sai9 = () => cau9('sai', 0.8, 1.4);
const NGU = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96];
function nhat9(i = 0, x = 800) { if (!ac) return; fx9('tach', { to: 0.5, lech: lechX(x) }); cel9(ac.currentTime + 0.01, NGU[i % NGU.length], 0.34, 1.6, 0.35, lechX(x)); }
// ---------- thay các tiếng cũ (chỉ ở Trang thứ chín) ----------
const cuAm = { glass, lucLac, paperFlip, whoosh, bupTuyet, phanh, knock: null, crunch: null };
glass = function (t, m, g0 = 0.08, dai = 3.2, vang = 0.6) { if (!o9() || !cel9(t, m, Math.min(0.75, g0 * 7), Math.min(3.4, Math.max(1.4, dai)), vang * 0.8)) cuAm.glass(t, m, g0, dai, vang); };
lucLac = function (k = 1) { if (!o9() || !AM9.m.fx) return cuAm.lucLac(k); if (k < 0.4) fx9(motTrong('lac0', 'lac1', 'lac2'), { to: 0.25 + k, vang: 0.2 }); else { fx9('laclon', { to: 0.35 + k * 0.4, vang: 0.25, toc: 0.96 + Math.random() * 0.1 }); if (k > 0.8) fx9(motTrong('lac0', 'lac1'), { to: 0.5, tre: 0.08 }); } };
paperFlip = function (big = 0) { if (!o9() || !AM9.m.fx) return cuAm.paperFlip(big); if (big) fx9('giayto', { to: 0.95, vang: 0.25 }); else fx9(motTrong('giay0', 'giay1', 'giay2', 'giay3'), { to: 0.7, vang: 0.12 }); };
whoosh = function (big = 0) { if (!o9() || !AM9.m.fx) return cuAm.whoosh(big); fx9(big ? 'vutto' : 'vut', { to: big ? 1 : 0.8, vang: 0.35 }); };
bupTuyet = function (k = 1) { if (!o9() || !AM9.m.fx) return cuAm.bupTuyet(k); fx9('bup', { to: 0.4 + 0.6 * k, vang: 0.12 }); };
phanh = function () { if (!o9() || !AM9.m.fx) return cuAm.phanh(); fx9('truot', { to: 1, vang: 0.15 }); };
let _bc9 = 0; const buocChan = (x = 800, to = 0.55) => fx9('buoc' + (_bc9++ % 4), { to, lech: lechX(x), lac: 0.16 }); // một bước chân trên tuyết
const go9 = (x = 800, to = 0.8) => fx9('go', { to, lech: lechX(x), vang: 0.2 });
// tiếng "Hô hô hô" thật: chữ bật theo đúng nhịp giọng cười (0 · 0,45 · 0,86 giây)
hoHo = function (x, y, to = 1, kieu = 'to') { const n = performance.now(), v = HOHO.buf && HOHO.buf !== 'dang' ? (kieu === 'tram' ? 1.1 : 1) : 0.6; const rg = to * (kieu === 'nho' ? 124 : kieu === 'tram' ? 178 : 250), nua = rg * 1.5, x0 = clamp(x, nua, 1600 - nua); [0, 450, 860].forEach((ms, i) => J.ho.push({ x: x0 + (i - 1) * rg, y: y - i * 14, t: n + ms * v, to, kieu })); hoPhat(kieu === 'nho' ? 0.4 : 1, kieu === 'tram' ? 0.91 : kieu === 'nho' ? 1.05 : 1); if (kieu === 'to') J.rung = n; };
hoPhat = function (to = 1, toc = 1) { const b = HOHO.buf; if (!b || b === 'dang') return; nhacNhuong(2.2, 0.5); const s = ac.createBufferSource(); s.buffer = b; s.playbackRate.value = toc; const g = ac.createGain(); g.gain.value = to * 0.95; s.connect(g).connect(master); const w = ac.createGain(); w.gain.value = 0.16; g.connect(w).connect(verb); s.start(ac.currentTime, 0.04); };
// ---------- nhạc nền theo cảnh ----------
const VONG = { pho: 36.92308, bian: 31.30435, khepnen: 32, gio: 18, lua: 14, cho: 24, khe5: 36, lang5: 26.18182, phi: 8.00048, tau: 8.00048, songmuc: 9, muc7: 25.92, ru7: 30.72, dem7: 26.88 };
const NHAC_CANH = { // vào cảnh thì mở gì (tên: [độ to, giây một vòng, giây vào]); các bản khác tự nhỏ dần rồi tắt
  chuong9: { gio: [0.5, VONG.gio, 3] }, kho9: {}, trang9: {}, dua9: { gio: [0.3, VONG.gio, 3], tau: [0.34, VONG.tau, 1.5] }, giai9: {}, lau9: { bian: [0.7, VONG.bian, 4] },
};
function amCanh() { // gọi mỗi khung hình: đổi cảnh thì đổi nhạc
  if (!ac || AM9.canh === V.cur) return; const cu = AM9.canh; AM9.canh = V.cur; if (!o9()) { if (/9$|cho2338/.test(cu)) for (const k in AM9.chay) nhacTat(k, 2); return; } amNap('fx', 'cel', 'dung1', 'dung2', 'sai'); const c = V.cur, M = NHAC_CANH[c] || {};
  for (const k in AM9.chay) if (!M[k] && !AM9.chay[k].giu) nhacTat(k, 2.4); for (const k in M) if (!AM9.chay[k]) nhac9(k, { to: M[k][0], vong: M[k][1], vao: M[k][2], khi: () => V.cur === c }); if (typeof AMVAO[c] === 'function') AMVAO[c](); setTimeout(() => { if (V.cur === c) amXa(['fx', 'cel', 'dung', 'sai', ...Object.keys(M), ...(AMGIU[c] || [])]); }, 6000);
}
const AMVAO = { // việc riêng khi vào từng cảnh
  giai9() { amNap('muc7', 'ru7a', 'ru7b', 'ru7c', 'no7', 'dem7'); },
  dua9() { amNap('phi', 'tau', 'songmuc', 'cho', 'mo16', 'vot16', 'dam0', 'dam1', 'hut'); }, tiec9() { amNap('hoi19'); }, traidat9() { amNap('cham9f'); }, cho2338() { amNap('cham9'); },
  trang9() { amNap('khe5', 'rua5', 'lang5', 'bong5', 'binh5', 'trao5', 'trang4'); },
  chuong9() { amNap('kham'); }, kho9() { amNap('roi4', 'kham4', 'bian', 'dung3', 'dung4', 'trang4'); }, khep9() { amNap('khep', 'khepnen', 'gio'); }, pho9() { nhac9('kham', { to: 0.9, khi: () => V.cur === 'pho9' }); amNap('dung3', 'dung4'); setTimeout(() => { if (V.cur === 'pho9') nhacBe({ 'pho-nen': [0.8, 0], 'pho-lac': [0, 0.3], 'pho-cuu': [0, -0.4], 'pho-cho': [0, 0.45], 'pho-chuot': [0, -0.2], 'pho-du': [0, 0] }, VONG.pho, 5); }, FAST ? 1500 : 13500); },
};
const AMGIU = { giai9: ['muc7', 'ru7', 'no7', 'dem7', 'khepnen', 'bian'], dua9: ['phi', 'tau', 'songmuc', 'cho', 'mo16', 'vot16', 'dam', 'hut'], tiec9: ['hoi19', 'phim'], phim9: ['phim'], traidat9: ['cham9f'], cho2338: ['cham9'], trang9: ['khe5', 'rua5', 'lang5', 'bong5', 'binh5', 'trao5', 'trang4'], kho9: ['roi4', 'kham4', 'bian', 'trang4', 'khe5', 'lang5'], chuong9: ['kham', 'pho'], pho9: ['kham', 'pho', 'catcanh', 'khep'], khep9: ['khep', 'gio', 'bian'] };
OVER.push(amCanh);
// cú dồn của dàn nhạc (tools/xuong-am/cao.py): phát ngay nếu đã nạp; trả về giờ bắt đầu trên đồng hồ âm thanh, 0 là chưa có
function don9(ten, to = 0.9, bus = master) { const b = AM9.m[ten]; if (!ac || !b) return 0; nhacTat(ten, 0.2); const t = ac.currentTime + 0.03, s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.setValueAtTime(to, t); s.connect(g).connect(bus || master); s.start(t); const h = { s, g, to, t0: t, ten, giu: 1 }; AM9.chay[ten] = h; s.onended = () => { if (AM9.chay[ten] === h) delete AM9.chay[ten]; }; return t; }
