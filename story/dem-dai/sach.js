'use strict';
// CUỐN SÁCH CŨ + NGƯỜI GÁC ĐÈN (mở đêm thứ nhất)
// Nhịp: bìa sách dưới ánh nến (M0-01) → chạm, bìa lật, trang giấy lật nhanh, lộ trang trắng (M0-02)
// → dòng mực hồng tự hiện bên lề (M0-03) → trang phải vẽ dần ngọn đồi, một bóng trùm mũ xách đèn bước vào (M0-04)
// → chạm trang: vào tranh, người chơi điều khiển bóng ấy kéo khúc gỗ lên gò, chèn đá, rồi lùi vào bóng tối.
// Chữ mực hồng: nháp Claude viết, chờ anh Quang duyệt.

const SX = 800, PY0 = 84, PY1 = 736, PW = 500; // gáy sách, mép trên/dưới trang, bề rộng một trang
const PAPER = '#e6d6b8', PAPER_SH = '#c4ad88', PAPER_INK = '#3a2a22', LEATHER = '#5a2b28', GOLD = '#c9a062';
const HONG_MUC = '#d9607f';
const B = { phase: 'bia', t0: 0, open: 0, flips: [], ready: false, pink: 0, sketch: 0, walk: 0, zoom: 0, busy: false };

// ---------- âm thanh giấy ----------
function paperFlip(big = 0) {
  const t = ac.currentTime;
  burst(t, 0.16 + big * 0.1, 'bandpass', R(2600, 3800), 0.7, 0.1 + big * 0.06);
  burst(t + 0.05, 0.12, 'highpass', 5200, 0.6, 0.05);
  burst(t + 0.1, 0.1, 'lowpass', 700, 0.8, 0.05 + big * 0.08);
}
function penScratch(dur) { // ngòi bút cào nhẹ lên giấy
  const n = Math.floor(dur / 0.11);
  for (let i = 0; i < n; i++) burst(ac.currentTime + i * 0.11 + R(0, 0.04), R(0.03, 0.07), 'bandpass', R(3500, 6000), 1.6, R(0.012, 0.03));
}

