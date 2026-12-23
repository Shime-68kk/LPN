'use strict';
// HAI BÉ: bé tím (em) và bé hồng (anh). Vẫn đúng dáng hạt đậu cũ, vẽ lại kỹ: khối tròn thật, lông tơ như vải nỉ, khăn len đan từng mắt.
const MAU = {
  em: { sang: '#d3bcf6', nen: '#a383dc', toi: '#7552b6', sau: '#4a2f86', net: '#27154a', am: '#ffb7a8' },
  anh: { sang: '#ffdbe2', nen: '#ff9db6', toi: '#e06a8b', sau: '#a83f62', net: '#541a33', am: '#ffd7a8' },
};
const THAN = { em: { rx: 40, ry: 50, cy: -54 }, anh: { rx: 41, ry: 60, cy: -64 } };
function dangThan(ai) { const T = THAN[ai]; return Array.from({ length: 96 }, (_, i) => { const a = (i / 96) * 6.28318 - 1.5708, ca = Math.cos(a), s = Math.sin(a), e = 2 / (s > 0 ? 2.45 : 2.16), x = Math.sign(ca) * Math.pow(Math.abs(ca), e), y = Math.sign(s) * Math.pow(Math.abs(s), e), be = 1 + 0.05 * Math.max(0, y) - 0.045 * Math.max(0, -y); return [x * T.rx * be, T.cy + y * T.ry * (y > 0 ? 1.05 : 1)]; }); }
function veThan(ai) {
  const T = THAN[ai], M = MAU[ai], hinh = dangThan(ai), p = P(hinh), top = T.cy - T.ry, day = T.cy + T.ry * 1.1;
  nuong(ai + '.than', -54, top - 12, 108, day - top + 24, (c) => {
    c.fillStyle = dai(c, 0, top, 0, day, [[0, tron(M.nen, M.sang, 0.45)], [0.45, M.nen], [1, M.toi]]); c.fill(p);
    trong(c, p, () => {
      // sáng mềm phía trên trái, phản quang mát dưới đáy, tối dần về rìa
      c.fillStyle = toa(c, -12, top + T.ry * 0.62, T.rx * 1.15, [[0, rgba(M.sang, 0.95)], [0.5, rgba(M.sang, 0.4)], [1, rgba(M.sang, 0)]]); c.fillRect(-60, top - 10, 120, 200);
      c.fillStyle = toa(c, -4, T.cy + 2, T.ry * 1.22, [[0, rgba(M.sau, 0)], [0.72, rgba(M.sau, 0)], [1, rgba(M.sau, 0.55)]]); c.fillRect(-60, top - 10, 120, 200);
      nhoe(c, 3, () => { c.fillStyle = rgba(M.sau, 0.5); c.beginPath(); c.ellipse(0, day + 3, T.rx * 0.9, 9, 0, 0, 7); c.fill(); });
      // lông tơ: nét mảnh cong theo khối, dày ở vùng chuyển sáng tối
      sd(ai === 'em' ? 5 : 9);
      choi(c, () => { const a = rr(-0.5, 2.3), r = rr(0.55, 0.97), x = Math.cos(a) * T.rx * r, y = T.cy + Math.sin(a) * T.ry * r, l = rr(3, 7), t = a + 1.5708; return [[x, y], [x + Math.cos(t) * l * 0.5 + 0.6, y + Math.sin(t) * l * 0.5], [x + Math.cos(t) * l, y + Math.sin(t) * l]]; }, 420, 0.42, M.sau, 0.17);
      choi(c, () => { const a = rr(2.2, 5.2), r = rr(0.4, 0.95), x = Math.cos(a) * T.rx * r, y = T.cy + Math.sin(a) * T.ry * r, l = rr(3, 6), t = a + 1.5708; return [[x, y], [x + Math.cos(t) * l * 0.5, y + Math.sin(t) * l * 0.5 + 0.5], [x + Math.cos(t) * l, y + Math.sin(t) * l]]; }, 360, 0.4, '#ffffff', 0.2);
      hatMau(c, -60, top - 12, 120, 190, 0.35, 2);
      if (ai === 'em') nhoe(c, 2.2, () => { c.strokeStyle = rgba(M.sau, 0.55); c.lineWidth = 7; c.beginPath(); c.moveTo(-44, -43); c.quadraticCurveTo(0, -25, 44, -43); c.stroke(); }); // bóng khăn đổ xuống bụng
    });
    // lông tơ mép: viền sáng xơ nhẹ
    sd(21); choi(c, (u) => { const i = Math.floor(rnd() * 96), [x, y] = hinh[i], a = Math.atan2(y - T.cy, x), l = rr(0.8, 2.2); return [[x, y], [x + Math.cos(a + 0.5) * l, y + Math.sin(a + 0.5) * l]]; }, 260, 0.5, M.net, 0.55);
    net(c, hinh, 3.1, M.net, { kin: 1, ph: 1 });
  });
  matna(ai + '.bong', ai + '.than', (c) => { // mảng bóng: chuyển mềm, mép xơ bằng nét lông
    const vong = (dx, dy, k) => { const q = new Path2D(); q.rect(-70, top - 20, 140, 220); q.addPath(P(elip(dx, T.cy + dy, T.rx * k, T.ry * (k + 0.02)))); return q; };
    c.save(); c.filter = `blur(${5 * X}px)`; c.fillStyle = 'rgba(255,255,255,.62)'; c.fill(vong(-14, -7, 1.02), 'evenodd'); c.filter = `blur(${10 * X}px)`; c.fillStyle = 'rgba(255,255,255,.4)'; c.fill(vong(-9, -4, 0.86), 'evenodd'); c.restore();
    sd(77); choi(c, () => { const a = rr(-1.05, 2.2), r = rr(0.8, 0.97), x = -14 + Math.cos(a) * T.rx * r * 1.05, y = T.cy - 7 + Math.sin(a) * T.ry * r * 1.05, l = rr(4, 9); return [[x, y], [x + Math.cos(a + 0.9) * l * 0.5, y + Math.sin(a + 0.9) * l * 0.5], [x + Math.cos(a + 0.5) * l, y + Math.sin(a + 0.5) * l]]; }, 330, 0.7, '#fff', 0.3);
  });
  matna(ai + '.ria', ai + '.than', (c) => { // viền sáng: hàng lông tơ bắt sáng, dày ở vai rồi tắt dần
    sd(33); c.lineCap = 'round'; for (let i = 0; i < 620; i++) { const a = rr(-1.25, 1.0), m = Math.pow(Math.cos((a + 0.25) / 1.3), 1.3), r = 1 - rr(0.015, 0.085), x = Math.cos(a) * T.rx * r, y = T.cy + Math.sin(a) * T.ry * r, l = rr(1.6, 4.6); c.globalAlpha = 0.42 * m; c.strokeStyle = '#fff'; c.lineWidth = rr(0.35, 0.8); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a + 1.1) * l * 0.55, y + Math.sin(a + 1.1) * l); c.stroke(); }
    c.save(); c.filter = `blur(${2.2 * X}px)`; c.globalAlpha = 0.5; c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.beginPath(); hinh.slice(4, 36).forEach(([x, y], i) => { const X1 = x * 0.95, Y1 = T.cy + (y - T.cy) * 0.95; i ? c.lineTo(X1, Y1) : c.moveTo(X1, Y1); }); c.stroke(); c.restore();
  });
  // bàn chân
  nuong(ai + '.chan', -17, -15, 34, 20, (c) => { const h = cong([[-13, 0], [-12.5, -6], [-5, -10], [6, -9.5], [13, -4.5], [13.5, 0.5], [6, 2.4], [-7, 2.2]], true), q = P(h); c.fillStyle = dai(c, 0, -10, 0, 3, [[0, M.toi], [1, M.sau]]); c.fill(q); trong(c, q, () => { c.fillStyle = rgba(M.sang, 0.45); c.beginPath(); c.ellipse(1, -8, 8, 2.6, 0.1, 0, 7); c.fill(); hatMau(c, -20, -15, 40, 20, 0.3); }); net(c, h, 2.5, M.net, { kin: 1 }); });
  // bàn tay găng tròn có ngón cái
  nuong(ai + '.tay', -12, -12, 24, 24, (c) => { const h = cong([[-7.4, -2], [-5, -7.4], [1.6, -8], [7, -4], [7.6, 2.4], [3, 7.4], [-3.6, 7], [-7.4, 3.4]], true), q = P(h); c.fillStyle = toa(c, 0, 1, 10, [[0, M.nen], [1, M.toi]], -2.5, -3.5); c.fill(q); trong(c, q, () => { c.fillStyle = rgba(M.sang, 0.55); c.beginPath(); c.ellipse(-2, -4.4, 4, 2.2, -0.4, 0, 7); c.fill(); hatMau(c, -12, -12, 24, 24, 0.3); }); net(c, h, 2.3, M.net, { kin: 1 }); });
}
// len đan: từng mũi chữ V nối nhau theo cột, sợi có bóng
function lenDan(c, x0, y0, x1, y1, o) { const cw = o.cw || 4.6, ch = o.ch || 3.5; let hang = 0; for (let y = y0; y < y1 + ch; y += ch, hang++) for (let x = x0; x < x1 + cw; x += cw) { const dy = o.uon ? o.uon(x) : 0, k = rr(-0.12, 0.12); for (const d of [-1, 1]) { c.save(); c.translate(x + d * cw * 0.25, y + dy); c.rotate(d * -0.5); c.fillStyle = k > 0 ? tron(o.nen, o.sang, k * 2.4 + 0.12) : tron(o.nen, o.toi, -k * 2.4 + 0.1); c.beginPath(); c.ellipse(0, 0, cw * 0.27, ch * 0.74, 0, 0, 7); c.fill(); c.strokeStyle = rgba(o.net, 0.5); c.lineWidth = 0.32; c.stroke(); c.fillStyle = rgba(o.sang, 0.5); c.beginPath(); c.ellipse(-0.35, -0.6, cw * 0.09, ch * 0.42, 0, 0, 7); c.fill(); c.restore(); } } }
const KHAN = { nen: '#a33557', sang: '#dd7a93', toi: '#6f1d3a', net: '#3a0c20' };
function veKhanNo() {
  const uon = (x) => -0.0052 * x * x; // vòng khăn ôm cổ, võng giữa
  nuong('em.khan', -46, -66, 92, 36, (c) => {
    const tren = [], duoi = []; for (let i = 0; i <= 24; i++) { const x = -40.5 + (i / 24) * 81; tren.push([x, -50.5 + uon(x) + 1.1 * Math.sin(i * 0.9)]); duoi.push([x, -35.5 + uon(x) * 0.95 + 0.9 * Math.sin(i * 0.8 + 1)]); }
    const h = cong([...tren.slice(1, -1), [41.6, -55], [42.6, -50], [41, -45.4], ...duoi.reverse().slice(1, -1), [-41, -45.4], [-42.6, -50], [-41.6, -55]], true, 4), q = P(h); c.fillStyle = KHAN.nen; c.fill(q);
    trong(c, q, () => { sd(41); lenDan(c, -46, -70, 46, -28, { ...KHAN, uon });
      for (let x = -44; x < 44; x += 2) { const y = uon(x); c.fillStyle = dai(c, 0, -52 + y, 0, -35 + y, [[0, rgba('#ffc4cd', 0.34)], [0.3, rgba('#ffb9c4', 0)], [0.55, rgba(KHAN.toi, 0)], [1, rgba(KHAN.toi, 0.8)]]); c.fillRect(x, -56 + y, 2.2, 24); }
      nhoe(c, 0.9, () => { c.strokeStyle = rgba(KHAN.net, 0.6); c.lineWidth = 2.2; c.beginPath(); c.moveTo(-41, -52); c.quadraticCurveTo(-6, -36, 41, -56); c.stroke(); }); net(c, Array.from({ length: 30 }, (_, i) => { const u = i / 29, v = 1 - u; return [v * v * -41 + 2 * u * v * -6 + u * u * 41, v * v * -52 + 2 * u * v * -36 + u * u * -56]; }), 1.3, KHAN.net);
      c.fillStyle = dai(c, -43, 0, 43, 0, [[0, rgba(KHAN.net, 0.75)], [0.2, rgba(KHAN.toi, 0)], [0.8, rgba(KHAN.toi, 0)], [1, rgba(KHAN.net, 0.75)]]); c.fillRect(-50, -90, 100, 60); });
    net(c, h, 2.3, KHAN.net, { kin: 1 });
  });
  // dải đuôi khăn: một đoạn thẳng dài, game sẽ uốn theo gió; tua ở cuối
  nuong('em.duoikhan', -10, -2, 20, 60, (c) => {
    const h = [[-7.5, 0], [7.5, 0], [8.4, 44], [-8.4, 44]], q = P(h); sd(47);
    for (let i = 0; i < 9; i++) { const x = -7.4 + i * 1.85, l = rr(8, 12.5), u = rr(-1.2, 1.2); c.strokeStyle = KHAN.net; c.lineWidth = 2.3; c.beginPath(); c.moveTo(x, 43); c.quadraticCurveTo(x + u, 48, x + u * 1.6, 43 + l); c.stroke(); } sd(47); for (let i = 0; i < 9; i++) { const x = -7.4 + i * 1.85, l = rr(8, 12.5), u = rr(-1.2, 1.2); c.strokeStyle = i % 2 ? KHAN.nen : KHAN.sang; c.lineWidth = 1.15; c.beginPath(); c.moveTo(x, 43); c.quadraticCurveTo(x + u, 48, x + u * 1.6, 43 + l - 0.8); c.stroke(); }
    c.fillStyle = KHAN.nen; c.fill(q); trong(c, q, () => { lenDan(c, -10, -4, 12, 46, { ...KHAN }); for (const y of [30, 37]) { c.fillStyle = rgba('#ffe3c9', 0.82); c.fillRect(-10, y, 20, 2.6); c.fillStyle = rgba(KHAN.net, 0.25); c.fillRect(-10, y + 2, 20, 0.7); } c.fillStyle = dai(c, -9, 0, 9, 0, [[0, rgba('#ffb9c4', 0.28)], [0.35, rgba(KHAN.toi, 0)], [1, rgba(KHAN.toi, 0.65)]]); c.fillRect(-12, -4, 24, 52); });
    net(c, cong(h, true, 10).length ? [...Array.from({ length: 24 }, (_, i) => [-7.5 - 0.9 * i / 23, i * 44 / 23])] : h, 2.1, KHAN.net, { vuot: 40 }); net(c, Array.from({ length: 24 }, (_, i) => [7.5 + 0.9 * i / 23, i * 44 / 23]), 2.4, KHAN.net, { vuot: 40 });
  });
  // nơ lụa hồng: cánh trái, cánh phải, nút giữa, hai đuôi
  const NO = { sang: '#ffd9ea', nen: '#ff8dbf', toi: '#d9508f', net: '#5e1440' };
  const canh = (ten, d) => nuong(ten, d < 0 ? -27 : -4, -19, 31, 34, (c) => {
    const h = cong([[0, -2.5], [d * 7, -10], [d * 15, -15.5], [d * 22, -14], [d * 24.5, -5], [d * 23, 4.5], [d * 17, 9.5], [d * 8, 6.5], [0, 3]], true, 12), q = P(h);
    c.fillStyle = dai(c, 0, -15, 0, 10, [[0, NO.sang], [0.4, NO.nen], [1, NO.toi]]); c.fill(q);
    trong(c, q, () => { c.fillStyle = rgba(NO.toi, 0.85); c.fill(P(cong([[d * 2, -1], [d * 11, -5.5], [d * 19, -7.5], [d * 21, -2], [d * 19, 4], [d * 11, 2.6]], true))); // lòng trong cánh nơ
      nhoe(c, 1.2, () => { c.fillStyle = rgba(NO.net, 0.45); c.fill(P(cong([[d * 4, -0.5], [d * 12, -3.5], [d * 18, -3.5], [d * 18, 2], [d * 11, 2]], true))); });
      choi(c, (u) => [[0, 0], [d * 7, -5 + u * 9], [d * rr(11, 18), -13 + u * 22]], 13, 0.55, NO.net, 0.32); c.fillStyle = rgba('#ffffff', 0.75); c.beginPath(); c.ellipse(d * 14, -12.4, 5.2, 1.5, d * 0.12, 0, 7); c.fill(); hatMau(c, -30, -20, 60, 40, 0.25); });
    net(c, h, 2.3, NO.net, { kin: 1 }); });
  canh('em.noT', -1); canh('em.noP', 1);
  nuong('em.nut', -8, -8, 16, 16, (c) => { const h = cong([[-5, -4.6], [0, -5.8], [5, -4.6], [5.8, 0], [4.8, 4.6], [0, 5.6], [-4.8, 4.6], [-5.8, 0]], true), q = P(h); c.fillStyle = toa(c, 0, 0, 7, [[0, NO.nen], [1, NO.toi]], -1.6, -2.4); c.fill(q); trong(c, q, () => { choi(c, (u) => [[-6 + u * 12, -6], [-5 + u * 11, 0], [-6 + u * 12, 6]], 6, 0.5, NO.net, 0.4); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-1.6, -3.2, 2.2, 0.9, -0.2, 0, 7); c.fill(); }); net(c, h, 2, NO.net, { kin: 1 }); });
  nuong('em.duoino', -13, -2, 26, 24, (c) => { [[-1, 1], [1, 0]].forEach(([d]) => { const h = cong([[0, 0], [d * 4, 3], [d * 8.5, 12], [d * 10.5, 18], [d * 6.4, 16.6], [d * 3, 18.4], [d * 1.6, 9]], true, 8), q = P(h); c.fillStyle = dai(c, 0, 0, 0, 18, [[0, NO.toi], [0.5, NO.nen], [1, NO.toi]]); c.fill(q); trong(c, q, () => choi(c, (u) => [[0, 0], [d * (2 + u * 6), 18]], 5, 0.5, NO.net, 0.35)); net(c, h, 1.9, NO.net, { kin: 1 }); }); });
  // tóc vểnh của bé hồng: ba lọn
  nuong('anh.toc', -12, -30, 40, 36, (c) => { const M = MAU.anh; const lon = (pts, m) => { const h = cong(pts, true, 12), q = P(h); c.fillStyle = m; c.fill(q); trong(c, q, () => { choi(c, (u) => [pts[0], [pts[1][0] + u * 3, pts[1][1]], pts[2]], 6, 0.5, '#fff', 0.35); }); net(c, h, 2.2, M.net, { kin: 1 }); };
    lon([[-2, 3], [-7, -8], [-9, -16], [-4, -11], [3, -4], [5, 3]], M.toi); lon([[1, 3], [2, -13], [12, -23], [22, -21], [13, -16], [9, -7], [9, 3]], M.nen); lon([[4, 4], [8, -7], [16, -12], [24, -9], [17, -6], [12, 1], [11, 4]], tron(M.nen, M.toi, 0.4)); });
}
function veDenLong() {
  nuong('den', -20, -36, 40, 62, (c) => { const S1 = '#4a4058', S2 = '#221a30', K = '#120b1c';
    c.strokeStyle = K; c.lineWidth = 4.2; c.beginPath(); c.arc(0, -23, 8, Math.PI, 0); c.stroke(); c.strokeStyle = S1; c.lineWidth = 1.9; c.stroke();
    const kinh = P([[-10.5, -14], [10.5, -14], [12, 13], [-12, 13]]); c.fillStyle = toa(c, 0, 3, 20, [[0, 'rgba(255,250,226,.96)'], [0.35, 'rgba(255,214,150,.86)'], [0.75, 'rgba(255,150,140,.62)'], [1, 'rgba(214,92,120,.5)']]); c.fill(kinh);
    trong(c, kinh, () => { c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(-9, -13); c.lineTo(-5.6, -13); c.lineTo(-7.4, 12); c.lineTo(-10.6, 12); c.fill(); c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(4.4, -14, 1.7, 28); });
    const thanh = (a) => { const q = P(a); c.fillStyle = dai(c, -14, 0, 14, 0, [[0, S1], [0.3, '#7d708c'], [0.5, S1], [1, S2]]); c.fill(q); net(c, a.flatMap((p, i) => { const b = a[(i + 1) % a.length]; return Array.from({ length: 8 }, (_, k) => [lerp(p[0], b[0], k / 8), lerp(p[1], b[1], k / 8)]); }), 1.9, K, { kin: 1 }); };
    [[-11.4, -12.8], [11.4, 12.8], [0, 0]].forEach(([a, b]) => { c.strokeStyle = K; c.lineWidth = a ? 3.4 : 2.4; c.beginPath(); c.moveTo(a, -14); c.lineTo(b, 13); c.stroke(); c.strokeStyle = '#6b5f7c'; c.lineWidth = a ? 1.3 : 0.8; c.stroke(); });
    thanh([[-14, -14], [14, -14], [9, -21.5], [-9, -21.5]]); thanh([[-15, 13], [15, 13], [14, 18.6], [-14, 18.6]]); thanh([[-5, -21.5], [5, -21.5], [4, -25], [-4, -25]]);
    for (const x of [-9, 0, 9]) { c.fillStyle = '#c9a96a'; c.beginPath(); c.arc(x, 15.9, 1.25, 0, 7); c.fill(); } c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-8, -20.4, 9, 1); });
}
function veHaiBe() { veThan('em'); veThan('anh'); veKhanNo(); veDenLong(); }
