'use strict';
// ĐÊM THỨ HAI · CHƯƠNG 3 · MÁNG CỎ (Bê-lem)
// Nhịp: mở sách đêm hai (dòng mực hồng mới) → người gác đèn rải rơm vào máng cỏ ngay trên trang giấy, treo đèn ở cửa chuồng
// → bé tím theo đàn cừu xuống đồi (cừu con bám gót) → gõ cửa ba nhà trọ, nhà nào cũng kín → cuối dốc: chuồng gia súc có đèn treo sẵn
// → bên trong: rải thêm rơm, kéo vải chắn gió, dẫn đàn cừu xích lại cho ấm → hộp nhạc "Stille Nacht" → trang sách: hang đá.
// Kể nhẹ như truyện cổ tích, tôn trọng, không giảng đạo; không vẽ người (máng cỏ chỉ có một quầng sáng hiền).
// Chữ trong cảnh: nháp Claude viết, chờ anh Quang duyệt.

const P3 = {
  sky: '#141634', sky2: '#1c1f44', hill: '#2e2c4e', hill2: '#3a3660', grass: '#34385a', stone: '#4a4262', stoneSh: '#3a3452', stoneLit: '#8a6a6a',
  wood: '#5a3a2e', woodSh: '#43291f', straw: '#d8b46a', strawSh: '#a8844a', wool: '#e6dff0', woolSh: '#aaa2c4', face: '#3a3048',
};
const INNS = [1900, 2420, 2940], STABLE = 3560;
const M3 = { phase: 'doi', wx: 300, tx: 300, step: 0, lastStep: 0, cam: 0, t0: 0, sheep: [], lamb: { x: 220, hop: 0 }, inn: [0, 0, 0], innOpen: -1, innAt: 0, said: {}, canWalk: false };
for (let i = 0; i < 7; i++) M3.sheep.push({ x: 60 + i * 70 + (i % 2) * 20, dy: (i % 3) * 12, ph: i * 1.7, s: 0.8 + (i % 3) * 0.08 });
const gY3 = (wx) => (wx < 1500 ? lerp(600, 720, smooth(0, 1500, wx)) + Math.sin(wx * 0.006) * 8 : 722 + Math.sin(wx * 0.01) * 2);

