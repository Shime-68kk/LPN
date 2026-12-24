'use strict';
// ĐÊM DÀI NHẤT NĂM · LÕI
// Khung thiết kế 1600×900, phủ kín màn (cắt mép, không viền đen). Vùng an toàn để chạm và chữ: x 240..1360, y 150..760.
// Mỗi cảnh: { draw(c, now, dt), down?(p), move?(p), up?(p), tap?(p), enter?(), bake?() }.
// Ánh sáng: cả cảnh tối, chỉ những nguồn sáng (đèn lồng, đống lửa, cực quang) mở ra vùng nhìn thấy.
const cv = document.getElementById('cv'), g = cv.getContext('2d');
const W = 1600, H = 900, Q = new URLSearchParams(location.search);
const FAST = Q.get('nhanh') === '1';
let S = 1, OX = 0, OY = 0, dpr = 1;
// KR × KC: khung vẽ thật (điểm màn hình), LE: lề trên. Điện thoại: đúng bằng màn hình. Máy tính mà cửa sổ hẹp quá (đặt nửa màn hình) thì khung thấp lại, để hai bên không bị cắt mất chỗ bấm.
// NETVE: độ nét, máy tính nào vẽ không kịp thì maytinh.js hạ dần xuống.
let KR = innerWidth, KC = innerHeight, LE = 0, NETVE = 1;
const HAND = "'Patrick Hand', 'Be Vietnam Pro', sans-serif";
const SERIF = "'Fraunces', Georgia, serif";
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const R = (a, b) => a + Math.random() * (b - a);
const setT = (c) => c.setTransform(S * dpr, 0, 0, S * dpr, OX * dpr, OY * dpr);
const layer = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const TAY = matchMedia('(pointer: coarse)').matches ? 1.4 : 1; // ngón tay to hơn con trỏ chuột: nới vùng chạm
const inR = (p, r) => { const n = TAY > 1 ? 16 : 0; return r && p[0] >= r.x - n && p[0] <= r.x + r.w + n && p[1] >= r.y - n && p[1] <= r.y + r.h + n; };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function text(c, s, x, y, size, a, align = 'center', col = '240,234,222', font = HAND) {
  c.font = `${size}px ${font}`; c.textAlign = align; c.fillStyle = `rgba(${col},${a})`; c.fillText(s, x, y); c.textAlign = 'left';
}
// chữ đặt trên nền sáng hoặc rối: thêm quầng tối mềm phía sau và viền tối quanh nét
function chuRo(c, s, x, y, size, a, col = '255,244,222', font = HAND) {
  if (a <= 0.01) return; c.save(); c.font = `${size}px ${font}`; const w = c.measureText(s).width; c.save(); c.translate(x, y - size * 0.32); c.scale(w * 0.62 + size * 0.7, size * 1.15); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(10,7,28,${0.58 * a})`); g.addColorStop(0.55, `rgba(10,7,28,${0.4 * a})`); g.addColorStop(1, 'rgba(10,7,28,0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore();
  c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = size * 0.2; c.strokeStyle = `rgba(22,14,44,${0.85 * a})`; c.strokeText(s, x, y); c.fillStyle = `rgba(${col},${a})`; c.fillText(s, x, y); c.restore();
}
function glow(c, x, y, r, rgb, a) {
  if (a <= 0.001) return;
  const gr = c.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(0.35, `rgba(${rgb},${a * 0.45})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = gr; c.fillRect(x - r, y - r, r * 2, r * 2);
}
function vignette(c, k = 0.75) {
  const gr = c.createRadialGradient(W / 2, H * 0.48, H * 0.3, W / 2, H / 2, H * 1.02);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${k})`);
  c.fillStyle = gr; c.fillRect(-400, -400, W + 800, H + 800);
}
// Hạt phim: một tấm nhiễu vẽ sẵn, mỗi khung dịch một chút (rẻ hơn vẽ từng hạt).
const [grainC, grainX] = layer(256, 256);
function hatPhim() { const d = grainX.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = Math.random() < 0.5 ? 10 : 0; } grainX.putImageData(d, 0, 0); } hatPhim();
let grainPat = null;
function grain(c, a = 0.6) {
  if (!grainPat) grainPat = c.createPattern(grainC, 'repeat');
  c.save(); c.globalAlpha = a; c.translate((Math.random() * 256) | 0, (Math.random() * 256) | 0); c.fillStyle = grainPat; c.fillRect(-256 - 400, -256 - 400, W + 1100, H + 1100); c.restore();
}

// ================= Bóng tối + vùng sáng =================
// Vẽ cảnh đầy đủ rồi phủ lớp tối; mỗi nguồn sáng khoét một lỗ mềm. Lớp tối vẽ ở nửa độ phân giải cho nhẹ máy.
const DK = { c: null, x: null, s: 0.5 };
function darkness(c, alpha, lights, tint = '4,8,20') {
  if (!DK.c) { [DK.c, DK.x] = layer(W * DK.s, H * DK.s); }
  const x = DK.x, s = DK.s;
  x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W * s, H * s);
  x.fillStyle = `rgba(${tint},${alpha})`; x.fillRect(0, 0, W * s, H * s);
  x.globalCompositeOperation = 'destination-out';
  for (const L of lights) {
    if (!L || L.a <= 0) continue;
    if (L.m) { // m: mép tan mềm hẳn, không thấy vòng tròn; tấm mẫu tính từng điểm nên không lộ ô lưới
      if (!DK.m) { const n = 128, [cv, y] = layer(n, n), I = y.createImageData(n, n); for (let j = 0, k = 3; j < n; j++) for (let i = 0; i < n; i++, k += 4) { const d = Math.min(1, ((i - 63.5) ** 2 + (j - 63.5) ** 2) / 4032); I.data[k] = Math.round(255 * (1 - d) * (1 - d)); } y.putImageData(I, 0, 0); DK.m = cv; }
      x.globalAlpha = Math.min(1, L.a); x.drawImage(DK.m, (L.x - L.r) * s, (L.y - L.r * (L.e || 1)) * s, L.r * 2 * s, L.r * 2 * (L.e || 1) * s); x.globalAlpha = 1; continue;
    }
    const gr = x.createRadialGradient(L.x * s, L.y * s, 0, L.x * s, L.y * s, L.r * s);
    gr.addColorStop(0, `rgba(0,0,0,${L.a})`); gr.addColorStop(0.5, `rgba(0,0,0,${L.a * 0.55})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = gr; x.fillRect((L.x - L.r) * s, (L.y - L.r) * s, L.r * 2 * s, L.r * 2 * s);
  }
  x.globalCompositeOperation = 'source-over';
  c.drawImage(DK.c, -2, -2, W + 4, H + 4);
}

