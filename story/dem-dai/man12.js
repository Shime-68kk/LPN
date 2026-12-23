'use strict';
// TRANG THỨ CHÍN · CẢNH 3: ĐUA THEO JINGLE BELLS
// Đêm trên đồi tuyết, cây cầu đá vòm cao, đoàn tàu hơi nước nhả khói chạy song song. Xe trượt + cả đội đua cạnh tàu.
// Cú lừa: vào vạch xuất phát, nhạc lại chậm rì ba nốt "Đêm thánh vô cùng" (sách còn ngái ngủ) → chạm liền tay cho sách tỉnh
// → Jingle Bells (Kevin MacLeod, 120 nhịp/phút, nhịp đo sẵn). Chạm theo nhịp vào vòng chuông; vòng đỏ là "HÔ".
// Trượt nhịp chỉ làm xe xóc, không bao giờ thua. Cuối bài giữ tay cho lửa Yule bùng → xe vọt lên, rẽ về lâu đài.

const DU = { t0: 0, phase: 'cho', cuon: 0, toc: 0, lac: 0, mus: null, m0: 0, notes: [], trung: 0, truot: 0, soc: 0, chu: [], giu: 0, giuT: 0, vot: 0, tau: 0 };
const NHIP = { dau: 0.453, buoc: 0.50003, dai: 102 }; // đo từ bản nhạc (am/jb/dua.mp3)
const LANE = { y: 250, dich: 470, toc: 420 }; // vòng chuông bay từ phải sang trái tới vòng đích
function lapNot() {
  const out = []; const n = Math.floor((NHIP.dai - NHIP.dau - 4) / NHIP.buoc);
  for (let i = 8; i < n; i += 2) out.push({ t: NHIP.dau + i * NHIP.buoc, ho: 0 });
  for (let i = 40; i < n - 8; i += 32) { for (let k = 0; k < 3; k++) { const t = NHIP.dau + (i + k) * NHIP.buoc; const o = out.find((q) => Math.abs(q.t - t) < 0.05); if (o) o.ho = 1; else out.push({ t, ho: 1 }); } }
  return out.sort((a, b) => a.t - b.t).map((q) => ({ ...q, xong: 0 }));
}
const nhacGio = () => (DU.mus ? ac.currentTime - DU.m0 : -99);

