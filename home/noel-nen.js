'use strict';
// Khi trang chủ đã nhuộm màu Giáng sinh (home/noel.js) thì cốt truyện, Tiệm Sâu, lịch, tiện ích khoác cùng áo. Gắn ngay sau <body> để không loé màu cũ.
(() => {
  const lay = (k) => { try { return localStorage.getItem('lpn:noel26' + k) || (sessionStorage.getItem('thu-noel') && sessionStorage.getItem('thu-lpn:noel26' + k)); } catch (e) { return null; } }, xong = +lay('') || 0; // giải xong rồi thì áo này còn ở lại hai ngày
  if (!(xong || lay('-mau')) || Date.now() > (xong ? Math.max(Date.parse('2026-12-26T00:00:00+07:00'), xong + 48 * 3600e3) : Date.parse('2027-01-03T00:00:00+07:00'))) return;
  const goc = document.currentScript.src.replace(/noel-nen\.js.*$/, ''), b = document.body; b.classList.add('noel', 'sang', 'noel-trang', 'night'); new MutationObserver(() => { if (!b.classList.contains('night')) b.classList.add('night'); }).observe(b, { attributes: true, attributeFilter: ['class'] }); /* nền đỏ sẫm nên luôn dùng bộ chữ ban đêm */ b.style.setProperty('--nb-giay', `url(${goc}noel/giay.webp?v=5)`); document.documentElement.style.background = '#3A0A1A'; const mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.content = '#5C1229';
  addEventListener('DOMContentLoaded', () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const q = document.createElement('canvas'); q.className = 'nb-tuyet'; b.append(q); const x = q.getContext('2d'), F = Array.from({ length: 30 }, (_, i) => ({ x: Math.random(), y: Math.random(), r: 1 + (i % 4) * 0.7, v: 14 + (i % 4) * 9, p: i })); let t0 = performance.now(); const z = () => { q.width = innerWidth; q.height = innerHeight; }; z(); addEventListener('resize', z);
    const f = (now) => { requestAnimationFrame(f); if (document.hidden || now - t0 < 32) return; const dt = Math.min(0.08, (now - t0) / 1000); t0 = now; x.clearRect(0, 0, q.width, q.height); x.fillStyle = '#FFF8F2'; for (const h of F) { h.y += h.v * dt / q.height; if (h.y > 1.02) { h.y = -0.02; h.x = Math.random(); } x.globalAlpha = 0.28 + (h.p % 3) * 0.13; x.beginPath(); x.arc(h.x * q.width + Math.sin(now * 0.0006 + h.p) * 12, h.y * q.height, h.r, 0, 7); x.fill(); } }; requestAnimationFrame(f);
  });
})();
