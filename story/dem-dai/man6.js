'use strict';
// ĐÊM THỨ BA · CHƯƠNG 6 · ĐÊM CÂY ĐÀN KHÔNG KÊU (Oberndorf, nước Áo, 24/12/1818)
// Nhịp: trang sáu → làng tuyết trước nhà thờ → trong nhà thờ: phím đàn ống chỉ thở khò khè, chuột nhắt ló ra từ ống hỏng,
//   lấy bài thơ trên giá → qua cầu sông Salzach tới nhà thầy giáo; cây ghi-ta dựa sẵn bên cửa (người gác đèn vừa đi khuất)
// → câu đố: ghép nét nhạc vẽ trên giấy. Gợi ý nằm trong hình: mỗi ô trống có sẵn chấm mực đầu và cuối, mảnh đúng là mảnh có nét
//   bắt đầu và kết thúc trùng hai chấm ấy; tiếng đàn chỉ là phần thưởng → ba tiếng cũ (gió khe đá, hộp nhạc, chuông gió) hoà vào
// → nhà thờ thắp nến, tiếng ghi-ta và tiếng hát (chỉ có bóng người in trên tường), chuột nhắt lắc lư → trang sách, hết đêm ba.
// Giai điệu "Stille Nacht" (Gruber, 1818) đã hết bản quyền; không dùng lời dịch tiếng Việt (còn bản quyền), chỉ có nét nhạc.
// Chữ trong cảnh: nháp Claude viết, chờ anh Quang duyệt.

const P6 = { sky: '#0e1430', sky2: '#1c2650', snow: '#cdd5ea', snowSh: '#8e98bf', snowLit: '#f0f3ff', plaster: '#d8d0c2', plasterSh: '#b0a898', wood: '#6a4630', woodSh: '#4a2f20', shutter: '#3e6a4a', roof: '#4a4048', copper: '#3e6a64', water: '#16203c', stone: '#8a8494', warm: '255,196,120' };
const gY6 = (wx) => 690 + Math.sin(wx * 0.0028) * 8 + Math.sin(wx * 0.009) * 3;
const W6 = 3500, CHURCH_X = 420, BRIDGE = [1660, 2290], GRUBER_X = 3080, GUITAR_X = 3170;
const M6 = { wx: 600, tx: 600, cam: 0, step: 0, lastStep: 0, hold: null, canWalk: false, tho: 0, said: {}, gacAt: 0, vao: 0 };
const ON6 = []; { let t = 0; STILLE.forEach(([, d]) => { ON6.push(t); t += d; }); } // vị trí (tính bằng móc đơn) của từng nốt
const SLOT6 = [[0, 7], [8, 13], [14, 22], [23, 31], [32, 38], [39, 45]]; // sáu câu nhạc, mỗi câu bốn ô nhịp 6/8
const HOA6 = ['C', 'C', 'C', 'C', 'G', 'G', 'C', 'C', 'F', 'F', 'C', 'C', 'F', 'F', 'C', 'C', 'G', 'G', 'C', 'C', 'C', 'G', 'C', 'C'];
const HOP6 = { C: [48, 55, 64, 60], G: [43, 55, 62, 59], F: [41, 53, 60, 57] };

// ---------- âm thanh ----------
// Tiếng ghi-ta thật: từng nốt thu trên đàn gỗ dây ni-lông (FreePats, thuộc về công chúng CC0; ghép bằng tools/xuong-am/ghita.py). [nốt, chỗ bắt đầu, độ dài]
const GT6 = { b: null, xin: 0, n: [[41, 0.1, 3.4], [43, 3.64, 3.4], [48, 7.18, 3.4], [53, 10.72, 3.4], [55, 14.26, 3.4], [57, 17.8, 2.525], [59, 20.4654, 2.259], [60, 22.8642, 2.402], [62, 25.4064, 3.0], [64, 28.5464, 3.0], [65, 31.6864, 3.0], [67, 34.8264, 2.375], [69, 37.3417, 3.0], [71, 40.4817, 1.9], [72, 42.5221, 1.557], [74, 44.2193, 1.244], [76, 45.6037, 1.323], [77, 47.0668, 1.546]] };
function ghitaNap() {
  if (GT6.xin || !ac) return; GT6.xin = 1;
  fetch('am/t6/ghita.mp3?v=1').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => ac.decodeAudioData(b)).then((b) => {
    const x = b.getChannelData(0), sr = b.sampleRate; // mỗi máy giải mã lệch vài phần trăm giây: dò lại đúng chỗ dây vừa bật
    for (const q of GT6.n) { let i = Math.max(0, Math.floor((q[1] - 0.05) * sr)); const h = Math.floor((q[1] + 0.12) * sr); while (i < h && Math.abs(x[i]) < 0.012) i++; q[3] = Math.max(0, i / sr - 0.003); }
    GT6.b = b;
  }).catch(() => { GT6.xin = 0; });
}
function pluck(t, m, g = 0.05, dest = master) {
  if (!GT6.b) { ghitaNap(); pluckTao(t, m, g, dest); return; } // chưa tải xong thì tạm dùng tiếng tạo, không để im
  let q = GT6.n[0]; for (const z of GT6.n) if (Math.abs(z[0] - m) < Math.abs(q[0] - m)) q = z;
  const s = ac.createBufferSource(), v = ac.createGain(), w = ac.createGain(); s.buffer = GT6.b; s.playbackRate.value = Math.pow(2, (m - q[0]) / 12);
  v.gain.value = g * GT_TO * (0.92 + Math.random() * 0.16); w.gain.value = 0.18; s.connect(v); v.connect(dest === master ? musBus() : dest); v.connect(w).connect(verb); // ngón tay không gảy hai lần y hệt nhau; đi qua nút nhạc nên có người kể thì nhỏ lại
  s.start(t, q[3], q[2]);
}
const GT_TO = 4;
function pluckTao(t, m, g = 0.05, dest = master) { // dây ghi-ta gảy: các bồi âm tắt dần, bồi cao tắt nhanh hơn
  const f = hz(m);
  for (let h = 1; h <= 5; h++) tone(t, f * h, f * h, g / Math.pow(h, 1.35), 2.4 / (0.4 + h * 0.6), h === 1 ? 'triangle' : 'sine', dest, 0.002);
  burst(t, 0.025, 'bandpass', Math.min(5000, f * 4), 2, g * 0.35, dest);
}
function choir(t, m, dur, g = 0.012) { // giọng hát "a" ngân khẽ: ba dao động lệch nhau qua hai dải âm sắc
  const out = ac.createGain(); out.gain.setValueAtTime(0.0001, t); out.gain.linearRampToValueAtTime(g, t + 0.3); out.gain.setValueAtTime(g, t + Math.max(0.35, dur - 0.2)); out.gain.linearRampToValueAtTime(0.0001, t + dur + 0.5);
  const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
  const f1 = ac.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 780; f1.Q.value = 1.4;
  const f2 = ac.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 1180; f2.Q.value = 1.6;
  lp.connect(f1).connect(out); lp.connect(f2).connect(out); out.connect(master); const w = ac.createGain(); w.gain.value = 0.7; out.connect(w).connect(verb);
  [-7, 0, 6].forEach((dc) => { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = dc; const v = ac.createOscillator(), vg = ac.createGain(); v.frequency.value = 5 + Math.random(); vg.gain.value = 4; v.connect(vg).connect(o.detune); o.connect(lp); o.start(t); v.start(t); o.stop(t + dur + 0.7); v.stop(t + dur + 0.7); });
}
// Hẹn nốt: chỉ dựng dao động cho những nốt sắp vang trong ~1,5 giây tới.
// Trước đây cả bài được dựng một lúc (hàng nghìn dao động) làm âm thanh nghẽn, rè và mất tiếng.
const HEN6 = []; let henId6 = 0;
function chay6() { const now = ac.currentTime; for (let i = 0; i < HEN6.length;) { const [t, fn] = HEN6[i]; if (t < now + 1.5) { HEN6.splice(i, 1); if (t > now - 0.15) fn(Math.max(t, now)); } else i++; } if (!HEN6.length && henId6) { clearInterval(henId6); henId6 = 0; } }
function hen6(t, fn) { HEN6.push([t, fn]); if (!henId6) henId6 = setInterval(chay6, 120); chay6(); }
const e8_6 = 0.34;
function phrase6(si, t0, o = {}) { // phát một câu nhạc: giai điệu + đệm rải hợp âm
  const [a, b] = SLOT6[si], base = ON6[a], e8 = o.e8 || e8_6;
  for (let i = a; i <= b; i++) { const [m, d] = STILLE[i], t = t0 + (ON6[i] - base) * e8; hen6(t, (u) => { pluck(u, m, o.g || 0.05); if (o.hat) choir(u, m, d * e8, 0.011); }); }
  if (o.dem !== false) for (let bar = 0; bar < 4; bar++) { const ch = HOP6[HOA6[si * 4 + bar]], tb = t0 + bar * 6 * e8; [0, 2, 1, 3, 2, 1].forEach((k, j) => hen6(tb + j * e8, (u) => pluck(u, ch[k], j ? 0.016 : 0.026))); if (o.hat) hen6(tb, (u) => choir(u, ch[1], 6 * e8, 0.006)); }
  return 24 * e8;
}
const wheeze = () => { const t = ac.currentTime; burst(t, 1.3, 'bandpass', 520, 0.9, 0.09); tone(t + 0.05, 196, 150, 0.02, 0.9, 'sawtooth'); burst(t + 0.9, 0.5, 'lowpass', 300, 0.7, 0.05); }; // đàn ống chỉ thở khò khè
const squeak = () => { const t = ac.currentTime; [0, 0.13].forEach((d) => tone(t + d, 2600, 3400, 0.018, 0.08, 'sine')); };
const paperRustle = () => { const t = ac.currentTime; burst(t, 0.25, 'highpass', 2500, 0.6, 0.05); burst(t + 0.12, 0.2, 'bandpass', 4000, 1, 0.03); };
const A6 = { wind: null };

