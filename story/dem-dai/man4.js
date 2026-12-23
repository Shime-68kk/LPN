'use strict';
// ĐÊM THỨ HAI · CHƯƠNG 4 · CHIẾC TẤT BÊN CỬA SỔ (Myra, thế kỷ thứ tư)
// Nhịp: lật trang bốn → mái ngói Myra đêm mưa gió biển → ba ngôi nhà, cùng một luật "chờ khoảng lặng", nhìn thấy bằng mắt:
//   nhà 1 bụng chú chó phồng xẹp (thả quà lúc nó nghỉ thở) → chó tỉnh, không sủa, liếm má bé tím
//   nhà 2 ngọn nến (thả quà lúc gió biển làm nến lụi)
//   nhà 3 cửa chớp cài chốt → đèn hồng lướt qua mái bên kia, chốt đã mở → quả cam lăn vào chiếc tất, nhạc vào → sáng ra.
// Kiến trúc: thành ven biển xứ Lycia thời La Mã: tường đá quét vôi, mái ngói đất nung (ngói phẳng xen ngói ống), cửa chớp gỗ,
// vách núi có mộ đá khoét hình mặt tiền đền. Không vẽ người; ông Già Noel chỉ là bóng mũ và túi quà trên tường.
// Chữ trong cảnh: nháp Claude viết, chờ anh Quang duyệt.

const P4 = { sky: '#12172e', sky2: '#1a2140', sea: '#1c2846', seaLit: '#3a4c74', cliff: '#2a2640', wall: '#5a5672', wallSh: '#48445e', base: '#3a364e', tile: '#6e3c38', tileSh: '#552c2c', tileLit: '#9a5a4a', wood: '#4e3628', woodSh: '#3a281e', room: '#6a4434', roomLit: '#b07848', orange: '#e8853a', orangeSh: '#b85a22', dog: '#8a6448', dogSh: '#6a4834' };
const H4 = [{ x: 800, w: 700, eave: 430 }, { x: 1500, w: 700, eave: 398 }, { x: 2200, w: 700, eave: 436 }]; // ba nhà liền vách, không khe hở
const W4 = 2900;
const M4 = { phase: 'vao', wx: 560, tx: 560, cam: 0, step: 0, lastStep: 0, hold: null, canWalk: false, at: -1, done: [0, 0, 0], said: {}, bag: 3, drag: null, fly: null, inside: [0, 0, 0], dog: { wake: 0, lick: 0 }, gust: { next: 0, t0: -99 }, latch: 0, gac: -1, shut: 0, duck: 0, rain: [], end: 0, mus: null };
for (let i = 0; i < 170; i++) M4.rain.push({ x: Math.random() * 1800, y: Math.random() * 1000, v: 900 + Math.random() * 500, l: 14 + Math.random() * 18 });

// mặt mái nơi bé tím đứng: trên mỗi nhà là mái ngói, giữa hai nhà là bậc chuyển (không bao giờ lơ lửng)
function roofY(wx) {
  for (let i = 0; i < H4.length; i++) { const h = H4[i]; if (Math.abs(wx - h.x) <= h.w / 2 - 20) return h.eave - 24; }
  for (let i = 0; i < H4.length - 1; i++) { const a = H4[i], b = H4[i + 1], x0 = a.x + a.w / 2 - 20, x1 = b.x - b.w / 2 + 20; if (wx > x0 && wx < x1) return lerp(a.eave, b.eave, smooth(x0, x1, wx)) - 24; }
  return (wx < H4[0].x ? H4[0].eave : H4[2].eave) - 24;
}
const winOf = (i) => { const h = H4[i]; return { x: h.x - 110, y: h.eave + 180, w: 220, h: 150 }; };

// ---------- nhịp thở của chú chó: hít vào, thở ra, rồi NGHỈ (bụng nằm yên) ----------
function dogBreath(now) { const p = ((now / 1000) % 3.8) / 3.8; if (p < 0.34) return { b: Math.sin((p / 0.34) * Math.PI / 2), rest: false }; if (p < 0.66) return { b: Math.cos(((p - 0.34) / 0.32) * Math.PI / 2), rest: false }; return { b: 0, rest: p > 0.7 }; }
// gió biển: từng cơn cách nhau, nến lụi giữa cơn
function gustK(now) { const g = M4.gust, t = (now - g.t0) / 1000; return t < 0 || t > 2.6 ? 0 : Math.sin((t / 2.6) * Math.PI); }

