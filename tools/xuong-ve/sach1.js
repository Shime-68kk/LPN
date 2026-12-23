'use strict';
// CUỐN SÁCH CỦA CÁC ĐÊM ĐẦU: cùng cuốn sách ở Trang thứ chín (khep9.js) nhưng xếp theo khổ trang cũ (gáy 800, trang rộng 500, từ 84 tới 736), tách thành từng nửa để game lật.
const vao1 = (c, fn) => { c.save(); c.translate(800, 84); c.scale(0.9124, 1.0654); c.translate(-800, -138); fn(); c.restore(); };
function biaMep1(c, d) { // nửa bìa da lộ ra quanh trang
  const b = cong([[GAY, 142], [GAY + d * 20, 142], [GAY + d * 300, 118], [GAY + d * (TR9 + 34), 128], [GAY + d * (TR9 + 40), 450], [GAY + d * (TR9 + 36), 786], [GAY + d * 300, 794], [GAY + d * 22, 806], [GAY, 806]], false, 12), B = P(b);
  c.fillStyle = dai(c, 0, 120, 0, 800, [[0, '#6a2230'], [0.5, '#4c1622'], [1, '#2a0a14']]); c.fill(B); trong(c, B, () => { sd(8 + d); for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '255,170,150' : '10,0,6'},${rr(0.03, 0.12)})`; c.beginPath(); c.ellipse(GAY + d * rr(0, 600), rr(110, 810), rr(1, 6), rr(0.6, 2), rr(0, 3), 0, 7); c.fill(); } hatMau(c, 200, 100, 1200, 720, 0.6, 2); }); net(c, b, 3.4, '#16060c', { deu: 1, vuot: 60 });
  c.strokeStyle = 'rgba(226,170,90,.55)'; c.lineWidth = 1.6; c.stroke(P(b.slice(14, -14).map(([x, y]) => [lerp(x, GAY, 0.012), lerp(y, 455, 0.018)]), false));
}
function gocDong1(c, x, y, a, e, s = 1) { c.save(); c.translate(x, y); c.scale(a * s, e * s); const g = cong([[-3, -3], [44, -2], [40, 6], [26, 12], [12, 26], [6, 40], [-2, 44]], true, 8), q = P(g); c.save(); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 5 * X; c.shadowOffsetY = 2 * X; c.fillStyle = toa(c, 14, 14, 44, [[0, '#ffe9ae'], [0.4, '#d9a04c'], [1, '#7a4a1c']], 8, 8); c.fill(q); c.restore(); net(c, g, 2, '#2c1408', { kin: 1 }); c.strokeStyle = 'rgba(96,54,20,.8)'; c.lineWidth = 1.1; for (const r of [15, 19]) { c.beginPath(); c.arc(1, 1, r, 0.12, 1.45); c.stroke(); } for (const [u, v] of [[8, 8], [30, 5], [5, 30]]) { c.fillStyle = '#7a4a1c'; c.beginPath(); c.arc(u, v, 2.4, 0, 7); c.fill(); c.fillStyle = '#ffe9ae'; c.beginPath(); c.arc(u - 0.7, v - 0.7, 0.9, 0, 7); c.fill(); } c.restore(); }
function nuaSach1(c, d) { // một nửa cuốn sách mở: bìa, xấp giấy, trang
  vao1(c, () => {
    biaMep1(c, d); gocDong1(c, GAY + d * (TR9 + 37), 125, -d, 1); gocDong1(c, GAY + d * (TR9 + 38), 789, -d, -1);
    for (let i = 11; i >= 0; i--) { sd(90 + i + (d > 0 ? 40 : 0)); const no = 2 + i * 1.7, h = hinhTrang(d, no).map(([x, y]) => [x + rr(-0.4, 0.4), y + (y > 500 ? i * 1.15 : 0) + rr(-0.3, 0.3)]), q = P(h); c.fillStyle = i % 2 ? '#e6cf9f' : '#c9a873'; c.fill(q); c.strokeStyle = 'rgba(84,50,30,.6)'; c.lineWidth = 0.8; c.stroke(q); }
    trangGiay(c, d);
    const xa = GAY + d * 516, tr = GAY + d * 62; for (const [x, y, a, e] of [[xa, 158, -d, 1], [xa, 728, -d, -1], [tr, 176, d, 1], [tr, 734, d, -1]]) hoaGoc(c, x, y, a, e, 0.8);
    c.strokeStyle = 'rgba(150,52,48,.34)'; c.lineWidth = 1; for (const [y, l] of [[158, -10], [728, 6]]) { c.beginPath(); c.moveTo(xa - d * 34, y); c.quadraticCurveTo((xa + tr) / 2, y + l, tr + d * 34, y + (y < 400 ? 16 : 5)); c.stroke(); } c.beginPath(); c.moveTo(xa, 192); c.lineTo(xa, 694); c.stroke();
    c.save(); c.beginPath(); c.rect(d > 0 ? GAY : GAY - 20, 100, 20, 740); c.clip(); nhoe(c, 3, () => { c.strokeStyle = 'rgba(20,8,10,.9)'; c.lineWidth = 7; c.beginPath(); c.moveTo(GAY, 172); c.lineTo(GAY, 776); c.stroke(); }); c.strokeStyle = '#1a090c'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(GAY, 172); c.lineTo(GAY, 776); c.stroke(); for (const y of [250, 372, 494, 616, 716]) { c.strokeStyle = 'rgba(238,220,180,.8)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(GAY - 1, y); c.lineTo(GAY + 1, y + 26); c.stroke(); } c.restore();
  });
}
function lotBia1(c) { // mặt trong bìa: giấy vân cẩm thạch đỏ thẫm, viền da gấp
  vao1(c, () => { biaMep1(c, 1); gocDong1(c, GAY + TR9 + 37, 125, -1, 1); gocDong1(c, GAY + TR9 + 38, 789, -1, -1); });
  const x0 = 804, y0 = 88, w = 494, h = 652, q = P(hcn(x0, y0, w, h, 5)); c.fillStyle = '#571b2c'; c.fill(q);
  trong(c, q, () => { const M = ['#7c2b3c', '#3a0f20', '#a4583f', '#6a2036', '#c99a5a', '#2a0a18']; sd(41); for (let i = 0; i < 150; i++) { const X0 = rr(x0 - 30, x0 + w), Y0 = rr(y0 - 20, y0 + h), g = []; const L9 = rr(50, 170); for (let k = 0; k <= 16; k++) { const u = k / 16, yy = Y0 + u * L9; g.push([X0 + 26 * Math.sin(yy * 0.021 + 1.7 * Math.sin(X0 * 0.011)) + 9 * Math.sin(yy * 0.07 + X0 * 0.03), yy]); } net(c, g, rr(1, i % 7 ? 9 : 2.2), rgba(M[i % 6], i % 6 === 4 ? 0.5 : 0.62), { deu: 1, vuot: 3 }); } hatMau(c, x0, y0, w, h, 0.5, 2);
    nhoe(c, 14, () => { c.strokeStyle = 'rgba(14,2,8,.75)'; c.lineWidth = 34; c.stroke(q); }); c.fillStyle = dai(c, x0, 0, x0 + 90, 0, [[0, 'rgba(10,2,6,.8)'], [1, 'rgba(10,2,6,0)']]); c.fillRect(x0, y0, 90, h); });
  c.strokeStyle = 'rgba(226,170,90,.7)'; c.lineWidth = 1.6; c.stroke(P(hcn(x0 + 12, y0 + 12, w - 24, h - 24, 4)));
}
// ---- mặt bìa ----
function daNoi1(c, B, x, y, w, h) { // da sần: lỗ chân lông, vết xước, chỗ sờn sáng
  trong(c, B, () => { sd(52); for (let i = 0; i < 5200; i++) { const a = rr(x, x + w), b = rr(y, y + h), r = rr(0.8, 2.6); c.fillStyle = `rgba(18,2,8,${rr(0.06, 0.2)})`; c.beginPath(); c.ellipse(a, b, r, r * 0.7, rr(0, 3), 0, 7); c.fill(); c.fillStyle = `rgba(255,170,140,${rr(0.03, 0.09)})`; c.beginPath(); c.ellipse(a - 0.7, b - 0.9, r * 0.7, r * 0.4, 0, 0, 7); c.fill(); }
    for (let i = 0; i < 46; i++) { const a = rr(x, x + w), b = rr(y, y + h), l = rr(14, 70), g = rr(-0.8, 0.8); c.strokeStyle = `rgba(${rnd() < 0.6 ? '226,150,120' : '20,4,8'},${rr(0.06, 0.2)})`; c.lineWidth = rr(0.4, 1.1); c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(a + l * 0.5, b + g * 10, a + l * Math.cos(g), b + l * Math.sin(g)); c.stroke(); } hatMau(c, x, y, w, h, 0.5, 2); });
}
const vang1 = (c, fn) => { // chỉ vàng ép chìm vào da: mép dưới sáng, mép trên tối, lòng vàng loang
  c.save(); c.translate(0.9, 1.2); c.strokeStyle = c.fillStyle = 'rgba(255,190,150,.22)'; fn(); c.restore(); c.save(); c.translate(-0.8, -1); c.strokeStyle = c.fillStyle = 'rgba(16,2,6,.75)'; fn(); c.restore();
  const g = dai(c, 0, 60, 536, 780, [[0, '#ffe6a6'], [0.14, '#c98f3c'], [0.3, '#f7d488'], [0.45, '#a86f2a'], [0.6, '#f2ca78'], [0.78, '#b67c32'], [1, '#e9bd6a']]); c.strokeStyle = c.fillStyle = g; fn(); };
function canhVang1(c, x, y, a, s) { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.lineWidth = 1.7; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(26, -7, 56, 0); c.stroke(); for (let i = 0; i < 9; i++) for (const e of [-1, 1]) { const u = 6 + i * 5.6; c.lineWidth = 1.1; c.beginPath(); c.moveTo(u, -5.6 * Math.sin(u * 0.056)); c.lineTo(u + 9, -5.6 * Math.sin(u * 0.056) + e * (11 - i * 0.6)); c.stroke(); } c.restore(); }
function quanGoc1(c, x, y, a, e) { c.save(); c.translate(x, y); c.scale(a, e); c.lineCap = 'round'; const B9 = (w, ...p) => { c.lineWidth = w; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 6) c.bezierCurveTo(...p.slice(i, i + 6)); c.stroke(); };
  B9(2.4, 6, 96, 4, 60, 18, 44, 40, 40, 62, 37, 60, 16, 44, 18, 33, 20, 36, 34, 47, 31); B9(2.4, 96, 6, 60, 4, 44, 18, 40, 40, 37, 62, 16, 60, 18, 44, 20, 33, 34, 36, 31, 47); B9(1.6, 14, 74, 26, 70, 34, 60, 32, 50); B9(1.6, 74, 14, 70, 26, 60, 34, 50, 32); B9(2, 40, 40, 52, 52, 66, 54, 78, 50); B9(2, 40, 40, 52, 52, 54, 66, 50, 78);
  for (const [u, v, r] of [[84, 47, 3], [47, 84, 3], [40, 40, 4], [104, 6, 2.4], [6, 104, 2.4]]) { c.beginPath(); c.arc(u, v, r, 0, 7); c.fill(); } for (const [u, v, g] of [[64, 53, 0.6], [53, 64, 1.0], [28, 18, 3.9], [18, 28, 3.9]]) { c.save(); c.translate(u, v); c.rotate(g); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(8, -6, 17, 0); c.quadraticCurveTo(8, 6, 0, 0); c.fill(); c.restore(); } c.restore(); }
function matBia1(c) { // khổ 536 x 720, gáy ở x = 0
  const b = cong([[0, 72], [30, 66], [270, 62], [506, 64], [530, 74], [536, 110], [537, 420], [536, 730], [530, 772], [504, 781], [270, 783], [30, 780], [0, 774]], true, 10), B = P(b), cx = 278;
  c.fillStyle = dai(c, 0, 60, 536, 780, [[0, '#8e2f3a'], [0.35, '#74222f'], [0.7, '#571623'], [1, '#360b17']]); c.fill(B); daNoi1(c, B, 0, 60, 540, 726);
  trong(c, B, () => { c.fillStyle = toa(c, 330, 250, 420, [[0, 'rgba(255,150,110,.3)'], [1, 'rgba(255,150,110,0)']]); c.fillRect(0, 60, 540, 730); nhoe(c, 12, () => { c.strokeStyle = 'rgba(12,0,6,.8)'; c.lineWidth = 30; c.stroke(B); });
    // gáy: rãnh lún và năm đai nổi
    c.fillStyle = dai(c, 0, 0, 62, 0, [[0, 'rgba(10,0,4,.85)'], [0.25, 'rgba(190,80,70,.35)'], [0.55, 'rgba(60,10,20,.2)'], [0.8, 'rgba(8,0,4,.8)'], [0.92, 'rgba(8,0,4,.5)'], [1, 'rgba(255,170,140,.16)']]); c.fillRect(0, 60, 64, 730);
    for (const y of [140, 280, 420, 560, 700]) { c.fillStyle = dai(c, 0, y - 13, 0, y + 15, [[0, 'rgba(255,170,130,0)'], [0.2, 'rgba(255,170,130,.42)'], [0.5, 'rgba(120,30,40,.5)'], [0.86, 'rgba(8,0,4,.75)'], [1, 'rgba(8,0,4,0)']]); c.fillRect(0, y - 13, 48, 28); } });
  // khung chỉ vàng
  vang1(c, () => { c.lineWidth = 3; c.stroke(P(hcn(82, 92, 424, 662, 6))); c.lineWidth = 1.2; c.stroke(P(hcn(90, 100, 408, 646, 5))); c.stroke(P(hcn(104, 114, 380, 618, 4)));
    for (let i = 0; i < 25; i++) for (const y of [107, 739]) { const x = 126 + i * 14.1; if (x > 470) continue; c.beginPath(); c.arc(x, y, 1.5, 0, 7); c.fill(); } for (let i = 0; i < 42; i++) for (const x of [97, 491]) { const y = 136 + i * 14.1; if (y > 712) continue; c.beginPath(); c.arc(x, y, 1.5, 0, 7); c.fill(); } });
  for (const [x, y, a, e] of [[108, 118, 1, 1], [480, 118, -1, 1], [108, 728, 1, -1], [480, 728, -1, -1]]) vang1(c, () => quanGoc1(c, x, y, a, e));
  // huy hiệu: ngọn đèn giữa vòng cành thông, tia sáng, sao và trăng
  const my = 222; c.save(); const V = elip(cx + 16, my, 74, 74, 80); c.fillStyle = toa(c, cx + 16, my, 74, [[0, '#4a2a58'], [0.6, '#2a1a48'], [1, '#160c2c']]); c.fill(P(V)); trong(c, P(V), () => { sd(5); for (let i = 0; i < 46; i++) { c.fillStyle = `rgba(255,236,200,${rr(0.3, 0.9)})`; c.beginPath(); c.arc(rr(cx - 60, cx + 92), rr(my - 74, my + 50), rr(0.4, 1.2), 0, 7); c.fill(); } nhoe(c, 10, () => { c.fillStyle = 'rgba(255,190,96,.6)'; c.beginPath(); c.arc(cx + 16, my + 6, 34, 0, 7); c.fill(); }); }); c.restore();
  vang1(c, () => { const o = cx + 16; c.lineWidth = 2.6; c.stroke(P(V)); c.lineWidth = 1; c.stroke(P(elip(o, my, 68, 68, 80)));
    for (let i = 0; i < 24; i++) { const a = i * 0.2618 + 0.13, r1 = i % 2 ? 52 : 60; c.lineWidth = 1.2; c.beginPath(); c.moveTo(o + Math.cos(a) * 38, my + 4 + Math.sin(a) * 38); c.lineTo(o + Math.cos(a) * r1, my + 4 + Math.sin(a) * r1); c.stroke(); }
    // đèn
    c.lineWidth = 2.2; c.beginPath(); c.arc(o, my - 30, 9, 3.3, 6.12); c.stroke(); c.beginPath(); c.moveTo(o - 15, my - 16); c.lineTo(o, my - 30); c.lineTo(o + 15, my - 16); c.closePath(); c.fill(); c.strokeRect(o - 13, my - 13, 26, 36); c.fillRect(o - 17, my + 23, 34, 6); c.lineWidth = 1.2; c.beginPath(); c.moveTo(o, my - 13); c.lineTo(o, my - 7); c.stroke();
    c.beginPath(); c.moveTo(o, my + 19); c.bezierCurveTo(o - 11, my + 11, o - 3, my + 2, o, my - 8); c.bezierCurveTo(o + 3, my + 2, o + 11, my + 11, o, my + 19); c.fill();
    for (let i = 0; i < 5; i++) { canhVang1(c, o + Math.cos(0.5 + i * 0.52) * 82, my + Math.sin(0.5 + i * 0.52) * 82, 0.5 + i * 0.52 + 1.75, 0.62); canhVang1(c, o - Math.cos(0.5 + i * 0.52) * 82, my + Math.sin(0.5 + i * 0.52) * 82, Math.PI - (0.5 + i * 0.52 + 1.75), 0.62); }
    const S5 = []; for (let i = 0; i < 16; i++) { const a = -1.5708 + i * 0.3927, r = i % 4 === 0 ? 15 : i % 2 ? 3.4 : 7; S5.push([o + Math.cos(a) * r, my - 88 + Math.sin(a) * r]); } c.fill(P(S5)); });
  // hai quả nhựa ruồi đỏ men
  for (const [dx, dy] of [[-8, 84], [8, 85], [0, 95]]) { c.fillStyle = toa(c, cx + 16 + dx, my + dy, 7, [[0, '#ff9a8a'], [0.4, '#d2263a'], [1, '#5c0616']], cx + 14 + dx, my + dy - 2); c.beginPath(); c.arc(cx + 16 + dx, my + dy, 6.4, 0, 7); c.fill(); c.strokeStyle = '#2a0408'; c.lineWidth = 1.2; c.stroke(); }
  // dưới: cành cuộn và ba bông tuyết
  vang1(c, () => { const o = cx + 16; for (const e of [-1, 1]) { c.lineWidth = 2.2; c.beginPath(); c.moveTo(o + e * 24, 634); c.bezierCurveTo(o + e * 60, 612, o + e * 90, 660, o + e * 122, 634); c.bezierCurveTo(o + e * 136, 620, o + e * 116, 610, o + e * 110, 624); c.stroke(); for (let i = 0; i < 5; i++) { c.save(); c.translate(o + e * (42 + i * 16), 632 + 7 * Math.sin(i * 1.4)); c.rotate(e > 0 ? (i % 2 ? 0.8 : -0.9) : Math.PI - (i % 2 ? 0.8 : -0.9)); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(8, -5, 16, 0); c.quadraticCurveTo(8, 5, 0, 0); c.fill(); c.restore(); } }
    for (const [x, y, r] of [[o, 634, 20], [o - 70, 688, 11], [o + 70, 688, 11], [o, 694, 8]]) for (let i = 0; i < 6; i++) { const a = i * 1.0472 + 0.5236; c.lineWidth = 1.7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); for (const k of [0.5, 0.75]) for (const e of [-1, 1]) { c.moveTo(x + Math.cos(a) * r * k, y + Math.sin(a) * r * k); c.lineTo(x + Math.cos(a) * r * k + Math.cos(a + e * 0.9) * r * 0.28, y + Math.sin(a) * r * k + Math.sin(a + e * 0.9) * r * 0.28); } c.stroke(); } });
  net(c, b, 4, '#14040a', { kin: 1 }); gocDong1(c, 536, 64, -1, 1, 1.45); gocDong1(c, 535, 782, -1, -1, 1.45);
}
function mepGiay1(c) { // xấp giấy lộ ra dưới bìa khi sách đóng (bên phải và dưới)
  for (let i = 9; i >= 0; i--) { c.fillStyle = i % 2 ? '#e6cf9f' : '#b8935f'; c.fillRect(20, 78 + i * 0.4, 506 + i * 1.1, 706 + i * 1.6); }
}
function veSach1() {
  datX(1.6); nuong('s1trai', 236, 56, 566, 748, (c) => nuaSach1(c, -1), { q: 0.88 }); nuong('s1phai', 798, 56, 566, 748, (c) => nuaSach1(c, 1), { q: 0.88 });
  nuong('s1lot', 798, 56, 566, 748, lotBia1, { q: 0.84 }); datX(1.75); nuong('s1bia', -6, 54, 550, 740, matBia1, { q: 0.88 });
}
