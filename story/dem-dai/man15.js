'use strict';
// TRANG THỨ CHÍN · CẢNH 5: VÒNG TRĂNG GHÉP TRANG
// Sau cánh cửa đồng là một gian hẹp giữa hai vách giấy cao vút (mép hàng nghìn trang sách xếp chồng). Trên cao, khe bìa hé ra
// một vệt trăng rọi xuống bệ đá có vòng bạc. Bốn mảnh tranh bị xé trôi lơ lửng, mảnh nào cũng bị mực lục che một góc.
// Kéo mảnh vào vòng, chạm để xoay. Ghép đúng cả bốn: trăng rửa sạch mực, bức tranh cựa mình kể lại một đêm đông chí rất xa:
// cả làng quây quần quanh đống lửa, ngoài rìa tuyết có một cái bóng nhỏ đứng nhìn vào, không ai mời. Trời sáng, cái bóng lùi vào khe sách.

const VT = { t0: 0, manh: [], keo: null, xong: 0, ke: 0, busy: true, tranh: null, dongT: 0, lap: [], soi: 0 };
const VC = { x: 800, y: 400, R: 168 };
const TRANH_T = { mau: 1800, ke1: 2600, bong: 9000, sang: 17000, het: 25000 };
// tâm từng góc tư trong toạ độ tranh (0: trên trái, 1: trên phải, 2: dưới phải, 3: dưới trái)
const GOC = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
const gocTam = (q) => [GOC[q][0] * VC.R * 0.5, GOC[q][1] * VC.R * 0.5];

