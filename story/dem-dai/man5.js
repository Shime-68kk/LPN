'use strict';
// ĐÊM THỨ BA · CHƯƠNG 5 · CÂY KHÔNG BAO GIỜ RỤNG LÁ (rừng nước Đức, thế kỷ mười sáu)
// Nhịp: trang năm (người gác đèn thắp ngọn nến hồng trên cây thông nhỏ, mũ trùm tuột lộ chỏm tóc một giây)
// → rừng trụi lá: đèn sáng quá thì không thấy gì, che bớt đèn mới thấy sao phản chiếu trên tuyết dẫn về bên trái
//   (bên phải là ngõ cụt tối dần, cây đổ chắn ngang)
// → cây thông còn xanh, sao đậu đúng trên vài đầu cành (đáp án nằm trong hình) → ôm cây, tuyết đổ ụp lên đầu
// → nhà gỗ: nến hồng cháy sẵn trên ngọn; người gác đèn đi xa ngoài cửa sổ → gắn nến đúng đầu cành có sao
//   (quên thì giữ tay lau sương ô kính để nhìn lại trời) → cây sáng trọn, "Dreamsand Miracles" → trang sách.
// Kiến trúc: nhà gỗ súc kiểu rừng Đức thế kỷ 16 (vách gỗ súc ngang, khe trát vữa, mái dốc phủ tuyết, cửa sổ ô kính nhỏ).
// Chữ trong cảnh: nháp Claude viết, chờ anh Quang duyệt.

const P5 = { sky: '#0c1230', sky2: '#16204a', snow: '#c6cfe6', snowSh: '#8e98bf', snowLit: '#eef2ff', trunk: '#3e3a52', trunkSh: '#2c2940', fir: '#2c5446', firSh: '#1f3e34', firLit: '#4a7a62', log: '#6a4630', logSh: '#4a2f20', logLit: '#8a6040', chink: '#b8a888', room: '#3a2418', glow: '255,186,110' };
const gY5 = (wx) => 700 + Math.sin(wx * 0.0035) * 16 + Math.sin(wx * 0.011) * 4;
const FIR_X = 760, CABIN_X = 230, W5 = 3500;
// các đầu cành của cây thông (u: ngang theo chiều cao, v: từ ngọn xuống). 0 = ngọn (nến hồng)
const TIPS = Array.from({ length: 13 }, (_, k) => k); // 0 = ngọn; 1..12 = mép trái/phải của sáu tầng lá, từ trên xuống
const FIR_H = 300, FS = FIR_H / 560; // cây thông non, cao gấp ba bé, cùng cỡ ở rừng và trong nhà
const SAO = [0, 2, 3, 6, 9, 12]; // chòm sao: những đầu cành có sao đậu (ngọn là sao hồng)
const M5 = { tip: 0, wx: 1800, tx: 1800, cam: 1180, step: 0, lastStep: 0, hold: null, canWalk: false, dim: 0, dimT: 0, seen: 0, said: {}, phase: 'tim', hug: 0, hugAt: 0, carry: 0, snowHead: 0, snowAt: 0, holdTree: 0 };

// ---------- vẽ cây trụi lá (nướng sẵn vài mẫu) ----------
function bareTree(c, x, y, h, sd) {
  let s = sd;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const br = (x0, y0, ang, len, wd, d) => {
    const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len, mx = (x0 + x1) / 2 + (r() - 0.5) * len * 0.2, my = (y0 + y1) / 2 + (r() - 0.5) * len * 0.2;
    inkLine(c, curve([[x0, y0], [mx, my], [x1, y1]], false, 5), wd, P5.trunk, d + x0);
    if (wd > 2.2 && ang < -0.3 && ang > -2.8) { c.globalAlpha = 0.85; inkLine(c, curve([[x0 + (x1 - x0) * 0.2, y0 + (y1 - y0) * 0.2 - wd * 0.45], [mx, my - wd * 0.5], [x1, y1 - wd * 0.3]], false, 4), Math.max(1.2, wd * 0.4), P5.snowLit, d); c.globalAlpha = 1; } // tuyết đọng trên cành
    if (d <= 0 || len < 10) return;
    const n = d > 2 ? 2 : 2 + (r() > 0.5 ? 1 : 0);
    for (let k = 0; k < n; k++) br(x1, y1, ang + (k - (n - 1) / 2) * (0.5 + r() * 0.4) + (r() - 0.5) * 0.3, len * (0.62 + r() * 0.15), wd * 0.62, d - 1);
  };
  const tw = h * 0.05;
  const trunk = curve([[x - tw, y + 4], [x - tw * 0.8, y - h * 0.4], [x - tw * 0.5, y - h * 0.62], [x + tw * 0.5, y - h * 0.62], [x + tw * 0.8, y - h * 0.4], [x + tw, y + 4]], true, 5);
  blob(c, trunk, P5.trunk, 2.6, INK, sd, 5);
  within(c, trunk, () => paint(c, [[x + tw * 0.1, y - h], [x + tw * 2, y - h], [x + tw * 2, y + 10], [x + tw * 0.1, y + 10]], P5.trunkSh));
  br(x, y - h * 0.6, -Math.PI / 2 - 0.15, h * 0.32, tw * 1.1, 5); br(x, y - h * 0.5, -Math.PI / 2 + 0.55, h * 0.28, tw * 0.8, 4); br(x, y - h * 0.42, -Math.PI / 2 - 0.7, h * 0.26, tw * 0.75, 4);
  paint(c, curve(oval(x, y + 2, tw * 3, 8, 10), true, 3), P5.snow); // tuyết vun quanh gốc
}
function firTree(c, x, y, h, o = {}) { // cây thông: sáu tầng cành rủ, mép kim lá răng cưa, tuyết đọng trên mặt cành
  let sd = o.seed || 7; const r = () => ((sd = (sd * 9301 + 49297) % 233280) / 233280);
  const snow = o.snow ?? 1;
  blob(c, [[x - h * 0.032, y + 2], [x - h * 0.022, y - h * 0.22], [x + h * 0.022, y - h * 0.22], [x + h * 0.032, y + 2]], '#4a3428', 2.4, INK, 1, 4);
  for (let k = 0; k < 6; k++) { // tầng dưới vẽ trước, tầng trên phủ lên chân nó
    const ty = y - h * 0.1 - (k / 6) * h * 0.88, w = h * (0.48 - k * 0.065), th = h * 0.26;
    const n = Math.max(4, Math.round(w / (h * 0.045))), pts = [[x, ty - th]];
    pts.push([x + w * 0.22, ty - th * 0.62], [x + w * 0.5, ty - th * 0.3], [x + w * 0.8, ty - th * 0.06]);
    for (let i = 0; i <= n; i++) { // mép dưới: chùm kim rủ xuống xen khấc lõm
      const u = 1 - (2 * i) / n, tx = x + u * w, tipY = ty + 6 + (1 - Math.abs(u)) * 7 + (r() - 0.5) * 4;
      pts.push([tx + (u > 0 ? 3 : -3) * Math.abs(u), tipY - (Math.abs(u) > 0.95 ? 6 : 0)]);
      if (i < n) pts.push([x + (u - 1 / n) * w, ty - 3 + (1 - Math.abs(u)) * 4]);
    }
    pts.push([x - w * 0.8, ty - th * 0.06], [x - w * 0.5, ty - th * 0.3], [x - w * 0.22, ty - th * 0.62]);
    const base = k % 2 ? P5.fir : '#30594a';
    paint(c, pts, base);
    within(c, pts, () => {
      paint(c, [[x + w * 0.05, ty - th - 4], [x + w + 12, ty - th], [x + w + 12, ty + 20], [x + w * 0.2, ty + 20]], P5.firSh); // nửa phải khuất sáng
      c.globalAlpha = 0.5; paint(c, curve([[x - w * 0.9, ty + 2], [x - w * 0.4, ty - th * 0.35], [x - 4, ty - th * 0.9], [x - w * 0.15, ty - th * 0.3], [x - w * 0.55, ty + 6]], true, 4), P5.firLit); c.globalAlpha = 1;
      c.lineCap = 'round'; // nét kim lá
      for (let q = 0; q < 26 + k * 3; q++) { const u = r() * 2 - 1, v = r(), px = x + u * w * (0.25 + v * 0.75), py = ty - th * (1 - v) * 0.9 + 4; c.strokeStyle = r() > 0.5 ? 'rgba(20,46,36,.7)' : 'rgba(110,160,120,.45)'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.sign(u || 1) * (5 + r() * 5), py + 6 + r() * 5); c.stroke(); }
    });
    inkLine(c, pts, 2.2, INK, k, false);
    if (snow > 0) { c.globalAlpha = snow; [-1, 1].forEach((d) => { for (let m = 0; m < 2; m++) { const u = 0.4 + m * 0.33, sx = x + d * w * u, sy = ty - th * (1 - u) * 0.96 - 2, sw = w * 0.16; const sp = curve([[sx - sw, sy + 3], [sx - sw * 0.5, sy - 5], [sx + sw * 0.4, sy - 6], [sx + sw, sy + 2], [sx + sw * 0.3, sy + 5], [sx - sw * 0.4, sy + 5]], true, 4); paint(c, sp, P5.snowLit); inkLine(c, sp.slice(0, 9), 1.4, '#7a86ad', m, false); } }); c.globalAlpha = 1; }
  }
  if (snow > 0) { const sp = curve(oval(x, y - h * 1.04, h * 0.03, h * 0.02, 8), true, 3); c.globalAlpha = snow; paint(c, sp, P5.snowLit); c.globalAlpha = 1; }
}
const edges = (c, pts, sz, col = INK, closed = true) => { for (let i = 0; i < pts.length - (closed ? 0 : 1); i++) inkLine(c, [pts[i], pts[(i + 1) % pts.length]], sz, col, i, false); }; // viền từng cạnh, góc không bị bo tròn
function tipXY(x, y, h, k) { // (x, y) = gốc cây; khớp hình học firTree
  if (!k) return [x, y - h * 1.093];
  const j = k - 1, kk = 5 - Math.floor(j / 2), sd = j % 2 ? 1 : -1, ty = y - h * 0.1 - (kk / 6) * h * 0.88, w = h * (0.48 - kk * 0.065);
  return [x + sd * w * 0.9, ty + 1];
}
function starAt(c, x, y, r, a, col = '255,246,214') { halo(c, x, y, r * 4, col, 0.5 * a); c.globalAlpha = a; paint(c, [[x, y - r * 1.6], [x + r * 0.35, y - r * 0.35], [x + r * 1.6, y], [x + r * 0.35, y + r * 0.35], [x, y + r * 1.6], [x - r * 0.35, y + r * 0.35], [x - r * 1.6, y], [x - r * 0.35, y - r * 0.35]], `rgb(${col})`); c.globalAlpha = 1; }
function drawTuft(c, x, y, s, a) { // chỏm tóc vểnh của người gác đèn (chỉ lộ thoáng)
  if (a <= 0) return; c.globalAlpha = a;
  blob(c, curve(oval(x, y, 15 * s, 13 * s, 10), true, 3), '#2a1e26', 2 * s, INK, 1, 3);
  inkLine(c, curve([[x - 2 * s, y - 11 * s], [x + 4 * s, y - 24 * s], [x + 12 * s, y - 26 * s]], false, 4), 4 * s, '#2a1e26');
  c.globalAlpha = 1;
}

