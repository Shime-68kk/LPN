'use strict';
// TRANG CUỐI · 23 GIỜ 38 · ĐÊM 24/12
// Hai ô cửa ở hai thành phố, ngăn bởi một vạch tối. Bậu cửa có đủ tám mảnh: bên trái lửa, ngôi sao, hang đá, chiếc tất (và bé tím);
// bên phải chiếc đèn lồng hồng, cành thông, bài hát, tấm thiệp, ngọn nến bình yên.
// Trước 23:38: cửa tối, "Chờ tới 23 giờ 38." Sau đó mỗi người chạm ô cửa của mình trên máy của mình (Firebase lpn/players/{ai}/noel2338).
// Ai chạm trước thì ô mình sáng quầng ấm, "Còn thiếu một người…". Người kia vừa mở trang thì ô bên kia hắt đèn phòng mờ.
// Chờ lâu (3 phút) thì có nút "Gửi ánh đèn chờ": người chạm trước đi ngủ được, đèn vẫn giữ cho người kia. Không bao giờ thua.
// Đủ hai người: hai cây thông cùng sáng, vạch tối tan, đèn lồng bừng lên rồi hiện thành bé hồng cầm đèn quay sang bé tím,
// tám đoạn người gác đèn lướt lại (giờ đèn hồng, cái bóng là bé hồng) → ba dòng chữ → "Still Dream" trọn bài → trang thư + danh đề.
// Chữ trong cảnh: nháp Claude, chờ anh Quang duyệt.

const GIO9 = Date.parse('2026-12-18T00:00:00+07:00'); // giờ hẹn cũ 24/12 23:38; 18/12 anh Quang mở luôn, không chờ
const NGAY0 = Date.parse('2026-08-06T23:38:58+07:00');
const DB9 = 'https://yeult-diary-default-rtdb.asia-southeast1.firebasedatabase.app/lpn/players/';
// Lời thật của anh Quang cho lá thư cuối (để trống thì lá thư chỉ ghép những dòng mực hồng).
const THU_ANH = [];
const P9 = { warm: '255,200,120', pink: '255,170,205', sill: 566 };
const WIN9 = [{ x: 170, y: 110, w: 500, h: 450 }, { x: 930, y: 110, w: 500, h: 450 }];
const M9 = { t0: 0, phase: 'cho', me: 0, lit: [0, 0], ghe: [0, 0], frost: [], fc: [], wipe: null, press: null, pieces: {}, spark: [], net: null, ban: {}, touchAt: 0, giu: 0, nutGiu: 0, ket: 0, msg: '', msgT: 0, mus: null, mus0: 0 };

const ai9 = () => { try { if (localStorage.getItem('lpn:preview') === '1') return null; const w = localStorage.getItem('lpn:who'); return w === 'thuy' || w === 'quang' ? w : null; } catch (e) { return null; } };
const gioToi = () => Date.now() >= GIO9 || Q.get('gio') === '0';
const ngayThu = () => Math.floor((Date.now() - NGAY0) / 864e5) + 1;

// ---------- nối hai máy ----------
const NET9 = {
  who: null, other: null, sim: false, timer: 0,
  start() {
    this.who = ai9(); this.other = this.who === 'quang' ? 'thuy' : this.who === 'thuy' ? 'quang' : null;
    this.sim = !this.who || Q.get('ban') === '1' || (Q.get('gio') === '0' && Q.get('noi') !== '1'); // thử trước giờ: không ghi lên tài khoản thật (?noi=1 để thử nối hai máy)
    M9.me = this.who === 'quang' ? 1 : 0;
    clearInterval(this.timer);
    if (this.sim) return;
    this.put({ o: Date.now() });
    this.poll();
    this.timer = setInterval(() => { if (V.cur !== 'cho2338') return; this.put(M9.touchAt ? { o: Date.now(), t: Date.now() } : { o: Date.now() }); this.poll(); }, 2500);
  },
  stop() { clearInterval(this.timer); },
  put(patch) { if (this.sim || !this.who) return; fetch(DB9 + this.who + '/noel2338.json', { method: 'PATCH', body: JSON.stringify(patch) }).catch(() => {}); },
  poll() {
    if (this.sim || !this.other) return;
    fetch(DB9 + this.other + '/noel2338.json', { cache: 'no-store' }).then((r) => r.json()).then((j) => { M9.ban = j || {}; banDoi(); }).catch(() => {});
  },
};
// người bên kia: đang mở trang? đã chạm (còn đó, hoặc đã gửi ánh đèn chờ, hoặc đã xem xong)?
function banDoi() {
  const b = M9.ban, now = Date.now();
  const ghe = !!(b.o && now - b.o < 15000);
  const cham = !!(b.cham && (b.cham >= GIO9 || Q.get('gio') === '0') && (b.giu || b.xong || (b.t && now - b.t < 15000)));
  const side = 1 - M9.me;
  if (ghe && !M9.ghe[side] && !M9.lit[side]) { M9.ghe[side] = performance.now(); if (M9.phase === 'cho') nhan('Bên kia vừa có người ghé cửa.'); }
  if (!ghe && !cham && M9.ghe[side] && !M9.lit[side]) M9.ghe[side] = 0;
  if (cham && !M9.lit[side]) { M9.lit[side] = performance.now(); denSang(side); if (M9.touchAt) moKet(); else if (M9.phase === 'cho') nhan('Bên kia đã chạm rồi… chỉ còn bàn tay của em.'); }
}
function nhan(s) { M9.msg = s; M9.msgT = performance.now(); }
function denSang(side) { const t = ac.currentTime, x = side ? 1 : -1; glass(t, 76 + side * 3, 0.04, 3, 0.9); glass(t + 0.3, 83 + side * 3, 0.03, 3, 0.9); burst(t, 0.4, 'lowpass', 600, 0.7, 0.05); void x; }

