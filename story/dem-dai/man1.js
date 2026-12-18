'use strict';
// MÙA ĐÔNG THỨ NHẤT · ĐÊM DÀI NHẤT (Yule, phương Bắc thời xưa) — bản nét vẽ mới (net.js)
// Nhịp: mở đầu tối → giữ đống lửa tàn qua ba cơn gió → rọi đèn tìm củi → khúc gỗ lớn kẹt (có người đã để sẵn,
// đèn hồng trên đồi) → lửa bùng + nhạc "Wind Take Me Home!", đuốc dưới làng lên lấy lửa → đêm trôi → mặt trời quay về.
// Chữ trong cảnh: nháp Claude viết, chờ anh Quang duyệt.

// ---------- bố cục ----------
const HEARTH = [800, 664];
const LOG0 = [430, 622], WEDGE = [486, 646];
const RIDGE = [318, 432]; // chỗ đèn hồng hiện trên đồi
const VILLAGE = [ // nhà dài dưới thung: [x, y, rộng, cao]
  [1040, 548, 150, 46], [1196, 560, 120, 40], [1320, 542, 170, 50], [1110, 590, 130, 42], [1262, 600, 150, 46], [1420, 584, 110, 38],
];
const ITEMS = [
  { id: 'vo', x: 1214, y: 716, label: 'vỏ bạch dương', grow: 0.22 },
  { id: 'canh', x: 300, y: 724, label: 'bó cành thông khô', grow: 0.2 },
];
// bảng màu đêm: tím than + một ánh lửa
const PAL = {
  sky: '#15122a', sky2: '#1b1733', far: '#221e3d', farSnow: '#3a355e', mid: '#2a2548', midSnow: '#4c467a',
  snow: '#3f3a66', snow2: '#353059', snowLit: '#6d5f8e', snowHot: '#a98aa0', pine: '#1d1b33', pineSnow: '#4d4880',
  stone: '#3a3452', stoneTop: '#5a5486', wood: '#4a2e2a', woodLit: '#7a4a34', house: '#1a1630', fire1: '#ff8a3d', fire2: '#ffc45c', fire3: '#fff1c2', fireInk: '#5a1d10',
};

const M1 = {
  phase: 'mo', t0: 0, life: 0.55, shields: 0, holding: false, holdAt: 0,
  gust: 0, gustNext: 0, gustPeak: 0, gustHit: false,
  em: { x: 640, tx: 640, y: 694, step: 0 }, lantern: null, aim: null,
  got: {}, logStuck: false, pinkAt: -1e9, wedgeOut: false, sled: 0, fireBig: 0,
  torches: [], windows: VILLAGE.map(() => 0), night: 0, dawn: 0, sparks: [], smoke: 0,
};
const flakes = makeSnow(240);
let BG = null; // các lớp vẽ sẵn

// ---------- cây thông: tầng cành lượn, tuyết đọng mép trên, viền mực ----------
function pineTree(c, x, y, h, near, sway = 0, tone = 0) {
  const tiers = near ? 6 : 4, w = h * 0.42, k = h / 300;
  const trunk = curve([[x - 8 * k - 2, y + 4], [x + 8 * k + 2, y + 4], [x + 5 * k + 1, y - h * 0.15], [x - 5 * k - 1, y - h * 0.15]], true, 2);
  paint(c, trunk, '#151226'); if (near) inkLine(c, trunk, 3, INK, x, false);
  for (let t = 0; t < tiers; t++) {
    const f = t / tiers, sk = sway * (t + 1) * 3, ty = y - h * 0.1 - f * h * 0.82, tw = w * (1 - f * 0.78), th = h * 0.3, X = x + sk;
    const pts = [[X - tw, ty], [X - tw * 0.55, ty - th * 0.35], [X - tw * 0.2, ty - th * 0.7], [X + sk * 0.4, ty - th], [X + tw * 0.2, ty - th * 0.7], [X + tw * 0.55, ty - th * 0.35], [X + tw, ty], [X + tw * 0.5, ty - th * 0.08], [X, ty + 4], [X - tw * 0.5, ty - th * 0.08]];
    const s = curve(pts, true, near ? 6 : 4);
    paint(c, s, tone ? '#191630' : PAL.pine);
    within(c, s, () => paint(c, curve([[X - tw * 1.1, ty - th * 0.05], [X - tw * 0.5, ty - th * 0.42], [X + sk * 0.4, ty - th * 1.05], [X + tw * 0.5, ty - th * 0.42], [X + tw * 1.1, ty - th * 0.05], [X + tw * 0.5, ty - th * 0.28], [X, ty - th * 0.62], [X - tw * 0.5, ty - th * 0.28]], true, 5), near ? PAL.pineSnow : '#3b3666'));
    inkLine(c, s, near ? 3.6 : 1.8, near ? INK : '#0f0c1c', t + x);
  }
}