// ---------- đồ vẽ ----------
function drawMouse(c, x, y, s = 1, o = {}) { // chuột nhắt xám, tai to, đuôi hồng
  c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s); c.rotate(o.sway || 0);
  if (o.tail !== false) inkLine(c, curve([[16, 2], [34, 6], [44, -6], [52, -2]], false, 5), 2.2, '#d890a0');
  const body = curve(oval(0, -10, 20, 13, 14), true, 4); blob(c, body, '#9a94a4', 2.2, INK, 1, 4);
  const hd = curve(oval(-18, -20, 12, 10, 12), true, 3); blob(c, hd, '#a8a2b2', 2.2, INK, 2, 3);
  [[-24, -32], [-10, -33]].forEach(([ex, ey], i) => { blob(c, curve(oval(ex, ey, 8, 9, 10), true, 3), '#a8a2b2', 2, INK, i + 3, 3); paint(c, curve(oval(ex, ey + 1, 4.5, 5.5, 8), true, 2), '#e8b0bc'); });
  paint(c, curve(oval(-30, -18, 2.6, 2.4, 6), true, 2), '#e07888'); // mũi
  paint(c, curve(oval(-21, -22, 2, 2.4, 6), true, 2), '#1d1530');
  inkLine(c, [[-30, -17], [-40, -20]], 1, INK); inkLine(c, [[-30, -16], [-40, -13]], 1, INK);
  c.restore();
}
function drawGuitar(c, x, y, s = 1, rot = 0, o = {}) { // ghi-ta đầu thế kỷ 19: thân nhỏ hình số tám, lỗ thoát âm tròn, cần dài
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  boxInk(c, -7, 2, 14, 124, '#4a2f20', 2); // cần đàn (boxInk tính từ đáy)
  blob(c, [[-11, -122], [11, -122], [13, -150], [-13, -150]], '#3a2418', 2, INK, 2, 1); // đầu đàn
  for (let k = 0; k < 3; k++) [-1, 1].forEach((d) => paint(c, curve(oval(d * 16, -130 - k * 8, 3, 2.4, 6), true, 2), '#d8c8a0'));
  const body = curve([[0, -10], [22, -14], [30, 6], [20, 22], [34, 40], [34, 66], [0, 80], [-34, 66], [-34, 40], [-20, 22], [-30, 6], [-22, -14]], true, 6);
  blob(c, body, '#c08850', 2.6, INK, 3, 6);
  within(c, body, () => { paint(c, [[2, -20], [50, -20], [50, 90], [2, 90]], 'rgba(90,50,20,.3)'); });
  paint(c, curve(oval(0, 28, 10, 10, 14), true, 3), '#2a1a10'); inkLine(c, curve(oval(0, 28, 13, 13, 14), true, 3), 1.4, '#6a4024', 1, false);
  boxInk(c, -14, 58, 28, 6, '#3a2418', 1.4); // ngựa đàn
  const vib = o.vib || 0;
  for (let k = 0; k < 6; k++) { const sx = -5 + k * 2; inkLine(c, [[sx, -120], [sx + vib * Math.sin(k * 2 + performance.now() * 0.06), 20], [sx, 56]], 0.8, 'rgba(230,220,200,.8)', k, false); }
  if (o.snow) { c.globalAlpha = o.snow; paint(c, curve([[-30, 4], [-16, -12], [0, -12], [18, -10], [30, 4], [18, 0], [0, -4], [-18, 0]], true, 4), P6.snowLit); paint(c, curve([[-8, -150], [8, -152], [12, -146], [-10, -146]], true, 3), P6.snowLit); c.globalAlpha = 1; }
  c.restore();
}
function alpHouse(c, x, gy, w, h, o = {}) { // nhà vùng núi nước Áo: tầng dưới trát vữa, tầng trên gỗ có ban công, mái rộng phủ tuyết dày
  const L = x - w / 2, top = gy - h, mid = gy - h * 0.52, lights = [];
  boxInk(c, L, gy + 6, w, h * 0.52 + 6, P6.plaster, 2.6);
  paint(c, [[L + w * 0.6, gy + 6], [L + w * 0.6, mid], [L + w, mid], [L + w, gy + 6]], 'rgba(90,80,100,.18)');
  boxInk(c, L, mid, w, h * 0.48, P6.wood, 2.6);
  c.save(); c.beginPath(); c.rect(L, top, w, h * 0.48); c.clip(); for (let q = L + 14; q < L + w; q += 16) inkLine(c, [[q, top], [q + 1, mid]], 1.2, P6.woodSh, q, false); c.restore();
  const win = (wx, wy, ww, wh, lit) => {
    boxInk(c, wx - ww / 2, wy, ww, wh, lit ? '#ffcf8a' : '#2a2a40', 2);
    inkLine(c, [[wx, wy - wh], [wx, wy]], 2, P6.woodSh); inkLine(c, [[wx - ww / 2, wy - wh / 2], [wx + ww / 2, wy - wh / 2]], 2, P6.woodSh);
    [-1, 1].forEach((d) => { boxInk(c, wx + d * (ww / 2 + 2) - (d < 0 ? ww * 0.45 : 0), wy, ww * 0.45, wh, P6.shutter, 1.8); inkLine(c, [[wx + d * (ww / 2 + 2 + ww * 0.22) - ww * 0.11 * (d < 0 ? 2 : 0), wy - wh + 6], [wx + d * (ww / 2 + 2 + ww * 0.22) - ww * 0.11 * (d < 0 ? 2 : 0), wy - 6]], 1, '#2a4a34'); });
    boxInk(c, wx - ww / 2 - 6, wy + 10, ww + 12, 10, P6.woodSh, 1.6); paint(c, curve([[wx - ww / 2 - 6, wy], [wx, wy - 6], [wx + ww / 2 + 6, wy], [wx + ww / 2 + 6, wy + 3], [wx - ww / 2 - 6, wy + 3]], true, 4), P6.snowLit); // hộp hoa phủ tuyết
    if (lit) lights.push([wx, wy - wh / 2]);
  };
  const lw = Math.min(56, w * 0.16), lh = lw * 1.1;
  (o.door ? [-0.3, 0.3] : [-0.28, 0, 0.28]).forEach((u, i) => { if (o.door && Math.abs(u) < 0.1) return; win(x + u * w, gy - h * 0.16, lw, lh, (o.lit || 0) > i * 0.3); });
  [-0.28, 0.28].forEach((u, i) => win(x + u * w, mid - h * 0.12, lw * 0.9, lh * 0.9, (o.lit || 0) > 0.5 + i * 0.2));
  // ban công gỗ
  const by = mid - 4; boxInk(c, L - 10, by + 4, w + 20, 10, P6.woodSh, 2);
  for (let q = L - 4; q < L + w + 8; q += 14) boxInk(c, q, by - 4, 6, 30, P6.wood, 1.2);
  boxInk(c, L - 12, by - 34, w + 24, 8, P6.woodSh, 2); paint(c, curve([[L - 12, by - 42], [x, by - 46], [L + w + 12, by - 42], [L + w + 12, by - 38], [L - 12, by - 38]], true, 4), P6.snowLit);
  if (o.door) { const dx = x + (o.doorU || 0) * w; boxInk(c, dx - 34, gy + 4, 68, 116, '#5a3a24', 2.4); inkLine(c, [[dx, gy - 110], [dx, gy + 2]], 1.4, '#3a2418'); paint(c, curve(oval(dx + 22, gy - 56, 3, 3, 6), true, 2), '#c8a860'); boxInk(c, dx - 46, gy + 8, 92, 10, P6.stone, 1.8); }
  // mái: dốc vừa, mái hiên rộng, tuyết dày rủ mép
  const ex = 52, ph = h * 0.42;
  const roof = [[L - ex, top + 6], [x, top - ph], [L + w + ex, top + 6]];
  paint(c, [[L - ex, top + 6], [x, top - ph], [L + w + ex, top + 6], [L + w + ex, top + 18], [x, top - ph + 12], [L - ex, top + 18]], P6.woodSh);
  for (let q = 1; q < 6; q++) inkLine(c, [[L - ex + q * 10, top + 16 - q * 2], [L - ex + q * 10, top + 24 - q * 2]], 1.6, P6.woodSh, q); // đầu xà
  const sn = curve([[L - ex - 6, top + 10], [x - w * 0.25, top - ph * 0.5 - 14], [x, top - ph - 18], [x + w * 0.25, top - ph * 0.5 - 14], [L + w + ex + 6, top + 10], [L + w + ex - 6, top + 22], [L + w + ex - 30, top + 16], [L + w * 0.75, top + 24], [L + w * 0.5, top + 14], [L + w * 0.3, top + 26], [L - ex + 16, top + 20]], true, 6);
  paint(c, sn, P6.snowLit); inkLine(c, sn, 2.2, '#5a6488', 2, false);
  for (let q = 0; q < 5; q++) { const ix = L - ex + 20 + q * (w + ex * 2 - 40) / 4; paint(c, [[ix - 3, top + 16], [ix + 3, top + 16], [ix, top + 34 + (q % 2) * 10]], '#dfe8ff'); } // nhũ băng
  if (o.chim !== false) { const cx = x + w * 0.22; boxInk(c, cx - 14, top - ph * 0.35, 28, 50, P6.stone, 2); paint(c, curve(oval(cx, top - ph * 0.35 - 52, 18, 7, 10), true, 3), P6.snowLit); }
  return { lights, chim: [x + w * 0.22, top - ph * 0.35 - 60] };
}
function churchOut(c, x, gy) { // nhà thờ làng: tường trắng, tháp chuông mái củ hành phủ đồng xanh
  const lights = [];
  boxInk(c, x - 140, gy + 6, 300, 236, '#e8e2d6', 2.8);
  paint(c, [[x + 60, gy + 6], [x + 60, gy - 230], [x + 160, gy - 230], [x + 160, gy + 6]], 'rgba(90,80,110,.16)');
  [[x - 70], [x + 90]].forEach(([wx]) => { const a = curve([[wx - 22, gy - 70], [wx - 22, gy - 150], [wx, gy - 178], [wx + 22, gy - 150], [wx + 22, gy - 70]], true, 6); blob(c, a, '#e8b870', 2, INK, wx, 6); inkLine(c, [[wx, gy - 176], [wx, gy - 70]], 1.4, '#7a5a3a'); lights.push([wx, gy - 120]); });
  const dr = curve([[x + 0, gy + 4], [x + 0, gy - 90], [x + 26, gy - 118], [x + 52, gy - 90], [x + 52, gy + 4]], true, 6); blob(c, dr, '#5a3a24', 2.4, INK, 4, 6); inkLine(c, [[x + 26, gy - 116], [x + 26, gy]], 1.4, '#3a2418');
  const rf = [[x - 160, gy - 224], [x + 10, gy - 330], [x + 180, gy - 224]]; paint(c, [rf[0], rf[1], rf[2], [x + 180, gy - 210], [x + 10, gy - 316], [x - 160, gy - 210]], P6.roof);
  const sn = curve([[x - 166, gy - 220], [x + 10, gy - 338], [x + 186, gy - 220], [x + 160, gy - 212], [x + 10, gy - 318], [x - 140, gy - 210]], true, 5); paint(c, sn, P6.snowLit); inkLine(c, sn, 2, '#5a6488', 1, false);
  // tháp
  const tx = x - 196; boxInk(c, tx - 48, gy + 6, 96, 430, '#ece6da', 2.8);
  paint(c, [[tx + 16, gy + 6], [tx + 16, gy - 424], [tx + 48, gy - 424], [tx + 48, gy + 6]], 'rgba(90,80,110,.16)');
  paint(c, curve(oval(tx, gy - 330, 24, 24, 18), true, 3), '#f4eee0'); inkLine(c, curve(oval(tx, gy - 330, 24, 24, 18), true, 3), 2.2, INK, 1, false); inkLine(c, [[tx, gy - 330], [tx, gy - 346]], 2, INK); inkLine(c, [[tx, gy - 330], [tx + 11, gy - 326]], 2, INK); // đồng hồ
  const lv = curve([[tx - 14, gy - 360], [tx - 14, gy - 396], [tx, gy - 410], [tx + 14, gy - 396], [tx + 14, gy - 360]], true, 5); blob(c, lv, '#2a2436', 2, INK, 2, 5); // ô cửa gác chuông
  const on = curve([[tx - 56, gy - 424], [tx - 46, gy - 452], [tx - 30, gy - 470], [tx - 40, gy - 496], [tx - 18, gy - 520], [tx, gy - 532], [tx + 18, gy - 520], [tx + 40, gy - 496], [tx + 30, gy - 470], [tx + 46, gy - 452], [tx + 56, gy - 424]], true, 6);
  blob(c, on, P6.copper, 2.6, INK, 3, 6); within(c, on, () => paint(c, [[tx + 6, gy - 540], [tx + 70, gy - 540], [tx + 70, gy - 420], [tx + 6, gy - 420]], 'rgba(20,40,40,.35)'));
  paint(c, curve([[tx - 50, gy - 440], [tx - 28, gy - 466], [tx - 8, gy - 470], [tx - 26, gy - 448]], true, 4), P6.snowLit);
  inkLine(c, [[tx, gy - 532], [tx, gy - 580]], 3, INK); inkLine(c, [[tx - 10, gy - 566], [tx + 10, gy - 566]], 3, INK);
  return { lights, door: x + 26 };
}

