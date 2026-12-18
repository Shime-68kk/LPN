'use strict';
// NÉT VẼ VÙNG SA MẠC (dùng chung cho chương 2 và 3): cây chà là, mái vòm, cửa vòm nhọn, tường răng cưa, dải hoa văn,
// cung điện của các nhà thông thái và thị trấn nhỏ trên đồi (vẽ sẵn một lần vào lớp riêng).
// Không khí "nghìn lẻ một đêm" nhưng vẫn cùng nét mực, cùng bảng màu đêm tím than + ánh đèn ấm.

const SA = { wall: '#2f2848', wall2: '#272140', wallLit: '#5a4660', trim: '#3a3256', gold: '#b08a52', win: '#ffc070', palm: '#1e2a3c', palmLit: '#2e4050' };

// khối chữ nhật vẽ tay: tô phẳng rồi kẻ từng cạnh riêng (góc không bị kéo méo)
function boxInk(c, x, y, w, h, col, sz = 3) { const pts = [[x, y], [x + 1, y - h], [x + w - 1, y - h - 1], [x + w, y]]; paint(c, pts, col); for (let i = 0; i < 4; i++) inkLine(c, [pts[i], pts[(i + 1) % 4]], sz, INK, x + i, false); return pts; }

// ---------- cây chà là: thân cong có khấc, tán lá rủ ----------
function palmTree(c, x, y, h, sway = 0, sc = 1) {
  const top = [x + h * 0.18 + sway * 6, y - h];
  const trunk = curve([[x, y], [x + h * 0.04, y - h * 0.4], [x + h * 0.12, y - h * 0.75], top], false, 6);
  inkLine(c, trunk, 9 * sc, INK, x, false); inkLine(c, trunk, 6 * sc, '#3a2e3a', x, false);
  for (let i = 2; i < trunk.length - 1; i += 2) { const [px, py] = trunk[i]; inkLine(c, [[px - 4 * sc, py], [px + 4 * sc, py - 1]], 1.4, '#1a1420', i); }
  for (let k = 0; k < 8; k++) {
    const a = -Math.PI / 2 + (k - 3.5) * 0.42 + sway * 0.05, len = h * (0.36 + (k % 3) * 0.05);
    const ex = top[0] + Math.cos(a) * len, ey = top[1] + Math.sin(a) * len * 0.5 + len * 0.42; // rủ xuống
    const mid = [top[0] + Math.cos(a) * len * 0.55, top[1] + Math.sin(a) * len * 0.55 - len * 0.05];
    const sp = curve([top, mid, [ex, ey]], false, 6), pts = [], back = [];
    sp.forEach(([px, py], i) => { const u = i / (sp.length - 1), w = Math.sin(u * Math.PI) * 9 * sc; const nx = -Math.sin(a), ny = Math.cos(a); pts.push([px + nx * w, py + ny * w]); back.unshift([px - nx * w * 0.4, py - ny * w * 0.4]); });
    const leaf = pts.concat(back); paint(c, leaf, k % 2 ? SA.palm : SA.palmLit); inkLine(c, leaf, 2, INK, k, false);
    for (let i = 2; i < sp.length - 1; i += 2) { const [px, py] = sp[i]; inkLine(c, [[px, py], [px - Math.sin(a) * 7 * sc + 3, py + Math.cos(a) * 7 * sc + 4]], 1.2, '#121a26', i + k); }
  }
  paint(c, curve(oval(top[0], top[1] + 4, 6 * sc, 5 * sc, 8), true, 3), '#4a3020'); // chùm quả
}
// ---------- mái vòm trên tầng trống ----------
function dome(c, x, y, r, col = SA.trim, lit = 0) {
  boxInk(c, x - r * 0.92, y, r * 1.84, r * 0.34, col, 2.4);
  const b = y - r * 0.34;
  const d = curve([[x - r, b], [x - r, b - r * 0.55], [x - r * 0.62, b - r * 1.02], [x, b - r * 1.32], [x + r * 0.62, b - r * 1.02], [x + r, b - r * 0.55], [x + r, b]], true, 6);
  paint(c, d, col);
  within(c, d, () => { paint(c, [[x + r * 0.2, b - r * 2], [x + r * 2, b - r * 2], [x + r * 2, b + 4], [x + r * 0.2, b + 4]], 'rgba(0,0,0,.22)'); if (lit) { c.globalAlpha = lit; paint(c, curve([[x - r * 0.85, b - r * 0.2], [x - r * 0.6, b - r * 0.9], [x - r * 0.3, b - r * 1.1], [x - r * 0.5, b - r * 0.5]], true, 4), '#8a6a7a'); c.globalAlpha = 1; } for (let i = -2; i <= 2; i++) { c.globalAlpha = 0.35; inkLine(c, curve([[x + i * r * 0.36, b], [x + i * r * 0.3, b - r * 0.8], [x, b - r * 1.3]], false, 4), 1.2, '#1a1428', i); c.globalAlpha = 1; } });
  inkLine(c, d, 2.6, INK, x, false);
  inkLine(c, [[x, b - r * 1.32], [x, b - r * 1.32 - r * 0.3]], 2, INK); paint(c, curve(oval(x, b - r * 1.32 - r * 0.34, r * 0.07 + 1.5, r * 0.07 + 1.5, 6), true, 2), SA.gold);
}
// ---------- cửa vòm nhọn ----------
function archShape(x, y, w, h) { return curve([[x, y], [x, y - h * 0.62], [x + w * 0.16, y - h * 0.86], [x + w * 0.5, y - h], [x + w * 0.84, y - h * 0.86], [x + w, y - h * 0.62], [x + w, y]], true, 4); }
function archWin(c, x, y, w, h, lit = true, glow = 0.5) {
  const a = archShape(x, y, w, h); paint(c, a, lit ? SA.win : '#120e1c');
  if (lit) { within(c, a, () => { inkLine(c, [[x + w / 2, y - h], [x + w / 2, y]], 1.4, '#8a4a20'); inkLine(c, [[x, y - h * 0.45], [x + w, y - h * 0.45]], 1.2, '#8a4a20'); }); if (glow) halo(c, x + w / 2, y - h / 2, Math.max(w, h) * 1.6, '255,170,90', glow); }
  inkLine(c, a, 1.8, INK, x, false);
}
// ---------- tường răng cưa + dải hoa văn ----------
function crenel(c, x, y, w, step = 16, col = SA.trim) { for (let i = 0; i < w / step; i++) if (i % 2 === 0) boxInk(c, x + i * step, y, step * 0.9, step * 0.7, col, 1.6); }
function band(c, x, y, w) { // dải hoa văn hình thoi nối nhau
  inkLine(c, [[x, y - 6], [x + w, y - 6]], 1.4, SA.gold); inkLine(c, [[x, y + 6], [x + w, y + 6]], 1.4, SA.gold);
  for (let i = 0; i < w / 18; i++) { const cx = x + 9 + i * 18; inkLine(c, [[cx - 7, y], [cx, y - 5], [cx + 7, y], [cx, y + 5], [cx - 7, y]], 1.2, SA.gold, i, false); }
}

