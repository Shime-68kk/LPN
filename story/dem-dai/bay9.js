'use strict';
// TRANG THỨ CHÍN · MÁY BAY CỦA CẢ ĐỘI
// Trước đây cả đội là một khối cứng xoay nguyên khối, lại vẽ lại từng nét mỗi khung nên khựng. Ở đây:
//  · mỗi con được vẽ sẵn thành một vòng hoạt hình (vẫn là nét vẽ gốc), lúc chạy chỉ dán hình → nhẹ
//  · cả đội bám theo MỘT đường bay: con trước nhấc lên trước, con sau theo sau, tự nghiêng theo dốc, dây cương võng theo
//  · bụi vàng, tuyết tung là hạt có đà, có sức cản, có trọng lực; máy quay đuổi theo có độ trễ
const HINH9 = {};
function nuong9(key, w, h, ox, oy, n, giay, ve) { // giay: độ dài một vòng (giây) cho những thứ vẽ theo đồng hồ
  const q = 0.9, fw = Math.ceil(w * q), fh = Math.ceil(h * q), cot = Math.min(n, 8), [cv2, c] = layer(fw * cot, fh * Math.ceil(n / cot));
  const paint0 = paint; paint = (c2, pts, col) => { if (col !== '#0b0818') paint0(c2, pts, col); }; // bóng dưới chân vẽ riêng, không dính theo con vật lên trời
  try {
    for (let i = 0; i < n; i++) { const t = (i / n) * giay * 1000 + 700; performance.now = () => t;
      c.save(); c.beginPath(); c.rect((i % cot) * fw, Math.floor(i / cot) * fh, fw, fh); c.clip(); c.translate((i % cot) * fw + ox * q, Math.floor(i / cot) * fh + oy * q); c.scale(q, q); ve(c, i / n, t); c.restore(); }
  } finally { paint = paint0; delete performance.now; }
  HINH9[key] = { cv: cv2, fw, fh, w, h, ox, oy, n, cot };
}
function dan9(c, key, ph, x, y, goc, s, sx = 1, sy = 1) {
  const m = HINH9[key], i = Math.floor((((ph % 1) + 1) % 1) * m.n);
  c.save(); c.translate(x, y); c.rotate(goc); c.scale(s * sx, s * sy);
  c.drawImage(m.cv, (i % m.cot) * m.fw, Math.floor(i / m.cot) * m.fh, m.fw, m.fh, -m.ox, -m.oy, m.w, m.h); c.restore();
}
function bakeBay9() {
  const du = ['be', 'ong', 'thu', 'xe'].every((k) => typeof n9Co === 'function' && n9Co(k)); if (HINH9.xe && (HINH9.moi || !du)) return; // hình mới nạp xong thì nướng lại
  const V2 = 6.2832;
  ['#9c3c4a', '#2c5a6a', '#a87a2c'].forEach((m, k) => nuong9('lac' + k, 200, 175, 84, 155, 24, 1, (c, u) => drawCamel(c, 0, 0, 0.55, { step: u * V2, cloth: m })));
  nuong9('cuu', 150, 140, 75, 115, 24, 1, (c, u) => { drawSheep(c, 0, 0, 0.8, { step: u * V2 }); n9Co('thu') ? muLen(c, 30, -62, 0.44, 0, -0.06) : muLen(c, 20, -66, 0.55, 0, -0.1); });
  nuong9('cho', 190, 150, 95, 122, 16, V2 / 12, (c) => drawCho9(c, 0, 0, 0.8, { run: true, vay: 1 }));
  nuong9('em', 150, 130, 75, 105, 24, V2 / 5, (c, u) => drawEm(c, 0, 0, 0.7, { look: 0.5, step: u * V2, lit: 0.4 }));
  nuong9('anh', 240, 200, 90, 130, 16, V2 / 5, (c, u) => anhDen(c, 0, 0, 0.68, 1, { look: 0.4 }));
  nuong9('chuot', 100, 100, 50, 75, 12, 1, (c, u) => drawMouse(c, 0, 0, 1, { sway: Math.sin(u * V2) * 0.15 }));
  if (typeof xe9Sau === 'function' && n9Co('xe')) { nuong9('xesau', 420, 230, 220, 185, 1, 1, (c) => xe9Sau(c, 0, 0, 1, 0, 1)); nuong9('xe', 420, 190, 220, 145, 1, 1, (c) => xe9Truoc(c, 0, 0, 1, 0)); HINH9.moi = 1; } else nuong9('xe', 420, 190, 220, 145, 1, 1, (c) => drawXe9(c, 0, 0, 1, 0, 1));
  nuong9('thong', 110, 110, 55, 95, 1, 1, (c) => firTree(c, 0, 0, 70, { seed: 5, snow: 0.6 }));
  nuong9('ong', 200, 230, 100, 195, 8, 3.2, (c) => drawOng(c, 0, 0, 0.62, { ngoi: 1, look: 0.5, mu: 0 }));
  nuong9('ongcuoi', 200, 230, 100, 195, 12, 1.108, (c) => drawOng(c, 0, 0, 0.62, { ngoi: 1, look: 0.5, mu: 0, cuoi: true }));
  // cụm khói/tuyết mềm: nhiều quầng nhỏ chồng nhau, mép tan dần
  const mem = (key, r1, r2, n, trong, sangTren) => { const [cv2, c] = layer(r1, r1); seed = 31; for (let i = 0; i < n; i++) { const a = rnd() * V2, d = Math.sqrt(rnd()) * r1 * 0.26, x = r1 / 2 + Math.cos(a) * d, y = r1 / 2 + Math.sin(a) * d * 0.8, r = r2 * (0.6 + rnd() * 0.6); const gr = c.createRadialGradient(x, y - (sangTren ? r * 0.25 : 0), 0, x, y, r); gr.addColorStop(0, `rgba(${trong},.24)`); gr.addColorStop(1, `rgba(${trong},0)`); c.fillStyle = gr; c.fillRect(0, 0, r1, r1); } HINH9[key] = { cv: cv2 }; };
  mem('khoi', 160, 40, 26, '232,238,255'); mem('khoiTau', 160, 42, 22, '188,190,214', 1);
  { const [cv2, c] = layer(64, 64), gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,250,226,1)'); gr.addColorStop(0.16, 'rgba(255,222,150,.85)'); gr.addColorStop(0.45, 'rgba(255,180,90,.2)'); gr.addColorStop(1, 'rgba(255,160,70,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64); HINH9.dom = { cv: cv2 }; }
  // mây đêm: chân phẳng, đỉnh cuộn, mặt trên bắt trăng
  for (let k = 0; k < 3; k++) { const [cv2, c] = layer(760, 320); seed = 71 + k * 13;
    for (let l = 0; l < 3; l++) for (let i = 0; i < 26; i++) { const u = rnd(), x = 110 + u * 540, cao = Math.sin(u * 3.1416) * (90 + 50 * Math.sin(u * 9 + k * 2)), y = 225 - rnd() * cao - l * 8, r = (62 - l * 12) * (0.6 + rnd() * 0.6), col = ['62,72,122', '112,124,178', '206,216,250'][l]; const gr = c.createRadialGradient(x - l * 3, y - l * 9, 0, x, y, r); gr.addColorStop(0, `rgba(${col},${[0.5, 0.32, 0.17][l]})`); gr.addColorStop(1, `rgba(${col},0)`); c.fillStyle = gr; c.fillRect(x - r, y - r, r * 2, r * 2); }
    HINH9['may' + k] = { cv: cv2 }; }
}
function mem9(c, key, x, y, w, h, a) { if (a <= 0.004) return; c.globalAlpha = Math.min(1, a); c.drawImage(HINH9[key].cv, x - w / 2, y - h / 2, w, h); c.globalAlpha = 1; }