// ---------- vẽ cuốn sách ----------
function bookCover(c, x0, y0, w, h, now) {
  const cov = blob(c, [[x0 + 2, y0 + 6], [x0 + w * 0.5, y0 - 2], [x0 + w - 4, y0 + 2], [x0 + w + 2, y0 + h * 0.5], [x0 + w - 2, y0 + h], [x0 + w * 0.5, y0 + h + 3], [x0, y0 + h - 2], [x0 - 2, y0 + h * 0.5]], LEATHER, 5, INK, 3, 5);
  within(c, cov, () => {
    paint(c, [[x0 - 10, y0 - 10], [x0 + 46, y0 - 10], [x0 + 40, y0 + h + 10], [x0 - 10, y0 + h + 10]], '#40201f'); // gáy tối
    c.globalAlpha = 0.35; [[0.3, 0.2, 60], [0.72, 0.62, 80], [0.5, 0.86, 50]].forEach(([u, v, r], i) => paint(c, curve(oval(x0 + w * u, y0 + h * v, r, r * 0.6, 10, 0.25, i), true, 4), '#6e3a32')); c.globalAlpha = 1; // vết sờn
    c.globalAlpha = 0.5; paint(c, curve([[x0 + w - 30, y0 + 20], [x0 + w + 10, y0 + 40], [x0 + w + 10, y0 + h * 0.6], [x0 + w - 20, y0 + h * 0.4]], true, 5), '#7a4236'); c.globalAlpha = 1; // ánh nến hắt mép phải
  });
  // khung chỉ vàng hai lớp
  frameLine(c, x0 + 66, y0 + 26, w - 92, h - 52, 2.6, GOLD); frameLine(c, x0 + 78, y0 + 38, w - 116, h - 76, 1.4, 'rgba(201,160,98,.7)');
  // góc bọc kim loại
  [[x0 + w, y0, -1, 1], [x0 + w, y0 + h, -1, -1]].forEach(([cx, cy, sx, sy], i) => blob(c, [[cx, cy], [cx + sx * 64, cy], [cx, cy + sy * 64]], '#a88452', 2.6, INK, i, 2));
  // hoa văn: ngôi sao tám cánh và bông tuyết bằng chỉ vàng
  const mx = x0 + 20 + w / 2, my = y0 + h * 0.26;
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 16 : 30; inkLine(c, [[mx, my], [mx + Math.cos(a) * r, my + Math.sin(a) * r]], 2, GOLD, i); }
  halo(c, mx, my, 40, '255,210,140', 0.15 + 0.05 * Math.sin(now * 0.002));
  text(c, 'Đêm dài', mx, y0 + h * 0.45, 70, 0.95, 'center', '222,186,116', SERIF);
  text(c, 'nhất năm', mx, y0 + h * 0.45 + 74, 70, 0.95, 'center', '222,186,116', SERIF);
  inkLine(c, [[mx - 90, y0 + h * 0.62], [mx + 90, y0 + h * 0.62]], 1.6, 'rgba(201,160,98,.8)');
  text(c, 'bốn đêm trước Giáng sinh', mx, y0 + h * 0.69, 28, 0.7, 'center', '222,186,116');
  const sf = (x, y, r) => { for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; inkLine(c, [[x, y], [x + Math.cos(a) * r, y + Math.sin(a) * r]], 1.6, GOLD, i); } };
  sf(mx - 120, y0 + h * 0.84, 12); sf(mx, y0 + h * 0.86, 16); sf(mx + 120, y0 + h * 0.84, 12);
}
function frameLine(c, x, y, w, h, lw, col) { // khung thẳng: bốn nét riêng, nét nào cũng hơi run như kẻ tay
  [[[x, y], [x + w, y + 1]], [[x + w, y + 1], [x + w - 1, y + h]], [[x + w - 1, y + h], [x, y + h - 1]], [[x, y + h - 1], [x, y]]].forEach((pp, i) => inkLine(c, pp, lw, col, i, false));
}
function endPaper(c, x0, y0, w, h) { // mặt trong bìa: giấy đỏ thẫm viền vàng
  const p = [[x0, y0], [x0 + w, y0 + 2], [x0 + w, y0 + h], [x0, y0 + h - 2]]; paint(c, p, '#4c1f26');
  frameLine(c, x0, y0, w, h - 2, 4.4, INK);
  within(c, p, () => { c.globalAlpha = 0.25; for (let i = 0; i < 14; i++) paint(c, curve(oval(x0 + ((i * 97) % w), y0 + ((i * 173) % h), 40, 18, 9, 0.3, i), true, 3), '#7a3442'); c.globalAlpha = 1; });
  frameLine(c, x0 + 24, y0 + 24, w - 48, h - 48, 1.6, 'rgba(201,160,98,.6)');
}
function pageShape(side, bulge = 0) { // side -1 trái, 1 phải
  const e = SX + side * PW;
  return curve([[SX, PY0 + 10], [SX + side * PW * 0.35, PY0 - 6 - bulge], [e - side * 6, PY0], [e, PY0 + 6], [e + side * 2, (PY0 + PY1) / 2], [e, PY1], [SX + side * PW * 0.4, PY1 + 6], [SX, PY1 + 2]], true, 6);
}
function drawPage(c, side) {
  // mép xấp giấy bên dưới
  for (let i = 3; i >= 1; i--) { const e = SX + side * (PW + i * 3); inkLine(c, [[e, PY0 + 8 + i * 2], [e, PY1 + i * 2]], 1.4, 'rgba(58,42,34,.5)', i); }
  const pg = pageShape(side); paint(c, pg, PAPER);
  within(c, pg, () => {
    const gr = c.createLinearGradient(SX, 0, SX + side * 120, 0); gr.addColorStop(0, 'rgba(120,90,60,.55)'); gr.addColorStop(1, 'rgba(120,90,60,0)');
    c.fillStyle = gr; c.fillRect(Math.min(SX, SX + side * 130), PY0 - 20, 130, PY1 - PY0 + 40); // bóng gáy
    c.globalAlpha = 0.18; for (let i = 0; i < 10; i++) paint(c, curve(oval(SX + side * (60 + ((i * 131) % 440)), PY0 + 40 + ((i * 211) % 600), 30, 14, 8, 0.3, i), true, 3), PAPER_SH); c.globalAlpha = 1; // giấy cũ ố
  });
  inkLine(c, pg, 2.4, '#5a4434', side + 2, false);
}
function drawFlip(c, k, ph) { // một trang đang lật từ phải sang trái, k: 0→1
  const fx = Math.cos(k * Math.PI), s = Math.sin(k * Math.PI), e = SX + fx * PW;
  const pg = curve([[SX, PY0 + 10], [SX + fx * PW * 0.5, PY0 - 10 - s * 40], [e, PY0 + 4 - s * 20], [e, PY1 - s * 10], [SX + fx * PW * 0.5, PY1 - s * 24], [SX, PY1 + 2]], true, 6);
  paint(c, pg, fx > 0 ? PAPER : '#dccaa8');
  within(c, pg, () => { c.globalAlpha = s * 0.5; paint(c, [[SX, PY0 - 60], [e, PY0 - 60], [e, PY1 + 40], [SX, PY1 + 40]], '#8a7050'); c.globalAlpha = 1; });
  inkLine(c, pg, 2.2, '#5a4434', ph, false);
}

