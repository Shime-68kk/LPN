'use strict';
// TRANG THỨ CHÍN · BA CẢNH CUỐI
//  vutru9  : ngoài khí quyển không có tiếng nào. Chỉnh hai làn sóng khớp nhau thì nghe được tàu Gemini 6 (ghi âm thật 16/12/1965)
//  traidat9: miền Bắc ban đêm. Giữ tay cho màn đêm sâu thêm, chỉ còn hai đốm Thái Nguyên và Hà Nội; một ngón tay che vừa cả hai
//  tiec9   : khung tranh thứ chín. Tám bạn nhảy vào, vẫn nhạt; tới khi giọt mực vào làm bầu trời thì tranh mới sáng
Object.assign(KE_CHU, {
  'MT-15': 'Bay qua hết bầu không khí thì không còn tiếng nào nữa.',
  'MT-16': 'Ngày 16 tháng 12 năm 1965, phi hành gia trên tàu Gemini 6 báo về mặt đất rằng có một vật thể lạ đang bay từ bắc xuống nam. Rồi họ lấy kèn và chuông ra chơi Jingle Bells. Chuyện này có thật.',
  'MT-17': 'Phía dưới kia là miền Bắc, đang ngủ.',
  'MT-18': 'Đi dưới mặt đất, từ đốm sáng này sang đốm sáng kia là bao nhiêu ngày chờ.',
  'MT-19': 'Từ trên này, một ngón tay che vừa cả hai.',
  'MT-20': 'Lá thư dẫn cả đội quay về đại sảnh. Nến đã thắp đủ, và khung thứ chín được treo lên chính giữa.',
  'MT-21': 'Khung thứ chín không còn ai đứng ngoài.',
  'MT-22': 'Phần giấy trắng còn lại, để dành cho những đêm sau của hai người.',
});