// ---------- cừu: lông xoăn như đám mây, mặt sẫm ----------
function woolShape(x, y, rx, ry, ph) { const pts = []; for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2, b = 1 + 0.09 * Math.sin(a * 9 + ph); pts.push([x + Math.cos(a) * rx * b, y + Math.sin(a) * ry * b]); } return curve(pts, true, 3); }
function drawSheep(c, x, y, s = 1, o = {}) {
  const st = o.step || 0, d = o.dir || 1, now = performance.now() / 1000;
  c.save(); c.translate(x, y); c.scale(s * d, s);
  c.globalAlpha = 0.4; paint(c, curve(oval(0, 2, 44, 7, 10), true, 3), '#0b0818'); c.globalAlpha = 1;
  [[-22, 0], [-10, Math.PI], [14, Math.PI], [26, 0]].forEach(([lx, ph], i) => { const sw = st ? Math.sin(st + ph) * 6 : 0; inkLine(c, [[lx, -22], [lx + sw, -2]], 5, P3.face, i); });
  const body = woolShape(0, -40, 44, 26, o.ph || 0);
  rim(c, body, 6, 'rgba(255,236,220,.5)'); paint(c, body, P3.wool);
  within(c, body, () => { paint(c, curve([[-60, -30], [60, -34], [60, 0], [-60, 0]], true, 2), P3.woolSh); for (let i = 0; i < 6; i++) { c.globalAlpha = 0.5; inkLine(c, curve(oval(-24 + i * 10, -46 + (i % 2) * 8, 5, 4, 8), false, 3), 1.4, '#9a92b8', i, false); c.globalAlpha = 1; } });
  inkLine(c, body, 3, INK, 2, false);
  const hy = -48 + (o.graze ? 22 : 0) + Math.sin(now * 2 + (o.ph || 0)) * 1;
  const head = blob(c, curve(oval(46, hy, 13, 16, 10, 0.03, 3), true, 3), P3.face, 2.6, INK, 3, 3);
  blob(c, curve(oval(34, hy - 10, 9, 4.5, 8), true, 3), P3.face, 2, INK, 4, 3); // tai
  paint(c, curve(oval(50, hy - 4, 2.4, 2.8, 6), true, 2), '#f6eedf');
  paint(c, woolShape(42, hy - 16, 12, 7, 2), P3.wool); // chỏm lông trên trán
  c.restore();
}
// ---------- nhà trọ Bê-lem: cửa gỗ chữ nhật, dầm đá; chuồng là hang đá có mặt tiền gỗ ----------
function drawDoor(c, x, y, k, i) { // k: 0 đóng → 1 hé
  const w = 70, h = 110;
  if (co20('d3')) { // khung cửa đã vẽ sẵn trong nhà: chỉ vẽ lòng nhà và cánh gỗ xoay
    if (k > 0) { lop9(c, 'e3kin' + i, x, y - h); mem20(c, x + 24, y - 54, 150 * k, '255,180,100', 0.5 * k); } else paint(c, [[x, y - h], [x + w, y - h], [x + w, y], [x, y]], '#1a1030');
    c.save(); c.translate(x, y - h); c.transform(1 - 0.62 * k, -0.1 * k, 0, 1, 0, 0); lop9(c, 'e3cua', 0, 0); if (k > 0) paint(c, [[0, 0], [70, 0], [70, 110], [0, 110]], `rgba(24,8,30,${0.4 * k})`); c.restore(); return;
  }
  boxInk(c, x - 8, y, w + 16, h + 6, '#1a1426', 2.4);
  if (k > 0) { // khe cửa hé: ánh ấm và một góc chật kín đồ đạc
    c.save(); c.beginPath(); c.rect(x, y - h, w * 0.55 * k, h); c.clip();
    paint(c, [[x, y - h - 20], [x + w, y - h - 20], [x + w, y], [x, y]], '#e8a060');
    const sc = [[0, '#6a3a2a'], [1, '#4a5a7a'], [2, '#7a5a2a']][i];
    for (let j = 0; j < 5; j++) blob(c, curve(oval(x + 8 + j * 12, y - 18 - (j % 2) * 10, 10, 14, 8, 0.2, j + i), true, 3), j % 2 ? sc[1] : '#5a3a30', 1.6, INK, j, 3); // bao, gùi, chăn cuộn
    inkLine(c, [[x + 4, y - 70], [x + 40, y - 72]], 2, '#3a2a22'); [[10, '#8a4a3a'], [22, '#4a6a5a'], [34, '#6a4a6a']].forEach(([dx, col], j) => blob(c, [[x + dx - 5, y - 72], [x + dx + 5, y - 72], [x + dx + 7, y - 44], [x + dx - 7, y - 44]], col, 1.4, INK, j, 1)); // áo treo kín móc
    c.restore(); halo(c, x + 20, y - 50, 90 * k, '255,170,90', 0.6 * k);
  }
  c.save(); c.translate(x, 0); c.scale(1 - 0.55 * k, 1);
  const d = boxInk(c, 0, y, w, h, P3.wood, 3);
  within(c, d, () => { for (let q = 1; q < 4; q++) inkLine(c, [[q * w / 4, y - h], [q * w / 4, y]], 1.6, P3.woodSh, q); inkLine(c, [[0, y - 30], [w, y - 30]], 3, '#2a1c14'); inkLine(c, [[0, y - 80], [w, y - 80]], 3, '#2a1c14'); });
  c.restore();
  boxInk(c, x - 16, y - h - 2, w + 32, 16, '#5a5276', 2.4); // dầm đá trên cửa
}
function drawInn(c, hx, y, i, now) { // nhà trọ hai tầng: tầng dưới cửa lớn, tầng trên cửa sổ, cầu thang ngoài, mái phơi đồ
  if (co20('d3')) { lop9(c, 'e3tro' + i, hx, y); return; }
  bethHouse(c, hx - 160, y, 320, 236, { win: [[0.1, 0.78], [0.82, 0.78], [0.12, 0.36], [0.8, 0.36]], stair: i === 1 ? -1 : 1, jar: i === 2 ? 0.2 : 0.7, mat: i === 0 ? 0.3 : 0 });
  inkLine(c, [[hx - 160, y - 140], [hx + 160, y - 140]], 2.4, '#2a2440'); // gờ đá giữa hai tầng
}
function drawStableOut(c, x, y, lanOn, now) { // hang đá trong sườn đồi, mặt tiền là khung gỗ
  if (co20('d3')) { lop9(c, 'e3hang', x, y); mem20(c, x + 6, y - 50, 190, '255,190,120', 0.3 + 0.05 * NZ(now * 0.003)); if (lanOn) drawLantern(c, x + 90, y - 84, 0.9, '255,170,205', 0.85 + 0.15 * Math.sin(now * 0.02)); return; }
  const rock = curve([[x - 300, y + 4], [x - 262, y - 70], [x - 200, y - 150], [x - 120, y - 222], [x - 10, y - 262], [x + 140, y - 290], [x + 320, y - 300], [x + 520, y - 286], [x + 760, y - 262], [x + 1000, y - 230], [x + 1300, y - 150], [x + 1600, y - 60], [x + 1800, y + 4]], false, 8); // sườn đồi đá chạy tiếp sang phải, hang khoét vào chân
  paint(c, rock, '#353048'); inkLine(c, rock, 3.2, INK, x, false);
  within(c, rock, () => { // vân đá, mảng sáng trăng phía trên
    paint(c, curve([[x - 220, y - 180], [x - 40, y - 240], [x + 140, y - 226], [x + 40, y - 196], [x - 120, y - 178]], true, 5), '#443e5a');
    for (let k = 0; k < 9; k++) { c.globalAlpha = 0.45; inkLine(c, curve([[x - 260 + k * 60, y - 60 - (k % 3) * 50], [x - 220 + k * 60, y - 70 - (k % 3) * 50], [x - 190 + k * 60, y - 58 - (k % 3) * 50]], false, 4), 1.6, '#1e1a2e', k); c.globalAlpha = 1; }
  });
  [[-250, 12], [-190, 20], [230, 16], [330, 22], [520, 14]].forEach(([dx, r], j) => blob(c, curve(oval(x + dx, y - r * 0.4, r, r * 0.6, 10, 0.15, j), true, 3), '#3a3450', 2, INK, j, 3)); // đá lăn dưới chân
  const mouth = curve([[x - 110, y + 2], [x - 116, y - 110], [x - 70, y - 170], [x + 10, y - 184], [x + 90, y - 166], [x + 124, y - 104], [x + 118, y + 2]], false, 8);
  paint(c, mouth, '#120e1c'); inkLine(c, mouth, 3, INK, x + 1, false);
  halo(c, x, y - 60, 120, '255,190,140', 0.22);
  // khung gỗ: hai cột, xà ngang, rào thấp hai bên lối vào
  [[-80], [64]].forEach(([dx], j) => { boxInk(c, x + dx, y, 16, 140, P3.wood, 2.6); });
  boxInk(c, x - 104, y - 136, 210, 14, P3.woodSh, 2.6);
  for (let q = 0; q < 3; q++) { boxInk(c, x - 112 + q * 10, y, 8, 56, P3.woodSh, 1.6); boxInk(c, x + 82 + q * 10, y, 8, 56, P3.woodSh, 1.6); }
  inkLine(c, [[x - 112, y - 40], [x - 80, y - 40]], 3, P3.wood); inkLine(c, [[x + 80, y - 40], [x + 112, y - 40]], 3, P3.wood);
  c.globalAlpha = 0.85; for (let q = 0; q < 9; q++) inkLine(c, [[x - 70 + q * 16, y + 2], [x - 62 + q * 16, y - 8 - (q % 3) * 4]], 2, P3.strawSh, q); c.globalAlpha = 1; // rơm rải trước lối vào
  inkLine(c, [[x + 72, y - 112], [x + 90, y - 112], [x + 90, y - 100]], 2.4, '#2a1c14'); // móc treo đèn trên cột
  if (lanOn) drawLantern(c, x + 90, y - 84, 0.9, '255,170,205', 0.85 + 0.15 * Math.sin(now * 0.02));
}

// ---------- âm thanh ----------
const A3 = { wind: null };
function bl3Start() { if (A3.wind) return; A3.wind = loopNoise(0.0001, 'bandpass', 640, 0.6, 1); ramp(A3.wind.g.gain, 0.03, 5); }
const baa = (lamb) => { const t = ac.currentTime, f = lamb ? 620 : 430; const o = tone(t, f, f * 0.92, 0.05, 0.55, 'sawtooth'); burst(t, 0.4, 'bandpass', f * 2, 3, 0.03); };
const knockDoor = () => { const t = ac.currentTime; [0, 0.22, 0.44].forEach((d) => { tone(t + d, 150, 90, 0.18, 0.14); burst(t + d, 0.05, 'bandpass', 700, 2, 0.14); }); };
const creak = () => { const t = ac.currentTime; tone(t, 260, 180, 0.03, 0.6, 'sawtooth'); burst(t, 0.5, 'bandpass', 1400, 6, 0.02); };
const strawRustle = () => { const t = ac.currentTime; for (let i = 0; i < 6; i++) burst(t + i * 0.05, 0.1, 'bandpass', R(2500, 5000), 1, 0.05); };
function musicBox(t0) { return playMelody(t0, (tt, m, d) => { glass(tt, m + 12, 0.04, d * 1.3 + 0.8, 0.8); tone(tt, hz(m + 24), hz(m + 24), 0.008, 0.4, 'triangle'); }, { e8: 0.42 }); }

