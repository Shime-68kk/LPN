'use strict';
// TRANG THỨ CHÍN · CẢNH 2: PHỐ PHÉP LẠ — gom đội kéo xe
// Gáy sách bung, trang giấy cuộn lên thành cánh cửa: một con phố phép thuật phủ tuyết, nhà nghiêng ngả, cửa sổ vòm nhọn.
// Bốn cửa hiệu là bốn chương cũ hoá thành: thảm bay có ba lạc đà · hiệu len (cừu con đội mũ len che mắt) · mái nhà ven biển (chó Myra)
// · hiệu đàn (chuột nhắt trong ống đàn). Gom đủ tám bóng nhỏ thì đồ của các chương gắn lên xe, sang cảnh đua.
// Cũng có ở đây: drawCho9 (chó ngồi/chạy), drawDoi (xe trượt + cả đội kéo, dùng lại ở các cảnh sau).

const PH = { t0: 0, co: {}, doing: null, cam: null, keoCam: null, chuot: 0, cuu: 0, cho: 0, lacDa: 0, gan: 0, noiT: 0, r: [], ongXY: [300, 560] };
const PHO = { san: 700, via: 652 };
const SHOP = [ // bốn cửa hiệu: tâm x, rộng, cao, nghiêng, màu tường
  { x: 250, w: 330, h: 470, lean: -0.035, wall: '#4a3a52', wallSh: '#3a2c42', ten: 'Thảm bay' },
  { x: 620, w: 320, h: 520, lean: 0.03, wall: '#3e4458', wallSh: '#30364a', ten: 'Hiệu len' },
  { x: 985, w: 330, h: 330, lean: -0.02, wall: '#5a4a44', wallSh: '#463832', ten: '' },
  { x: 1360, w: 330, h: 500, lean: 0.035, wall: '#44384e', wallSh: '#342a3e', ten: 'Hiệu đàn' },
];
const DOI_X = { chuot: 470, lac: [560, 650, 740], cuu: 830, cho: 905, em: 990, anh: 1080 }; // chỗ đứng trong hàng kéo xe (trên phố)

// ---------- chó Myra: ngồi / chạy ----------
function drawCho9(c, x, y, s = 1, o = {}) {
  const now = performance.now() / 1000, run = o.run ? 1 : 0, dir = o.dir || 1, ph = now * 12;
  c.save(); c.translate(x, y - (run ? Math.abs(Math.sin(ph)) * 5 : 0)); c.scale(s * dir, s);
  c.globalAlpha = 0.4; paint(c, curve(oval(0, 2, 52, 7, 10), true, 3), '#0b0818'); c.globalAlpha = 1;
  const duoi = Math.sin(now * (o.vay ? 16 : 5)) * (o.vay ? 0.5 : 0.2);
  inkLine(c, curve([[-40, -38], [-58, -50 + duoi * 30], [-66, -66 + duoi * 40]], false, 5), 7, P4.dogSh);
  if (run) [[-30, 0], [-18, 1], [22, 2], [34, 3]].forEach(([u, i]) => { const sw = Math.sin(ph + i * 1.7) * 14; inkLine(c, [[u, -26], [u + sw, -2]], 8, P4.dog, i); inkLine(c, [[u + sw - 4, -2], [u + sw + 5, -2]], 5, INK, i); });
  else { [[24, 0], [36, 1]].forEach(([u, i]) => { inkLine(c, [[u, -30], [u + 2, -3]], 9, P4.dog, i); inkLine(c, [[u - 2, -3], [u + 8, -3]], 5, INK, i); }); blob(c, oval(-22, -14, 26, 16, 10), P4.dog, 2.6, INK, 4); }
  const than = curve(run ? oval(0, -36, 46, 18, 14, 0.02) : [[-40, -22], [-30, -52], [0, -62], [30, -56], [42, -30], [30, -12], [-30, -8]], true, 5);
  rim(c, than, 6); paint(c, than, P4.dog); within(c, than, () => paint(c, curve([[-60, -24], [60, -26], [60, 0], [-60, 0]], true, 4), P4.dogSh)); inkLine(c, than, 3.4, INK, 2, false);
  // đầu: mõm dài, tai cụp
  const hx = run ? 50 : 34, hy = run ? -56 : -76;
  const dau = curve([[hx - 20, hy - 6], [hx - 6, hy - 22], [hx + 14, hy - 20], [hx + 22, hy - 8], [hx + 38, hy - 2], [hx + 38, hy + 10], [hx + 14, hy + 14], [hx - 14, hy + 12]], true, 5);
  rim(c, dau, 6); paint(c, dau, P4.dog); inkLine(c, dau, 3.2, INK, 3, false);
  blob(c, curve([[hx - 10, hy - 14], [hx - 22, hy + 4], [hx - 14, hy + 18], [hx - 4, hy + 2]], true, 4), P4.dogSh, 2.4, INK, 4, 4);
  blob(c, oval(hx + 38, hy + 2, 5, 4, 8), '#241c26', 1.8, INK, 5);
  if (o.liem) blob(c, curve([[hx + 28, hy + 10], [hx + 40, hy + 14], [hx + 36, hy + 26], [hx + 28, hy + 20]], true, 3), '#e98a96', 1.6, INK, 6, 3);
  paint(c, curve(oval(hx + 8, hy - 6, 3, 3.6, 8), true, 3), '#1d1530'); c.fillStyle = '#fff'; c.beginPath(); c.arc(hx + 9, hy - 7.5, 1, 0, 6.283); c.fill();
  blob(c, curve([[hx - 16, hy + 10], [hx + 10, hy + 12], [hx + 8, hy + 18], [hx - 14, hy + 18]], true, 3), '#c8323c', 1.8, INK, 7, 3); // vòng cổ đỏ
  c.restore();
}
// mũ len to của người lính (chương 8): đội trên cừu con
function muLen(c, x, y, s, che = 1, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const m = curve([[-34, 4 + che * 14], [-36, -20], [-20, -40], [0, -46], [20, -40], [36, -20], [34, 4 + che * 14]], true, 5);
  paint(c, m, '#5c6a4a'); within(c, m, () => { for (let i = -40; i < 40; i += 9) inkLine(c, [[i, -50], [i + 3, 30]], 1.4, '#4a563c', i); });
  inkLine(c, m, 3, INK, 1, false);
  blob(c, curve([[-38, -4 + che * 14], [38, -4 + che * 14], [38, 10 + che * 14], [-38, 10 + che * 14]], true, 3), '#4a563c', 2.4, INK, 2, 3);
  blob(c, oval(0, -50, 9, 8, 9), '#6e7c58', 2.2, INK, 3);
  c.restore();
}
// thảm bay: đỏ rượu, viền vàng, tua hai đầu, gợn sóng
function thamBay(c, x, y, w, now) {
  const pts = [], pts2 = []; for (let i = 0; i <= 12; i++) { const u = i / 12, xx = x - w / 2 + u * w, yy = y + Math.sin(now * 0.004 + u * 6) * 6; pts.push([xx, yy]); pts2.push([xx + 6, yy + 16]); }
  const t = [...pts, ...pts2.reverse()];
  c.globalAlpha = 0.35; paint(c, curve(oval(x, y + 120, w * 0.4, 8, 10), true, 3), '#05040a'); c.globalAlpha = 1;
  paint(c, t, '#8e2c3c'); within(c, t, () => { inkLine(c, pts.map(([a, b]) => [a + 3, b + 5]), 2.4, '#e0b060'); for (let i = 1; i < 12; i += 2) paint(c, curve(oval(pts[i][0] + 3, pts[i][1] + 9, 6, 3, 6), true, 2), '#e0b060'); });
  inkLine(c, t, 2.6, INK, 1, false);
  [[pts[0], -1], [pts[pts.length - 1], 1]].forEach(([p, d]) => { for (let k = 0; k < 4; k++) inkLine(c, [[p[0], p[1] + 2 + k * 4], [p[0] + d * 12, p[1] + 4 + k * 4]], 1.6, '#e0b060'); });
}