// ---------- vẽ: mặt tường, ô cửa, phòng bên trong ----------
let BG9 = null;
function bakeM9() {
  seed = 91; BG9 = {};
  const [cv, b] = layer(); BG9.nen = cv;
  b.fillStyle = '#0a0a18'; b.fillRect(0, 0, W, H);
  // bên trái: tường vữa cũ; bên phải: tường gạch
  paint(b, [[-40, 0], [800, 0], [800, H], [-40, H]], '#2c2638');
  for (let q = 0; q < 70; q++) { const x = rnd() * 780, y = 80 + rnd() * 800; b.globalAlpha = 0.35; inkLine(b, curve([[x, y], [x + 20 + rnd() * 30, y + rnd() * 6 - 3], [x + 50 + rnd() * 40, y + rnd() * 8 - 4]], false, 4), 1.4, '#3c3448', q); } b.globalAlpha = 1;
  for (let q = 0; q < 6; q++) { const x = 40 + rnd() * 700, y = 620 + rnd() * 200; b.globalAlpha = 0.5; paint(b, curve(oval(x, y, 40 + rnd() * 30, 14 + rnd() * 10, 10, 0.2, q), true, 4), '#252030'); } b.globalAlpha = 1; // mảng vữa bong
  paint(b, [[800, 0], [1640, 0], [1640, H], [800, H]], '#33222a');
  for (let r = 0; r < 34; r++) { const y = 10 + r * 26; for (let x = 800 + (r % 2) * 34; x < 1640; x += 68) { const pts = [[x + 2, y + 2], [x + 64, y + 2], [x + 64, y + 23], [x + 2, y + 23]]; paint(b, pts, rnd() > 0.5 ? '#3c2830' : '#382429'); } }
  b.globalAlpha = 0.6; for (let r = 0; r < 34; r++) inkLine(b, [[800, 8 + r * 26], [1640, 9 + r * 26]], 1.6, '#21151a', r, false); b.globalAlpha = 1;
  // mái hiên phủ tuyết trên đầu hai bức tường
  paint(b, curve([[-40, 0], [800, 0], [800, 58], [600, 66], [300, 60], [-40, 66]], true, 6), '#1c1826'); paint(b, curve([[-40, 50], [200, 70], [420, 62], [640, 74], [800, 64], [800, 84], [560, 92], [300, 86], [-40, 92]], true, 6), '#d8e0f2');
  paint(b, curve([[800, 0], [1640, 0], [1640, 62], [1300, 58], [1000, 66], [800, 60]], true, 6), '#22141c'); paint(b, curve([[800, 60], [1000, 74], [1240, 66], [1460, 76], [1640, 68], [1640, 92], [1300, 96], [1000, 90], [800, 88]], true, 6), '#d8e0f2');
  for (let q = 0; q < 14; q++) { const x = 30 + q * 115 + rnd() * 30, l = 14 + rnd() * 26; paint(b, [[x - 5, 86 + (x > 800 ? 4 : 0)], [x + 5, 86 + (x > 800 ? 4 : 0)], [x, 86 + l]], '#c8d4ec'); } // nhũ băng
  BG9.room = [0, 1].map((i) => roomBake(i));
}
function roomBake(i) { // phòng sau ô cửa (đã thắp): tường, rèm, bàn, khung ảnh
  const r = WIN9[i], [cv, b] = layer(r.w, r.h);
  const gr = b.createLinearGradient(0, 0, 0, r.h); gr.addColorStop(0, i ? '#4a2a2c' : '#3e2c48'); gr.addColorStop(1, i ? '#7a4a36' : '#6a4a58'); b.fillStyle = gr; b.fillRect(0, 0, r.w, r.h);
  if (i) { for (let x = 30; x < r.w; x += 46) { b.globalAlpha = 0.25; inkLine(b, [[x, 0], [x + 2, r.h]], 3, '#3a1e20', x, false); } b.globalAlpha = 1; } // giấy dán tường sọc
  else { for (let q = 0; q < 40; q++) { const x = (q * 53) % r.w, y = ((q * 97) % (r.h - 120)) + 20; b.globalAlpha = 0.3; paint(b, curve(oval(x, y, 5, 5, 6), true, 2), '#8a6a8a'); } b.globalAlpha = 1; } // hoa nhỏ trên tường
  const ty = r.h - 70; // mặt bàn
  paint(b, [[60, ty], [r.w - 60, ty], [r.w - 50, ty + 18], [50, ty + 18]], i ? '#5a3424' : '#4e3040'); edges6(b, [[60, ty], [r.w - 60, ty], [r.w - 50, ty + 18], [50, ty + 18]], 2);
  inkLine(b, [[90, ty + 18], [94, r.h]], 6, INK); inkLine(b, [[r.w - 90, ty + 18], [r.w - 94, r.h]], 6, INK);
  // khung ảnh nhỏ treo tường (chỉ là khung, không có mặt người)
  const fx = i ? 70 : r.w - 150; boxInk(b, fx, 140, 80, 60, i ? '#8a6a4a' : '#7a6a8a', 2); paint(b, [[fx + 10, 130], [fx + 70, 130], [fx + 70, 90], [fx + 10, 90]], '#2a2230');
  // rèm hai bên
  [0, 1].forEach((d) => { const x0 = d ? r.w - 70 : 0; const cur = curve([[x0, 0], [x0 + 70, 0], [x0 + (d ? 40 : 30), r.h * 0.5], [x0 + (d ? 70 : 0) + (d ? 0 : 50), r.h], [x0 + (d ? 20 : 0), r.h]], true, 6); paint(b, cur, i ? '#8a2a34' : '#6a3a7a'); b.globalAlpha = 0.4; for (let q = 1; q < 4; q++) inkLine(b, [[x0 + q * 17, 0], [x0 + q * 17 + (d ? -10 : 10), r.h * 0.8]], 2, INK, q); b.globalAlpha = 1; inkLine(b, cur, 2.4, INK, d, false); });
  return cv;
}
function frost9() { M9.frost = []; M9.fc = []; WIN9.forEach((r) => { const [cv, c] = layer(r.w, r.h); c.fillStyle = 'rgba(118,132,170,0.82)'; c.fillRect(0, 0, r.w, r.h); c.strokeStyle = 'rgba(214,224,248,.5)'; c.lineWidth = 1.2; for (let q = 0; q < 70; q++) { const x = Math.random() * r.w, y = Math.random() * r.h, s = 6 + Math.random() * 8; c.beginPath(); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); } c.stroke(); } M9.frost.push(cv); M9.fc.push(c); }); }

function drawWin9(c, i, now) {
  const r = WIN9[i], lit = M9.lit[i] ? smooth(M9.lit[i], M9.lit[i] + 2500, now) : 0, ghe = M9.ghe[i] ? smooth(M9.ghe[i], M9.ghe[i] + 1800, now) * (1 - lit) : 0;
  const glass = [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]];
  within(c, glass, () => {
    c.fillStyle = '#0c0e1c'; c.fillRect(r.x, r.y, r.w, r.h);
    const a = Math.max(lit, ghe * 0.35); if (a > 0) { c.globalAlpha = a; c.drawImage(BG9.room[i], r.x, r.y); c.globalAlpha = 1; }
    if (ghe > 0) halo(c, r.x + (i ? r.w - 110 : 110), r.y + 70, 140, P9.warm, 0.35 * ghe); // một ngọn đèn phòng vừa bật mờ mờ
    // cây thông nhỏ trên bàn: nến thắp lần lượt khi ô cửa sáng
    const fx = r.x + r.w / 2, fy = r.y + r.h - 70;
    for (let k = 0; k < 3; k++) { const kk = lit ? smooth(M9.lit[i] + 600 + k * 500, M9.lit[i] + 1200 + k * 500, now) : 0; c.save(); c.translate(fx + (k - 1) * 52, fy - (k === 1 ? 6 : 0)); smallFir(c, 0, 0, k === 1 ? 1.8 : 1.25, kk, i && k === 1 ? P8.pink : P8.warm, now); c.restore(); }
    if (lit > 0) halo(c, fx, fy - 80, 260, P9.warm, 0.5 * lit);
    // sương giá phủ kính; đã thắp thì sương ửng ấm
    c.globalAlpha = 0.92 - lit * 0.55; c.drawImage(M9.frost[i], r.x, r.y); c.globalAlpha = 1;
    if (lit > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.07 * lit; c.fillStyle = '#ffb070'; c.fillRect(r.x, r.y, r.w, r.h); c.restore(); }
    // quầng thở khi ô của mình đã chạm mà còn chờ
    if (M9.touchAt && i === M9.me && M9.phase === 'cho') halo(c, r.x + r.w / 2, r.y + r.h / 2, 300 * (1 + 0.06 * Math.sin(now * 0.002)), P9.warm, 0.25);
  });
  // khung gỗ: bốn cạnh + chữ thập ở giữa
  const fw = 22, wood = i ? '#4a2c2a' : '#43324a', woodL = i ? '#6a3e38' : '#5c4466';
  const bar = (x, y, w, h) => { const p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; paint(c, p, wood); paint(c, [[x, y], [x + w, y], [x + w, y + 4], [x, y + 4]], woodL); edges6(c, p, 2.4); };
  bar(r.x - fw, r.y - fw, r.w + fw * 2, fw); bar(r.x - fw, r.y + r.h, r.w + fw * 2, fw * 0.6); bar(r.x - fw, r.y, fw, r.h); bar(r.x + r.w, r.y, fw, r.h);
  bar(r.x + r.w / 2 - 8, r.y, 16, r.h); bar(r.x, r.y + r.h * 0.42 - 8, r.w, 16);
  // bậu đá + tuyết
  const sy = P9.sill, sl = [[r.x - 46, sy], [r.x + r.w + 46, sy], [r.x + r.w + 40, sy + 30], [r.x - 40, sy + 30]];
  paint(c, sl, i ? '#5a4a4e' : '#54505e'); paint(c, [[r.x - 40, sy + 22], [r.x + r.w + 40, sy + 22], [r.x + r.w + 40, sy + 30], [r.x - 40, sy + 30]], '#2a2430'); edges6(c, sl, 2.4);
  paint(c, curve([[r.x - 50, sy + 2], [r.x - 20, sy - 10], [r.x + r.w * 0.3, sy - 8], [r.x + r.w * 0.6, sy - 12], [r.x + r.w + 20, sy - 9], [r.x + r.w + 50, sy + 2]], false, 6).concat([[r.x + r.w + 50, sy + 4], [r.x - 50, sy + 4]]), '#e2e8f6');
  inkLine(c, curve([[r.x - 50, sy + 2], [r.x - 20, sy - 10], [r.x + r.w * 0.3, sy - 8], [r.x + r.w * 0.6, sy - 12], [r.x + r.w + 20, sy - 9], [r.x + r.w + 50, sy + 2]], false, 6), 1.8, '#8a94b4', i, false);
}

