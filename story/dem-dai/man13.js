'use strict';
// TRANG THỨ CHÍN · ĐOẠN THỬ: KẺ KHÉP TRANG XUẤT HIỆN (?vao=khep9)
// Cuốn sách mở trên bàn, ông già Noel và hai bé đứng trên trang phải, khúc gỗ Yule cháy ở trang trái.
// Ông cười HÔ HÔ HÔ → mọi tiếng tắt lịm, chữ HÔ rũ thành mực → chữ trên hai trang chảy ngược về gáy
// → lửa Yule hoá xanh lục lạnh → mực dâng lên thành một bóng cao gầy → tự viết lên trang trắng.

const KK = { t0: 0, chay: false, cham: 0, xong: 0, chu: null, giot: [], tieng: null };
const T_KK = { ho: 1200, im: 3000, chay: 4200, lua: 8200, day: 9200, cao: 14000, viet: 15000, viet2: 18200, noi1: 21500, noi2: 25500, ong: 30000, het: 34000 };
// giấy có vân: sợi giấy + chấm ố, vẽ sẵn
let VAN = null;
function vanGiay() {
  if (VAN) return VAN; const [cv, x] = layer(256, 256); seed = 77;
  for (let i = 0; i < 260; i++) { const px = rnd() * 256, py = rnd() * 256, l = 4 + rnd() * 14, a = rnd() * 6.28; x.strokeStyle = rnd() > 0.5 ? 'rgba(90,60,30,.10)' : 'rgba(255,250,235,.16)'; x.lineWidth = 0.6 + rnd(); x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
  for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(120,80,40,${0.03 + rnd() * 0.05})`; x.beginPath(); x.arc(rnd() * 256, rnd() * 256, 2 + rnd() * 10, 0, 6.283); x.fill(); }
  VAN = cv; return cv;
}
// các dòng chữ viết tay (nét nguệch ngoạc như chữ thảo nhìn xa, không đọc được) trên hai trang
function lapChu() {
  const out = []; seed = 31;
  for (const side of [-1, 1]) for (let r = 0; r < 11; r++) {
    const y = 160 + r * 46; if (side === 1 && r > 6) continue;
    const xa = SX + side * 60, xb = SX + side * (420 - rnd() * 120), pts = [];
    for (let x = 0; x <= 1; x += 0.012) { const xx = lerp(xa, xb, x), w = Math.sin(x * 90 + r) * 7 + Math.sin(x * 37 + r * 2) * 4; pts.push([xx, y + w * (0.6 + 0.4 * Math.sin(x * 13))]); }
    out.push({ pts, side, r, y, tre: (side === 1 ? 0 : 400) + r * 160 + rnd() * 200, hong: rnd() > 0.75 });
  }
  return out;
}
// lửa: màu chạy từ vàng ấm sang xanh lục lạnh (k = 0..1)
function luaYule(c, x, y, s, now, k) {
  const mix = (a, b) => a.map((v, i) => Math.round(lerp(v, b[i], k)));
  const ngoai = mix([255, 150, 60], [90, 255, 150]), trong = mix([255, 236, 170], [210, 255, 220]);
  sang(c, x, y - 30 * s, 260 * s, ngoai.join(','), 0.9 - k * 0.3);
  blob(c, [[x - 46 * s, y], [x + 46 * s, y - 4 * s], [x + 48 * s, y + 16 * s], [x - 44 * s, y + 18 * s]], '#6a4630', 2.4, INK, 2, 3);
  c.save();
  for (let i = 0; i < 4; i++) { const f = 0.8 + 0.2 * Math.sin(now * 0.02 + i * 2), h = (110 - Math.abs(i - 1.5) * 26) * s * f * (1 - k * 0.25), dx = (i - 1.5) * 14 * s;
    const p = new Path2D(); p.moveTo(x + dx - 14 * s, y); p.quadraticCurveTo(x + dx - 16 * s, y - h * 0.5, x + dx + Math.sin(now * 0.006 + i) * 6, y - h); p.quadraticCurveTo(x + dx + 16 * s, y - h * 0.5, x + dx + 14 * s, y); p.closePath();
    const g = c.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, `rgba(${trong.join(',')},.0)`); g.addColorStop(0.35, `rgba(${trong.join(',')},.95)`); g.addColorStop(0.7, `rgba(${ngoai.join(',')},1)`); g.addColorStop(1, `rgba(${mix([200, 60, 20], [20, 120, 70]).join(',')},1)`); c.fillStyle = g; c.fill(p); }
  c.restore();
}
// Kẻ Khép Trang: bóng trùm mũ cao gầy bằng mực, khoác áo kết từ những trang kỷ niệm bị nuốt; trồi lên từ khe gáy
function keKhep(c, x, day, k, now, mo) {
  if (k <= 0.001) return;
  const HH = 470, top = day - HH, lay = (i) => Math.sin(now * 0.0013 + i) * 7;
  // vũng mực loang quanh chân
  c.fillStyle = '#05050a'; c.fill(poly(curve(oval(x, day + 2, 60 + 120 * Math.min(1, k * 2), 12 + 6 * k, 16, 0.25, 3), true, 4)));
  c.save(); c.beginPath(); c.rect(0, 0, W, day + 2); c.clip(); c.translate(0, (1 - ease(k)) * (HH + 40));
  // thân áo: vai rộng, vạt loe, mép dưới rách tua rua nhỏ giọt
  const vai = top + 120, mep = []; for (let i = 0; i <= 16; i++) { const u = i / 16, xx = lerp(x + 150, x - 150, u); mep.push([xx + lay(i) * 0.4, day + (i % 2 ? -18 : 6) + Math.sin(now * 0.002 + i) * 5]); }
  const trai = [[x - 24, top + 70], [x - 70, vai - 20], [x - 112, vai + 10 + lay(1) * 0.3], [x - 122, vai + 150], [x - 142 + lay(2), day - 110]];
  const phai = [[x + 142 + lay(3), day - 110], [x + 122, vai + 150], [x + 112, vai + 10 + lay(4) * 0.3], [x + 70, vai - 20], [x + 24, top + 70]];
  const ao = [...trai, ...mep.slice().reverse(), ...phai];
  const tc = curve(ao, true, 4); const ga = c.createLinearGradient(x - 150, 0, x + 150, 0); ga.addColorStop(0, '#030307'); ga.addColorStop(0.5, '#10131c'); ga.addColorStop(1, '#030307'); c.fillStyle = ga; c.fill(poly(tc));
  // mũ trùm nhọn, lòng mũ tối hơn
  const mu = curve([[x - 74, vai - 6], [x - 62, top + 50], [x - 30, top + 8], [x + 6 + lay(5) * 0.4, top - 30], [x + 34, top + 14], [x + 64, top + 54], [x + 74, vai - 6]], true, 5);
  c.fillStyle = '#07080e'; c.fill(poly(mu)); const long = curve(oval(x, top + 74, 34, 50, 14, 0.06, 2), true, 4); c.fillStyle = '#000'; c.fill(poly(long));
  // gân lục: từ vết nứt toả xuống như rễ, nhịp như mạch đập
  const dap = 0.5 + 0.5 * Math.sin(now * 0.0035);
  within(c, tc, () => { c.save(); c.globalCompositeOperation = 'lighter'; seed = 12;
    for (let i = 0; i < 7; i++) { let px = x + (rnd() - 0.5) * 30, py = vai - 10; const pts = [[px, py]]; const goc = (i - 3) * 0.22; for (let k2 = 0; k2 < 12; k2++) { px += Math.sin(goc + Math.sin(k2 * 1.7 + i + now * 0.0012) * 0.5) * 22; py += 26; pts.push([px, py]); }
      inkLine(c, pts, 2.4, `rgba(110,255,170,${(0.18 + 0.4 * dap) * mo})`, i); }
    c.restore(); });
  // áo choàng: những trang giấy cháy mép, còn dòng chữ của các chương cũ, rủ từ vai, bay nhẹ
  seed = 40; for (let i = 0; i < 9; i++) { const side = i % 2 ? 1 : -1, bx = x + side * (40 + (i >> 1) * 22), by = vai - 4 + (i >> 1) * 6, w = 34 + rnd() * 16, h = 110 + rnd() * 120, rot = side * (0.08 + rnd() * 0.15) + Math.sin(now * 0.0012 + i) * 0.06;
    c.save(); c.translate(bx, by); c.rotate(rot);
    const tr = [[-w / 2, 0], [w / 2, 0], [w / 2 - 2, h * 0.7], [w / 2 - 8, h], [w * 0.1, h - 16], [-w * 0.2, h + 6], [-w / 2 + 2, h - 20]];
    const gp = c.createLinearGradient(0, 0, 0, h); gp.addColorStop(0, '#2a241e'); gp.addColorStop(0.35, '#6e5e46'); gp.addColorStop(0.85, '#9a8866'); gp.addColorStop(1, '#3a2818'); c.fillStyle = gp; c.fill(poly(tr));
    within(c, tr, () => { for (let r = 0; r < 6; r++) { const yy = h * 0.3 + r * 14; inkLine(c, Array.from({ length: 8 }, (_, q) => [-w / 2 + 5 + q * (w - 10) / 7, yy + Math.sin(q * 2 + r + i) * 2]), 1.1, 'rgba(40,24,16,.55)', r + i); } });
    inkLine(c, tr.concat([tr[0]]), 1.4, '#1a120c', i, false); c.restore(); }
  // tay dài như cành khô, ngón mảnh vươn ra trang phải
  const vu = 0.6 + 0.4 * Math.sin(now * 0.001);
  const tay = curve([[x + 96, vai + 30], [x + 170, vai + 70], [x + 240, vai + 60 + lay(6) * 0.5], [x + 300, vai + 90 * vu]], false, 6); inkLine(c, tay, 16, '#05060b', 3); 
  const [hx, hy] = tay[tay.length - 1]; for (let f = 0; f < 4; f++) inkLine(c, curve([[hx, hy], [hx + 26 + f * 4, hy - 10 + f * 10], [hx + 52 + f * 6, hy - 4 + f * 16 + lay(f + 8) * 0.4]], false, 4), 4, '#05060b', f);
  const tay2 = curve([[x - 96, vai + 30], [x - 150, vai + 110], [x - 160, vai + 190 + lay(9) * 0.5]], false, 6); inkLine(c, tay2, 14, '#05060b', 5);
  // mặt: không có mặt, chỉ vết nứt dọc sáng lục như mép sách sắp khép
  const fy = top + 74, nl = 44 * mo; sang(c, x, fy, 140 * mo, '110,255,170', 0.9 * (0.6 + 0.4 * dap));
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(210,255,225,${0.95 * mo})`; c.beginPath(); c.moveTo(x + 1, fy - nl * 0.6); c.quadraticCurveTo(x + 6, fy, x - 1, fy + nl * 0.6); c.quadraticCurveTo(x - 5, fy, x + 1, fy - nl * 0.6); c.fill(); c.restore();
  // khói mực bốc từ vai
  for (let i = 0; i < 8; i++) { const u = ((now * 0.0003 + i / 8) % 1), r = 12 + u * 40, sx = x + (i % 2 ? 1 : -1) * (60 + u * 50); c.globalAlpha = (1 - u) * 0.28; c.fillStyle = '#06070c'; c.fill(poly(curve(oval(sx + Math.sin(u * 6 + i) * 20, vai - 20 - u * 160, r, r * 0.6, 10, 0.25, i), true, 4))); } c.globalAlpha = 1;
  // giọt mực rơi từ vạt
  for (let i = 0; i < 7; i++) { const u = ((now * 0.0007 + i / 7) % 1); c.fillStyle = `rgba(4,4,8,${1 - u * 0.5})`; c.beginPath(); c.ellipse(x - 120 + i * 40, day - 10 + u * 30, 3.5, 6, 0, 0, 6.283); c.fill(); }
  c.restore();
  return [hx + 60, hy];
}
// âm: tắt lịm, ù trầm, giọt mực, tiếng thì thào
function amIm() { if (!ac) return; const t = ac.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(0.0001, t + 0.06); master.gain.setValueAtTime(0.0001, t + 1.4); master.gain.linearRampToValueAtTime(1, t + 1.5); }
function amU() {
  if (!ac) return; const t = ac.currentTime, g2 = ac.createGain(); g2.gain.setValueAtTime(0, t); g2.gain.linearRampToValueAtTime(0.09, t + 4); g2.connect(master);
  const os = [41, 55, 55.6, 82.4].map((f) => { const o = ac.createOscillator(); o.type = f > 60 ? 'triangle' : 'sine'; o.frequency.value = f; const gg = ac.createGain(); gg.gain.value = f > 60 ? 0.25 : 0.6; o.connect(gg).connect(g2); o.start(t); return o; });
  const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 0.15; lg.gain.value = 0.04; lfo.connect(lg).connect(g2.gain); lfo.start(t);
  KK.tieng = { g2, os: [...os, lfo] };
}
function amTat(sec = 2) { if (!KK.tieng || !ac) return; const t = ac.currentTime; KK.tieng.g2.gain.setTargetAtTime(0, t, sec / 3); const os = KK.tieng.os; setTimeout(() => os.forEach((o) => { try { o.stop(); } catch (e) {} }), sec * 1000 + 300); KK.tieng = null; }
function giotMuc(g0 = 0.05) { if (!ac) return; const t = ac.currentTime, f = 900 + Math.random() * 700; tone(t, f, f * 0.45, g0, 0.18, 'sine', verb || master, 0.002); }
function thiThao(dur = 2.4) { if (!ac) return; burst(ac.currentTime, dur, 'bandpass', 1800, 6, 0.05, verb || master); burst(ac.currentTime + 0.1, dur * 0.8, 'bandpass', 700, 4, 0.04, verb || master); }

function dienKK(c, t, now) {
  const T = T_KK, trong = (a, b2) => KK.chay && t >= T[a] && (b2 ? t < T[b2] : true);
  const cuoi = KK.chay && t > 300 && t < T.im, dongCung = trong('im', 'chay'), so = trong('lua'), day = smooth(T.day, T.day + 2200, t);
  const lui = day * 50, che = smooth(T.ong - 300, T.ong + 700, t), nap = smooth(T.day + 600, T.day + 1600, t) * (1 - che * 0.4);
  const nhinChu = trong('viet', 'noi1'), dauNgay = (k) => (cuoi ? Math.abs(Math.sin(now * 0.012 + k)) * 12 : 0);
  // bé tím: cười → khựng → lo → giật mình → nép sau lưng bé hồng, thỉnh thoảng ló ra nhìn
  const loRa = trong('noi1', 'ong') ? Math.max(0, Math.sin((t - T.noi1) * 0.0012)) * 22 : trong('ong') ? 14 : 0;
  const ex = 1210 + lui * 1.1 - nap * 34 + loRa, bEm = cuoi ? 'cuoi' : dongCung ? 'ngac' : trong('chay', 'lua') ? 'lo' : so ? 'so' : null;
  cu(c, ex, 722, { nhay: dauNgay(1), nen: dongCung ? -0.06 : 0, nghieng: day * 0.1 - (trong('chay', 'lua') ? 0.06 : 0), run: so ? 1.2 : trong('chay') ? 0.4 : 0, giat: KK.chay ? (t < T.lua ? (t >= T.im + 150 ? KK.t0 + T.im + 150 : 0) : KK.t0 + T.lua) : 0, cao: 62 }, (c2) => drawEm(c2, 0, 0, 0.6, { look: nhinChu ? 0.5 : -0.6, nhin: nhinChu ? 0.8 : -0.8, bieu: bEm, lit: 0.2 }));
  // bé hồng: cười → khựng → lo → giật mình → đứng chắn trước em, quyết tâm
  const bAnh = cuoi ? 'cuoi' : dongCung ? 'ngac' : trong('chay', 'lua') ? 'lo' : trong('lua', 'noi1') ? 'so' : so ? 'gan' : null;
  cu(c, 1150 + lui * 0.7, 718, { nhay: dauNgay(2), nen: dongCung ? -0.05 : trong('noi1') ? 0.05 : 0, nghieng: day * 0.06 - (trong('noi1') ? 0.04 : 0), run: trong('lua', 'noi1') ? 0.8 : 0, giat: KK.chay ? (t < T.lua ? (t >= T.im ? KK.t0 + T.im : 0) : KK.t0 + T.lua + 120) : 0, cao: 70 }, (c2) => {
    drawAnh(c2, 0, 0, 0.62, { look: nhinChu ? 0.5 : -0.6, nhin: nhinChu ? 0.8 : -0.8, bieu: bAnh });
    const [lx, ly] = [-38 * 0.62, -46 * 0.62]; inkLine(c2, [[lx, ly], [lx - 10, ly + 12]], 8, INK, 1, false); inkLine(c2, [[lx, ly], [lx - 10, ly + 12]], 5, '#ff9fb8', 2, false); drawLantern(c2, lx - 11, ly + 30, 0.7, P9.pink, 1);
  });
  // ông già Noel: cười rung bụng → đông cứng → ngơ ngác nhìn quanh → giật lùi, há miệng → bước lên che hai đứa, quyết tâm
  const bOng = cuoi ? null : dongCung ? 'ngac' : trong('chay', 'day') ? 'lo' : trong('day', 'viet') ? 'ngac' : trong('viet', 'ong') ? 'lo' : trong('ong') ? 'gan' : null;
  const quanh = trong('chay', 'day') ? Math.sin((t - T.chay) * 0.0022) * 0.8 : -0.6;
  cu(c, 1030 + lui * 0.4 - che * 70, 720, { nhay: cuoi ? Math.abs(Math.sin(now * 0.02)) * 6 : 0, nen: cuoi ? Math.sin(now * 0.04) * 0.03 : che * 0.05, nghieng: day * 0.07 * (1 - che) - che * 0.05, run: trong('day', 'viet') ? 0.6 : 0, giat: KK.chay && t >= T.day ? KK.t0 + T.day + 300 : 0, cao: 170 }, (c2) => drawOng(c2, 0, 0, 0.9, { look: quanh, nhin: quanh, cuoi, bieu: bOng, vay: trong('ong') ? 1 : 0 }));
}
Object.assign(KE_CHU, { 'MT-00': 'Tiếng cười ấy vang khắp con phố… rồi cả con phố bỗng nhỏ lại, phẳng lại, thành một trang giấy nằm trong cuốn sách cũ.', 'MT-01': 'Đêm dài nhất chưa từng kết thúc.', 'MT-02': 'Không ai được sang trang.' });
SC.khep9 = {
  enter() { Object.assign(KK, { t0: 0, chay: false, xong: 0, chu: lapChu(), dau: {}, mach: V.prev === 'pho9' }); J.ho = []; J.noi = null; hoLoad(); keLoad(['MT-00', 'MT-03']);
    if (KK.mach) (async () => { await keP('MT-00'); Object.assign(KK, { t0: performance.now(), chay: true }); })(); else hints(['chạm để bắt đầu'], 1); },
  leave() { hintsOff(); amTat(0.5); },
  draw(c, now) {
    const t = KK.chay ? now - KK.t0 : 0, at = (k) => KK.chay && t >= T_KK[k], once = (k, fn) => { if (at(k) && !KK.dau[k]) { KK.dau[k] = 1; fn(); } };
    const kLua = smooth(T_KK.lua, T_KK.lua + 1600, t), kDay = smooth(T_KK.day, T_KK.cao, t), kXanh = Math.max(kLua * 0.8, kDay);
    // bàn gỗ tối, cuốn sách mở
    c.fillStyle = '#0c0a12'; c.fillRect(0, 0, W, H);
    const gb = c.createRadialGradient(800, 520, 100, 800, 520, 900); gb.addColorStop(0, '#2a1e1a'); gb.addColorStop(1, '#0a0810'); c.fillStyle = gb; c.fillRect(0, 0, W, H);
    paint(c, curve([[SX - PW - 40, PY0 - 10], [SX + PW + 40, PY0 - 10], [SX + PW + 46, PY1 + 30], [SX - PW - 46, PY1 + 30]], true, 4), '#3a1a1c');
    drawPage(c, -1); drawPage(c, 1);
    const pat = c.createPattern(vanGiay(), 'repeat'); c.save(); c.globalAlpha = 0.9; c.fillStyle = pat; c.fill(poly(pageShape(-1))); c.fill(poly(pageShape(1))); c.restore();
    // chữ trên trang: bình thường mực nâu (vài dòng mực hồng của anh); tới lúc thì đen lại, chảy ngược về gáy
    for (const L of KK.chu) {
      const u = ease(smooth(T_KK.chay + L.tre, T_KK.chay + L.tre + 1800, t)), den = smooth(T_KK.chay + L.tre - 600, T_KK.chay + L.tre, t);
      if (u >= 1) continue;
      const pts = L.pts.map(([x, y], i) => { const lag = clamp(u * 1.6 - (Math.abs(x - SX) / 500) * 0.6, 0, 1); return [lerp(x, SX + L.side * 4, ease(lag)), lerp(y, Math.max(PY0 + 40, Math.min(PY1 - 40, y)) + (y < 450 ? 1 : -1) * lag * 30, lag)]; });
      const col = L.hong ? `rgba(${Math.round(lerp(217, 8, den))},${Math.round(lerp(96, 8, den))},${Math.round(lerp(127, 14, den))},${1 - u * 0.4})` : `rgba(${Math.round(lerp(58, 6, den))},${Math.round(lerp(42, 6, den))},${Math.round(lerp(34, 12, den))},${1 - u * 0.4})`;
      inkLine(c, pts, 2.2 + den * 1.2, col, L.r);
    }
    // vệt mực đọng ở gáy, dày dần
    const vg = smooth(T_KK.chay + 800, T_KK.day + 800, t); if (vg > 0) { c.fillStyle = 'rgba(6,6,12,.9)'; inkLine(c, [[SX, PY0 + 16], [SX + 1, (PY0 + PY1) / 2], [SX, PY1 - 8]], 3 + 7 * vg, 'rgba(6,6,12,.95)', 2, false); }
    // khúc gỗ Yule ở trang trái
    luaYule(c, 520, 700, 0.9, now, kLua);
    // ông và hai bé trên trang phải: diễn theo từng nhịp
    dienKK(c, t, now);
    // HÔ HÔ HÔ: lúc im thì chữ đông cứng giữa không trung rồi rũ thành mực
    if (KK.chay && t > T_KK.ho && t < T_KK.lua) {
      ['HÔ', 'HÔ', 'HÔ'].forEach((s, i) => { const xi = 940 + i * 110, yi = 420 - i * 40, ts = T_KK.ho + i * 350; if (t < ts) return;
        const r = smooth(T_KK.im, T_KK.im + 2600, t), col = `${Math.round(lerp(200, 8, r))},${Math.round(lerp(50, 8, r))},${Math.round(lerp(60, 14, r))}`;
        text(c, s, xi, yi + r * r * 260, 74 - r * 20, 1 - smooth(T_KK.im + 2000, T_KK.im + 3000, t), 'center', col, SERIF);
        if (r > 0.2) for (let k = 0; k < 3; k++) { const dy = ((t * 0.12 + k * 40 + i * 20) % 120); c.fillStyle = `rgba(6,6,12,${0.8 * (1 - dy / 120)})`; c.beginPath(); c.ellipse(xi - 20 + k * 20, yi + r * r * 260 + dy, 3, 5, 0, 0, 6.283); c.fill(); } });
    }
    // Kẻ Khép Trang dâng lên
    const hh = ease(kDay) * 470; const ngon = keKhep(c, SX, PY1 - 14, kDay, now, smooth(T_KK.cao - 2000, T_KK.cao, t));
    if (kDay > 0.3) { sang(c, 1080, 640, 260, '90,255,160', 0.25 * kDay); }
    // mực tự viết lên trang phải (chữ hiện dần như có ngòi bút vô hình)
    [['viet', 'Đêm dài nhất chưa từng kết thúc.', 250], ['viet2', 'Không ai được sang trang.', 318]].forEach(([k, s, y]) => {
      if (!at(k)) return; const u = clamp((t - T_KK[k]) / 2600, 0, 1);
      c.save(); c.beginPath(); c.rect(SX + 50, y - 50, 440 * u, 70); c.clip();
      text(c, s, SX + 270, y, 38, 0.95, 'center', '10,10,18', HAND); c.restore();
      if (u < 1) { const px = SX + 50 + 440 * u; inkLine(c, [[px, y - 6], [px + 12, y - 26]], 2, '#050508'); }
    });
    // tối dần, chỉ còn lửa và vết nứt
    darkness(c, 0.4 + 0.52 * kXanh, [{ x: 520, y: 660, r: 420 - kLua * 120, a: 0.9 }, { x: SX, y: PY1 - 14 - hh + 74, r: 260 * kDay, a: 0.55 }, { x: 1100, y: 640, r: 340, a: 0.6 - kXanh * 0.3 }, { x: SX + 270, y: 290, r: 320, a: at('viet') ? 0.6 : 0 }], kXanh > 0.3 ? '2,10,8' : '8,6,14');
    // hai mép trên dưới màn hình sẫm lại như bìa sách đang khép
    const khep = smooth(T_KK.noi2, T_KK.het, t) * 120; if (khep > 1) { c.fillStyle = '#030306'; c.fillRect(0, 0, W, khep); c.fillRect(0, H - khep, W, khep); }
    // lời nói
    if (KK.chay) {
      if (t > T_KK.noi1 && t < T_KK.noi2 + 200) text(c, 'Các ngươi thắp lửa, dựng cây, rồi vui vẻ khép cuốn sách lại…', 800, 860 - khep, 32, smooth(T_KK.noi1, T_KK.noi1 + 600, t) * (1 - smooth(T_KK.noi2 - 300, T_KK.noi2, t)), 'center', '170,255,200', SERIF);
      if (t > T_KK.noi2 && t < T_KK.ong + 200) text(c, 'Có bao giờ ngoái lại xem ai bị nhốt trong khe tối này không?', 800, 860 - khep, 32, smooth(T_KK.noi2, T_KK.noi2 + 600, t) * (1 - smooth(T_KK.ong - 300, T_KK.ong, t)), 'center', '170,255,200', SERIF);
      if (t > T_KK.ong && t < T_KK.het + 2000) text(c, 'Hai đứa… đứng sau lưng ta.', 800, 860 - khep, 34, smooth(T_KK.ong, T_KK.ong + 500, t), 'center', '255,226,200', HAND);
    }
    veHo(c, now); veNoi(c, now);
    vignette(c, 0.6 + kXanh * 0.2); grain(c, 0.5);
    if (KK.xong) { text(c, 'Còn tiếp…', 800, 470, 44, smooth(KK.xong, KK.xong + 1200, now), 'center', '200,255,220', SERIF); text(c, 'chạm để xem lại', 800, 530, 26, 0.6 * smooth(KK.xong + 1500, KK.xong + 2500, now), 'center', '220,220,230'); }
    // nhịp âm thanh theo thời gian
    once('ho', () => { hoHo(1040, 420, 0.8, 'to'); lucLac(0.6); });
    once('im', () => { amIm(); });
    once('chay', () => { amU(); });
    if (at('chay') && t < T_KK.cao && Math.random() < 0.03) giotMuc();
    once('lua', () => { if (ac) { tone(ac.currentTime, 420, 90, 0.08, 1.6, 'sawtooth', verb || master); burst(ac.currentTime, 1.2, 'lowpass', 300, 1, 0.12); } });
    once('day', () => { if (ac) burst(ac.currentTime, 5, 'lowpass', 120, 0.7, 0.18); });
    once('viet', () => { penScratch(2.4); });
    once('viet2', () => { penScratch(2.4); });
    once('noi1', () => thiThao(3)); once('noi2', () => thiThao(3.4));
    once('ong', () => { if (ac) glass(ac.currentTime, 64, 0.03, 3); });
    once('het', () => { amTat(3); if (KK.mach || SC.kho9) { KK.xong = 0; (async () => { await waitMs(1500); await keP('MT-03'); go('kho9', 1600); })(); } else KK.xong = now; });
  },
  up() {
    if (!KK.chay || KK.xong) { hintsOff(); Object.assign(KK, { t0: performance.now(), chay: true, xong: 0, chu: lapChu(), dau: {} }); J.ho = []; }
    return true;
  },
};
