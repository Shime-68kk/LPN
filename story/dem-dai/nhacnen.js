'use strict';
// NHẠC NỀN CẢ ĐÊM DÀI: mỗi cảnh một bản, vào ra mềm; tự nhỏ khi có giọng kể (đi qua musBus), tự nhường khi bản cao trào vang lên.
// Nhạc của Scott Buckley (scottbuckley.com.au) và Kevin MacLeod (incompetech.com), giấy phép CC BY 4.0, đã cắt đoạn và nối vòng: xem am/nen/GHI-CONG.txt
const NEN = { m: {}, cho: {}, h: null, canh: '', ten: '', nut: null, muc: -1, cao: new Set(), lan: {}, pho: 0, ve: 1 };
const NEN_CANH = { // cảnh: [bản, độ to]
  mo: ['sach', 0.9], sach: ['sach', 0.8], gac: ['doi', 0.8], yule: ['doi', 0.8], het1: ['sach', 0.75],
  trang2: ['sach', 0.75], gac2: ['camac', 0.75], sa: ['camac', 0.8], het2: ['sach', 0.75],
  sach2: ['sach', 0.75], bl: ['belem', 0.85], chuong: ['hang', 0.8], het3: ['sach', 0.75],
  trang4: ['sach', 0.75], myra: ['maingoi', 0.75], het4: ['sach', 0.75],
  trang5: ['sach', 0.75], rung: ['rung', 0.85], nha: ['rung', 0.7], het5: ['sach', 0.75],
  trang6: ['sach', 0.75], lang: ['lang', 0.85], nhatho: ['lang', 0.7], gruber: null, hat: null, het6: ['sach', 0.75],
  trang7: ['sach', 0.75], london: ['luandon', 0.8], bay: null, ny: ['cuaso', 0.8], het7: ['sach', 0.75],
  trang8: ['sach', 0.7], hao: null, het8: ['sach', 0.7], cho2338: ['cuaso', 0.6], ket: ['cuaso', 0.6],
  chuong9: ['kydieu', 0.85], pho9: ['phoco', 0.55], khep9: ['kydieu', 0.7], kho9: ['khobau', 0.85], trang9: ['dovui', 0.85], dua9: null, giai9: ['dovui', 0.5], lau9: ['laudai', 0.85], vutru9: ['vutru', 0.9], traidat9: ['vedat', 0.95], tiec9: ['tiec', 0.8],
};
const NEN_DUONG = ['mo', 'sach', 'gac', 'yule', 'het1', 'trang2', 'gac2', 'sa', 'het2', 'sach2', 'bl', 'chuong', 'het3', 'trang4', 'myra', 'het4', 'trang5', 'rung', 'nha', 'het5', 'trang6', 'lang', 'nhatho', 'gruber', 'hat', 'het6', 'trang7', 'london', 'bay', 'ny', 'het7', 'trang8', 'hao', 'het8', 'cho2338', 'ket', 'chuong9', 'pho9', 'khep9', 'kho9', 'trang9', 'dua9', 'giai9', 'lau9', 'vutru9', 'traidat9', 'tiec9'];
const NEN_BO = /^(pho-|khepnen$|bian$)/; // các vòng tự ghép cũ, nay thay bằng nhạc dàn nhạc
const NEN_NHUONG = /^(kham|kham4|roi4|khep|khe5|lang5|rua5|bong5|binh5|trao5|muc7|ru7a|no7|dem7|catcanh|trang4|hoi19|cham9|cham9f|mo16|vot16|phim)$/; // khúc riêng của cảnh: đang vang thì nhạc nền im hẳn
const NEN_MOI = /^(trang\d|sach2|gac2|cho2338|chuong9)$/; // sang trang mới thì bản nhạc phim của trang trước thôi hẳn, không ngân đè lên trang sau
function nenTai(t) { if (!ac || !t || NEN.m[t]) return Promise.resolve(NEN.m[t] || null); return NEN.cho[t] || (NEN.cho[t] = fetch(`am/nen/${t}.mp3?v=${NEN.ve}`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => new Promise((ok, hong) => ac.decodeAudioData(b, ok, hong))).then((x) => (NEN.m[t] = x)).catch(() => null).then((x) => { delete NEN.cho[t]; return x; })); }
function nenTat(ra = 2.6) { const h = NEN.h; NEN.h = null; NEN.ten = ''; if (!h) return; ramp(h.g.gain, 0.0001, ra); try { h.s.stop(ac.currentTime + ra + 0.1); } catch (e) { /* đã dừng */ } }
function nenMo(ten, to, vao = 1.5) {
  if (NEN.ten === ten) { if (NEN.h && NEN.h.to !== to) { NEN.h.to = to; ramp(NEN.h.g.gain, to, 2.5); } NEN.to = to; return; }
  nenTat(); NEN.ten = ten; NEN.to = to; if (!ten) return;
  const thu = (n) => nenTai(ten).then((b) => {
    if (NEN.ten !== ten || NEN.h) return; const v = (window.VONG_NEN || {})[ten]; if (!b || !v) { if (n < 4) setTimeout(() => NEN.ten === ten && thu(n + 1), 2500); return; }
    const L = NEN.lan[ten] = (NEN.lan[ten] || 0) + 1, t = ac.currentTime + 0.03, s = ac.createBufferSource(), g0 = ac.createGain(); s.buffer = b; s.loop = true; s.loopStart = v[0]; s.loopEnd = v[1];
    g0.gain.setValueAtTime(0.0001, t); g0.gain.linearRampToValueAtTime(NEN.to, t + vao); s.connect(g0).connect(NEN.nut); s.start(t, L % 2 ? 0.5 : v[0]); NEN.h = { s, g: g0, to: NEN.to, luc: performance.now() }; // lần sau quay lại thì vào ở khúc khác
  }); thu(0);
}
// MỘT LÚC CHỈ MỘT NHẠC: có ai đàn, hát, hộp nhạc hay chuông ngân thành giai điệu thì nhạc nền lui hẳn; dứt câu, lặng thêm một nhịp rồi mới trở lại
function nenNhuong(giay) { if (ac) NEN.rieng = Math.max(NEN.rieng || 0, ac.currentTime + giay); }
// tiếng gió, mưa, lửa của chương nào chỉ ở chương ấy: sang chương khác (hay mở lại sách ở giữa chừng) thì tắt, không để rền ngầm dưới mọi cảnh
const GIO_CHUONG = [[() => A1, /^(mo|sach|gac|yule|het1)$/], [() => A2, /^(trang2|gac2|sa|het2)$/], [() => A3, /^(sach2|bl|chuong|het3)$/], [() => A4, /^(trang4|myra|het4)$/], [() => A5, /^(trang5|rung|nha|het5)$/], [() => A6, /^(trang6|lang|nhatho|gruber|hat|het6)$/], [() => A7, /^(trang7|london|bay|ny|het7)$/], [() => A8, /^(trang8|hao|het8)$/]];
function gioTat() { for (const [lay, canh] of GIO_CHUONG) if (!canh.test(V.cur)) hushAll(lay(), 3); }
// bản nhạc phim của từng cảnh: vào cảnh là tải ngay (cả khi mở lại sách ở giữa chừng), tới đoạn cao trào thì có sẵn; cảnh đã qua thì trả bộ nhớ cho máy
const PHIM_CANH = { gac: ['wind-take-me-home'], yule: ['wind-take-me-home'], gac2: ['dreamsand'], sa: ['dreamsand'], trang4: ['dreamsand'], myra: ['dreamsand'], rung: ['dreamsand-miracles'], nha: ['dreamsand-miracles'], london: ['wind-take-me-home'], bay: ['wind-take-me-home'], trang8: ['alone-in-the-world'], hao: ['alone-in-the-world', 'oath-of-the-guardians'], het8: ['still-dream'], cho2338: ['still-dream'], ket: ['still-dream'] };
function phimCanh(c) {
  for (const n of PHIM_CANH[c] || []) loadMus(n);
  setTimeout(() => { if (V.cur !== c) return; const i = NEN_DUONG.indexOf(c), giu = new Set([c, NEN_DUONG[i + 1], NEN_DUONG[i + 2]].flatMap((x) => PHIM_CANH[x] || [])); for (const n in MUS) if (!n.startsWith('jb/') && MUS[n] && MUS[n] !== 'dang' && !giu.has(n) && ![...NEN.cao].some((h) => h.s.buffer === MUS[n])) delete MUS[n]; }, 9000);
}
function nenKhung() {
  if (!ac || !V.cur) return; if (!NEN.nut) { NEN.nut = ac.createGain(); NEN.nut.gain.value = 1; NEN.nut.connect(musBus()); }
  if (NEN.canh !== V.cur) {
    NEN.canh = V.cur; NEN.canhT = performance.now(); NEN.pho = 0; NEN.rieng = 0; NEN.ngan = 0; gioTat(); phimCanh(V.cur); if (NEN_MOI.test(V.cur)) for (const h of NEN.cao) stopMus(h, 2.4); const m = NEN_CANH[V.cur] || [null, 0]; nenMo(m[0], m[1]);
    const i = NEN_DUONG.indexOf(V.cur), sau = i < 0 ? null : [1, 2, 3].map((k) => (NEN_CANH[NEN_DUONG[i + k]] || [])[0]).find((t) => t && t !== m[0]), c = V.cur;
    if (c === 'khep9') setTimeout(() => V.cur === c && nenTai('carol'), 5200);
    setTimeout(() => { if (V.cur !== c) return; for (const k in NEN.m) if (k !== m[0] && k !== sau) delete NEN.m[k]; if (sau) nenTai(sau); }, 5000);
  }
  if (!FAST && NEN.ten && !KE.dang && !NEN.cao.size) { const n = performance.now(); if (n - NEN.canhT < 4500 && !(NEN.h && n - NEN.h.luc > 1300)) KE.nghi = Math.max(KE.nghi || 0, n + 120); } // nhạc vào trước, lời kể vào sau; mạng chậm thì không bắt đợi mãi
  let k = NEN.cao.size || ac.currentTime < Math.max(NEN.rieng || 0, NEN.dan || 0) ? 0.0001 : 1; if (k === 1) for (const t in AM9.chay) if (NEN_NHUONG.test(t)) { k = 0.0001; break; }
  const ngan = k === 1 && ac.currentTime < (NEN.ngan || 0); if (ngan) k = 0.05; // câu nhạc ngắn báo đúng, sai: nhạc nền né nhanh rồi trở lại
  if (k !== NEN.muc) { ramp(NEN.nut.gain, k, ngan ? 0.16 : k < 0.5 ? 1.2 : NEN.muc === 0.05 ? 1.6 : 3.5); NEN.muc = k; }
}
OVER.push(nenKhung);
// bản cao trào (bản nhạc phim, bài đua) vang lên thì nhạc nền lùi hẳn, dứt thì trở lại
{ const mo = playMus, tat = stopMus; playMus = function (n, gain, fade, off) { const h = mo(n, gain, fade, off); if (h) { for (const c of NEN.cao) stopMus(c, Math.max(0.3, Math.min(2.4, fade || 2))); NEN.cao.add(h); h.s.addEventListener('ended', () => NEN.cao.delete(h)); } return h; }; stopMus = function (m, fade) { tat(m, fade); if (m) setTimeout(() => NEN.cao.delete(m), Math.max(0, (fade || 3) * 600)); }; }
{ const n9_ = nhac9, to_ = nhacTo, be_ = nhacBe; nhac9 = function (t, o) { return NEN_BO.test(t) ? Promise.resolve(null) : n9_(t, o); }; nhacTo = function (t, to, s) { if (/^pho-/.test(t)) { if (V.cur === 'pho9' && ++NEN.pho && NEN.ten === 'phoco') nenMo('phoco', Math.min(1, 0.55 + NEN.pho * 0.1)); return; } to_(t, to, s); }; nhacBe = function (d, v, x) { return Object.keys(d).some((k) => NEN_BO.test(k)) ? Promise.resolve(0) : be_(d, v, x); }; }

