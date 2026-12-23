'use strict';
// PHÉP — đồ nghề chung cho Trang thứ chín (chỉ các cảnh mới dùng; cảnh cũ không đụng tới).
// Ánh sáng mềm thật (gradient, không mảng loang), sương trôi nhiều lớp, bụi phép lấp lánh, nến bay,
// tường đá có vân, khung gỗ kiểu nhà cổ, cửa kính chì ô trám, lâu đài xa, cú đưa thư bay qua trăng.

// nét viền khung kín: chia nhỏ cạnh dài để nét bút bám góc, không cắt chéo
function dayNet(pts, step = 10) { const o = []; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); for (let k = 0; k < n; k++) o.push([lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]); } o.push(pts[pts.length - 1]); return o; }
function inkKin(c, pts, size, col = INK, ph = 0) { inkLine(c, dayNet([...pts, pts[0]]), size, col, ph, false); }
function inkMo(c, pts, size, col = INK, ph = 0) { inkLine(c, dayNet(pts), size, col, ph, false); }
// ánh sáng mềm: tâm sáng, toả dần, không viền. Tấm mẫu tính từng điểm (không dùng gradient: phóng to sẽ lộ ô lưới li ti)
const SANG = {};
function sang(c, x, y, r, rgb, a, ry = 1) {
  if (a <= 0.01 || r <= 1) return;
  let img = SANG[rgb];
  if (!img) { const n = 128, [cv, x2] = layer(n, n), I = x2.createImageData(n, n), D = I.data, [R0, G0, B0] = rgb.split(',').map(Number);
    for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k += 4) { const d = Math.min(1, Math.hypot(i - 63.5, j - 63.5) / 63.5); D[k] = R0; D[k + 1] = G0; D[k + 2] = B0; D[k + 3] = Math.round(255 * (1 - d) * (1 - d) / (1 + 1.15 * d)); } x2.putImageData(I, 0, 0); img = SANG[rgb] = cv; }
  const o = c.globalCompositeOperation, ga = c.globalAlpha; c.globalCompositeOperation = 'lighter'; for (let k = Math.min(a, 6) * 0.5; k > 0.004; k -= 1) { c.globalAlpha = ga * Math.min(1, k); c.drawImage(img, x - r, y - r * ry, r * 2, r * 2 * ry); }
  c.globalCompositeOperation = o; c.globalAlpha = ga;
}
// một tia lấp lánh bốn cánh
function lap(c, x, y, r, a, rgb = '255,236,190') {
  if (a <= 0.02) return;
  sang(c, x, y, r * 3, rgb, a * 0.7);
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.fillStyle = `rgb(${rgb})`;
  c.beginPath(); c.moveTo(x, y - r * 2.2); c.quadraticCurveTo(x, y, x + r * 2.2, y); c.quadraticCurveTo(x, y, x, y + r * 2.2); c.quadraticCurveTo(x, y, x - r * 2.2, y); c.quadraticCurveTo(x, y, x, y - r * 2.2); c.fill();
  c.restore();
}
const _h = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
// bụi phép: hạt vàng trôi lên chậm, lượn, chớp tắt; thỉnh thoảng một hạt loé thành sao
function bui(c, now, n, bx, by, bw, bh, rgb = '255,220,150', a = 1, k0 = 0) {
  for (let i = 0; i < n; i++) {
    const s1 = _h(i + k0, 1), s2 = _h(i + k0, 2), s3 = _h(i + k0, 3), s4 = _h(i + k0, 4);
    const v = 0.000012 + s2 * 0.00002, u = (s3 + now * v) % 1;
    const x = bx + s1 * bw + Math.sin(now * 0.0004 * (0.6 + s4) + i) * 26, y = by + bh - u * bh;
    const tw = 0.5 + 0.5 * Math.sin(now * 0.002 * (0.7 + s4 * 1.4) + i * 5.3), fade = Math.sin(u * Math.PI);
    const al = a * fade * (0.25 + tw * 0.75);
    if (tw > 0.93 && s2 > 0.5) lap(c, x, y, 2.2 + s1 * 2, al, rgb);
    else { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = al * 0.9; c.fillStyle = `rgb(${rgb})`; c.beginPath(); c.arc(x, y, 1.2 + s1 * 1.6, 0, 6.283); c.fill(); c.restore(); sang(c, x, y, 10 + s1 * 8, rgb, al * 0.5); }
  }
}
// sương: tấm sương vẽ sẵn (nối liền hai mép), trôi ngang
const SUONG = {};
function suong(c, key, y, h, speed, a, now, rgb = '170,180,220') {
  if (!SUONG[key]) {
    const w = 1600, hh = 300, [cv, x] = layer(w, hh); seed = key.length * 31 + 7;
    for (let i = 0; i < 46; i++) { const px = rnd() * w, py = hh * 0.35 + rnd() * hh * 0.4, r = 70 + rnd() * 150;
      for (const dx of [-w, 0, w]) { const gr = x.createRadialGradient(px + dx, py, 0, px + dx, py, r); gr.addColorStop(0, `rgba(${rgb},.22)`); gr.addColorStop(0.6, `rgba(${rgb},.08)`); gr.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = gr; x.fillRect(px + dx - r, py - r, r * 2, r * 2); } }
    SUONG[key] = cv;
  }
  const img = SUONG[key], w = 1600, o = -(((now * speed) % w) + w) % w;
  c.save(); c.globalAlpha = a; c.drawImage(img, o, y, w, h); c.drawImage(img, o + w, y, w, h); c.restore();
}
// cột ánh trăng xiên
function tiaTrang(c, x, y, len, wd, rot, a, now, rgb = '200,215,255') {
  c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(rot);
  const br = 0.75 + 0.25 * Math.sin(now * 0.0005 + x);
  const gr = c.createLinearGradient(-wd, 0, wd, 0); gr.addColorStop(0, `rgba(${rgb},0)`); gr.addColorStop(0.5, `rgba(${rgb},${a * br})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = gr; c.beginPath(); c.moveTo(-wd * 0.4, 0); c.lineTo(wd * 0.4, 0); c.lineTo(wd, len); c.lineTo(-wd, len); c.fill();
  c.restore();
}
// nến bay: thân sáp ngà, giọt chảy, ngọn lửa lay
function nenBay(c, x, y, s, now, i = 0, a = 1) {
  const bob = Math.sin(now * 0.0011 + i * 1.9) * 7, fl = 0.8 + 0.2 * Math.sin(now * 0.017 + i * 3) + 0.1 * Math.sin(now * 0.041 + i);
  c.save(); c.globalAlpha = a; c.translate(x, y + bob); c.scale(s, s);
  sang(c, 0, -34, 90, '255,190,110', 0.55 * fl);
  const th = [[-6, 0], [-6, -30], [6, -30], [6, 0]];
  const gr = c.createLinearGradient(-6, 0, 6, 0); gr.addColorStop(0, '#cfc2a8'); gr.addColorStop(0.45, '#f4ead6'); gr.addColorStop(1, '#a8987e'); c.fillStyle = gr; c.fill(poly(th));
  paint(c, curve([[-6, -30], [-6, -22], [-4, -18], [-3, -24], [0, -28], [2, -20], [4, -26], [6, -30]], true, 3), '#fff6e4');
  inkLine(c, [[-6, 0], [-6, -30], [6, -30], [6, 0]], 1.6, 'rgba(18,14,29,.75)', i, false);
  inkLine(c, [[0, -30], [0, -34]], 1.4, '#2a2020');
  const fh = 14 * fl; const f = new Path2D(); f.moveTo(0, -48 - fh * 0.3); f.bezierCurveTo(5, -40, 5, -34, 0, -32); f.bezierCurveTo(-5, -34, -5, -40, 0, -48 - fh * 0.3);
  const gf = c.createLinearGradient(0, -50, 0, -32); gf.addColorStop(0, 'rgba(255,240,200,.9)'); gf.addColorStop(0.6, '#ffc86a'); gf.addColorStop(1, '#ff8a3a');
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = gf; c.fill(f); c.restore();
  c.restore();
}
// tường đá: hàng đá so le, mỗi viên một sắc, mạch vữa tối, mép trên bắt sáng
function tuongDa(c, pts, base, sd, o = {}) {
  const bw = o.bw || 46, bh = o.bh || 22;
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  within(c, pts, () => {
    c.fillStyle = o.vua || '#1c1824'; c.fillRect(x0 - 4, y0 - 4, x1 - x0 + 8, y1 - y0 + 8);
    seed = sd; let r = 0;
    for (let y = y0; y < y1 + bh; y += bh, r++) for (let x = x0 - (r % 2) * bw / 2 - bw; x < x1 + bw; x += bw) {
      const v = rnd(), w2 = bw - 3 - v * 4, h2 = bh - 3;
      c.fillStyle = shade(base, (v - 0.5) * 0.22); c.beginPath(); c.roundRect ? c.roundRect(x + 1.5, y + 1.5, w2, h2, 4) : c.rect(x + 1.5, y + 1.5, w2, h2); c.fill();
      c.fillStyle = 'rgba(255,240,220,.07)'; c.fillRect(x + 3, y + 2, w2 - 4, 2.5);
    }
    const gr = c.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, 'rgba(8,8,24,.35)'); gr.addColorStop(0.5, 'rgba(8,8,24,0)'); gr.addColorStop(1, 'rgba(8,8,24,.45)'); c.fillStyle = gr; c.fillRect(x0, y0, x1 - x0, y1 - y0);
  });
}
// đổi sáng tối một màu hex (k âm: tối, dương: sáng)
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g2 = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.round(clamp(k < 0 ? v * (1 + k) : v + (255 - v) * k, 0, 255));
  return `rgb(${f(r)},${f(g2)},${f(b)})`;
}
// tường vữa: nền vữa có vết loang, tối dần về đáy
function tuongVua(c, pts, base, sd) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  within(c, pts, () => {
    const gr = c.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, shade(base, -0.25)); gr.addColorStop(0.5, base); gr.addColorStop(1, shade(base, -0.35)); c.fillStyle = gr; c.fillRect(x0 - 4, y0 - 4, x1 - x0 + 8, y1 - y0 + 8);
    seed = sd; for (let i = 0; i < 18; i++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), r = 12 + rnd() * 40; c.globalAlpha = 0.08 + rnd() * 0.08; paint(c, curve(oval(x, y, r, r * 0.6, 10, 0.25, i), true, 4), rnd() > 0.5 ? '#000' : '#fff'); }
    c.globalAlpha = 1;
  });
}
// thanh gỗ có vân
function goThanh(c, a, b, w, col = '#2e2024') {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * w / 2, ny = dx / L * w / 2;
  const p = [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]];
  paint(c, p, col); within(c, p, () => { inkLine(c, [[a[0] + nx * 0.3, a[1] + ny * 0.3], [b[0] + nx * 0.3, b[1] + ny * 0.3]], 1, 'rgba(255,220,180,.10)', a[0]); inkLine(c, [[a[0] - nx * 0.5, a[1] - ny * 0.5], [b[0] - nx * 0.5, b[1] - ny * 0.5]], 1, 'rgba(0,0,0,.35)', b[0]); });
  inkKin(c, p, 1.6, INK, a[0] + b[1], false);
}
// cửa kính chì: ánh vàng ấm, ô trám chì, vài ô sáng hơn, khung gỗ
function kinhChi(c, pts, sd, o = {}) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, dark = o.toi || 0;
  within(c, pts, () => {
    if (!o.chiKhung) {
    const gr = c.createRadialGradient(cx, cy + (y1 - y0) * 0.2, 4, cx, cy, Math.max(x1 - x0, y1 - y0) * 0.75);
    gr.addColorStop(0, dark ? '#4a3a40' : '#ffe2a0'); gr.addColorStop(0.55, dark ? '#2a2232' : '#f0b066'); gr.addColorStop(1, dark ? '#16121e' : '#a8603a'); c.fillStyle = gr; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    if (o.ben) o.ben(); }
    if (o.chiNen) return;
    const st = o.o || 14; seed = sd;
    for (let y = y0 - st; y < y1 + st; y += st) for (let x = x0 - st; x < x1 + st; x += st) { const v = rnd(); if (v > 0.8) { c.fillStyle = dark ? 'rgba(120,110,150,.08)' : 'rgba(255,250,220,.16)'; c.beginPath(); c.moveTo(x, y - st / 2); c.lineTo(x + st / 2, y); c.lineTo(x, y + st / 2); c.lineTo(x - st / 2, y); c.fill(); } }
    c.strokeStyle = 'rgba(30,20,24,.55)'; c.lineWidth = 1.2; c.beginPath();
    for (let k = -(y1 - y0); k < x1 - x0 + (y1 - y0); k += st) { c.moveTo(x0 + k, y0); c.lineTo(x0 + k + (y1 - y0), y1); c.moveTo(x0 + k, y1); c.lineTo(x0 + k + (y1 - y0), y0); }
    c.stroke();
  });
  inkKin(c, pts, o.vien || 4, '#2e2024', sd, false); inkKin(c, pts, 1.6, INK, sd + 1, false);
}
// cú đưa thư bay ngang qua trăng (bóng đen, vỗ cánh)
function cuBay(c, x, y, s, now, a = 1) {
  const f = Math.sin(now * 0.016), w = 26 + f * 18;
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.fillStyle = '#0c0a18';
  c.beginPath(); c.ellipse(0, 0, 10, 7, 0, 0, 6.283); c.fill(); c.beginPath(); c.arc(9, -4, 5.5, 0, 6.283); c.fill();
  c.beginPath(); c.moveTo(-4, -2); c.quadraticCurveTo(-14, -w * 0.8, -34, -w * 0.4 - 4); c.quadraticCurveTo(-20, -4, -4, 3); c.fill();
  c.beginPath(); c.moveTo(2, -2); c.quadraticCurveTo(10, -w * 0.9, 28, -w * 0.5 - 6); c.quadraticCurveTo(16, -4, 4, 3); c.fill();
  c.fillStyle = '#efe4c8'; c.fillRect(-2, 6, 10, 6); // phong thư dưới chân
  c.restore();
}
// lâu đài xa trên vách núi: nhiều tháp mái nón, cửa sổ sáng li ti, cầu nối, ánh sương dưới chân
function lauDai(c, x, y, s, sd = 3, col = '#11122a') {
  c.save(); c.translate(x, y); c.scale(s, s); seed = sd;
  const vach = curve([[-420, 260], [-300, 120], [-220, 90], [-120, 60], [0, 40], [140, 50], [240, 80], [330, 140], [430, 260]], true, 6); paint(c, vach, shade(col, 0.06));
  const T = [[-220, 40, 36, 120], [-150, -10, 44, 170], [-80, 20, 70, 120], [-20, -60, 40, 220], [40, 10, 90, 140], [120, -30, 46, 190], [190, 20, 40, 120], [250, 50, 32, 80], [-270, 70, 30, 70], [70, -100, 26, 120]];
  T.forEach(([tx, ty, w, h], i) => {
    paint(c, [[tx - w / 2, ty + h], [tx - w / 2, ty], [tx + w / 2, ty], [tx + w / 2, ty + h]], col);
    paint(c, [[tx - w / 2 - 6, ty + 2], [tx, ty - w * 1.6 - (i % 3) * 10], [tx + w / 2 + 6, ty + 2]], col);
    inkLine(c, [[tx, ty - w * 1.6 - (i % 3) * 10], [tx, ty - w * 1.6 - (i % 3) * 10 - 14]], 1.6, col);
    for (let k = 0; k < 5; k++) if (rnd() > 0.45) { const wx = tx - w / 2 + 6 + rnd() * (w - 12), wy = ty + 14 + k * 24; if (wy > ty + h - 8) continue; c.fillStyle = rnd() > 0.3 ? '#f6c878' : '#ffe2a8'; c.fillRect(wx, wy, 4, 7); }
  });
  paint(c, [[-80, 120], [40, 120], [40, 130], [-80, 130]], col);
  c.restore();
}
// cây đèn đường kiểu cổ: trụ gang, tay cong xoắn, lồng kính, lửa trong
function denCo(c, x, y, h, now, on = 1, i = 0) {
  inkLine(c, [[x, y], [x, y - h]], 7, '#1a1622', i); inkLine(c, [[x - 10, y], [x + 10, y]], 6, '#1a1622', i + 1);
  inkLine(c, curve([[x, y - h + 30], [x + 20, y - h + 10], [x + 6, y - h - 2], [x - 4, y - h + 10]], false, 5), 2.4, '#1a1622');
  const l = [[x - 15, y - h - 6], [x + 15, y - h - 6], [x + 11, y - h - 46], [x - 11, y - h - 46]];
  const gr = c.createLinearGradient(0, y - h - 46, 0, y - h - 6); gr.addColorStop(0, on ? '#ffe7b0' : '#2a2632'); gr.addColorStop(1, on ? '#f0a85a' : '#1c1826'); c.fillStyle = gr; c.fill(poly(l));
  inkKin(c, l, 2.4, '#1a1622', i, false); inkLine(c, [[x, y - h - 6], [x, y - h - 46]], 1.4, '#1a1622');
  paint(c, [[x - 19, y - h - 44], [x + 19, y - h - 44], [x, y - h - 64]], '#1a1622'); paint(c, curve([[x - 18, y - h - 46], [x, y - h - 62], [x + 18, y - h - 46], [x, y - h - 50]], true, 3), '#e6ebf6');
  if (on > 0.05) { const fl = 0.85 + 0.15 * Math.sin(now * 0.013 + i * 2); sang(c, x, y - h - 26, 220, '255,196,120', 0.75 * on * fl); sang(c, x, y + 6, 160, '255,196,120', 0.35 * on * fl, 0.25); }
}

// ---------- BIỂU CẢM ----------
// bieuMat: vẽ mắt, mày, miệng theo o.bieu: 'so' sợ · 'ngac' giật mình · 'cuoi' cười tít · 'gan' quyết tâm · 'buon' buồn · 'lo' lo lắng
// ai: 'em' (mi cong, má hồng) · 'anh' (mày đậm) · 'ong' (ông già Noel: mày bạc, miệng do drawOng lo). o.nhin: hướng con ngươi -1..1
const MAT = { em: { dx: 11, mx: 2, my: 10 }, anh: { dx: 12, mx: 2, my: 11 }, ong: { dx: 13, mx: 0, my: 0 } };
function bieuMat(c, fx, fy, o, ai, chop) {
  const b = o.bieu, M = MAT[ai], d0 = M.dx, nh = (o.nhin ?? o.look ?? 0) * 1.6, nowS = performance.now() / 1000;
  const mayCol = ai === 'ong' ? '#f4f4f6' : INK, mayW = ai === 'anh' ? 3.2 : ai === 'ong' ? 4 : 1.9;
  const may = (d, inY, outY, inX = 4, outX = 15) => inkLine(c, [[fx + d * inX, fy + inY], [fx + d * outX, fy + outY]], mayW, mayCol);
  [-1, 1].forEach((d) => {
    const ex = fx + d * d0;
    if (b === 'cuoi') inkLine(c, curve([[ex - 5.5, fy + 1], [ex, fy - 4.5], [ex + 5.5, fy + 1]], false, 5), 2.8);
    else if (chop && b !== 'so' && b !== 'ngac') inkLine(c, curve([[ex - 5, fy - 1], [ex, fy + 3], [ex + 5, fy - 1]], false, 5), 2.6);
    else if (b === 'so' || b === 'ngac') { // mắt mở to: lòng trắng + con ngươi nhỏ, run nhẹ
      const rx = b === 'ngac' ? 5.6 : 5.2, ry = b === 'ngac' ? 7.4 : 6.6, tr = b === 'so' ? Math.sin(nowS * 40 + d) * 0.6 : 0;
      paint(c, curve(oval(ex, fy, rx, ry, 12), true, 3), '#fbf8ff'); inkLine(c, curve(oval(ex, fy, rx, ry, 12), true, 3), 1.8, INK, d, false);
      paint(c, curve(oval(ex + nh + tr, fy + 0.5, b === 'ngac' ? 2.6 : 2, b === 'ngac' ? 3 : 2.4, 8), true, 2), '#1d1530');
    } else { // mắt thường (có thể hơi cụp khi buồn / lo)
      paint(c, curve(oval(ex + nh * 0.6, fy, 4.2, b === 'buon' ? 4.2 : 5.6, 10), true, 3), '#1d1530');
      c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + nh * 0.6 + 1.4, fy - 2, 1.4, 0, 6.283); c.fill();
      if (b === 'buon') inkLine(c, [[ex - 5, fy - 3], [ex + 5, fy - 3]], 2.2, ai === 'em' ? '#9a78d0' : ai === 'anh' ? '#ff9fb8' : '#f3c9a8');
    }
    if (ai === 'em' && b !== 'cuoi') inkLine(c, [[ex + d * 3.5, fy - 5], [ex + d * 7.5, fy - 8.5]], 1.6); // mi
    // lông mày: sợ / buồn / lo → đầu trong nhướng lên; quyết tâm → đầu trong hạ xuống; giật mình → nhướng cao
    const yb = ai === 'ong' ? -11 : -10;
    if (b === 'so' || b === 'buon' || b === 'lo') may(d, yb - 4, yb + 1);
    else if (b === 'gan') may(d, yb + 3, yb - 3);
    else if (b === 'ngac') may(d, yb - 6, yb - 5);
    else if (b === 'cuoi' && ai !== 'em') may(d, yb - 2, yb - 3);
  });
  if (ai === 'em') { c.globalAlpha = b === 'so' ? 0.4 : 0.75; [-1, 1].forEach((d) => paint(c, curve(oval(fx + d * 18, fy + 9, 6.5, 3.6, 10), true, 3), '#ff8fa3')); c.globalAlpha = 1; }
  if (ai === 'ong') return;
  const my = fy + M.my;
  if (b === 'cuoi') { const m = curve([[fx - 6, my - 1], [fx + 6, my - 1], [fx + 4, my + 5], [fx, my + 6.5], [fx - 4, my + 5]], true, 4); paint(c, m, '#6a2430'); inkLine(c, m, 1.6, INK, 2, false); }
  else if (b === 'ngac') { paint(c, curve(oval(fx, my + 2, 3.6, 4.6, 10), true, 3), '#6a2430'); inkLine(c, curve(oval(fx, my + 2, 3.6, 4.6, 10), true, 3), 1.6, INK, 3, false); }
  else if (b === 'so') inkLine(c, Array.from({ length: 7 }, (_, i) => [fx - 6 + i * 2, my + 2 + (i % 2 ? -1.4 : 1.4) + Math.sin(nowS * 30) * 0.4]), 1.7, INK, 4, false);
  else if (b === 'gan') inkLine(c, [[fx - 4.5, my + 1.5], [fx + 4.5, my + 0.5]], 2.2);
  else if (b === 'buon' || b === 'lo') inkLine(c, curve([[fx - 4, my + 3], [fx, my + 0.5], [fx + 4, my + 3]], false, 4), 2);
  else inkLine(c, curve([[fx - 3.5, my], [fx, my + 2.5], [fx + 3.5, my]], false, 4), 2);
  // giọt mồ hôi khi sợ / lo
  if (b === 'so' || b === 'lo') { const sx = fx + 24, sy = fy - 14 + ((nowS * 14) % 10); const g = [[sx, sy - 7], [sx + 4, sy + 1], [sx, sy + 4], [sx - 4, sy + 1]]; paint(c, curve(g, true, 4), 'rgba(200,230,255,.9)'); inkLine(c, curve(g, true, 4), 1.2, INK, 5, false); }
}
// cu: diễn xuất thân người quanh điểm chân (x, y): nhảy, nén-giãn, nghiêng, run; ve(c) vẽ nhân vật tại (0, 0)
// o: { nhay: độ cao px, nen: -1..1 (âm: bẹp, dương: vươn), nghieng: rad, run: biên độ px, giat: thời điểm giật mình (ms) }
function cu(c, x, y, o, ve) {
  const now = performance.now(); let nh = o.nhay || 0, nen = o.nen || 0, ng = o.nghieng || 0;
  if (o.giat) { const u = (now - o.giat) / 520; if (u >= 0 && u < 1) { nh += Math.sin(u * Math.PI) * 34; nen += u < 0.15 ? -0.25 : Math.sin(u * Math.PI) * 0.18 * (1 - u); } }
  const rx = o.run ? Math.sin(now * 0.09) * o.run + Math.sin(now * 0.13) * o.run * 0.4 : 0;
  c.save(); c.translate(x + rx, y); c.rotate(ng); c.scale(1 - nen * 0.5, 1 + nen); c.translate(0, -nh); ve(c); c.restore();
  // vạch giật mình quanh đầu (nét tay, ngắn)
  if (o.giat) { const u = (now - o.giat) / 600; if (u >= 0 && u < 1) { c.globalAlpha = 1 - u; for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + (k - 1) * 0.55, r1 = (o.cao || 110) * 0.5 + 6 + u * 10; const cx = x, cy = y - (o.cao || 110) - nh * 0 + 20; inkLine(c, [[cx + Math.cos(a) * r1, cy + Math.sin(a) * r1], [cx + Math.cos(a) * (r1 + 16), cy + Math.sin(a) * (r1 + 16)]], 2.4, '#f4ead8', k); } c.globalAlpha = 1; } }
}
