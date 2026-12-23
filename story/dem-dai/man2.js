'use strict';
// CHƯƠNG 2 · NGÔI SAO LẠ (phương Đông, hơn hai nghìn năm trước)
// Nhịp: lật trang hai → người gác đèn đứng trên đồi cát, người chơi vuốt ngọn đèn lên trời: ngôi sao lạ bật sáng
// → bé tím đi cùng đoàn lạc đà qua sa mạc (lạc đà cứ ngửi cái nơ) → mây che sao, tối hẳn: rọi đèn tìm hàng dấu chân
// còn mới (dấu cũ đã bị gió làm nhoè) → giếng nước: sao hiện trong lòng giếng, mây tan, nhạc "Dreamsand"
// → ngôi sao dừng trên một thị trấn nhỏ → trang sách: ngôi sao đậu lên đỉnh cây thông → móc câu mực hồng cho đêm mai.
// Chữ trong cảnh: nháp Claude viết, chờ anh Quang duyệt.

const P2 = {
  sky: '#121733', sky2: '#1a2042', sky3: '#232a52', far: '#2a2a4c', far2: '#33305a', mid: '#3d3560', mid2: '#4a3f68',
  sand: '#55456a', sandSh: '#43375a', sandLit: '#b98c74', sandHot: '#e2b48a',
  camel: '#86685a', camelSh: '#644c48', camelLit: '#c9967a', wall: '#2c2744', wallLit: '#5e4a5c',
};
const WELL = 2780, TOWN = 3900, CLOUD_AT = 1820, PRINT0 = 1960;
const M2 = {
  phase: 'di', wx: 560, tx: 560, step: 0, lastStep: 0, cam: 0, t0: 0,
  starK: 0, cloud: 0, bowHold: 0, sniff: 0, sniffNext: 0, prints: [], spot: null, said: {}, reflect: 0, ripple: 1, wellOpen: 0,
  townK: 0, starX: 0, starY: 0, mus: null, end: 0, camels: [0, 0, 0],
};
// dấu chân: thật (mới, sắc cạnh) đi thành một hàng tới giếng; dấu cũ (nhoè) rải lạc hướng
(function makePrints() {
  let x = PRINT0, i = 0;
  while (x < WELL - 60) { M2.prints.push({ x, side: i % 2, fresh: true, seen: 0 }); x += 46 + (i % 3) * 6; i++; }
  for (let k = 0; k < 14; k++) M2.prints.push({ x: PRINT0 + 80 + k * 52 + (k % 2) * 20, side: k % 2, fresh: false, seen: 0, dy: 34 + (k % 3) * 8 });
})();
const gY2 = (wx) => 716 + Math.sin(wx * 0.0042) * 16 + Math.sin(wx * 0.0113 + 1) * 7;

// ---------- vẽ sẵn: trời, cồn cát xa và giữa (lặp vòng) ----------
let BG2 = null;
function bakeM2() {
  seed = 33; BG2 = {};
  const [sky, s] = layer(); BG2.sky = sky;
  s.fillStyle = P2.sky; s.fillRect(0, 0, W, H);
  paint(s, curve([[0, 330], [500, 300], [1000, 320], [1600, 296]], false, 8).concat([[1600, 900], [0, 900]]), P2.sky2);
  paint(s, curve([[0, 470], [600, 452], [1100, 466], [1600, 448]], false, 8).concat([[1600, 900], [0, 900]]), P2.sky3);
  for (let i = 0; i < 420; i++) {
    const x = rnd() * W, y = rnd() * 560, v = rnd();
    if (v > 0.965) { inkLine(s, [[x - 4, y], [x + 4, y]], 2, '#efe9ff', i); inkLine(s, [[x, y - 4], [x, y + 4]], 2, '#efe9ff', i + 1); }
    else { s.fillStyle = v > 0.7 ? '#d8d2f6' : '#7f7aac'; s.beginPath(); s.arc(x, y, 0.7 + v * 1.3, 0, 6.283); s.fill(); }
  }
  // dải ngân hà mờ
  for (let i = 0; i < 260; i++) { const u = rnd(), x = 160 + u * 1300 + (rnd() - 0.5) * 160, y = 20 + u * 480 + (rnd() - 0.5) * 120; s.fillStyle = '#a8a4dc'; s.globalAlpha = 0.25 + rnd() * 0.35; s.beginPath(); s.arc(x, y, 0.6 + rnd(), 0, 6.283); s.fill(); } s.globalAlpha = 1; // ngân hà: một dải sao li ti dày hơn
  const strip = (h0, amp, col, col2, ink, ph) => {
    const [cv2, d] = layer(3200, H);
    const pts = []; for (let x = 0; x <= 3200; x += 100) pts.push([x, h0 + Math.sin((x / 3200) * Math.PI * 2 * 3 + ph) * amp + Math.sin((x / 3200) * Math.PI * 2 * 7 + ph * 2) * amp * 0.35]);
    const top = curve(pts, false, 6); paint(d, top.concat([[3200, H], [0, H]]), col);
    // sườn khuất gió tối hơn: mảng phẳng
    for (let k = 0; k < 9; k++) { const x0 = (k + 0.3) * 355; d.globalAlpha = 0.6; paint(d, curve([[x0, h0 + 20], [x0 + 90, h0 - amp * 0.4], [x0 + 200, h0 + 40], [x0 + 120, h0 + 120]], true, 5), col2); d.globalAlpha = 1; }
    d.globalAlpha = 0.35; inkLine(d, top.map(([x, y]) => [x, y + 4]), 2.2, '#8a7aa8', ph + 1); d.globalAlpha = 1; // viền trăng trên sống cát
    if (ink) inkLine(d, top, 2.4, ink, ph);
    return cv2;
  };
  BG2.far = strip(520, 26, P2.far, P2.far2, null, 1);
  BG2.mid = strip(600, 34, P2.mid, P2.mid2, '#16122a', 2);
}
function drawStrip(c, img, par) { if (dai20(c, img === BG2.far ? 'e2xa' : 'e2giua', par)) return; const o = -((M2.cam * par) % 3200 + 3200) % 3200; c.drawImage(img, o, 0); c.drawImage(img, o + 3200, 0); }