// ---------- tám mảnh trên bậu ----------
const MANH9 = [
  { id: 'lua', x: 236 }, { id: 'sao', x: 330 }, { id: 'hang', x: 428 }, { id: 'tat', x: 520 },
  { id: 'canh', x: 1110 }, { id: 'bai', x: 1196 }, { id: 'thiep', x: 1284 }, { id: 'nen', x: 1372 },
];
function drawManh(c, m, now) {
  const y = P9.sill - 6, x = m.x, tp = M9.pieces[m.id] || 0, u = tp ? clamp((now - tp) / 1200, 0, 1) : 1, wob = tp ? Math.sin(u * 18) * (1 - u) : 0;
  c.save(); c.translate(x, y);
  if (m.id === 'lua') { // đĩa sắt nhỏ đựng than hồng
    const f = 0.8 + 0.2 * Math.sin(now * 0.007) + (tp ? (1 - u) * 0.6 : 0);
    halo(c, 0, -14, 60, '255,140,70', 0.4 * f);
    blob(c, [[-30, -10], [30, -10], [24, 2], [-24, 2]], '#2a2630', 2.4, INK, 1, 3);
    [[-12, -16, 11], [6, -18, 12], [16, -12, 8], [-2, -10, 9]].forEach(([a, b, s], k) => { blob(c, curve(oval(a, b, s, s * 0.7, 8, 0.15, k), true, 3), k % 2 ? '#c84a24' : '#e0682c', 1.8, INK, k, 3); c.globalAlpha = 0.8 * f; inkLine(c, [[a - s * 0.5, b], [a + s * 0.3, b - 2]], 1.6, '#ffd070', k); c.globalAlpha = 1; });
  } else if (m.id === 'sao') { // ngôi sao kết rơm (đêm ở Bê-lem), dựng nghiêng vào khung cửa
    c.rotate(-0.08 + wob * 0.1);
    inkLine(c, [[0, 0], [0, -30]], 3, '#7a5a3a');
    const R1 = 28, cy = -58, pts = []; for (let k = 0; k < 16; k++) { const a = (k / 16) * 6.283 - Math.PI / 2, rr = k % 2 ? R1 * 0.42 : R1; pts.push([Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    const tw = tp ? 1 - u : 0; halo(c, 0, cy, 70, '255,230,160', 0.2 + 0.5 * tw);
    paint(c, pts, '#d8b45a'); for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283 - Math.PI / 2; inkLine(c, [[0, cy], [Math.cos(a) * R1, cy + Math.sin(a) * R1]], 1.4, '#a07a32', k); } edges6(c, pts, 1.8);
    blob(c, curve(oval(0, cy, 5, 5, 8), true, 2), '#c0303a', 1.4, INK, 2, 2);
  } else if (m.id === 'hang') { // máng cỏ nhỏ bằng gỗ, rơm lòi ra
    const legs = [[-26, 0], [-10, -26]], legs2 = [[26, 0], [10, -26]];
    inkLine(c, legs, 4, '#5a3e2a'); inkLine(c, [[-10, 0], [-26, -26]], 4, '#5a3e2a'); inkLine(c, legs2, 4, '#5a3e2a'); inkLine(c, [[10, 0], [26, -26]], 4, '#5a3e2a');
    const tr = [[-34, -40], [34, -40], [24, -20], [-24, -20]]; paint(c, tr, '#7a5434'); edges6(c, tr, 2.2); inkLine(c, [[-28, -30], [28, -30]], 1.2, '#4a3020');
    for (let k = 0; k < 11; k++) { const a = -30 + k * 6, h = 8 + ((k * 7) % 9); inkLine(c, [[a, -40], [a + (k % 2 ? 5 : -4), -40 - h - (tp ? (1 - u) * 6 : 0)]], 1.8, k % 3 ? '#e0c060' : '#c8a040', k); }
    if (tp) halo(c, 0, -44, 50, '255,220,150', 0.5 * (1 - u));
  } else if (m.id === 'tat') { // chiếc tất len đỏ treo vào chốt cửa
    c.translate(0, -70); c.rotate(-0.06 + wob * 0.25); // dựng tựa vào khung cửa
    const sock = curve([[-12, 4], [12, 4], [13, 44], [30, 56], [30, 70], [8, 70], [-12, 56]], true, 5); paint(c, sock, '#b02a34');
    within(c, sock, () => { for (let q = 0; q < 5; q++) inkLine(c, [[-20, 20 + q * 10], [40, 18 + q * 10]], 1.2, '#8a1e28', q, false); });
    inkLine(c, sock, 2.4, INK, 1, false);
    blob(c, [[-15, 2], [15, 2], [15, 16], [-15, 16]], '#f2ece0', 2, INK, 2, 2);
    blob(c, curve(oval(18, 64, 9, 6, 8), true, 2), '#f2ece0', 1.6, INK, 3, 2); // gót, mũi tất trắng
  } else if (m.id === 'canh') { // cành thông buộc nơ đỏ, có quả chuông đồng
    c.rotate(wob * 0.15);
    inkLine(c, curve([[-40, -6], [-10, -14], [20, -12], [44, -22]], false, 6), 4, '#4a3428');
    for (let k = 0; k < 14; k++) { const t = k / 13, px = lerp(-36, 40, t), py = lerp(-8, -20, t); inkLine(c, [[px, py], [px - 6, py - 14]], 2.2, '#2e5a48', k); inkLine(c, [[px, py], [px - 6, py + 10]], 2.2, '#26503e', k + 9); }
    blob(c, [[-4, -14], [-18, -24], [-20, -8]], '#c0303a', 1.6, INK, 1, 3); blob(c, [[-4, -14], [10, -26], [12, -8]], '#c0303a', 1.6, INK, 2, 3);
    const bs = tp ? Math.sin(u * 20) * (1 - u) * 0.6 : 0; c.save(); c.translate(-4, -10); c.rotate(bs); blob(c, [[-9, 22], [9, 22], [7, 6], [0, 0], [-7, 6]], '#d0a040', 1.8, INK, 4, 3); paint(c, curve(oval(0, 23, 3, 3, 6), true, 2), INK); c.restore();
  } else if (m.id === 'bai') { // tờ nhạc cuộn tròn buộc dây
    const ro = tp ? Math.sin(Math.PI * u) * 14 : 0;
    const roll = [[-30, -34], [26, -34], [26, -6], [-30, -6]]; paint(c, roll, '#ece0c4'); edges6(c, roll, 2);
    blob(c, curve(oval(26, -20, 6, 14, 10), true, 3), '#d8caa8', 1.8, INK, 1, 3);
    for (let q = 0; q < 4; q++) inkLine(c, [[-26, -28 + q * 5], [20, -28 + q * 5]], 0.8, '#7a6a5a', q, false);
    if (ro > 0) { const sh = [[-30, -6], [-30 - ro * 2, -6 + ro * 0.4], [-30 - ro * 2, -34 + ro * 0.2], [-30, -34]]; paint(c, sh, '#f2e8d0'); edges6(c, sh, 1.4); }
    inkLine(c, [[-4, -36], [-4, -4]], 2.4, '#c0303a', 2, false);
  } else if (m.id === 'thiep') { // tấm thiệp gấp đôi đứng như mái nhà nhỏ
    const op = tp ? Math.sin(Math.PI * u) * 0.5 : 0;
    const back = [[-26, 0], [0, -6], [0, -60], [-26, -52]]; paint(c, back, '#e8dcc4'); edges6(c, back, 1.8);
    const fr = [[0, -6], [26 + op * 18, 0], [26 + op * 18, -52 - op * 6], [0, -60]]; paint(c, fr, '#f4ead4'); edges6(c, fr, 2);
    starAt(c, 12 + op * 8, -32, 5, 0.9, '255,150,190');
  } else if (m.id === 'nen') { // ngọn nến trong cốc sắt tây (sự bình yên)
    const f = 1 + (tp ? (1 - u) * 0.8 : 0) + Math.sin(now * 0.01) * 0.06;
    halo(c, 0, -44, 70 * f, P9.warm, 0.45);
    boxInk(c, -7, -16, 14, 30, '#f2ead6', 1.8);
    paint(c, curve([[0, -46 - 10 * f], [5, -36], [0, -30], [-5, -36]], true, 4), '#ffd890');
    blob(c, [[-18, 0], [18, 0], [16, -20], [-16, -20]], '#8a8e9a', 2.2, INK, 1, 3); inkLine(c, [[-16, -14], [16, -14]], 1.2, '#b4b8c4', 2);
  }
  c.restore();
}
function hitManh(p) { return MANH9.find((m) => Math.abs(p[0] - m.x) < 42 && p[1] > P9.sill - 120 && p[1] < P9.sill + 20); }
function tapManh(m) {
  M9.pieces[m.id] = performance.now(); const t = ac.currentTime;
  if (m.id === 'lua') { for (let k = 0; k < 14; k++) M9.spark.push({ x: m.x + R(-14, 14), y: P9.sill - 24, vx: R(-20, 20), vy: R(-120, -60), t: performance.now() + k * 30 }); for (let k = 0; k < 5; k++) burst(t + k * 0.07 + R(0, 0.03), 0.03, 'bandpass', R(2000, 4000), 2, 0.05); }
  else if (m.id === 'sao') { glass(t, 88, 0.04, 2.6, 0.9); glass(t + 0.12, 95, 0.03, 2.6, 0.9); }
  else if (m.id === 'hang') burst(t, 0.35, 'bandpass', 2400, 0.8, 0.05);
  else if (m.id === 'tat') { glass(t, 96, 0.02, 0.8, 0.6); glass(t + 0.09, 98, 0.018, 0.8, 0.6); }
  else if (m.id === 'canh') { glass(t, 84, 0.05, 3.2, 0.9); glass(t + 0.02, 91, 0.025, 2.4, 0.9); }
  else if (m.id === 'bai') { paperFlip(0); playMelody(t + 0.3, (tt, mm, d) => glass(tt, mm + 12, 0.03, d * 1.4 + 0.5, 0.85), { n: 4, e8: 0.36 }); }
  else if (m.id === 'thiep') paperFlip(0);
  else if (m.id === 'nen') tone(t, 220, 220, 0.015, 1.4, 'sine');
}

// bé hồng cầm đèn: một cánh tay nhỏ nhô ra, đèn treo dưới bàn tay (không để đèn lơ lửng)
function anhDen(c, x, y, s, dir = 1, o = {}) {
  drawAnh(c, x, y, s, { look: o.look ?? dir * 0.8 });
  const sx = x + dir * 38 * s, sy = y - 46 * s, hx = x + dir * (o.up ? 50 : 62) * s, hy = y - (o.up ? 140 : 42) * s, ls = s * (o.ls || 1.1);
  inkLine(c, [[sx, sy], [hx, hy]], 13 * s, INK, 1, false); inkLine(c, [[sx, sy], [hx, hy]], 8 * s, '#ff9fb8', 2, false);
  blob(c, curve(oval(hx, hy, 6.5 * s, 6 * s, 8), true, 2), '#ff9fb8', 2.2 * s, INK, 3, 2);
  drawLantern(c, hx, hy + 31 * ls, ls, P9.pink, 1);
  return [hx, hy + 31 * ls];
}

// ---------- tám đoạn người gác đèn, giờ là bé hồng với ngọn đèn hồng ----------
function vig9(c, i, now) {
  const lan = (x, y, s = 0.8) => { drawLantern(c, x, y, s, P9.pink, 1); };
  const ink = (pts, sz = 2, k = 0) => inkLine(c, curve(pts, false, 6), sz, PAPER_INK, k);
  if (i === 0) { // đêm 1: kéo khúc gỗ lên gò
    ink([[-200, 90], [-80, 60], [40, 30], [200, 20]], 2.4);
    c.save(); c.translate(-90, 60); c.rotate(-0.2); blob(c, [[-50, -12], [50, -12], [50, 12], [-50, 12]], '#7a5434', 2, INK, 1, 3); blob(c, curve(oval(50, 0, 6, 12, 8), true, 2), '#c8a070', 1.6, INK, 2, 2); c.restore();
    ink([[-40, 44], [40, 10]], 1.4); anhDen(c, 60, 28, 0.55, 1);
  } else if (i === 1) { // đêm 2: giơ đèn, sao bật trên trời
    ink([[-200, 90], [200, 86]], 2.2); anhDen(c, 0, 86, 0.6, 1, { up: 1, look: 0.2 });
    [[-140, -70], [-80, -100], [100, -90], [150, -50], [-30, -110]].forEach(([x, y], k) => starAt(c, x, y, 4 + (k % 2) * 2, 0.6 + 0.4 * Math.sin(now * 0.004 + k), '255,190,215'));
  } else if (i === 2) { // đêm 2: rải rơm trong chuồng
    ink([[-180, -20], [0, -100], [180, -20]], 2.4); ink([[-160, -30], [-160, 90]], 2); ink([[160, -30], [160, 90]], 2); ink([[-200, 90], [200, 90]], 2);
    anhDen(c, -30, 90, 0.55, -1, { look: 0.6 });
    for (let k = 0; k < 10; k++) { const yy = ((now * 0.06 + k * 23) % 70); inkLine(c, [[20 + k * 9, 10 + yy], [26 + k * 9, 4 + yy]], 2, '#c8a040', k); }
  } else if (i === 3) { // đêm 2: gỡ chốt, lướt trên mái
    const roof = [[-210, 80], [-90, -20], [190, -20], [210, 80]]; c.globalAlpha = 0.25; paint(c, roof, '#7a4a3a'); c.globalAlpha = 1; for (let q = 0; q < 6; q++) ink([[-200 + q * 20, 80 - q * 17], [200, 80 - q * 17]], 1.2, q);
    ink([[-210, 80], [-90, -20], [190, -20]], 2.6); anhDen(c, 60, -20, 0.5, 1);
  } else if (i === 4) { // đêm 3: ngọn nến hồng trên đỉnh cây thông
    for (let k = 0; k < 4; k++) { const ty = 80 - k * 36, w = 90 - k * 18; c.globalAlpha = 0.55; paint(c, [[-w, ty], [0, ty - 50], [w, ty]], k % 2 ? '#7a9a80' : '#8aaa8e'); c.globalAlpha = 1; ink([[-w, ty], [0, ty - 50], [w, ty]], 2.2, k); }
    boxInk(c, -4, -82, 8, 16, '#f2ead6', 1.4); halo(c, 0, -100, 60, P9.pink, 0.6); paint(c, curve([[0, -112], [5, -100], [0, -92], [-5, -100]], true, 4), '#ff9ac0');
    anhDen(c, 150, 90, 0.5, -1, { up: 1 }); inkLine(c, [[130, 16], [40, -90]], 2.4, INK);
  } else if (i === 5) { // đêm 3: dòng mực hồng hiện bên lề
    ink([[-200, -90], [-200, 100]], 1.4); for (let q = 0; q < 5; q++) ink([[-170, -70 + q * 30], [120 - (q % 2) * 40, -70 + q * 30]], 1.2, q);
    inkLine(c, curve([[-160, 82], [-120, 70], [-80, 86], [-40, 72], [0, 84]], false, 6), 3, '#d9607f'); inkLine(c, [[0, 84], [40, 20]], 2.6, INK); blob(c, [[40, 20], [60, -20], [48, 18]], '#e8e0d0', 1.6, INK, 1, 3);
    anhDen(c, 150, 100, 0.5, 1, { look: -0.8 });
  } else if (i === 6) { // đêm 4: đặt tấm thiệp không tên lên bậu
    const w7 = [[-120, -90], [60, -90], [60, 60], [-120, 60]]; c.globalAlpha = 0.3; paint(c, w7, '#4a4a6a'); c.globalAlpha = 1; edges6(c, w7, 2); ink([[-140, 64], [80, 64]], 3);
    c.save(); c.translate(-30, 64); const fr = [[0, 0], [26, 4], [26, -44], [0, -50]]; paint(c, fr, '#f4ead4'); edges6(c, fr, 1.8); starAt(c, 13, -24, 4, 0.9, '255,150,190'); c.restore();
    anhDen(c, 150, 100, 0.5, 1);
  } else { // đêm 4: giữ đèn chờ trong tối
    c.fillStyle = 'rgba(20,16,30,.55)'; c.fillRect(-220, -130, 440, 260);
    const br = 1 + 0.12 * Math.sin(now * 0.002); halo(c, 20, 10, 120 * br, P9.pink, 0.6);
    anhDen(c, -10, 96, 0.6, 1, { ls: 1.4 });
    for (let q = 0; q < 16; q++) { const sx = ((q * 53 + now * 0.01) % 420) - 210, sy = ((q * 37 + now * 0.03) % 250) - 125; c.globalAlpha = 0.6; paint(c, curve(oval(sx, sy, 2, 2, 6), true, 2), '#eef2ff'); c.globalAlpha = 1; }
  }
}

// ---------- CẢNH: hai ô cửa ----------
SC.cho2338 = {
  enter() {
    if (!BG9) bakeM9(); frost9();
    Object.assign(M9, { t0: performance.now(), phase: 'cho', lit: [0, 0], ghe: [0, 0], wipe: null, press: null, pieces: {}, spark: [], touchAt: 0, giu: 0, nutGiu: 0, msg: '', msgT: 0, ban: {}, reveal: 0, flare: 0, anh: 0, vig: -1, vigT: 0, dong: 0, chia: 1, r: [] });
    M9.daXem = !!LUU.get().ket;
    loadMus('still-dream'); keLoad(['MC-01', 'MC-02', 'MC-03', 'MK-01', 'MK-02', 'MK-03']);
    if (!A9.wind) { A9.wind = loopNoise(0.0001, 'bandpass', 420, 0.7, 1); ramp(A9.wind.g.gain, 0.018, 5); }
    NET9.start();
    if (M9.daXem) { M9.lit = [performance.now() - 3000, performance.now() - 3000]; hints(['chạm vào ô cửa để xem lại'], 4); return; }
    (async () => { await waitMs(2500); if (M9.phase === 'cho') await keP('MC-01'); if (M9.phase === 'cho' && gioToi() && !M9.touchAt) hints(['kéo ngón tay trên kính để lau sương'], 6); })();
  },
  leave() { NET9.stop(); },
  draw(c, now, dt) {
    if (!BG9) bakeM9();
    const t = (now - M9.t0) / 1000;
    if (A9.wind) A9.wind.g.gain.setTargetAtTime(0.018 * breath(now) * (M9.reveal ? 0.3 : 1), ac.currentTime, 0.8);
    c.drawImage(BG9.nen, 0, 0);
    // sương mọc lại chầm chậm, chỗ nào đang lau thì trong ra
    M9.fc.forEach((fc, i) => { if (Math.random() < dt * 1.5) { fc.fillStyle = 'rgba(118,132,170,0.05)'; fc.fillRect(0, 0, WIN9[i].w, WIN9[i].h); } });
    if (M9.wipe) { const i = M9.wipe.i, r = WIN9[i], fc = M9.fc[i]; fc.globalCompositeOperation = 'destination-out'; const g = fc.createRadialGradient(M9.wipe.p[0] - r.x, M9.wipe.p[1] - r.y, 0, M9.wipe.p[0] - r.x, M9.wipe.p[1] - r.y, 70); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); fc.fillStyle = g; fc.fillRect(0, 0, r.w, r.h); fc.globalCompositeOperation = 'source-over'; }
    drawWin9(c, 0, now); drawWin9(c, 1, now);
    // vạch tối giữa hai thành phố; khi hai bên cùng sáng thì tan, chỉ còn một dải sáng nối hai bậu cửa
    const chia = M9.chia;
    if (chia > 0) { c.globalAlpha = chia; paint(c, curve([[742, -20], [760, 300], [748, 700], [758, 920], [846, 920], [852, 600], [840, 300], [856, -20]], true, 6), '#05040a'); c.globalAlpha = 0.5 * chia; inkLine(c, [[772, 0], [776, 900]], 2, '#1a1626'); inkLine(c, [[828, 0], [824, 900]], 2, '#1a1626'); c.globalAlpha = 1; }
    if (chia < 1) { const k = 1 - chia; glow(c, 800, P9.sill - 40, 300, P9.warm, 0.28 * k); paint(c, curve([[700, P9.sill - 6], [760, P9.sill - 10], [840, P9.sill - 8], [900, P9.sill - 6], [900, P9.sill + 4], [700, P9.sill + 4]], true, 5), `rgba(226,232,246,${k})`); }
    MANH9.forEach((m) => drawManh(c, m, now));
    if (M9.daXem && !M9.reveal && typeof chuong9Ve === 'function') chuong9Ve(c, now); // trang thứ chín: chiếc chuông nhỏ (man10)
    // bé tím đứng trên bậu trái, nhìn sang phía vạch tối
    drawEm(c, 610, P9.sill - 4, 0.8, { look: M9.anh ? 0.8 : 0.4, lit: M9.reveal ? 0.6 : 0.3 });
    // chiếc đèn lồng hồng trên bậu phải → bừng lên → bé hồng cầm đèn
    const fl = M9.flare ? Math.sin(Math.PI * clamp((now - M9.flare) / 2600, 0, 1)) : 0, an = M9.anh ? smooth(M9.anh, M9.anh + 1600, now) : 0;
    const lx = lerp(1000, 955, an), ly = P9.sill - 23;
    if (an < 1) { c.globalAlpha = 1 - an; drawLantern(c, lx, ly, 1.1, P9.pink, 1); c.globalAlpha = 1; }
    if (an > 0) { c.globalAlpha = an; anhDen(c, 1000, P9.sill - 4, 0.78, -1, { look: -lerp(0.1, 0.9, smooth(M9.anh + 1200, M9.anh + 2600, now)) }); c.globalAlpha = 1; }
    halo(c, lx, ly, 90 + 300 * fl, P9.pink, 0.4 + 0.6 * fl);
    if (fl > 0.4) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = (fl - 0.4) * 0.6; c.fillStyle = '#ffd6e6'; c.fillRect(-400, -400, W + 800, H + 800); c.restore(); }
    // tia lửa than
    M9.spark = M9.spark.filter((s) => { const u = (now - s.t) / 1200; if (u < 0) return true; if (u > 1) return false; c.globalAlpha = 1 - u; paint(c, curve(oval(s.x + s.vx * u, s.y + s.vy * u + 30 * u * u, 2, 2, 6), true, 2), '#ffc060'); c.globalAlpha = 1; return true; });
    // tuyết
    for (let q = 0; q < 70; q++) { const sx = ((q * 137 + now * 0.01 * (1 + (q % 3) * 0.3)) % (W + 100)) - 50, sy = ((q * 211 + now * 0.028 * (1 + (q % 4) * 0.2)) % (H + 40)) - 20; c.globalAlpha = 0.3 + (q % 3) * 0.15; paint(c, curve(oval(sx, sy, 1.6 + (q % 3), 1.6 + (q % 3), 6), true, 2), '#eef2ff'); } c.globalAlpha = 1;
    const lights = [{ x: 236, y: P9.sill - 20, r: 160, a: 0.7 }, { x: 1372, y: P9.sill - 40, r: 180, a: 0.7 }, { x: lx, y: ly, r: 260 + 500 * fl, a: 0.9 }, { x: 610, y: P9.sill - 60, r: 200, a: 0.5 }];
    [0, 1].forEach((i) => { const r = WIN9[i], l = M9.lit[i] ? smooth(M9.lit[i], M9.lit[i] + 2500, now) : 0, g = M9.ghe[i] ? 0.3 : 0; if (l || g) lights.push({ x: r.x + r.w / 2, y: r.y + r.h / 2, r: 420, a: Math.max(l, g) }); });
    if (M9.reveal) lights.push({ x: 800, y: 400, r: 900 * smooth(M9.reveal, M9.reveal + 6000, now), a: 0.6 });
    darkness(c, 0.55, lights, '6,6,18');
    // tám đoạn người gác đèn (tranh phác trên giấy, lướt qua)
    if (M9.vig >= 0) {
      const u = (now - M9.vigT) / 2600, a = smooth(0, 0.2, u) * (1 - smooth(0.85, 1, u)), i = M9.vig;
      if (a > 0) { const v = offLayer('vig', 520, 340); v.clearRect(0, 0, 520, 340); v.save(); v.translate(260, 166); v.rotate((i % 2 ? 1 : -1) * 0.025);
        const pg = [[-240, -150], [240, -146], [236, 150], [-238, 146]]; v.fillStyle = 'rgba(0,0,0,.35)'; v.fill(poly(pg.map(([x, y]) => [x + 10, y + 12]))); paint(v, pg, PAPER); edges6(v, pg, 2);
        within(v, pg, () => vig9(v, i, now));
        text(v, ['đêm thứ nhất', 'đêm thứ nhất', 'đêm thứ hai', 'đêm thứ hai', 'đêm thứ ba', 'đêm thứ ba', 'đêm thứ tư', 'đêm thứ tư'][i], 0, 136, 20, 0.6, 'center', '200,90,130');
        v.restore(); v.globalAlpha = 1; c.globalAlpha = a; c.drawImage(OFF9.vig[0], 540, 134); c.globalAlpha = 1; }
    }
    // ba dòng chữ
    if (M9.dong) { const at = (k) => smooth(M9.dong + k * 3200, M9.dong + k * 3200 + 1400, now); c.fillStyle = `rgba(6,4,12,${0.45 * at(0)})`; c.fillRect(-400, 200, W + 800, 230);
      text(c, 'Cả hai ô cửa đều đã sáng.', 800, 270, 40, 0.92 * at(0), 'center', '255,236,214', SERIF);
      text(c, 'Trước mỗi bước chân, đèn đã đi qua.', 800, 334, 34, 0.9 * at(1), 'center', '255,226,206');
      text(c, 'Ngày thứ ' + ngayThu() + '.', 800, 398, 36, 0.92 * at(2), 'center', '255,190,215', SERIF); }
    // chữ trạng thái + nút
    if (M9.phase === 'cho' && !M9.daXem) this.status(c, now, t);
    else if (M9.daXem && !M9.reveal) text(c, 'Cả hai ô cửa đều đã sáng.', 800, 668, 30, 0.8, 'center', '255,226,206');
    vignette(c, 0.6); grain(c, 0.4);
  },
  status(c, now, t) {
    const yb = Math.min(H, keView().bot), yd = Math.min(676, yb - 70, KE.tren ? KE.tren - 34 : 1e9), y = (M9.yS = lerp(M9.yS ?? yd, yd, 0.14)); // đang kể thì dòng này nhích lên, không đè lời kể
    M9.r = [];
    if (!gioToi()) {
      const ms = GIO9 - Date.now(), h = Math.floor(ms / 3600000), mi = Math.ceil((ms % 3600000) / 60000);
      text(c, 'Chờ tới 23 giờ 38.', 800, y, 32, 0.85 * smooth(1, 2.5, t), 'center', '255,226,206', SERIF);
      text(c, ms > 86400000 ? 'đêm 24/12' : 'còn ' + (h ? h + ' giờ ' : '') + mi + ' phút', 800, y + 38, 22, 0.6 * smooth(1.5, 3, t), 'center', '230,214,200');
    } else if (!M9.touchAt) {
      const a = M9.msg ? 0 : 0.75 * smooth(3, 4.5, t); text(c, 'Chạm vào ô cửa của mình.', 800, y, 28, a, 'center', '255,226,206');
    } else {
      const giu = M9.giu ? 'Đèn đã gửi rồi. Khi bên kia chạm, trang cuối sẽ tự mở.' : 'Còn thiếu một người…';
      if (!M9.msg) text(c, giu, 800, y, 28, 0.82, 'center', '255,226,206');
      if (!M9.giu && performance.now() - M9.touchAt > (FAST ? 3000 : 180000)) {
        const a = smooth(M9.touchAt + (FAST ? 3000 : 180000), M9.touchAt + (FAST ? 4000 : 181500), now);
        c.save(); c.globalAlpha = a; const bx = 800, by = y + 44; paint(c, curve([[bx - 130, by - 24], [bx + 130, by - 26], [bx + 132, by + 14], [bx - 128, by + 16]], true, 3), 'rgba(255,170,205,.18)'); text(c, 'Gửi ánh đèn chờ', bx, by + 2, 24, 0.9, 'center', '255,190,215'); c.restore();
        M9.r.push({ x: 670, y: by - 30, w: 260, h: 54, f: () => { M9.giu = 1; NET9.put({ giu: 1 }); bellPink(); } });
      }
    }
    if (M9.msg) { const u = (performance.now() - M9.msgT) / 5000; if (u > 1) M9.msg = ''; else text(c, M9.msg, 800, y, 28, 0.85 * smooth(0, 0.1, u) * (1 - smooth(0.85, 1, u)), 'center', '255,214,190'); }
    if (t > 8) { text(c, 'về nhà', 1500, y + 40, 22, 0.45, 'center'); M9.r.push({ x: 1430, y: y + 10, w: 140, h: 50, f: () => location.assign('../../home/') }); }
  },
  down(p) {
    if (M9.reveal) return;
    M9.press = p;
    const i = WIN9.findIndex((r) => inR(p, r)); M9.pressWin = i;
  },
  move(p, b) {
    if (!b || !M9.press || M9.reveal) return;
    const i = WIN9.findIndex((r) => inR(p, r));
    if (i >= 0 && dist(p, M9.press) > 14) { M9.wipe = { i, p }; if (!M9.wipeSaid) { M9.wipeSaid = 1; } }
    else M9.wipe = null;
  },
  up(p, moved) {
    const was = M9.press; M9.press = null; M9.wipe = null;
    if (!p || moved || !was || M9.reveal) return true;
    const r = (M9.r || []).find((x) => inR(p, x)); if (r) { r.f(); return true; }
    if (M9.daXem && !M9.reveal && typeof chuong9Cham === 'function' && chuong9Cham(p)) return true;
    const m = hitManh(p); if (m) { tapManh(m); return true; }
    const i = WIN9.findIndex((w) => inR(p, w));
    if (i < 0) return true;
    if (M9.daXem) { moKet(); return true; }
    if (!gioToi()) { tapGlass(i); nhan('Chưa tới giờ hẹn…'); return true; }
    if (i !== M9.me) { tapGlass(i); nhan(M9.lit[i] ? 'Bên kia đã sáng rồi.' : 'Ô cửa kia là của người ở đầu bên kia.'); return true; }
    if (M9.touchAt) { tapGlass(i); return true; }
    chamCua();
    return true;
  },
};
const A9 = { wind: null };
const OFF9 = {};
function offLayer(n, w, h) { if (!OFF9[n]) OFF9[n] = layer(w, h); return OFF9[n][1]; }
function tapGlass(i) { const t = ac.currentTime; tone(t, 1900, 1700, 0.03, 0.08, 'sine'); burst(t, 0.05, 'bandpass', 3000, 3, 0.04); void i; }
function chamCua() {
  hintsOff(); M9.touchAt = performance.now(); M9.lit[M9.me] = performance.now(); tapGlass(M9.me); denSang(M9.me);
  NET9.put({ cham: Date.now(), t: Date.now(), o: Date.now() });
  if (M9.lit[1 - M9.me]) { moKet(); return; }
  (async () => {
    await keP('MC-02', { ngay: 1 });
    await waitMs(9000); if (M9.phase === 'cho') ke('MC-03');
  })();
  // không có máy nào để nối (máy chưa chọn "của ai", hay đang thử): bên kia ghé rồi chạm sau một lúc
  if (NET9.sim) { setTimeout(() => { if (M9.phase === 'cho') { M9.ghe[1 - M9.me] = performance.now(); nhan('Bên kia vừa có người ghé cửa.'); } }, FAST ? 600 : 6000); setTimeout(() => { if (M9.phase === 'cho') { M9.lit[1 - M9.me] = performance.now(); denSang(1 - M9.me); moKet(); } }, FAST ? 1200 : 14000); }
}

