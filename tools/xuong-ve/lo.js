'use strict';
// XƯỞNG VẼ (chỉ chạy trên máy tính lúc dựng hình): vẽ từng bộ phận thật kỹ ở cỡ lớn rồi xuất thành một tấm ảnh lớn cho game dán.
// Mỗi bộ phận: { ten, x, y, w, h } theo đơn vị của game (chân nhân vật ở 0,0), vẽ ở tỉ lệ X lần.
let X = 4; const BP = {}; const datX = (v) => { X = v; };                       // tỉ lệ vẽ, kho bộ phận
const lerp = (a, b, k) => a + (b - a) * k, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
let _s = 7; const sd = (n) => (_s = Math.abs(n) || 1), rnd = () => ((_s = (_s * 16807) % 2147483647) / 2147483647), rr = (a, b) => a + rnd() * (b - a);
function tam(w, h) { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')]; }
function cong(pts, kin = true, seg = 14) {  // Catmull-Rom
  const out = [], n = pts.length, q = (i) => (kin ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)]), last = kin ? n : n - 1;
  for (let i = 0; i < last; i++) { const [a, b, d, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)];
    for (let s = 0; s < seg; s++) { const t = s / seg, t2 = t * t, t3 = t2 * t, f = (k) => 0.5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t2 + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t3); out.push([f(0), f(1)]); } }
  if (!kin) out.push(q(n - 1).slice()); return out;
}
function P(pts, kin = true) { const p = new Path2D(); pts.forEach((v, i) => (i ? p.lineTo(v[0], v[1]) : p.moveTo(v[0], v[1]))); if (kin) p.closePath(); return p; }
const elip = (x, y, rx, ry, n = 48, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + (i / n) * 6.28318; return [x + Math.cos(a) * rx, y + Math.sin(a) * ry]; });
const trong = (c, path, fn) => { c.save(); c.clip(path); fn(); c.restore(); };
const nhoe = (c, r, fn) => { c.save(); c.filter = `blur(${r * X}px)`; fn(); c.restore(); };
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const rgba = (h, a) => `rgba(${hex(h).join(',')},${a})`;
const tron = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, '0')).join(''); };
function dai(c, x0, y0, x1, y1, ds) { const g = c.createLinearGradient(x0, y0, x1, y1); ds.forEach(([k, m]) => g.addColorStop(k, m)); return g; }
function toa(c, x, y, r, ds, x2 = x, y2 = y, r2 = 0) { const g = c.createRadialGradient(x2, y2, r2, x, y, r); ds.forEach(([k, m]) => g.addColorStop(k, m)); return g; }
// NÉT MỰC: dày ở phía khuất sáng và chỗ cong gấp, thanh ở phía sáng, hai đầu vuốt nhọn; mép hơi rung như tay người
function net(c, pts, w, col, o = {}) {
  const n = pts.length; if (n < 3) return; const kin = o.kin, L = o.sang || [-0.6, -0.8], A = [], B = [];
  for (let i = 0; i < n; i++) { const a = pts[kin ? (i - 1 + n) % n : Math.max(0, i - 1)], b = pts[kin ? (i + 1) % n : Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = dy / d, ny = -dx / d;
    const huong = o.deu ? 0 : -(nx * L[0] + ny * L[1]) * (o.nguoc ? -1 : 1), u = i / (n - 1), vuot = kin ? 1 : Math.min(1, Math.pow(Math.min(u, 1 - u) * (o.vuot || 5), 0.7)), rung = 1 + 0.10 * Math.sin(i * 0.23 + (o.ph || 0)) + 0.06 * Math.sin(i * 0.71 + 2);
    const r = (w / 2) * (0.78 + 0.42 * huong) * rung * Math.max(kin ? 1 : 0.04, vuot); A.push([pts[i][0] + nx * r, pts[i][1] + ny * r]); B.push([pts[i][0] - nx * r, pts[i][1] - ny * r]); }
  c.fillStyle = col; const p = new Path2D(); if (kin) { A.forEach((v, i) => (i ? p.lineTo(...v) : p.moveTo(...v))); p.closePath(); B.reverse().forEach((v, i) => (i ? p.lineTo(...v) : p.moveTo(...v))); p.closePath(); c.fill(p, 'evenodd'); } else { [...A, ...B.reverse()].forEach((v, i) => (i ? p.lineTo(...v) : p.moveTo(...v))); p.closePath(); c.fill(p); }
}
// hạt màu nền giấy: nhiễu mịn trộn vào mảng màu cho hết "nhựa"
let HAT = null; function hatMau(c, x, y, w, h, a = 0.1, to = 1) {
  if (!HAT) { const [k, g] = tam(512, 512), d = g.createImageData(512, 512); sd(99); for (let i = 0; i < d.data.length; i += 4) { const v = rnd() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); const [k2, g2] = tam(512, 512); g2.filter = 'blur(.8px) contrast(1.6)'; g2.drawImage(k, 0, 0); HAT = k2; }
  c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'soft-light'; const p = c.createPattern(HAT, 'repeat'); p.setTransform(new DOMMatrix().scale(to / X)); c.fillStyle = p; c.fillRect(x, y, w, h); c.restore();
}
// nét chì màu theo khối: chùm nét mảnh song song, cong theo thân
function choi(c, fn, n, w, col, a) { c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineCap = 'round'; for (let i = 0; i < n; i++) { const q = fn(i / n, i); c.lineWidth = w * rr(0.5, 1.2); c.beginPath(); c.moveTo(q[0][0], q[0][1]); q.length > 2 ? c.quadraticCurveTo(q[1][0], q[1][1], q[2][0], q[2][1]) : c.lineTo(q[1][0], q[1][1]); c.stroke(); } c.restore(); }
function nuong(ten, x, y, w, h, ve, o = {}) { const [cv, c] = tam(w * X, h * X); c.scale(X, X); c.translate(-x, -y); c.lineJoin = c.lineCap = 'round'; ve(c); BP[ten] = { cv, x, y, w, h, ...o }; return cv; }
// mặt nạ: vẽ trắng vào khung cùng cỡ, cắt theo hình của bộ phận gốc
function matna(ten, goc, ve) { const b = BP[goc]; nuong(ten, b.x, b.y, b.w, b.h, (c) => { ve(c); c.globalCompositeOperation = 'destination-in'; c.drawImage(b.cv, b.x, b.y, b.w, b.h); }); }
// xếp tất cả vào một tấm lớn
function dong(rong = 2048) {
  const ds = Object.entries(BP).sort((a, b) => b[1].cv.height - a[1].cv.height); let x = 2, y = 2, cao = 0; const vt = {};
  for (const [t, b] of ds) { if (x + b.cv.width + 2 > rong) { x = 2; y += cao + 4; cao = 0; } vt[t] = [x, y, b.cv.width, b.cv.height, b.x, b.y, b.w, b.h, ...(b.moc ? [b.moc] : [])]; x += b.cv.width + 4; cao = Math.max(cao, b.cv.height); }
  const [cv, c] = tam(rong, y + cao + 2); for (const [t, b] of ds) c.drawImage(b.cv, vt[t][0], vt[t][1]); return { cv, vt, X };
}
