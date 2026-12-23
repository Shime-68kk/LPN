'use strict';
// NÉT VẼ MỚI (học từ tranh truyện vẽ tay): viền mực dày mỏng như bút (perfect-freehand), mảng phẳng chồng khít,
// bóng và sáng chia bậc, viền trắng tách nhân vật khỏi nền, mỗi cảnh 2–3 màu + một điểm sáng ấm.
// Nạp sau loi.js: ghi đè drawEm / drawLantern của bản cũ.
const INK = '#120e1d';
const NZ = (x) => Math.sin(x * 1.7) * 0.5 + Math.sin(x * 3.1 + 1.3) * 0.3 + Math.sin(x * 5.9 + 2.1) * 0.2;

// Catmull-Rom: điểm thô -> đường cong mượt
function curve(pts, closed, seg = 8) {
  const out = [], n = pts.length;
  const q = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const a = q(i - 1), b = q(i), d = q(i + 1), e = q(i + 2);
    for (let s = 0; s < seg; s++) {
      const t = s / seg, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * b[0] + (-a[0] + d[0]) * t + (2 * a[0] - 5 * b[0] + 4 * d[0] - e[0]) * t2 + (-a[0] + 3 * b[0] - 3 * d[0] + e[0]) * t3),
        0.5 * (2 * b[1] + (-a[1] + d[1]) * t + (2 * a[1] - 5 * b[1] + 4 * d[1] - e[1]) * t2 + (-a[1] + 3 * b[1] - 3 * d[1] + e[1]) * t3),
      ]);
    }
  }
  out.push(closed ? out[0].slice() : q(n - 1).slice());
  return out;
}
function poly(pts) { const p = new Path2D(); pts.forEach((v, i) => (i ? p.lineTo(v[0], v[1]) : p.moveTo(v[0], v[1]))); p.closePath(); return p; }
function paint(c, pts, col) { c.fillStyle = col; c.fill(poly(pts)); }
function inkLine(c, pts, size = 4, col = INK, ph = 0, taper = true) {
  const n = pts.length; if (n < 2) return;
  let d = 0; for (let i = 1; i < n && d < 8; i++) d += Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]);
  if (!(d >= 8)) { // nét ngắn ngủn (nét đang mọc ra từ 0): kẻ thường. Đưa qua bộ nét mực thì hình suy biến, Chrome sập bộ vẽ và mất hết tranh
    if (d > 0.3) { c.save(); c.lineCap = c.lineJoin = 'round'; c.lineWidth = size * 0.62; c.strokeStyle = col; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.restore(); } return;
  }
  const q = pts.map((p, i) => {
    const e = taper ? Math.min(1, i / 4, (n - 1 - i) / 4) : 1;
    return [p[0], p[1], Math.max(0.15, (0.62 + 0.28 * NZ(i * 0.35 + ph)) * (0.45 + 0.55 * e))];
  });
  const o = PF.getStroke(q, { size, thinning: 0.7, smoothing: 0.6, streamline: 0.35, simulatePressure: false, last: true });
  if (o.length) { c.fillStyle = col; c.fill(poly(o)); }
}
// mảng kín: tô + viền
function blob(c, raw, col, sz = 4, inkCol = INK, ph = 0, seg = 8) {
  const s = curve(raw, true, seg);
  paint(c, s, col); if (sz) inkLine(c, s, sz, inkCol, ph, false);
  return s;
}
function within(c, pts, fn) { c.save(); c.clip(poly(pts)); fn(); c.restore(); }
const oval = (x, y, rx, ry, n = 14, j = 0, ph = 0) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * Math.PI * 2, k = 1 + j * NZ(i * 2.3 + x * 0.01 + ph);
  return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k];
});
function rim(c, pts, w = 7, col = 'rgba(255,240,232,.85)') { c.save(); c.lineJoin = 'round'; c.strokeStyle = col; c.lineWidth = w; c.stroke(poly(pts)); c.restore(); }
// quầng sáng phẳng theo bậc (không loang): 2–3 vòng lượn, cộng sáng
function halo(c, x, y, r, rgb, a, ry = 1) {
  if (a <= 0.01) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  [[1, 0.22], [0.66, 0.4], [0.38, 0.7]].forEach(([k, m], i) => {
    c.globalAlpha = a * m * 0.35; paint(c, curve(oval(x, y, r * k, r * k * ry, 16, 0.12, i * 3 + x * 0.001 + performance.now() * 0.0004), true, 5), `rgb(${rgb})`);
  });
  c.restore();
}