// ---------- cảnh nền cuộn ----------
let BGD = null;
function bakeDua() {
  const mk = (w, h, fn) => { const [cv, c] = layer(w, h); fn(c); return cv; };
  BGD = {
    troi: mk(W, H, (c) => { const g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#04061a'); g0.addColorStop(0.45, '#101838'); g0.addColorStop(0.8, '#2a3058'); g0.addColorStop(1, '#3a3a62'); c.fillStyle = g0; c.fillRect(0, 0, W, H);
      seed = 5; for (let i = 0; i < 260; i++) { const r = rnd() < 0.92 ? 0.7 + rnd() * 0.9 : 1.8; c.globalAlpha = 0.2 + rnd() * 0.75; c.fillStyle = rnd() > 0.8 ? '#ffe8c8' : '#e8ecff'; c.beginPath(); c.arc(rnd() * W, rnd() * 480, r, 0, 6.283); c.fill(); } c.globalAlpha = 1;
      sang(c, 1300, 120, 460, '150,175,255', 0.32); sang(c, 1300, 120, 170, '255,244,220', 0.6);
      const tg = c.createRadialGradient(1290, 110, 4, 1300, 120, 46); tg.addColorStop(0, '#fffaf0'); tg.addColorStop(1, '#e2d8bc'); c.fillStyle = tg; c.beginPath(); c.arc(1300, 120, 46, 0, 6.283); c.fill();
      c.globalAlpha = 0.16; [[1286, 108, 11], [1314, 132, 8], [1306, 100, 6], [1288, 136, 6]].forEach(([x, y, r]) => { c.fillStyle = '#9a8e78'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }); c.globalAlpha = 1;
      seed = 9; for (let i = 0; i < 6; i++) { c.globalAlpha = 0.14 + rnd() * 0.12; paint(c, curve(oval(rnd() * W, 160 + rnd() * 160, 160 + rnd() * 160, 6 + rnd() * 8, 12, 0.2, i), true, 4), '#7a82b0'); } c.globalAlpha = 1; }),
    // núi xa phủ tuyết + lâu đài trên đỉnh (chỉ một lần mỗi vòng)
    xa: mk(3200, H, (c) => { seed = 21; const p = [[0, 520]]; for (let x = 0; x <= 3200; x += 120) p.push([x, 330 + rnd() * 150]); p.push([3200, 520], [3200, H], [0, H]); const nui = curve(p, true, 6);
      const gn = c.createLinearGradient(0, 300, 0, 560); gn.addColorStop(0, '#2a3058'); gn.addColorStop(1, '#161a38'); c.fillStyle = gn; c.fill(poly(nui));
      within(c, nui, () => { for (let i = 1; i < p.length - 3; i++) { const [x, y] = p[i]; paint(c, curve([[x - 50, y + 40], [x, y - 6], [x + 50, y + 40], [x + 20, y + 30], [x, y + 46], [x - 20, y + 30]], true, 3), 'rgba(220,228,255,.35)'); } });
      lauDai(c, 1500, 300, 0.55, 7, '#0e1230'); sang(c, 1500, 300, 300, '255,190,110', 0.22); }),
    doi: mk(3200, H, (c) => { seed = 8; const q = [[0, 600]]; for (let x = 0; x <= 3200; x += 160) q.push([x, 520 + rnd() * 70]); q.push([3200, 600], [3200, H], [0, H]); const doi = curve(q, true, 6);
      const gd = c.createLinearGradient(0, 500, 0, 700); gd.addColorStop(0, '#3a4068'); gd.addColorStop(1, '#22264a'); c.fillStyle = gd; c.fill(poly(doi));
      for (let i = 0; i < 120; i++) { const x = rnd() * 3200, y = 560 + rnd() * 60, h = 30 + rnd() * 40; paint(c, [[x - h * 0.28, y], [x, y - h], [x + h * 0.28, y]], '#141832'); paint(c, [[x - h * 0.12, y - h * 0.55], [x, y - h], [x + h * 0.12, y - h * 0.55]], 'rgba(220,228,255,.4)'); }
      for (let i = 0; i < 14; i++) { const x = rnd() * 3200, y = 570 + rnd() * 30; c.fillStyle = '#f6c878'; c.fillRect(x, y, 4, 5); sang(c, x + 2, y + 2, 24, '255,190,110', 0.5); } }),
    cau: mk(3200, H, (c) => { // cầu cạn đá: mặt cầu y≈470, trụ và vòm, lan can sắt
      const top = 470;
      for (let x = 0; x < 3200; x += 200) {
        const tru = [[x - 4, top + 30], [x + 44, top + 30], [x + 50, H], [x - 10, H]]; tuongDa(c, tru, '#56506a', x, { bw: 26, bh: 16 }); inkKin(c, tru, 2.2, INK, x);
        const vom = []; for (let k = 0; k <= 14; k++) { const a = Math.PI - (k / 14) * Math.PI; vom.push([x + 122 + Math.cos(a) * 78, top + 150 - Math.sin(a) * 104]); }
        const mang = [[x + 44, top + 30], [x + 200, top + 30], [x + 200, top + 150], ...vom.slice().reverse(), [x + 44, top + 150]];
        tuongDa(c, mang, '#5c5670', x + 1, { bw: 30, bh: 16 }); inkMo(c, vom, 3, INK, x);
        for (let k = 0; k <= 14; k += 2) { const a = Math.PI - (k / 14) * Math.PI, r1 = 78, r2 = 96; inkLine(c, [[x + 122 + Math.cos(a) * r1, top + 150 - Math.sin(a) * r1 * 1.33], [x + 122 + Math.cos(a) * r2, top + 150 - Math.sin(a) * (r1 * 1.33 + 18)]], 1.4, 'rgba(18,14,29,.6)', k); }
      }
      const be = [[0, top], [3200, top], [3200, top + 30], [0, top + 30]]; tuongDa(c, be, '#6a6480', 2, { bw: 60, bh: 15 }); inkLine(c, [[0, top + 30], [3200, top + 30]], 2.6, INK);
      paint(c, curve([[0, top - 2], [800, top - 8], [1600, top - 4], [2400, top - 9], [3200, top - 2], [3200, top + 5], [0, top + 5]], true, 6), '#dfe4f2');
      for (let x = 0; x < 3200; x += 32) inkLine(c, [[x, top - 2], [x, top - 24]], 2, '#1e1a26'); inkLine(c, [[0, top - 24], [3200, top - 24]], 2.8, '#1e1a26'); inkLine(c, [[0, top - 14], [3200, top - 14]], 1.4, '#1e1a26');
      for (let x = 100; x < 3200; x += 400) { inkLine(c, [[x, top - 2], [x, top - 70]], 4, '#1e1a26'); const l = [[x - 9, top - 70], [x + 9, top - 70], [x + 7, top - 92], [x - 7, top - 92]]; paint(c, l, '#ffe0a0'); inkKin(c, l, 1.8, '#1e1a26', x); paint(c, [[x - 11, top - 92], [x + 11, top - 92], [x, top - 104]], '#1e1a26'); sang(c, x, top - 80, 120, '255,200,120', 0.7); } }),
    dat: mk(3200, H, (c) => { const nen = curve([[0, 700], [800, 690], [1600, 704], [2400, 688], [3200, 700], [3200, H], [0, H]], true, 6); const gs = c.createLinearGradient(0, 690, 0, H); gs.addColorStop(0, '#e8ecf8'); gs.addColorStop(1, '#a8b0cc'); c.fillStyle = gs; c.fill(poly(nen));
      seed = 3; c.globalAlpha = 0.5; for (let x = 0; x < 3200; x += 90) paint(c, curve(oval(x, 760 + rnd() * 50, 30 + rnd() * 20, 4, 8), true, 2), '#9aa4c4'); c.globalAlpha = 1;
      for (let x = 60; x < 3200; x += 260) { inkLine(c, [[x, 702], [x + 2, 636]], 7, '#3a2a24', x); paint(c, curve(oval(x + 1, 636, 9, 4, 8), true, 2), '#eef2ff'); }
      for (let i = 0; i < 30; i++) { const x = rnd() * 3200; const bx = 26 + rnd() * 20; paint(c, curve(oval(x, 706, bx, 12, 10, 0.2, i), true, 4), '#f2f4fc'); c.globalAlpha = 0.35; paint(c, curve(oval(x + 4, 714, bx, 6, 10, 0.2, i), true, 4), '#8a94b8'); c.globalAlpha = 1; } }),
  };
  // dải cực quang: một sợi gradient dọc, kéo giãn thành rèm
  const [ac2, ax] = layer(1, 220), gq = ax.createLinearGradient(0, 0, 0, 220); gq.addColorStop(0, 'rgba(120,255,200,0)'); gq.addColorStop(0.55, 'rgba(120,255,200,.5)'); gq.addColorStop(0.85, 'rgba(170,120,255,.35)'); gq.addColorStop(1, 'rgba(170,120,255,0)'); ax.fillStyle = gq; ax.fillRect(0, 0, 1, 220); BGD.cq = ac2;
}
let CQ9 = null; // cực quang vẽ trên tấm nhỏ, hai khung một lần, rồi phóng mềm ra
function cucQuang(c, now, a) {
  if (!CQ9) { const [k, x] = layer(400, 90); CQ9 = { k, x, n: 0 }; }
  if (CQ9.n++ % 2 === 0) { const x2 = CQ9.x; x2.clearRect(0, 0, 400, 90); x2.globalCompositeOperation = 'lighter';
    for (let r = 0; r < 2; r++) for (let i = 0; i < 400; i += 2) { const x = i * 4; const y = 40 + r * 60 + Math.sin(x * 0.004 + now * 0.00025 + r * 2) * 40 + Math.sin(x * 0.011 - now * 0.0004) * 16;
      const al = 0.55 * (0.35 + 0.35 * Math.sin(x * 0.005 + now * 0.0006 + r)) * (0.5 + 0.5 * Math.sin(x * 0.003 + r * 3)); if (al <= 0.02) continue; x2.globalAlpha = al; x2.drawImage(BGD.cq, i, y / 4, 2, (200 - r * 40) / 4); } x2.globalAlpha = 1; }
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= Math.min(1, a); c.drawImage(CQ9.k, 0, 0, 1600, 360); c.restore();
}
function cuon(c, img, par, y = 0) { const o = ((DU.cuon * par) % 3200 + 3200) % 3200, w1 = Math.min(W, 3200 - o); if (y >= H) return; c.drawImage(img, o, 0, w1, H, 0, y, w1, H); if (w1 < W) c.drawImage(img, 0, 0, W - w1, H, w1 - 0.5, y, W - w1, H); }
// đoàn tàu hơi nước: đầu máy xanh than viền đồng, toa đỏ rượu cửa sổ sáng có bóng người, khói trắng ánh trăng, tàn lửa bay
function tauHoi(c, x, y, now) {
  const gtoa = (y0, y1, a, b2) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b2); return g; };
  const toa = (tx, i) => { const t = [[tx - 120, y - 12], [tx - 120, y - 92], [tx + 120, y - 92], [tx + 120, y - 12]]; c.fillStyle = gtoa(y - 92, y - 12, '#7a3440', '#3e1a22'); c.fill(poly(t)); inkKin(c, t, 2.6, INK, i);
    inkLine(c, [[tx - 120, y - 40], [tx + 120, y - 40]], 2.4, '#c9a062'); inkLine(c, [[tx - 120, y - 84], [tx + 120, y - 84]], 1.6, '#c9a062');
    paint(c, curve([[tx - 128, y - 92], [tx, y - 106], [tx + 128, y - 92], [tx + 128, y - 86], [tx - 128, y - 86]], true, 4), '#241a20'); paint(c, curve([[tx - 124, y - 96], [tx, y - 108], [tx + 124, y - 96], [tx, y - 102]], true, 3), '#e6ebf6');
    for (let k = 0; k < 4; k++) { const wx = tx - 90 + k * 60; const w = [[wx - 18, y - 78], [wx + 18, y - 78], [wx + 18, y - 48], [wx - 18, y - 48]]; c.fillStyle = gtoa(y - 78, y - 48, '#ffe6a8', '#e8a058'); c.fill(poly(w));
      if ((k + i) % 3 !== 1) { c.fillStyle = 'rgba(60,30,30,.55)'; c.beginPath(); c.arc(wx + ((k * 7) % 9) - 4, y - 58, 6, 0, 6.283); c.fill(); c.fillRect(wx - 8 + ((k * 7) % 9) - 4, y - 52, 16, 6); }
      inkKin(c, w, 1.8, INK, k); sang(c, wx, y - 62, 50, '255,200,120', 0.5); }
    [[-80], [80]].forEach(([u], k) => { blob(c, oval(tx + u, y - 6, 16, 16, 10), '#241c26', 2.4, INK, k + i); c.strokeStyle = '#8a7a60'; c.lineWidth = 1.6; c.beginPath(); c.arc(tx + u, y - 6, 8, 0, 6.283); c.stroke(); }); };
  for (let i = 3; i >= 1; i--) toa(x - 40 - i * 260, i);
  const dm = [[x - 150, y - 12], [x - 150, y - 110], [x - 60, y - 110], [x - 60, y - 70], [x + 90, y - 70], [x + 110, y - 40], [x + 110, y - 12]];
  c.fillStyle = gtoa(y - 110, y - 12, '#3a5068', '#1a2636'); c.fill(poly(dm)); inkKin(c, dm, 2.8, INK, 9);
  for (let k = 0; k < 3; k++) inkLine(c, [[x - 50 + k * 50, y - 70], [x - 50 + k * 50, y - 14]], 2.4, '#c9a062');
  const ong = [[x + 18, y - 70], [x + 22, y - 116], [x + 54, y - 116], [x + 58, y - 70]]; c.fillStyle = gtoa(0, 0, '#1a2636', '#1a2636'); c.fill(poly(ong)); inkKin(c, ong, 2.4, INK, 10); paint(c, [[x + 14, y - 124], [x + 62, y - 124], [x + 56, y - 114], [x + 20, y - 114]], '#c9a062');
  const w = [[x - 136, y - 100], [x - 80, y - 100], [x - 80, y - 74], [x - 136, y - 74]]; c.fillStyle = '#ffd890'; c.fill(poly(w)); inkKin(c, w, 1.8, INK, 11);
  c.fillStyle = 'rgba(40,20,20,.6)'; c.beginPath(); c.arc(x - 104, y - 84, 7, 0, 6.283); c.fill(); paint(c, [[x - 113, y - 90], [x - 95, y - 90], [x - 97, y - 98], [x - 111, y - 98]], 'rgba(40,20,20,.6)');
  sang(c, x + 150, y - 46, 220, '255,236,170', 0.7); sang(c, x + 300, y - 30, 260, '255,236,170', 0.35, 0.4); blob(c, oval(x + 112, y - 46, 9, 9, 8), '#fff4c8', 2, INK, 3);
  paint(c, [[x + 110, y - 12], [x + 150, y - 2], [x + 110, y - 2]], '#c8323c');
  [[-110], [-20], [60]].forEach(([u], k) => { blob(c, oval(x + u, y - 8, 22, 22, 12), '#241c26', 2.6, INK, k); c.strokeStyle = '#8a7a60'; c.lineWidth = 2; c.beginPath(); c.arc(x + u, y - 8, 14, 0, 6.283); c.stroke(); const a = now * 0.012 + k; inkLine(c, [[x + u, y - 8], [x + u + Math.cos(a) * 18, y - 8 + Math.sin(a) * 18]], 2.2, '#c9a062'); });
  inkLine(c, [[x - 110 + Math.cos(now * 0.012) * 14, y - 8 + Math.sin(now * 0.012) * 14], [x + 60 + Math.cos(now * 0.012) * 14, y - 8 + Math.sin(now * 0.012) * 14]], 3, '#8a7a60');
  // khói: cuộn trắng, mép sáng ánh trăng
  khoiTau9(c, x, y, now);
  // tàn lửa
  for (let k = 0; k < 8; k++) { const u = ((now * 0.0011 + k / 8) % 1); lap(c, x + 38 - u * 200 + Math.sin(k * 3 + u * 9) * 14, y - 124 - u * 140, 1.4, (1 - u) * 0.9, '255,170,90'); }
}