// ---------- CẢNH: mở sách đêm hai ----------
const MUC_HONG_2 = ['Bê-lem đêm nay đông lắm…', 'cứ đi chậm thôi, có chỗ chờ sẵn rồi.'];
const B2 = { t0: 0, open: 0, ready: false, pink: 0, sk: 0, straw: [0, 0, 0], lamp: 0, drag: -1, dp: null, zoom: 0, flips: [] };
const STRAW_PILE = [[SX + 360, 640], [SX + 400, 660], [SX + 440, 636]], MANGER_P = [SX + 190, 560], HOOK_P = [SX + 300, 470];
SC.sach2 = {
  enter() { B2.t0 = performance.now(); B2.coTrai = 0; B2.chu = 0; moChuong(65); bl3Start(); keLoad(['M3-01', 'M3-02', 'M3-03', 'M3-04', 'M3-05', 'M3-06', 'M3-07', 'M3-08', 'M3-09', 'M3-10', 'M3-11', 'M3-12']); setTimeout(() => { B2.ready = true; hints(['chạm vào cuốn sách'], 3); }, FAST ? 200 : 2600); },
  draw(c, now, dt) {
    banSach20(c);
    if (!co20('sach')) paint(c, curve([[-400, 640], [400, 610], [1200, 616], [2000, 640], [2000, 1300], [-400, 1300]], true, 6), '#1c1420');
    const op = ease(B2.open), shift = -270 * (1 - op);
    c.save();
    if (B2.zoom > 0) { const z = 1 + ease(B2.zoom) * 2.4, fx = SX + PW / 2, fy = 520; c.translate(fx, fy); c.scale(z, z); c.translate(-fx, -fy); }
    c.translate(shift, 0);
    if (op > 0.02) drawPage(c, -1);
    drawPage(c, 1);
    if (op >= 1) {
      c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore(); drawPage(c, -1);
    }
    if (op >= 1 && B2.chu) {
      text(c, 'Đêm thứ hai', SX - PW / 2, PY0 + 150, 50, 0.9, 'center', '58,40,34', SERIF);
      text(c, 'Máng cỏ', SX - PW / 2, PY0 + 210, 32, 0.75, 'center', '58,40,34');
      inkLine(c, [[SX - PW / 2 - 70, PY0 + 240], [SX - PW / 2 + 70, PY0 + 240]], 1.6, 'rgba(58,42,34,.6)');
      text(c, 'Bê-lem, hơn hai nghìn năm trước', SX - PW / 2, PY0 + 290, 26, 0.6, 'center', '58,40,34');
      // mực hồng bên lề trang trái
      c.save(); c.translate(SX - PW / 2, PY1 - 150); c.rotate(-0.05);
      MUC_HONG_2.forEach((s, i) => { const kk = clamp(B2.pink * 2 - i, 0, 1); if (kk <= 0) return; c.font = `28px ${HAND}`; const w = c.measureText(s).width; c.save(); c.beginPath(); c.rect(-w / 2 - 4, i * 38 - 28, (w + 8) * kk, 42); c.clip(); text(c, s, 0, i * 38, 28, 0.95, 'center', '217,96,127'); c.restore(); });
      c.restore();
      this.page(c, now);
    }
    for (const F of B2.flips) drawFlip(c, F.k, F.ph);
    c.restore();
    darkness(c, 0.76 - B2.zoom * 0.2, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX + 120 + shift * 0.6, y: 460, r: 760, a: 0.9 }], '6,4,12');
    if (op < 1) { c.save(); c.translate(shift, 0); c.translate(SX, 0); c.scale(Math.cos(op * Math.PI), 1); if (op < 0.5) bookCover(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28, now); else endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore(); }
    if (B2.zoom > 0) { c.fillStyle = `rgba(0,0,0,${smooth(0.55, 1, B2.zoom)})`; c.fillRect(-400, -400, W + 800, H + 800); }
    vignette(c, 0.7); grain(c, 0.45);
    for (const F of B2.flips) F.k = Math.min(1, F.k + dt / F.d);
    B2.flips = B2.flips.filter((F) => F.k < 1);
  },
  page(c, now) { // tranh trang phải: chuồng gia súc phác mực, máng cỏ, đống rơm; người gác đèn nhỏ
    const k = B2.sk; if (k <= 0) return; if (trangMang20(c, now, k)) return;
    c.globalAlpha = smooth(0, 0.5, k);
    inkLine(c, curve([[SX + 60, 600], [SX + 60, 440], [SX + 250, 380], [SX + 440, 440], [SX + 440, 600]], false, 8), 2.4, PAPER_INK, 1);
    inkLine(c, [[SX + 40, 600], [SX + 470, 600]], 2.2, PAPER_INK, 2);
    // máng cỏ
    const mg = [[MANGER_P[0] - 60, 540], [MANGER_P[0] + 60, 540], [MANGER_P[0] + 46, 580], [MANGER_P[0] - 46, 580]];
    inkLine(c, mg.concat([mg[0]]), 2.4, PAPER_INK, 3, false); inkLine(c, [[MANGER_P[0] - 40, 580], [MANGER_P[0] - 54, 600]], 2.2, PAPER_INK); inkLine(c, [[MANGER_P[0] + 40, 580], [MANGER_P[0] + 54, 600]], 2.2, PAPER_INK);
    const filled = B2.straw.filter((v) => v >= 1).length;
    for (let i = 0; i < filled * 6; i++) inkLine(c, [[MANGER_P[0] - 50 + ((i * 17) % 100), 540 - (i % 3) * 3], [MANGER_P[0] - 44 + ((i * 17) % 100), 532 - (i % 4) * 3]], 1.8, '#b08040', i);
    // đống rơm chưa mang
    STRAW_PILE.forEach(([x, y], i) => { if (B2.straw[i] >= 1 || B2.drag === i) return; for (let j = 0; j < 7; j++) inkLine(c, [[x - 18 + j * 6, y], [x - 12 + j * 6, y - 14 - (j % 3) * 3]], 1.8, '#b08040', j + i); });
    // móc treo đèn ở cửa
    inkLine(c, [[HOOK_P[0] - 14, HOOK_P[1] - 10], [HOOK_P[0], HOOK_P[1] - 10], [HOOK_P[0], HOOK_P[1]]], 2, PAPER_INK);
    c.globalAlpha = 1;
    // người gác đèn (bóng trùm mũ, nhỏ trên giấy)
    const gx = B2.gx ?? SX + 420, gy = 600;
    drawGac(c, gx, gy, 0.42, { look: -1, litSide: -1, step: B2.walking ? now * 0.009 : 0 });
    if (B2.lamp < 1) { const lx = gx - 16, ly = gy - 30; drawLantern(c, lx, ly, 0.42, '255,170,205', 0.9); halo(c, lx, ly, 70, '255,170,205', 0.4); }
    else { drawLantern(c, HOOK_P[0], HOOK_P[1] + 16, 0.5, '255,170,205', 0.9); halo(c, HOOK_P[0], HOOK_P[1] + 16, 90, '255,170,205', 0.5); }
    if (B2.drag >= 0 && B2.dp) for (let j = 0; j < 7; j++) inkLine(c, [[B2.dp[0] - 18 + j * 6, B2.dp[1]], [B2.dp[0] - 12 + j * 6, B2.dp[1] - 14 - (j % 3) * 3]], 1.8, '#b08040', j);
    if (filled >= 3 && B2.lamp < 1) { const a = 0.4 + 0.3 * Math.sin(now * 0.006); halo(c, HOOK_P[0], HOOK_P[1], 30, '217,96,127', a); }
  },
  async tap(p) {
    if (B2.busy) return;
    if (!B2.open && B2.ready) {
      B2.busy = true; hintsOff(); paperFlip(1);
      const t0 = performance.now(); await new Promise((r) => { const tk = () => { B2.open = Math.min(1, (performance.now() - t0) / 1600); if (B2.open < 1) requestAnimationFrame(tk); else r(); }; tk(); });
      setTimeout(() => { B2.coTrai = 1; }, FAST ? 0 : 520); for (let i = 0; i < 4; i++) { B2.flips.push({ k: 0, d: 0.55, ph: i }); paperFlip(0); await waitMs(260); }
      await waitMs(420); B2.coTrai = 1; await latDay9(() => { B2.flips = []; B2.chu = 1; }); await waitMs(350); penScratch(3); // tờ cuối hạ xuống mang theo trang "Đêm thứ hai"
      const t1 = performance.now(); const tk2 = () => { B2.pink = Math.min(1, (performance.now() - t1) / 3400); if (B2.pink < 1) requestAnimationFrame(tk2); }; tk2();
      await waitMs(3800);
      const t2 = performance.now(); const tk3 = () => { B2.sk = Math.min(1, (performance.now() - t2) / 2000); if (B2.sk < 1) requestAnimationFrame(tk3); }; tk3();
      await waitMs(2200); B2.busy = false; B2.play = true;
      hints(['kéo từng nắm rơm vào máng cỏ', 'rơm ở góc dưới bên phải trang tranh'], 4);
      return;
    }
    if (B2.play && B2.lamp < 1 && B2.straw.every((v) => v >= 1) && dist(p, HOOK_P) < 90 * TAY) {
      B2.busy = true; hintsOff(); glass(ac.currentTime, 84, 0.04, 2.5, 0.9);
      const x0 = B2.gx ?? SX + 420; const t0 = performance.now(); B2.walking = true;
      await new Promise((r) => { const tk = () => { const u = Math.min(1, (performance.now() - t0) / 1400); B2.gx = lerp(x0, HOOK_P[0] + 30, ease(u)); if (u < 1) requestAnimationFrame(tk); else r(); }; tk(); });
      B2.walking = false; B2.lamp = 1; bellPink();
      await waitMs(1600);
      const t1 = performance.now(); B2.walking = true; await new Promise((r) => { const tk = () => { const u = Math.min(1, (performance.now() - t1) / 2600); B2.gx = lerp(HOOK_P[0] + 30, SX + PW + 40, ease(u)); if (u < 1) requestAnimationFrame(tk); else r(); }; tk(); });
      B2.walking = false; await waitMs(600);
      const t2 = performance.now(); const tk = () => { B2.zoom = Math.min(1, (performance.now() - t2) / 1600); if (B2.zoom < 1) requestAnimationFrame(tk); }; tk();
      setTimeout(() => go('bl', 1400), 1300);
    }
  },
  down(p) { if (!B2.play || B2.lamp >= 1) return; const i = STRAW_PILE.findIndex(([x, y], j) => B2.straw[j] < 1 && dist(p, [x, y - 8]) < 60 * TAY); if (i >= 0) { B2.drag = i; B2.dp = p; strawRustle(); } },
  move(p, b) { if (B2.drag >= 0 && b) B2.dp = p; },
  up(p) {
    if (B2.drag < 0) return false;
    const i = B2.drag; B2.drag = -1;
    if (p && dist(p, MANGER_P) < 110 * TAY) { B2.straw[i] = 1; strawRustle(); if (B2.straw.every((v) => v >= 1)) { hints(['treo ngọn đèn lên móc ở cửa chuồng'], 3); } }
    return true;
  },
};

