'use strict';
// ĐÊM THỨ TƯ · CHƯƠNG 8 · ĐÊM KHÔNG AI BẮN (nước Bỉ, Giáng sinh 1914)
// Làm thật nhẹ: không máu, không tiếng súng; chỉ im lặng, ánh nến và tiếng hát. Người chỉ là bóng ở xa hoặc đôi tay áo len.
// Nhịp: trang tám → chiến hào lạnh ("Alone In The World" rất khẽ), vạch tối chia đôi bãi tuyết
// → đặt năm cây thông nhỏ lên mép hào, thắp ngọn đầu → bên kia bật một đốm hồng, giữ đèn chờ (tuyết dịu lại, quầng thở đều, hơi ấm lan)
// → hô – đáp ba lượt bằng ánh sáng: bên kia chớp nến (1, rồi 3, rồi 4 ngọn theo câu mở đầu bài hát), bé thắp lại đúng chỗ, đúng thứ tự
//   (gợi ý nằm trong hình: ngọn nào chớp và chớp trước sau; tiếng nốt chỉ là phần thưởng)
// → giọng hát xa cất lên, bên này hát theo, nến sáng dọc hai bờ, vạch tối tan → mũ len quá khổ tụt che mắt, đôi tay áo xắn vành lên
// → bé ra bãi đất giữa ("Oath of the Guardians"), đèn lồng hồng đứng chờ → trang sách.
// Chữ trong cảnh: nháp Claude, chờ anh Quang duyệt.

const P8 = { sky: '#0c1024', sky2: '#1a2038', snow: '#b8c0d8', snowSh: '#7a84a8', mud: '#3a3036', bag: '#8a7a5a', bagSh: '#5a4e3a', wood: '#5a4030', warm: '255,200,120', pink: '255,170,205' };
const XS8 = [360, 580, 800, 1020, 1240], NEAR8 = 642, FAR8 = 352;
const NOT8 = [64, 67, 69, 72, 74];
const LUOT8 = [[2], [1, 2, 1], [1, 2, 1, 0]]; // lượt ba: trọn câu mở đầu "Stille Nacht"
const H8 = { t0: 0, phase: 'dat', trees: [0, 0, 0, 0, 0], lit: [0, 0, 0, 0, 0], far: [0, 0, 0, 0, 0], hong: 0, cho: 0, luot: 0, i: 0, blink: null, line: 1, mist: 1, hat: 0, mu: 0, ra: 0, smoke: [] };

const A8 = { wind: null };
function blinkFar(seq) { // bên kia chớp lần lượt từng ngọn
  H8.blink = { seq, t0: performance.now() }; H8.canTap = false;
  seq.forEach((k, j) => setTimeout(() => { H8.far[k] = performance.now(); glass(ac.currentTime, NOT8[k] + 12, 0.035, 2, 0.95); }, 700 + j * 950));
  setTimeout(() => { H8.blink = null; H8.canTap = true; H8.i = 0; }, 700 + seq.length * 950 + 300);
}
function sandbags(c, x0, x1, y, rows, sc = 1) {
  for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 30 * sc; x < x1; x += 60 * sc) { const b = curve(oval(x, y + r * 24 * sc, 32 * sc, 14 * sc, 12, 0.06, x + r), true, 4); blob(c, b, r % 2 ? P8.bag : '#7e7050', 1.8 * sc, INK, x + r, 4); inkLine(c, [[x - 20 * sc, y + r * 24 * sc - 2], [x + 18 * sc, y + r * 24 * sc - 4]], 1, P8.bagSh, r, false); }
  paint(c, curve([[x0 - 20, y - 8 * sc], [x0 + (x1 - x0) * 0.3, y - 16 * sc], [x0 + (x1 - x0) * 0.6, y - 12 * sc], [x1 + 20, y - 14 * sc], [x1 + 20, y - 4 * sc], [x0 - 20, y - 2 * sc]], true, 5), '#dfe6f6'); // tuyết phủ mép bao cát
}
function smallFir(c, x, y, s = 1, lit = 0, col = P8.warm, now = 0) { // cây thông nhỏ cắm trên mép hào, một ngọn nến trên đỉnh
  inkLine(c, [[x, y], [x, y - 12 * s]], 4 * s, '#4a3428');
  for (let k = 0; k < 3; k++) { const ty = y - 8 * s - k * 16 * s, w = (24 - k * 6) * s; const t = [[x - w, ty], [x, ty - 22 * s], [x + w, ty]]; paint(c, t, k % 2 ? '#2c5446' : '#30594a'); edges6(c, t, 1.6 * s); }
  const cy = y - 62 * s; boxInk(c, x - 3 * s, cy + 2, 6 * s, 12 * s, '#efe4c8', 1);
  if (lit > 0) { const f = lit * (0.85 + 0.15 * Math.sin(now * 0.02 + x)); halo(c, x, cy - 18 * s, 60 * s, col, 0.55 * f); c.globalAlpha = Math.min(1, lit); paint(c, curve([[x, cy - 26 * s], [x + 5 * s, cy - 15 * s], [x, cy - 9 * s], [x - 5 * s, cy - 15 * s]], true, 4), col === P8.pink ? '#ff9ac0' : '#ffd890'); c.globalAlpha = 1; }
}
function silhouetteSoldier(c, x, y, s, now, k) { // bóng người lính ở rất xa: mũ, áo khoác dài, không mặt
  const sw = Math.sin(now * 0.004 + k) * 2;
  paint(c, curve([[x - 14 * s, y], [x - 16 * s, y - 70 * s], [x - 8 * s, y - 84 * s], [x + 8 * s, y - 84 * s], [x + 16 * s, y - 70 * s], [x + 14 * s, y]], true, 4), '#141420');
  paint(c, curve(oval(x + sw * 0.2, y - 96 * s, 10 * s, 11 * s, 10), true, 3), '#141420');
  paint(c, curve(oval(x + sw * 0.2, y - 104 * s, 13 * s, 5 * s, 10), true, 3), '#141420');
}