// ---------- vẽ ----------
function orangeAt(c, x, y, s = 1) {
  const o = blob(c, curve(oval(x, y, 13 * s, 12 * s, 12, 0.04, x), true, 3), P4.orange, 2.2 * s, INK, 1, 3);
  within(c, o, () => paint(c, curve(oval(x + 4 * s, y + 5 * s, 10 * s, 7 * s, 10), true, 3), P4.orangeSh));
  c.globalAlpha = 0.7; paint(c, curve(oval(x - 4 * s, y - 4 * s, 3 * s, 2 * s, 8), true, 2), '#ffd0a0'); c.globalAlpha = 1;
  blob(c, [[x, y - 12 * s], [x + 9 * s, y - 18 * s], [x + 12 * s, y - 13 * s], [x + 2 * s, y - 10 * s]], '#4a6a3a', 1.4 * s, INK, 2, 1);
}
function drawDog(c, x, y, br, wake, now) { // chó nằm nghiêng, đầu gối lên chân trước
  const ry = 26 + br * 7;
  const body = blob(c, curve(oval(x, y - ry, 62, ry, 16, 0.03, 1), true, 4), P4.dog, 2.6, INK, 1, 4);
  within(c, body, () => paint(c, curve(oval(x + 10, y - 4, 60, 14, 12), true, 3), P4.dogSh));
  inkLine(c, curve([[x - 58, y - 30], [x - 80, y - 40 + Math.sin(now * 0.002) * 3], [x - 92, y - 34]], false, 5), 7, P4.dogSh); // đuôi
  const hy = y - 22 - wake * 26, hx = x + 70;
  blob(c, curve(oval(hx + 22, y - 6, 26, 7, 10), true, 3), P4.dog, 2, INK, 4, 3); // chân trước
  const head = blob(c, curve(oval(hx, hy, 26, 21, 14, 0.04, 3), true, 4), P4.dog, 2.6, INK, 3, 4);
  blob(c, curve(oval(hx + 22, hy + 6, 13, 9, 10), true, 3), '#a07858', 2, INK, 5, 3); // mõm
  paint(c, curve(oval(hx + 33, hy + 2, 4, 3, 8), true, 2), INK);
  blob(c, curve([[hx - 14, hy - 14], [hx - 4, hy - 26 - wake * 8], [hx + 4, hy - 12]], true, 3), P4.dogSh, 2, INK, 6, 3); // tai
  if (wake > 0.5) { paint(c, curve(oval(hx + 6, hy - 4, 3, 3.4, 8), true, 2), INK); paint(c, curve(oval(hx + 7, hy - 5, 1, 1, 6), true, 2), '#fff'); }
  else inkLine(c, curve([[hx + 1, hy - 4], [hx + 6, hy - 2], [hx + 11, hy - 4]], false, 4), 1.8, INK);
  return head;
}
// ---------- cảnh chú chó liếm má: một dòng thời gian, mọi tư thế chuyển dần (không bật hình) ----------
const bump = (t, a, b) => Math.sin(clamp((t - a) / (b - a), 0, 1) * Math.PI);
function lkPose(now) {
  const t = M4.lk ? (now - M4.lk) / 1000 : -1;
  if (t < 0) return null;
  return {
    t,
    eyes: smooth(0.3, 0.5, t) * (1 - smooth(6.0, 6.6, t)), // mở mắt, cuối cùng lim dim ngủ lại
    head: smooth(0.4, 0.9, t) * (1 - smooth(5.6, 6.2, t)), // ngẩng đầu
    up: smooth(1.0, 2.0, t) * (1 - smooth(4.9, 5.8, t)), // đứng dậy, tiến lại cửa sổ
    sniff: smooth(2.1, 2.3, t) * (1 - smooth(3.0, 3.2, t)), // khịt khịt ngửi
    tongue: bump(t, 3.2, 3.75), // liếm một cái
    wag: smooth(0.9, 1.2, t) * (1 - smooth(5.4, 5.8, t)),
    walk: smooth(0.5, 1.5, t), // bé tím đi tới giữa ô cửa
    flip: smooth(1.5, 2.3, t) * (1 - smooth(4.3, 5.0, t)), // bé nằm xuống, thò đầu qua mép mái
    shut: t > 3.15 && t < 4.2, // bé nhắm tịt mắt
    wig: bump(t, 3.2, 4.0) * Math.sin(t * 38) * 0.05, // rụt cổ, lắc nhẹ
    zoom: smooth(1.5, 2.5, t) * (1 - smooth(4.8, 5.9, t)),
  };
}
function drawDogPose(c, w, P, now) { // w: ô cửa trên màn hình; nằm (up=0) → đứng gác chân lên bậu (up=1)
  const fl = w.y - 18, u = ease(P.up), br = (1 - u) * dogBreath(now).b * (1 - P.eyes);
  const lx = w.x + 90, ux = w.x + w.w / 2 - 4; // chỗ nằm / chỗ đứng
  const bx = lerp(lx, ux, u), by = lerp(fl - 26 - br * 7, w.y + 4, u), rx = lerp(62, 40, u), ry = lerp(26 + br * 7, 58, u); // đứng: thân khuất sau bậu cửa
  // đuôi: vẫy khi đã tỉnh
  const wg = Math.sin(now * 0.022) * 10 * P.wag;
  const tb = [lerp(bx - 56, bx - 24, u), lerp(by + 4, by + 34, u)];
  inkLine(c, curve([tb, [tb[0] - 22, tb[1] - 12 + wg], [tb[0] - 30, tb[1] - 30 + wg * 1.4]], false, 5), 7, P4.dogSh);
  const body = blob(c, curve(oval(bx, by, rx, ry, 16, 0.03, 1), true, 4), P4.dog, 2.6, INK, 1, 4);
  within(c, body, () => paint(c, curve(oval(bx + 8 * (1 - u), by + ry * 0.6, rx, ry * 0.5, 12), true, 3), P4.dogSh));
  // chân trước: nằm thì duỗi trước mặt, đứng thì gác lên bậu cửa
  const pY = lerp(fl - 6, w.y - 5, u);
  [[-20, 0], [18, 1]].forEach(([dx, k]) => { const px = lerp(bx + 92 + k * 8, ux + dx, u); if (u > 0.5) inkLine(c, [[ux + dx * 0.6, w.y + 6], [px, pY - 4]], 13, P4.dog); blob(c, curve(oval(px, pY, 13, 7, 10), true, 3), P4.dog, 2, INK, 4 + k, 3); });
  // đầu: nằm gối lên chân → ngẩng → đứng thì ở trên thân, mõm hướng lên
  const hx = lerp(bx + 72, ux + 6, u), hy = lerp(fl - 22 - P.head * 16, w.y - 78, u) + Math.sin(now * 0.03) * 2.5 * P.sniff;
  const tilt = lerp(0, -1, u); // mõm quay dần lên trên
  const mx = hx + lerp(22, 8, u), my = hy + lerp(6, -16, u);
  const ear = Math.sin(now * 0.01) * 2 * P.eyes;
  blob(c, curve(oval(hx, hy, 25, 21, 14, 0.04, 3), true, 4), P4.dog, 2.6, INK, 3, 4);
  const earL = [[hx - 16, hy - 14], [hx - 30 - ear, hy + 4 - P.head * 4], [hx - 24, hy + 16], [hx - 12, hy - 2]]; // tai cụp rủ xuống
  blob(c, curve(earL, true, 4), P4.dogSh, 2, INK, 6, 4);
  if (u > 0.3) { c.globalAlpha = smooth(0.3, 0.7, u); blob(c, curve(earL.map(([x, y]) => [2 * hx - x + 4, y]), true, 4), P4.dogSh, 2, INK, 7, 4); c.globalAlpha = 1; }
  blob(c, curve(oval(mx, my, 13, 9, 10), true, 3), '#a07858', 2, INK, 5, 3); // mõm
  const nx = mx + lerp(11, 4, u), ny = my + lerp(-4, -8, u);
  paint(c, curve(oval(nx, ny, 4, 3, 8), true, 2), INK); // mũi
  const ex = hx + lerp(6, 8, u), ey = hy + lerp(-4, -6, u);
  if (P.eyes > 0.5) { paint(c, curve(oval(ex, ey, 3, 3.4 * P.eyes, 8), true, 2), INK); paint(c, curve(oval(ex + 1, ey - 1, 1, 1, 6), true, 2), '#fff'); }
  else inkLine(c, curve([[ex - 5, ey], [ex, ey + 2], [ex + 5, ey]], false, 4), 1.8, INK);
  M4.tongueAt = [nx, ny - 4, tilt];
}
function drawRoom(c, i, w, now) { // nhìn qua ô cửa: phòng bên trong
  const { x, y, w: ww, h } = w, fl = y - 18;
  paint(c, [[x, y - h], [x + ww, y - h], [x + ww, y], [x, y]], P4.room);
  if (i === 0) { // chú chó ngủ trên tấm thảm
    paint(c, [[x + 10, fl], [x + ww - 10, fl], [x + ww - 20, fl + 12], [x + 20, fl + 12]], '#6a3a4a');
    const br = dogBreath(now), P = lkPose(now); if (P) drawDogPose(c, w, P, now); else drawDog(c, x + 90, fl + 2, M4.dog.wake ? 0.3 : br.b, M4.dog.wake, now);
    if (M4.inside[0]) orangeAt(c, x + 30, fl - 6, 0.9);
    halo(c, x + ww * 0.5, y - h * 0.4, 120, '255,170,100', 0.35);
  } else if (i === 1) { // bàn gỗ, ngọn nến, bát gốm
    boxInk(c, x + 40, fl, 140, 10, P4.wood, 2); inkLine(c, [[x + 54, fl], [x + 54, y]], 4, P4.woodSh); inkLine(c, [[x + 166, fl], [x + 166, y]], 4, P4.woodSh);
    const fk = 1 - gustK(now) * 0.85;
    boxInk(c, x + 120, fl - 10, 10, 30, '#e8dcc0', 1.6);
    const fy = fl - 40 - 6 * fk, fx = x + 125 + gustK(now) * 6;
    halo(c, fx, fy, 30 + 120 * fk, '255,180,100', 0.2 + 0.5 * fk);
    paint(c, curve([[fx, fy - 18 * fk], [fx + 5 * fk, fy], [fx, fy + 8], [fx - 5 * fk, fy]], true, 4), `rgba(255,${200 + 30 * fk | 0},140,${0.4 + 0.6 * fk})`);
    blob(c, curve([[x + 60, fl - 10], [x + 64, fl - 22], [x + 100, fl - 22], [x + 104, fl - 10]], true, 3), '#8a5a3a', 1.8, INK, 2, 3);
    if (M4.inside[1]) orangeAt(c, x + 82, fl - 30, 0.85);
  } else { // lò sưởi, dây hong ba chiếc tất
    boxInk(c, x + 50, fl + 18, 120, 110, '#4a4060', 2.4); paint(c, [[x + 70, fl + 18], [x + 70, fl - 50], [x + 150, fl - 50], [x + 150, fl + 18]], '#1a1018');
    const em = 0.7 + 0.3 * Math.sin(now * 0.006); halo(c, x + 110, fl, 90, '255,120,60', 0.45 * em);
    for (let k = 0; k < 4; k++) blob(c, curve(oval(x + 86 + k * 14, fl + 4, 9, 4 + em * 3, 8, 0.2, k), true, 3), k % 2 ? '#ff9a4a' : '#e85a2a', 1, INK, k, 3);
    inkLine(c, [[x + 20, fl - 90], [x + ww - 20, fl - 92]], 1.6, '#2a1c14');
    [[x + 56, '#7a3a46'], [x + 110, '#4a5a7a'], [x + 162, '#6a5a3a']].forEach(([sx, col], k) => {
      const fat = k === 1 && M4.inside[2] ? 1 : 0;
      blob(c, curve([[sx - 9, fl - 90], [sx + 9, fl - 90], [sx + 10 + fat * 4, fl - 50], [sx + 22 + fat * 3, fl - 40], [sx + 18, fl - 30], [sx - 6 - fat * 3, fl - 34], [sx - 11 - fat * 4, fl - 56]], true, 4), col, 2, INK, k, 4);
      inkLine(c, [[sx - 9, fl - 82], [sx + 9, fl - 82]], 2, '#e8dcc0');
      if (fat) orangeAt(c, sx + 2, fl - 92, 0.7);
    });
  }
}
function drawShutter(c, x, y, w, h, open, side) { // một cánh cửa chớp gỗ có nan ngang
  const k = open, ww = w * (1 - k * 0.7), x0 = side < 0 ? x - (w - ww) * 0 - k * ww : x;
  const sx = side < 0 ? x - ww * k : x + (w - ww) * (1 - k) * 0;
  const px = side < 0 ? (k > 0 ? x - ww : x) : (k > 0 ? x + w : x);
  const pts = side < 0 ? [[x - ww * k, y + 6 * k], [x - ww * k, y - h - 6 * k], [x - ww * k + ww, y - h], [x - ww * k + ww, y]] : [[x + w * k, y], [x + w * k, y - h], [x + w * k + ww, y - h - 6 * k], [x + w * k + ww, y + 6 * k]];
  paint(c, pts, P4.wood); for (let i = 0; i < 4; i++) inkLine(c, [pts[i], pts[(i + 1) % 4]], 2.4, INK, i, false);
  within(c, pts, () => { for (let r = 1; r < 9; r++) inkLine(c, [[pts[0][0] - 20, pts[0][1] - r * h / 9], [pts[3][0] + 20, pts[3][1] - r * h / 9]], 1.4, P4.woodSh, r); });
}
function drawHouse4(c, i, hx, now) {
  const h = H4[i], x0 = hx - h.w / 2, x1 = hx + h.w / 2, e = h.eave;
  // tường đá quét vôi, chân tường đá xám
  boxInk(c, x0, 1000, h.w, 1000 - e, P4.wall, 3);
  c.save(); c.beginPath(); c.rect(x0, e, h.w, 1000 - e); c.clip();
  paint(c, [[x1 - 80, e], [x1, e], [x1, 1000], [x1 - 80, 1000]], P4.wallSh);
  for (let r = 0; r < 12; r++) { c.globalAlpha = 0.18; inkLine(c, [[x0 + (r * 97) % h.w, e + 30 + r * 40], [x0 + (r * 97) % h.w + 40, e + 32 + r * 40]], 1.2, '#2a2640', r); c.globalAlpha = 1; } // vết vôi bong
  c.restore();
  boxInk(c, x0 - 4, 1000, h.w + 8, 120, P4.base, 2.4);
  // ô cửa sổ có phòng sáng bên trong
  const w = winOf(i), wx = w.x - H4[i].x + hx;
  const ww = { x: wx, y: w.y, w: w.w, h: w.h };
  c.save(); c.beginPath(); c.rect(ww.x, ww.y - ww.h, ww.w, ww.h); c.clip(); drawRoom(c, i, ww, now); c.restore();
  boxInk(c, ww.x, ww.y, ww.w, ww.h, 'rgba(0,0,0,0)', 3);
  boxInk(c, ww.x - 14, ww.y + 14, ww.w + 28, 14, '#6a6484', 2.2); // bậu đá
  boxInk(c, ww.x - 10, ww.y - ww.h, ww.w + 20, 14, P4.woodSh, 2.2); // lanh tô gỗ
  halo(c, ww.x + ww.w / 2, ww.y + 70, 190, '232,160,96', 0.16 * (i === 2 ? M4.shut : 1), 0.7); // ánh cửa loang xuống tường ướt
  const op = i === 2 ? M4.shut : 1;
  drawShutter(c, ww.x, ww.y, ww.w / 2, ww.h, op, -1); drawShutter(c, ww.x + ww.w / 2, ww.y, ww.w / 2, ww.h, op, 1);
  (i === 2 ? [ww.x + ww.w - 20] : [ww.x + 22, ww.x + ww.w - 22]).forEach((px, k) => { // chậu đất nung trồng rau thơm
    const py = ww.y + 2; blob(c, [[px - 14, py], [px + 14, py], [px + 11, py - 26], [px - 11, py - 26]], '#9a5a3a', 2, INK, k + i, 1); inkLine(c, [[px - 15, py - 26], [px + 15, py - 26]], 3.4, '#7a4028');
    for (let q = 0; q < 6; q++) { const a = -Math.PI / 2 + (q - 2.5) * 0.32 + Math.sin(now * 0.002 + q + k) * 0.05; inkLine(c, curve([[px, py - 26], [px + Math.cos(a) * 12, py - 26 + Math.sin(a) * 14], [px + Math.cos(a) * 18, py - 26 + Math.sin(a) * 24]], false, 4), 3, q % 2 ? '#4a6a4a' : '#5a7a52', q); }
  });
  if (i === 2 && M4.shut < 0.5) { // then cài ngang
    const ly = ww.y - ww.h / 2, lift = M4.latch;
    c.save(); c.translate(ww.x + ww.w / 2, ly); c.rotate(-lift * 1.1); boxInk(c, -50, 5, 70, 10, '#3a3448', 2); c.restore();
    if (M4.latchGlint) halo(c, ww.x + ww.w / 2, ly, 60 * M4.latchGlint, '255,170,205', 0.6 * M4.latchGlint);
  }
  // cửa ra vào dưới phố
  boxInk(c, hx + 150, 1000, 80, 130, P4.wood, 2.6); boxInk(c, hx + 140, 870, 100, 12, '#6a6484', 2);
  blob(c, curve([[hx + 108, 1000], [hx + 100, 980], [hx + 104, 950], [hx + 114, 936], [hx + 112, 926], [hx + 128, 926], [hx + 126, 936], [hx + 136, 950], [hx + 140, 980], [hx + 132, 1000]], true, 5), '#8a5236', 2.2, INK, i, 5); // vò gốm bên cửa
  inkLine(c, curve([[hx + 104, 960], [hx + 120, 964], [hx + 138, 958]], false, 4), 1.4, '#5a3020');
  // mái ngói: ngói phẳng xen ngói ống, đầu ngói tròn dọc mép
  const rp = [[x0 - 22, e], [x0 + 30, e - 74], [x1 - 30, e - 74], [x1 + 22, e]];
  paint(c, rp, P4.tile);
  within(c, rp, () => {
    for (let k = 0; k * 24 < h.w + 60; k++) { const bx = x0 - 20 + k * 24, tx = lerp(x0 + 30, x1 - 30, (bx - x0 + 20) / (h.w + 40)); paint(c, [[bx - 6, e], [tx - 4, e - 74], [tx + 4, e - 74], [bx + 6, e]], k % 2 ? P4.tileSh : P4.tileLit); }
    c.globalAlpha = 0.35; for (let r = 1; r < 5; r++) inkLine(c, [[x0 - 20, e - r * 15], [x1 + 20, e - r * 15]], 1.2, '#2a1418', r); c.globalAlpha = 1;
  });
  for (let k = 0; k < 4; k++) inkLine(c, [rp[k], rp[(k + 1) % 4]], 3, INK, k, false);
  for (let k = 0; k * 24 < h.w + 44; k++) { const bx = x0 - 20 + k * 24; if (k % 2) blob(c, curve(oval(bx, e + 2, 7, 6, 8), true, 2), P4.tileSh, 1.6, INK, k, 2); } // đầu ngói ống
  inkLine(c, [[x0 + 30, e - 76], [x1 - 30, e - 76]], 5, '#3a2024'); // bờ nóc
  for (let k = 0; k * 40 < h.w - 20; k++) boxInk(c, x0 + 14 + k * 40, e + 18, 12, 10, P4.woodSh, 1.4); // đầu xà gỗ dưới mép mái
  inkLine(c, [[x0, e + 22], [x1, e + 22]], 1.6, '#2a2640');
}

