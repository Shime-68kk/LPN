'use strict';
// TRANG THỨ CHÍN · CHIẾC CHUÔNG (phần thêm sau khi đọc hết sách, Jingle Bells)
// Chỉ gắn thêm: hai ô cửa đã sáng (man9) có thêm chiếc chuông nhỏ trên bậu; chạm chuông thì sang cảnh 'chuong9'.
// Cảnh 1: lắc chuông → xe trượt lao tới, ông già Noel kẹt bụng ở ô cửa bên phải, chân đạp ngoài trời
// → giữ và kéo cho ông bật ra → "HÔ HÔ HÔ" → ông kể chuyện bốn đêm nhịn cười, tuần lộc bỏ đi ăn rơm → còn tiếp.
// Lời thoại: ghép từ góp ý của Gemini, Claude cắt ngắn; chờ anh Quang duyệt.

const J = { phase: 'yen', t0: 0, bell: 0, lac: 0, lacT: 0, lao: 0, ket: 0, keo: 0, press: null, bat: 0, ho: [], noi: null, noiT: 0, tuyet: 1, mu: 0, tl: 0, xong: 0, r: [], rung: 0 };
const DO_ONG = '#c8323c', DO_ONG_DAM = '#8e1f2c', LONG = '#f4efe6', LONG_BONG = '#cfc6ba';
const CHUONG9 = { x: 800, y: 566 };

// ---------- âm thanh ----------
function lucLac(k = 1) { // chuông xe trượt: vài quả lục lạc nhỏ va nhau
  if (!ac) return; const t = ac.currentTime;
  for (let i = 0; i < 4 + Math.round(k * 3); i++) {
    const d = t + i * R(0.018, 0.045), f = R(2400, 3600);
    tone(d, f, f * 0.995, R(0.02, 0.04) * k, R(0.18, 0.4), 'sine');
    tone(d, f * 2.76, f * 2.7, 0.008 * k, 0.12, 'sine');
    burst(d, 0.02, 'highpass', 6000, 0.7, 0.025 * k);
  }
}
function phanh() { if (!ac) return; const t = ac.currentTime, s = ac.createBufferSource(); s.buffer = noiseBuf; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 4; f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(900, t + 1.1); const e = ac.createGain(); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(0.16, t + 0.1); e.gain.exponentialRampToValueAtTime(0.0001, t + 1.3); s.connect(f).connect(e).connect(master); s.start(t); s.stop(t + 1.4); }
function bupTuyet(k = 1) { if (!ac) return; const t = ac.currentTime; burst(t, 0.35, 'lowpass', 220, 0.7, 0.3 * k); burst(t + 0.02, 0.25, 'bandpass', 1200, 0.6, 0.08 * k); }
// tiếng cười của ông: có am/jb/hohoho.mp3 thì phát (anh Quang tìm sau), chưa có thì chỉ hiện chữ
const HOHO = { buf: undefined };
function hoLoad() { if (HOHO.buf !== undefined || !ac) return; HOHO.buf = 'dang'; fetch('am/jb/hohoho.mp3').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => ac.decodeAudioData(b)).then((x) => { HOHO.buf = x; }).catch(() => { HOHO.buf = null; }); }
function hoPhat(to = 1, toc = 1) { const b = HOHO.buf; if (!b || b === 'dang') return; const s = ac.createBufferSource(); s.buffer = b; s.playbackRate.value = toc; const g = ac.createGain(); g.gain.value = to; s.connect(g).connect(master); s.start(); }
function hoHo(x, y, to = 1, kieu = 'to') { // chữ HÔ bật ra (to: rung cả trang; nho: thì thầm; tram: trầm ấm)
  const n = performance.now();
  [0, 1, 2].forEach((i) => J.ho.push({ x: x + (i - 1) * 120 * to, y: y - i * 14, t: n + i * 260, to, kieu }));
  hoPhat(kieu === 'nho' ? 0.35 : 1, kieu === 'tram' ? 0.9 : 1);
  if (kieu === 'to') J.rung = n;
}

