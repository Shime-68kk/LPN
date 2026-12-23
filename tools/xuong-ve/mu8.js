'use strict';
// MŨ LEN QUÁ KHỔ của người lính (chương 8), vẽ theo đúng khuôn đầu bé tím: toạ độ của thân mũ là toạ độ của bé (chân ở 0,0; đỉnh đầu -104; nửa bề rộng đầu ở độ cao y là 40·√(1-((y+54)/50)²)).
// Bốn tấm: e8m_sau (lòng mũ, nằm sau đầu), e8m_than (chóp mũ), e8m_vanh (vành gập, gốc ở giữa mép dưới), e8m_bong (quả bông, gốc ở chỗ khâu).
// dựng: node xuat-nen.mjs thu.js,mu8.js:veMu8 0.9
const GM8 = { sang: '#aac67c', nen: '#66824a', toi: '#3a5230', net: '#1a2618' };
const THAN8 = [[-39, -66], [-40.5, -80], [-38.5, -96], [-31.5, -111], [-18.5, -122.5], [-3, -128], [10, -129.5], [22, -125], [31.5, -113.5], [38, -97], [40.5, -80], [39, -66], [0, -60]];
function than8m(c) {
  const h = doan(THAN8), q = P(h); c.fillStyle = GM8.nen; c.fill(q);
  trong(c, q, () => {
    sd(3); lenDan(c, -44, -134, 44, -56, { ...GM8, cw: 6, ch: 4.5, uon: (x) => -0.0034 * x * x });
    // khối: sáng phía trên bên trái, tối dần về hai mép và sát vành
    c.fillStyle = toa(c, 2, -92, 52, [[0, rgba(GM8.sang, 0.36)], [0.42, rgba(GM8.toi, 0)], [0.8, rgba(GM8.toi, 0.5)], [1, rgba(GM8.net, 0.86)]], -12, -108); c.fillRect(-60, -140, 120, 90);
    for (const [y, a] of [[-112, 0.95], [-105.5, 0.9]]) { const s = cong([[-44, y - 6], [-22, y - 1.6], [0, y], [22, y - 1.6], [44, y - 6]], false, 10); net(c, s, 3.6, rgba(GM8.net, 0.35), { deu: 1 }); net(c, s, 2.7, rgba('#f4e8ca', a), { deu: 1 }); }
    // nếp chùng: mũ to hơn đầu nên len dồn lại ngay trên vành và ở chỗ chóp ngả sang phải
    for (const [p, w, a] of [[[[-31, -84], [-33, -92], [-30, -101]], 2.6, 0.5], [[[-18, -82], [-17, -88], [-19, -94]], 2.2, 0.4], [[[30, -84], [33, -93], [29, -103]], 3, 0.55], [[[17, -82], [19, -89], [16, -97]], 2.2, 0.4], [[[10, -127], [16, -119], [27, -114]], 2.8, 0.5]]) { const s = cong(p, false, 8); net(c, s, w, rgba(GM8.net, a), {}); net(c, s.map(([x, y]) => [x - 1.8, y - 0.6]), w * 0.6, rgba(GM8.sang, a * 0.7), {}); }
    nhoe(c, 1.6, () => { c.fillStyle = rgba(GM8.net, 0.55); c.beginPath(); c.moveTo(-46, -86); c.quadraticCurveTo(0, -78, 46, -86); c.lineTo(46, -56); c.lineTo(-46, -56); c.fill(); });
    hatMau(c, -50, -140, 100, 90, 0.35, 2);
  });
  net(c, h, 2.9, GM8.net, { kin: 1 });
}
function vanh8m(c) { // vành len gập đôi, ôm vòng quanh trán: giữa thấp hai đầu cao
  const h = doan([[-42.5, -5.5], [-28, -1.8], [0, 0.4], [28, -1.8], [42.5, -5.5], [45.4, -13], [41.5, -22], [26, -18.6], [0, -16.6], [-26, -18.6], [-41.5, -22], [-45.4, -13]]), q = P(h); c.fillStyle = GM8.toi; c.fill(q);
  trong(c, q, () => {
    const n = 21; for (let i = 0; i < n; i++) { const a0 = -1.5 + (3 / n) * i, a1 = a0 + 3 / n, x0 = Math.sin(a0) * 45.6, x1 = Math.sin(a1) * 45.6, y = (x) => -0.0029 * x * x; c.fillStyle = dai(c, x0, 0, x1, 0, [[0, GM8.toi], [0.36, GM8.sang], [0.7, GM8.nen], [1, GM8.net]]); c.beginPath(); c.moveTo(x0 * 0.965, -24 + y(x0)); c.quadraticCurveTo(x0 * 1.03, -10 + y(x0), x0, 4 + y(x0)); c.lineTo(x1 + 0.2, 4 + y(x1)); c.quadraticCurveTo(x1 * 1.03 + 0.2, -10 + y(x1), x1 * 0.965 + 0.2, -24 + y(x1)); c.fill(); }
    c.fillStyle = dai(c, 0, -20, 0, 0, [[0, rgba('#d6e8a8', 0.42)], [0.3, rgba(GM8.sang, 0.06)], [0.68, rgba(GM8.toi, 0.22)], [1, rgba(GM8.net, 0.74)]]); c.fillRect(-50, -26, 100, 30);
    c.fillStyle = dai(c, -46, 0, 46, 0, [[0, rgba(GM8.net, 0.72)], [0.2, rgba(GM8.net, 0)], [0.78, rgba(GM8.net, 0)], [1, rgba(GM8.net, 0.78)]]); c.fillRect(-50, -26, 100, 30);
    net(c, cong([[-42, -20.6], [-26, -17.2], [0, -15.2], [26, -17.2], [42, -20.6]], false, 10), 1.5, 'rgba(232,246,196,.75)', { deu: 1 });
    sd(12); for (let i = 0; i < 90; i++) { const x = rr(-43, 43), y = rr(-21, 0) - 0.0029 * x * x; c.strokeStyle = rgba(i % 2 ? '#e2f0b8' : GM8.net, 0.28); c.lineWidth = 0.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + rr(-1.6, 1.6), y + rr(-1.4, 1.4)); c.stroke(); } hatMau(c, -50, -26, 100, 30, 0.3, 2);
  });
  net(c, h, 2.8, GM8.net, { kin: 1 });
}
function bong8m(c) { // quả bông len: khâu ở (0,0), tròn quanh (2,-8)
  sd(6); for (let r = 0; r < 3; r++) for (let i = 0; i < [70, 90, 60][r]; i++) { const a = rr(0, 6.283), l = [rr(10, 13.4), rr(8, 12.6), rr(4, 9)][r], x = 2, y = -8.5; c.strokeStyle = r === 0 ? GM8.net : r === 1 ? tron(GM8.nen, rnd() < 0.62 - 0.3 * Math.sin(a) ? '#dcecb0' : GM8.toi, rr(0.2, 0.9)) : tron(GM8.sang, '#f6fbe0', rr(0.1, 0.9)); c.lineWidth = [3.2, 1.9, 1.4][r]; c.beginPath(); c.moveTo(x + Math.cos(a) * 2, y + Math.sin(a) * 2); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l * 0.94); c.stroke(); }
  c.fillStyle = toa(c, 2, -8, 14, [[0, 'rgba(26,38,24,0)'], [0.6, 'rgba(26,38,24,0)'], [1, 'rgba(26,38,24,.5)']], -1, -12); c.beginPath(); c.arc(2, -8.5, 12.6, 0, 7); c.fill();
}
function sau8m(c) { // lòng mũ nhìn từ dưới: miệng mũ tối, mép vành phía sau vòng xuống
  const e = elip(0, -5, 41, 9.4, 60), q = P(e); c.fillStyle = dai(c, 0, -14, 0, 5, [[0, '#0e160e'], [0.6, '#1c2c1a'], [1, '#34492c']]); c.fill(q); trong(c, q, () => { for (let i = 0; i < 20; i++) { const a = -1.5 + 0.15 * i + 0.075, x = Math.sin(a) * 41; c.strokeStyle = rgba(GM8.sang, 0.3); c.lineWidth = 1.7 * Math.cos(a) + 0.3; c.beginPath(); c.moveTo(x * 0.93, -5 + Math.cos(a) * 3.4); c.lineTo(x, -5 + Math.cos(a) * 9.4); c.stroke(); } }); net(c, e, 2.6, GM8.net, { kin: 1 });
}
function veMu8() { datX(3); nuong('e8m_than', -44, -133, 88, 76, than8m, { q: 0.9 }); nuong('e8m_vanh', -49, -25, 98, 29, vanh8m, { q: 0.9 }); nuong('e8m_bong', -14, -24, 32, 32, bong8m, { q: 0.9 }); nuong('e8m_sau', -44, -17, 88, 25, sau8m, { q: 0.88 }); }
