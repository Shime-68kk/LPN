// mat-ve.js — mặt tấm vé, vẽ theo mm. Vị trí mười hai lỗ lấy từ VE.LO nên khớp đúng những chữ nằm dưới.
(() => {
const { R, lg, rg, rr, P } = BUT, W = 96, H = 54, B = 2, DO = '#8c3a34', DO2 = '#6f2925', MUC = '#1f1411', KEM = '#f8ecd2', NE = '#17110f', LO = VE.LO.map(([a, b]) => [a * W, b * H]);
const chu = (g, s, x, y, f, m, al = 'center') => { g.font = f; g.fillStyle = m; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
// viền lõm bốn góc kiểu vé tàu cũ
const vien = (g, i, r) => { g.beginPath(); g.moveTo(i + r, i); g.lineTo(W - i - r, i); g.arc(W - i, i, r, Math.PI, Math.PI / 2, true); g.lineTo(W - i, H - i - r); g.arc(W - i, H - i, r, -Math.PI / 2, Math.PI, true); g.lineTo(i + r, H - i); g.arc(i, H - i, r, 0, -Math.PI / 2, true); g.lineTo(i, i + r); g.arc(i, i, r, Math.PI / 2, 0, true); g.closePath(); };
const ray = (g, y, a, b, dut) => { g.save(); g.lineCap = 'butt'; g.strokeStyle = 'rgba(140,58,52,.50)'; g.lineWidth = .42; for (let x = a + .7; x < b; x += 1.42) { if (dut && Math.floor((x - a) / 2.84) % 2) continue; g.beginPath(); g.moveTo(x, y - 1.25); g.lineTo(x, y + 1.25); g.stroke(); } g.strokeStyle = DO; g.lineWidth = .24; if (dut) g.setLineDash([1.6, 1.24]); [-.66, .66].forEach((d) => { g.beginPath(); g.moveTo(a, y + d); g.lineTo(b, y + d); g.stroke(); }); g.restore(); };
const sao = (g, x, y, r, n, tr, m) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * tr : r; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fillStyle = m; g.fill(); };
window.MAT_TRUOC = (g) => { const q = R(23); g.save(); g.lineJoin = 'round';
  g.fillStyle = lg(g, 0, 0, W, H, '#fcf5e3', '#f7ecd1', '#f0e0bb'); g.fillRect(-B, -B, W + 2 * B, H + 2 * B);
  // nét chìm lượn sóng
  g.lineWidth = .1; for (let i = -3; i < 64; i++) { g.strokeStyle = i % 2 ? 'rgba(150,80,60,.17)' : 'rgba(120,90,150,.14)'; g.beginPath(); for (let a = -B; a <= W + B; a += .5) g[a > -B ? 'lineTo' : 'moveTo'](a, i * .9 + Math.sin(a * .42 + (i % 2) * 3.14) * .62); g.stroke(); }
  // giấy cũ: ngả nâu ở mép, vài đốm sợi
  [[0, 0, 26, 0], [W, 0, -26, 0], [0, 0, 0, 15], [0, H, 0, -15]].forEach(([x, y, a, b]) => { g.fillStyle = lg(g, x, y, x + a, y + b, 'rgba(166,112,58,.20)', 'rgba(166,112,58,0)'); g.fillRect(-B, -B, W + 2 * B, H + 2 * B); }); for (let i = 0; i < 46; i++) { g.strokeStyle = `rgba(120,78,44,${.08 + q() * .12})`; g.lineWidth = .08 + q() * .08; const x = q() * W, y = q() * H, a = q() * 6.3, l = .5 + q() * 1.3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + .6) * l * 1.7, y + Math.sin(a + .6) * l * 1.7); g.stroke(); }
  // băng đỏ đầu vé
  g.save(); vien(g, 2.1, 2.1); g.clip(); g.fillStyle = lg(g, 0, 2, 0, 9, '#9a413a', '#7c2f2b'); g.fillRect(0, 0, W, 8.7); g.fillStyle = 'rgba(248,226,180,.85)'; g.fillRect(0, 8.25, W, .16); g.restore();
  g.strokeStyle = DO; g.lineWidth = .46; vien(g, 1.2, 2.2); g.stroke(); g.lineWidth = .16; vien(g, 2.1, 2.1); g.stroke();
  chu(g, 'VÉ TÀU ĐÊM', 7, 5.5, "600 3.75px Fraunces, serif", KEM, 'left'); chu(g, 'chuyến cuối năm', W - 7, 5.45, "400 3.7px 'Patrick Hand', cursive", KEM, 'right');
  // trăng và ba ngôi sao giữa băng
  g.fillStyle = '#f2cf86'; g.beginPath(); g.arc(46.4, 5.4, 1.75, .9, 5.0); g.arc(47.35, 5.05, 1.5, 4.5, 1.35, true); g.closePath(); g.fill(); sao(g, 50.2, 4.35, .72, 5, .45, '#f2cf86'); sao(g, 52.2, 6.3, .5, 5, .45, '#f2cf86'); sao(g, 53.6, 4.5, .4, 5, .45, '#f2cf86');
  // hai hàng đường ray, mười hai ga là mười hai tháng, rồi đi tiếp sang ngày 32
  ray(g, LO[0][1], 2.2, W - 2.2); ray(g, LO[6][1], 2.2, LO[11][0]); ray(g, LO[11][1], LO[11][0] + 3.2, 82.2, 1);
  LO.forEach(([x, y], i) => { g.fillStyle = '#f6e9cc'; g.beginPath(); g.arc(x, y, 4.05, 0, 7); g.fill(); g.strokeStyle = DO; g.lineWidth = .42; g.beginPath(); g.arc(x, y, 3.72, 0, 7); g.stroke(); g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); g.strokeStyle = 'rgba(31,20,17,.75)'; g.lineWidth = .1; g.stroke(); chu(g, 'tháng ' + (i + 1), x, y + 4.95, "400 2.1px 'Patrick Hand', cursive", DO2); });
  sao(g, 86.6, LO[11][1] + .5, 4.6, 14, .83, DO); g.strokeStyle = 'rgba(248,226,180,.9)'; g.lineWidth = .16; g.beginPath(); g.arc(86.6, LO[11][1] + .5, 3.25, 0, 7); g.stroke(); chu(g, '32', 86.6, LO[11][1] + .6, "600 3.7px Fraunces, serif", KEM);
  // ngày đi
  chu(g, 'ngày đi', 17.6, 23.9, "400 3.1px 'Patrick Hand', cursive", DO, 'center'); chu(g, '32 tháng 12', 52.5, 23.75, "600 10px Fraunces, serif", MUC);
  g.strokeStyle = DO; g.lineWidth = .2; g.setLineDash([.9, .9]); g.beginPath(); g.moveTo(6, 29.45); g.lineTo(W - 6, 29.45); g.stroke(); g.setLineDash([]);
  [['hành khách', 'Lệ Thủy', 19], ['toa', '7', 43], ['ghế', '1', 57], ['giờ chạy', '22:41', 77]].forEach(([a, b, x]) => { chu(g, a, x, 31.45, "400 2.4px 'Patrick Hand', cursive", DO); chu(g, b, x, 34.9, "600 4.4px Fraunces, serif", MUC); });
  chu(g, 'Đi chung một chuyến. Ngồi hai toa.', W / 2 - 2, 49.85, "400 2.95px 'Patrick Hand', cursive", DO2); g.restore(); };
})();