// ---------- vẽ ông già Noel (cùng nét: thân tròn như hai bé, viền mực, mảng sáng tối phẳng) ----------
// o: look -1..1, mu (mũ tụt che mắt 0..1), cuoi (miệng cười to), tuyet (tuyết bám râu 0..1), ngoi (ngồi bệt)
function drawOng(c, x, y, s = 1, o = {}) {
  const now = performance.now() / 1000, look = o.look || 0, ngoi = o.ngoi ? 1 : 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.globalAlpha = 0.45; paint(c, curve(oval(0, 2, 70, 11, 12), true, 4), '#0b0818'); c.globalAlpha = 1;
  // ủng đen
  [[-28, 0], [28, 1]].forEach(([fx, i]) => blob(c, oval(fx + (ngoi ? fx * 0.5 : 0), -6, 22, 10, 10), '#241c26', 3, INK, i));
  const ry = 72 - ngoi * 8, rx = 66, cy = -ry - 6;
  const br = 1 + Math.sin(now * 1.5) * 0.012;
  const body = curve(oval(0, cy, rx, ry * br, 18, 0.012).map(([px, py]) => [px, py + (py > cy ? (py - cy) * 0.1 : 0)]), true, 6);
  rim(c, body, 8); paint(c, body, DO_ONG);
  within(c, body, () => {
    paint(c, curve([[-90, cy - 90], [-20, cy - 84], [-40, cy - 10], [-26, cy + 80], [-90, cy + 80]], true, 5), DO_ONG_DAM);
    paint(c, [[-90, cy + 30], [90, cy + 30], [90, cy + 46], [-90, cy + 46]], '#1d1620'); // thắt lưng
    blob(c, [[-14, cy + 26], [14, cy + 26], [14, cy + 50], [-14, cy + 50]], '#d9a84a', 2.2, INK, 3, 3); // khoá vàng
    paint(c, [[-8, cy + 33], [8, cy + 33], [8, cy + 43], [-8, cy + 43]], '#1d1620');
    paint(c, curve([[-90, cy + ry * 0.58], [-30, cy + ry * 0.5], [30, cy + ry * 0.5], [90, cy + ry * 0.58], [90, cy + ry * 0.8], [30, cy + ry * 0.72], [-30, cy + ry * 0.72], [-90, cy + ry * 0.8]], true, 5), LONG); // viền lông gấu áo
    paint(c, curve([[-90, cy + ry * 0.8], [-30, cy + ry * 0.72], [30, cy + ry * 0.72], [90, cy + ry * 0.8], [90, cy + ry + 30], [-90, cy + ry + 30]], true, 5), DO_ONG_DAM); // quần
    c.globalAlpha = 0.3; paint(c, curve(oval(20, cy - ry * 0.55, 16, 8, 8), true, 3), '#ffd8d0'); c.globalAlpha = 1;
  });
  inkLine(c, body, 4.6, INK, 1, false);
  // tay găng trắng
  const vay = o.vay ? Math.sin(now * 9) * 10 : 0;
  [-1, 1].forEach((d, i) => { blob(c, oval(d * (rx - 2), cy + 6 + (d > 0 ? -vay : 0), 13, 17, 10), DO_ONG, 3, INK, i + 2); blob(c, oval(d * (rx + 4), cy + 22 + (d > 0 ? -vay * 1.4 : 0), 11, 10, 9), LONG, 2.6, INK, i + 4); });
  // mặt + râu
  const fx = look * 12, fy = cy - 30;
  paint(c, curve(oval(fx, fy, 30, 24, 14), true, 4), '#f3c9a8');
  const rau = curve([[fx - 40, fy - 2], [fx - 30, fy + 26], [fx - 16, fy + 50], [fx, fy + 60], [fx + 16, fy + 50], [fx + 30, fy + 26], [fx + 40, fy - 2], [fx + 22, fy + 10], [fx, fy + 14], [fx - 22, fy + 10]], true, 6);
  paint(c, rau, LONG); within(c, rau, () => paint(c, curve([[fx - 50, fy + 30], [fx - 10, fy + 40], [fx - 4, fy + 70], [fx - 50, fy + 70]], true, 4), LONG_BONG));
  inkLine(c, rau, 3, INK, 7, false);
  if (o.tuyet) { c.globalAlpha = o.tuyet; [[-20, 30], [6, 44], [22, 22], [-6, 54], [14, 50]].forEach(([u, v], i) => paint(c, curve(oval(fx + u, fy + v, 7, 5, 8, 0.2, i), true, 3), '#ffffff')); c.globalAlpha = 1; }
  // ria + mũi
  [-1, 1].forEach((d) => blob(c, [[fx, fy + 8], [fx + d * 14, fy + 4], [fx + d * 26, fy + 10], [fx + d * 14, fy + 16]], LONG, 2.2, INK, d + 8, 4));
  blob(c, oval(fx, fy + 2, 8, 7, 9), '#e98a86', 2.2, INK, 9);
  const mu = o.mu || 0;
  if (mu < 0.6 && o.bieu && typeof bieuMat === 'function') bieuMat(c, fx, fy - 8, o, 'ong', false);
  else if (mu < 0.6) { // mắt hí cười
    if (o.cuoi) [-1, 1].forEach((d) => inkLine(c, curve([[fx + d * 13 - 6, fy - 6], [fx + d * 13, fy - 11], [fx + d * 13 + 6, fy - 6]], false, 5), 2.8));
    else [-1, 1].forEach((d) => { paint(c, curve(oval(fx + d * 13, fy - 8, 3.6, 4.6, 9), true, 3), '#1d1530'); c.fillStyle = '#fff'; c.beginPath(); c.arc(fx + d * 13 + 1.2, fy - 10, 1.2, 0, 6.283); c.fill(); });
    [-1, 1].forEach((d) => inkLine(c, [[fx + d * 7, fy - 19], [fx + d * 21, fy - 20]], 4, LONG_BONG)); // lông mày bạc
  }
  if (o.cuoi || o.bieu === 'ngac' || o.bieu === 'so') { const mo = o.cuoi ? 1 : o.bieu === 'ngac' ? 1.2 : 0.6; paint(c, curve(oval(fx, fy + 22, 9 * (o.cuoi ? 1 : 0.7), 7 * mo, 10), true, 3), '#6a2430'); }
  c.globalAlpha = 0.7; [-1, 1].forEach((d) => paint(c, curve(oval(fx + d * 22, fy + 4, 7, 4, 9), true, 3), '#ff8f9a')); c.globalAlpha = 1;
  // mũ đỏ: chóp gập, quả bông trắng; mũ tụt thì vành che mắt
  const hy = fy - 20 + mu * 16, sw = Math.sin(now * 2.2) * 4;
  const mau = curve([[fx - 34, hy], [fx - 20, hy - 40], [fx + 8, hy - 58], [fx + 40, hy - 46 + sw], [fx + 58, hy - 20 + sw], [fx + 26, hy - 30], [fx + 34, hy]], true, 6);
  paint(c, mau, DO_ONG); within(c, mau, () => paint(c, curve([[fx - 40, hy - 60], [fx - 6, hy - 60], [fx - 18, hy + 4], [fx - 40, hy + 4]], true, 4), DO_ONG_DAM));
  inkLine(c, mau, 3.4, INK, 3, false);
  blob(c, curve([[fx - 38, hy - 4], [fx, hy - 10], [fx + 38, hy - 4], [fx + 38, hy + 10], [fx, hy + 6], [fx - 38, hy + 10]], true, 5), LONG, 3, INK, 4, 4);
  blob(c, oval(fx + 60, hy - 16 + sw, 11, 11, 10), LONG, 2.6, INK, 5);
  c.restore();
}
// nửa dưới ông thò ra ngoài ô cửa: đầu và vai đã chui vào trong (cửa kính bật mở, lộ khoảng tối),
// gấu áo lông trắng ngang khung cửa, mông đỏ tì lên bậu, hai chân lủng lẳng dưới tường đạp loạn xạ
function drawOngKet(c, x, y, k, now) { // (x, y): điểm giữa mép dưới khung cửa; k: 0..1 đang bị kéo ra
  const t = now / 1000, da = (i) => Math.sin(t * 7 + i * 2.4) * 18 * (1 - k * 0.7);
  // khoảng cửa mở tối om, hai cánh kính bật vào trong
  const op = curve([[x - 120, y - 210], [x + 120, y - 212], [x + 124, y + 2], [x - 124, y + 2]], true, 3);
  paint(c, op, '#1a1018'); inkLine(c, op, 3, INK, 2, false);
  [[-1, 0], [1, 1]].forEach(([d, i]) => { const cv = [[x + d * 120, y - 210], [x + d * 160, y - 230], [x + d * 162, y - 6], [x + d * 124, y + 2]]; c.globalAlpha = 0.55; paint(c, cv, '#c8a6a0'); c.globalAlpha = 1; edges6(c, cv, 2.4); });
  c.save(); c.translate(x, y + k * 70); c.scale(1 + k * 0.1, 1 + k * 0.1);
  // hai chân + ủng (vẽ trước, nằm dưới thân)
  [[-34, 0], [34, 1]].forEach(([fx, i]) => {
    const kx = fx * 1.2 + da(i) * 0.5, ky = 150 + da(i) * 0.6;
    blob(c, [[fx - 20, 30], [fx + 20, 30], [kx + 16, ky - 20], [kx - 16, ky - 20]], DO_ONG, 3, INK, i, 4);
    blob(c, curve([[kx - 18, ky - 26], [kx + 18, ky - 26], [kx + 20, ky - 14], [kx - 20, ky - 14]], true, 3), LONG, 2.4, INK, i + 6, 3); // cổ ủng lông
    blob(c, oval(kx + (fx > 0 ? 10 : -10), ky, 26, 13, 10), '#241c26', 3, INK, i + 2);
  });
  // gấu áo + mông: phần trên khuất trong khoảng tối của cửa
  const ao = curve([[-96, -120], [96, -120], [100, -20], [-100, -20]], true, 4);
  paint(c, ao, DO_ONG); within(c, ao, () => { paint(c, [[-110, -130], [-30, -130], [-40, 0], [-110, 0]], DO_ONG_DAM); paint(c, [[-110, -130], [110, -130], [110, -90], [-110, -90]], 'rgba(20,10,16,.55)'); });
  inkLine(c, ao, 4, INK, 5, false);
  const mong = curve([[-92, -34], [-96, 10], [-70, 44], [0, 56], [70, 44], [96, 10], [92, -34]], true, 6);
  rim(c, mong, 7); paint(c, mong, DO_ONG); within(c, mong, () => paint(c, curve([[-110, -40], [-20, -40], [-40, 70], [-110, 70]], true, 4), DO_ONG_DAM));
  inkLine(c, mong, 4.4, INK, 3, false);
  blob(c, curve([[-102, -46], [0, -54], [102, -46], [104, -24], [0, -30], [-104, -24]], true, 5), LONG, 3, INK, 4, 4); // gấu áo lông trắng
  c.restore();
}
// xe trượt đỏ: thân cong, càng trượt cuộn xoắn, bao quà
function drawXe9(c, x, y, s = 1, rot = 0, bao = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  inkLine(c, curve([[-130, 6], [100, 6], [140, -6], [150, -30], [134, -40], [126, -26]], false, 6), 6, '#c9a062');
  inkLine(c, curve([[-130, 6], [100, 6], [140, -6], [150, -30], [134, -40], [126, -26]], false, 6), 2, INK);
  [[-80, 6], [60, 6]].forEach(([u], i) => inkLine(c, [[u, -14], [u, 6]], 4, '#9a7646', i));
  if (bao) { const b = curve([[-120, -60], [-100, -100], [-60, -112], [-30, -96], [-34, -60]], true, 5); paint(c, b, '#7a5a3a'); within(c, b, () => paint(c, curve([[-130, -120], [-80, -120], [-96, -50], [-130, -50]], true, 4), '#5c4129')); inkLine(c, b, 3, INK, 2, false); }
  const than = curve([[-130, -16], [-136, -66], [-110, -74], [-90, -40], [60, -40], [96, -58], [112, -40], [96, -14]], true, 6);
  rim(c, than, 6); paint(c, than, '#b8283a'); within(c, than, () => paint(c, [[-140, -30], [120, -30], [120, -10], [-140, -10]], '#8e1f2c'));
  inkLine(c, than, 4, INK, 1, false);
  inkLine(c, curve([[-100, -30], [-40, -36], [20, -36], [70, -30]], false, 5), 2.4, '#e6c27a');
  c.restore();
}
// tuần lộc nhỏ: thân nâu, sừng nhánh, ngậm rơm
function drawTuanLoc(c, x, y, s = 1, dir = 1, now = 0, chay = 0) {
  const t = now / 1000, b = chay ? Math.abs(Math.sin(t * 10)) * 6 : 0;
  c.save(); c.translate(x, y - b); c.scale(s * dir, s);
  [[-26, 0], [-14, 1], [18, 2], [30, 3]].forEach(([u, i]) => { const sw = chay ? Math.sin(t * 10 + i * 1.6) * 12 : 0; inkLine(c, [[u, -30], [u + sw, -2]], 6, '#6b4a33', i); inkLine(c, [[u + sw - 3, -2], [u + sw + 4, -2]], 4, INK, i); });
  const than = curve(oval(0, -44, 44, 22, 14, 0.02), true, 5); rim(c, than, 6); paint(c, than, '#9a6a45'); within(c, than, () => paint(c, curve([[-60, -30], [60, -32], [60, -10], [-60, -10]], true, 4), '#7a5236')); inkLine(c, than, 3.6, INK, 2, false);
  const co = curve([[30, -54], [46, -86], [60, -92], [70, -80], [54, -50]], true, 5); paint(c, co, '#9a6a45'); inkLine(c, co, 3.4, INK, 3, false);
  inkLine(c, curve([[52, -94], [44, -116], [34, -126]], false, 5), 3.4, '#5a3c28'); inkLine(c, [[46, -112], [56, -122]], 3, '#5a3c28'); inkLine(c, curve([[62, -94], [70, -114], [82, -120]], false, 5), 3.4, '#5a3c28');
  blob(c, oval(74, -80, 6, 5, 8), '#c83a3a', 2, INK, 4);
  paint(c, curve(oval(58, -86, 2.6, 3, 8), true, 3), '#1d1530');
  [[-8, 4], [0, 10], [10, 6]].forEach(([u, v], i) => inkLine(c, [[72, -74], [86 + u, -66 + v]], 2, '#e6c26a', i)); // cọng rơm
  c.restore();
}