// ===================================================== VŨ TRỤ
const VU = {}; let BGVU = null;
function bakeVu() {
  const [k, c] = layer(W, H); BGVU = k; c.fillStyle = '#03040d'; c.fillRect(0, 0, W, H); seed = 17;
  // dải Ngân Hà: bụi sáng chéo màn, có khe tối ở giữa
  c.save(); c.translate(800, 330); c.rotate(-0.38); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 170; i++) { const x = (rnd() - 0.5) * 2100, y = (rnd() + rnd() + rnd() - 1.5) * 170, r = 40 + rnd() * 110; sang(c, x, y, r, ['90,100,190', '150,110,190', '200,160,150', '90,130,200'][i % 4], 0.05 + rnd() * 0.05); }
  for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(230,232,255,${rnd() * 0.45})`; c.fillRect((rnd() - 0.5) * 2100, (rnd() + rnd() + rnd() - 1.5) * 190, 1.2, 1.2); }
  c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 40; i++) { const x = (rnd() - 0.5) * 1900, y = Math.sin(x * 0.004) * 18, r = 24 + rnd() * 46, gr = c.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(3,4,13,.34)'); gr.addColorStop(1, 'rgba(3,4,13,0)'); c.fillStyle = gr; c.fillRect(x - r, y - r, r * 2, r * 2); }
  c.restore();
  for (let i = 0; i < 420; i++) { const r = rnd() < 0.93 ? 0.5 + rnd() * 0.8 : 1.5 + rnd(); c.globalAlpha = 0.25 + rnd() * 0.7; c.fillStyle = ['#fff', '#cfdcff', '#ffe6c8'][i % 3]; c.beginPath(); c.arc(rnd() * W, rnd() * H, r, 0, 6.283); c.fill(); if (r > 1.9) sang(c, rnd() * W, rnd() * 600, 16, '200,215,255', 0.6); } c.globalAlpha = 1;
  // vành Trái Đất ban đêm: khí quyển xanh mỏng, mép sắp rạng
  const X = 800, Y = 2560, R1 = 1860; for (const [d, rgb, a] of [[120, '60,120,255', 0.1], [64, '90,160,255', 0.2], [26, '160,215,255', 0.5]]) { const gr = c.createRadialGradient(X, Y, R1 - 10, X, Y, R1 + d); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = gr; c.fillRect(0, 560, W, 340); }
  const ge = c.createRadialGradient(X, Y, R1 - 230, X, Y, R1); ge.addColorStop(0, '#050a1c'); ge.addColorStop(0.8, '#0a1a3c'); ge.addColorStop(0.97, '#1c4478'); ge.addColorStop(1, '#6fb0e6'); c.fillStyle = ge; c.beginPath(); c.arc(X, Y, R1, 0, 6.283); c.fill();
  c.save(); c.beginPath(); c.arc(X, Y, R1 - 6, 0, 6.283); c.clip(); for (let i = 0; i < 90; i++) { const x = rnd() * W, y = 725 + rnd() * 175; c.globalAlpha = 0.05 + rnd() * 0.07; c.fillStyle = '#b8d4f4'; c.beginPath(); c.ellipse(x, y, 50 + rnd() * 120, 3 + rnd() * 6, (x - 800) * 0.00045, 0, 6.283); c.fill(); }
  c.globalAlpha = 1; for (let i = 0; i < 12; i++) { const x = rnd() * W, y = 780 + rnd() * 110; for (let q = 0; q < 14; q++) { c.fillStyle = `rgba(255,200,120,${0.2 + rnd() * 0.5})`; c.fillRect(x + (rnd() - 0.5) * 60, y + (rnd() - 0.5) * 14, 1.6, 1.4); } } c.restore();
}
// tàu Gemini 6: mũi trụ, buồng lái hình nón sẫm có gân, khoang sau trắng loe, viền lá vàng
function veGemini(c, x, y, s, now, den) {
  c.save(); c.translate(x, y); c.rotate(-0.1 + Math.sin(now * 0.0004) * 0.035); c.scale(s, s);
  const g = (y1, a, b, d) => { const q = c.createLinearGradient(0, -y1, 0, y1); q.addColorStop(0, a); q.addColorStop(0.45, b); q.addColorStop(1, d); return q; };
  const sau = [[70, -72], [210, -98], [210, 98], [70, 72]]; c.fillStyle = g(98, '#fbfaf4', '#cfd0d8', '#4c5068'); c.fill(poly(sau)); inkKin(c, sau, 3, INK, 1); inkLine(c, [[140, -85], [140, 85]], 2, '#7c8094'); [-50, -16, 18, 52].forEach((v, i) => inkLine(c, [[72, v * 0.8], [208, v]], 1.2, 'rgba(70,74,96,.5)', i));
  c.fillStyle = g(98, '#ffe49a', '#c8923a', '#5a3a14'); c.fillRect(204, -98, 14, 196); inkKin(c, [[204, -98], [218, -98], [218, 98], [204, 98]], 2.4, INK, 4);
  const buong = [[-84, -30], [70, -70], [70, 70], [-84, 30]]; c.fillStyle = g(70, '#5c6278', '#2c3042', '#10121e'); c.fill(poly(buong)); within(c, buong, () => { for (let i = 0; i < 13; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.22)'; c.fillRect(-84 + i * 12, -80, 6, 160); } }); inkKin(c, buong, 3, INK, 2);
  const mui = [[-150, -24], [-84, -29], [-84, 29], [-150, 24]]; c.fillStyle = g(30, '#767c94', '#363b50', '#141624'); c.fill(poly(mui)); inkKin(c, mui, 3, INK, 3); inkLine(c, [[-118, -26], [-118, 26]], 2, '#141624'); c.fillStyle = '#1a1c28'; c.beginPath(); c.ellipse(-150, 0, 6, 24, 0, 0, 6.283); c.fill();
  // hai cửa sổ nửa vầng trăng, đèn vàng bên trong
  [[-6, -30], [-6, 16]].forEach(([wx, wy], i) => { const cs = curve([[wx - 26, wy + 6], [wx - 10, wy - 10], [wx + 26, wy - 13], [wx + 34, wy + 6], [wx + 6, wy + 13]], true, 4); c.fillStyle = '#ffd98e'; c.fill(poly(cs)); inkLine(c, cs, 3, INK, i, false); sang(c, wx + 4, wy, 70, '255,214,140', 0.5 + 0.4 * den); });
  sang(c, -30, -60, 140, '190,215,255', 0.14); c.restore();
}
// nhìn phóng gần qua ô cửa tàu: một người thổi kèn, một người lắc chuông
function veOCua(c, x, y, r, now, a, muc) {
  if (a <= 0.01) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(0.6 + 0.4 * a, 0.6 + 0.4 * a);
  c.fillStyle = '#767c94'; c.beginPath(); c.arc(0, 0, r + 20, 0, 6.283); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); for (let i = 0; i < 12; i++) { const q = i * 0.5236; c.fillStyle = '#c4c8d8'; c.beginPath(); c.arc(Math.cos(q) * (r + 10), Math.sin(q) * (r + 10), 3.6, 0, 6.283); c.fill(); }
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.clip(); const gn = c.createLinearGradient(0, -r, 0, r); gn.addColorStop(0, '#2a2c46'); gn.addColorStop(1, '#5a4650'); c.fillStyle = gn; c.fillRect(-r, -r, r * 2, r * 2);
  seed = 9; for (let i = 0; i < 34; i++) { const bx = -r + rnd() * r * 2, by = -r + rnd() * r * 0.8; c.fillStyle = ['#ffb04a', '#8ad0ff', '#ff7a6a', '#b8f0b0'][i % 4]; c.globalAlpha = a * (0.35 + 0.5 * (Math.sin(now * 0.004 + i * 2) > 0 ? 1 : 0.2)); c.fillRect(bx, by, 5, 4); } c.globalAlpha = a; sang(c, 0, 30, r * 1.3, '255,206,140', 0.45);
  [-1, 1].forEach((d) => { const nhun = Math.sin(now * 0.0126 + d) * 4 * muc, X = d * 56, Y = 18 + nhun; c.save(); c.translate(X, Y); c.rotate(d * 0.05 + Math.sin(now * 0.0063) * 0.06 * muc);
    const ao = curve([[-46, 110], [-44, 54], [-22, 36], [22, 36], [44, 54], [46, 110]], true, 5); paint(c, ao, '#d4d8e2'); inkLine(c, ao, 3.4, INK, 2, false); c.fillStyle = '#9aa0b4'; c.fillRect(-20, 32, 40, 9); inkLine(c, [[-24, 40], [24, 40]], 3, INK);
    const dau = curve(oval(0, 0, 33, 36, 14), true, 4); paint(c, dau, '#f0c8a4'); within(c, dau, () => paint(c, [[d * 6, -40], [d * 44, -40], [d * 44, 44], [d * 14, 44]], '#d8a480')); inkLine(c, dau, 3.6, INK, 3, false);
    const toc = curve([[-33, -8], [-28, -32], [0, -42], [28, -32], [33, -8], [22, -22], [-20, -22]], true, 4); paint(c, toc, d < 0 ? '#5a3c28' : '#3a2a22'); inkLine(c, toc, 2.6, INK, 4, false);
    inkLine(c, curve([[-34, -4], [-30, -36], [0, -46], [30, -36], [34, -4]], false, 6), 4.5, '#e8eaf2'); blob(c, oval(d * 33, 2, 8, 12, 10), '#e8eaf2', 2.6, INK, 5);
    [-11, 11].forEach((e) => inkLine(c, curve([[e - 6, -3], [e, -8], [e + 6, -3]], false, 4), 3, INK, e));
    c.globalAlpha = a * 0.4; [-18, 18].forEach((e) => { c.fillStyle = '#f08a7a'; c.beginPath(); c.ellipse(e, 8, 7, 4, 0, 0, 6.283); c.fill(); }); c.globalAlpha = a;
    if (d < 0) { const hx = Math.sin(now * 0.0126) * 5 * muc; c.fillStyle = '#dfe4f0'; c.fillRect(-17 + hx, 11, 34, 11); c.fillStyle = '#b03a3a'; c.fillRect(-17 + hx, 14, 34, 4); inkKin(c, [[-17 + hx, 11], [17 + hx, 11], [17 + hx, 22], [-17 + hx, 22]], 2.2, INK, 1); [-20, 20].forEach((e) => blob(c, oval(e + hx, 20, 9, 8, 10), '#f0c8a4', 2.6, INK, e)); } // kèn harmonica bé xíu
    else { inkLine(c, curve([[-10, 13], [0, 20], [10, 13]], false, 5), 3, INK); const l = Math.sin(now * 0.0252) * 0.4 * muc; c.save(); c.translate(40, 42); c.rotate(l - 0.2); blob(c, oval(0, 0, 9, 8, 10), '#f0c8a4', 2.6, INK, 1); inkLine(c, [[-20, -8], [22, -14]], 5, '#7a4a2a'); for (let k = 0; k < 4; k++) blob(c, oval(-16 + k * 12, -2 - k * 1.6, 6, 6, 10), '#e8b84a', 2, INK, k); c.restore(); }
    c.restore(); });
  c.fillStyle = 'rgba(255,255,255,.09)'; c.beginPath(); c.moveTo(-r, -r * 0.2); c.lineTo(-r * 0.1, -r); c.lineTo(r * 0.25, -r); c.lineTo(-r, r * 0.35); c.fill(); c.restore();
  c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.stroke(); c.restore();
}
function veSong(c, now) { // hai làn sóng: của tàu (trắng, đứng nhịp) và của mình (vàng, theo ngón tay)
  const khop = VU.khop, x0 = 470, x1 = 1130, y0 = 470, song = (f, bien, rgb, w, ph) => { for (const [lw, a] of [[w * 3.4, 0.14], [w, 0.9]]) { c.strokeStyle = `rgba(${rgb},${a})`; c.lineWidth = lw; c.beginPath(); for (let x = x0; x <= x1; x += 5) { const u = (x - x0) / (x1 - x0), y = y0 + Math.sin(u * f * 6.283 - now * 0.005 + ph) * bien * Math.sin(u * 3.1416); x === x0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } };
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; song(VU.dich, 46, '190,215,255', 3.4, 0); song(VU.f, 46, '255,206,120', 4, 0); if (khop > 0.5) sang(c, 800, y0, 330 * khop, '255,226,170', 0.3 * khop); c.restore();
}
SC.vutru9 = {
  enter() {
    if (!BGVU) bakeVu(); bakeBay9(); Object.assign(VU, { t0: performance.now(), pha: 'im', ho: [], n: 0, tau: 0, dich: 6.2, f: 2.4, khop: 0, giu: 0, nhieu: null, mus: null, an: null, song: null, mo: 0, muc: 0, choT: performance.now(), di: 0, het: 0, chu: 0 });
    J.ho = []; J.noi = null; loadMus('jb/nasa-keo'); loadMus('jb/dua'); keLoad(['MT-15', 'MT-16']); if (typeof A9 !== 'undefined') hushAll(A9, 1);
    (async () => { await waitMs(1600); await keP('MT-15'); noi('…', 'ong', 1800); VU.pha = 'ho'; VU.choT = performance.now(); hints(['chạm để ông già Noel thử hô một tiếng'], 1.5); })();
  },
  leave() { hintsOff(); if (VU.nhieu) { ramp(VU.nhieu.g.gain, 0, 0.6); const n = VU.nhieu; setTimeout(() => { try { n.src.stop(); } catch (e) { /* đã tắt */ } }, 900); VU.nhieu = null; } if (VU.mus) stopMus(VU.mus, 1.5); VU.mus = null; },
  draw(c, now, dt) {
    const T = (now - VU.t0) / 1000; c.drawImage(BGVU, 0, 0);
    seed = 5; for (let i = 0; i < 26; i++) { const x = rnd() * W, y = 120 + rnd() * 560; lap(c, x, y, 1.6 + rnd() * 1.8, 0.35 + 0.35 * Math.sin(now * 0.0016 + i * 2), '220,230,255'); }
    // tàu trôi vào từ bên phải
    const tk = VU.tau ? ease(smooth(VU.tau, VU.tau + 5200, now)) : 0, gx = lerp(1900, 1190, tk), gy = 330 + Math.sin(now * 0.0006) * 12;
    if (tk > 0) veGemini(c, gx, gy, 0.95, now, VU.mo ? 1 : 0);
    // cả đội trôi lơ lửng, không trọng lượng
    const di = VU.di ? smooth(VU.di, VU.di + 4200, now) : 0, ox = lerp(170, 240, smooth(0, 9, T)) + di * di * 1700, oy = 600 - di * 60, at = (u) => { const x = ox + u * 0.5, f = (q) => oy + Math.sin(q * 0.0062 - now * 0.00055) * 26 - (q - ox) * 0.05; return [x, f(x), Math.atan2(f(x + 12) - f(x - 12), 24)]; };
    dai9(c, at, 0.5, 700, 0.35 + di * 0.6, now);
    const kq = veDoiTheo(c, at, 0.5, now, { chay: 0, troi: () => 1, cuoi: J.cuoi && now < J.cuoi, da: Math.sin(now * 0.0008) * 0.5 }); J.ongXY = [clamp(kq.ong[0], 260, 1200), kq.ong[1]];
    // chữ HÔ trôi ra, không kêu, bé dần
    VU.ho = VU.ho.filter((h) => { const u = (now - h.t) / 6000; if (u > 1) return false; const e = 1 - Math.pow(1 - u, 2); c.save(); c.translate(h.x + h.vx * e, h.y + h.vy * e); c.rotate(h.r * u); c.globalAlpha = Math.min(1, u * 14) * (1 - u); text(c, 'HÔ', 0, 0, lerp(54, 26, u), 1, 'center', '255,236,226', SERIF); c.restore(); return true; });
    if (VU.pha === 'ho' && now - VU.choT > 7000) { VU.choT = now; hoIm(); }
    // dò sóng
    if (VU.pha === 'do' || VU.pha === 'bat') {
      const d = Math.abs(VU.f - VU.dich); VU.khop = lerp(VU.khop, clamp(1 - d / 1.6, 0, 1), 1 - Math.exp(-dt * 8)); veSong(c, now);
      if (VU.nhieu) VU.nhieu.g.gain.setTargetAtTime(VU.pha === 'bat' ? 0.0001 : 0.012 + 0.028 * (1 - VU.khop), ac.currentTime, 0.12);
      if (VU.pha === 'do') { if (now - VU.choT > 24000) VU.f = lerp(VU.f, VU.dich, 1 - Math.exp(-dt * 0.9)); VU.giu = d < 0.42 ? VU.giu + dt : Math.max(0, VU.giu - dt * 2); if (VU.giu > 1.1) batSong(); }
    }
    if (VU.mo) { // sóng thật vẽ từ chính bản ghi
      const a = smooth(VU.mo, VU.mo + 900, now) * (VU.het ? 1 - smooth(VU.het, VU.het + 1500, now) : 1); if (VU.an) { VU.an.getByteTimeDomainData(VU.song); let m = 0; for (let i = 0; i < 512; i += 4) m = Math.max(m, Math.abs(VU.song[i] - 128)); VU.muc = lerp(VU.muc, clamp(m / 50, 0, 1), 0.2);
        c.save(); c.globalCompositeOperation = 'lighter'; for (const [w, al] of [[11, 0.13], [3, 0.85]]) { c.strokeStyle = `rgba(255,214,140,${al * a})`; c.lineWidth = w; c.beginPath(); for (let i = 0; i < 170; i++) { const u = i / 169, x = 110 + u * 640, y = 330 + ((VU.song[i * 2] - 128) / 128) * 130 * Math.sin(u * 3.1416); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.restore(); }
      const nhac = (now - VU.mo) / 1000 > 15.2 ? 1 : 0; veOCua(c, 860, 300, 128, now, a, nhac * VU.muc + 0.05);
      if (nhac && !VU.het) for (let k = 0; k < 5; k++) { const u = (now * 0.00022 + k / 5) % 1, x = 760 - u * 460, y = 300 + Math.sin(u * 7 + k * 2) * 50 + u * 170; c.save(); c.globalAlpha = a * Math.min(1, u * 6) * (1 - u); c.translate(x, y); c.rotate(Math.sin(u * 8 + k) * 0.3); c.fillStyle = '#ffe2a0'; c.beginPath(); c.ellipse(0, 0, 8, 6, -0.4, 0, 6.283); c.fill(); c.strokeStyle = '#ffe2a0'; c.lineWidth = 3; c.beginPath(); c.moveTo(7, -2); c.lineTo(7, -30); if (k % 2) c.quadraticCurveTo(18, -24, 16, -12); c.stroke(); c.restore(); }
      const chu = (now - VU.mo) / 1000; if (!VU.het) text(c, chu < 15.2 ? 'tiếng thật của phi hành gia, báo về mặt đất' : chu < 31.6 ? 'kèn và chuông, chơi ngay trong khoang tàu' : 'mặt đất đáp lại', 430, 212, 27, 0.8 * a, 'center', '200,216,250');
    }
    veNoi(c, now); vignette(c, 0.6); grain(c, 0.35);
  },
  down(p) { if (VU.pha === 'ho') hoIm(); if (VU.pha === 'do') { VU.keo = 1; this.move(p, 1); } },
  move(p, b) { if (VU.pha === 'do' && b) { VU.f = lerp(1.6, 9.4, clamp((p[0] - 300) / 1000, 0, 1)); VU.choT = performance.now(); } },
  up() { return true; },
};
function hoIm() {
  const now = performance.now(); if (now - (VU.hoT || 0) < 350) return; VU.hoT = VU.choT = now; VU.n++; J.cuoi = now + 1200;
  for (let i = 0; i < 3; i++) VU.ho.push({ x: J.ongXY[0] + 30 + i * 46, y: J.ongXY[1] - 10, vx: 160 + i * 120, vy: -190 + i * 50, r: (i - 1) * 0.9, t: now + i * 220 });
  if (VU.n === 1) hintsOff();
  if (VU.n === 3) { VU.pha = 'cho'; (async () => { await waitMs(1700); await noiCho('(ông hô hết hơi mà chẳng ra tiếng nào)', 'ong', 2600, 2900); VU.tau = performance.now(); await waitMs(3800); VU.nhieu = loopNoise(0.0001, 'bandpass', 1700, 0.8, 1); VU.pha = 'do'; VU.choT = performance.now(); hints(['kéo ngang ngón tay cho hai làn sóng khớp vào nhau', 'làn vàng là của mình, làn trắng là của con tàu'], 0.6); })(); }
}
async function batSong() {
  if (VU.pha !== 'do') return; VU.pha = 'bat'; VU.f = VU.dich; hintsOff();
  for (let i = 0; i < 40 && (!MUS['jb/nasa-keo'] || MUS['jb/nasa-keo'] === 'dang'); i++) await waitMs(150);
  if (V.cur !== 'vutru9') return; VU.mus = playMus('jb/nasa-keo', 0.85, 0.5); VU.mo = performance.now(); VU.pha = 'nghe';
  if (VU.mus) { VU.an = ac.createAnalyser(); VU.an.fftSize = 1024; VU.song = new Uint8Array(1024); VU.mus.g.connect(VU.an); }
  if (VU.nhieu) ramp(VU.nhieu.g.gain, 0.0001, 0.8);
  await waitMs(15300); J.cuoi = performance.now() + 15500; await waitMs(24500); if (V.cur !== 'vutru9') return; VU.het = performance.now(); await waitMs(1300);
  await keP('MT-16'); await waitMs(300); await noiCho('Suỵt. “Vật thể lạ” ấy à…', 'ong', 2400, 2700); J.cuoi = performance.now() + 5000; await noiCho('…chắc là tụi mình đấy.', 'ong', 2400, 2400);
  VU.di = performance.now(); LUU.set('j8', Date.now()); await waitMs(2600); go('traidat9', 2000);
}

// ===================================================== TRÁI ĐẤT
const TD = {}; let BGT = null;
const kv = (lon, lat) => [780 + (lon - 105.845) * 250, 440 - (lat - 21.31) * 268]; // kinh vĩ độ → màn hình
const TN9 = kv(105.84, 21.59), HN9 = kv(105.85, 21.03), GIUA9 = [(TN9[0] + HN9[0]) / 2, (TN9[1] + HN9[1]) / 2];
const BIEN9 = [[109.4, 21.75], [108.6, 21.85], [108.3, 21.55], [107.97, 21.5], [107.6, 21.32], [107.35, 21.05], [107.08, 20.93], [106.82, 20.8], [106.75, 20.62], [106.6, 20.5], [106.58, 20.28], [106.3, 20.08], [106.05, 19.95], [105.93, 19.75], [105.8, 19.4], [105.72, 19.0], [109.9, 19.0], [109.9, 21.75]];
const TP9 = [[106.68, 20.86, 1], [107.08, 20.96, 0.65], [106.17, 20.42, 0.6], [105.6, 21.31, 0.5], [105.4, 21.32, 0.45], [106.07, 21.18, 0.7], [106.2, 21.28, 0.45], [105.97, 20.25, 0.4], [105.78, 19.81, 0.6], [106.32, 20.94, 0.55], [106.76, 21.85, 0.35], [103.97, 22.49, 0.35], [103.9, 21.33, 0.3], [104.87, 21.71, 0.3], [105.34, 20.82, 0.35], [106.34, 20.45, 0.45], [106.05, 20.65, 0.4], [105.21, 21.82, 0.28], [106.26, 22.66, 0.3], [105.83, 22.15, 0.22], [107.97, 21.53, 0.3], [107.3, 21.02, 0.4], [104.98, 22.82, 0.22], [108.32, 22.82, 0.9], [108.62, 21.95, 0.4]];
const DUONG9 = [[-1, 0], [-1, 5], [0, 9], [0, 1], [5, 6], [5, 9], [-1, 16], [16, 2], [2, 7], [7, 8], [-1, 14], [-1, 3], [3, 4], [4, 13], [13, 11], [6, 10], [2, 15], [15, 0], [-2, 19], [-2, 3], [1, 21], [21, 20], [14, 12], [-1, -2]];
function bakeTrai() {
  const [k, c] = layer(W, H), [k2, d] = layer(W, H); BGT = { dat: k, den: k2 }; seed = 23;
  const g0 = c.createLinearGradient(0, 0, W, H); g0.addColorStop(0, '#111b38'); g0.addColorStop(1, '#0c1530'); c.fillStyle = g0; c.fillRect(0, 0, W, H);
  // núi phía bắc và tây: các nếp chạy tây bắc – đông nam, bắt ánh trăng một bên
  for (let i = 0; i < 520; i++) { const lon = 102.5 + rnd() * 7, lat = 19.3 + rnd() * 3.9, dong = lon > 105.2 && lat < 21.25 - (lon - 105.2) * 0.12; if (dong && rnd() > 0.05) continue; const [x, y] = kv(lon, lat), l = 14 + rnd() * 46, a = 0.62 + (lon > 106 ? 0.9 : 0) + (rnd() - 0.5) * 0.5, p = [[x - Math.cos(a) * l, y - Math.sin(a) * l], [x + (rnd() - 0.5) * 9, y], [x + Math.cos(a) * l, y + Math.sin(a) * l]]; inkLine(c, curve(p, false, 4), 5 + rnd() * 6, `rgba(4,8,22,${0.18 + rnd() * 0.2})`, i); inkLine(c, curve(p.map(([q, w]) => [q + 3, w - 4]), false, 4), 2.2, `rgba(130,156,214,${0.05 + rnd() * 0.12})`, i); }
  const bien = curve(BIEN9.map(([a, b]) => kv(a, b)), true, 6), gb = c.createLinearGradient(1000, 300, 1500, 900); gb.addColorStop(0, '#0a1734'); gb.addColorStop(1, '#050b1e'); c.fillStyle = gb; c.fill(poly(bien));
  within(c, bien, () => { for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(150,185,240,${0.02 + rnd() * 0.05})`; c.beginPath(); c.ellipse(900 + rnd() * 700, 380 + rnd() * 520, 20 + rnd() * 60, 1.2 + rnd() * 1.4, -0.2, 0, 6.283); c.fill(); } sang(c, 1330, 640, 330, '150,180,240', 0.2, 0.6); }); inkMo(c, bien.slice(0, Math.floor(bien.length * 0.86)), 2, 'rgba(120,160,220,.3)', 3);
  for (let i = 0; i < 60; i++) { const [x, y] = kv(107 + rnd() * 0.75, 20.72 + rnd() * 0.35); c.fillStyle = '#121d3c'; c.beginPath(); c.arc(x, y, 1.5 + rnd() * 3, 0, 6.283); c.fill(); } // vịnh nhiều đảo
  // sông Hồng: sợi bạc mỏng
  const song = curve([[103.97, 22.49], [104.4, 22.1], [104.87, 21.71], [105.25, 21.42], [105.42, 21.29], [105.6, 21.16], [105.87, 21.05], [105.95, 20.85], [106.05, 20.64], [106.2, 20.45], [106.42, 20.32], [106.58, 20.27]].map(([a, b]) => kv(a, b)), false, 8); inkMo(c, song, 5, 'rgba(90,130,200,.25)', 2); inkMo(c, song, 2, 'rgba(180,205,250,.45)', 2);
  // đèn: mỗi nơi là cụm hạt vàng cam lẫn trắng, nối nhau bằng những chuỗi hạt dọc đường
  d.globalCompositeOperation = 'lighter'; const hat = (x, y, a, r = 1.2) => { const m = rnd(); d.fillStyle = `rgba(${m > 0.78 ? '225,235,255' : m > 0.3 ? '255,188,104' : '255,150,70'},${a})`; d.beginPath(); d.arc(x, y, r, 0, 6.283); d.fill(); };
  const diem = (i) => (i === -1 ? HN9 : i === -2 ? TN9 : kv(TP9[i][0], TP9[i][1]));
  DUONG9.forEach(([a, b], q) => { const A = diem(a), B = diem(b), L = dist(A, B), cx = (A[0] + B[0]) / 2 + (rnd() - 0.5) * L * 0.18, cy = (A[1] + B[1]) / 2 + (rnd() - 0.5) * L * 0.18; for (let i = 0; i < L / 3.4; i++) { const u = rnd(), x = (1 - u) * (1 - u) * A[0] + 2 * u * (1 - u) * cx + u * u * B[0], y = (1 - u) * (1 - u) * A[1] + 2 * u * (1 - u) * cy + u * u * B[1]; hat(x + (rnd() - 0.5) * 5, y + (rnd() - 0.5) * 5, 0.2 + rnd() * 0.4, 0.8 + rnd() * 0.5); } });
  TP9.forEach(([lon, lat, m]) => { const [x, y] = kv(lon, lat); sang(d, x, y, 34 + 40 * m, '255,170,90', 0.5 * m + 0.12); for (let i = 0; i < 50 + 240 * m; i++) { const a = rnd() * 6.283, r = Math.pow(rnd(), 1.8) * (14 + 30 * m); hat(x + Math.cos(a) * r * 1.15, y + Math.sin(a) * r, 0.35 + rnd() * 0.6, 0.7 + rnd() * 0.9); } });
  for (let i = 0; i < 620; i++) { const [x, y] = kv(105.5 + rnd() * 1.1, 20.15 + rnd() * 1.1 * (0.5 + rnd() * 0.5)); hat(x, y, 0.12 + rnd() * 0.3, 0.8); }
  for (let i = 0; i < 26; i++) { const [x, y] = kv(107 + rnd() * 2.2, 19.4 + rnd() * 1.3); d.fillStyle = 'rgba(190,255,220,.7)'; d.beginPath(); d.arc(x, y, 1.1, 0, 6.283); d.fill(); sang(d, x, y, 9, '150,255,210', 0.4); } // thuyền câu mực
}
function veDom9(c, p, rgb, now, k, i) { // một thành phố thân thuộc: lõi sáng và đám hạt
  c.save(); c.globalCompositeOperation = 'lighter'; seed = 41 + i * 9; const m = 0.9 + 0.1 * Math.sin(now * 0.0021 + i * 2); for (let q = 0; q < 130; q++) { const a = rnd() * 6.283, r = Math.pow(rnd(), 1.7) * (20 + i * 10); c.fillStyle = `rgba(${rnd() > 0.5 ? '255,232,190' : rgb},${(0.35 + rnd() * 0.6)})`; c.fillRect(p[0] + Math.cos(a) * r * 1.1, p[1] + Math.sin(a) * r, 1.7, 1.7); } c.restore();
  sang(c, p[0], p[1], (46 + 60 * k) * m, rgb, 0.45 + 0.4 * k); sang(c, p[0], p[1], 16 + 14 * k, '255,248,226', 0.6 + 0.3 * k);
}
SC.traidat9 = {
  enter() {
    if (!BGT) bakeTrai(); bakeBay9(); Object.assign(TD, { t0: performance.now(), pha: 'mo', dem: 0, giu: 0, tay: null, hoa: 0, hoaT: 0, bay: 0, am: null, choT: performance.now(), chu: 0, xong: 0 }); J.ho = []; J.noi = null; keLoad(['MT-17', 'MT-18', 'MT-19']);
    (async () => { await waitMs(2800); await keP('MT-17'); await noiCho('Nhiều đèn quá, biết đốm nào là của hai đứa? Nhờ cậu nhé, bầu trời.', 'ong', 3800, 3200, [330, 640]); TD.pha = 'dem'; TD.choT = performance.now(); hints(['giữ ngón tay trên màn hình, cho màn đêm sâu thêm'], 1); })();
  },
  leave() { hintsOff(); giuTat(TD.am); TD.am = null; },
  draw(c, now, dt) {
    const T = now - TD.t0, z = 1.06 - 0.06 * smooth(0, 9000, T); c.save(); c.translate(GIUA9[0] * (1 - z), GIUA9[1] * (1 - z)); c.scale(z, z);
    c.drawImage(BGT.dat, 0, 0); if (TD.dem > 0) { c.fillStyle = `rgba(3,5,18,${0.6 * TD.dem})`; c.fillRect(-60, -60, W + 120, H + 120); }
    const ve = TD.hoaT ? smooth(TD.hoaT + 900, TD.hoaT + 4200, now) : 0; // đèn quanh vùng sáng lại, lan ra từ hai đốm
    c.globalAlpha = 1 - 0.93 * TD.dem; c.drawImage(BGT.den, 0, 0); c.globalAlpha = 1;
    if (ve > 0.01) { c.save(); c.beginPath(); c.arc(...GIUA9, ve * 1500, 0, 6.283); c.clip(); c.globalAlpha = 0.75; c.drawImage(BGT.den, 0, 0); c.restore(); c.strokeStyle = `rgba(255,220,160,${0.35 * (1 - ve)})`; c.lineWidth = 3; c.beginPath(); c.arc(...GIUA9, ve * 1500, 0, 6.283); c.stroke(); }
    const noi2 = TD.hoa; // 0..1: hai đốm toả vào nhau
    veDom9(c, TN9, '196,160,255', now, TD.dem * 0.6 + noi2 * 0.5, 0); veDom9(c, HN9, '255,150,185', now, TD.dem * 0.6 + noi2 * 0.5, 1);
    if (noi2 > 0.01) { c.save(); c.globalCompositeOperation = 'lighter'; const m = 1 + 0.05 * Math.sin(now * 0.004); sang(c, GIUA9[0], GIUA9[1], (90 + 190 * noi2) * m, '255,205,150', 0.75 * noi2, 1.25); for (let j = 0; j < 3; j++) { c.strokeStyle = `rgba(${['255,240,210', '255,170,205', '205,170,255'][j]},${0.7 * noi2})`; c.lineWidth = 3 - j * 0.7; c.beginPath(); for (let i = 0; i <= 24; i++) { const u = i / 24, y = lerp(TN9[1], HN9[1], u), x = lerp(TN9[0], HN9[0], u) + Math.sin(u * 3.1416) * Math.sin(u * 7 - now * 0.003 + j * 2.1) * 15; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.restore(); }
    const ten = TD.dem > 0.5 ? smooth(0.5, 1, TD.dem) : 0; if (ten > 0) { text(c, 'Thái Nguyên', TN9[0] + 62, TN9[1] - 10, 34, ten * 0.95, 'left', '222,202,255'); text(c, 'Hà Nội', HN9[0] - 46, HN9[1] + 48, 34, ten * 0.95, 'right', '255,196,216'); }
    c.restore();
    // mây trôi, mở dần ra hai bên
    const mo = smooth(300, 4200, T); for (let i = 0; i < 9; i++) { const b = i % 2 ? 1 : -1, x = 800 + b * (120 + i * 70 + mo * 900) + Math.sin(now * 0.0001 + i) * 30, y = 140 + ((i * 197) % 620); mem9(c, 'may' + (i % 3), x, y, 1150, 520, 0.9 * (1 - mo * 0.55)); }
    // giữ cho đêm sâu xuống
    if (TD.pha === 'dem') { if (!TD.giu && now - TD.choT > 15000) TD.tu = 1; TD.dem = clamp(TD.dem + (TD.giu || TD.tu ? dt / 2.6 : -dt / 7), 0, 1); if (TD.dem >= 1) demXuong(); }
    if (TD.pha === 'cham') { const p = 0.5 + 0.5 * Math.sin(now * 0.005); if (!TD.giu) { c.save(); c.setLineDash([9, 11]); c.lineDashOffset = -now * 0.02; c.strokeStyle = `rgba(255,232,190,${0.35 + 0.35 * p})`; c.lineWidth = 3; c.beginPath(); c.ellipse(...GIUA9, 74 + p * 5, 124 + p * 5, 0, 0, 6.283); c.stroke(); c.restore(); if (now - TD.choT > 22000) TD.tu2 = 1; } TD.hoa = clamp(TD.hoa + (TD.giu || TD.tu2 ? dt / 2.4 : -dt / 3), 0, 1); if (TD.hoa >= 1) hoaMot(); }
    if (TD.bay) { const u = clamp((now - TD.bay) / 5200, 0, 1), D = TD.duong, s = 0.17, a0 = lerp(-60, D.dai - 60, ease(u)), at = D.at(a0, s); dai9(c, at, s, 2600, 1, now); veDoiTheo(c, at, s, now, { chay: 1, troi: () => 1, cuoi: true }); }
    veNoi(c, now); vignette(c, 0.6); grain(c, 0.35);
  },
  down(p) { const now = performance.now(); if (TD.pha === 'dem') { TD.giu = 1; TD.choT = now; if (!TD.am) TD.am = giuAm(); } else if (TD.pha === 'cham' && Math.abs(p[0] - GIUA9[0]) < 130 && Math.abs(p[1] - GIUA9[1]) < 160) { TD.giu = 1; TD.choT = now; if (!TD.am) TD.am = giuAm(); } },
  move() {},
  up() { TD.giu = 0; TD.choT = performance.now(); giuTat(TD.am); TD.am = null; return true; },
};
async function demXuong() {
  TD.pha = 'ke'; hintsOff(); giuTat(TD.am); TD.am = null; if (ac) { const t = ac.currentTime; glass(t, 77, 0.05, 3, 0.9); glass(t + 0.5, 81, 0.045, 3, 0.9); }
  await waitMs(1400); await keP('MT-18'); await waitMs(500); TD.pha = 'cham'; TD.giu = 0; TD.choT = performance.now(); hints(['đặt một ngón tay lên cả hai đốm sáng, giữ yên'], 0.8);
}
async function hoaMot() {
  TD.pha = 'xong'; TD.hoaT = performance.now(); hintsOff(); giuTat(TD.am); TD.am = null; const cao = typeof don9 === 'function' && don9('cham9f', 1.0, musBus()); if (ac && !cao) { const t = ac.currentTime; [65, 69, 72, 77, 81, 84].forEach((m, i) => glass(t + i * 0.13, m, 0.05, 3.4, 0.9)); }
  await waitMs(cao ? 5200 : 1300); await keP('MT-19'); await waitMs(500);
  TD.duong = duong9([[TN9[0] - 520, TN9[1] - 190], [TN9[0] - 160, TN9[1] - 110], [TN9[0] + 70, TN9[1] - 20], [TN9[0] + 130, GIUA9[1]], [HN9[0] + 90, HN9[1] + 10], [HN9[0] + 220, HN9[1] + 110], [HN9[0] + 560, HN9[1] + 60], [HN9[0] + 1100, HN9[1] - 240]]); TD.bay = performance.now(); lucLac(0.7);
  await waitMs(4300); LUU.set('j9', Date.now()); go('tiec9', 2200);
}

// ===================================================== BỮA TIỆC
const TC = {}; const KG = { x: 800, y: 330, w: 536, h: 306 };
// chỗ đứng trên sàn (x) → chỗ trong tranh (tx, ty tính từ tâm tranh)
const KHACH9 = [
  { id: 'lac', x: 330, s: 0.95, tx: -168, ty: 92, ts: 0.44, r: 95, chu: 'cộp cộp!' }, { id: 'cuu', x: 520, s: 1.05, tx: 128, ty: 112, ts: 0.5, r: 48, chu: 'be-e!' },
  { id: 'cho', x: 632, s: 1.05, tx: 78, ty: 124, ts: 0.5, r: 48, chu: 'gâu!' }, { id: 'chuot', x: 722, s: 1.3, tx: -52, ty: 128, ts: 0.6, r: 42, chu: 'chít chít!' },
  { id: 'em', x: 806, s: 0.95, tx: -10, ty: 112, ts: 0.56, r: 44, chu: 'la la!' }, { id: 'anh', x: 900, s: 0.98, tx: 36, ty: 112, ts: 0.56, r: 48, chu: 'là lá la!' },
  { id: 'ong', x: 1050, s: 0.84, tx: -108, ty: 118, ts: 0.44, r: 85, chu: 'HÔ!' }, { id: 'xe', x: 1270, s: 0.62, tx: 200, ty: 108, ts: 0.34, r: 110, chu: 'leng keng!' }];
function veKhach(c, k, x, y, s, now, nhay, vui) { // một vị khách, đứng nhún theo nhịp
  const ph = now / 1000, sq = 1 - nhay * 0.06;
  if (k === 'lac') [0, 1, 2].forEach((i) => dan9(c, 'lac' + i, 0.02 + (vui ? ph * 0.5 + i * 0.2 : 0), x + (i - 1) * 92 * s, y - Math.abs(Math.sin(nhay * 3.1416 + i)) * 7 * s, 0, s * 0.92));
  else if (k === 'cuu' || k === 'cho') dan9(c, k, vui ? ph * 1.4 : 0.02, x, y - nhay * 10 * s, Math.sin(ph * 6.28) * 0.04, s, 1, sq);
  else if (k === 'chuot') dan9(c, 'chuot', ph, x, y - nhay * 12 * s, 0, s, 1, sq);
  else if (k === 'em') cu(c, x, y, { nhay: nhay * 13 * s, cao: 62 }, (q) => drawEm(q, 0, 0, 0.7 * s, { look: 0.4, bieu: 'cuoi' }));
  else if (k === 'anh') { cu(c, x, y, { nhay: nhay * 11 * s, cao: 72 }, (q) => anhDen(q, 0, 0, 0.68 * s, 1, { look: -0.3 })); }
  else if (k === 'ong') cu(c, x, y, { nhay: nhay * 6 * s, cao: 170 }, (q) => drawOng(q, 0, 0, s, { look: -0.3, cuoi: vui, vay: vui }));
  else { sang(c, x + 150 * s, y - 46 * s, 90 * s, '255,236,170', 0.5); dan9(c, 'xe', 0, x, y, 0, s); dan9(c, 'thong', 0, x - 118 * s, y - 66 * s, 0, s); starAt(c, x + 150 * s, y - 46 * s, 8 * s, 1); }
}
function veTranh9(c, iw, ih, now) { // nội dung khung thứ chín; TC.troi 0..1: đêm đã vào tranh
  const d = TC.troi, vao = TC.khach.filter((k) => k.trong).length / 8, day = 96;
  if (d < 1) { c.globalAlpha = 0.55 * vao * (1 - d); const g = c.createLinearGradient(0, -ih / 2, 0, ih / 2); g.addColorStop(0, '#e6dcc6'); g.addColorStop(1, '#cfc9c6'); c.fillStyle = g; c.fillRect(-iw / 2, -ih / 2, iw, ih); c.globalAlpha = 1; for (let i = 0; i < 8; i++) { if (!TC.khach[i].trong) continue; const [x, y] = [(SAO8[i][0] - 800) * 0.75, (SAO8[i][1] - 230) * 0.62 - 50]; c.globalAlpha = 0.5; starAt(c, x, y, 5, 0.35, '255,250,232'); c.globalAlpha = 1; } } // sao đã có, nhưng trên nền giấy trắng thì chẳng ai thấy
  if (d > 0) { c.save(); c.beginPath(); c.arc(230, -60, ease(d) * 760, 0, 6.283); c.clip(); const g = c.createLinearGradient(0, -ih / 2, 0, ih / 2); g.addColorStop(0, '#0a0f34'); g.addColorStop(0.7, '#2a2f66'); g.addColorStop(1, '#4a4478'); c.fillStyle = g; c.fillRect(-iw / 2, -ih / 2, iw, ih); seed = 3; for (let i = 0; i < 110; i++) { c.fillStyle = `rgba(240,240,255,${(0.3 + rnd() * 0.7) * (0.6 + 0.4 * Math.sin(now * 0.002 + i))})`; c.beginPath(); c.arc((rnd() - 0.5) * iw, -ih / 2 + rnd() * 210, 0.6 + rnd() * 0.9, 0, 6.283); c.fill(); }
    const P = SAO8.map(([x, y]) => [(x - 800) * 0.75, (y - 230) * 0.62 - 50]), n = TC.troiT ? now - TC.troiT : 0; NOI8.forEach(([a, b], i) => { const u = smooth(1500 + i * 160, 2300 + i * 160, n); if (u > 0) { c.strokeStyle = 'rgba(255,226,160,.55)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(...P[a]); c.lineTo(lerp(P[a][0], P[b][0], u), lerp(P[a][1], P[b][1], u)); c.stroke(); } }); P.forEach(([x, y], i) => { const u = smooth(900 + i * 130, 1500 + i * 130, n); if (u > 0) { sang(c, x, y, 34 * u, '255,226,160', 0.7); starAt(c, x, y, 5.5 * u, u); } });
    // đôi mắt cười của bầu trời
    const m = smooth(3000, 4200, n); if (m > 0) [-1, 1].forEach((e) => { c.strokeStyle = `rgba(190,255,215,${0.8 * m})`; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(208 + e * 15, -92, 8, 3.5, 5.9); c.stroke(); });
    c.restore(); }
  // đồi tuyết
  if (vao > 0) { c.globalAlpha = Math.min(1, vao * 3); const t = curve([[-iw / 2 - 10, day - 22], [-150, day - 38], [30, day - 22], [190, day - 34], [iw / 2 + 10, day - 18], [iw / 2 + 10, ih], [-iw / 2 - 10, ih]], true, 6), g = c.createLinearGradient(0, day - 30, 0, ih / 2); g.addColorStop(0, d > 0.4 ? '#dfe6fa' : '#f6f1e6'); g.addColorStop(1, d > 0.4 ? '#98a4d0' : '#d8d2cc'); c.fillStyle = g; c.fill(poly(t)); c.globalAlpha = 1; if (d > 0.3) { sang(c, 40, 90, 190, '255,200,150', 0.45 * d, 0.6); } }
  const nhip = (i) => nhipTiec(now, i); [0, 7, 6, 5, 4, 1, 2, 3].forEach((i) => { const k = TC.khach[i]; if (k.trong) veKhach(c, k.id, k.tx, k.ty, k.ts, now, nhip(i), true); });
  if (d > 0.3) for (let i = 0; i < 46; i++) { const x = ((i * 83 + now * 0.006 * (1 + i % 3)) % iw) - iw / 2, y = ((i * 57 + now * 0.017 * (1 + (i % 4) * 0.3)) % ih) - ih / 2; c.fillStyle = `rgba(245,248,255,${0.5 * d})`; c.beginPath(); c.arc(x, y, 1 + (i % 3) * 0.6, 0, 6.283); c.fill(); }
}
const nhipTiec = (now, i) => { if (!TC.mus) return TC.troiT ? 0.5 + 0.5 * Math.sin(now * 0.0034 + i * 1.3) : 0; const b = (ac.currentTime - TC.m0 - 0.453) / 0.50003, u = ((b + (i % 2) * 0.5) % 1 + 1) % 1; return Math.sin(u * 3.1416); };
// mỗi bạn vào tranh thì góp một lớp tiếng, đúng giọng Fa trưởng và đúng phách của bài
function lopTieng(b) {
  const t = TC.m0 + 0.453 + b * 0.50003, co = (id) => TC.khach.some((k) => k.id === id && k.trong), q = b % 8; if (t < ac.currentTime) return; const G = TC.troi > 0.5 ? 1 : 0.8;
  if (co('lac') && q % 2 === 0) { burst(t, 0.06, 'bandpass', 900, 5, 0.05 * G); burst(t + 0.25, 0.05, 'bandpass', 1300, 5, 0.035 * G); } // móng gõ
  if (co('cuu') && q % 4 === 2) glass(t, 77, 0.028 * G, 1.1, 0.5);
  if (co('cho') && q % 4 === 3) burst(t, 0.09, 'lowpass', 260, 1, 0.1 * G);
  if (co('chuot') && q % 2 === 1) { glass(t, 89, 0.014 * G, 0.5, 0.4); glass(t + 0.125, 93, 0.012 * G, 0.5, 0.4); }
  if (co('em') && q === 0) [72, 77, 81].forEach((m, i) => glass(t + i * 0.125, m, 0.026 * G, 1.6, 0.7));
  if (co('anh') && q === 4) [69, 72, 77].forEach((m, i) => glass(t + i * 0.125, m, 0.026 * G, 1.6, 0.7));
  if (co('xe') && q % 2 === 0) { burst(t, 0.05, 'highpass', 6500, 1, 0.022 * G); burst(t + 0.25, 0.04, 'highpass', 7500, 1, 0.014 * G); }
  if (TC.troi > 0.5 && q === 0) glass(t, 53, 0.05, 3.6, 0.9);
}
SC.tiec9 = {
  enter() {
    if (!BGL) bakeLau(); bakeBay9(); Object.assign(TC, { t0: performance.now(), pha: 'vao', khach: KHACH9.map((k) => ({ ...k, bay: 0, trong: 0 })), chu: [], mus: null, m0: 0, phach: 0, troi: 0, troiT: 0, giot: 0, keo: null, giotVao: 0, zoom: 0, bang: 0, choT: performance.now(), cuoi: 0, r: [], hat: [] });
    LD.tranh = KHUNG8.map((q, i) => ({ ...q, i, tinh: 1, bong: 0 })); LD.pha = 'tiec'; J.ho = []; J.noi = null; loadMus('jb/dua'); if (typeof amNap === 'function') { amNap('hoi19'); setTimeout(() => V.cur === 'tiec9' && amNap('phim'), 6500); } hoLoad(); keLoad(['MT-20', 'MT-21', 'MT-22']);
    (async () => { await waitMs(700); await keP('MT-20'); for (let i = 0; i < 14 && (!MUS['jb/dua'] || MUS['jb/dua'] === 'dang'); i++) await waitMs(150); if (V.cur !== 'tiec9') return; nhacTiec(0); lucLac(1); noi('Vào tranh thôi! Từng bạn một!', 'ong', 2400); TC.pha = 'moi'; TC.choT = performance.now(); hints(['chạm vào từng bạn đang đứng trên sàn'], 1.5); })();
  },
  leave() { hintsOff(); if (TC.mus) stopMus(TC.mus, 2.5); TC.mus = null; },
  draw(c, now, dt) {
    const zk = TC.zoom ? ease(smooth(TC.zoom, TC.zoom + 5200, now)) : 0, z = lerp(1, 2.66, zk), px = KG.x, py = lerp(430, KG.y + 5, zk);
    c.save(); c.translate(800, 430); c.scale(z, z); c.translate(-lerp(800, px, zk), -py);
    c.drawImage(BGL, 0, 0); // cùng đại sảnh, giờ rực nến
    LD.tranh.forEach((T) => veKhung8(c, T, now));
    for (let i = 0; i < 20; i++) nenBay(c, 60 + i * 78 + Math.sin(i * 5) * 20, 172 + (i * 53) % 62 + (Math.abs(i - 9.5) < 4.5 ? -36 : 0), 0.55 + (i % 3) * 0.12, now, i, 0.95);
    // dây lá thông và đèn quả vắt ngang tường
    for (let d = 0; d < 4; d++) { const x0 = 30 + d * 385, p = []; for (let i = 0; i <= 12; i++) { const u = i / 12; p.push([x0 + u * 385, 146 + Math.sin(u * 3.1416) * 34]); } c.strokeStyle = '#17382c'; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); c.stroke(); c.strokeStyle = '#2f6a4c'; c.lineWidth = 2.4; p.forEach(([x, y], i) => { for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x + k * 6, y); c.lineTo(x + k * 6 + 7 * (k % 2 ? 1 : -1), y + (k % 2 ? 11 : -10)); c.stroke(); } }); p.forEach(([x, y], i) => { if (i % 2) { const s = 0.55 + 0.45 * Math.sin(now * 0.0126 / 2 + i + d), rgb = ['255,120,120', '255,214,130', '140,210,255'][(i + d) % 3]; c.fillStyle = `rgb(${rgb})`; c.beginPath(); c.arc(x, y + 9, 4.6, 0, 6.283); c.fill(); sang(c, x, y + 9, 26, rgb, 0.6 * s); } }); }
    const dem8 = TC.khach.filter((k) => k.trong).length; sang(c, KG.x, KG.y, 470, '255,214,150', 0.16 + 0.02 * dem8 + 0.18 * TC.troi);
    veKhung9(c, KG.x, KG.y, 1, now, { trong: (q, iw, ih) => veTranh9(q, iw, ih, now) });
    if (TC.bang) { const a = smooth(TC.bang, TC.bang + 900, now); c.save(); c.globalAlpha = a; const b = [[KG.x - 118, KG.y + 176], [KG.x + 118, KG.y + 176], [KG.x + 112, KG.y + 214], [KG.x - 112, KG.y + 214]]; paint(c, b, '#d8ac52'); inkKin(c, b, 2.4, '#2a1a0c', 2); text(c, 'Trang thứ chín', KG.x, KG.y + 203, 26, 1, 'center', '58,32,14', SERIF); c.restore(); }
    // khách đứng trên sàn; chạm thì nhún rồi nhảy vào tranh
    TC.khach.forEach((k, i) => { if (k.trong) return; if (!k.bay) { const n = nhipTiec(now, i); c.fillStyle = 'rgba(8,6,18,.4)'; c.beginPath(); c.ellipse(k.x, SAN_L + 14, k.r * 0.9, 9, 0, 0, 6.283); c.fill(); veKhach(c, k.id, k.x, SAN_L + 12, k.s, now, n, false); return; }
      const t = (now - k.bay) / 1000, da = clamp(t / 0.22, 0, 1), u = clamp((t - 0.22) / 0.85, 0, 1), e = u * u * (3 - 2 * u), x = lerp(k.x, KG.x + k.tx, e), y = lerp(SAN_L + 12, KG.y + k.ty, e) - Math.sin(u * 3.1416) * 170, s = lerp(k.s, k.ts, e); if (Math.random() < 0.7 && u > 0) TC.hat.push({ x: x + R(-20, 20), y: y - 30 * s, vx: R(-40, 40), vy: R(-20, 50), t: now });
      c.save(); c.translate(x, y); c.rotate(Math.sin(u * 3.1416) * 0.35 * (k.x < 800 ? 1 : -1)); c.scale(1 + 0.12 * Math.sin(da * 3.1416) * (u ? 0 : 1), 1 - 0.16 * Math.sin(da * 3.1416) * (u ? 0 : 1)); veKhach(c, k.id, 0, 0, s, now, 0, true); c.restore();
      if (u >= 1) { k.trong = now; for (let q = 0; q < 16; q++) { const a = q * 0.39, v = R(60, 200); TC.hat.push({ x, y: y - 20, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: now }); } const n = TC.khach.filter((q) => q.trong).length; if (ac) glass(ac.currentTime, [65, 67, 69, 72, 74, 77, 79, 81][n - 1], 0.055, 2.2, 0.8); if (n === 8) duTam(); } });
    // giọt mực đứng ở mép phải, ngoài vùng sáng
    if (TC.giot && !TC.troiT) { const k = smooth(TC.giot, TC.giot + 1600, now), G = [1392, SAN_L + 8]; let x = G[0], y = G[1], s = 0.95; if (TC.keo) { x = TC.keo[0]; y = TC.keo[1] + 40; } if (TC.giotVao) { const u = smooth(TC.giotVao, TC.giotVao + 900, now); x = lerp(TC.vx, KG.x + 200, u); y = lerp(TC.vy, KG.y - 20, u) - Math.sin(u * 3.1416) * 120; s = lerp(0.95, 0.5, u); if (u >= 1) demVao(now); } sang(c, x, y - 34, 120, '170,190,255', 0.34 * k); c.save(); c.globalAlpha = k; veGiot(c, x, y, s, now, { run: TC.keo || TC.giotVao ? 0 : 0.45, gan: 0.25, yen: TC.giotVao || TC.keo ? 1 : 0, nhin: -1 }); c.restore();
      if (TC.pha === 'keo' && !TC.keo && !TC.giotVao) { const u = (now * 0.0006) % 1; for (let i = 0; i < 7; i++) { const w = clamp(u * 1.4 - i * 0.05, 0, 1), qx = lerp(1360, KG.x + 240, w), qy = lerp(SAN_L - 60, KG.y + 60, w) - Math.sin(w * 3.1416) * 90; mem9(c, 'dom', qx, qy, 26 - i * 2, 26 - i * 2, (1 - i / 7) * Math.sin(w * 3.1416)); } } }
    TC.hat = TC.hat.filter((h) => { const u = (now - h.t) / 1000; if (u > 1) return false; h.vx *= 0.97; h.vy = h.vy * 0.97 + 90 * dt; h.x += h.vx * dt; h.y += h.vy * dt; c.save(); c.globalCompositeOperation = 'lighter'; mem9(c, 'dom', h.x, h.y, 18 * (1 - u * 0.6), 18 * (1 - u * 0.6), 1 - u); c.restore(); return true; });
    TC.chu = TC.chu.filter((q) => { const u = (now - q.t) / 1100; if (u > 1) return false; text(c, q.s, q.x, q.y - u * 46, 38, 1 - u, 'center', '255,236,204'); return true; });
    bui(c, now, 34, 60, 140, W - 120, 560, '255,222,155', 0.8, 90);
    const toi = TC.giot ? smooth(TC.giot, TC.giot + 1500, now) * (1 - TC.troi) : 0; darkness(c, 0.14 + 0.36 * toi, [{ x: KG.x, y: KG.y, r: 470, a: 0.9 }, { x: 800, y: 700, r: 560, a: 0.6 * (1 - toi) + 0.1 }, { x: 1392, y: 690, r: 130, a: 0.55 * toi }, { x: 200, y: 260, r: 380, a: 0.5 }, { x: 1400, y: 260, r: 380, a: 0.5 }], '10,6,20');
    c.restore();
    if (TC.troiT) TC.troi = smooth(TC.troiT, TC.troiT + 2600, now);
    J.ongXY = TC.khach[6].trong || TC.khach[6].bay ? [KG.x - 90, KG.y + 40] : [1050, 560]; veHo(c, now); veNoi(c, now);
    // nhịp nhạc: xếp trước lớp tiếng cho phách kế tiếp
    if (TC.mus) { const b = Math.floor((ac.currentTime + 0.35 - TC.m0 - 0.453) / 0.50003); if (b > TC.phach) { TC.phach = b; if (b > 0 && b < 194 && !TC.im) lopTieng(b); } if (ac.currentTime - TC.m0 > 100.6) nhacTiec(TC.zoom ? 0.35 : 0.7); }
    if (TC.pha === 'moi' && now - TC.choT > 14000) { const k = TC.khach.find((q) => !q.bay); if (k) moiVao(k); }
    if (TC.pha === 'keo' && !TC.keo && !TC.giotVao && now - TC.choT > 16000) thaGiot([1392, SAN_L - 32]);
    vignette(c, 0.5); grain(c, 0.35);
    // trang cuối
    if (TC.cuoi) { const a = smooth(TC.cuoi, TC.cuoi + 1600, now), yb = Math.min(H, keView().bot) - 50; c.fillStyle = `rgba(6,4,16,${0.35 * a})`; c.fillRect(-400, yb - 42, W + 800, 400); text(c, 'xem lại từ tiếng chuông', 620, yb, 28, 0.85 * a, 'center', '255,220,180'); text(c, 'về hai ô cửa', 980, yb, 28, 0.85 * a, 'center', '255,220,180'); text(c, 'Nhạc: Jingle Bells, Kevin MacLeod (CC BY 3.0). Tiếng phi hành gia: NASA, 1965', 800, yb + 34, 19, 0.55 * a, 'center'); TC.r = a > 0.8 ? [{ x: 460, y: yb - 50, w: 320, h: 76, f: () => go('chuong9', 1600) }, { x: 860, y: yb - 50, w: 240, h: 80, f: () => go('cho2338', 1600) }] : []; }
  },
  down(p) {
    const hit = TC.r.find((q) => inR(p, q)); if (hit) { TC.r = []; hit.f(); return; }
    if (TC.pha === 'moi') { const k = TC.khach.filter((q) => !q.bay && Math.abs(p[0] - q.x) < Math.max(46, q.r) && p[1] > SAN_L - 170).sort((a, b) => Math.abs(p[0] - a.x) - Math.abs(p[0] - b.x))[0]; if (k) moiVao(k); }
    else if (TC.pha === 'keo' && !TC.giotVao && dist(p, [1392, SAN_L - 30]) < 140 * TAY) { TC.keo = [...p]; giotMuc(0.05); }
  },
  move(p) { if (TC.keo) { TC.keo = [...p]; if (Math.abs(p[0] - KG.x) < 290 && Math.abs(p[1] - KG.y) < 180) thaGiot(p); } },
  up() { if (TC.keo) thaGiot(TC.keo); return true; }, // buông ở đâu thì nó cũng tự chạy nốt vào tranh
};
function nhacTiec(g) { const cu2 = TC.mus; if (cu2) stopMus(cu2, 0.8); TC.mus = null; const L = TC.t0; musKhiCo('jb/dua', g || 0.7, 0.1, () => V.cur === 'tiec9' && !TC.mus && TC.t0 === L, (m) => { TC.mus = m; TC.m0 = ac.currentTime; TC.phach = 0; }); }
function moiVao(k) { const now = performance.now(); if (k.bay) return; k.bay = now; TC.choT = now; hintsOff(); TC.chu.push({ s: k.chu, x: k.x, y: SAN_L - 110 * Math.max(1, k.s), t: now }); lucLac(0.5); if (k.id === 'ong') hoHo(k.x, 470, 0.8, 'to'); }
async function duTam() {
  TC.pha = 'cho'; hintsOff(); await waitMs(1500); await noiCho('Đủ mặt rồi! Mà sao… tranh vẫn nhạt thế nhỉ?', 'ong', 3000, 3200);
  if (TC.mus) TC.mus.g.gain.setTargetAtTime(0.16, ac.currentTime, 0.7); TC.im = 1; TC.giot = performance.now(); giotMuc(0.06); await waitMs(1900);
  await noiCho('…tôi đứng ngoài này nhìn cũng được.', 'giot', 3200, 3500, [1330, 610]); await noiCho('Thư mời ghi rõ rồi còn gì. Vào đây!', 'ong', 2600, 1800); TC.pha = 'keo'; TC.choT = performance.now(); hints(['kéo giọt mực vào trong tranh'], 0.8);
}
function thaGiot(p) { if (TC.giotVao || TC.pha !== 'keo') return; TC.vx = p[0]; TC.vy = p[1] + 40; TC.keo = null; TC.giotVao = performance.now(); hintsOff(); whoosh(0); }
async function demVao(now) {
  if (TC.troiT) return; TC.troiT = now; TC.pha = 'xong'; TC.im = 0; const cao = FAST || typeof don9 !== 'function' ? 0 : don9('hoi19', 1.0, musBus()); if (TC.mus) { if (cao) { stopMus(TC.mus, 0.7); TC.mus = null; if (!SC.phim9) setTimeout(() => { if (V.cur === 'tiec9' && !TC.mus && !TC.cuoi) nhacTiec(0.0002); if (V.cur === 'tiec9' && TC.mus) TC.mus.g.gain.setTargetAtTime(0.4, ac.currentTime + 0.2, 2.2); }, 17500); } else TC.mus.g.gain.setTargetAtTime(0.75, ac.currentTime, 0.6); }
  if (ac && !cao) { const t = ac.currentTime; tone(t, 87, 87, 0.09, 3.4, 'sine', verb || master); [65, 69, 72, 77, 81, 84, 89].forEach((m, i) => glass(t + i * 0.1, m, 0.05, 3.6, 0.9)); }
  await waitMs(cao ? 9000 : 4200); hoHo(800, 322, 0.9, 'to'); TC.bang = performance.now(); await waitMs(2400); await keP('MT-21'); TC.zoom = performance.now(); if (TC.mus && !cao) TC.mus.g.gain.setTargetAtTime(0.4, ac.currentTime, 2); await waitMs(5600); await keP('MT-22'); LUU.set('j10', Date.now()); if (V.cur !== 'tiec9') return; TC.im = 1; if (TC.mus) { stopMus(TC.mus, 2.2); TC.mus = null; } nenMo('', 0); await waitMs(FAST ? 300 : 3600); if (V.cur !== 'tiec9') return; if (SC.phim9) go('phim9', 2400); /* lời cuối dứt, nhạc rút, lặng chừng năm giây rồi nhạc cuối phim mới vào */ else TC.cuoi = performance.now();
}