// ---------- vẽ cả đội bám theo một đường: at(u) → [x, y, góc]; u tính theo đơn vị của xe (0 = tâm xe, 1050 = bé hồng đi đầu) ----------
const DOI9 = [['lac0', 280, -6, 88], ['lac1', 430, -6, 88], ['lac2', 580, -6, 88], ['cuu', 740, -4, 44], ['cho', 860, -2, 40], ['em', 960, 0, 40], ['anh', 1050, 0, 44]];
function veDoiTheo(c, at, s, now, o = {}) {
  bakeBay9();
  const chay = o.chay ?? 1, troi = o.troi || (() => 0), xoc = o.xoc || (() => 0), lac = o.lac || 0;
  const vt = DOI9.map(([key, u, dy, cao], k) => {
    const [x, y, a] = at(u), b = clamp(troi(u), 0, 1), ph = now / 880 + k * 0.17, nh = ph * 6.2832;
    // dưới đất: nhún theo bước phi; trên trời: lượn sóng truyền từ đầu về cuối
    const nho = key === 'em' || key === 'anh' || key === 'cho', nhun = -Math.abs(Math.sin(nh)) * (nho ? 9 : 6) * chay * (1 - b), luon = Math.sin(now * 0.0034 - k * 0.62) * 9 * b;
    const goc = a + Math.cos(nh) * 0.045 * chay * (1 - b) + Math.cos(now * 0.0034 - k * 0.62) * 0.07 * b - xoc(u) * 0.12, d = (nhun + luon + dy - xoc(u) * 26) * s;
    return { key, ph: chay || b ? ph * (1 + 0) : 0.02 + k * 0, x: x - Math.sin(a) * d, y: y + Math.cos(a) * d, goc, cao, b, gx: x, gy: y };
  });
  const [X, Y, A0] = at(0), bx = clamp(troi(0), 0, 1), rung = (1 - bx) * chay * Math.sin(now * 0.021) * 1.6, A = A0 - xoc(0) * 0.1 + Math.sin(now * 0.0026) * 0.035 * bx, XY = (px, py) => [X + (px * Math.cos(A) - (py + rung) * Math.sin(A)) * s, Y + (px * Math.sin(A) + (py + rung) * Math.cos(A)) * s - xoc(0) * 22 * s];
  // bóng dưới đất: nhạt và rộng dần khi rời đất
  if (o.dat) [...vt.map((v) => [v.gx, v.gy, v.key.startsWith('lac') ? 60 : 36]), [X, Y, 150]].forEach(([x, y, r]) => { const cao = o.dat - y; if (cao > 260) return; c.fillStyle = `rgba(11,8,24,${0.42 * (1 - Math.max(0, cao) / 260)})`; c.beginPath(); c.ellipse(x, o.dat + 2, r * s * (1 + Math.max(0, cao) / 300), 9 * s, 0, 0, 6.2832); c.fill(); });
  // dây cương: nối từng con, võng theo khoảng cách và gió
  const moc = [XY(140, -40), ...vt.map((v) => [v.x + Math.sin(v.goc) * v.cao * 0.72 * s, v.y - Math.cos(v.goc) * v.cao * 0.72 * s])];
  const day = () => { c.beginPath(); c.moveTo(...moc[0]); for (let i = 1; i < moc.length - 1; i++) { const [a, b] = [moc[i - 1], moc[i]], vong = (9 + 5 * Math.sin(now * 0.006 - i)) * s * 1.6; c.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + vong, b[0], b[1]); } c.stroke(); };
  c.save(); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = 'rgba(18,14,29,.85)'; c.lineWidth = 6 * s; day(); c.strokeStyle = '#e0b060'; c.lineWidth = 3 * s; day(); c.restore();
  // xe: đồ trên xe ngả theo quán tính
  const nga = clamp(o.da || 0, -1, 1), co = o.co || 0;
  const [lx, ly] = XY(-160, -10); sang(c, lx, ly, (70 + 16 * Math.sin(now * 0.019)) * s * (1.5 + (o.lua || 0) * 2.4), '255,150,60', 0.6 + 0.3 * (o.lua || 0));
  dan9(c, HINH9.moi ? 'xesau' : 'xe', 0, ...XY(0, 0), A, s, 1 + co * 0.03, 1 - co * 0.05);
  dan9(c, 'thong', 0, ...XY(-128, -84), A - nga * 0.22 + Math.sin(now * 0.005) * 0.03, s);
  c.save(); if (HINH9.moi) { const [px, py] = XY(0, 0); c.translate(px, py); c.rotate(A); c.beginPath(); c.rect(-300 * s, -600 * s, 700 * s, 582 * s); c.clip(); c.rotate(-A); c.translate(-px, -py); } dan9(c, o.cuoi ? 'ongcuoi' : 'ong', now / 1600, ...XY(-22, -18 + co * 5), A - nga * 0.13 + Math.sin(now * 0.004) * 0.02, s * 1.06, 1, 1 - co * 0.04); c.restore();
  const [sx, sy] = XY(150, -46); sang(c, sx, sy, (120 + 20 * Math.sin(now * 0.005)) * s, '255,236,170', 0.6); mem9(c, 'dom', sx, sy, 44 * s, 44 * s, 1);
  dan9(c, 'chuot', now / 1050, ...XY(86, -47 - Math.abs(nga) * 4), A - nga * 0.2, s, HINH9.moi ? -1 : 1);
  if (HINH9.moi) dan9(c, 'xe', 0, ...XY(0, 0), A, s, 1 + co * 0.03, 1 - co * 0.05);
  vt.forEach((v) => dan9(c, v.key, v.ph, v.x, v.y, v.goc, s, 1 + co * 0.04, 1 - co * 0.09));
  return { xe: [X, Y, A], ong: XY(-20, -190), duoi: XY(-150, 4), moc };
}