// ---------- âm thanh ----------
const A5 = { wind: null, fire: null };
function rung5Start() { if (A5.wind) return; A5.wind = loopNoise(0.0001, 'bandpass', 900, 1.6, 1); ramp(A5.wind.g.gain, 0.025, 5); }
const chime = () => playMelody(ac.currentTime + 0.2, (tt, m, d) => glass(tt + Math.random() * 0.04, m + 24, 0.02, d * 1.4 + 1.2, 0.95), { n: 4, e8: 0.36 }); // chuông gió xa: bốn nốt đầu một bài hát chưa có tên
const creakTree = () => { const t = ac.currentTime; tone(t, 120, 96, 0.025, 1.4, 'sawtooth'); burst(t, 1.2, 'bandpass', 380, 8, 0.012); };
const owl = () => { const t = ac.currentTime + 0.2, w = ac.createGain(); w.gain.value = 0.7; w.connect(verb); [[0, 0.5], [0.7, 0.35], [1.05, 0.7]].forEach(([d, len]) => { tone(t + d, 392, 370, 0.03, len, 'sine', w, 0.08); }); };
const snowPlop = () => { const t = ac.currentTime; burst(t, 0.35, 'lowpass', 900, 0.8, 0.25); burst(t + 0.05, 0.5, 'bandpass', 2400, 0.7, 0.06); };
const candleOn = (m) => { const t = ac.currentTime; glass(t, m, 0.05, 2.6, 0.85); burst(t, 0.08, 'bandpass', 3200, 3, 0.04); };

// ---------- CẢNH: trang năm (mở đêm ba) ----------
const MUC_HONG_4 = ['Đêm nay lạnh lắm…', 'nhưng trong rừng vẫn còn một màu xanh.'];
SC.trang5 = {
  enter() { this.t0 = performance.now(); this.ready = false; this.zoom = 0; paperFlip(1); if (typeof A4 !== 'undefined') hushAll(A4, 3); moChuong(62); rung5Start(); loadMus('dreamsand-miracles'); keLoad(['M5-01', 'M5-02', 'M5-03', 'M5-04', 'M5-05', 'M5-06', 'M5-07', 'M5-08', 'M5-09', 'M5-10', 'M5-11']); setTimeout(() => { this.ready = true; hints(['chạm vào trang tranh'], 3); }, FAST ? 300 : 3600); },
  draw(c, now, dt) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save();
    if (this.zoom > 0) { const z = 1 + ease(this.zoom) * 2.4; c.translate(SX + PW / 2, 420); c.scale(z, z); c.translate(-(SX + PW / 2), -420); }
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const a = smooth(0.4, 1.6, t);
    text(c, 'Đêm thứ ba · trang năm', SX - PW / 2, PY0 + 150, 32, 0.7 * a, 'center', '58,40,34');
    text(c, 'Cây không bao giờ rụng lá', SX - PW / 2, PY0 + 214, 36, 0.92 * a, 'center', '58,40,34', SERIF);
    inkLine(c, [[SX - PW / 2 - 70, PY0 + 246], [SX - PW / 2 + 70, PY0 + 246]], 1.6, `rgba(58,42,34,${0.6 * a})`);
    text(c, 'rừng nước Đức, thế kỷ mười sáu', SX - PW / 2, PY0 + 294, 26, 0.6 * a, 'center', '58,40,34');
    const ma = smooth(1.6, 3, t); // dòng mực hồng mở đêm
    text(c, MUC_HONG_4[0], SX - PW / 2, PY1 - 120, 26, 0.9 * ma, 'center', '200,90,130'); text(c, MUC_HONG_4[1], SX - PW / 2, PY1 - 84, 26, 0.9 * smooth(2.2, 3.6, t), 'center', '200,90,130');
    if (!tranh20(c, 'trang5', t, now)) {
    // tranh phác: cây thông nhỏ, người gác đèn đưa ngọn lửa hồng lên ngọn cây; gió lật mũ trùm một giây
    const k = smooth(0.8, 3.2, t), d = (pts, a0, a1, sz) => { const u = clamp((k - a0) / (a1 - a0), 0, 1); if (u > 0) inkLine(c, pts.slice(0, Math.max(2, Math.floor(pts.length * u))), sz, PAPER_INK, a0 * 9); };
    const fx = SX + 200, fy = 640;
    for (let q = 0; q < 4; q++) { const ty = fy - 40 - q * 52, w = 90 - q * 20; d([[fx - w, ty], [fx, ty - 70], [fx + w, ty]], 0.05 + q * 0.08, 0.3 + q * 0.08, 2.2); }
    d([[fx, fy], [fx, fy - 40]], 0, 0.2, 3); d([[SX + 40, fy + 4], [SX + 470, fy + 4]], 0.1, 0.4, 1.8);
    if (k > 0.6) {
      const g = smooth(0.6, 1, k), gx = SX + 330, gy = fy;
      c.globalAlpha = g; drawGac(c, gx, gy, 0.5, { look: -1, litSide: -1 }); inkLine(c, [[gx - 14, gy - 52], [fx + 10, fy - 262]], 2.2, PAPER_INK, 3); c.globalAlpha = 1; // sào châm đèn
      const lit = smooth(3.4, 4, t); halo(c, fx, fy - 270, 40 + 30 * lit, '255,170,205', 0.25 + 0.5 * lit); if (lit > 0) { c.globalAlpha = lit; paint(c, curve([[fx, fy - 292], [fx + 6, fy - 276], [fx, fy - 266], [fx - 6, fy - 276]], true, 4), '#ff9ac0'); c.globalAlpha = 1; }
      drawTuft(c, gx - 6, gy - 134 * 0.5 - 2, 0.5, smooth(4.6, 4.9, t) * (1 - smooth(5.7, 6.1, t))); // chỏm tóc lộ thoáng một giây
    }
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
    setTimeout(() => go('rung', 1400), 1200);
  },
};