// bản lớn chưa tải xong lúc cần: chờ rồi vào ngay khi có, không để cảnh câm
function musKhiCo(n, gain, fade, con, gan) { const thu = (k) => { if (!con()) return; const m = playMus(n, gain, fade); if (m) return gan(m); if (!MUS[n]) loadMus(n); if (k < 300) setTimeout(thu, 200, k + 1); }; thu(0); }
// tải sẵn bản mở đầu từ lúc trang vừa mở, chạm vào là có nhạc
fetch(`am/nen/${(NEN_CANH[new URLSearchParams(location.search).get('vao')] || NEN_CANH.mo)[0]}.mp3?v=${NEN.ve}`).then((r) => r.arrayBuffer()).catch(() => {});

// Kẻ Khép Trang có nhạc riêng: "Carol of the Bells" (Ban nhạc Không quân Mỹ vùng Rockies, thuộc về công chúng). Tiếng cười đông cứng thì nhạc tắt ngóm; chữ mọc chân bò đi thì bản này len vào, khẽ rồi dồn.
{ const im_ = amIm, m9 = nhac9, t9 = nhacTat; amIm = function () { if (V.cur === 'khep9') nenTat(0.05); im_(); };
  nhac9 = function (t, o) { if (t === 'khepnen' && V.cur === 'khep9') { nenMo('carol', 0.95, 1.2); return Promise.resolve(null); } return m9(t, o); };
  nhacTat = function (t, ra) { if (t === 'khepnen' && V.cur === 'khep9' && NEN.ten === 'carol') nenTat(ra); t9(t, ra); }; }

// các khúc tự đàn trong cảnh (ghi-ta, hộp nhạc, chuông gió, giọng hát): báo cho nhạc nền biết mà lui
// (khúc còn đang ngân mà đã lật sang trang khác thì trang ấy cũng đợi khúc nhạc dứt)
{ const p6 = phrase6, pm = playMelody, dan = (t) => { NEN.dan = Math.max(NEN.dan || 0, t + 2.4); }; phrase6 = function (si, t0, o) { const d = p6(si, t0, o); dan(t0 + d); return d; }; playMelody = function (t0, v, o) { const d = pm(t0, v, o); if (d > 1.6) dan(t0 + d); return d; }; }
// câu nhạc báo đúng, sai của trang thứ chín: nhạc nền né hẳn trong lúc câu ấy vang
{ const c9 = cau9; cau9 = function (ten, to, giay = 3) { if (ac) NEN.ngan = ac.currentTime + giay * 0.85; c9(ten, to, giay); }; }
// trang nào đã có nhạc nền mở đầu thì thôi chuỗi chuông mở chương, kẻo hai giai điệu cùng vào một lúc
{ const mc = moChuong; moChuong = function (r) { if (!(NEN_CANH[V.cur] || [])[0]) mc(r); }; }
