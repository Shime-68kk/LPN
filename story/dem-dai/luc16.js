'use strict';
// SỨC NẶNG CỦA CÚ ĐÁNH (cảnh đua): trúng thì hình khựng một nhịp rất ngắn, trống trầm nện xuống, nét tốc độ toả ra từ chỗ trúng. Nhạc bị nuốt thì tắt hẳn; mỗi vòng HÔ giành lại một phần; đủ ba thì nổ tung.
// Không đổi luật chơi, không đổi nhịp nhạc: chỉ đứng hình, âm thanh và lớp vẽ đè.
const LUC = { ve: [], lan: 0, nuot: null, ok: 0 };
function cuDanh(x, y, k = 1, mau = '255,196,110') { // k: 1 thường, 2 quyết định
  const n = performance.now(); if (FAST || V.cur !== 'dua9' || n - LUC.lan < 120) return; LUC.lan = n; DUNGHINH.den = n + (k > 1 ? 130 : 70); LUC.ve.push({ x, y, k, mau, t: n + (k > 1 ? 130 : 70), q: Math.random() * 6 }); mayRung(k > 1 ? 18 : 8);
  const b = AM9.m[k > 1 ? 'dam1' : 'dam0']; if (ac && b) { const s = ac.createBufferSource(), g = ac.createGain(), p = nghieng(lechX(x) * 0.5); s.buffer = b; s.playbackRate.value = k > 1 ? 1 : 0.96 + Math.random() * 0.08; g.gain.value = k > 1 ? 0.95 : 0.62; s.connect(g).connect(p); p.connect(master); s.start(); }
}
OVER.push((c, now) => {
  if (V.cur !== 'dua9') { LUC.ve.length = 0; LUC.nuot = null; return; }
  LUC.ve = LUC.ve.filter((q) => { const d = q.k > 1 ? 620 : 380, u = (now - q.t) / d; if (u >= 1) return false; if (u < 0) return true; const e = 1 - (1 - u) ** 3, R0 = (q.k > 1 ? 150 : 70) + e * (q.k > 1 ? 720 : 300), a = (1 - u) ** 1.5; c.save(); c.globalCompositeOperation = 'lighter'; c.translate(q.x, q.y); c.rotate(q.q);
    mem20(c, 0, 0, R0 * 0.8, q.mau, 0.75 * a); const m = q.k > 1 ? 26 : 14; for (let i = 0; i < m; i++) { const g = i * 6.2832 / m + 0.2 * Math.sin(i * 7.3), r0 = R0 * (0.42 + 0.2 * Math.abs(Math.sin(i * 3.7))), r1 = R0 * (0.9 + 0.35 * Math.abs(Math.sin(i * 5.1))), w = 0.022 + 0.014 * Math.sin(i * 2.9); c.fillStyle = `rgba(255,244,216,${0.8 * a})`; c.beginPath(); c.moveTo(Math.cos(g - w) * r0, Math.sin(g - w) * r0); c.lineTo(Math.cos(g) * r1, Math.sin(g) * r1); c.lineTo(Math.cos(g + w) * r0, Math.sin(g + w) * r0); c.fill(); }
    c.strokeStyle = `rgba(${q.mau},${0.8 * a})`; c.lineWidth = 10 * (1 - u); c.beginPath(); c.arc(0, 0, R0 * 0.62, 0, 6.2832); c.stroke(); c.restore(); if (q.k > 1 && u < 0.3) { c.fillStyle = `rgba(255,246,224,${0.5 * (1 - u / 0.3)})`; c.fillRect(-400, -300, 2400, 1500); } return true; });
  // nhạc bị nuốt
  const T = CT.trum && CT.trum.don, g = DU.mus && DU.mus.g && DU.mus.g.gain; if (T && T.k === 'nuot' && !T.xong && g) { if (LUC.nuot !== T) { LUC.nuot = T; LUC.ok = 0; LUC.to = LUC.to || g.value; ramp(g, 0.0001, 0.5); don9('hut', 0.8); }
    const n = (T.vong || []).filter((v) => v.ok).length; if (n > LUC.ok) { LUC.ok = n; const v = T.vong.filter((q) => q.ok).sort((a, b) => b.ok - a.ok)[0]; ramp(g, LUC.to * [0, 0.12, 0.34, 0.6][n], 0.12); cuDanh(v.x, v.y, 1, '255,120,110'); } }
  else if (LUC.nuot && g) { ramp(g, LUC.to * 1.12, 0.05); LUC.nuot = null; }
});
{ const a = haRe16, b = haSuong16, d = haChu16, e = xongDon, f = voVo16, q9 = haQua16; let chuT = 0;
  haRe16 = function (r, now) { const m = r.vo; a(r, now); if (!m && r.vo) cuDanh(r.x, DAT16(DU.cuon + r.x) - 90); };
  haSuong16 = function (s, now) { const m = s.vo; b(s, now); if (!m) cuDanh(Math.min(s.x, 1100), 470, 1, '150,220,255'); };
  haQua16 = function (q, now) { const m = q.vo; q9(q, now); if (!m) cuDanh(q.x + 60, q.y, 1); };
  haChu16 = function (q, now) { const m = q.vo; d(q, now); if (!m && now - chuT > 260) { chuT = now; cuDanh(q.x, q.y, 1); } };
  xongDon = function (T, gioi) { const moi = !T.xong, r = e(T, gioi); if (moi) setTimeout(() => cuDanh(D16.B.nx || 190, (D16.B.ny || 420) + 40, 2, '150,255,200'), gioi ? 0 : 900); return r; };
  voVo16 = function (now) { f(now); setTimeout(() => cuDanh(200, 460, 2, '255,214,140'), 60); }; }
