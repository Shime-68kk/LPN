'use strict';
// ĐÊM THỨ TƯ · CHƯƠNG 7 · LÁ THƯ GỬI ĐI RẤT XA (London 1843 · New York 1897)
// Nhịp: trang bảy → London sương mù (ngắn): bỏ thiệp vào túi, đi dọc dãy nhà, nhét thiệp qua khe cửa thì ô kính tầng trên sáng đèn
// → người đưa thư (chỉ là bóng) nhét nhầm bé vào túi, chỉ thò chiếc nơ: chạm nơ ba lần để trèo ra
// → gió tuyết nhấc phong bì bay qua đại dương ("Wind take me home" vọng lại) → New York 1897, bậu cửa sổ phủ tuyết:
//   bẻ dấu sáp, đọc thư Virginia → ba ô kính phủ sương, giữ tay lau từng ô, mỗi ô một điều mắt không thấy
// → trên bậu có sẵn tấm thiệp không đề tên (bóng đèn hồng lướt qua trong kính) → trang sách.
// Lá thư thật năm 1897 đã thuộc phạm vi công cộng; ở đây chỉ kể lại ý, không chép nguyên văn. Chữ trong cảnh: nháp Claude, chờ duyệt.

const P7 = { fog: '#4a4a62', brick: '#6e3e34', brickSh: '#4e2a24', mortar: '#8a6a5a', sash: '#e8e2d4', door: '#1e2430', stone: '#9a96a2', warm: '255,196,120', paper: '#f2e8d0', wax: '#a8323a' };
const gY7 = (wx) => 700;
const W7 = 3000, DOORS7 = [820, 1380, 1940, 2500];
const M7 = { wx: 380, tx: 380, cam: 0, step: 0, lastStep: 0, hold: null, canWalk: false, said: {}, the: 0, gui: [0, 0, 0, 0], fly: null, tui: 0, no: 0, ra: 0, pmX: 220 };

const postSlot = () => { const t = ac.currentTime; burst(t, 0.08, 'bandpass', 2600, 2, 0.06); tone(t + 0.05, 820, 760, 0.02, 0.12, 'triangle'); burst(t + 0.12, 0.05, 'lowpass', 400, 1, 0.08); };
const bagRustle = () => { const t = ac.currentTime; burst(t, 0.3, 'bandpass', 1200, 0.7, 0.07); };
const sealCrack = () => { const t = ac.currentTime; burst(t, 0.04, 'highpass', 3000, 1, 0.14); burst(t + 0.03, 0.08, 'bandpass', 1400, 3, 0.06); };