// ---------- âm thanh ----------
const A4 = { rain: null, sea: null };
function myraStart() {
  if (A4.rain) return;
  A4.rain = loopNoise(0.0001, 'highpass', 2600, 0.5, 1); ramp(A4.rain.g.gain, 0.03, 4);
  A4.sea = loopNoise(0.0001, 'lowpass', 420, 0.7, 1);
}
const patter = () => { const t = ac.currentTime; burst(t, 0.02, 'bandpass', R(2500, 5000), 3, R(0.01, 0.025)); };
const thud = () => { const t = ac.currentTime; tone(t, 140, 70, 0.08, 0.25); burst(t, 0.06, 'lowpass', 600, 1, 0.06); };
const rattle = () => { const t = ac.currentTime; for (let i = 0; i < 4; i++) { burst(t + i * 0.09, 0.03, 'bandpass', 1800, 4, 0.12); tone(t + i * 0.09, 320, 260, 0.04, 0.06, 'square'); } };
const latchOpen = () => { const t = ac.currentTime; burst(t, 0.03, 'bandpass', 2400, 5, 0.14); tone(t, 500, 380, 0.05, 0.08, 'square'); glass(t + 0.25, 88, 0.04, 2.6, 0.9); };
const lick = () => { const t = ac.currentTime; burst(t, 0.12, 'bandpass', 1200, 2, 0.04); burst(t + 0.2, 0.1, 'bandpass', 1400, 2, 0.03); };
const gustSnd = () => { const t = ac.currentTime, s = ac.createBufferSource(); s.buffer = noiseBuf; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.8; f.frequency.setValueAtTime(300, t); f.frequency.linearRampToValueAtTime(900, t + 1.2); f.frequency.linearRampToValueAtTime(400, t + 2.6); const e = ac.createGain(); e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(0.09, t + 1.1); e.gain.linearRampToValueAtTime(0.0001, t + 2.7); s.connect(f).connect(e).connect(master); s.start(t); s.stop(t + 2.8); };