// ---------- hạt có đà ----------
const HAT9 = [];
function bat9(o) { if (HAT9.length > 300) HAT9.shift(); HAT9.push({ vx: 0, vy: 0, t: 0, song: 1, r: 20, k: 1, g: 0, a: 1, no: 0, ...o }); }
function hat9(c, dt, ox, oy, now) { // toạ độ hạt nằm trong thế giới; ox, oy: máy quay
  for (let i = HAT9.length - 1; i >= 0; i--) { const p = HAT9[i]; p.t += dt; if (p.t >= p.song) { HAT9.splice(i, 1); continue; } const can = Math.exp(-dt * p.k); p.vx *= can; p.vy = p.vy * can + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
  for (const lop of ['khoi', 'dom']) { c.save(); if (lop === 'dom') c.globalCompositeOperation = 'lighter';
    for (const p of HAT9) if (p.hinh === lop) { const u = p.t / p.song, r = p.r * (1 + p.no * Math.sqrt(u)), a = p.a * Math.min(1, u * 12) * (1 - u) * (lop === 'dom' ? 0.65 + 0.35 * Math.sin(now * 0.02 + p.x) : 1); mem9(c, lop, p.x - ox, p.y + oy, r * 2, r * 2, a); } c.restore(); }
}
// dải sáng sau càng xe: bám đúng đường đã đi qua, thuôn và tan
function dai9(c, at, s, dai, a, now) {
  if (a <= 0.01) return; c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'butt'; const N = 26;
  [[-6, '255,206,120'], [10, '255,170,200']].forEach(([lech, rgb], j) => { let tr = null; for (let i = 0; i <= N; i++) { const u = i / N, [x, y, g2] = at(-140 - u * dai), l = (lech + Math.sin(u * 9 - now * 0.005 + j * 2) * 16 * u) * s, q = [x - Math.sin(g2) * l, y + Math.cos(g2) * l]; if (tr) { const m = (1 - u) * (1 - u) * a; c.strokeStyle = `rgba(${rgb},${0.13 * m})`; c.lineWidth = 26 * s * (1 - u * 0.4); c.beginPath(); c.moveTo(...tr); c.lineTo(...q); c.stroke(); c.strokeStyle = `rgba(${rgb},${0.75 * m})`; c.lineWidth = 5 * s * (1 - u * 0.6); c.beginPath(); c.moveTo(...tr); c.lineTo(...q); c.stroke(); } tr = q; } });
  c.restore();
}

// ---------- chuyến cất cánh cuối màn đua ----------
const FL = { on: 0, t: 0, X0: 0, h: null, A: null, cam: 0, qua: {}, z: 1, vt: 0, soc: 0, nha: 0 };
const BUOC9 = 8;
function bay9Reset() { Object.assign(FL, { on: 0, t: 0, h: null, A: null, cam: 0, qua: {}, z: 1, vt: 0, nha: 0 }); HAT9.length = 0; bakeBay9(); }
function bay9Len(X0) { // đường bay: chạy đà → dốc lên → lượn sóng → bay bằng trên biển mây
  Object.assign(FL, { on: 1, t: 0, X0, qua: {}, cam: 0, z: 1 }); const h = [0], A = [0];
  for (let i = 1; i < 1600; i++) { const u = i * BUOC9, doc = 0.44 * smooth(0, 620, u) * (1 - smooth(2700, 3900, u)) + (0.05 + 0.24 * Math.sin((u - 900) / 330)) * smooth(800, 1500, u); h[i] = h[i - 1] + doc * BUOC9; A[i] = A[i - 1] + Math.hypot(BUOC9, doc * BUOC9); }
  FL.h = h; FL.A = A;
}
const cao9 = (X) => { if (!FL.on || X <= FL.X0) return 0; const f = Math.min(1597, (X - FL.X0) / BUOC9), i = Math.floor(f); return lerp(FL.h[i], FL.h[i + 1], f - i); };
const cung9 = (X) => { if (!FL.on || X <= FL.X0) return X - FL.X0; const f = Math.min(1597, (X - FL.X0) / BUOC9), i = Math.floor(f); return lerp(FL.A[i], FL.A[i + 1], f - i); };
const nguoc9 = (a) => { if (!FL.on || a <= 0) return FL.X0 + a; let l = 0, r = 1598; while (r - l > 1) { const m = (l + r) >> 1; if (FL.A[m] <= a) l = m; else r = m; } return FL.X0 + (l + (a - FL.A[l]) / (FL.A[l + 1] - FL.A[l])) * BUOC9; };
// tốc độ cuộn cảnh lúc cất cánh: ghìm lại lấy đà, rồi bung
const toc9 = (t) => (t < 0.75 ? lerp(520, 360, smooth(0, 0.7, t)) : lerp(360, 1240, smooth(0.75, 1.7, t)));
function veDoiDua(c, now, dt, dx, dat) { // dùng trong màn đua, cả lúc chạy lẫn lúc bay
  const s = 0.52, Xxe = DU.cuon + dx, goc = cung9(Xxe), chay = clamp(DU.toc / 400, 0, 1);
  if (FL.on) { FL.t += dt; const muc = Math.max(0, cao9(Xxe + 300) - 170 * smooth(0.8, 2.6, FL.t)); FL.cam += (muc - FL.cam) * (1 - Math.exp(-dt * 6)); }
  const at = (u) => { const X = nguoc9(goc + u * s), h1 = cao9(X - 14), h2 = cao9(X + 14); return [X - DU.cuon, dat - cao9(X) + FL.cam, -Math.atan2(h2 - h1, 28)]; };
  const xoc = (u) => { if (!DU.soc) return 0; const t = (now - DU.soc) / 1000 - (1050 - u) * 0.00028; return t < 0 || t > 0.7 ? 0 : Math.exp(-t * 5) * Math.abs(Math.sin(t * 13)); };
  const co = FL.on ? smooth(0.05, 0.6, FL.t) * (1 - smooth(0.68, 0.9, FL.t)) : 0, da = FL.on ? -co * 0.7 + smooth(0.75, 1.05, FL.t) * (1 - smooth(1.5, 2.6, FL.t)) * 1.1 : 0;
  // nhỏ dần về phía trăng
  // máy quay áp sát khi cả đội rời đất, rồi thả cho nhỏ dần về phía trăng
  const gan = FL.on ? 0.45 * smooth(1.9, 3.1, FL.t) * (1 - smooth(3.9, 4.9, FL.t)) : 0, xa = FL.on ? ease(smooth(4.3, 6.3, FL.t)) : 0, z = (1 + gan) * (1 - 0.86 * xa), TX = lerp(230, 1180, xa), TY = lerp(440, 235, xa); Object.assign(FL, { z, TX, TY });
  c.save(); c.translate(TX * (1 - z), TY * (1 - z)); c.scale(z, z);
  const dang = FL.on ? smooth(0.8, 1.6, FL.t) : 0; dai9(c, at, s, 1500, dang, now);
  // tuyết tung dưới càng xe khi chạy, bụi vàng khi bay
  FL.nha += dt * chay * (dang > 0.5 ? 95 : 26); const [ex, ey, ea] = at(-150);
  while (FL.nha > 1) { FL.nha--; if (cao9(Xxe) < 6) bat9({ hinh: 'khoi', x: DU.cuon + ex + R(-10, 60), y: ey - FL.cam - 4, vx: DU.toc * 0.35, vy: R(-90, -20), g: 160, k: 1.6, song: R(0.45, 0.9), r: R(5, 11), no: 2.2, a: 0.6 }); bat9({ hinh: 'dom', x: DU.cuon + ex + R(-20, 20), y: ey - FL.cam - R(0, 22), vx: DU.toc * R(0.1, 0.45) * Math.cos(ea), vy: R(-50, 30), g: 46, k: 1.5, song: R(0.6, 1.7), r: R(4, 13), a: 1 }); }
  // từng con rời đất là một cụm tuyết bung ra, lần lượt từ đầu về cuối
  if (FL.on) [...DOI9.map((d) => [d[0], d[1]]), ['xe', 0]].forEach(([k, u]) => { const X = nguoc9(goc + u * s); if (!FL.qua[k] && X > FL.X0 + 20) { FL.qua[k] = 1; const n = k === 'xe' ? 34 : 9; for (let i = 0; i < n; i++) { const a = R(-2.9, -0.5), v = R(90, k === 'xe' ? 520 : 260); bat9({ hinh: 'khoi', x: X + R(-30, 30), y: dat - R(0, 10), vx: Math.cos(a) * v + DU.toc * 0.55, vy: Math.sin(a) * v, g: 420, k: 1.8, song: R(0.6, 1.3), r: R(8, k === 'xe' ? 26 : 15), no: 2, a: 0.8 }); } if (k === 'xe') { whoosh(1); FL.rungT = now; } else if (ac) glass(ac.currentTime, 72 + [0, 2, 4, 7, 9, 12, 14][Math.max(0, DOI9.findIndex((d) => d[0] === k))], 0.025, 1.4, 0.7); } });
  hat9(c, dt, DU.cuon, FL.cam, now);
  const kq = veDoiTheo(c, at, s, now, { chay, troi: (u) => cao9(nguoc9(goc + u * s)) / 70, xoc, co, da, dat: dat + FL.cam, cuoi: J.cuoi && now < J.cuoi, lua: FL.on ? co + dang * 0.5 : DU.phase === 'giu' && DU.giu ? clamp((now - DU.giuT) / 1500, 0, 1) : 0 });
  c.restore();
  if (z < 0.6) { const k = smooth(0.6, 0.16, z); const [x, y] = [kq.xe[0] * z + TX * (1 - z), kq.xe[1] * z + TY * (1 - z)]; sang(c, x + 40, y, 60 + 60 * k, '255,226,160', 0.7 * k); }
  return { xe: [kq.xe[0] * z + TX * (1 - z), kq.xe[1] * z + TY * (1 - z)], ong: [kq.ong[0] * z + TX * (1 - z), kq.ong[1] * z + TY * (1 - z)] };
}
function veMay9(c, truoc) { // biển mây: lớp sau trôi chậm, lớp trước vụt qua ngang mặt
  if (!FL.on || FL.cam < 60) return; const par = truoc ? 1.35 : 0.5, H0 = truoc ? 620 : 560, buoc = truoc ? 900 : 330, o = (DU.cuon - FL.X0) * par, i0 = Math.floor((o - 500) / buoc);
  for (let i = i0; i < i0 + (truoc ? 4 : 8); i++) { const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, x = i * buoc - o + r * 120, y = truoc ? 720 - H0 * par + FL.cam * par - r * 520 : 700 + Math.max(0, FL.cam - 1250) * 0.1 - (1 - smooth(200, 1150, FL.cam)) * 900 + r * 90, w = (truoc ? 1000 : 820) * (0.8 + r * 0.5); if (y < -260 || y > 1100) continue; mem9(c, 'may' + (((i % 3) + 3) % 3), x, y, w, w * 0.42, truoc ? 0.6 : 0.95 * smooth(100, 700, FL.cam)); }
}

// ---------- khói tàu mềm (thay chuỗi hình bầu dục) ----------
function khoiTau9(c, x, y, now) {
  bakeBay9();
  for (let k = 0; k < 16; k++) { const u = (now * 0.00042 + k / 16) % 1, i = Math.floor(now * 0.00042 + k / 16) * 7 + k * 3, r = 22 + Math.sqrt(u) * 82; c.save(); c.translate(x + 38 - u * 560 - u * u * 120, y - 128 - Math.sqrt(u) * 120 - Math.sin(u * 5 + i) * 10); c.rotate(i + u * 0.8); mem9(c, 'khoiTau', 0, 0, r * 2, r * 1.8, 0.95 * Math.pow(1 - u, 1.3) * Math.min(1, u * 14)); c.restore(); }
}

// đường bay tự do trong một cảnh: pts là các điểm neo; trả về hàm at(vị trí xe, tỉ lệ) → at(u)
function duong9(pts) {
  const q = curve(pts, false, 14), A = [0]; for (let i = 1; i < q.length; i++) A[i] = A[i - 1] + dist(q[i], q[i - 1]);
  const o = (a) => { a = clamp(a, 0, A[A.length - 1] - 0.01); let l = 0, r = A.length - 1; while (r - l > 1) { const m = (l + r) >> 1; if (A[m] <= a) l = m; else r = m; } const k = (a - A[l]) / (A[l + 1] - A[l]); return [lerp(q[l][0], q[r][0], k), lerp(q[l][1], q[r][1], k)]; };
  return { dai: A[A.length - 1], at: (a0, s) => (u) => { const a = a0 + u * s, [x, y] = o(a), p = o(a - 9), n = o(a + 9); return [x, y, Math.atan2(n[1] - p[1], n[0] - p[0])]; } };
}