// ---------- CẢNH 3 ----------
Object.assign(KE_CHU, {
  'MJ-05': 'Đêm ấy, đoàn tàu hơi nước chạy qua cây cầu đá. Và chiếc xe trượt của cả đội đã vào vạch xuất phát.',
  'MJ-06': 'Khúc gỗ lửa năm xưa bùng lên ấm rực… Cả tám bóng nhỏ kéo xe lao vút lên trời, về phía toà lâu đài trên núi.',
});
SC.dua9 = {
  enter() {
    if (!BGD) bakeDua();
    Object.assign(DU, { t0: performance.now(), phase: 'cho', cuon: 0, toc: 0, mus: null, notes: typeof chienLocNot === 'function' ? chienLocNot(lapNot()) : lapNot(), trung: 0, truot: 0, soc: 0, chu: [], giu: 0, vot: 0, tau: 0, lac: 0 });
    J.ho = []; J.noi = null; if (typeof chienReset === 'function') chienReset(); bay9Reset(); loadMus('jb/dua'); keLoad(['MJ-05', 'MJ-06']); hoLoad();
    (async () => {
      await keP('MJ-05'); await waitMs(400);
      if (typeof chienVe === 'function') { noi('Mép trời phía sau đang tối dần… Nó đuổi theo đấy. Đừng ngoái lại!', 'ong', 2600); await waitMs(2800); }
      noi('Chuột nhạc trưởng bắt nhịp! Một, hai, ba…', 'ong', 2000); await waitMs(2200);
      // cú lừa: ba nốt "Đêm thánh vô cùng" chậm rì, như cuốn sách còn đang ngủ gật
      DU.phase = 'ngu'; const t = ac.currentTime + 0.2; playMelody(t, (tt, m, d) => glass(tt, m - 2, 0.06, d * 2.2, 0.8), { n: 4, e8: 0.62 }); await waitMs(5200);
      noi('Ơ kìa! Sách kẹt nhịp rồi! Lắc cho nó tỉnh đi hai đứa!', 'ong', 2600); DU.phase = 'lay';
      hints(['chạm liền tay vào màn hình', 'chạm thật nhanh nhiều cái cho cuốn sách tỉnh'], 3);
    })();
  },
  leave() { hintsOff(); if (DU.mus) stopMus(DU.mus, 1.5); DU.mus = null; },
  draw(c, now, dt) {
    if (!BGD) bakeDua();
    const tg = nhacGio();
    // tốc độ: đứng yên lúc chờ, chạy khi nhạc lên, vọt lên trời ở cuối
    const toc = DU.phase === 'dua' || DU.phase === 'giu' ? 520 : 0; DU.toc = DU.phase === 'vot' ? toc9(FL.t) : lerp(DU.toc, toc, 1 - Math.exp(-dt * 1.8)); DU.cuon += DU.toc * dt;
    c.drawImage(BGD.troi, 0, 0);
    cucQuang(c, now, 0.55);
    cuon(c, BGD.xa, 0.05, FL.cam * 0.16);
    suong(c, 'xa', 380 + FL.cam * 0.2, 260, 0.01, 0.5, now);
    if (FL.cam < 1100) cuon(c, BGD.doi, 0.15, FL.cam * 0.34);
    const tx = 1100 + Math.sin(now * 0.00035) * 260 * (DU.toc > 50 ? 1 : 0.2);
    if (FL.cam < 800) { cuon(c, BGD.cau, 0.45, FL.cam * 0.6); tauHoi(c, tx, 468 + FL.cam * 0.6, now); }
    veMay9(c, false);
    if (FL.cam < 500) suong(c, 'thung', 560 + FL.cam * 0.7, 220, 0.03 + DU.toc * 0.00004, 0.6, now, '190,200,235');
    if (FL.cam < 300) cuon(c, BGD.dat, 1, FL.cam);
    if (typeof chienSau === 'function') chienSau(c, now);
    // xe trượt + cả đội
    const dx = 300 + (FL.on ? 130 * smooth(1.2, 3.4, FL.t) : 0), doi = veDoiDua(c, now, dt, dx, 720), dy = doi.xe[1];
    J.ongXY = FL.on ? [clamp(doi.ong[0], 260, 900), clamp(doi.ong[1], 250, 600)] : [dx + 10, 600];
    veMay9(c, true);
    // tuyết bay ngang theo tốc độ
    c.fillStyle = '#eef2ff'; for (let q = 0; q < 70; q++) { const lop = q % 3, v = DU.toc * (0.5 + lop * 0.35), sx = ((q * 137 - DU.cuon * (0.5 + lop * 0.35)) % (W + 100) + W + 100) % (W + 100) - 50, sy = ((q * 211 + now * 0.03 * (1 + (q % 4) * 0.2) + FL.cam * (0.6 + lop * 0.4)) % (H + 40)) - 20, r = 1.5 + lop * 0.9; c.globalAlpha = 0.3 + lop * 0.15; c.beginPath(); c.ellipse(sx, sy, r + v * 0.006, r, 0, 0, 6.283); c.fill(); } c.globalAlpha = 1;
    bui(c, now, 26, 0, 120, W, 600, '255,220,160', 0.8, 50);
    darkness(c, 0.28, [{ x: tx - 300, y: 420, r: 520, a: 0.75 }, { x: dx + 200, y: dy - 80, r: 460, a: 0.7 }, { x: 1300, y: 120, r: 360, a: 0.6 }, { x: LANE.dich, y: LANE.y, r: 200, a: 0.6 }], '8,8,24');
    if (typeof chienVe === 'function') chienVe(c, now, tg, dx, dy, dt);
    // làn nhịp: vòng đích + chuông bay tới
    if (DU.phase === 'dua' || DU.phase === 'lay' || DU.phase === 'ngu') {
      const a = DU.phase === 'dua' ? 1 : 0.4;
      c.globalAlpha = a * 0.5; inkLine(c, [[LANE.dich - 60, LANE.y], [W, LANE.y]], 2, 'rgba(255,226,180,.35)'); c.globalAlpha = 1;
      const nay = DU.nay ? Math.max(0, 1 - (now - DU.nay) / 250) : 0;
      blob(c, oval(LANE.dich, LANE.y, 46 + nay * 12, 46 + nay * 12, 16), 'rgba(255,226,180,.08)', 3, `rgba(255,226,180,${0.7 * a})`, 1);
      chuongNho(c, LANE.dich, LANE.y + 16, 0.9, now, nay);
      if (DU.phase === 'dua') for (const n of DU.notes) {
        if (n.xong) continue; const x = LANE.dich + (n.t - tg) * LANE.toc; if (x > W + 60) break; if (x < LANE.dich - 120) { n.xong = -1; truotNhip(); continue; }
        const col = n.ho ? '#c8323c' : '#d9a84a'; sang(c, x, LANE.y, 46, n.ho ? '255,120,120' : '255,210,140', 0.35);
        blob(c, oval(x, LANE.y, 30, 30, 14), 'rgba(255,255,255,.06)', 4, col, 2); if (n.ho) text(c, 'HÔ', x, LANE.y + 11, 30, 0.95, 'center', '255,230,230', SERIF); else chuongNho(c, x, LANE.y + 12, 0.6, now, 0);
      }
    }
    // chữ góp giọng nhỏ bật lên trên đầu các bạn
    DU.chu = DU.chu.filter((q) => { const u = (now - q.t) / 900; if (u > 1) return false; text(c, q.s, q.x, q.y - u * 40, 28, 1 - u, 'center', q.col || '255,240,214'); return true; });
    // nút giữ tay cuối bài
    if (DU.phase === 'giu') { const k = DU.giu ? clamp((now - DU.giuT) / 1500, 0, 1) : 0; text(c, 'giữ tay để thổi bùng lửa Yule', 800, 330, 34, 0.9, 'center', '255,214,170'); inkLine(c, [[600, 360], [600 + 400 * k, 360]], 8, '#ffb04a'); inkLine(c, [[600, 360], [1000, 360]], 2, 'rgba(255,214,170,.5)'); }
    veHo(c, now); veNoi(c, now);
    vignette(c, 0.55); grain(c, 0.4);
    // hết bài → giữ tay
    if (DU.phase === 'dua' && DU.mus && tg > NHIP.dai - 3.2) { DU.phase = 'giu'; hints(['giữ ngón tay trên màn hình'], 2); }
  },
  down(p) {
    if (DU.phase === 'lay') { DU.lac++; lucLac(0.3 + DU.lac * 0.08); DU.nay = performance.now(); if (DU.lac >= 6) batNhac(); return; }
    if (DU.phase === 'dua') { if (typeof chienDown === 'function') { chienDown(p); if (chienCham(p)) return; } if (gopNhip() && typeof chienTrung === 'function') chienTrung(); return; }
    if (DU.phase === 'giu') { DU.giu = 1; DU.giuT = performance.now(); DU.giuTm = setTimeout(() => { if (DU.giu && DU.phase === 'giu') votLen(); }, FAST ? 300 : 1500); }
  },
  move(p) { if (DU.phase === 'dua' && typeof chienMove === 'function') chienMove(p); },
  up() { if (typeof chienUp === 'function') chienUp(); if (DU.phase === 'giu') { DU.giu = 0; clearTimeout(DU.giuTm); } return true; },
};
function batNhac() {
  DU.phase = 'tinh'; hintsOff(); const t = ac.currentTime; whoosh(0); tone(t, 200, 900, 0.06, 0.4, 'triangle');
  const go2 = () => { if (!MUS['jb/dua'] || MUS['jb/dua'] === 'dang') { setTimeout(go2, 150); return; } DU.mus = playMus('jb/dua', 0.75, 0.05); DU.m0 = ac.currentTime; DU.phase = 'dua'; hints(['chạm đúng lúc chuông bay vào vòng'], 4); setTimeout(hintsOff, 6000); };
  setTimeout(go2, 300);
  noi('Đó! Tỉnh rồi! Jingle Bells! Phóng!', 'ong', 1800); J.cuoi = performance.now() + 1800;
}
const GIONG = [['gâu!', 0], ['be-e!', 1], ['chít chít!', 2], ['leng keng!', 3]];
function gopNhip() {
  const tg = nhacGio(); let best = null, bd = 9;
  for (const n of DU.notes) { if (n.xong) continue; const d = Math.abs(n.t - tg); if (d < bd) { bd = d; best = n; } if (n.t - tg > 0.5) break; }
  if (!best || bd > 0.28) { DU.nay = performance.now(); return false; }
  best.xong = 1; DU.trung++; DU.nay = performance.now(); lucLac(bd < 0.14 ? 0.9 : 0.6);
  const now = performance.now(), dx = 300, dy = 720;
  if (best.ho) { hoHo(dx + 40, dy - 220, 0.6, 'to'); J.cuoi = now + 800; DU.rung = now; }
  else { const giai = Math.min(3, Math.floor(DU.trung / 12)); const [s] = GIONG[Math.floor(Math.random() * (giai + 1))]; const pos = [[dx + 0.52 * 860, dy - 80], [dx + 0.52 * 740, dy - 90], [dx + 0.52 * 128, dy - 60], [dx + 0.52 * 400, dy - 140]][GIONG.findIndex((g) => g[0] === s)]; DU.chu.push({ s, x: pos[0], y: pos[1], t: now }); }
  return true;
}
function truotNhip() {
  DU.truot++; DU.soc = performance.now(); burst(ac.currentTime, 0.12, 'lowpass', 300, 0.8, 0.12);
  if (DU.truot % 5 === 1) { const L = ['Úi chà, xóc quá! Suýt rơi mất chùm râu!', 'Không sao, lắc tiếp nào!', 'Lạc đà đừng ngửi nơ nữa, nhìn đường!']; noi(L[Math.floor(DU.truot / 5) % L.length], 'ong', 1800); DU.chu.push({ s: 'Hô-ố-ồ-ô!', x: J.ongXY[0] + 20, y: J.ongXY[1] - 20, t: performance.now(), col: '255,170,170' }); }
}
async function votLen() {
  DU.phase = 'vot'; hintsOff(); DU.vot = performance.now(); bay9Len(DU.cuon + 300 + 1050 * 0.52 + 420); whoosh(0); lucLac(1.4);
  J.cuoi = performance.now() + 5200; setTimeout(() => hoHo(800, 300, 1.1, 'to'), 1900);
  noi('Khoan… khoan đã! Hơi nhanh quá rồi! Ôm chặt cái mũ nhé hai đứa ơiii!', 'ong', 2600);
  await waitMs(3400); if (DU.mus) stopMus(DU.mus, 3); DU.mus = null;
  await waitMs(2700); LUU.set('j3', Date.now());
  if (SC.giai9) { go('giai9', 1800); return; }
  await keP('MJ-06');
  if (SC.lau9) go('lau9', 1800); else go('chuong9', 1200);
}