// ---------- CẢNH: lật trang bốn ----------
SC.trang4 = {
  enter() { this.t0 = performance.now(); this.ready = false; this.zoom = 0; paperFlip(1); hushAll(A3, 3); moChuong(60); myraStart(); loadMus('dreamsand'); keLoad(['M4-01', 'M4-02', 'M4-03', 'M4-04', 'M4-05', 'M4-06', 'M4-07', 'M4-08', 'M4-09', 'M4-10', 'M4-11', 'M4-12']); setTimeout(() => { this.ready = true; hints(['chạm vào trang tranh'], 3); }, FAST ? 300 : 2600); },
  draw(c, now, dt) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save();
    if (this.zoom > 0) { const z = 1 + ease(this.zoom) * 2.4; c.translate(SX + PW / 2, 420); c.scale(z, z); c.translate(-(SX + PW / 2), -420); }
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const a = smooth(0.4, 1.6, t);
    text(c, 'Đêm thứ hai · trang bốn', SX - PW / 2, PY0 + 150, 32, 0.7 * a, 'center', '58,40,34');
    text(c, 'Chiếc tất bên cửa sổ', SX - PW / 2, PY0 + 214, 50, 0.92 * a, 'center', '58,40,34', SERIF);
    inkLine(c, [[SX - PW / 2 - 70, PY0 + 246], [SX - PW / 2 + 70, PY0 + 246]], 1.6, `rgba(58,42,34,${0.6 * a})`);
    text(c, 'thị trấn Myra ven biển, thế kỷ thứ tư', SX - PW / 2, PY0 + 294, 26, 0.6 * a, 'center', '58,40,34');
    if (!tranh20(c, 'trang4', t, now)) {
    // tranh phác: dãy mái ngói, một bóng nhỏ trùm mũ trên mái
    const k = smooth(0.8, 3.2, t), d = (pts, a0, a1, sz) => { const u = clamp((k - a0) / (a1 - a0), 0, 1); if (u > 0) inkLine(c, pts.slice(0, Math.max(2, Math.floor(pts.length * u))), sz, PAPER_INK, a0 * 9); };
    d([[SX + 40, 560], [SX + 90, 520], [SX + 210, 520], [SX + 250, 556], [SX + 290, 500], [SX + 430, 500], [SX + 480, 548]], 0, 0.45, 2.4);
    d([[SX + 60, 560], [SX + 60, 660]], 0.3, 0.5, 2); d([[SX + 240, 556], [SX + 240, 660]], 0.35, 0.55, 2); d([[SX + 460, 548], [SX + 460, 660]], 0.4, 0.6, 2);
    d([[SX + 120, 590], [SX + 180, 590], [SX + 180, 636], [SX + 120, 636], [SX + 120, 590]], 0.45, 0.7, 1.8); d([[SX + 320, 580], [SX + 390, 580], [SX + 390, 630], [SX + 320, 630], [SX + 320, 580]], 0.5, 0.75, 1.8);
    for (let i = 0; i < 8; i++) d([[SX + 60 + i * 55, 420 + (i % 3) * 20], [SX + 50 + i * 55, 444 + (i % 3) * 20]], 0.55 + i * 0.02, 0.7 + i * 0.02, 1.2);
    if (k > 0.6) { c.globalAlpha = smooth(0.6, 1, k); drawGac(c, SX + 360, 500, 0.3, { litSide: 1 }); halo(c, SX + 376, 478, 46, '255,170,205', 0.5); c.globalAlpha = 1; }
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
    setTimeout(() => go('myra', 1400), 1200);
  },
};

