'use strict';
// GIỌNG NHÂN VẬT (trang thứ chín): ông già Noel, Kẻ Khép Trang, giọt mực. Nạp sau cùng, sau am/noi/noi.js (bảng NOI9: chữ trên màn -> [mã tệp, số giây]).
// Luật: mỗi lúc chỉ một người nói. Bóng thoại ở lại tới khi nói xong; lời kể đợi nhân vật nói xong mới vào; nhân vật lên tiếng thì lời kể dừng ở chỗ lặng gần nhất.
// Không có tiếng (chưa tải xong, máy tắt tiếng, chạy nhanh khi thử) thì mọi thứ chạy theo độ dài chữ như cũ.
const GN = { buf: {}, dang: null, truoc: {} };
const gnCo = (s) => (window.NOI9 || {})[s];
function gnNap(ma) { if (!ac || GN.buf[ma]) return; GN.buf[ma] = 'dang'; fetch(`am/noi/${ma}.mp3?v=1`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => new Promise((ok, hong) => ac.decodeAudioData(b, ok, hong))).then((x) => { GN.buf[ma] = x; }).catch(() => { delete GN.buf[ma]; }); }
function gnCanh(canh) { const L = (window.NOI9_CANH || {})[canh] || []; for (const m in GN.buf) if (!L.includes(m) && typeof GN.buf[m] === 'object') delete GN.buf[m]; L.forEach(gnNap); }
function gnTat(ra = 0.12) { const d = GN.dang; if (!d) return; GN.dang = null; const t = ac.currentTime; d.g.gain.cancelScheduledValues(t); d.g.gain.setValueAtTime(d.g.gain.value, t); d.g.gain.linearRampToValueAtTime(0, t + ra); try { d.s.stop(t + ra + 0.05); } catch (e) { /* đã dừng */ } gnNhac(1, 0.9); }
const gnNhac = (k, s) => { if (!KE.dang) nhuong(k, s); };
// trả về số giây phải chờ tới khi nói xong (0: câu này không có tiếng)
function gnPhat(s, x = 800) {
  const q = gnCo(s), b = q && GN.buf[q[0]]; if (!b || b === 'dang' || FAST || !ac || ac.state !== 'running') { gnTat(); return 0; }
  gnTat(0.08); let tre = 0.04; const k = KE.dang; if (k && !k.cho && k.src) { keThoi(k); tre = clamp((k.cat !== undefined ? k.cat : k.dur) - k.tt + 0.25, 0.04, 2.5); }
  const n = ac.createBufferSource(), g = ac.createGain(), p = nghieng(lechX(x) * 0.45), w = ac.createGain(), t = ac.currentTime + tre; n.buffer = b; g.gain.value = 1.12; w.gain.value = { lau9: 0.3, tiec9: 0.26, kho9: 0.16, trang9: 0.16, giai9: 0.12, khep9: 0.14 }[V.cur] || 0.05;
  n.connect(g).connect(p); p.connect(master); if (typeof verb !== 'undefined' && verb) { p.connect(w); w.connect(verb); } n.start(t);
  const d = GN.dang = { s: n, g, b, t, x: b.getChannelData(0), het: performance.now() + (tre + b.duration) * 1000 }; n.onended = () => { if (GN.dang === d) { GN.dang = null; gnNhac(1, 1.1); } };
  gnNhac(V.cur === 'dua9' ? 0.62 : V.cur === 'tiec9' ? 0.4 : 0.52, 0.2); KE.nghi = Math.max(KE.nghi, d.het + 260); return tre + b.duration;
}
const gnKe = (s) => { if (gnPhat(s) && GN.dang) GN.dang.ke = 1; }; // tiếng không đi kèm bóng thoại
const gnConLai = () => (GN.dang ? Math.max(0, GN.dang.het - performance.now()) : 0);
// độ mở miệng theo tiếng thật: 0…1; null là không có tiếng
function gnMieng() { const d = GN.dang; if (!d) return null; const i = Math.round((ac.currentTime - d.t) * d.b.sampleRate); if (i < 0) return 0; let e = 0; const m = Math.round(d.b.sampleRate * 0.03); for (let k = 0; k < m; k += 6) { const v = d.x[i + k] || 0; e += v * v; } return clamp(Math.sqrt(e * 6 / m) * 5.2, 0, 1); }
// ---------- bóng thoại ----------
// lúc rượt đuổi: ông hét đủ câu, trên màn chỉ hiện vài chữ cho kịp nhìn
const RUT9 = { 'Mép trời phía sau đang tối dần… Nó đuổi theo đấy. Đừng ngoái lại!': 'Nó đuổi theo đấy. Đừng ngoái lại!', 'Ơ kìa! Sách kẹt nhịp rồi! Lắc cho nó tỉnh đi hai đứa!': 'Sách kẹt nhịp rồi! Lắc đi!', 'Quạ giấy! Cứ chạm chuông đúng nhịp, sóng chuông sẽ quét bay tụi nó!': 'Quạ giấy! Chạm chuông!', 'Rễ mực phía trước! Chạm một cái để ném cam!': 'Rễ mực! Chạm để ném cam!', 'Tường sương tắt đèn! Chạm để lửa Yule bọc lấy cả đội!': 'Tường sương! Chạm cho lửa bùng!', 'Nó định khép sách lại! Chạm liên tục cho lửa Yule chống hai trang ra!': 'Nó khép sách! Chạm liên tục!', 'Mưa chữ đen! Chạm để ném cam phá tụi nó! Ba đợt đấy!': 'Mưa chữ đen! Chạm để ném cam!', 'Nó nuốt mất tiếng nhạc rồi! Chạm ba vòng HÔ cho cả đội cùng hát!': 'Mất tiếng nhạc rồi! Chạm ba vòng HÔ!', 'Khoan… khoan đã! Hơi nhanh quá rồi! Ôm chặt cái mũ nhé hai đứa ơiii!': 'Khoan đã! Ôm chặt cái mũ nhé!' };
const DUA9 = new Set(['Úi chà, xóc quá! Suýt rơi mất chùm râu!', 'Không sao, lắc tiếp nào!', 'Lạc đà đừng ngửi nơ nữa, nhìn đường!']); // câu đùa: ông đang nói dở việc gấp thì thôi
{ const cu = noi; noi = function (s, ai, ms, xy) {
  if (DUA9.has(s) && GN.dang && J.noi) return;
  cu(s, ai, ms, xy); const n = J.noi, q = dauAi(ai) || xy; if (!gnCo(s)) { gnTat(); return; } const g = gnPhat(s, q ? q[0] : 800); if (!g) return;
  n.co = 1; if (V.cur === 'dua9' && RUT9[s]) { n.s = s = RUT9[s]; n.rows = null; } n.ms = Math.max(n.ms, g * 1000 + 420); n.toc = clamp(g * 1000 * 0.72 / s.length, 24, 70); n.het = J.noiT + Math.min(n.ms - 300, 160 + s.length * (n.toc + 3)); }; }
{ const cu = keSang; keSang = function (canh) { gnTat(0.35); gnCanh(canh); cu(canh); }; }
{ const cu = chamThoai; chamThoai = function () { const r = cu(); if (J.bo) gnTat(0.14); return r; }; }
// chữ của Kẻ Khép Trang và giọt mực hiện thẳng trên giấy: chữ vừa hiện thì tiếng vào
OVER.push(() => {
  const n = J.noi, d = GN.dang; if (d && d.noi && d.noi !== n) gnTat(0.16); else if (d && n && n.co && !d.noi && !d.ke) d.noi = n;
  for (const [k, q, chu] of [['khep', V.cur === 'khep9' && K12.loi, () => K12.loi.L.map((r) => r.t).join(' ')], ['trang', V.cur === 'trang9' && K15.keLoi, () => K15.keLoi.s], ['giot', V.cur === 'giai9' && K17.loi, () => K17.loi.s]]) {
    if (!q || q === GN.truoc[k]) continue; GN.truoc[k] = q; const s = chu(); if (!gnCo(s)) continue; const g = gnPhat(s); if (!g || !GN.dang) continue; GN.dang.ke = 1; if (q.ms) q.ms = Math.max(q.ms, g * 1000 + 700); }
});
