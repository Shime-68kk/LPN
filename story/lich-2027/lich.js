// Lịch để bàn 2027, bản xem 3D. Đơn vị: xăng-ti-mét. Tờ 21 × 15, gáy lò xo ở trên, chân bìa cứng.
// Tiếng lật giấy: Kenney (CC0).
(() => {
  const $ = (s) => document.querySelector(s), W = 21, H = 15, N = 26, SO = 13, RAD = Math.PI / 180;
  const NGHIENG = 20 * RAD, R0 = .3, RV = .76, DAY = .034, BIA = .16, VB = 5;
  const tenTo = (k) => (k ? 'Tháng ' + k : 'Bìa'), anh = (k) => `anh/${k || 13}.webp?v=${VB}`;
  const ren = new THREE.WebGLRenderer({ canvas: $('#san'), antialias: true, alpha: true, powerPreference: 'high-performance' });
  ren.setPixelRatio(Math.min(devicePixelRatio || 1, 3)); ren.outputColorSpace = THREE.SRGBColorSpace; ren.toneMapping = THREE.NoToneMapping;
  ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
  const canh = new THREE.Scene(), may = new THREE.PerspectiveCamera(28, 1, 10, 400);

  // ---------- ánh sáng: nắng cửa sổ bên trái, đủ dịu để màu tờ lịch đúng như bản in ----------
  canh.add(new THREE.HemisphereLight(0xffffff, 0xffeee2, Math.PI * .66));
  const nang = new THREE.DirectionalLight(0xfffaf2, Math.PI * .5); nang.position.set(-26, 44, 42); nang.target.position.set(0, 5, 0); nang.castShadow = true;
  Object.assign(nang.shadow.camera, { left: -26, right: 26, top: 26, bottom: -22, near: 10, far: 130 }); nang.shadow.mapSize.set(2048, 2048); nang.shadow.bias = -.0006; nang.shadow.normalBias = .05; nang.shadow.radius = 5; canh.add(nang, nang.target);
  const hat = new THREE.DirectionalLight(0xfff6ec, Math.PI * .3); hat.position.set(14, 10, -40); canh.add(hat); // ánh hắt từ tường, cho mặt sau đỡ tối

  const ngau = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const vai = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, ren.capabilities.getMaxAnisotropy()); return t; };

  // ---------- mặt bàn gỗ tô sáp, mờ dần ra xa ----------
  const go = vai(1536, 1536, (c, w, h) => {
    const r = ngau(11); c.fillStyle = '#edc9a0'; c.fillRect(0, 0, w, h); c.lineCap = 'round';
    for (const [n, m, a, b] of [[420, '#e0b283', .34, 16], [420, '#f6dcb8', .34, 13], [170, '#cf9a6b', .28, 5], [150, '#fff3df', .5, 3]]) for (let i = 0; i < n; i++) { const x = r() * w * 1.2 - w * .1, y = r() * h, d = 90 + r() * 420; c.globalAlpha = a * (.5 + r() * .5); c.strokeStyle = m; c.lineWidth = b * (.5 + r()); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + d * .5, y + (r() - .5) * 12, x + d, y + (r() - .5) * 9); c.stroke(); }
    c.globalAlpha = .34; c.strokeStyle = '#b07a4d'; c.lineWidth = 4; for (let i = 1; i < 6; i++) { const y = h * i / 6; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 40) c.lineTo(x, y + (r() - .5) * 4); c.stroke(); }
    c.globalAlpha = 1; c.globalCompositeOperation = 'destination-in'; const g = c.createRadialGradient(w / 2, h / 2, w * .2, w / 2, h / 2, w * .5); g.addColorStop(0, '#000'); g.addColorStop(.45, 'rgba(0,0,0,.9)'); g.addColorStop(.8, 'rgba(0,0,0,.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  });
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(112, 92), new THREE.MeshLambertMaterial({ map: go, transparent: true })); ban.rotation.x = -Math.PI / 2; ban.position.z = 4; ban.receiveShadow = true; canh.add(ban);
  const toi = vai(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 10, 128, 128, 127); g.addColorStop(0, 'rgba(96,52,32,.5)'); g.addColorStop(.6, 'rgba(96,52,32,.2)'); g.addColorStop(1, 'rgba(96,52,32,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); });
  const bong = new THREE.Mesh(new THREE.PlaneGeometry(29, 18), new THREE.MeshBasicMaterial({ map: toi, transparent: true, depthWrite: false })); bong.rotation.x = -Math.PI / 2; bong.position.y = .02; bong.renderOrder = 1; canh.add(bong);

  // ---------- chân bìa cứng ----------
  const LB = H + .55, CAO = (R0 + LB) * Math.cos(NGHIENG) + .12, lich = new THREE.Group(); canh.add(lich);
  const kraft = new THREE.MeshLambertMaterial({ map: vai(512, 512, (c, w, h) => { const r = ngau(5); c.fillStyle = '#dcb88e'; c.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { c.globalAlpha = .08 + r() * .2; c.strokeStyle = r() < .5 ? '#b98e62' : '#f2d9b6'; c.lineWidth = .6 + r(); const x = r() * w, y = r() * h, a = r() * 6.3, d = 2 + r() * 9; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); c.stroke(); } }) });
  for (const g of [1, -1]) { const t = new THREE.Mesh(new THREE.BoxGeometry(W + .5, LB, BIA), kraft); t.position.set(0, CAO - Math.cos(NGHIENG) * (R0 + LB / 2), g * Math.sin(NGHIENG) * (R0 + LB / 2)); t.rotation.x = -g * NGHIENG; t.castShadow = t.receiveShadow = true; lich.add(t); }
  { const t = new THREE.Mesh(new THREE.BoxGeometry(W + .5, BIA, 2 * Math.sin(NGHIENG) * (R0 + LB)), kraft); t.position.y = BIA / 2 + .01; t.receiveShadow = t.castShadow = true; lich.add(t); }

  // ---------- gáy lò xo đôi ----------
  const CAP = 24, BUOC = .84, xLo = (i) => (i - (CAP - 1) / 2) * BUOC;
  { const v = new THREE.TorusGeometry(RV, .052, 8, 36); v.rotateY(Math.PI / 2); const m = new THREE.InstancedMesh(v, new THREE.MeshStandardMaterial({ color: 0xf2ead9, roughness: .5, metalness: .12 }), CAP * 2), M = new THREE.Matrix4(); for (let i = 0; i < CAP; i++) for (const s of [0, 1]) { M.makeTranslation(xLo(i) + (s ? .13 : -.13), CAO, 0); m.setMatrixAt(i * 2 + s, M); } m.castShadow = true; lich.add(m); }

  // ---------- hai cây sáp trên bàn, đúng hai cây ở tờ bìa ----------
  const butSap = (mau, nhan, x, z, q) => {
    const g = new THREE.Group(), than = new THREE.MeshLambertMaterial({ map: vai(256, 256, (c, w, h) => { const r = ngau(7); c.fillStyle = mau; c.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { c.globalAlpha = .16; c.strokeStyle = r() < .6 ? '#fff' : '#3b2a5f'; c.lineWidth = 1 + r() * 2; const X = r() * w, Y = r() * h; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + (r() - .5) * 8, Y + 14 + r() * 40); c.stroke(); } c.globalAlpha = 1; c.fillStyle = nhan; c.fillRect(0, 22, w, 15); c.fillRect(0, h - 37, w, 15); c.strokeStyle = nhan; c.lineWidth = 9; c.lineCap = 'round'; for (const X of [0, 128]) { c.beginPath(); c.moveTo(X + 30, 128); c.bezierCurveTo(X + 48, 104, X + 66, 150, X + 88, 126); c.stroke(); } }) }), tron = new THREE.MeshLambertMaterial({ color: mau });
    const a = new THREE.Mesh(new THREE.CylinderGeometry(.56, .56, 6.6, 28), than), b = new THREE.Mesh(new THREE.CylinderGeometry(.17, .44, 1.15, 24), tron), d = new THREE.Mesh(new THREE.CylinderGeometry(.44, .44, .3, 24), tron); b.position.y = 3.86; d.position.y = -3.4; for (const m of [a, b, d]) { m.castShadow = m.receiveShadow = true; g.add(m); } g.rotation.set(Math.PI / 2, 0, 0); const k = new THREE.Group(); k.add(g); k.position.set(x, .57, z); k.rotation.y = q; canh.add(k); return k; };
  const but1 = butSap('#8a6fd1', '#e2d8fa', 5.2, 11.2, 1.24); const but2 = butSap('#f58fae', '#fff1dc', -.6, 12.7, 1.84);

  // ---------- mười ba tờ giấy, tờ nào cũng cong được khi lật ----------
  const giay = new THREE.MeshLambertMaterial({ color: 0xfffaf0, side: THREE.BackSide });
  const TO = Array.from({ length: SO }, (_, k) => { const g = new THREE.PlaneGeometry(W, H, 1, N), mat = new THREE.MeshLambertMaterial({ color: 0xfffaf0 }); mat.shadowSide = THREE.DoubleSide; const a = new THREE.Mesh(g, mat), b = new THREE.Mesh(g, giay); a.castShadow = true; a.receiveShadow = b.receiveShadow = true; a.frustumCulled = b.frustumCulled = false; lich.add(a, b); return { k, g, mat, t: 0, di: null, mesh: a, co: 0 }; });
  const em = (t) => t * t * (3 - 2 * t);
  function uon(T) {
    const t = T.t, goc = NGHIENG + (2 * Math.PI - 2 * NGHIENG) * t, cong = 1.15 * Math.sin(Math.PI * t) * Math.cos(Math.PI * t) + .12 * Math.sin(Math.PI * t), P = T.g.attributes.position, V = T.g.attributes.normal;
    const truoc = BIA / 2 + .03 + (SO - 1 - T.k) * DAY, sau = -(BIA / 2 + .03 + T.k * DAY), le = truoc + (sau - truoc) * t, ds = H / N;
    let y = CAO - Math.cos(goc) * R0 + Math.sin(goc) * le, z = Math.sin(goc) * R0 + Math.cos(goc) * le;
    for (let j = 0; j <= N; j++) { const a = goc + cong * Math.pow(j / N, 1.35); if (j) { y -= Math.cos(a) * ds; z += Math.sin(a) * ds; } for (let i = 0; i < 2; i++) { const o = j * 2 + i; P.setXYZ(o, i ? W / 2 : -W / 2, y, z); V.setXYZ(o, 0, Math.sin(a), Math.cos(a)); } }
    P.needsUpdate = V.needsUpdate = true;
  }
  TO.forEach(uon);

  // ---------- tải tranh: bìa trước, rồi các tháng; mạng đứng thì tự gọi lại ----------
  const nap = {};
  const tai = async (u) => { for (let l = 0; ; l++) { const k = new AbortController(), h = setTimeout(() => k.abort(), 9000 + l * 5000); try { const r = await fetch(u, { signal: k.signal }); if (!r.ok) throw 0; const b = await r.blob(); clearTimeout(h); return URL.createObjectURL(b); } catch (e) { clearTimeout(h); if (l >= 7) throw e; await new Promise((f) => setTimeout(f, 500 + l * 900)); } } };
  const lay = (k) => nap[k] ||= (async () => {
    const u = await tai(anh(k)), im = new Image(); im.src = u; await im.decode(); const c = document.createElement('canvas'); c.width = 1470; c.height = 1050; const x = c.getContext('2d'), m = 1470 / W; x.drawImage(im, 0, 0, 1470, 1050);
    for (let i = 0; i < CAP; i++) { const X = (W / 2 + xLo(i)) * m, Y = (RV - R0) * m, a = .25 * m, b = .2 * m; x.fillStyle = 'rgba(255,250,240,.55)'; x.beginPath(); x.roundRect ? x.roundRect(X - a - 1.5, Y - b - 1, 2 * a + 3, 2 * b + 4, 6) : x.rect(X - a - 1.5, Y - b - 1, 2 * a + 3, 2 * b + 4); x.fill(); x.fillStyle = '#57443f'; x.beginPath(); x.roundRect ? x.roundRect(X - a, Y - b, 2 * a, 2 * b, 5) : x.rect(X - a, Y - b, 2 * a, 2 * b); x.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, ren.capabilities.getMaxAnisotropy()); t.onUpdate = () => { t.onUpdate = null; setTimeout(() => { c.width = c.height = 1; }, 50); };
    const T = TO[k]; T.mat.map = t; T.mat.color.set(0xffffff); T.mat.needsUpdate = true; T.co = 1; ve(); return u;
  })().catch((e) => { delete nap[k]; throw e; });

  // ---------- tiếng lật giấy ----------
  let am, tieng = []; const moAm = () => { if (am) { if (am.state !== 'running') am.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; am = new A(); am.resume(); [1, 2, 3].forEach((i) => fetch(`am/lat${i}.mp3`).then((r) => r.arrayBuffer()).then((b) => am.decodeAudioData(b, (d) => { tieng.push(d); }, () => {})).catch(() => {})); };
  const keu = (to = 1) => { if (!am || !tieng.length) return; const n = am.createBufferSource(), g = am.createGain(); n.buffer = tieng[Math.random() * tieng.length | 0]; n.playbackRate.value = .9 + Math.random() * .16; g.gain.value = .75 * to; n.connect(g).connect(am.destination); n.start(); };

  // ---------- lật tới tờ số k ----------
  let nay = 0, hangLat = 0;
  const nutT = Array.from({ length: SO }, (_, k) => { const b = document.createElement('button'); b.textContent = k || 'Bìa'; b.setAttribute('aria-label', tenTo(k)); b.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 54 50" preserveAspectRatio="none"><path d="M33 5.4C19 2.6 6.6 10 5.6 23.6C4.8 37 15 45.6 28 45C41.6 44.4 49.8 35.4 48.6 22.8C47.6 11.6 37.6 4.6 25.4 6.6"/></svg>'); b.onclick = () => { moAm(); toi2(k); }; $('#thang').append(b); return b; });
  const danhDau = (muot) => { nutT.forEach((b, i) => b.classList.toggle('o', i === nay)); const b = nutT[nay], d = $('#thang'); d.scrollTo({ left: b.offsetLeft - (d.clientWidth - b.offsetWidth) / 2, behavior: muot ? 'smooth' : 'auto' }); $('#truoc').disabled = !nay; $('#sau').textContent = nay === SO - 1 ? 'về bìa' : 'tờ sau'; };
  async function toi2(k) {
    k = Math.max(0, Math.min(SO - 1, k)); if (k === nay) return; const luot = ++hangLat; nay = k; danhDau(true); $('#nhac').classList.remove('hien');
    if (!TO[k].co) { const h = setTimeout(() => { if (luot === hangLat) { $('#nhac').textContent = 'đang lấy tờ này, đợi một chút nhé'; $('#nhac').classList.add('hien'); } }, 500); try { await lay(k); } catch (e) { $('#nhac').textContent = 'mạng đang yếu, chạm lại giúp nhé'; $('#nhac').classList.add('hien'); } clearTimeout(h); if (luot !== hangLat) return; $('#nhac').classList.remove('hien'); }
    const di = TO.filter((T) => (T.k < k ? 1 : 0) !== (T.di ? T.di.b : T.t)); if (!di.length) return; if (di[0].k >= k) di.reverse(); const gian = di.length > 1 ? Math.min(150, 900 / di.length) : 0, lau = di.length > 1 ? 720 : 980;
    di.forEach((T, i) => { const b = T.k < k ? 1 : 0; T.di = { a: T.t, b, luc: performance.now() + i * gian, lau: lau * Math.max(.35, Math.abs(b - T.t)) }; if (i < 5) setTimeout(() => keu(i ? .45 : 1), i * gian + 60); });
    chay(); lay(Math.min(SO - 1, k + 1)).catch(() => {});
  }

  // ---------- góc nhìn ----------
  const G = { x: -.62, y: .34, p: 1, vx: 0, vy: 0, dich: null }; let rong = 1, cao = 1, nen = 60;
  const coMan = () => { rong = innerWidth; cao = $('#san').clientHeight || innerHeight; ren.setSize(rong, cao, false); if (cao < 500) { but1.position.set(16.6, .57, 1.5); but1.rotation.y = .5; but2.position.set(17.4, .57, 5.6); but2.rotation.y = 1.15; } else { but1.position.set(5.2, .57, 11.2); but1.rotation.y = 1.24; but2.position.set(-.6, .57, 12.7); but2.rotation.y = 1.84; } may.aspect = rong / cao; const t = Math.tan(may.fov * RAD / 2), ngang = cao < 500, mep = ngang ? 20 / cao : 0; nen = Math.max((W + 3.2) / 2 / (t * may.aspect) + 5, (H + (ngang ? 4.2 : 6)) / 2 / (t * (ngang ? 1 - 70 / cao : .62)) + 2); may.setViewOffset(rong, cao, 0, ngang ? 16 : cao * .018, rong, cao); ve(); };
  const dat = () => { const d = nen / G.p, c = Math.cos(G.y), O = cao > 500 && rong < 700 ? 5.4 : 7.2; may.position.set(Math.sin(G.x) * c * d, O + Math.sin(G.y) * d, Math.cos(G.x) * c * d); may.lookAt(0, O, 0); };
  let dangChay = false, canVe = false; const ve = () => { canVe = true; chay(); }, chay = () => { if (!dangChay) { dangChay = true; truocD = performance.now(); requestAnimationFrame(khung); } }; let truocD = 0;
  function khung(n) {
    const dt = Math.min(50, n - truocD); truocD = n; let con = false;
    for (const T of TO) if (T.di) { const p = (n - T.di.luc) / T.di.lau; if (p < 0) { con = true; continue; } T.t = T.di.a + (T.di.b - T.di.a) * em(Math.min(1, p)); if (p >= 1) { T.t = T.di.b; T.di = null; } uon(T); con = canVe = true; }
    if (G.dich) { const p = Math.min(1, (n - G.dich.luc) / G.dich.lau), e = 1 - Math.pow(1 - p, 3); G.x = G.dich.a[0] + (G.dich.b[0] - G.dich.a[0]) * e; G.y = G.dich.a[1] + (G.dich.b[1] - G.dich.a[1]) * e; G.p = G.dich.a[2] + (G.dich.b[2] - G.dich.a[2]) * e; if (p >= 1) G.dich = null; con = canVe = true; }
    else if (!ngon.size && (Math.abs(G.vx) > 2e-5 || Math.abs(G.vy) > 2e-5)) { G.x += G.vx * dt; G.y = kep(G.y + G.vy * dt); const f = Math.pow(.9945, dt); G.vx *= f; G.vy *= f; con = canVe = true; }
    if (canVe) { canVe = false; dat(); ren.render(canh, may); }
    if (con || canVe) requestAnimationFrame(khung); else dangChay = false;
  }
  const kep = (y) => Math.max(.03, Math.min(1.15, y)), veThang = (lau = 900) => { const v = Math.round(G.x / (2 * Math.PI)) * 2 * Math.PI; G.vx = G.vy = 0; G.dich = { a: [G.x, G.y, G.p], b: [v + THANG[0], THANG[1], 1], luc: performance.now(), lau }; chay(); }, THANG = [-.13, .2];

  // ---------- ngón tay ----------
  const ngon = new Map(), san = $('#san'), tia = new THREE.Raycaster(); let bam = null, chum = 0;
  const kc = () => { const [a, b] = [...ngon.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  san.addEventListener('pointerdown', (e) => { moAm(); san.setPointerCapture(e.pointerId); ngon.set(e.pointerId, { x: e.clientX, y: e.clientY }); G.vx = G.vy = 0; if (ngon.size === 1) { G.dich = null; bam = { x: e.clientX, y: e.clientY, t: e.timeStamp, xa: 0 }; } else { bam = null; chum = kc() / G.p; } });
  san.addEventListener('pointermove', (e) => { const c = ngon.get(e.pointerId); if (!c) return; const dx = e.clientX - c.x, dy = e.clientY - c.y; c.x = e.clientX; c.y = e.clientY; if (ngon.size === 2) { G.p = Math.max(.75, Math.min(3, kc() / chum)); ve(); return; } if (bam) { bam.xa = Math.max(bam.xa, Math.hypot(c.x - bam.x, c.y - bam.y)); if (bam.xa < 7) return; } const k = 3.5 / Math.max(360, Math.min(rong, 760)) / Math.sqrt(G.p), d = Math.max(8, e.timeStamp - (c.t || e.timeStamp - 16)); c.t = e.timeStamp; G.x -= dx * k; G.y = kep(G.y + dy * k * .8); const hm = (v, m) => Math.max(-m, Math.min(m, v)); G.vx = hm(G.vx * .5 - dx * k / d * .5, .003); G.vy = hm(G.vy * .5 + dy * k * .8 / d * .5, .0009); $('#nhac').classList.remove('hien'); ve(); });
  const nha = (e) => { const c = ngon.get(e.pointerId); if (!c) return; ngon.delete(e.pointerId); if (c.t && e.timeStamp - c.t > 90) G.vx = G.vy = 0; if (bam && e.type === 'pointerup' && bam.xa < 7 && e.timeStamp - bam.t < 450) { tia.setFromCamera({ x: e.clientX / rong * 2 - 1, y: 1 - e.clientY / cao * 2 }, may); dat(); may.updateMatrixWorld(); if (tia.intersectObjects(TO.map((T) => T.mesh), false).length || tia.intersectObject(lich, true).length) { Math.cos(G.x) > .1 ? toi2(nay === SO - 1 ? 0 : nay + 1) : veThang(); } } bam = null; chay(); };
  san.addEventListener('pointerup', nha); san.addEventListener('pointercancel', nha); san.addEventListener('wheel', (e) => { e.preventDefault(); G.p = Math.max(.75, Math.min(3, G.p * Math.exp(-e.deltaY * .0012))); ve(); }, { passive: false });
  addEventListener('gesturestart', (e) => e.preventDefault()); addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === ' ') $('#sau').click(); if (e.key === 'ArrowLeft') $('#truoc').click(); if (e.key === 'Escape') dong(); });
  const quayVe = () => { if (Math.abs(Math.sin(G.x / 2)) > .42 || G.p > 1.5) veThang(700); };
  $('#truoc').onclick = () => { moAm(); quayVe(); toi2(nay - 1); }; $('#sau').onclick = () => { moAm(); quayVe(); toi2(nay === SO - 1 ? 0 : nay + 1); };
  $('#ve').onclick = (e) => { if (history.length > 1 && /\/home\//.test(document.referrer)) { e.preventDefault(); history.back(); } };

  // ---------- xem gần: tờ lịch phẳng, phóng to bằng hai ngón ----------
  const to = $('#to'), hinh = to.querySelector('img'), Z = { k: 1, x: 0, y: 0, k0: 1 }; const tay = new Map(); let goc2 = null, chamCu = 0;
  const datZ = () => { const w = hinh.w0 * Z.k, h = hinh.h0 * Z.k; Z.x = w <= rong ? (rong - w) / 2 : Math.min(12, Math.max(rong - w - 12, Z.x)); Z.y = h <= cao ? (cao - h) / 2 : Math.min(12, Math.max(cao - h - 12, Z.y)); hinh.style.transform = `translate(${Z.x}px,${Z.y}px) scale(${Z.k})`; to.classList.toggle('to2', Z.k > 1.05); };
  const khitZ = () => { const s = Math.min((rong - 12) / 210, (cao - 20) / 150); hinh.w0 = 210 * s; hinh.h0 = 150 * s; hinh.style.width = hinh.w0 + 'px'; hinh.style.height = hinh.h0 + 'px'; Z.k = 1; datZ(); };
  const moTo = async (k) => { to.classList.add('mo'); khitZ(); hinh.style.opacity = .25; try { const u = await lay(k); if (k === nay) { hinh.src = u; hinh.alt = tenTo(k); } } catch (e) { /* mạng yếu: đóng rồi mở lại */ } hinh.style.opacity = 1; };
  const dong = () => to.classList.remove('mo'); $('#gan').onclick = () => { moAm(); moTo(nay); }; to.querySelector('button').onclick = dong;
  to.addEventListener('pointerdown', (e) => { if (e.target.tagName === 'BUTTON') return; to.setPointerCapture(e.pointerId); tay.set(e.pointerId, { x: e.clientX, y: e.clientY }); const A = [...tay.values()]; goc2 = A.length === 2 ? { d: Math.hypot(A[0].x - A[1].x, A[0].y - A[1].y), k: Z.k, mx: (A[0].x + A[1].x) / 2, my: (A[0].y + A[1].y) / 2, x: Z.x, y: Z.y } : { x0: e.clientX, y0: e.clientY, x: Z.x, y: Z.y, t: e.timeStamp }; });
  to.addEventListener('pointermove', (e) => { const c = tay.get(e.pointerId); if (!c || !goc2) return; c.x = e.clientX; c.y = e.clientY; const A = [...tay.values()]; if (A.length === 2 && goc2.d) { const k = Math.max(1, Math.min(5, goc2.k * Math.hypot(A[0].x - A[1].x, A[0].y - A[1].y) / goc2.d)), mx = (A[0].x + A[1].x) / 2, my = (A[0].y + A[1].y) / 2; Z.x = mx - (goc2.mx - goc2.x) * k / goc2.k; Z.y = my - (goc2.my - goc2.y) * k / goc2.k; Z.k = k; datZ(); } else if (A.length === 1 && !goc2.d && Z.k > 1.02) { Z.x = goc2.x + c.x - goc2.x0; Z.y = goc2.y + c.y - goc2.y0; datZ(); } });
  const buong = (e) => { const c = tay.get(e.pointerId); if (!c) return; tay.delete(e.pointerId); if (goc2 && !goc2.d && e.type === 'pointerup') { const dx = e.clientX - goc2.x0, dy = e.clientY - goc2.y0; if (Z.k <= 1.02 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { const k = nay + (dx < 0 ? 1 : -1); if (k >= 0 && k < SO) { toi2(k); moTo(k); } } else if (Math.hypot(dx, dy) < 9) { if (e.timeStamp - chamCu < 320) { if (Z.k > 1.05) Z.k = 1; else { Z.x = e.clientX - (e.clientX - Z.x) * 2.6; Z.y = e.clientY - (e.clientY - Z.y) * 2.6; Z.k = 2.6; } datZ(); chamCu = 0; } else chamCu = e.timeStamp; } } const A = [...tay.entries()]; goc2 = A.length ? { x0: A[0][1].x, y0: A[0][1].y, x: Z.x, y: Z.y, t: 0 } : null; };
  to.addEventListener('pointerup', buong); to.addEventListener('pointercancel', buong);

  // ---------- mở màn: bìa dựng trên bàn, máy quay vòng từ bên cạnh tới chính diện ----------
  addEventListener('resize', () => { coMan(); if (to.classList.contains('mo')) khitZ(); danhDau(); }); san.addEventListener('webglcontextlost', () => location.reload());
  const dau = Math.max(0, Math.min(12, +new URLSearchParams(location.search).get('thang') || 0)); nay = dau; TO.forEach((T) => { T.t = T.k < dau ? 1 : 0; uon(T); });
  coMan(); danhDau();
  (async () => { for (let l = 0; l < 3 && !TO[dau].co; l++) try { await lay(dau); } catch (e) { $('#cho').textContent = 'mạng đang yếu, đang thử lại…'; } $('#cho').classList.add('xong'); veThang(1900); setTimeout(() => { if (nay === dau) $('#nhac').classList.add('hien'); }, 1700); setTimeout(() => $('#nhac').classList.remove('hien'), 9000); for (let i = 1; i <= SO; i++) try { await lay((dau + i) % SO); } catch (e) { /* lúc lật tới sẽ gọi lại */ } })();
  window.LICH = { G, TO, ve, toi: toi2, get nay() { return nay; } };
})();