// ---------- CẢNH: trang sáu ----------
const MUC_HONG_5 = ['Có một giai điệu đi theo em suốt mấy đêm rồi…', 'đêm nay nó sẽ có tên.'];
SC.trang6 = {
  enter() { this.t0 = performance.now(); this.ready = false; this.zoom = 0; paperFlip(1); if (typeof A5 !== 'undefined') hushAll(A5, 3); keLoad(['M6-01', 'M6-02', 'M6-03', 'M6-04', 'M6-05', 'M6-06', 'M6-07', 'M6-08', 'M6-09', 'M6-10', 'M6-11']); setTimeout(() => { this.ready = true; hints(['chạm vào trang tranh'], 3); }, FAST ? 300 : 3600); },
  draw(c, now) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save();
    if (this.zoom > 0) { const z = 1 + ease(this.zoom) * 2.4; c.translate(SX + PW / 2, 420); c.scale(z, z); c.translate(-(SX + PW / 2), -420); }
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const a = smooth(0.4, 1.6, t);
    text(c, 'Đêm thứ ba · trang sáu', SX - PW / 2, PY0 + 150, 32, 0.7 * a, 'center', '58,40,34');
    text(c, 'Đêm cây đàn không kêu', SX - PW / 2, PY0 + 214, 38, 0.92 * a, 'center', '58,40,34', SERIF);
    inkLine(c, [[SX - PW / 2 - 70, PY0 + 246], [SX - PW / 2 + 70, PY0 + 246]], 1.6, `rgba(58,42,34,${0.6 * a})`);
    text(c, 'Oberndorf, nước Áo, năm 1818', SX - PW / 2, PY0 + 294, 26, 0.6 * a, 'center', '58,40,34');
    text(c, MUC_HONG_5[0], SX - PW / 2, PY1 - 120, 24, 0.9 * smooth(1.4, 2.6, t), 'center', '200,90,130'); text(c, MUC_HONG_5[1], SX - PW / 2, PY1 - 86, 24, 0.9 * smooth(2, 3.2, t), 'center', '200,90,130');
    if (!tranh20(c, 'trang6', t, now)) {
    // tranh phác: khung cửa, cây ghi-ta dựa tường, bóng người cầm đèn đi xa
    const k = smooth(0.8, 3.2, t), d = (pts, a0, a1, sz) => { const u = clamp((k - a0) / (a1 - a0), 0, 1); if (u > 0) inkLine(c, pts.slice(0, Math.max(2, Math.floor(pts.length * u))), sz, PAPER_INK, a0 * 9); };
    const bx = SX + 150, by = 640;
    d([[bx - 70, by], [bx - 70, by - 190], [bx + 70, by - 190], [bx + 70, by]], 0, 0.35, 2.4);
    d([[bx - 120, by - 190], [bx, by - 260], [bx + 120, by - 190]], 0.2, 0.45, 2);
    d([[SX + 30, by + 2], [SX + 480, by + 2]], 0.05, 0.4, 1.8);
    if (k > 0.4) { c.globalAlpha = smooth(0.4, 0.8, k) * 0.9; drawGuitar(c, bx + 108, by - 8, 0.7, -0.18); c.globalAlpha = 1; }
    if (k > 0.6) { const g = smooth(0.6, 1, k), gx = SX + 400; c.globalAlpha = g; drawGac(c, gx, by, 0.4, { look: 1, litSide: 1, step: now * 0.004 }); drawLantern(c, gx + 16, by - 30, 0.4, '255,170,205', 1); halo(c, gx + 16, by - 30, 40, '255,170,205', 0.5 * g); c.globalAlpha = 1; drawTuft(c, gx - 4, by - 134 * 0.4 - 2, 0.4, smooth(4.4, 4.7, t) * (1 - smooth(5.5, 5.9, t))); }
    for (let q = 0; q < 26; q++) { const sx = SX + 40 + ((q * 97) % 440), sy = PY0 + 40 + ((q * 53 + now * 0.012) % (by - PY0 - 40)); c.globalAlpha = 0.5 * k; paint(c, curve(oval(sx, sy, 2, 2, 6), true, 2), PAPER_INK); } c.globalAlpha = 1;
    }
    c.restore();
    darkness(c, 0.7 - this.zoom * 0.2, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX + 60, y: 430, r: 760, a: 0.9 }], '6,4,12');
    if (this.zoom > 0) { c.fillStyle = `rgba(0,0,0,${smooth(0.55, 1, this.zoom)})`; c.fillRect(-400, -400, W + 800, H + 800); }
    vignette(c, 0.7); grain(c, 0.45);
  },
  tap(p) {
    if (!this.ready || this.zoom > 0 || p[0] < SX) return;
    hintsOff(); paperFlip(0);
    const t0 = performance.now(); const tk = () => { this.zoom = Math.min(1, (performance.now() - t0) / 1500); if (this.zoom < 1) requestAnimationFrame(tk); }; tk();
    setTimeout(() => go('lang', 1400), 1200);
  },
};