// ---------- dòng mực hồng bên lề (nháp, chờ anh Quang duyệt) ----------
const MUC_HONG = ['Gió đêm nay to lắm…', 'nhớ quàng khăn kín cổ nhé.'];
function pinkNote(c, k) {
  c.save(); c.translate(SX + PW - 196, PY0 + 70); c.rotate(-0.07);
  MUC_HONG.forEach((s, i) => {
    const kk = clamp(k * 2 - i, 0, 1); if (kk <= 0) return;
    c.font = `30px ${HAND}`; const w = c.measureText(s).width;
    c.save(); c.beginPath(); c.rect(-w / 2 - 4, i * 40 - 30, (w + 8) * kk, 44); c.clip();
    text(c, s, 0, i * 40, 30, 0.95, 'center', '217,96,127'); c.restore();
  });
  if (k >= 1) inkLine(c, curve([[-70, 70], [-30, 76], [10, 70], [40, 74]], false, 6), 1.8, 'rgba(217,96,127,.7)');
  c.restore();
}
// ---------- tranh phác trên trang phải: ngọn đồi, rặng thông, đống lửa nhỏ ----------
const SK = { hill: curve([[SX + 40, 600], [SX + 140, 540], [SX + 250, 470], [SX + 330, 486], [SX + 420, 560], [SX + 500, 610]], false, 10), ground: curve([[SX + 30, 660], [SX + 200, 650], [SX + 360, 668], [SX + 500, 656]], false, 10) };
function sketch(c, k, now) {
  const part = (pts, a, b, sz) => { const u = clamp((k - a) / (b - a), 0, 1); if (u > 0) inkLine(c, pts.slice(0, Math.max(2, Math.floor(pts.length * u))), sz, PAPER_INK, a * 10); };
  part(SK.hill, 0, 0.35, 2.6); part(SK.ground, 0.2, 0.5, 2.2);
  [[SX + 120, 552, 50], [SX + 160, 532, 64], [SX + 440, 574, 56], [SX + 470, 590, 44]].forEach(([x, y, h], i) => {
    const u = clamp((k - 0.4 - i * 0.08) / 0.2, 0, 1); if (u <= 0) return;
    inkLine(c, [[x - h * 0.3, y], [x, y - h * u], [x + h * 0.3, y]], 2, PAPER_INK, i);
  });
  if (k > 0.75) { const a = smooth(0.75, 0.95, k); c.globalAlpha = a; const f = tongue(SX + 300, 478, 7, 18 + Math.sin(now * 0.012) * 2, now / 1000, 2, 0); paint(c, f, '#e07a3a'); inkLine(c, f, 1.4, PAPER_INK, 3, false); c.globalAlpha = 1; }
  if (k > 0.5) { c.globalAlpha = smooth(0.5, 1, k) * 0.6; for (let i = 0; i < 26; i++) { const x = SX + 40 + ((i * 89) % 450), y = PY0 + 60 + (((i * 137) + now * 0.02 * (1 + (i % 3))) % 520); paint(c, curve(oval(x, y, 2.2, 2.2, 6), true, 2), PAPER_INK); } c.globalAlpha = 1; }
}

// ---------- người gác đèn: bóng trùm mũ, ngược sáng, chỉ hơi cao hơn bé tím ----------
function drawGac(c, x, y, s = 1, o = {}) {
  const now = performance.now() / 1000, st = o.step || 0, wind = o.wind || 0, look = o.look || 0, lean = o.lean || 0, ld = o.litSide || 1;
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(lean);
  c.globalAlpha = 0.45 * (o.a ?? 1); paint(c, curve(oval(0, 1, 40, 7, 12), true, 4), '#0b0818'); c.globalAlpha = o.a ?? 1;
  [[-14, 0], [14, Math.PI]].forEach(([fx, k], i) => blob(c, oval(fx + look * 4, -3 - (st ? Math.max(0, Math.sin(st + k)) * 6 : 0), 11, 5.5, 10), '#0c0914', 2.6, INK, i));
  const fl = (k) => Math.sin(now * 5 + k) * wind * 6;
  const cloak = curve([[-44, -6 + fl(0) * 0.3], [-24, -2], [-6, -8], [14, -2], [34, -6], [48 + fl(1), -2], [42, -56], [32, -96], [22, -120], [10 - look * 6, -134 - fl(2) * 0.3], [-14 - look * 6, -128], [-30, -104], [-38, -58]], true, 6);
  paint(c, cloak, '#130f1e');
  within(c, cloak, () => {
    c.globalAlpha = (o.a ?? 1) * 0.75; paint(c, curve([[ld * 52, -120], [ld * 30, -110], [ld * 26, -60], [ld * 34, -8], [ld * 60, -8]], true, 5), '#e88aa8'); // viền sáng hồng phía cây đèn
    c.globalAlpha = (o.a ?? 1) * 0.5; inkLine(c, curve([[-10, -90], [-14, -50], [-12, -10]], false, 5), 2, '#2a2236'); inkLine(c, curve([[14, -88], [18, -48], [16, -8]], false, 5), 2, '#2a2236'); // nếp áo
    c.globalAlpha = o.a ?? 1;
  });
  inkLine(c, cloak, 4.2, INK, 3, false);
  // lòng mũ trùm: tối hẳn, không thấy mặt
  blob(c, curve(oval(look * 12, -104, 15, 17, 12, 0.05, 2), true, 4), '#05030a', 2.2, INK, 5, 3);
  c.restore(); c.globalAlpha = 1;
}