// ---------- bức tranh đêm đông chí (vẽ lại mỗi khung vào tấm riêng, vì có cử động) ----------
// k: tiến trình sau khi ghép xong (ms); mau: 0 bạc → 1 có màu; sang: 0 đêm → 1 bình minh
function veTranh(x, now, k, mau, sang2) {
  const R = VC.R, S2 = R * 2; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, S2, S2); x.save(); x.translate(R, R);
  const mix = (a, b, t2) => a.map((v, i) => Math.round(lerp(v, b[i], t2)));
  const bac = (rgb) => { const g2 = (rgb[0] + rgb[1] + rgb[2]) / 3; return mix([g2 * 0.8, g2 * 0.86, g2 * 1.0], rgb, mau).join(','); };
  // trời
  const top = mix([14, 18, 46], [200, 160, 170], sang2), bot = mix([46, 50, 90], [255, 214, 160], sang2);
  const g = x.createLinearGradient(0, -R, 0, 40); g.addColorStop(0, `rgb(${bac(top)})`); g.addColorStop(1, `rgb(${bac(bot)})`); x.fillStyle = g; x.fillRect(-R, -R, S2, S2);
  seed = 3; for (let i = 0; i < 40; i++) { x.globalAlpha = (0.3 + rnd() * 0.7) * (1 - sang2); x.fillStyle = '#f4f0ff'; x.beginPath(); x.arc(-R + rnd() * S2, -R + rnd() * 140, 0.8 + rnd(), 0, 6.283); x.fill(); } x.globalAlpha = 1;
  if (sang2 > 0) { x.globalAlpha = sang2; x.fillStyle = `rgb(${bac([255, 236, 190])})`; x.beginPath(); x.arc(-40, 40 - sang2 * 50, 26, 0, 6.283); x.fill(); x.globalAlpha = 1; }
  // đồi xa
  x.fillStyle = `rgb(${bac(mix([34, 38, 70], [150, 130, 150], sang2))})`; x.beginPath(); x.moveTo(-R, 20); x.quadraticCurveTo(-90, -30, -20, 6); x.quadraticCurveTo(60, -40, R, 10); x.lineTo(R, R); x.lineTo(-R, R); x.fill();
  // tuyết
  const gs = x.createLinearGradient(0, 30, 0, R); gs.addColorStop(0, `rgb(${bac([226, 232, 248])})`); gs.addColorStop(1, `rgb(${bac([170, 180, 210])})`); x.fillStyle = gs; x.beginPath(); x.moveTo(-R, 44); x.quadraticCurveTo(0, 26, R, 46); x.lineTo(R, R); x.lineTo(-R, R); x.fill();
  // nhà: mái tuyết, cửa sổ sáng (sáng ra thì cửa đóng, đèn tắt)
  const tat = smooth(0.4, 0.9, sang2);
  [[-120, 40, 1], [-70, 32, 0.8], [96, 36, 0.9]].forEach(([hx, hy, s], i) => { x.save(); x.translate(hx, hy); x.scale(s, s);
    x.fillStyle = `rgb(${bac([90, 64, 52])})`; x.fillRect(-22, -30, 44, 30); x.fillStyle = `rgb(${bac([60, 40, 40])})`; x.beginPath(); x.moveTo(-28, -28); x.lineTo(0, -52); x.lineTo(28, -28); x.fill();
    x.fillStyle = `rgb(${bac([236, 240, 252])})`; x.beginPath(); x.moveTo(-30, -27); x.lineTo(0, -54); x.lineTo(30, -27); x.lineTo(24, -32); x.lineTo(0, -46); x.lineTo(-24, -32); x.fill();
    const wc = mix([255, 210, 120], [60, 50, 60], tat); x.fillStyle = `rgb(${bac(wc)})`; x.fillRect(-14, -22, 10, 10); x.fillRect(4, -22, 10, 10); x.restore(); });
  // đống lửa giữa làng
  const lua = (1 - smooth(0.2, 0.7, sang2)), f = 0.8 + 0.2 * Math.sin(now * 0.02);
  if (lua > 0.02) { const gl = x.createRadialGradient(0, 70, 4, 0, 70, 110); gl.addColorStop(0, `rgba(${bac([255, 180, 90])},${0.55 * lua})`); gl.addColorStop(1, 'rgba(255,180,90,0)'); x.fillStyle = gl; x.fillRect(-R, -40, S2, R + 40); }
  x.fillStyle = `rgb(${bac([90, 60, 40])})`; x.save(); x.translate(0, 82); x.rotate(0.3); x.fillRect(-20, -4, 40, 8); x.rotate(-0.6); x.fillRect(-20, -4, 40, 8); x.restore();
  for (let i = 0; i < 3; i++) { const h = (34 - i * 8) * f * lua; if (h < 2) break; x.fillStyle = `rgb(${bac(i ? [255, 220, 140] : [255, 140, 60])})`; x.beginPath(); x.moveTo(-12 + i * 4, 80); x.quadraticCurveTo(-10 + i * 3, 80 - h * 0.6, Math.sin(now * 0.008 + i) * 4, 80 - h); x.quadraticCurveTo(10 - i * 3, 80 - h * 0.6, 12 - i * 4, 80); x.fill(); }
  // dân làng nắm tay quanh lửa, đung đưa hát; sáng ra thì lần lượt về nhà
  const ve = 1 - smooth(0.35, 0.8, sang2), NG = [[-92, 96], [-66, 74], [-38, 62], [38, 62], [66, 74], [92, 96], [-20, 118], [22, 118]];
  NG.forEach(([px, py], i) => { if (ve < 0.02) return; const lac = Math.sin(now * 0.004 + i * 0.8) * 3 * mau, s = py > 100 ? 1.15 : 0.9; x.globalAlpha = ve;
    x.fillStyle = `rgb(${bac([[160, 60, 60], [60, 90, 140], [140, 110, 50], [90, 60, 120], [60, 120, 90], [150, 80, 50], [120, 50, 80], [70, 70, 120]][i])})`;
    x.beginPath(); x.ellipse(px + lac, py - 12 * s, 7 * s, 12 * s, 0, 0, 6.283); x.fill(); x.fillStyle = `rgb(${bac([240, 200, 170])})`; x.beginPath(); x.arc(px + lac, py - 28 * s, 6 * s, 0, 6.283); x.fill();
    x.globalAlpha = 1; });
  if (ve > 0.02) { x.globalAlpha = ve * 0.7; x.strokeStyle = `rgb(${bac([240, 200, 170])})`; x.lineWidth = 2; x.beginPath(); for (let i = 0; i < 5; i++) { const [a1, b1] = NG[i], [a2, b2] = NG[i + 1]; if (i === 2) continue; x.moveTo(a1 + 6, b1 - 14); x.lineTo(a2 - 6, b2 - 14); } x.stroke(); x.globalAlpha = 1; }
  // cái bóng nhỏ ngoài rìa tuyết: đứng xa ánh lửa, bước nhích lại một bước rồi thôi
  const nhich = smooth(TRANH_T.bong, TRANH_T.bong + 2500, k) * 10 - smooth(TRANH_T.sang + 3000, TRANH_T.het, k) * 40, mo = 1 - smooth(TRANH_T.sang + 5000, TRANH_T.het, k);
  if (mo > 0.02) { const bx = 128 - nhich, by = 108; x.globalAlpha = mo;
    x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.ellipse(bx + 14, by + 2, 18, 3, 0, 0, 6.283); x.fill();
    x.fillStyle = '#0a0a14'; x.beginPath(); x.ellipse(bx, by - 10, 6, 11, 0, 0, 6.283); x.fill(); x.beginPath(); x.arc(bx, by - 25, 6, 0, 6.283); x.fill(); x.globalAlpha = 1; }
  // tuyết rơi trong tranh
  for (let i = 0; i < 26; i++) { const sx = -R + ((i * 53 + now * 0.01) % S2), sy = -R + ((i * 97 + now * 0.025) % S2); x.globalAlpha = 0.6 * mau; x.fillStyle = '#fff'; x.beginPath(); x.arc(sx, sy, 1.3, 0, 6.283); x.fill(); } x.globalAlpha = 1;
  x.restore();
}
// vết mực lục phủ trên từng mảnh (tan dần khi trăng rửa)
function vetMuc(c, q, k) {
  if (k >= 1) return; const [cx, cy] = gocTam(q); seed = 50 + q;
  c.save(); c.globalAlpha = 1 - k;
  for (let i = 0; i < 2; i++) { const px = cx * 1.35 + (rnd() - 0.5) * 50, py = cy * 1.35 + (rnd() - 0.5) * 50, r = 16 + rnd() * 12; c.fillStyle = '#081410'; c.beginPath(); for (let a = 0; a < 6.283; a += 0.5) { const rr = r * (0.75 + 0.3 * Math.sin(a * 3 + i)); c.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); } c.fill();
    c.strokeStyle = 'rgba(110,255,170,.35)'; c.lineWidth = 1.2; c.stroke(); }
  c.restore();
}
// hình mảnh: góc tư có hai mép xé răng cưa + cung tròn ngoài
function hinhManh(q) {
  const R = VC.R, [sx, sy] = GOC[q], pts = []; seed = 200 + q;
  // mép xé dọc theo trục ngang (từ tâm ra ngoài), cung ngoài, mép xé theo trục dọc (từ ngoài về tâm)
  const rang = (n) => (rnd() - 0.5) * n;
  for (let i = 0; i <= 10; i++) pts.push([sx * i * R / 10, rang(10)]);
  const a0 = Math.atan2(0, sx), a1 = Math.atan2(sy, 0); let d = a1 - a0; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
  for (let i = 1; i < 12; i++) { const a = a0 + (d * i) / 12; pts.push([Math.cos(a) * R, Math.sin(a) * R]); }
  for (let i = 10; i >= 0; i--) pts.push([rang(10), sy * i * R / 10]);
  return pts;
}
function veManh(c, m, now) {
  const [cx, cy] = gocTam(m.q), goc = m.gocVe;
  c.save(); c.translate(m.x, m.y); c.rotate(goc);
  if (!m.slot && m.slot !== 0) { c.translate(0, Math.sin(now * 0.0012 + m.q * 1.7) * 6); c.rotate(Math.sin(now * 0.0009 + m.q) * 0.03); }
  c.translate(-cx, -cy);
  const h = poly(m.hinh);
  c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = m.slot === null ? 18 : 4; c.shadowOffsetY = m.slot === null ? 10 : 2; c.fillStyle = '#ddd4c0'; c.fill(h); c.restore();
  c.save(); c.clip(h); c.drawImage(VT.tranh.cv, -VC.R, -VC.R); vetMuc(c, m.q, VT.soi ? smooth(VT.soi, VT.soi + 2000, now) : 0); c.restore();
  inkLine(c, m.hinh.concat([m.hinh[0]]), 2, 'rgba(90,70,50,.9)', m.q, false);
  if (VT.keo === m) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(200,220,255,.5)'; c.lineWidth = 4; c.stroke(h); c.restore(); }
  c.restore();
}
// ---------- gian giấy ----------
let BGV = null;
function bakeVach() {
  const [cv, c] = layer(W, H); BGV = cv;
  const g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#0a0c1e'); g0.addColorStop(1, '#1a1a30'); c.fillStyle = g0; c.fillRect(0, 0, W, H);
  // hai vách giấy: hàng nghìn mép trang xếp lớp, gợn sóng, nghiêng vào nhau thành khe hẹp phía trên
  [[-1, 0, 560], [1, W, 1040]].forEach(([d, xa, xb]) => { const pts = [[xa, -20], [xb - d * 180, -20], [xb - d * 40, 300], [xb, 620], [xb - d * 30, H + 20], [xa, H + 20]];
    const ga = c.createLinearGradient(xa, 0, xb, 0); ga.addColorStop(0, '#2a2632'); ga.addColorStop(1, '#6a6070'); c.fillStyle = ga; c.fill(poly(pts));
    within(c, pts, () => { seed = xa + 3; for (let y = -10; y < H + 20; y += 5 + rnd() * 3) { c.strokeStyle = `rgba(${rnd() > 0.5 ? '230,220,200' : '20,16,28'},${0.12 + rnd() * 0.18})`; c.lineWidth = 1 + rnd(); c.beginPath(); c.moveTo(xa, y); c.bezierCurveTo(lerp(xa, xb, 0.3), y + (rnd() - 0.5) * 10, lerp(xa, xb, 0.7), y + (rnd() - 0.5) * 10, xb + 20 * d, y + (rnd() - 0.5) * 6); c.stroke(); }
      const gt = c.createLinearGradient(xb, 0, xb - d * 260, 0); gt.addColorStop(0, 'rgba(180,200,255,.18)'); gt.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gt; c.fillRect(Math.min(xb, xb - d * 260), 0, 260, H); });
    inkLine(c, [[xb - d * 180, -20], [xb - d * 40, 300], [xb, 620], [xb - d * 30, H + 20]], 3, INK, d); });
  // trời qua khe bìa
  const kh = [[740, -20], [860, -20], [830, 40], [770, 40]]; c.fillStyle = '#c8d4ff'; c.fill(poly(kh));
  // sàn: mặt trang giấy, chữ mờ chạy ngang
  const san = [[0, 640], [W, 640], [W, H], [0, H]]; const gs = c.createLinearGradient(0, 640, 0, H); gs.addColorStop(0, '#5a5468'); gs.addColorStop(1, '#2a2638'); c.fillStyle = gs; c.fill(poly(san));
  for (let r = 0; r < 5; r++) inkLine(c, Array.from({ length: 20 }, (_, i) => [100 + i * 70, 680 + r * 40 + Math.sin(i * 2 + r) * 3]), 1.2, 'rgba(20,16,28,.35)', r);
  // bệ đá tròn dưới vòng
  const be = [[640, 640], [960, 640], [940, 600], [660, 600]]; tuongDa(c, be, '#5c5670', 4, { bw: 40, bh: 20 }); inkKin(c, be, 2.6, INK, 1);
  paint(c, curve(oval(800, 600, 150, 14, 16), true, 4), '#7a7290');
}
// vòng bạc: bốn ô góc tư, khắc hình trăng các pha
function vongBac(c, now) {
  const { x, y, R } = VC;
  sang(c, x, y, R * 2.2, '190,210,255', 0.35 + (VT.soi ? 0.5 * smooth(VT.soi, VT.soi + 1500, now) : 0));
  c.save(); c.fillStyle = 'rgba(10,12,30,.65)'; c.beginPath(); c.arc(x, y, R, 0, 6.283); c.fill(); c.restore();
  c.strokeStyle = 'rgba(200,215,255,.35)'; c.lineWidth = 2; c.setLineDash([5, 7]); c.beginPath(); c.moveTo(x - R, y); c.lineTo(x + R, y); c.moveTo(x, y - R); c.lineTo(x, y + R); c.stroke(); c.setLineDash([]);
  for (const [w, col] of [[16, '#3a3e58'], [10, '#c8d0e8'], [3, '#f4f6ff']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, R + 12, 0, 6.283); c.stroke(); }
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283 - Math.PI / 2, px = x + Math.cos(a) * (R + 12), py = y + Math.sin(a) * (R + 12); c.fillStyle = '#eef2ff'; c.beginPath(); c.arc(px, py, 9, 0, 6.283); c.fill(); c.fillStyle = '#3a3e58'; c.beginPath(); c.arc(px + 9 * Math.cos(i * 0.8), py, 9, 0, 6.283); c.fill(); }
}
// ---------- âm ----------
function gioKhe() { if (!ac) return null; return loopNoise(0.025, 'bandpass', 900, 3, 0.5); }
function khopManh(n) { if (!ac) return; const t = ac.currentTime; tone(t, 180, 90, 0.1, 0.12, 'sine', master, 0.002); glass(t + 0.04, 79 + n * 2, 0.04, 1.8); }
function xoayManh() { if (!ac) return; burst(ac.currentTime, 0.08, 'bandpass', 3000, 2, 0.04); }
function hopNhac(t0) { // hộp nhạc chậm: Đêm thánh vô cùng
  playMelody(t0, (t, m, d) => glass(t, m + 12, 0.045, d * 1.6, 0.7), { e8: 0.36, n: 24 });
}