// ================= Tuyết =================
// Ba lớp (xa, giữa, gần). gust 0..1 làm tuyết bay ngang thành vệt.
function makeSnow(n, layers = [[0.35, 0.8, 0.35], [0.7, 1.5, 0.6], [1.2, 2.6, 0.85]]) {
  const f = [];
  for (let i = 0; i < n; i++) { const L = layers[i % layers.length]; f.push({ x: Math.random() * (W + 400) - 200, y: Math.random() * H, z: L[0], r: L[1] * R(0.7, 1.3), a: L[2] * R(0.6, 1), ph: Math.random() * 6.28 }); }
  return f;
}
function drawSnow(c, flakes, dt, now, wind = 0.2, gust = 0, alpha = 1) {
  c.save();
  for (const s of flakes) {
    const vx = (-30 - wind * 160 - gust * 900) * s.z, vy = (40 + gust * 60) * s.z * 1.4;
    s.x += (vx + Math.sin(now * 0.001 + s.ph) * 14 * s.z) * dt; s.y += vy * dt;
    if (s.y > H + 10) { s.y = -10; s.x = Math.random() * (W + 600) - 100; }
    if (s.x < -220) { s.x = W + 200; s.y = Math.random() * H; }
    if (s.x > W + 240) s.x = -200;
    const len = gust * 34 * s.z;
    c.globalAlpha = s.a * alpha;
    if (len > 2) { c.strokeStyle = '#f4f7ff'; c.lineWidth = s.r * 1.3; c.lineCap = 'round'; c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x + len, s.y - len * 0.12); c.stroke(); }
    else { c.fillStyle = '#f4f7ff'; c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.283); c.fill(); }
  }
  c.restore();
}

