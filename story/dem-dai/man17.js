'use strict';
// TRANG THỨ CHÍN · CẢNH 7: GIỌT MỰC (giai9)
// Vỏ mực vỡ. Kẻ Khép Trang chỉ còn là một giọt mực nhỏ run giữa tuyết, sợ ánh đèn.
// Ông già Noel nói câu đã duyệt. Bé tím quỳ xuống dỗ nó (chạm và giữ). Rồi kéo nó lên trời: mực loang thành nền đêm thẫm,
// tám vì sao kỷ niệm sáng lên, nối thành hình một cuốn sách mở.

const GM = { t0: 0, pha: 'vao', y: 700, x: 900, run: 1, do: 0, doT: 0, giu: 0, keo: null, bay: 0, troi: 0, sao: [], em: 1060, cuoiT: 0, lui: 0, tat: 0 };
const SAO8 = [[560, 176], [680, 120], [800, 166], [920, 120], [1040, 176], [1040, 290], [800, 322], [560, 290]]; // bìa trái, mép trang, gáy, mép trang, bìa phải, đáy phải, gáy dưới, đáy trái
const NOI8 = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [2, 6]];
Object.assign(KE_CHU, {
  'MT-10': 'Lớp vỏ mực vỡ tan thành bụi tuyết đen. Thứ còn lại chỉ là một giọt mực nhỏ xíu, run lẩy bẩy giữa nền trắng.',
  'MT-11': 'Đêm ấy, bầu trời sâu hơn mọi năm. Và vì thế, những vì sao cũng sáng hơn mọi năm.',
});

function veGiot(c, x, y, s, now, o) { // giọt mực: thân tròn bóng như mực tàu, đôi mắt lục; run khi sợ, mắt cong khi yên
  const run = o.run || 0, dx = Math.sin(now * 0.07) * 3 * run, co = 1 - 0.08 * run * (0.5 + 0.5 * Math.sin(now * 0.05));
  c.save(); c.translate(x + dx, y); c.scale(s, s * co);
  c.globalAlpha = 0.45; paint(c, curve(oval(0, 2, 46, 8, 12), true, 4), '#0b0818'); c.globalAlpha = 1;
  const than = curve([[0, -86], [16, -56], [36, -30], [40, -12], [30, 0], [-30, 0], [-40, -12], [-36, -30], [-16, -56]], true, 6);
  const g = c.createRadialGradient(-12, -40, 4, 0, -30, 60); g.addColorStop(0, '#1c2030'); g.addColorStop(1, '#030308'); c.fillStyle = g; c.fill(poly(than));
  inkLine(c, than, 3, '#000', 2, false);
  c.save(); c.globalAlpha = 0.5; paint(c, curve(oval(-16, -42, 6, 12, 8, 0.1, 1), true, 3), '#8a94c8'); c.restore(); // vệt bóng
  // gân lục mờ dần khi đã yên
  if (o.gan > 0.02) { c.save(); c.globalCompositeOperation = 'lighter'; within(c, than, () => { for (let i = 0; i < 3; i++) inkLine(c, [[-20 + i * 20, -8], [-14 + i * 16, -30], [-8 + i * 10, -50]], 1.6, `rgba(110,255,170,${0.4 * o.gan})`, i); }); c.restore(); }
  const ex = (o.nhin || 0) * 6, ey = -30;
  [-1, 1].forEach((d) => {
    const X = ex + d * 12;
    if (o.yen > 0.5) { inkLine(c, curve([[X - 6, ey + 1], [X, ey - 4], [X + 6, ey + 1]], false, 5), 2.6, `rgba(170,255,200,${o.yen})`, d + 3, false); }
    else { sang(c, X, ey, 16, '110,255,170', 0.8); c.fillStyle = '#c8ffd8'; c.beginPath(); c.ellipse(X, ey, 4, 6 * (Math.sin(now * 0.004) > 0.95 ? 0.15 : 1), 0, 0, 6.283); c.fill(); }
  });
  if (run > 0.3) { c.fillStyle = 'rgba(200,230,255,.8)'; c.beginPath(); c.ellipse(32, -58 + Math.sin(now * 0.01) * 2, 3, 5, 0, 0, 6.283); c.fill(); } // giọt mồ hôi
  c.restore();
}
function veTroiMoi(c, now, k) { // mực loang thành nền đêm thẫm từ chỗ giọt mực bay lên
  if (k <= 0) return; const r = ease(k) * 1500;
  c.save(); const g = c.createRadialGradient(GM.bx || 800, GM.by || 280, r * 0.2, GM.bx || 800, GM.by || 280, r);
  g.addColorStop(0, 'rgba(10,14,48,.92)'); g.addColorStop(0.85, 'rgba(14,18,60,.8)'); g.addColorStop(1, 'rgba(14,18,60,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, 640); c.restore();
  c.save(); c.globalCompositeOperation = 'lighter'; seed = 44;
  for (let i = 0; i < 160; i++) { const x = rnd() * W, y = rnd() * 600, d = Math.hypot(x - (GM.bx || 800), y - (GM.by || 280)); if (d > r) continue; const tw = 0.5 + 0.5 * Math.sin(now * 0.002 + i); c.globalAlpha = (0.3 + 0.6 * rnd()) * tw; c.fillStyle = rnd() > 0.8 ? '#ffe8c8' : '#e8ecff'; c.beginPath(); c.arc(x, y, 0.8 + rnd() * 1.2, 0, 6.283); c.fill(); }
  c.restore();
}
function veSao8(c, now) {
  const on = GM.sao;
  NOI8.forEach(([a, b], i) => { if (!on[a] || !on[b]) return; const u = smooth(Math.max(on[a], on[b]), Math.max(on[a], on[b]) + 900, now); const [x1, y1] = SAO8[a], [x2, y2] = SAO8[b];
    c.save(); c.globalCompositeOperation = 'lighter'; inkLine(c, [[x1, y1], [lerp(x1, x2, u), lerp(y1, y2, u)]], 1.6, 'rgba(255,226,160,.5)', i, false); c.restore(); });
  SAO8.forEach(([x, y], i) => { if (!on[i]) return; const u = smooth(on[i], on[i] + 700, now), tw = 0.8 + 0.2 * Math.sin(now * 0.004 + i * 1.7); sang(c, x, y, 70 * u, '255,226,160', 0.7 * tw); starAt(c, x, y, 7 * u * tw + 1, u); });
}
function giuAm() { if (!ac) return null; const t = ac.currentTime, g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.6); g.connect(verb || master);
  const os = [60, 64, 67].map((m) => { const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = 440 * Math.pow(2, (m - 69) / 12); o.connect(g); o.start(t); return o; }); return { g, os }; }