// ---------- CẢNH: làng Oberndorf ----------
let BG6 = null;
const HOUSES6 = [[920, 300, 250, 0.7, 0], [1320, 250, 220, 0.4, 0], [2560, 270, 230, 0.8, 0], [GRUBER_X, 360, 260, 1, 1]];
function bakeM6() {
  seed = 61; BG6 = {};
  const [sky, s] = layer(); BG6.sky = sky;
  const gr = s.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, P6.sky); gr.addColorStop(1, P6.sky2); s.fillStyle = gr; s.fillRect(0, 0, W, H);
  for (let i = 0; i < 240; i++) { const x = rnd() * W, y = rnd() * 520, v = rnd(); s.fillStyle = v > 0.8 ? '#e6e2ff' : '#7a78a8'; s.beginPath(); s.arc(x, y, 0.6 + v * 1.2, 0, 6.283); s.fill(); }
  const [mt, m] = layer(3200, 520); BG6.nui = mt; // dãy Alps xa, đỉnh tuyết
  const ridge = []; for (let x = 0; x <= 3200; x += 80) ridge.push([x, 260 - Math.abs(Math.sin(x * 0.0021 + 1)) * 170 - Math.sin(x * 0.007) * 26]);
  paint(m, ridge.concat([[3200, 520], [0, 520]]), '#2e3660');
  for (let i = 1; i < ridge.length - 1; i++) if (ridge[i][1] < ridge[i - 1][1] && ridge[i][1] < ridge[i + 1][1] && ridge[i][1] < 180) { const [px, py] = ridge[i]; paint(m, curve([[px - 70, py + 50], [px - 20, py + 8], [px, py], [px + 24, py + 10], [px + 60, py + 44], [px + 30, py + 36], [px + 6, py + 48], [px - 26, py + 34]], true, 4), '#aeb6d8'); }
  const [vl, v] = layer(3200, 300); BG6.xa = vl; // làng xa: mái nhà nhỏ, đèn ấm
  for (let k = 0; k < 40; k++) { const x = k * 82 + rnd() * 30, y = 200 + rnd() * 40, w = 40 + rnd() * 30; paint(v, [[x, y], [x + w, y], [x + w, y - 26], [x + w / 2, y - 46], [x, y - 26]], '#3a3e66'); paint(v, [[x - 6, y - 24], [x + w / 2, y - 48], [x + w + 6, y - 24], [x + w / 2, y - 40]], '#b8c0e0'); if (rnd() > 0.4) { v.fillStyle = '#ffc878'; v.fillRect(x + w * 0.3, y - 18, 6, 7); } }
  paint(v, [[0, 210], [3200, 210], [3200, 300], [0, 300]], '#525c88');
  // lớp gần: nhà, nhà thờ, cầu
  const [nr, n] = layer(W6, H); BG6.gan = nr; BG6.lights = [];
  const co = churchOut(n, CHURCH_X, gY6(CHURCH_X)); BG6.lights.push(...co.lights); BG6.door = co.door; BG6.chim = [];
  HOUSES6.forEach(([x, w, h, lit, door]) => { const r = alpHouse(n, x, gY6(x), w, h, { lit, door, doorU: -0.12 }); BG6.lights.push(...r.lights); BG6.chim.push(r.chim); });
  // hàng rào gỗ phủ tuyết giữa các nhà
  [[600, 760], [1460, 1620], [2340, 2420], [2720, 2920]].forEach(([a, b]) => { for (let x = a; x <= b; x += 26) { boxInk(n, x - 3, gY6(x) + 4, 7, 46, P6.wood, 1.4); paint(n, curve(oval(x, gY6(x) - 44, 6, 3, 6), true, 2), P6.snowLit); } inkLine(n, [[a, gY6(a) - 26], [b, gY6(b) - 26]], 4, P6.woodSh); inkLine(n, [[a, gY6(a) - 12], [b, gY6(b) - 12]], 4, P6.woodSh); });
  // cầu đá qua sông Salzach: mặt cầu chính là con đường, sông chảy phía trước
  const [b0, b1] = BRIDGE;
  paint(n, [[b0, gY6(b0) + 12], [b1, gY6(b1) + 12], [b1 + 60, H + 20], [b0 - 60, H + 20]], P6.water);
  for (let q = 0; q < 16; q++) { const y = gY6(b0) + 60 + q * 14, x0 = b0 + (q * 71) % 400; n.globalAlpha = 0.5; inkLine(n, [[x0, y], [x0 + 60 + (q % 3) * 20, y]], 2, '#4a5a8a', q); } n.globalAlpha = 1;
  for (let q = 0; q < 6; q++) { const ix = b0 + 40 + q * 95, iy = gY6(ix) + 90 + (q % 3) * 40; paint(n, curve(oval(ix, iy, 34, 9, 10, 0.12, q), true, 3), '#c8d4f0'); } // tảng băng trôi
  for (let x = b0; x <= b1; x += 34) boxInk(n, x, gY6(x) + 40, 34, 28, P6.stone, 1.6); // thành cầu (mặt trước)
  paint(n, curve([[b0, gY6(b0) + 10], [(b0 + b1) / 2, gY6((b0 + b1) / 2) + 6], [b1, gY6(b1) + 10]], false, 4).concat([[b1, gY6(b1) + 14], [b0, gY6(b0) + 14]]), P6.snowLit);
  BG6.lamp = [[760, gY6(760)], [1560, gY6(1560)], [2400, gY6(2400)]]; // cột đèn dầu
  BG6.lamp.forEach(([x, y]) => { boxInk(n, x - 4, y + 4, 8, 150, '#2a2a36', 1.6); boxInk(n, x - 14, y - 146, 28, 34, '#3a3a48', 1.6); });
}
function drawLang(c, now) {
  c.drawImage(BG6.sky, 0, 0);
  const par = (img, k, y, wrap) => { const o = -((M6.cam * k) % wrap + wrap) % wrap; c.drawImage(img, o, y); c.drawImage(img, o + wrap, y); };
  par(BG6.nui, 0.1, 140, 3200); par(BG6.xa, 0.3, 330, 3200);
  const gp = []; for (let x = -40; x <= W + 40; x += 40) gp.push([x, gY6(x + M6.cam)]);
  paint(c, gp.concat([[W + 40, H + 200], [-40, H + 200]]), P6.snow);
  c.drawImage(BG6.gan, -M6.cam, 0);
  inkLine(c, gp.filter(([x]) => x + M6.cam < BRIDGE[0] - 20 || x + M6.cam > BRIDGE[1] + 20), 3, '#2a2a48');
  BG6.lights.forEach(([x, y]) => halo(c, x - M6.cam, y, 80, P6.warm, 0.3 + 0.04 * Math.sin(now * 0.003 + x)));
  BG6.lamp.forEach(([x, y], i) => { const sx = x - M6.cam; halo(c, sx, y - 130, 120, P6.warm, 0.5); paint(c, curve(oval(sx, y - 130, 6, 9, 8), true, 2), '#ffd890'); });
  BG6.chim.forEach(([x, y], i) => { for (let k = 0; k < 4; k++) { const u = (now * 0.00012 + k / 4 + i * 0.3) % 1; c.globalAlpha = (1 - u) * 0.3; paint(c, curve(oval(x - M6.cam + u * 40 + Math.sin(u * 6 + k) * 8, y - u * 150, 12 + u * 18, 9 + u * 12, 10), true, 3), '#9aa0c0'); } }); c.globalAlpha = 1;
}
SC.lang = {
  enter() {
    if (!BG6) bakeM6();
    if (!A6.wind) { A6.wind = loopNoise(0.0001, 'bandpass', 700, 1.2, 1); ramp(A6.wind.g.gain, 0.02, 4); } else ramp(A6.wind.g.gain, 0.02, 2);
    if (!M6.vao) { M6.vao = 1; M6.wx = M6.tx = 640; (async () => { await waitMs(1000); await keP('M6-01', { khi: { 1: () => { M6.canWalk = true; } } }); if (M6.canWalk) hints(['chạm vào cửa nhà thờ để vào'], 3); })(); }
    else { M6.wx = M6.tx = BG6.door + 40; M6.canWalk = true; hints(['mang bài thơ qua cầu, tới nhà thầy giáo ở cuối làng'], 4); }
  },
  draw(c, now, dt) {
    if (!BG6) bakeM6();
    let walking = false;
    const lim1 = M6.tho ? GUITAR_X - 120 : 1500;
    if (M6.hold && M6.canWalk) M6.tx = M6.cam + clamp(M6.hold[0], 100, 1500) + (M6.hold[0] > 800 ? 260 : -260);
    if (M6.canWalk) { const dx = clamp(M6.tx, 200, lim1) - M6.wx; if (Math.abs(dx) > 3) { walking = true; M6.wx += Math.sign(dx) * Math.min(Math.abs(dx), 150 * dt); } }
    if (walking) { M6.step += dt * 8; if (Math.floor(M6.step / Math.PI) !== M6.lastStep) { M6.lastStep = Math.floor(M6.step / Math.PI); const onB = M6.wx > BRIDGE[0] && M6.wx < BRIDGE[1]; if (onB) { const t = ac.currentTime; burst(t, 0.06, 'bandpass', 900, 1.5, 0.12); } else crunch(); } }
    if (!M6.tho && M6.tx > 1480 && M6.canWalk && !M6.said.chua) { M6.said.chua = 1; hints(['còn chưa có bài thơ… vào nhà thờ trước đã'], 2); }
    M6.cam = clamp(lerp(M6.cam, M6.wx - 640, Math.min(1, dt * 3)), 0, W6 - W);
    if (A6.wind) A6.wind.g.gain.setTargetAtTime(0.02 * breath(now) * (KE.on ? 0.6 : 1), ac.currentTime, 0.6);
    drawLang(c, now);
    // người gác đèn vừa đặt đàn, rời đi về phía cuối làng
    if (M6.tho && M6.wx > 2350 && !M6.gacAt) M6.gacAt = now;
    if (M6.gacAt) { const u = (now - M6.gacAt) / 6000; if (u < 1) { const gx = lerp(GUITAR_X + 60, GUITAR_X + 420, u) - M6.cam, gy = gY6(GUITAR_X + 200) + 2; c.globalAlpha = 1 - smooth(0.7, 1, u); drawGac(c, gx, gy, 0.8, { look: 1, litSide: 1, step: now * 0.008 }); drawLantern(c, gx + 30, gy - 56, 0.8, '255,170,205', 1); halo(c, gx + 30, gy - 56, 120, '255,170,205', 0.6); drawTuft(c, gx - 8, gy - 134 * 0.8 - 2, 0.8, smooth(0.25, 0.3, u) * (1 - smooth(0.42, 0.47, u))); c.globalAlpha = 1; } }
    // cây ghi-ta dựa bên cửa, phủ lớp tuyết mỏng
    const gsx = GUITAR_X - M6.cam, ggy = gY6(GUITAR_X);
    if (gsx > -200 && gsx < W + 200) { drawGuitar(c, gsx, ggy - 70, 0.9, -0.2, { snow: 0.9 }); if (M6.tho && M6.wx > GUITAR_X - 300) halo(c, gsx, ggy - 100, 120, '255,214,170', 0.2 + 0.1 * Math.sin(now * 0.004)); }
    // bé tím (cầm tờ thơ khi đã lấy)
    const ex = M6.wx - M6.cam, ey = gY6(M6.wx) + 4, bob = walking ? -Math.abs(Math.sin(M6.step)) * 4 : 0;
    drawEm(c, ex, ey + bob, 1, { look: M6.tx < M6.wx ? -0.5 : 0.5, step: walking ? M6.step : 0, wind: 0.3, lit: 0.4 });
    if (M6.tho) { c.save(); c.translate(ex + 34, ey - 50 + bob); c.rotate(0.2 + Math.sin(now * 0.006) * 0.06); if (co20('d6')) lop9(c, 'e6tho1', 0, 16, 0.62); else { boxInk(c, -12, 16, 24, 30, '#f0e6cc', 1.6); for (let q = 0; q < 4; q++) inkLine(c, [[-7, -6 + q * 5], [7, -6 + q * 5]], 1, '#8a7a60'); } c.restore(); }
    if (!M6.said.cua && M6.tho && M6.wx > GUITAR_X - 260) { M6.said.cua = 1; M6.canWalk = false; hintsOff(); (async () => { await keP('M6-04'); M6.canGuitar = 1; hints(['chạm vào cây đàn'], 3); })(); }
    // tuyết rơi
    for (let q = 0; q < 70; q++) { const sx = ((q * 137 + now * 0.02 * (1 + (q % 3) * 0.3)) % (W + 100)) - 50 - (M6.cam * 0.3) % 100, sy = ((q * 211 + now * 0.04 * (1 + (q % 4) * 0.2)) % (H + 40)) - 20; c.globalAlpha = 0.4 + (q % 3) * 0.2; paint(c, curve(oval(sx, sy, 2 + (q % 3), 2 + (q % 3), 6), true, 2), '#eef2ff'); } c.globalAlpha = 1;
    darkness(c, 0.42, [{ x: ex, y: ey - 50, r: 240, a: 0.7 }, ...BG6.lamp.map(([x, y]) => ({ x: x - M6.cam, y: y - 120, r: 260, a: 0.7 })), ...BG6.lights.map(([x, y]) => ({ x: x - M6.cam, y, r: 140, a: 0.6 })), { x: gsx, y: ggy - 100, r: 150, a: 0.5 }], '6,8,26');
    vignette(c, 0.6); grain(c, 0.45);
  },
  down(p) {
    const dsx = BG6.door - M6.cam, dy = gY6(BG6.door);
    if (!M6.tho && M6.canWalk && Math.abs(p[0] - dsx) < 80 && p[1] > dy - 160 && p[1] < dy + 30) { M6.canWalk = false; hintsOff(); const w0 = M6.wx, t0 = performance.now(); const tk = () => { const u = Math.min(1, (performance.now() - t0) / 900); M6.wx = lerp(w0, BG6.door, ease(u)); M6.step += 0.15; if (u < 1) requestAnimationFrame(tk); else { const t = ac.currentTime; burst(t, 0.4, 'lowpass', 300, 1, 0.12); go('nhatho', 1400); } }; tk(); return; }
    if (M6.canGuitar && Math.abs(p[0] - (GUITAR_X - M6.cam)) < 110 && p[1] > gY6(GUITAR_X) - 260) { M6.canGuitar = 0; hintsOff(); pluck(ac.currentTime, 55, 0.06); pluck(ac.currentTime + 0.12, 60, 0.05); pluck(ac.currentTime + 0.24, 64, 0.05); setTimeout(() => go('gruber', 1600), 900); return; }
    M6.hold = p;
  },
  move(p, b) { if (b) M6.hold = p; },
  up() { M6.hold = null; M6.tx = M6.wx; return false; },
};