// ---------- nền rừng (nướng sẵn) ----------
let BG5 = null;
function bakeM5() {
  seed = 85; BG5 = {};
  const [sky, s] = layer(); BG5.sky = sky;
  const gr = s.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, P5.sky); gr.addColorStop(1, P5.sky2); s.fillStyle = gr; s.fillRect(0, 0, W, H);
  for (let i = 0; i < 300; i++) { const x = rnd() * W, y = rnd() * 560, v = rnd(); s.fillStyle = v > 0.75 ? '#e6e2ff' : '#8a88b8'; s.beginPath(); s.arc(x, y, 0.6 + v * 1.3, 0, 6.283); s.fill(); }
  const mk = (n, w, h, scale, col, sd) => { const [cv, cc] = layer(w, h); for (let k = 0; k < n; k++) { const x = (k + 0.5) * (w / n) + (rnd() - 0.5) * (w / n) * 0.6, th = h * (0.55 + rnd() * 0.3) * scale; cc.globalAlpha = col; bareTree(cc, x, h - 10, th, sd + k * 7); } cc.globalAlpha = 1; return cv; };
  BG5.far = mk(14, 3200, 640, 0.7, 0.35, 11); BG5.mid = mk(10, 3200, 760, 0.9, 0.7, 31);
  const [ns, n] = layer(3200, 300); BG5.hill = ns; // đồi tuyết xa
  paint(n, curve([[0, 120], [500, 80], [1100, 130], [1700, 70], [2300, 120], [3200, 90], [3200, 300], [0, 300]], true, 6), '#5a6488');
  // mẫu cây gần
  BG5.near = []; for (let k = 0; k < 4; k++) { const [cv, cc] = layer(520, 760); bareTree(cc, 260, 750, 600 + k * 40, 50 + k * 13); BG5.near.push(cv); }
  const [fc, f] = layer(460, 640); firTree(f, 230, 630, 560); BG5.fir = fc;
  const [fc2, f2] = layer(460, 640); firTree(f2, 230, 630, 560, { snow: 0 }); BG5.firAm = fc2;
}