// ---------- vẽ phố ----------
let BGP = null;
function bakePho() {
  const [cv, c] = layer(W, H), [cv2, c2] = layer(W, H), [cv3, c3] = layer(W, H); BGP = { nen: cv, nha: cv2, chi: cv3 };
  // trời: xanh đêm sâu, sáng dần về chân trời
  const g0 = c.createLinearGradient(0, 0, 0, 640); g0.addColorStop(0, '#060818'); g0.addColorStop(0.55, '#141a38'); g0.addColorStop(1, '#34345a'); c.fillStyle = g0; c.fillRect(0, 0, W, H);
  seed = 91; for (let i = 0; i < 220; i++) { const r = rnd() < 0.9 ? 0.8 + rnd() * 0.8 : 1.8; c.globalAlpha = 0.25 + rnd() * 0.7; c.fillStyle = rnd() > 0.8 ? '#ffe8c8' : '#e8ecff'; c.beginPath(); c.arc(rnd() * W, rnd() * 420, r, 0, 6.283); c.fill(); } c.globalAlpha = 1;
  // trăng: quầng lớn, mặt trăng có vết, mây mỏng vắt ngang
  sang(c, 1170, 70, 420, '170,190,255', 0.35); sang(c, 1170, 70, 160, '255,244,220', 0.6);
  const tg = c.createRadialGradient(1160, 60, 4, 1170, 70, 40); tg.addColorStop(0, '#fffaf0'); tg.addColorStop(1, '#e6dcc0'); c.fillStyle = tg; c.beginPath(); c.arc(1170, 70, 38, 0, 6.283); c.fill();
  c.globalAlpha = 0.18; [[1158, 60, 9], [1182, 78, 7], [1176, 54, 5], [1160, 84, 5]].forEach(([x, y, r]) => { c.fillStyle = '#9a8e78'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }); c.globalAlpha = 1;
  seed = 4; for (let i = 0; i < 5; i++) { c.globalAlpha = 0.18 + rnd() * 0.12; paint(c, curve(oval(900 + rnd() * 600, 90 + rnd() * 90, 140 + rnd() * 120, 6 + rnd() * 6, 12, 0.2, i), true, 4), '#8a90b8'); } c.globalAlpha = 1;
  // núi xa nhiều lớp + lâu đài trên vách
  paint(c, curve([[-20, 400], [160, 300], [380, 340], [560, 240], [700, 280], [900, 220], [1080, 300], [1300, 250], [1620, 320], [1620, 640], [-20, 640]], true, 6), '#161a36');
  lauDai(c, 985, 196, 0.5, 3, '#0e1028');
  sang(c, 985, 190, 260, '255,190,110', 0.25);
  paint(c, curve([[-20, 470], [240, 420], [520, 450], [760, 400], [1000, 440], [1300, 410], [1620, 450], [1620, 640], [-20, 640]], true, 6), '#1f2242');
  const sm = c.createLinearGradient(0, 380, 0, 560); sm.addColorStop(0, 'rgba(150,160,210,0)'); sm.addColorStop(1, 'rgba(150,160,210,.28)'); c.fillStyle = sm; c.fillRect(0, 380, W, 200);
  // mặt đường lát đá: viên đá cuội tròn, bắt sáng mép trên, xa nhỏ gần to
  paint(c, [[-20, PHO.via], [W + 20, PHO.via], [W + 20, H + 20], [-20, H + 20]], '#1e1c2c');
  seed = 13; for (let r = 0; r < 8; r++) { const yy = PHO.via + 16 + r * (14 + r * 4), hh = 10 + r * 4; for (let x = -40 + (r % 2) * 30; x < W + 40; x += 44 + r * 10) { const w2 = 18 + r * 4 + rnd() * 6, st = curve(oval(x + rnd() * 10, yy, w2, hh / 2, 10, 0.15, x + r), true, 3); const gr = c.createLinearGradient(0, yy - hh / 2, 0, yy + hh / 2); gr.addColorStop(0, '#4a4660'); gr.addColorStop(1, '#2a283a'); c.fillStyle = gr; c.fill(poly(st)); inkLine(c, st, 1.2, 'rgba(10,8,20,.8)', x, false); } }
  // vỉa hè đá + tuyết đọng
  tuongDa(c, [[-20, PHO.via - 14], [W + 20, PHO.via - 14], [W + 20, PHO.via + 8], [-20, PHO.via + 8]], '#3e3a50', 5, { bw: 70, bh: 22 });
  paint(c, curve([[-20, PHO.via - 14], [300, PHO.via - 22], [700, PHO.via - 16], [1100, PHO.via - 24], [1620, PHO.via - 16], [1620, PHO.via - 6], [-20, PHO.via - 6]], true, 6), '#dfe4f2');
  SHOP.forEach((sp, i) => shopFront(c2, sp, i));
  SHOP.forEach((sp, i) => { kinhChi(c2, sp.kinh, 200 + i, { chiNen: 1 }); kinhChi(c3, sp.kinh, 200 + i, { o: 30, vien: 6, chiKhung: 1 }); const [gx, gy] = sp.kinh[0]; paint(c3, [[gx - 10, gy], [gx + sp.w * 0.56 + 10, gy], [gx + sp.w * 0.56 + 8, gy + 12], [gx - 8, gy + 12]], '#3a2a24'); });
}
function shopFront(c, sp, i) {
  const b = PHO.via - 12, x0 = sp.x - sp.w / 2, x1 = sp.x + sp.w / 2, top = b - sp.h, nh = 4 + (i % 2) * 6;
  const P = (x, y) => [x + (b - y) * sp.lean, y];
  const tret = b - 180; // tầng trệt đá, trên là tầng gỗ nhô ra
  // tầng trệt: đá
  const da = [P(x0, b), P(x0, tret), P(x1, tret), P(x1, b)]; tuongDa(c, da, sp.wallSh === '#463832' ? '#5a4c48' : '#4a4458', 40 + i, { bw: 40, bh: 20 });
  inkKin(c, da, 3, INK, i, false);
  // các tầng trên: nhô ra hai bên, vữa + khung gỗ
  const tren = [P(x0 - nh, tret), P(x0 - nh, top), P(x1 + nh, top), P(x1 + nh, tret)];
  tuongVua(c, tren, sp.wall === '#3e4458' ? '#6a6c84' : sp.wall === '#5a4a44' ? '#7a6a60' : '#6e607a', 60 + i);
  const tang = top + 70, nTang = Math.max(1, Math.round((tret - top) / 170));
  for (let k = 0; k <= nTang; k++) { const yy = lerp(tret, top, k / nTang); goThanh(c, P(x0 - nh - 6, yy), P(x1 + nh + 6, yy), k === 0 ? 16 : 11); }
  [x0 - nh + 6, sp.x - sp.w * 0.06, sp.x + sp.w * 0.06, x1 + nh - 6].forEach((xx, k) => goThanh(c, P(xx, tret), P(xx, top), 10));
  for (let k = 0; k < nTang; k++) { const ya = lerp(tret, top, k / nTang), yb = lerp(tret, top, (k + 1) / nTang); goThanh(c, P(x0 - nh + 8, ya), P(x0 + sp.w * 0.18, yb), 7); goThanh(c, P(x1 + nh - 8, ya), P(x1 - sp.w * 0.18, yb), 7); }
  // cửa sổ tầng trên: kính chì vòm nhọn, bậu có tuyết
  for (let k = 0; k < nTang; k++) { const ya = lerp(tret, top, k / nTang) - 30; [x0 + sp.w * 0.3, x1 - sp.w * 0.3].forEach((wx, j) => { if (sp.h < 380 && j) return; const ww = 50, hh = 82, [ax] = P(wx, ya - hh);
    const v = curve([[ax - ww / 2, ya], [ax - ww / 2, ya - hh + 26], [ax - ww / 4, ya - hh + 6], [ax, ya - hh - 6], [ax + ww / 4, ya - hh + 6], [ax + ww / 2, ya - hh + 26], [ax + ww / 2, ya]], true, 4);
    kinhChi(c, v, 70 + i * 7 + k * 3 + j, { toi: (i + k + j) % 4 === 3, o: 11 });
    inkLine(c, [[ax, ya - hh - 4], [ax, ya]], 3, '#2e2024'); paint(c, [[ax - ww / 2 - 8, ya], [ax + ww / 2 + 8, ya], [ax + ww / 2 + 6, ya + 8], [ax - ww / 2 - 6, ya + 8]], '#2e2024'); paint(c, curve([[ax - ww / 2 - 8, ya + 1], [ax, ya - 6], [ax + ww / 2 + 8, ya + 1]], true, 3), '#e6ebf6');
    if ((i + k + j) % 4 !== 3) sang(c, ax, ya - hh / 2, 110, '255,190,110', 0.45); }); }
  // mái dốc: ngói đá xếp lớp, tuyết dày, cột băng
  const dinh = P(sp.x, top - 130 - (i % 2) * 34), mai = [P(x0 - nh - 26, top + 6), dinh, P(x1 + nh + 26, top + 6)];
  paint(c, mai, '#221c2a'); within(c, mai, () => { for (let y = top - 160; y < top + 10; y += 12) { inkLine(c, [[x0 - 80, y], [x1 + 80, y]], 1.2, 'rgba(0,0,0,.45)', y); for (let x = x0 - 80 + (y % 24); x < x1 + 80; x += 22) inkLine(c, [[x, y], [x, y + 11]], 1, 'rgba(0,0,0,.35)', x); } });
  inkKin(c, mai, 3, INK, i, false);
  const tuyet = curve([P(x0 - nh - 24, top + 4), [dinh[0], dinh[1] + 4], P(x1 + nh + 24, top + 4), P(x1 + nh - 6, top - 10), [dinh[0], dinh[1] + 26], P(x0 - nh + 4, top - 10)], true, 4);
  const gt = c.createLinearGradient(0, dinh[1], 0, top); gt.addColorStop(0, '#f6f8ff'); gt.addColorStop(1, '#bcc4dc'); c.fillStyle = gt; c.fill(poly(tuyet));
  seed = 80 + i; for (let k = 0; k < 9; k++) { const xx = lerp(x0 - nh, x1 + nh, (k + 0.5) / 9), [px] = P(xx, top + 6); const l = 8 + rnd() * 18; paint(c, [[px - 3, top + 4], [px + 3, top + 4], [px, top + 4 + l]], 'rgba(220,232,255,.85)'); }
  // ống khói đá
  const ox = x1 - 76, [opx] = P(ox, top - 60); tuongDa(c, [[opx, top - 10], [opx, top - 96], [opx + 36, top - 96], [opx + 36, top - 10]], '#4a4052', 90 + i, { bw: 18, bh: 12 }); inkMo(c, [[opx, top - 10], [opx, top - 96], [opx + 36, top - 96], [opx + 36, top - 10]], 2.6, INK, i);
  paint(c, [[opx - 5, top - 96], [opx + 41, top - 96], [opx + 41, top - 104], [opx - 5, top - 104]], '#2a2232'); paint(c, curve(oval(opx + 18, top - 106, 26, 7, 10), true, 3), '#e6ebf6');
  sp.khoi = [opx + 18, top - 110];
  // tủ kính tầng dưới (đồ trong tủ vẽ động ở tuKinh)
  const kx = x0 + 30, kw = sp.w * 0.56, ky = b - 150, [gx] = P(kx, ky);
  const vom = []; for (let k = 0; k <= 12; k++) { const a = Math.PI - (k / 12) * Math.PI; vom.push([gx + kw / 2 + Math.cos(a) * kw / 2, ky + 30 - Math.sin(a) * 40]); }
  sp.kinh = [[gx, b - 20], ...vom, [gx + kw, b - 20]];
  // cửa ra vào gỗ vòm, đinh tán, vòng gõ cửa
  const dx = x1 - 70, [ddx] = P(dx, b - 120), cua = [[ddx - 30, b], [ddx - 30, b - 100], ...Array.from({ length: 9 }, (_, k) => { const a = Math.PI - (k / 8) * Math.PI; return [ddx + Math.cos(a) * 30, b - 100 - Math.sin(a) * 26]; }), [ddx + 30, b]];
  const gd = c.createLinearGradient(ddx - 30, 0, ddx + 30, 0); gd.addColorStop(0, '#3a2620'); gd.addColorStop(0.5, '#563828'); gd.addColorStop(1, '#30201c'); c.fillStyle = gd; c.fill(poly(cua));
  within(c, cua, () => { for (let k = -2; k <= 2; k++) inkLine(c, [[ddx + k * 12, b], [ddx + k * 12, b - 130]], 1.4, 'rgba(0,0,0,.45)', k); [b - 30, b - 80].forEach((yy) => { inkLine(c, [[ddx - 30, yy], [ddx + 30, yy]], 4, '#1c1418'); for (let k = -2; k <= 2; k++) { c.fillStyle = '#8a7a60'; c.beginPath(); c.arc(ddx + k * 12, yy, 1.6, 0, 6.283); c.fill(); } }); });
  inkKin(c, cua, 3, INK, i, false);
  c.strokeStyle = '#c9a062'; c.lineWidth = 2.4; c.beginPath(); c.arc(ddx + 16, b - 56, 6, 0, 6.283); c.stroke();
  // giá sắt uốn để treo biển (biển treo vẽ động, đung đưa)
  if (sp.ten) { const [hx, hy] = P(x1 + nh, tret - 14); inkLine(c, [[hx, hy], [hx - 120, hy]], 3.4, '#1a1622'); inkLine(c, curve([[hx, hy + 30], [hx - 30, hy + 20], [hx - 40, hy + 4], [hx - 30, hy - 2], [hx - 22, hy + 6]], false, 5), 2.2, '#1a1622'); inkLine(c, curve([[hx - 50, hy], [hx - 62, hy - 14], [hx - 76, hy - 10], [hx - 72, hy - 2]], false, 5), 2, '#1a1622'); sp.bien = [hx - 82, hy]; }
}
// biển gỗ đung đưa trên giá sắt
function bienTreo(c, sp, i, now) {
  if (!sp.bien) return; const [hx, hy] = sp.bien, a = Math.sin(now * 0.0016 + i * 1.3) * 0.06;
  c.save(); c.translate(hx, hy); c.rotate(a);
  inkLine(c, [[-36, 0], [-36, 16]], 1.6); inkLine(c, [[36, 0], [36, 16]], 1.6);
  const bh = curve([[-62, 16], [62, 15], [64, 58], [-60, 60]], true, 3); const gg = c.createLinearGradient(0, 16, 0, 60); gg.addColorStop(0, '#7a5434'); gg.addColorStop(1, '#4e3220'); c.fillStyle = gg; c.fill(poly(bh));
  within(c, bh, () => { for (let k = 0; k < 4; k++) inkLine(c, [[-62, 24 + k * 10], [64, 22 + k * 10]], 1, 'rgba(0,0,0,.25)', k); });
  inkLine(c, bh, 2.6, INK, i, false); inkLine(c, curve([[-54, 22], [54, 21], [55, 53], [-53, 54]], true, 3), 1.2, 'rgba(232,196,120,.6)', i, false);
  text(c, sp.ten, 1, 47, 23, 0.95, 'center', '244,218,160', SERIF);
  c.restore();
}
// đồ trong tủ kính (vẽ mỗi khung vì có chuyển động)
function tuKinh(c, i, now) {
  const sp = SHOP[i], b = PHO.via - 12, x0 = sp.x - sp.w / 2, kx = x0 + 30 + (b - (b - 100)) * sp.lean, kw = sp.w * 0.56, cx = kx + kw / 2;
  if (i === 0) { for (let k = 0; k < 3; k++) { const yy = b - 60 - k * 16 + Math.sin(now * 0.003 + k) * 4; paint(c, curve([[cx - 60, yy], [cx + 60, yy - 2], [cx + 58, yy + 10], [cx - 58, yy + 12]], true, 3), ['#8e2c3c', '#2c5a6a', '#a87a2c'][k]); } } // thảm gấp tự phập phồng
  if (i === 1) { [[-40, 0], [0, 1], [40, 2]].forEach(([u, k]) => { const bob = Math.sin(now * 0.004 + k * 2) * 5; blob(c, oval(cx + u, b - 52 + bob, 20, 18, 10), ['#c8506a', '#e8d2a0', '#5c6a4a'][k], 2.2, INK, k); inkLine(c, curve([[cx + u - 14, b - 56 + bob], [cx + u, b - 44 + bob], [cx + u + 14, b - 58 + bob]], false, 4), 1.4, 'rgba(18,14,29,.5)'); }); const kim = Math.sin(now * 0.008) * 0.4; inkLine(c, [[cx + 60, b - 90], [cx + 60 + Math.sin(kim) * 30, b - 120]], 2.2, '#c9a062'); } // cuộn len tự nhún, kim đan tự đan
  if (i === 2) { for (let k = 0; k < 5; k++) orangeAt(c, cx - 50 + k * 24, b - 40 - (k % 2) * 16, 0.9); } // cam xếp tháp
  if (i === 3) { for (let k = 0; k < 6; k++) { const hh = 60 + k * 12, xx = cx - 50 + k * 18; const pp = [[xx - 7, b - 26], [xx - 7, b - 26 - hh], [xx + 7, b - 26 - hh], [xx + 7, b - 26]]; paint(c, pp, '#c9b088'); edges6(c, pp, 1.6); paint(c, curve(oval(xx, b - 26 - hh + 14, 4, 3, 6), true, 2), '#3a2a24'); } } // ống đàn
}

