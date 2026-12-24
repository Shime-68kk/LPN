'use strict';
// MÁY TÍNH (chuột và bàn phím). Điện thoại không chạy phần này.
// Con trỏ là một đốm sao nhỏ treo ngọn đèn hồng: tới chỗ bấm được thì đèn sáng lên, để yên một lúc thì ẩn đi cho khỏi vướng tranh.
// Phím: cách hoặc Enter = bấm chuột ngay chỗ con trỏ · mũi tên trái, phải = đi, ở những cảnh đi bộ · F = xem kín màn hình.
// Máy nào vẽ không kịp thì độ nét hạ dần cho tới khi mượt.
if (!TOUCH) (() => {
  // ---------- lời gợi ý nói theo chuột ----------
  // Chỉ đổi câu hướng dẫn; lời các nhân vật nói thì giữ nguyên, vì giọng đọc nói đúng câu đó.
  const DOI = [
    [/^giữ và kéo ngón tay (sang (?:phải|trái) )?để (.+)$/, (m, a, d) => `giữ chuột và kéo ${a || ''}để ${d}, hoặc giữ phím mũi tên`],
    [/đặt (?:một )?(?:ngón )?tay lên (.+?), giữ/, 'bấm chuột vào $1, giữ'], [/đặt (?:một )?(?:ngón )?tay lên/, 'giữ chuột vào'],
    [/xoa ngón tay lên/, 'giữ chuột rồi xoa lên'], [/kéo ngang ngón tay/, 'giữ chuột rồi kéo ngang'], [/(?:vuốt|kéo) ngón tay/, 'giữ chuột rồi kéo'], [/vuốt/, 'kéo'],
    [/giữ (?:ngón )?tay lên/, 'giữ chuột vào'], [/giữ (?:ngón )?tay/, 'giữ chuột'], [/thả tay/, 'thả chuột'], [/chạm/g, 'bấm'], [/Chạm/g, 'Bấm'],
  ];
  const theoChuot = (s) => DOI.reduce((a, [k, v]) => a.replace(k, v), s);
  { const cu = hints; hints = function (list, first) { return cu(list.map(theoChuot), first); }; }
  // vài câu hướng dẫn viết thẳng lên tranh, không đi qua hàng gợi ý
  const THANG = new Map(['chạm để bắt đầu', 'chạm để xem lại', 'chạm vào đây', 'chạm!', 'chạm vào chiếc chuông nhỏ', 'Chạm vào ô cửa của mình.', 'giữ tay để thổi bùng lửa Yule', 'Chạm vào là nước lại gợn… cứ để yên một chút.'].map((s) => [s, theoChuot(s)]));
  { const cu = text; text = function (c, s, ...a) { return cu(c, THANG.get(s) || s, ...a); }; }
  if (typeof chuNoi16 === 'function') { const cu = chuNoi16; chuNoi16 = function (c, s, ...a) { return cu(c, THANG.get(s) || s, ...a); }; }
  OVER.push((c) => { if (V.cur === 'mo' && !MO.started) text(c, 'phím F: xem kín màn hình', 800, 540, 22, 0.35); });

  // ---------- chỗ nào bấm được (chỉ để đèn ở con trỏ sáng lên, không quyết định gì) ----------
  const w = (x, y) => mayXuoi([x, y]), gan = (p, L, r) => L.some((q) => q && Math.hypot(p[0] - q[0], p[1] - q[1]) < r * (MQ.z || 1)), trangTranh = (p) => SC[V.cur].ready && !SC[V.cur].zoom && p[0] > SX && Math.abs(p[1] - 450) < 300;
  const CHO = {
    sach: (p) => !B.busy && (B.phase === 'bia' ? Math.abs(p[0] - 800) < 300 : B.phase === 'vao' && p[0] > SX), trang2: trangTranh, trang4: trangTranh, trang5: trangTranh, trang6: trangTranh, trang7: trangTranh, trang8: trangTranh,
    gruber: (p) => GR.ready && !GR.busy && GR.cards.some((q) => inR(p, q)), nha: (p) => N5.ready && Math.hypot(p[0] - BOX5[0], p[1] - BOX5[1] + 40) < 110,
    chuong9: (p) => (J.r || []).some((q) => inR(p, q)), cho2338: (p) => (M9.r || []).some((q) => inR(p, q)) || WIN9.some((q) => inR(p, q)), phim9: (p) => PM9.r.some((q) => inR(p, q)),
    kho9: (p) => !KH.busy && K14.gd === 'chon' && gan(p, KH.lo.filter((q) => !q.mo).map((q) => w(q.x, q.y - 80)), 84), trang9: (p) => K15.choi && gan(p, K15.manh.filter((m) => !m.khoa).map((m) => w(m.X ?? m.x, m.Y ?? m.y)), 96),
    giai9: (p) => (K17.pha === 'do' || K17.pha === 'keo') && gan(p, [w(K17.g.x, K17.g.y - 34)], 112), lau9: (p) => LD.pha === 'cham' && gan(p, LD.tranh.filter((m) => !m.tinh).map((m) => w(m.x, m.y)), 90),
    tiec9: (p) => (TC.pha === 'moi' ? gan(p, TC.khach.filter((k) => !k.bay).map((k) => w(k.x, SAN_L - 40)), 74) : TC.pha === 'keo' && gan(p, [[1392, 690]], 110)),
  };
  const bamDuoc = (p) => { try { const s = SC[V.cur]; return V.k > 0.55 && !V.sap && (!!(s.r && s.r.length && s.r.some((q) => inR(p, q))) || !!(CHO[V.cur] && CHO[V.cur](p))); } catch (e) { return false; } };

  // ---------- con trỏ ----------
  let chuot = null, sangDen = -1, an = false, hen = 0, soiT = 0;
  const kieu = (k) => { if (k === sangDen) return; sangDen = k; if (k === 2) { cv.style.cursor = 'none'; return; } cv.style.cursor = `url(ve/tro${k}.png) 6 6, auto`; cv.style.cursor = `-webkit-image-set(url(ve/tro${k}.png) 1x, url(ve/tro${k}x.png) 2x) 6 6, auto`; };
  const hien = () => { clearTimeout(hen); an = false; hen = setTimeout(() => { if (!downP) { an = true; kieu(2); } }, 3200); };
  const xet = () => { if (an || !chuot) return; kieu(downP || bamDuoc(toD({ clientX: chuot[0], clientY: chuot[1] })) ? 1 : 0); };
  cv.addEventListener('pointermove', (e) => { if (!laChuot(e)) return; chuot = [e.clientX, e.clientY]; hien(); const n = performance.now(); if (n - soiT > 50) { soiT = n; xet(); } });
  cv.addEventListener('pointerdown', (e) => { if (laChuot(e)) { chuot = [e.clientX, e.clientY]; hien(); xet(); } }); addEventListener('pointerup', () => setTimeout(xet, 0)); document.addEventListener('mouseleave', () => { chuot = null; });
  setInterval(xet, 300); kieu(0); for (const k of [0, 1]) for (const x of ['', 'x']) new Image().src = `ve/tro${k}${x}.png`; // cảnh tự đổi trong lúc chuột đứng yên thì đèn cũng đổi theo
  cv.addEventListener('contextmenu', (e) => e.preventDefault());

  // ---------- bàn phím ----------
  const DI_BO = { sa: 1, bl: 1, myra: 1, rung: 1, lang: 1, london: 1, gac: 1 }; let phim = '', huong = 0;
  const choBam = () => (chuot ? toD({ clientX: chuot[0], clientY: chuot[1] }) : [800, 200]), choDi = (p) => [800 + huong * 480, p ? clamp(p[1], 260, 780) : 650]; // đi bằng phím mà rê chuột lên xuống thì ngọn đèn soi theo chuột
  const kinMan = () => { const d = document; if (d.fullscreenElement) d.exitFullscreen(); else if (d.documentElement.requestFullscreen) d.documentElement.requestFullscreen().catch(() => { /* máy không cho */ }); };
  const nha = () => { if (!phim) return; const di = huong; phim = ''; GIUPHIM = null; if (!downP) return; if (di) { moved = true; chamLen(choDi(chuot && choBam())); } else chamLen(choBam()); }; // đi thì không phải là chạm: nhả phím ra không mở cửa hay bấm nhầm thứ gì
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; const c = e.code;
    if (c === 'KeyF') { e.preventDefault(); if (!e.repeat) kinMan(); return; }
    if (c === 'Space' || c === 'Enter' || c === 'NumpadEnter') { e.preventDefault(); if (e.repeat || phim || downP) return; phim = c; huong = 0; GIUPHIM = (p) => p; giuMan(); chamXuong(choBam()); return; }
    const h = c === 'ArrowRight' || c === 'KeyD' ? 1 : c === 'ArrowLeft' || c === 'KeyA' ? -1 : 0; if (!h) return; e.preventDefault(); if (!DI_BO[V.cur] || e.repeat || (phim && !huong) || (downP && !phim)) return;
    nha(); phim = c; huong = h; GIUPHIM = choDi; giuMan(); chamXuong(choDi(chuot && choBam())); moved = true;
  });
  addEventListener('keyup', (e) => { if (e.code === phim) nha(); });
  addEventListener('blur', () => { phim = ''; GIUPHIM = null; if (downP) chamHuy(); }); // đang giữ mà chuyển sang cửa sổ khác thì coi như nhấc tay

  // ---------- độ nét tự lùi khi máy vẽ không kịp ----------
  // Dưới 42 khung một giây thì hạ một nấc rồi đo lại. Hạ mà không mượt hơn thì không phải tại nét (trình duyệt đang tiết kiệm pin chẳng hạn): trả lại nét cũ, hai lần như thế thì thôi hẳn.
  // Sang cảnh khác thì nhích nét lên lại một nấc, vì chỉ vài cảnh là nặng. Hàm này chạy trước hàm vẽ trong cùng một khung nên đổi nét không chớp đen.
  const NAC = 0.85; let tr = 0, n = 0, tong = 0, cho = 5000, cu = 0, netCu = 1, hut = 0, canhCu = '';
  const doiNet = (k, t) => { NETVE = k; fit(); cho = t + 1800; };
  const do9 = (t) => {
    requestAnimationFrame(do9); const d = t - tr; tr = t; if (V.cur !== canhCu) { canhCu = V.cur; cu = 0; cho = Math.max(cho, t + 1800); if (NETVE < 1) doiNet(Math.min(1, NETVE / NAC), t); }
    if (hut > 1 || document.hidden || d > 400 || t < cho || V.sap) { n = tong = 0; return; } n++; tong += d; if (tong < 2000) return; const tb = tong / n; n = tong = 0;
    if (cu && tb > cu * 0.88) { hut++; cu = 0; doiNet(netCu, t); return; }
    const san = tb > 32 ? 0.5 : 0.7; if (tb > 24 && NETVE > san + 0.01) { cu = tb; netCu = NETVE; doiNet(Math.max(san, NETVE * NAC), t); } else cu = 0;
  };
  requestAnimationFrame(do9);
})();