// ---------- CẢNH: cuốn sách ----------
SC.sach = {
  enter() { B.t0 = performance.now(); B.phase = 'bia'; B.coTrai = 0; moChuong(62); if (A1.wind) { ramp(A1.wind.g.gain, 0.012, 3); ramp(A1.whistle.g.gain, 0, 3); ramp(A1.roar.g.gain, 0, 3); } setTimeout(() => ke('M0-01', () => { B.ready = true; if (B.muon) { B.muon = 0; this.tap(); } else hints(['chạm vào cuốn sách'], 3); }), FAST ? 100 : 1600); },
  draw(c, now, dt) {
    const t = (now - B.t0) / 1000;
    // bàn gỗ tối và ngọn nến
    banSach20(c);
    if (!co20('sach')) paint(c, curve([[-400, 640], [400, 610], [1200, 616], [2000, 640], [2000, 1300], [-400, 1300]], true, 6), '#1c1420');
    const op = ease(B.open), shift = -270 * (1 - op) * (1 - B.zoom * 0) ;
    c.save();
    if (B.zoom > 0) { const z = 1 + ease(B.zoom) * 2.4, fxp = SX + PW / 2, fyp = 520; c.translate(fxp, fyp); c.scale(z, z); c.translate(-fxp, -fyp); }
    c.translate(shift, 0);
    // bóng đổ của sách
    c.globalAlpha = 0.5; paint(c, curve(oval(SX + PW / 2 - (PW / 2) * op, PY1 + 26, 300 + 300 * op, 26, 14), true, 4), '#05030a'); c.globalAlpha = 1;
    if (op > 0.02) { drawPage(c, -1); }
    drawPage(c, 1);
    if (B.phase === 'le' || B.phase === 'bong' || B.phase === 'vao') {
      text(c, 'Đêm thứ nhất', SX - PW / 2, PY0 + 150, 50, 0.9, 'center', '58,40,34', SERIF);
      text(c, 'Đêm dài nhất', SX - PW / 2, PY0 + 210, 32, 0.75, 'center', '58,40,34');
      inkLine(c, [[SX - PW / 2 - 70, PY0 + 240], [SX - PW / 2 + 70, PY0 + 240]], 1.6, 'rgba(58,42,34,.6)');
      text(c, 'phương Bắc, rất lâu về trước', SX - PW / 2, PY0 + 290, 26, 0.6, 'center', '58,40,34');
      pinkNote(c, B.pink);
      sketch(c, B.sketch, now);
      if (B.walk > 0) {
        const wx = lerp(SX + PW - 20, SX + 270, ease(Math.min(1, B.walk))), wy = 600 + (wx < SX + 330 ? 0 : 0);
        const lanX = wx - (co20('d1') ? 17 : 20), lanY = wy - (co20('d1') ? -8 : 30);
        halo(c, lanX, lanY, 90, '255,170,205', 0.5);
        drawGac(c, wx, wy + 52, 0.42, { step: B.walk < 1 ? now * 7 : 0, look: -1, litSide: -1 });
        drawLantern(c, lanX, lanY + 12, 0.42, '255,170,205', 0.85 + 0.15 * Math.sin(now * 0.02));
      }
    }
    // bìa đang lật quanh gáy
    if (op < 1) {
      const fx = Math.cos(op * Math.PI);
      c.save(); c.translate(SX, 0); c.scale(fx, 1);
      if (fx > 0) bookCover(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28, now); else endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28);
      c.restore();
    } else { c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore(); drawPage(c, -1);
      if (B.phase === 'le' || B.phase === 'bong' || B.phase === 'vao') {
        text(c, 'Đêm thứ nhất', SX - PW / 2, PY0 + 150, 50, 0.9, 'center', '58,40,34', SERIF);
        text(c, 'Đêm dài nhất', SX - PW / 2, PY0 + 210, 32, 0.75, 'center', '58,40,34');
        inkLine(c, [[SX - PW / 2 - 70, PY0 + 240], [SX - PW / 2 + 70, PY0 + 240]], 1.6, 'rgba(58,42,34,.6)');
        text(c, 'phương Bắc, rất lâu về trước', SX - PW / 2, PY0 + 290, 26, 0.6, 'center', '58,40,34');
        // tranh nhỏ trang trái: ngọn lửa trên đồi
        inkLine(c, curve([[SX - 420, 560], [SX - 320, 520], [SX - 230, 500], [SX - 140, 540]], false, 8), 2.2, PAPER_INK, 4);
        const f = tongue(SX - 240, 500, 8, 22 + Math.sin(now * 0.01) * 2, now / 1000, 1, 0); paint(c, f, '#e07a3a'); inkLine(c, f, 1.4, PAPER_INK, 3, false);
      } }
    for (const F of B.flips) drawFlip(c, F.k, F.ph);
    if (B.nhan && now - B.nhan < 1100) { const u = (now - B.nhan) / 1100; halo(c, SX + PW / 2, (PY0 + PY1) / 2, 430, '255,214,150', 0.5 * Math.sin(Math.PI * Math.sqrt(u))); }
    c.restore();
    // ánh nến (không thấy nến, chỉ thấy ánh hắt từ trái) và bóng tối quanh
    darkness(c, 0.78 - B.zoom * 0.2, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX + 120 + shift * 0.6, y: 460, r: 760, a: 0.9 }], '6,4,12');
    halo(c, 120, 540, 200, '255,190,120', 0.16 + 0.04 * NZ(now * 0.004));
    drawSnow(c, flakes, dt, now, 0.15, 0, 0.35);
    if (B.zoom > 0) { c.fillStyle = `rgba(0,0,0,${smooth(0.55, 1, B.zoom)})`; c.fillRect(-400, -400, W + 800, H + 800); }
    vignette(c, 0.7); grain(c, 0.45);
    // trang lật
    for (const F of B.flips) F.k = Math.min(1, F.k + dt / F.d);
    B.flips = B.flips.filter((F) => F.k < 1);
  },
  async tap(p) {
    if (B.busy) return;
    if (B.phase === 'bia' && !B.ready) { const lai = B.muon && performance.now() - B.nhan > 700; B.muon = 1; B.nhan = performance.now(); paperFlip(0); if (lai && KE.dang) keQua('M0-01'); return; } // chạm sớm: sách sáng lên đáp lại, kể hết câu mở đầu là tự mở; chạm lần nữa thì thôi kể, mở luôn
    if (B.phase === 'bia' && B.ready) {
      B.busy = true; hintsOff(); paperFlip(1);
      const t0 = performance.now(); await new Promise((r) => { const tk = () => { B.open = Math.min(1, (performance.now() - t0) / 1700); if (B.open < 1) requestAnimationFrame(tk); else r(); }; tk(); });
      B.phase = 'lat';
      const flutter = (async () => { setTimeout(() => { B.coTrai = 1; }, FAST ? 0 : 560); for (let i = 0; i < 8; i++) { B.flips.push({ k: 0, d: 0.6 - i * 0.02, ph: i }); paperFlip(0); await waitMs(270 - i * 10); } await waitMs(700); })();
      await Promise.all([keP('M0-02'), flutter]);
      B.coTrai = 1; await latDay9(() => { B.flips = []; B.phase = 'le'; }); await waitMs(300); penScratch(3);
      const t1 = performance.now(); const tk2 = () => { B.pink = Math.min(1, (performance.now() - t1) / 3400); if (B.pink < 1) requestAnimationFrame(tk2); }; tk2();
      await Promise.all([keP('M0-03'), waitMs(3600)]);
      await waitMs(500);
      B.phase = 'bong';
      const t2 = performance.now(); const tk3 = () => { const u = (performance.now() - t2) / 1000; B.sketch = Math.min(1, u / 3); B.walk = clamp((u - 2.4) / 4.2, 0, 1); if (u < 7) requestAnimationFrame(tk3); }; tk3();
      await Promise.all([keP('M0-04'), waitMs(6800)]);
      B.busy = false; B.phase = 'vao'; hints(['chạm vào trang tranh'], 3);
    } else if (B.phase === 'vao' && p[0] > SX) {
      B.busy = true; hintsOff(); paperFlip(0);
      const t0 = performance.now(); const tk = () => { B.zoom = Math.min(1, (performance.now() - t0) / 1600); if (B.zoom < 1) requestAnimationFrame(tk); }; tk();
      setTimeout(() => go('gac', 1400), 1300);
    }
  },
};