// ================= Bé tím (em) =================
// (x, y) là điểm chân. s: tỉ lệ (1 ≈ cao 100). o: look -1..1, kneel 0..1, wind, closed, step (pha bước), lit (-1 trái/1 phải, độ sáng 0..1), arms 'fire'
function drawEm(c, x, y, s = 1, o = {}) {
  const now = performance.now() / 1000, kn = o.kneel || 0, look = o.look || 0, wind = o.wind || 0;
  const lit = o.lit || 0, ld = Math.sign(lit) || 1, la = Math.abs(lit);
  c.save(); c.translate(x, y); c.scale(s, s);
  // bóng đổ dưới chân (mảng phẳng)
  c.globalAlpha = 0.45; paint(c, curve(oval(0, 1, 36, 7, 12), true, 4), '#0b0818'); c.globalAlpha = 1;
  // chân: hai bàn chân nhỏ, bước so le
  const st = o.step || 0, lift = (k) => (o.step ? Math.max(0, Math.sin(st + k)) * 7 : 0);
  if (!kn) [[-15, 0], [15, Math.PI]].forEach(([fx, k], i) => blob(c, oval(fx, -3 - lift(k), 12, 6, 10), '#6b4fa6', 3, INK, i));
  const ry = 50 - kn * 9, rx = 40 + kn * 5, cy = -ry - 4 + kn * 2;
  const br = 1 + Math.sin(now * 1.8) * 0.015;
  const body = curve(oval(0, cy, rx, ry * br, 18, 0.015).map(([px, py]) => [px, py + (py > cy ? (py - cy) * 0.12 : 0)]), true, 6);
  rim(c, body, 8);
  paint(c, body, '#9a78d0');
  within(c, body, () => {
    // bóng phía xa nguồn sáng: mảng cứng
    paint(c, curve([[-ld * 60, cy - 70], [-ld * 8, cy - 64], [-ld * 26, cy - 10], [-ld * 14, cy + 56], [-ld * 60, cy + 56]], true, 5), '#6a4fa8');
    // ánh ấm hắt mép phía nguồn sáng
    if (la > 0.02) { c.globalAlpha = la; paint(c, curve([[ld * 52, cy - 50], [ld * 30, cy - 30], [ld * 24, cy + 6], [ld * 30, cy + 40], [ld * 52, cy + 50]], true, 5), '#ffab8c'); c.globalAlpha = 1; }
    // điểm bóng loáng nhỏ trên đỉnh
    c.globalAlpha = 0.35; paint(c, curve(oval(-ld * 14, cy - ry * 0.62, 10, 5, 8), true, 3), '#e8dcff'); c.globalAlpha = 1;
  });
  inkLine(c, body, 4.6, INK, 1, false);
  // tay: hai mẩu nhỏ; khi che lửa thì giơ ra phía lửa
  const ad = o.armDir || look || 1;
  if (kn) { [0, 1].forEach((i) => blob(c, [[ad * 26, cy + 4 + i * 14], [ad * 58, cy - 8 + i * 12], [ad * 66, cy + 2 + i * 12], [ad * 56, cy + 12 + i * 12], [ad * 24, cy + 18 + i * 12]], '#9a78d0', 3, INK, i + 4, 5)); }
  else { const sw = o.step ? Math.sin(st) * 6 : 0; [-1, 1].forEach((d, i) => blob(c, oval(d * (rx - 4), cy + 16 + (i ? sw : -sw), 8, 12, 10), d === ld ? '#a98bdb' : '#7f62b8', 2.8, INK, i + 2)); }
  // khăn len đỏ rượu + đuôi khăn bay theo gió
  const ny = cy - 8, wv = Math.sin(now * 5 + 1) * (3 + wind * 6), tail = -12 - wind * 26;
  const scarf = curve([[-rx + 2, ny - 6], [-14, ny + 2], [14, ny + 2], [rx - 2, ny - 6], [rx - 2, ny + 8], [14, ny + 16], [-14, ny + 16], [-rx + 2, ny + 8]], true, 5);
  paint(c, scarf, '#8f3150'); within(c, scarf, () => paint(c, [[-ld * 60, ny - 20], [-ld * 4, ny - 20], [-ld * 10, ny + 30], [-ld * 60, ny + 30]], '#621f37'));
  inkLine(c, scarf, 3, INK, 3, false);
  const td = wind > 0.05 ? -1 : -ld;
  blob(c, [[td * 10, ny + 10], [td * 24 + wv * 0.3, ny + 24], [td * (30 - tail * 0.2) + wv, ny + 40 + wind * -10], [td * (20 - tail * 0.2) + wv, ny + 44 + wind * -8], [td * 14, ny + 28], [td * 2, ny + 14]], '#8f3150', 2.8, INK, 5, 5);
  // mặt
  const fx = look * 13, fy = cy - 16;
  const blink = (now % 4.7) < 0.13;
  if (o.bieu && typeof bieuMat === 'function') bieuMat(c, fx, fy, o, 'em', blink);
  else {
  if (o.closed || blink) [-1, 1].forEach((d) => inkLine(c, curve([[fx + d * 11 - 5, fy - 1], [fx + d * 11, fy + 3], [fx + d * 11 + 5, fy - 1]], false, 5), 2.6));
  else [-1, 1].forEach((d) => {
    paint(c, curve(oval(fx + d * 11, fy, 4.2, 5.6, 10), true, 3), '#1d1530');
    c.fillStyle = '#fff'; c.beginPath(); c.arc(fx + d * 11 + 1.4, fy - 2, 1.5, 0, 6.283); c.fill();
    inkLine(c, [[fx + d * 14, fy - 4], [fx + d * 18.5, fy - 7.5]], 1.8);   // mi cong ra ngoài
  });
  c.globalAlpha = 0.75; [-1, 1].forEach((d) => paint(c, curve(oval(fx + d * 18, fy + 9, 6.5, 3.6, 10), true, 3), '#ff8fa3')); c.globalAlpha = 1;
  inkLine(c, curve([[fx - 3.5, fy + 10], [fx, fy + 12.5], [fx + 3.5, fy + 10]], false, 4), 2);
  }
  // nơ hồng hơi lệch
  const bx = -12 + look * 4, by = cy - ry + 6;
  blob(c, [[bx, by], [bx - 17, by - 12], [bx - 21, by + 1], [bx - 15, by + 10]], '#ff8fc0', 2.6, INK, 1, 5);
  blob(c, [[bx, by], [bx + 17, by - 13], [bx + 22, by], [bx + 15, by + 10]], '#ff8fc0', 2.6, INK, 2, 5);
  blob(c, oval(bx, by, 5, 4.4, 8), '#e2609c', 2, INK, 3, 3);
  c.restore();
}