// ---------- cung điện của các nhà thông thái (vẽ sẵn) ----------
let CUNG = null;
function bakeCung() {
  const [cv2, c] = layer(760, 560); CUNG = cv2; seed = 51;
  const G = 540; // chân tường
  palmTree(c, 60, G, 220, 0); palmTree(c, 700, G, 190, 0.5);
  // tháp ngắm sao bên trái
  boxInk(c, 110, G, 70, 330, SA.wall2, 3); crenel(c, 104, G - 330, 82, 14);
  [[130, G - 250], [130, G - 160]].forEach(([wx, wy]) => roundWin(c, wx, wy, 28, 46, true, 0.45));
  band(c, 110, G - 300, 70);
  const ax = 145, ay = G - 372; // vòng cầu thiên văn trên đỉnh tháp
  inkLine(c, [[ax, G - 340], [ax, ay + 22]], 3, INK);
  inkLine(c, curve(oval(ax, ay, 26, 26, 20), true, 3), 2.4, SA.gold, 1, false); inkLine(c, curve(oval(ax, ay, 26, 9, 20), true, 3), 2, SA.gold, 2, false); inkLine(c, curve(oval(ax, ay, 9, 26, 20), true, 3), 2, SA.gold, 3, false);
  // thân cung điện + dãy cửa vòm
  boxInk(c, 170, G, 470, 170, SA.wall, 3.4);
  c.save(); c.beginPath(); c.rect(170, G - 170, 470, 170); c.clip(); paint(c, [[520, G - 180], [650, G - 180], [650, G + 4], [520, G + 4]], 'rgba(0,0,0,.2)'); c.restore();
  for (let i = 0; i < 6; i++) roundWin(c, 196 + i * 72, G - 10, 44, 92, i !== 2 && i !== 5, 0.4);
  band(c, 170, G - 138, 470);
  crenel(c, 166, G - 170, 480, 18);
  // tầng trên + mái vòm lớn và hai vòm nhỏ
  boxInk(c, 270, G - 170, 270, 70, SA.wall2, 3);
  for (let i = 0; i < 4; i++) roundWin(c, 296 + i * 64, G - 186, 26, 40, i % 2 === 0, 0.35);
  dome(c, 405, G - 240, 92, SA.trim, 0.6);
  dome(c, 250, G - 170, 34, SA.trim, 0.4); dome(c, 560, G - 170, 34, SA.trim, 0.4);
  // bậc thềm
  for (let i = 0; i < 3; i++) boxInk(c, 330 - i * 16, G + i * 6, 150 + i * 32, 6, '#3a3252', 1.4);
}