// ---------- xe trượt + cả đội (dùng chung các cảnh sau) ----------
// đủ: { lac: số lạc đà (0..3), cuu, cho, chuot, em, anh, do: đồ gắn (sao, lua, thong, bao) } ; run: đang chạy ; bay: đang bay (chân co)
function drawDoi(c, x, y, s, now, o = {}) {
  const run = o.run ? now / 140 : 0, bob = (k) => (o.bay ? Math.sin(now * 0.004 + k) * 6 : 0);
  c.save(); c.translate(x, y); c.scale(s, s);
  // dây cương vàng nối từ mũi xe tới hàng trước
  if (o.lac || o.cuu || o.cho) { inkLine(c, curve([[140, -40], [300, -60 + bob(0)], [520, -70 + bob(1)], [760, -64 + bob(2)]], false, 6), 2.4, '#e0b060'); }
  if (o.do && o.do.lua) { const f = 0.7 + 0.3 * Math.sin(now * 0.02); sang(c, -150, -10, 90, '255,150,60', 0.6 * f); blob(c, curve([[-150, 0], [-196, -6 - 20 * f], [-170, -30 * f - 10], [-150, -14]], true, 4), '#ffb04a', 2, INK, 1, 4); blob(c, [[-170, 4], [-130, 2], [-130, 18], [-170, 20]], '#7a5236', 2.4, INK, 2, 3); }
  drawXe9(c, 0, 0, 1, 0, o.do && o.do.bao ? 1 : 1);
  if (o.do && o.do.thong) { c.save(); c.translate(-118, -66); firTree(c, 0, 0, 70, { seed: 5, snow: 0.6 }); c.restore(); }
  if (o.ong !== false) drawOng(c, -20, -30, 0.62, { ngoi: 1, cuoi: o.cuoi, look: 0.5, vay: o.vay, mu: 0 });
  if (o.do && o.do.sao) { sang(c, 150, -46, 120 + 20 * Math.sin(now * 0.005), '255,236,170', 0.55); starAt(c, 150, -46, 9, 1); }
  if (o.chuot) drawMouse(c, 128, -38 + bob(3), 1, { sway: Math.sin(now * 0.006) * 0.15 });
  for (let k = 0; k < (o.lac || 0); k++) drawCamel(c, 280 + k * 150, -6 + bob(k + 4), 0.55, { step: run + k, cloth: ['#9c3c4a', '#2c5a6a', '#a87a2c'][k] });
  if (o.cuu) { drawSheep(c, 740, -4 + bob(8), 0.8, { step: run }); muLen(c, 760, -66 + bob(8), 0.55, 0, -0.1); }
  if (o.cho) drawCho9(c, 860, -2 + bob(9), 0.8, { run: !!o.run || !!o.bay, vay: 1 });
  if (o.em) drawEm(c, 960, 0 + bob(10), 0.7, { look: 0.5, step: run ? run * 1.4 : 0, lit: 0.4 });
  if (o.anh) anhDen(c, 1050, 0 + bob(11), 0.68, 1, { look: 0.4 });
  c.restore();
}

