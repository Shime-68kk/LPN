'use strict';
// TRANG THỨ CHÍN · CẢNH 6: CHẠY TRỐN THEO JINGLE BELLS (gắn vào màn đua dua9 ở man12.js)
// Kẻ Khép Trang đuổi sau lưng: một bức tường mực bám mép trái màn hình. Trong lúc chạm chuông theo nhịp:
//  · Quạ giấy xé lao tới → mỗi nhịp chạm trúng phát một vòng sóng chuông quét tan quạ ở gần.
//  · Rễ mực trồi lên phía trước → vuốt lên để ném quả cam sáng như sao.
//  · Tường sương tắt đèn trôi tới → giữ tay để lửa Yule bọc cả đội lao xuyên qua.
// Đoạn cuối bài: Kẻ Khép Trang trồi lên thật, thanh "vỏ mực lạnh" ba nấc. Ba đòn: khép bìa (giữ tay) · mưa chữ đen (vuốt lên)
// · nuốt nhạc (chạm ba vòng HÔ đỏ). Không bao giờ thua: chậm tay thì ông già Noel tự ra tay, chỉ kém đẹp hơn.

const CT = { quai: [], re: [], suong: [], cam: [], song: [], tuong: 0, khien: 0, giuT: 0, giu: false, dn: null, vuot: false, trum: null, mau: 3, ra: {}, toi: 0 };
const LCT = { // giây theo bài nhạc
  qua: [12, 16.5, 21, 29, 33, 37.5, 45, 49, 53.5, 61, 65],
  re: [25, 41, 57],
  suong: [31, 47, 63],
  trum: 69, don: [{ t: 73, k: 'khep' }, { t: 82, k: 'mua' }, { t: 91, k: 'nuot' }], vo: 99,
};
const DOI_X0 = 300, DOI_Y0 = 720;
function chienReset() { Object.assign(CT, { quai: [], re: [], suong: [], cam: [], song: [], tuong: 0, khien: 0, giu: false, dn: null, vuot: false, trum: null, mau: 3, ra: {}, toi: 0, lanDau: {} }); }
// bỏ nốt nhạc trong lúc đánh trùm để tay rảnh
function chienLocNot(notes) { return notes.filter((n) => !LCT.don.some((d) => n.t > d.t - 0.5 && n.t < d.t + 6)); }