// ---------- đủ hai người: mở ----------
function moKet() {
  if (M9.phase !== 'cho') return; M9.phase = 'mo'; hintsOff(); M9.msg = ''; M9.r = [];
  NET9.put({ xong: Date.now() }); LUU.set('ket', Date.now());
  const n = performance.now(); M9.lit = M9.lit.map((v) => v || n); keQua('MC-03');
  (async () => {
    await keDoiRanh();
    await waitMs(FAST ? 200 : 1800);
    musKhiCo('still-dream', 0.55, 4, () => (V.cur === 'cho2338' || V.cur === 'ket') && !M9.mus, (m) => { M9.mus = m; M9.mus0 = performance.now(); }); M9.reveal = performance.now();
    const t0 = performance.now(); const tk = () => { M9.chia = Math.max(0, 1 - (performance.now() - t0) / (FAST ? 800 : 6000)); if (M9.chia > 0) requestAnimationFrame(tk); }; tk();
    await keP('MK-01'); await waitMs(FAST ? 200 : 2500);
    M9.flare = performance.now(); whoosh(0); const cao = typeof don9 === 'function' && don9('cham9', 0.95, musBus()); if (cao && M9.mus && M9.mus.g) { const m = M9.mus; ramp(m.g.gain, 0.05, 0.5); setTimeout(() => { if (M9.mus === m) ramp(m.g.gain, 0.55, 4); }, 7600); } if (!cao) glass(ac.currentTime, 88, 0.05, 4, 0.95); await waitMs(FAST ? 300 : cao ? 1630 : 1300); M9.anh = performance.now(); await waitMs(FAST ? 300 : 3000);
    ke('MK-02');
    for (let i = 0; i < 8; i++) { M9.vig = i; M9.vigT = performance.now(); paperFlip(0); await waitMs(2600); }
    M9.vig = -1; await keDoiRanh();
    await waitMs(FAST ? 200 : 1200); M9.dong = performance.now(); await waitMs(FAST ? 600 : 12000);
    go('ket', 3000);
  })();
}