// ---------- CẢNH 2 ----------
Object.assign(KE_CHU, {
  'MJ-03': 'Ông già Noel vung tay một cái, gáy sách bung hẳn ra… Trang giấy cuộn lên như một cánh cửa, và bên kia là một con phố phép thuật phủ đầy tuyết.',
  'MJ-04': 'Ngôi sao làm đèn pha, cây thông đứng sau lưng xe, khúc gỗ lửa năm xưa nằm gọn dưới đuôi. Còn chiếc túi thư căng phồng thì làm ghế êm cho ông già Noel.',
});
SC.pho9 = {
  enter() {
    if (!BGP) bakePho();
    Object.assign(PH, { t0: performance.now(), lacDa: 0, cuu: 0, cho: 0, chuot: 0, gan: 0, doing: null, cam: null, keoCam: null, r: [], camBay: null, cuuMu: 0, choXuong: 0, chuotRa: 0, em: [560, 0], anh: [650, 0], ongXY: [260, 520] });
    J.ongXY = [260, 470]; J.noi = null; J.ho = [];
    keLoad(['MJ-03', 'MJ-04']); paperFlip(1);
    (async () => {
      await keP('MJ-03'); await waitMs(300);
      noi('Đếm kỹ nhé! Phải đủ tám bóng nhỏ phía trước thì xe mới chịu cất cánh.', 'ong'); await waitMs(J.noi.ms + 200);
      noi('Hai đứa là hai rồi, kiếm thêm sáu bạn nữa thôi!', 'ong'); await waitMs(J.noi.ms);
      hints(['chạm vào các bạn trên phố', 'lạc đà trên thảm bay · cừu con đội mũ · chó trên mái · ống đàn trong tủ kính'], 8);
    })();
  },
  leave() { hintsOff(); },
  draw(c, now, dt) {
    if (!BGP) bakePho();
    c.drawImage(BGP.nen, 0, 0);
    // cú đưa thư bay ngang qua trăng, mười bốn giây một lần
    { const u = ((now - PH.t0) % 14000) / 14000; if (u < 0.35) { const k = u / 0.35; cuBay(c, lerp(1500, 700, k), 100 - Math.sin(k * Math.PI) * 50 + Math.sin(now * 0.016) * 3, 0.9, now, Math.sin(k * Math.PI)); } }
    // nến bay lơ lửng trên mái phố
    for (let k = 0; k < 9; k++) nenBay(c, 120 + k * 172 + Math.sin(now * 0.0003 + k) * 20, 150 + (k % 3) * 34, 0.62 + (k % 2) * 0.12, now, k, 0.95);
    c.drawImage(BGP.nha, 0, 0);
    // khói ống khói cuộn lên, ánh trăng hắt
    SHOP.forEach((sp, i) => { if (!sp.khoi) return; for (let k = 0; k < 6; k++) { const u = ((now * 0.00018 + k / 6 + i * 0.13) % 1), r = 10 + u * 46; c.globalAlpha = (1 - u) * 0.35; paint(c, curve(oval(sp.khoi[0] + u * 70 + Math.sin(u * 5 + i) * 12, sp.khoi[1] - u * 170, r, r * 0.7, 10, 0.15, k), true, 4), '#9aa0c4'); } c.globalAlpha = 1; });
    // tủ kính: ánh vàng, đồ bên trong cử động, chì ô trám phủ ngoài
    SHOP.forEach((sp, i) => { if (sp.kinh) { within(c, sp.kinh, () => tuKinh(c, i, now)); const [gx, gy] = sp.kinh[0]; sang(c, gx + sp.w * 0.28, gy - 70, 190, '255,190,110', 0.55); sang(c, gx + sp.w * 0.28, PHO.via + 60, 170, '255,180,100', 0.3, 0.35); } });
    c.drawImage(BGP.chi, 0, 0); SHOP.forEach((sp, i) => bienTreo(c, sp, i, now));
    // đèn đường cổ tự thắp lần lượt
    [440, 800, 1170].forEach((lx, k) => denCo(c, lx, PHO.via - 4, 200, now, smooth(PH.t0 + 1500 + k * 700, PH.t0 + 2300 + k * 700, now), k));
    // thảm bay + ba lạc đà
    if (PH.lacDa < 2) { const tx = PH.camBay ? lerp(250, 640, ease(smooth(PH.camBay, PH.camBay + 2400, now))) : 250, ty = PH.camBay ? lerp(420, 690, ease(smooth(PH.camBay, PH.camBay + 2400, now))) : 420 + Math.sin(now * 0.002) * 10;
      const ngui = PH.lacDa === 1 ? 1 : 0;
      for (let k = 0; k < 3; k++) drawCamel(c, tx - 70 + k * 62, ty - 4, 0.32, { neck: ngui && k === 1 ? 0.8 : 0, cloth: ['#9c3c4a', '#2c5a6a', '#a87a2c'][k] });
      thamBay(c, tx, ty, 220, now); }
    // cừu con đội mũ len, cứ đâm vào cột đèn
    if (PH.cuu < 2) { const u = (now % 4000) / 4000, xx = PH.cuu ? lerp(800, DOI_X.cuu, smooth(PH.cuuT, PH.cuuT + 1200, now)) : 760 + Math.sin(u * Math.PI * 2) * 60, dir = PH.cuu ? -1 : Math.cos(u * Math.PI * 2) > 0 ? 1 : -1;
      const dung = !PH.cuu && Math.abs(xx - 820) < 4 && dir > 0;
      drawSheep(c, xx, PHO.san, 0.75, { step: now / 160, dir }); muLen(c, xx + dir * 18, PHO.san - 58, 0.5, PH.cuuMu ? 1 - smooth(PH.cuuMuT, PH.cuuMuT + 500, now) : 1, dir * 0.1);
      if (dung && !PH.dong) { PH.dong = now; knock(); } if (PH.dong && now - PH.dong > 1200) PH.dong = 0; }
    // chó Myra trên mái nhà thấp
    if (PH.cho < 2) { const r = SHOP[2], ry = PHO.via - 12 - r.h - 70;
      if (!PH.choXuong) drawCho9(c, r.x - 30, ry + 6, 0.8, { vay: PH.camBay2 ? 1 : 0, dir: -1 });
      else { const u = smooth(PH.choXuong, PH.choXuong + 1600, now); drawCho9(c, lerp(r.x - 30, DOI_X.cho, u), lerp(ry + 6, PHO.san, u) - Math.sin(u * Math.PI) * 120, 0.8, { run: 1, dir: -1, liem: u > 0.9 }); } }
    // chuột nhắt ló ra khỏi ống đàn
    if (PH.chuot < 2) { const r = SHOP[3], b = PHO.via - 12, cx = r.x - 30;
      if (PH.chuotRa) { const u = smooth(PH.chuotRa, PH.chuotRa + 600, now); drawMouse(c, PH.keoChuot ? PH.keoChuot[0] : cx - 20, PH.keoChuot ? PH.keoChuot[1] : b - 120 - u * 30, 1.3, { sway: Math.sin(now * 0.01) * 0.2 }); }
      else if (Math.sin(now * 0.0015) > 0.7) { c.save(); c.globalAlpha = 0.9; inkLine(c, [[cx - 24, b - 108], [cx - 20, b - 116]], 3); inkLine(c, [[cx - 14, b - 108], [cx - 12, b - 116]], 3); c.restore(); } }
    // xe trượt + đội đã gom (đứng trên phố, quay sang phải)
    const doi = { lac: PH.lacDa >= 2 ? 3 : 0, cuu: PH.cuu >= 2, cho: PH.cho >= 2, chuot: PH.chuot >= 2, em: 0, anh: 0, do: PH.gan ? { sao: now > PH.gan, lua: now > PH.gan + 1200, thong: now > PH.gan + 2400, bao: 1 } : null, cuoi: J.cuoi && now < J.cuoi, vay: J.vay && now < J.vay };
    drawDoi(c, 300, PHO.san + 20, 0.62, now, doi);
    PH.ongXY = [300 - 20 * 0.62, PHO.san - 60]; J.ongXY = [290, PHO.san - 110];
    // hai bé đứng trong hàng
    drawEm(c, DOI_X.em - 60 + (PH.vayNo ? Math.sin(now * 0.02) * 6 : 0), PHO.san, 0.72, { look: -0.3, lit: 0.3 });
    anhDen(c, DOI_X.anh - 40, PHO.san, 0.7, -1, { look: -0.4 });
    if (PH.liemAnh && now - PH.liemAnh < 1800) { c.globalAlpha = 1 - (now - PH.liemAnh) / 1800; paint(c, curve(oval(DOI_X.anh - 44, PHO.san - 132, 18, 8, 8), true, 3), 'rgba(220,240,255,.8)'); c.globalAlpha = 1; }
    // quả cam đang bay
    if (PH.cam) { const u = (now - PH.cam.t) / 700; if (u >= 1) { PH.cam = null; choBat(); } else { const [a, b2] = PH.cam.tu, [x2, y2] = PH.cam.den; orangeAt(c, lerp(a, x2, u), lerp(b2, y2, u) - Math.sin(u * Math.PI) * 140, 1.1); } }
    if (PH.keoCam) orangeAt(c, PH.keoCam[0], PH.keoCam[1], 1.2);
    // bao cam trên xe: chỗ lấy cam
    if (PH.cho < 2) { orangeAt(c, 210, PHO.san - 70, 1.1); orangeAt(c, 232, PHO.san - 76, 1.1); }
    // tuyết
    for (let q = 0; q < 80; q++) { const sx = ((q * 137 + now * 0.012 * (1 + (q % 3) * 0.3)) % (W + 100)) - 50, sy = ((q * 211 + now * 0.03 * (1 + (q % 4) * 0.2)) % (H + 40)) - 20; c.globalAlpha = 0.3 + (q % 3) * 0.15; paint(c, curve(oval(sx, sy, 1.6 + (q % 3), 1.6 + (q % 3), 6), true, 2), '#eef2ff'); } c.globalAlpha = 1;
    suong(c, 'pho', PHO.via - 150, 260, 0.012, 0.55, now); suong(c, 'pho2', PHO.via - 40, 200, -0.02, 0.4, now, '200,205,235');
    bui(c, now, 34, 0, 160, W, 560, '255,214,150', 0.9);
    darkness(c, 0.32, [{ x: 474, y: 430, r: 300, a: 0.8 }, { x: 834, y: 430, r: 300, a: 0.8 }, { x: 1204, y: 430, r: 300, a: 0.8 }, ...SHOP.map((sp) => ({ x: sp.x, y: PHO.via - 120, r: 260, a: 0.7 })), { x: 300, y: PHO.san - 60, r: 300, a: 0.6 }, { x: 800, y: 300, r: 200, a: 0.3 }], '8,8,24');
    // bộ đếm: tám chấm nhỏ dưới chân
    const du = 2 + (PH.lacDa >= 2 ? 3 : 0) + (PH.cuu >= 2) + (PH.cho >= 2) + (PH.chuot >= 2);
    for (let k = 0; k < 8; k++) { const on = k < du, x = 1240 + k * 30; if (on) lap(c, x, 176, 3.2 + 0.6 * Math.sin(now * 0.004 + k), 0.95); else { c.strokeStyle = 'rgba(255,226,190,.35)'; c.lineWidth = 1.4; c.beginPath(); c.arc(x, 176, 5, 0, 6.283); c.stroke(); } }
    text(c, 'tám bóng nhỏ kéo xe', 1345, 150, 22, 0.55, 'center', '255,226,206');
    veHo(c, now); veNoi(c, now);
    vignette(c, 0.55); grain(c, 0.4);
  },
  down(p) {
    PH.press = p;
    if (PH.cho < 2 && !PH.cam && dist(p, [222, PHO.san - 72]) < 60 * TAY) { PH.keoCam = p.slice(); hintsOff(); }
    if (PH.chuotRa && PH.chuot < 2 && dist(p, [SHOP[3].x - 50, PHO.via - 150]) < 80 * TAY) { PH.keoChuot = p.slice(); }
  },
  move(p, b) { if (!b) return; if (PH.keoCam) PH.keoCam = p.slice(); if (PH.keoChuot) PH.keoChuot = p.slice(); },
  up(p, moved) {
    if (PH.keoCam) { const tu = PH.keoCam; PH.keoCam = null; const r = SHOP[2]; if (p && tu[1] < PHO.san - 120 || p && dist(p, [r.x, PHO.via - 400]) < 260) { PH.cam = { t: performance.now(), tu, den: [r.x - 10, PHO.via - 12 - r.h - 130] }; whoosh(0); } else noi('Ném cam lên mái cho chú chó kìa!', 'ong', 1800); return true; }
    if (PH.keoChuot) { const q = PH.keoChuot; PH.keoChuot = null; if (q[0] < 600) { PH.chuot = 2; lucLac(0.6); hoHo(J.ongXY[0] + 80, J.ongXY[1] - 30, 0.5, 'nho'); xongMot('Chú chuột từng làm hỏng cây đàn năm xưa đấy hả? Thôi không phạt đâu, cho làm nhạc trưởng luôn!'); } else noi('Kéo chú chuột ra mũi xe nào!', 'ong', 1600); return true; }
    if (!p || moved) return true;
    if (PH.busy) return true;
    // lạc đà trên thảm bay: bé tím vẫy nơ
    if (PH.lacDa === 0 && dist(p, [250, 400]) < 150) { PH.lacDa = 1; PH.vayNo = 1; hintsOff(); lacDa(); return true; }
    // cừu: chạm mũ len
    if (PH.cuu === 0 && Math.abs(p[0] - 780) < 120 && p[1] > PHO.san - 140 && p[1] < PHO.san + 20) { PH.cuuMu = 1; PH.cuuMuT = performance.now(); PH.cuu = 1; PH.cuuT = performance.now() + 500; burst(ac.currentTime, 0.15, 'highpass', 2500, 0.6, 0.04); setTimeout(() => { PH.cuu = 2; xongMot('A, anh bạn nhỏ này quen lắm! Vành mũ gọn rồi, thấy đường rồi, nhảy lên hàng nào!'); }, 1500); return true; }
    // chó trên mái: gợi ý ném cam
    if (PH.cho < 2 && dist(p, [SHOP[2].x - 30, PHO.via - 12 - SHOP[2].h - 100]) < 110) { PH.camBay2 = 1; noi('Chú ấy thích cam lắm. Lấy cam trong bao trên xe, kéo ném lên mái xem!', 'ong', 2600); return true; }
    // ống đàn: chuột ló ra
    if (PH.chuot === 0 && dist(p, [SHOP[3].x - 30, PHO.via - 100]) < 110 * TAY) { PH.chuotRa = performance.now(); PH.chuot = 1; glass(ac.currentTime, 79, 0.05, 2); glass(ac.currentTime + 0.2, 83, 0.04, 2); setTimeout(() => noi('Có ai trong ống đàn kìa! Kéo chú ấy ra mũi xe đi!', 'ong', 2200), 600); return true; }
    // chạm ông: mỗi lần cười một kiểu
    if (dist(p, [300, PHO.san - 70]) < 110 * TAY) { const nho = PH.cho < 2 && !PH.choXuong; J.cuoi = performance.now() + 1200; hoHo(J.ongXY[0] + 60, J.ongXY[1] - 20, nho ? 0.5 : 0.8, nho ? 'nho' : 'to'); return true; }
    return true;
  },
};
async function lacDa() {
  PH.busy = 1;
  await waitMs(500); noi('Ơ kìa, lạc đà sa mạc mà chịu kéo xe tuyết à?', 'ong', 2000); await waitMs(2100);
  PH.camBay = performance.now(); await waitMs(1400);
  noi('Ơ!', 'anh', 900, [DOI_X.anh - 40, PHO.san - 130]); PH.liemAnh = performance.now(); burst(ac.currentTime, 0.25, 'bandpass', 900, 1, 0.05); await waitMs(1100);
  PH.vayNo = 0; PH.lacDa = 2; PH.busy = 0;
  xongMot('Chỉ cần vẫy chiếc nơ hồng, lạc đà mê nơ chạy tót vào hàng, kéo theo cả hai bạn nữa!');
}
function choBat() { PH.cho = 1; crunch(); PH.choXuong = performance.now(); setTimeout(() => { PH.cho = 2; xongMot('Chà, còn biết mang sẵn cam ăn dọc đường nữa! Quá chu đáo!'); }, 1700); }
async function xongMot(loi) {
  lucLac(0.7); noi(loi, 'ong'); J.cuoi = performance.now() + 1500;
  const du = (PH.lacDa >= 2 ? 3 : 0) + (PH.cuu >= 2) + (PH.cho >= 2) + (PH.chuot >= 2);
  if (du < 6 || PH.gan) return;
  PH.gan = performance.now() + 99999; await waitMs(J.noi.ms + 400); hintsOff();
  hoHo(J.ongXY[0] + 80, J.ongXY[1] - 20, 1, 'to'); J.cuoi = performance.now() + 2500; await waitMs(1600);
  PH.gan = performance.now(); glass(ac.currentTime, 84, 0.05, 3); await waitMs(1200); whoosh(0); await waitMs(1200); lucLac(1);
  await keP('MJ-04'); LUU.set('j2', Date.now());
  noi('Đủ đội rồi! Giáng sinh năm nay phải ồn ào nhất từ trước tới giờ!', 'ong', 2600); await waitMs(2800);
  if (SC.khep9) go('khep9', 1800); else if (SC.dua9) go('dua9', 1800); else { J.xong = performance.now(); go('chuong9', 1200); }
}