// ---------- nền: trời mưa, biển, vách núi có mộ đá, dãy mái bên kia phố ----------
let BG4 = null;
function bakeM4() {
  seed = 74; BG4 = {};
  const [sky, s] = layer(); BG4.sky = sky;
  const gr = s.createLinearGradient(0, 0, 0, 520); gr.addColorStop(0, P4.sky); gr.addColorStop(1, P4.sky2); s.fillStyle = gr; s.fillRect(0, 0, W, H);
  for (let k = 0; k < 7; k++) { const cx = rnd() * W, cy = 60 + rnd() * 200; s.globalAlpha = 0.5; paint(s, curve(oval(cx, cy, 200 + rnd() * 200, 30 + rnd() * 20, 14, 0.2, k), true, 4), '#232a4a'); s.globalAlpha = 1; } // mây mưa
  halo(s, 1240, 150, 160, '200,210,255', 0.25); // trăng sau mây
  const [far, f] = layer(3400, H); BG4.far = far;
  paint(f, [[0, 300], [3400, 300], [3400, H], [0, H]], P4.sea); // biển
  for (let k = 0; k < 40; k++) { const x = rnd() * 3400, y = 306 + rnd() * 80; f.globalAlpha = 0.4; inkLine(f, [[x, y], [x + 30 + rnd() * 40, y]], 1.6, P4.seaLit, k); f.globalAlpha = 1; }
  // vách núi bên trái có mộ đá Lycia khoét vào: mặt tiền đền nhỏ, mái tam giác
  const cl = curve([[0, 120], [180, 110], [420, 150], [640, 230], [820, 300], [900, 340], [0, 360]], true, 6); paint(f, cl, P4.cliff); inkLine(f, cl, 2.4, '#14102a');
  [[120, 230, 60], [250, 214, 52], [380, 250, 56], [520, 268, 44], [190, 300, 40]].forEach(([x, y, w], j) => {
    boxInk(f, x - w / 2, y, w, w * 0.8, '#302c48', 1.4); paint(f, [[x - w / 2 - 6, y - w * 0.8], [x, y - w * 1.15], [x + w / 2 + 6, y - w * 0.8]], '#302c48'); inkLine(f, [[x - w / 2 - 6, y - w * 0.8], [x, y - w * 1.15], [x + w / 2 + 6, y - w * 0.8]], 1.6, INK, j);
    boxInk(f, x - w / 6, y, w / 3, w * 0.5, '#100c1a', 1.2); inkLine(f, [[x - w / 2 + 6, y - w * 0.4], [x + w / 2 - 6, y - w * 0.4]], 1, '#24203a');
  });
  [[2380, 1], [2470, 0.8], [2760, 0.9], [3050, 0.7]].forEach(([x, k], j) => { const y = 312; paint(f, curve([[x - 34 * k, y - 4], [x + 34 * k, y - 4], [x + 26 * k, y + 6], [x - 26 * k, y + 6]], true, 3), '#141a30'); inkLine(f, [[x, y - 4], [x, y - 64 * k]], 1.6, '#141a30'); inkLine(f, [[x - 18 * k, y - 50 * k], [x + 18 * k, y - 50 * k]], 1.2, '#141a30'); if (j % 2 === 0) halo(f, x + 10, y - 10, 12, '255,190,120', 0.6); }); // thuyền neo ở cảng
  // ngọn hải đăng nhỏ ở cảng xa
  boxInk(f, 2600, 300, 16, 50, '#3a3654', 1.4); halo(f, 2608, 246, 40, '255,200,140', 0.5);
  const [mid, m] = layer(3400, H); BG4.mid = mid; // dãy mái bên kia phố (người gác đèn lướt trên đây)
  let x = 0; while (x < 3400) { const w = 160 + rnd() * 160, e = 360 + rnd() * 30; boxInk(m, x, H, w, H - e, '#2e2a44', 2); const rp = [[x - 10, e], [x + 20, e - 40], [x + w - 20, e - 40], [x + w + 10, e]]; paint(m, rp, '#4a2a2e'); for (let k = 0; k < 4; k++) inkLine(m, [rp[k], rp[(k + 1) % 4]], 2, INK, k, false); if (rnd() > 0.4) { const wx = x + 30 + rnd() * (w - 70), wy = e + 40; m.fillStyle = '#e0a060'; m.fillRect(wx, wy, 14, 16); halo(m, wx + 7, wy + 8, 26, '255,170,90', 0.3); } x += w + 4; }
  BG4.midRoof = (wx) => 335; // đỉnh mái trung bình cho vệt đèn lướt
}