// ---------- CẢNH: rừng trụi lá ----------
const NEAR5 = [[260, 0], [520, 2], [1240, 1], [1560, 3], [2050, 0], [2380, 2], [2620, 1], [2860, 3], [3050, 0], [3200, 2], [3330, 1]];
const SPARK5 = []; for (let k = 0; k < 34; k++) { const wx = 1760 - k * 30 - (k % 3) * 6; SPARK5.push([wx, (k % 4) * 9 + 18, k * 1.7]); }
// ---------- tuyết trên cành đổ xuống đầu bé ----------
// Từng cục xốp rơi liền nhau, chạm đầu là vỡ thành bụi và mảnh vụn; phần đọng lại phồng dần thành một nhúm mềm ôm theo dáng đầu, chiếc nơ vẫn thò ra; rồi bé lắc đầu cho rơi hết.
const UP5 = { luc: 0, roi: [], vun: [], day: 0, da: 0, truoc: 0 };
const moi5 = () => co20('d5') && lopCo('e5um', 'e5cuc0', 'e5cuc1', 'e5cuc2'), dinh5 = (x) => -54 - 50 * Math.sqrt(Math.max(0, 1 - (x / 40) ** 2)); // mặt đầu bé ở chỗ x
const LAC5 = [1780, 2380], lacDau5 = (t) => (t > LAC5[0] && t < LAC5[1] ? Math.sin((t - LAC5[0]) * 0.047) * 0.085 * Math.sin(Math.PI * (t - LAC5[0]) / (LAC5[1] - LAC5[0])) : 0);
function vo5(x, y, n, manh, len) { for (let i = 0; i < n; i++) { const g = R(-Math.PI, 0); UP5.vun.push({ x: x + R(-5, 5), y, vx: Math.cos(g) * manh * R(0.4, 1.1), vy: Math.sin(g) * len * R(0.4, 1.1), r: R(1.3, 4.2), q: R(0, 6), k: Math.floor(R(0, 3)), t: 0, bui: 0 }); if (i === 0) UP5.vun.push({ x: x + R(-8, 8), y: y + R(-4, 3), vx: Math.cos(g) * manh * 0.4, vy: -R(4, 26), r: R(12, 24), t: 0, bui: 1 }); } }
function tuyetDau5(c, b, t) { // phần đọng trên đầu, nằm sau chiếc nơ
  const k = UP5.day * (1 - UP5.da); if (k > 0.02) { const no = 1 + 0.12 * Math.sin(Math.min(Math.PI, Math.max(0, (t - 330) / 70))) ; c.save(); c.translate(0, -88); c.scale(0.8 + 0.2 * k, k * no); c.translate(0, 88); lop9(c, 'e5um'); c.restore(); }
  noEm9(c, b, -12 - 0.7 * 5, -97.5 + 2.5 * k, -0.14 - 0.1 * k, 1, 0.2); if (k > 0.4) { lop9(c, 'e5cuc0', -27, -110, 0.52 * k); lop9(c, 'e5cuc1', 2, -115, 0.5 * k); } // vài cục nhỏ đậu trên cánh nơ
}
function tuyetDo5(c, t, now) {
  if (UP5.luc !== M5.snowAt) { Object.assign(UP5, { luc: M5.snowAt, vun: [], day: 0, da: 0, truoc: now, roi: Array.from({ length: 24 }, (_, i) => ({ x: [-6, 10, -20, 3, 24, -12, 17, -29, 8, -3, 43, -47, 15, -17, 32, 0, 12, -9, 21, -25, 5, -54, 52, -1][i] + R(-4, 4), y: -292 - R(0, 56), t0: i * 15 + R(0, 14), d: R(255, 300), r: i % 4 ? R(0.5, 1.05) : R(1.25, 1.75), q: R(0, 6), v: R(-2.4, 2.4), k: i % 3, xong: 0 })) }); }
  const dt = Math.min(0.05, (now - UP5.truoc) / 1000); UP5.truoc = now;
  for (const f of UP5.roi) { if (f.xong) continue; const u = (t - f.t0) / f.d; if (u < 0) continue; const dau = Math.abs(f.x) < 36, yc = dau ? dinh5(f.x) - 9 * UP5.day : -3, v = u * (dau ? 1 : 0.76); if (v >= 1) { f.xong = 1; if (dau) { UP5.day = Math.min(1, UP5.day + 0.09 + 0.05 * f.r); vo5(f.x, yc, 3 + Math.round(f.r * 2), 95, 90); } else vo5(f.x, yc, 3, 60, 40); continue; }
    const y = lerp(f.y, yc, v * v); c.save(); c.translate(f.x, y); c.rotate(f.q + f.v * u); lop9(c, 'e5cuc' + f.k, 0, 0, f.r); c.restore(); mem20(c, f.x, y - 26 * v, 13 + 9 * f.r, '214,222,255', 0.24, 2.4); }
  if (t > LAC5[0] + 170 && !UP5.da) { UP5.da = 1; for (const x of [-26, -14, -3, 9, 20, 28]) vo5(x, dinh5(x) - 8, 4, 190, 120); burst(ac.currentTime, 0.3, 'highpass', 2600, 0.6, 0.05); burst(ac.currentTime + 0.16, 0.16, 'lowpass', 700, 0.8, 0.09); }
  for (const p of UP5.vun) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.bui) { p.vx *= 1 - 2.4 * dt; p.vy *= 1 - 2.6 * dt; p.vy += 26 * dt; const a = 0.13 * smooth(0, 0.07, p.t) * (1 - smooth(0.3, 1.15, p.t)); mem20(c, p.x, p.y, p.r * (0.8 + p.t * 1.3), '222,230,255', a, 0.8); } else { p.vy += 640 * dt; p.q += dt * 5; if (p.y > 2) { p.het = 1; continue; } c.save(); c.translate(p.x, p.y); c.rotate(p.q); c.globalAlpha = 1 - smooth(0.7, 1, p.t); lop9(c, 'e5cuc' + p.k, 0, 0, p.r / 9); c.restore(); } }
  UP5.vun = UP5.vun.filter((p) => !p.het && p.t < 1.2);
}
SC.rung = {
  enter() {
    if (!BG5) bakeM5(); rung5Start(); M5.phase = 'tim';
    (async () => { await waitMs(1000); await keP('M5-01'); chime(); await keP('M5-02', { khi: { 1: () => { M5.canWalk = true; } } }); if (M5.phase === 'tim') hints(['giữ và kéo ngón tay để đi', 'chạm vào ngọn đèn để che bớt ánh sáng', 'che đèn lại rồi nhìn kỹ mặt tuyết'], 8); })();
  },
  draw(c, now, dt) {
    if (!BG5) bakeM5();
    let walking = false;
    const lim0 = M5.phase === 'mang' ? CABIN_X - 40 : FIR_X + 70, lim1 = 3260;
    if (M5.hold && M5.canWalk) M5.tx = M5.cam + clamp(M5.hold[0], 100, 1500) + (M5.hold[0] > 800 ? 260 : -260);
    if (M5.canWalk) { const dx = clamp(M5.tx, lim0, lim1) - M5.wx; if (Math.abs(dx) > 3) { walking = true; M5.wx += Math.sign(dx) * Math.min(Math.abs(dx), (M5.phase === 'mang' ? 95 : 150) * dt); } }
    if (walking) { M5.step += dt * (M5.phase === 'mang' ? 6 : 8); if (Math.floor(M5.step / Math.PI) !== M5.lastStep) { M5.lastStep = Math.floor(M5.step / Math.PI); crunch(); if (M5.tip > 0) burst(ac.currentTime, 0.4, 'bandpass', 1400, 0.6, 0.05); } }
    M5.cam = clamp(lerp(M5.cam, M5.wx - 640, Math.min(1, dt * 3)), 0, W5 - W);
    M5.dim = lerp(M5.dim, M5.dimT, Math.min(1, dt * 4));
    const deep = smooth(2300, 3100, M5.wx); // đi sâu sang phải: rừng tối dần
    if (A5.wind) A5.wind.g.gain.setTargetAtTime((0.02 + deep * 0.02) * breath(now) * (KE.on ? 0.6 : 1), ac.currentTime, 0.6);
    if (Math.random() < dt * 0.05) creakTree();
    if (!M5.owlAt || now - M5.owlAt > 26000) { if (Math.random() < dt * 0.05) { M5.owlAt = now; owl(); } }
    // ---- mốc kể ----
    if (M5.phase === 'tim') {
      if (M5.dim > 0.6 && !M5.said.sao && keRanh()) { M5.said.sao = 1; ke('M5-03'); }
      if (M5.wx > 2900 && !M5.said.cut) { M5.said.cut = 1; hints(['rừng tối dần… quay lại, che đèn và nhìn mặt tuyết'], 2); }
      if (M5.wx < FIR_X + 120) { M5.phase = 'thay'; M5.canWalk = false; M5.thayAt = now; hintsOff(); (async () => { await keP('M5-04', { ngay: 1, khi: { 1: () => { if (M5.phase === 'thay') M5.canHug = true; } } }); if (M5.phase === 'thay' && !M5.holdTree) hints(['giữ tay lên cây thông để ôm'], 3); })(); }
    }
    // ---- vẽ ----
    if (!nenRung20(c, now)) {
    c.drawImage(BG5.sky, 0, 0);
    const par = (img, k, y, wrap) => { const o = -((M5.cam * k) % wrap + wrap) % wrap; c.drawImage(img, o, y); c.drawImage(img, o + wrap, y); };
    par(BG5.hill, 0.15, 520, 3200); par(BG5.far, 0.3, 120, 3200); par(BG5.mid, 0.55, 40, 3200);
    const gp = []; for (let x = -40; x <= W + 40; x += 40) gp.push([x, gY5(x + M5.cam)]);
    paint(c, gp.concat([[W + 40, H + 200], [-40, H + 200]]), P5.snow); inkLine(c, gp, 3, '#2a2a48');
    c.globalAlpha = 0.5; for (let k = 0; k < 18; k++) { const wx = Math.floor(M5.cam / 90) * 90 + k * 90, sx = wx - M5.cam; inkLine(c, curve([[sx - 30, gY5(wx) + 40 + (k % 3) * 30], [sx, gY5(wx) + 36 + (k % 3) * 30], [sx + 34, gY5(wx) + 42 + (k % 3) * 30]], false, 4), 2, P5.snowSh, k); } c.globalAlpha = 1; } // gợn tuyết
    // cây thông còn xanh: đứng (tim/thay) → rung khi ôm → ngả xuống, bé nắm gốc kéo đi (mang)
    const fsx = FIR_X - M5.cam, fgy = gY5(FIR_X);
    const ex0 = M5.wx - M5.cam, ey0 = gY5(M5.wx) + 4;
    let tb = [fsx, fgy + 6], tr = 0;
    if (M5.phase === 'om') { tr = Math.sin(now * 0.004) * 0.06 * smooth(0.3, 1, M5.hug) * (1 - M5.tip); tb = [fsx + Math.sin(now * 0.004) * 8 * M5.hug, fgy + 6 - 4 * M5.hug]; } // nhấc cây, lảo đảo
    if (M5.tip > 0) { const hx = ex0 + 30, hy = ey0 - 44; tb = [lerp(fsx, hx, ease(M5.tip)), lerp(fgy + 6, hy, ease(M5.tip))]; tr = ease(M5.tip) * (1.66 + Math.sin(M5.step * 0.5) * 0.025); } // gốc nằm trong tay bé, ngọn quét trên tuyết phía sau
    const tk = M5.phase === 'tim' ? 0 : smooth(0, 2.2, (now - (M5.thayAt || now)) / 1000) * (1 - M5.tip);
    const drawFir = () => {
      c.save();
      if (M5.tip > 0.3) { c.beginPath(); c.moveTo(-50, -50); c.lineTo(W + 50, -50); for (let x = W + 50; x >= -50; x -= 40) c.lineTo(x, gY5(x + M5.cam) + 10); c.clip(); } // cành dưới lún vào tuyết
      c.translate(tb[0], tb[1]); c.rotate(tr); if (co20('d5')) lop9(c, 'e5thong', 0, 0, FS); else c.drawImage(BG5.fir, -230 * FS, -630 * FS, 460 * FS, 640 * FS);
      if (tk > 0) { SAO.forEach((k, j) => { const [x, y] = tipXY(0, 0, FIR_H, k); starAt(c, x, y - 10, k === 0 ? 5 : 3.4, tk * (0.75 + 0.25 * Math.sin(now * 0.004 + j)), k === 0 ? '255,190,215' : '255,246,214'); }); // chòm sao đậu đúng đầu cành
        c.globalAlpha = 0.22 * tk; for (let j = 1; j < SAO.length; j++) { const a = tipXY(0, 0, FIR_H, SAO[j - 1]), b = tipXY(0, 0, FIR_H, SAO[j]); inkLine(c, [[a[0], a[1] - 10], [b[0], b[1] - 10]], 1.2, '#fff6d6', j); } c.globalAlpha = 1; }
      c.restore();
    };
    if (M5.tip > 0 && M5.tip < 1) { c.globalAlpha = 1 - M5.tip; paint(c, curve(oval(fsx, fgy + 8, 40, 9, 10), true, 3), P5.snowSh); c.globalAlpha = 1; } // hõm tuyết chỗ cây vừa đứng
    if (M5.tip === 0 && fsx > -300 && fsx < W + 300) drawFir();
    // nhà gỗ ở mép rừng bên trái
    const cx = CABIN_X - M5.cam; if (cx > -500 && cx < W + 300) drawCabinOut(c, cx, gY5(CABIN_X), now);
    // cây gần
    NEAR5.forEach(([wx, v]) => { const sx = wx - M5.cam; if (sx > -410 && sx < W + 410) if (co20('d5')) lop9(c, 'e5cay' + v, sx, gY5(wx) + 10); else c.drawImage(BG5.near[v], sx - 260, gY5(wx) - 740); });
    // cây đổ chắn lối cuối rừng
    { const sx = 3330 - M5.cam; if (sx < W + 300) { const y = gY5(3330); if (co20('d5')) { lop9(c, 'e5do', sx, y); } else { blob(c, curve([[sx - 160, y - 20], [sx + 200, y - 60], [sx + 210, y - 30], [sx - 150, y + 6]], true, 4), P5.trunk, 3, INK, 4, 4); inkLine(c, curve([[sx - 150, y - 24], [sx + 200, y - 64]], false, 4), 5, P5.snowLit); } } }
    // sao phản chiếu trên tuyết (chỉ thấy khi che bớt đèn)
    const see = smooth(0.35, 0.9, M5.dim);
    if (see > 0 && M5.phase === 'tim') SPARK5.forEach(([wx, dy, ph]) => { const sx = wx - M5.cam; if (sx < -20 || sx > W + 20) return; const tw = 0.5 + 0.5 * Math.sin(now * 0.005 + ph); if (co20('d5')) { mem20(c, sx, gY5(wx) + dy, 24, '255,226,160', see * (0.18 + 0.3 * tw), 0.7); starAt(c, sx, gY5(wx) + dy, 5.4, see * (0.65 + 0.35 * tw)); return; } starAt(c, sx, gY5(wx) + dy, 3, see * (0.45 + 0.55 * tw)); });
    if (see > 0.5) M5.seen = 1;
    // bé tím (khi kéo cây: cây nằm sau lưng, bé ngả người về trước như đang gồng kéo)
    const ex = ex0, ey = ey0, bob = walking ? -Math.abs(Math.sin(M5.step)) * 4 : 0;
    if (M5.tip > 0) { drawFir(); if (M5.tip > 0.5) { const tipX = tb[0] + 320; const gy0 = gY5(M5.wx + 60) + 10, gy1 = gY5(M5.wx + 360) + 10; c.globalAlpha = 0.75; paint(c, curve([[tb[0] + 30, gy0 + 2], [tb[0] + 90, gy0 - 7], [tb[0] + 200, (gy0 + gy1) / 2 - 9], [tb[0] + 330, gy1 - 5], [tb[0] + 350, gy1 + 3]], true, 5), P5.snowLit); c.globalAlpha = 1; } if (walking) { c.globalAlpha = 0.35; inkLine(c, [[tb[0] + 320, gY5(M5.wx + 350) + 10], [tb[0] + 640, gY5(M5.wx + 670) + 10]], 8, P5.snowSh); c.globalAlpha = 1; } } // vệt cây kéo trên tuyết
    const wob = M5.phase === 'om' && !M5.tip ? Math.sin(now * 0.004 + 0.4) * 0.07 * M5.hug : M5.tip > 0 ? -0.14 * M5.tip + (walking ? Math.sin(M5.step) * 0.03 : 0) : 0;
    c.save(); c.translate(ex, ey + bob); c.rotate(wob);
    const td = M5.snowHead > 0 ? now - M5.snowAt : -1, um = moi5() && td >= 0; if (um) c.rotate(lacDau5(td));
    drawEm(c, 0, 0, 1, { look: M5.tip > 0 ? -0.6 : M5.phase === 'om' ? -0.7 : (M5.tx < M5.wx ? -0.5 : 0.5), step: walking ? M5.step : 0, wind: 0.2, lit: 0.4, armDir: -1, closed: td >= 0 && td < (um ? 0 : 1400), ...(um && td < 4200 ? { bieu: td < 260 ? 'ngac' : td < 1000 ? 'nham' : td < 1750 ? 'ngac' : td < 2450 ? 'nham' : 'cuoi', giauNo: true, mu: (cc, b) => tuyetDau5(cc, b, td, now) } : {}) });
    if (um) tuyetDo5(c, td, now);
    else if (td >= 0) { const k = smooth(0, 0.25, td / 1000); blob(c, curve([[-30, -100 + (1 - k) * -80], [-14, -118 + (1 - k) * -80], [8, -120 + (1 - k) * -80], [28, -106 + (1 - k) * -80], [20, -96 + (1 - k) * -80], [-22, -94 + (1 - k) * -80]], true, 5), P5.snowLit, 2.2, INK, 3, 5); }
    c.restore();
    // ngọn đèn: che tay thì tối lại
    const lanX = ex + 46, lanY = ey - 36 + Math.sin(now * 0.004) * 2;
    if (M5.phase !== 'mang') { inkLine(c, [[ex + 30, ey - 42], [lanX, lanY - 24]], 2.2); drawLantern(c, lanX, lanY, 1, '255,196,110', 0.9 - M5.dim * 0.6); if (M5.dim > 0.05) { c.globalAlpha = M5.dim; blob(c, curve(oval(lanX - 4, lanY - 6, 16, 12, 10), true, 3), '#6b4fa6', 2.2, INK, 2, 3); c.globalAlpha = 1; } } // bàn tay che đèn
    if (co20('d5')) tuyetBay20(c, now);
    const lr = M5.phase === 'mang' ? 200 : 260 * (1 - M5.dim * 0.65);
    darkness(c, 0.5 + deep * 0.3 + M5.dim * 0.22, [{ x: lanX, y: lanY, r: lr, a: 0.95 }, { x: 900, y: -200, r: 800, a: 0.35 * (1 - deep) }, { x: fsx, y: fgy - 170, r: 300 * tk, a: 0.6 }], '6,8,26');
    vignette(c, 0.6); grain(c, 0.45);
  },
  down(p) {
    const ex = M5.wx - M5.cam, ey = gY5(M5.wx);
    if (M5.canHug && M5.phase === 'thay' && Math.abs(p[0] - (FIR_X - M5.cam)) < 190 && p[1] < gY5(FIR_X) + 40 && p[1] > gY5(FIR_X) - 380) { M5.holdTree = performance.now(); return; }
    if (M5.phase === 'tim' && dist(p, [ex + 46, ey - 36]) < 70 * TAY) { M5.dimT = M5.dimT > 0.5 ? 0 : 1; nudge(); return; }
    M5.hold = p;
  },
  move(p, b) { if (b && !M5.holdTree) M5.hold = p; },
  up() {
    M5.hold = null; M5.tx = M5.wx;
    if (M5.holdTree) { const held = performance.now() - M5.holdTree; M5.holdTree = 0; if (held > 500 && M5.phase === 'thay') this.hugTree(); else if (M5.phase === 'thay') hints(['giữ tay lâu hơn một chút'], 2); }
    return false;
  },
  hugTree() {
    M5.phase = 'om'; M5.canHug = false; hintsOff(); keQua('M5-04');
    const w0 = M5.wx, t0 = performance.now();
    const tk = () => { const u = Math.min(1, (performance.now() - t0) / 1400); M5.wx = lerp(w0, FIR_X + 52, ease(u)); M5.step += 0.12; M5.hug = smooth(0.5, 1, u); if (u < 1) requestAnimationFrame(tk); else creakTree(); }; tk();
    (async () => {
      await waitMs(1200); await new Promise((ok) => ke('M5-05', null, { ngay: 1, khi: { 1: () => setTimeout(ok, FAST ? 100 : 1900) } })); // tuyết đổ ụp đúng lúc lời kể tới chữ ấy
      M5.snowHead = 1; M5.snowAt = performance.now(); snowPlop(); await keDoiRanh(); await waitMs(FAST ? 100 : Math.max(400, 2500 - (performance.now() - M5.snowAt))); // để bé kịp lắc cho tuyết rơi xuống
      const t1 = performance.now(); creakTree(); burst(ac.currentTime + 0.9, 0.5, 'lowpass', 600, 0.8, 0.2); // cây ngả xuống tuyết
      await new Promise((ok) => { const f = () => { M5.tip = Math.min(1, (performance.now() - t1) / 1300); if (M5.tip < 1) requestAnimationFrame(f); else ok(); }; f(); });
      M5.phase = 'mang'; M5.canWalk = true; hints(['kéo cây thông về căn nhà gỗ bên trái'], 3);
    })();
  },
};
SC.rung.tap = function () {};
// khi đã mang cây tới cửa nhà gỗ
const _rungDraw = SC.rung.draw;
SC.rung.draw = function (c, now, dt) { _rungDraw.call(this, c, now, dt); if (M5.phase === 'mang' && M5.wx < CABIN_X + 60 && !M5.said.nha) { M5.said.nha = 1; M5.canWalk = false; hintsOff(); (async () => { await keP('M5-06', { ngay: 1 }); go('nha', 1800); })(); } };

