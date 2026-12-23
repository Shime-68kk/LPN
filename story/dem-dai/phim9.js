'use strict';
// KẾT PHIM (sau bữa tiệc của trang thứ chín). Mọi thứ bám theo một bản nhạc: am/t9/phim.mp3 (tools/xuong-am/phim.py).
// 2,0 tên phim · 10,0 chín thẻ nhân vật, mỗi thẻ 4 giây · 46,0 cả đội · 63,1 hợp xướng ngân, danh đề cạnh tám bức tranh · 93,7 hai đứa bên ô cửa · 105 hết nhạc
const PM9 = { t0: 0, a0: 0, s: null, g: null, off: 0, cho: 0, den: 0, r: [], hat: [], rung: 0, the: -1 };
const LPH = ['e7troi', 'd7dem', 'l8nen', 'e2troi', 'e2xa', 'e3xa', 'e4troi', 'e6phong', 'e1troi', 'e5phong', 'k9ban', 'l8tranh', 'tr-het7', 'tr-trang2', 'tr-het2', 'tr-het3', 'tr-trang4', 'tr-trang5', 'tr-trang6', 'tr-trang7', 'tr-trang8'];
const THE9 = [ // [mã, tên, vai, màu nền trên, màu nền dưới, lớp cảnh, độ to, chân đứng, trái/phải]
  ['ong', 'Ông già Noel', 'người đánh xe', '#a3262c', '#3a0d1c', 'e7troi', 1.95, 770, 1],
  ['lac', 'Ba con lạc đà', 'đến từ trang thứ hai', '#c47a2e', '#34204a', 'e2troi', 1.75, 730, -1],
  ['cuu', 'Chú cừu nhỏ', 'đến từ trang thứ ba', '#4f86c0', '#182048', 'e3xa', 5.6, 730, 1],
  ['cho', 'Chú chó', 'đến từ trang thứ tư', '#d1703a', '#3a1630', 'e4troi', 5.6, 730, -1],
  ['chuot', 'Chú chuột nhắt', 'đến từ trang thứ sáu', '#8a5a3a', '#241428', 'e6phong', 7.4, 720, 1],
  ['giot', 'Giọt mực', 'vị khách tới sau cùng', '#5a62b8', '#10102e', 'd7dem', 5.2, 720, -1],
  ['ke', 'Kẻ Khép Trang', 'kẻ muốn khép cuốn sách lại', '#2c6a58', '#080a16', 'k9ban', 1.0, 905, 1],
  ['anh', 'anh Quang', 'người gác đèn', '#d8577f', '#3a1030', 'e1troi', 5.0, 735, -1],
  ['em', 'Lệ Thủy', 'người mở cuốn sách', '#8a5ad0', '#221048', 'e5phong', 5.0, 735, 1],
];
const TRANH9 = ['tr-trang2', 'tr-het2', 'tr-het3', 'tr-trang4', 'tr-trang5', 'tr-trang6', 'tr-trang7', 'tr-trang8'];
const DANHC = [ // danh đề: [chữ, cỡ, kiểu]
  ['người gác đèn', 24, 0], ['anh Quang', 38, 1], ['', 34], ['người mở cuốn sách', 24, 0], ['Lệ Thủy', 38, 1], ['', 44],
  ['nhạc phim', 24, 0], ['Alexandre Desplat', 28, 2], ['Scott Buckley · Kevin MacLeod', 28, 2], ['(giấy phép CC BY)', 22, 2], ['“Đêm thánh vô cùng”', 28, 2], ['Franz Xaver Gruber, Joseph Mohr, 1818', 24, 2], ['“Chuông ngân vang”', 28, 2], ['James Lord Pierpont, 1857', 24, 2], ['“Khúc nhạc chuông”', 28, 2], ['Mykola Leontovych, 1914', 24, 2], ['hợp xướng và dàn nhạc', 24, 0], ['Ban nhạc Không quân Hoa Kỳ', 28, 2], ['', 44],
  ['những chuyện có thật', 24, 0], ['khúc gỗ Yule', 28, 2], ['ngôi sao Bê-lem', 28, 2], ['cây thông nước Đức', 28, 2], ['đêm Oberndorf, 1818', 28, 2], ['lá thư của Virginia, 1897', 28, 2], ['đêm hưu chiến, 1914', 28, 2], ['tiếng chuông từ khoang tàu Gemini, 1965', 24, 2], ['', 60],
  ['Giáng sinh 2026', 34, 1],
];
const PHD = DANHC.reduce((s, d) => s + d[1] * 1.55, 0);
const phT = () => (PM9.s && ac ? ac.currentTime - PM9.a0 : (performance.now() - PM9.t0) / 1000 + PM9.off);
const phDap = (t, m) => (t < m ? 0 : Math.exp(-(t - m) * 5)); // cú đập ở giây m rồi tắt nhanh
function phPhat(off) { // mở nhạc từ giây off; chưa tải xong thì đợi, hình đứng ở màn tối
  if (PM9.s) { const g = PM9.g, s = PM9.s; ramp(g.gain, 0.0001, 0.9); try { s.stop(ac.currentTime + 1); } catch (e) { /* đã dừng */ } PM9.s = null; } PM9.off = off; PM9.t0 = performance.now(); const L = ++PM9.cho;
  amTai('phim').then((b) => { if (!b || L !== PM9.cho || V.cur !== 'phim9') return; const s = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime + 0.05, tu = clamp((performance.now() - PM9.t0) / 1000 + PM9.off, 0, b.duration - 1), o = tu < 1.6 ? 0 : tu; s.buffer = b; g.gain.setValueAtTime(o ? 0.0001 : 0.95, t); g.gain.linearRampToValueAtTime(0.95, t + (o ? 1.2 : 0.02)); s.connect(g).connect(musBus()); s.start(t, o); PM9.a0 = t - o; PM9.s = s; PM9.g = g; s.onended = () => { if (PM9.s === s) { PM9.off = phT(); PM9.t0 = performance.now(); PM9.s = null; } }; });
}
const phAnh = (c, ten, x, y, w, h, z = 1, dx = 0, dy = 0) => { const q = LOP9[ten]; if (!q || !q.xong) return false; const W0 = q.im.naturalWidth, H0 = q.im.naturalHeight, k = Math.max(w / W0, h / H0) * z; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.drawImage(q.im, x + w / 2 - W0 * k / 2 + dx, y + h / 2 - H0 * k / 2 + dy, W0 * k, H0 * k); c.restore(); return true; };
function phVai(c, k, x, y, s, now, n) { // một nhân vật đứng giữa thẻ
  if (k === 'giot') return veGiot(c, x, y - n * 26, s, now, { run: 0, gan: 0.6, yen: 1, nhin: -1 });
  if (k === 'ke') { if (n9Co('kk9')) { const t = now / 1000; ke12(c, x, y, s, now, { k: 1, mo: 1, ng: 0.16 * Math.sin(t * 0.9), nh: 0.4, tay: 1, P: [x + 250 * s, y - (330 - 30 * Math.sin(t * 1.4)) * s], T: [x - 230 * s, y - (300 + 26 * Math.sin(t * 1.7)) * s], eP: 0.8, eT: 0.8, cP: 0.5, cT: 0.5, truoc: 0 }); } return; }
  if (k === 'em') return cu(c, x, y, { nhay: n * 30, cao: 62 * s }, (q) => drawEm(q, 0, 0, 0.7 * s, { look: 0.5, bieu: 'cuoi' }));
  if (k === 'anh') return cu(c, x, y, { nhay: n * 26, cao: 72 * s }, (q) => anhDen(q, 0, 0, 0.68 * s, 1, { look: 0.3, bieu: 'cuoi' }));
  veKhach(c, k, x, y, s, now, n * 0.8, k !== 'lac');
}
const phBrush = (c, x, y, w, col, a) => { c.save(); c.globalAlpha *= a; c.fillStyle = col; seed = 7; const p = []; for (let i = 0; i <= 10; i++) p.push([x - w / 2 + w * i / 10, y - 6 - rnd() * 7]); for (let i = 10; i >= 0; i--) p.push([x - w / 2 + w * i / 10, y + 4 + rnd() * 8]); c.fill(poly(curve(p, true, 4))); c.restore(); };
function phThe(c, i, u, now) { // u: giây trong thẻ
  const [k, ten, vai, m1, m2, lop, s, chan, ben] = THE9[i], nhip = Math.abs(Math.sin(u * 6.2832)) ** 1.4, dap = Math.exp(-u * 5), z = 1 + u * 0.012 + dap * 0.09;
  c.fillStyle = '#07050f'; c.fillRect(-500, -300, 2600, 1600);
  c.save(); c.translate(800 + (Math.random() - 0.5) * 16 * dap, 450 + (Math.random() - 0.5) * 12 * dap); c.scale(z, z); c.translate(-800, -450);
  // khung tranh xiên: nền màu, cảnh của trang nhân vật ấy, rồi nhân vật tràn ra khỏi khung
  const cx = 800 - ben * 400, vao = ease(clamp(u / 0.32, 0, 1)), nx = -ben * 90 * (1 - vao), P = [[cx - 480 + nx, -80], [cx + 560 + nx, -80], [cx + 400 + nx, 980], [cx - 640 + nx, 980]];
  c.save(); c.beginPath(); P.forEach((q, j) => (j ? c.lineTo(...q) : c.moveTo(...q))); c.closePath(); c.clip();
  const g = c.createLinearGradient(0, 40, 0, 880); g.addColorStop(0, m1); g.addColorStop(1, m2); c.fillStyle = g; c.fillRect(-300, -100, 2200, 1100);
  c.globalAlpha = 0.55; phAnh(c, lop, cx - 680, -80, 1300, 1060, 1.08, -ben * u * 9, 0); c.globalAlpha = 1;
  c.save(); c.globalCompositeOperation = 'lighter'; c.translate(cx, 420); for (let j = 0; j < 22; j++) { const a = j * 0.2856 + 0.05 * Math.sin(now * 0.0004 + j), r = 900; c.fillStyle = `rgba(255,236,200,${0.035 + 0.12 * dap + (j % 2 ? 0.02 : 0)})`; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(a + 0.1) * r, Math.sin(a + 0.1) * r); c.fill(); } c.restore();
  mem20(c, cx, 440, 560, k === 'ke' ? '120,255,200' : '255,226,170', 0.42 + 0.3 * dap); const gd = c.createLinearGradient(0, 640, 0, 900); gd.addColorStop(0, 'rgba(8,5,20,0)'); gd.addColorStop(1, 'rgba(8,5,20,.75)'); c.fillStyle = gd; c.fillRect(-300, 640, 2200, 400); c.restore();
  inkKin(c, P, 9, '#0a0614', 3); c.strokeStyle = 'rgba(255,226,170,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(P[1][0] + 14, P[1][1]); c.lineTo(P[2][0] + 14, P[2][1]); c.moveTo(P[0][0] - 14, P[0][1]); c.lineTo(P[3][0] - 14, P[3][1]); c.stroke();
  if (k !== 'ke') { c.fillStyle = 'rgba(6,4,16,.45)'; c.beginPath(); c.ellipse(cx, chan + 8, k === 'lac' ? 380 : 190, 20, 0, 0, 6.283); c.fill(); }
  c.save(); const kv = ease(clamp(u / 0.4, 0, 1)); c.translate(cx, chan); c.scale(1 + 0.1 * (1 - kv), 1 - 0.14 * (1 - kv)); c.translate(-cx, -chan); phVai(c, k, cx - ben * 60 * (1 - kv), chan, s, now, nhip); c.restore();
  // tên
  const tx = 800 + ben * (ben > 0 ? 432 : 440), a = smooth(0.12, 0.5, u), dx = ben * 60 * (1 - ease(clamp((u - 0.1) / 0.45, 0, 1)));
  phBrush(c, tx + dx, 474, 380 * ease(clamp((u - 0.2) / 0.5, 0, 1)), m1, 0.95 * a);
  text(c, ten, tx + dx, 446, ten.length > 11 ? 62 : 76, a, 'center', '255,240,212', SERIF); text(c, vai, tx + dx * 0.5, 530, 34, 0.9 * smooth(0.4, 0.9, u), 'center', '255,214,170');
  c.restore();
}
function phTuyet(c, now, n, a) { c.fillStyle = `rgba(246,248,255,${a})`; for (let i = 0; i < n; i++) { const z = 0.6 + (i % 4) * 0.4, x = ((i * 137 + now * 0.012 * z + 14 * Math.sin(now * 0.0007 + i)) % 2000) - 200, y = ((i * 211 + now * 0.035 * z) % 960) - 20; c.beginPath(); c.arc(x, y, 1.1 + z * 1.5, 0, 6.283); c.fill(); } }
SC.phim9 = {
  enter() { Object.assign(PM9, { r: [], hat: [], den: 0, the: -1, xong: 0 }); J.ho = []; J.noi = null; LPH.forEach(lopNap); n9Nap('kk9'); if (!TC.khach) TC.khach = KHACH9.map((k) => ({ ...k, bay: 1, trong: 1 })); amNap('phim'); PM9.off = 0; PM9.t0 = performance.now() + 9e5; const g = +(new URLSearchParams(location.search).get('giay') || 0); setTimeout(() => V.cur === 'phim9' && phPhat(g), g ? 50 : 1900); }, // màn tối lặng một nhịp
  leave() { PM9.cho++; if (PM9.s) { ramp(PM9.g.gain, 0.0001, 1.5); try { PM9.s.stop(ac.currentTime + 1.6); } catch (e) { /* đã dừng */ } PM9.s = null; } nenMo('', 0); },
  draw(c, now, dt) {
    const t = phT(), hy = (Math.min(H, keView().bot) - 900) / 2, B = t / 0.5; c.fillStyle = '#05030c'; c.fillRect(-600, -300, 2800, 1600); c.save(); c.translate(0, hy * 0.6);
    if (t < 10) { // tên phim
      const a = smooth(1.98, 2.06, t) * (1 - smooth(9.6, 9.98, t)), d = phDap(t, 2), z = 1 + (t - 2) * 0.012 + d * 0.12;
      if (a > 0) { c.save(); c.globalAlpha = a; c.save(); c.translate(800, 450); c.scale(z * 1.02, z * 1.02); c.translate(-800, -450); phAnh(c, 'e7troi', -200, -120, 2000, 1200, 1); c.restore(); mem20(c, 800, 430, 760, '255,200,130', 0.34 + 0.4 * d); phTuyet(c, now, 70, 0.7);
        c.translate(800, 450); c.scale(z, z); c.font = `136px ${SERIF}`; c.textAlign = 'center'; const g = c.createLinearGradient(0, -110, 0, 30); g.addColorStop(0, '#fffbe8'); g.addColorStop(0.45, '#f6cf7c'); g.addColorStop(0.55, '#c88a34'); g.addColorStop(1, '#fbe3a4'); c.lineJoin = 'round'; c.strokeStyle = 'rgba(30,12,30,.8)'; c.lineWidth = 16; c.strokeText('Đêm dài nhất năm', 0, 0); c.fillStyle = g; c.fillText('Đêm dài nhất năm', 0, 0);
        const lx = -760 + (t - 2.6) * 420; if (lx < 900) { c.save(); c.globalCompositeOperation = 'lighter'; const w = c.measureText('Đêm dài nhất năm').width / 2, q = c.createLinearGradient(lx - 90, 0, lx + 90, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.5, 'rgba(255,255,255,.75)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; if (lx > -w - 90 && lx < w + 90) c.fillText('Đêm dài nhất năm', 0, 0); c.restore(); } c.textAlign = 'left';
        text(c, 'bốn đêm · chín trang · một ngọn đèn hồng', 0, 76, 38, smooth(4, 5.4, t), 'center', '255,226,196'); c.restore(); }
      if (t < 2.4) { c.globalAlpha = 1; lap(c, 800, 420, 4 + 10 * smooth(0.2, 2, t), smooth(0.2, 1.9, t) * (1 - smooth(2, 2.4, t)), '255,236,190'); }
    } else if (t < 46) { const i = Math.min(8, Math.floor((t - 10) / 4)), u = t - 10 - i * 4; phThe(c, i, u, now); if (i < 8 && u > 3.86) { c.fillStyle = `rgba(5,3,12,${smooth(3.86, 4, u)})`; c.fillRect(-600, -300, 2800, 1600); } }
    else if (t < 62.6) { // cả đội dưới trời sao
      const u = t - 46, d = phDap(t, 46), z = 1.1 - ease(clamp(u / 16, 0, 1)) * 0.1 + d * 0.07, a = 1 - smooth(61.2, 62.4, t); c.save(); c.translate(800, 520); c.scale(z, z); c.translate(-800, -520); phAnh(c, 'l8tranh', -220, -140, 2040, 1200, 1.0, 0, 0); mem20(c, 800, 660, 760, '255,200,130', 0.3 + 0.3 * d); phTuyet(c, now, 90, 0.75);
      const D = [['xe', 1330, 1.0, 0], ['lac', 250, 1.35, 1], ['ong', 1085, 1.25, 2], ['cuu', 520, 2.0, 1], ['cho', 672, 2.0, 0], ['chuot', 1225, 2.4, 1], ['em', 822, 2.3, 0], ['anh', 960, 2.3, 1], ['giot', 1500, 1.7, 0]];
      D.forEach(([k, x, s, le], j) => { const v = clamp((u - j * 0.12) / 0.5, 0, 1), n = Math.abs(Math.sin((B + le * 0.5) * Math.PI)); if (v <= 0) return; const y = 795 + (1 - ease(v)) * 260; c.fillStyle = 'rgba(30,24,80,.3)'; c.beginPath(); c.ellipse(x, 800, 62 * s, 9, 0, 0, 6.283); c.fill(); if (k === 'giot') veGiot(c, x, y - n * 16, s, now, { run: 0, gan: 0.6, yen: 1, nhin: -1 }); else veKhach(c, k, x, y, s, now, n, k === 'ong'); });
      c.restore(); if (a < 1) { c.fillStyle = `rgba(5,3,12,${1 - a})`; c.fillRect(-600, -300, 2800, 1600); } } // phủ tối lên cả tranh: giọt mực tự đặt độ trong riêng nên mờ bằng globalAlpha thì nó còn sáng một mình
    if (t >= 61.6 && t < 95) { // danh đề: tranh của từng trang bên trái, chữ chạy bên phải
      const a = smooth(61.8, 63.4, t) * (1 - smooth(92, 93.8, t)); c.save(); c.globalAlpha = a; const q = (t - 62.8) / 3.7; phTuyet(c, now, 40, 0.28);
      for (let i = 0; i < 8; i++) { const u = q - i; if (u < -0.12 || u > 1.12) continue; const al = smooth(-0.1, 0.14, u) * (i === 7 ? 1 : 1 - smooth(0.9, 1.12, u)); c.save(); c.globalAlpha = a * al; c.translate(470, 430); c.rotate(((i % 2) * 2 - 1) * 0.022); mem20(c, 0, 0, 470, '255,190,120', 0.22); c.fillStyle = '#efe2c6'; c.fillRect(-262, -322, 524, 644); phAnh(c, TRANH9[i], -246, -306, 492, 612, 1.02 + 0.06 * clamp(u, 0, 1), 0, 0); inkKin(c, [[-262, -322], [262, -322], [262, 322], [-262, 322]], 3, '#2a1a12', i); c.restore(); }
      let y = 900 - (t - 62.5) * (PHD + 560) / 29; const X = 1130; DANHC.forEach(([s, z, k]) => { const yy = y; y += z * 1.55; if (!s) return; const v = a * smooth(20, 130, yy) * (1 - smooth(770, 880, yy)); if (v > 0.01) text(c, s, X, yy, z, v, 'center', k ? '248,238,224' : '255,170,205', k === 1 ? SERIF : HAND); }); c.restore(); }
    if (t >= 93.2) { // khung hình cuối: hai đứa bên ô cửa
      const a = smooth(93.4, 95.6, t), z = 2.35 - 0.42 * ease(clamp((t - 93.4) / 15, 0, 1)), q = LOP9['tr-het7'], cY = 415; c.save(); c.globalAlpha = a; c.translate(800, 400); c.scale(z, z); c.translate(-1065, -cY);
      if (q && q.xong) { c.restore(); c.save(); c.globalAlpha = a * 0.5; phAnh(c, 'tr-het7', -400, -200, 2400, 1300, 1.15); c.fillStyle = 'rgba(14,8,30,.62)'; c.fillRect(-400, -200, 2400, 1300); c.restore(); c.save(); c.globalAlpha = a; c.translate(800, 400); c.scale(z, z); c.translate(-1065, -cY); lop9(c, 'tr-het7'); mem20(c, 1000, 400, 210, '255,200,120', 0.24 + 0.04 * Math.sin(now * 0.003)); drawEm(c, 976, 522, 0.86, { look: 0.8, lit: 0.6, bieu: 'cuoi' }); anhDen(c, 1092, 522, 0.86, -1, { look: -0.8, bieu: 'cuoi' }); mem20(c, 1040, 505, 120, '255,110,170', 0.24 + 0.03 * Math.sin(now * 0.002)); } c.restore();
      c.save(); c.globalAlpha = a; darkness(c, 0.62, [{ x: 800, y: 480, r: 620, a: 0.95 }], '8,5,20'); c.restore(); phTuyet(c, now, 50, 0.6 * a);
      khDen(c, now, smooth(99, 102, t), [[470, 200], [1130, 210], [440, 350], [1160, 360], [455, 500], [1146, 505], [560, 118], [1040, 118]]); const g = c.createLinearGradient(0, 560, 0, 860); g.addColorStop(0, 'rgba(6,4,16,0)'); g.addColorStop(1, `rgba(6,4,16,${0.86 * a})`); c.fillStyle = g; c.fillRect(-600, 560, 2800, 700); chuRo(c, 'Ngày thứ ' + ngayThu() + ' bên nhau', 800, 724, 54, smooth(97.4, 99.4, t), '255,214,226', SERIF); }
    c.restore();
    // chạm vào đâu cũng có tia sáng
    PM9.hat = PM9.hat.filter((h) => { const u = (now - h.t) / 1100; if (u > 1) return false; h.x += h.vx * dt; h.y += h.vy * dt; h.vy += 130 * dt; mem20(c, h.x, h.y, 20 * (1 - u * 0.6), '255,214,140', 1 - u); lap(c, h.x, h.y, 2.4, 1 - u, '255,246,220'); return true; });
    const hit = t < 46.5 && t >= 10 ? phDap(t, 10 + 4 * Math.floor((t - 10) / 4)) : Math.max(phDap(t, 2), phDap(t, 46)); if (hit > 0.02) { c.fillStyle = `rgba(255,244,220,${0.34 * hit ** 2})`; c.fillRect(-600, -300, 2800, 1600); }
    vignette(c, 0.42); grain(c, 0.3); PM9.r = []; const yb = Math.min(H, keView().bot);
    if (t > 11 && t < 91) { text(c, 'tới đoạn cuối', 1450, yb - 34, 26, 0.42, 'center', '255,226,196'); PM9.r = [{ x: 1340, y: yb - 90, w: 220, h: 90, f: () => phPhat(92.8) }]; }
    if (t > 105) { if (!PM9.xong) { PM9.xong = 1; LUU.set('o', 'cho2338'); nenMo('cuaso', 0.5, 6); } const a = smooth(105, 107, t); text(c, 'xem lại từ tiếng chuông', 560, yb - 40, 30, 0.9 * a, 'center', '255,226,186'); text(c, 'về hai ô cửa', 860, yb - 40, 30, 0.9 * a, 'center', '255,226,186'); text(c, 'về nhà', 1070, yb - 40, 30, 0.9 * a, 'center', '255,226,186'); if (khSo() < 8) text(c, khSo() ? 'còn ' + (8 - khSo()) + ' ánh đèn hồng chưa gặp' : 'đọc lại từ đầu, nhớ để ý ánh đèn hồng', 800, 62, 30, 0.62 * smooth(106.5, 108.5, t), 'center', '255,190,216'); if (a > 0.7) PM9.r = [{ x: 420, y: yb - 90, w: 280, h: 90, f: () => go('chuong9', 1600) }, { x: 770, y: yb - 90, w: 180, h: 90, f: () => go('cho2338', 1600) }, { x: 1000, y: yb - 90, w: 140, h: 90, f: () => location.assign('../../home/') }]; }
  },
  down(p) {
    const r = PM9.r.find((q) => inR(p, q)); if (r) { PM9.r = []; r.f(); return true; }
    const n = performance.now(); for (let i = 0; i < 12; i++) { const a = i * 0.52, v = R(60, 220); PM9.hat.push({ x: p[0], y: p[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, t: n }); } if (PM9.hat.length > 120) PM9.hat.splice(0, 40);
    if (ac && phT() > 61.5 && phT() < 105) fx9(motTrong('lac0', 'lac1', 'lac2'), { to: 0.16, vang: 0.6, lech: lechX(p[0]) }); else if (ac) cel9(ac.currentTime, [77, 81, 84, 89, 93][(PM9.not = ((PM9.not || 0) + 1)) % 5], 0.22, 2, 0.6, lechX(p[0])); return true; // các nốt pha trưởng: lúc nào chạm cũng hợp với nhạc
  },
};
NEN_CANH.phim9 = null;