// ---------- CẢNH: người gác đèn kéo khúc gỗ lên gò ----------
const GA = { x: 1520, tx: 1520, sled: 1640, step: 0, lastStep: 0, phase: 'keo', t0: 0, stone: [560, 700], stoneK: 0, back: 0, outK: 0, scrape: null };
const gY = (x) => 694 - lerp(0, 40, smooth(560, 380, x)); // mặt tuyết chỗ đi
const sledY = (x) => lerp(622, 676, smooth(430, 900, x));
SC.gac = {
  enter() {
    GA.t0 = performance.now();
    hints(['giữ và kéo ngón tay sang trái để kéo xe trượt', 'khúc gỗ cần lên tới cái gò bên trái'], 7);
    if (ac) { GA.scrape = loopNoise(0.0001, 'bandpass', 520, 1.1, 0.8); }
  },
  draw(c, now, dt) {
    if (!BG) bakeM1();
    const t = (now - GA.t0) / 1000, wind = 0.4, flick = NZ(now * 0.006);
    soundTick(dt, wind, 0, 0.42, 0);
    // ---- di chuyển ----
    let walking = false, pulling = false;
    if (GA.phase === 'keo' || GA.phase === 'chen') {
      const lim = GA.phase === 'keo' ? LOG0[0] - 104 : GA.sled - 104;
      GA.tx = Math.max(GA.tx, lim);
      const dx = GA.tx - GA.x;
      if (Math.abs(dx) > 4) { walking = true; const pull = dx < 0 && GA.sled - GA.x > 100; pulling = pull; GA.x += Math.sign(dx) * Math.min(Math.abs(dx), (pull ? 190 : 240) * dt); }
      if (GA.sled - GA.x > 104) GA.sled = GA.x + 104; // dây kéo căng
      if (GA.phase === 'keo' && GA.sled <= LOG0[0] + 36) { GA.sled = LOG0[0]; GA.phase = 'chen'; GA.chenAt = now; hints(['xe trượt đang tuột lại', 'có hòn đá dưới chân, chạm vào nó để chèn bánh'], 3); } // gần tới gò là khớp luôn (trước đây phải khít từng điểm ảnh nên hay kẹt)
    }
    if (GA.phase === 'chen' && GA.stoneK === 0) { GA.back = Math.min(16, GA.back + dt * 5); } // xe tuột dần
    if (GA.phase === 'di') {
      const u = (now - GA.diAt) / 1000;
      if (u > 1.6) { walking = true; GA.x -= 90 * dt; GA.outK = clamp((u - 1.6) / 4, 0, 1); }
      if (u > 6.2 && !GA.gone) { GA.gone = true; LUU.set('gac1', 1); setTimeout(() => go('yule', 2600), 400); }
    }
    if (walking) { GA.step += dt * (pulling ? 6 : 8); if (Math.floor(GA.step / Math.PI) !== GA.lastStep) { GA.lastStep = Math.floor(GA.step / Math.PI); if (ac) crunch(); } }
    if (GA.scrape) GA.scrape.g.gain.setTargetAtTime(pulling ? 0.16 : 0.0001, ac.currentTime, 0.12);
    // ---- trời, núi, làng tối ----
    c.drawImage(BG.sky, 0, 0);
    c.save(); c.translate(1260, 120); c.drawImage(BG.stars, -1200, -1200); c.restore();
    c.drawImage(BG.mt, 0, 0); c.drawImage(BG.gd, 0, 0);
    snowLight(c, 0.42, 0, flick);
    // ---- xe trượt chở khúc gỗ ----
    const sx = GA.sled + GA.back, sy = sledY(sx);
    const lanX = GA.x - 40, gy = gY(GA.x) - GA.outK * 60, lanY = gy - 64 + Math.sin(now * 0.004) * 2;
    if (GA.phase !== 'di') inkLine(c, curve([[GA.x + 26, gy - 70], [(GA.x + sx - 70) / 2 + 10, Math.max(gy - 50, sy) + (pulling ? 0 : 14)], [sx - 72, sy + 2]], false, 6), 2.6, '#2a1c14');
    drawSled(c, sx, sy, sx < 700 ? 0.06 : 0.02);
    // hòn đá chèn
    const st = GA.stoneK > 0 ? [lerp(GA.stone[0], WEDGE[0], ease(GA.stoneK)), lerp(GA.stone[1], WEDGE[1], ease(GA.stoneK)) - Math.sin(GA.stoneK * Math.PI) * 40] : GA.stone;
    daChen20(c, st[0], st[1]);
    if (GA.phase === 'chen' && GA.stoneK === 0) { const tw = 0.5 + 0.5 * Math.sin(now * 0.008); halo(c, st[0], st[1] - 6, 34, '255,200,225', 0.5 * tw); }
    for (const it of ITEMS) drawItem(c, it, now);
    const sw = Math.sin(now * 0.0015) * 0.4;
    pineTree(c, 110, 740, 330, true, sw); pineTree(c, 238, 770, 240, true, sw * 0.8); pineTree(c, 1510, 752, 320, true, sw * 1.1);
    // ---- đống lửa nhỏ còn cháy ----
    fire(c, HEARTH[0], HEARTH[1], 0.42, 0, now, wind);
    if (Math.random() < dt * 3) spark(1, 0);
    drawSparks(c, dt, wind);
    // ---- người gác đèn ----
    const facing = GA.phase === 'di' && (now - GA.diAt) / 1000 < 1.6 ? 1 : -1;
    const a = 1 - GA.outK;
    drawGac(c, GA.x, gy, 1, { step: walking ? GA.step : 0, wind, look: facing, lean: pulling ? -0.12 : GA.phase === 'chen' && GA.stoneK === 0 ? 0.08 : 0, litSide: -1, a });
    c.globalAlpha = a;
    const lx = facing > 0 ? GA.x + 40 : lanX;
    inkLine(c, [[GA.x + (facing > 0 ? 20 : -20), gy - 74], [lx, lanY - 24]], 2.2);
    const blink = GA.phase === 'di' && GA.outK > 0.7 ? (Math.sin(now * 0.02) > 0 ? 1 : 0.2) : 1;
    drawLantern(c, lx, lanY, 1, '255,170,205', (0.85 + 0.15 * Math.sin(now * 0.02)) * blink);
    c.globalAlpha = 1;
    // ---- bóng tối ----
    darkness(c, 0.72, [
      { x: HEARTH[0], y: HEARTH[1] - 30, r: 300, a: 0.85 },
      { x: lx, y: lanY, r: 250 * a * blink, a: 0.95 },
      { x: 800, y: -160, r: 820, a: 0.45 },
    ], '8,6,20');
    aurora(c, now, 0.45);
    drawSnow(c, flakes, dt, now, wind, 0, 0.9);
    vignette(c, 0.65); grain(c, 0.5);
  },
  down(p) { if (GA.phase === 'chen' && GA.stoneK === 0 && (dist(p, GA.stone) < 140 * TAY || dist(p, [GA.sled + GA.back, sledY(GA.sled)]) < 120 * TAY)) { this.chen(); return; } if (GA.phase === 'keo' || GA.phase === 'chen') GA.tx = clamp(p[0], 300, 1520); },
  move(p, b) { if (b && (GA.phase === 'keo' || GA.phase === 'chen')) GA.tx = clamp(p[0], 300, 1520); },
  tap(p) { if (GA.phase === 'chen' && GA.stoneK === 0 && dist(p, GA.stone) < 140 * TAY) this.chen(); },
  chen() { // chạm hòn đá (hay chạm vào xe đang tuột) là chèn bánh, chạm lúc nào cũng ăn
    {
      if (GA.chenGo) return; GA.chenGo = 1; hintsOff(); knock();
      const t0 = performance.now(); const tk = () => { GA.stoneK = Math.min(1, (performance.now() - t0) / 650); GA.back = Math.max(0, GA.back - 1.5); if (GA.stoneK < 1) requestAnimationFrame(tk); else { knock(); GA.back = 0; GA.phase = 'di'; GA.diAt = performance.now(); if (GA.scrape) { const s = GA.scrape; ramp(s.g.gain, 0, 0.3); setTimeout(() => s.src.stop(), 500); GA.scrape = null; } } }; tk();
    }
  },
};