// ---------- chiếc chuông trên bậu (trong cảnh hai ô cửa đã sáng) ----------
function chuongNho(c, x, y, s, now, lac = 0) {
  const sw = Math.sin(now * 0.004) * 0.06 + lac * Math.sin(now * 0.04) * 0.35;
  c.save(); c.translate(x, y); c.rotate(sw); c.scale(s, s);
  sang(c, 0, -14, 46, '255,210,140', 0.35 + 0.1 * Math.sin(now * 0.003));
  inkLine(c, curve([[-4, -34], [0, -40], [4, -34]], false, 5), 2.4, '#8a6a3a');
  const cg = curve([[-6, -32], [6, -32], [12, -18], [16, -2], [-16, -2], [-12, -18]], true, 5);
  paint(c, cg, '#d9a84a'); within(c, cg, () => paint(c, curve([[-20, -40], [-4, -40], [-8, 0], [-20, 0]], true, 3), '#a8792e'));
  inkLine(c, cg, 2.6, INK, 1, false);
  inkLine(c, curve([[-14, -8], [0, -6], [14, -8]], false, 4), 1.4, '#f3d79a');
  blob(c, oval(0, 2, 4.4, 4, 8), '#8a6a3a', 2, INK, 2);
  // nơ đỏ buộc quai
  blob(c, [[0, -34], [-12, -42], [-14, -32]], '#c8323c', 1.8, INK, 3, 3); blob(c, [[0, -34], [12, -42], [14, -32]], '#c8323c', 1.8, INK, 4, 3);
  c.restore();
}
function chuong9Ve(c, now) { // gọi từ cảnh hai ô cửa khi đã đọc hết sách
  if (!J.hien) J.hien = now;
  const k = smooth(J.hien + 1500, J.hien + 2600, now), lan = 1 - k;
  const x = CHUONG9.x + lan * 60, y = CHUONG9.y - 4 - Math.abs(Math.sin(k * 9)) * (1 - k) * 30;
  if (now - J.hien < 1500) return;
  if (!J.tingDau && k > 0.3) { J.tingDau = 1; lucLac(0.4); }
  const lac = J.lacT && now - J.lacT < 600 ? 1 - (now - J.lacT) / 600 : 0;
  if (!J.lacT || now - J.lacT > 7000) { if (Math.floor(now / 7000) !== J.tuLac) { J.tuLac = Math.floor(now / 7000); if (k >= 1) { J.lacT = now; lucLac(0.25); } } }
  chuongNho(c, x, y, 1, now, lac);
  if (k >= 1 && now - J.hien > 5000) text(c, 'chạm vào chiếc chuông nhỏ', CHUONG9.x, CHUONG9.y + 52, 22, 0.5 * smooth(J.hien + 5000, J.hien + 6500, now), 'center', '255,226,206');
}
function chuong9Cham(p) { if (!J.hien || performance.now() - J.hien < 2600) return false; if (dist(p, [CHUONG9.x, CHUONG9.y - 18]) > 60 * TAY) return false; lucLac(0.8); go('chuong9', 1600); return true; }

