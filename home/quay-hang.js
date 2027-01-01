'use strict';
// Quầy hàng mới trên trang chủ: mái hiên sọc, vỏ tai nghe xoay hoá lần lượt thành mẫu khác; bấm vào thì mở màn ra mắt (story/vo-tai-nghe/?ramat).
// Chỉ hiện trên máy Lệ Thủy từ lúc MO tới hết DEN, và tắt khi em đã đặt hàng. Xem thử trên máy nào cũng được: home/?bao=vo (nhớ trong thẻ đang mở).
// Hình xoay xuất từ mô hình thật: ~/Documents/vo-tai-nghe/xem/khung-quay.mjs.
(() => {
  const MO = Date.parse('2027-01-01T21:45:00+07:00'), DEN = Date.parse('2027-01-16T00:00:00+07:00'), V = '2'; // anh Quang cho mở cho Lệ Thủy tối 1/1/2027
  const ls = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  let thu = false; try { if (new URLSearchParams(location.search).get('bao') === 'vo') sessionStorage.setItem('thu-vo', '1'); thu = sessionStorage.getItem('thu-vo') === '1'; } catch (e) { /* bỏ qua */ }
  const daDat = () => { try { return (JSON.parse(ls('vo-gio')) || {}).dat.length > 0; } catch (e) { return false; } };
  const anh = ls('lpn:who') === 'quang' && Date.now() < DEN; // máy anh Quang luôn thấy, để xem trước
  if (!thu && !anh && !(MO && Date.now() >= MO && Date.now() < DEN && ls('lpn:who') === 'thuy' && !daDat())) return;
  const cho = document.getElementById('story-card'); if (!cho) return;
  const st = document.createElement('style'); st.textContent = `
.quay { position: relative; display: block; margin: 20px 0 16px; height: 226px; color: #2B2140; text-decoration: none; -webkit-tap-highlight-color: transparent; font-family: 'Patrick Hand', 'Be Vietnam Pro', cursive; filter: drop-shadow(0 10px 18px rgba(120, 50, 85, .2)); }
.quay.cho { visibility: hidden; }
.quay:active { transform: scale(.985); }
.quay .q-san { position: absolute; inset: 20px 7px 0; border-radius: 0 0 24px 24px; overflow: hidden; background: radial-gradient(58% 60% at 28% 42%, rgba(255, 255, 255, .5), transparent 72%), linear-gradient(#F2E3E9 52%, #FAEAF2 88%); }
.quay img, .quay video { position: absolute; left: -13px; bottom: -8px; width: 192px; height: auto; -webkit-mask: radial-gradient(closest-side, #000 80%, transparent 99%); mask: radial-gradient(closest-side, #000 80%, transparent 99%); }
.quay video { opacity: 0; } .quay video.chay { opacity: 1; } .quay video::-webkit-media-controls { display: none !important; }
.quay .q-chu { position: absolute; left: 176px; right: 8px; top: 62px; z-index: 1; }
.quay b { display: block; font-weight: 400; font-size: 44px; line-height: .98; color: #C23A5C; }
.quay b i { display: inline-block; font-style: normal; white-space: pre; }
.quay .q-phu { display: block; margin-top: 8px; font-size: 19px; line-height: 1.15; }
.quay .q-di { display: inline-flex; align-items: center; gap: 6px; margin-top: 4px; font-size: 20px; text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1.5px; }
.quay svg { fill: none; stroke: none; stroke-width: 1; flex: none; }
.quay .q-di svg { width: 30px; height: 16px; stroke: #2B2140; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; animation: qMui 1.5s ease-in-out infinite; }
.quay .q-mai { position: absolute; left: 0; right: 0; top: 0; width: 100%; height: 58px; z-index: 2; overflow: visible; transform-origin: 50% 0; }
.quay .q-mai g { transform-box: fill-box; transform-origin: 50% 0; animation: qDua 3.6s ease-in-out infinite; animation-delay: calc(var(--i) * -.33s); }
@keyframes qDua { 50% { transform: scaleY(1.05) skewX(.7deg); } }
@keyframes qMui { 50% { transform: translateX(6px); } }
.quay.vao .q-mai { animation: qMai .9s cubic-bezier(.3, 1.5, .5, 1) both; } @keyframes qMai { from { transform: scaleY(0); } 55% { transform: scaleY(1.16); } }
.quay.vao .q-san { animation: qSan .5s .12s ease-out both; } @keyframes qSan { from { clip-path: inset(0 0 100% 0 round 0 0 24px 24px); } to { clip-path: inset(0 0 0 0 round 0 0 24px 24px); } }
.quay.vao img { animation: qRoi .85s .5s cubic-bezier(.3, 1.5, .5, 1) both; } @keyframes qRoi { from { transform: translateY(-190px) scale(.96, 1.06); } 60% { transform: translateY(5px) scale(1.05, .94); } }
.quay.vao b i { animation: qChu .6s cubic-bezier(.2, 1.7, .4, 1) both; animation-delay: calc(.8s + var(--i) * .045s); } @keyframes qChu { from { opacity: 0; transform: translateY(26px) rotate(10deg) scale(.5); } }
.quay.vao .q-phu, .quay.vao .q-di { animation: qHien .6s 1.35s ease-out both; } @keyframes qHien { from { opacity: 0; transform: translateY(8px); } }
body.night .quay { filter: drop-shadow(0 0 26px rgba(255, 170, 190, .28)); }
.q-loang { position: fixed; inset: 0; z-index: 60; background: #E5EFE3; clip-path: circle(0 at var(--x) var(--y)); transition: clip-path .5s cubic-bezier(.5, 0, .3, 1); } .q-loang.di { clip-path: circle(150vmax at var(--x) var(--y)); }
@media (max-width: 359px) { .quay video { opacity: 0; } .quay video.chay { opacity: 1; } .quay video::-webkit-media-controls { display: none !important; }
.quay .q-chu { left: 150px; } .quay b { font-size: 37px; } .quay img, .quay video { left: -24px; } }
@media (prefers-reduced-motion: reduce) { .quay *, .quay.vao * { animation: none !important; } }`; document.head.append(st);
  // mái hiên vẽ tay: mười vạt vải so le đậm nhạt, mép vạt tròn hơi lệch nhau
  const K = 10, R = 353 / K, mai = Array.from({ length: K }, (_, i) => { const a = i * R, b = a + R, h = 41 + [0, 2, -1, 1, 2, -1, 0, 2, -1, 1][i], t = 7 - 4 * Math.sin((i + .5) / K * Math.PI); return `<g style="--i:${i}"><path d="M${(a + 8 - i * 1.6).toFixed(1)} ${t.toFixed(1)} L${(b + 6.4 - i * 1.6).toFixed(1)} ${t.toFixed(1)} L${b.toFixed(1)} ${h - 9} C${(b - 1).toFixed(1)} ${h + 8} ${(a + 2).toFixed(1)} ${h + 9} ${a.toFixed(1)} ${h - 9} Z" fill="${i % 2 ? '#FFF6EC' : '#FF8FA9'}"/><path d="M${a.toFixed(1)} ${h - 9} C${(a + 2).toFixed(1)} ${h + 9} ${(b - 1).toFixed(1)} ${h + 8} ${b.toFixed(1)} ${h - 9} C${(b - 4).toFixed(1)} ${h - 3} ${(a + 4).toFixed(1)} ${h - 3} ${a.toFixed(1)} ${h - 9} Z" fill="${i % 2 ? '#F1DCCB' : '#E96F8D'}" opacity=".75"/></g>`; }).join('');
  const a = document.createElement('a'); a.className = 'quay cho'; a.href = '../story/vo-tai-nghe/?ramat=1'; a.setAttribute('aria-label', 'Hàng mới về: vỏ tai nghe hai bé'); let n = 0;
  a.innerHTML = `<span class="q-san"><img alt="" width="192" height="211" src="quay/dung.webp?v=${V}"></span><svg class="q-mai" viewBox="0 0 353 58" preserveAspectRatio="none" aria-hidden="true"><path d="M4 33 C90 47 260 47 349 33 L345 51 C250 60 100 60 8 51 Z" fill="#7A3A55" opacity=".13"/><path d="M8 6 L345 6 L352 30 L1 30 Z" fill="#FFC2CE"/>${mai}<path d="M7 5.500 C90 1.500 262 1.200 346 5" stroke="#C4506E" stroke-width="3" stroke-linecap="round" fill="none"/></svg><span class="q-chu"><b>${'Hàng mới|về rồi'.split('|').map((d) => [...d].map((c) => `<i style="--i:${n++}">${c}</i>`).join('')).join('<br>')}</b><span class="q-phu">Vỏ tai nghe hai bé</span><span class="q-di">vào xem<svg viewBox="0 0 30 16" aria-hidden="true"><path d="M2 8.600C9 7.300 18 7.100 26.500 7.900M20.500 2.300C22.800 4.600 24.800 6.400 27.300 7.900 24.700 9.300 22.300 11.200 20.300 13.800"/></svg></span></span>`;
  cho.before(a);
  // đợi màn khoá, thông báo chương mới, màn Giáng sinh đi hết rồi quầy mới dựng lên
  const ban = () => document.documentElement.classList.contains('need-lock') || ['news', 'tram'].some((i) => { const e = document.getElementById(i); return e && !e.hidden; }) || document.querySelector('.nb-man'), dung = setInterval(() => { if (ban() || document.hidden) return; clearInterval(dung); a.classList.replace('cho', 'vao'); setTimeout(() => a.classList.remove('vao'), 2600); }, 250);
  // hình xoay nặng hơn nên tải sau, xong mới thay ảnh đứng; nạp sẵn vài mẫu cho màn ra mắt khỏi chờ
  const sau = () => setTimeout(() => { const v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.disablePictureInPicture = true; v.addEventListener('playing', () => { v.classList.add('chay'); a.querySelector('img').style.opacity = 0; }); a.querySelector('.q-san').append(v); let phim = null, hen = 0, lan = 0;
    const phat = () => { if (!document.hidden) v.play().catch(() => 0); }, nap = () => { v.classList.remove('chay'); a.querySelector('img').style.opacity = 1; if (v.src) URL.revokeObjectURL(v.src); v.src = URL.createObjectURL(phim); phat(); };
    // quay lại từ trang khác hoặc mở lại app: phim có thể đứng hình dù máy báo đang phát, nên dừng rồi phát lại; vẫn đứng thì nạp lại
    const danhThuc = () => { if (document.hidden || !phim) return; v.pause(); phat(); const t = v.currentTime; clearTimeout(hen); hen = setTimeout(() => { if (document.hidden) return; if (v.currentTime !== t) { lan = 0; return; } nap(); if (lan++ < 2) hen = setTimeout(danhThuc, 1500); }, 900); };
     fetch(`quay/xoay.mp4?v=${V}`).then((r) => r.ok ? r.blob() : Promise.reject()).then((b) => { phim = new Blob([b], { type: 'video/mp4' }); nap(); document.addEventListener('visibilitychange', danhThuc); addEventListener('pageshow', (e) => { if (e.persisted) danhThuc(); }); }).catch(() => 0); /* iPhone không phát được mp4 từ web này nếu gọi thẳng (không trả theo đoạn), nên tải trọn rồi phát */ setTimeout(() => ['am.js?v=2', 'ra-mat.js?v=4', 'mau.js?v=17', 'mau/5.bin?v=7', 'am/nhac1.mp3?v=1', 'am/cop.mp3?v=1', 'mau/6.bin?v=9', 'mau/12-1.gz?v=1', 'mau/1.bin?v=7'].reduce((p, f) => p.then(() => fetch('../story/vo-tai-nghe/' + f, { priority: 'low' })).then((r) => r.arrayBuffer()).catch(() => 0), Promise.resolve()), 2500); }, 900);
  if (document.readyState === 'complete') sau(); else addEventListener('load', sau);
  a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); const r = a.getBoundingClientRect(), d = document.createElement('div'); d.className = 'q-loang'; d.style.setProperty('--x', r.left + 84 + 'px'); d.style.setProperty('--y', r.top + 124 + 'px'); document.body.append(d); void d.offsetWidth; d.classList.add('di'); setTimeout(() => { location.href = a.href; }, 430); setTimeout(() => d.remove(), 6000); });
  addEventListener('pageshow', (e) => { if (!e.persisted) return; document.querySelectorAll('.q-loang').forEach((d) => d.remove()); if (!thu && !anh && daDat()) a.remove(); });
})();
