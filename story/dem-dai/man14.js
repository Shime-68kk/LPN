'use strict';
// TRANG THỨ CHÍN · CẢNH 4: KHO TRONG GÁY SÁCH
// Vết mực lục dẫn xuống đáy gáy sách: một cái kho vòm cũ, tường xếp toàn gáy sách màu, kệ gỗ đầy lọ thuỷ tinh mờ sương.
// Bọn Lùn Mực Lục nhốt các bạn trong lọ. Tờ giấy da trắng trơn: bé hồng rọi đèn lồng, hơi ấm làm hiện câu đố viết bằng mực ẩn.
// Đọc câu đố → nhìn nhãn vẽ tay trên lọ → chạm đúng lọ. Lọ sai: một con lùn nhảy ra trêu, cười khúc khích, thổi tắt một ngọn nến rồi chui xuống khe sàn.
// Đủ bốn lọ thì cánh cửa tròn bằng đồng sau lưng xoay mở, ánh trăng tràn vào.

const KH = { t0: 0, vong: 0, den: [800, 600], keo: false, nhiet: null, lo: [], ban: [], lun: [], nen: [], busy: false, sai: 0, xong: 0, cua: 0 };
// bốn câu đố: mỗi câu trỏ tới một nhãn vẽ trên lọ, không gọi thẳng tên
const DO9 = [
  { nhan: 'sao', ban: 'lac', cau: ['Ba bóng lưng gù lặng lẽ', 'đi theo một vì sao.'], dung: 'Ba anh lạc đà! Đi theo sao mãi, lạc vào tận đây hả?' },
  { nhan: 'mu', ban: 'cuu', cau: ['Ai từng đội chiếc mũ len', 'của người lính đêm đình chiến?'], dung: 'Cừu con! Lại kéo mũ che kín mắt nên mới bị bắt chứ gì!' },
  { nhan: 'cam', ban: 'cho', cau: ['Kẻ mê quả vàng tròn', 'nằm trong chiếc tất bên lò sưởi.'], dung: 'Chú chó mê cam đây rồi! Vẫn còn ôm quả cam trong miệng!' },
  { nhan: 'not', ban: 'chuot', cau: ['Kẻ từng gặm câm cây đàn', 'trong một làng tuyết năm xưa.'], dung: 'Chú chuột nhạc trưởng! Lần này không gặm đàn nữa nhé!' },
];
const NHAN_GIA = ['trang', 'khoa', 'long', 'chuong']; // nhãn của bốn lọ có lùn: trăng, chìa khoá, lông chim, chuông (chuông dễ nhầm với nốt nhạc)
const LO_VT = [[180, 398], [400, 398], [180, 608], [400, 608], [1210, 398], [1430, 398], [1210, 608], [1430, 608]];
const SAN = 736, GIAY = { x: 800, y: 470, w: 400, h: 200 };