// ================= Hai bé =================
// Bé tím (em): thấp hơn, nơ hồng, mi cong, má hồng, khăn len. Bé hồng (anh): cao hơn, tóc vểnh, lông mày đậm.
const TIM = '#B79CF0', TIM_DAM = '#8C6BC8', HONG = '#FFB0C0', HONG_DAM = '#E07F98';
function capsule(c, x, y, w, h) { const r = w / 2; c.beginPath(); c.moveTo(x - r, y - h + r); c.arc(x, y - h + r, r, Math.PI, 0); c.lineTo(x + r, y - r); c.arc(x, y - r, r, 0, Math.PI); c.closePath(); }
// (x, y) là điểm chân. s: tỉ lệ. look: -1..1 hướng mắt. kneel: 0..1 khom xuống. light: màu ánh sáng hắt lên một bên.
function drawEm(c, x, y, s = 1, o = {}) {
  const h = 74 - (o.kneel || 0) * 14, w = 50, look = o.look || 0, now = performance.now();
  c.save(); c.translate(x, y); c.scale(s, s);
  // bóng dưới chân
  c.fillStyle = 'rgba(0,0,10,.35)'; c.beginPath(); c.ellipse(0, 0, 30, 7, 0, 0, 6.283); c.fill();
  // thân
  const gr = c.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, o.lit === 'r' ? TIM_DAM : '#C9B2F7'); gr.addColorStop(1, o.lit === 'r' ? '#C9B2F7' : TIM_DAM);
  c.fillStyle = gr; capsule(c, 0, 0, w, h); c.fill();
  // khăn len đỏ rượu quàng cổ, một đuôi bay theo gió
  const sy = -h * 0.42, flap = Math.sin(now * 0.006) * 4 + (o.wind || 0) * -16;
  c.fillStyle = '#9E3B55'; c.beginPath(); c.moveTo(-w / 2 + 1, sy - 6); c.quadraticCurveTo(0, sy + 6, w / 2 - 1, sy - 6); c.lineTo(w / 2 - 1, sy + 4); c.quadraticCurveTo(0, sy + 16, -w / 2 + 1, sy + 4); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(8, sy + 4); c.quadraticCurveTo(14 + flap * 0.4, sy + 20, 10 + flap, sy + 30); c.lineTo(2 + flap, sy + 28); c.quadraticCurveTo(6, sy + 18, 0, sy + 8); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 1.2; for (let i = -18; i <= 18; i += 6) { c.beginPath(); c.moveTo(i, sy - 2); c.lineTo(i + 1, sy + 7); c.stroke(); }
  // mặt
  const ey = -h * 0.66, ex = look * 4;
  c.fillStyle = '#2A1E3D';
  if (o.closed) { c.strokeStyle = '#2A1E3D'; c.lineWidth = 1.8; c.lineCap = 'round'; for (const d of [-8, 8]) { c.beginPath(); c.arc(ex + d, ey, 3, 0.15, Math.PI - 0.15); c.stroke(); } }
  else { for (const d of [-8, 8]) { c.beginPath(); c.ellipse(ex + d, ey, 2.4, 3, 0, 0, 6.283); c.fill(); } c.strokeStyle = '#2A1E3D'; c.lineWidth = 1.2; c.lineCap = 'round'; for (const d of [-8, 8]) { const sd = Math.sign(d); c.beginPath(); c.moveTo(ex + d + sd * 2, ey - 1.5); c.lineTo(ex + d + sd * 4.6, ey - 2.6); c.stroke(); c.beginPath(); c.moveTo(ex + d + sd * 2.2, ey + 0.2); c.lineTo(ex + d + sd * 4.8, ey + 0.2); c.stroke(); } }
  c.fillStyle = 'rgba(255,127,160,.55)'; for (const d of [-13, 13]) { c.beginPath(); c.ellipse(ex + d, ey + 7, 4.2, 2.4, 0, 0, 6.283); c.fill(); }
  // nơ hồng trên đỉnh, hơi lệch trái
  c.save(); c.translate(-12, -h + 6); c.rotate(-0.35); c.fillStyle = '#FF8FA3';
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-13, -11, -14, 1); c.quadraticCurveTo(-12, 9, 0, 0); c.fill();
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(13, -11, 14, 1); c.quadraticCurveTo(12, 9, 0, 0); c.fill();
  c.fillStyle = '#E86F88'; c.beginPath(); c.arc(0, 0, 3.4, 0, 6.283); c.fill(); c.restore();
  c.restore();
}
function drawAnh(c, x, y, s = 1, o = {}) {
  const h = 92, w = 52, look = o.look || 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,10,.35)'; c.beginPath(); c.ellipse(0, 0, 32, 7, 0, 0, 6.283); c.fill();
  const gr = c.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, '#FFC6D2'); gr.addColorStop(1, HONG_DAM);
  c.fillStyle = gr; capsule(c, 0, 0, w, h); c.fill();
  // tóc vểnh
  c.strokeStyle = HONG_DAM; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(2, -h + 2); c.quadraticCurveTo(6, -h - 14, 16, -h - 10); c.stroke();
  const ey = -h * 0.68, ex = look * 4;
  c.fillStyle = '#2A1E3D'; for (const d of [-9, 9]) { c.beginPath(); c.ellipse(ex + d, ey, 2.4, 3, 0, 0, 6.283); c.fill(); }
  c.strokeStyle = '#2A1E3D'; c.lineWidth = 2.6; for (const d of [-9, 9]) { c.beginPath(); c.moveTo(ex + d - 5, ey - 8); c.lineTo(ex + d + 4, ey - 9); c.stroke(); }
  c.restore();
}
// Đèn lồng sắt: khung đen, kính ấm. col: màu lửa (vàng ấm của em, hồng của anh).
function drawLantern(c, x, y, s = 1, col = '255,196,110', flick = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#1b1712'; c.lineWidth = 2.2; c.beginPath(); c.arc(0, -22, 6, Math.PI, 0); c.stroke();
  c.fillStyle = '#211b15'; c.beginPath(); c.moveTo(-11, -16); c.lineTo(11, -16); c.lineTo(8, -20); c.lineTo(-8, -20); c.closePath(); c.fill();
  const gr = c.createLinearGradient(0, -16, 0, 12); gr.addColorStop(0, `rgba(${col},${0.85 * flick})`); gr.addColorStop(1, `rgba(${col},${0.55 * flick})`);
  c.fillStyle = gr; c.fillRect(-9, -16, 18, 26);
  c.fillStyle = `rgba(255,250,235,${0.9 * flick})`; c.beginPath(); c.ellipse(0, -1, 2.6, 5 + flick, 0, 0, 6.283); c.fill();
  c.strokeStyle = '#1b1712'; c.lineWidth = 2; c.strokeRect(-9, -16, 18, 26); c.beginPath(); c.moveTo(0, -16); c.lineTo(0, 10); c.stroke();
  c.fillStyle = '#211b15'; c.fillRect(-11, 10, 22, 4);
  c.restore();
}