// ---------- CẢNH: Bê-lem (xuống đồi, phố, chuồng) ----------
let BG3 = null;
function bakeM3() {
  seed = 44; BG3 = {};
  const [sky, s] = layer(); BG3.sky = sky;
  s.fillStyle = P3.sky; s.fillRect(0, 0, W, H);
  paint(s, curve([[0, 380], [600, 360], [1200, 376], [1600, 356]], false, 8).concat([[1600, 900], [0, 900]]), P3.sky2);
  for (let i = 0; i < 360; i++) { const x = rnd() * W, y = rnd() * 520, v = rnd(); s.fillStyle = v > 0.7 ? '#d8d2f6' : '#7f7aac'; s.beginPath(); s.arc(x, y, 0.7 + v * 1.2, 0, 6.283); s.fill(); }
  const [far, f] = layer(3200, H); BG3.far = far; // đồi đá xa, làng Bê-lem trên lưng đồi: chân nhà luôn chìm vào đồi
  const fy = (x) => 520 + Math.sin(x * 0.0021) * 30 + Math.sin(x * 0.0063) * 12 - Math.max(0, 1 - Math.abs(x - 1900) / 900) * 90;
  const pts = []; for (let x = 0; x <= 3200; x += 50) pts.push([x, fy(x)]);
  const hill = curve(pts, false, 4); paint(f, hill.concat([[3200, H], [0, H]]), P3.hill); inkLine(f, hill, 2, '#14102a');
  for (let k = 0; k < 5; k++) { const y0 = 40 + k * 26; f.globalAlpha = 0.7; inkLine(f, [[1100 + k * 30, fy(1100) + y0], [2700 - k * 30, fy(2700) + y0]].map(([x, y], j) => [x, fy(x) + y0]), 1.8, '#1c1830', k); f.globalAlpha = 1; } // tường bậc thang
  const hs = []; for (let k = 0; k < 46; k++) { const x = 1150 + rnd() * 1500, w = 24 + rnd() * 34, h = 16 + rnd() * 26; hs.push([x, w, h, Math.max(fy(x), fy(x + w)) + 6 + rnd() * 60]); }
  hs.sort((a, b) => a[3] - b[3]);
  for (const [x, w, h, y] of hs) {
    const col = ['#262238', '#2b2640', '#302a46'][Math.floor(rnd() * 3)];
    paint(f, [[x, y - h], [x + w, y - h], [x + w, y + 60], [x, y + 60]], col); // tường kéo xuống tận dưới, nhà trước che chân nhà sau
    inkLine(f, [[x - 2, y - h - 2], [x + w + 2, y - h - 2]], 2.2, '#3c3658'); inkLine(f, [[x, y - h], [x, y + 30]], 1.2, '#14102a'); inkLine(f, [[x + w, y - h], [x + w, y + 30]], 1.2, '#14102a');
    if (rnd() > 0.45) { const wx = x + w * (0.2 + rnd() * 0.5), wy = y - h * 0.55; paint(f, [[wx, wy], [wx + 5, wy], [wx + 5, wy + 5], [wx, wy + 5]], '#ffc070'); halo(f, wx + 2, wy + 2, 14, '255,170,90', 0.35); }
  }
  [[1000, 80], [2820, 70], [1320, 54], [2500, 60]].forEach(([x, h]) => oliveTree(f, x, fy(x) + 40, h, 0.5));
  [[2300, 90], [1500, 80]].forEach(([x, h]) => palmTree(f, x, fy(x) + 30, h, 0, 0.5));
}
function setP3(p) { M3.phase = p; M3.t0 = performance.now(); nudge(); }
SC.bl = {
  enter() {
    if (!BG3) bakeM3(); bl3Start(); setP3('doi');
    (async () => { await waitMs(1200); await keP('M3-01'); M3.canWalk = true; hints(['giữ và kéo ngón tay sang phải để đi xuống đồi'], 4); await waitMs(300); ke('M3-02'); })();
  },
  draw(c, now, dt) {
    if (!BG3) bakeM3();
    const P = M3.phase;
    let walking = false;
    if (M3.hold && M3.canWalk) M3.tx = M3.cam + clamp(M3.hold[0], 200, 1400) + (M3.hold[0] > 800 ? 300 : 0); // giữ tay bao lâu đi bấy lâu
    let lim = M3.inn.every((v) => v) ? STABLE - 260 : INNS[M3.inn.indexOf(0)] - 40;
    if (M3.canWalk) { const dx = Math.min(M3.tx, lim) - M3.wx; if (Math.abs(dx) > 3) { walking = true; M3.wx += Math.sign(dx) * Math.min(Math.abs(dx), 170 * dt); } }
    M3.wx = Math.max(M3.wx, 260);
    if (walking) { M3.step += dt * 8; if (Math.floor(M3.step / Math.PI) !== M3.lastStep) { M3.lastStep = Math.floor(M3.step / Math.PI); if (M3.wx > 1500) { const t = ac.currentTime; burst(t, 0.05, 'bandpass', 1800, 1.4, 0.1); } else crunch(); } }
    M3.cam = lerp(M3.cam, M3.wx - 560, Math.min(1, dt * 3));
    if (P === 'doi' && M3.wx > 1500) { setP3('pho'); ke('M3-03', null, { doi: { 1: () => M3.inn[0] } }); hints(['đi tiếp tới nhà trọ đầu tiên, rồi gõ cửa'], 4); } // vào phố: “đèn dầu sáng qua từng khe cửa”; gõ xong nhà đầu mới kể tiếp “bên trong đã kín chỗ”
    const nextInn = M3.inn.indexOf(0);
    if (nextInn >= 0 && Math.abs(M3.wx - (INNS[nextInn] - 40)) < 30 && !M3.said['h' + nextInn]) { M3.said['h' + nextInn] = 1; hints(['gõ cửa'], 2); }
    if (M3.inn.every((v) => v) && M3.wx > STABLE - 300 && !M3.said.stable) { M3.said.stable = 1; M3.canWalk = false; ke('M3-05', () => { if (!M3.inside) hints(['chạm vào cửa chuồng để vào'], 3); }); }
    if (A3.wind) A3.wind.g.gain.setTargetAtTime(0.035 * breath(now) * (KE.on ? 0.6 : 1), ac.currentTime, 0.5);
    // ---- cảnh ----
    c.drawImage(BG3.sky, 0, 0);
    drawStar(c, 1080, 130, 0.55, now);
    const o = -((M3.cam * 0.3) % 3200 + 3200) % 3200; if (co20('d3')) { for (const dx of [o, o + 3200]) if (dx < W + 60) lop9(c, 'e3xa', dx, 0); } else { c.drawImage(BG3.far, o, 0); c.drawImage(BG3.far, o + 3200, 0); }
    const gp = []; for (let x = -40; x <= W + 40; x += 40) gp.push([x, gY3(x + M3.cam)]);
    if (co20('d3')) { paint(c, [[-400, 890], [2000, 890], [2000, 1300], [-400, 1300]], '#2c2354'); for (let i = 0; i < 3; i++) { const dx = -M3.cam; if (dx - 340 + i * 1600 < W + 20 && dx - 340 + (i + 1) * 1600 > -20) lop9(c, 'e3dat' + i, dx, 0); } } else {
    paint(c, gp.concat([[W + 40, H + 200], [-40, H + 200]]), M3.wx > 1300 ? '#3a3452' : P3.grass);
    inkLine(c, gp, 3, '#16122a');
    // đá lát phố
    if (M3.cam > 700) for (let k = 0; k < 24; k++) { const wx = Math.floor(M3.cam / 70) * 70 + k * 70; if (wx < 1500) continue; c.globalAlpha = 0.4; inkLine(c, curve(oval(wx - M3.cam, gY3(wx) + 30 + (k % 2) * 30, 26, 8, 8, 0.1, k), true, 3), 1.6, '#2a2440', k, false); c.globalAlpha = 1; }
    }
    // nhà trọ và nhà đá dọc phố
    [[1560, 70], [2620, 64], [3190, 60], [4000, 70]].forEach(([x, h], j) => { const hx = x - M3.cam; if (hx > -200 && hx < W + 200) if (co20('d3')) lop9(c, 'e3oliu', hx, gY3(x) + 2, h / 70); else oliveTree(c, hx, gY3(x) - 8, h * 2.4, 1); });
    [[1700, 220, 160, { door: 0.55, win: [[0.18, 0.62]], stair: -1, jar: 0.3, awning: 0.55, awnCol: '#6a4a5a' }], [2680, 150, 120, { door: 0.35, win: [[0.12, 0.6]], mat: 0.5, awning: 0.35, awnCol: '#4a5a6a' }], [3230, 170, 130, { door: 0.3, win: [[0.7, 0.55]], mat: 0.4 }]].forEach(([x, w, h, op], j) => { const hx = x - M3.cam; if (hx > -340 && hx < W + 340) if (co20('d3')) lop9(c, 'e3nha' + j, hx, gY3(x) - 8); else bethHouse(c, hx - w / 2, gY3(x) - 8, w, h, op); });
    for (let i = 0; i < 3; i++) { const hx = INNS[i] - M3.cam; if (hx < -400 || hx > W + 400) continue; drawInn(c, hx, gY3(INNS[i]) - 4, i, now); const k = M3.innOpen === i ? clamp(1 - Math.abs((now - M3.innAt) / 1000 - 1.6) / 1.6, 0, 1) * 1.4 : 0; drawDoor(c, hx - 35, gY3(INNS[i]) + 4, Math.min(1, k), i); }
    const shx = STABLE - M3.cam; if (shx > -300 && shx < W + 300) drawStableOut(c, shx, gY3(STABLE) + 4, true, now);
    // đàn cừu đi theo (người chăn ngoài khung)
    M3.sheep.forEach((sh, i) => { const tx = M3.wx - 180 - i * 60 - (i % 2) * 20; sh.x = lerp(sh.x, tx, Math.min(1, dt * (0.8 + (i % 3) * 0.2))); const mv = Math.abs(tx - sh.x) > 10; sh.step = (sh.step || 0) + (mv ? dt * 7 : 0); const sx = sh.x - M3.cam; if (sx > -80 && sx < W + 80) drawSheep(c, sx, gY3(sh.x) + 8 + sh.dy, sh.s, { step: mv ? sh.step : 0, ph: sh.ph, graze: !mv && Math.sin(now * 0.0007 + i) > 0.3 }); });
    // cừu con bám gót bé tím
    const L = M3.lamb, ltx = M3.wx - 70; L.x = lerp(L.x, ltx, Math.min(1, dt * 2.6)); const lm = Math.abs(ltx - L.x) > 6; L.step = (L.step || 0) + (lm ? dt * 11 : 0);
    const lhop = lm ? Math.abs(Math.sin(L.step)) * 8 : 0;
    drawSheep(c, L.x - M3.cam, gY3(L.x) + 6 - lhop, 0.55, { step: lm ? L.step : 0, ph: 3 });
    if (!M3.lambBaa || now - M3.lambBaa > 14000) { if (walking && Math.random() < dt * 0.2) { M3.lambBaa = now; baa(true); } }
    // bé tím
    const ex = M3.wx - M3.cam, ey = gY3(M3.wx) + 4;
    drawEm(c, ex, ey + (walking ? -Math.abs(Math.sin(M3.step)) * 4 : 0), 1, { look: 0.5, step: walking ? M3.step : 0, wind: 0.15, lit: 0.4, armDir: -1 });
    const lanX = ex + 44, lanY = ey - 34 + Math.sin(now * 0.004) * 2;
    inkLine(c, [[ex + 30, ey - 40], [lanX, lanY - 24]], 2.2); drawLantern(c, lanX, lanY, 1, '255,196,110', 0.9);
    const lights = [{ x: lanX, y: lanY, r: 240, a: 0.95 }, { x: 800, y: -200, r: 760, a: 0.4 }, { x: shx + 74, y: gY3(STABLE) - 80, r: 220, a: 0.9 }];
    INNS.forEach((x) => lights.push({ x: x - M3.cam, y: gY3(x) - 140, r: 200, a: 0.7 }));
    darkness(c, 0.56, lights, '8,6,22');
    drawStar(c, 1080, 130, 0.5, now);
    vignette(c, 0.6); grain(c, 0.45);
  },
  down(p) { M3.hold = p; },
  move(p, b) { if (b) M3.hold = p; },
  up() { M3.hold = null; M3.tx = M3.wx; return false; },
  tap(p) {
    const i = M3.inn.indexOf(0);
    if (i >= 0 && Math.abs(p[0] - (INNS[i] - M3.cam)) < 90 && p[1] > gY3(INNS[i]) - 140 && Math.abs(M3.wx - (INNS[i] - 40)) < 120 && M3.innOpen !== i && !M3.knock) {
      M3.knock = true; hintsOff(); if (i < 2) keQua(i ? 'M3-03' : 'M3-02'); knockDoor(); M3.canWalk = false;
      setTimeout(() => { creak(); M3.innOpen = i; M3.innAt = performance.now(); }, 900);
      setTimeout(() => say('Chỗ này kín rồi.', i === 2 ? 1500 : 2200), i === 2 ? 1300 : 1700); if (i === 2) setTimeout(() => ke('M3-04', null, { ngay: 1 }), 3200);
      setTimeout(() => { M3.inn[i] = 1; M3.knock = false; M3.canWalk = true; hints([i < 2 ? 'đi tiếp, gõ cửa nhà sau' : 'đi tiếp xuống cuối dốc'], 3); }, 3600);
      return;
    }
    if (M3.said.stable && Math.abs(p[0] - (STABLE - M3.cam)) < 110 && !M3.inside) { M3.inside = true; hintsOff(); creak(); go('chuong', 1800); }
  },
};