// ---------- thành của các nhà thông thái (đầu đường) ----------
function drawCity(c, sx) {
  if (co20('d2')) { lop9(c, 'e2cung', sx - 330, gY2(0) + 4 - 540); return; }
  if (!CUNG) bakeCung(); c.drawImage(CUNG, sx - 330, gY2(0) + 4 - 540); return;
  const y = gY2(0) - 4;
  const blocks = [[-260, 140, 200], [-120, 110, 150], [0, 150, 120], [120, 90, 170], [200, 130, 100]];
  blocks.forEach(([x, w, h], i) => {
    const b = blob(c, [[sx + x, y], [sx + x, y - h], [sx + x + w, y - h - 2], [sx + x + w, y]], P2.wall, 3, INK, i, 1);
    within(c, b, () => { paint(c, [[sx + x + w * 0.7, y - h - 10], [sx + x + w + 10, y - h - 10], [sx + x + w + 10, y + 10], [sx + x + w * 0.7, y + 10]], P2.wallLit); });
    [[0.3, 0.5], [0.62, 0.28]].forEach(([u, v], k) => { if ((i + k) % 2) return; const wx = sx + x + w * u, wy = y - h * (1 - v); paint(c, [[wx, wy], [wx + 12, wy], [wx + 12, wy + 18], [wx, wy + 18]], '#ffc070'); halo(c, wx + 6, wy + 9, 40, '255,170,90', 0.5); });
  });
  // tháp ngắm sao: mái vòm, một khe sáng
  const tx = sx + 40, ty = y - 150;
  const t = blob(c, [[tx, ty], [tx, ty - 150], [tx + 70, ty - 150], [tx + 70, ty]], P2.wall, 3.2, INK, 7, 1);
  within(c, t, () => paint(c, [[tx + 48, ty - 160], [tx + 80, ty - 160], [tx + 80, ty + 10], [tx + 48, ty + 10]], P2.wallLit));
  blob(c, curve([[tx - 6, ty - 148], [tx + 10, ty - 196], [tx + 35, ty - 210], [tx + 60, ty - 196], [tx + 76, ty - 148]], true, 6), '#3a3256', 3, INK, 8, 4);
  inkLine(c, [[tx + 40, ty - 200], [tx + 74, ty - 236]], 3, '#8a7a9a'); // ống nhòm sao
  paint(c, [[tx + 30, ty - 110], [tx + 42, ty - 110], [tx + 42, ty - 84], [tx + 30, ty - 84]], '#ffc070'); halo(c, tx + 36, ty - 97, 50, '255,170,90', 0.5);
}
// ---------- thị trấn nhỏ ở cuối đường ----------
function drawTown(c, sx, k) {
  if (k <= 0) return;
  if (co20('d2')) { c.save(); c.globalAlpha *= k; c.translate(sx - 392, 600 - 352 + 24); c.scale(0.8, 0.8); lop9(c, 'e2tran', 0, 0); c.restore(); return; }
  if (!THITRAN) bakeThiTran(); c.globalAlpha = k; c.drawImage(THITRAN, sx - 392, 600 - 352 + 24, 784, 352); c.globalAlpha = 1; return;
  c.globalAlpha = k; const y = 560;
  [[-120, 60, 40], [-60, 44, 56], [-10, 70, 34], [60, 40, 48], [100, 64, 30], [160, 50, 42]].forEach(([x, w, h], i) => {
    paint(c, [[sx + x, y], [sx + x, y - h], [sx + x + w, y - h], [sx + x + w, y]], '#2a2442');
    if (i % 2 === 0) { paint(c, [[sx + x + w * 0.4, y - h * 0.6], [sx + x + w * 0.4 + 6, y - h * 0.6], [sx + x + w * 0.4 + 6, y - h * 0.6 + 8], [sx + x + w * 0.4, y - h * 0.6 + 8]], '#ffc070'); }
  });
  inkLine(c, [[sx - 140, y], [sx + 230, y]], 2, '#16122a');
  c.globalAlpha = 1;
}
// ---------- ngôi sao lạ: bốn cánh dài, lấp lánh ----------
function drawStar(c, x, y, k, now) {
  if (k <= 0) return;
  const tw = 1 + 0.08 * Math.sin(now * 0.004) + 0.04 * Math.sin(now * 0.011);
  if (sao20(c, x, y, k, now)) return;
  halo(c, x, y, 120 * k, '255,236,190', 0.4 * k);
  c.save(); c.translate(x, y); c.globalAlpha = k;
  const ray = (len, w, a) => { c.save(); c.rotate(a); paint(c, curve([[0, -w], [len * 0.4, -w * 0.3], [len, 0], [len * 0.4, w * 0.3], [0, w]], true, 4), '#fff6dc'); c.restore(); };
  [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((a, i) => ray((i % 2 ? 70 : 120) * k * tw, 7, a));
  [Math.PI / 4, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].forEach((a) => ray(34 * k * tw, 4, a));
  paint(c, curve(oval(0, 0, 11, 11, 12), true, 3), '#ffffff');
  c.restore(); c.globalAlpha = 1;
}
// ---------- lạc đà (nhìn ngang, quay phải), người cưỡi trùm áo ----------
function drawCamel(c, x, y, s, o = {}) {
  if (co20('d2')) return lacDa20(c, x, y, s, o);
  const st = o.step || 0, nk = o.neck || 0, lit = o.lit || 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.globalAlpha = 0.4; paint(c, curve(oval(0, 2, 110, 10, 12), true, 4), '#0b0818'); c.globalAlpha = 1;
  // chân: bốn chân dài, khớp gối, bước so le
  const leg = (bx, ph, back) => { const sw = Math.sin(st + ph) * 16, lift = Math.max(0, Math.sin(st + ph)) * 10; const knee = [bx + sw * 0.4 + 6, -56 - lift * 0.4], foot = [bx + sw, -lift]; inkLine(c, [[bx, -104], knee, foot], 14, INK, ph); inkLine(c, [[bx, -104], knee, foot], 9, back ? P2.camelSh : P2.camel, ph); blob(c, oval(foot[0] + 4, foot[1] - 3, 10, 5, 8), back ? P2.camelSh : P2.camel, 2.2, INK, ph); };
  leg(-58, Math.PI, true); leg(52, 0, true); leg(-44, 0, false); leg(66, Math.PI, false);
  // cổ (vẽ dưới thân): cong ra trước, hạ xuống khi ngửi
  const hx = lerp(150, 118, nk), hy = lerp(-206, -112, nk);
  const neck = curve([[66, -128], [lerp(104, 110, nk), lerp(-150, -126, nk)], [lerp(128, 116, nk), lerp(-186, -118, nk)], [hx - 8, hy + 6]], false, 6);
  inkLine(c, neck, 30, INK, 2, false); inkLine(c, neck, 23, P2.camel, 2, false);
  // thân + bướu
  const body = curve([[-92, -116], [-78, -146], [-46, -170], [-12, -184], [20, -170], [52, -150], [84, -138], [92, -112], [64, -96], [-40, -94], [-84, -100]], true, 6);
  paint(c, body, P2.camel);
  within(c, body, () => { paint(c, [[-100, -110], [100, -110], [100, -80], [-100, -80]], P2.camelSh); if (lit) { c.globalAlpha = lit; paint(c, curve([[-30, -186], [20, -178], [60, -150], [20, -160]], true, 4), P2.camelLit); c.globalAlpha = 1; } });
  inkLine(c, body, 4.2, INK, 3, false);
  // đuôi
  inkLine(c, curve([[-90, -112], [-100, -96], [-98, -76]], false, 4), 3.4, INK);
  // đầu
  c.save(); c.translate(hx, hy); c.rotate(lerp(0.05, 0.55, nk));
  const head = blob(c, curve([[-12, -10], [14, -12], [34, -6], [40, 4], [30, 12], [-6, 10], [-16, 2]], true, 4), P2.camel, 3.4, INK, 4, 3);
  within(c, head, () => paint(c, [[-20, 4], [44, 4], [44, 16], [-20, 16]], P2.camelSh));
  inkLine(c, [[-6, -10], [-12, -20]], 3, INK); // tai
  const blink = (Math.floor(performance.now() / 2600) % 3 === 0 && performance.now() % 2600 < 140);
  if (blink) inkLine(c, [[2, -3], [10, -3]], 2.2, INK); else { paint(c, curve(oval(6, -3, 3.4, 3.8, 8), true, 3), INK); inkLine(c, [[0, -8], [12, -9]], 2, INK); } // mắt, mi dài
  inkLine(c, [[36, 2], [40, 6]], 2, INK); // lỗ mũi
  c.restore();
  // yên: chăn đỏ có tua, bọc hành lý
  const bl = blob(c, [[-48, -172], [-6, -192], [34, -176], [40, -128], [-52, -124]], o.cloth || '#9c3c4a', 3, INK, 5, 4);
  within(c, bl, () => { inkLine(c, [[-60, -142], [50, -146]], 2.6, '#e0b060'); });
  for (let i = -46; i < 40; i += 10) inkLine(c, [[i, -124], [i + 1, -114]], 2, '#e0b060', i);
  blob(c, curve(oval(-62, -136, 16, 20, 10), true, 4), '#5a4a3a', 2.6, INK, 6, 4);
  if (o.rider) { // người cưỡi: trùm áo kín, không thấy mặt
    const r = curve([[-34, -176], [-30, -230], [-14, -262], [4, -270], [18, -252], [24, -210], [28, -176]], true, 6);
    paint(c, r, o.rider); within(c, r, () => { c.globalAlpha = 0.5; paint(c, [[10, -280], [40, -280], [40, -170], [10, -170]], '#00000040'); c.globalAlpha = 1; });
    inkLine(c, r, 3.6, INK, 7, false);
    blob(c, curve(oval(10, -244, 8, 10, 10), true, 3), '#06040c', 2, INK, 8, 3);
    if (o.gift) { blob(c, [[20, -196], [40, -196], [40, -180], [20, -180]], '#c99a4a', 2.2, INK, 9, 1); halo(c, 30, -190, 26, '255,210,140', 0.4); }
  }
  // đèn treo bên yên
  if (o.lamp) { inkLine(c, [[36, -150], [46, -132]], 1.8); drawLantern(c, 48, -118, 0.6, '255,196,110', 0.9); }
  c.restore();
}
// ---------- dấu chân ----------
function drawPrint(c, x, y, p, a) {
  if (a <= 0) return;
  c.globalAlpha = a;
  const dx = p.side ? 7 : -7, yy = y + (p.dy || 0) + (p.side ? 6 : -2);
  if (p.fresh) { // mới: sắc cạnh, bóng in rõ
    blob(c, curve(oval(x + dx, yy, 15, 5.5, 10, 0.05, p.x), true, 4), '#2a2140', 1.6, '#16102a', p.x, 3);
    paint(c, curve(oval(x + dx + 2, yy - 2, 10, 2.4, 8), true, 3), P2.sandHot);
  } else { // cũ: gió đã san gần phẳng, chỉ còn vệt nhoè
    c.globalAlpha = a * 0.5; paint(c, curve(oval(x + dx, yy, 18, 6, 10, 0.25, p.x), true, 4), '#3e3254');
  }
  c.globalAlpha = 1;
}

// ---------- âm thanh ----------
const A2 = { wind: null, sand: null };
function sand2Start() {
  if (A2.wind) return;
  A2.wind = loopNoise(0.0001, 'bandpass', 700, 0.6, 1); ramp(A2.wind.g.gain, 0.04, 5);
  A2.sand = loopNoise(0.0001, 'bandpass', 3200, 0.9, 1.3); ramp(A2.sand.g.gain, 0.012, 5);
  loadMus('dreamsand');
}
const starChime = () => { const t = ac.currentTime; [76, 81, 83, 88].forEach((m, i) => glass(t + i * 0.22, m, 0.06, 4, 0.9)); tone(t, 110, 110, 0.06, 3, 'sine'); };
const sandStep = () => { const t = ac.currentTime; burst(t, 0.08, 'bandpass', R(2200, 3200), 0.7, 0.12); burst(t + 0.02, 0.05, 'lowpass', 400, 1, 0.06); };
const snort = () => { const t = ac.currentTime; burst(t, 0.35, 'bandpass', 700, 1.2, 0.18); burst(t + 0.1, 0.3, 'lowpass', 300, 0.8, 0.12); };
const dropPlop = () => { const t = ac.currentTime; tone(t, 900, 260, 0.08, 0.25); glass(t + 0.05, 84, 0.03, 2, 0.95); };

// ---------- CẢNH: trang hai của sách ----------
SC.trang2 = {
  enter() { this.t0 = performance.now(); this.ready = false; this.zoom = 0; paperFlip(1); hushAll(A1, 3); moChuong(57); sand2Start(); keLoad(['M2-01', 'M2-02', 'M2-03', 'M2-04', 'M2-05', 'M2-06', 'M2-07', 'M2-08', 'M2-09', 'M2-10', 'M2-11', 'M2-12']); setTimeout(() => { this.ready = true; hints(['chạm vào trang tranh'], 3); }, FAST ? 300 : 2600); },
  draw(c, now, dt) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save();
    if (this.zoom > 0) { const z = 1 + ease(this.zoom) * 2.4; c.translate(SX + PW / 2, 420); c.scale(z, z); c.translate(-(SX + PW / 2), -420); }
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const a = smooth(0.4, 1.6, t);
    text(c, 'Đêm thứ nhất · trang hai', SX - PW / 2, PY0 + 150, 32, 0.7 * a, 'center', '58,40,34');
    text(c, 'Ngôi sao lạ', SX - PW / 2, PY0 + 214, 54, 0.92 * a, 'center', '58,40,34', SERIF);
    inkLine(c, [[SX - PW / 2 - 70, PY0 + 246], [SX - PW / 2 + 70, PY0 + 246]], 1.6, `rgba(58,42,34,${0.6 * a})`);
    text(c, 'phương Đông, hơn hai nghìn năm trước', SX - PW / 2, PY0 + 294, 26, 0.6 * a, 'center', '58,40,34');
    if (!tranh20(c, 'trang2', t, now)) {
    // tranh phác: đồi cát, một bóng nhỏ xách đèn
    const k = smooth(0.8, 3.2, t), d = (pts, a0, a1, sz) => { const u = clamp((k - a0) / (a1 - a0), 0, 1); if (u > 0) inkLine(c, pts.slice(0, Math.max(2, Math.floor(pts.length * u))), sz, PAPER_INK, a0 * 9); };
    d(curve([[SX + 40, 560], [SX + 160, 520], [SX + 300, 470], [SX + 420, 520], [SX + 480, 540]], false, 10), 0, 0.4, 2.4);
    d(curve([[SX + 30, 620], [SX + 200, 600], [SX + 380, 612], [SX + 490, 600]], false, 10), 0.2, 0.6, 2);
    if (k > 0.6) { c.globalAlpha = smooth(0.6, 1, k); drawGac(c, SX + 300, 470, 0.34, { litSide: 1 }); halo(c, SX + 318, 446, 50, '255,170,205', 0.5); c.globalAlpha = 1; }
    }
    c.restore();
    darkness(c, 0.7 - this.zoom * 0.2, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX + 60, y: 430, r: 760, a: 0.9 }], '6,4,12');
    if (this.zoom > 0) { c.fillStyle = `rgba(0,0,0,${smooth(0.55, 1, this.zoom)})`; c.fillRect(-400, -400, W + 800, H + 800); }
    vignette(c, 0.7); grain(c, 0.45);
  },
  tap(p) {
    if (!this.ready || this.zoom > 0 || p[0] < SX) return;
    hintsOff(); paperFlip(0);
    const t0 = performance.now(); const tk = () => { this.zoom = Math.min(1, (performance.now() - t0) / 1500); if (this.zoom < 1) requestAnimationFrame(tk); }; tk();
    setTimeout(() => go('gac2', 1400), 1200);
  },
};