// ---------- trong nhà thờ (dùng chung cho cảnh hát) ----------
const ORG = { x: 1260, w: 300 }; // đàn ống bên phải
function drawChurchIn(c, now, lit) {
  const FL = 700;
  c.fillStyle = '#5a5248'; c.fillRect(-400, -400, W + 800, H + 800);
  paint(c, [[-400, -400], [W + 400, -400], [W + 400, FL], [-400, FL]], '#cfc4b0'); // tường trát vôi
  for (let q = 0; q < 6; q++) { const px = 60 + q * 300; boxInk(c, px - 22, FL, 44, FL + 20, '#dcd2be', 2); boxInk(c, px - 30, 120, 60, 16, '#bcb09a', 1.6); } // trụ tường
  paint(c, [[-400, -400], [W + 400, -400], [W + 400, 100], [-400, 100]], '#a89c86'); inkLine(c, [[-60, 100], [W + 60, 100]], 3, INK);
  [[230], [530]].forEach(([wx]) => { const a = curve([[wx - 60, 470], [wx - 60, 250], [wx, 180], [wx + 60, 250], [wx + 60, 470]], true, 8); paint(c, a, lit ? '#1a2244' : '#26305a'); within(c, a, () => { for (let q = 0; q < 14; q++) { const sx = wx - 60 + ((q * 37 + now * 0.01) % 120), sy = 180 + ((q * 61 + now * 0.03) % 290); paint(c, curve(oval(sx, sy, 2, 2, 6), true, 2), '#e8ecff'); } paint(c, curve([[wx - 70, 440], [wx - 20, 420], [wx + 70, 436], [wx + 70, 480], [wx - 70, 480]], true, 4), '#aab4d8'); }); inkLine(c, a, 3, INK, wx, false); inkLine(c, [[wx, 186], [wx, 470]], 2.4, '#5a5048'); inkLine(c, [[wx - 60, 330], [wx + 60, 330]], 2.4, '#5a5048'); boxInk(c, wx - 72, 486, 144, 16, '#bcb09a', 1.8); halo(c, wx, 320, 160, '150,170,230', lit ? 0.1 : 0.22); });
  paint(c, [[-400, FL], [W + 400, FL], [W + 400, H + 400], [-400, H + 400]], '#6a5a48'); for (let q = 0; q < 16; q++) inkLine(c, [[q * 120 - 60, FL], [q * 120 - 200, H + 20]], 1.6, '#4a3e30', q); for (let r = 1; r < 5; r++) inkLine(c, [[-60, FL + r * 50], [W + 60, FL + r * 50]], 1.4, '#4a3e30', r); inkLine(c, [[-60, FL], [W + 60, FL]], 3, INK);
  // bàn thờ giữa, hai chân nến
  const ax = 860; boxInk(c, ax - 130, FL, 260, 120, '#e8e0cc', 2.6); paint(c, [[ax - 130, FL - 120], [ax + 130, FL - 120], [ax + 130, FL - 96], [ax - 130, FL - 96]], '#8a3a40'); inkLine(c, [[ax - 130, FL - 96], [ax + 130, FL - 96]], 2, INK);
  for (let q = 0; q < 8; q++) inkLine(c, [[ax - 122 + q * 35, FL - 96], [ax - 118 + q * 35, FL - 84]], 1.4, '#c8a860', q);
  const cands = [[ax - 90, FL - 120], [ax + 90, FL - 120], [ax - 40, FL - 120], [ax + 40, FL - 120]];
  cands.forEach(([x, y], i) => { boxInk(c, x - 10, y, 20, 8, '#c8a860', 1.4); inkLine(c, [[x, y - 8], [x, y - 40]], 3, '#c8a860'); boxInk(c, x - 6, y - 40, 12, 46, '#f4ead2', 1.4); if (lit) { const fl = 0.85 + 0.15 * Math.sin(now * 0.02 + i * 2); halo(c, x, y - 96, 64, '255,200,120', 0.4 * fl); paint(c, curve([[x, y - 112], [x + 6, y - 96], [x, y - 88], [x - 6, y - 96]], true, 4), '#ffd890'); } });
  // ghế dài bên trái (nhìn nghiêng)
  for (let r = 0; r < 3; r++) { const px = 120 + r * 170, py = FL; boxInk(c, px - 10, py, 20, 110, P6.woodSh, 2); boxInk(c, px - 70, py - 60, 140, 16, P6.wood, 2); boxInk(c, px + 50, py, 16, 60, P6.woodSh, 1.6); boxInk(c, px - 70, py, 16, 60, P6.woodSh, 1.6); }
  // đàn ống: thùng gỗ, hàng ống bạc, bàn phím; một ống móp có lỗ nhỏ
  const ox = ORG.x, ow = ORG.w;
  boxInk(c, ox - ow / 2, FL, ow, 230, P6.wood, 3);
  for (let q = 0; q < 4; q++) inkLine(c, [[ox - ow / 2 + 20 + q * 80, FL - 220], [ox - ow / 2 + 20 + q * 80, FL - 10]], 1.4, P6.woodSh, q);
  boxInk(c, ox - ow / 2 - 14, FL - 230, ow + 28, 18, P6.woodSh, 2);
  const pipes = 9; for (let q = 0; q < pipes; q++) { const px = ox - ow / 2 + 22 + q * (ow - 44) / (pipes - 1), ph = 150 + (1 - Math.abs(q - (pipes - 1) / 2) / ((pipes - 1) / 2)) * 140, pb = FL - 246;
    const pp = [[px - 11, pb], [px - 11, pb - ph], [px + 11, pb - ph], [px + 11, pb]]; paint(c, pp, '#b8bccc'); within(c, pp, () => { paint(c, [[px + 2, pb - ph - 4], [px + 14, pb - ph - 4], [px + 14, pb + 4], [px + 2, pb + 4]], 'rgba(60,60,90,.35)'); paint(c, [[px - 8, pb - ph], [px - 4, pb - ph], [px - 4, pb], [px - 8, pb]], 'rgba(255,255,255,.4)'); }); edges6(c, pp, 1.8);
    paint(c, [[px - 11, pb - 20], [px, pb - 34], [px + 11, pb - 20]], '#2a2a36'); }
  ORG.hole = [ox - ow / 2 + 22 + 6 * (ow - 44) / (pipes - 1), FL - 300]; paint(c, curve(oval(ORG.hole[0], ORG.hole[1], 8, 10, 10), true, 3), '#1a1420');
  boxInk(c, ox - 110, FL - 90, 220, 24, '#3a2418', 2); for (let q = 0; q < 14; q++) boxInk(c, ox - 104 + q * 15.5, FL - 92, 13, 14, q % 3 === 1 ? '#2a2020' : '#efe6d0', 1); // bàn phím
  ORG.keys = [ox - 110, FL - 120, 220, 50];
  return { FL, ax, cands };
}
const edges6 = (c, pts, sz) => { for (let i = 0; i < pts.length; i++) inkLine(c, [pts[i], pts[(i + 1) % pts.length]], sz, INK, i, false); };