// Người lính đứng cạnh bé trong hào: ngược sáng nến nên chỉ là dáng áo dạ dài, mũ lưỡi trai mềm, không thấy mặt.
// Cánh tay gần bé có vai, khuỷu, cổ tay áo và găng len; khuỷu gập theo chỗ bàn tay cần với tới.
const LINH8 = {};
function linh8(c, x, y, s, r, gx, gy, now, a) {
  if (a <= 0.01) return;
  const lean = -0.3 * r, br = Math.sin(now * 0.0016) * 1.2; // cúi người về phía bé khi với tay; thở nhẹ
  const W8 = (px, py) => [x + (px * Math.cos(lean) - py * Math.sin(lean)) * s, y + (px * Math.sin(lean) + py * Math.cos(lean)) * s];
  c.save(); c.globalAlpha = a;
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(lean);
  const coat = curve([[-40, 0], [-38, -60], [-34, -112 + br], [-22, -128 + br], [0, -132 + br], [22, -128 + br], [32, -112 + br], [38, -60], [42, 0]], true, 6);
  paint(c, coat, '#26261e');
  within(c, coat, () => {
    paint(c, curve([[-46, -120], [-30, -124], [-26, -70], [-30, 0], [-50, 0]], true, 5), '#7a6040'); // viền sáng ấm phía nến
    c.globalAlpha = a * 0.55; inkLine(c, curve([[-4, -126], [-2, -80], [0, -10]], false, 5), 1.8, '#16160f'); // đường cài áo
    [-112, -92, -72, -52].forEach((yy, i) => { paint(c, curve(oval(-12, yy, 2.6, 2.6, 6), true, 2), '#8a7a50'); paint(c, curve(oval(10, yy, 2.6, 2.6, 6), true, 2), '#4a4232'); });
    c.globalAlpha = a; inkLine(c, [[-36, -46], [38, -48]], 3, '#1a1a14'); // thắt lưng
  });
  inkLine(c, coat, 3.2, INK, 2, false);
  paint(c, curve([[-14, -128 + br], [-6, -140 + br], [10, -140 + br], [16, -128 + br]], true, 3), '#2e2e24'); // cổ áo dựng
  const head = curve(oval(-2, -156 + br, 16, 19, 12), true, 3); paint(c, head, '#1c1a1c');
  within(c, head, () => paint(c, curve(oval(-14, -156 + br, 6, 16, 10), true, 3), '#8a6448')); // ánh nến lướt qua má
  inkLine(c, head, 2.6, INK, 3, false);
  const kepi = curve([[-18, -166 + br], [-16, -180 + br], [-2, -184 + br], [16, -178 + br], [18, -166 + br]], true, 4); paint(c, kepi, '#3a3a2a'); inkLine(c, kepi, 2.4, INK, 4, false);
  inkLine(c, curve([[-30, -165 + br], [-18, -168 + br], [16, -166 + br]], false, 4), 3.2, INK, 5); // lưỡi trai đưa về phía bé
  // tay xa: buông bên hông, khuất sau người
  const back = curve([[24, -118 + br], [34, -80], [34, -50], [26, -48], [20, -82]], true, 5); paint(c, back, '#1e1e18'); inkLine(c, back, 2.4, INK, 6, false);
  c.restore();
  // tay gần: vai → khuỷu → cổ tay, hai đoạn dài như tay người lớn
  const sh = W8(-24, -116 + br), rest = W8(-34, -44), tx = lerp(rest[0], gx, r), ty = lerp(rest[1], gy, r);
  const L1 = 50 * s, L2 = 46 * s, dx = tx - sh[0], dy = ty - sh[1], d = Math.min(Math.hypot(dx, dy), (L1 + L2) * 0.995), ang = Math.atan2(dy, dx);
  const ca = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1), el = [sh[0] + Math.cos(ang + Math.acos(ca)) * L1, sh[1] + Math.sin(ang + Math.acos(ca)) * L1]; // khuỷu gập xuống dưới
  const wr = [sh[0] + Math.cos(ang) * d, sh[1] + Math.sin(ang) * d];
  const seg = (p, q, w0, w1, col) => { const nx = -(q[1] - p[1]), ny = q[0] - p[0], n = Math.hypot(nx, ny) || 1, ux = nx / n, uy = ny / n;
    const poly = curve([[p[0] + ux * w0, p[1] + uy * w0], [(p[0] + q[0]) / 2 + ux * (w0 + w1) * 0.52, (p[1] + q[1]) / 2 + uy * (w0 + w1) * 0.52], [q[0] + ux * w1, q[1] + uy * w1], [q[0] - ux * w1, q[1] - uy * w1], [(p[0] + q[0]) / 2 - ux * (w0 + w1) * 0.5, (p[1] + q[1]) / 2 - uy * (w0 + w1) * 0.5], [p[0] - ux * w0, p[1] - uy * w0]], true, 4);
    paint(c, poly, col); inkLine(c, poly, 2.6 * s, INK, 7, false); return poly; };
  seg(sh, el, 15 * s, 12.5 * s, '#2c2c22'); paint(c, curve(oval(el[0], el[1], 12.5 * s, 12.5 * s, 10), true, 3), '#2c2c22'); // khuỷu bo tròn
  const fa = seg(el, wr, 12.5 * s, 11 * s, '#30301f');
  within(c, fa, () => { c.globalAlpha = a * 0.6; inkLine(c, [[el[0], el[1] - 6 * s], [wr[0], wr[1] - 6 * s]], 3 * s, '#7a6040'); c.globalAlpha = a; }); // ánh nến trên ống tay
  const fx = wr[0] - el[0], fy = wr[1] - el[1], fn = Math.hypot(fx, fy) || 1; // cổ tay áo lật
  const cu = [wr[0] - (fx / fn) * 9 * s, wr[1] - (fy / fn) * 9 * s]; seg(cu, wr, 13 * s, 13 * s, '#3c3c2c');
  LINH8.wr = wr; LINH8.dir = Math.atan2(fy, fx); LINH8.a = a;
  c.restore();
}
function linhTay8(c, gx, gy, s) { // găng len đỏ sẫm: ngón cái tách ra, khúc len đan, vẽ đè lên mũ để thấy đang cầm
  if (!LINH8.wr) return; const [x, y] = LINH8.wr; c.save(); c.globalAlpha = LINH8.a; c.translate(x, y); c.rotate(LINH8.dir); c.scale(s, s);
  const mit = curve([[-2, -11], [12, -13], [22, -9], [26, 0], [22, 9], [10, 12], [-2, 10]], true, 5); paint(c, mit, '#8a3a3a');
  within(c, mit, () => { for (let q = 0; q < 4; q++) inkLine(c, [[2 + q * 6, -12], [2 + q * 6, 12]], 1, 'rgba(60,20,20,.5)', q, false); });
  inkLine(c, mit, 2.4, INK, 8, false);
  const th = curve([[6, -10], [10, -20], [16, -19], [16, -10]], true, 3); paint(c, th, '#8a3a3a'); inkLine(c, th, 2, INK, 9, false);
  c.restore();
}