// ================= Phụ đề + dòng gợi ý =================
// Phụ đề: chữ viết tay, giữa dưới, hiện rồi tắt. Gợi ý: chỉ hiện khi em đứng yên lâu, mạnh dần theo thời gian.
const SUB = { list: [], };
function say(s, ms = 4200, delay = 0) { const t0 = performance.now() + delay; SUB.list.push({ s, t0, t1: t0 + ms }); }
function drawSub(c, now) {
  SUB.list = SUB.list.filter((x) => now < x.t1 + 800);
  const cur = SUB.list.filter((x) => now >= x.t0).slice(-1)[0];
  if (!cur) return;
  const a = clamp((now - cur.t0) / 600, 0, 1) * clamp((cur.t1 + 700 - now) / 700, 0, 1);
  c.save(); c.shadowColor = 'rgba(0,0,0,.85)'; c.shadowBlur = 14;
  const bot = typeof keView === 'function' ? keView().bot : H, tren = typeof KE !== 'undefined' && KE.tren; // lời kể đang hiện ở chân trang thì câu này đứng ngay phía trên, không đè lên nhau
  text(c, cur.s, W / 2, tren ? tren - 26 : Math.min(750, bot - 50), 32, 0.95 * a, 'center', tren ? '255,216,150' : undefined); c.restore();
}
const HINT = { list: [], at: 0, tier: 0, off: true };
function hints(list, first = 14) { HINT.list = list; HINT.y = null; HINT.fs = 0; HINT.vien = 0; HINT.tier = 0; HINT.first = first; HINT.off = false; HINT.at = performance.now() / 1000; }
function nudge() { HINT.at = performance.now() / 1000; }
function hintsOff() { HINT.off = true; }
function drawHint(c, now) {
  const dt = clamp(now - (HINT.luc || now), 0, 200); HINT.luc = now; if (HINT.off || !HINT.list.length) return;
  const ban = typeof KE !== 'undefined' && (KE.dang && !KE.dang.cho || KE.mo > 0.05); HINT.mo = clamp((HINT.mo ?? 1) + (ban ? -dt : dt) / 350, 0, 1); if (ban) HINT.at += dt / 1000; // đang kể thì gợi ý nhường chỗ, kể xong mới đếm tiếp (lời kể đang ngưng để chờ người chơi thì gợi ý phải hiện)
  if (HINT.mo <= 0) return;
  const idle = now / 1000 - HINT.at, steps = [HINT.first, HINT.first + 16, HINT.first + 34];
  let i = -1; for (let k = 0; k < steps.length; k++) if (idle > steps[k]) i = k;
  if (i < 0) return;
  i = Math.min(i, HINT.list.length - 1);
  const a = 0.62 * clamp((idle - steps[i]) / 1.2, 0, 1) * HINT.mo;
  if (HINT.vien) { c.save(); c.globalAlpha = Math.min(1, a * 1.6); c.font = `${HINT.fs}px ${HAND}`; c.textAlign = 'center'; c.lineJoin = 'round'; c.strokeStyle = 'rgba(28,12,48,.86)'; c.lineWidth = HINT.fs * 0.26; c.strokeText(HINT.list[i], W / 2, HINT.y ? HINT.y() : 196); c.fillStyle = '#fff0cf'; c.fillText(HINT.list[i], W / 2, HINT.y ? HINT.y() : 196); c.restore(); c.textAlign = 'left'; return; }
  c.save(); c.shadowColor = 'rgba(0,0,0,.9)'; c.shadowBlur = 12; text(c, HINT.list[i], W / 2, HINT.y ? HINT.y() : 196, HINT.fs || 26, HINT.fs ? a * 1.45 : a, 'center', '255,232,196'); c.restore(); // y, fs: màn nào cần chỗ khác thì đặt sau khi gọi hints
}

