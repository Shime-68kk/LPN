'use strict';
// ÁNH SÁNG + MÁY QUAY. Nạp sau các màn cũ: thay quầng sáng nhiều cạnh bằng quầng tròn mềm, sao có tia thật; thêm máy quay lò xo.
halo = function (c, x, y, r, rgb, a, ry = 1) { if (a <= 0.01) return; sang(c, x, y, r * 1.35, rgb, Math.min(1.6, a * 1.5), ry); };
const SAO9 = {}; // sao: lõi trắng, bốn tia mảnh dài, bốn tia chéo ngắn, quầng mềm
function sao9(col) { if (SAO9[col]) return SAO9[col]; const k = document.createElement('canvas'); k.width = k.height = 256; const g = k.getContext('2d'); g.translate(128, 128); let G = g.createRadialGradient(0, 0, 0, 0, 0, 70); G.addColorStop(0, `rgba(${col},.55)`); G.addColorStop(0.35, `rgba(${col},.16)`); G.addColorStop(1, `rgba(${col},0)`); g.fillStyle = G; g.fillRect(-128, -128, 256, 256); g.globalCompositeOperation = 'lighter'; const tia = (l, w, a) => { for (let i = 0; i < 4; i++) { g.save(); g.rotate(a + i * Math.PI / 2); const q = g.createLinearGradient(0, 0, l, 0); q.addColorStop(0, `rgba(${col},1)`); q.addColorStop(0.25, `rgba(${col},.55)`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.beginPath(); g.moveTo(0, -w); g.quadraticCurveTo(l * 0.18, -w * 0.3, l, 0); g.quadraticCurveTo(l * 0.18, w * 0.3, 0, w); g.fill(); g.restore(); } }; tia(122, 9, 0); tia(52, 7, Math.PI / 4); G = g.createRadialGradient(0, 0, 0, 0, 0, 16); G.addColorStop(0, '#fff'); G.addColorStop(0.55, 'rgba(255,255,255,.9)'); G.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = G; g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill(); return (SAO9[col] = k); }
starAt = function (c, x, y, r, a, col = '255,246,214') { if (a <= 0.01) return; const t = performance.now() * 0.001, k = r * (4.6 + 0.35 * Math.sin(t * 2.3 + x)), o = c.globalAlpha, g = c.globalCompositeOperation; c.globalAlpha = o * Math.min(1, a); c.globalCompositeOperation = 'lighter'; c.save(); c.translate(x, y); c.rotate(0.06 * Math.sin(t * 0.7 + y)); c.drawImage(sao9(col), -k, -k, k * 2, k * 2); c.restore(); c.globalAlpha = o; c.globalCompositeOperation = g; };

// ---------- máy quay ----------
const MQ = { x: 800, y: 450, z: 1, vx: 0, vy: 0, vz: 0, tx: 800, ty: 450, tz: 1, cung: 1, rung: 0, ng: 0, tng: 0, t: 0 };
const nhinY = () => { const h = innerHeight / S; return [450 - h / 2, 450 + h / 2]; }; // dải y thật sự thấy được
function mayNhay(x = 800, y = 450, z = 1) { Object.assign(MQ, { x, y, z, tx: x, ty: y, tz: z, vx: 0, vy: 0, vz: 0, rung: 0, ng: 0, tng: 0, cung: 1, W: 1600 }); }
function mayToi(x, y, z = 1, cung = 1) { MQ.tx = x; MQ.ty = y; MQ.tz = z; MQ.cung = cung; }
function mayRung(k) { MQ.rung = Math.max(MQ.rung, k); }
function mayBuoc(dt, now) { // lò xo tắt dần tới hạn: đi êm, dừng êm, không nảy
  const w = 2.1 * MQ.cung; for (let n = 0; n < 2; n++) { const h = dt / 2; for (const [k, v, t] of [['x', 'vx', 'tx'], ['y', 'vy', 'ty'], ['z', 'vz', 'tz']]) { MQ[v] += (w * w * (MQ[t] - MQ[k]) - 2 * w * MQ[v]) * h; MQ[k] += MQ[v] * h; } }
  MQ.ng += (MQ.tng - MQ.ng) * (1 - Math.exp(-dt * 2)); MQ.rung *= Math.exp(-dt * 5); if (MQ.rung < 0.05) MQ.rung = 0;
}
// vẽ thế giới qua máy quay. lop: 1 = mặt phẳng nhân vật, <1 = phông xa trôi chậm, >1 = tiền cảnh trôi nhanh
function mayQuay(c, lop, ve, now = performance.now()) {
  const z = 1 + (MQ.z - 1) * (lop > 1 ? 1 + (lop - 1) * 0.8 : lop), hw = 800 / z, [y0, y1] = nhinY(), hh = (y1 - y0) / 2 / z; let x = clamp(MQ.x, hw, 1600 - hw), y = clamp(MQ.y, y0 + hh, y1 - hh); x = 800 + (x - 800) * lop; y = 450 + (y - 450) * lop; if (lop < 1) { x = clamp(x, hw, 1600 - hw); y = clamp(y, y0 + hh, y1 - hh); }
  const r = MQ.rung * z; if (r) { x += Math.sin(now * 0.061) * r; y += Math.sin(now * 0.083 + 1) * r * 0.8; }
  c.save(); c.translate(800, 450); if (MQ.ng) c.rotate(MQ.ng); c.scale(z, z); c.translate(-x, -y); const cu9 = { ...CAM9 }; Object.assign(CAM9, { x, y, z, on: 1 }); try { ve(c); } finally { Object.assign(CAM9, cu9); c.restore(); }
  if (lop === 1) { MQ.X = x; MQ.Y = y; MQ.Z = z; }
}
const mayNguoc = ([x, y]) => [(x - 800) / (MQ.Z || 1) + (MQ.X ?? 800), (y - 450) / (MQ.Z || 1) + (MQ.Y ?? 450)]; // điểm chạm trên màn → toạ độ thế giới
const mayXuoi = ([x, y]) => [(x - (MQ.X ?? 800)) * (MQ.Z || 1) + 800, (y - (MQ.Y ?? 450)) * (MQ.Z || 1) + 450]; // thế giới → màn
// quầng loá mềm toàn cảnh: thu nhỏ khung hình, giữ chỗ sáng, nhoè bằng cách phóng to nhiều nấc rồi cộng lại (nhẹ, chạy được trên iPhone)
const LOA = { a: null, b: null, d: null }; function loa9(c, k = 0.35, nguong = 0.5) {
  const cv0 = c.canvas, w = 213, h = Math.max(1, Math.round(w * cv0.height / cv0.width)); if (!LOA.a || LOA.a.height !== h) { for (const [q, n] of [['a', 1], ['b', 2], ['d', 4]]) { LOA[q] = document.createElement('canvas'); LOA[q].width = Math.ceil(w / n); LOA[q].height = Math.ceil(h / n); LOA[q + 'c'] = LOA[q].getContext('2d'); } }
  const A = LOA.ac, B = LOA.bc, D = LOA.dc; A.globalCompositeOperation = 'copy'; A.drawImage(cv0, 0, 0, w, h); A.globalCompositeOperation = 'multiply'; A.drawImage(LOA.a, 0, 0); if (nguong > 0.6) A.drawImage(LOA.a, 0, 0); B.globalCompositeOperation = 'copy'; B.drawImage(LOA.a, 0, 0, LOA.b.width, LOA.b.height); D.globalCompositeOperation = 'copy'; D.drawImage(LOA.b, 0, 0, LOA.d.width, LOA.d.height);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.globalCompositeOperation = 'lighter'; c.globalAlpha = k * 0.5; c.drawImage(LOA.b, 0, 0, cv0.width, cv0.height); c.globalAlpha = k; c.drawImage(LOA.d, 0, 0, cv0.width, cv0.height); c.restore();
}
// tuyết rơi ba lớp có gió, hạt gần nhoè to; dùng chung cho cảnh ngoài trời
const TU9 = Array.from({ length: 170 }, (_, i) => ({ u: Math.random(), v: Math.random(), l: i < 90 ? 0 : i < 148 ? 1 : 2, p: Math.random() * 7, r: 0.7 + Math.random() * 0.6 })); let _tu9;
function tuyet9(c, now, dt, o = {}) { if (!_tu9) { _tu9 = document.createElement('canvas'); _tu9.width = _tu9.height = 32; const g = _tu9.getContext('2d'), G = g.createRadialGradient(16, 16, 0, 16, 16, 16); G.addColorStop(0, 'rgba(255,255,255,1)'); G.addColorStop(0.45, 'rgba(255,255,255,.8)'); G.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = G; g.fillRect(0, 0, 32, 32); } const gio = (o.gio ?? 26) * (1 + 0.5 * Math.sin(now * 0.0003)), a = o.a ?? 1, day = o.day ?? 1; for (const q of TU9) { if (q.l > (o.lop ?? 2) || q.p > 7 * day) continue; const V = [46, 78, 150][q.l], K = [2.4, 4, 11][q.l] * q.r; q.v += V * dt / 940; q.u += (gio * [0.5, 1, 2.2][q.l] + Math.sin(now * 0.001 + q.p) * 16) * dt / 1660; if (q.v > 1) { q.v -= 1; q.u = Math.random(); } if (q.u > 1) q.u -= 1; if (q.u < 0) q.u += 1; c.globalAlpha = a * [0.62, 0.8, 0.26][q.l]; c.drawImage(_tu9, q.u * 1660 - 30 - K, q.v * 940 - 20 - K, K * 2, K * 2); } c.globalAlpha = 1; }