// ---------- CẢNH: trang tám ----------
SC.trang8 = {
  enter() { this.t0 = performance.now(); this.ready = false; this.zoom = 0; paperFlip(1); loadMus('alone-in-the-world'); loadMus('oath-of-the-guardians'); keLoad(['M8-01', 'M8-02', 'M8-03', 'M8-04', 'M8-05', 'M8-06', 'M8-07', 'M8-08', 'M8-09', 'M8-10', 'M8-11']); setTimeout(() => { this.ready = true; hints(['chạm vào trang tranh'], 3); }, FAST ? 300 : 3600); },
  draw(c, now) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save();
    if (this.zoom > 0) { const z = 1 + ease(this.zoom) * 2.4; c.translate(SX + PW / 2, 420); c.scale(z, z); c.translate(-(SX + PW / 2), -420); }
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const a = smooth(0.4, 1.6, t);
    text(c, 'Đêm thứ tư · trang tám', SX - PW / 2, PY0 + 150, 32, 0.7 * a, 'center', '58,40,34');
    text(c, 'Đêm không ai bắn', SX - PW / 2, PY0 + 214, 40, 0.92 * a, 'center', '58,40,34', SERIF);
    inkLine(c, [[SX - PW / 2 - 70, PY0 + 246], [SX - PW / 2 + 70, PY0 + 246]], 1.6, `rgba(58,42,34,${0.6 * a})`);
    text(c, 'nước Bỉ, Giáng sinh năm 1914', SX - PW / 2, PY0 + 294, 26, 0.6 * a, 'center', '58,40,34');
    if (!tranh20(c, 'trang8', t, now)) {
    // tranh phác: hai bờ đất, một vạch tối giữa, một đốm hồng bên kia
    const k = smooth(0.8, 3.2, t), d = (pts, a0, a1, sz) => { const u = clamp((k - a0) / (a1 - a0), 0, 1); if (u > 0) inkLine(c, pts.slice(0, Math.max(2, Math.floor(pts.length * u))), sz, PAPER_INK, a0 * 9); };
    const x0 = SX + 40, x1 = SX + PW - 40;
    d(curve([[x0, 600], [x0 + 140, 590], [x0 + 300, 596], [x1, 588]], false, 6), 0, 0.35, 2.4);
    d(curve([[x0, 360], [x0 + 160, 366], [x0 + 320, 358], [x1, 364]], false, 6), 0.15, 0.5, 2);
    if (k > 0.4) { c.globalAlpha = 0.35 * smooth(0.4, 0.7, k); paint(c, [[x0, 470], [x1, 466], [x1, 490], [x0, 494]], '#3a2a26'); c.globalAlpha = 1; }
    if (k > 0.6) { const g = smooth(0.6, 1, k); halo(c, SX + 300, 352, 40, P8.pink, 0.6 * g); c.globalAlpha = g; paint(c, curve(oval(SX + 300, 352, 4, 5, 8), true, 2), '#ff9ac0'); smallFir(c, SX + 180, 590, 1, 0); c.globalAlpha = 1; }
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
    setTimeout(() => go('hao', 1400), 1200);
  },
};