// ================= Âm thanh =================
let ac = null, master = null, verb = null, noiseBuf = null;
function audioStart() {
  if (ac) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* máy không hỗ trợ */ } // iPhone gạt nút im lặng vẫn nghe được giọng kể và nhạc
  const A = window.AudioContext || window.webkitAudioContext; ac = new A();
  master = ac.createGain(); master.gain.value = 0.9;
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3;
  master.connect(comp).connect(ac.destination);
  // tiếng vang: tự tạo, đuôi dài như không gian ngoài trời phủ tuyết
  const len = ac.sampleRate * 3.2, ir = ac.createBuffer(2, len, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  verb = ac.createConvolver(); verb.buffer = ir; const vg = ac.createGain(); vg.gain.value = 0.5; verb.connect(vg).connect(master);
  noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const nd = noiseBuf.getChannelData(0); let b = 0;
  for (let i = 0; i < nd.length; i++) { const w = Math.random() * 2 - 1; b = 0.985 * b + 0.15 * w; nd[i] = b * 0.9 + w * 0.1; }
  const wake = () => { if (ac.state !== 'running') ac.resume().catch(() => {}); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) ac.suspend().catch(() => {}); else wake(); });
  addEventListener('pointerdown', wake);
}
function loopNoise(gain, type, f, q, rate = 1, dest = master) {
  const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; s.playbackRate.value = rate;
  const bq = ac.createBiquadFilter(); bq.type = type; bq.frequency.value = f; bq.Q.value = q;
  const gn = ac.createGain(); gn.gain.value = gain; s.connect(bq).connect(gn).connect(dest); s.start();
  return { src: s, f: bq, g: gn };
}
function burst(t, dur, type, f, q, gain, dest = master) {
  const s = ac.createBufferSource(); s.buffer = noiseBuf; s.playbackRate.value = R(0.8, 1.3);
  const bq = ac.createBiquadFilter(); bq.type = type; bq.frequency.value = f; bq.Q.value = q;
  const e = ac.createGain(); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(gain, t + 0.004); e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(bq).connect(e).connect(dest); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
}
function tone(t, f0, f1, g0, dur, type = 'sine', dest = master, att = 0.005) {
  const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const e = ac.createGain(); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(g0, t + att); e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(e).connect(dest); o.start(t); o.stop(t + dur + 0.05); return o;
}
function ramp(param, v, sec) { const t = ac.currentTime; param.cancelScheduledValues(t); param.setValueAtTime(param.value, t); param.linearRampToValueAtTime(v, t + sec); }
const hz = (n) => 440 * Math.pow(2, (n - 69) / 12);
// Tiếng chuông thuỷ tinh ngân (đàn kính): hai thành phần, ngân dài, đi qua tiếng vang.
function glass(t, midi, g0 = 0.08, dur = 3.2, wet = 0.6) {
  const out = ac.createGain(); out.gain.value = 1; out.connect(master); const w = ac.createGain(); w.gain.value = wet; out.connect(w).connect(verb);
  tone(t, hz(midi), hz(midi), g0, dur, 'sine', out, 0.02); tone(t, hz(midi + 12), hz(midi + 12), g0 * 0.28, dur * 0.6, 'sine', out, 0.01); tone(t, hz(midi + 19), hz(midi + 19), g0 * 0.08, dur * 0.4, 'sine', out, 0.01);
}
// "Stille Nacht" (Franz Gruber, 1818 — đã hết bản quyền). Mỗi nốt: [midi, số móc đơn trong nhịp 6/8].
const STILLE = [[67, 3], [69, 1], [67, 2], [64, 6], [67, 3], [69, 1], [67, 2], [64, 6], [74, 4], [74, 2], [71, 6], [72, 4], [72, 2], [67, 6], [69, 4], [69, 2], [72, 3], [71, 1], [69, 2], [67, 3], [69, 1], [67, 2], [64, 6], [69, 4], [69, 2], [72, 3], [71, 1], [69, 2], [67, 3], [69, 1], [67, 2], [64, 6], [74, 4], [74, 2], [77, 3], [74, 1], [71, 2], [72, 6], [76, 6], [72, 3], [67, 1], [64, 2], [67, 3], [65, 1], [62, 2], [60, 12]];
// Phát n nốt đầu (hoặc cả bài) bằng một giọng cho trước. Trả về số giây.
function playMelody(t0, voice, opts = {}) {
  const e8 = opts.e8 || 0.32, n = opts.n || STILLE.length, tr = opts.tr || 0; let t = t0;
  for (let i = 0; i < n; i++) { const [m, d] = STILLE[i]; voice(t, m + tr, d * e8, i); t += d * e8; }
  return t - t0;
}