// ---------- CẢNH: người gác đèn thắp ngôi sao ----------
// mặt đồi cát gần: một đường cong duy nhất, dùng chung cho cả vẽ lẫn bước chân (không bao giờ lơ lửng)
const DUNE2 = curve([[-40, 760], [400, 700], [760, 600], [980, 522], [1200, 600], [1640, 700]], false, 8);
function duneY(x) { for (let i = 1; i < DUNE2.length; i++) { const a = DUNE2[i - 1], b = DUNE2[i]; if (x <= b[0]) return lerp(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0] || 1), 0, 1)); } return DUNE2[DUNE2.length - 1][1]; }
const G2 = { t0: 0, lift: 0, k: 0, ready: false, walk: 0, drag: null, star: 0 };
SC.gac2 = {
  enter() {
    if (!BG2) bakeM2(); sand2Start(); G2.t0 = performance.now();
    (async () => { await waitMs(1200); await keP('M2-01', { khi: { 1: () => { G2.ready = true; } } }); if (G2.k === 0 && !G2.drag) hints(['vuốt ngọn đèn lên trời', 'giữ ngọn đèn rồi kéo thẳng lên'], 4); })();
  },
  draw(c, now, dt) {
    if (!BG2) bakeM2();
    M2.cam = 200;
    c.drawImage(BG2.sky, 0, 0); drawStrip(c, BG2.far, 0.2);
    const sx = 980, sy = 520; // đỉnh đồi cát gần
    drawStar(c, 1120, 150, G2.star, now);
    drawStrip(c, BG2.mid, 0.5);
    if (co20('d2')) { paint(c, [[-400, 900], [2000, 900], [2000, 1300], [-400, 1300]], '#2c2558'); lop9(c, 'e2doi', 0, 0); } else { paint(c, DUNE2.concat([[1640, 1000], [-40, 1000]]), P2.sand); inkLine(c, DUNE2, 3, '#16122a'); }
    // vệt sáng bay lên từ ngọn đèn
    const gx = sx + G2.walk * 420, gy = duneY(gx) + 2, slope = (duneY(gx + 20) - duneY(gx - 20)) / 40;
    const lx = gx + 34, ly = gy - 64 - ease(G2.lift) * 70 + Math.sin(now * 0.004) * 2;
    if (G2.k > 0 && G2.k < 1) { const yy = lerp(ly, 150, ease(G2.k)), xx = lerp(lx, 1120, ease(G2.k)); halo(c, xx, yy, 60, '255,200,225', 0.8); for (let i = 1; i < 8; i++) { const u = Math.max(0, G2.k - i * 0.03); c.globalAlpha = 0.5 - i * 0.06; paint(c, curve(oval(lerp(lx, 1120, ease(u)), lerp(ly, 150, ease(u)), 5, 5, 6), true, 2), '#ffd6e6'); } c.globalAlpha = 1; }
    drawGac(c, gx, gy, 1, { look: 1, litSide: 1, step: G2.walk > 0 && G2.walk < 1 ? now * 0.009 : 0, wind: 0.3, lean: Math.atan(slope) * 0.35, a: 1 - smooth(0.7, 1, G2.walk) });
    c.globalAlpha = 1 - smooth(0.7, 1, G2.walk);
    inkLine(c, [[gx + 20, gy - 74], [lx, ly - 24]], 2.2);
    drawLantern(c, lx, ly, 1, '255,170,205', 0.85 + 0.15 * Math.sin(now * 0.02)); c.globalAlpha = 1;
    darkness(c, 0.62 - G2.star * 0.12, [{ x: lx, y: ly, r: 240 * (1 - smooth(0.7, 1, G2.walk)), a: 0.95 }, { x: 1120, y: 150, r: 520 * G2.star, a: 0.8 }, { x: 800, y: -200, r: 700, a: 0.4 }], '8,6,22');
    drawStar(c, 1120, 150, G2.star, now);
    if (G2.ready && G2.k === 0) { const a = 0.4 + 0.3 * Math.sin(now * 0.005); inkLine(c, [[lx + 60, ly - 10], [lx + 60, ly - 90]], 2.4, `rgba(255,214,230,${a})`); inkLine(c, [[lx + 48, ly - 76], [lx + 60, ly - 92], [lx + 72, ly - 76]], 2.4, `rgba(255,214,230,${a})`); }
    vignette(c, 0.6); grain(c, 0.45);
  },
  down(p) { if (G2.ready && G2.k === 0 && dist(p, [1014, 456]) < 160) G2.drag = p; },
  move(p, b) { if (G2.drag && b) { G2.lift = clamp((G2.drag[1] - p[1]) / 160, 0, 1); if (G2.lift >= 1) this.fire(); } },
  up() { if (G2.drag && G2.k === 0) { G2.drag = null; const l0 = G2.lift; const t0 = performance.now(); const tk = () => { G2.lift = l0 * (1 - Math.min(1, (performance.now() - t0) / 400)); if (G2.lift > 0 && G2.k === 0) requestAnimationFrame(tk); }; tk(); } return false; },
  tap(p) { if (G2.ready && G2.k === 0 && dist(p, [1014, 456]) < 160) { nudge(); } },
  fire() {
    G2.drag = null; G2.ready = false; G2.lift = 1; hintsOff(); keQua('M2-01');
    const t0 = performance.now(); const tk = () => { G2.k = Math.min(1, (performance.now() - t0) / 1600); if (G2.k < 1) requestAnimationFrame(tk); else { starChime(); const t1 = performance.now(); const tk2 = () => { G2.star = Math.min(1, (performance.now() - t1) / 1400); if (G2.star < 1) requestAnimationFrame(tk2); }; tk2(); } }; tk();
    glass(ac.currentTime, 79, 0.04, 2, 0.9);
    (async () => {
      await waitMs(2600); await keP('M2-02', { ngay: 1 });
      const t2 = performance.now(); const tk3 = () => { G2.walk = Math.min(1, (performance.now() - t2) / 4200); if (G2.walk < 1) requestAnimationFrame(tk3); }; tk3();
      await waitMs(4400); go('sa', 2400);
    })();
  },
};