function giuTat(h) { if (!h) return; const t = ac.currentTime; h.g.gain.cancelScheduledValues(t); h.g.gain.setValueAtTime(h.g.gain.value, t); h.g.gain.linearRampToValueAtTime(0.0001, t + 0.8); h.os.forEach((o) => o.stop(t + 0.9)); }

SC.giai9 = {
  enter() {
    if (typeof BGD === 'undefined' || !BGD) bakeDua();
    Object.assign(GM, { t0: performance.now(), pha: 'vao', x: 900, y: 712, run: 1, do: 0, giu: 0, keo: null, bay: 0, troi: 0, sao: [], em: 1060, cuoiT: 0, lui: 0, tat: 0, am: null, bx: 800, by: 280, troiT: 0, camOn: 0, thi: 0, ongDi: 0, bay: 0, keoX: 0, keoY: 0 });
    J.ho = []; J.noi = null; hoLoad(); keLoad(['MT-10', 'MT-11']);
    (async () => {
      await waitMs(900); await keP('MT-10'); await waitMs(500);
      GM.thi = performance.now(); if (typeof thiThao === 'function') thiThao(2.6);
      await waitMs(3400);
      GM.ongDi = performance.now(); await waitMs(1600);
      noi('Ngốc quá đi mất…', 'ong', 2200); await waitMs(2500);
      noi('Không có bóng đêm của cậu làm nền, thì ngôi sao trên kia biết treo vào đâu cho sáng?', 'ong', 4400); await waitMs(4700);
      noi('Đừng trốn trong gáy sách nữa, lên làm bầu trời với tụi ta nào.', 'ong', 3600); await waitMs(3900);
      // giọt mực vẫn còn sợ: lùi lại khi đèn của anh rọi tới; anh hạ đèn xuống
      GM.lui = performance.now(); giotMuc(0.06); await waitMs(1400); GM.tat = performance.now(); await waitMs(1200);
      GM.pha = 'do'; hints(['chạm và giữ vào giọt mực', 'giữ yên một lúc, để bé tím dỗ nó'], 2);
    })();
  },
  leave() { hintsOff(); giuTat(GM.am); GM.am = null; },
  draw(c, now, dt) {
    const T = now - GM.t0;
    c.drawImage(BGD.troi, 0, 0); cucQuang(c, now, 0.4 + 0.4 * GM.troi);
    veTroiMoi(c, now, GM.troi);
    veSao8(c, now);
    c.drawImage(BGD.xa, -900, 40); suong(c, 'xa', 420, 260, 0.004, 0.5, now); c.drawImage(BGD.doi, -400, 60); c.drawImage(BGD.dat, -600, 0);
    // xe trượt nghỉ bên trái, các bạn đứng nhìn
    drawDoi(c, 150, 712, 0.5, now, { lac: 3, cuu: 1, cho: 1, chuot: 1, ong: false, do: { sao: 1, lua: 1, thong: 1, bao: 1 } });
    // ông già Noel bước lại gần giọt mực rồi ngồi xổm
    const di = GM.ongDi ? smooth(GM.ongDi, GM.ongDi + 1500, now) : 0, ox = lerp(600, 720, di);
    const vui = GM.cuoiT && now < GM.cuoiT;
    cu(c, ox, 712, { nhay: vui ? Math.abs(Math.sin(now * 0.02)) * 6 : 0, cao: 170 }, (c2) => drawOng(c2, 0, 0, 0.82, { look: 0.6, nhin: 0.8, step: di > 0 && di < 1 ? now * 0.01 : 0, bieu: vui ? null : GM.troi > 0 ? null : 'buon', cuoi: vui }));
    J.ongXY = [ox, 500];
    // giọt mực
    const lui = GM.lui ? smooth(GM.lui, GM.lui + 900, now) * (1 - (GM.do > 0.2 ? 1 : 0)) : 0;
    const yen = clamp(GM.do, 0, 1), gx = GM.keo ? GM.keo[0] : GM.x - lui * 50, gy = GM.keo ? GM.keo[1] + 40 : GM.y;
    if (!GM.bay) {
      if (GM.keo || GM.pha === 'keo') { // vệt mực nối từ đất lên theo tay kéo
        const d = Math.max(0, GM.y - gy); if (d > 10) { const n = 18; for (let i = 0; i < n; i++) { const u = i / n, x = lerp(GM.x, gx, u) + Math.sin(u * 6 + now * 0.006) * 14 * (1 - u), y = lerp(GM.y, gy - 20, u), r2 = lerp(14, 3, u); c.globalAlpha = 0.25 + 0.5 * (1 - u); c.fillStyle = '#05060b'; c.beginPath(); c.ellipse(x, y, r2, r2 * 1.3, 0, 0, 6.283); c.fill(); } c.globalAlpha = 1; c.fillStyle = '#05060b'; c.beginPath(); c.ellipse(GM.x, GM.y, 40, 7, 0, 0, 6.283); c.fill(); }
      }
      veGiot(c, gx, gy, 1.15, now, { run: GM.run * (1 - yen), gan: 1 - yen, yen: yen > 0.95 ? 1 : 0, nhin: GM.pha === 'keo' ? 0 : 0.8 });
      if (GM.pha === 'keo' && !GM.keo) { const p = 0.5 + 0.5 * Math.sin(now * 0.006); c.save(); c.globalAlpha = 0.5 + 0.4 * p; for (let i = 0; i < 3; i++) inkLine(c, [[GM.x - 12, GM.y - 120 - i * 34 - p * 10], [GM.x, GM.y - 134 - i * 34 - p * 10], [GM.x + 12, GM.y - 120 - i * 34 - p * 10]], 3, 'rgba(255,226,170,.8)', i, false); c.restore(); }
    }
    // lời thì thầm của giọt mực
    if (GM.thi) { const u = (now - GM.thi) / 3600; if (u < 1) text(c, '…sáng lên rồi… sẽ chẳng còn chỗ cho tôi…', 900, 560, 34, Math.min(1, u * 4, (1 - u) * 4) * 0.9, 'center', '170,255,200', SERIF); }
    if (GM.camOn) { const u = (now - GM.camOn) / 3600; if (u < 1) text(c, '…cảm ơn.', GM.bx, GM.by + 80, 40, Math.min(1, u * 4, (1 - u) * 4), 'center', '220,230,255', SERIF); }
    // bé tím: đi tới, quỳ xuống, đưa tay ra
    const dang = GM.pha === 'do' && GM.giu, toi = GM.pha !== 'vao' && GM.pha !== 'do' ? 1 : 0;
    GM.em = lerp(GM.em, dang || toi || GM.do > 0.05 ? 975 : 1060, 0.04); const kn = clamp((1060 - GM.em) / 85, 0, 1) * (GM.bay ? 0 : 1);
    const bEm = vui ? 'cuoi' : GM.bay ? 'ngac' : GM.do > 0.6 ? 'cuoi' : GM.lui ? 'buon' : 'lo';
    cu(c, GM.em, 712, { nhay: vui ? Math.abs(Math.sin(now * 0.012)) * 14 : 0, cao: 62 }, (c2) => drawEm(c2, 0, 0, 0.66, { look: -0.7, nhin: GM.bay ? 0 : -0.9, kneel: kn, armDir: -1, bieu: bEm, step: Math.abs(GM.em - 975) > 6 && Math.abs(GM.em - 1060) > 6 ? now * 0.012 : 0 }));
    if (dang || (GM.do > 0 && GM.pha === 'do')) { sang(c, GM.em - 50, 660, 90 + 40 * GM.do, '200,160,255', 0.4 + 0.3 * GM.do); for (let i = 0; i < 4; i++) { const u = ((now * 0.0008 + i / 4) % 1); lap(c, GM.em - 60 + Math.sin(i * 3 + u * 6) * 26, 680 - u * 90, 2, (1 - u) * 0.8, '220,190,255'); } }
    // bé hồng cầm đèn: hạ đèn xuống khi giọt mực sợ
    const ha = GM.tat ? smooth(GM.tat, GM.tat + 1000, now) : 0, nang = GM.troi > 0.5 ? smooth(GM.troiT + 1500, GM.troiT + 2500, now) : 0, hx = 1170;
    cu(c, hx, 712, { nhay: vui ? Math.abs(Math.sin(now * 0.012 + 1)) * 12 : 0, cao: 72 }, (c2) => drawAnh(c2, 0, 0, 0.66, { look: -0.7, nhin: -0.9, bieu: vui ? 'cuoi' : GM.lui && GM.do < 0.6 ? 'buon' : null }));
    const lx = hx - 38 * 0.66, ly = 712 - 46 * 0.66 + (ha - nang) * 18, sangDen = 1 - 0.65 * ha + 0.65 * nang * ha;
    inkLine(c, [[lx, 712 - 46 * 0.66], [lx - 10, ly + 12]], 8, INK, 1, false); inkLine(c, [[lx, 712 - 46 * 0.66], [lx - 10, ly + 12]], 5, '#ff9fb8', 2, false); drawLantern(c, lx - 11, ly + 32, 0.8, P9.pink, sangDen);
    // giọt mực bay lên: vệt sáng rồi tan thành trời
    if (GM.bay) { const u = smooth(GM.bay, GM.bay + 1400, now); if (u < 1) { c.save(); c.globalAlpha = 1 - u; veGiot(c, lerp(GM.keoX || 900, GM.bx, u), lerp(GM.keoY || 500, GM.by, u), 0.9 * (1 - u * 0.6), now, { yen: 1 }); c.restore(); }
      if (u > 0.9 && !GM.troiT) { GM.troiT = now; } }
    if (GM.troiT) GM.troi = smooth(GM.troiT, GM.troiT + 3500, now);
    bui(c, now, 18, 0, 120, W, 600, '255,220,160', 0.6, 50);
    for (let q = 0; q < 50; q++) { const sx = ((q * 137) % W), sy = ((q * 211 + now * 0.02 * (1 + (q % 4) * 0.2)) % (H + 40)) - 20; c.globalAlpha = 0.25 + (q % 3) * 0.12; paint(c, curve(oval(sx + Math.sin(now * 0.001 + q) * 20, sy, 1.6 + (q % 3), 1.6 + (q % 3), 6), true, 2), '#eef2ff'); } c.globalAlpha = 1;
    darkness(c, 0.3 - 0.12 * GM.troi, [{ x: lx - 11, y: ly + 20, r: 300 * sangDen + 60, a: 0.7 }, { x: GM.em - 40, y: 640, r: 220 + 120 * GM.do, a: 0.6 }, { x: 150, y: 680, r: 260, a: 0.6 }, { x: ox, y: 600, r: 220, a: 0.5 }, { x: 800, y: 280, r: 600 * GM.troi, a: 0.6 }], '8,8,24');
    veHo(c, now); veNoi(c, now);
    vignette(c, 0.55); grain(c, 0.4);
    // giữ tay: bé tím dỗ dần dần
    if (GM.pha === 'do') { GM.do = clamp(GM.do + (GM.giu ? dt / 2.8 : -dt / 8), 0, 1); GM.run = 1;
      if (GM.do >= 1) { GM.pha = 'yen'; hintsOff(); giuTat(GM.am); GM.am = null; glass(ac.currentTime, 79, 0.05, 2.4, 0.8); glass(ac.currentTime + 0.3, 84, 0.04, 2.4, 0.8);
        (async () => { noi('Đấy… nó thôi run rồi.', 'ong', 2200); await waitMs(2600); GM.pha = 'keo'; hints(['kéo giọt mực lên trời', 'đặt ngón tay lên giọt mực, rồi kéo thật cao lên trên'], 2); })(); } }
  },
  down(p) {
    if (GM.pha === 'do' && dist(p, [GM.x, GM.y - 40]) < 170) { GM.giu = 1; if (!GM.am) GM.am = giuAm(); return; }
    if (GM.pha === 'keo' && dist(p, [GM.x, GM.y - 40]) < 150) { GM.keo = [p[0], p[1]]; whoosh(0); }
  },
  move(p) {
    if (GM.pha === 'keo' && GM.keo) { GM.keo = [clamp(p[0], 500, 1100), Math.min(GM.y - 40, p[1])]; if (GM.keo[1] < 300) thaLen(); }
  },
  up() {
    if (GM.pha === 'do') { GM.giu = 0; giuTat(GM.am); GM.am = null; }
    if (GM.pha === 'keo' && GM.keo) { if (GM.keo[1] < 430) thaLen(); else GM.keo = null; }
    return true;
  },
};
async function thaLen() {
  if (GM.pha !== 'keo') return; GM.pha = 'bay'; hintsOff();
  GM.keoX = GM.keo[0]; GM.keoY = GM.keo[1] + 40; GM.keo = null; GM.bay = performance.now(); GM.bx = 800; GM.by = 220; whoosh(1);
  if (ac) { const t = ac.currentTime; tone(t, 220, 880, 0.05, 1.4, 'sine', verb || master); burst(t, 1.6, 'highpass', 3000, 0.5, 0.05); }
  await waitMs(1800);
  // tám vì sao kỷ niệm sáng dần, nối thành cuốn sách mở
  const NOT = [72, 74, 76, 79, 81, 79, 76, 84];
  for (let i = 0; i < 8; i++) { GM.sao[i] = performance.now(); if (ac) glass(ac.currentTime, NOT[i], 0.05, 2.8, 0.8); await waitMs(FAST ? 50 : 650); }
  GM.camOn = performance.now(); await waitMs(3000);
  GM.cuoiT = performance.now() + 4200; lucLac(1); hoHo(800, 420, 0.8, 'tram');
  noi('Đấy. Giờ thì cậu là phần đẹp nhất của đêm nay.', 'ong', 3200); await waitMs(3600);
  await keP('MT-11'); LUU.set('j6', Date.now());
  if (SC.lau9) go('lau9', 1800); else go('chuong9', 1600);
}