// ---------- CẢNH: trong nhà thờ, đàn câm ----------
const NT = { t0: 0, phim: 0, chuot: -1, tho: 0, ready: false, emX: 420, pick: 0, dust: [] };
SC.nhatho = {
  enter() { NT.t0 = performance.now(); NT.phim = 0; NT.chuot = -1; NT.ready = false; NT.emX = 420; if (A6.wind) ramp(A6.wind.g.gain, 0.006, 2); setTimeout(() => { NT.ready = true; hints(['thử chạm vào phím đàn ống'], 4); }, FAST ? 300 : 2200); },
  draw(c, now) {
    const { FL } = drawChurchIn(c, now, false);
    // giá đọc với tờ thơ
    const lx = 640, moi = co20('d6'); if (moi) lop9(c, 'e6gia', lx, FL); else { boxInk(c, lx - 8, FL, 16, 150, P6.woodSh, 2); blob(c, [[lx - 46, FL - 150], [lx + 46, FL - 166], [lx + 50, FL - 146], [lx - 42, FL - 130]], P6.wood, 2, INK, 2, 1); }
    if (!NT.pick) { c.save(); c.translate(lx, FL - 160); c.rotate(-0.17); if (moi) lop9(c, 'e6tho1', 0, 8); else boxInk(c, -30, 6, 60, 40, '#f0e6cc', 1.6); if (!moi) for (let q = 0; q < 5; q++) inkLine(c, [[-22, -26 + q * 6], [16 - (q % 2) * 10, -26 + q * 6]], 1, '#8a7a60', q); c.restore(); if (NT.tho) halo(c, lx, FL - 180, 90, '255,230,180', 0.35 + 0.15 * Math.sin(now * 0.005)); }
    // bụi bay khi đàn thở khò khè
    NT.dust = NT.dust.filter((d) => { const u = (now - d.t0) / 1800; if (u > 1) return false; c.globalAlpha = (1 - u) * 0.6; paint(c, curve(oval(d.x + Math.sin(u * 5 + d.k) * 20, d.y - u * 120, 3 + u * 6, 3 + u * 6, 6), true, 2), '#d8d0c0'); c.globalAlpha = 1; return true; });
    // chuột nhắt ló ra từ ống móp
    if (NT.chuot > 0) { const u = smooth(0, 0.6, (now - NT.chuot) / 1000), [hx, hy] = ORG.hole; c.save(); c.beginPath(); c.rect(hx - 60, hy - 80, 120, 86); c.clip(); drawMouse(c, hx + 4, hy + 30 - u * 34, 0.9, { tail: false, sway: Math.sin(now * 0.004) * 0.1 }); c.restore(); }
    drawEm(c, NT.emX, FL, 1.2, { look: 0.5, lit: -0.3, step: NT.walk ? now * 0.012 : 0 });
    if (NT.pick) { c.save(); c.translate(NT.emX + 40, FL - 60); c.rotate(0.2); if (moi) lop9(c, 'e6tho1', 0, 18, 0.66); else boxInk(c, -14, 18, 28, 34, '#f0e6cc', 1.6); c.restore(); }
    darkness(c, 0.5, [{ x: 230, y: 320, r: 300, a: 0.7 }, { x: 530, y: 320, r: 300, a: 0.7 }, { x: NT.emX, y: FL - 60, r: 220, a: 0.6 }, { x: 640, y: FL - 170, r: 160 * (NT.tho ? 1 : 0.4), a: 0.6 }, { x: ORG.x, y: FL - 200, r: 260, a: 0.4 }], '10,10,24');
    vignette(c, 0.6); grain(c, 0.45);
  },
  tap(p) {
    if (!NT.ready) return;
    const [kx, ky, kw, kh] = ORG.keys;
    if (!NT.tho && inR(p, { x: kx - 20, y: ky - 30, w: kw + 40, h: kh + 60 })) {
      hintsOff(); wheeze(); NT.phim++; for (let q = 0; q < 8; q++) NT.dust.push({ x: ORG.x - 100 + q * 26, y: 420, k: q, t0: performance.now() });
      if (NT.phim === 2 && NT.chuot < 0) { setTimeout(() => { NT.chuot = performance.now(); squeak(); }, 900); NT.ready = false; (async () => { await waitMs(1600); await keP('M6-02', { khi: { 2: () => { NT.tho = 1; NT.ready = true; } } }); if (NT.ready && !NT.pick) hints(['trên giá đọc có một tờ giấy'], 3); })(); }
      else if (NT.phim === 1) hints(['chạm thêm lần nữa xem'], 2);
      return;
    }
    if (NT.tho && !NT.pick && Math.abs(p[0] - 640) < 90 && p[1] > 460 && p[1] < 620) {
      hintsOff(); keQua('M6-02'); NT.ready = false; NT.walk = 1; const x0 = NT.emX, t0 = performance.now();
      const tk = () => { const u = Math.min(1, (performance.now() - t0) / 1000); NT.emX = lerp(x0, 580, ease(u)); if (u < 1) requestAnimationFrame(tk); else { NT.walk = 0; NT.pick = 1; M6.tho = 1; paperRustle(); (async () => { await keP('M6-03', { ngay: 1 }); go('lang', 1400); })(); } }; tk();
    }
  },
};