// ---------- vẽ sẵn: trời, núi, rừng, làng, nền tuyết ----------
const GROUND = [[-60, 596], [160, 566], [330, 584], [470, 612], [620, 644], [760, 642], [900, 636], [1060, 632], [1180, 614], [1320, 620], [1440, 624], [1540, 612], [1660, 618]];
function bakeM1() {
  seed = 21;
  const sky = layer(), sx = sky[1];
  sx.fillStyle = PAL.sky; sx.fillRect(0, 0, W, H);
  paint(sx, curve([[0, 300], [400, 280], [800, 300], [1200, 276], [1600, 296]], false, 8).concat([[1600, 900], [0, 900]]), PAL.sky2);
  const stars = layer(2400, 2400), st = stars[1];
  for (let i = 0; i < 520; i++) {
    const x = rnd() * 2400, y = rnd() * 2400, s = rnd();
    if (s > 0.96) { st.fillStyle = '#efe9ff'; inkLine(st, [[x - 5, y], [x + 5, y]], 2.2, '#efe9ff', i); inkLine(st, [[x, y - 5], [x, y + 5]], 2.2, '#efe9ff', i + 1); }
    else { st.fillStyle = s > 0.7 ? '#cfc8f0' : '#7d77a8'; st.beginPath(); st.arc(x, y, 0.8 + s * 1.3, 0, 6.283); st.fill(); }
  }
  // núi xa: phẳng, không viền (lùi về sau), mũ tuyết
  const mt = layer(), m = mt[1];
  const far = [[-40, 470], [120, 380], [260, 420], [420, 318], [560, 392], [700, 344], [860, 430], [1010, 330], [1180, 400], [1330, 322], [1480, 390], [1640, 350]];
  paint(m, curve(far, false, 6).concat([[1640, 700], [-40, 700]]), PAL.far);
  for (const [x, y, w] of [[420, 318, 70], [1010, 330, 62], [1330, 322, 72], [700, 344, 46], [120, 380, 44]]) paint(m, curve([[x - w, y + 52], [x - w * 0.4, y + 30], [x, y + 2], [x + w * 0.5, y + 34], [x + w, y + 58], [x + w * 0.3, y + 46], [x - w * 0.2, y + 60]], true, 5), PAL.farSnow);
  // đồi giữa + sương thung
  const mid = [[-40, 540], [200, 506], [420, 530], [640, 500], [900, 520], [1150, 494], [1400, 516], [1640, 500]];
  const ms = curve(mid, false, 8); paint(m, ms.concat([[1640, 700], [-40, 700]]), PAL.mid); inkLine(m, ms, 2.6, '#0f0c1c', 2);
  m.globalAlpha = 0.28; paint(m, curve([[880, 600], [1100, 572], [1350, 580], [1600, 566], [1600, 620], [880, 630]], true, 6), '#5c5690'); m.globalAlpha = 1;
  // rừng thông xa hai bên
  for (let x = -20; x < 520; x += 26 + rnd() * 20) pineTree(m, x, 606 + rnd() * 16, 64 + rnd() * 46, false, 0, 1);
  for (let x = 1450; x < W + 40; x += 26 + rnd() * 20) pineTree(m, x, 616 + rnd() * 12, 56 + rnd() * 40, false, 0, 1);
  // làng: nhà dài vách gỗ, mái dốc phủ tuyết, cửa sổ tối (thắp sau), sừng gỗ trên nóc
  for (const [x, y, w, h] of VILLAGE) {
    const wall = curve([[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h * 0.62], [x - w / 2, y - h * 0.62]], true, 1);
    paint(m, wall, PAL.house); inkLine(m, wall, 2.2, '#0c0a16', x, false);
    for (let i = 1; i < 6; i++) inkLine(m, [[x - w / 2 + 3, y - (h * 0.55 * i) / 6], [x + w / 2 - 3, y - (h * 0.55 * i) / 6]], 1, '#0f0c1c', i);
    const roof = curve([[x - w / 2 - 8, y - h * 0.56], [x - w * 0.28, y - h * 0.92], [x, y - h * 1.22], [x + w * 0.28, y - h * 0.92], [x + w / 2 + 8, y - h * 0.56]], true, 4);
    paint(m, roof, '#352f58');
    within(m, roof, () => { paint(m, curve([[x - w / 2 - 20, y - h * 0.6], [x - w * 0.3, y - h * 0.98], [x, y - h * 1.3], [x + w * 0.3, y - h * 0.98], [x + w / 2 + 20, y - h * 0.6], [x + w * 0.3, y - h * 0.84], [x, y - h * 1.06], [x - w * 0.3, y - h * 0.84]], true, 4), '#bdb5e2'); for (let i = -2; i <= 2; i++) inkLine(m, [[x + i * w * 0.16, y - h * 0.6], [x + i * w * 0.1, y - h * 1.0]], 1, '#221d3e', i); });
    inkLine(m, roof, 2.4, '#0c0a16', x + 1, false);
    inkLine(m, [[x - 4, y - h * 1.22], [x - 14, y - h * 1.5]], 2.6, '#0c0a16'); inkLine(m, [[x + 4, y - h * 1.22], [x + 14, y - h * 1.5]], 2.6, '#0c0a16');
    for (const dx of [-w * 0.25, w * 0.15]) { m.fillStyle = '#0c0a16'; m.fillRect(x + dx, y - h * 0.4, 10, 12); }
  }
  // nền tuyết: gò cao bên trái (khúc gỗ), thung trũng bên phải
  const gd = layer(), d = gd[1];
  const gs = curve(GROUND, false, 10);
  paint(d, gs.concat([[1660, 960], [-60, 960]]), PAL.snow);
  within(d, gs.concat([[1660, 960], [-60, 960]]), () => {
    // các luống tuyết có mảng bóng phẳng
    for (const [x, y, rx] of [[200, 780, 200], [640, 846, 240], [1120, 806, 280], [1470, 760, 170]]) paint(d, curve(oval(x, y, rx, 26, 14, 0.06), true, 5), PAL.snow2);
  });
  inkLine(d, gs, 5, INK, 4);
  for (const [x, y, w] of [[140, 760, 90], [1330, 742, 110], [560, 826, 70], [1090, 852, 90], [260, 870, 60], [930, 760, 60]]) inkLine(d, curve([[x - w, y + 6], [x - w * 0.3, y - 6], [x + w * 0.4, y - 4], [x + w, y + 8]], false, 6), 2.6, '#26214a', x);
  // lối mòn từ làng lên: vết chân lõm
  for (let i = 0; i < 10; i++) { const k = i / 9, x = lerp(1130, 890, k) + Math.sin(k * 3) * 20, y = lerp(646, 678, k); paint(d, curve(oval(x + (i % 2) * 10 - 5, y, 7, 3.2, 8), true, 3), '#2c2750'); }
  // vết xe trượt kéo xuống từ đồi
  for (const o of [-9, 9]) inkLine(d, curve([[RIDGE[0] + o, RIDGE[1] + 120], [340 + o, 560], [380 + o, 590], [LOG0[0] - 20 + o, LOG0[1] + 10]], false, 8), 2, '#2a2550', o);
  // đá dựng quanh bếp lửa
  const menhir = (x, y, w, h, i) => {
    const s = blob(d, [[x - w / 2, y], [x - w / 2 - 3, y - h * 0.6], [x - w * 0.2, y - h], [x + w * 0.3, y - h * 1.02], [x + w / 2, y - h * 0.55], [x + w / 2, y]], PAL.stone, 3.4, INK, i, 6);
    within(d, s, () => { paint(d, curve([[x - w * 0.55, y - h * 0.8], [x - w * 0.2, y - h * 1.1], [x + w * 0.35, y - h * 1.06], [x + w * 0.1, y - h * 0.86]], true, 4), '#d6cff0'); paint(d, [[x, y - h * 1.2], [x + w, y - h * 1.2], [x + w, y + 4], [x, y + 4]], 'rgba(10,8,22,.35)'); });
  };
  [[640, 648, 34, 92], [968, 650, 36, 104], [712, 616, 26, 64], [890, 614, 28, 70]].forEach((v, i) => menhir(...v, i));
  // bạch dương bên phải: thân trắng, vết đen, cành trơ
  const bt = blob(d, [[1232, 718], [1256, 718], [1252, 640], [1262, 540], [1268, 470], [1258, 476], [1246, 540], [1236, 640]], '#aaa4c6', 3.4, INK, 3, 5);
  within(d, bt, () => { for (let y = 530; y < 712; y += 16 + (y % 9)) inkLine(d, [[1236 + (y % 4), y], [1246 + (y % 6), y + 1]], 3, '#2a2633', y); paint(d, [[1246, 500], [1270, 500], [1270, 720], [1246, 720]], 'rgba(60,50,90,.35)'); });
  [[[1250, 566], [1276, 540], [1304, 524]], [[1242, 604], [1218, 584], [1194, 570]], [[1258, 520], [1236, 492], [1220, 470]], [[1262, 500], [1290, 478], [1300, 452]], [[1254, 640], [1278, 624]]].forEach((b, i) => inkLine(d, curve(b, false, 5), 3.4 - i * 0.3, INK, i));
  BG = { sky: sky[0], stars: stars[0], mt: mt[0], gd: gd[0] };
}