// ---------- vào đêm: chạm để bắt đầu → cuốn sách ----------
// ---------- khoá đêm: cho Thủy chơi trước đêm thứ nhất; các đêm sau mở dần (máy trong nhà / ?thu=1 thì mở hết để thử) ----------
const DEM_MO = 4; // số đêm đã mở (18/12 anh Quang cho mở cả bốn đêm luôn; màn hai ô cửa cũng mở luôn)
const DEM_NGAY = { 2: '22/12', 3: '23/12', 4: '24/12' };
const thuNoi = /^(localhost|127\.0\.0\.1|192\.168\.)/.test(location.hostname) || Q.get('thu') === '1';
const DEM_GIO = { 2: '2026-12-22T18:00:00+07:00', 3: '2026-12-23T18:00:00+07:00', 4: '2026-12-24T18:00:00+07:00' }; // tới giờ thì đêm tự mở, không cần đẩy code
const demMo = (n) => n <= DEM_MO || thuNoi || (DEM_GIO[n] && Date.now() >= Date.parse(DEM_GIO[n]));
const CANH_DEM = { sach2: 2, bl: 2, chuong: 2, het3: 2, trang4: 2, myra: 2, het4: 2, trang5: 3, rung: 3, nha: 3, het5: 3, trang6: 3, lang: 3, nhatho: 3, gruber: 3, hat: 3, het6: 3, trang7: 4, london: 4, bay: 4, ny: 4, het7: 4, trang8: 4, hao: 4, het8: 4, cho2338: 4, ket: 4 };
SC.sapmo = { // trang sách còn dán kín: hé một bức phác đêm sau
  enter() { this.t0 = performance.now(); this.r = []; paperFlip(0); },
  draw(c, now) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const ln = (s, at, y, size, a = 0.85, font = HAND, col = '58,40,34') => text(c, s, SX - PW / 2, y, size, a * smooth(at, at + 1.2, t), 'center', col, font);
    ln('Những đêm sau', 0.3, PY0 + 110, 44, 0.9, SERIF);
    const n0 = [2, 3, 4].find((n) => !demMo(n)) || 4, conLai = ['', '', 'ba', 'hai', 'một'][n0];
    ln('Cuốn sách còn ' + conLai + ' đêm nữa.', 1.0, PY0 + 180, 26);
    ln('Mỗi đêm, một trang mới tự mở ra.', 1.3, PY0 + 216, 26);
    [[2, 'Đêm thứ hai'], [3, 'Đêm thứ ba'], [4, 'Đêm thứ tư']].forEach(([n, ten], k) => {
      const y = PY0 + 300 + k * 64, a = smooth(2 + k * 0.5, 3.2 + k * 0.5, t);
      text(c, ten, SX - PW / 2 - 180, y, 28, 0.85 * a, 'left', '58,40,34', SERIF);
      text(c, 'mở đêm ' + DEM_NGAY[n], SX - PW / 2 + 180, y, 24, 0.75 * a, 'right', '200,90,130');
      inkLine(c, [[SX - PW / 2 - 180, y + 18], [SX - PW / 2 + 180, y + 18]], 1, `rgba(58,42,34,${0.25 * a})`);
    });
    // trang phải: bức phác mái ngói và một bóng người cầm đèn, bị dán kín bằng một băng giấy
    const k = smooth(0.8, 3.4, t), d = (pts, a0, a1, sz) => { const u = clamp((k - a0) / (a1 - a0), 0, 1); if (u > 0) inkLine(c, pts.slice(0, Math.max(2, Math.floor(pts.length * u))), sz, PAPER_INK, a0 * 9); };
    d([[SX + 40, 520], [SX + 90, 480], [SX + 210, 480], [SX + 250, 516], [SX + 290, 460], [SX + 430, 460], [SX + 480, 508]], 0, 0.5, 2.4);
    d([[SX + 60, 520], [SX + 60, 640]], 0.3, 0.5, 2); d([[SX + 240, 516], [SX + 240, 640]], 0.35, 0.55, 2); d([[SX + 460, 508], [SX + 460, 640]], 0.4, 0.6, 2);
    d([[SX + 120, 556], [SX + 180, 556], [SX + 180, 604], [SX + 120, 604], [SX + 120, 556]], 0.45, 0.7, 1.8);
    if (k > 0.6) { c.globalAlpha = smooth(0.6, 1, k); drawGac(c, SX + 360, 460, 0.3, { litSide: 1 }); halo(c, SX + 376, 438, 46, '255,170,205', 0.4 + 0.15 * Math.sin(now * 0.003)); c.globalAlpha = 1; }
    const sa = smooth(3.2, 4.2, t); // băng giấy dán chéo
    if (sa > 0) { c.save(); c.globalAlpha = sa; c.translate(SX + PW / 2, 560); c.rotate(-0.12); paint(c, [[-300, -34], [300, -34], [300, 34], [-300, 34]], '#e6d6b4'); inkLine(c, [[-300, -34], [300, -34]], 1.4, PAPER_INK); inkLine(c, [[-300, 34], [300, 34]], 1.4, PAPER_INK); text(c, 'còn dán kín · mở đêm ' + DEM_NGAY[[2, 3, 4].find((n) => !demMo(n)) || 4], 0, 10, 28, 0.85, 'center', '200,90,130'); c.restore(); }
    darkness(c, 0.45, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX, y: 430, r: 820, a: 0.9 }], '6,4,12');
    if (t > 5) {
      const a = smooth(5, 6.2, t), yb = Math.min(H, keView().bot) - 30;
      c.fillStyle = `rgba(6,4,12,${0.6 * a})`; c.fillRect(-400, yb - 60, W + 800, 400);
      c.save(); c.globalAlpha = a; text(c, 'về nhà', 800, yb - 6, 28, 0.85, 'center', '255,214,170'); c.restore();
      this.r = [{ x: 700, y: yb - 50, w: 200, h: 80, f: () => location.assign('../../home/') }];
    }
    vignette(c, 0.6); grain(c, 0.4);
  },
  tap(p) { const r = (this.r || []).find((x) => inR(p, x)); if (r) r.f(); },
};
const demSau = (n = 2, canh = 'sach2') => (demMo(n) ? go(canh, 1800) : go('sapmo', 1600));