// ================= Bé hồng (anh) =================
function drawAnh(c, x, y, s = 1, o = {}) {
  const now = performance.now() / 1000, look = o.look || 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.globalAlpha = 0.45; paint(c, curve(oval(0, 1, 38, 7, 12), true, 4), '#0b0818'); c.globalAlpha = 1;
  const ry = 60, rx = 41, cy = -ry - 4;
  const body = curve(oval(0, cy, rx, ry * (1 + Math.sin(now * 1.6) * 0.012), 18, 0.015), true, 6);
  rim(c, body, 8); paint(c, body, '#ff9fb8');
  within(c, body, () => paint(c, curve([[-60, cy - 80], [-8, cy - 74], [-26, cy], [-14, cy + 66], [-60, cy + 66]], true, 5), '#de6f8f'));
  inkLine(c, body, 4.6, INK, 6, false);
  inkLine(c, curve([[2, cy - ry + 2], [6, cy - ry - 14], [18, cy - ry - 10]], false, 5), 4);
  const fx = look * 13, fy = cy - 18;
  if (o.bieu && typeof bieuMat === 'function') bieuMat(c, fx, fy, o, 'anh', (now % 5.3) < 0.12);
  else {
  [-1, 1].forEach((d) => { paint(c, curve(oval(fx + d * 12, fy, 4.2, 5.6, 10), true, 3), '#1d1530'); inkLine(c, [[fx + d * 12 - 6, fy - 11], [fx + d * 12 + 5, fy - 12]], 3); });
  inkLine(c, curve([[fx - 4, fy + 11], [fx, fy + 13.5], [fx + 4, fy + 11]], false, 4), 2);
  }
  c.restore();
}

// ================= Đèn lồng sắt =================
function drawLantern(c, x, y, s = 1, col = '255,196,110', flick = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (flick > 0.05) halo(c, 0, -4, 60, col, 0.55 * flick);
  inkLine(c, curve([[-6, -20], [0, -29], [6, -20]], false, 5), 2.6);
  const glassP = curve([[-10, -16], [10, -16], [11, 10], [-11, 10]], true, 2);
  c.globalAlpha = Math.max(0.25, flick); paint(c, glassP, `rgb(${col})`); c.globalAlpha = 1;
  paint(c, curve(oval(0, -2, 3.2, 6 + flick * 1.5, 8), true, 3), `rgba(255,250,236,${0.9 * flick + 0.1})`);
  inkLine(c, glassP, 2.8, INK, 2, false);
  inkLine(c, [[0, -16], [0, 10]], 2);
  blob(c, [[-13, -16], [13, -16], [9, -22], [-9, -22]], '#2a2233', 2.4, INK, 1, 2);
  blob(c, [[-13, 10], [13, 10], [13, 15], [-13, 15]], '#2a2233', 2.4, INK, 2, 2);
  c.restore();
}