// ---------- thị trấn nhỏ trên đồi (vẽ sẵn) ----------
let THITRAN = null;
function bakeThiTran() { // Bê-lem nhìn xa: nhà đá vôi mái bằng xếp tầng trên đồi, tường bậc thang, ô liu; không mái vòm
  const [cv2, c] = layer(980, 440); THITRAN = cv2; seed = 61;
  const hill = curve([[0, 440], [140, 360], [320, 300], [520, 284], [700, 306], [860, 366], [980, 440]], false, 8);
  paint(c, hill.concat([[980, 460], [0, 460]]), '#272240'); inkLine(c, hill, 2.4, '#14102a');
  const hy = (x) => { for (let i = 1; i < hill.length; i++) if (x <= hill[i][0]) return lerp(hill[i - 1][1], hill[i][1], (x - hill[i - 1][0]) / (hill[i][0] - hill[i - 1][0] || 1)); return 440; };
  for (let k = 0; k < 4; k++) { const y = 330 + k * 26, x0 = 150 + k * 10; c.globalAlpha = 0.8; inkLine(c, [[x0, y], [x0 + 680 - k * 20, y + 4]], 2, '#1c1830', k); c.globalAlpha = 1; } // tường bậc thang
  const houses = [];
  for (let k = 0; k < 26; k++) { const x = 200 + rnd() * 560, w = 26 + rnd() * 30, h = 18 + rnd() * 26; houses.push([x, w, h]); }
  houses.sort((a, b) => hy(a[0]) - hy(b[0]));
  for (const [x, w, h] of houses) {
    const y = Math.max(hy(x), hy(x + w)) + 6; const col = y < 300 ? '#2a2444' : y < 330 ? '#2e2848' : '#332c4e';
    paint(c, [[x, y - h], [x + w, y - h], [x + w, y + 30], [x, y + 30]], col); inkLine(c, [[x, y - h], [x + w, y - h]], 2, INK); inkLine(c, [[x, y - h], [x, y + 8]], 1.4, INK); inkLine(c, [[x + w, y - h], [x + w, y + 8]], 1.4, INK);
    inkLine(c, [[x - 2, y - h - 3], [x + w + 2, y - h - 3]], 2.4, '#3c3658');
    if (rnd() > 0.3) { const wx = x + w * (0.2 + rnd() * 0.5), wy = y - h * 0.5; paint(c, [[wx, wy], [wx + 5, wy], [wx + 5, wy + 5], [wx, wy + 5]], SA.win); halo(c, wx + 2, wy + 2, 16, '255,170,90', 0.4); }
  }
  oliveTree(c, 170, hy(170) + 10, 70, 0.5); oliveTree(c, 800, hy(800) + 10, 64, 0.45); oliveTree(c, 300, hy(300) + 18, 50, 0.4);
  palmTree(c, 740, hy(740) + 12, 76, 0, 0.5); palmTree(c, 230, hy(230) + 14, 60, 0.3, 0.4);
}