// ---------- CẢNH: nhà thầy giáo, ghép nét nhạc ----------
const GR = { t0: 0, slot: 1, done: [1, 0, 0, 0, 0, 0], cards: [], fly: null, shake: null, ready: false, fin: 0, lap: 0 };
const PAPER6 = { x: 290, y: 96, w: 1020, h: 390 };
const slotR = (i) => ({ x: PAPER6.x + 30 + (i % 3) * 330, y: PAPER6.y + 40 + Math.floor(i / 3) * 170, w: 300, h: 140 });
function notesOf(si, kind) { // các nốt của một câu (đúng / đảo ngược / lệch cao độ), toạ độ theo khung 0..1
  const [a, b] = SLOT6[si], base = ON6[a]; let ns = []; for (let i = a; i <= b; i++) ns.push([STILLE[i][0], (ON6[i] - base) / 24]);
  if (kind === 'nguoc') { const ms = ns.map((n) => n[0]).reverse(); ns = ns.map((n, i) => [ms[i], n[1]]); }
  if (kind === 'lech') { const sh = ns[0][0] > 68 ? -7 : 7; ns = ns.map(([m, u]) => [m + sh, u]); }
  return ns;
}
const yOf = (m, r) => r.y + r.h - 16 - (m - 57) * ((r.h - 32) / 22);
function drawContour(c, ns, r, a = 1, col = PAPER_INK) {
  const pts = ns.map(([m, u]) => [r.x + 18 + u * (r.w - 36), yOf(m, r)]);
  c.globalAlpha = a * 0.25; for (let q = 0; q < 5; q++) inkLine(c, [[r.x + 8, r.y + 24 + q * ((r.h - 48) / 4)], [r.x + r.w - 8, r.y + 24 + q * ((r.h - 48) / 4)]], 0.8, col, q, false); c.globalAlpha = a; // dòng kẻ nhạc mờ
  if (pts.length > 1) inkLine(c, curve(pts, false, 6), 2.6, col, 3);
  pts.forEach(([x, y]) => paint(c, curve(oval(x, y, 5.5, 4.5, 8, 0, x), true, 2), col));
  c.globalAlpha = 1; return pts;
}
function dealCards() {
  const s = GR.slot, kinds = ['dung', 'nguoc', 'lech'], order = [[1, 0, 2], [2, 1, 0], [0, 2, 1], [1, 2, 0], [2, 0, 1], [0, 1, 2]][s];
  GR.cards = order.map((k, i) => ({ kind: kinds[k], ns: notesOf(s, kinds[k]), x: 300 + i * 340, y: 528, w: 300, h: 140, in: performance.now() + i * 140 }));
}
SC.gruber = {
  enter() {
    GR.t0 = performance.now(); GR.ready = false; GR.slot = 1; GR.done = [1, 0, 0, 0, 0, 0]; GR.cards = []; GR.fin = 0; GR.miss = 0;
    if (A6.wind) ramp(A6.wind.g.gain, 0.004, 2);
    (async () => { await waitMs(1200); await keP('M6-05', { khi: { 1: () => { dealCards(); GR.ready = true; } } }); if (GR.slot === 1 && !GR.busy) hints(['chạm vào mảnh giấy có nét nhạc nối vừa ô trống đang sáng', 'nhìn hai chấm mực trong ô trống: nét đúng bắt đầu và kết thúc đúng hai chấm ấy', 'chạm ô đã điền để nghe lại'], 10); })();
  },
  draw(c, now) {
    const FL = 700, moi = co20('d6'), P = PAPER6; if (moi) phongThay20(c, now); else {
    c.fillStyle = '#5a4434'; c.fillRect(-400, -400, W + 800, H + 800);
    paint(c, [[-400, -400], [W + 400, -400], [W + 400, FL], [-400, FL]], '#c8b49a'); // tường vữa ấm
    for (let q = 0; q < 5; q++) boxInk(c, -40 + q * 420, FL, 26, FL + 40, '#7a5236', 2); // cột gỗ
    boxInk(c, -40, 60, W + 80, 34, '#6a4630', 2.4);
    // cửa sổ nhỏ: tuyết và đèn làng
    const wx = 110, wy = 150; const wn = [[wx - 70, wy + 180], [wx - 70, wy], [wx + 70, wy], [wx + 70, wy + 180]]; paint(c, wn, '#1c2650'); within(c, wn, () => { for (let q = 0; q < 10; q++) paint(c, curve(oval(wx - 60 + ((q * 41) % 120), wy + ((q * 53 + now * 0.03) % 180), 2, 2, 6), true, 2), '#e8ecff'); paint(c, [[wx - 70, wy + 150], [wx + 70, wy + 140], [wx + 70, wy + 180], [wx - 70, wy + 180]], '#aab4d8'); [[wx - 30, wy + 138], [wx + 30, wy + 132]].forEach(([x, y]) => { c.fillStyle = '#ffc878'; c.fillRect(x, y, 6, 6); }); }); edges6(c, wn, 3); inkLine(c, [[wx, wy], [wx, wy + 180]], 3, '#5a3a24'); inkLine(c, [[wx - 70, wy + 90], [wx + 70, wy + 90]], 3, '#5a3a24');
    // giá nhạc gỗ giữ tờ giấy lớn
    boxInk(c, W / 2 - 10, FL, 20, 220, '#5a3a24', 2);
    const pp = [[P.x, P.y + P.h], [P.x + 4, P.y], [P.x + P.w, P.y + 4], [P.x + P.w - 4, P.y + P.h]]; paint(c, pp, '#efe4c8'); within(c, pp, () => { c.globalAlpha = 0.25; for (let q = 0; q < 8; q++) paint(c, curve(oval(P.x + 80 + q * 130, P.y + 60 + (q % 3) * 120, 50, 30, 10, 0.2, q), true, 3), '#d8c8a0'); c.globalAlpha = 1; }); edges6(c, pp, 2.4);
    boxInk(c, P.x - 20, P.y + P.h + 18, P.w + 40, 18, '#5a3a24', 2);
    }
    // các ô câu nhạc
    for (let i = 0; i < 6; i++) {
      const r = slotR(i);
      if (GR.done[i]) { const k = typeof GR.done[i] === 'number' && GR.done[i] > 1 ? smooth(GR.done[i], GR.done[i] + 600, now) : 1; drawContour(c, notesOf(i, 'dung'), r, k); if (i === 3) text(c, 'lặp lại', r.x + r.w - 40, r.y + 18, 20, 0.6 * k, 'center', '58,40,34'); }
      else { c.setLineDash([6, 8]); c.strokeStyle = 'rgba(58,40,34,.35)'; c.lineWidth = 1.6; c.strokeRect(r.x + 4, r.y + 4, r.w - 8, r.h - 8); c.setLineDash([]);
        const ns = notesOf(i, 'dung'), a = ns[0], b = ns[ns.length - 1]; // chấm mực đầu và cuối: gợi ý nằm trong hình
        [[a, 0], [b, 1]].forEach(([n, e]) => { const x = r.x + 18 + n[1] * (r.w - 36) + (e ? 0 : 0), y = yOf(n[0], r); paint(c, curve(oval(x, y, 6, 5, 8), true, 2), 'rgba(58,40,34,.75)'); });
        if (i === GR.slot) { halo(c, r.x + r.w / 2, r.y + r.h / 2, 160, '255,220,150', 0.25 + 0.1 * Math.sin(now * 0.005)); }
      }
    }
    const lx = 150, ly = 500; if (!moi) { // bàn gỗ phía trước với các mảnh giấy
    paint(c, [[-400, 506], [W + 400, 506], [W + 400, H + 400], [-400, H + 400]], '#6a4630'); for (let q = 0; q < 6; q++) inkLine(c, [[-60, 520 + q * 40], [W + 60, 522 + q * 40]], 1.4, '#4a2f20', q); inkLine(c, [[-60, 506], [W + 60, 506]], 3, INK);
    // đèn dầu
    boxInk(c, lx - 26, ly, 52, 16, '#8a6a3a', 1.8); const gl = curve([[lx - 20, ly - 16], [lx - 26, ly - 50], [lx - 12, ly - 80], [lx + 12, ly - 80], [lx + 26, ly - 50], [lx + 20, ly - 16]], true, 6); paint(c, gl, 'rgba(255,230,180,.35)'); inkLine(c, gl, 2, INK, 1, false); paint(c, curve([[lx, ly - 66], [lx + 6, ly - 50], [lx, ly - 40], [lx - 6, ly - 50]], true, 4), '#ffd070'); halo(c, lx, ly - 50, 360, '255,190,110', 0.4 + 0.04 * Math.sin(now * 0.013)); }
    // cây ghi-ta dựa mép bàn
    drawGuitar(c, 1460, 470, 1.25, 0.16, { vib: GR.vib && now - GR.vib < 1800 ? 1.4 * (1 - (now - GR.vib) / 1800) : 0 });
    // mảnh giấy
    GR.cards.forEach((cd, i) => {
      const k = smooth(cd.in, cd.in + 500, now); if (k <= 0) return;
      let x = cd.x, y = cd.y + (1 - k) * 160;
      if (GR.shake && GR.shake.i === i) { const u = (now - GR.shake.t) / 500; if (u < 1) x += Math.sin(u * 30) * 10 * (1 - u); }
      if (GR.fly && GR.fly.i === i) { const u = ease(Math.min(1, (now - GR.fly.t) / 700)), r = slotR(GR.fly.s); x = lerp(cd.x, r.x, u); y = lerp(cd.y, r.y, u); c.globalAlpha = 1 - smooth(0.7, 1, u); }
      const r = { x, y, w: cd.w, h: cd.h }; const pc = [[x, y + cd.h], [x + 3, y], [x + cd.w, y + 3], [x + cd.w - 2, y + cd.h]];
      c.save(); c.translate(x + cd.w / 2, y + cd.h / 2); c.rotate((i - 1) * 0.03); c.translate(-(x + cd.w / 2), -(y + cd.h / 2));
      if (moi) lop9(c, 'e6manh', x, y); else { paint(c, pc, '#f4ead2'); edges6(c, pc, 2); } drawContour(c, cd.ns, r, c.globalAlpha);
      c.restore(); c.globalAlpha = 1;
    });
    drawEm(c, 96, 700, 1.1, { look: 0.6, lit: 0.6, closed: GR.fin && Math.sin(now * 0.002) > 0.3 }); // bé tím đứng cạnh bàn, nhìn lên tờ nhạc
    darkness(c, 0.4, [{ x: lx, y: ly - 50, r: 700, a: 0.9 }, { x: W / 2, y: 300, r: 640, a: 0.6 }, { x: 1460, y: 400, r: 260, a: 0.5 }], '14,8,10');
    vignette(c, 0.6); grain(c, 0.4);
  },
  tap(p) {
    const now = performance.now();
    for (let i = 0; i < 6; i++) if (GR.done[i] && inR(p, slotR(i)) && !GR.busy) { phrase6(i, ac.currentTime + 0.05, { dem: false }); GR.vib = now; return; }
    if (!GR.ready || GR.busy) return;
    const i = GR.cards.findIndex((cd) => inR(p, cd)); if (i < 0) return;
    const cd = GR.cards[i]; hintsOff();
    if (cd.kind !== 'dung') { GR.shake = { i, t: now }; paperRustle(); GR.miss++; const t = ac.currentTime; cd.ns.slice(0, 4).forEach(([m], k) => pluck(t + k * 0.18, m, 0.02)); if (GR.miss === 2) hints(['nét đúng phải bắt đầu đúng chấm mực bên trái của ô trống, và dừng đúng chấm bên phải'], 1); return; }
    keQua('M6-05'); GR.busy = 1; GR.fly = { i, s: GR.slot, t: now }; paperRustle();
    setTimeout(() => {
      const s = GR.slot; GR.done[s] = performance.now(); GR.cards = []; GR.fly = null; GR.vib = performance.now();
      const dur = phrase6(s, ac.currentTime + 0.1);
      (async () => {
        await waitMs(dur * 1000 * (FAST ? 0.1 : 0.9));
        if (s === 2) { GR.done[3] = performance.now(); GR.vib = performance.now(); const d2 = phrase6(3, ac.currentTime + 0.1); await waitMs(d2 * 1000 * (FAST ? 0.1 : 0.8)); ke('M6-06'); }
        const next = [0, 2, 4, 4, 5, -1][s];
        if (next > 0) { GR.slot = next; dealCards(); GR.busy = 0; }
        else this.finish();
      })();
    }, 720);
  },
  finish() {
    GR.fin = 1; hintsOff(); keQua('M6-06');
    (async () => {
      await keDoiRanh();
      ke('M6-07');
      const t = ac.currentTime + 1.2; // ba tiếng cũ lần lượt vọng lại, rồi chồng lên nhau đúng một câu
      playMelody(t, (tt, m, d) => glass(tt, m + 12, 0.03, d * 1.6 + 0.6, 0.85), { n: 4, e8: 0.4 }); // gió khe đá
      playMelody(t + 3.4, (tt, m, d) => { glass(tt, m + 12, 0.035, d * 1.3 + 0.8, 0.8); tone(tt, hz(m + 24), hz(m + 24), 0.007, 0.4, 'triangle'); }, { n: 4, e8: 0.4 }); // hộp nhạc
      playMelody(t + 6.8, (tt, m, d) => glass(tt, m + 24, 0.02, d * 1.4 + 1.2, 0.95), { n: 4, e8: 0.4 }); // chuông gió
      await waitMs(FAST ? 800 : 10500);
      GR.vib = performance.now(); phrase6(0, ac.currentTime + 0.1);
      playMelody(ac.currentTime + 0.1, (tt, m, d) => { glass(tt, m + 12, 0.02, d * 1.4 + 0.6, 0.85); glass(tt, m + 24, 0.012, d * 1.4 + 1, 0.95); }, { n: 8, e8: e8_6 });
      await waitMs(FAST ? 600 : 9000);
      await keDoiRanh();
      go('hat', 2400);
    })();
  },
};