START = () => {
  MO.started = true; MO.t0 = performance.now(); soundStart();
  keLoad(['M2-01', 'M2-02', 'M3-01', 'M0-01', 'M0-02', 'M0-03', 'M0-04', 'M1-01', 'M1-02', 'M1-03', 'M1-04', 'M1-05', 'M1-06', 'M1-07', 'M1-08', 'M1-09', 'M1-10', 'M1-11', 'M1-12']);
  const vao = Q.get('vao');
  const dem = Q.get('dem');
  // không ghi đêm: mở đúng cảnh đang đọc dở (o). Máy đã đọc xong bản cũ (trước 23/12) thì được hỏi: đọc từ trang đầu, hay tới thẳng trang thứ chín.
  const L = LUU.get(), tiep = L.o && SC[L.o] ? L.o : L.m6 && demMo(4) ? 'trang7' : L.m4 && demMo(3) ? 'trang5' : L.m2 && demMo(2) ? 'sach2' : 'sach';
  if (vao && SC[vao]) go(CANH_DEM[vao] && !demMo(CANH_DEM[vao]) ? 'sapmo' : vao, 300); else if (dem === '1') { if (L.ket) { LUU.set('doc', 1); LUU.set('ket', 0); } go('sach', 2200); } else if (dem === '2') go(demMo(2) ? 'sach2' : 'sapmo', 2200); else if (dem === '3') go(demMo(3) ? 'trang5' : 'sapmo', 2200); else if (dem === '4') go(demMo(4) ? 'trang7' : 'sapmo', 2200); else if ((L.m8 || L.ket) && !L.o) MO.chon = performance.now(); else go(tiep, 2200);
};