// ---------- CẢNH: trong chuồng ----------
const CH = { t0: 0, straw: 0, strawDrag: null, cloth: 0, clothDrag: false, sheepIn: [0, 0, 0], sheepDrag: -1, warm: 0, step: 'rom', done: false, mus: null };
const MANGER = [800, 640], PILE = [1250, 700], GAP = [[260, 330], [260, 560]];
SC.chuong = {
  enter() {
    CH.t0 = performance.now(); if (A3.wind) ramp(A3.wind.g.gain, 0.02, 2);
    (async () => { await waitMs(1600); await keP('M3-06', { khi: { 1: () => { CH.ready = true; } } }); if (CH.step === 'rom' && !CH.strawDrag) hints(['kéo rơm từ đống bên phải vào máng cỏ', 'kéo thêm vài lần nữa'], 4); })();
  },
  draw(c, now, dt) {
    const t = (now - CH.t0) / 1000;
    // tường gỗ, nền đất, ánh đèn ấm
    const moi = co20('d3'); if (moi) { c.fillStyle = '#231a3c'; c.fillRect(-400, -400, W + 800, H + 800); lop9(c, 'e3chuong', 0, 0); } else {
    c.fillStyle = '#21182a'; c.fillRect(-400, -400, W + 800, H + 800);
    for (let q = 0; q < 22; q++) { const x = -60 + q * 80; paint(c, [[x, -100], [x + 76, -100], [x + 74, 720], [x + 2, 720]], q % 2 ? '#2e2232' : '#2a1e2e'); inkLine(c, [[x, -100], [x + 2, 720]], 2, '#140e1a', q); }
    inkLine(c, [[-100, 160], [1700, 150]], 10, '#3a2a26'); inkLine(c, [[-100, 160], [1700, 150]], 3, INK);
    paint(c, curve([[-100, 700], [600, 690], [1100, 700], [1700, 692], [1700, 1200], [-100, 1200]], true, 5), '#3a2c2a');
    for (let i = 0; i < 40; i++) inkLine(c, [[(i * 97) % 1600, 720 + (i % 5) * 30], [(i * 97) % 1600 + 16, 716 + (i % 5) * 30]], 1.6, '#8a6a40', i); // rơm vương trên nền
    }
    // khe hở gió lùa bên trái + tấm vải
    const gw = 1 - CH.cloth;
    if (moi) heDa20(c, now); else paint(c, [[GAP[0][0] - 20, GAP[0][1]], [GAP[0][0] + 20, GAP[0][1]], [GAP[1][0] + 20, GAP[1][1]], [GAP[1][0] - 20, GAP[1][1]]], `rgba(40,50,90,${0.9 * gw})`);
    if (gw > 0.05) for (let i = 0; i < 5; i++) { const ph = ((now * 0.6 + i * 200) % 900) / 900; c.globalAlpha = 0.5 * gw * Math.sin(ph * Math.PI); inkLine(c, curve([[GAP[0][0], 360 + i * 40], [GAP[0][0] + 200 * ph, 350 + i * 40 + Math.sin(ph * 6) * 10], [GAP[0][0] + 420 * ph, 360 + i * 44]], false, 6), 2.4, '#c8c4ec', i); c.globalAlpha = 1; }
    const cx = lerp(560, GAP[0][0], ease(CH.cloth));
    if (moi) { c.save(); c.translate(cx, 0); c.transform(1, 0, 0.012 * Math.sin(now * 0.0022) * (1 + gw), 1, -3.6 * Math.sin(now * 0.0022) * (1 + gw), 0); lop9(c, 'e3vai', 0, 0); c.restore(); } else {
    const cl = blob(c, curve([[cx - 40, 300], [cx + 40, 296], [cx + 44 + Math.sin(now * 0.003) * 4, 470], [cx + 36, 590], [cx - 36, 592], [cx - 44, 460]], true, 5), '#7a4a5a', 3, INK, 3, 5);
    within(c, cl, () => { for (let i = 0; i < 4; i++) inkLine(c, [[cx - 40, 340 + i * 70], [cx + 40, 336 + i * 70]], 3, '#a8606a', i); });
    inkLine(c, [[cx - 40, 300], [cx + 40, 296]], 4, '#2a1c14');
    }
    // máng cỏ + quầng sáng hiền (không vẽ người)
    const mx = MANGER[0], my = MANGER[1];
    if (moi) lop9(c, 'e3mang', mx, my); else {
    inkLine(c, [[mx - 110, my + 60], [mx - 86, my]], 7, P3.wood); inkLine(c, [[mx + 110, my + 60], [mx + 86, my]], 7, P3.wood);
    inkLine(c, [[mx - 110, my + 60], [mx - 86, my]], 2.4, INK); inkLine(c, [[mx + 110, my + 60], [mx + 86, my]], 2.4, INK);
    const mg = blob(c, [[mx - 120, my - 40], [mx + 120, my - 42], [mx + 96, my + 10], [mx - 96, my + 12]], P3.wood, 3.4, INK, 2, 2);
    within(c, mg, () => { paint(c, [[mx - 130, my - 10], [mx + 130, my - 12], [mx + 130, my + 30], [mx - 130, my + 30]], P3.woodSh); for (let q = 0; q < 4; q++) inkLine(c, [[mx - 120, my - 30 + q * 12], [mx + 120, my - 32 + q * 12]], 1.4, '#2e1c16', q); });
    }
    const sl = 0.3 + CH.straw * 0.7; // lớp rơm dày dần
    if (moi) { c.save(); c.translate(mx, my - 40); c.scale(0.86 + CH.straw * 0.14, 0.4 + CH.straw * 1.1); lop9(c, 'e3rom', 0, 0); c.restore(); if (CH.warm > 0 || CH.straw >= 1) { const w9 = 0.94 + 0.06 * Math.sin(now * 0.0016); mem20(c, mx, my - 66, (150 + CH.warm * 420) * w9, '255,206,140', 0.34 + CH.warm * 0.3); mem20(c, mx, my - 58, 70 + CH.warm * 40, '255,240,200', 0.4 + CH.warm * 0.25, 0.5); } } else
    for (let i = 0; i < 26 + CH.straw * 40; i++) { const x = mx - 110 + ((i * 37) % 220), y = my - 40 - ((i * 13) % 10) * sl * 2.2; inkLine(c, [[x, y], [x + 14 - (i % 5) * 6, y - 8 - (i % 4) * 4 * sl]], 2, i % 3 ? P3.straw : P3.strawSh, i); }
    if (!moi && (CH.warm > 0 || CH.straw >= 1)) halo(c, mx, my - 60, 140 + CH.warm * 260, '255,214,160', 0.35 + CH.warm * 0.4);
    // đống rơm
    if (moi) lop9(c, 'e3dong', PILE[0], PILE[1] + 6); else for (let i = 0; i < 50; i++) { const x = PILE[0] - 80 + ((i * 29) % 160), y = PILE[1] - ((i * 7) % 50); inkLine(c, [[x, y], [x + 12 - (i % 4) * 6, y - 10]], 2.2, i % 3 ? P3.straw : P3.strawSh, i); }
    if (moi && CH.strawDrag) lop9(c, 'e3nam', CH.strawDrag[0], CH.strawDrag[1]); else if (CH.strawDrag) for (let i = 0; i < 12; i++) inkLine(c, [[CH.strawDrag[0] - 30 + ((i * 11) % 60), CH.strawDrag[1] - (i % 4) * 5], [CH.strawDrag[0] - 20 + ((i * 11) % 60), CH.strawDrag[1] - 12 - (i % 4) * 5]], 2, P3.straw, i);
    // đèn hồng treo ở cột
    drawLantern(c, 1060, 300, 1, '255,170,205', 0.85 + 0.15 * Math.sin(now * 0.02)); inkLine(c, [[1060, 160], [1060, 276]], 2);
    // cừu: ba con đứng ở cửa, kéo lại gần máng
    const spots = [[560, 700], [1030, 706], [930, 760]], start = [[1380, 690], [1460, 720], [1520, 700]];
    CH.sheepIn.forEach((k, i) => { const d = CH.sheepDrag === i && CH.sp ? CH.sp : null; const x = d ? d[0] : lerp(start[i][0], spots[i][0], ease(k)), y = d ? d[1] + 30 : lerp(start[i][1], spots[i][1], ease(k)); drawSheep(c, x, y, 0.9, { dir: x > mx ? -1 : 1, ph: i, graze: k >= 1 && Math.sin(now * 0.0008 + i) > 0.4 }); });
    // cừu con nằm cuộn cạnh bé
    drawSheep(c, 1200, 770, 0.55, { dir: -1, ph: 5, graze: true });
    drawEm(c, 1140, 760, 1, { look: -0.6, lit: -0.5, closed: CH.done && Math.sin(now * 0.002) > 0 });
    // ánh sáng
    darkness(c, lerp(0.62, 0.34, CH.warm), [{ x: 1060, y: 330, r: 360, a: 0.95 }, { x: mx, y: my - 40, r: 200 + CH.warm * 400 + CH.straw * 80, a: 0.9 }], '10,6,20');
    vignette(c, 0.6); grain(c, 0.45);
    if (CH.done && t > CH.doneAt + 16 && !CH.left) { CH.left = 1; go('het3', 2600); }
  },
  down(p) {
    if (!CH.ready) return;
    if (CH.step === 'rom' && dist(p, PILE) < 140 * TAY) { CH.strawDrag = p; strawRustle(); }
    if (CH.step === 'vai' && dist(p, [560, 440]) < 140 * TAY) CH.clothDrag = true;
    if (CH.step === 'cuu') { const st = [[1380, 690], [1460, 720], [1520, 700]]; const i = st.findIndex((s, j) => CH.sheepIn[j] < 1 && dist(p, [s[0], s[1] - 40]) < 80); if (i >= 0) { CH.sheepDrag = i; CH.sp = p; baa(false); } }
  },
  move(p, b) {
    if (!b) return;
    if (CH.strawDrag) CH.strawDrag = p;
    if (CH.clothDrag) { CH.cloth = clamp((560 - p[0]) / (560 - GAP[0][0]), 0, 1); if (CH.cloth >= 0.98) this.clothDone(); }
    if (CH.sheepDrag >= 0) CH.sp = p;
  },
  up(p) {
    if (CH.strawDrag) { const ok = p && dist(p, [MANGER[0], MANGER[1] - 30]) < 170; CH.strawDrag = null; if (ok) { strawRustle(); CH.straw = Math.min(1, CH.straw + 0.34); if (CH.straw >= 1) { CH.step = 'vai_wait'; hintsOff(); (async () => { await keP('M3-07', { ngay: 1, khi: { 3: () => { if (CH.step === 'vai_wait') CH.step = 'vai'; } } }); await waitMs(300); ke('M3-08'); if (CH.step === 'vai') hints(['kéo tấm vải sang trái che khe hở'], 3); })(); } } return true; }
    if (CH.clothDrag) { CH.clothDrag = false; if (CH.cloth < 0.98) { const c0 = CH.cloth; const t0 = performance.now(); const tk = () => { CH.cloth = c0 * (1 - Math.min(1, (performance.now() - t0) / 500)); if (CH.cloth > 0 && CH.step === 'vai') requestAnimationFrame(tk); }; tk(); } return true; }
    if (CH.sheepDrag >= 0) { const i = CH.sheepDrag; CH.sheepDrag = -1; if (p && dist(p, MANGER) < 380) { CH.sheepIn[i] = 1; baa(false); CH.warm = CH.sheepIn.reduce((a, b) => a + b, 0) / 3 * 0.6; if (CH.sheepIn.every((v) => v)) this.allIn(); } return true; }
    return false;
  },
  clothDone() {
    if (CH.step !== 'vai') return; CH.clothDrag = false; CH.cloth = 1; CH.step = 'cuu'; hintsOff(); creak(); keQua('M3-08', 1);
    hints(['dẫn từng chú cừu lại gần máng cỏ'], 4);
  },
  allIn() {
    CH.step = 'xong'; hintsOff();
    (async () => {
      await keP('M3-09', { ngay: 1, khi: { 1: () => { // “hơi thở của chúng làm cả gian chuồng ấm dần lên”: đúng lúc ấy ánh ấm mới lan ra
        const t0 = performance.now(); const tk = () => { CH.warm = 0.6 + 0.4 * Math.min(1, (performance.now() - t0) / 4000); if (CH.warm < 1) requestAnimationFrame(tk); }; tk();
        musicBox(ac.currentTime + 0.6);
      } } });
      await waitMs(1600); await keP('M3-10');
      CH.done = true; CH.doneAt = (performance.now() - CH.t0) / 1000;
    })();
  },
};

