'use strict';
// MẶT KHUẤT: đọc xong một lần rồi đọc lại thì mỗi trang mở ra sớm nửa nhịp, còn thấy ánh đèn hồng vừa rời đi. Không thêm lời, không đổi mạch truyện, không bắt buộc.
// Chạm kịp thì ngọn đèn dừng lại chào một cái rồi mới đi. Đủ tám ngọn thì khung hình cuối có tám đốm hồng quanh ô cửa. Thử: ?khuat=1
const KHU = { canh: '', t0: 0, bat: 0, xong: 0, hat: [], i: -1, chu: 0 };
const KH9 = { // cảnh: [x, y lúc đầu, x, y lúc khuất, cỡ]
  yule: [1330, 560, 1530, 548, 0.62], sa: [1330, 520, 1640, 470, 0.5], bl: [1140, 590, 1500, 520, 0.5], myra: [1240, 292, 1650, 286, 0.62],
  rung: [1090, 700, 1430, 690, 0.66], lang: [1130, 690, 1650, 690, 0.7], london: [1080, 700, 1650, 700, 0.75], hao: [990, 330, 1330, 322, 0.42] };
const KHD = Object.keys(KH9), khXem = () => { const d = LUU.get(); return !!(d.ket || d.j10 || d.doc || new URLSearchParams(location.search).get('khuat')); };
const khSo = () => { const d = LUU.get(); return KHD.filter((k) => d['kh_' + k]).length; };
const khCho = (t) => { const [x0, y0, x1, y1] = KH9[KHU.canh], u = clamp((t - 2.6) / 5.4, 0, 1); return [lerp(x0, x1, u), lerp(y0, y1, u) - (u > 0 && u < 1 ? Math.abs(Math.sin(t * 5.4)) * 7 : 0), u]; };
OVER.push((c, now) => {
  if (KHU.canh !== V.cur) { KHU.canh = V.cur; KHU.t0 = 0; KHU.bat = 0; KHU.xong = !KH9[V.cur] || FAST || !khXem(); KHU.dau = []; }
  if (KHU.xong) return; if (!KHU.t0) { if (V.k < 0.6) return; KHU.t0 = now; }
  let t = (now - KHU.t0) / 1000; if (KHU.bat) { const g = (now - KHU.bat) / 1000; t = KHU.tb + Math.max(0, g - 2.2); } // đang dừng lại chào
  const [x, y, u] = khCho(t), s = KH9[KHU.canh][4], g = KHU.bat ? (now - KHU.bat) / 1000 : 99, chao = g < 2.2 ? Math.sin(clamp(g / 2.2, 0, 1) * Math.PI) : 0;
  const nhay = t > 1.7 && t < 2.3 ? 0.25 + 0.75 * Math.abs(Math.cos((t - 1.7) * 10.5)) : 1, a = smooth(0.1, 0.9, t) * (1 - smooth(0.84, 1, u)) * nhay; if (u >= 1) { KHU.xong = 1; return; }
  if (u > 0 && (!KHU.dau.length || Math.abs(KHU.dau[KHU.dau.length - 1][0] - x) > 34 * s)) KHU.dau.push([x, y + 34 * s, now]);
  KHU.dau.forEach(([dx, dy, dt]) => mem20(c, dx, dy, 15 * s + 5, '255,130,185', 0.5 * (1 - smooth(1500, 5200, now - dt)) * (1 - smooth(0.84, 1, u)))); // dấu chân còn ấm
  mem20(c, x, y, (110 + 70 * chao) * (0.5 + s), '255,110,175', (0.36 + 0.2 * chao) * a); c.save(); c.globalAlpha *= a; c.translate(x, y - 26 * s); c.rotate(0.12 * Math.sin(now * 0.004) + 0.3 * chao * Math.sin(now * 0.014)); drawLantern(c, 0, 0, s, '255,92,164', 1); c.restore();
  if (g < 2.6) { const k = smooth(0.2, 0.6, g) * (1 - smooth(2, 2.6, g)); chuRo(c, 'đèn hồng · ' + khSo() + ' trên 8', clamp(x, 180, 1420), y - 92 * s - 22, 34, k, '255,206,226'); }
  KHU.hat = KHU.hat.filter((h) => { const v = (now - h.t) / 1200; if (v > 1) return false; mem20(c, h.x + h.vx * v, h.y + h.vy * v + 40 * v * v, 18 * (1 - v * 0.6), '255,150,200', 1 - v); lap(c, h.x + h.vx * v, h.y + h.vy * v + 40 * v * v, 2.2, 1 - v, '255,226,240'); return true; });
});
KHD.forEach((k) => { const S9 = SC[k], cu = S9.down; S9.down = function (p) {
  if (!KHU.xong && KHU.t0 && !KHU.bat && KHU.canh === k) { const t = (performance.now() - KHU.t0) / 1000, [x, y] = khCho(t); if (t > 0.3 && dist(p, [x, y - 10]) < 96) { KHU.bat = performance.now(); KHU.tb = t; LUU.set('kh_' + k, 1); bellPink(); for (let i = 0; i < 14; i++) { const a = i * 0.45, v = R(50, 150); KHU.hat.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: KHU.bat }); } return true; } }
  return cu ? cu.call(this, p) : undefined; }; });
// khung hình cuối: những ngọn đã gặp đậu quanh ô cửa; còn thiếu thì nhắc khẽ
function khDen(c, now, a, cho) { const n = khSo(); for (let i = 0; i < n; i++) { const [x, y] = cho[i], q = 0.75 + 0.25 * Math.sin(now * 0.0021 + i * 1.7); mem20(c, x, y, 46, '255,110,175', 0.6 * a * q); lap(c, x, y, 4.5, a * q, '255,214,232'); } return n; }