function drawCabinOut(c, x, y, now) { // nhà gỗ súc nhìn từ ngoài: vách gỗ ngang, mái dốc phủ tuyết, cửa sổ sáng
  const w = 380, h = 230;
  boxInk(c, x - w / 2, y + 10, w, h + 10, P5.log, 3);
  c.save(); c.beginPath(); c.rect(x - w / 2, y - h, w, h + 10); c.clip();
  for (let r = 0; r < 9; r++) { const ly = y - h + r * 26; paint(c, curve([[x - w / 2, ly + 2], [x + w / 2, ly], [x + w / 2, ly + 22], [x - w / 2, ly + 24]], true, 2), r % 2 ? P5.log : P5.logLit); inkLine(c, [[x - w / 2, ly + 24], [x + w / 2, ly + 23]], 2, P5.chink, r); inkLine(c, [[x - w / 2, ly + 25], [x + w / 2, ly + 24]], 1.4, INK, r); }
  c.restore();
  [[-1], [1]].forEach(([sd]) => { for (let r = 0; r < 9; r++) blob(c, curve(oval(x + sd * (w / 2 + 6), y - h + 12 + r * 26, 12, 11, 10, 0.05, r), true, 3), P5.logLit, 2, INK, r, 3); }); // đầu gỗ súc ở góc nhà
  const roof = [[x - w / 2 - 50, y - h + 6], [x, y - h - 150], [x + w / 2 + 50, y - h + 6]]; paint(c, roof.concat([[x + w / 2 + 50, y - h + 26], [x, y - h - 130], [x - w / 2 - 50, y - h + 26]]), P5.logSh);
  paint(c, curve([[x - w / 2 - 56, y - h + 8], [x, y - h - 156], [x + w / 2 + 56, y - h + 8], [x + w / 2 + 40, y - h + 22], [x, y - h - 136], [x - w / 2 - 40, y - h + 22]], true, 4), P5.snowLit); inkLine(c, [roof[0], roof[1], roof[2]], 3, INK, 1, false);
  boxInk(c, x - 40, y + 10, 80, 130, P5.logSh, 3); // cửa
  const wx = x + 80, wy = y - 70; boxInk(c, wx, wy, 70, 70, '#ffc98a', 2.6); inkLine(c, [[wx + 35, wy - 70], [wx + 35, wy]], 2, P5.logSh); inkLine(c, [[wx, wy - 35], [wx + 70, wy - 35]], 2, P5.logSh); halo(c, wx + 35, wy - 35, 110, '255,180,100', 0.45);
  inkLine(c, [[x + 120, y - h - 60], [x + 120, y - h - 120]], 18, '#4a4458'); // ống khói đá
  for (let k = 0; k < 4; k++) { const u = ((now * 0.00012 + k / 4) % 1); c.globalAlpha = (1 - u) * 0.35; paint(c, curve(oval(x + 120 + Math.sin(u * 6 + k) * 10 + u * 30, y - h - 130 - u * 160, 14 + u * 20, 10 + u * 14, 10), true, 3), '#9aa0c0'); } c.globalAlpha = 1;
}