// ================= Cảnh + chuyển cảnh =================
const SC = {}; const V = { cur: null, prev: null, k: 1, ms: 900 };
// Các cảnh của trang thứ chín dùng chung máy quay, diễn viên và kho hình; vào cảnh mới là những thứ ấy bị đặt lại ngay. Nếu đổi liền tay thì cảnh cũ (còn đang mờ dần)
// giật về bản vẽ cũ, hoặc bật ngược về lúc chưa phóng to, chừng nửa giây. Nên với các cảnh này: cảnh cũ diễn tiếp cho tới khi tối hẳn rồi mới đổi (V.sap: cảnh sắp vào).
const TOI_HAN = /^(cho2338|chuong9|pho9|khep9|kho9|trang9|dua9|giai9|lau9|vutru9|traidat9|tiec9)$/;
function thoiLoi() { const n = performance.now(); SUB.list = SUB.list.filter((x) => x.t0 <= n); for (const x of SUB.list) x.t1 = Math.min(x.t1, n); HINT.off = true; } // lời và gợi ý của cảnh cũ không theo sang cảnh mới
function go(name, ms = 900) {
  if (V.cur === name || (V.sap && V.sap.name === name)) return; V.sap = null;
  if ((TOI_HAN.test(name) || V.cur === 'mo') && V.cur && SC[V.cur] && V.k > 0.55) { thoiLoi(); V.sap = { name, ms, t0: performance.now(), dai: Math.min(800, ms * 0.5) }; return; }
  doiCanh(name, ms, 0);
}
function doiCanh(name, ms, k0) { V.prev = V.cur; V.cur = name; V.k = k0; V.ms = ms; V.choH = 0; thoiLoi(); if (typeof keSang === 'function') keSang(name); const s = SC[name]; if (s && s.enter) s.enter(); }
const LECHY = { chuong: 0.86, ny: 0.34, gruber: 0.4 }; // màn điện thoại dẹt cắt mất trên dưới: cảnh nào người đứng sát đất thì cho nhìn thấp xuống
let CANHVE = null; // cảnh đang được vẽ (lúc chuyển cảnh thì còn là cảnh cũ)
const OVER = []; // vẽ đè (phụ đề, gợi ý…)
let last = performance.now();
// giờ của khung hình có lúc sớm hơn giờ của việc vừa xảy ra vài phần nghìn giây, bán kính tính ra âm là máy vẽ báo lỗi, mất cả khung: coi như 0
{ const P = CanvasRenderingContext2D.prototype, a0 = P.arc, e0 = P.ellipse, r0 = P.createRadialGradient, k = (r) => (r > 0 ? r : 0);
  P.arc = function (x, y, r, a, b, n) { return a0.call(this, x, y, k(r), a, b, !!n); };
  P.ellipse = function (x, y, rx, ry, q, a, b, n) { return e0.call(this, x, y, k(rx), k(ry), q, a, b, !!n); };
  P.createRadialGradient = function (x, y, r, X, Y, R1) { return r0.call(this, x, y, k(r), X, Y, k(R1)); }; }
const DUNGHINH = { den: 0, xoa: 0 }; addEventListener('resize', () => { DUNGHINH.xoa = 1; }); // cú đánh trúng: giữ nguyên hình một thoáng
function frame(now) {
  requestAnimationFrame(frame); // hẹn khung sau trước đã: lỡ một khung lỗi thì cảnh vẫn chạy tiếp
  if (now < DUNGHINH.den && DUNGHINH.w === cv.width && DUNGHINH.h === cv.height && !DUNGHINH.xoa) { last = now; return; } DUNGHINH.w = cv.width; DUNGHINH.h = cv.height; DUNGHINH.xoa = 0;
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height);
  if (V.sap && now - V.sap.t0 >= V.sap.dai && !(V.cur === 'mo' && now - V.sap.t0 < 12000 && typeof thieu20 === 'function' && thieu20(V.sap.name))) { const q = V.sap; V.sap = null; doiCanh(q.name, q.ms, 0.5); } // tối hẳn rồi (và vừa mở sách thì đợi hình về đủ): đổi cảnh, mở sáng dần
  if (V.k < 1) { const k1 = Math.min(1, V.k + dt / (V.ms / 1000)), doi = V.k <= 0.5 && k1 > 0.5 && typeof thieu20 === 'function' && thieu20(V.cur); // hình cảnh mới chưa về đủ: giữ màn tối (tối đa 6 giây), đừng để nét vẽ cũ ló ra
    if (doi && !V.choH) V.choH = now; V.k = doi && now - V.choH < 6000 ? 0.5 : k1; }
  if (tayCho) { if (tayCho !== (V.sap ? V.sap.name : V.cur) || !downP) tayCho = null; else if (!V.sap && V.k > 0.55) { tayCho = null; SC[V.cur].down(tayP || downP); } }
  const k = ease(V.k);
  // chuyển cảnh qua màu đen: nửa đầu tắt cảnh cũ, nửa sau mở cảnh mới
  // cảnh luôn vẽ đặc rồi mới phủ đen lên trên: vẽ từng lớp trong suốt thì lớp dưới (bìa đỏ, nền) hiện xuyên qua lớp trên
  const cu = V.prev && k < 0.5 && SC[V.prev]; CANHVE = cu ? V.prev : V.cur; OY = (KC - H * S) * (LECHY[CANHVE] ?? 0.5); if (CANHVE && SC[CANHVE]) { setT(g); g.globalAlpha = 1; SC[CANHVE].draw(g, now, dt); const toi = Math.max(V.sap ? 2 * ease(clamp((now - V.sap.t0) / V.sap.dai, 0, 1) / 2) : 0, V.prev ? (cu ? k * 2 : 1 - clamp(k * 2 - 1, 0, 1)) : 0); if (toi > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = toi; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height); } } CANHVE = V.cur;
  g.globalAlpha = 1; setT(g);
  { const cho = V.sap ? now - V.sap.t0 - V.sap.dai : V.k <= 0.5 && V.choH ? now - V.choH : 0; if (cho > 500) { const a = Math.min(1, (cho - 500) / 900) * (0.62 + 0.38 * Math.sin(now * 0.0026)), q = g.createRadialGradient(800, 450, 0, 800, 450, 150); for (let i = 0; i <= 12; i++) { const u = i / 12; q.addColorStop(u, `rgba(255,${Math.round(lerp(196, 120, Math.min(1, u * 3)))},${Math.round(lerp(222, 178, Math.min(1, u * 3)))},${(0.8 * a * Math.pow(1 - u, 4.2)).toFixed(4)})`); } g.fillStyle = q; g.fillRect(640, 290, 320, 320); } } // đang đợi hình: một đốm đèn hồng thở nhẹ
  for (const f of OVER) f(g, now, dt);
  drawHint(g, now); drawSub(g, now);
  if (TOUCH && isPortrait()) {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#04060c'; g.fillRect(0, 0, innerWidth, innerHeight);
    g.textAlign = 'center'; g.fillStyle = 'rgba(240,234,222,.88)'; g.font = `26px ${HAND}`; g.fillText('Xoay ngang điện thoại nhé', innerWidth / 2, innerHeight / 2 - 6);
    g.fillStyle = 'rgba(240,234,222,.45)'; g.font = `18px ${HAND}`; g.fillText('đêm nay được vẽ cho màn hình nằm ngang', innerWidth / 2, innerHeight / 2 + 26); g.textAlign = 'left';
  }
}