// ---------- CẢNH: trên mái ngói Myra ----------
function setP4(p) { M4.phase = p; nudge(); }
function canDrop(i, now) {
  if (i === 0) return dogBreath(now).rest;
  if (i === 1) return gustK(now) > 0.55;
  return M4.shut > 0.9;
}
SC.myra = {
  enter() {
    if (!BG4) bakeM4(); myraStart(); setP4('vao'); M4.gust.next = performance.now() + 4000;
    (async () => { await waitMs(1200); await keP('M4-01'); await keP('M4-02', { khi: { 1: () => { M4.canWalk = true; } } }); if (M4.at < 0) hints(['giữ và kéo ngón tay sang phải để đi trên mái'], 4); ke('M4-03'); })();
  },
  draw(c, now, dt) {
    if (!BG4) bakeM4();
    let walking = false;
    const at = M4.done.indexOf(0), lim = at < 0 ? W4 - 300 : H4[at].x + 40;
    if (M4.hold && M4.canWalk && !M4.drag) M4.tx = M4.cam + clamp(M4.hold[0], 200, 1400) + (M4.hold[0] > 800 ? 300 : -100);
    if (M4.canWalk && !M4.fly) { const dx = Math.min(M4.tx, lim) - M4.wx; if (Math.abs(dx) > 3) { walking = true; M4.wx += Math.sign(dx) * Math.min(Math.abs(dx), 150 * dt); } }
    M4.wx = clamp(M4.wx, H4[0].x - H4[0].w / 2 + 50, H4[2].x + H4[2].w / 2 - 50); // chỉ đi trên mái ngói
    if (walking) { M4.step += dt * 8; if (Math.floor(M4.step / Math.PI) !== M4.lastStep) { M4.lastStep = Math.floor(M4.step / Math.PI); const t = ac.currentTime; burst(t, 0.04, 'bandpass', 2200, 2, 0.06); tone(t, 900, 700, 0.01, 0.04, 'triangle'); } } // bước trên ngói: lách cách khẽ
    M4.cam = clamp(lerp(M4.cam, M4.wx - 620, Math.min(1, dt * 3)), 0, W4 - W);
    // tới trên một ngôi nhà
    if (at >= 0 && Math.abs(M4.wx - H4[at].x) < 60 && !M4.said['n' + at]) {
      M4.said['n' + at] = 1; M4.at = at;
      if (at === 0) ke('M4-04', () => M4.inside[0] || hints(['nhìn bụng chú chó: lúc bụng nằm yên hẳn thì kéo quả cam từ túi thả vào ô cửa'], 6));
      if (at === 1) ke('M4-06', () => M4.inside[1] || hints(['chờ gió biển làm ngọn nến lụi xuống rồi thả quả cam'], 6));
      if (at === 2) { M4.canTapLatch = true; ke('M4-08', () => { if (M4.canTapLatch) hints(['chạm vào then cửa'], 3); }); }
    }
    // gió biển
    if (now > M4.gust.next) { M4.gust.t0 = now; M4.gust.next = now + (FAST ? 3000 : R(5200, 7800)); gustSnd(); }
    const gk = gustK(now);
    if (A4.rain) A4.rain.g.gain.setTargetAtTime((0.025 + gk * 0.03) * (KE.on ? 0.6 : 1), ac.currentTime, 0.4);
    if (A4.sea) { const sw = Math.max(0, Math.sin(now * 0.0009)); A4.sea.g.gain.setTargetAtTime(sw * sw * 0.035 * (KE.on ? 0.5 : 1) * (M4.mus ? 0.3 : 1), ac.currentTime, 0.8); }
    if (Math.random() < dt * 6) patter();
    // nhịp thở chú chó: một hơi khẽ khi hít vào (chỉ cho cảm xúc, gợi ý nằm ở hình)
    if (M4.at === 0 && !M4.done[0]) { const p = ((now / 1000) % 3.8) / 3.8; if (p < 0.05 && !M4.br) { M4.br = 1; burst(ac.currentTime, 0.9, 'bandpass', 500, 1, 0.012); } if (p > 0.5) M4.br = 0; }
    // ---- vẽ ----
    const LP = lkPose(now);
    if (LP && LP.walk < 1) M4.wx = lerp(M4.peek0, H4[0].x - 10, ease(LP.walk));
    c.save();
    if (LP && LP.zoom > 0) { const w0 = winOf(0), zx = w0.x + w0.w / 2 - M4.cam, zy = w0.y - w0.h - 30, z = 1 + 0.5 * ease(LP.zoom); c.translate(zx, zy); c.scale(z, z); c.translate(-zx, -zy); }
    if (!nenMyra20(c)) { c.drawImage(BG4.sky, 0, 0);
    const of = -((M4.cam * 0.2) % 3400 + 3400) % 3400; c.drawImage(BG4.far, of, 0); c.drawImage(BG4.far, of + 3400, 0);
    const om = -((M4.cam * 0.5) % 3400 + 3400) % 3400; c.drawImage(BG4.mid, om, 0); c.drawImage(BG4.mid, om + 3400, 0); }
    // người gác đèn lướt qua dãy mái bên kia
    if (M4.gac >= 0) { const u = (now - M4.gac) / 2200; if (u < 1) { const gx = lerp(1500, 200, ease(u)), gy = 352; for (let k = 0; k < 6; k++) { c.globalAlpha = (1 - k / 6) * 0.5 * (1 - smooth(0.85, 1, u)); inkLine(c, [[gx - 20 + k * 40, gy - 40], [gx + 20 + k * 40, gy - 40]], 6 - k * 0.8, '#ffc0d8', k); } c.globalAlpha = 1; drawGac(c, gx, gy, 0.45, { look: -1, litSide: -1, step: now * 0.02, wind: 0.6, lean: -0.2 }); drawLantern(c, gx - 22, gy - 40, 0.45, '255,170,205', 1); halo(c, gx - 22, gy - 40, 80, '255,170,205', 0.7); } }
    // nhà hàng xóm hai đầu (mái thấp hơn)
    [[150, 300, 470], [2550, 320, 450]].forEach(([x, w, e], q9) => { const hx = x - M4.cam; if (co20('d4')) { if (hx > -500 && hx < W + 60) lop9(c, 'e4ben' + q9, hx, 0); return; } boxInk(c, hx, 1000, w, 1000 - e, P4.wallSh, 3); const rp = [[hx - 16, e], [hx + 24, e - 56], [hx + w - 24, e - 56], [hx + w + 16, e]]; paint(c, rp, P4.tileSh); for (let k = 0; k < 4; k++) inkLine(c, [rp[k], rp[(k + 1) % 4]], 3, INK, k, false); });
    H4.forEach((h, i) => { const hx = h.x - M4.cam; if (hx > -500 && hx < W + 500) drawHouse4(c, i, hx, now); });
    { const x0 = H4[1].x + 200 - M4.cam, x1 = H4[2].x - 200 - M4.cam, y0 = H4[1].eave + 40; if (x1 > -100 && x0 < W + 100) { // dây phơi vải vắt giữa hai nhà
      const sag = (u) => y0 + Math.sin(u * Math.PI) * 26; inkLine(c, Array.from({ length: 12 }, (_, q) => [lerp(x0, x1, q / 11), sag(q / 11)]), 1.4, '#2a2238');
      [[0.3, '#7a5a8a', 46], [0.58, '#8a6a4a', 38], [0.8, '#5a6a8a', 30]].forEach(([u, col, hh], q) => { const cx = lerp(x0, x1, u), cy = sag(u), sw = Math.sin(now * 0.002 + q) * 4 + gk * 10; if (co20('d4')) { c.save(); c.translate(cx, cy); c.transform(1, 0, sw / hh, 1, 0, 0); lop9(c, 'e4vai' + q); c.restore(); return; } blob(c, [[cx - 16, cy], [cx + 16, cy], [cx + 16 + sw, cy + hh], [cx - 16 + sw, cy + hh]], col, 1.8, INK, q, 1); }); } }
    if (!M4.drip) M4.drip = []; if (Math.random() < dt * 5) { const h = H4[Math.floor(Math.random() * 3)]; M4.drip.push({ x: h.x - h.w / 2 - 20 + Math.floor(Math.random() * 30) * 24 + 12, y: h.eave + 6, v: 0 }); }
    c.fillStyle = 'rgba(200,210,245,.55)'; M4.drip = M4.drip.filter((d) => { d.v += 1400 * dt; d.y += d.v * dt; const sx = d.x - M4.cam; c.beginPath(); c.ellipse(sx, d.y, 1.6, 3.6, 0, 0, 6.283); c.fill(); return d.y < 1000; }); // giọt mưa rơi từ đầu ngói
    // bé tím trên mái (cúi xuống mép mái khi thả quà)
    const ex = M4.wx - M4.cam, ey = roofY(M4.wx), duck = M4.duck;
    M4.duckS = lerp(M4.duckS || 0, M4.duck, Math.min(1, dt * 7)); const dk = M4.duckS;
    const fl = LP ? LP.flip : 0, eave0 = H4[0].eave;
    const aUp = 1 - smooth(0.22, 0.42, fl), aDn = smooth(0.22, 0.42, fl);
    if (aUp > 0) { c.globalAlpha = aUp; // đứng (hoặc khom người dần khi sắp nằm xuống / khi thả quà)
      const f3 = Math.min(1, fl / 0.4), sq = 1 - Math.max(dk * 0.12, f3 * 0.25), ln = dk * 0.18 + f3 * 0.3;
      c.save(); c.translate(ex, ey + (walking ? -Math.abs(Math.sin(M4.step)) * 4 : 0)); c.rotate(ln); c.scale(1 + (1 - sq) * 0.5, sq);
      drawEm(c, 0, 0, 0.9, { look: 0.5 + dk * 0.4 + Math.min(fl, 0.4), step: walking ? M4.step : 0, wind: 0.2 + gk * 0.4, lit: 0.3 });
      c.restore(); c.globalAlpha = 1;
    }
    if (aDn > 0) { c.globalAlpha = aDn; // nằm sấp trên mái: hai tay bám mép mái, chỉ thò cái đầu lộn ngược xuống, nơ rủ xuống
      const k = ease(clamp((fl - 0.22) / 0.78, 0, 1)), px = ex + 4;
      c.save(); c.beginPath(); c.rect(px - 200, eave0 + 2, 400, 300); c.clip();
      c.translate(px, eave0 - 46 - (1 - k) * 40); c.rotate(Math.PI + (LP ? LP.wig : 0));
      drawEm(c, 0, 0, 0.9, { look: 0, closed: LP && LP.shut, wind: 0.5 });
      c.restore();
      [[-30], [30]].forEach(([dx], q) => blob(c, curve(oval(px + dx, eave0 + 2 + (1 - k) * -8, 9, 7, 10), true, 3), '#8a6ac0', 2.2, INK, q, 3)); // hai bàn tay bám mép ngói
      c.globalAlpha = 1;
    }
    // túi cam vắt bên hông (khi nằm thì đặt cạnh trên mái)
    {
    const bx = fl < 0.3 ? ex - 40 : ex - 70, by = fl < 0.3 ? ey - 30 : eave0 - 26;
    const veTui = () => co20('d4') ? lop9(c, 'e4tui', bx, by) : blob(c, curve([[bx - 22, by - 10], [bx + 20, by - 12], [bx + 26, by + 20], [bx, by + 30], [bx - 26, by + 18]], true, 4), '#6a4a3a', 2.4, INK, 1, 4); if (!co20('d4')) veTui();
    for (let k = 0; k < M4.bag - (M4.drag || M4.fly ? 1 : 0); k++) orangeAt(c, bx - 10 + k * 11, by - 12 - (k % 2) * 4, 0.6); if (co20('d4')) veTui();
    }
    // quả cam đang kéo / đang bay
    if (M4.drag) orangeAt(c, M4.drag[0], M4.drag[1], 1);
    if (M4.fly) { const f = M4.fly, u = clamp((now - f.t0) / f.ms, 0, 1), fx = lerp(f.a[0], f.b[0], u), fy = lerp(f.a[1], f.b[1], u) - Math.sin(u * Math.PI) * f.arc; orangeAt(c, fx - M4.cam * f.world, fy, 1 - u * 0.3); if (u >= 1) { const cb = f.cb; M4.fly = null; cb(); } }
    if (LP && LP.tongue > 0.05 && M4.tongueAt) { const [tx, ty] = M4.tongueAt, L = 26 * LP.tongue; blob(c, curve([[tx - 6, ty + 2], [tx - 7, ty - L * 0.6], [tx - 2, ty - L], [tx + 5, ty - L * 0.9], [tx + 6, ty + 2]], true, 4), '#e87a90', 1.6, INK, 2, 4); }

    mua20(c, now);
    // mưa xiên theo gió
    c.strokeStyle = 'rgba(190,200,240,.32)'; c.lineWidth = 1.4; c.beginPath();
    const sl = 0.18 + gk * 0.55;
    M4.rain.forEach((d) => { d.y += d.v * dt; d.x += d.v * dt * sl; if (d.y > 980) { d.y = -20; d.x = Math.random() * 1900 - 200; } if (d.x > 1700) d.x -= 1900; c.moveTo(d.x, d.y); c.lineTo(d.x - d.l * sl, d.y - d.l); });
    c.stroke();
    const lights = [{ x: ex, y: ey - 60, r: 200, a: 0.6 }, { x: 1240, y: 150, r: 500, a: 0.3 }];
    H4.forEach((h, i) => { const w = winOf(i); if (i < 2 || M4.shut > 0.3) lights.push({ x: w.x + w.w / 2 - M4.cam, y: w.y - w.h / 2, r: 260 * (i === 1 ? 1 - gk * 0.6 : 1), a: 0.85 }); });
    darkness(c, 0.5, lights, '6,8,24');
    c.restore();
    if (M4.end) { c.fillStyle = `rgba(255,236,210,${smooth(0, 1, M4.end) * 0.9})`; c.fillRect(-400, -400, W + 800, H + 800); }
    vignette(c, 0.6); grain(c, 0.45);
  },
  down(p) {
    const ex = M4.wx - M4.cam, ey = roofY(M4.wx), i = M4.at;
    if (i >= 0 && !M4.done[i] && !M4.fly && M4.bag > 0 && Math.abs(M4.wx - H4[i].x) < 120 && dist(p, [ex - 40, ey - 30]) < 110 * TAY && !M4.inside[i] && (i < 2 || M4.shut > 0.9)) { M4.drag = p; hintsOff(); return; }
    M4.hold = p;
  },
  move(p, b) { if (M4.drag && b) M4.drag = p; else if (b) M4.hold = p; },
  up(p) {
    M4.hold = null; M4.tx = M4.wx;
    if (!M4.drag) return false;
    const i = M4.at, w = winOf(i), wr = { x: w.x - M4.cam - 40, y: w.y - w.h - 60, w: w.w + 80, h: w.h + 100 }, from = M4.drag; M4.drag = null;
    if (!inR(from, wr)) return true; // thả ngoài ô cửa: cam về túi
    const now = performance.now();
    M4.duck = 1; setTimeout(() => { M4.duck = 0; }, 1400);
    if (!canDrop(i, now)) { // chưa đúng lúc: bé rụt lại, cam về túi
      if (i === 0) { M4.dog.wake = 0.4; setTimeout(() => { M4.dog.wake = 0; }, 900); hints(['chú chó cựa mình rồi… chờ bụng nó nằm yên hẳn'], 2); }
      else hints(['nến còn sáng quá… chờ cơn gió tiếp theo'], 2);
      return true;
    }
    M4.canWalk = false; M4.bag--;
    const tgt = i === 0 ? [w.x + 30, w.y - 24] : i === 1 ? [w.x + 82, w.y - 48] : [w.x + w.w / 2, w.y - 10];
    M4.fly = { a: [from[0] + M4.cam, from[1]], b: tgt, t0: now, ms: 800, arc: 60, world: 1, cb: () => this.landed(i) };
    return true;
  },
  landed(i) {
    thud();
    if (i === 0) {
      M4.inside[0] = 1; hintsOff(); keQua('M4-04');
      (async () => {
        await waitMs(500); M4.peek0 = M4.wx; M4.lk = performance.now(); M4.licked = 0;
        setTimeout(() => ke('M4-05', null, { ngay: 1 }), 300);
        const tk = () => { const t = (performance.now() - M4.lk) / 1000; if (t > 2.05 && !M4.sn) { M4.sn = 1; burst(ac.currentTime, 0.12, 'bandpass', 900, 3, 0.04); burst(ac.currentTime + 0.18, 0.12, 'bandpass', 900, 3, 0.04); } if (t > 3.3 && !M4.licked) { M4.licked = 1; lick(); const a = ac.currentTime + 0.15; glass(a, 86, 0.03, 1.2, 0.7); glass(a + 0.12, 90, 0.025, 1.2, 0.7); } if (t < 7) requestAnimationFrame(tk); else { M4.lk = 0; M4.done[0] = 1; M4.canWalk = true; hints(['đi tiếp sang mái nhà bên cạnh'], 3); } }; tk();
      })();
    } else if (i === 1) {
      M4.inside[1] = 1; M4.done[1] = 1;
      hintsOff(); ke('M4-07', () => { if (M4.at < 2) hints(['đi tiếp sang mái nhà cuối'], 3); }, { ngay: 1, khi: { 1: () => { M4.canWalk = true; } } });
    } else {
      M4.inside[2] = 1; M4.done[2] = 1; hintsOff();
      M4.mus = playMus('dreamsand', 0.6, 3, 62);
      (async () => { await keP('M4-10', { ngay: 1 }); await waitMs(2400); const t0 = performance.now(); const tk = () => { M4.end = Math.min(1, (performance.now() - t0) / 2600); if (M4.end < 1) requestAnimationFrame(tk); }; tk(); await waitMs(2400); go('het4', 1600); })();
    }
  },
  tap(p) {
    if (M4.at === 2 && M4.canTapLatch && M4.shut < 0.5 && M4.gac < 0) {
      const w = winOf(2); if (!inR(p, { x: w.x - M4.cam - 30, y: w.y - w.h - 20, w: w.w + 60, h: w.h + 40 })) return;
      rattle(); hintsOff(); M4.canTapLatch = false; keQua('M4-08');
      (async () => {
        await waitMs(900); M4.gac = performance.now(); whoosh(0);
        await waitMs(1600); latchOpen(); const t0 = performance.now(); const tk = () => { const u = (performance.now() - t0) / 1200; M4.latch = Math.min(1, u); M4.latchGlint = Math.max(0, 1 - Math.abs(u - 0.5) * 2); M4.shut = smooth(0.8, 2.2, u); if (u < 2.2) requestAnimationFrame(tk); }; tk();
        await keP('M4-09', { ngay: 1 }); if (!M4.inside[2] && !M4.drag) hints(['kéo quả cam cuối cùng thả vào ô cửa'], 4);
      })();
    }
  },
};