// ---------- vẽ ----------
function terrace(c, x, gy, w, o = {}) { // nhà phố gạch London: hai tầng, cửa sổ kéo khung trắng, cửa đen có khe thư bằng đồng, bậc đá và lan can sắt
  const h = 420, L = x - w / 2;
  boxInk(c, L, gy + 4, w, h, P7.brick, 2.6);
  c.save(); c.beginPath(); c.rect(L, gy - h, w, h); c.clip();
  for (let r = 0; r < 42; r++) { const y = gy - h + r * 10; inkLine(c, [[L, y], [L + w, y]], 0.8, P7.mortar, r, false); for (let q = (r % 2) * 14; q < w; q += 28) inkLine(c, [[L + q, y], [L + q, y + 10]], 0.8, P7.mortar, q, false); }
  paint(c, [[L + w * 0.72, gy - h], [L + w, gy - h], [L + w, gy + 4], [L + w * 0.72, gy + 4]], 'rgba(20,10,20,.2)');
  c.restore();
  boxInk(c, L - 8, gy - h + 4, w + 16, 16, P7.stone, 2); // gờ mái
  const sash = (wx, wy, ww, wh, lit) => { boxInk(c, wx - ww / 2 - 6, wy + 8, ww + 12, 10, P7.stone, 1.6); boxInk(c, wx - ww / 2, wy, ww, wh, lit > 0 ? `rgb(${Math.round(42 + 213 * lit)},${Math.round(44 + 160 * lit)},${Math.round(64 + 70 * lit)})` : '#2a2c40', 2); inkLine(c, [[wx - ww / 2, wy - wh / 2], [wx + ww / 2, wy - wh / 2]], 3, P7.sash); inkLine(c, [[wx, wy - wh], [wx, wy]], 2, P7.sash); inkLine(c, [[wx - ww / 2, wy - wh / 4], [wx + ww / 2, wy - wh / 4]], 1.4, P7.sash); inkLine(c, [[wx - ww / 2, wy - wh * 0.75], [wx + ww / 2, wy - wh * 0.75]], 1.4, P7.sash); boxInk(c, wx - ww / 2 - 4, wy - wh, ww + 8, 8, P7.stone, 1.4); };
  sash(x - w * 0.22, gy - 250, 70, 110, o.lit || 0); sash(x + w * 0.22, gy - 250, 70, 110, o.lit2 || 0);
  sash(x + w * 0.22, gy - 70, 76, 120, 0.15);
  // cửa: đen, ô kính quạt phía trên, khe thư đồng
  const dx = x - w * 0.18; const fan = curve([[dx - 34, gy - 150], [dx - 26, gy - 170], [dx, gy - 180], [dx + 26, gy - 170], [dx + 34, gy - 150]], false, 5); paint(c, fan.concat([[dx + 34, gy - 150]]), o.lit ? '#d8b070' : '#3a3a50'); inkLine(c, fan, 2, INK, 1, false); for (let k = -2; k <= 2; k++) inkLine(c, [[dx, gy - 150], [dx + k * 14, gy - 172 + Math.abs(k) * 4]], 1.2, P7.sash);
  boxInk(c, dx - 34, gy - 26, 68, 124, P7.door, 2.4); for (let k = 0; k < 2; k++) for (let j = 0; j < 2; j++) boxInk(c, dx - 26 + k * 30, gy - 92 + j * 56, 22, 44, '#2a3040', 1);
  boxInk(c, dx - 16, gy - 84, 32, 7, o.slot ? '#e8c870' : '#b89850', 1.4); paint(c, curve(oval(dx + 22, gy - 70, 3, 3, 6), true, 2), '#c8a860');
  [0, 1, 2].forEach((k) => boxInk(c, dx - 46 - k * 6, gy + 4 - k * 0 + k * 0, 92 + k * 12, 9 + k * 0, P7.stone, 1.6)); boxInk(c, dx - 52, gy + 4, 104, 10, P7.stone, 1.6);
  for (let q = L + w * 0.42; q < L + w; q += 12) inkLine(c, [[q, gy + 4], [q, gy - 40]], 1.6, '#1a1a24', q); inkLine(c, [[L + w * 0.42, gy - 40], [L + w, gy - 40]], 2.4, '#1a1a24');
  for (let q = L + w * 0.42; q < L + w; q += 12) paint(c, [[q - 3, gy - 40], [q, gy - 48], [q + 3, gy - 40]], '#1a1a24');
  return { door: dx, win: [[x - w * 0.22, gy - 305], [x + w * 0.22, gy - 305]] };
}
function gasLamp(c, x, gy, now) { boxInk(c, x - 5, gy + 4, 10, 220, '#1e2028', 1.8); inkLine(c, [[x - 18, gy - 216], [x + 18, gy - 216]], 3, '#1e2028'); const g = [[x - 16, gy - 216], [x - 20, gy - 256], [x + 20, gy - 256], [x + 16, gy - 216]]; paint(c, g, '#ffe0a0'); edges6(c, g, 2); paint(c, [[x - 24, gy - 256], [x, gy - 274], [x + 24, gy - 256]], '#1e2028'); halo(c, x, gy - 236, 200, '255,214,150', 0.45 + 0.03 * Math.sin(now * 0.004 + x)); }
function postman(c, x, gy, now, o = {}) { // người đưa thư chỉ là bóng: áo choàng dài, mũ chóp, túi da lớn bên hông
  c.save(); c.translate(x, gy); c.scale(o.flip ? -1 : 1, 1);
  const st = o.walk ? Math.sin(now * 0.008) * 6 : 0;
  inkLine(c, [[-10, -60], [-12 + st, 0]], 12, '#14141e'); inkLine(c, [[10, -60], [12 - st, 0]], 12, '#14141e');
  paint(c, curve([[-34, -60], [-30, -170], [-18, -196], [18, -196], [30, -170], [34, -60], [0, -50]], true, 5), '#1a1a26');
  paint(c, curve([[-30, -160], [-34, -100], [-20, -96], [-16, -150]], true, 4), '#3a1a1e'); // dải đỏ thẫm áo đưa thư
  paint(c, curve(oval(0, -214, 18, 20, 12), true, 3), '#1a1a26');
  boxInk(c, -20, -228, 40, 8, '#14141e', 1); boxInk(c, -15, -232, 30, 40, '#14141e', 1); // mũ chóp
  const bx = 34, by = -96; inkLine(c, [[-20, -190], [bx, by - 40]], 4, '#5a3a24');
  const bag = curve([[bx - 34, by - 40], [bx + 40, by - 44], [bx + 46, by + 10], [bx + 30, by + 30], [bx - 26, by + 28], [bx - 40, by + 8]], true, 5); blob(c, bag, '#7a5030', 2.6, INK, 1, 5); inkLine(c, [[bx - 34, by - 30], [bx + 40, by - 34]], 2, '#5a3a24');
  c.restore();
  return [x + (o.flip ? -34 : 34), gy - 96];
}
function cardArt(c, x, y, s = 1, rot = 0, o = {}) { // tấm thiệp nhỏ: giấy ngà, viền đỏ, tranh cành nhựa ruồi
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const p = [[-30, 22], [-30, -22], [30, -22], [30, 22]]; paint(c, p, P7.paper); edges6(c, p, 1.6);
  inkLine(c, [[-26, -18], [26, -18], [26, 18], [-26, 18], [-26, -18]], 1.2, '#a8323a', 1, false);
  if (!o.trang) { [[-6, 0, 0.5], [6, 2, -0.4]].forEach(([lx, ly, r], k) => { c.save(); c.translate(lx, ly); c.rotate(r); paint(c, curve([[-10, 0], [-5, -5], [0, -2], [5, -6], [10, 0], [5, 4], [0, 2], [-5, 5]], true, 3), '#3a6a4a'); c.restore(); }); [[0, -2], [-3, 3], [3, 3]].forEach(([bx, by]) => paint(c, curve(oval(bx, by, 2.6, 2.6, 6), true, 2), '#c8323a')); }
  c.restore();
}

// ---------- CẢNH: trang bảy (mở đêm bốn) ----------
const MUC_HONG_7 = ['Đêm cuối rồi…', 'những trang còn lại là để gửi đi.'];
SC.trang7 = {
  enter() { this.t0 = performance.now(); this.ready = false; this.zoom = 0; paperFlip(1); if (typeof A6 !== 'undefined') hushAll(A6, 3); moChuong(57); loadMus('wind-take-me-home'); keLoad(['M7-01', 'M7-02', 'M7-03', 'M7-04', 'M7-05', 'M7-06', 'M7-07', 'M7-08', 'M7-09', 'M7-10', 'M7-11']); setTimeout(() => { this.ready = true; hints(['chạm vào trang tranh'], 3); }, FAST ? 300 : 3600); },
  draw(c, now) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save();
    if (this.zoom > 0) { const z = 1 + ease(this.zoom) * 2.4; c.translate(SX + PW / 2, 420); c.scale(z, z); c.translate(-(SX + PW / 2), -420); }
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const a = smooth(0.4, 1.6, t);
    text(c, 'Đêm thứ tư · trang bảy', SX - PW / 2, PY0 + 150, 32, 0.7 * a, 'center', '58,40,34');
    text(c, 'Lá thư gửi đi rất xa', SX - PW / 2, PY0 + 214, 38, 0.92 * a, 'center', '58,40,34', SERIF);
    inkLine(c, [[SX - PW / 2 - 70, PY0 + 246], [SX - PW / 2 + 70, PY0 + 246]], 1.6, `rgba(58,42,34,${0.6 * a})`);
    text(c, 'London 1843 · New York 1897', SX - PW / 2, PY0 + 294, 26, 0.6 * a, 'center', '58,40,34');
    text(c, MUC_HONG_7[0], SX - PW / 2, PY1 - 120, 24, 0.9 * smooth(1.6, 2.8, t), 'center', '200,90,130'); text(c, MUC_HONG_7[1], SX - PW / 2, PY1 - 86, 24, 0.9 * smooth(2.2, 3.4, t), 'center', '200,90,130');
    if (!tranh20(c, 'trang7', t, now)) {
    // tranh phác: bậu cửa sổ, tấm thiệp, bóng đèn hồng đi xa
    const k = smooth(0.8, 3.2, t), d = (pts, a0, a1, sz) => { const u = clamp((k - a0) / (a1 - a0), 0, 1); if (u > 0) inkLine(c, pts.slice(0, Math.max(2, Math.floor(pts.length * u))), sz, PAPER_INK, a0 * 9); };
    const bx = SX + 220, by = 560;
    d([[bx - 160, by - 300], [bx + 160, by - 300]], 0, 0.12, 2.4); d([[bx + 160, by - 300], [bx + 160, by]], 0.1, 0.22, 2.4); d([[bx + 160, by], [bx - 160, by]], 0.2, 0.32, 2.4); d([[bx - 160, by], [bx - 160, by - 300]], 0.3, 0.42, 2.4);
    d([[bx, by - 300], [bx, by]], 0.2, 0.45, 1.8); d([[bx - 160, by - 150], [bx + 160, by - 150]], 0.25, 0.5, 1.8);
    d([[bx - 190, by + 14], [bx + 190, by + 14]], 0.3, 0.55, 2.4);
    if (k > 0.5) { c.globalAlpha = smooth(0.5, 0.8, k); cardArt(c, bx + 40, by - 6, 1.2, -0.08); c.globalAlpha = 1; }
    if (k > 0.7) { const g = smooth(0.7, 1, k); halo(c, bx - 90, by - 210, 40, '255,170,205', 0.6 * g); c.globalAlpha = g; drawLantern(c, bx - 90, by - 210, 0.4, '255,170,205', 1); c.globalAlpha = 1; drawTuft(c, bx - 96, by - 252, 0.36, smooth(4.6, 4.9, t) * (1 - smooth(5.7, 6.1, t))); }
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
    setTimeout(() => go('london', 1400), 1200);
  },
};