// ---------- hình vẽ ----------
function veQua(c, x, y, s, now, k) { // quạ gấp từ trang sách xé: thân tam giác giấy có dòng chữ, mép cháy, mắt lục
  const v = Math.sin(now * 0.025 + k) * 0.6;
  c.save(); c.translate(x, y); c.scale(s, s);
  const canh = (d) => { c.save(); c.scale(1, d); const p = [[-6, 0], [18, -2], [-10, -40 - v * 20], [-24, -30 - v * 14]]; const g = c.createLinearGradient(0, 0, 0, -40); g.addColorStop(0, '#d8cbb0'); g.addColorStop(1, '#3a2e26'); c.fillStyle = g; c.fill(poly(p)); inkLine(c, p.concat([p[0]]), 1.4, '#1a120c', d, false); c.restore(); };
  canh(-1);
  const th = [[-34, 0], [26, -8], [40, 0], [26, 8]]; c.fillStyle = '#e4d6b8'; c.fill(poly(th)); within(c, th, () => { for (let i = 0; i < 3; i++) inkLine(c, [[-26, -3 + i * 3], [22, -5 + i * 3]], 0.8, 'rgba(40,24,16,.6)', i); });
  inkLine(c, th.concat([th[0]]), 1.6, '#1a120c', 3, false); paint(c, [[40, 0], [52, 3], [40, 4]], '#1a120c');
  sang(c, 30, -2, 14, '110,255,170', 0.8); c.fillStyle = '#9dffc0'; c.beginPath(); c.arc(30, -2, 2.4, 0, 6.283); c.fill();
  canh(1); c.restore();
}
function veRe(c, x, y, h, now, k) {
  h *= 1.5; // rễ mực: cụm gai đen cong trồi lên, gân lục
  for (let i = -1; i <= 1; i++) { const hh = h * (i ? 0.7 : 1), sw = Math.sin(now * 0.004 + i + k) * 10, pts = [[x + i * 22, y], [x + i * 26 + sw * 0.3, y - hh * 0.4], [x + i * 18 + sw, y - hh * 0.8], [x + i * 30 + sw * 1.4, y - hh]];
    inkLine(c, curve(pts, false, 6), 16 - Math.abs(i) * 4, '#05060b', i + k); c.save(); c.globalCompositeOperation = 'lighter'; inkLine(c, curve(pts, false, 6), 2, 'rgba(110,255,170,.45)', i + 9); c.restore();
    for (let g = 1; g < 4; g++) { const [px, py] = pts[g]; inkLine(c, [[px, py], [px + (g % 2 ? 14 : -14), py - 10]], 3, '#05060b', g); } }
  c.fillStyle = '#05060b'; c.beginPath(); c.ellipse(x, y, 60, 10, 0, 0, 6.283); c.fill();
}
function veTuongSuong(c, x, now, a) { // cột sương mực cuộn: lớp khói xám lục chồng nhau, lòng có đôi mắt lục; đèn nào chạm vào là tắt
  for (let i = 0; i < 12; i++) { const yy = 250 + i * 42, ox = Math.sin(now * 0.0015 + i * 1.3) * 34, r = 110 + Math.sin(now * 0.002 + i) * 20;
    const g = c.createRadialGradient(x + ox, yy, 4, x + ox, yy, r); g.addColorStop(0, `rgba(16,30,26,${0.75 * a})`); g.addColorStop(0.6, `rgba(30,48,44,${0.45 * a})`); g.addColorStop(1, 'rgba(30,48,44,0)'); c.fillStyle = g; c.fillRect(x + ox - r, yy - r, r * 2, r * 2); }
  for (let i = 0; i < 4; i++) { c.globalAlpha = 0.35 * a; inkLine(c, Array.from({ length: 7 }, (_, k) => [x - 90 + k * 30, 300 + i * 110 + Math.sin(k + now * 0.004 + i) * 14]), 2, 'rgba(160,220,200,.5)', i); } c.globalAlpha = a;
  const nhay = Math.sin(now * 0.003) > 0.93 ? 0.15 : 1;
  [-16, 16].forEach((d) => { sang(c, x + d, 470, 34, '110,255,170', 0.9); c.fillStyle = '#c8ffd8'; c.beginPath(); c.ellipse(x + d, 470, 6, 8 * nhay, 0, 0, 6.283); c.fill(); }); c.globalAlpha = 1;
}
function veTuongDuoi(c, now) { // tường mực đuổi sau lưng, bám mép trái; rút đi khi vỏ trùm vỡ
  const lui = CT.trum && CT.trum.vo ? smooth(CT.trum.vo, CT.trum.vo + 3000, now) : 0; if (lui >= 1) return;
  const w = (60 + CT.tuong * 120 + Math.sin(now * 0.002) * 10) * (1 - lui) - lui * 160;
  c.save(); const g = c.createLinearGradient(0, 0, w + 120, 0); g.addColorStop(0, 'rgba(3,4,8,1)'); g.addColorStop(0.7, 'rgba(3,4,8,.85)'); g.addColorStop(1, 'rgba(3,4,8,0)'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-20, -20); for (let y = -20; y <= H + 20; y += 30) c.lineTo(w + Math.sin(y * 0.02 + now * 0.003) * 30 + Math.sin(y * 0.05 - now * 0.005) * 14, y); c.lineTo(-20, H + 20); c.fill();
  c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const y0 = 120 + i * 150; inkLine(c, Array.from({ length: 6 }, (_, k) => [w * (k / 5) * 0.9, y0 + Math.sin(k * 1.7 + i + now * 0.002) * 30]), 1.6, `rgba(110,255,170,${0.18 + 0.12 * Math.sin(now * 0.004 + i)})`, i); }
  c.globalCompositeOperation = 'source-over';
  [[w * 0.45, 300, 0], [w * 0.35, 560, 2.1]].forEach(([ex, ey, ph]) => { const n = Math.sin(now * 0.0021 + ph) > 0.9 ? 0.12 : 1; [-9, 9].forEach((d) => { sang(c, ex + d, ey, 22, '110,255,170', 0.7); c.fillStyle = '#d0ffe0'; c.beginPath(); c.ellipse(ex + d, ey, 3.5, 5 * n, 0, 0, 6.283); c.fill(); }); });
  c.restore();
}
function veKhien(c, x, y, k, now) { // lửa Yule bọc cả đội
  if (k <= 0.01) return; sang(c, x + 220, y - 60, 380 * k, '255,170,70', 0.7 * k);
  c.save(); c.globalAlpha = 0.5 * k; c.strokeStyle = '#ffc46a'; c.lineWidth = 6; c.beginPath(); c.ellipse(x + 220, y - 60, 330 * k, 120 * k, 0, 0, 6.283); c.stroke();
  for (let i = 0; i < 18; i++) { const a = (i / 18) * 6.283 + now * 0.002, px = x + 220 + Math.cos(a) * 330 * k, py = y - 60 + Math.sin(a) * 120 * k, h = 18 + Math.sin(now * 0.02 + i) * 8; c.fillStyle = '#ffb04a'; c.beginPath(); c.moveTo(px - 7, py); c.quadraticCurveTo(px, py - h * 1.4, px + 7, py); c.fill(); }
  c.restore();
}
function veThanhMau(c, now) {
  const x = 520, y = 170, w = 560, k = CT.mauVe = lerp(CT.mauVe ?? 3, CT.mau, 0.08);
  text(c, 'vỏ mực lạnh', 800, y - 14, 24, 0.85, 'center', '170,255,200', SERIF);
  c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(x - 4, y, w + 8, 18);
  const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#0a3020'); g.addColorStop(1, '#3aff9a'); c.fillStyle = g; c.fillRect(x, y + 3, (w * k) / 3, 12);
  for (let i = 1; i < 3; i++) { c.fillStyle = '#000'; c.fillRect(x + (w * i) / 3 - 1, y, 3, 18); }
  inkLine(c, [[x - 4, y], [x + w + 4, y], [x + w + 4, y + 18], [x - 4, y + 18], [x - 4, y]], 2, '#c8ffd8', 1, false);
}