// ---------- CẢNH: đêm ấy, nhà thờ thắp nến, cả làng hát ----------
const HT = { t0: 0, chuot: 0 };
SC.hat = {
  enter() {
    HT.t0 = performance.now(); HT.chuot = 0;
    (async () => {
      await waitMs(FAST ? 300 : 2600);
      const t0 = ac.currentTime + 0.3; let t = t0; for (let s = 0; s < 6; s++) t += phrase6(s, t, { hat: true, g: 0.045 }); // trọn bài: ghi-ta và tiếng hát
      HT.end = performance.now() + (t - ac.currentTime) * 1000;
      await waitMs(FAST ? 300 : 3500); await keP('M6-08');
      await waitMs(FAST ? 300 : 9000); HT.chuot = performance.now(); squeak(); await keP('M6-09');
      await waitMs(Math.max(0, HT.end - performance.now()) * (FAST ? 0.02 : 1) + (FAST ? 0 : 1500));
      go('het6', 2600);
    })();
  },
  draw(c, now) {
    const t = (now - HT.t0) / 1000;
    const { FL, ax, cands } = drawChurchIn(c, now, true);
    // cả làng đang hát: chỉ thấy những ngọn nến cầm tay, đung đưa khẽ theo nhịp 6/8 (không vẽ người)
    const vao = smooth(0, 4, t);
    if (!co20('d6')) for (let r = 0; r < 3; r++) for (let q = 0; q < 11; q++) { const x = 40 + q * 64 + (r % 2) * 30 + r * 8, y = 560 + r * 34 + Math.sin(now * 0.00308 + q * 0.8 + r) * 4, sc = 0.8 + r * 0.15;
      if (x > 700) continue; const a2 = vao * (0.6 + 0.4 * Math.sin(now * 0.01 + q * 3 + r));
      c.globalAlpha = vao; boxInk(c, x - 3 * sc, y + 18 * sc, 6 * sc, 16 * sc, '#efe4c8', 1); c.globalAlpha = 1;
      halo(c, x, y, 46 * sc, '255,200,120', 0.35 * a2); c.globalAlpha = vao; paint(c, curve([[x, y - 9 * sc], [x + 4 * sc, y - 2 * sc], [x, y + 2 * sc], [x - 4 * sc, y - 2 * sc]], true, 3), '#ffd890'); c.globalAlpha = 1; }
    // cây ghi-ta trên ghế, dây rung
    if (co20('d6')) { c.save(); c.translate(1066, FL - 70); c.scale(0.72, 0.9); lop9(c, 'e5ghe'); c.restore(); } else { boxInk(c, 1000, FL, 14, 100, P6.woodSh, 2); boxInk(c, 1110, FL, 14, 100, P6.woodSh, 2); boxInk(c, 990, FL - 96, 150, 14, P6.wood, 2); }
    drawGuitar(c, 1066, FL - 170, 1.1, 0.12, { vib: 1.2 });
    // chuột nhắt ngồi trên đầu ống đàn, lắc lư
    if (HT.chuot) { const u = smooth(0, 0.8, (now - HT.chuot) / 1000), mx = ORG.x + ORG.w / 2 - 10, my = FL - 246; c.globalAlpha = u; halo(c, mx - 10, my - 20, 70, '255,210,150', 0.35); drawMouse(c, mx, my, 1.4, { sway: Math.sin(now * 0.00308 * 2) * 0.22, tail: true }); c.globalAlpha = 1; } // chuột ngồi trên gờ thùng đàn, lắc lư theo nhịp
    drawEm(c, 470, FL, 1.2, { look: 0.4, lit: 0.6, closed: Math.sin(now * 0.0016) > 0.4 });
    const lights = cands.map(([x, y]) => ({ x, y: y - 100, r: 300, a: 0.9 })); lights.push({ x: 380, y: 600, r: 420, a: 0.8 }, { x: 1066, y: 560, r: 260, a: 0.6 }, { x: ORG.x, y: 420, r: 260, a: 0.5 }, { x: ORG.x + ORG.w / 2 - 20, y: FL - 270, r: 150 * (HT.chuot ? 1 : 0), a: 0.7 });
    darkness(c, 0.45, lights, '14,8,12');
    c.fillStyle = `rgba(0,0,0,${1 - smooth(0, 2.4, t)})`; c.fillRect(-400, -400, W + 800, H + 800);
    vignette(c, 0.6); grain(c, 0.4);
  },
};

// ---------- CẢNH: trang sách sau chương sáu · hết đêm thứ ba ----------
const MUC_HONG_6 = ['Chỉ còn một đêm nữa.', 'Nhớ hẹn lúc 23 giờ 38.'];
SC.het6 = {
  enter() { this.t0 = performance.now(); this.r = []; hushAll(A6, 4); (async () => { await waitMs(1600); await keP('M6-10'); await waitMs(800); ke('M6-11'); })(); LUU.set('m6', Date.now()); LUU.set('dem3', Date.now()); },
  draw(c, now) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const ln = (s, at, y, size, a = 0.85, font = HAND) => text(c, s, SX - PW / 2, y, size, a * smooth(at, at + 1.2, t), 'center', '58,40,34', font);
    ln('Đêm cây đàn không kêu', 0.4, PY0 + 110, 34, 0.9, SERIF);
    ln('Đêm Giáng sinh năm 1818, đàn ống nhà thờ', 1.6, PY0 + 190, 24);
    ln('làng Oberndorf hỏng. Cha Joseph Mohr nhờ', 1.9, PY0 + 224, 24);
    ln('thầy giáo Franz Gruber phổ nhạc bài thơ', 2.2, PY0 + 258, 24);
    ln('của mình cho cây ghi-ta. Đêm ấy, bài', 2.5, PY0 + 292, 24);
    ln('"Stille Nacht" được hát lần đầu tiên.', 2.8, PY0 + 326, 24);
    ln('Có những bài hát sống trăm năm,', 4.2, PY0 + 396, 26, 0.9);
    ln('bắt đầu từ một cây đàn hỏng.', 4.6, PY0 + 430, 26, 0.9);
    // trang phải: tờ nhạc màu nước, ghi-ta, chuột nhắt
    const k = smooth(1, 4.5, t), hx = SX + PW / 2;
    if (!tranh20(c, 'het6', t, now)) {
    c.globalAlpha = k;
    const r = { x: hx - 200, y: PY0 + 90, w: 400, h: 150 }; { const pr = [[r.x, r.y + r.h], [r.x + 4, r.y], [r.x + r.w, r.y + 6], [r.x + r.w - 4, r.y + r.h]]; paint(c, pr, '#f4ecd6'); edges6(c, pr, 1.6); }
    drawContour(c, notesOf(0, 'dung'), r, k, 'rgba(58,40,34,1)');
    drawGuitar(c, hx - 40, PY1 - 190, 1.2, -0.2);
    drawMouse(c, hx + 110, PY1 - 96, 1, { sway: Math.sin(now * 0.003) * 0.15 });
    c.globalAlpha = 1;
    }
    if (t > 12) {
      const a = smooth(12, 13.5, t);
      text(c, 'Hết đêm thứ ba', SX + PW / 2, Math.max(PY0 + 60, 34 - OY / S), 28, 0.8 * a, 'center', '58,40,34', SERIF);
      text(c, MUC_HONG_6[0], SX - PW / 2, PY1 - 110, 24, 0.9 * smooth(13.5, 15, t), 'center', '200,90,130');
      text(c, MUC_HONG_6[1], SX - PW / 2, PY1 - 76, 24, 0.9 * smooth(14.2, 15.7, t), 'center', '200,90,130');
    }
    darkness(c, 0.45, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX, y: 430, r: 820, a: 0.9 }], '6,4,12');
    if (t > 17) {
      const a = smooth(17, 18.2, t), yb = Math.min(H, keView().bot) - 30;
      c.fillStyle = `rgba(6,4,12,${0.6 * a})`; c.fillRect(-400, yb - 60, W + 800, 400);
      c.save(); c.globalAlpha = a; text(c, 'đêm sau', 690, yb - 6, 28, 0.85, 'center', '255,214,170'); text(c, 'về nhà', 910, yb - 6, 26, 0.6); c.restore();
      this.r = [{ x: 600, y: yb - 50, w: 180, h: 80, f: () => (!demMo(4) ? go('sapmo', 1600) : SC.trang7 ? go('trang7', 1800) : say('Trang sau chưa viết xong…', 2400)) }, { x: 830, y: yb - 50, w: 160, h: 80, f: () => location.assign('../../home/') }];
    }
    vignette(c, 0.6); grain(c, 0.4);
  },
  tap(p) { const r = (this.r || []).find((x) => inR(p, x)); if (r) r.f(); },
};

// các cảnh có ghi-ta: tải sẵn tiếng đàn từ trước
{ const cu = go; go = function (ten, ms) { if (/^(trang5|rung|nha|het5|trang6|lang|nhatho|gruber|hat|trang8|hao)$/.test(ten)) ghitaNap(); return cu(ten, ms); }; }