// ---------- CẢNH: qua sa mạc ----------
function setP2(p) { M2.phase = p; M2.t0 = performance.now(); nudge(); }
SC.sa = {
  enter() {
    if (!BG2) bakeM2(); sand2Start(); setP2('di'); M2.starK = 1; M2.sniffNext = performance.now() + 14000;
    (async () => { await waitMs(1000); await keP('M2-03', { khi: { 1: () => { M2.canWalk = true; } } }); if (M2.phase === 'di') hints(['giữ và kéo ngón tay sang phải để đi', 'đi theo hướng ngôi sao'], 4); await waitMs(500); ke('M2-04'); })();
  },
  draw(c, now, dt) {
    if (!BG2) bakeM2();
    const t = (now - M2.t0) / 1000, P = M2.phase;
    // ---- đi ----
    let walking = false;
    if (M2.hold && M2.canWalk) M2.tx = M2.cam + clamp(M2.hold[0], 200, 1400) + (M2.hold[0] > 800 ? 300 : 0); // giữ tay bao lâu đi bấy lâu
    if (P === 'di' || P === 'may' || P === 've') {
      let lim = 1e9;
      if (P === 'di') lim = CLOUD_AT;
      if (P === 'may') { const fr = M2.prints.filter((q) => q.fresh); let last = PRINT0 - 70; for (const q of fr) { if (q.seen > 0.5 && q.x - last < 90) last = q.x; else if (q.x > last) break; } lim = last + 20; }
      if (P === 've') lim = TOWN - 380;
      if (M2.canWalk) { const dx = Math.min(M2.tx, lim) - M2.wx; if (Math.abs(dx) > 3) { walking = true; M2.wx += Math.sign(dx) * Math.min(Math.abs(dx), (P === 'may' ? 120 : 170) * dt); } }
      M2.wx = Math.max(M2.wx, 480);
    }
    if (walking) { M2.step += dt * 8; if (Math.floor(M2.step / Math.PI) !== M2.lastStep) { M2.lastStep = Math.floor(M2.step / Math.PI); sandStep(); } }
    M2.cam = lerp(M2.cam, M2.wx - 560, Math.min(1, dt * 3));
    // các mốc trên đường
    if (P === 'di' && M2.wx > CLOUD_AT - 30) { setP2('may'); M2.canWalk = false; ke('M2-06', () => { if (M2.phase === 'may') hints(['mây che mất sao rồi, giữ ngón tay trên mặt cát để rọi đèn', 'tìm hàng dấu chân còn mới, chưa bị gió lấp', 'dấu chân mới in sắc cạnh; dấu nhoè là dấu cũ'], 5); }, { ngay: 1, khi: { 2: () => { if (M2.phase === 'may') M2.canWalk = true; } } }); }
    if (P === 'may' && !M2.said.p && M2.prints.some((q) => q.fresh && q.seen > 0.6)) { M2.said.p = 1; ke('M2-07'); }
    if (P === 'may' && M2.wx > WELL - 200) { setP2('gieng'); M2.canWalk = false; hintsOff(); ke('M2-08', () => { if (M2.wellOpen === 0 && !M2.reflectDone) hints(['chạm vào miệng giếng'], 3); }, { ngay: 1 }); }
    if (P === 've' && walking && !M2.said.ve) { M2.said.ve = 1; ke('M2-10'); } // vừa cất bước là “đoàn người lại lên đường”
    if (P === 've' && M2.wx > TOWN - 420 && !M2.said.town) { M2.said.town = 1; M2.canWalk = false; hintsOff(); (async () => { await keP('M2-11'); await waitMs(2500); M2.end = 1; LUU.set('m2', Date.now()); go('het2', 2600); })(); }
    M2.cloud = P === 'may' || (P === 'gieng' && M2.reflect < 1) ? Math.min(1, M2.cloud + dt / 2.5) : Math.max(0, M2.cloud - dt / 4);
    if (P === 've') M2.townK = Math.min(1, M2.townK + dt / 6);
    if (A2.wind) { const tt = ac.currentTime; const br = breath(now); A2.wind.g.gain.setTargetAtTime((P === 'may' ? 0.1 : 0.045) * br * (KE.on ? 0.6 : 1) * (M2.mus ? 0.25 : 1), tt, 0.5); A2.sand.g.gain.setTargetAtTime((P === 'may' ? 0.03 : 0.01) * br * (M2.mus ? 0.3 : 1), tt, 0.5); }
    // ---- trời ----
    c.drawImage(BG2.sky, 0, 0);
    const prog = clamp((M2.wx - 560) / (TOWN - 560), 0, 1);
    let sx = lerp(1240, 1000, prog), sy = lerp(170, 150, prog);
    if (P === 've' || M2.end) { const u = smooth(TOWN - 1200, TOWN - 420, M2.wx); sx = lerp(sx, TOWN - M2.cam + 40, u); sy = lerp(sy, 360, u); }
    M2.starX = sx; M2.starY = sy;
    drawStar(c, sx, sy, M2.starK * (1 - M2.cloud), now);
    drawStrip(c, BG2.far, 0.2);
    drawTown(c, TOWN - M2.cam * 1 + 40 - (M2.cam - (TOWN - 980)) * -0.0, M2.townK);
    // mây trôi qua che sao
    if (M2.cloud > 0) for (let i = 0; i < 5; i++) { const cx = sx - 300 + i * 150 + Math.sin(now * 0.0003 + i) * 30, cy = sy - 30 + (i % 2) * 40; if (co20('d2')) { c.globalAlpha = M2.cloud; lop9(c, 'e2may', cx, cy, 1.15 + (i % 3) * 0.2); c.globalAlpha = 1; continue; } c.globalAlpha = M2.cloud * 0.95; blob(c, curve(oval(cx, cy, 160, 46, 12, 0.12, i), true, 5), '#2a2848', 2.4, '#14122a', i, 5); c.globalAlpha = 1; }
    drawStrip(c, BG2.mid, 0.5);
    // ---- mặt cát gần ----
    const gpts = []; for (let x = -40; x <= W + 40; x += 40) gpts.push([x, gY2(x + M2.cam)]);
    if (co20('d2')) { paint(c, [[-400, 890], [2000, 890], [2000, 1300], [-400, 1300]], '#2c2558'); for (let i = 0; i < 3; i++) if (M2.cam < 1720 + i * 1700 && M2.cam > -1700 + i * 1700) lop9(c, 'e2dat' + i, -M2.cam, 0); } else {
    paint(c, gpts.concat([[W + 40, H + 200], [-40, H + 200]]), P2.sand);
    for (let k = 0; k < 6; k++) { const wx0 = Math.floor(M2.cam / 420) * 420 + k * 420 - M2.cam; c.globalAlpha = 0.5; inkLine(c, curve([[wx0, gY2(wx0 + M2.cam) + 40], [wx0 + 90, gY2(wx0 + M2.cam) + 52], [wx0 + 200, gY2(wx0 + M2.cam) + 44]], false, 5), 2, '#3c3054', k); c.globalAlpha = 1; } // gợn cát
    inkLine(c, gpts, 3, '#16122a');
    for (let k = -1; k < 6; k++) { const wx = (Math.floor(M2.cam / 380) + k) * 380 + 90, h = (wx * 7919) % 5, sx2 = wx - M2.cam, gy = gY2(wx) + 30 + h * 6; if (h < 2) { blob(c, curve(oval(sx2, gy, 16 + h * 6, 9 + h * 3, 9, 0.2, wx), true, 3), '#3a3050', 2, INK, wx, 3); paint(c, curve(oval(sx2 - 4, gy - 4, 8, 3, 6), true, 2), '#5a4a6e'); } else { for (let j = 0; j < 7; j++) { const a = -Math.PI / 2 + (j - 3) * 0.32; inkLine(c, curve([[sx2, gy], [sx2 + Math.cos(a) * 14, gy + Math.sin(a) * 14], [sx2 + Math.cos(a) * 24, gy + Math.sin(a) * 20 + 4]], false, 4), 1.6, '#4a3a4a', j); } } } // đá, bụi cỏ khô
    }
    if (M2.cam < 1100) drawCity(c, 300 - M2.cam);
    // giếng
    const wsx = WELL - M2.cam;
    if (wsx > -200 && wsx < W + 200) {
      const wy = gY2(WELL) + 6;
      if (co20('d2')) { lop9(c, 'e2gieng', wsx, wy); if (M2.reflect > 0) mem20(c, wsx + 6, wy - 56, 60 * M2.reflect, '255,236,190', 0.8, 0.3); } else {
      const rim2 = blob(c, [[wsx - 70, wy], [wsx - 66, wy - 54], [wsx + 66, wy - 56], [wsx + 70, wy]], '#5c4e6a', 3.4, INK, 2, 2);
      within(c, rim2, () => { for (let r = 0; r < 3; r++) for (let q = 0; q < 5; q++) inkLine(c, [[wsx - 70 + q * 30 + (r % 2) * 14, wy - 18 * r - 4], [wsx - 70 + q * 30 + (r % 2) * 14 + 26, wy - 18 * r - 4]], 1.6, '#3a3048', q + r); });
      blob(c, curve(oval(wsx, wy - 56, 70, 12, 14), true, 4), '#141028', 3, INK, 3, 4);
      if (M2.reflect > 0) { c.globalAlpha = M2.reflect; halo(c, wsx + 10, wy - 56, 40, '255,236,190', 0.7); c.globalAlpha = 1; }
      inkLine(c, [[wsx - 60, wy - 56], [wsx - 56, wy - 150]], 5, '#3a2a22'); inkLine(c, [[wsx + 60, wy - 56], [wsx + 56, wy - 150]], 5, '#3a2a22'); inkLine(c, [[wsx - 64, wy - 146], [wsx + 64, wy - 150]], 6, '#3a2a22');
      inkLine(c, [[wsx, wy - 148], [wsx, wy - 96]], 1.6, '#6a5a4a'); blob(c, [[wsx - 12, wy - 100], [wsx + 12, wy - 100], [wsx + 9, wy - 80], [wsx - 9, wy - 80]], '#6a4a34', 2.2, INK, 5, 1);
      }
      if (P === 'gieng' && M2.reflect === 0) { const tw = 0.5 + 0.5 * Math.sin(now * 0.006); halo(c, wsx, wy - 60, 60, '255,230,200', 0.3 * tw); }
    }
    // dấu chân (chỉ thấy khi đèn rọi tới)
    const L = M2.spot;
    for (const q of M2.prints) {
      const px = q.x - M2.cam; if (px < -40 || px > W + 40) continue;
      const near = L ? 1 - smooth(70, 150, Math.abs(px - L[0]) + Math.abs(gY2(q.x) - L[1]) * 0.3) : 0;
      const nearEm = 1 - smooth(60, 130, Math.abs(px - (M2.wx - M2.cam)));
      if (P === 'may' || P === 'gieng') q.seen = Math.max(q.seen * (q.fresh ? 1 : 0.995), near, nearEm * 0.8);
      drawPrint(c, px, gY2(q.x) + 14, q, P === 'di' ? 0 : q.seen);
    }
    // ---- đoàn lạc đà (đi sau bé tím), một con đi sát bên ----
    const ex = M2.wx - M2.cam, ey = gY2(M2.wx) + 4, mov = walking ? M2.step : 0;
    const camelX = [M2.wx - 250, M2.wx - 480, M2.wx - 700];
    camelX.forEach((wx, i) => { M2.camels[i] = M2.camels[i] ? lerp(M2.camels[i], wx, Math.min(1, dt * 2.2)) : wx; });
    const rid = ['#5a2a3a', '#24405a', '#6a5424'];
    for (let i = 2; i >= 1; i--) drawCamel(c, M2.camels[i] - M2.cam, gY2(M2.camels[i]) + 6, 0.92, { step: mov * 0.7 + i, rider: rid[i], gift: true, cloth: ['#9c3c4a', '#3c6a7a', '#a8783a'][i], lamp: i === 1 });
    // con lạc đà đi cạnh: hay cúi xuống ngửi cái nơ
    if (now > M2.sniffNext && (P === 'di' || P === 've')) { M2.sniffNext = now + R(9000, 14000); M2.sniffAt = now; if (!M2.said.sniff && keRanh()) { M2.said.sniff = 1; ke('M2-05'); } }
    const su = M2.sniffAt ? (now - M2.sniffAt) / 1000 : 9; M2.sniff = su < 3.4 ? (su < 0.8 ? smooth(0, 0.8, su) : su < 2.6 ? 1 : 1 - smooth(2.6, 3.4, su)) : 0;
    if (su > 1 && su < 1.1 && !M2.snorted) { M2.snorted = 1; snort(); } if (su > 3.4) M2.snorted = 0;
    const c0x = lerp(M2.camels[0], M2.wx - 150, M2.sniff) - M2.cam;
    drawCamel(c, c0x, gY2(M2.camels[0]) + 8, 0.96, { step: mov * 0.7, neck: M2.sniff, rider: rid[0], gift: true, cloth: '#9c3c4a', lit: 0.4 });
    // ---- bé tím ----
    const holdBow = M2.sniff > 0.5 || M2.bowHold > 0;
    drawEm(c, ex, ey + (walking ? -Math.abs(Math.sin(M2.step)) * 4 : 0), 1, { look: M2.sniff > 0.3 ? -0.8 : 0.5, step: walking ? M2.step : 0, wind: 0.25, lit: 0.4, armDir: holdBow ? 0 : -1, closed: holdBow && Math.sin(now * 0.004) > 0.6 });
    if (holdBow) { inkLine(c, curve([[ex - 26, ey - 70], [ex - 22, ey - 96], [ex - 10, ey - 112]], false, 4), 4, '#6a4fa6'); } // tay giữ nơ
    M2.bowHold = Math.max(0, M2.bowHold - dt);
    const low = P === 'may' && !!L;
    const lanX = low ? clamp(L[0], ex - 40, ex + 160) : ex + 44, lanY = low ? Math.min(L[1], ey - 10) : ey - 34 + Math.sin(now * 0.004) * 2;
    inkLine(c, [[ex + 30, ey - 40], [lanX, lanY - 24]], 2.2);
    drawLantern(c, lanX, lanY, 1, '255,196,110', 0.85 + 0.15 * Math.sin(now * 0.02));
    // ---- bóng tối ----
    const dk = P === 'may' || (P === 'gieng' && M2.reflect < 1) ? lerp(0.5, 0.8, M2.cloud) : 0.48;
    darkness(c, dk, [
      { x: lanX, y: lanY, r: low ? 200 : 230, a: 0.95 },
      { x: sx, y: sy, r: 600 * M2.starK * (1 - M2.cloud), a: 0.7 },
      { x: 800, y: -200, r: 760, a: 0.35 * (1 - M2.cloud) },
      ...(M2.cam < 1100 ? [{ x: 380 - M2.cam, y: 560, r: 420, a: 0.65 }] : []),
      { x: M2.camels[1] - M2.cam + 44, y: gY2(M2.camels[1]) - 110, r: 160, a: 0.7 },
    ], '8,6,22');
    drawStar(c, sx, sy, M2.starK * (1 - M2.cloud) * 0.9, now);
    // cát bay ngang
    c.globalAlpha = P === 'may' ? 0.5 : 0.25; for (let i = 0; i < 40; i++) { const yy = 520 + ((i * 97) % 380), xx = W - (((now * (0.5 + (i % 5) * 0.2)) + i * 173) % (W + 200)); inkLine(c, [[xx, yy], [xx + 26, yy + 2]], 1.6, '#c8b4c8', i); } c.globalAlpha = 1;
    // ---- nhìn vào lòng giếng ----
    if (M2.wellOpen > 0) this.wellView(c, now, dt);
    vignette(c, 0.6); grain(c, 0.45);
  },
  wellView(c, now, dt) {
    const k = ease(M2.wellOpen), r = 260 * k, cx = 800, cy = 420;
    c.save(); c.globalAlpha = k * 0.75; c.fillStyle = '#05030a'; c.fillRect(-400, -400, W + 800, H + 800); c.restore();
    if (r < 4) return;
    c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 6.283); c.clip();
    c.fillStyle = '#0a0d22'; c.fillRect(cx - r, cy - r, r * 2, r * 2);
    for (let i = 0; i < 40; i++) { c.fillStyle = '#6a6aa0'; c.beginPath(); c.arc(cx - r + ((i * 131) % (r * 2)), cy - r + ((i * 71) % (r * 2)), 1.2, 0, 6.283); c.fill(); }
    M2.ripple = Math.max(0, M2.ripple - dt * 0.12);
    const rp = M2.ripple;
    c.translate(cx + 30, cy - 20);
    for (let i = 0; i < 4; i++) { c.globalAlpha = rp * 0.5; inkLine(c, curve(oval(0, 0, 30 + i * 40 + ((now * 0.05) % 40), (30 + i * 40 + ((now * 0.05) % 40)) * 0.9, 18), true, 3), 2, '#8a90c0', i, false); }
    c.globalAlpha = 1;
    const wob = Math.sin(now * 0.01) * rp * 14;
    c.scale(1 + wob * 0.01, 1 - wob * 0.01);
    drawStar(c, 0, 0, (1 - rp) * 0.9 + 0.1, now);
    c.restore();
    inkLine(c, curve(oval(cx, cy, r, r, 40), true, 3), 6, '#3a3048', 1, false);
    if (rp > 0.05 && !M2.reflectDone) text(c, 'mặt nước còn gợn…', cx, cy + r + 50, 28, 0.5 * k);
    if (rp <= 0.05 && !M2.reflectDone) { M2.reflectDone = true; this.reflected(); }
  },
  reflected() {
    starChime(); hintsOff();
    (async () => {
      await waitMs(800); M2.reflect = 1;
      M2.mus = playMus('dreamsand', 0.6, 3);
      await keP('M2-09', { ngay: 1 });
      const t0 = performance.now(); const tk = () => { M2.wellOpen = 1 - Math.min(1, (performance.now() - t0) / 1200); if (M2.wellOpen > 0) requestAnimationFrame(tk); }; tk();
      await waitMs(1400); setP2('ve'); M2.canWalk = true; M2.sniffNext = performance.now() + 8000; hints(['đi tiếp theo ngôi sao'], 4);
    })();
  },
  down(p) {
    const P = M2.phase;
    if (P === 'may') M2.spot = p;
    M2.hold = p;
  },
  move(p, b) { if (!b) return; if (M2.phase === 'may') M2.spot = p; M2.hold = p; },
  up() { M2.spot = null; M2.hold = null; M2.tx = M2.wx; return false; },
  tap(p) {
    const P = M2.phase, ex = M2.wx - M2.cam, ey = gY2(M2.wx);
    if (dist(p, [ex, ey - 110]) < 40 * TAY) { M2.bowHold = 1.6; glass(ac.currentTime, 88, 0.03, 1.5, 0.8); }
    if (P === 'may') { const q = M2.prints.find((q) => !q.fresh && q.seen > 0.3 && Math.abs(q.x - M2.cam - p[0]) < 40 && Math.abs(gY2(q.x) + 14 + q.dy - p[1]) < 40); if (q) say('Dấu này gió đã lấp gần hết… không phải dấu mới.', 3000); }
    if (P === 'gieng' && dist(p, [WELL - M2.cam, gY2(WELL) - 60]) < 120 * TAY && M2.wellOpen === 0) {
      hintsOff(); keQua('M2-08'); dropPlop(); M2.ripple = 1;
      const t0 = performance.now(); const tk = () => { M2.wellOpen = Math.min(1, (performance.now() - t0) / 900); if (M2.wellOpen < 1) requestAnimationFrame(tk); }; tk();
      setTimeout(() => { if (!M2.reflectDone) hints(['đợi mặt nước lặng lại'], 4); }, 3000);
    }
    if (M2.wellOpen > 0.9 && !M2.reflectDone) { M2.ripple = Math.min(1, M2.ripple + 0.35); dropPlop(); say('Chạm vào là nước lại gợn… cứ để yên một chút.', 2600); }
  },
};