// ---------- CẢNH: trang cuối sách — lá thư mực hồng, rồi danh đề ----------
const THU9 = () => [...MUC_HONG, ...MUC_HONG_2, ...MUC_HONG_3, ...MUC_HONG_4, ...MUC_HONG_5, ...MUC_HONG_6, ...MUC_HONG_7, ...THU_ANH];
const DANH9 = [
  ['Đêm dài nhất năm', 46, SERIF], ['', 20], ['bốn đêm · tám trang · một ngọn đèn hồng', 24], ['', 40],
  ['người gác đèn', 22, HAND, '255,190,215'], ['anh Quang', 32, SERIF], ['', 30],
  ['người mở cuốn sách', 22, HAND, '255,190,215'], ['Lệ Thủy', 32, SERIF], ['', 40],
  ['nhạc', 22, HAND, '255,190,215'], ['Alexandre Desplat', 26], ['“Đêm thánh vô cùng”', 26], ['Franz Xaver Gruber, Joseph Mohr, 1818', 22], ['Scott Buckley · Kevin MacLeod (CC BY 4.0)', 24], ['', 40],
  ['những chuyện có thật trong sách', 22, HAND, '255,190,215'], ['khúc gỗ Yule · ngôi sao Bê-lem · cây thông nước Đức', 24], ['đêm Oberndorf 1818 · lá thư của Virginia, 1897', 24], ['đêm hưu chiến, Giáng sinh 1914', 24], ['', 60],
  ['Giáng sinh 2026', 30, SERIF], ['', 16], ['@NGAY', 34, SERIF, '255,190,215'],
];
SC.ket = {
  enter() { this.t0 = performance.now() - (+Q.get('tu') || 0) * 1000; this.r = []; this.said = 0; this.lat = 0; this.het = 0; this.lang = 0; this.leng = 0; this.di = 0; this.sk = null; if (typeof amNap === 'function') amNap('fx'); this.off = M9.mus0 ? (performance.now() - M9.mus0) / 1000 : 0; NET9.stop(); hushAll(A9, 4); paperFlip(1); if (!M9.mus) musKhiCo('still-dream', 0.55, 3, () => V.cur === 'ket' && !M9.mus, (m) => { M9.mus = m; M9.mus0 = performance.now(); }); },
  draw(c, now) {
    const t = (now - this.t0) / 1000, ms = M9.mus0 ? (now - M9.mus0) / 1000 : t + 60;
    banSach20(c);
    const roll = Math.max(t - 62, 0); // sau một phút: trang sách mờ đi, danh đề cuộn lên tới hết bài
    const noi = !!SC.chuong9, pa = noi ? 1 : 1 - smooth(60, 64, t); // có trang thứ chín thì đọc xong lá thư là lật thẳng sang: danh đề và chữ Hết để dành cho cuối phim (phim9)
    if (pa > 0) {
      c.save(); c.globalAlpha = pa;
      c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
      drawPage(c, -1); drawPage(c, 1);
      const L = THU9(), half = Math.ceil(L.length / 2), lh = Math.min(46, 500 / (half + 1)), fs = Math.min(25, lh * 0.6), at = (k) => 2 + k * 1.5, xong = at(L.length) + 2;
      const lat = !!this.lat, ta = 1; // tờ sau: ngày bên nhau + hai bé trên bậu cửa (lat9.js lật tờ giấy ở giây 36)
      if (!lat) {
        text(c, 'Gửi em,', SX - PW + 50, PY0 + 86, 32, 0.9 * smooth(1, 2.2, t) * ta, 'left', '217,96,127');
        L.forEach((s, k) => { const left = k < half, x = left ? SX - PW + 64 : SX + 50, y = (left ? PY0 + 146 : PY0 + 96) + (left ? k : k - half) * lh; text(c, s, x + (k % 2) * 18, y, fs, 0.92 * smooth(at(k), at(k) + 1.3, t) * ta, 'left', '217,96,127'); });
        text(c, '— người gác đèn', SX + PW - 60, PY0 + 96 + (L.length - half) * lh + 30, 28, 0.9 * smooth(xong - 1, xong + 0.5, t) * ta, 'right', '217,96,127');
      } else {
        const ln = (s, a0, y, size, col = '58,40,34', font = HAND) => text(c, s, SX - PW / 2, y, size, 0.9 * smooth(a0, a0 + 1.4, t), 'center', col, font);
        ln('Đêm dài nhất năm', 34, PY0 + 190, 42, '58,40,34', SERIF);
        inkLine(c, [[SX - PW / 2 - 80, PY0 + 222], [SX - PW / 2 + 80, PY0 + 222]], 1.6, `rgba(58,42,34,${0.6 * smooth(34, 35, t)})`);
        ln('Giáng sinh năm 2026', 34, PY0 + 280, 28);
        ln('Ngày thứ ' + ngayThu() + ' bên nhau', 38.6, PY0 + 380, 34, '217,96,127', SERIF);
        // trang phải: hai bé đứng cạnh nhau trước ô cửa sáng, chung một ngọn đèn
        if (typeof trangCuoi20 === 'function' && trangCuoi20(c, now)) { /* tranh cùng nét với cả cuốn sách */ } else {
        const k = smooth(34, 35.5, t), hx = SX + PW / 2, by = PY0 + 470, c0 = c;
        c = offLayer('ket', W, H); c.clearRect(0, 0, W, H);
        const wn = [[hx - 190, PY0 + 110], [hx + 190, PY0 + 106], [hx + 192, by - 6], [hx - 188, by - 4]];
        c.save(); c.globalAlpha = 0.5; paint(c, wn, '#f0c890'); c.restore(); halo(c, hx - 110, by - 90, 160, P9.warm, 0.35);
        edges6(c, wn, 2.4); inkLine(c, [[hx, PY0 + 108], [hx + 1, by - 5]], 2.4, PAPER_INK); inkLine(c, [[hx - 188, PY0 + 270], [hx + 190, PY0 + 268]], 2.4, PAPER_INK);
        c.save(); c.translate(hx - 120, by - 8); smallFir(c, 0, 0, 1.7, 1, P8.warm, now); c.restore();
        const sill = [[hx - 230, by], [hx + 230, by - 3], [hx + 224, by + 20], [hx - 224, by + 22]]; paint(c, sill, '#cfc2a8'); edges6(c, sill, 2.4);
        drawEm(c, hx - 10, by, 1.05, { look: 0.7, lit: 0.6, closed: Math.sin(now * 0.0012) > 0.65 });
        anhDen(c, hx + 120, by, 1.0, -1, { look: -0.7 });
        c = c0; c.globalAlpha = pa * k; c.drawImage(OFF9.ket[0], 0, 0); c.globalAlpha = pa; }
      }
      darkness(c, 0.42, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX, y: 430, r: 820, a: 0.9 }, { x: SX + PW / 2, y: PY0 + 330, r: 300, a: 0.6 }], '6,4,12');
      c.restore();
      if (!this.said && t > xong + 1) { this.said = 1; ke('MK-03'); }
      if (noi && this.said && this.lat && !this.het && t > 43 && keRanh()) this.het = now;
    }
    if (noi && this.het) { // tưởng hết thật: nhạc tắt, sách lật tới trang cuối, chữ "Hết", rồi im. Lặng được một nhịp thì chuông bất ngờ leng keng, trang bìa rung lên, và trang thứ chín bật ra
      const u = (now - this.het) / 1000; if (!this.lang) { this.lang = 1; if (M9.mus) stopMus(M9.mus, 2.2); M9.mus = null; hushAll(A9, 2); if (typeof nenNhuong === 'function') nenNhuong(60); LUU.set('o', 'chuong9'); }
      const B9 = 7.4, k = smooth(B9, B9 + 0.25, u) * (1 - smooth(B9 + 0.5, B9 + 0.8, u)) + 1.5 * smooth(B9 + 0.95, B9 + 1.1, u), leng = (to) => { if (typeof fx9 !== 'function' || !fx9('laclon', { to, lech: 0.45, vang: 0.35 })) lucLac(to); };
      if (u > B9 && this.leng < 1) { this.leng = 1; leng(1.7); } if (u > B9 + 0.95 && this.leng < 2) { this.leng = 2; leng(2.4); }
      c.save(); if (k > 0) c.translate(Math.sin(now * 0.085) * 3.2 * k, Math.sin(now * 0.061) * 1.4 * k); this.gap(c, u, now); c.restore();
      const s9 = smooth(B9 + 0.1, B9 + 1.7, u); if (s9 > 0) { c.save(); c.globalCompositeOperation = 'lighter'; for (const [y, r, m, a] of [[420, 420, '255,150,205', 0.5], [260, 220, '255,214,140', 0.4], [600, 240, '255,214,140', 0.4]]) mem20(c, SX + PW + 6, y, r * (0.7 + 0.3 * s9), m, a * s9 * (0.85 + 0.15 * Math.sin(now * 0.02 + y))); c.restore(); } // ánh sáng lọt ra từ mép giấy
      if (u > B9 + 1.9) this.sang();
    }
    if (!noi && t > 60) { // danh đề kiểu phim: tranh của tám trang lần lượt bên trái, chữ chạy bên phải; xong thì sách khép lại, nhạc vẫn ngân
      const end = 52, a0 = smooth(60.5, 63, t) * (1 - smooth(60 + end, 62 + end, t));
      if (a0 > 0) { c.save(); c.globalAlpha = a0; TRANH9.forEach(lopNap); const q = (t - 62.5) / ((end - 2) / 8);
        for (let i = 0; i < 8; i++) { const u = q - i; if (u < -0.12 || u > 1.12) continue; c.save(); c.globalAlpha = a0 * smooth(-0.1, 0.14, u) * (i === 7 ? 1 : 1 - smooth(0.9, 1.12, u)); c.translate(470, 430); c.rotate(((i % 2) * 2 - 1) * 0.022); mem20(c, 0, 0, 470, '255,190,120', 0.22); c.fillStyle = '#efe2c6'; c.fillRect(-262, -322, 524, 644); phAnh(c, TRANH9[i], -246, -306, 492, 612, 1.02 + 0.06 * clamp(u, 0, 1), 0, 0); inkKin(c, [[-262, -322], [262, -322], [262, 322], [-262, 322]], 3, '#2a1a12', i); c.restore(); }
        const total = DANH9.reduce((s2, d) => s2 + (d[1] || 20) * 1.7, 0); let y = 900 - (t - 62.5) * (total + 480) / (end - 3);
        DANH9.forEach(([s2, sz, f, col]) => { const yy = y; y += (sz || 20) * 1.7; if (!s2) return; const a = a0 * smooth(20, 130, yy) * (1 - smooth(770, 880, yy)); if (a > 0.01) text(c, s2 === '@NGAY' ? 'Ngày thứ ' + ngayThu() + ' bên nhau' : s2, 1150, yy, sz, 0.95 * a, 'center', col || '248,238,224', f || HAND); }); c.restore(); }
      for (let q = 0; q < 50; q++) { const sx = ((q * 137 + now * 0.008) % (W + 100)) - 50, sy = ((q * 211 + now * 0.022 * (1 + (q % 4) * 0.2)) % (H + 40)) - 20; c.globalAlpha = 0.25 + (q % 3) * 0.12; paint(c, curve(oval(sx, sy, 1.6 + (q % 3), 1.6 + (q % 3), 6), true, 2), '#eef2ff'); } c.globalAlpha = 1;
      if (roll >= end) { const u = t - 62 - end; this.gap(c, u, now); // danh đề lặng: cuốn sách hiện lại, lật tới trang cuối rồi gập
        if (u >= 14.5) { const a = smooth(14.5, 16, u), yb = Math.min(H, keView().bot) - 30;
          c.save(); c.globalAlpha = a; text(c, 'đọc lại từ đầu', 1290, 420, 36, 0.9, 'center', '255,220,180'); text(c, 'về nhà', 1290, 520, 36, 0.9, 'center', '255,220,180'); const chin = !LUU.get().j10 && SC.chuong9; if (chin) { text(c, 'mở trang thứ chín', 1290, 300, 40, 0.96, 'center', '255,196,220'); text(c, 'sách chưa hết đâu', 1290, 342, 26, 0.72, 'center', '240,226,206'); } else if (typeof khSo === 'function' && khSo() < 8) { text(c, khSo() ? 'còn ' + (8 - khSo()) + ' ánh đèn hồng' : 'lần này, nhớ để ý', 1290, 290, 28, 0.7, 'center', '255,190,216'); text(c, khSo() ? 'chưa gặp' : 'ánh đèn hồng', 1290, 326, 28, 0.7, 'center', '255,190,216'); } c.restore();
          this.r = [{ x: 1150, y: 370, w: 280, h: 80, f: () => location.assign('./?dem=1') }, { x: 1190, y: 470, w: 200, h: 84, f: () => location.assign('../../home/') }, ...(chin ? [{ x: 1130, y: 240, w: 320, h: 124, f: () => go('chuong9', 1800) }] : [])]; } }
    }
    vignette(c, 0.55); grain(c, 0.4);
  },
  sang() { if (this.di) return; this.di = 1; paperFlip(1); go('chuong9', 1500); },
  // Cảnh khép: sách mở lại, trang lật nhanh tới trang cuối "Hết", rồi bìa gập lại như lúc mở đầu nhưng ngược chiều.
  gap(c, u, now) {
    const noi = !!SC.chuong9, f = noi ? 0.6 : 1; if (u < (noi ? 0 : 1)) return;
    const LAT = noi ? [0.9, 1.35, 1.75, 2.1, 2.4] : [2.5, 3.2, 3.8, 4.25, 4.6], DL = noi ? [0.6, 0.55, 0.5, 0.5, 0.9] : [0.75, 0.7, 0.6, 0.55, 0.9], xong = LAT[4] + DL[4]; // năm trang lật, nhanh dần, trang cuối chậm lại
    const snd = (k, f) => { if (!(this.sk || (this.sk = {}))[k]) { this.sk[k] = 1; f(); } };
    LAT.forEach((a, i) => { if (u >= a) snd('l' + i, () => paperFlip(i === 4 ? 1 : 0)); });
    if (u >= xong + 0.3) snd('chuong', () => typeof bellPink === 'function' && bellPink());
    const GAP = noi ? 1e9 : 10.6, gk = ease(smooth(GAP, GAP + 1.8, u)), dich = ease(smooth(GAP + 2, GAP + 3.6, u));
    if (u >= GAP) snd('gap', () => paperFlip(1));
    if (u >= GAP + 1.8) snd('dap', () => { const t = ac.currentTime; burst(t, 0.3, 'lowpass', 160, 0.7, 0.28); burst(t + 0.02, 0.12, 'bandpass', 900, 0.8, 0.05); });
    const a = noi ? smooth(0, 0.8, u) : smooth(1, 2.4, u);
    c.save(); c.globalAlpha = a;
    // bàn gỗ và bóng đổ
    if (co20('sach')) banSach20(c); else paint(c, curve([[-400, 640], [400, 610], [1200, 616], [2000, 640], [2000, 1300], [-400, 1300]], true, 6), '#1c1420');
    const shift = -270 * dich, op = 1 - gk; // op: phần trang bên trái còn nằm mở
    c.translate(shift, 0);
    c.globalAlpha = a * 0.5; paint(c, curve(oval(SX + PW / 2 - (PW / 2) * (gk < 1 ? 1 : 0), PY1 + 26, gk < 1 ? 600 : 300, 26, 14), true, 4), '#05030a'); c.globalAlpha = a;
    const cuoi = u >= LAT[4] + DL[4] * 0.5; // trang cuối đã lật qua: bên phải chỉ còn mặt trong bìa sau
    // bên phải: xấp trang còn lại, hoặc mặt trong bìa sau
    if (cuoi) endPaper(c, SX, PY0 - 14, PW + 16, PY1 - PY0 + 28); else drawPage(c, 1);
    const trai = (cc) => { // trang trái: trang cuối cùng của cuốn sách
      cc.save(); cc.translate(SX, 0); cc.scale(-1, 1); endPaper(cc, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); cc.restore(); drawPage(cc, -1);
      if (!cuoi) return;
      const cx = SX - PW / 2, ka = smooth(xong + 0.2 * f, xong + 1.8 * f, u);
      cc.save(); cc.lineCap = 'round'; cc.lineWidth = 2; cc.strokeStyle = `rgba(201,160,98,${0.9 * ka})`; cc.beginPath(); for (let i = 0; i < 8; i++) { const an = (i * Math.PI) / 4, r = (i % 2 ? 12 : 22) * ka; cc.moveTo(cx, PY0 + 190); cc.lineTo(cx + Math.cos(an) * r, PY0 + 190 + Math.sin(an) * r); } cc.stroke(); cc.restore(); // kẻ thường: nét mực mọc từ 0 làm Chrome sập bộ vẽ, mất hết tranh
      text(cc, 'Hết', cx, PY0 + 330, 104, 0.92 * ka, 'center', '58,40,34', SERIF);
      const kl = smooth(xong + 1.2 * f, xong + 2.6 * f, u); inkLine(cc, [[cx - 110 * kl, PY0 + 372], [cx + 110 * kl, PY0 + 372]], 1.6, `rgba(58,42,34,${0.6 * kl})`);
            text(cc, 'Đêm dài nhất năm', cx, PY0 + 500, 26, 0.55 * smooth(xong + 2.6 * f, xong + 4 * f, u), 'center', '58,40,34');
      text(cc, 'Giáng sinh năm 2026', cx, PY0 + 538, 24, 0.5 * smooth(xong + 3 * f, xong + 4.4 * f, u), 'center', '217,96,127');
    };
    if (gk <= 0) trai(c);
    // những trang đang lật từ phải sang trái
    LAT.forEach((s0, i) => { const k = (u - s0) / DL[i]; if (k > 0 && k < 1) drawFlip(c, ease(k), i); });
    if (gk > 0) { // gập: cả xấp bên trái nâng lên quanh gáy rồi úp sang phải, lộ lại bìa trước
      const fx = -Math.cos(gk * Math.PI); // -1: nằm bên trái, 1: đã úp sang phải
      c.save(); c.translate(SX, 0); c.scale(Math.max(Math.abs(fx), 0.001), 1); c.translate(-SX, 0);
      if (fx < 0) { trai(c); c.globalAlpha = a * (1 - Math.abs(fx)) * 0.5; paint(c, [[SX - PW - 20, PY0 - 20], [SX, PY0 - 20], [SX, PY1 + 30], [SX - PW - 20, PY1 + 30]], '#2a1c14'); c.globalAlpha = a; }
      else { c.translate(SX, 0); bookCover(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28, now); c.globalAlpha = a * (1 - fx) * 0.6; paint(c, [[0, PY0 - 20], [PW + 20, PY0 - 20], [PW + 20, PY1 + 30], [0, PY1 + 30]], '#120a10'); c.globalAlpha = a; }
      c.restore();
    }
    c.restore();
    darkness(c, 0.5, [{ x: SX + (gk > 0.5 ? PW / 2 - 270 * dich : 0), y: 420, r: 760, a: 0.92 }, { x: 160, y: 560, r: 480, a: 0.6 }], '6,4,12');
  },
  tap(p) { if (this.het && !this.leng) { const u = (performance.now() - this.het) / 1000; if (u > 4.6 && u < 7.4) this.het = performance.now() - 7400; return; } const r = (this.r || []).find((x) => inR(p, x)); if (r) r.f(); },
};
