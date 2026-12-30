// may.js — khung chung của hai máy: màn hình, chạm, trạng thái dùng chung, lời kể, việc bây giờ, gợi ý.
(() => {
'use strict';
const q = new URLSearchParams(location.search), ben = q.get('ben') === 'em' ? 'em' : 'anh', kia = ben === 'anh' ? 'em' : 'anh', $ = (i) => document.getElementById(i);
const phong = (q.get('phong') || 'tau').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24) || 'tau', duong = (q.get('duong') || (window.VE32_KHO ? 'rtc,fb' : 'ws,rtc')).split(',');
const G = window.G = { ben, kia, phong, mot: q.get('mot') === '1', canh: {}, cau: {}, t: 0, co: false };
const N = HO.noi({ phong: 've32-' + phong, ben, duong, fb: window.VE32_KHO || '', may: window.VE32_MAY || '' }); G.N = N;

// ---------- trạng thái chung: mỗi ô có số đếm riêng, ô nào mới hơn thì thắng; mất mạng rồi có lại thì gửi hết cho nhau ----------
const KHO = 've32:' + phong + ':' + ben; let st = {}, L = 1; const nghe = {};
try { const j = JSON.parse(localStorage.getItem(KHO)); if (j && j.L) { L = j.L; st = j.s || {}; } } catch (e) {}
const luu = () => { try { localStorage.setItem(KHO, JSON.stringify({ L, s: st })); } catch (e) {} };
const doi = (k, v, minh) => { (nghe[k] || []).forEach((f) => f(v, minh)); (nghe['*'] || []).forEach((f) => f(k, v, minh)); };
G.lay = (k, d) => (k in st ? st[k][0] : d); G.khi = (k, f) => { (nghe[k] = nghe[k] || []).push(f); };
G.dat = (k, v) => { const n = (st[k] ? st[k][1] : 0) + 1; st[k] = [v, n]; luu(); N.gui({ k: 'k', L, d: { [k]: [v, n] } }); doi(k, v, true); };
G.toi = (n) => { if (n > G.lay('buoc', 0)) G.dat('buoc', n); }; Object.defineProperty(G, 'buoc', { get: () => G.lay('buoc', 0) }); Object.defineProperty(G, 'luot', { get: () => L });
const het = () => N.gui({ k: 'k', L, d: st });
N.khi('k', (e) => { if (e.L > L) { L = e.L; st = {}; luu(); moiVan(); } else if (e.L < L) return het();
  for (const k in e.d) { const [v, n] = e.d[k], c = st[k]; if (k === 'buoc') { if (!c || v > c[0]) { st[k] = [v, n]; doi(k, v, false); } continue; } if (!c || n > c[1] || (n === c[1] && ben === 'anh' && JSON.stringify(v) !== JSON.stringify(c[0]))) { st[k] = [v, n]; doi(k, v, false); } } luu(); });
N.khi('co', (c) => { G.co = c; if (c) het(); noi(); }); N.khi('chao', () => het()); setInterval(() => N.co && het(), 9000);
const moiVan = () => { (nghe.van || []).forEach((f) => f()); }; G.lamLai = () => { L++; st = {}; luu(); het(); moiVan(); };
G.RN = (s) => { s = (s * 2654435761 + L * 7919) >>> 0 || 7; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
let mat = 0; const noi = () => { clearTimeout(mat); if (N.co) $('mat').classList.remove('co'); else mat = setTimeout(() => { if (!N.co && G.buoc > 0 && !(G.buoc >= 19 && G.lay('vegia'))) $('mat').classList.add('co'); }, 2500); };

// ---------- màn hình: khung 1000 đơn vị ngang, tràn trên dưới; máy cầm dọc thì tự xoay ngang ----------
const san = $('san'), cv = $('cv'), g = cv.getContext('2d'); let s = 1, ox = 0, oy = 0, d = 1, doc = false; G.g = g;
function co() { const w = innerWidth, h = innerHeight; doc = h > w; const vw = doc ? h : w, vh = doc ? w : h; san.style.width = vw + 'px'; san.style.height = vh + 'px'; san.style.transform = doc ? `translate(${w}px,0) rotate(90deg)` : ''; san.classList.toggle('doc', doc);
  d = Math.min(2, devicePixelRatio || 1); s = Math.max(vw / 1000, vh / 540); ox = vw / 2 - 500 * s; oy = Math.min(-(-40) * s, Math.max(vh - 500 * s, vh / 2 - 224 * s)); cv.width = Math.round(vw * d); cv.height = Math.round(vh * d); G.S = Math.min(2.3, s * d); G.vw = vw; G.vh = vh; G.tren = -oy / s; G.duoi = (vh - oy) / s; G.trai = -ox / s; G.phai = (vw - ox) / s; san.style.fontSize = Math.max(15, Math.min(24, vw / 50)) + 'px';
  for (const k in G.canh) G.canh[k].co && (G.canh[k].cu = 1); if (G.nhin) nap(G.nhin); } co();
const nap = (k) => { const c = G.canh[k]; if (c && c.co && c.cu !== 0) { c.co(G.S); c.cu = 0; } }; G.nap = nap;
G.tam = (e) => { let x = e.clientX, y = e.clientY; if (doc) { const a = y; y = innerWidth - x; x = a; } return [(x - ox) / s, (y - oy) / s]; };
let hc = 0; addEventListener('resize', () => { clearTimeout(hc); hc = setTimeout(co, 90); }); addEventListener('orientationchange', () => setTimeout(co, 260));

// ---------- các góc nhìn trong toa ----------
let cu = null, tuT = -9, chieu = 1; G.nhin = null; G.sang = (k, ch = 1) => { if (G.nhin === k) return; nap(k); cu = G.nhin; G.nhin = k; chieu = ch; tuT = G.t; if (cu) TIENG.buoc(); veNut(); };
let gan = null, ganT = 0, ganDong = 0; G.gan = (o) => { if (gan === o) return; if (o.co) o.co(G.S); gan = o; ganT = G.t; ganDong = 0; o.mo && o.mo(); veNut(); }; G.xa = () => { if (gan && !ganDong) { ganDong = G.t; gan.dong && gan.dong(); veNut(); } }; Object.defineProperty(G, 'dangGan', { get: () => (gan && !ganDong ? gan : null) });
G.nut = () => []; const veNut = G.veNut = () => { const ds = G.dangGan ? [{ o: 'lui', t: 'lùi ra', f: G.xa }] : G.nut(); ['trai', 'phai', 'lui'].forEach((o) => { const n = ds.find((x) => x.o === o), e = $(o); e.classList.toggle('co', !!n); if (n) { e.textContent = n.t; e.onpointerdown = (ev) => { ev.stopPropagation(); TIENG.day(); n.f(); }; } }); };

// ---------- chạm ----------
const ngon = {}; addEventListener('touchstart', (e) => { if (!e.target.closest || !e.target.closest('a')) e.preventDefault(); }, { passive: false }); addEventListener('gesturestart', (e) => e.preventDefault()); addEventListener('contextmenu', (e) => e.preventDefault());
const ai = () => (G.phu || G.dangGan || (gan ? null : G.t - tuT < .3 && cu ? null : G.canh[G.nhin]));
let sangMay = null; const giuSang = async () => { try { if (navigator.wakeLock && !document.hidden && (!sangMay || sangMay.released)) sangMay = await navigator.wakeLock.request('screen'); } catch (e) {} }; // giữ màn hình không tự tắt trong lúc hai người nói chuyện
cv.addEventListener('pointerdown', (e) => { TIENG.day(); giuSang(); const [x, y] = G.tam(e), o = ai(); G.luc = G.t; chamChu(y); if (!o) return; ngon[e.pointerId] = o; try { cv.setPointerCapture(e.pointerId); } catch (x) {} o.cham && o.cham('xuong', x, y, e.pointerId); });
cv.addEventListener('pointermove', (e) => { const o = ngon[e.pointerId]; if (!o) return; const ds = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; (ds.length ? ds : [e]).forEach((m) => { const [x, y] = G.tam(m); o.cham && o.cham('di', x, y, e.pointerId); }); });
['pointerup', 'pointercancel'].forEach((k) => cv.addEventListener(k, (e) => { const o = ngon[e.pointerId]; if (!o) return; delete ngon[e.pointerId]; const [x, y] = G.tam(e); o.cham && o.cham('len', x, y, e.pointerId); }));

// ---------- lời: mỗi lúc một dòng; chạm vào dòng chữ để qua nhanh ----------
let ds = [], dong = null, dongT = 0; const el = $('loi'), viec = $('viec');
const qua = () => { clearTimeout(dongT); if (G.an && G.mot) { dongT = setTimeout(qua, 250); return; } dong = ds.shift() || null; if (!dong) { el.classList.remove('co'); viec.classList.add('co'); return; } viec.classList.remove('co'); el.classList.remove('co'); const c = dong; setTimeout(() => { if (dong !== c) return; el.textContent = c.t; el.classList.toggle('rieng', !!c.r); el.classList.add('co'); dongLuc = performance.now(); c.f && c.f(); }, 160); dongT = setTimeout(qua, 160 + (c.d || 1500 + c.t.length * 58)); };
G.ke = (m, xoa = true) => { m = (Array.isArray(m) ? m : [m]).filter(Boolean).map((x) => (typeof x === 'string' ? { t: x } : x)); if (xoa) { ds = m; qua(); } else { ds.push(...m); if (!dong) qua(); } }; G.im = () => { ds = []; qua(); }; let dongLuc = 0; const chamChu = (y) => { if (dong && y > G.duoi - 62 && performance.now() - dongLuc > 900) qua(); };
Object.defineProperty(G, 'dangKe', { get: () => !!dong });

// ---------- việc bây giờ, gợi ý lớn dần theo thời gian ----------
let vT = 0, vK = '', muc = 0; const goi = $('goi'), bo = $('bo');
const nha = $('nha'); G.viec = () => { if (nha) nha.classList.toggle('co', !G.mot && (G.buoc === 0 || (G.buoc === 19 && !!G.lay('vexong')))); const c = G.cau[G.buoc] || {}, v = typeof c.viec === 'function' ? c.viec() : (c.viec || {})[ben] || ''; if (viec.textContent !== v) viec.textContent = v; const k = G.luot + '/' + G.buoc; if (k !== vK) { vK = k; vT = G.t; muc = 0; } const n = (c.goi || {})[ben] || [], a = G.t - vT, co = Math.min(n.length, a > (c.g3 || 170) ? 3 : a > (c.g2 || 95) ? 2 : a > (c.g1 || 40) ? 1 : 0); goi.classList.toggle('co', co > 0 && !dong); goi.classList.toggle('moi', co > muc); bo.classList.toggle('co', !!c.bo && a > (c.gb || 230) && !dong); return { n, co }; };
goi.addEventListener('pointerdown', (e) => { e.stopPropagation(); TIENG.day(); const { n, co } = G.viec(); if (!co) return; muc = Math.max(muc, Math.min(co, muc + 1)); const h = n[Math.min(muc, co) - 1]; G.ke({ t: typeof h === 'function' ? h() : h, d: 7500 }); });
bo.addEventListener('pointerdown', (e) => { e.stopPropagation(); const c = G.cau[G.buoc]; c && c.bo && c.bo(); }); G.khi('buoc', () => { vT = G.t; muc = 0; veNut(); });

// ---------- vòng vẽ ----------
let t0 = performance.now(), n0 = t0; const em = (u) => u * u * (3 - 2 * u);
function ve(n) { requestAnimationFrame(ve); const dt = Math.min(.05, (n - n0) / 1000); n0 = n; G.t += dt; G.dt = dt; G.now = n - t0; const t = G.t; (G.lop || []).forEach((f) => f(t, dt));
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; const [lx, ly] = G.lac || [0, 0], khung = (dx = 0) => g.setTransform(s * d, 0, 0, s * d, (ox + (dx + lx) * s) * d, (oy + ly * s) * d);
  const u = Math.min(1, (t - tuT) / .55), c = G.canh[G.nhin]; if (!c) return; const kin = gan && !ganDong && t - ganT > .35 && gan.kin;
  if (!kin) { if (u < 1 && cu) { const k = em(u); khung(-chieu * k * 1000); G.canh[cu].ve(g, t); khung(chieu * (1 - k) * 1000); c.ve(g, t); } else { cu = null; khung(); c.ve(g, t); } }
  if (gan) { const k = ganDong ? 1 - Math.min(1, (t - ganDong) / .28) : Math.min(1, (t - ganT) / .32), e = em(k); if (ganDong && k <= 0) { gan = null; ganDong = 0; veNut(); } else { khung(); g.fillStyle = `rgba(8,6,8,${.74 * e})`; g.fillRect(-40, -60, 1080, 600); g.save(); g.translate(500, 230); g.scale(.86 + .14 * e, .86 + .14 * e); g.translate(-500, -230); g.globalAlpha = e; gan.ve(g, t, e); g.restore(); g.globalAlpha = 1; } }
  khung(); if (G.phu) G.phu.ve(g, t); (G.tren_ || []).forEach((f) => f(g, t)); if (Math.floor(t * 4) !== Math.floor((t - dt) * 4)) G.viec(); }
G.chay = () => { if (q.get('moi')) { q.delete('moi'); history.replaceState(null, '', '?' + q); return G.lamLai(); } co(); G.nhin && nap(G.nhin); veNut(); requestAnimationFrame(ve); setTimeout(noi, 100); };
document.addEventListener('visibilitychange', () => { if (!document.hidden) { TIENG.day(); giuSang(); N.thuc(); N.co && het(); } });
// trang một máy: khung ngoài báo khung nào đang được xem để chỉ khung đó có tiếng
addEventListener('message', (e) => { if (e.data && e.data.ve32 === 'tieng') TIENG.im(!e.data.co); if (e.data && e.data.ve32 === 'hien') { TIENG.im(!e.data.co); G.an = !e.data.co; } if (e.data && e.data.ve32 === 'lai' && ben === 'anh') G.lamLai(); if (e.data && e.data.ve32 === 'nhay') G.dat('buoc', e.data.n); if (e.data && e.data.ve32 === 'qua' && ben === 'anh') { const c = G.cau[G.buoc]; if (c && c.bo) c.bo(); else { let i = G.buoc + 1; while (i < 30 && !G.cau[i]) i++; if (i < 30) G.toi(i); } } });
})();