// ---------- âm ----------
function songChuong() { if (!ac) return; const t = ac.currentTime; [84, 88, 91].forEach((m, i) => glass(t + i * 0.02, m, 0.03, 1.2, 0.5)); }
function quaVo() { if (!ac) return; burst(ac.currentTime, 0.25, 'highpass', 2500, 0.8, 0.07); }
function camBay() { if (!ac) return; tone(ac.currentTime, 300, 1200, 0.05, 0.3, 'triangle'); }
function reVo() { if (!ac) return; const t = ac.currentTime; burst(t, 0.4, 'lowpass', 500, 1, 0.14); glass(t, 76, 0.04, 1.4); }
function luaBung() { if (!ac) return; burst(ac.currentTime, 0.8, 'bandpass', 600, 0.6, 0.1); }
function trumGam() { if (!ac) return; const t = ac.currentTime; tone(t, 70, 38, 0.16, 2.2, 'sawtooth', verb || master); burst(t, 2, 'lowpass', 180, 0.7, 0.2); }
function voVo() { if (!ac) return; const t = ac.currentTime; for (let i = 0; i < 8; i++) glass(t + i * 0.05, 72 + i * 3, 0.04, 2.4, 0.8); burst(t, 1.2, 'highpass', 1500, 0.6, 0.12); }