// ---------- cực quang: dải phẳng mờ có sọc dọc, trôi chậm ----------
function aurora(c, now, k) {
  if (k <= 0.01) return;
  const t = now / 1000;
  c.save(); c.globalCompositeOperation = 'lighter';
  [[150, 0.13, '#3fd0b0', 0], [214, 0.08, '#7a6cff', 2], [110, 0.05, '#9be0ff', 4]].forEach(([y0, a, col, ph]) => {
    const top = [], bot = [];
    for (let i = 0; i <= 16; i++) {
      const x = -60 + i * 108, w = Math.sin(i * 0.55 + t * 0.15 + ph) * 40 + Math.sin(i * 1.3 + ph) * 18;
      top.push([x, y0 + w - 60 - 30 * Math.sin(i * 0.8 + ph + t * 0.1)]); bot.push([x, y0 + w + 26]);
    }
    c.globalAlpha = a * k; paint(c, curve(top, false, 6).concat(curve(bot, false, 6).reverse()), col);
    c.globalAlpha = a * k * 1.3; c.strokeStyle = col; c.lineWidth = 2;
    for (let i = 0; i < 44; i++) { const q = i / 44, x = -40 + q * 1680, j = Math.floor(q * 16), y = bot[j][1] - 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 40 - 34 * Math.abs(Math.sin(i * 2.7 + t * 0.4))); c.stroke(); }
  });
  c.restore();
}

// ---------- lửa: lưỡi lửa phẳng nhiều lớp, viền nâu đỏ, biến hình liên tục ----------
function tongue(x, y, w, h, t, k, lean) {
  const L = [], Rr = [], n = 9;
  for (let i = 0; i <= n; i++) {
    const f = i / n, wp = Math.pow(1 - f, 0.85) * (1 + 1.25 * f), sh = lean * h * f * f;
    L.push([x - w * wp + Math.sin(t * 3 + f * 4 + k) * w * 0.28 * f + sh, y - h * f]);
    Rr.push([x + w * wp + Math.sin(t * 3.4 + f * 4 + k + 1) * w * 0.28 * f + sh, y - h * f]);
  }
  const tip = [x + lean * h + Math.sin(t * 4 + k) * w * 0.2, y - h];
  return curve([[x, y + w * 0.3]].concat(L.slice(0, n), [tip], Rr.slice(0, n).reverse()), true, 3);
}
function fire(c, x, y, lv, big, now, wind) {
  const t = now / 1000, h0 = 24 + lv * 70 + big * 120 + NZ(t * 2.3) * (5 + lv * 8 + big * 14), w0 = 16 + lv * 26 + big * 46, lean = clamp(-wind * 0.5, -0.6, 0.6);
  // than hồng dưới chân
  for (let i = 0; i < 7; i++) { const ex = x + (i - 3) * (8 + lv * 4), ey = y + 2 + Math.cos(i * 3) * 3; paint(c, curve(oval(ex, ey, 7, 4, 8), true, 3), i % 2 ? '#ff6a2a' : '#c43c1c'); }
  halo(c, x, y - h0 * 0.4, 70 + lv * 90 + big * 120, '255,150,80', 0.35 + big * 0.15, 0.85);
  const subs = [[-0.62, 0.55, 1.7, 0.42], [0.66, 0.5, 2.6, 0.4], [-0.3, 0.86, 4.1, 0.5], [0.34, 0.78, 5.3, 0.48], [-0.9, 0.36, 6.2, 0.3], [0.92, 0.34, 7.4, 0.3]].slice(0, 2 + Math.round(lv * 2 + big * 2));
  const outer = tongue(x, y, w0, h0, t, 0, lean); paint(c, outer, PAL.fire1); inkLine(c, outer, 3.6 + big * 2, PAL.fireInk, t, false);
  for (const [dx, hk, k, wk] of subs) {
    const hh = h0 * hk * (0.85 + 0.25 * Math.max(0, NZ(t * 3 + k * 7)));
    const s = tongue(x + dx * w0, y, w0 * wk, hh, t * 1.2, k, lean); paint(c, s, PAL.fire1); inkLine(c, s, 2.8 + big, PAL.fireInk, k + t, false);
  }
  paint(c, tongue(x, y, w0 * 0.64, h0 * 0.72, t * 1.1, 3, lean), PAL.fire2);
  paint(c, tongue(x, y + 2, w0 * 0.32, h0 * 0.4, t * 1.3, 5, lean), PAL.fire3);
}
function spark(n, big) { for (let i = 0; i < n; i++) M1.sparks.push({ x: HEARTH[0] + R(-20, 20), y: HEARTH[1] - 10, vx: R(-30, 30), vy: -R(60, 160) * (1 + big), life: R(1, 2.4 + big * 2), age: 0, star: big > 0.5 && Math.random() < 0.35 }); }
function drawSparks(c, dt, wind) {
  M1.sparks = M1.sparks.filter((s) => (s.age += dt) < s.life);
  for (const s of M1.sparks) {
    s.vx += (-wind * 120 + Math.sin(s.age * 6) * 20) * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.star) s.vy *= 0.995;
    const k = 1 - s.age / s.life; c.globalAlpha = k; c.fillStyle = s.star ? '#fff4d8' : k > 0.5 ? PAL.fire3 : PAL.fire2;
    if (s.star) { inkLine(c, [[s.x - 4, s.y], [s.x + 4, s.y]], 1.8, '#fff4d8'); inkLine(c, [[s.x, s.y - 4], [s.x, s.y + 4]], 1.8, '#fff4d8'); }
    else { c.beginPath(); c.arc(s.x, s.y, 2.4 * (0.5 + k * 0.5), 0, 6.283); c.fill(); }
  }
  c.globalAlpha = 1;
}
// mảng tuyết sáng ấm quanh lửa (phẳng, theo bậc)
function snowLight(c, lv, big, flick) {
  const [x, y] = HEARTH, r = 140 + lv * 160 + big * 260 + flick * 6;
  const b = (rx, ry, ph) => curve(Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2, k = 1 + 0.07 * NZ(i * 0.9 + ph) - 0.2 * Math.max(0, -Math.sin(a)); return [x + Math.cos(a) * rx * k, y + 18 + Math.sin(a) * ry * k]; }), true, 6);
  c.save(); c.globalAlpha = 0.85; paint(c, b(r, r * 0.24, 1), PAL.snowLit); paint(c, b(r * 0.56, r * 0.14, 4), PAL.snowHot); c.restore();
}