// ---------- vẽ nền kho (vẽ sẵn) ----------
let BGK = null;
function bakeKho() {
  const [cv, c] = layer(W, H); BGK = cv;
  // tường hậu: hàng hàng gáy sách cũ nhiều màu, chỉ vàng, chữ mạ mờ
  c.fillStyle = '#120c14'; c.fillRect(0, 0, W, H);
  seed = 5; const MAU = ['#7a2a30', '#2a4a5a', '#6a5428', '#3a2a4a', '#5a3a26', '#2a4a3a', '#8a4a2a', '#4a2030'];
  for (let r = 0; r < 9; r++) { const y0 = 20 + r * 86; let x = -10 + (r % 2) * 14; while (x < W) { const w = 18 + rnd() * 26, h = 70 + rnd() * 12, col = MAU[Math.floor(rnd() * MAU.length)];
      const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, shade(col, -0.35)); g.addColorStop(0.4, col); g.addColorStop(1, shade(col, -0.45)); c.fillStyle = g; c.fillRect(x, y0 + 84 - h, w - 1, h);
      c.fillStyle = 'rgba(214,170,96,.55)'; c.fillRect(x + 2, y0 + 84 - h + 8, w - 5, 2); c.fillRect(x + 2, y0 + 84 - 12, w - 5, 2);
      if (rnd() > 0.6) { c.fillStyle = 'rgba(214,170,96,.35)'; c.fillRect(x + w / 2 - 2, y0 + 84 - h + 22, 3, h * 0.4); }
      x += w + (rnd() > 0.92 ? 10 : 0); }
    c.fillStyle = '#2a1a14'; c.fillRect(0, y0 + 84, W, 6); }
  // vòm đá: hai sườn cong, cột hai bên
  const vom = (x0, x1, yTop, yChan) => { const p = []; for (let k = 0; k <= 20; k++) { const a = Math.PI - (k / 20) * Math.PI; p.push([(x0 + x1) / 2 + Math.cos(a) * (x1 - x0) / 2, yChan - Math.sin(a) * (yChan - yTop)]); } return p; };
  const ngoai = [[-20, -20], [W + 20, -20], [W + 20, H + 20], [-20, H + 20]], trong = vom(60, 1540, 40, 760);
  c.save(); c.beginPath(); c.moveTo(-20, -20); c.lineTo(W + 20, -20); c.lineTo(W + 20, H + 20); c.lineTo(-20, H + 20); c.closePath(); trong.slice().reverse().forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.clip('evenodd');
  tuongDa(c, ngoai, '#4a4256', 9, { bw: 56, bh: 26 }); c.restore();
  inkMo(c, trong, 5, INK, 2); for (let k = 2; k < 20; k += 3) { const [a, b2] = [trong[k], trong[k + 1]]; inkLine(c, [[a[0], a[1]], [a[0] + (a[0] - 800) * 0.06, a[1] - 34]], 2, 'rgba(18,14,29,.6)', k); }
  // sàn đá lát, mực lục rỉ từ khe
  const san = [[-20, SAN], [W + 20, SAN], [W + 20, H + 20], [-20, H + 20]]; tuongDa(c, san, '#3a3446', 3, { bw: 90, bh: 30 });
  const gs = c.createLinearGradient(0, SAN, 0, H); gs.addColorStop(0, 'rgba(0,0,0,0)'); gs.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = gs; c.fillRect(0, SAN, W, H - SAN);
  inkLine(c, [[-20, SAN], [W + 20, SAN]], 3, INK);
  // kệ gỗ hai bên: ván dày, giá đỡ cong, đồng xu vàng, nến
  [[90, 520], [1190, 1520]].forEach(([x0, x1], s) => { [400, 610].forEach((y, r) => {
    const van = [[x0, y], [x1, y], [x1 + 6, y + 22], [x0 - 6, y + 22]]; const gv = c.createLinearGradient(0, y, 0, y + 22); gv.addColorStop(0, '#8a5a36'); gv.addColorStop(1, '#4a2c1a'); c.fillStyle = gv; c.fill(poly(van)); inkKin(c, van, 2.6, INK, s * 2 + r);
    [x0 + 30, x1 - 30].forEach((bx, k) => inkLine(c, curve([[bx, y + 22], [bx, y + 50], [bx + (k ? 20 : -20), y + 60]], false, 5), 7, '#3a2418', k));
    seed = 60 + s * 9 + r; for (let i = 0; i < 9; i++) { const cx = lerp(x0 + 20, x1 - 20, rnd()), cy = y - 3 - rnd() * 4; c.fillStyle = '#d9a84a'; c.beginPath(); c.ellipse(cx, cy, 7, 3, 0, 0, 6.283); c.fill(); c.strokeStyle = '#7a5a24'; c.lineWidth = 1.2; c.stroke(); }
  }); });
  // đống vàng ở hai góc sàn
  [[60, 1], [1540, -1]].forEach(([x, d]) => { seed = x; for (let i = 0; i < 60; i++) { const cx = x + d * rnd() * 160, cy = SAN + 6 - rnd() * (70 - Math.abs(cx - x) * 0.4); c.fillStyle = rnd() > 0.3 ? '#e0b250' : '#f4d888'; c.beginPath(); c.ellipse(cx, cy, 9, 4, rnd() - 0.5, 0, 6.283); c.fill(); c.strokeStyle = '#8a6a2a'; c.lineWidth = 1; c.stroke(); } });
}
// cánh cửa tròn bằng đồng: vành khắc, bánh răng xoay, chốt hình ngôi sao
function cuaDong(c, now, mo) {
  const x = 800, y = 230, r = 118;
  sang(c, x, y, 260, mo > 0 ? '200,220,255' : '255,200,120', 0.25 + mo * 0.6);
  if (mo > 0) { c.save(); c.beginPath(); c.arc(x, y, r - 6, 0, 6.283); c.clip(); const g = c.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, '#e8f0ff'); g.addColorStop(1, '#5a6a9a'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); }
  c.save(); c.translate(x - mo * 210, y); c.rotate(-mo * 2.2);
  const g = c.createRadialGradient(-30, -40, 10, 0, 0, r); g.addColorStop(0, '#d8a860'); g.addColorStop(0.6, '#9a6a34'); g.addColorStop(1, '#4a2e18'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.fill();
  c.strokeStyle = '#2a1a10'; c.lineWidth = 5; c.stroke();
  for (const rr of [r - 16, r - 40, 44]) { c.strokeStyle = 'rgba(42,26,16,.7)'; c.lineWidth = 2.4; c.beginPath(); c.arc(0, 0, rr, 0, 6.283); c.stroke(); }
  for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283; c.fillStyle = '#f0cc80'; c.beginPath(); c.arc(Math.cos(a) * (r - 8), Math.sin(a) * (r - 8), 3, 0, 6.283); c.fill(); }
  // bánh răng lớn xoay chậm giữa hai vành
  const banhRang = (gx, gy, gr, n, rot) => { c.save(); c.translate(gx, gy); c.rotate(rot); c.fillStyle = '#b8884a'; c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * 6.283, rr = i % 2 ? gr : gr + 7; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.strokeStyle = '#2a1a10'; c.lineWidth = 2; c.stroke(); c.fillStyle = '#4a2e18'; c.beginPath(); c.arc(0, 0, gr * 0.35, 0, 6.283); c.fill(); c.restore(); };
  banhRang(-60, -30, 20, 10, now * 0.0006); banhRang(58, 34, 16, 8, -now * 0.00075); banhRang(-30, 62, 12, 7, now * 0.001);
  starAt(c, 0, 0, 12, 0.95, '255,226,160');
  // bốn ổ khoá nhỏ quanh vành: sáng lên theo số bạn đã cứu
  for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + (i / 4) * 6.283, lx = Math.cos(a) * (r - 28), ly = Math.sin(a) * (r - 28), on = i < KH.vong; c.fillStyle = on ? '#fff2c0' : '#2a1a10'; c.beginPath(); c.arc(lx, ly, 7, 0, 6.283); c.fill(); if (on) sang(c, lx, ly, 30, '255,226,160', 0.9); }
  c.restore();
}
// lọ thuỷ tinh mờ sương: nút bần, nhãn giấy vẽ tay, bên trong là một bóng mờ
function veLo(c, L, now) {
  if (!L.mo && KH.daDoc && !KH.busy) { const p = 0.5 + 0.5 * Math.sin(now * 0.004 + L.x * 0.01); sang(c, L.x, L.y - 60, 120, '255,236,190', 0.35 * p); c.save(); c.globalAlpha = 0.35 + 0.4 * p; c.strokeStyle = '#ffe8b0'; c.lineWidth = 2.4; c.setLineDash([6, 8]); c.lineDashOffset = -now * 0.02; c.beginPath(); c.ellipse(L.x, L.y - 58, 62, 80, 0, 0, 6.283); c.stroke(); c.restore(); }
  const { x, y } = L, w = 92, h = 118, top = y - h, rung = L.rung ? Math.sin(now * 0.08) * 3 * Math.max(0, 1 - (now - L.rung) / 500) : 0;
  c.save(); c.translate(x + rung, 0);
  const vo = curve([[-w / 2, y - 6], [-w / 2 - 2, top + 26], [-w / 2 + 10, top + 12], [-22, top + 8], [-22, top - 4], [22, top - 4], [22, top + 8], [w / 2 - 10, top + 12], [w / 2 + 2, top + 26], [w / 2, y - 6], [w / 2 - 8, y], [-w / 2 + 8, y]].map(([a, b]) => [a, b]), true, 4);
  // ánh bên trong
  const col = L.mau; sang(c, 0, y - h / 2, 110, col, L.mo ? 0.2 : 0.5 + 0.15 * Math.sin(now * 0.002 + x));
  c.save(); c.clip(poly(vo));
  const gi = c.createRadialGradient(0, y - h / 2, 4, 0, y - h / 2, 70); gi.addColorStop(0, `rgba(${col},.55)`); gi.addColorStop(1, `rgba(${col},.08)`); c.fillStyle = gi; c.fillRect(-60, top - 10, 120, h + 20);
  // bóng mờ bên trong (chưa mở): đoán được dáng nhưng không rõ
  if (!L.mo) { c.globalAlpha = 0.5; c.fillStyle = 'rgba(20,14,30,.8)'; c.beginPath(); c.ellipse(0, y - 34 + Math.sin(now * 0.002 + x) * 3, 22, 18, 0, 0, 6.283); c.fill(); if (L.lun) { c.globalAlpha = 0.6 + 0.4 * Math.sin(now * 0.003 + x); [-7, 7].forEach((d) => { c.fillStyle = '#7dffb0'; c.beginPath(); c.arc(d, y - 40, 2.6, 0, 6.283); c.fill(); }); } c.globalAlpha = 1; }
  // sương mờ trên kính
  c.fillStyle = 'rgba(230,236,255,.16)'; c.fillRect(-60, top - 10, 120, h + 20);
  c.restore();
  inkLine(c, vo, 2.6, 'rgba(18,14,29,.85)', x, false);
  inkLine(c, [[-w / 2 + 10, top + 30], [-w / 2 + 8, y - 20]], 3, 'rgba(255,255,255,.5)', x); // vệt sáng trên kính
  // nút bần
  if (!L.mo) { const nb = [[-20, top - 2], [20, top - 2], [17, top - 22], [-17, top - 22]]; const gn = c.createLinearGradient(0, top - 22, 0, top); gn.addColorStop(0, '#c89a66'); gn.addColorStop(1, '#8a6038'); c.fillStyle = gn; c.fill(poly(nb)); inkKin(c, nb, 2, INK, x); for (let k = 0; k < 4; k++) { c.fillStyle = 'rgba(80,50,30,.5)'; c.beginPath(); c.arc(-10 + k * 7, top - 12 + (k % 2) * 4, 1.4, 0, 6.283); c.fill(); } }
  // nhãn giấy buộc dây
  c.save(); c.translate(0, y - 46); c.rotate(L.nghieng);
  const nh = [[-34, -26], [34, -28], [36, 26], [-32, 28]]; paint(c, nh, '#f4ead0'); inkKin(c, nh, 2, '#5a4434', x);
  c.save(); c.scale(1.45, 1.45); veNhan(c, L.nhan, 0, 0); c.restore(); c.restore();
  c.restore();
}
// hình vẽ tay trên nhãn
function veNhan(c, k, x, y) {
  const mau = '#5a3a2a';
  if (k === 'sao') { const P = []; for (let i = 0; i < 10; i++) { const a = -1.5708 + i * 0.6283, r = i % 2 ? 5.6 : 13; P.push([x + Math.cos(a) * r, y + 1 + Math.sin(a) * r]); } paint(c, P, '#e2a83c'); paint(c, [P[9], P[0], P[1], [x, y + 1]], '#f6d27c'); inkLine(c, P.concat([P[0]]), 1.5, mau, 3, false); for (const [a, r] of [[-2.6, 16], [-0.5, 16], [1.57, 15]]) inkLine(c, [[x + Math.cos(a) * r, y + 1 + Math.sin(a) * r], [x + Math.cos(a) * (r + 3), y + 1 + Math.sin(a) * (r + 3)]], 1.2, '#b8862c'); }
  else if (k === 'mu') { // mũ len: chóp tròn có gân đan, vành gập sọc, quả bông trên đỉnh
    const ch = curve([[x - 13, y + 4], [x - 12, y - 6], [x - 6, y - 12], [x, y - 13], [x + 6, y - 12], [x + 12, y - 6], [x + 13, y + 4]], true, 4); paint(c, ch, '#6a7a52'); within(c, ch, () => { for (let i = -12; i <= 12; i += 4) inkLine(c, [[x + i, y + 4], [x + i * 0.6, y - 12]], 1, '#4a563c', i); }); inkLine(c, ch, 1.4, '#2a3020', 1, false);
    const vg = [[x - 15, y + 2], [x + 15, y + 2], [x + 15, y + 10], [x - 15, y + 10]]; paint(c, vg, '#8a9a6a'); inkLine(c, [[x - 15, y + 6], [x + 15, y + 6]], 1.4, '#c8323c'); inkLine(c, vg.concat([vg[0]]), 1.4, '#2a3020', 2, false);
    for (let i = 0; i < 6; i++) { const a2 = i * 1.05; c.fillStyle = '#e8e0c8'; c.beginPath(); c.arc(x + Math.cos(a2) * 3, y - 16 + Math.sin(a2) * 3, 3, 0, 6.283); c.fill(); } }
  else if (k === 'cam') orangeAt(c, x, y + 2, 0.9);
  else if (k === 'not') { inkLine(c, [[x + 4, y + 8], [x + 4, y - 12], [x + 12, y - 8]], 2.2, mau); c.fillStyle = mau; c.beginPath(); c.ellipse(x, y + 8, 5, 4, -0.4, 0, 6.283); c.fill(); }
  else if (k === 'trang') { c.fillStyle = '#c8a050'; c.beginPath(); c.arc(x, y, 10, 0, 6.283); c.fill(); c.fillStyle = '#efe2c4'; c.beginPath(); c.arc(x + 5, y - 3, 9, 0, 6.283); c.fill(); }
  else if (k === 'khoa') { c.strokeStyle = mau; c.lineWidth = 2.4; c.beginPath(); c.arc(x - 7, y, 5, 0, 6.283); c.stroke(); inkLine(c, [[x - 2, y], [x + 13, y]], 2.4, mau); inkLine(c, [[x + 9, y], [x + 9, y + 5]], 2, mau); inkLine(c, [[x + 13, y], [x + 13, y + 5]], 2, mau); }
  else if (k === 'long') { const L = curve([[x - 9, y + 8], [x - 11, y - 1], [x - 3, y - 10], [x + 12, y - 15], [x + 10, y - 3], [x + 2, y + 6]], true, 5); paint(c, L, '#c9d2dc'); within(c, L, () => { for (let i = 0; i < 7; i++) { const u = i / 6, gx = lerp(x - 9, x + 10, u), gy = lerp(y + 8, y - 13, u); inkLine(c, [[gx, gy], [gx - 9, gy - 3]], 0.9, '#8a96a6'); inkLine(c, [[gx, gy], [gx + 3, gy + 8]], 0.9, '#8a96a6'); } }); inkLine(c, L, 1.3, mau, 2, false); inkLine(c, curve([[x - 15, y + 14], [x - 5, y + 3], [x + 11, y - 14]], false, 5), 1.7, mau); }
  else if (k === 'chuong') { paint(c, curve([[x - 10, y + 8], [x - 7, y - 6], [x, y - 10], [x + 7, y - 6], [x + 10, y + 8]], true, 4), '#d9a84a'); inkLine(c, [[x - 11, y + 8], [x + 11, y + 8]], 2, mau); c.fillStyle = mau; c.beginPath(); c.arc(x, y + 10, 2.4, 0, 6.283); c.fill(); }
}
// Lùn Mực Lục: thân giọt mực, tai nhọn, mắt lục to, tay chân que; lúc nhảy ra thì cười khúc khích rồi chạy biến
function veLun(c, x, y, s, now, o = {}) {
  const nhun = Math.abs(Math.sin(now * 0.02 + (o.k || 0))) * 6;
  c.save(); c.translate(x, y - nhun); c.scale(s * (o.dir || 1), s);
  c.globalAlpha = 0.35; c.fillStyle = '#000'; c.beginPath(); c.ellipse(0, nhun + 2, 20, 4, 0, 0, 6.283); c.fill(); c.globalAlpha = 1;
  [[-8, 0], [8, 1]].forEach(([u, i]) => { const sw = Math.sin(now * 0.03 + i * 3) * 8; inkLine(c, [[u, -14], [u + sw, 0]], 4, '#06060c', i); });
  const th = curve([[-16, -14], [-18, -34], [-8, -52], [0, -60], [8, -52], [18, -34], [16, -14], [0, -8]], true, 5); c.fillStyle = '#0a0a12'; c.fill(poly(th));
  [[-1], [1]].forEach(([d]) => paint(c, [[d * 8, -48], [d * 26, -62], [d * 14, -40]], '#0a0a12')); // tai nhọn
  c.save(); c.globalCompositeOperation = 'lighter'; inkLine(c, [[-4, -24], [2, -36], [-2, -46]], 1.4, 'rgba(110,255,170,.5)'); c.restore();
  sang(c, 0, -38, 40, '110,255,170', 0.7);
  [-7, 7].forEach((d) => { c.fillStyle = '#c8ffd8'; c.beginPath(); c.ellipse(d, -38, 5, 6, 0, 0, 6.283); c.fill(); c.fillStyle = '#062010'; c.beginPath(); c.arc(d + 1.5, -37, 2, 0, 6.283); c.fill(); });
  if (o.cuoi) { c.fillStyle = '#7dffb0'; c.beginPath(); c.moveTo(-8, -26); c.quadraticCurveTo(0, -16, 8, -26); c.closePath(); c.fill(); }
  [[-1, 0], [1, 1]].forEach(([d, i]) => inkLine(c, [[d * 14, -28], [d * 24, -36 + Math.sin(now * 0.04 + i) * 8]], 3.5, '#06060c', i));
  c.restore();
}
// tiếng: lọ thuỷ tinh, nút bần bật, lùn cười khúc khích, nến tắt phụt
function tingLo(n = 0) { if (!ac) return; glass(ac.currentTime, 84 + n, 0.04, 1.6, 0.5); }
function bopNut() { if (!ac) return; const t = ac.currentTime; tone(t, 520, 140, 0.12, 0.12, 'sine', master, 0.002); burst(t, 0.06, 'bandpass', 2200, 2, 0.06); }
function khucKhich() { if (!ac) return; const t = ac.currentTime; for (let i = 0; i < 6; i++) tone(t + i * 0.085, 1300 + (i % 2) * 260 + Math.random() * 80, 980, 0.035, 0.07, 'square', verb || master, 0.003); }
function tatNen() { if (!ac) return; burst(ac.currentTime, 0.35, 'highpass', 1800, 0.6, 0.05); }
function cuuRa() { if (!ac) return; const t = ac.currentTime; [72, 76, 79, 84].forEach((m, i) => glass(t + i * 0.09, m, 0.05, 2.4, 0.7)); }