// ---------- CẢNH: chiến hào ----------
let BG8 = null;
function bakeM8() {
  seed = 81; BG8 = {};
  const [bg, b] = layer(); BG8.nen = bg;
  const gr = b.createLinearGradient(0, 0, 0, 400); gr.addColorStop(0, P8.sky); gr.addColorStop(1, P8.sky2); b.fillStyle = gr; b.fillRect(0, 0, W, H);
  for (let i = 0; i < 180; i++) { const x = rnd() * W, y = rnd() * 300, v = rnd(); b.fillStyle = v > 0.8 ? '#d8d6f0' : '#6a6890'; b.beginPath(); b.arc(x, y, 0.5 + v, 0, 6.283); b.fill(); }
  // hàng cây trơ trụi xa xa sau chiến hào bên kia
  for (let k = 0; k < 9; k++) { const x = 80 + k * 190 + rnd() * 60, h = 70 + rnd() * 50; inkLine(b, [[x, 320], [x + 3, 320 - h]], 4, '#2a2a40'); for (let q = 0; q < 4; q++) inkLine(b, [[x + 2, 320 - h * (0.4 + q * 0.15)], [x + (q % 2 ? 22 : -22), 300 - h * (0.55 + q * 0.12)]], 2, '#2a2a40', q); }
  // bãi tuyết giữa hai chiến hào
  paint(b, curve([[-40, 340], [400, 330], [900, 338], [1640, 330], [1640, 700], [-40, 700]], true, 6), P8.snow);
  for (let q = 0; q < 26; q++) { const x = rnd() * W, y = 380 + rnd() * 240; b.globalAlpha = 0.5; inkLine(b, curve([[x - 40, y], [x, y - 4], [x + 50, y + 1]], false, 4), 2, P8.snowSh, q); } b.globalAlpha = 1;
  for (let q = 0; q < 12; q++) { const x = 120 + q * 120 + rnd() * 40, y = 430 + (q % 3) * 40; inkLine(b, [[x, y], [x + 2, y - 46]], 4, '#3a3036'); inkLine(b, [[x - 8, y - 40], [x + 12, y - 30]], 1.4, '#3a3036'); paint(b, curve(oval(x + 1, y - 48, 6, 3, 6), true, 2), '#dfe6f6'); if (q < 11) { b.globalAlpha = 0.6; inkLine(b, curve([[x, y - 30], [x + 60, y - 22], [x + 120, y - 32]], false, 6), 1.2, '#3a3036', q); inkLine(b, curve([[x, y - 18], [x + 60, y - 12], [x + 120, y - 20]], false, 6), 1.2, '#3a3036', q + 9); b.globalAlpha = 1; } } // cọc rào phủ tuyết
  sandbags(b, -40, W + 40, FAR8 + 10, 2, 0.55); // chiến hào bên kia
}
SC.hao = {
  enter() {
    if (!BG8) bakeM8(); H8.t0 = performance.now(); H8.phase = 'dat';
    if (!A8.wind) { A8.wind = loopNoise(0.0001, 'bandpass', 500, 0.8, 1); ramp(A8.wind.g.gain, 0.025, 5); }
    H8.mus = null; musKhiCo('alone-in-the-world', 0.3, 2.5, () => V.cur === 'hao' && !H8.mus, (m) => { H8.mus = m; });
    (async () => { await waitMs(1500); await keP('M8-01'); await waitMs(FAST ? 200 : 2500); await keP('M8-02', { khi: { 2: () => { H8.canDat = 1; } } }); if (H8.canDat && !H8.trees.some(Boolean)) hints(['chạm vào năm chỗ trống trên mép hào để cắm cây thông nhỏ'], 3); })();
  },
  draw(c, now, dt) {
    if (!BG8) bakeM8();
    const t = (now - H8.t0) / 1000;
    if (A8.wind) A8.wind.g.gain.setTargetAtTime(0.025 * (1 - H8.cho * 0.7) * (1 - H8.hat * 0.6) * breath(now), ac.currentTime, 0.8);
    const moi = co20('d8'); if (moi) nenHao20(c, now); else c.drawImage(BG8.nen, 0, 0);
    // nến bên kia
    for (let k = 0; k < 5; k++) { const ft = H8.far[k], lit = ft ? Math.max(H8.hat ? 1 : 0, 1 - (now - ft) / 1300) : H8.hat; if (lit > 0.01) if (moi) nenXa20(c, XS8[k], FAR8 - 4, 0.6, lit, now); else { halo(c, XS8[k], FAR8 - 10, 50, P8.warm, 0.6 * lit); paint(c, curve(oval(XS8[k], FAR8 - 12, 3, 5, 8), true, 2), '#ffd890'); } }
    // đốm hồng bên kia: người gác đèn giữ đèn chờ
    if (H8.hong) { const k = smooth(H8.hong, H8.hong + 1500, now), br = 1 + 0.15 * Math.sin(now * 0.0021) * (0.4 + H8.cho); halo(c, 800, FAR8 - 30, 90 * br, P8.pink, 0.7 * k); drawLantern(c, 800, FAR8 - 30, 0.4, P8.pink, 1); if (H8.cho > 0 && moi) mem20(c, 800, 520, 620, '255,170,205', 0.4 * H8.cho, 0.3); else if (H8.cho > 0) { c.globalAlpha = 0.25 * H8.cho; paint(c, curve([[160, 600], [800, 380], [1440, 600], [1440, 640], [160, 640]], true, 6), 'rgba(255,190,210,1)'); c.globalAlpha = 1; } } // hơi ấm lan ra mép tuyết
    // vạch tối giữa bãi tuyết
    if (H8.line > 0) if (moi) vachToi20(c, now, H8.line); else { c.globalAlpha = 0.55 * H8.line; paint(c, curve([[-40, 486], [400, 478], [900, 490], [1640, 480], [1640, 520], [900, 528], [400, 516], [-40, 524]], true, 6), '#120e18'); c.globalAlpha = 1; }
    // sương
    if (H8.mist > 0) for (let q = 0; q < 6; q++) { const x = ((q * 340 + now * 0.012 * (q % 2 ? 1 : -1)) % 2000 + 2000) % 2000 - 200; if (moi) { mem20(c, x, 410 + (q % 3) * 56, 330, '196,206,244', 0.3 * H8.mist, 0.16); continue; } c.globalAlpha = 0.18 * H8.mist; paint(c, curve(oval(x, 420 + (q % 3) * 50, 260, 40, 14), true, 5), '#a8b0c8'); } c.globalAlpha = 1;
    // lính hai bên bước ra bãi giữa (bóng xa)
    if (H8.ra && moi) linhRa20(c, now); else if (H8.ra) { const u = smooth(H8.ra, H8.ra + 7000, now); // lính hai bên bước ra: chỉ thấy những ngọn nến cầm tay đi tới rồi chụm đôi giữa bãi
      for (let k = 0; k < 5; k++) { const mx = 300 + k * 260 + (k > 1 ? 120 : 0), my = 468 + (k % 2) * 14; [[FAR8 + 4, 0.7, -1], [640, 1, 1]].forEach(([y0, sc, d]) => { const x = mx + d * lerp(70, 10, u), y = lerp(y0, my, u) + Math.sin(now * 0.005 + k + d) * 2 * (1 - u); if (moi) { nenXa20(c, x, y + 14 * sc, sc, 1, now); return; } halo(c, x, y - 20, 50 * sc, P8.warm, 0.6); boxInk(c, x - 3 * sc, y, 6 * sc, 14 * sc, '#efe4c8', 1); paint(c, curve([[x, y - 26 * sc], [x + 4 * sc, y - 18 * sc], [x, y - 13 * sc], [x - 4 * sc, y - 18 * sc]], true, 3), '#ffd890'); }); } }
    // đèn lồng hồng đứng chờ giữa bãi
    if (H8.denGiua) { const k = smooth(H8.denGiua, H8.denGiua + 2000, now); c.globalAlpha = k; drawGac(c, 880, 470, 0.55, { look: -1, litSide: -1 }); drawLantern(c, 860, 430, 0.55, P8.pink, 1); halo(c, 860, 430, 160, P8.pink, 0.7 * k); c.globalAlpha = 1; }
    // bé tím: trong hào, nửa người khuất sau bao cát; hoặc đang bước ra bãi giữa
    const em = H8.emRa ? (() => { const u = smooth(H8.emRa, H8.emRa + 4500, now); return { x: lerp(690, 760, u), y: lerp(662, 476, u), s: lerp(1, 0.6, u), walk: u < 1 }; })() : { x: 690, y: 662, s: 1, walk: false }; // đứng trên bậc bắn, nhô khỏi bao cát
    drawEm(c, em.x, em.y, em.s, { look: H8.emRa ? 0.5 : 0, lit: 0.4, step: em.walk ? now * 0.01 : 0, closed: H8.hat && !H8.emRa && Math.sin(now * 0.0016) > 0.3 });
    if (H8.mu) this.cap(c, em, now);
    // mép hào bên này: bao cát, cây thông nhỏ, nến
    if (moi) lop9(c, 'e8bao'); else sandbags(c, -40, W + 40, 672, 3, 1);
    for (let k = 0; k < 5; k++) { if (H8.trees[k]) { const sc = smooth(H8.trees[k], H8.trees[k] + 400, now); c.save(); c.translate(XS8[k], NEAR8 + 18); c.scale(sc, sc); smallFir(c, 0, 0, 1.15, H8.lit[k], P8.warm, now); c.restore(); } else if (H8.canDat) { halo(c, XS8[k], NEAR8, 36, '255,230,190', 0.25 + 0.1 * Math.sin(now * 0.005 + k)); } }
    H8.smoke = H8.smoke.filter((s) => { const u = (now - s.t) / 1500; if (u > 1) return false; c.globalAlpha = (1 - u) * 0.5; paint(c, curve(oval(s.x + Math.sin(u * 6) * 6, s.y - u * 60, 4 + u * 8, 4 + u * 8, 8), true, 3), '#9a9ab0'); c.globalAlpha = 1; return true; });
    // tuyết rơi, dịu lại khi đèn bên kia đang chờ
    const sp = 1 - H8.cho * 0.6;
    for (let q = 0; q < 60; q++) { const sx = ((q * 137 + now * 0.012 * sp * (1 + (q % 3) * 0.3)) % (W + 100)) - 50, sy = ((q * 211 + now * 0.035 * sp * (1 + (q % 4) * 0.2)) % (H + 40)) - 20; c.globalAlpha = 0.35 + (q % 3) * 0.15; paint(c, curve(oval(sx, sy, 2 + (q % 3), 2 + (q % 3), 6), true, 2), '#eef2ff'); } c.globalAlpha = 1;
    const lights = [{ x: 800, y: 640, r: 260, a: 0.4 }];
    for (let k = 0; k < 5; k++) if (H8.lit[k]) lights.push({ x: XS8[k], y: NEAR8 - 40, r: 180, a: 0.8 * H8.lit[k] });
    if (H8.hong) lights.push({ x: 800, y: FAR8 - 30, r: 200 + 200 * H8.cho, a: 0.8 });
    if (H8.hat) lights.push({ x: 800, y: 450, r: 900 * H8.hat, a: 0.5 });
    if (H8.denGiua) lights.push({ x: 860, y: 430, r: 320, a: 0.8 });
    darkness(c, 0.62 - H8.hat * 0.2, lights, '6,8,20');
    vignette(c, 0.65); grain(c, 0.45);
  },
  cap(c, em, now) { // mũ len quá khổ: người lính cạnh bé đặt mũ lên đầu (tụt che mắt), rồi cúi xuống xắn vành lên
    const s = em.s, hx = em.x, top = em.y - 108 * s, cy0 = top + 24 * s;
    const t1 = now - H8.mu, u = ease(smooth(500, 1400, t1)), lift = H8.xan ? ease(smooth(H8.xan + 500, H8.xan + 1500, now)) : 0;
    const cy = cy0 - lift * 32 * s, hatX = hx + (1 - u) * 78 * s, hatY = cy - (1 - u) * 74 * s - Math.sin(u * Math.PI) * 14 * s; // mũ đi từ tay người lính, vòng nhẹ lên rồi chụp xuống
    // tay với tới đâu: lúc đặt mũ thì cầm mép phải chiếc mũ; lúc xắn thì nắm mép vành
    let r = 0, gx = 0, gy = 0;
    if (!H8.xan || now - H8.xan < 0) { r = 1 - smooth(1500, 2300, t1); gx = hatX + 50 * s; gy = hatY - 18 * s; }
    else { const tx = now - H8.xan; r = smooth(0, 500, tx) * (1 - smooth(1700, 2500, tx)); gx = hx + 50 * s; gy = cy + 26 * s; }
    const ra = smooth(0, 450, t1), lx = em.x + 218 * s + (1 - ra) * 60, ly = em.y + 46 * s, ls = 1.3 * s; // người lớn: cao gấp đôi bé, đứng giữa hai cây thông // người lính bước vào đứng sát bên phải
    if (!H8.emRa || now < H8.emRa + 600) linh8(c, lx, ly, ls, r, gx, gy, now, ra * (H8.emRa ? 1 - smooth(H8.emRa, H8.emRa + 600, now) : 1));
    c.save(); c.translate(hatX, hatY); c.scale(s, s); c.rotate((1 - u) * 0.18);
    if (co20('d8')) { lop9(c, 'e8mu'); c.save(); c.translate(0, 14); c.scale(1, 1 - lift * 0.3); lop9(c, 'e8vanh'); c.restore(); c.restore(); if (r > 0.02 && !(H8.emRa && now > H8.emRa + 600)) linhTay8(c, gx, gy, 1.3 * s); return; }
    const cap = curve([[-50, 18], [-52, -16], [-36, -52], [0, -64], [36, -52], [52, -16], [50, 18]], false, 6).concat([[50, 18]]);
    paint(c, cap, '#6a6a4a'); within(c, cap, () => { for (let q = -4; q <= 4; q++) inkLine(c, [[q * 12, -70], [q * 12 + 2, 24]], 1.3, '#4e4e36', q, false); }); inkLine(c, cap, 2.4, INK, 1, false);
    const bh = 22 - lift * 8, brim = [[-54, 16], [54, 16], [54, 16 + bh], [-54, 16 + bh]]; paint(c, brim, '#7a7a56'); edges6(c, brim, 2.2); for (let q = -5; q <= 5; q++) inkLine(c, [[q * 10, 18], [q * 10, 14 + bh]], 1.1, '#5a5a3e', q, false);
    blob(c, curve(oval(0, -66, 14, 12, 10), true, 3), '#8a8a62', 2, INK, 5, 3);
    c.restore();
    if (r > 0.02 && !(H8.emRa && now > H8.emRa + 600)) linhTay8(c, gx, gy, 1.3 * s);
  },
  down(p) {
    if (H8.canDat) { const k = XS8.findIndex((x) => Math.abs(p[0] - x) < 90 && p[1] > NEAR8 - 120 && p[1] < NEAR8 + 80); if (k >= 0 && !H8.trees[k]) { H8.trees[k] = performance.now(); hintsOff(); const t = ac.currentTime; burst(t, 0.2, 'lowpass', 700, 0.8, 0.12); burst(t + 0.05, 0.25, 'bandpass', 3000, 0.6, 0.03); if (H8.trees.every(Boolean)) { H8.canDat = 0; (async () => { await waitMs(800); await keP('M8-03', { ngay: 1, khi: { 1: () => { H8.canDau = 1; } } }); if (H8.canDau) hints(['chạm vào cây thông ở giữa để thắp ngọn nến đầu tiên'], 3); })(); } } return; }
    if (H8.canDau && Math.abs(p[0] - 800) < 100 && p[1] > NEAR8 - 140 && p[1] < NEAR8 + 60) { H8.canDau = 0; hintsOff(); keQua('M8-03'); this.light(2); (async () => { await waitMs(FAST ? 300 : 2000); await keP('M8-04', { ngay: 1, khi: { 1: () => { H8.hong = performance.now(); glass(ac.currentTime, 88, 0.05, 4, 0.95); } } }); // “một đốm sáng màu hồng vừa bật lên”: đúng lúc ấy đèn mới bật
        const t0 = performance.now(); await new Promise((ok) => { const f = () => { H8.cho = Math.min(1, (performance.now() - t0) / (FAST ? 500 : 4000)); if (performance.now() - t0 < (FAST ? 800 : 10000)) requestAnimationFrame(f); else ok(); }; f(); }); // giữ đèn chờ mười giây
        const t1 = performance.now(); const f2 = () => { H8.cho = Math.max(0, 1 - (performance.now() - t1) / 2000); if (H8.cho > 0) requestAnimationFrame(f2); }; f2();
        await keP('M8-05', { khi: { // “ba ngọn nến chớp sáng chậm rãi”: bên kia chớp thử ba ngọn; tới “bên này thắp một ngọn” thì bắt đầu lượt đầu
          0: () => LUOT8[1].forEach((k, j) => setTimeout(() => { H8.far[k] = performance.now(); glass(ac.currentTime, NOT8[k] + 12, 0.035, 2, 0.95); }, FAST ? j * 60 : 900 + j * 1150)),
          1: () => { H8.lit = [0, 0, 0, 0, 0]; H8.luot = 0; blinkFar(LUOT8[0]); },
        } }); if (H8.luot < 2) hints(['nhìn những ngọn nến bên kia chớp, rồi thắp lại đúng những cây bên này, đúng thứ tự', 'chạm vào đốm hồng bên kia để xem lại'], 8); })(); return; }
    if (H8.canTap && dist(p, [800, FAR8 - 30]) < 80 * TAY) { H8.lit = [0, 0, 0, 0, 0]; blinkFar(LUOT8[H8.luot]); return; }
    if (H8.canTap) { const k = XS8.findIndex((x) => Math.abs(p[0] - x) < 90 && p[1] > NEAR8 - 140 && p[1] < NEAR8 + 80); if (k < 0) return; const seq = LUOT8[H8.luot];
      if (k === seq[H8.i]) { this.light(k); H8.i++; if (H8.i === seq.length) { H8.canTap = false; const n = H8.luot; H8.luot++; (async () => { await waitMs(1200); if (H8.luot < 3) { H8.lit = [0, 0, 0, 0, 0]; blinkFar(LUOT8[H8.luot]); } else this.sing(); })(); } }
      else { H8.smoke.push({ x: XS8[k], y: NEAR8 - 50, t: performance.now() }); burst(ac.currentTime, 0.3, 'highpass', 2000, 0.6, 0.04); H8.canTap = false; H8.miss = (H8.miss || 0) + 1; if (H8.miss === 2) hints(['thứ tự quan trọng: ngọn nào chớp trước thì thắp trước'], 1); setTimeout(() => { H8.lit = [0, 0, 0, 0, 0]; blinkFar(LUOT8[H8.luot]); }, 1400); } }
  },
  light(k) { H8.lit[k] = 1; const t = ac.currentTime; burst(t, 0.06, 'bandpass', 3200, 3, 0.05); glass(t + 0.05, NOT8[k] + 12, 0.04, 2.2, 0.85); },
  sing() {
    hintsOff();
    (async () => {
      await waitMs(1500);
      if (H8.mus) stopMus(H8.mus, 2.5); // nhạc nền lặng hẳn rồi giọng hát xa mới cất lên, không chồng hai giai điệu
      const tS = ac.currentTime + 2.8; let t = tS; for (let s = 0; s < 2; s++) { const [a, b] = SLOT6[s], base = ON6[a]; for (let i = a; i <= b; i++) { const [m, d] = STILLE[i]; hen6(t + (ON6[i] - base) * 0.4, (u) => choir(u, m, d * 0.4, 0.006)); } t += 24 * 0.4; } // giọng xa, rất khẽ
      await waitMs(FAST ? 200 : 4200); await keP('M8-06'); await waitMs(FAST ? 200 : 2500);
      await waitMs(Math.max(0, (t - ac.currentTime - 0.6) * 1000) * (FAST ? 0.05 : 1)); // chờ bên kia hát hết câu, không chồng lên nhau
      let hatXong = t; // “bên này lặng đi một nhịp… rồi hát nối theo”: lặng thật một nhịp, tới chữ “hát nối theo” thì bên này mới cất tiếng, có ghi-ta
      await keP('M8-07', { khi: { 1: () => {
        let t2 = Math.max(ac.currentTime + 0.2, t + 0.6); for (let s = 2; s < 6; s++) t2 += phrase6(s, t2, { hat: true, g: 0.03, e8: 0.4 }); hatXong = t2;
        const t0 = performance.now(); const tk = () => { const u = Math.min(1, (performance.now() - t0) / 9000); H8.hat = u; H8.mist = 1 - u; H8.line = 1 - u; H8.lit = H8.lit.map(() => 1); if (u < 1) requestAnimationFrame(tk); }; tk();
      } } }); await waitMs(FAST ? 200 : 2500);
      H8.mu = performance.now(); bagRustle(); await waitMs(FAST ? 300 : 900); await keP('M8-08', { khi: { 1: () => { H8.xan = performance.now(); } } }); await waitMs(FAST ? 300 : 900); // tới câu “cúi xuống, xắn gọn vành mũ” thì người lính mới xắn
      await waitMs(Math.max(0, (hatXong - ac.currentTime - 1) * 1000) * (FAST ? 0.05 : 1)); // bài hát hai bờ ngân hết rồi nhạc mới vào
      H8.oath = playMus('oath-of-the-guardians', 0.55, 3); H8.ra = performance.now(); H8.emRa = performance.now() + 1500;
      await keP('M8-09'); await waitMs(FAST ? 200 : 2500); H8.denGiua = performance.now(); await keP('M8-10'); await waitMs(FAST ? 300 : 5000);
      go('het8', 3000);
    })();
  },
};

