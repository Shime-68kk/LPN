// Âm thanh của shop: nhạc nền (Kevin MacLeod, CC BY 4.0) và tiếng vật thật (kho CC0), xem am/GHI-CONG.md.
// iPhone chỉ cho phát tiếng sau một cái chạm, nên AM.mo() phải gọi trong lúc chạm. Nút "tắt nhạc" chỉ tắt nhạc, nhớ lại cho lần sau.
(() => {
  const AC = window.AudioContext || window.webkitAudioContext, OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, $ = (q) => document.querySelector(q), V = '1';
  // bpm: nhịp; doan: số phách của cú nảy rồi của từng lần đổi mẫu (tổng tròn ô nhịp, để nắp bật đúng phách mạnh); lap: số phách một vòng nhạc
  const BAI = { 1: { ten: 'Paradise Found', bpm: 105, doan: [4, 1.5, 1.5, 1, 1.5, 1.5, 1], lap: 128 }, 2: { ten: 'Carpe Diem', bpm: 96, doan: [4, 1.5, 1.5, 1, 1.5, 1.5, 1], lap: 128 }, 3: { ten: 'Vivacity', bpm: 142, doan: [4, 2, 2, 2, 2, 2, 2], lap: 160 } };
  const so = BAI[new URLSearchParams(location.search).get('nhac')] ? new URLSearchParams(location.search).get('nhac') : '1', B = BAI[so], VAO = 1.2; // giây thứ 1,2 trong tệp là chỗ nhạc bùng lên
  let ac = null, nen = null, nhac = null, tong = null, tat = false, can = null, muc = .3; const KHO = {}; try { tat = localStorage.getItem('vo-nhac') === '0'; } catch (e) { /* bỏ qua */ }
  const giai = (b) => new Promise((ok, no) => { const p = new OC(1, 1, 44100).decodeAudioData(b, ok, no); if (p && p.catch) p.catch(no); });
  const tai = (k) => KHO[k] || (KHO[k] = fetch(`am/${k}.mp3?v=${V}`).then((r) => r.ok ? r.arrayBuffer() : Promise.reject()).then(giai).then((b) => { KHO[k].b = b; return b; }).catch(() => { delete KHO[k]; return null; }));
  const TEN = ['tach', 'roi', 'cop', 'cop2', 'nuoc', 'nuoc2', 'vuta', 'vutb', 'vutc', 'mo', 'dong', 'cam', 'moc', 'gio', 'chuong', 'ky'];
  const AM = window.AM = { bai: B, chay: () => !!ac && ac.state === 'running', tai: () => Promise.all([tai('nhac' + so), ...TEN.map(tai)]),
    mo() { if (!AC) return false; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* máy cũ */ } if (!ac) { ac = new AC(); tong = ac.createDynamicsCompressor(); tong.threshold.value = -8; tong.ratio.value = 4; tong.connect(ac.destination); nen = ac.createGain(); nen.gain.value = 0; nen.connect(tong); } if (ac.state !== 'running') ac.resume().catch(() => 0); return true; },
    // chờ máy phát tiếng chạy thật (iPhone mất vài chục phần nghìn giây), tối đa 1/4 giây
    san: () => new Promise((ok) => { const a = performance.now(), t = ac ? ac.currentTime : 0, b = () => (!ac || performance.now() - a > 250 || (ac.state === 'running' && ac.currentTime > t) ? ok() : setTimeout(b, 8)); b(); }), tre: () => Math.min(.3, (ac && ac.state === 'running' && ac.outputLatency) || 0),
    // tiếng vật: to (0..1), sau (giây nữa), cao (giọng), kenh (-1..1)
    keu(k, { to = 1, sau = 0, cao = 1, kenh = 0 } = {}) { if (!AM.chay()) return; const gio = ac.currentTime + sau, ra = (b) => { if (!b || ac.currentTime > gio + .25) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = cao; g.gain.value = to; s.connect(g); if (kenh && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = kenh; g.connect(p); p.connect(tong); } else g.connect(tong); s.start(Math.max(ac.currentTime, gio)); }; KHO[k] && KHO[k].b ? ra(KHO[k].b) : tai(k).then(ra); },
    // nhạc: chỗ bùng rơi đúng sau `sau` giây nữa; tải chậm thì vào giữa bài cho khớp nhịp
    nhac({ sau = 0, to = .8 } = {}) { if (!AM.chay() || nhac || can) return; muc = to; const T = ac.currentTime + sau, l = can = {}; tai('nhac' + so).then((b) => { if (!b) { can = null; return; } if (can !== l || nhac) return; const s = nhac = ac.createBufferSource(); AM.dangNhac = true; s.buffer = b; s.loop = true; s.loopStart = VAO; s.loopEnd = Math.min(b.duration, VAO + B.lap * 60 / B.bpm); const t = ac.currentTime + .01; let o = VAO + (t - T); if (o >= s.loopEnd) o = VAO + (o - VAO) % (s.loopEnd - VAO); s.connect(nen); if (o < 0) s.start(t - o, 0); else s.start(t, o); nen.gain.setValueAtTime(tat ? 0 : to, t); }); },
    muc(to, giay = 1.5) { muc = to; if (!ac) return; const t = ac.currentTime, g = nen.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(tat ? 0 : to, t + giay); },
    // nhạc nền khi vào shop không qua màn ra mắt: nhẹ dần lên từ đoạn đầu
    nenShop() { if (nhac || tat || !AM.mo()) return; AM.san().then(() => { if (!AM.chay() || nhac) return; AM.nhac({ sau: 0, to: 0 }); tai('nhac' + so).then(() => setTimeout(() => AM.muc(NHO, 2.5), 30)); }); } };
  const NHO = AM.NHO = .26;
  const nut = $('#amthanh'), ve = () => { nut.classList.toggle('tat', tat); nut.querySelector('span').textContent = tat ? 'bật nhạc' : 'tắt nhạc'; }; ve();
  nut.onclick = () => { tat = !tat; try { localStorage.setItem('vo-nhac', tat ? '0' : '1'); } catch (e) { /* bỏ qua */ } ve(); AM.mo(); if (!tat && !nhac) AM.nenShop(); else AM.muc(tat ? muc : NHO, .35); };
  // cái chạm đầu tiên: mở khoá tiếng; vào thẳng shop thì nhạc nền lên khẽ (trừ lúc đang xem đơn)
  const cham = (e) => { if (e.target.closest && e.target.closest('#amthanh,#ve')) return; AM.mo(); if (!document.getElementById('rm') && !document.documentElement.classList.contains('rm0') && !document.querySelector('#tam.mo') && !nhac) AM.nenShop(); }; addEventListener('pointerup', cham, true); addEventListener('touchend', cham, { capture: true, passive: true });
  addEventListener('load', () => setTimeout(AM.tai, 1500));
  const im = () => { if (ac && ac.state === 'running') ac.suspend().catch(() => 0); }, lai = () => { if (ac && !document.hidden && ac.state !== 'running' && ac.state !== 'closed') ac.resume().catch(() => 0); }; document.addEventListener('visibilitychange', () => (document.hidden ? im() : lai())); addEventListener('pagehide', im); addEventListener('pageshow', lai);
})();