// ---------- trang cuối chương 3: hang đá ----------
SC.het3 = {
  enter() { this.t0 = performance.now(); this.r = []; hushAll(A3, 4); (async () => { await waitMs(1600); await keP('M3-11'); await waitMs(400); ke('M3-12'); })(); LUU.set('m3', Date.now()); },
  draw(c, now, dt) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const ln = (s, at, y, size, a = 0.85, font = HAND) => text(c, s, SX - PW / 2, y, size, a * smooth(at, at + 1.2, t), 'center', '58,40,34', font);
    ln('Máng cỏ', 0.4, PY0 + 110, 46, 0.9, SERIF);
    ln('Kinh Thánh kể: đêm ấy Bê-lem hết chỗ trọ,', 1.6, PY0 + 190, 26);
    ln('một em bé ra đời trong chuồng gia súc,', 1.9, PY0 + 226, 26);
    ln('được đặt nằm trong máng cỏ.', 2.2, PY0 + 262, 26);
    ln('Năm 1223, thầy tu Phanxicô ở nước Ý', 3.6, PY0 + 330, 26);
    ln('dựng lại cảnh ấy bằng rơm và gỗ:', 3.9, PY0 + 366, 26);
    ln('hang đá Giáng sinh đầu tiên.', 4.2, PY0 + 402, 26);
    // trang phải: hang đá phác mực, màu nước
    const k = smooth(1, 4.5, t), hx = SX + PW / 2, hy = PY1 - 170;
    if (!tranh20(c, 'het3', t, now)) {
    c.globalAlpha = k;
    blob(c, curve([[hx - 190, hy + 60], [hx - 170, hy - 90], [hx - 60, hy - 170], [hx + 60, hy - 176], [hx + 170, hy - 96], [hx + 194, hy + 60]], true, 6), '#b8a48a', 2.6, PAPER_INK, 1, 5);
    blob(c, curve([[hx - 110, hy + 60], [hx - 100, hy - 50], [hx, hy - 100], [hx + 100, hy - 50], [hx + 110, hy + 60]], true, 6), '#6a5a4c', 2.4, PAPER_INK, 2, 5);
    blob(c, [[hx - 50, hy + 40], [hx + 50, hy + 40], [hx + 40, hy + 62], [hx - 40, hy + 62]], '#9a6a44', 2.2, PAPER_INK, 3, 1);
    for (let i = 0; i < 14; i++) inkLine(c, [[hx - 44 + i * 7, hy + 40], [hx - 40 + i * 7, hy + 30 - (i % 3) * 3]], 1.6, '#c89a4a', i);
    halo(c, hx, hy + 30, 70, '255,214,160', 0.5);
    drawStar(c, hx, hy - 220, 0.35, now);
    c.globalAlpha = 1;
    }
    // cừu con chạy ra mép giấy ngó theo
    const lk = smooth(6, 8, t), lx = lerp(SX + PW + 80, SX + PW - 40, ease(lk));
    if (lk > 0) { c.save(); c.beginPath(); c.rect(SX, PY0 - 40, PW + 60, PY1 - PY0 + 80); c.clip(); drawSheep(c, lx, PY1 - 30 + Math.abs(Math.sin(now * 0.008)) * (lk < 1 ? -6 : 0), 0.6, { dir: -1, ph: 4 }); c.restore(); }
    darkness(c, 0.5, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX, y: 430, r: 820, a: 0.9 }], '6,4,12');
    if (t > 18) {
      const a = smooth(18, 19.2, t), yb = Math.min(H, keView().bot) - 30;
      c.fillStyle = `rgba(6,4,12,${0.6 * a})`; c.fillRect(-400, yb - 60, W + 800, 400);
      c.save(); c.globalAlpha = a; text(c, 'lật trang', 690, yb - 6, 28, 0.85, 'center', '255,214,170'); text(c, 'về nhà', 910, yb - 6, 26, 0.6); c.restore();
      this.r = [{ x: 600, y: yb - 50, w: 180, h: 80, f: () => go('trang4', 1800) }, { x: 830, y: yb - 50, w: 160, h: 80, f: () => location.assign('../../home/') }];
    }
    vignette(c, 0.6); grain(c, 0.4);
  },
  tap(p) { const r = (this.r || []).find((x) => inR(p, x)); if (r && (r.f.toString().indexOf('trang4') < 0 || SC.trang4)) r.f(); else if (r) say('Trang sau chưa viết xong…', 2400); },
};