// ---------- khúc gỗ Yule trên xe trượt ----------
function drawSled(c, x, y, rot) {
  c.save(); c.translate(x, y); c.rotate(rot);
  inkLine(c, curve([[-74, 18], [0, 20], [66, 18], [84, 6], [80, -4]], false, 6), 5.5, '#2a1c14', 1, false);
  [[-54, 6], [40, 6]].forEach(([px, py], i) => blob(c, [[px, py], [px + 10, py], [px + 10, py + 12], [px, py + 12]], '#5a3d26', 2.4, INK, i, 1));
  const L = blob(c, [[-68, -10], [-60, -26], [60, -28], [70, -12], [62, 6], [-60, 8]], PAL.wood, 4, INK, 2, 6);
  within(c, L, () => { paint(c, [[-80, -2], [80, -4], [80, 12], [-80, 12]], '#33201e'); for (let i = -50; i < 50; i += 16) inkLine(c, curve([[i, -20], [i + 6, -10], [i + 2, 2]], false, 4), 1.8, '#2a1814', i); });
  const end = blob(c, oval(64, -10, 9, 17, 12), '#b07a52', 2.8, INK, 4, 4);
  within(c, end, () => [4, 8, 12].forEach((r) => inkLine(c, curve(oval(64, -10, r * 0.5, r, 12), true, 3), 1.2, '#6a4429', r, false)));
  blob(c, [[-58, -24], [-30, -32], [20, -34], [50, -30], [58, -24], [-50, -20]], '#d9d2f2', 2.4, INK, 5, 5);
  // nhánh tầm gửi
  blob(c, [[-34, -30], [-20, -38], [-14, -34], [-26, -27]], '#2f5a3a', 2, INK, 6, 4);
  [[-22, -36], [-17, -33]].forEach(([px, py], i) => blob(c, oval(px, py, 3.4, 3.4, 8), '#c8304a', 1.6, INK, i, 3));
  c.restore();
}

// ---------- đồ cần tìm ----------
function drawItem(c, it, now) {
  if (it.id === 'vo') {
    c.save(); c.translate(it.x, it.y); c.rotate(-0.2);
    const s = blob(c, [[-20, 2], [-14, -8], [10, -9], [20, -2], [16, 6], [-12, 7]], '#ece4d4', 2.6, INK, 1, 5);
    within(c, s, () => { inkLine(c, [[-12, -2], [-4, -2]], 2, '#3a3040'); inkLine(c, [[2, 2], [12, 1]], 2, '#3a3040'); });
    inkLine(c, curve([[16, -4], [22, -10], [18, -14]], false, 4), 2.2); c.restore();
  } else {
    for (let k = 0; k < 6; k++) inkLine(c, [[it.x - 28, it.y - 2 + k * 2.4], [it.x + 28, it.y - 10 + k * 3]], 4.4, k % 2 ? '#5a3a24' : '#3e2818', k);
    for (let k = 0; k < 5; k++) blob(c, oval(it.x + 18 - k * 5, it.y - 12 + k, 7, 3, 8, 0, k), '#2f4a36', 1.6, INK, k, 3);
    inkLine(c, [[it.x - 3, it.y - 13], [it.x - 1, it.y + 4]], 3, '#b3303f');
  }
}