// ---------- CẢNH: London ----------
let BG7 = null;
function bakeM7() {
  seed = 71; BG7 = {};
  const [sky, s] = layer(); BG7.sky = sky;
  const gr = s.createLinearGradient(0, 0, 0, 700); gr.addColorStop(0, '#22243a'); gr.addColorStop(1, '#55556e'); s.fillStyle = gr; s.fillRect(0, 0, W, H);
  const [far, f] = layer(3200, 600); BG7.xa = far; // mái nhà, ống khói, mái vòm xa trong sương
  for (let k = 0; k < 34; k++) { const x = k * 96 + rnd() * 30, h = 160 + rnd() * 120, w = 90 + rnd() * 40; paint(f, [[x, 600], [x, 600 - h], [x + w, 600 - h], [x + w, 600]], '#3a3a54'); for (let q = 0; q < 2; q++) { const cx = x + 18 + q * (w - 40); paint(f, [[cx, 600 - h], [cx, 600 - h - 30], [cx + 14, 600 - h - 30], [cx + 14, 600 - h]], '#3a3a54'); } if (rnd() > 0.5) { f.fillStyle = 'rgba(255,200,120,.6)'; f.fillRect(x + 20, 600 - h + 40, 8, 12); } }
  { const dx = 1700; paint(f, curve([[dx - 120, 380], [dx - 110, 300], [dx - 60, 250], [dx, 236], [dx + 60, 250], [dx + 110, 300], [dx + 120, 380]], false, 8).concat([[dx + 120, 600], [dx - 120, 600]]), '#34344e'); inkLine(f, [[dx, 236], [dx, 196]], 4, '#34344e'); } // mái vòm nhà thờ lớn xa xa
  const [nr, n] = layer(W7, H); BG7.gan = nr; BG7.nha = [];
  [400, 940, 1480, 2020, 2560, 3100].forEach((x) => BG7.nha.push(terrace(n, x, 700, 540, {}))); // dãy nhà liền vách
}
const lit7 = [0, 0, 0, 0];
SC.london = {
  enter() {
    if (!BG7) bakeM7();
    if (!A7.fog) { A7.fog = loopNoise(0.0001, 'lowpass', 500, 0.7, 1); ramp(A7.fog.g.gain, 0.03, 4); }
    (async () => { await waitMs(900); await keP('M7-01', { khi: { 1: () => { M7.canThe = 1; } } }); if (M7.canThe) hints(['chạm vào chồng thiệp để xếp vào túi'], 3); })();
  },
  draw(c, now, dt) {
    if (!BG7) bakeM7();
    let walking = false;
    const lim1 = M7.the ? 2500 : 520;
    if (M7.hold && M7.canWalk) M7.tx = M7.cam + clamp(M7.hold[0], 100, 1500) + (M7.hold[0] > 800 ? 260 : -260);
    if (M7.canWalk) { const dx = clamp(M7.tx, 300, lim1) - M7.wx; if (Math.abs(dx) > 3) { walking = true; M7.wx += Math.sign(dx) * Math.min(Math.abs(dx), 150 * dt); } }
    if (walking) { M7.step += dt * 8; if (Math.floor(M7.step / Math.PI) !== M7.lastStep) { M7.lastStep = Math.floor(M7.step / Math.PI); const t = ac.currentTime; burst(t, 0.05, 'bandpass', R(1600, 2400), 1.2, 0.1); } }
    M7.cam = clamp(lerp(M7.cam, M7.wx - 640, Math.min(1, dt * 3)), 0, W7 - W);
    // người đưa thư đi trước bé một quãng
    const pmT = M7.tui ? M7.pmX : M7.wx - 190; M7.pmX = lerp(M7.pmX, pmT, Math.min(1, dt * 1.6));
    const moi = nenPho20(c, now); if (!moi) {
    c.drawImage(BG7.sky, 0, 0);
    const o = -((M7.cam * 0.3) % 3200); c.drawImage(BG7.xa, o, 120); c.drawImage(BG7.xa, o + 3200, 120);
    c.fillStyle = 'rgba(120,120,150,.35)'; c.fillRect(-400, 0, W + 800, H); // sương
    paint(c, [[-400, 700], [W + 400, 700], [W + 400, H + 400], [-400, H + 400]], '#8a8a9e'); for (let q = 0; q < 20; q++) { const x = q * 90 - (M7.cam % 90); inkLine(c, [[x, 704], [x - 40, H + 10]], 1.2, '#6a6a80', q); } inkLine(c, [[-60, 700], [W + 60, 700]], 3, INK); // vỉa hè lát đá
    paint(c, [[-400, 800], [W + 400, 800], [W + 400, H + 400], [-400, H + 400]], '#5a5a70'); inkLine(c, [[-60, 800], [W + 60, 800]], 2, INK); // lòng đường
    c.drawImage(BG7.gan, -M7.cam, 0);
    }
    BG7.nha.forEach((r, i) => { if (i < 4 && lit7[i] > 0) r.win.forEach(([x, y], q9) => { const sx = x - M7.cam; if (moi) { cuaSang20(c, sx, y, lit7[i], now, i * 2 + q9); return; } c.globalAlpha = lit7[i]; paint(c, [[sx - 33, y + 53], [sx - 33, y - 53], [sx + 33, y - 53], [sx + 33, y + 53]], '#ffc87a'); inkLine(c, [[sx, y - 53], [sx, y + 53]], 2, P7.sash); inkLine(c, [[sx - 33, y], [sx + 33, y]], 3, P7.sash); cardArt(c, sx - 12, y + 40, 0.5, -0.1); c.globalAlpha = 1; halo(c, sx, y, 120, P7.warm, 0.4 * lit7[i]); }); });
    BG7.nha.slice(0, 4).forEach((r, i) => { const sx = r.door - M7.cam; if (M7.the && !M7.gui[i] && Math.abs(M7.wx - r.door) < 260) { halo(c, sx, 616, 40, '255,220,150', 0.5 + 0.2 * Math.sin(now * 0.006)); } });
    [700, 1260, 1820, 2380].forEach((x) => gasLamp(c, x - M7.cam + (moi ? 300 : 140), 700, now));
    // chồng thiệp trên thùng gỗ ở đầu phố
    const kx = 470 - M7.cam; if (kx > -100 && kx < W + 100) { if (moi) lop9(c, 'e7thung', kx, 702); else boxInk(c, kx - 40, 702, 80, 56, '#7a5236', 2); for (let q = 0; q < 4 - Math.min(4, M7.the * 2); q++) cardArt(c, kx + (q % 2) * 6 - 3, 636 - q * 6, 0.8, (q - 1.5) * 0.06); }
    // người đưa thư (bóng)
    const bagAt = postman(c, M7.pmX - M7.cam, 700, now, { walk: Math.abs(pmT - M7.pmX) > 4 });
    // thiệp đang bay vào khe cửa
    if (M7.fly) { const u = Math.min(1, (now - M7.fly.t) / 600); cardArt(c, lerp(M7.fly.x0, M7.fly.x1, ease(u)) - M7.cam, lerp(M7.fly.y0, M7.fly.y1, ease(u)) - Math.sin(u * Math.PI) * 60, 0.7 * (1 - u * 0.4), u * 1.5); if (u >= 1) M7.fly = null; }
    // bé tím, hoặc chỉ thò chiếc nơ hồng khỏi túi da
    const ex = M7.wx - M7.cam, ey = 704, bob = walking ? -Math.abs(Math.sin(M7.step)) * 4 : 0;
    if (M7.tui === 0) drawEm(c, ex, ey + bob, 1, { look: M7.tx < M7.wx ? -0.5 : 0.5, step: walking ? M7.step : 0, wind: 0.1, lit: 0.4 });
    else if (M7.tui === 1) { const [bx, by] = bagAt, wig = M7.no ? Math.sin((now - M7.no) * 0.03) * 0.4 * Math.max(0, 1 - (now - M7.no) / 600) : Math.sin(now * 0.008) * 0.12; c.save(); c.translate(bx, by - 46); c.rotate(wig); [-1, 1].forEach((d) => blob(c, curve([[0, 0], [d * 18, -10], [d * 22, 4], [d * 16, 10]], true, 4), '#ff9ac0', 2, INK, d + 2, 4)); paint(c, curve(oval(0, 0, 5, 5, 8), true, 2), '#e8709a'); c.restore(); }
    else if (M7.tui === 2) { const u = Math.min(1, (now - M7.ra) / 900), [bx, by] = bagAt; const x = lerp(bx, bx + 120, u), y = lerp(by - 50, ey, u) - Math.sin(u * Math.PI) * 120; drawEm(c, x, y, 1, { look: 0.5, lit: 0.4, closed: u < 1 }); if (u >= 1) { M7.tui = 0; M7.wx = M7.tx = x + M7.cam; } }
    darkness(c, 0.45, [{ x: ex, y: ey - 50, r: 220, a: 0.6 }, ...[700, 1260, 1820, 2380].map((x) => ({ x: x - M7.cam + (moi ? 300 : 140), y: 470, r: 300, a: 0.7 })), ...BG7.nha.slice(0, 4).flatMap((r, i) => r.win.map(([x, y]) => ({ x: x - M7.cam, y, r: 160 * lit7[i], a: 0.7 })))], '10,10,26');
    if (moi) suongTuyet20(c, now, M7.cam); else { c.fillStyle = 'rgba(140,140,170,.12)'; c.fillRect(-400, 0, W + 800, H); }
    vignette(c, 0.6); grain(c, 0.45);
  },
  down(p) {
    if (M7.canThe && !M7.the && Math.abs(p[0] - (470 - M7.cam)) < 90 && p[1] > 560 && p[1] < 780) { M7.canThe = 0; hintsOff(); bagRustle(); M7.the = 1; (async () => { await keP('M7-02', { ngay: 1, khi: { 1: () => { M7.canWalk = true; } } }); if (!M7.gui.some(Boolean)) hints(['đi tới từng cửa, chạm khe thư để gửi thiệp'], 3); })(); return; }
    if (M7.tui === 1) { const [bx, by] = [M7.pmX - M7.cam + 34, 700 - 96]; if (dist(p, [bx, by - 46]) < 110 * TAY) { M7.no = performance.now(); bagRustle(); M7.cnt = (M7.cnt || 0) + 1; if (M7.cnt >= 3) { M7.tui = 2; M7.ra = performance.now(); const t = ac.currentTime; tone(t, 400, 900, 0.03, 0.25, 'sine'); (async () => { await waitMs(1400); await keDoiRanh(); this.gust(); })(); } } return; }
    const i = BG7.nha.slice(0, 4).findIndex((r) => Math.abs(p[0] - (r.door - M7.cam)) < 70 && p[1] > 520 && p[1] < 720);
    if (M7.the && i >= 0 && !M7.gui[i] && Math.abs(M7.wx - BG7.nha[i].door) < 300) {
      M7.gui[i] = 1; hintsOff(); const r = BG7.nha[i]; M7.fly = { t: performance.now(), x0: M7.wx, y0: 640, x1: r.door, y1: 618 }; setTimeout(postSlot, 520);
      setTimeout(() => { const t0 = performance.now(); const tk = () => { lit7[i] = Math.min(1, (performance.now() - t0) / 1500); if (lit7[i] < 1) requestAnimationFrame(tk); }; tk(); glass(ac.currentTime, [72, 76, 79, 84][i], 0.04, 2.4, 0.8); }, 900);
      const n = M7.gui.filter(Boolean).length;
      if (n === 1) setTimeout(() => ke('M7-03'), 1400);
      if (n === 4) { M7.canWalk = false; (async () => { await waitMs(1800); await keDoiRanh(); M7.pmX = M7.wx - 120; M7.tui = 1; M7.cnt = 0; bagRustle(); await keP('M7-04'); if (M7.tui === 1) hints(['chạm vào chiếc nơ để trèo ra'], 2); })(); }
      return;
    }
    M7.hold = p;
  },
  move(p, b) { if (b) M7.hold = p; },
  up() { M7.hold = null; M7.tx = M7.wx; return false; },
  gust() { hintsOff(); (async () => { burst(ac.currentTime, 2.5, 'bandpass', 600, 0.6, 0.1); await waitMs(600); go('bay', 1600); })(); },
};
const A7 = { fog: null };