Object.assign(KE_CHU, {
  'MT-06': 'Sau cánh cửa đồng là một khe hẹp giữa hai vách giấy cao vút. Trên cao, bìa sách hé ra đúng một vệt trăng.',
  'MT-07': 'Ánh trăng rửa trôi lớp mực. Bức tranh cũ cựa mình thức dậy: một đêm đông chí rất xa, người ta đốt lửa giữa làng.',
  'MT-08': 'Ngoài rìa tuyết có một cái bóng nhỏ đứng nhìn vào. Ánh lửa không với tới nó. Cũng chẳng ai quay ra mời nó vào.',
  'MT-09': 'Rồi trời sáng. Lửa tàn, cửa đóng. Cái bóng nhỏ lùi dần vào khe tối giữa hai trang giấy… và ở lại đó, rất lâu.',
});
SC.trang9 = {
  enter() {
    if (!BGV) bakeVach();
    const [tc, tx] = layer(VC.R * 2, VC.R * 2); VT.tranh = { cv: tc, x: tx };
    const BAT = [[300, 300, 1], [1300, 260, 3], [260, 520, 2], [1340, 520, 1]], thu = [2, 0, 3, 1];
    Object.assign(VT, { t0: performance.now(), keo: null, xong: 0, ke: 0, busy: true, soi: 0, lap: [], cuoiT: 0,
      manh: thu.map((q, i) => ({ q, rot: BAT[i][2], gocVe: BAT[i][2] * Math.PI / 2, x: BAT[i][0], y: BAT[i][1], slot: null, hinh: hinhManh(q) })) });
    J.ho = []; J.noi = null; keLoad(['MT-06', 'MT-07', 'MT-08', 'MT-09']); VT.gio = gioKhe();
    (async () => { await keP('MT-06'); await waitMs(300); noi('Bốn mảnh tranh bị xé… Ghép lại vào vòng bạc xem nó vẽ gì nào.', 'ong'); await waitMs(J.noi.ms);
      VT.busy = false; hints(['kéo từng mảnh tranh vào vòng bạc', 'chạm vào mảnh đã đặt để xoay nó', 'nhìn mép tranh: tuyết, trời, đống lửa phải liền nhau'], 6); })();
  },
  leave() { hintsOff(); if (VT.gio) { try { VT.gio.src.stop(); } catch (e) {} VT.gio = null; } },
  draw(c, now) {
    if (!BGV) bakeVach();
    c.drawImage(BGV, 0, 0);
    // vệt trăng từ khe bìa xuống vòng
    tiaTrang(c, 800, 20, 640, 220, 0, 0.16 + (VT.soi ? 0.25 * smooth(VT.soi, VT.soi + 1500, now) : 0), now);
    // chữ rời trôi lên như bụi (chữ rơi ra từ các trang)
    for (let i = 0; i < 18; i++) { const u = ((now * 0.00004 + i / 18) % 1), px = 560 + ((i * 97) % 480) + Math.sin(now * 0.0006 + i) * 20, py = 640 - u * 600; c.globalAlpha = Math.sin(u * Math.PI) * 0.5; text(c, 'aăâbcdđeêghiklmnoôơpqrstuưvxy'[i % 29], px, py, 18, 1, 'center', '210,220,255', SERIF); } c.globalAlpha = 1;
    const k = VT.xong ? now - VT.xong : 0, mau = VT.xong ? smooth(TRANH_T.mau - 1200, TRANH_T.mau, k) : 0, sang2 = VT.xong ? smooth(TRANH_T.sang, TRANH_T.sang + 5000, k) : 0;
    veTranh(VT.tranh.x, now, k, mau, sang2);
    vongBac(c, now);
    // đã xong: tranh liền thành một vòng tròn, phóng to dần
    if (VT.xong && k > 1400) {
      const to = 1 + 0.5 * ease(smooth(TRANH_T.mau, TRANH_T.ke1 + 2000, k)) - 0.5 * ease(smooth(TRANH_T.het - 1500, TRANH_T.het, k));
      c.save(); c.translate(VC.x, VC.y); c.scale(to, to); c.beginPath(); c.arc(0, 0, VC.R, 0, 6.283); c.clip(); c.drawImage(VT.tranh.cv, -VC.R, -VC.R); c.restore();
      c.save(); c.strokeStyle = '#f4f6ff'; c.lineWidth = 4; c.beginPath(); c.arc(VC.x, VC.y, VC.R * to + 2, 0, 6.283); c.stroke(); c.restore();
    } else VT.manh.slice().sort((a, b) => (a === VT.keo) - (b === VT.keo)).forEach((m) => { m.gocVe = lerp(m.gocVe, m.rot * Math.PI / 2 + (m.vong || 0) * 2 * Math.PI, 0.25); veManh(c, m, now); });
    // tia lấp lánh khi một mảnh khớp
    VT.lap = VT.lap.filter((l) => { const u = (now - l.t) / 900; if (u > 1) return false; for (let i = 0; i < 6; i++) { const a = i * 1.05 + l.t; lap(c, l.x + Math.cos(a) * u * 70, l.y + Math.sin(a) * u * 70, 2.4, 1 - u, '220,230,255'); } return true; });
    // khói mực bốc khi trăng rửa
    if (VT.soi) { const u0 = (now - VT.soi) / 2600; if (u0 < 1) for (let i = 0; i < 16; i++) { const a = i * 0.39, u = (u0 + i * 0.05) % 1; c.globalAlpha = (1 - u0) * (1 - u) * 0.6; c.fillStyle = '#0a2016'; c.beginPath(); c.arc(VC.x + Math.cos(a) * 90, VC.y + Math.sin(a) * 90 - u * 160, 10 + u * 18, 0, 6.283); c.fill(); } c.globalAlpha = 1; }
    dienTrang(c, now, k, sang2);
    bui(c, now, 20, 560, 120, 480, 520, '210,225,255', 0.8, 130);
    darkness(c, 0.4, [{ x: 800, y: 380, r: 420, a: 0.85 }, { x: 800, y: 20, r: 200, a: 0.6 }, ...VT.manh.filter((m) => m.slot === null).map((m) => ({ x: m.x, y: m.y, r: 170, a: 0.6 }))], '4,6,18');
    if (VT.tran) { const a = smooth(VT.tran + 300, VT.tran + 900, now) * (1 - smooth(VT.tran + 2600, VT.tran + 3200, now)); sang(c, 800, 170, 260, '110,255,170', 0.3 * a); text(c, 'Đừng nhìn nữa.', 800, 180, 40, a, 'center', '170,255,200', SERIF); }
    veHo(c, now); veNoi(c, now); vignette(c, 0.6); grain(c, 0.45);
    if (VT.het) { const a = smooth(VT.het, VT.het + 1500, now); text(c, 'Còn tiếp…', 800, 470, 44, a, 'center', '230,236,255', SERIF); }
  },
  down(p) {
    if (VT.busy || VT.xong) return;
    for (const m of VT.manh.slice().reverse()) if (dist(p, [m.x, m.y]) < 95 * TAY) { VT.keo = m; m.dx = m.x - p[0]; m.dy = m.y - p[1]; m.tu = m.slot; m.sx = m.x; m.sy = m.y; if (m.slot !== null) m.slot = null; hintsOff(); return; }
  },
  move(p, b) { const m = VT.keo; if (m && b) { m.x = clamp(p[0] + m.dx, 80, W - 80); m.y = clamp(p[1] + m.dy, 150, 720); } },
  up(p, moved) {
    const m = VT.keo; VT.keo = null; if (!m) return true;
    if (!moved) { // chạm: xoay 90°
      m.rot = (m.rot + 1) % 4; if (m.rot === 0) m.vong = (m.vong || 0) + 1; xoayManh(); if (m.tu !== null && m.tu !== undefined) { m.slot = m.tu; dat(m, m.slot); } kiemTra(); return true; }
    // thả: gần ô nào thì vào ô đó (đổi chỗ nếu ô có mảnh), xa thì để trôi
    let best = null, bd = 120; for (let s = 0; s < 4; s++) { const [cx, cy] = gocTam(s), d2 = dist([m.x, m.y], [VC.x + cx, VC.y + cy]); if (d2 < bd) { bd = d2; best = s; } }
    if (best !== null) { const cu2 = VT.manh.find((q) => q !== m && q.slot === best); if (cu2) { if (m.tu !== null && m.tu !== undefined) { cu2.slot = m.tu; dat(cu2, m.tu); } else { cu2.slot = null; cu2.x = m.sx; cu2.y = m.sy; } } m.slot = best; dat(m, best); khopManh(best); }
    kiemTra(); return true;
  },
};
function dat(m, s) { const [cx, cy] = gocTam(s); m.x = VC.x + cx; m.y = VC.y + cy; }
function kiemTra() {
  VT.manh.forEach((m) => { if (m.slot === m.q && m.rot === 0 && !m.dung) { m.dung = 1; VT.lap.push({ x: m.x, y: m.y, t: performance.now() }); khopManh(4); VT.cuoiT = performance.now() + 1400; } if (!(m.slot === m.q && m.rot === 0)) m.dung = 0; });
  const dung = VT.manh.filter((m) => m.dung).length;
  if (dung === 4 && !VT.xong) xongTrang();
  else if (VT.manh.every((m) => m.slot !== null) && dung < 4 && !VT.nhac) { VT.nhac = 1; noi('Gần được rồi… nhưng có mảnh còn ngược. Chạm vào để xoay xem!', 'ong', 2600); setTimeout(() => (VT.nhac = 0), 6000); }
}
async function xongTrang() {
  VT.busy = true; hintsOff(); VT.soi = performance.now(); if (ac) { const t = ac.currentTime; [67, 71, 74, 79, 83].forEach((m, i) => glass(t + i * 0.12, m, 0.05, 3, 0.8)); }
  await waitMs(1400); VT.xong = performance.now(); if (ac) hopNhac(ac.currentTime + 1.2);
  await waitMs(TRANH_T.ke1 - 1400 > 0 ? 1200 : 0); await keP('MT-07');
  await waitMs(Math.max(0, VT.xong + TRANH_T.bong - performance.now())); VT.buon = performance.now(); await keP('MT-08');
  await waitMs(Math.max(0, VT.xong + TRANH_T.sang - performance.now())); await keP('MT-09');
  await waitMs(Math.max(0, VT.xong + TRANH_T.het - performance.now()));
  noi('Thì ra… cậu ta chỉ là phần đêm chưa từng được ai mời vào nhà.', 'ong', 3600); await waitMs(3800);
  // cái bóng giờ đã lớn: tiếng thì thào từ vách giấy, mực trào xuống
  if (ac) { thiThao(2.6); burst(ac.currentTime + 1.4, 2.4, 'lowpass', 150, 0.7, 0.2); }
  VT.tran = performance.now(); await waitMs(2600);
  noi('Nó đuổi tới rồi! Lên xe! Chạy theo đường trăng!', 'ong', 2400); await waitMs(2600);
  LUU.set('j5', Date.now());
  if (SC.dua9) go('dua9', 1600); else VT.het = performance.now();
}
// diễn: ông bên trái bệ, hai bé bên phải; lo khi ghép, cười khi khớp, buồn khi xem tranh, giật mình khi mực trào
function dienTrang(c, now, k, sang2) {
  const vui = VT.cuoiT && now < VT.cuoiT, buon = VT.buon && !VT.tran, so = VT.tran && now - VT.tran > 0;
  const bEm = so ? 'so' : buon ? 'buon' : vui ? 'cuoi' : VT.xong ? null : 'lo', bAnh = so ? 'gan' : buon ? 'buon' : vui ? 'cuoi' : null;
  const nhinTranh = VT.xong ? 1 : 0;
  // bé tím: lúc xem tranh buồn, bước lại gần bệ một chút, đưa tay về phía cái bóng nhỏ
  const lai = buon ? smooth(VT.buon, VT.buon + 2000, now) * 40 : 0;
  cu(c, 1080 - lai, 712, { nhay: vui ? Math.abs(Math.sin(now * 0.012)) * 14 : 0, run: so ? 1.2 : 0, giat: so ? VT.tran + 200 : 0, cao: 62 }, (c2) => drawEm(c2, 0, 0, 0.66, { look: -0.7, nhin: -0.9 * (nhinTranh || 0.5), bieu: bEm, lit: 0.3 }));
  cu(c, 1170, 712, { nhay: vui ? Math.abs(Math.sin(now * 0.012 + 1)) * 12 : 0, giat: so ? VT.tran : 0, nen: so ? 0.05 : 0, cao: 72 }, (c2) => drawAnh(c2, 0, 0, 0.66, { look: -0.7, nhin: -0.9, bieu: bAnh }));
  const lx = 1170 - 38 * 0.66, ly = 712 - 46 * 0.66; inkLine(c, [[lx, ly], [lx - 10, ly + 12]], 8, INK, 1, false); inkLine(c, [[lx, ly], [lx - 10, ly + 12]], 5, '#ff9fb8', 2, false); drawLantern(c, lx - 11, ly + 32, 0.8, P9.pink, 1);
  const bOng = so ? 'ngac' : buon ? 'buon' : vui ? null : VT.xong ? null : 'lo';
  cu(c, 470, 712, { nhay: vui ? Math.abs(Math.sin(now * 0.02)) * 6 : 0, giat: so ? VT.tran + 100 : 0, cao: 170 }, (c2) => drawOng(c2, 0, 0, 0.86, { look: 0.6, nhin: 0.8, cuoi: vui, bieu: bOng }));
  J.ongXY = [470, 470];
  // mực trào từ hai vách giấy
  if (VT.tran) { const u = smooth(VT.tran, VT.tran + 3000, now); [[-1, 560], [1, 1040]].forEach(([d, x0]) => { for (let i = 0; i < 9; i++) { const yy = 60 + i * 70, l = u * (60 + (i * 37) % 80); c.fillStyle = '#05060b'; c.beginPath(); c.moveTo(x0, yy - 20); c.quadraticCurveTo(x0 - d * l, yy, x0, yy + 30 + u * 40); c.fill(); c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(110,255,170,${0.4 * u})`; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x0, yy - 10); c.quadraticCurveTo(x0 - d * l * 0.7, yy + 4, x0, yy + 24); c.stroke(); c.restore(); } }); }
}
