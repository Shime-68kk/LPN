'use strict';
// NHÂN VẬT VẼ KỸ: dán các bộ phận đã vẽ sẵn ở xưởng (ve/*.webp), còn dáng người, bước chân, mặt mũi, khăn bay thì tính ngay lúc chạy.
// Thay cho drawEm / drawAnh / drawLantern / anhDen cũ, cùng cách gọi nên cảnh cũ không phải sửa.
const N9 = { tim: {}, nhuom: {}, st: [], khung: 0, X: 4, cu: { em: drawEm, anh: drawAnh, den: drawLantern, anhDen: typeof anhDen === 'function' ? anhDen : null } };
function mip9(T) { let a = T.im, w = T.w, h = T.h; const L = [a]; for (let i = 0; i < 4; i++) { const k = document.createElement('canvas'); w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); k.width = w; k.height = h; const g = k.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(a, 0, 0, w, h); L.push(k); a = k; } T.mip = L; } // các cỡ thu nhỏ dần
function n9Nap(ten) {
  const T = (window.TAM9 || {})[ten]; if (!T || T.im) return; const con = () => T.can; T.can = 1; T.im = new Image();
  taiHinh(`ve/${ten}.webp?v=${T.v || 1}`, (im) => { T.im = im; mip9(T); for (const m in T.m) N9.tim[m] = T; T.xong = 1; }, con);
}
const n9Co = (ten) => !!((window.TAM9 || {})[ten] || {}).xong;
let Z9 = 2; // số điểm ảnh thật trên một đơn vị vẽ, đặt lại mỗi lần vẽ một nhân vật
const muc9 = (T, m) => { let l = 0, r = m ? m[2] / m[6] : (T && T.x) || N9.X; while (l < 4 && r / 2 >= Z9 * 0.92) { r /= 2; l++; } return l; };
function p9(c, ten, x = 0, y = 0, k = 1) { const T = N9.tim[ten]; if (!T) return; const m = T.m[ten], l = muc9(T, m), q = 1 / (1 << l); c.drawImage(T.mip[l], m[0] * q, m[1] * q, m[2] * q, m[3] * q, x + m[4] * k, y + m[5] * k, m[6] * k, m[7] * k); }
// nhuộm mặt nạ trắng thành một màu (nhớ lại, không tính lại mỗi khung)
function to9(c, ten, mau, a) { if (a <= 0.01) return; const kh = ten + mau; let k = N9.nhuom[kh]; const T = N9.tim[ten]; if (!T) return; const m = T.m[ten]; if (!k) { k = document.createElement('canvas'); k.width = Math.ceil(m[2] / 2); k.height = Math.ceil(m[3] / 2); const g = k.getContext('2d'); g.drawImage(T.mip[1], m[0] / 2, m[1] / 2, m[2] / 2, m[3] / 2, 0, 0, k.width, k.height); g.globalCompositeOperation = 'source-in'; g.fillStyle = mau; g.fillRect(0, 0, k.width, k.height); N9.nhuom[kh] = k; } const o = c.globalAlpha; c.globalAlpha = o * a; c.drawImage(k, m[4], m[5], m[6], m[7]); c.globalAlpha = o; }