// ---------- CẢNH: phong bì bay qua đại dương ----------
SC.bay = {
  enter() { this.t0 = performance.now(); hushAll(A7, 2); this.mus = playMus('wind-take-me-home', 0.5, 2, 30); if (!this.mus) musKhiCo('wind-take-me-home', 0.5, 2, () => V.cur === 'bay' && !this.mus, (m) => { this.mus = m; }); (async () => { await waitMs(800); await keP('M7-05'); await waitMs(FAST ? 200 : 2500); if (this.mus) stopMus(this.mus, 3); go('ny', 2000); })(); },
  draw(c, now) {
    const t = (now - this.t0) / 1000, cx = t * 120;
    if (bien20(c, now, t)) { vignette(c, 0.55); grain(c, 0.35); return; }
    const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0e1430'); gr.addColorStop(0.62, '#24305a'); gr.addColorStop(0.63, '#141c3a'); gr.addColorStop(1, '#0a1026'); c.fillStyle = gr; c.fillRect(-400, -400, W + 800, H + 800);
    for (let q = 0; q < 120; q++) { const x = ((q * 131 - cx * 0.1) % (W + 40) + W + 40) % (W + 40), y = (q * 37) % 480; c.globalAlpha = 0.4 + (q % 3) * 0.2; paint(c, curve(oval(x, y, 1.2, 1.2, 5), true, 2), '#e8e6ff'); } c.globalAlpha = 1;
    halo(c, 1240, 170, 140, '230,230,255', 0.3); paint(c, curve(oval(1240, 170, 42, 42, 16), true, 3), '#f0eeff');
    for (let r = 0; r < 9; r++) { const y = 570 + r * 38, sp = 0.5 + r * 0.35, pts = []; for (let x = -40; x <= W + 40; x += 40) pts.push([x, y + Math.sin((x + cx * sp) * 0.012 + r) * (4 + r * 1.5)]); inkLine(c, pts, 1.6 + r * 0.3, r % 2 ? '#3a4a7a' : '#2a3460', r, false); }
    halo(c, 1240, 640, 200, '230,230,255', 0.12, 0.2); // ánh trăng trên sóng
    if (t > 7) { c.globalAlpha = smooth(7, 10, t); for (let k = 0; k < 16; k++) { const x = 900 + k * 44, h = 60 + ((k * 37) % 90); paint(c, [[x, 570], [x, 570 - h], [x + 36, 570 - h], [x + 36, 570]], '#1a2040'); if (k % 3 === 0) { c.fillStyle = '#ffc878'; c.fillRect(x + 12, 570 - h + 16, 5, 6); } } c.globalAlpha = 1; } // bờ New York hiện dần
    const ex = 560 + Math.sin(t * 0.9) * 140, ey = 300 + Math.sin(t * 1.3) * 60, rot = Math.sin(t * 1.7) * 0.35;
    for (let q = 0; q < 30; q++) { const u = (q / 30), x = ex - u * 300 - Math.sin(t * 2 + q) * 10, y = ey + Math.sin(t * 1.3 - u * 3) * 30; c.globalAlpha = (1 - u) * 0.6; paint(c, curve(oval(x, y, 2.4, 2.4, 6), true, 2), '#eef2ff'); } c.globalAlpha = 1; // vệt gió tuyết
    c.save(); c.translate(ex, ey); c.rotate(rot); const p = [[-46, 30], [-46, -30], [46, -30], [46, 30]]; paint(c, p, P7.paper); edges6(c, p, 2); inkLine(c, [[-46, -30], [0, 6], [46, -30]], 1.6, '#8a7a60', 1, false); paint(c, curve(oval(0, 6, 9, 9, 10), true, 3), P7.wax); c.restore();
    vignette(c, 0.6); grain(c, 0.4);
  },
};