// ---------- bóng nói (tờ giấy nhỏ viết tay) ----------
function noi(s, ai, ms, xy) { J.noi = { s, ai, xy, ms: ms || 1600 + s.length * 55 }; J.noiT = performance.now(); }
function veNoi(c, now) {
  const n = J.noi; if (!n) return; const u = (now - J.noiT) / n.ms; if (u > 1) { J.noi = null; return; }
  const a = smooth(0, 0.08, u) * (1 - smooth(0.92, 1, u)); if (a <= 0) return;
  const pos = J.ongXY || [1180, 300], [sx, sy] = n.xy || (n.ai === 'em' ? [610, 470] : n.ai === 'anh' ? [1000, 450] : pos);
  c.save(); c.font = `30px ${HAND}`; const rows = keWrap(c, n.s, 440), w = Math.max(...rows.map((r) => c.measureText(r).width)) + 56, h = rows.length * 38 + 30;
  const bx = clamp(sx - w / 2, 40, W - w - 40), by = clamp(sy - h - 70, 130, 700);
  c.globalAlpha = a;
  const b = curve([[bx, by + 6], [bx + w * 0.5, by - 3], [bx + w, by + 4], [bx + w + 3, by + h * 0.5], [bx + w - 2, by + h], [bx + w * 0.5, by + h + 3], [bx + 2, by + h - 2], [bx - 3, by + h * 0.5]], true, 5);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fill(poly(b.map(([x, y]) => [x + 6, y + 8])));
  const tx = clamp(sx, bx + 30, bx + w - 30); paint(c, [[tx - 14, by + h - 4], [tx + 14, by + h - 4], [sx + (sx - tx) * 0.1, by + h + 30]], PAPER);
  paint(c, b, PAPER); inkLine(c, b, 2.4, '#5a4434', 2, false);
  inkLine(c, [[tx - 14, by + h + 1], [sx, by + h + 30], [tx + 14, by + h + 1]], 2.2, '#5a4434', 3, false);
  rows.forEach((r, i) => text(c, r, bx + w / 2, by + 44 + i * 38, 30, 0.95, 'center', n.ai === 'ong' ? '140,30,44' : n.ai === 'giot' ? '30,70,60' : '58,40,34'));
  c.restore();
}
function veHo(c, now) {
  J.ho = J.ho.filter((h) => { const u = (now - h.t) / 1400; if (u < 0) return true; if (u > 1) return false;
    const pop = h.kieu === 'nho' ? 0.5 : h.kieu === 'tram' ? 0.85 : 1.2, sc = pop * h.to * (0.6 + 0.5 * smooth(0, 0.15, u)) * (1 + 0.08 * Math.sin(u * 30) * (1 - u));
    c.save(); c.translate(h.x, h.y - u * 60); c.rotate(Math.sin(h.t) * 0.12); c.scale(sc, sc);
    c.globalAlpha = 1 - smooth(0.7, 1, u);
    c.lineJoin = 'round'; c.font = `72px ${SERIF}`; c.textAlign = 'center'; c.lineWidth = 10; c.strokeStyle = h.kieu === 'tram' ? 'rgba(255,214,170,.9)' : '#fff6ea'; c.strokeText('HÔ', 0, 0);
    c.fillStyle = h.kieu === 'tram' ? '#c86a4a' : '#c8323c'; c.fillText('HÔ', 0, 0); c.restore(); return true; });
}