// ---------- âm thanh của màn ----------
const A1 = { wind: null, whistle: null, roar: null, crackT: 0 };
function soundStart() {
  A1.wind = loopNoise(0.0001, 'bandpass', 620, 0.6, 1); ramp(A1.wind.g.gain, 0.05, 5);
  A1.whistle = loopNoise(0.0001, 'bandpass', 950, 2.2, 1.4); ramp(A1.whistle.g.gain, 0.01, 6);
  A1.roar = loopNoise(0.0001, 'bandpass', 320, 0.7, 0.8); ramp(A1.roar.g.gain, 0.02, 3);
  loadMus('wind-take-me-home');
}
function soundTick(dt, wind, gust, lv, big) {
  if (!A1.wind) return;
  const t = ac.currentTime, quiet = (M1.mus ? 0.25 : 1) * (KE.on ? 0.6 : 1), br = breath(performance.now());
  A1.wind.g.gain.setTargetAtTime((0.03 + wind * 0.08 * br + gust * 0.32) * quiet, t, 0.3);
  A1.wind.f.frequency.setTargetAtTime(560 + br * 200 + gust * 900, t, 0.4);
  A1.whistle.g.gain.setTargetAtTime((0.004 + wind * 0.014 * br + gust * 0.06) * quiet, t, 0.3);
  // tiếng gió rít lên cùng tông Đô của bài nhạc (Đô–Sol)
  A1.whistle.f.frequency.setTargetAtTime((gust > 0.5 ? hz(84) : hz(79)) + Math.sin(t * 0.7) * 40, t, 0.4);
  A1.roar.g.gain.setTargetAtTime((0.015 + lv * 0.04 + big * 0.08) * (M1.mus ? 0.5 : 1), t, 0.4);
  A1.crackT -= dt;
  if (A1.crackT <= 0) { A1.crackT = R(0.05, 0.5) / (0.3 + lv + big * 2); burst(t, R(0.01, 0.04), 'highpass', R(1800, 4200), 0.7, R(0.04, 0.16) * (0.4 + lv + big)); if (Math.random() < 0.2) burst(t + 0.02, 0.08, 'bandpass', 600, 2, 0.05 * (lv + big)); }
}
// nhạc nền (mp3 trong am/): tải trước, phát khi cần, mờ vào/ra
const MUS = {};
function loadMus(n) { if (MUS[n] || !ac) return; MUS[n] = 'dang'; fetch('am/' + n + '.mp3').then((r) => r.arrayBuffer()).then((b) => ac.decodeAudioData(b)).then((buf) => { MUS[n] = buf; }).catch(() => { MUS[n] = null; }); }
function playMus(n, gain = 0.6, fade = 2, off = 0) {
  const buf = MUS[n]; if (!buf || buf === 'dang') return null;
  const s = ac.createBufferSource(); s.buffer = buf; const g = ac.createGain(), t = ac.currentTime;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + fade); s.connect(g).connect(musBus()); s.start(0, off); return { s, g };
}
function stopMus(m, fade = 3) { if (!m) return; const t = ac.currentTime; m.g.gain.cancelScheduledValues(t); m.g.gain.setValueAtTime(m.g.gain.value, t); m.g.gain.linearRampToValueAtTime(0.0001, t + fade); m.s.stop(t + fade + 0.1); }
const crunch = () => { const t = ac.currentTime; burst(t, 0.09, 'bandpass', R(1400, 2200), 0.9, 0.22); burst(t + 0.03, 0.06, 'lowpass', 500, 1, 0.12); };
const knock = () => { const t = ac.currentTime; tone(t, 190, 120, 0.22, 0.12); burst(t, 0.05, 'bandpass', 900, 2, 0.2); };
function whoosh(big) { const t = ac.currentTime, s = ac.createBufferSource(); s.buffer = noiseBuf; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1; f.frequency.setValueAtTime(200, t); f.frequency.exponentialRampToValueAtTime(1600 + big * 1000, t + 0.6); const e = ac.createGain(); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(0.25 + big * 0.35, t + 0.25); e.gain.exponentialRampToValueAtTime(0.0001, t + 1.4); s.connect(f).connect(e).connect(master); s.start(t); s.stop(t + 1.5); if (big) { tone(t, 65.4, 38, 0.5, 2.4); const wv = ac.createGain(); wv.gain.value = 0.4; tone(t, 130.8, 65.4, 0.12, 2, 'triangle', wv); wv.connect(verb); } }
function horn() { // tù và gọi nhau dưới làng: hai hơi trầm Đô–Sol, vang xa
  const t = ac.currentTime + 0.2, lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; const out = ac.createGain(); out.gain.value = 1; lp.connect(out); out.connect(master); const w = ac.createGain(); w.gain.value = 1.2; out.connect(w).connect(verb);
  for (const [dt, n, d] of [[0, 48, 2.6], [2.9, 55, 3.6]]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(hz(n) * 0.97, t + dt); o.frequency.linearRampToValueAtTime(hz(n), t + dt + 0.4); const e = ac.createGain(); e.gain.setValueAtTime(0.0001, t + dt); e.gain.linearRampToValueAtTime(0.05, t + dt + 0.5); e.gain.setValueAtTime(0.05, t + dt + d - 0.8); e.gain.linearRampToValueAtTime(0.0001, t + dt + d); o.connect(e).connect(lp); o.start(t + dt); o.stop(t + dt + d + 0.1); }
}
const bellPink = () => { const t = ac.currentTime; glass(t, 88, 0.05, 3.5, 0.9); glass(t + 0.55, 91, 0.04, 3.5, 0.9); };
function windHymn(n, gain = 0.03, e8 = 0.46) { const t = ac.currentTime + 0.3; return playMelody(t, (tt, m, d) => glass(tt, m + 12, gain, d * 1.6 + 0.6, 0.85), { n, e8 }); }

// ---------- cảnh mở đầu ----------
const MO = { t0: 0, started: false };
SC.mo = {
  draw(c, now, dt) {
    c.fillStyle = '#0b0915'; c.fillRect(-400, -400, W + 800, H + 800);
    if (!MO.started) { const a = 0.4 + 0.25 * Math.sin(now * 0.003); text(c, 'chạm để bắt đầu', W / 2, H / 2 + 10, 30, a); text(c, 'nên đeo tai nghe', W / 2, H / 2 + 52, 22, 0.35); return; }
    const t = (now - MO.t0) / 1000;
    drawSnow(c, flakes, dt, now, 0.4, 0, smooth(1, 6, t) * 0.5);
    const line = (s, a0, a1, y, size, font = HAND) => { const a = smooth(a0, a0 + 1.4, t) * (1 - smooth(a1, a1 + 1.4, t)); if (a > 0) text(c, s, W / 2, y, size, a, 'center', '240,234,222', font); };
    line('21 tháng 12', 1.2, 5.2, 430, 30);
    line('Đông chí', 2.8, 5.2, 480, 26);
    line('Đêm dài nhất năm', 7, 12.5, 460, 76, SERIF);
    line('Mùa đông thứ nhất · phương Bắc, rất lâu về trước', 13.2, 17.2, 470, 28);
    grain(c, 0.4);
    if (t > 18.2 && V.cur === 'mo') go('yule', 2600);
  },
};
START = () => {
  MO.started = true; MO.t0 = performance.now(); soundStart();
  if (FAST) { go('yule', 300); }
};

