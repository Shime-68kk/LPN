// chuyen.js — câu 2, 3: chuyền đồ qua ô nhỏ (sang tay em thì đồ già đi một năm), cái hộp chỉ mở khi trời sáng; câu 4: khoá năm, tờ lịch, mở cửa.
(() => {
'use strict';
const { NET, W, H, R, mk, rr, lg, rg, net, oc } = BUT, C = CUA, ben = G.ben, anh = ben === 'anh', dung = G.dau, CX = 344, CY = 58, em = (u) => u * u * (3 - 2 * u), kep = (x) => Math.max(0, Math.min(1, x));
const TEN = ['hop', 'trung', 'tao', 'o', 'nen', 'bong'], CHO = { hop: [92, 229], o: [172, 229], bong: [246, 229], trung: [92, 339], tao: [170, 339], nen: [246, 339] }; // chỗ trên hai kệ
const CHOEM = { hop: [246, 339], tao: [70, 229], o: [128, 229], nen: [190, 229], bong: [252, 229] }, OX = CX + 156, OY = CY + 240, HOP = [112, 339];
const o = () => G.lay('o', ''), td = (k) => G.lay('d_' + k, 0); // 0 ở kệ anh, 1 trong ô, 2 sang tay em
let dongT = -9, vao = null, bui = []; const hatRoi = [];
const buiBay = (x, y, n = 16, m = '214,196,160') => { for (let i = 0; i < n; i++) bui.push({ x: x + (Math.random() - .5) * 40, y: y - Math.random() * 26, vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 40, r: 5 + Math.random() * 11, t: 0, d: .9 + Math.random() * .8, m }); };
G.lop.push((t, dt) => { for (const b of bui) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= .96; b.vy *= .95; } bui = bui.filter((b) => b.t < b.d); });
const veBui = (g) => { for (const b of bui) { const k = 1 - b.t / b.d; g.fillStyle = rg(g, b.x, b.y, b.r * (1.6 - k * .6), `rgba(${b.m},${.42 * k})`, `rgba(${b.m},0)`); g.fillRect(b.x - b.r * 2, b.y - b.r * 2, b.r * 4, b.r * 4); } };
// nắp ô nhỏ sập xuống rồi mở lên mỗi lần có đồ đi qua
dung.nap = (mo) => { const a = G.t - dongT; return a < 1.3 ? mo * (a < .22 ? 1 - em(a / .22) : a < .85 ? 0 : em(kep((a - .85) / .4))) : mo; };
G.khi('o', (v, minh) => { dongT = G.t; TIENG.mon('nap', 1, () => TIENG.truot(.6, 1.5)); setTimeout(() => TIENG.mo(), 200); setTimeout(() => TIENG.mon('nap', 0.9, () => TIENG.truot(.6, 1.7)), 850); if (!v) return; const tuAnh = v !== 'chiaB'; if (tuAnh !== anh) setTimeout(() => toi(v), 1250); });
dung.trongO = (g) => { const v = o(), a = G.t - dongT; if (!v || (a < .25 && true)) { if (!v) return; } const tuAnh = v !== 'chiaB', cu = tuAnh !== anh; // máy gửi chỉ thấy đồ của mình tới lúc nắp sập
  if (!cu && a > .3) return; g.save(); g.scale(.86, .86); if (v === 'chiaB') (cu ? DO.chia.moi : DO.chia.cu)(g); else if (cu) { if (v !== 'trung' && a > .85) DO[v].cu(g, { t: G.t }); } else DO[v].moi(g, { t: G.t }); g.restore(); };
// ---------- bên em: nhận đồ ----------
const LOI = { hop: 'Cái hộp thiếc gỉ nâu, thủng một góc, hạt ngô khô rơi lả tả.', tao: 'Một quả táo nhăn nheo bé tí, có con sâu tím đang ở trong.', o: 'Một cái ô chỉ còn trơ mấy cái nan.', nen: 'Một vũng nến chảy bẹt.', bong: 'Một quả bóng bay xẹp lép.' };
let bay = null, gaT = -9; function toi(v) { if (v === 'trung') { gaT = G.t; G.dat('ga', 1); G.dat('d_trung', 2); TIENG.canh && TIENG.canh(); buiBay(OX, OY - 20, 14, '246,232,200'); long(OX, OY - 30); G.ke('Một con gà trống nhảy xổ ra!'); setTimeout(() => G.dat('o', ''), 1500); return; }
  if (v === 'chiaB') return; buiBay(OX, OY - 10); if (!G.dangGan) G.ke(LOI[v]); }
const long_ = []; const long = (x, y) => { for (let i = 0; i < 12; i++) long_.push({ x, y, vx: (Math.random() - .35) * 210, vy: -120 - Math.random() * 130, a: Math.random() * 6, va: (Math.random() - .5) * 5, t: 0, m: ['#f2b64c', '#d06a2c', '#2c6b5e', '#8f3320'][i % 4] }); };
G.lop.push((t, dt) => { for (const l of long_) { l.t += dt; l.x += l.vx * dt; l.y += l.vy * dt; l.vx *= .965; l.vy = Math.min(46, l.vy + 230 * dt); l.a += l.va * dt; } while (long_.length && long_[0].t > 4) long_.shift(); });
const veLong = (g) => long_.forEach((l) => { g.save(); g.globalAlpha = kep(4 - l.t); g.translate(l.x + Math.sin(l.t * 4 + l.a) * 7, l.y); g.rotate(l.a); g.fillStyle = l.m; g.beginPath(); g.ellipse(0, 0, 10, 3.6, 0, 0, 7); g.fill(); net(g, 1.2); g.beginPath(); g.moveTo(-10, 0); g.lineTo(12, 0); net(g, .9); g.restore(); });
// ---------- con gà: nhảy ra ghế, đói thì mổ, no thì gáy ----------
let anT = -9, gayT = -9; const GX = 836, GY = 362; G.khi('an', (v) => { if (v) { anT = G.t; if (!anh) for (let i = 0; i < 16; i++) hatRoi.push({ x: 246 + i * 2, y: 300, tx: GX + 26 + (i % 8) * 6, ty: GY + (i > 7 ? 4 : 0), t: -i * .05 }); setTimeout(() => { gayT = G.t; if (!anh) { TIENG.gay(); } else TIENG.gay(.28); }, 3300); if (!anh) setTimeout(() => { if (!G.lay('sang')) G.dat('sang', 1); }, 5200); } });
let sangT = -9; G.khi('sang', (v) => { if (v) { sangT = G.t; TIENG.mo(); setTimeout(() => TIENG.tach(), 260); setTimeout(() => G.toi(5), 1700); } });
function veGa(g, t) { const a = t - gaT; let x = GX, y = GY, chan = 0; if (a < .9) { const u = kep(a / .9); x = OX + (GX - OX) * u; y = OY + (GY - OY) * u - Math.sin(u * Math.PI) * 120; chan = 1; } const b = t - anT, c = t - gayT; const mo = b > .7 && b < 3.1 ? Math.abs(Math.sin((b - .7) * 6.5)) * .9 : b > 60 && !G.lay('an') && a > 1.6 ? Math.max(0, Math.sin(t * 1.9)) ** 8 * .9 : 0, gay = c > 0 && c < 2.2 ? Math.sin(kep(c / 2.2) * Math.PI) ** .4 : 0; g.save(); g.translate(x, y); g.scale(.98, .98); DO.ga(g, t, { gay, mo, chan }); g.restore(); if (c > 0 && c < 2.2) { g.strokeStyle = 'rgba(255,240,200,.75)'; g.lineWidth = 2.6; for (let i = 0; i < 3; i++) { const k = ((c * 1.6 + i / 3) % 1); g.globalAlpha = 1 - k; g.beginPath(); g.arc(x + 44, y - 108, 14 + k * 46, -.8, .35); g.stroke(); } g.globalAlpha = 1; } }
// ---------- kéo đồ trên máy anh; em kéo chìa ----------
let tay = null; const gan = (x, y, a, b, w = 34, h = 74) => Math.abs(x - a) < w && y < b + 14 && y > b - h - 6, trongOc = (x, y) => x > CX + 66 && x < CX + 246 && y > CY + 136 && y < CY + 268;
G.dauCham = [(k, x, y, id) => { if (G.buoc < 4 || G.phu) return false;
  if (tay && tay.id === id) { if (k === 'di') { tay.x = x; tay.y = y; tay.xa = Math.max(tay.xa, Math.hypot(x - tay.x0, y - tay.y0)); return true; } if (k === 'len') { const m = tay; tay = null; if (trongOc(m.x, m.y - 20) || trongOc(m.x, m.y) || m.xa < 9) return bo(m), true; tra = { k: m.k, x: m.x, y: m.y, t: G.t }; TIENG.mon(m.k, 0.9, () => TIENG.go(.5)); return true; } return true; }
  if (k !== 'xuong') return false;
  if (anh) { for (const n of TEN) if (!td(n) && gan(x, y, ...CHO[n], 38)) { if (G.buoc > 4) return true; tay = { k: n, id, x, y, x0: x, y0: y, xa: 0 }; TIENG.mon(n, 0.7, () => TIENG.go(.35, 1.4)); return true; }
    }
  else { const v = o(); if (v && v !== 'chiaB' && v !== 'trung' && trongOc(x, y)) { G.dat('d_' + v, 2); G.dat('o', ''); bay = { k: v, t: G.t }; TIENG.mon(v, 0.9, () => TIENG.go(.6)); return true; }
    if (td('hop') === 2 && gan(x, y, ...CHOEM.hop, 40)) { TIENG.mon('hop', 0.9, () => TIENG.vai()); hatNgo(); return true; } if (G.lay('ga') && gan(x, y, GX, GY, 56, 110)) { TIENG.canh(.5); if (!G.lay('an')) G.ke(td('hop') === 2 ? 'Nó mổ mổ xuống ghế, chắc là đói. Trong hộp có hạt ngô kìa.' : 'Nó mổ mổ xuống ghế, chắc là đói lắm.'); return true; }
    for (const n of ['tao', 'o', 'nen', 'bong']) if (td(n) === 2 && gan(x, y, ...CHOEM[n], 32)) { TIENG.mon(n, 0.8, () => TIENG.go(.5)); G.ke(LOI[n]); return true; }
    if (gan(x, y, ...HOP, 60, 78)) { if (!G.lay('sang')) { TIENG.go(.8, .8); G.gan(G.dau.hopGan); G.ke('Trên hộp khắc: chỉ mở khi trời sáng. Mà giờ mới nửa đêm.'); return true; }
      return true; }
    }
  return false; }]; let tra = null;
function hatNgo() { if (!G.lay('ga')) return G.ke('Hạt ngô khô. Ở đây chưa có ai ăn thứ này.'); if (!G.lay('an')) G.dat('an', 1); }
function bo(m) { if (o()) { tra = { k: m.k, x: m.x, y: m.y, t: G.t }; TIENG.va(); return G.ke('Trong ô còn đồ. Bảo em lấy ra đã.'); } TIENG.that(m.k, .8); G.dat('d_' + m.k, 1); G.dat('o', m.k); G.dat('chuyen', G.lay('chuyen', 0) + 1); if (G.lay('chuyen') === 1) setTimeout(() => G.ke('Đồ sang bên em rồi. Hỏi em xem em nhận được cái gì.'), 1300); }
// ---------- vẽ thêm lên đầu toa ----------
const hien = (g, k, x, y, cu) => { g.save(); g.translate(x, y); DO[k][cu ? 'cu' : 'moi'](g, { t: G.t, het: k === 'hop' && G.lay('an') }); g.restore(); };
G.dauTruoc = [(g, t) => { if (G.buoc >= 10 && !anh) return; if (anh) { TEN.forEach((n) => { if (td(n) || (tay && tay.k === n)) return; let [x, y] = CHO[n]; if (tra && tra.k === n) { const u = kep((t - tra.t) / .3); if (u >= 1) tra = null; else { x += (tra.x - x) * (1 - em(u)); y += (tra.y + 24 - y) * (1 - em(u)); } } hien(g, n, x, y); }); }
    else { g.save(); g.translate(...HOP); DO.hopSang(g, t, { mo: em(kep((t - sangT - .1) / .7)) * (G.lay('sang') ? 1 : 0), trong: (g) => { g.save(); g.translate(-12, -58); g.scale(.8, .8); if (!G.lay('c1')) DO.chia.cu(g); g.translate(34, -3); if (G.lay('c1', 0) < 2) DO.chia.cu(g); g.restore(); } }); g.restore(); ['tao', 'o', 'nen', 'bong', 'hop'].forEach((n) => { if (td(n) !== 2) return; let [x, y] = CHOEM[n]; if (bay && bay.k === n) { const u = kep((t - bay.t) / .5); if (u >= 1) bay = null; else { const e = em(u); x = OX + (x - OX) * e; y = OY + (y - OY) * e - Math.sin(e * Math.PI) * 40; } } hien(g, n, x, y, 1); }); if (G.lay('ga')) veGa(g, t); hatRoi.forEach((h) => { h.t += G.dt; const u = kep(h.t / .6); if (u <= 0 || G.t - anT > 1.2 + (h.tx % 13) * .15) return; DO.hat(g, h.x + (h.tx - h.x) * u, h.y + (h.ty - h.y) * u - Math.sin(u * Math.PI) * 90, 3); }); } }];
G.dauTren = [(g, t) => { veLong(g); veBui(g); if (tay) { const u = trongOc(tay.x, tay.y - 20) ? .86 : 1.12; g.save(); g.translate(tay.x, tay.y + 24); g.scale(u, u); DO[tay.k].moi(g, { t }); g.restore(); if (!trongOc(tay.x, tay.y - 20)) { g.save(); g.globalAlpha = .35 + .3 * Math.sin(t * 5); g.strokeStyle = '#ffe9ae'; g.lineWidth = 4; rr(g, CX + 78, CY + 156, 156, 96, 6); g.stroke(); g.restore(); } } }];
Object.assign(G.dung = {}, { buiBay, long, trongOc, gan });
// ---------- tiếng gà, tiếng vỗ cánh ----------
TIENG.canh = (v = 1) => TIENG.that('canh', v * .9) || [0, .07, .15, .24, .35].forEach((t, i) => TIENG.phat(TIENG.B.ha, .20 * v, { loai: 'bandpass', loc: 700 - i * 60, q: .7, toc: 3.4, tre: t }));
TIENG.gay = (v = 1) => { const c = TIENG.c; if (!c) return; if (TIENG.that('ga', v, { loc: v < .5 ? 900 : 0 })) return; if (TIENG.B.ga) return void TIENG.phat(TIENG.B.ga, .85 * v, { loc: v < .5 ? 900 : 16000 }); };
fetch('am/ga.mp3').then((r) => (r.ok ? r.arrayBuffer() : null)).then((d) => d && TIENG.sauKhiBat(() => TIENG.c.decodeAudioData(d, (b) => { TIENG.B.ga = b; }, () => {}))).catch(() => {});
// ---------- việc bây giờ ----------
G.cau[4] = { viec: () => { if (anh) return o() ? 'Đồ đang ở trong ô. Hỏi em nhận được gì.' : G.lay('chuyen') ? 'Hỏi em xem hộp mở chưa. Còn món gì giúp được thì kéo vào ô nhỏ.' : 'Em cần mở một cái hộp. Kéo đồ trên kệ bỏ vào ô nhỏ để chuyền sang cho em.'; if (o() && o() !== 'trung') return 'Anh vừa chuyền gì sang. Chạm vào ô nhỏ để lấy.'; return G.lay('ga') ? 'Con gà này chưa chịu gáy. Tìm cách cho nó gáy.' : 'Đọc cho anh nghe chữ trên cái hộp gỗ, rồi nhờ anh chuyền đồ sang.'; },
  g1: 50, g2: 110, g3: 180, gb: 260, bo: () => { ['hop', 'trung'].forEach((k) => G.dat('d_' + k, 2)); G.dat('o', ''); G.dat('ga', 1); G.dat('an', 1); G.dat('sang', 1); },
  goi: { anh: ['Hỏi em chữ khắc trên cái hộp. Nghĩ xem cái gì báo cho người ta biết là trời sáng.', 'Đồ sang bên em đều đổi khác. Một món trên kệ của anh sẽ lớn lên thành con vật.', 'Chuyền quả trứng. Rồi chuyền luôn hộp ngô, vì con vật ấy đang đói.'], em: ['Trời sáng thì cái gì kêu đầu tiên? Kể cho anh nghe.', 'Đồ của anh sang tới đây đều cũ đi. Thử nhờ anh chuyền thứ gì lớn lên được.', 'Nhờ anh chuyền quả trứng và hộp ngô. Rồi chạm vào hộp ngô cho gà ăn.'] } };
G.khi('buoc', (b) => { if (b === 4) G.ke(anh ? ['Ô nhỏ mở rồi, vừa đủ để chuyền đồ cho nhau.', 'Trên kệ của anh có mấy món. Hỏi em đang cần gì.'] : ['Ô nhỏ mở rồi, vừa đủ để chuyền đồ cho nhau.', 'Trên kệ của em có một cái hộp gỗ, khắc chữ gì đó.']); });
})();