// ---------- CẢNH: trong nhà gỗ ----------
const K5 = 1.6, FL5 = 700, T5 = { x: 980, y: FL5 - 20, h: FIR_H * 1.45 }; // cảnh cận: mọi thứ phóng 1,6 lần
const BOX5 = [330, FL5 - 70];
const N5 = { t0: 0, placed: {}, drag: null, cand: 6, done: 0, frost: null, fc: null, wipe: null, fall: [], glow: 0, mus: null };
const WIN5 = { x: 120, y: 110, w: 300, h: 250 };
function frostInit() { const [cv, c] = layer(WIN5.w, WIN5.h); N5.frost = cv; N5.fc = c; c.fillStyle = 'rgba(214,224,246,0.92)'; c.fillRect(0, 0, WIN5.w, WIN5.h); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.2; for (let i = 0; i < 40; i++) { const x = Math.random() * WIN5.w, y = Math.random() * WIN5.h; c.beginPath(); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); } c.stroke(); } N5.clear = 1; }
SC.nha = {
  enter() {
    if (!BG5) bakeM5(); N5.t0 = performance.now(); frostInit(); if (A5.wind) ramp(A5.wind.g.gain, 0.006, 3);
    if (!A5.fire) { A5.fire = loopNoise(0.0001, 'bandpass', 1800, 0.6, 1); ramp(A5.fire.g.gain, 0.012, 3); }
    (async () => { await waitMs(1400); await keP('M5-07'); await waitMs(600); await keP('M5-08', { khi: { 0: () => { N5.ready = true; } } }); if (!N5.done && !N5.drag) hints(['kéo nến từ hộp gỗ gắn lên đầu cành', 'giữ tay lên ô kính để lau sương, nhìn lại trời sao', 'nến chỉ sáng ở những đầu cành từng có sao đậu'], 8); })();
  },
  draw(c, now, dt) {
    const t = (now - N5.t0) / 1000;
    if (Math.random() < dt * 9) { const tt = ac.currentTime; burst(tt, 0.02, 'bandpass', R(1500, 4000), 2, R(0.01, 0.03)); } // lửa lò tí tách
    // sương mọc lại dần trên ô kính; lúc mới vào ô kính còn trong (thấy người gác đèn đi xa)
    if (N5.clear > 0) { N5.clear = Math.max(0, 1 - smooth(3.5, 6, t)); }
    if (N5.fc && Math.random() < dt * 2) { N5.fc.globalCompositeOperation = 'source-over'; N5.fc.fillStyle = 'rgba(214,224,246,0.06)'; N5.fc.fillRect(0, 0, WIN5.w, WIN5.h); }
    if (N5.wipe && N5.fc) { N5.fc.globalCompositeOperation = 'destination-out'; const g = N5.fc.createRadialGradient(N5.wipe[0] - WIN5.x, N5.wipe[1] - WIN5.y, 0, N5.wipe[0] - WIN5.x, N5.wipe[1] - WIN5.y, 80); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); N5.fc.fillStyle = g; N5.fc.fillRect(0, 0, WIN5.w, WIN5.h); N5.fc.globalCompositeOperation = 'source-over'; }
    // ---- phòng gỗ ----
    const moi = co20('d5'); if (!moi) {
    c.fillStyle = P5.room; c.fillRect(-400, -400, W + 800, H + 800);
    for (let r = 0; r < 20; r++) { const ly = -40 + r * 46; paint(c, curve([[-60, ly + 3], [W + 60, ly], [W + 60, ly + 40], [-60, ly + 43]], true, 2), r % 2 ? P5.log : P5.logLit); inkLine(c, [[-60, ly + 42], [W + 60, ly + 40]], 3, P5.chink, r); inkLine(c, [[-60, ly + 44], [W + 60, ly + 42]], 1.6, INK, r); }
    paint(c, [[-400, FL5], [W + 400, FL5], [W + 400, H + 400], [-400, H + 400]], '#4a2e1c'); for (let q = 0; q < 14; q++) inkLine(c, [[q * 130 - 40, FL5], [q * 130 - 160, H + 20]], 2, '#2a180e', q); inkLine(c, [[-60, FL5], [W + 60, FL5]], 3, INK); } // sàn ván
    // cửa sổ: trời sao ngoài kia (chòm sao giống hệt trên cây thông), sương phủ
    const wx = WIN5.x, wy = WIN5.y, ww = WIN5.w, wh = WIN5.h;
    c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip();
    const sg = c.createLinearGradient(0, wy, 0, wy + wh); sg.addColorStop(0, P5.sky); sg.addColorStop(1, P5.sky2); c.fillStyle = sg; c.fillRect(wx, wy, ww, wh);
    const skH = 210, skX = wx + ww / 2, skY = wy + 12 + skH;
    SAO.forEach((k, j) => { const [sx, sy] = tipXY(skX, skY, skH, k); starAt(c, sx, sy, k === 0 ? 4 : 3, 0.8 + 0.2 * Math.sin(now * 0.004 + j), k === 0 ? '255,190,215' : '255,246,214'); });
    c.globalAlpha = 0.28; for (let j = 1; j < SAO.length; j++) { const a = tipXY(skX, skY, skH, SAO[j - 1]), b = tipXY(skX, skY, skH, SAO[j]); inkLine(c, [a, b], 1, '#fff6d6', j); } c.globalAlpha = 1;
    paint(c, curve([[wx - 10, wy + wh - 30], [wx + 120, wy + wh - 50], [wx + ww + 10, wy + wh - 36], [wx + ww + 10, wy + wh + 10], [wx - 10, wy + wh + 10]], true, 4), P5.snow); // tuyết ngoài cửa
    // người gác đèn đi xa dần ngoài cửa sổ (gió lật mũ, lộ chỏm tóc một giây)
    const gu = smooth(0.5, 5.5, t);
    if (gu < 1) { const gx = lerp(wx + 230, wx + 20, gu), gy = wy + wh - 36, sc = lerp(0.5, 0.36, gu); drawGac(c, gx, gy, sc, { look: -1, litSide: -1, step: now * 0.008 }); drawLantern(c, gx - 26 * sc, gy - 70 * sc, sc, '255,170,205', 1); drawTuft(c, gx - 6 * sc, gy - 134 * sc - 2, sc, smooth(2.2, 2.5, t) * (1 - smooth(3.2, 3.6, t))); }
    c.globalAlpha = 1 - N5.clear; c.drawImage(N5.frost, wx, wy); c.globalAlpha = 1;
    c.restore();
    if (moi) { lop9(c, 'e5phong'); [[520, 0], [760, 1], [1180, 2]].forEach(([hx, q]) => { c.save(); c.translate(hx, 104); c.rotate(Math.sin(now * 0.0011 + q) * 0.05); lop9(c, 'e5thao' + q); c.restore(); }); } else {
    boxInk(c, wx, wy + wh, ww, wh, 'rgba(0,0,0,0)', 4); inkLine(c, [[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], 6, P5.logSh); inkLine(c, [[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], 6, P5.logSh); boxInk(c, wx - 16, wy + wh + 18, ww + 32, 18, P5.logLit, 2.4);
    // xà ngang trên trần, treo vài bó thảo mộc phơi khô
    boxInk(c, -40, 46, W + 80, 46, P5.logSh, 3); inkLine(c, [[-40, 30], [W + 40, 28]], 2, P5.chink);
    [[520, 0], [760, 1], [1180, 2]].forEach(([hx, q]) => { const sw = Math.sin(now * 0.0011 + q) * 0.04; c.save(); c.translate(hx, 46); c.rotate(sw); inkLine(c, [[0, 0], [0, 34]], 1.6, '#c8b088'); for (let m = 0; m < 7; m++) inkLine(c, curve([[0, 34], [(m - 3) * 5, 60], [(m - 3) * 8, 92 + (m % 3) * 8]], false, 4), 3, m % 2 ? '#6a7a4a' : '#8a8a5a', m + q); boxInk(c, -7, 42, 14, 8, '#a8443c', 1.4); c.restore(); });
    // lò sưởi xây đá: miệng vòm, củi, lửa ba lớp
    } const fx = 1380, fy = FL5; if (moi) lo5(c, now); else {
    { const body = [[fx - 160, fy], [fx - 150, fy - 340], [fx + 150, fy - 340], [fx + 160, fy]]; paint(c, body, '#5c5668');
      within(c, body, () => { for (let r = 0; r < 9; r++) for (let q = 0; q < 6; q++) { const sx = fx - 170 + q * 62 + (r % 2) * 31, sy = fy - 18 - r * 38; blob(c, curve(oval(sx, sy, 28, 16, 10, 0.08, r * 7 + q), true, 3), ['#6a6478', '#5a5468', '#726c80'][(r + q) % 3], 1.6, '#3a3446', r + q, 3); } });
      edges(c, body, 3, INK, false); boxInk(c, fx - 180, fy - 330, 360, 24, '#6a4630', 2.6); }
    const mouth = curve([[fx - 92, fy], [fx - 92, fy - 120], [fx - 50, fy - 176], [fx, fy - 188], [fx + 50, fy - 176], [fx + 92, fy - 120], [fx + 92, fy]], false, 6);
    paint(c, mouth, '#140a08'); inkLine(c, mouth, 3, INK, 3, false);
    halo(c, fx, fy - 40, 110, '255,120,40', 0.5);
    blob(c, curve([[fx - 70, fy - 12], [fx + 40, fy - 40], [fx + 48, fy - 26], [fx - 64, fy + 2]], true, 4), '#5a3826', 2, INK, 1, 4);
    blob(c, curve([[fx + 70, fy - 12], [fx - 40, fy - 36], [fx - 46, fy - 22], [fx + 64, fy + 2]], true, 4), '#6a4630', 2, INK, 2, 4);
    paint(c, curve(oval(fx + 66, fy - 6, 7, 9, 8), true, 3), '#c88a5a');
    [['#d8401e', 1, 0], ['#ff8a2a', 0.72, 1], ['#ffd870', 0.42, 2]].forEach(([col, sc, L]) => {
      for (let j = -2; j <= 2; j++) { const ph = now * 0.007 + j * 1.7 + L, fh = (70 + 26 * Math.sin(ph) + 14 * Math.sin(ph * 2.3)) * sc * (1 - Math.abs(j) * 0.18), fw = 22 * sc + 6, bx = fx + j * 26 * (0.6 + sc * 0.4), by = fy - 24, sway = Math.sin(ph * 1.3) * 10;
        paint(c, curve([[bx - fw, by], [bx - fw * 0.8, by - fh * 0.35], [bx - fw * 0.2 + sway * 0.5, by - fh * 0.75], [bx + sway, by - fh], [bx + fw * 0.3 + sway * 0.5, by - fh * 0.7], [bx + fw * 0.85, by - fh * 0.3], [bx + fw, by]], true, 5), col); }
    });
    for (let q = 0; q < 4; q++) { const u = (now * 0.0006 + q * 0.27) % 1; c.globalAlpha = (1 - u) * 0.9; paint(c, curve(oval(fx - 30 + q * 20 + Math.sin(u * 9 + q) * 14, fy - 90 - u * 90, 2, 2, 6), true, 2), '#ffcf70'); } c.globalAlpha = 1;
    halo(c, fx, fy - 60, 300, '255,140,60', 0.32 + 0.06 * Math.sin(now * 0.011) * Math.sin(now * 0.0037));
    { const rug = curve(oval(T5.x - 60, FL5 + 32, 330, 34, 18), true, 4); paint(c, rug, '#7a3a34'); within(c, rug, () => { for (let q = -6; q <= 6; q++) { c.globalAlpha = 0.6; inkLine(c, [[T5.x - 60 + q * 50, FL5 - 10], [T5.x - 60 + q * 50 + 8, FL5 + 80]], 10, q % 2 ? '#c8a070' : '#5a6a8a', q, false); } c.globalAlpha = 1; }); inkLine(c, rug, 2.4, INK, 5, false); } }
    const { x: tx, y: ty, h: th } = T5;
    c.save(); c.translate(tx, ty - 50); if (moi) { c.rotate(0.004 * Math.sin(now / 1400)); lop9(c, 'e5thongk', 0, 0, th / 560); } else c.drawImage(BG5.firAm, -230 * (th / 560), -630 * (th / 560), 460 * (th / 560), 640 * (th / 560)); c.restore();
    if (moi) lop9(c, 'e5xo', tx, ty); else { const bk = [[tx - 62, ty - 62], [tx + 62, ty - 62], [tx + 50, ty + 46], [tx - 50, ty + 46]]; paint(c, bk, '#8a5a36'); within(c, bk, () => { for (let q = -3; q <= 3; q++) inkLine(c, [[tx + q * 18, ty - 64], [tx + q * 15, ty + 48]], 1.4, '#5a3a24', q, false); paint(c, [[tx + 20, ty - 70], [tx + 70, ty - 70], [tx + 60, ty + 50], [tx + 16, ty + 50]], 'rgba(40,20,10,.35)'); }); edges(c, bk, 2.6);
      [ty - 44, ty + 26].forEach((by, q) => { const ww = 60 - (by - ty + 62) * 0.11; inkLine(c, [[tx - ww, by], [tx + ww, by]], 6, '#3a3640', q); inkLine(c, [[tx - ww + 4, by - 2], [tx + ww - 4, by - 2]], 1.4, '#8a86a0', q); });
      paint(c, curve(oval(tx, ty - 62, 62, 9, 12), true, 3), '#4a3020'); }
    // đầu cành (đích gắn nến) và nến đã gắn
    const tip = (k) => tipXY(tx, ty - 50, th, k);
    TIPS.forEach((_, k) => { if (!k) return; const [px, py] = tip(k); if (N5.drag && !N5.placed[k]) { c.globalAlpha = 0.35 + 0.2 * Math.sin(now * 0.008 + k); paint(c, curve(oval(px, py - 4, 7, 5, 8), true, 2), '#fff0c8'); c.globalAlpha = 1; } });
    const candle = (px, py, lit, col = P5.glow) => { if (moi) { lop9(c, 'e5nen', px, py - 20); ngonNen20(c, px, py - 26, lit, now, col !== P5.glow); return; } boxInk(c, px - 4, py, 8, 22, '#efe4c8', 1.4); if (lit > 0) { halo(c, px, py - 30, 40 * lit, col, 0.6 * lit); paint(c, curve([[px, py - 40], [px + 5, py - 28], [px, py - 22], [px - 5, py - 28]], true, 4), `rgba(255,${col === P5.glow ? 214 : 170},${col === P5.glow ? 150 : 205},${lit})`); } };
    { const [px, py] = tip(0); candle(px, py - 2, 0.9 + 0.1 * Math.sin(now * 0.02), '255,170,205'); } // ngọn nến hồng cháy sẵn
    Object.keys(N5.placed).forEach((k) => { const [px, py] = tip(+k), v = N5.placed[k]; candle(px, py - 2, v.ok ? 0.85 + 0.15 * Math.sin(now * 0.015 + +k) : 0); if (!v.ok) { const u = (now - v.at) / 1000; if (u > 0.9) { N5.fall.push({ x: px, y: py, t0: now }); delete N5.placed[k]; N5.cand++; } } });
    N5.fall = N5.fall.filter((f) => { const u = (now - f.t0) / 1000; if (u > 0.8) return false; const fx2 = lerp(f.x, BOX5[0], ease(u / 0.8)), fy2 = lerp(f.y, BOX5[1] - 30, ease(u / 0.8)) - Math.sin(u / 0.8 * Math.PI) * 80; candle(fx2, fy2, 0); return true; });
    // hộp nến gỗ
    if (moi) lop9(c, 'e5ghe', BOX5[0], BOX5[1]); else { boxInk(c, BOX5[0] - 74, BOX5[1] + 70, 30, 62, P5.logSh, 2.4); boxInk(c, BOX5[0] + 44, BOX5[1] + 70, 30, 62, P5.logSh, 2.4); // ghế đẩu
    boxInk(c, BOX5[0] - 96, BOX5[1] + 10, 192, 20, P5.logLit, 2.6); }
    for (let k = 0; k < N5.cand - (N5.drag ? 1 : 0); k++) { const cx2 = BOX5[0] - 50 + k * 20, cy2 = BOX5[1] - 22 + (k % 2) * 3; c.save(); c.translate(cx2, cy2); c.rotate((k - 2.5) * 0.05); if (moi) { lop9(c, 'e5nend', 0, -42); c.restore(); continue; } boxInk(c, -5, 0, 10, 40, '#efe4c8', 1.4); inkLine(c, [[0, -40], [1, -47]], 1.6, '#2a2020'); c.restore(); }
    if (moi) lop9(c, 'e5hop', BOX5[0], BOX5[1]); else { const bx = BOX5[0], by = BOX5[1]; const fr = [[bx - 72, by - 10], [bx + 72, by - 10], [bx + 72, by - 44], [bx - 72, by - 44]]; paint(c, fr, '#7a5236'); inkLine(c, [[bx - 72, by - 27], [bx + 72, by - 27]], 1.4, '#4a2f20'); edges(c, fr, 2.4); } // hộp gỗ đựng nến
    if (N5.drag) candle(N5.drag[0], N5.drag[1] - 10, 0);
    // bé tím đứng cạnh cây (mảng tuyết trên đầu tan dần)
    drawEm(c, 640, FL5, K5, { look: 0.5, lit: 0.5, closed: N5.done && Math.sin(now * 0.002) > 0.6 });
    if (!moi) { const melt = 1 - smooth(0, 8, t); if (melt > 0) { c.globalAlpha = melt; blob(c, curve([[598, 536], [622, 510], [656, 508], [684, 528], [672, 540], [608, 542]], true, 5), P5.snowLit, 2.2, INK, 3, 5); c.globalAlpha = 1; } }
    // cây sáng trọn
    if (N5.done) { N5.glow = Math.min(1, N5.glow + dt * 0.4); halo(c, tx, ty - th * 0.5, 520 * N5.glow, '255,214,150', 0.35 * N5.glow); }
    const lights = [{ x: fx, y: fy - 80, r: 520, a: 0.9 }, { x: tx, y: ty - th * 0.85, r: 200 + 420 * N5.glow, a: 0.9 }, { x: wx + ww / 2, y: wy + wh / 2, r: 260, a: 0.6 }];
    Object.keys(N5.placed).forEach((k) => { if (N5.placed[k].ok) { const [px, py] = tip(+k); lights.push({ x: px, y: py - 20, r: 120, a: 0.8 }); } });
    darkness(c, 0.42 - N5.glow * 0.2, lights, '14,8,10');
    vignette(c, 0.6); grain(c, 0.4);
  },
  down(p) {
    if (inR(p, { x: WIN5.x, y: WIN5.y, w: WIN5.w, h: WIN5.h })) { N5.wipe = p; return; }
    if (N5.ready && !N5.done && N5.cand > 0 && dist(p, [BOX5[0], BOX5[1] - 40]) < 130) { N5.drag = p; hintsOff(); }
  },
  move(p, b) { if (!b) return; if (N5.wipe) N5.wipe = inR(p, { x: WIN5.x, y: WIN5.y, w: WIN5.w, h: WIN5.h }) ? p : null; if (N5.drag) N5.drag = p; },
  up() {
    N5.wipe = null;
    if (!N5.drag) return false;
    const p = N5.drag; N5.drag = null;
    const { x: tx, y: ty, h: th } = T5; let best = -1, bd = 60;
    TIPS.forEach((_, k) => { if (!k || N5.placed[k]) return; const [px, py] = tipXY(tx, ty - 50, th, k), d = dist(p, [px, py]); if (d < bd) { bd = d; best = k; } });
    if (best < 0) return true;
    const ok = SAO.includes(best); N5.cand--; N5.placed[best] = { ok, at: performance.now() };
    if (ok) {
      candleOn([76, 79, 83, 86, 88][Object.values(N5.placed).filter((v) => v.ok).length - 1] || 88);
      const n = Object.values(N5.placed).filter((v) => v.ok).length;
      if (n === 1) ke('M5-09');
      if (n === SAO.length - 1) this.finish();
    } else { const t = ac.currentTime; tone(t, 220, 200, 0.03, 0.3, 'triangle'); hints(['ngoài trời, chỗ này không có sao… lau ô kính nhìn lại xem'], 2); }
    return true;
  },
  finish() {
    N5.done = 1; hintsOff(); keQua('M5-09');
    (async () => { await waitMs(900); N5.mus = playMus('dreamsand-miracles', 0.6, 3); await keP('M5-10', { ngay: 1 }); await waitMs(5000); go('het5', 2200); })();
  },
};

// ---------- CẢNH: trang sách sau chương năm ----------
SC.het5 = {
  enter() { this.t0 = performance.now(); this.r = []; hushAll(A5, 4); (async () => { await waitMs(1600); ke('M5-11'); })(); LUU.set('m5', Date.now()); },
  draw(c, now, dt) {
    const t = (now - this.t0) / 1000;
    banSach20(c);
    c.save(); c.translate(SX, 0); c.scale(-1, 1); endPaper(c, 0, PY0 - 14, PW + 16, PY1 - PY0 + 28); c.restore();
    drawPage(c, -1); drawPage(c, 1);
    const ln = (s, at, y, size, a = 0.85, font = HAND) => text(c, s, SX - PW / 2, y, size, a * smooth(at, at + 1.2, t), 'center', '58,40,34', font);
    ln('Cây không bao giờ rụng lá', 0.4, PY0 + 110, 34, 0.9, SERIF);
    ln('Tương truyền, Martin Luther thấy sao trời', 1.6, PY0 + 190, 25);
    ln('lấp lánh qua cành thông giữa rừng đông,', 1.9, PY0 + 226, 25);
    ln('mang một cây về nhà, gắn nến lên cho', 2.2, PY0 + 262, 25);
    ln('vợ con cùng thấy bầu trời đêm ấy.', 2.5, PY0 + 298, 25);
    ln('Từ đó có cây thông Giáng sinh thắp đèn.', 3.8, PY0 + 366, 25);
    // trang phải: cây thông nến sáng, màu nước
    const k = smooth(1, 4.5, t), hx = SX + PW / 2, hy = PY1 - 120;
    if (!tranh20(c, 'het5', t, now)) {
    c.globalAlpha = k;
    if (!SC.het5.cay) { const [cv, cc] = layer(460, 640); firTree(cc, 230, 630, 560, { snow: 0 }); SC.het5.cay = cv; }
    const ch = 360, cs = ch / 560; c.globalAlpha = k * 0.82; c.drawImage(SC.het5.cay, hx - 230 * cs, hy - 630 * cs, 460 * cs, 640 * cs); // màu nước trên giấy
    blob(c, [[hx - 34, hy + 22], [hx + 34, hy + 22], [hx + 28, hy - 6], [hx - 28, hy - 6]], '#a07050', 2, PAPER_INK, 9, 1); c.globalAlpha = k;
    SAO.forEach((kk, j) => { const [px, py] = tipXY(hx, hy, ch, kk); const lt = smooth(4.5 + j * 0.5, 5.2 + j * 0.5, t); halo(c, px, py - 12, 30, kk === 0 ? '255,170,205' : '255,214,150', 0.7 * lt); boxInk(c, px - 3, py + 2, 6, 14, '#f4ead2', 1.2); c.globalAlpha = k * lt; paint(c, curve(oval(px, py - 18, 3.4, 6.5, 8), true, 2), kk === 0 ? '#ff9ac0' : '#ffd890'); c.globalAlpha = k; });
    c.globalAlpha = 1;
    }
    darkness(c, 0.45, [{ x: 160, y: 520, r: 620, a: 0.85 }, { x: SX, y: 430, r: 820, a: 0.9 }], '6,4,12');
    if (t > 16) {
      const a = smooth(16, 17.2, t), yb = Math.min(H, keView().bot) - 30;
      c.fillStyle = `rgba(6,4,12,${0.6 * a})`; c.fillRect(-400, yb - 60, W + 800, 400);
      c.save(); c.globalAlpha = a; text(c, 'lật trang', 690, yb - 6, 28, 0.85, 'center', '255,214,170'); text(c, 'về nhà', 910, yb - 6, 26, 0.6); c.restore();
      this.r = [{ x: 600, y: yb - 50, w: 180, h: 80, f: () => (SC.trang6 ? go('trang6', 1800) : say('Trang sau chưa viết xong…', 2400)) }, { x: 830, y: yb - 50, w: 160, h: 80, f: () => location.assign('../../home/') }];
    }
    if (t > 40 && N5.mus) { stopMus(N5.mus, 6); N5.mus = null; }
    vignette(c, 0.6); grain(c, 0.4);
  },
  tap(p) { const r = (this.r || []).find((x) => inR(p, x)); if (r) r.f(); },
};