// ---------- cảnh chính ----------
function setPhase(p) { M1.phase = p; M1.t0 = performance.now(); nudge(); }
SC.yule = {
  enter() {
    setPhase('tan'); M1.gustNext = 1e15; moChuong(60); // chưa có gió giật cho tới khi kể xong phần mở
    (async () => {
      await waitMs(1400); await keP('M1-01'); await waitMs(500); await keP('M1-02'); await waitMs(500); await keP('M1-03');
      await waitMs(400); ke('M1-04'); M1.gustNext = performance.now() + 2600;
      hints(['khi gió tới, giữ tay lên đống lửa', 'thấy tuyết bay ngang là gió sắp tới', 'gió qua rồi thì thả tay cho lửa thở'], 8);
    })();
  },
  bake: bakeM1,
  draw(c, now, dt) {
    if (!BG) bakeM1();
    const t = (now - M1.t0) / 1000, P = M1.phase;
    // ---- gió và cơn gió giật (báo trước bằng hình: tuyết nghiêng dần, cây ngả trước) ----
    let wind = P === 'tan' || P === 'tim' || P === 'go' ? 0.55 : P === 'chay' ? 0.35 : 0.12;
    if (P === 'tan' && now > M1.gustNext && !M1.gustPeak) { M1.gustPeak = now + 1300; M1.gustHit = false; }
    if (M1.gustPeak) {
      const u = (now - M1.gustPeak) / 1000; M1.gust = u < 0 ? smooth(-1.5, 0, u) * 0.75 : u < 1.7 ? 1 : 1 - smooth(1.7, 2.8, u);
      if (u > 0.25 && u < 1.6 && !M1.gustHit) {
        M1.gustHit = true;
        if (M1.holding) { M1.shields++; spark(6, 0); if (M1.shields >= 3) { setTimeout(() => { if (M1.phase === 'tan') toSearch(); }, 1900); } }
        else { M1.life = Math.max(0.14, M1.life - 0.24); if (M1.life <= 0.16) say('Chỉ còn mấy hòn than đỏ…', 3000); }
      }
      if (u > 2.8) { M1.gustPeak = 0; M1.gust = 0; M1.gustNext = now + R(2600, 4200); }
    }
    const gust = M1.gust;
    if (P === 'tan' && M1.holding && gust < 0.2 && now - M1.holdAt > 2600) { M1.life = Math.max(0.14, M1.life - dt * 0.12); M1.smoke = Math.min(1, M1.smoke + dt); } else M1.smoke = Math.max(0, M1.smoke - dt * 0.6);
    if (P !== 'tan') M1.life = Math.min(1, M1.life + dt * 0.03);
    const lv = clamp(M1.life + Object.keys(M1.got).length * 0.14, 0, 1), big = M1.fireBig, flick = NZ(now * 0.006);
    soundTick(dt, wind, gust, lv, big);

    // ---- trời ----
    c.drawImage(BG.sky, 0, 0);
    const rot = M1.night * 0.9;
    c.save(); c.translate(1260, 120); c.rotate(rot); c.globalAlpha = 1 - M1.dawn * 0.9; c.drawImage(BG.stars, -1200, -1200); c.restore();
    if (M1.dawn > 0) { // bình minh: các dải màu phẳng nối nhau từ chân trời
      [['#2e2a5c', 0, 0.7], ['#6a4a7a', 180, 0.8], ['#c4707a', 320, 0.85], ['#f2a07a', 420, 0.9], ['#ffd2a0', 500, 0.95]].forEach(([col, y, a]) => {
        c.globalAlpha = M1.dawn * a; paint(c, curve([[-40, y + 40], [400, y + 10], [800, y + 30], [1200, y], [1640, y + 24]], false, 6).concat([[1640, 700], [-40, 700]]), col);
      });
      c.globalAlpha = 1;
    }
    const aur = P === 'tan' ? 0.5 : P === 'tim' || P === 'go' ? 0.6 : P === 'chay' ? 0.85 : 1 - M1.dawn;
    if (M1.dawn > 0.25) { const sy = lerp(470, 300, smooth(0.25, 1, M1.dawn)); halo(c, 1180, sy, 260, '255,200,140', M1.dawn * 0.8); c.globalAlpha = M1.dawn; blob(c, oval(1180, sy, 38, 38, 16), '#fff0d0', 3, '#c4706a', 1); c.globalAlpha = 1; }
    c.drawImage(BG.mt, 0, 0);
    // cửa sổ làng sáng dần
    VILLAGE.forEach(([x, y, w, h], i) => { const k = M1.windows[i]; if (k <= 0) return; for (const dx of [-w * 0.25, w * 0.15]) { c.globalAlpha = k; c.fillStyle = PAL.fire2; c.fillRect(x + dx, y - h * 0.4, 10, 12); c.globalAlpha = 1; halo(c, x + dx + 5, y - h * 0.34, 34, '255,170,90', 0.6 * k); } });
    c.drawImage(BG.gd, 0, 0);
    snowLight(c, lv, big, flick);
    // đèn hồng trên đồi (ai đó đã kéo khúc gỗ xuống, để sẵn cho em)
    const pinkA = P === 'mo' ? 0 : clamp(1 - Math.abs((now - M1.pinkAt) / 1000 - 2.2) / 2.2, 0, 1);
    if (pinkA > 0) { const bl = 0.6 + 0.4 * Math.sin(now * 0.008); c.globalAlpha = pinkA; drawLantern(c, RIDGE[0], RIDGE[1] + 10, 0.6, '255,150,200', bl); c.globalAlpha = 1; }
    // khúc gỗ Yule trên xe trượt
    const sk = ease(M1.sled), lx = lerp(LOG0[0], HEARTH[0] - 40, sk), ly = lerp(LOG0[1], HEARTH[1] - 6, sk) - Math.sin(sk * Math.PI) * 18;
    if (M1.sled < 1) drawSled(c, lx, ly, 0.06 - sk * 0.06);
    if (!M1.wedgeOut) { const s = blob(c, [[WEDGE[0] - 16, WEDGE[1] + 8], [WEDGE[0] + 2, WEDGE[1] - 14], [WEDGE[0] + 18, WEDGE[1] + 8]], PAL.stone, 2.8, INK, 2, 4); within(c, s, () => paint(c, [[WEDGE[0] - 20, WEDGE[1] - 16], [WEDGE[0] + 20, WEDGE[1] - 16], [WEDGE[0] + 20, WEDGE[1] - 6], [WEDGE[0] - 20, WEDGE[1] - 6]], '#d6cff0')); }
    // củi chưa nhặt: chỉ lấp lánh khi đèn rọi tới
    for (const it of ITEMS) {
      if (M1.got[it.id]) continue;
      drawItem(c, it, now);
      const L = M1.lantern; if (L && P === 'tim' && dist(L, [it.x, it.y]) < 190) { const tw = 0.5 + 0.5 * Math.sin(now * 0.01 + it.x); halo(c, it.x + 8, it.y - 10, 30, '255,240,210', tw); inkLine(c, [[it.x + 8 - 7 * tw, it.y - 14], [it.x + 8 + 7 * tw, it.y - 14]], 2, '#fff8e0'); inkLine(c, [[it.x + 8, it.y - 21 * tw - 0], [it.x + 8, it.y - 7]], 2, '#fff8e0'); }
    }
    // cây thông gần, đung đưa
    const sw = Math.sin(now * 0.0015) * 0.4 + gust * -3;
    pineTree(c, 110, 740, 330, true, sw); pineTree(c, 238, 770, 240, true, sw * 0.8); pineTree(c, 1510, 752, 320, true, sw * 1.1);
    // đuốc dưới làng: những đốm lửa nối nhau lên lối mòn, chạm lửa rồi quay về thắp nhà (không vẽ người)
    for (const T of M1.torches) {
      T.age += dt; const u = T.age / T.dur; if (u > 1) continue;
      const k = u < 0.45 ? smooth(0, 0.45, u) : u < 0.55 ? 1 : 1 - smooth(0.55, 1, u);
      const x = lerp(1120, 870, k) + Math.sin(k * 3) * 20 + Math.sin(now * 0.004 + T.i) * 1.5, y = lerp(640, 674, k) - Math.sin(k * Math.PI) * 10 - 30 + Math.abs(Math.sin(T.age * 5)) * -2;
      if (u > 0.48) T.lit = true;
      inkLine(c, [[x - 2, y + 22], [x + 2, y]], 3.4, '#2a1c14');
      if (T.lit) { halo(c, x, y - 6, 40, '255,170,80', 0.6); const f = tongue(x, y, 6, 18 + Math.sin(now * 0.02 + T.i) * 3, now / 1000 + T.i, T.i, -wind * 0.4); paint(c, f, PAL.fire1); inkLine(c, f, 1.8, PAL.fireInk, T.i, false); }
      else { paint(c, curve(oval(x, y - 2, 4, 3, 8), true, 3), '#3a2a22'); }
      if (u > 0.97 && !T.done) { T.done = true; M1.windows[T.home] = 0.001; }
    }
    M1.windows = M1.windows.map((k) => (k > 0 ? Math.min(1, k + dt * 0.5) : 0));
    // ---- lửa ----
    fire(c, HEARTH[0], HEARTH[1], lv, big, now, M1.holding ? wind * 0.3 : wind + gust);
    if (M1.smoke > 0.05) for (let i = 0; i < 4; i++) { c.globalAlpha = 0.4 * M1.smoke * (1 - i * 0.2); blob(c, oval(HEARTH[0] + Math.sin(now * 0.002 + i) * 14, HEARTH[1] - 40 - i * 24 - ((now * 0.03) % 24), 14 + i * 5, 11 + i * 4, 10, 0.1, i), '#5a5478', 2, '#2a2540', i); c.globalAlpha = 1; }
    if (Math.random() < dt * (2 + lv * 6 + big * 30)) spark(1, big);
    drawSparks(c, dt, wind + gust);
    // ---- em ----
    const E = M1.em, dx = E.tx - E.x;
    let walking = false;
    if (Math.abs(dx) > 4 && (P === 'tim' || P === 'go')) { walking = true; E.x += Math.sign(dx) * Math.min(Math.abs(dx), 230 * dt); E.step += dt * 9; if (Math.floor(E.step / Math.PI) !== E.lastStep) { E.lastStep = Math.floor(E.step / Math.PI); crunch(); } }
    const ey = E.y + (E.x < 560 ? -lerp(0, 40, smooth(560, 380, E.x)) : 0), bob = walking ? -Math.abs(Math.sin(E.step)) * 5 : 0;
    const kneel = P === 'tan' && M1.holding ? 1 : 0;
    // che lửa: gió rẽ đôi vòng qua người em (nét gió phẳng)
    if (kneel && gust > 0.2) for (let i = 0; i < 6; i++) {
      const yy = HEARTH[1] - 96 + i * 20, ph = ((now * 0.9 + i * 137) % 600) / 600, x0 = HEARTH[0] + 300 - ph * 420;
      c.globalAlpha = 0.6 * gust * Math.sin(ph * Math.PI); inkLine(c, curve([[x0, yy], [x0 - 60, yy + (i < 3 ? -36 : 36)], [x0 - 140, yy + (i < 3 ? -70 : 54)]], false, 6), 3, '#e8e2ff', i); c.globalAlpha = 1;
    }
    const emX = kneel ? HEARTH[0] + 88 : E.x, emY = kneel ? HEARTH[1] + 18 : ey + bob;
    const dirToFire = Math.sign(HEARTH[0] - emX) || 1, fireLit = clamp(1 - Math.abs(HEARTH[0] - emX) / (260 + big * 400), 0, 1) * (0.6 + 0.4 * lv);
    drawEm(c, emX, emY, 1.05, {
      look: kneel ? -1 : clamp((M1.aim ? M1.aim[0] - emX : HEARTH[0] - emX) / 300, -1, 1),
      kneel, wind: wind + gust, closed: P === 'sang' && M1.dawn > 0.7, step: walking ? E.step : 0,
      lit: dirToFire * Math.max(fireLit, 0.15), armDir: -1,
    });
    const lanX = emX + (kneel ? 46 : 44), lanY = emY - 34 + Math.sin(now * 0.004) * 2 + bob * 0.5;
    if (!kneel) inkLine(c, [[emX + 30, emY - 40], [lanX, lanY - 24]], 2.2);
    drawLantern(c, lanX, lanY, 1, '255,196,110', 0.85 + 0.15 * Math.sin(now * 0.02));
    M1.lantern = [lanX, lanY - 4];
    // ---- bóng tối + vùng sáng ----
    const darkA = P === 'sang' ? lerp(0.4, 0, M1.dawn) : P === 'dem' ? 0.38 : P === 'chay' ? lerp(0.55, 0.38, smooth(0, 6, t)) : P === 'tan' ? 0.5 : 0.66;
    const lights = [
      { x: HEARTH[0], y: HEARTH[1] - 30, r: 170 + lv * 190 + big * 520, a: 0.9 },
      { x: lanX, y: lanY, r: P === 'tim' || P === 'go' ? 280 : 170, a: 0.95 },
      { x: 800, y: -160, r: 820, a: 0.4 + aur * 0.3 },
      pinkA > 0 ? { x: RIDGE[0], y: RIDGE[1], r: 170, a: 0.8 * pinkA } : null,
      ...M1.torches.filter((T) => T.lit && T.age < T.dur).map((T) => { const k = T.age / T.dur; const kk = k < 0.45 ? smooth(0, 0.45, k) : k < 0.55 ? 1 : 1 - smooth(0.55, 1, k); return { x: lerp(1120, 870, kk), y: lerp(640, 674, kk) - 40, r: 130, a: 0.85 }; }),
      ...VILLAGE.map(([x, y], i) => (M1.windows[i] > 0 ? { x, y: y - 20, r: 160, a: 0.75 * M1.windows[i] } : null)),
    ];
    darkness(c, darkA, lights, '8,6,20');
    // cực quang tự sáng, vẽ đè lên lớp tối ở phần trời
    aurora(c, now, aur * (1 - M1.dawn) * 1.3);
    drawSnow(c, flakes, dt, now, wind, gust, P === 'sang' ? 1 - M1.dawn : P === 'dem' ? 0.5 : 0.95);
    vignette(c, 0.6); grain(c, 0.5);
    this.tick(now, t, dt);
  },
  tick(now, t, dt) {
    const P = M1.phase;
    if (P === 'chay') {
      if (t > 3 && !M1.hornDone) { M1.hornDone = true; horn(); setTimeout(() => ke('M1-10'), 800); }
      if (t > 4.5 && M1.torches.length < VILLAGE.length && t > 4.5 + M1.torches.length * 1.6) M1.torches.push({ i: M1.torches.length, age: 0, dur: 9 + Math.random() * 2, home: M1.torches.length, lit: false });
      if (M1.windows.every((k) => k > 0.9)) { setPhase('dem'); }
    } else if (P === 'dem') {
      M1.night = Math.min(1, M1.night + dt / 16);
      if (!M1.hymn1 && t > 1.5) { M1.hymn1 = true; if (!M1.mus) windHymn(8, 0.028); }
      if (!M1.saidNight && t > 3) { M1.saidNight = true; ke('M1-11'); }
      if (t > 15) setPhase('sang');
    } else if (P === 'sang') {
      M1.dawn = Math.min(1, M1.dawn + dt / 9);
      if (!M1.hymn2 && t > 2) { M1.hymn2 = true; if (!M1.mus) windHymn(8, 0.04, 0.5); ramp(A1.wind.g.gain, 0.02, 6); }
      
      if (t > 13 && V.cur === 'yule') { LUU.set('m1', Date.now()); go('het1', 2400); }
    }
  },
  down(p) {
    const P = M1.phase;
    if (P === 'tan' && dist(p, [HEARTH[0], HEARTH[1] - 20]) < 190) { M1.holding = true; M1.holdAt = performance.now(); nudge(); }
    if (P === 'tim' || P === 'go') { M1.aim = p; M1.em.tx = clamp(p[0], 300, 1300); }
  },
  move(p, b) { if (b && (M1.phase === 'tim' || M1.phase === 'go')) { M1.aim = p; M1.em.tx = clamp(p[0], 300, 1300); } },
  up() { if (M1.holding) M1.holding = false; return false; },
  tap(p) {
    const P = M1.phase, L = M1.lantern;
    if (P === 'tim') {
      for (const it of ITEMS) {
        if (M1.got[it.id] || dist(p, [it.x, it.y]) > 80) continue;
        if (dist(L, [it.x, it.y]) > 210) { say('Tối quá, lại gần hơn chút.', 2200); return; }
        M1.got[it.id] = 1; knock(); setTimeout(() => { whoosh(0); spark(14, 0); }, 500); say(it.label[0].toUpperCase() + it.label.slice(1) + '.', 2200);
        if (ITEMS.every((x) => M1.got[x.id])) setTimeout(() => { ke('M1-07'); hints(['khúc gỗ lớn trên gò bên trái', 'rọi đèn lên gò bên trái'], 10); }, 1400);
        return;
      }
      if (dist(p, LOG0) < 110 && ITEMS.every((x) => M1.got[x.id])) {
        if (dist(L, LOG0) > 260) { say('Tối quá, lại gần hơn chút.', 2200); return; }
        knock(); say('Nặng quá. Xe trượt bị kẹt lại.', 3000);
        if (!M1.logStuck) { M1.logStuck = true; setTimeout(() => { M1.pinkAt = performance.now(); bellPink(); ke('M1-08'); }, 1600); setTimeout(() => { setPhase('go'); hints(['có một hòn đá chèn dưới xe trượt', 'chạm vào hòn đá chèn'], 9); }, 3200); }
        return;
      }
    }
    if (P === 'go' && dist(p, WEDGE) < 70) {
      if (dist(L, WEDGE) > 260) { say('Tối quá, lại gần hơn chút.', 2200); return; }
      M1.wedgeOut = true; knock(); hintsOff();
      const slide = loopNoise(0.0001, 'bandpass', 650, 1.2, 0.9); ramp(slide.g.gain, 0.2, 0.4);
      const t0 = performance.now(); const tick = () => { M1.sled = Math.min(1, (performance.now() - t0) / 2600); if (M1.sled < 1) requestAnimationFrame(tick); else { ramp(slide.g.gain, 0, 0.3); setTimeout(() => slide.src.stop(), 500); ignite(); } }; tick();
    }
  },
};
function toSearch() {
  setPhase('tim'); M1.holding = false; M1.life = Math.max(M1.life, 0.45);
  keP('M1-05').then(() => waitMs(400)).then(() => ke('M1-06'));
  hints(['kéo ngón tay để đi và rọi đèn', 'lửa cần thứ gì khô để bén', 'dưới gốc bạch dương… và sau rặng thông bên trái'], 10);
}
function ignite() {
  hintsOff(); setPhase('chay');
  whoosh(1); spark(90, 1);
  M1.mus = playMus('wind-take-me-home', 0.62, 1.2);
  const t0 = performance.now(); const tick = () => { M1.fireBig = smooth(0, 2600, performance.now() - t0); if (M1.fireBig < 1) requestAnimationFrame(tick); }; tick();
  setTimeout(() => ke('M1-09'), 1200);
}