// ---------- CẢNH: New York 1897, bậu cửa sổ ----------
const NY = { t0: 0, step: 0, seal: 0, open: 0, frost: [], fc: [], wiped: [0, 0, 0], said: {}, card: 0, ready: 0, wipe: null };
const PANE = (i) => ({ x: 300 + i * 340, y: 110, w: 320, h: 400 });
SC.ny = {
  enter() {
    NY.t0 = performance.now(); NY.step = 0; NY.seal = 0; NY.open = 0; NY.wiped = [0, 0, 0]; NY.said = {}; NY.card = 0; NY.suong = 0;
    NY.frost = []; NY.fc = []; for (let i = 0; i < 3; i++) { const r = PANE(i), [cv, c] = layer(r.w, r.h); c.fillStyle = 'rgba(214,224,246,0.94)'; c.fillRect(0, 0, r.w, r.h); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.2; for (let q = 0; q < 50; q++) { const x = Math.random() * r.w, y = Math.random() * r.h; c.beginPath(); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); } c.stroke(); } NY.frost.push(cv); NY.fc.push(c); }
    (async () => { await waitMs(1500); hints(['chạm vào dấu sáp để mở thư'], 3); NY.ready = 1; })();
  },
  draw(c, now, dt) {
    const t = (now - NY.t0) / 1000;
    // tường đá nâu ngoài cửa sổ
    const moi = co20('d7'); if (moi && !NY.suong) { NY.suong = 1; suongKinh20(); } c.fillStyle = moi ? '#4c3450' : '#4a3430'; c.fillRect(-400, -400, W + 800, H + 800);
    if (!moi) for (let r = 0; r < 22; r++) inkLine(c, [[-60, r * 44], [W + 60, r * 44 + 2]], 1.2, '#3a2622', r);
    // ba ô kính
    for (let i = 0; i < 3; i++) {
      const r = PANE(i); c.save(); c.beginPath(); c.rect(r.x, r.y, r.w, r.h); c.clip();
      drawPane7(c, i, r, now, NY.wiped[i]);
      // bóng đèn hồng lướt qua trong kính khi thiệp đã đặt
      if (NY.card && i === 2) { const u = (now - NY.card) / 3000; if (u < 1) { const gx = lerp(r.x + r.w + 40, r.x - 60, u); halo(c, gx, r.y + 260, 80, '255,170,205', 0.5 * (1 - u)); drawLantern(c, gx, r.y + 260, 0.5, '255,170,205', 1); drawTuft(c, gx - 30, r.y + 210, 0.4, smooth(0.35, 0.4, u) * (1 - smooth(0.52, 0.57, u))); } }
      if (NY.wipe && NY.wipe.i === i) { const g = NY.fc[i]; g.globalCompositeOperation = 'destination-out'; const gr = g.createRadialGradient(NY.wipe.p[0] - r.x, NY.wipe.p[1] - r.y, 0, NY.wipe.p[0] - r.x, NY.wipe.p[1] - r.y, 90); gr.addColorStop(0, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, r.w, r.h); g.globalCompositeOperation = 'source-over'; }
      c.drawImage(NY.frost[i], r.x, r.y);
      c.restore(); if (moi) continue;
      boxInk(c, r.x - 8, r.y + r.h + 8, r.w + 16, r.h + 16, 'rgba(0,0,0,0)', 4); boxInk(c, r.x - 8, r.y + r.h + 8, r.w + 16, 14, '#e8e2d4', 2); boxInk(c, r.x - 8, r.y + 6, r.w + 16, 14, '#e8e2d4', 2); boxInk(c, r.x - 8, r.y + r.h + 8, 14, r.h + 16, '#e8e2d4', 2); boxInk(c, r.x + r.w - 6, r.y + r.h + 8, 14, r.h + 16, '#e8e2d4', 2);
      inkLine(c, [[r.x, r.y + r.h / 2], [r.x + r.w, r.y + r.h / 2]], 5, '#e8e2d4');
    }
    // độ lau được: đếm phần sương đã mất
    if (NY.wipe && Math.random() < 0.2) { const i = NY.wipe.i, r = PANE(i), d = NY.fc[i].getImageData(0, 0, r.w, r.h).data; let a = 0; for (let q = 3; q < d.length; q += 64) a += d[q]; const k = 1 - a / (d.length / 64) / 240; if (k > 0.45 && !NY.wiped[i]) { NY.wiped[i] = performance.now(); this.done(i); } }
    // bậu cửa phủ tuyết
    if (moi) khungCua20(c, now); else { boxInk(c, 240, 560, 1120, 30, '#d8d2c4', 2.6); paint(c, curve([[236, 532], [500, 522], [800, 528], [1100, 520], [1364, 532], [1364, 540], [236, 540]], true, 5), '#f0f3ff'); }
    // phong bì với dấu sáp, bé tím đứng bên
    drawEm(c, 330, 540, 0.95, { look: 0.6, lit: 0.4, closed: NY.open && !NY.step }); // đứng trên bậu tuyết
    if (!NY.open && moi) phongBi20(c, 800, 498, 1.6, -0.03, NY.seal, NY.ready, now); else if (!NY.open) { const ex = 800, ey = 500; const p = [[ex - 80, ey + 28], [ex - 80, ey - 28], [ex + 80, ey - 28], [ex + 80, ey + 28]]; paint(c, p, P7.paper); edges6(c, p, 2); inkLine(c, [[ex - 80, ey - 28], [ex, ey + 6], [ex + 80, ey - 28]], 1.6, '#8a7a60', 1, false); const cr = NY.seal; paint(c, curve(oval(ex, ey + 6, 16, 15, 12, 0.08), true, 3), P7.wax); if (cr > 0) inkLine(c, [[ex - 10, ey - 4], [ex + 2, ey + 6], [ex - 4, ey + 16]], 1.6, '#5a1a1e'); if (cr > 1) inkLine(c, [[ex + 2, ey + 6], [ex + 12, ey + 2]], 1.6, '#5a1a1e'); halo(c, ex, ey, 90, '255,220,170', NY.ready ? 0.25 + 0.1 * Math.sin(now * 0.005) : 0); }
    // tấm thiệp không đề tên
    if (NY.card) { const k = smooth(NY.card, NY.card + 900, now); c.globalAlpha = k; cardArt(c, 1180, 510, 1.5, -0.06, { trang: false }); halo(c, 1180, 510, 90, '255,190,215', 0.3 * k); c.globalAlpha = 1; }
    darkness(c, 0.4 - (NY.wiped[2] ? 0.2 * smooth(NY.wiped[2], NY.wiped[2] + 3000, now) : 0), [{ x: 800, y: 320, r: 720, a: 0.6 }, { x: 800, y: 500, r: 300, a: 0.6 }], '10,10,26');
    // lá thư mở
    if (NY.open) { const k = NY.step ? 1 - smooth(NY.step, NY.step + 700, now) : smooth(NY.open, NY.open + 900, now); if (k > 0) this.letter(c, k, now); }
    vignette(c, 0.6); grain(c, 0.4);
  },
  letter(c, k, now) {
    c.fillStyle = `rgba(6,4,12,${0.55 * k})`; c.fillRect(-400, -400, W + 800, H + 800);
    c.save(); c.globalAlpha = k; c.translate(800, 380 + (1 - k) * 60); c.rotate(-0.02);
    const p = [[-300, 260], [-296, -260], [300, -256], [296, 260]]; if (co20('d7')) lop9(c, 'e7thu'); else { paint(c, p, '#f6eed8'); edges6(c, p, 2.4); }
    if (!co20('d7')) for (let q = 0; q < 12; q++) inkLine(c, [[-260, -190 + q * 38], [260, -190 + q * 38]], 0.8, 'rgba(120,140,180,.35)', q, false);
    const L = ['Thưa ngài biên tập,', 'cháu tám tuổi.', 'Vài bạn của cháu nói', 'ông Già Noel không có thật.', 'Bố cháu bảo: cứ hỏi tờ báo,', 'báo nói thì đúng.', 'Xin hãy nói thật cho cháu…', 'Ông Già Noel có thật không?'];
    L.forEach((s, i) => text(c, s, -230 + (i % 2) * 6, -196 + i * 46, i === 7 ? 34 : 29, smooth(NY.open + 400 + i * 350, NY.open + 900 + i * 350, now), 'left', '40,40,90'));
    text(c, 'Virginia', 210, 220, 30, smooth(NY.open + 3600, NY.open + 4200, now), 'right', '40,40,90');
    c.restore();
  },
  done(i) {
    const t = ac.currentTime; glass(t, [79, 84, 88][i], 0.05, 3, 0.85);
    if (!NY.said.a) { NY.said.a = 1; ke('M7-08'); } // lau xong ô nào đầu tiên cũng kể
    if (NY.wiped.every(Boolean)) { NY.wipe = null; (async () => { await keDoiRanh(); await keP('M7-09'); await waitMs(800); NY.card = performance.now(); await keP('M7-10', { khi: { 1: () => { NY.cardOk = 1; } } }); if (NY.cardOk) hints(['chạm vào tấm thiệp'], 3); })(); }
  },
  down(p) {
    if (NY.ready && !NY.open && dist(p, [800, 506]) < 110 * TAY) { NY.seal++; sealCrack(); hintsOff(); if (NY.seal >= 2) { NY.open = performance.now(); paperRustle(); (async () => { await waitMs(600); await keP('M7-06', { khi: { 1: () => { if (!NY.step) NY.canFold = 1; } } }); if (NY.canFold) hints(['chạm để gấp thư lại'], 1); })(); } return; }
    if (NY.canFold && NY.open && !NY.step) { NY.canFold = 0; NY.step = performance.now(); hintsOff(); keQua('M7-06'); paperRustle(); (async () => { await waitMs(900); await keP('M7-07', { ngay: 1, khi: { 1: () => { NY.canWipe = 1; } } }); if (!NY.wiped.some(Boolean) && !NY.wipe) hints(['giữ tay và di trên từng ô kính để lau sương'], 3); })(); return; }
    if (NY.cardOk && dist(p, [1180, 510]) < 100 * TAY) { NY.cardOk = 0; hintsOff(); paperRustle(); go('het7', 2200); return; }
    if (NY.canWipe) for (let i = 0; i < 3; i++) if (!NY.wiped[i] && inR(p, PANE(i))) { NY.wipe = { i, p }; hintsOff(); return; }
  },
  move(p, b) { if (b && NY.wipe) { const r = PANE(NY.wipe.i); if (inR(p, r)) NY.wipe.p = p; } },
  up() { NY.wipe = null; return true; },
};
function drawPane7(c, i, r, now, w) { // ba điều mắt thường không thấy
  if (oKinh20(c, i, r, now, w)) return;
  const gr = c.createLinearGradient(0, r.y, 0, r.y + r.h); gr.addColorStop(0, '#1a2244'); gr.addColorStop(1, '#2a3460'); c.fillStyle = gr; c.fillRect(r.x, r.y, r.w, r.h);
  for (let q = 0; q < 14; q++) paint(c, curve(oval(r.x + ((q * 53) % r.w), r.y + ((q * 71 + now * 0.03) % r.h), 2, 2, 6), true, 2), '#e8ecff');
  const cx = r.x + r.w / 2, by = r.y + r.h - 50;
  paint(c, [[r.x, by], [r.x + r.w, by - 6], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]], '#b8c0e0');
  if (i === 0) { // hai bàn tay đeo găng len che ngọn nến trước gió
    boxInk(c, cx - 6, by - 10, 12, 50, '#f0e6cc', 1.4); const fl = Math.sin(now * 0.02) * 2; halo(c, cx, by - 74, 90, '255,200,120', 0.6); paint(c, curve([[cx + fl, by - 94], [cx + 7, by - 72], [cx, by - 62], [cx - 7, by - 72]], true, 4), '#ffd070');
    [-1, 1].forEach((d) => { // tay áo khoác thò vào từ góc dưới, găng len đỏ khum quanh ngọn lửa
      const sl = curve([[cx + d * 170, r.y + r.h + 10], [cx + d * 150, by - 10], [cx + d * 86, by - 52], [cx + d * 64, by - 30], [cx + d * 110, r.y + r.h + 10]], true, 5); blob(c, sl, '#5a6a9a', 2.4, INK, d + 1, 5);
      inkLine(c, [[cx + d * 92, by - 52], [cx + d * 62, by - 28]], 6, '#e8e2d4', d); // cổ tay áo
      c.save(); c.translate(cx + d * 52, by - 78); c.rotate(d * -0.5);
      const m = curve(oval(0, 0, 22, 34, 16), true, 5); blob(c, m, '#b03a3a', 2.4, INK, d + 3, 5);
      within(c, m, () => { for (let q = -2; q <= 2; q++) inkLine(c, [[-24, q * 12], [24, q * 12 + 2]], 1.2, '#8a2a2a', q, false); });
      blob(c, curve(oval(-d * 20, 6, 8, 14, 10), true, 4), '#b03a3a', 2, INK, d + 5, 4); // ngón cái
      paint(c, [[-22, 24], [22, 24], [20, 34], [-20, 34]], '#e8e2d4'); inkLine(c, [[-22, 24], [22, 24]], 1.6, INK); // viền cổ găng
      c.restore(); });
    halo(c, cx, by - 74, 70, '255,180,100', 0.35);
    for (let q = 0; q < 8; q++) { const u = ((now * 0.0005 + q / 8) % 1); inkLine(c, [[r.x - 20 + u * r.w * 0.5, r.y + 120 + q * 22], [r.x + 30 + u * r.w * 0.5, r.y + 118 + q * 22]], 1.4, 'rgba(230,236,255,.5)', q); } // gió
  } else if (i === 1) { // lối đi ai đó đã xúc sạch tuyết tới cửa nhà hàng xóm, cốc trà còn bốc khói trên bậc
    paint(c, [[cx - 40, r.y + r.h], [cx + 40, r.y + r.h], [cx + 20, by - 2], [cx - 20, by - 2]], '#6a6a80');
    boxInk(c, cx - 60, by - 2, 120, 150, '#5a3a24', 2); boxInk(c, cx - 76, by + 6, 152, 10, '#9a96a2', 1.6);
    const cup = [[cx + 30, by - 12], [cx + 32, by - 36], [cx + 54, by - 36], [cx + 52, by - 12]]; paint(c, cup, '#e8e2d4'); edges6(c, cup, 1.6);
    for (let q = 0; q < 3; q++) { const u = (now * 0.0005 + q / 3) % 1; c.globalAlpha = (1 - u) * 0.6; inkLine(c, curve([[cx + 42 + q * 4, by - 40 - u * 50], [cx + 38 + q * 4 + Math.sin(u * 6) * 6, by - 60 - u * 50], [cx + 44 + q * 4, by - 80 - u * 50]], false, 4), 2, '#e8ecff', q); c.globalAlpha = 1; }
    inkLine(c, [[cx - 110, by + 30], [cx - 96, by - 70]], 5, '#7a5236'); blob(c, [[cx - 118, by + 30], [cx - 92, by + 26], [cx - 90, by + 44], [cx - 120, by + 48]], '#5a5a6a', 1.6, INK, 1, 1); // xẻng tựa tường
    paint(c, curve([[r.x, by - 6], [cx - 50, by - 22], [cx - 44, by - 4]], true, 4), '#eef2ff'); paint(c, curve([[r.x + r.w, by - 10], [cx + 70, by - 24], [cx + 64, by - 4]], true, 4), '#eef2ff'); // hai đống tuyết vun gọn hai bên
  } else { // ngọn đèn sau tấm rèm: cả căn phòng ấm
    paint(c, [[r.x + 20, r.y + 40], [r.x + r.w - 20, r.y + 40], [r.x + r.w - 20, by], [r.x + 20, by]], '#ffcf8a');
    halo(c, cx, r.y + 200, 220, '255,200,120', 0.6 + 0.05 * Math.sin(now * 0.004));
    [-1, 1].forEach((d) => { const cu = curve([[cx + d * 150, r.y + 30], [cx + d * 60, r.y + 40], [cx + d * 70, r.y + 160], [cx + d * 100, r.y + 300], [cx + d * 150, by]], false, 6).concat([[cx + d * 160, by], [cx + d * 160, r.y + 30]]); paint(c, cu, '#c84a5a'); inkLine(c, cu, 2, INK, d + 2, false); });
    boxInk(c, cx - 8, by - 20, 16, 90, '#8a6a3a', 1.6); const sh = [[cx - 40, by - 110], [cx + 40, by - 110], [cx + 26, by - 150], [cx - 26, by - 150]]; paint(c, sh, '#f4e0b0'); edges6(c, sh, 1.6);
  }
  if (w) { const k = smooth(w, w + 1200, now); halo(c, cx, r.y + r.h / 2, 260, '255,214,170', 0.15 * k); }
}

