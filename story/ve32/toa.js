// Toa tàu nhìn ra cửa sổ. Nét gốc là bức toa 1 đã được duyệt; thêm màu riêng cho từng toa và lớp bụi một năm.
(() => {
const { NET, W, H, R, mk, rr, lg, rg } = BUT, K = { x: 236, y: 62, w: 528, h: 268, r: 26 }, Y0 = -40, CAO = 540;
const MAU = { anh: { t: ['#40544d', '#33453f', '#22302c'], r: ['#5e2a30', '#93484c', '#a8575a'] }, em: { t: ['#4b4768', '#3b3855', '#25233a'], r: ['#43346a', '#7259a6', '#8c74bd'] } };
// ---------- trong toa (vẽ một lần) ----------
function trongToa(S, ben) {
  const c = mk(W * S, CAO * S), g = c.getContext('2d'); g.scale(S, S); g.translate(0, -Y0); g.lineJoin = g.lineCap = 'round';
  const q = R(ben === 'em' ? 77 : 41), M = MAU[ben];
  g.fillStyle = lg(g, 0, 0, 0, H, ...M.t); g.fillRect(0, Y0, W, CAO);
  // ván tường
  for (let x = -10; x < W; x += 47) { g.strokeStyle = 'rgba(14,22,20,.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, Y0); g.lineTo(x + (q() - .5) * 2, H + 40); g.stroke();
    g.strokeStyle = 'rgba(150,180,160,.10)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x + 2.4, Y0); g.lineTo(x + 2.4, H + 40); g.stroke();
    for (let i = 0; i < 5; i++) { const y = q() * H, l = 20 + q() * 60; g.strokeStyle = `rgba(12,20,18,${.08 + q() * .10})`; g.lineWidth = .8; g.beginPath(); const xx = x + 8 + q() * 32; g.moveTo(xx, y); g.quadraticCurveTo(xx + (q() - .5) * 4, y + l / 2, xx + (q() - .5) * 3, y + l); g.stroke(); } }
  // nẹp gỗ ngang trên và dưới
  const nep = (y, h) => { g.fillStyle = lg(g, 0, y, 0, y + h, '#8a5f3f', '#6b452d', '#3e271a'); g.fillRect(0, y, W, h); g.strokeStyle = NET; g.lineWidth = 2; g.strokeRect(-4, y, W + 8, h); g.fillStyle = 'rgba(255,220,160,.16)'; g.fillRect(0, y + 2, W, 2);
    for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(30,16,10,${.12 + q() * .16})`; g.lineWidth = .9; const x = q() * W; g.beginPath(); g.moveTo(x, y + 4 + q() * (h - 8)); g.bezierCurveTo(x + 40, y + q() * h, x + 80, y + q() * h, x + 90 + q() * 60, y + 4 + q() * (h - 8)); g.stroke(); } };
  nep(362, 17);
  // khung cửa sổ: gỗ ngoài, đồng trong, để trống ô kính
  const kh = (m, f, l) => { rr(g, K.x - m, K.y - m, K.w + 2 * m, K.h + 2 * m, K.r + m * .8); g.fillStyle = f; g.fill(); g.strokeStyle = NET; g.lineWidth = l; g.stroke(); };
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 22 * S; g.shadowOffsetY = 7 * S; kh(30, '#5c3a26', 1); g.restore();
  kh(30, lg(g, 0, K.y - 30, 0, K.y + K.h + 30, '#94663f', '#70472d', '#482c1c'), 3);
  for (let i = 0; i < 60; i++) { const t = q() * 6.283, a = K.w / 2 + 17 + (q() - .5) * 18, b = K.h / 2 + 17 + (q() - .5) * 18, x = K.x + K.w / 2, y = K.y + K.h / 2; g.strokeStyle = `rgba(36,18,10,${.10 + q() * .15})`; g.lineWidth = 1; g.beginPath(); if (q() < .6) { const s = q() < .5 ? -1 : 1, xx = K.x + q() * K.w; g.moveTo(xx, y + s * b); g.lineTo(xx + 30 + q() * 60, y + s * b + (q() - .5) * 3); } else { const s = q() < .5 ? -1 : 1, yy = K.y + q() * K.h * .8; g.moveTo(x + s * a, yy); g.lineTo(x + s * a + (q() - .5) * 3, yy + 20 + q() * 40); } g.stroke(); }
  kh(9, lg(g, K.x, K.y, K.x + K.w, K.y + K.h, '#e2bd72', '#a97b36', '#d3a758', '#7c5725'), 2);
  [[118, -19], [K.w - 118, -19], [60, K.h + 19], [K.w - 60, K.h + 19]].forEach(([a, b]) => { const x = K.x + a, y = K.y + b; g.fillStyle = rg(g, x - 1.5, y - 1.5, 7, '#f1d391', '#8f672c'); g.beginPath(); g.arc(x, y, 5.2, 0, 7); g.fill(); g.strokeStyle = NET; g.lineWidth = 1.5; g.stroke(); g.beginPath(); g.moveTo(x - 3, y - 2); g.lineTo(x + 3, y + 2); g.stroke(); });
  g.globalCompositeOperation = 'destination-out'; rr(g, K.x, K.y, K.w, K.h, K.r); g.fill(); g.globalCompositeOperation = 'source-over';
  // giá hành lý: hai ống đồng, lưới
  g.fillStyle = 'rgba(8,14,12,.38)'; g.fillRect(0, 26, W, 16);
  g.strokeStyle = 'rgba(214,190,140,.30)'; g.lineWidth = 1.1; for (let x = -20; x < W + 20; x += 15) { g.beginPath(); g.moveTo(x, -2); g.lineTo(x + 17, 21); g.moveTo(x + 17, -2); g.lineTo(x, 21); g.stroke(); }
  const ong = (y, h) => { g.fillStyle = lg(g, 0, y, 0, y + h, '#7c5725', '#e8c77e', '#a97b36', '#5c3d18'); g.fillRect(0, y, W, h); g.strokeStyle = NET; g.lineWidth = 1.8; g.strokeRect(-5, y, W + 10, h); }; ong(20, 9);
  [36, 500, 964].forEach((x) => { g.fillStyle = lg(g, x - 7, 0, x + 7, 0, '#8f672c', '#e8c77e', '#6b4a1e'); g.beginPath(); g.moveTo(x - 6, -5); g.lineTo(x + 6, -5); g.lineTo(x + 7, 34); g.quadraticCurveTo(x, 41, x - 7, 34); g.closePath(); g.fill(); g.strokeStyle = NET; g.lineWidth = 1.8; g.stroke(); });
  // mặt bàn nhỏ dưới cửa sổ
  const bT = 306, bD = 270;
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 14 * S; g.shadowOffsetY = 8 * S; g.fillStyle = '#5a3823'; g.beginPath(); g.moveTo(bT, 392); g.lineTo(W - bT, 392); g.lineTo(W - bD, 436); g.lineTo(bD, 436); g.closePath(); g.fill(); g.restore();
  g.fillStyle = lg(g, 0, 392, 0, 436, '#7d5233', '#a26c42'); g.beginPath(); g.moveTo(bT, 392); g.lineTo(W - bT, 392); g.lineTo(W - bD, 436); g.lineTo(bD, 436); g.closePath(); g.fill(); g.strokeStyle = NET; g.lineWidth = 2.6; g.stroke();
  g.fillStyle = lg(g, 0, 436, 0, 450, '#6f4529', '#3b2215'); g.beginPath(); g.moveTo(bD, 436); g.lineTo(W - bD, 436); g.lineTo(W - bD - 2, 449); g.lineTo(bD + 2, 449); g.closePath(); g.fill(); g.stroke();
  for (let i = 0; i < 18; i++) { const y = 396 + q() * 36, x = 320 + q() * 300; g.strokeStyle = `rgba(52,28,14,${.12 + q() * .18})`; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 25, y - 1.5, x + 50, y + 1.5, x + 60 + q() * 40, y); g.stroke(); }
  // chân bàn tiện tròn, đai đồng
  g.fillStyle = 'rgba(8,5,4,.5)'; g.fillRect(bD + 4, 450, W - 2 * bD - 8, 12);
  g.fillStyle = lg(g, 482, 0, 518, 0, '#4a2b1a', '#8a5a38', '#3b2215'); g.beginPath(); g.moveTo(484, 450); g.lineTo(516, 450); g.quadraticCurveTo(508, 462, 508, 480); g.lineTo(492, 480); g.quadraticCurveTo(492, 462, 484, 450); g.closePath(); g.fill(); g.strokeStyle = NET; g.lineWidth = 2.2; g.stroke();
  return c;
}
// lớp trước rèm: hai ghế nhìn nghiêng, quay mặt vào nhau
function haiGhe(S, ben, phan) {
  const c = phan ? mk(190 * S, 130 * S) : mk(W * S, CAO * S), g = c.getContext('2d'); g.scale(S, S); if (phan) g.translate(-760, -250); else g.translate(0, -Y0); g.lineJoin = g.lineCap = 'round';
  const than = () => { // ghế trái, mặt quay sang phải
    // bệ gỗ
    g.fillStyle = lg(g, 0, 404, 0, H + 8, '#7a4f33', '#55351f', '#2f1c11'); g.beginPath(); g.moveTo(-20, 400); g.lineTo(206, 400); g.lineTo(196, H + 60); g.lineTo(-20, H + 60); g.closePath(); g.fill(); g.strokeStyle = NET; g.lineWidth = 3; g.stroke();
    g.strokeStyle = 'rgba(20,11,6,.6)'; g.lineWidth = 2; rr(g, 16, 418, 164, 60, 7); g.stroke(); g.strokeStyle = 'rgba(255,214,160,.16)'; g.lineWidth = 1.3; rr(g, 18, 420, 160, 60, 6); g.stroke();
    // lưng ghế: gối đầu phồng ra, thân hơi ngả
    const lung = () => { g.beginPath(); g.moveTo(-20, 196); g.lineTo(26, 194); g.bezierCurveTo(66, 192, 86, 208, 84, 232); g.bezierCurveTo(83, 250, 74, 256, 73, 266); g.bezierCurveTo(74, 300, 86, 340, 92, 384); g.lineTo(-20, 384); g.closePath(); };
    lung(); g.fillStyle = lg(g, -10, 0, 92, 0, '#7d4a29', '#96602f', '#b57c44'); g.fill(); g.save(); g.clip();
    g.fillStyle = lg(g, 0, 190, 0, 384, 'rgba(255,220,160,.20)', 'rgba(255,220,160,0)', 'rgba(30,12,4,.40)'); g.fillRect(-20, 186, 120, 200);
    g.strokeStyle = 'rgba(52,26,12,.75)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-20, 206); g.lineTo(24, 204); g.bezierCurveTo(56, 203, 73, 214, 72, 232); g.bezierCurveTo(71, 248, 62, 254, 61, 266); g.bezierCurveTo(62, 300, 74, 340, 79, 384); g.stroke();
    g.strokeStyle = 'rgba(255,210,150,.30)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-20, 209); g.lineTo(24, 207); g.bezierCurveTo(54, 206, 70, 216, 69, 232); g.bezierCurveTo(68, 248, 59, 254, 58, 266); g.bezierCurveTo(59, 300, 71, 340, 76, 384); g.stroke();
    g.strokeStyle = 'rgba(52,26,12,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(61, 262); g.quadraticCurveTo(30, 270, -20, 268); g.stroke(); g.restore();
    lung(); g.strokeStyle = NET; g.lineWidth = 3; g.stroke();
    // khăn vải phủ gối đầu
    g.beginPath(); g.moveTo(-20, 192); g.lineTo(26, 190); g.bezierCurveTo(70, 188, 90, 206, 88, 232); g.bezierCurveTo(87, 240, 85, 245, 82, 249); g.quadraticCurveTo(76, 244, 72, 249); g.bezierCurveTo(76, 236, 74, 222, 60, 215); g.bezierCurveTo(46, 210, 20, 211, -20, 212); g.closePath(); g.fillStyle = lg(g, 0, 188, 60, 250, '#efe2c4', '#e2d0a8', '#c4ad80'); g.fill(); g.strokeStyle = NET; g.lineWidth = 2.2; g.stroke();
    g.setLineDash([2, 4]); g.strokeStyle = 'rgba(120,84,44,.8)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(-20, 207); g.lineTo(28, 206); g.bezierCurveTo(56, 206, 77, 216, 77, 238); g.stroke(); g.setLineDash([]);
    // nệm ngồi
    const nem = () => { g.beginPath(); g.moveTo(-20, 366); g.lineTo(196, 364); g.bezierCurveTo(216, 364, 224, 374, 223, 386); g.bezierCurveTo(222, 400, 212, 406, 198, 406); g.lineTo(-20, 406); g.closePath(); };
    nem(); g.fillStyle = lg(g, 0, 362, 0, 408, '#c08549', '#99622f', '#5f381d'); g.fill(); g.save(); g.clip(); g.save(); g.translate(78, 364); g.scale(1, .24); g.fillStyle = rg(g, 0, 0, 78, 'rgba(24,10,4,.62)', 'rgba(24,10,4,.28)', 'rgba(24,10,4,0)'); g.fillRect(-80, -80, 160, 160); g.restore(); g.strokeStyle = 'rgba(52,26,12,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-20, 394); g.lineTo(196, 394); g.quadraticCurveTo(210, 393, 213, 384); g.stroke(); g.strokeStyle = 'rgba(255,218,160,.42)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(108, 369); g.lineTo(196, 368.5); g.quadraticCurveTo(210, 369, 215, 377); g.stroke(); g.restore(); nem(); g.strokeStyle = NET; g.lineWidth = 3; g.stroke();
  };
  const tay = () => { // tay vịn gỗ, đầu bịt đồng
    g.beginPath(); g.moveTo(66, 306); g.lineTo(150, 304); g.bezierCurveTo(176, 304, 184, 316, 181, 334); g.lineTo(176, 366); g.lineTo(160, 366); g.lineTo(164, 338); g.bezierCurveTo(165, 326, 160, 322, 148, 322); g.lineTo(70, 324); g.closePath(); g.fillStyle = lg(g, 0, 302, 0, 366, '#a06c43', '#734a2e', '#4a2c1a'); g.fill(); g.strokeStyle = NET; g.lineWidth = 2.8; g.stroke();
    g.strokeStyle = 'rgba(255,220,165,.40)'; g.lineWidth = 2; g.beginPath(); g.moveTo(72, 309); g.lineTo(150, 307.5); g.quadraticCurveTo(168, 308, 174, 317); g.stroke();
    g.fillStyle = lg(g, 158, 0, 180, 0, '#8f672c', '#e8c77e', '#8f672c'); g.beginPath(); g.moveTo(161, 356); g.lineTo(178, 356); g.lineTo(177, 367); g.lineTo(159, 367); g.closePath(); g.fill(); g.strokeStyle = NET; g.lineWidth = 1.8; g.stroke(); };
  if (!phan) { than(); tay(); g.save(); g.translate(W, 0); g.scale(-1, 1); than(); g.restore(); return c; }
  if (phan === 1) { // vali đứng trên nệm, sát tay vịn; chỉ người sắp đi mới có vali
    g.save(); g.fillStyle = 'rgba(14,6,3,.5)'; g.beginPath(); g.ellipse(848, 368, 70, 6, 0, 0, 7); g.fill(); g.translate(784, 276); g.scale(.69, .69);
    g.strokeStyle = NET; g.lineWidth = 9; g.beginPath(); g.moveTo(66, 12); g.quadraticCurveTo(66, -12, 92, -12); g.quadraticCurveTo(118, -12, 118, 12); g.stroke(); g.strokeStyle = '#6d4228'; g.lineWidth = 5; g.stroke();
  rr(g, 0, 10, 184, 122, 13); g.fillStyle = lg(g, 0, 10, 0, 132, '#7d8f86', '#5f736c', '#3d4e4a'); g.fill(); g.strokeStyle = NET; g.lineWidth = 3; g.stroke();
  g.save(); g.clip(); g.fillStyle = 'rgba(255,240,205,.16)'; g.fillRect(0, 12, 184, 5); [34, 138].forEach((x) => { g.fillStyle = lg(g, x, 0, x + 15, 0, '#8a5a35', '#6d4228'); g.fillRect(x, 8, 15, 128); g.strokeStyle = NET; g.lineWidth = 1.7; g.strokeRect(x, 8, 15, 128); }); g.strokeStyle = 'rgba(18,24,22,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 54); g.lineTo(184, 54); g.stroke(); g.restore();
  [[0, 10, 1, 1], [184, 10, -1, 1], [0, 132, 1, -1], [184, 132, -1, -1]].forEach(([x, y, a, b]) => { g.fillStyle = '#c0934a'; g.beginPath(); g.moveTo(x, y + b * 24); g.lineTo(x, y + b * 11); g.quadraticCurveTo(x, y, x + a * 11, y); g.lineTo(x + a * 24, y); g.quadraticCurveTo(x + a * 21, y + b * 21, x, y + b * 24); g.fill(); g.strokeStyle = NET; g.lineWidth = 1.8; g.stroke(); });
  g.fillStyle = lg(g, 80, 44, 104, 68, '#e8c77e', '#8f672c'); rr(g, 80, 44, 24, 23, 4); g.fill(); g.strokeStyle = NET; g.lineWidth = 2; g.stroke(); g.fillStyle = NET; g.beginPath(); g.arc(92, 53, 2.8, 0, 7); g.fill(); g.fillRect(90.8, 54, 2.4, 7); g.restore();
  }
  else { g.save(); g.translate(W, 0); g.scale(-1, 1); tay(); g.restore(); }
  return c;
}
// rèm: vẽ riêng để lay nhẹ
function rem(S, lat, ben) {
  const c = mk(92 * S, 330 * S), g = c.getContext('2d'); g.scale(S, S); if (lat) { g.translate(92, 0); g.scale(-1, 1); } g.lineJoin = 'round';
  const f = () => { g.beginPath(); g.moveTo(4, 2); g.lineTo(84, 2); g.bezierCurveTo(82, 90, 66, 150, 40, 196); g.bezierCurveTo(46, 236, 54, 280, 58, 316); g.quadraticCurveTo(46, 324, 36, 316); g.quadraticCurveTo(24, 325, 14, 316); g.lineTo(6, 318); g.closePath(); };
  f(); g.fillStyle = lg(g, 0, 0, 90, 0, ...MAU[ben].r); g.fill(); g.save(); g.clip();
  [[14, 12, .5], [28, 20, .42], [44, 27, .5], [62, 33, .45]].forEach(([a, b, o]) => { g.strokeStyle = `rgba(40,12,16,${o})`; g.lineWidth = 5; g.beginPath(); g.moveTo(a, 0); g.bezierCurveTo(a, 90, b + 6, 150, b, 196); g.bezierCurveTo(b + 2, 240, a, 280, a, 326); g.stroke(); g.strokeStyle = 'rgba(255,190,170,.20)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(a + 6, 0); g.bezierCurveTo(a + 6, 90, b + 10, 150, b + 4, 196); g.bezierCurveTo(b + 7, 240, a + 7, 280, a + 7, 326); g.stroke(); });
  g.fillStyle = lg(g, 0, 0, 0, 40, 'rgba(20,6,8,.6)', 'rgba(20,6,8,0)'); g.fillRect(0, 0, 92, 40); g.restore(); f(); g.strokeStyle = NET; g.lineWidth = 2.6; g.stroke();
  g.fillStyle = lg(g, 0, 186, 0, 206, '#e8c77e', '#8f672c'); g.beginPath(); g.moveTo(3, 188); g.quadraticCurveTo(26, 200, 43, 187); g.lineTo(43, 198); g.quadraticCurveTo(24, 213, 3, 200); g.closePath(); g.fill(); g.strokeStyle = NET; g.lineWidth = 1.8; g.stroke(); return c;
}
// quầng hơi: đốm hơi nước không đều
function quang(S) {
  const n = 300, c = mk(n * S, n * .66 * S), g = c.getContext('2d'), q = R(913); g.scale(S, S);
  g.save(); g.scale(1, .66); g.globalAlpha = .62; for (let i = 0; i < 15; i++) { const a = i / 15 * 6.283, r = 46 + q() * 26, x = 150 + Math.cos(a) * r, y = 150 + Math.sin(a) * r, k = 58 + q() * 24; g.fillStyle = rg(g, x, y, k, 'rgba(240,247,244,.62)', 'rgba(236,244,242,.30)', 'rgba(230,240,240,0)'); g.fillRect(0, 0, n, n); } g.globalAlpha = 1; g.fillStyle = rg(g, 150, 150, 112, 'rgba(244,250,247,.92)', 'rgba(240,247,244,.70)', 'rgba(232,242,240,0)'); g.fillRect(0, 0, n, n); g.restore();
  for (let i = 0; i < 900; i++) { const a = q() * 6.283, r = Math.sqrt(q()) * 138, x = 150 + Math.cos(a) * r, y = 99 + Math.sin(a) * r * .64, o = (1 - r / 145) * .5; g.fillStyle = q() < .55 ? `rgba(255,255,255,${o * q() * .8})` : `rgba(60,86,92,${o * q() * .5})`; g.beginPath(); g.arc(x, y, .5 + q() * 1.5, 0, 7); g.fill(); }
  return c;
}
// hình thử (không phải hình trong câu đố): trên là móc, dưới là thuyền
function hinh(g) { g.beginPath(); g.arc(0, -72, 13, .5, 6.6); g.moveTo(1, -58); g.bezierCurveTo(-1, -30, 2, 20, 0, 64); g.moveTo(-26, -36); g.quadraticCurveTo(0, -42, 30, -34); g.moveTo(-66, 22); g.bezierCurveTo(-54, 66, -18, 74, 0, 64); g.bezierCurveTo(26, 78, 52, 62, 58, 30); g.moveTo(-76, 40); g.lineTo(-66, 22); g.lineTo(-48, 32); }

class Toa {
  constructor(ben, cu) { this.ben = ben; this.cu = cu; this.hoi = []; this.t0 = 0; const q = R(ben === 'em' ? 5 : 19);
    this.nui = [0, 1, 2].map((k) => { const p = []; for (let i = 0; i < 64; i++) p.push(q()); return p; });
    this.nha = Array.from({ length: 16 }, () => ({ x: q() * 2200, y: 192 + q() * 34, s: .8 + q() * 1.2, k: q() < .3 })); }
  trongKinh(x, y) { return x > K.x && x < K.x + K.w && y > K.y && y < K.y + K.h; }
  ha(x, now) { const cao = this.ben === 'em'; this.hoi = this.hoi.filter((h) => now - h.t < 9500).slice(-2); this.hoi.push({ t: now, x: Math.max(K.x + 130, Math.min(K.x + K.w - 130, x)), y: K.y + K.h * (cao ? .40 : .60) }); }
  co(S) { this.S = S; this.nen = trongToa(S, this.ben); this.truoc = haiGhe(S, this.ben, 0); this.tv = haiGhe(S, this.ben, 2); this.r1 = rem(S, false, this.ben); this.r2 = rem(S, true, this.ben); this.q = quang(S); this.lop = mk(300 * S, 198 * S); }
  lay(k, w, tat) { const a = ((this.now || 0) - ((this.rg = this.rg || {})[k] || -1e9)) / 1000; return a < 4 && a >= 0 ? Math.sin(a * w) * Math.exp(-a * tat) : 0; }
  tat() { const a = ((this.now || 0) - ((this.rg = this.rg || {}).den || -1e9)) / 1000; return a < 0 || a > .5 ? 1 : a < .13 || (a > .22 && a < .4) ? .12 : 1; }
  ro(x, y) { let r = 1; const now = this.now || 0; for (const h of this.hoi) { let a = (now - h.t) / 1000; if (a > 3) a = Math.max(3, a - 3); if (a < 0 || a > 6.5) continue; const o = Math.min(1, a / .55) * (a < 3.4 ? 1 : Math.max(0, 1 - (a - 3.4) / 2.6)), k = Math.hypot((x - h.x) / 150, (y - h.y) / 98); if (k < 1.12) r = Math.min(r, 1 - o * Math.min(1, (1.12 - k) * 3)); } return r; }
  ngoai(g, t) {
    g.fillStyle = lg(g, 0, K.y, 0, K.y + K.h, '#0d1a2b', '#17303f', '#2c4a4c', '#1a2b2b'); g.fillRect(K.x, K.y, K.w, K.h);
    const q = R(31); for (let i = 0; i < 46; i++) { const x = K.x + q() * K.w, y = K.y + q() * 110, o = .25 + .5 * q(); g.fillStyle = `rgba(226,232,214,${o * (.7 + .3 * Math.sin(t * 1.3 + i))})`; g.beginPath(); g.arc(x, y, .5 + q() * .9, 0, 7); g.fill(); }
    [[.012, 150, 52, '#1c3440'], [.03, 184, 38, '#142730'], [.075, 214, 26, '#0d1b20']].forEach(([v, y, h, m], k) => { const p = this.nui[k], b = 74 - k * 10, o = t * v * 1000 * .55; g.fillStyle = m; g.beginPath(); g.moveTo(K.x, K.y + K.h); for (let x = -b; x <= K.w + b; x += 8) { const u = (x + o) / b, i = Math.floor(u), f = u - i, w = f * f * (3 - 2 * f), a = p[((i % 64) + 64) % 64], c = p[(((i + 1) % 64) + 64) % 64]; g.lineTo(K.x + x, y - (a + (c - a) * w) * h + 14); } g.lineTo(K.x + K.w, K.y + K.h); g.fill(); });
    // đèn nhà xa
    this.nha.forEach((n) => { const x = K.x + K.w + 40 - ((t * 46 + n.x) % 2200) * .62; if (x < K.x - 40 || x > K.x + K.w + 40) return; const y = K.y + n.y - 40; g.fillStyle = rg(g, x, y, 17 * n.s, 'rgba(255,196,104,.55)', 'rgba(255,170,80,.14)', 'rgba(255,170,80,0)'); g.fillRect(x - 20 * n.s, y - 20 * n.s, 40 * n.s, 40 * n.s); g.globalAlpha = this.ro(x, y); g.fillStyle = '#ffdf9e'; g.fillRect(x - 1.7 * n.s, y - 2 * n.s, 3.4 * n.s, 4 * n.s); if (n.k) g.fillRect(x + 4 * n.s, y - 1.4 * n.s, 2.6 * n.s, 3.2 * n.s); g.globalAlpha = 1; });
    // ruộng nước loang loáng
    g.fillStyle = lg(g, 0, K.y + 204, 0, K.y + K.h, '#0f2023', '#0a1517'); g.fillRect(K.x, K.y + 204, K.w, K.h - 204); for (let i = 0; i < 9; i++) { const y = K.y + 210 + i * 6.6, v = 60 + i * 42, L = 760, x = K.x + K.w - ((t * v + i * 173) % L); g.fillStyle = `rgba(120,160,160,${.17 - i * .012})`; g.fillRect(x, y, 70 + i * 14, 1.3); }
    // cột điện vụt qua, dây võng
    const P = 620, o = (t * 330) % P; g.strokeStyle = 'rgba(6,12,14,.95)'; for (let k = -1; k < 3; k++) { const x = K.x + K.w + 60 - o - k * P + 0; g.lineWidth = 1.2; [[96, 30], [104, 34]].forEach(([y, s]) => { g.beginPath(); g.moveTo(x, K.y + y - 60); g.quadraticCurveTo(x + P / 2, K.y + y - 60 + s, x + P, K.y + y - 60); g.stroke(); }); g.fillStyle = 'rgba(6,12,14,.95)'; g.fillRect(x - 3.5, K.y + 26, 7, K.h); g.fillRect(x - 17, K.y + 34, 34, 4); }
  }
  den(t) { const c = 9.5, u = (t + (this.ben === 'em' ? 2 : 6)) % c; return u < 1.9 ? { p: u / 1.9, o: Math.sin(u / 1.9 * Math.PI) } : null; }   // ngọn đèn ga nhỏ lướt qua
  ve(g, now, o0 = {}) {
    const o = o0;
    this.now = now; const t = now / 1000, yen = o.yen ? 0 : 1, lac = (Math.sin(t * 2.1) * .7 + Math.sin(t * 5.3) * .28) * yen; g.lineJoin = g.lineCap = 'round'; g.fillStyle = '#0e1413'; g.fillRect(0, Y0, W, CAO);
    g.save(); rr(g, K.x - 1, K.y - 1, K.w + 2, K.h + 2, K.r); g.clip(); this.ngoai(g, t);
    const l = this.den(t); if (l) { const x = K.x + K.w + 80 - l.p * (K.w + 160); g.globalCompositeOperation = 'screen'; g.fillStyle = rg(g, x, K.y + 74, 190, `rgba(255,214,140,${.75 * l.o})`, `rgba(255,176,84,${.24 * l.o})`, 'rgba(255,160,70,0)'); g.fillRect(K.x, K.y, K.w, K.h); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#fff0c4'; g.beginPath(); g.ellipse(x, K.y + 74, 11, 7, 0, 0, 7); g.fill(); }
    // kính: bóng đèn trong toa phản lên, mép đọng hơi
    g.globalCompositeOperation = 'screen'; g.fillStyle = rg(g, K.x + 92, K.y + 52, 120, 'rgba(255,190,110,.20)', 'rgba(255,170,90,.06)', 'rgba(255,170,90,0)'); g.fillRect(K.x, K.y, K.w, K.h); g.fillStyle = lg(g, K.x + 130, K.y, K.x + 330, K.y + K.h, 'rgba(190,220,220,0)', 'rgba(190,220,220,.075)', 'rgba(190,220,220,0)'); g.beginPath(); g.moveTo(K.x + 150, K.y); g.lineTo(K.x + 250, K.y); g.lineTo(K.x + 130, K.y + K.h); g.lineTo(K.x + 30, K.y + K.h); g.fill(); g.globalCompositeOperation = 'source-over';
    const mo = 'rgba(206,224,220,.36)', ko = 'rgba(206,224,220,0)'; g.fillStyle = lg(g, 0, K.y + K.h, 0, K.y + K.h - 46, mo, ko); g.fillRect(K.x, K.y + K.h - 46, K.w, 46); g.fillStyle = lg(g, 0, K.y, 0, K.y + 24, 'rgba(206,224,220,.22)', ko); g.fillRect(K.x, K.y, K.w, 24);
    // hơi thở
    for (const h of this.hoi) { let a = (now - h.t) / 1000; if (a > 3) a = Math.max(3, a - 3); if (a > 6.5) continue; const vao = Math.min(1, a / .55), ra = a < 3.4 ? 1 : Math.max(0, 1 - (a - 3.4) / 2.6), op = vao * ra, k = .72 + .28 * (1 - (1 - vao) ** 3), S = this.S, L = this.lop, q = L.getContext('2d');
      q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'copy'; q.drawImage(this.q, 0, 0); q.globalCompositeOperation = 'destination-out'; q.setTransform(S, 0, 0, S, 150 * S, 99 * S); if (o0.net) o0.net(this, q, h, a);
      g.globalAlpha = op; g.save(); g.translate(h.x, h.y); g.scale(k, k); g.drawImage(L, -150, -99, 300, 198); g.globalCompositeOperation = 'screen'; g.globalAlpha = op * .45; g.drawImage(L, -150, -99, 300, 198); g.restore(); g.globalAlpha = 1; }
    // bóng khung đổ vào kính
    g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 12; rr(g, K.x - 5, K.y - 5, K.w + 10, K.h + 10, K.r + 4); g.stroke(); g.restore();
    g.drawImage(this.nen, 0, Y0, W, CAO);
    // rèm lay
    const re = (im, x, a) => { g.save(); g.translate(x, 34); g.transform(1, 0, Math.sin(t * 1.5 + a) * .010 + lac * .004 + this.lay(a ? 'rem2' : 'rem1', 5, 1.5) * .05, 1, 0, 0); g.drawImage(im, 0, 0, 92, 330); g.restore(); }; re(this.r1, 190, 0); re(this.r2, 718, 1.4);
    g.fillStyle = lg(g, 0, 30, 0, 40, '#e8c77e', '#6b4a1e'); g.fillRect(180, 32, 640, 6); g.strokeStyle = NET; g.lineWidth = 1.5; g.strokeRect(180, 32, 640, 6);
    g.drawImage(this.truoc, 0, Y0, W, CAO); g.drawImage(this.tv, 760, 250, 190, 130); if (o.ban) o.ban(g, t, lac); this.coc(g, t, lac + this.lay('coc', 22, 4) * 2.4); this.vach(g, t);
    // ánh sáng chung
    g.globalCompositeOperation = 'multiply'; g.fillStyle = rg(g, 118, 150, 940, 'rgba(255,236,204,1)', 'rgba(214,190,168,1)', 'rgba(116,118,126,1)', 'rgba(58,66,80,1)'); g.fillRect(-20, Y0, W + 40, CAO); const sg = this.tat(); if (sg < 1) { g.fillStyle = 'rgb(120,124,138)'; g.fillRect(-20, Y0, W + 40, CAO); }
    g.globalCompositeOperation = 'screen'; g.fillStyle = rg(g, 118, 140, 260, `rgba(255,184,96,${(.40 + .02 * Math.sin(t * 7)) * sg})`, `rgba(255,160,76,${.12 * sg})`, 'rgba(255,150,70,0)'); g.fillRect(-20, Y0, W + 40, CAO);
    g.globalCompositeOperation = 'source-over'; this.moc(g, t, lac); g.globalCompositeOperation = 'screen';
    if (l) { const x = 1150 - l.p * 1300; g.fillStyle = lg(g, x - 170, 0, x + 170, 60, 'rgba(255,196,110,0)', `rgba(255,196,110,${.20 * l.o})`, 'rgba(255,196,110,0)'); g.beginPath(); g.moveTo(x - 60, -20); g.lineTo(x + 150, -20); g.lineTo(x + 60, H + 20); g.lineTo(x - 190, H + 20); g.fill(); }
    g.globalCompositeOperation = 'source-over';
  }
  coc(g, t, lac) { // cốc trà trong giá sắt
    const x = 372, y = 354; g.fillStyle = 'rgba(16,8,4,.45)'; g.beginPath(); g.ellipse(x + 8, y + 62, 32, 7, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(214,232,226,.20)'; g.beginPath(); g.moveTo(x - 21, y); g.lineTo(x + 21, y); g.lineTo(x + 18, y + 58); g.lineTo(x - 18, y + 58); g.closePath(); g.fill(); const n = lac * 1.5; g.fillStyle = lg(g, 0, y + 14, 0, y + 58, '#c9762b', '#7e3b16'); g.beginPath(); g.moveTo(x - 20, y + 15 + n); g.quadraticCurveTo(x, y + 18, x + 20, y + 15 - n); g.lineTo(x + 17.5, y + 57); g.lineTo(x - 17.5, y + 57); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,214,150,.6)'; g.beginPath(); g.ellipse(x, y + 15.5, 19.5, 3, n * .04, 0, 7); g.fill();
    g.strokeStyle = NET; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x - 21, y); g.lineTo(x - 18, y + 58); g.lineTo(x + 18, y + 58); g.lineTo(x + 21, y); g.stroke(); g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, y, 21, 3.6, 0, 0, 7); g.stroke();
    g.lineCap = 'butt'; [[6.4, NET], [3, '#c99b4c']].forEach(([w, m]) => { g.lineWidth = w; g.strokeStyle = m; g.beginPath(); g.moveTo(x + 17, y + 38.5); g.bezierCurveTo(x + 42, y + 34, x + 42, y + 60, x + 17, y + 55.5); g.stroke(); }); g.lineCap = 'round';
    g.fillStyle = lg(g, x - 22, 0, x + 22, 0, '#7c5725', '#e8c77e', '#8f672c'); g.strokeStyle = NET; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x - 21, y + 33); g.lineTo(x + 21, y + 33); g.lineTo(x + 20, y + 62); g.lineTo(x - 20, y + 62); g.closePath(); g.fill(); g.stroke(); g.beginPath(); for (let i = -2; i < 3; i++) { g.moveTo(x + i * 8 + 3, y + 47); g.arc(x + i * 8, y + 47, 3, 0, 7); } g.lineWidth = 1.2; g.stroke(); 
    g.strokeStyle = 'rgba(226,232,220,.9)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x + 6, y + 22); g.lineTo(x + 15 + lac * 1.2, y - 24); g.stroke(); for (let i = 0; i < 26; i++) { const u = ((t * .22 + i / 26) % 1), yy = y - 4 - u * 74, xx = x - 3 + Math.sin(u * 5.2 + t * .7) * 9 * u + Math.sin(u * 11 - t) * 3 * u, k = 5 + u * 13; g.fillStyle = rg(g, xx, yy, k, `rgba(240,236,224,${.105 * Math.sin(Math.min(1, u * 1.15) * Math.PI)})`, 'rgba(240,236,224,0)'); g.fillRect(xx - k, yy - k, k * 2, k * 2); } }
  moc(g, t, lac) { // cái móc áo hồng treo không, đung đưa theo tàu
    const x = 884, y = 84; g.fillStyle = lg(g, x - 9, 0, x + 9, 0, '#4f3b1c', '#8f7745', '#3b2a12'); g.strokeStyle = NET; g.lineWidth = 1.8; rr(g, x - 9, y - 13, 18, 20, 5); g.fill(); g.stroke(); [[6.4, NET], [3.2, '#8a7142']].forEach(([w, m]) => { g.lineWidth = w; g.strokeStyle = m; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 1, y + 13, x + 9, y + 9); g.stroke(); });
    g.save(); g.translate(x + 4, y + 10); g.rotate(Math.sin(t * 1.9) * .075 + lac * .02 + this.lay('moc', 6, 1.1) * .5); [[5.4, NET], [2.6, '#8f8a80']].forEach(([w, m]) => { g.lineWidth = w; g.strokeStyle = m; g.beginPath(); g.moveTo(0, 22); g.lineTo(0, 11); g.bezierCurveTo(0, 5, 8, 6, 7.5, 0); g.bezierCurveTo(7, -7, -5, -7, -6, 0); g.stroke(); });
    [[9.6, NET], [6, '#c9788a'], [1.6, 'rgba(255,206,214,.6)']].forEach(([w, m], i) => { g.lineWidth = w; g.strokeStyle = m; g.beginPath(); if (i < 2) { g.moveTo(0, 22); g.bezierCurveTo(14, 26, 34, 38, 46, 47); g.quadraticCurveTo(51, 53, 43, 53.5); g.lineTo(-43, 53.5); g.quadraticCurveTo(-51, 53, -46, 47); g.bezierCurveTo(-34, 38, -14, 26, 0, 22); g.closePath(); } else { g.moveTo(-41, 44); g.bezierCurveTo(-31, 36.5, -14, 25, 0, 20.8); } g.stroke(); }); g.restore(); }
  vach(g, t) { // đèn vách
    const x = 118, y = 118, r = Math.sin(t * 2.1) * .03; g.lineCap = 'round';
    g.fillStyle = 'rgba(16,14,8,.35)'; g.beginPath(); g.ellipse(x - 35, y - 30, 14, 22, 0, 0, 7); g.fill(); g.fillStyle = lg(g, x - 52, 0, x - 26, 0, '#8f672c', '#e8c77e', '#7c5725'); g.strokeStyle = NET; g.lineWidth = 2; g.beginPath(); g.ellipse(x - 38, y - 32, 12, 20, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#5c3d18'; [-13, 13].forEach((k) => { g.beginPath(); g.arc(x - 38, y - 32 + k, 1.7, 0, 7); g.fill(); });
    [[9, NET], [5, '#c99b4c'], [1.6, 'rgba(255,236,180,.7)']].forEach(([w, m]) => { g.lineWidth = w; g.strokeStyle = m; g.beginPath(); g.moveTo(x - 38, y - 32); g.bezierCurveTo(x - 30, y - 66, x, y - 66, x, y - 32); g.stroke(); });
    g.fillStyle = lg(g, x - 12, 0, x + 12, 0, '#8f672c', '#e8c77e', '#6b4a1e'); g.strokeStyle = NET; g.lineWidth = 2; rr(g, x - 11, y - 34, 22, 26, 7); g.fill(); g.stroke(); g.save(); g.translate(x, y - 10); g.rotate(r); g.beginPath(); g.moveTo(-17, 4); g.lineTo(17, 4); g.lineTo(34, 46); g.quadraticCurveTo(0, 56, -34, 46); g.closePath(); g.fillStyle = lg(g, 0, 4, 0, 52, '#ffd58a', '#fff0c8', '#ffc873'); g.fill(); g.lineWidth = 2.6; g.stroke(); g.strokeStyle = 'rgba(150,84,30,.45)'; g.lineWidth = 1.5; [-.5, 0, .5].forEach((k) => { g.beginPath(); g.moveTo(k * 24, 5); g.lineTo(k * 48, 50); g.stroke(); }); g.restore(); }
}

window.TOA = { Toa, K, Y0, CAO, MAU };
})();