// ---------- cập nhật + vẽ mỗi khung (gọi từ dua9.draw) ----------
function chienVe(c, now, tg, dx, dy, dt) {
  if (!DU.mus || DU.phase === 'cho') return;
  if (DU.mus.s && DU.mus.s.playbackRate.value < 0.999) DU.m0 += dt * (1 - DU.mus.s.playbackRate.value); // nhạc bị nuốt chậm lại: giữ đồng hồ nhịp khớp bài
  const goc = (list, key) => { for (const t of LCT[key]) if (tg >= t && !CT.ra[key + t]) { CT.ra[key + t] = 1; list.push({ t0: now, t, k: Math.random() * 10 }); return true; } return false; };
  // sinh chướng ngại theo lịch
  if (goc(CT.quai, 'qua') && !CT.lanDau.qua) { CT.lanDau.qua = 1; noi('Quạ giấy! Cứ chạm chuông đúng nhịp, sóng chuông sẽ quét bay tụi nó!', 'ong', 2600); }
  for (const t of LCT.re) if (tg >= t - 1.2 && !CT.ra['bao' + t]) { CT.ra['bao' + t] = 1; noi(CT.lanDau.re ? 'Rễ mực! Ném cam!' : 'Rễ mực phía trước! Vuốt ngón tay lên để ném cam!', 'ong', 1800); if (!CT.lanDau.re) hints(['vuốt ngón tay lên trên'], 0.5); CT.lanDau.re = 1; }
  for (const t of LCT.re) if (tg >= t - 1 && !CT.ra['re' + t]) { CT.ra['re' + t] = 1; CT.re.push({ t0: now, t, k: Math.random() * 10 }); }
  for (const t of LCT.suong) if (tg >= t - 1.4 && !CT.ra['bao2' + t]) { CT.ra['bao2' + t] = 1; noi(CT.lanDau.suong ? 'Tường sương! Giữ tay!' : 'Tường sương tắt đèn! Giữ chặt ngón tay để lửa Yule bọc lấy cả đội!', 'ong', 2000); if (!CT.lanDau.suong) hints(['giữ ngón tay trên màn hình'], 0.5); CT.lanDau.suong = 1; }
  goc(CT.suong, 'suong');
  CT.tuong = lerp(CT.tuong, clamp(DU.truot * 0.12 - DU.trung * 0.04, 0, 1.6) + (CT.trum ? 0.6 : 0), 0.01);
  // khiên lửa
  const giuLau = CT.giu && now - CT.giuT > 320; CT.khien = lerp(CT.khien, giuLau ? 1 : 0, 0.12); veKhien(c, dx, dy, CT.khien, now);
  // sóng chuông
  CT.song = CT.song.filter((s) => { const u = (now - s.t) / 600; if (u > 1) return false; c.save(); c.globalAlpha = 1 - u; c.strokeStyle = '#ffe2a0'; c.lineWidth = 6 * (1 - u); c.beginPath(); c.arc(dx + 200, dy - 80, 60 + u * 640, -1.2, 1.2); c.stroke(); c.restore(); return true; });
  // quạ
  CT.quai = CT.quai.filter((q) => { if (q.vo) { const u = (now - q.vo) / 500; for (let i = 0; i < 5; i++) { c.globalAlpha = 1 - u; paint(c, [[q.x + i * 10 * u * 6 - 20, q.y + (i - 2) * 14 * u * 4], [q.x + i * 10 * u * 6, q.y + (i - 2) * 14 * u * 4 - 8], [q.x + i * 10 * u * 6 + 10, q.y + (i - 2) * 14 * u * 4 + 6]], '#d8cbb0'); } c.globalAlpha = 1; return u < 1; }
    const u = (now - q.t0) / 3200; q.x = lerp(W + 80, dx + 260, u); q.y = lerp(380, 600, u) + Math.sin(u * 7 + q.k) * 30 + (q.k % 3) * 14;
    if (u >= 1) { DU.soc = now; DU.truot++; burst(ac.currentTime, 0.2, 'bandpass', 1400, 2, 0.08); CT.tuong += 0.1; return false; }
    for (let i = 0; i < 3; i++) veQua(c, q.x + i * 70, q.y - i * 26 + Math.sin(now * 0.01 + i) * 6, -1.4, now, q.k + i); return true; });
  // rễ mực (gắn với mặt đất, trôi theo tốc độ xe)
  CT.re = CT.re.filter((r) => { r.x = (r.x ?? W + 60) - DU.toc * dt; const h = Math.min(180, (now - r.t0) * 0.4);
    if (r.vo) { const u = (now - r.vo) / 600; c.globalAlpha = 1 - u; veRe(c, r.x, 712, h * (1 - u), now, r.k); c.globalAlpha = 1; return u < 1; }
    if (r.x < dx + 400) { DU.soc = now; DU.truot += 2; CT.tuong += 0.25; noi('Ối! Vướng rễ rồi!', 'ong', 1200); reVo(); return false; }
    veRe(c, r.x, 712, h, now, r.k); if (!r.dang) { const p = 0.5 + 0.5 * Math.sin(now * 0.012); sang(c, r.x, 640, 120, '255,120,90', 0.25 + 0.3 * p); } return true; });
  // tường sương
  CT.suong = CT.suong.filter((s) => { s.x = (s.x ?? W + 160) - Math.max(300, DU.toc * 0.8) * dt;
    if (s.vo) { const u = (now - s.vo) / 900; veTuongSuong(c, s.x, now, 1 - u); return u < 1; }
    if (s.x < dx + 300) { if (CT.khien > 0.6) { s.vo = now; luaBung(); hoHo(dx + 80, dy - 200, 0.5, 'nho'); } else { CT.toi = now; DU.truot += 2; CT.tuong += 0.25; noi('Tối thui! Lần sau giữ tay cho lửa bùng nhé!', 'ong', 1800); return false; } }
    veTuongSuong(c, s.x, now, 1); return true; });
  // cam đang bay: tìm rễ / chữ gần nhất
  CT.cam = CT.cam.filter((m) => { const u = (now - m.t) / 520; if (u >= 1) { if (m.dich) m.dich.vo = now; reVo(); return false; } const x = lerp(m.x0, m.x1, u), y = lerp(m.y0, m.y1, u) - Math.sin(u * Math.PI) * 160; orangeAt(c, x, y, 1.2); lap(c, x - 14, y + 8, 2, 0.8); return true; });
  // màn tối khi đâm vào sương
  if (CT.toi) { const u = (now - CT.toi) / 2200; if (u < 1) { c.fillStyle = `rgba(2,6,4,${0.75 * (1 - u)})`; c.fillRect(-400, -400, W + 800, H + 800); } }
  // ---- trùm ----
  if (tg >= LCT.trum && !CT.trum) { hintsOff(); CT.trum = { t0: now, don: null }; trumGam(); noi('Nó trồi lên thật rồi! Bám chắc vào!', 'ong', 2200); }
  if (CT.trum) veTrum(c, now, tg, dx, dy, dt);
}
// lớp phía sau đội: tường mực đuổi + thân trùm (vẽ trước xe trượt)
function chienSau(c, now) {
  if (!DU.mus || DU.phase === 'cho') return;
  veTuongDuoi(c, now);
  const T = CT.trum; if (!T) return;
  const k = smooth(T.t0, T.t0 + 2500, now), vo = T.vo ? smooth(T.vo, T.vo + 1800, now) : 0, rung = T.don && !T.don.xong ? Math.sin(now * 0.05) * 4 : 0;
  c.save(); c.globalAlpha = 1 - vo; c.translate(rung, 0); keKhep(c, 190, 712, k, now, 1); c.restore();
}
function veTrum(c, now, tg, dx, dy, dt) {
  const T = CT.trum, k = smooth(T.t0, T.t0 + 2500, now), vo = T.vo ? smooth(T.vo, T.vo + 1800, now) : 0;
  if (!T.vo) veThanhMau(c, now);
  // đòn theo lịch
  for (const d of LCT.don) if (tg >= d.t && !CT.ra['don' + d.t]) { CT.ra['don' + d.t] = 1; T.don = { k: d.k, t: now, xong: 0, lan: 0 }; batDon(T.don); }
  const D = T.don;
  if (D && !D.xong) {
    const tre = now - D.t;
    if (D.k === 'khep') { // hai mép trang đen ép vào từ trên dưới; giữ tay (lửa Yule) để đẩy ra
      const day = CT.khien > 0.6; D.h = clamp((D.h || 0) + dt * (day ? -420 : 75), 0, 260); if (day) D.lan += dt;
      const yt = 110 + D.h, yb = 790 - D.h, rung = day ? Math.sin(now * 0.06) * 3 : 0;
      c.fillStyle = '#05050a'; c.fillRect(-400, -400, W + 800, yt + 400 + rung); c.fillRect(-400, yb - rung, W + 800, 800);
      for (let i = 1; i < 10; i++) { inkLine(c, [[-20, yt - i * 7], [W + 20, yt - i * 7]], 1, 'rgba(210,200,170,.16)', i); inkLine(c, [[-20, yb + i * 7], [W + 20, yb + i * 7]], 1, 'rgba(210,200,170,.16)', i + 20); }
      c.save(); c.globalCompositeOperation = 'lighter'; inkLine(c, [[-20, yt], [W + 20, yt]], 3, 'rgba(110,255,170,.55)', 1); inkLine(c, [[-20, yb], [W + 20, yb]], 3, 'rgba(110,255,170,.55)', 2); c.restore();
      if (day) { sang(c, 800, yt, 300, '255,170,70', 0.6); sang(c, 800, yb, 300, '255,170,70', 0.6); }
      if (D.lan > 1.6) xongDon(D, true); else if (tre > 8000) xongDon(D, false);
    } else if (D.k === 'mua') { // mưa chữ đen: ba đợt, mỗi đợt vuốt lên một lần
      if (!D.chu) D.chu = []; if (D.chu.length === 0 && D.lan < 3 && (!D.cho || now > D.cho)) { const TU = ['khép', 'tắt', 'quên', 'ngủ đi', 'im', 'tối']; for (let i = 0; i < 5; i++) D.chu.push({ x: 600 + i * 190 + Math.random() * 60, y: 100 - Math.random() * 140, v: 110 + Math.random() * 60, s: TU[(i + D.lan * 2) % TU.length] }); }
      D.chu = D.chu.filter((q) => { if (q.vo) { const u = (now - q.vo) / 400; text(c, q.s, q.x, q.y, 78 * (1 + u), 1 - u, 'center', '255,214,150', SERIF); lap(c, q.x, q.y - 30, 4 * (1 - u), 1 - u); return u < 1; } q.y += q.v * dt; if (q.y > dy - 120) { DU.soc = now; return false; } sang(c, q.x, q.y - 22, 110, '110,255,170', 0.55); for (let k = 0; k < 3; k++) { c.fillStyle = '#05050a'; c.beginPath(); c.ellipse(q.x - 20 + k * 20, q.y + 8 + ((k * 13 + q.y * 0.3) % 18), 3, 7, 0, 0, 6.283); c.fill(); } text(c, q.s, q.x + 2, q.y + 2, 78, 0.5, 'center', '110,255,170', SERIF); text(c, q.s, q.x, q.y, 78, 1, 'center', '6,6,10', SERIF); return true; });
      if (D.lan >= 3) xongDon(D, true); else if (tre > 9000) xongDon(D, false);
    } else if (D.k === 'nuot') { // nuốt nhạc: nhạc chậm méo, ba vòng HÔ đỏ hiện giữa màn
      if (!D.vong) D.vong = [[620, 400], [800, 330], [980, 400]].map(([x, y]) => ({ x, y, ok: 0 }));
      D.vong.forEach((v, i) => { const p = 0.5 + 0.5 * Math.sin(now * 0.008 + i); if (v.ok) { const u = (now - v.ok) / 500; if (u < 1) text(c, 'HÔ', v.x, v.y + 20 - u * 30, 70 + u * 30, 1 - u, 'center', '255,120,120', SERIF); return; }
        sang(c, v.x, v.y, 90, '255,90,90', 0.5 + 0.3 * p); blob(c, oval(v.x, v.y, 54 + p * 6, 54 + p * 6, 16), 'rgba(200,40,50,.25)', 5, '#ff5a5a', i); text(c, 'HÔ', v.x, v.y + 14, 44, 0.95, 'center', '255,230,230', SERIF); });
      if (D.vong.every((v) => v.ok)) xongDon(D, true); else if (tre > 8000) xongDon(D, false);
    }
  }
  // vỏ vỡ: sau đòn cuối, tới giây "vo" thì vỡ tung
  if (CT.mau <= 0 && !T.vo && !T.don) { T.vo = now; voVo(); hoHo(800, 300, 1.2, 'to'); J.cuoi = now + 3000; }
  if (T.vo) { const u = (now - T.vo) / 1600; if (u < 1) { c.fillStyle = `rgba(230,255,240,${0.7 * (1 - u)})`; c.fillRect(-400, -400, W + 800, H + 800); for (let i = 0; i < 30; i++) { const a = i * 0.7, r = u * 700; c.globalAlpha = 1 - u; c.fillStyle = '#05050a'; c.beginPath(); c.arc(220 + Math.cos(a) * r, 450 + Math.sin(a) * r * 0.6, 10 * (1 - u) + 3, 0, 6.283); c.fill(); } c.globalAlpha = 1; } }
}
function batDon(D) {
  trumGam();
  if (D.k === 'khep') { noi('Nó định khép sách lại! Giữ tay cho lửa Yule chống hai trang ra!', 'ong', 2600); hints(['giữ ngón tay trên màn hình'], 0.5); }
  if (D.k === 'mua') { noi('Mưa chữ đen! Vuốt lên ném cam phá tụi nó! Ba đợt đấy!', 'ong', 2600); hints(['vuốt ngón tay lên trên, mỗi đợt một lần'], 0.5); }
  if (D.k === 'nuot') { noi('Nó nuốt mất tiếng nhạc rồi! Chạm ba vòng HÔ cho cả đội cùng hát!', 'ong', 2600); hints(['chạm vào ba vòng tròn đỏ'], 0.5); if (DU.mus && DU.mus.s) { const r = DU.mus.s.playbackRate; r.cancelScheduledValues(ac.currentTime); r.setValueAtTime(1, ac.currentTime); r.linearRampToValueAtTime(0.82, ac.currentTime + 1.2); } }
}
async function xongDon(D, gioi) {
  D.xong = 1; hintsOff();
  if (!gioi) { noi('Để ta! HÔ… HÔ… HÔ!', 'ong', 1600); hoHo(DOI_X0 + 60, DOI_Y0 - 240, 0.8, 'to'); await waitMs(900); }
  else { lucLac(1); hoHo(800, 300, 1, 'to'); J.cuoi = performance.now() + 1800; }
  CT.mau = Math.max(0, CT.mau - 1); trumGam(); voVo();
  if (D.k === 'nuot' && DU.mus && DU.mus.s) { const r = DU.mus.s.playbackRate; r.cancelScheduledValues(ac.currentTime); r.setValueAtTime(r.value, ac.currentTime); r.linearRampToValueAtTime(1, ac.currentTime + 0.4); }
  const L = { khep: 'Hai trang bật ra rồi!', mua: 'Chữ đen tan hết rồi!', nuot: 'Cả đội cùng hát! Vỏ mực nứt toác rồi!' }; if (gioi) setTimeout(() => noi(L[D.k], 'ong', 1800), 600);
  CT.trum.don = null;
}
// ---------- thao tác ----------
function chienDown(p) { CT.dn = { p, t: performance.now() }; CT.vuot = false; CT.giu = true; CT.giuT = performance.now(); }
function chienMove(p) {
  if (!CT.dn || CT.vuot) return; if (CT.dn.p[1] - p[1] > 70 && Math.abs(p[0] - CT.dn.p[0]) < 160) { CT.vuot = true; CT.giu = false; nemCam(); }
}
function chienUp() { CT.giu = false; CT.dn = null; }
function chienCham(p) { // chạm vào vòng HÔ khi trùm nuốt nhạc
  const D = CT.trum && CT.trum.don; if (!D || D.k !== 'nuot' || !D.vong) return false;
  const v = D.vong.find((q) => !q.ok && dist(p, [q.x, q.y]) < 80 * TAY); if (!v) return false; v.ok = performance.now(); lucLac(0.8); hoHo(v.x, v.y - 60, 0.5, 'nho'); return true;
}
function nemCam() {
  const now = performance.now(), x0 = DOI_X0 - 80, y0 = DOI_Y0 - 70; camBay();
  const D = CT.trum && CT.trum.don;
  if (D && D.k === 'mua' && D.chu && D.chu.length) { D.chu.forEach((q) => (q.vo = now)); D.lan++; D.cho = now + 900; CT.cam.push({ t: now, x0, y0, x1: 900, y1: 200 }); return; }
  const r = CT.re.filter((q) => !q.vo).sort((a, b) => a.x - b.x)[0];
  if (r) { r.dang = 1; CT.cam.push({ t: now, x0, y0, x1: r.x, y1: 600, dich: r }); return; }
  CT.cam.push({ t: now, x0, y0, x1: 1300, y1: 500 }); // ném hụt cũng cho bay đẹp
}
// sóng chuông: gọi khi chạm trúng nhịp
function chienTrung() {
  CT.song.push({ t: performance.now() }); songChuong();
  CT.quai.forEach((q) => { if (!q.vo && q.x < DOI_X0 + 900) { q.vo = performance.now(); quaVo(); } });
}