// nhớ đang đọc tới đâu: thoát ra giữa chừng thì lần sau mở sách là vào đúng cảnh ấy
{ const cu = go; go = function (ten, ms) { const r = cu(ten, ms); if (SC[ten] && ten !== 'mo' && ten !== 'sapmo') LUU.set('o', ten === 'ket' ? 'cho2338' : ten); return r; }; }

// ---------- màn hỏi của máy đã đọc bản cũ ----------
{ const cu = SC.mo.draw; SC.mo.draw = function (c, now, dt) {
  if (!MO.chon) return cu.call(this, c, now, dt);
  const t = (now - MO.chon) / 1000, a = smooth(0.5, 1.8, t), b = smooth(1.5, 2.7, t) * (0.86 + 0.14 * Math.sin(now * 0.0026));
  c.fillStyle = '#0b0915'; c.fillRect(-400, -400, W + 800, H + 800); nenMo20(c, now, 3 + t); drawSnow(c, flakes, dt, now, 0.4, 0, 0.5 * smooth(0, 3, t));
  { const q = c.createLinearGradient(0, 180, 0, 640); q.addColorStop(0, 'rgba(8,8,28,0)'); q.addColorStop(0.3, `rgba(8,8,28,${0.62 * a})`); q.addColorStop(0.75, `rgba(8,8,28,${0.7 * a})`); q.addColorStop(1, 'rgba(8,8,28,0)'); c.fillStyle = q; c.fillRect(-400, 180, W + 800, 460); }
  text(c, 'Cuốn sách nay có thêm trang thứ chín.', W / 2, 330, 46, 0.94 * a, 'center', '244,236,220', SERIF);
  text(c, 'đọc từ trang đầu', 540, 500, 48, b, 'center', '255,220,170'); text(c, 'vẽ lại hết rồi, có người kể', 540, 552, 29, 0.84 * b, 'center', '240,226,206');
  text(c, 'mở trang thứ chín', 1060, 500, 48, b, 'center', '255,196,220'); text(c, 'đoạn em chưa đọc', 1060, 552, 29, 0.84 * b, 'center', '240,226,206');
  grain(c, 0.4);
}; }
SC.mo.tap = (p) => {
  if (!MO.chon || performance.now() - MO.chon < 1600 || p[1] < 400) return; const cu = LUU.get(), moi = {};
  if (p[0] < W / 2) { moi.doc = 1; try { localStorage.setItem('lpn:demdai-cu', JSON.stringify(cu)); localStorage.setItem('lpn:demdai', JSON.stringify(moi)); } catch (e) { /* bỏ qua */ } } // dấu cũ cất riêng, không xoá
  bellPink(); go(p[0] < W / 2 ? 'sach' : 'chuong9', 1800);
};