// ---------- CẢNH 1: chiếc chuông thứ chín ----------
Object.assign(KE_CHU, {
  'MJ-01': 'Câu chuyện bốn đêm lẽ ra đã khép lại êm đềm rồi… Nhưng khoan đã. Trên bậu cửa vừa lăn ra món thứ chín: một chiếc chuông nhỏ, cứ rung khe khẽ như có ai đứng ngoài kia nóng ruột lắm rồi.',
  'MJ-02': 'Cuốn sách cổ tích vốn im ắng, giờ lật tung từng trang. Chiếc xe trượt thì trống trơn, chẳng ai kéo… Đêm nay, tới lượt hai bé đi gom một đội kéo xe có một không hai.',
});
const LOI1 = [ // [ai, câu, ms nghỉ sau]
  ['ong', 'Đã quá đi mất! Xin lỗi hai đứa nhé!', 400],
  ['ong', 'Ta đứng ngoài bìa sách nín thở suốt bốn đêm rồi… sợ ồn làm hỏng truyện cổ tích của hai đứa.', 600],
  ['ong', 'Nhịn cười bốn đêm, mệt muốn xỉu!', 900],
  ['@tuyet', '', 0],
  ['ong', 'Cảm ơn bé nơ hồng! Cảm ơn luôn anh bạn gác đèn nhé!', 500],
  ['ong', 'Nói nhỏ hai đứa nghe: hồi xưa ở thị trấn ven biển, ta toàn đi bộ thả cam êm ru.', 300],
  ['ong', 'Đổi sang lái xe trượt, thắng gấp cứ trượt hoài!', 900],
  ['@tuanloc', '', 0],
  ['ong', 'Ơ kìa! Khoan đã!', 200],
  ['ong', 'Tám chú tuần lộc của ta thấy rơm thơm ở trang hang đá… bỏ xe đi ăn sạch rồi!', 500],
  ['ong', 'Mà ta còn đúng một chuyến quà cuối cho hai đứa đêm nay!', 900],
];
SC.chuong9 = {
  enter() {
    if (!BG9) bakeM9(); frost9();
    Object.assign(J, { phase: 'yen', t0: performance.now(), bell: 0, lac: 0, lacT: 0, lao: 0, ket: 0, keo: 0, press: null, bat: 0, ho: [], noi: null, tuyet: 1, mu: 1, tl: 0, xong: 0, r: [], rung: 0, ongXY: null, ongNgoi: null, emX: 610, anhX: 1000 });
    Object.assign(M9, { lit: [performance.now() - 5000, performance.now() - 5000], ghe: [0, 0], chia: 0, reveal: 0, flare: 0, anh: performance.now() - 5000, vig: -1, dong: 0, spark: [], msg: '' });
    hoLoad(); keLoad(['MJ-01', 'MJ-02']);
    if (!A9.wind) { A9.wind = loopNoise(0.0001, 'bandpass', 420, 0.7, 1); ramp(A9.wind.g.gain, 0.018, 5); }
    (async () => { await waitMs(1400); await keP('MJ-01'); if (J.phase === 'yen') hints(['lắc chiếc chuông: chạm vài cái', 'chạm liền mấy cái vào chiếc chuông giữa bậu cửa'], 3); })();
  },
  leave() { hintsOff(); },
  draw(c, now, dt) {
    const t = (now - J.t0) / 1000;
    if (A9.wind) A9.wind.g.gain.setTargetAtTime(0.014 * breath(now), ac.currentTime, 0.8);
    const rung = J.rung ? Math.max(0, 1 - (now - J.rung) / 700) : 0;
    c.save(); if (rung) c.translate(Math.sin(now * 0.09) * 9 * rung, Math.cos(now * 0.11) * 6 * rung);
    c.drawImage(BG9.nen, 0, 0);
    drawWin9(c, 0, now); drawWin9(c, 1, now);
    glow(c, 800, P9.sill - 40, 300, P9.warm, 0.28);
    paint(c, curve([[700, P9.sill - 6], [760, P9.sill - 10], [840, P9.sill - 8], [900, P9.sill - 6], [900, P9.sill + 4], [700, P9.sill + 4]], true, 5), 'rgba(226,232,246,1)');
    MANH9.forEach((m) => drawManh(c, m, now));
    // ông kẹt ở ô cửa phải
    const ket = J.phase === 'ket' || J.phase === 'keo';
    if (ket) { const r = WIN9[1]; drawOngKet(c, r.x + r.w / 2, P9.sill - 6, J.keo, now); J.ongXY = [r.x + r.w / 2, r.y + 200]; }
    // xe trượt lao từ trên trời xuống, đâm vào đống tuyết trước tường
    if (J.lao) { const u = clamp((now - J.lao) / 900, 0, 1), e = ease(u);
      const xx = lerp(-300, 330, e), yy = lerp(-200, 760, e) - Math.sin(e * Math.PI) * 120, rot = lerp(-0.5, 0.18, e);
      drawXe9(c, xx, yy, 1, rot, 1);
      if (u >= 1 && !J.dap) { J.dap = 1; bupTuyet(1.2); J.rung = now; J.bui = now; } }
    if (J.bui) { const u = (now - J.bui) / 1600; if (u < 1) for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI, r = 40 + u * (120 + (i % 5) * 30); c.globalAlpha = (1 - u) * 0.8; paint(c, curve(oval(330 + Math.cos(a) * r * 1.6, 760 - Math.sin(a) * r * 0.7 + u * u * 60, 8 + (i % 3) * 4, 6 + (i % 2) * 3, 7), true, 3), '#eef2ff'); } c.globalAlpha = 1; }
    // hai bé
    const emX = J.emX, anhX = J.anhX;
    if (J.phase === 'keo' || J.phase === 'ket') {
      const lean = J.keo; J.emX = lerp(J.emX, 1030, 0.06); J.anhX = lerp(J.anhX, 1330, 0.06);
      drawEm(c, emX, P9.sill - 4, 0.8, { look: 0.6, lit: 0.4, step: J.phase === 'ket' ? now / 140 : 0, kneel: lean * 0.4 });
      anhDen(c, anhX, P9.sill - 4, 0.78, -1, { look: -0.6 });
    } else {
      if (J.bat) { J.emX = lerp(J.emX, 610, 0.04); J.anhX = lerp(J.anhX, 1000, 0.04); }
      drawEm(c, emX, P9.sill - 4, 0.8, { look: J.ongNgoi ? 0.5 : 0.4, lit: 0.4 });
      anhDen(c, anhX, P9.sill - 4, 0.78, -1, { look: J.ongNgoi ? -0.4 : -0.6 });
    }
    // chiếc chuông (trước khi ông tới)
    if (!J.lao) chuongNho(c, CHUONG9.x, CHUONG9.y - 4, 1, now, J.lacT ? Math.max(0, 1 - (now - J.lacT) / 600) : 0);
    // ông đã bật ra: ngồi bệt trong tuyết trước bậu cửa
    if (J.ongNgoi) { const u = clamp((now - J.ongNgoi) / 900, 0, 1), e = ease(u);
      const ox = lerp(1180, 820, e), oy = lerp(520, 720, e) - Math.sin(u * Math.PI) * 160;
      J.mu = J.muT ? 1 - smooth(J.muT, J.muT + 700, now) : 1;
      drawOng(c, ox, oy, 1.05, { ngoi: 1, mu: J.mu, cuoi: J.cuoi && now < J.cuoi, tuyet: J.tuyet, look: Math.sin(now * 0.0007) * 0.3, vay: J.vay && now < J.vay });
      J.ongXY = [ox + 40, oy - 150];
      if (u >= 1 && !J.dap2) { J.dap2 = 1; bupTuyet(1); } }
    // tuần lộc ngậm rơm chạy vụt qua
    if (J.tl) { const u = (now - J.tl) / 2600; if (u < 1) { const xx = lerp(-160, W + 160, u); drawTuanLoc(c, xx, 760, 0.9, 1, now, 1); if (u > 0.2 && u < 0.24 && !J.tlPh) { J.tlPh = 1; burst(ac.currentTime, 0.4, 'bandpass', 1400, 1, 0.05); } } }
    // tuyết rơi
    for (let q = 0; q < 70; q++) { const sx = ((q * 137 + now * 0.01 * (1 + (q % 3) * 0.3)) % (W + 100)) - 50, sy = ((q * 211 + now * 0.028 * (1 + (q % 4) * 0.2)) % (H + 40)) - 20; c.globalAlpha = 0.3 + (q % 3) * 0.15; paint(c, curve(oval(sx, sy, 1.6 + (q % 3), 1.6 + (q % 3), 6), true, 2), '#eef2ff'); } c.globalAlpha = 1;
    darkness(c, 0.45, [{ x: 420, y: 330, r: 520, a: 0.8 }, { x: 1180, y: 330, r: 520, a: 0.8 }, { x: 800, y: P9.sill, r: 420, a: 0.7 }, { x: 800, y: 700, r: 360, a: J.ongNgoi ? 0.6 : 0.2 }], '6,6,18');
    c.restore();
    veHo(c, now); veNoi(c, now);
    // cuối cảnh: còn tiếp
    if (J.xong) { const a = smooth(J.xong, J.xong + 1500, now); c.fillStyle = `rgba(6,4,12,${0.55 * a})`; c.fillRect(-400, -400, W + 800, H + 800);
      text(c, 'Còn tiếp…', 800, 380, 54, 0.92 * a, 'center', '255,226,206', SERIF);
      text(c, 'phố phép lạ, đội kéo xe, và một chuyến bay rất xa', 800, 440, 26, 0.7 * a, 'center', '255,200,215');
      const yb = Math.min(H, keView().bot) - 40; text(c, 'chơi lại cảnh này', 660, yb, 26, 0.75 * a, 'center', '255,214,170'); text(c, 'về hai ô cửa', 940, yb, 26, 0.7 * a);
      J.r = a > 0.8 ? [{ x: 540, y: yb - 40, w: 240, h: 70, f: () => { V.cur = null; go('chuong9', 800); } }, { x: 830, y: yb - 40, w: 220, h: 70, f: () => go('cho2338', 1400) }] : []; }
    vignette(c, 0.6); grain(c, 0.4);
  },
  down(p) { J.press = p; J.keo0 = J.keo; },
  move(p, b) {
    if (!b || !J.press || J.phase !== 'ket' && J.phase !== 'keo') return;
    const d = Math.max(0, (p[1] - J.press[1]) * 0.9 + Math.abs(p[0] - J.press[0]) * 0.3);
    if (J.phase === 'ket') { J.phase = 'keo'; hintsOff(); }
    J.keo = clamp(d / 160, 0, 1);
    if (Math.random() < 0.08) burst(ac.currentTime, 0.06, 'bandpass', R(500, 900), 2, 0.03 * J.keo);
    if (J.keo >= 1) batRa();
  },
  up(p, moved) {
    const was = J.press; J.press = null;
    if (J.phase === 'keo' && J.keo < 1) { J.phase = 'ket'; J.keo = 0; noi(['Ối ối! Kéo mạnh lên nào!', 'Gần được rồi! Thêm chút nữa!', 'Hứm… khụ… cứu ta với!'][J.truot = ((J.truot || 0) + 1) % 3], 'ong', 1800); return true; }
    if (!p || !was || moved) return true;
    const r = J.r.find((x) => inR(p, x)); if (r) { r.f(); return true; }
    if (J.phase === 'yen' && dist(p, [CHUONG9.x, CHUONG9.y - 18]) < 80 * TAY) { J.lac++; J.lacT = performance.now(); lucLac(0.6 + J.lac * 0.15); if (J.lac >= 3) xeToi(); return true; }
    if (J.phase === 'ket' && dist(p, [1180, 600]) < 160) { noi('Đừng chạm thế, nhột lắm! Kéo chân ta ra cơ!', 'ong', 1800); return true; }
    if (J.ongNgoi && J.ongXY && dist(p, [J.ongXY[0] - 40, J.ongXY[1] + 80]) < 130) {
      if (J.choTuyet) { J.choTuyet = 0; J.tuyet = 0; J.muT = performance.now(); burst(ac.currentTime, 0.2, 'highpass', 3000, 0.6, 0.05); noi('Khà khà, mát cả râu!', 'ong', 1400); J.cuoi = performance.now() + 1500; return true; }
      if (J.phase === 'noi') { J.cuoi = performance.now() + 1200; hoHo(J.ongXY[0], J.ongXY[1] - 40, 0.55, 'nho'); }
    }
    return true;
  },
};
async function xeToi() {
  J.phase = 'lao'; hintsOff(); lucLac(1.4);
  await waitMs(700); phanh(); await waitMs(500);
  J.lao = performance.now(); whoosh(1); await waitMs(950);
  // ông văng vào ô cửa bên phải, kẹt cứng
  const t = ac.currentTime; burst(t, 0.4, 'lowpass', 300, 0.7, 0.3); burst(t + 0.05, 0.3, 'bandpass', 2400, 1.4, 0.06);
  J.phase = 'ket'; J.rung = performance.now(); await waitMs(900);
  noi('Hứm… khụ… hố!', 'ong', 1700); await waitMs(1900);
  noi('Ái chà chà, kẹt rồi! Hai bé sâu ơi, kéo ta ra với!', 'ong', 2600); await waitMs(1600);
  hints(['giữ tay lên ông rồi kéo xuống', 'đặt ngón tay lên người ông, giữ, kéo mạnh xuống dưới'], 4);
}
async function batRa() {
  J.phase = 'bat'; J.bat = 1; J.keo = 0; hintsOff();
  const t = ac.currentTime; tone(t, 320, 90, 0.25, 0.25, 'sine'); burst(t, 0.1, 'bandpass', 700, 1.5, 0.2); // bộp
  J.ongNgoi = performance.now(); await waitMs(1000);
  J.cuoi = performance.now() + 3000; J.mu = 1;
  hoHo(800, 300, 1.25, 'to'); await waitMs(2200);
  J.phase = 'noi';
  for (const [ai, s, nghi] of LOI1) {
    if (ai === '@tuyet') { J.choTuyet = 1; hints(['chạm phủi tuyết trên râu ông'], 2); await new Promise((ok) => { const f = () => (!J.choTuyet ? ok() : setTimeout(f, 150)); f(); }); hintsOff(); await waitMs(1600); continue; }
    if (ai === '@tuanloc') { J.tl = performance.now(); await waitMs(1300); continue; }
    noi(s, ai); await waitMs(J.noi.ms + nghi);
  }
  hoHo(800, 330, 0.9, 'to'); J.cuoi = performance.now() + 2500; await waitMs(1800);
  await keP('MJ-02'); LUU.set('j1', Date.now()); await waitMs(800);
  if (SC.pho9) go('pho9', 2200); else J.xong = performance.now();
}