// ================= Chạm =================
const toD = (e) => [(e.clientX - OX) / S, (e.clientY - LE - OY) / S];
let downP = null, moved = false, START = null, tayCho = null, tayP = null, GIUPHIM = null; // GIUPHIM: đang giữ một phím (maytinh.js), hàm này đổi chỗ con chuột thành chỗ tay
// tayCho: ngón tay đặt xuống lúc cảnh còn đang mờ dần vào; giữ nguyên tay thì cảnh hiện rõ là nhận luôn
// ba việc: đặt xuống, di, nhấc lên (toạ độ khung vẽ). Ngón tay, chuột và bàn phím (maytinh.js) đều đi qua đây.
function chamXuong(p) {
  downP = tayP = p; moved = false; tayCho = null; nudge();
  if (!ac) { audioStart(); if (START) START(); return; }
  if (V.sap) { tayCho = V.sap.name; return; } const s = SC[V.cur]; if (s && s.down) { if (V.k > 0.55) s.down(p); else tayCho = V.cur; }
}
function chamDi(p, nut) { tayP = p; if (downP && dist(p, downP) > Math.max(14, 20 / S)) moved = true; if (V.sap) return; const s = SC[V.cur]; if (s && s.move) s.move(p, nut); }
function chamLen(p) {
  const was = downP; downP = null; tayCho = null; if (V.sap) return;
  const s = SC[V.cur]; if (s && s.up && s.up(p, moved)) return;
  if (!was || moved || V.k < 0.55) return;
  if (s && s.tap) s.tap(p);
}
function chamHuy() { downP = null; tayCho = null; const s = SC[V.cur]; if (s && s.up) s.up(null, true); }
const laChuot = (e) => e.pointerType === 'mouse';
cv.addEventListener('pointerdown', (e) => {
  if (TOUCH && isPortrait()) return; if (laChuot(e)) { if (e.button) return; try { cv.setPointerCapture(e.pointerId); } catch (er) { /* bỏ qua */ } } // chuột: chỉ nút trái; kéo ra ngoài cửa sổ vẫn theo
  chamXuong(toD(e));
});
// chuột rê không bấm thì không tính là đang kéo (ngón tay không có kiểu này); nhả chuột ở ngoài cửa sổ mà máy không báo thì coi như đã nhấc tay
cv.addEventListener('pointermove', (e) => { const p = toD(e); if (laChuot(e) && !(e.buttons & 1)) { tayP = p; if (downP) { if (GIUPHIM) chamDi(GIUPHIM(p), 1); else chamLen(p); } return; } chamDi(p, e.buttons || (downP ? 1 : 0)); });
addEventListener('pointerup', (e) => {
  if (laChuot(e) && e.button) return; if (TOUCH && isPortrait()) { downP = null; tayCho = null; return; }
  chamLen(toD(e));
});
addEventListener('pointercancel', chamHuy);
function fit() {
  KR = innerWidth; KC = TOUCH ? innerHeight : Math.min(innerHeight, Math.round(innerWidth / 1.34)); LE = Math.floor((innerHeight - KC) / 2);
  cv.style.top = LE ? LE + 'px' : ''; cv.style.bottom = LE ? 'auto' : ''; cv.style.height = LE ? KC + 'px' : '';
  dpr = Math.min(1.75, devicePixelRatio || 1); if (!TOUCH) dpr = Math.min(dpr, Math.sqrt(2.9e6 / (KR * KC))) * NETVE; // màn hình máy tính rất lớn: nét hơn nữa mắt cũng không thấy, chỉ nặng máy
  cv.width = Math.round(KR * dpr); cv.height = Math.round(KC * dpr);
  S = Math.max(KR / W, KC / H); OX = (KR - W * S) / 2; OY = (KC - H * S) / 2;
  for (const k in SC) if (SC[k].bake && (k === V.cur || !V.cur)) SC[k].bake();
}
let relayT = [], lastWH = '';
function refit() { const k = innerWidth + 'x' + innerHeight + 'x' + (devicePixelRatio || 1); if (k === lastWH) return; lastWH = k; fit(); }
function relayout() { refit(); relayT.forEach(clearTimeout); relayT = [80, 250, 600, 1200].map((ms) => setTimeout(refit, ms)); }
addEventListener('resize', relayout); addEventListener('orientationchange', relayout);
if (window.visualViewport) visualViewport.addEventListener('resize', relayout);
const TOUCH = matchMedia('(pointer: coarse)').matches;
function isPortrait() { const so = window.screen.orientation, o = so && so.type; if (o && o.startsWith('landscape')) return false; if (matchMedia('(orientation: landscape)').matches) return false; return innerHeight > innerWidth; }
// Giữ màn hình sáng khi đang xem: có đoạn phim dài hơn một phút không cần chạm, điện thoại hay tự tắt màn. Để yên quá sáu phút thì thôi giữ, đỡ hao pin.
const MAN = { khoa: null, xin: 0, cham: 0 };
function giuMan() {
  MAN.cham = Date.now(); if (MAN.khoa || MAN.xin || !navigator.wakeLock || document.hidden) return; MAN.xin = 1;
  navigator.wakeLock.request('screen').then((k) => { MAN.khoa = k; MAN.xin = 0; k.addEventListener('release', () => { MAN.khoa = null; }); }).catch(() => { MAN.xin = 0; });
}
addEventListener('pointerup', giuMan); document.addEventListener('visibilitychange', () => { if (!document.hidden && MAN.cham) giuMan(); });
setInterval(() => { if (MAN.khoa && Date.now() - MAN.cham > 360000) MAN.khoa.release().catch(() => {}); }, 30000);
for (const ev of ['gesturestart', 'gesturechange', 'gestureend', 'dblclick']) document.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
addEventListener('load', () => { refit(); requestAnimationFrame(frame); });