// ================= BÊ-LEM THỜI ẤY: làng đá vôi trên đồi (không mái vòm, không vòm nhọn) =================
const BL = { lime: '#4c4664', limeSh: '#3c3654', limeLit: '#6e5e70', found: '#2e2944', door: '#4a3226', olive: '#3c4a52', oliveLit: '#566670', beam: '#3a2a22' };
// cửa vòm tròn (đúng thời La Mã / Ba Tư cổ)
function roundArch(x, y, w, h) { const r = w / 2, pts = [[x, y], [x, y - h + r]]; for (let i = 1; i < 10; i++) { const a = Math.PI + (i / 10) * Math.PI; pts.push([x + r + Math.cos(a) * r, y - h + r + Math.sin(a) * r]); } pts.push([x + w, y - h + r], [x + w, y]); return pts; }
function roundWin(c, x, y, w, h, lit = true, glow = 0.45) { const a = roundArch(x, y, w, h); paint(c, a, lit ? SA.win : '#120e1c'); inkLine(c, a.concat([a[0]]), 1.8, INK, x, false); if (lit && glow) halo(c, x + w / 2, y - h / 2, Math.max(w, h) * 1.6, '255,170,90', glow); }
// cửa sổ vuông nhỏ có bậu đá
function sqWin(c, x, y, s, lit = true) { boxInk(c, x, y, s, s, lit ? SA.win : '#120e1c', 1.8); inkLine(c, [[x - 3, y + 2], [x + s + 3, y + 2]], 3, '#5a5274'); if (lit) halo(c, x + s / 2, y - s / 2, s * 1.8, '255,170,90', 0.35); }
// cây ô liu: thân xoắn, tán thành từng chùm bạc
function oliveTree(c, x, y, h, sc = 1) {
  const tr = curve([[x, y], [x - 6 * sc, y - h * 0.25], [x + 8 * sc, y - h * 0.45], [x + 2 * sc, y - h * 0.6]], false, 6);
  inkLine(c, tr, 13 * sc, INK, x, false); inkLine(c, tr, 9 * sc, '#4a3a36', x, false);
  inkLine(c, curve([[x + 6 * sc, y - h * 0.42], [x + 26 * sc, y - h * 0.6], [x + 34 * sc, y - h * 0.7]], false, 5), 5 * sc, '#4a3a36', x + 1);
  [[0, -0.78, 0.34], [-0.3, -0.66, 0.26], [0.32, -0.7, 0.28], [0.12, -0.92, 0.24], [-0.16, -0.88, 0.2]].forEach(([dx, dy, r], i) => {
    const cl = curve(oval(x + dx * h, y + dy * h, r * h, r * h * 0.62, 12, 0.14, x + i), true, 4);
    paint(c, cl, i % 2 ? BL.olive : BL.oliveLit); inkLine(c, cl, 2, INK, i, false);
    for (let j = 0; j < 5; j++) { c.globalAlpha = 0.5; paint(c, curve(oval(x + dx * h + (j - 2) * r * h * 0.3, y + dy * h - r * h * 0.2 + (j % 2) * 6, 4, 2, 6, 0, j), true, 2), '#8a9aa0'); c.globalAlpha = 1; }
  });
}
// nhà đá vôi: móng ăn xuống đất, mái bằng có lan can, đầu xà gỗ, cửa thấp, cầu thang ngoài, đồ trên mái
function bethHouse(c, x, y, w, h, o = {}) {
  const fd = o.found || 16; paint(c, [[x - 8, y - 6], [x + w + 8, y - 6], [x + w + 10, y + fd], [x - 10, y + fd]], BL.found); inkLine(c, [[x - 8, y - 6], [x + w + 8, y - 6]], 2, INK, x); // bệ đá chìm vào đất
  for (let r = 0; r < fd / 18; r++) for (let q = 0; q < w / 40 + 1; q++) { c.globalAlpha = 0.5; inkLine(c, [[x - 4 + q * 40 + (r % 2) * 20, y + 8 + r * 18], [x + 30 + q * 40 + (r % 2) * 20, y + 8 + r * 18]], 1.4, '#1e1a30', q + r); c.globalAlpha = 1; }
  const wall = boxInk(c, x, y, w, h, BL.lime, 3);
  c.save(); c.beginPath(); c.rect(x, y - h, w, h); c.clip();
  paint(c, [[x + w * 0.74, y - h - 4], [x + w + 4, y - h - 4], [x + w + 4, y + 4], [x + w * 0.74, y + 4]], BL.limeSh);
  for (let r = 0; r < h / 22; r++) for (let q = 0; q < w / 38 + 1; q++) { c.globalAlpha = 0.28; inkLine(c, [[x + q * 38 + (r % 2) * 19, y - r * 22 - 4], [x + q * 38 + (r % 2) * 19 + 32, y - r * 22 - 4]], 1.2, '#24203a', q * 3 + r); c.globalAlpha = 1; }
  c.restore();
  // mái bằng: lan can thấp + đầu xà gỗ thò ra
  boxInk(c, x - 6, y - h, w + 12, 12, '#565072', 2.4);
  for (let i = 0; i < w / 34; i++) { const bx = x + 14 + i * 34; boxInk(c, bx, y - h + 22, 9, 8, BL.beam, 1.4); }
  // cửa gỗ thấp
  if (o.door != null) { const dx = x + w * o.door; boxInk(c, dx, y, 46, 74, BL.door, 2.6); inkLine(c, [[dx + 23, y - 74], [dx + 23, y]], 1.4, '#2a1c14'); boxInk(c, dx - 6, y - 74, 58, 8, '#6a6284', 1.8); }
  if (o.win) for (const [u, v] of o.win) sqWin(c, x + w * u, y - h * v, 20, true);
  // cầu thang đá ngoài tường lên mái
  if (o.stair) { // khối cầu thang đá đặc, chân chạm đất, leo dần vào tường tới mái
    const d = o.stair, sx = d > 0 ? x + w : x, L = 96, n = 7, sh = h / n, pts = [[sx, y + 2], [sx + d * L, y + 2]];
    for (let i = 0; i < n; i++) { const xo = sx + d * (L - i * L / n); pts.push([xo, y - (i + 1) * sh], [sx + d * (L - (i + 1) * L / n), y - (i + 1) * sh]); }
    paint(c, pts, '#47415f'); for (let i = 1; i < pts.length - 1; i++) inkLine(c, [pts[i], pts[i + 1]], 2, INK, i, false);
  }
  // đồ trên mái: chum đất, cuộn chiếu
  if (o.jar) { const jx = x + w * o.jar; blob(c, curve([[jx - 8, y - h - 12], [jx - 12, y - h - 30], [jx - 5, y - h - 40], [jx + 5, y - h - 40], [jx + 12, y - h - 30], [jx + 8, y - h - 12]], true, 4), '#7a4a34', 2, INK, jx, 3); }
  if (o.mat) { const mx = x + w * o.mat; blob(c, curve(oval(mx, y - h - 20, 22, 8, 10), true, 3), '#8a6a4a', 2, INK, mx, 3); }
  // tấm vải che trước cửa
  if (o.awning != null) { const ax = x + w * o.awning; const aw = [[ax - 10, y - 96], [ax + 66, y - 96], [ax + 76, y - 72], [ax + 56 + Math.sin(performance.now() * 0.002) * 2, y - 66], [ax, y - 70]]; paint(c, aw, o.awnCol || '#7a3a46'); for (let i = 0; i < 5; i++) inkLine(c, [aw[i], aw[(i + 1) % 5]], 2, INK, i, false); inkLine(c, [[ax - 10, y - 96], [ax - 10, y]], 2.4, BL.beam); inkLine(c, [[ax + 76, y - 72], [ax + 76, y]], 2.4, BL.beam); }
}
// tường bậc thang đá trên sườn đồi
function terrace(c, x, y, w) { boxInk(c, x, y + 40, w, 40, BL.found, 2); for (let q = 0; q < w / 30; q++) inkLine(c, [[x + q * 30, y + 20], [x + q * 30 + 26, y + 20]], 1.2, '#1e1a30', q); }