// ---------- thẻ cuối: chuyện có thật ----------
SC.het1 = {
  enter() { this.t0 = performance.now(); this.r = []; if (A1.wind) { ramp(A1.wind.g.gain, 0.012, 4); ramp(A1.whistle.g.gain, 0, 4); ramp(A1.roar.g.gain, 0, 4); } setTimeout(() => ke('M1-12'), 1500); },
  draw(c, now, dt) {
    const t = (now - this.t0) / 1000;
    c.fillStyle = PAL.sky; c.fillRect(-400, -400, W + 800, H + 800);
    aurora(c, now, 0.7); drawSnow(c, flakes, dt, now, 0.1, 0, 0.35);
    const ln = (s, at, y, size, a = 0.88, font = HAND) => text(c, s, W / 2, y, size, a * smooth(at, at + 1.2, t), 'center', '240,234,222', font);
    ln('Mùa đông thứ nhất', 0.4, 250, 30, 0.55);
    ln('Đêm dài nhất', 0.8, 316, 64, 0.95, SERIF);
    ln('Người phương Bắc xưa gọi những ngày quanh Đông chí là Yule.', 2.2, 420, 30);
    ln('Đêm dài nhất năm, họ đốt một khúc gỗ thật to và thay nhau canh lửa tới sáng,', 4.2, 470, 30);
    ln('để tin rằng mặt trời sẽ quay về.', 5.6, 512, 30);
    ln('Khúc gỗ Yule ấy, về sau, thành chiếc bánh khúc cây trong mỗi mùa Giáng sinh.', 8, 580, 26, 0.6);
    if (t > 13) {
      const a = smooth(13, 14.2, t);
      c.save(); c.globalAlpha = a; text(c, 'lật trang', 690, 700, 30, 0.85, 'center', '255,214,170'); text(c, 'về nhà', 910, 700, 26, 0.6);
      inkLine(c, [[640, 712], [740, 710]], 2, 'rgba(255,214,170,.6)'); inkLine(c, [[872, 712], [948, 710]], 2, 'rgba(240,234,222,.4)'); c.restore();
      this.r = [{ x: 600, y: 650, w: 180, h: 90, f: () => { if (M1.mus) { stopMus(M1.mus, 3); M1.mus = null; } go('trang2', 1800); } }, { x: 830, y: 650, w: 160, h: 90, f: () => location.assign('../../home/') }];
    }
    if (t > 40 && M1.mus) { stopMus(M1.mus, 6); M1.mus = null; }
    vignette(c, 0.6); grain(c, 0.4);
  },
  tap(p) { const r = (this.r || []).find((x) => inR(p, x)); if (r) r.f(); },
};

V.cur = 'mo';