// Lưu: đã qua màn nào (chỉ trên máy; trang truyện đồng bộ cờ lên tài khoản sau).
const LUU = {
  get() { try { return JSON.parse(localStorage.getItem('lpn:demdai') || '{}'); } catch (e) { return {}; } },
  set(k, v) { const d = this.get(); d[k] = v; try { localStorage.setItem('lpn:demdai', JSON.stringify(d)); } catch (e) { /* bỏ qua */ } },
};

// ================= Tải hình =================
// Điện thoại hụt bộ nhớ có lúc báo "tải xong" mà tấm hình rỗng: soi thử một lần, rỗng hay đứt mạng thì tải lại, tấm cũ vẫn dùng tạm.
let SOI_HINH = null;
function hinhCo(im) { if (!im || !im.naturalWidth) return false; if (!SOI_HINH) { const k = document.createElement('canvas'); k.width = k.height = 40; SOI_HINH = k.getContext('2d', { willReadFrequently: true }); } const x = SOI_HINH; try { x.clearRect(0, 0, 40, 40); x.drawImage(im, 0, 0, 40, 40); const d = x.getImageData(0, 0, 40, 40).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; } catch (e) { return true; } return false; }
function taiHinh(src, xong, con, lan = 0) { // con(): còn cần tấm này không
  const im = new Image(), lai = () => { im.onload = im.onerror = null; if (con()) setTimeout(() => { if (con()) taiHinh(src, xong, con, lan + 1); }, Math.min(4000, 300 * (lan + 1))); };
  const soi = () => { if (!con()) return; if (hinhCo(im) || (im.naturalWidth && lan >= 5)) xong(im); else lai(); };
  im.decoding = 'async'; im.onload = () => { im.onload = null; im.decode ? im.decode().then(soi, soi) : soi(); }; im.onerror = lai; im.src = src + (lan ? '&l=' + lan : ''); return im;
}