// ---------- CẢNH: trang sách sau chương tám ----------
SC.het8 = {
  enter() { this.t0 = performance.now(); this.r = []; hushAll(A8, 4); (async () => { await waitMs(2000); ke('M8-11'); })(); LUU.set('m8', Date.now()); },
  draw(c, now) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const ln = (s, at, y, size, a = 0.85, font = HAND) => text(c, s, SX - PW / 2, y, size, a * smooth(at, at + 1.2, t), 'center', '58,40,34', font);
    ln('Đêm không ai bắn', 0.4, PY0 + 110, 34, 0.9, SERIF);
    ln('Giáng sinh năm 1914, trên mặt trận nước Bỉ,', 1.6, PY0 + 190, 24);
    ln('lính hai bên chiến hào ngừng bắn, đặt cây', 1.9, PY0 + 224, 24);
    ln('thông nhỏ thắp nến lên bờ đất, hát đáp nhau', 2.2, PY0 + 258, 24);
    ln('rồi bước ra khoảng đất giữa bắt tay.', 2.5, PY0 + 292, 24);
    ln('Khi một người thắp sáng trước,', 4.0, PY0 + 370, 27, 0.9);
    ln('bóng tối tự khắc dừng lại.', 4.4, PY0 + 406, 27, 0.9);
    const k = smooth(1, 4.5, t), hx = SX + PW / 2;
    if (!tranh20(c, 'het8', t, now)) {
    c.globalAlpha = k; for (let q = 0; q < 5; q++) smallFir(c, hx - 200 + q * 100, PY1 - 140, 1.3, 1, q === 2 ? P8.pink : P8.warm, now); inkLine(c, [[hx - 260, PY1 - 136], [hx + 260, PY1 - 140]], 2, PAPER_INK); c.globalAlpha = 1;
    }
    darkness(c, 0.45, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX, y: 430, r: 820, a: 0.9 }], '6,4,12');
    if (t > 15) {
      const a = smooth(15, 16.2, t), yb = Math.min(H, keView().bot) - 30;
      c.fillStyle = `rgba(6,4,12,${0.6 * a})`; c.fillRect(-400, yb - 60, W + 800, 400);
      c.save(); c.globalAlpha = a; text(c, 'lật trang', 690, yb - 6, 28, 0.85, 'center', '255,214,170'); text(c, 'về nhà', 910, yb - 6, 26, 0.6); c.restore();
      this.r = [{ x: 600, y: yb - 50, w: 180, h: 80, f: () => (SC.cho2338 ? go('cho2338', 2000) : say('Trang cuối đang chờ đúng giờ hẹn…', 2600)) }, { x: 830, y: yb - 50, w: 160, h: 80, f: () => location.assign('../../home/') }];
    }
    vignette(c, 0.6); grain(c, 0.4);
  },
  tap(p) { const r = (this.r || []).find((x) => inR(p, x)); if (r) r.f(); },
};