// ---------- CẢNH: sáng hôm sau, trang sách ----------
const MUC_HONG_3 = ['Đêm mai, nhớ nhìn qua ô cửa kính…', 'có một cái cây không bao giờ rụng lá.'];
SC.het4 = {
  enter() { this.t0 = performance.now(); this.r = []; hushAll(A4, 4); (async () => { await waitMs(1400); await keP('M4-11'); await waitMs(400); ke('M4-12'); })(); LUU.set('m4', Date.now()); LUU.set('dem2', Date.now()); },
  draw(c, now, dt) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const ln = (s, at, y, size, a = 0.85, font = HAND) => text(c, s, SX - PW / 2, y, size, a * smooth(at, at + 1.2, t), 'center', '58,40,34', font);
    ln('Chiếc tất bên cửa sổ', 0.4, PY0 + 110, 42, 0.9, SERIF);
    ln('Ông Nicholas, giám mục thành Myra,', 1.6, PY0 + 190, 26);
    ln('lặng lẽ để quà qua cửa sổ nhà nghèo.', 1.9, PY0 + 226, 26);
    ln('Quà rơi vào chiếc tất hong bên bếp lửa.', 2.2, PY0 + 262, 26);
    ln('Từ ông, người ta kể về một vị khách', 3.6, PY0 + 330, 26);
    ln('đến trong đêm, không để lại tên:', 3.9, PY0 + 366, 26);
    ln('Ông Già Noel.', 4.2, PY0 + 402, 28, 0.95);
    // trang phải: bức tường nắng sớm, ba chiếc tất căng tròn, bóng mũ và túi quà thoáng rồi tan
    const k = smooth(1, 4.5, t), hx = SX + PW / 2, hy = PY1 - 160;
    if (!tranh20(c, 'het4', t, now)) {
    c.globalAlpha = k;
    const sq = (pts, col, sz) => { paint(c, pts, col); for (let q = 0; q < 4; q++) inkLine(c, [pts[q], pts[(q + 1) % 4]], sz, PAPER_INK, q, false); };
    sq([[hx - 200, hy + 70], [hx - 200, hy - 250], [hx + 200, hy - 250], [hx + 200, hy + 70]], '#e8d8b8', 2);
    sq([[hx - 60, hy - 200], [hx + 60, hy - 200], [hx + 60, hy - 90], [hx - 60, hy - 90]], '#f6e6b0', 2); // ô cửa nắng
    c.globalAlpha = k * 0.35; paint(c, [[hx - 60, hy - 90], [hx + 60, hy - 90], [hx + 110, hy + 60], [hx - 20, hy + 60]], '#f6e0a0'); c.globalAlpha = k; // vệt nắng hắt xuống
    inkLine(c, [[hx, hy - 200], [hx, hy - 90]], 1.6, PAPER_INK); inkLine(c, [[hx - 60, hy - 145], [hx + 60, hy - 145]], 1.6, PAPER_INK);
    inkLine(c, [[hx - 150, hy - 40], [hx + 150, hy - 42]], 1.6, PAPER_INK);
    [[hx - 90, '#b85a5a'], [hx, '#6a7aa0'], [hx + 90, '#a08a5a']].forEach(([sx, col], j) => { blob(c, curve([[sx - 12, hy - 40], [sx + 12, hy - 40], [sx + 16, hy + 4], [sx + 30, hy + 18], [sx + 24, hy + 30], [sx - 8, hy + 26], [sx - 16, hy - 6]], true, 4), col, 2, PAPER_INK, j, 4); orangeAt(c, sx, hy - 46, 0.7); });
    }
    const sh = smooth(6, 8, t) * (1 - smooth(12, 15, t));
    if (sh > 0) { // bóng ông Già Noel trên tường nắng: mũ chóp gập có quả bông, túi quà trên vai
      if (!SC.het4.bong) { const [lc, l] = layer(); SC.het4.bong = lc; const c = l; const sx = hx + 130, sy = hy - 196, col = '#4a3a4a';
      paint(c, curve(oval(sx - 44, sy + 34, 34, 40, 14, 0.04, 1), true, 4), col); // túi quà sau vai
      paint(c, curve([[sx - 60, sy + 2], [sx - 50, sy - 8], [sx - 38, sy + 4]], true, 3), col); // nút buộc miệng túi
      paint(c, curve([[sx - 26, sy + 20], [sx + 24, sy + 20], [sx + 38, sy + 80], [sx + 44, sy + 136], [sx - 40, sy + 136], [sx - 34, sy + 80]], true, 6), col); // áo choàng
      paint(c, curve(oval(sx, sy, 19, 19, 14), true, 4), col); // đầu
      paint(c, curve([[sx - 14, sy + 8], [sx + 16, sy + 8], [sx + 10, sy + 34], [sx, sy + 40], [sx - 10, sy + 32]], true, 4), col); // râu
      paint(c, curve([[sx - 22, sy - 8], [sx + 22, sy - 10], [sx + 12, sy - 40], [sx + 30, sy - 54], [sx + 44, sy - 44], [sx + 28, sy - 38], [sx + 4, sy - 34]], true, 6), col); // mũ chóp gập
      paint(c, curve(oval(sx + 46, sy - 42, 7, 7, 10), true, 3), col); } // quả bông
      if (co20('tr-het4')) bongMu20(c, 985, 545, k * sh, now); else { c.globalAlpha = k * sh * 0.38; c.drawImage(SC.het4.bong, 0, 0); }
    }
    c.globalAlpha = 1;
    darkness(c, 0.45, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX, y: 430, r: 820, a: 0.9 }], '6,4,12');
    if (t > 17) { // hết đêm thứ hai: dòng mực hồng hẹn đêm sau
      const a = smooth(17, 18.5, t);
      text(c, 'Hết đêm thứ hai', SX + PW / 2, Math.max(PY0 + 70, 34 - OY / S), 28, 0.8 * a, 'center', '58,40,34', SERIF);
      text(c, MUC_HONG_3[0], SX - PW / 2, PY1 - 110, 24, 0.9 * smooth(18.5, 20, t), 'center', '200,90,130');
      text(c, MUC_HONG_3[1], SX - PW / 2, PY1 - 76, 24, 0.9 * smooth(19.2, 20.7, t), 'center', '200,90,130');
    }
    if (t > 21) {
      const a = smooth(21, 22.2, t), yb = Math.min(H, keView().bot) - 30;
      c.fillStyle = `rgba(6,4,12,${0.6 * a})`; c.fillRect(-400, yb - 60, W + 800, 400);
      c.save(); c.globalAlpha = a; text(c, 'đêm sau', 690, yb - 6, 28, 0.85, 'center', '255,214,170'); text(c, 'về nhà', 910, yb - 6, 26, 0.6); c.restore();
      this.r = [{ x: 600, y: yb - 50, w: 180, h: 80, f: () => demSau(3, 'trang5') }, { x: 830, y: yb - 50, w: 160, h: 80, f: () => location.assign('../../home/') }];
    }
    vignette(c, 0.6); grain(c, 0.4);
  },
  tap(p) { const r = (this.r || []).find((x) => inR(p, x)); if (r) r.f(); },
};