Object.assign(KE_CHU, {
  'MT-03': 'Khi trang sách mở lại, chiếc xe trượt trống trơn. Lạc đà, cừu con, chú chó, chú chuột… đều biến mất. Chỉ còn những vệt mực lục nhỏ xíu, dẫn sâu xuống gáy sách.',
  'MT-04': 'Ở đáy gáy sách có một cái kho cũ. Những gì bị nuốt mất đều nằm im ở đây, trong những chiếc lọ thuỷ tinh mờ sương.',
  'MT-05': 'Cánh cửa đồng xoay mở. Phía bên kia, ánh trăng đang chờ.',
});
SC.kho9 = {
  enter() {
    if (!BGK) bakeKho();
    const nhan = [...DO9.map((d) => d.nhan), ...NHAN_GIA]; seed = 17; for (let i = nhan.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [nhan[i], nhan[j]] = [nhan[j], nhan[i]]; }
    const MAU_LO = ['255,190,120', '255,150,190', '140,220,255', '200,160,255', '255,220,140', '150,255,200', '255,170,140', '190,200,255'];
    Object.assign(KH, { t0: performance.now(), vong: 0, keo: false, busy: false, sai: 0, xong: 0, cua: 0, ban: [], lun: [], den: [718, 722], dich: null, roi: 0, dv: [0, 0], tayXY: null, ax: 680, ex: 596, daDoc: 0, cuoiT: 0, giat: 0,
      lo: LO_VT.map(([x, y], i) => ({ x, y, nhan: nhan[i], lun: NHAN_GIA.includes(nhan[i]), mau: MAU_LO[i], nghieng: (i % 3 - 1) * 0.08, mo: 0 })),
      nen: [[560, 120], [1040, 120], [470, 300], [1130, 300], [300, 160], [1300, 160]].map(([x, y], i) => ({ x, y, sang: 1, k: i })) });
    const [nc, nx] = layer(GIAY.w, GIAY.h); KH.nhiet = { cv: nc, x: nx }; const [tc, tx] = layer(GIAY.w, GIAY.h); KH.tam = { cv: tc, x: tx };
    J.ho = []; J.noi = null; keLoad(['MT-03', 'MT-04', 'MT-05']);
    KH.busy = true;
    (async () => {
      await keP('MT-04'); await waitMs(300);
      noi('Tờ giấy da này trắng trơn… Nhưng mực lục sợ nhất là hơi ấm.', 'ong'); await waitMs(J.noi.ms + 200);
      noi('Bé hồng, rọi đèn lồng lên tờ giấy thử xem!', 'ong'); await waitMs(J.noi.ms);
      KH.busy = false; hints(['kéo đèn lồng của bé hồng lên tờ giấy da', 'giữ đèn trên tờ giấy, rê chậm qua lại để chữ hiện ra'], 5);
    })();
  },
  leave() { hintsOff(); },
  draw(c, now, dt) {
    if (!BGK) bakeKho();
    c.drawImage(BGK, 0, 0);
    cuaDong(c, now, KH.cua ? ease(smooth(KH.cua, KH.cua + 2600, now)) : 0);
    // nến lơ lửng quanh vòm
    KH.nen.forEach((n) => { if (n.sang) nenBay(c, n.x, n.y, 0.9, now, n.k); else { c.save(); c.translate(n.x, n.y + Math.sin(now * 0.0011 + n.k * 1.9) * 7); c.scale(0.9, 0.9); const g = c.createLinearGradient(-6, 0, 6, 0); g.addColorStop(0, '#9a907e'); g.addColorStop(1, '#6a604e'); c.fillStyle = g; c.fillRect(-6, -30, 12, 30); c.globalAlpha = 0.4; paint(c, curve(oval(2, -46 - ((now * 0.02) % 20), 4, 6, 8), true, 3), '#8a8a9a'); c.restore(); } });
    // lọ trên kệ
    KH.lo.forEach((L) => veLo(c, L, now));
    // tờ giấy da ghim dưới cửa
    toGiay(c, now);
    // lùn đang chạy biến
    KH.lun = KH.lun.filter((u) => { const k = (now - u.t) / 2400; if (k >= 1) return false; const x = lerp(u.x, u.toi, ease(clamp((k - 0.25) / 0.75, 0, 1))), y = k < 0.25 ? u.y - Math.sin((k / 0.25) * Math.PI) * 60 + (SAN - u.y) * (k / 0.25) : SAN;
      veLun(c, x, y, 0.9, now, { cuoi: true, dir: u.toi > u.x ? 1 : -1, k: u.t }); return true; });
    // các bạn đã cứu: đứng thành hàng dưới sàn bên phải, nhún nhảy
    const xep = { lac: 1160, cuu: 1300, cho: 1400, chuot: 1480 };
    KH.ban.forEach((b) => { const k = smooth(b.t, b.t + 1300, now), fx = lerp(b.x, xep[b.ban], k), fy = lerp(b.y, SAN, k) - Math.sin(k * Math.PI) * 140, vui = Math.abs(Math.sin(now * 0.008 + fx)) * 6 * k;
      if (b.ban === 'lac') for (let i = 0; i < 3; i++) drawCamel(c, fx - 70 + i * 62, fy - vui * (i % 2), 0.36, { cloth: ['#9c3c4a', '#2c5a6a', '#a87a2c'][i] });
      else if (b.ban === 'cuu') { drawSheep(c, fx, fy - vui, 0.6, { dir: -1 }); muLen(c, fx - 10, fy - 50 - vui, 0.42, 0.3, -0.1); }
      else if (b.ban === 'cho') { drawCho9(c, fx, fy - vui, 0.6, { dir: -1, vay: 1 }); orangeAt(c, fx - 44, fy - 58 - vui, 0.8); }
      else drawMouse(c, fx, fy - vui, 1.4, { sway: Math.sin(now * 0.01) * 0.2 }); });
    // ông + hai bé
    dienKho(c, now, dt);
    bui(c, now, 24, 0, 140, W, 600, '255,220,160', 0.7, 90);
    darkness(c, 0.42, [{ x: 800, y: 230, r: 340, a: 0.6 + (KH.cua ? 0.4 : 0) }, { x: KH.den[0], y: KH.den[1], r: 300, a: 0.95 }, ...KH.lo.map((L) => ({ x: L.x, y: L.y - 60, r: 150, a: 0.55 })), ...KH.nen.filter((n) => n.sang).map((n) => ({ x: n.x, y: n.y - 30, r: 140, a: 0.5 })), { x: 1200, y: SAN - 40, r: 260, a: 0.4 }], '6,4,14');
    // đếm: bốn ổ khoá trên cửa đã tự sáng, khỏi cần chữ
    veHo(c, now); veNoi(c, now);
    vignette(c, 0.55); grain(c, 0.45);
    if (KH.xong) { const a = smooth(KH.xong, KH.xong + 1500, now); c.fillStyle = `rgba(6,4,12,${0.5 * a})`; c.fillRect(-400, -400, W + 800, H + 800); text(c, 'Còn tiếp…', 800, 470, 44, a, 'center', '230,236,255', SERIF); }
  },
  down(p) { if (KH.busy || KH.xong) return; if (dist(p, KH.den) < 90 * TAY || inR(p, { x: GIAY.x - GIAY.w / 2, y: GIAY.y - GIAY.h / 2, w: GIAY.w, h: GIAY.h })) { KH.keo = true; KH.dich = [clamp(p[0], 520, 1080), clamp(p[1] + 20, 330, 700)]; hintsOff(); } },
  move(p, b) { if (KH.keo && b) KH.dich = [clamp(p[0], 520, 1080), clamp(p[1] + 20, 330, 700)]; },
  up(p, moved) {
    if (KH.keo) { KH.keo = false; if (!moved) {} else return true; }
    if (!p || KH.busy || KH.xong) return true;
    const L = KH.lo.find((q) => !q.mo && Math.abs(p[0] - q.x) < 56 && p[1] > q.y - 150 && p[1] < q.y + 10);
    if (L) { moLo(L); return true; }
    if (dist(p, [960, SAN - 90]) < 90 * TAY) { J.cuoi = performance.now() + 1000; hoHo(990, SAN - 220, 0.5, 'nho'); }
    return true;
  },
};
// tờ giấy da + chữ ẩn: chỗ nào đèn rọi qua thì nóng lên, chữ hiện ra và giữ lại
function toGiay(c, now) {
  const { x, y, w, h } = GIAY, x0 = x - w / 2, y0 = y - h / 2, d = DO9[KH.vong];
  inkLine(c, [[x, y0 - 40], [x, y0 + 6]], 2, '#2a1a10'); c.fillStyle = '#c9a062'; c.beginPath(); c.arc(x, y0 + 4, 6, 0, 6.283); c.fill();
  const gp = [[x0 - 4, y0 + 4], [x0 + w * 0.3, y0 - 2], [x0 + w + 4, y0 + 6], [x0 + w - 2, y0 + h * 0.6], [x0 + w + 6, y0 + h + 2], [x0 + w * 0.5, y0 + h - 4], [x0 - 2, y0 + h + 4], [x0 + 4, y0 + h * 0.4]];
  const g = c.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#efe0bc'); g.addColorStop(1, '#d6c094'); c.fillStyle = g; const pg = poly(curve(gp, true, 4)); c.fill(pg);
  c.save(); c.clip(pg); c.globalAlpha = 0.9; c.fillStyle = c.createPattern(vanGiay(), 'repeat'); c.fillRect(x0 - 10, y0 - 10, w + 20, h + 20); for (const [u, z, r] of [[0.05, 0.9, 60], [0.97, 0.08, 70], [0.9, 0.95, 46], [0.02, 0.06, 40]]) sang(c, x0 + w * u, y0 + h * z, r, '96,64,30', 0.34); c.restore();
  inkLine(c, curve(gp, true, 4), 2.4, '#5a4434', 1, false);
  if (!d) return;
  // nhiệt: đèn nằm trên giấy thì in một vệt ấm mềm vào tấm nhiệt
  const N = KH.nhiet.x, [lx, ly] = [KH.den[0] - x0, KH.den[1] - 40 - y0];
  if (lx > -60 && lx < w + 60 && ly > -60 && ly < h + 60 && !KH.busy) { const gr = N.createRadialGradient(lx, ly, 0, lx, ly, 80); gr.addColorStop(0, 'rgba(0,0,0,.09)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); N.fillStyle = gr; N.fillRect(lx - 80, ly - 80, 160, 160); }
  // chữ ẩn chỉ lộ ở chỗ đã nóng
  const T = KH.tam.x; T.clearRect(0, 0, w, h); T.globalCompositeOperation = 'source-over';
  T.font = `30px ${HAND}`; T.textAlign = 'center'; T.fillStyle = '#7a2a18'; d.cau.forEach((s, i) => T.fillText(s, w / 2, 82 + i * 46));
  T.globalCompositeOperation = 'destination-in'; T.drawImage(KH.nhiet.cv, 0, 0); T.globalCompositeOperation = 'source-over';
  c.drawImage(KH.tam.cv, x0, y0);
  // đo mức chữ đã hiện: đủ thì gợi ý chuyển sang tìm lọ
  if (!KH.daDoc && now - (KH.doT || 0) > 400) { KH.doT = now; const im = N.getImageData(0, 50, w, 110).data; let s = 0; for (let i = 3; i < im.length; i += 64) s += im[i]; const k = s / (im.length / 64) / 255; if (k > 0.45) { KH.daDoc = 1; noi('Đọc được rồi! Nhìn hình trên nhãn mấy cái lọ kia, chạm vào lọ hợp với câu đố!', 'ong', 3000); hints(['chạm vào chiếc lọ có hình hợp với câu đố', 'mỗi lọ có một hình vẽ trên nhãn giấy', 'nghĩ xem câu đố đang nói về con vật nào, nó gắn với đồ vật gì'], 2); } }
}
async function moLo(L) {
  const d = DO9[KH.vong]; if (!d) return; KH.busy = true; L.rung = performance.now(); tingLo(KH.vong); hintsOff();
  await waitMs(350);
  if (L.nhan === d.nhan) {
    L.mo = 1; bopNut(); cuuRa(); lucLac(0.6); hoHo(L.x, L.y - 200, 0.4, 'nho');
    KH.ban.push({ ban: d.ban, x: L.x, y: L.y - 20, t: performance.now() }); KH.cuoiT = performance.now() + 2000; KH.giat = 0;
    await waitMs(900); noi(d.dung, 'ong'); J.cuoi = performance.now() + 1500; await waitMs(J.noi.ms + 200);
    KH.vong++; KH.daDoc = 0; KH.sai = 0; KH.nhiet.x.clearRect(0, 0, GIAY.w, GIAY.h);
    if (KH.vong >= DO9.length) { hetKho(); return; }
    noi(['Tờ giấy lại hiện chữ mới kìa! Rọi tiếp đi!', 'Còn hai bạn nữa. Đèn đâu, đèn đâu!', 'Bạn cuối cùng rồi! Rọi chậm thôi kẻo sót chữ.'][KH.vong - 1], 'ong', 2200);
  } else {
    L.mo = 1; bopNut(); KH.sai++; KH.giat = performance.now(); khucKhich();
    KH.lun.push({ x: L.x, y: L.y - 30, toi: L.x < 800 ? -80 : W + 80, t: performance.now() });
    const n = KH.nen.find((q) => q.sang); if (n) setTimeout(() => { n.sang = 0; tatNen(); }, 900);
    await waitMs(700); noi(['Úi! Lọ này toàn mực, có một tên lùn trốn trong đó!', 'Hí hí… lại một tên nữa! Đọc kỹ câu đố xem nào.', 'Chà, bọn này thổi tắt cả nến rồi. Nhìn kỹ hình trên nhãn nhé.'][Math.min(2, KH.sai - 1)], 'ong'); await waitMs(J.noi.ms);
    hints(['đọc lại câu đố rồi chạm vào lọ có hình hợp', 'câu đố nhắc tới một đồ vật, tìm hình đồ vật đó trên nhãn'], 2);
    if (!L.lun) L.mo = 0; // lọ đang giữ một bạn của câu đố khác: đậy lại, tới câu của nó còn chọn được
  }
  KH.busy = false;
}
async function hetKho() {
  KH.busy = true; await waitMs(400); lucLac(1); hoHo(990, SAN - 260, 1, 'to'); J.cuoi = performance.now() + 2500;
  if (ac) { const t = ac.currentTime; tone(t, 60, 40, 0.15, 2.5, 'sine'); burst(t, 2.4, 'lowpass', 400, 1, 0.1); }
  KH.cua = performance.now(); await waitMs(2400);
  await keP('MT-05'); LUU.set('j4', Date.now());
  if (SC.trang9) go('trang9', 1800); else KH.xong = performance.now();
}
// đèn lồng: lúc nghỉ thì anh cầm trên tay như thường; kéo lên tờ giấy thì nó rời tay, lơ lửng bay theo, tay anh chỉ giơ lên dẫn
function denKho(dt) {
  const T = KH.tayXY || [KH.ax + 38, SAN - 14], di = KH.keo || (KH.dich && !KH.busy && !KH.daDoc), D = di ? KH.dich : T, w = di ? 13 : 7, n = Math.max(1, Math.ceil(dt / 0.02));
  if (!KH.dv) KH.dv = [0, 0]; if (di && !KH.roi) KH.roi = performance.now();
  if (!KH.roi) { KH.den = T.slice(); KH.dv = [0, 0]; KH.to = 0; return; }
  KH.to = lerp(KH.to || 0, di ? 1 : clamp(dist(KH.den, T) / 160, 0, 1), 1 - Math.exp(-dt * 7));
  for (let i = 0; i < n; i++) for (const j of [0, 1]) { KH.dv[j] += ((D[j] - KH.den[j]) * w * w - KH.dv[j] * 2 * w) * dt / n; KH.den[j] += KH.dv[j] * dt / n; }
  if (!di) { KH.dich = null; if (dist(KH.den, T) < 4 && Math.hypot(...KH.dv) < 40) KH.roi = 0; }
}
// bụi vàng chạy từ lòng bàn tay lên quai đèn: thưa, lấp lánh, uốn nhẹ
function buiDan(c, x0, y0, x1, y1, now, a = 1) {
  const n = 18, dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, c0 = d * 0.1; c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const u = (i / n + now * 0.00026) % 1, s = Math.sin(u * Math.PI), w = s * (c0 + 9 * Math.sin(u * 8 - now * 0.0032 + (i % 3) * 2.1)), k = Math.sqrt(s) * (0.5 + 0.5 * Math.sin(now * 0.011 + i * 2.4)); starAt(c, x0 + dx * u + nx * w, y0 + dy * u + ny * w, 1.8 + (i * 37 % 10) * 0.3, a * (0.25 + 0.75 * k) * s, i % 3 ? '255,224,150' : '255,186,212'); }
  c.restore();
}
// diễn: ông + hai bé đứng dưới tờ giấy; đèn bay tới đâu thì hai bé bước theo tới đó
function dienKho(c, now, dt = 0.016) {
  const vui = KH.cuoiT && now < KH.cuoiT, giat = KH.giat && now - KH.giat < 1600;
  const dangDoc = KH.keo || !!KH.roi, bEm = vui ? 'cuoi' : giat ? 'ngac' : null, bAnh = vui ? 'cuoi' : giat ? 'ngac' : KH.keo ? 'gan' : null;
  if (KH.ax === undefined) { KH.ax = 680; KH.ex = 596; }
  const dichA = KH.roi ? clamp(KH.den[0] - 74, 650, 846) : 680, buocA = dichA - KH.ax; if (Math.abs(buocA) > (KH.dangDi ? 6 : 46)) { KH.dangDi = 1; KH.ax += clamp(buocA * 3.2, -150, 150) * dt; } else KH.dangDi = 0;
  const buocE = KH.ax - 84 - KH.ex; if (Math.abs(buocE) > (KH.dangDiE ? 5 : 26)) { KH.dangDiE = 1; KH.ex += clamp(buocE * 3, -140, 140) * dt; } else KH.dangDiE = 0;
  denKho(dt);
  const [lx, ly] = KH.den, ax = KH.ax, ay = SAN, S = 0.64, ben = lx >= ax ? 1 : -1, ngoc = clamp((ay - 60 - ly) / 260, 0, 1);
  cu(c, KH.ex, SAN, { nhay: vui ? Math.abs(Math.sin(now * 0.012)) * 16 : 0, giat: giat ? KH.giat : 0, nghieng: dangDoc ? 0.04 : 0, cao: 62 }, (c2) => drawEm(c2, 0, 0, 0.62, { look: dangDoc ? clamp((lx - KH.ex) / 260, -0.8, 0.8) : 0.6, nhin: 0.6, nhinY: -ngoc * 0.9, bieu: bEm, lit: 0.3 }));
  const cuA = { nhay: vui ? Math.abs(Math.sin(now * 0.012 + 1)) * 14 : 0, giat: giat ? KH.giat + 120 : 0, nghieng: 0, cao: 72 };
  if (!KH.roi) { // đang cầm
    cu(c, ax, ay, cuA, (c2) => { const p = anhDen(c2, 0, 0, S, 1, { look: 0.45, nhin: 0.2, bieu: bAnh }); if (p) KH.tayXY = [ax + p[0], ay + p[1]]; });
    sang(c, lx, ly, 170, '255,170,200', 0.55);
  } else { // đèn đang bay: tay giơ hết tầm về phía đèn, bụi vàng nối lòng bàn tay với quai đèn
    const vx = ben * 35, vy = -57, a = Math.atan2((ly - 34 - ay) / S - vy, (lx - ax) / S - vx), hx = vx + Math.cos(a) * 31, hy = vy + Math.sin(a) * 31, dd = dist([ax + hx * S, ay + hy * S], [lx, ly - 34]);
    cu(c, ax, ay, cuA, (c2) => drawAnh(c2, 0, 0, S, { look: ben * 0.55, nhin: ben * 0.5, nhinY: -ngoc, bieu: bAnh, tay: [hx, hy], lit: ben * 0.4 }));
    buiDan(c, ax + (hx + Math.cos(a) * 6) * S, ay + (hy + Math.sin(a) * 6) * S, lx, ly - 36, now, clamp(dd / 50, 0, 1));
    sang(c, ax + hx * S, ay + hy * S, 26, '255,226,160', 0.6 * clamp(dd / 50, 0, 1));
    const g = clamp(-(KH.dv[0] || 0) * 0.0009, -0.45, 0.45) + 0.05 * Math.sin(now * 0.0021), by = Math.sin(now * 0.0024) * 3;
    sang(c, lx, ly, 190, '255,170,200', 0.7); drawLantern(c, lx, ly + by * (KH.to || 0), lerp(0.704, 1.04, KH.to || 0), P9.pink, 1, g);
  }
  const bOng = vui ? null : giat ? 'ngac' : KH.busy ? null : 'lo';
  cu(c, 960, SAN, { nhay: vui ? Math.abs(Math.sin(now * 0.02)) * 6 : 0, giat: giat ? KH.giat + 60 : 0, cao: 170 }, (c2) => drawOng(c2, 0, 0, 0.82, { look: -0.4, nhin: -0.6, cuoi: vui || (J.cuoi && now < J.cuoi), bieu: vui ? null : bOng }));
  J.ongXY = [1150, 262];
}