// ---------- trí nhớ của từng người: để có quán tính, chớp mắt, bước chân ----------
const MAT0 = { mo: 1, duoi: 0, may: 0, xoay: 0, mieng: 0.35, ha: 0, rong: 1, ma: 1, run: 0, tit: 0, moi: 0 };
const BIEU9 = {
  cuoi: { mo: 0.05, duoi: 0.4, may: 2.4, xoay: 0.05, mieng: 1, ha: 0.72, rong: 1.35, ma: 1.5, tit: 1 },
  so: { mo: 1.22, may: 3.4, xoay: 0.5, mieng: -0.9, ha: 0.3, rong: 0.85, ma: 0.3, run: 1, nho: 0.72 },
  ngac: { mo: 1.3, may: 5.5, xoay: 0.05, mieng: 0, ha: 0.85, rong: 0.55, ma: 0.8 },
  gan: { mo: 0.72, duoi: 0.22, may: -2.6, xoay: -0.55, mieng: -0.12, rong: 1, ma: 0.7 },
  buon: { mo: 0.68, duoi: 0.05, may: 1.8, xoay: 0.55, mieng: -0.85, rong: 0.8, ma: 0.6, nhin: 2 },
  lo: { mo: 1.02, may: 2.4, xoay: 0.42, mieng: -0.5, rong: 0.7, ma: 0.7 },
  nham: { mo: 0.03, duoi: 0.1, may: 0.8, xoay: 0.35, mieng: -0.45, rong: 0.7, ma: 0.6 },
  thuong: { mo: 0.8, duoi: 0.32, may: 1.4, xoay: 0.12, mieng: 0.95, rong: 1.15, ma: 1.6 },
};
const CAM9 = { x: 800, y: 450, z: 1, on: 0 }; // máy quay đang dùng (may9.js đặt)
function that9(c) { const m = c.getTransform(), k = S * dpr; let z = Math.hypot(m.a, m.b) / k, x = (m.e / dpr - OX) / S, y = (m.f / dpr - OY) / S; if (CAM9.on) { x = (x - 800) / CAM9.z + CAM9.x; y = (y - 450) / CAM9.z + CAM9.y; z /= CAM9.z; } return [x, y, z || 1, m]; }
function nho9(ai, x, y, s, now) {
  let b = null, bd = 1e9; for (const q of N9.st) { if (q.ai !== ai || q.khung === N9.khung && q.tNow === now) continue; const d = Math.hypot(q.x - x, q.y - y); if (now - q.t < 400 && now >= q.t && d < 130 && Math.abs(q.s - s) < 0.6 * s && d < bd) { bd = d; b = q; } }
  if (!b) { b = N9.st.find((q) => now - q.t > 1500 || now < q.t); const moi = { ai, x, y, s, t: now, vx: 0, ngh: 0, ngv: 0, bet: 0, betv: 0, di: 0, dk: 0, m: { ...MAT0 }, chop: now + 900 + Math.random() * 2600, nx: 0, ny: 0, lx: 0, noT: 0, noV: 0, denA: 0, denV: 0, duoi: null, look: 0, moiL: 1, seed: Math.random() * 100 }; if (b) Object.assign(b, moi); else { b = moi; N9.st.push(b); } if (N9.st.length > 24) N9.st.shift(); }
  const dt = clamp((now - b.t) / 1000, 0, 0.05); b.dt = dt; const ddx = x - b.x, ddy = y - b.y, nhay = Math.abs(ddx) > 60 * s || Math.abs(ddy) > 60 * s;
  b.dx = nhay ? 0 : ddx / s; b.dy = nhay ? 0 : ddy / s; b.x = x; b.y = y; b.s = s; b.t = now; b.tNow = now; b.khung = N9.khung;
  if (dt > 0) { const v = b.dx / dt; b.ax = (v - b.vx) / dt; b.vx += (v - b.vx) * (1 - Math.exp(-dt * 12)); } else b.ax = 0;
  return b;
}
const lo9 = (b, k, kv, dich, cung, can, dt) => { b[kv] += (dich - b[k]) * cung * dt - b[kv] * can * dt; b[k] += b[kv] * dt; };
function mat9Tinh(b, o, ai, now) {
  const e = { ...MAT0, ...(o.bieu && BIEU9[o.bieu] || {}) }; if (ai === 'anh' && !o.bieu) { e.mieng = 0.5; e.mo = 1.06; e.may = 1.8; e.xoay = 0.14; } if (o.closed) { e.mo = 0; e.tit = e.tit || 0; e.mieng = Math.max(e.mieng, 0.4); }
  const k = 1 - Math.exp(-b.dt * 13); for (const q in MAT0) b.m[q] += ((e[q] ?? 0) - b.m[q]) * k; b.m.nho = lerp(b.m.nho ?? 1, e.nho ?? 1, k); b.m.nhinY = lerp(b.m.nhinY ?? 0, e.nhin ?? 0, k);
  // chớp mắt: nhắm nhanh, mở chậm hơn; thỉnh thoảng chớp đôi
  let ch = 1; const u = now - b.chop; if (u > 0) { ch = u < 70 ? 1 - u / 70 : u < 105 ? 0 : u < 250 ? smooth((u - 105) / 145) : 1; if (u > 250) b.chop = now + (Math.random() < 0.16 ? 130 : 1900 + Math.random() * 3800); }
  b.mi = ch; if (now > (b.liec || 0)) { b.liec = now + 700 + Math.random() * 2300; b.lx = (Math.random() - 0.5) * 1.1; b.ly = (Math.random() - 0.5) * 0.7; }
  const nx = (o.nhin ?? o.look ?? 0) * 1.7 + (b.lx || 0) * 0.6; b.nx += (nx - b.nx) * (1 - Math.exp(-b.dt * 22)); b.ny += ((b.ly || 0) * 0.5 + b.m.nhinY + (o.nhinY || 0) * 2.1 - b.ny) * (1 - Math.exp(-b.dt * 22));
  // đang nói thì miệng mấp máy
  let noi9 = 0; try { const n = typeof J !== 'undefined' && J.noi; if (n && n.ai === ai && (n.co || !n.het || now < n.het)) noi9 = 1; } catch (_) { } b.noi = lerp(b.noi || 0, noi9, 1 - Math.exp(-b.dt * 10));
  const t = now / 1000 + b.seed; const mt9 = b.noi > 0.02 && typeof GN !== 'undefined' && J.noi && J.noi.co ? gnMieng() : null; b.m.haN = b.m.ha + (mt9 === null ? b.noi * (0.18 + 0.3 * Math.abs(Math.sin(t * 9.3)) * (0.55 + 0.45 * Math.sin(t * 3.1)) + 0.08 * Math.sin(t * 17)) : (b.mt = lerp(b.mt || 0, mt9, 1 - Math.exp(-b.dt * 28))) * 0.72);
}
// ---------- mặt ----------
const MAT9 = { em: { dx: 11.4, rx: 5.7, ry: 7.6, net: '#27154a', trong: ['#160c2b', '#3b2273', '#a07cf0'], may: 0 }, anh: { dx: 12.2, rx: 5.3, ry: 7.2, net: '#541a33', trong: ['#1d0a18', '#5a2038', '#e88a7a'], may: 1 }, ong: { dx: 13, rx: 4.6, ry: 5.9, net: '#3a1f22', trong: ['#15101c', '#2e4460', '#86b4d8'], may: 2 } };
function vuot9(c, x0, y0, x1, y1, x2, y2, w, mau) { // một nét cong vuốt hai đầu
  const n = 9, A = [], B = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t, X = u * u * x0 + 2 * u * t * x1 + t * t * x2, Y = u * u * y0 + 2 * u * t * y1 + t * t * y2, dx = 2 * u * (x1 - x0) + 2 * t * (x2 - x1), dy = 2 * u * (y1 - y0) + 2 * t * (y2 - y1), d = Math.hypot(dx, dy) || 1, r = w * 0.5 * Math.pow(Math.sin(Math.PI * (0.06 + 0.88 * t)), 0.6); A.push(X - dy / d * r, Y + dx / d * r); B.push(X + dy / d * r, Y - dx / d * r); }
  c.fillStyle = mau; c.beginPath(); c.moveTo(A[0], A[1]); for (let i = 2; i < A.length; i += 2) c.lineTo(A[i], A[i + 1]); for (let i = B.length - 2; i >= 0; i -= 2) c.lineTo(B[i], B[i + 1]); c.closePath(); c.fill();
}
const TRONG9 = {}; function trong9(ai) { if (TRONG9[ai]) return TRONG9[ai]; const M = MAT9[ai].trong, k = document.createElement('canvas'); k.width = k.height = 128; const g = k.getContext('2d'); let G = g.createLinearGradient(0, 8, 0, 120); G.addColorStop(0, M[0]); G.addColorStop(0.45, M[0]); G.addColorStop(0.78, M[1]); G.addColorStop(1, M[2]); g.fillStyle = G; g.beginPath(); g.arc(64, 64, 63, 0, 7); g.fill(); g.globalCompositeOperation = 'source-atop'; G = g.createRadialGradient(64, 104, 4, 64, 98, 44); G.addColorStop(0, M[2]); G.addColorStop(0.5, M[2] + '88'); G.addColorStop(1, M[2] + '00'); g.fillStyle = G; g.fillRect(0, 0, 128, 128); g.fillStyle = M[0]; g.beginPath(); g.arc(64, 58, 27, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1.5; for (let i = 0; i < 18; i++) { const a = 0.35 + i * 0.14; g.beginPath(); g.moveTo(64 + Math.cos(a) * 30, 60 + Math.sin(a) * 30); g.lineTo(64 + Math.cos(a) * 56, 62 + Math.sin(a) * 54); g.stroke(); } return (TRONG9[ai] = k); }
function mat9(c, x, y, d, ai, b, xa) { // d: -1 trái, 1 phải; xa: mắt ở phía quay đi thì hẹp lại
  const M = MAT9[ai], m = b.m, rx = M.rx * (1 - 0.24 * xa), mo = m.mo * b.mi, tit = m.tit;
  if (mo < 0.16) { const w = rx * 1.12, up = tit > 0.3 ? -5.2 * tit : 2.6; vuot9(c, x - w, y + (tit > 0.3 ? 1.6 : 0), x, y + up * 1.5 + (tit > 0.3 ? 1.6 : 0), x + w, y + (tit > 0.3 ? 1.6 : 0), 2.7, M.net); if (ai === 'em') for (const [l, g] of [[3.4, 0.1], [3, 0.65]]) { const X = x + d * w * 0.92, Y = y + 0.8; vuot9(c, X, Y, X + d * l * 0.6, Y - g, X + d * l, Y - l * 0.5 - g + 1.4, 1.2, M.net); } return; }
  const tr = M.ry * Math.min(1.25, mo), du = M.ry * (1 - 0.78 * m.duoi), k = m.nho; c.save(); c.beginPath(); c.ellipse(x, y, rx, tr, 0, Math.PI, 6.2832); c.ellipse(x, y, rx, du, 0, 0, Math.PI); c.closePath();
  const g = k < 0.97; c.fillStyle = g ? '#fbf6ff' : M.trong[0]; c.fill(); c.clip(); const X = x + b.nx * 0.55, Y = y + b.ny * 0.6; c.drawImage(trong9(ai), X - rx * k * 1.04, Y - M.ry * k * 1.04, rx * k * 2.08, M.ry * k * 2.08);
  c.fillStyle = 'rgba(20,8,34,.42)'; c.fillRect(x - rx, y - tr - 1, rx * 2, Math.max(1.6, tr * 0.34)); // bóng mi đổ xuống tròng
  c.fillStyle = '#fff'; c.beginPath(); c.ellipse(X - 1.7 + b.nx * 0.25, Y - 2.7, 1.95 * k, 2.35 * k, -0.4, 0, 7); c.fill(); c.globalAlpha *= 0.85; c.beginPath(); c.arc(X + 2.1, Y + 2.7, 1.05 * k, 0, 7); c.fill(); c.restore();
  // mí trên dày, hai đầu vuốt; mí dưới mảnh
  const w = rx * 1.08; vuot9(c, x - w, y - tr * 0.1, x, y - tr * 1.98, x + w, y - tr * 0.1, ai === 'em' ? 2.6 : 2.2, M.net); c.globalAlpha *= 0.55; vuot9(c, x - w * 0.6, y + du * 0.86, x, y + du * 1.16, x + w * 0.6, y + du * 0.86, 0.9, M.net); c.globalAlpha /= 0.55;
  if (ai === 'em') for (const [l, h, gg] of [[4.4, 0.55, 0], [3.9, 0.95, 1.9]]) { const a = h * 1.05, X0 = x + d * Math.cos(a) * rx, Y0 = y - Math.sin(a) * tr; vuot9(c, X0 - d * 0.6, Y0 + 0.4, X0 + d * l * 0.7, Y0 - 0.4 - gg * 0.2, X0 + d * l, Y0 - l * 0.62 - gg * 0.4, 1.5, M.net); }
}
function mieng9(c, x, y, ai, b, k = 1) {
  const m = b.m, ha = clamp(m.haN, 0, 1), w = 4.6 * m.rong * k, cg = m.mieng * 3.4 * k, M = MAT9[ai]; if (ha < 0.07) { vuot9(c, x - w, y - cg * 0.35, x, y + cg * 1.15, x + w, y - cg * 0.35, 1.9, M.net); return; }
  const h = ha * 8.6 * k, tr = -cg * 0.4; c.save(); const D = new Path2D(); D.moveTo(x - w, y + tr); D.quadraticCurveTo(x, y + cg * 0.35 - (m.mieng < 0.2 ? h * 0.35 : 0), x + w, y + tr); D.bezierCurveTo(x + w * 0.95, y + h * 0.95, x + w * 0.45, y + h * 1.2, x, y + h * 1.2); D.bezierCurveTo(x - w * 0.45, y + h * 1.2, x - w * 0.95, y + h * 0.95, x - w, y + tr); D.closePath(); c.fillStyle = '#5b1630'; c.fill(D); c.save(); c.clip(D); c.fillStyle = '#ff7f95'; c.beginPath(); c.ellipse(x, y + h * 1.22, w * 0.72, h * 0.56, 0, 0, 7); c.fill(); c.fillStyle = '#ffb3bf'; c.beginPath(); c.ellipse(x - w * 0.12, y + h * 0.98, w * 0.3, h * 0.16, 0, 0, 7); c.fill(); if (m.mieng > 0.4) { c.fillStyle = '#fffaf4'; c.fillRect(x - w, y + tr - 1, w * 2, h * 0.24 + cg * 0.42); } c.restore(); c.lineWidth = 1.5; c.strokeStyle = M.net; c.lineJoin = 'round'; c.stroke(D); c.restore();
}
function matAll9(c, fx, fy, look, ai, b, now) {
  const M = MAT9[ai], m = b.m, q = Math.abs(look), run = m.run > 0.05 ? Math.sin(now * 0.06) * 0.5 * m.run : 0; fx += run;
  if (ai === 'em' || m.ma > 1.2) { const a0 = c.globalAlpha; for (const d of [-1, 1]) { const x = fx + d * (18.4 - (d * look > 0 ? 3.5 * q : 0)), y = fy + 9.6, r = 7.6; c.globalAlpha = a0 * clamp((ai === 'em' ? 0.62 : 0.3) * m.ma, 0, 0.9); c.drawImage(ma9(), x - r, y - r * 0.62, r * 2, r * 1.24); c.globalAlpha = a0 * 0.5 * clamp(m.ma, 0, 1); for (let i = -1; i <= 1; i++) vuot9(c, x + i * 2.7 + 0.9, y - 1.7, x + i * 2.7, y, x + i * 2.7 - 0.9, y + 1.7, 0.8, '#c23a6a'); } c.globalAlpha = a0; }
  for (const d of [-1, 1]) { const xa = d * look > 0 ? q : 0, x = fx + d * (M.dx - xa * 2.6); mat9(c, x, fy, d, ai, b, xa);
    const lm = ai === 'em' ? clamp(Math.abs(m.may) * 0.3 + Math.abs(m.xoay) * 1.6, 0.28, 1) : 1, y = fy - M.ry - (ai === 'em' ? 3.6 : 4.2) - m.may * 0.75, w = ai === 'anh' ? 6.6 : 4.8, g = m.xoay * 5 * d; const a0 = c.globalAlpha; c.globalAlpha = a0 * lm; vuot9(c, x - w, y - (d < 0 ? -1 : 1) * 0 + (d < 0 ? g * -1 * 0.5 + 0 : -m.xoay * 2.5) + 0.8, x, y - 2.4, x + w, y + (d < 0 ? -m.xoay * 2.5 : m.xoay * 2.5) + 0.8, ai === 'anh' ? 3.4 : 1.7, M.net); c.globalAlpha = a0; }
  mieng9(c, fx - look * 0.6, fy + 11.6, ai, b);
}
let _ma9; function ma9() { if (_ma9) return _ma9; _ma9 = document.createElement('canvas'); _ma9.width = _ma9.height = 64; const g = _ma9.getContext('2d'), G = g.createRadialGradient(32, 32, 0, 32, 32, 32); G.addColorStop(0, 'rgba(255,96,130,.95)'); G.addColorStop(0.55, 'rgba(255,110,140,.5)'); G.addColorStop(1, 'rgba(255,120,150,0)'); g.fillStyle = G; g.fillRect(0, 0, 64, 64); return _ma9; }
let _bg9; function bongDat9(c, rx, ry, a = 0.5) { if (!_bg9) { _bg9 = document.createElement('canvas'); _bg9.width = 128; _bg9.height = 32; const g = _bg9.getContext('2d'); g.scale(1, 0.25); const G = g.createRadialGradient(64, 64, 6, 64, 64, 64); G.addColorStop(0, 'rgba(12,6,28,1)'); G.addColorStop(0.55, 'rgba(12,6,28,.72)'); G.addColorStop(1, 'rgba(12,6,28,0)'); g.fillStyle = G; g.fillRect(0, 0, 128, 128); } const o = c.globalAlpha; a *= N9.bong ?? 1; if (a <= 0.01) return; c.globalAlpha = o * a; c.drawImage(_bg9, -rx * 1.25, -ry * 1.1, rx * 2.5, ry * 2.4); c.globalAlpha = o; }
// ---------- tay, chân ----------
const TAY9 = { em: ['#27154a', '#a383dc', '#c9aef2'], anh: ['#541a33', '#ff9db6', '#ffd0da'], ong: ['#4a0f18', '#c5303c', '#ec6a66'] };
function tay9(c, ai, sx, sy, hx, hy, cong = 0.3, day = 8.4, bt = 1) { // vai → bàn tay, khuỷu cong mềm
  const M = TAY9[ai], mx = (sx + hx) / 2, my = (sy + hy) / 2, dx = hx - sx, dy = hy - sy, cx = mx - dy * cong, cy = my + dx * cong; c.lineCap = 'round'; const q = () => { c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(cx, cy, hx, hy); c.stroke(); };
  c.strokeStyle = M[0]; c.lineWidth = day + 4.4; q(); c.strokeStyle = M[1]; c.lineWidth = day; q(); c.save(); c.translate(-day * 0.13, -day * 0.2); c.globalAlpha *= 0.75; c.strokeStyle = M[2]; c.lineWidth = day * 0.3; q(); c.restore();
  if (bt) { c.save(); c.translate(hx, hy); c.rotate(Math.atan2(hy - cy, hx - cx)); p9(c, ai + '.tay', 0, 0, bt); c.restore(); }
}
// bước chân thật: gót chạm trước, đẩy mũi, nhấc chân; trả về độ nhún thân
function chan9(c, ai, b, di, bien, hx) { const n = Math.min(1, bien); for (const [k, x0] of [[0, -14.5], [Math.PI, 14.5]]) { const p = di + k, s = Math.sin(p), co = -Math.cos(p), ch9 = b.phi || 0, nhac = Math.max(0, s) * (9 + 8 * ch9) * n, x = x0 * (1 - 0.35 * ch9) + co * (11 + 7 * ch9) * n * hx, g = (s > 0 ? -0.42 * Math.sin(p) + 0.3 * Math.max(0, co) : 0.12 * co) * n * hx; c.save(); c.translate(x, -2.2 - nhac); c.rotate(-g * 0.9); if (hx < 0) c.scale(-1, 1); p9(c, ai + '.chan'); c.restore(); } return Math.abs(Math.sin(di)) * (3 + 6 * (b.phi || 0)) * n; }
// đuôi khăn: chuỗi điểm có khối lượng, bị gió và bước đi kéo
function duoi9(c, b, ax, ay, wind, now, dai = 7, buoc = 7.6) {
  if (!b.duoi) b.duoi = Array.from({ length: dai }, (_, i) => ({ x: ax, y: ay + i * buoc, px: ax, py: ay + i * buoc })); const D = b.duoi, n = b.dt > 0 ? Math.min(3, Math.max(1, Math.round(b.dt * 60))) : 0, t = now / 1000;
  for (const p of D) { p.x -= b.dx; p.px -= b.dx; p.y -= b.dy; p.py -= b.dy; }
  for (let z = 0; z < n; z++) { D.forEach((p, i) => { if (!i) return; const vx = (p.x - p.px) * 0.93, vy = (p.y - p.py) * 0.93; p.px = p.x; p.py = p.y; const gio = -wind * (0.62 + 0.3 * Math.sin(t * 5.2 + i * 0.9) + 0.2 * Math.sin(t * 9.1 + i * 1.7)) + 0.05 * Math.sin(t * 1.7 + i * 0.6); p.x += vx + gio; p.y += vy + 0.34 - wind * 0.17 + wind * 0.2 * Math.sin(t * 6.3 - i * 1.1); });
    for (let r = 0; r < 4; r++) { D[0].x = ax; D[0].y = ay; for (let i = 1; i < D.length; i++) { const a = D[i - 1], p = D[i], dx = p.x - a.x, dy = p.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - buoc) / d * (i === 1 ? 1 : 0.5); p.x -= dx * f; p.y -= dy * f; if (i > 1) { a.x += dx * f; a.y += dy * f; } } } }
  D[0].x = ax; D[0].y = ay; const T = N9.tim['em.duoikhan']; if (!T) return; const m = T.m['em.duoikhan'], l = muc9(T), q = 1 / (1 << l), N = 16, P = []; for (let i = 0; i <= N; i++) { const u = i / N * (D.length - 1), k = Math.min(D.length - 2, Math.floor(u)), f = u - k, g = (j) => D[clamp(j, 0, D.length - 1)], a = g(k - 1), e = g(k), h = g(k + 1), w = g(k + 2), cr = (A, B, C, E) => 0.5 * (2 * B + (C - A) * f + (2 * A - 5 * B + 4 * C - E) * f * f + (3 * B - A - 3 * C + E) * f * f * f); P.push([cr(a.x, e.x, h.x, w.x), cr(a.y, e.y, h.y, w.y)]); }
  const sh = m[3] / N; for (let i = N - 1; i >= 0; i--) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], a = Math.atan2(y1 - y0, x1 - x0) - 1.5708, L = Math.hypot(x1 - x0, y1 - y0), no = i < N - 1 ? 1.4 : 0; c.save(); c.translate(x0, y0); c.rotate(a); c.drawImage(T.mip[l], m[0] * q, (m[1] + i * sh) * q, m[2] * q, Math.min(sh * (1 + no / Math.max(L, 1)), m[3] - i * sh) * q, m[4], 0, m[6], L + no); c.restore(); }
}
// ---------- thân ----------
const THAN9 = { em: { rx: 40, ry: 50, cy: -54, sau: '#2c1757', ria: '#c9d6ff' }, anh: { rx: 41, ry: 60, cy: -64, sau: '#7c2450', ria: '#dfe0ff' } };
function than9(c, ai, ld, la, o) { const T = THAN9[ai]; c.save(); if (ld > 0) c.scale(-1, 1); p9(c, ai + '.than'); to9(c, ai + '.bong', T.sau, 0.62 + (o.toi || 0)); to9(c, ai + '.ria', T.ria, 0.7); c.restore(); if (la > 0.02) { c.save(); if (ld < 0) c.scale(-1, 1); const g = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter'; to9(c, ai + '.bong', o.den ? '#ff4f9a' : '#ff8a4a', la * 0.36); to9(c, ai + '.ria', o.den ? '#ffa9d2' : '#ffd9a0', la * 1.1); c.globalCompositeOperation = g; c.restore(); } }
function vao9(c, x, y, s, ai, o, now) { c.save(); c.translate(x, y); c.scale(s, s); const [X, Y, K, m] = that9(c), b = nho9(ai, X, Y, K, now); Z9 = Math.hypot(m.a, m.b) || 1; b.look += ((o.look || 0) - b.look) * (b.moiL ? 1 : 1 - Math.exp(-b.dt * 11)); b.moiL = 0;
  // nghiêng người theo đà, nhún theo bước, bẹp nhẹ khi dừng
  const di = o.step !== undefined && o.step ? 1 : clamp(Math.abs(b.vx) / 34, 0, 1); b.bien = (b.bien || 0) + (di - (b.bien || 0)) * (1 - Math.exp(-b.dt * 9)); if (o.step) b.di = o.step; else b.di += Math.abs(b.dx) * 0.135; b.phi = o.phi || 0; b.huong = Math.abs(b.vx) > 4 ? Math.sign(b.vx) : (b.huong || Math.sign(o.look || 1) || 1);
  lo9(b, 'ngh', 'ngv', clamp(b.vx * 0.00065, -0.14, 0.14) + (o.nghieng || 0), 130, 15, b.dt); lo9(b, 'bet', 'betv', clamp(-Math.abs(b.ax || 0) * 0.000012, -0.05, 0), 190, 13, b.dt); lo9(b, 'noT', 'noV', clamp(-b.vx * 0.0022, -0.5, 0.5) + 0.03 * Math.sin(now * 0.0019 + b.seed), 95, 7, b.dt); mat9Tinh(b, o, ai, now); return b; }

function drawEm9(c, x, y, s = 1, o = {}) {
  if (!n9Co('be')) return N9.cu.em(c, x, y, s, o); const now = performance.now(), b = vao9(c, x, y, s, 'em', o, now), t = now / 1000, kn = o.kneel || 0, look = b.look, wind = o.wind || 0, lit = o.lit || 0, ld = Math.sign(lit) || 1, la = Math.abs(lit);
  if (!o.bay) bongDat9(c, 38 + kn * 6, 8); let nh = 0; const walk = b.bien > 0.03; if (kn < 0.5) nh = chan9(c, 'em', b, b.di, b.bien, b.huong);
  const ad = o.armDir || look || 1, d1 = Math.sign(ad) || 1, sw = walk ? Math.sin(b.di) * 11 * b.bien : 0, th = 1 + Math.sin(t * 1.8 + b.seed) * 0.013 + b.bet, H = -nh - kn * 1;
  const rot = b.ngh + (walk ? Math.sin(b.di) * 0.022 * b.bien : 0); c.translate(0, H); c.transform(1, 0, -rot, 1, 0, 0); c.scale((1 + kn * 0.12) * (1 - (th - 1) * 0.7), th * (1 - kn * 0.17));
  if (!kn) tay9(c, 'em', -d1 * 33, -50, -d1 * (38 - Math.abs(sw) * 0.1) + sw * 0.8 * b.huong, -31 + Math.abs(sw) * 0.18, -d1 * 0.24 , 7.8, 0.98); // tay phía xa, nằm sau thân
  if (o.muSau) o.muSau(c, b, now); than9(c, 'em', ld, la, o); const td = wind > 0.05 ? -1 : -ld; if (!o.boKhan) { duoi9(c, b, td * 16, -40, wind, now); p9(c, 'em.khan', 0, 0); } // khăn đang quàng cho bạn khác thì để cổ trống
  if (kn) { const ve = o.vo ? Math.sin(t * 5.2) * o.vo : 0; tay9(c, 'em', d1 * 26, -46, d1 * (61 + 3 * ve), -55 + 6 * ve, d1 * -0.2); tay9(c, 'em', d1 * 22, -34, d1 * (58 - 2 * ve), -39 - 3 * ve, d1 * -0.16); } else if (o.tay) tay9(c, 'em', d1 * 30, -48, o.tay[0], o.tay[1], d1 * -0.2, 7.8, 1); else tay9(c, 'em', d1 * 33, -49, d1 * (38 - Math.abs(sw) * 0.1) - sw * 0.8 * b.huong, -30 + Math.abs(sw) * 0.18, d1 * -0.24, 7.8, 1);
  matAll9(c, look * 13, -73.5 + b.ngh * 4, look, 'em', b, now);
  if (!o.giauNo) noEm9(c, b, -12 + look * 5, -97.5, -0.14, 1, wind); if (o.mu) o.mu(c, b, now); c.restore();
}
function noEm9(c, b, x, y, q, k = 1, wind = 0) { const t = performance.now() / 1000; c.save(); c.translate(x, y); c.rotate(q + b.noT * 0.35); if (k !== 1) c.scale(k, k); p9(c, 'em.duoino'); const vo = 0.05 * Math.sin(t * 2.3 + b.seed) + b.noT * 0.5 + wind * 0.12 * Math.sin(t * 9); c.save(); c.rotate(vo); p9(c, 'em.noT'); c.restore(); c.save(); c.rotate(-vo); p9(c, 'em.noP'); c.restore(); p9(c, 'em.nut'); c.restore(); } // cái nơ: hai cánh vẫy nhẹ
function drawAnh9(c, x, y, s = 1, o = {}) {
  if (!n9Co('be')) return N9.cu.anh(c, x, y, s, o); const now = performance.now(), b = vao9(c, x, y, s, 'anh', o, now), t = now / 1000, look = b.look, lit = o.lit || 0, ld = Math.sign(lit) || 1, la = Math.abs(lit);
  if (!o.bay) bongDat9(c, 40, 8.4); const walk = b.bien > 0.03, nh = chan9(c, 'anh', b, b.di, b.bien, b.huong), sw = walk ? Math.sin(b.di) * 12 * b.bien : 0, th = 1 + Math.sin(t * 1.6 + b.seed) * 0.011 + b.bet, rot = b.ngh + (walk ? Math.sin(b.di) * 0.02 * b.bien : 0), d1 = Math.sign(look) || 1;
  c.translate(0, -nh); c.transform(1, 0, -rot, 1, 0, 0); c.scale(1 - (th - 1) * 0.7, th); b.neo = { H: nh, rot, th };
  c.save(); c.translate(4, -124); c.rotate(b.noT * 0.8 + 0.05 * Math.sin(t * 2.1)); p9(c, 'anh.toc'); c.restore();
  if (!(o.den && -d1 === Math.sign(o.den))) tay9(c, 'anh', -d1 * 35, -58, -d1 * 41 + sw * 0.85 * b.huong, -34 + Math.abs(sw) * 0.16, -d1 * 0.22, 8.4, 1);
  than9(c, 'anh', ld, la, o); if (!(o.den && d1 === Math.sign(o.den))) tay9(c, 'anh', d1 * 35, -57, o.tay ? o.tay[0] : d1 * 41 - sw * 0.85 * b.huong, o.tay ? o.tay[1] : -33 + Math.abs(sw) * 0.16, d1 * -0.22, 8.4, 1.02);
  matAll9(c, look * 13, -82 + b.ngh * 4, look, 'anh', b, now); c.restore(); return b;
}
// đèn lồng: khung sắt, kính mờ, ngọn lửa thật (lõi trắng, thân vàng, viền theo màu đèn), treo đung đưa
function drawLantern9(c, x, y, s = 1, col = '255,196,110', flick = 1, goc = 0) {
  if (!n9Co('be')) return N9.cu.den(c, x, y, s, col, flick); const t = performance.now() / 1000; c.save(); c.translate(x, y); if (goc) { c.translate(0, -31 * s); c.rotate(goc); c.translate(0, 31 * s); }
  const [r0, g0, b0] = col.split(',').map(Number), hong = r0 > 200 && b0 > g0 + 12; if (hong) col = '255,92,164'; // đèn của bé hồng: ánh hồng hẳn, nhìn là biết của ai
  if (typeof glow === 'function') { glow(c, 0, 0, (hong ? 150 : 120) * s * (0.94 + flick * 0.06), col, hong ? 0.5 : 0.34); } c.scale(s, s); const m = c.getTransform(); Z9 = Math.hypot(m.a, m.b) || 1; p9(c, 'den'); if (hong) { c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(255,128,188,.92)'; c.beginPath(); c.roundRect(-12.5, -13, 25, 27, 5); c.fill(); c.globalCompositeOperation = 'source-over'; } const f = 1 + 0.09 * Math.sin(t * 11 + x) + 0.06 * Math.sin(t * 17.3), ng = 1.6 * Math.sin(t * 6.1 + x * 0.1);
  c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(0, 3, 0, 0, 3, 17); g.addColorStop(0, `rgba(${col},.75)`); g.addColorStop(0.6, `rgba(${col},.26)`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(-17, -14, 34, 34); c.globalCompositeOperation = 'source-over';
  const lua = (w, h, mau) => { c.fillStyle = mau; c.beginPath(); c.moveTo(ng * h * 0.06, 9 - h * f); c.bezierCurveTo(w * 0.35, 9 - h * 0.62, w, 9 - h * 0.35, w * 0.62, 7.6); c.quadraticCurveTo(0, 11, -w * 0.62, 7.6); c.bezierCurveTo(-w, 9 - h * 0.35, -w * 0.3, 9 - h * 0.6, ng * h * 0.06, 9 - h * f); c.fill(); }; lua(4.8, 17, `rgba(${col},.95)`); lua(3.4, 12.6, hong ? '#ffb3d6' : '#ffe7a6'); lua(1.9, 7.6, hong ? '#fff0f7' : '#ffffff'); c.restore();
}
function anhDen9(c, x, y, s, dir = 1, o = {}) {
  if (!n9Co('be')) return N9.cu.anhDen(c, x, y, s, dir, o); const look = o.look ?? dir * 0.8, now = performance.now(); const b = drawAnh9(c, x, y, s, { ...o, look, den: dir, lit: o.lit ?? dir * 0.55 }), t = now / 1000, ls = s * (o.ls || 1.1);
  lo9(b, 'denA', 'denV', clamp(-(b.ax || 0) * 0.00035 + (o.dua || 0), -0.7, 0.7) + 0.03 * Math.sin(t * 1.9), 46, 2.6, b.dt); const nh = b.neo ? b.neo.H : 0, r = b.neo ? b.neo.rot : 0, sx = x + (dir * 34 + r * 52) * s, sy = y - (56 + nh) * s, hx = x + (dir * (o.up ? 49 : 58) + r * 40) * s, hy = y - ((o.up ? 138 : 50) + nh) * s + (b.bien || 0) * Math.sin(b.di * 2) * 1.6 * s, g = clamp(b.denA, -0.6, 0.6);
  drawLantern9(c, hx, hy + 31 * ls, ls, typeof P9 !== 'undefined' ? P9.pink : '255,150,180', 1, g); const m = c.getTransform(); Z9 = (Math.hypot(m.a, m.b) || 1) * s; c.save(); c.translate(x, y); c.scale(s, s); tay9(c, 'anh', (sx - x) / s, (sy - y) / s, (hx - x) / s, (hy - y) / s, o.up ? dir * 0.12 : dir * -0.2, 8.4, 1.05); c.restore();
  return [hx + Math.sin(-g) * -31 * ls, hy + 31 * ls * Math.cos(g)];
}
// ---------- ông già Noel ----------
// mũ chóp mềm: cong dần từ gốc lên ngọn rồi rũ sang một bên, có đà; quả bông treo cuối
function net9(c, P, w0, w1, mau) { // nét mực một mạch, bề rộng đổi dần
  const n = P.length, A = [], B = []; for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, r = lerp(w0, w1, i / (n - 1)) / 2; A.push([P[i][0] - dy / d * r, P[i][1] + dx / d * r]); B.push([P[i][0] + dy / d * r, P[i][1] - dx / d * r]); }
  c.fillStyle = mau; c.beginPath(); A.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); for (let i = n - 1; i >= 0; i--) c.lineTo(B[i][0], B[i][1]); c.closePath(); c.fill();
}
function dai9Uon(c, ten, P, rong, mau, w0, w1, bo = 0) { // dán một dải thẳng lên đường cong P [x,y]; rong(u): nửa bề rộng thật
  const T = N9.tim[ten]; if (!T) return; const m = T.m[ten], l = muc9(T), q = 1 / (1 << l), N = P.length - 1, A = [], B = [], sh = (m[3] - bo * 4) / N, G = []; for (let i = 0; i <= N; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(N, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, r = rong(i / N); G.push(Math.atan2(dy, dx) - 1.5708); A.push([P[i][0] + dy / d * r, P[i][1] - dx / d * r]); B.push([P[i][0] - dy / d * r, P[i][1] + dx / d * r]); }
  c.save(); c.beginPath(); A.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); for (let i = N; i >= 0; i--) c.lineTo(B[i][0], B[i][1]); c.closePath(); c.clip();
  for (let i = N - 1; i >= 0; i--) { const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]), g = (G[i] + G[i + 1]) / 2, no = 1.6 + Math.abs(G[i + 1] - G[i]) * rong(i / N) * 1.2; c.save(); c.translate((P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); c.rotate(g); c.drawImage(T.mip[l], m[0] * q, (m[1] + bo * 4 + i * sh) * q, m[2] * q, Math.min(sh * (1 + no / L), m[3] - bo * 4 - i * sh) * q, m[4], -L / 2, m[6], L + no); c.restore(); }
  c.restore(); net9(c, A, w0, w1, mau); net9(c, B, w0 * 1.15, w1 * 1.1, mau); return P[N];
}
function mu9(c, b, gocX, gocY, ngh) {
  const N = 22, dai = 90, P = [[gocX, gocY]]; let x = gocX, y = gocY; for (let i = 1; i <= N; i++) { const u = i / N, a = -1.5708 + ngh + b.mug * Math.pow(u, 1.35) + b.muv2 * u * u * 0.5; x += Math.cos(a) * dai / N * (1 - u * 0.12); y += Math.sin(a) * dai / N * (1 - u * 0.12); P.push([x, y]); }
  dai9Uon(c, 'ong.chop', P, (u) => lerp(33, 5, Math.pow(u, 0.78)) + 1.3 * Math.sin(u * 12) * (1 - u), '#360816', 2.8, 2.2, 1);
  c.save(); c.translate(x, y); c.rotate(b.muv2 * 0.6 + b.mug * 0.3); p9(c, 'ong.quabong', 0, 0, 0.92); c.restore();
}
function tayOng9(c, sx, sy, hx, hy, cong, lat) { // tay áo nhung rộng dần về cổ tay, cổ lông, găng len
  const mx = (sx + hx) / 2, my = (sy + hy) / 2, dx = hx - sx, dy = hy - sy, cx = mx - dy * cong, cy = my + dx * cong, N = 10, A = [], B = [], A2 = [], B2 = []; let ax = 1, ay = 0;
  for (let i = 0; i <= N; i++) { const t = i / N, u = 1 - t, X = u * u * sx + 2 * u * t * cx + t * t * hx, Y = u * u * sy + 2 * u * t * cy + t * t * hy; ax = 2 * u * (cx - sx) + 2 * t * (hx - cx); ay = 2 * u * (cy - sy) + 2 * t * (hy - cy); const d = Math.hypot(ax, ay) || 1; ax /= d; ay /= d; const r = 9.4 + t * 2.6; A.push([X - ay * r, Y + ax * r]); B.push([X + ay * r, Y - ax * r]); A2.push([X - ay * r * 0.2, Y + ax * r * 0.2]); B2.push([X + ay * r * 0.86, Y - ax * r * 0.86]); }
  const ve = (P, Q) => { c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); for (let i = Q.length - 1; i >= 0; i--) c.lineTo(Q[i][0], Q[i][1]); c.closePath(); }; c.lineJoin = 'round'; ve(A, B); c.strokeStyle = '#360816'; c.lineWidth = 5; c.stroke(); const g = c.createLinearGradient(A[5][0], A[5][1], B[5][0], B[5][1]); const f = ay * 0 + (B[5][1] < A[5][1] || (Math.abs(B[5][1] - A[5][1]) < 6 && B[5][0] < A[5][0])); g.addColorStop(f ? 1 : 0, '#e8564f'); g.addColorStop(0.5, '#cc2f3b'); g.addColorStop(f ? 0 : 1, '#8d1a2c'); c.fillStyle = g; c.fill(); c.save(); c.clip(); c.strokeStyle = 'rgba(79,12,31,.45)'; c.lineWidth = 2.2; for (const t of [4, 6]) { c.beginPath(); c.moveTo(A[t][0], A[t][1]); c.quadraticCurveTo((A[t + 1][0] + B[t + 1][0]) / 2, (A[t + 1][1] + B[t + 1][1]) / 2, lerp(A[t][0], B[t][0], 0.72), lerp(A[t][1], B[t][1], 0.72)); c.stroke(); } c.restore();
  c.save(); c.translate(hx, hy); c.rotate(Math.atan2(ay, ax)); if (lat) c.scale(1, -1); p9(c, 'ong.tay', 11, 0, 0.98); p9(c, 'ong.cotay', 1.5, 0, 0.98); c.restore();
}
function drawOng9(c, x, y, s = 1, o = {}) {
  if (!n9Co('ong')) return N9.cu.ong(c, x, y, s, o); const now = performance.now(), t = now / 1000; c.save(); c.translate(x, y); c.scale(s, s); const [X, Y, K, M] = that9(c), b = nho9('ong', X, Y, K, now); Z9 = Math.hypot(M.a, M.b) || 1; const dt = b.dt;
  if (b.mug === undefined || b.moiL) { b.mug = 2.3 * ((o.look || 0) > 0.25 ? -1 : 1); b.mugv = 0; b.muv2 = 0; b.muvv = 0; b.bung = 0; b.bungv = 0; b.rauA = 0; b.rauV = 0; b.look = o.look || 0; b.moiL = 0; b.phia = Math.sign(b.mug); }
  b.look += ((o.look || 0) - b.look) * (1 - Math.exp(-dt * 8)); const look = b.look, ngoi = o.ngoi ? 1 : 0, cuoi = !!o.cuoi, lit = o.lit || 0, ld = Math.sign(lit) || 1, la = Math.abs(lit); if (o.look > 0.3) b.phia = -1; else if (o.look < -0.3) b.phia = 1;
  const di = o.step ? 1 : clamp(Math.abs(b.vx) / 34, 0, 1); b.bien = (b.bien || 0) + (di - (b.bien || 0)) * (1 - Math.exp(-dt * 8)); if (o.step) b.di = o.step; else b.di += Math.abs(b.dx) * 0.1; b.huong = Math.abs(b.vx) > 4 ? Math.sign(b.vx) : (b.huong || Math.sign(o.look || 1) || 1); const w = ngoi ? 0 : b.bien, di1 = b.di;
  b.noT = lerp(b.noT || 0, cuoi ? 1 : 0, 1 - Math.exp(-dt * 9)); const cg = b.noT; // độ cười
  lo9(b, 'bung', 'bungv', cg * 0.034 * Math.sin(t * 17) + (w > 0.05 ? 0.012 * Math.sin(di1 * 2) * w : 0), 260, 9, dt); lo9(b, 'ngh', 'ngv', clamp(b.vx * 0.0005, -0.09, 0.09), 90, 12, dt); lo9(b, 'mug', 'mugv', b.phia * (2.3 + 0.1 * Math.sin(t * 1.3)) - clamp(b.vx * 0.004, -0.6, 0.6) + (o.wind || 0) * -0.5, 38, 6.4, dt); lo9(b, 'muv2', 'muvv', cg * 0.35 * Math.sin(t * 17 + 1) - (b.mugv || 0) * 0.09 + 0.1 * Math.sin(t * 2.1), 60, 5, dt); lo9(b, 'rauA', 'rauV', -b.ngh * 0.9 - clamp(b.vx * 0.0009, -0.14, 0.14) + 0.018 * Math.sin(t * 1.1), 70, 7, dt);
  mat9Tinh(b, { ...o, bieu: cuoi ? 'cuoi' : o.bieu, nhin: o.nhin ?? look }, 'ong', now); const m = b.m;
  if (!o.bay) bongDat9(c, 72, 12, 0.55);
  if (ngoi) { for (const d of [-1, 1]) { c.save(); c.translate(d * 36, -4); c.scale(d, 1); c.rotate(-0.5); p9(c, 'ong.ung', -4, 0, 1.02); c.restore(); } }
  else for (const [k, x0] of [[0, -27], [Math.PI, 27]]) { const p = di1 + k, sn = Math.sin(p), co = -Math.cos(p), hg = b.huong || 1; c.save(); c.translate(x0 + co * 15 * w * hg, -2 - Math.max(0, sn) * 10 * w); c.rotate((-0.34 * Math.max(0, sn) + 0.2 * Math.max(0, co)) * w * hg); c.scale(w > 0.1 ? hg : Math.sign(x0), 1); p9(c, 'ong.ung', -4, 0); c.restore(); }
  const nh = Math.abs(Math.sin(di1)) * 4 * w, tho = Math.sin(t * 1.5) * 0.01, sx = 1 + b.bung + tho * 0.7, sy = 1 - b.bung * 0.7 + tho; c.translate(0, (ngoi ? 9 : -9) - nh - cg * 1.6 * Math.abs(Math.sin(t * 17)));
  c.transform(1, 0, -b.ngh - (w > 0.05 ? Math.sin(di1) * 0.03 * w : 0), 1, 0, 0); const vg = Math.sin(di1) * 12 * w, d1 = Math.sign(look) || 1;
  const che = b.cheK = lerp(b.cheK || 0, o.che || 0, 1 - Math.exp(-dt * 9)); if (ngoi) { } else tayOng9(c, -d1 * 47, -118, lerp(-d1 * 72 + vg * 0.5, -d1 * 112, che), lerp(-70 + Math.abs(vg) * 0.2, -112 + 3 * Math.sin(t * 2.3), che), d1 * 0.2 * (1 - che * 0.6), d1 > 0);
  c.save(); c.scale(sx, sy); if (ld > 0) c.scale(-1, 1); p9(c, 'ong.than'); to9(c, 'ong.bong', '#3a0c2a', 0.62); to9(c, 'ong.ria', '#d6dcff', 0.85); c.restore(); if (la > 0.02) { c.save(); c.scale(sx, sy); if (ld < 0) c.scale(-1, 1); c.globalCompositeOperation = 'lighter'; to9(c, 'ong.bong', '#ff8a4a', la * 0.34); to9(c, 'ong.ria', '#ffd9a0', la); c.restore(); }
  const v = o.vay ? 1 : 0; b.vayK = lerp(b.vayK || 0, v, 1 - Math.exp(-dt * 8)); const vk = b.vayK, hx = lerp(lerp(d1 * 73 - vg * 0.5, d1 * 116, che), d1 * 86 + Math.sin(t * 9) * 9, vk), hy = lerp(lerp(-68 + Math.abs(vg) * 0.2 - cg * 5, -118 + 3 * Math.sin(t * 2.3 + 1), che), -158 + Math.abs(Math.sin(t * 9)) * 5, vk);
  if (ngoi) { tayOng9(c, -d1 * 47, -112, -d1 * 40, -62 - cg * 4, d1 * 0.42, d1 < 0); } tayOng9(c, d1 * 47, -117, ngoi && vk < 0.05 ? d1 * 42 : hx, ngoi && vk < 0.05 ? -60 - cg * 4 : hy, (ngoi && vk < 0.05 ? -d1 * 0.42 : lerp(-d1 * 0.2, d1 * 0.16, vk)), ngoi && vk < 0.05 ? d1 > 0 : d1 < 0);
  // đầu
  const fx = look * 12, gat = 0.02 * Math.sin(t * 1.5 + 1) + b.noi * 0.03 * Math.sin(t * 7) - cg * 0.05; c.translate(fx, -113 + cg * -1.5 + b.noi * Math.sin(t * 9.3) * 0.7); c.rotate(b.ngh * 0.5 + gat * (d1 > 0 ? 1 : -1)); p9(c, 'ong.dau', look * 1.5, 0);
  const k = look * 4.6, mu = o.mu || 0; // phối cảnh: mắt mũi trượt theo hướng nhìn
  c.save(); c.translate(look * 2.4, 5 + clamp(m.haN, 0, 1) * 3.4); c.transform(1, 0, -b.rauA, 1 + clamp(m.haN, 0, 1) * 0.03, 0, 0); p9(c, 'ong.rau'); if (o.tuyet) { const a0 = c.globalAlpha; c.globalAlpha = a0 * o.tuyet; c.fillStyle = '#fff'; for (const [u, z, r] of [[-26, 24, 6], [6, 42, 7], [24, 18, 6], [-8, 56, 6], [15, 52, 5], [-18, 40, 5]]) { c.beginPath(); c.ellipse(u, z, r, r * 0.6, 0.2, 0, 7); c.fill(); } c.globalAlpha = a0; } c.restore();
  const ha = clamp(m.haN, 0, 1); if (ha > 0.05) { const hh = ha * 13, ww = 7.5 + 3 * m.rong * ha; const D = new Path2D(); c.fillStyle = '#4b1226'; D.moveTo(k - ww, 16.5); D.quadraticCurveTo(k, 14.5, k + ww, 16.5); D.bezierCurveTo(k + ww, 16.5 + hh, k + ww * 0.4, 17.5 + hh * 1.2, k, 17.5 + hh * 1.2); D.bezierCurveTo(k - ww * 0.4, 17.5 + hh * 1.2, k - ww, 16.5 + hh, k - ww, 16.5); c.fill(D); c.save(); c.clip(D); c.fillStyle = '#f0707f'; c.beginPath(); c.ellipse(k, 18.5 + hh * 1.25, ww * 0.75, hh * 0.55, 0, 0, 7); c.fill(); c.restore(); c.strokeStyle = '#3a1020'; c.lineWidth = 1.4; c.stroke(D); }
  if (mu < 0.6) { matOng9(c, k, look, b, now); }
  for (const d of [-1, 1]) { c.save(); c.translate(k + d * 1.6, 11 - m.mieng * 0.8); c.scale(d, 1); c.rotate(-0.1 * m.mieng - ha * 0.12 - cg * 0.14 + 0.05 * Math.sin(t * 9.3) * b.noi); p9(c, 'ong.ria2', 0, 0, 0.94 * (d * look > 0 ? 1 - 0.16 * Math.abs(look) : 1)); c.restore(); } p9(c, 'ong.mui', k * 1.25, 4.4);
  // mũ
  const ys = -27 + mu * 21; c.save(); c.translate(look * 1.6, ys); c.rotate(mu * 0.1 * d1); mu9(c, b, 0, 5, 0); p9(c, 'ong.vanh', 0, 2, 0.92); c.restore(); c.restore();
}
function matOng9(c, k, look, b, now) { const m = b.m, q = Math.abs(look); for (const d of [-1, 1]) { const xa = d * look > 0 ? q : 0, x = k + d * (12.6 - xa * 2.4); mat9(c, x, -7.4, d, 'ong', b, xa); }
  c.globalAlpha *= 0.96; p9(c, 'ong.kinh', k * 1.1, 0.4, 0.98); c.globalAlpha /= 0.96; for (const d of [-1, 1]) { const xa = d * look > 0 ? q : 0; c.save(); c.translate(k + d * (13.6 - xa * 2.4), -16.6 - m.may * 0.9); c.scale(d, 1); c.rotate(m.xoay * 0.75 - 0.06); p9(c, 'ong.may', 0, 0, 0.92); c.restore(); } }
if (window.TAM9) { for (const t in TAM9) n9Nap(t); drawEm = drawEm9; drawAnh = drawAnh9; drawLantern = drawLantern9; window.anhDen = anhDen9; if (typeof drawOng === 'function') N9.cu.ong = drawOng; window.drawOng = drawOng9; }