// ---------- CẢNH: trang sách sau chương bảy ----------
SC.het7 = {
  enter() { this.t0 = performance.now(); this.r = []; (async () => { await waitMs(1600); ke('M7-11'); })(); LUU.set('m7', Date.now()); },
  draw(c, now) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const ln = (s, at, y, size, a = 0.85, font = HAND) => text(c, s, SX - PW / 2, y, size, a * smooth(at, at + 1.2, t), 'center', '58,40,34', font);
    ln('Lá thư gửi đi rất xa', 0.4, PY0 + 110, 34, 0.9, SERIF);
    ln('Năm 1843, ông Henry Cole ở London nhờ', 1.6, PY0 + 186, 24);
    ln('hoạ sĩ vẽ rồi in tấm thiệp Giáng sinh đầu tiên.', 1.9, PY0 + 220, 24);
    ln('Năm 1897, cô bé Virginia ở New York', 2.4, PY0 + 270, 24);
    ln('viết thư hỏi một tờ báo: ông Già Noel', 2.7, PY0 + 304, 24);
    ln('có thật không? Tờ báo trả lời trên trang nhất.', 3.0, PY0 + 338, 24);
    ln('Những điều thật nhất,', 4.4, PY0 + 404, 27, 0.9);
    ln('mắt không nhìn thấy.', 4.8, PY0 + 440, 27, 0.9);
    const k = smooth(1, 4.5, t), hx = SX + PW / 2;
    if (!tranh20(c, 'het7', t, now)) {
    c.globalAlpha = k; cardArt(c, hx - 60, PY0 + 300, 3, -0.08); if (co20('d7')) phongBi20(c, hx + 100, PY0 + 480, 1.5, 0.05, 0, 0, now); else { const p = [[hx + 30, PY0 + 520], [hx + 30, PY0 + 440], [hx + 170, PY0 + 440], [hx + 170, PY0 + 520]]; paint(c, p, '#f6eed8'); edges6(c, p, 1.6); inkLine(c, [[hx + 30, PY0 + 440], [hx + 100, PY0 + 486], [hx + 170, PY0 + 440]], 1.4, PAPER_INK, 1, false); paint(c, curve(oval(hx + 100, PY0 + 486, 10, 10, 10), true, 3), P7.wax); } c.globalAlpha = 1;
    }
    darkness(c, 0.45, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX, y: 430, r: 820, a: 0.9 }], '6,4,12');
    if (t > 15) {
      const a = smooth(15, 16.2, t), yb = Math.min(H, keView().bot) - 30;
      c.fillStyle = `rgba(6,4,12,${0.6 * a})`; c.fillRect(-400, yb - 60, W + 800, 400);
      c.save(); c.globalAlpha = a; text(c, 'lật trang', 690, yb - 6, 28, 0.85, 'center', '255,214,170'); text(c, 'về nhà', 910, yb - 6, 26, 0.6); c.restore();
      this.r = [{ x: 600, y: yb - 50, w: 180, h: 80, f: () => (SC.trang8 ? go('trang8', 1800) : say('Trang sau chưa viết xong…', 2400)) }, { x: 830, y: yb - 50, w: 160, h: 80, f: () => location.assign('../../home/') }];
    }
    vignette(c, 0.6); grain(c, 0.4);
  },
  tap(p) { const r = (this.r || []).find((x) => inR(p, x)); if (r) r.f(); },
};