// ---------- thẻ cuối đêm 1: ngôi sao đậu lên đỉnh cây thông ----------
SC.het2 = {
  enter() { this.t0 = performance.now(); this.r = []; hushAll(A2, 4); setTimeout(() => ke('M2-12'), 1800); LUU.set('dem1', Date.now()); },
  draw(c, now, dt) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    // trang trái: chuyện có thật
    const ln = (s, at, y, size, a = 0.85, font = HAND) => text(c, s, SX - PW / 2, y, size, a * smooth(at, at + 1.2, t), 'center', '58,40,34', font);
    ln('Ngôi sao lạ', 0.4, PY0 + 110, 46, 0.9, SERIF);
    ln('Kinh Thánh kể: ba nhà thông thái', 1.6, PY0 + 190, 27);
    ln('ở phương Đông thấy một ngôi sao lạ,', 1.9, PY0 + 226, 27);
    ln('rời nhà đi theo nó qua sa mạc', 2.2, PY0 + 262, 27);
    ln('rất nhiều đêm, tới một thị trấn nhỏ', 2.5, PY0 + 298, 27);
    ln('tên là Bê-lem.', 2.8, PY0 + 334, 27);
    ln('Ngôi sao trên đỉnh cây thông Noel', 4, PY0 + 410, 25, 0.65);
    ln('là để nhớ ánh sáng ấy.', 4.3, PY0 + 444, 25, 0.65);
    // trang phải: cây thông vẽ mực, ngôi sao bay về đậu trên đỉnh
    const k = smooth(1, 4, t), tx = SX + PW / 2, ty = PY1 - 150;
    if (!tranh20(c, 'het2', t, now)) {
    c.globalAlpha = smooth(0, 0.2, k); const tr = blob(c, [[tx - 12, ty - 4], [tx + 12, ty - 4], [tx + 13, ty + 40], [tx - 13, ty + 40]], '#8a6a52', 2.4, PAPER_INK, 9, 1); c.globalAlpha = 1;
    for (let i = 0; i < 4; i++) { // các tầng lá từ dưới lên, mỗi tầng mép dưới lượn sóng
      const u = clamp(k * 4 - i, 0, 1); if (u <= 0) continue;
      const w = (140 - i * 28) * (0.6 + 0.4 * u), y = ty - i * 78, top = y - 120 * u;
      const pts = [[tx, top]]; for (let j = 0; j <= 6; j++) { const xx = tx + w - (j / 6) * w * 2; pts.push([xx, y + (j % 2 ? 10 : -2)]); }
      c.globalAlpha = u; blob(c, pts.map(([x, y2], j) => (j === 0 ? [x, y2] : [x, y2])), i % 2 ? '#7c9a78' : '#6f8e6c', 2.6, PAPER_INK, i, 3); c.globalAlpha = 1;
    }
    }
    const fly = smooth(5, 8, t);
    if (fly > 0) { const dau = co20('tr-het2') ? [1065, 236] : [tx, ty - 370], x = lerp(tx + 260, dau[0], ease(fly)), y = lerp(PY0 - 40, dau[1], ease(fly)) - Math.sin(fly * Math.PI) * 60; drawStar(c, x, y, 0.3 + fly * 0.15, now); }
    // móc câu mực hồng cho đêm mai
    if (t > 15) {
      const a = smooth(15, 18, t); c.save(); c.translate(SX + PW / 2, PY1 - 42); c.rotate(-0.03);
      c.font = `30px ${HAND}`; const s = 'Đêm mai, nhớ nhìn lên mái nhà.'; const w = c.measureText(s).width;
      c.beginPath(); c.rect(-w / 2 - 4, -30, (w + 8) * a, 44); c.clip(); text(c, s, 0, 0, 30, 0.95, 'center', '217,96,127'); c.restore();
      if (!this.pen) { this.pen = 1; penScratch(3); }
    }
    darkness(c, 0.5, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX, y: 430, r: 820, a: 0.9 }], '6,4,12');
    if (t > 20) {
      const a = smooth(20, 21.2, t);
      const yb = Math.min(H, keView().bot) - 30; c.fillStyle = `rgba(6,4,12,${0.7 * a})`; c.fillRect(-400, yb - 100, W + 800, 400);
      text(c, 'Hết đêm thứ nhất', W / 2, yb - 56, 30, 0.8 * a, 'center', '255,214,170', SERIF);
      c.save(); c.globalAlpha = a; text(c, 'đọc lại', 560, yb - 6, 26, 0.7); text(c, 'đêm sau', 800, yb - 6, 28, 0.9, 'center', '255,214,170'); text(c, 'về nhà', 1040, yb - 6, 26, 0.7); c.restore();
      this.r = [{ x: 480, y: yb - 40, w: 160, h: 70, f: () => location.replace(location.pathname + '?lai=1') }, { x: 720, y: yb - 40, w: 160, h: 70, f: () => demSau() }, { x: 960, y: yb - 40, w: 160, h: 70, f: () => location.assign('../../home/') }];
    }
    if (t > 50 && M2.mus) { stopMus(M2.mus, 6); M2.mus = null; }
    vignette(c, 0.6); grain(c, 0.4);
  },
  tap(p) { const r = (this.r || []).find((x) => inR(p, x)); if (r) r.f(); },
};
