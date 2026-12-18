'use strict';
// Lá thư rủ Thủy thu giọng kể cho "Đêm dài nhất năm" (Giáng sinh 2026).
// Chỉ hiện trên máy của Thủy (lpn:who = thuy), sau màn khoá. Bấm "Mình làm nhé" thì mở trang thu
// và từ đó không hiện nữa; bấm "Để lát nữa" thì lần mở web sau hiện lại.
// Xem thử trên máy nào cũng được, không đánh dấu: home/?bao=giong.
// Lời thư: nháp Claude viết theo ý anh Quang.
(() => {
  const DEN = Date.parse('2027-01-15T00:00:00+07:00');
  const qs = (() => { try { return new URLSearchParams(location.search); } catch (e) { return new URLSearchParams(); } })();
  const XEM_THU = qs.get('bao') === 'giong';
  const docSeen = () => { try { return JSON.parse(localStorage.getItem('lpn:news')) || {}; } catch (e) { return {}; } };
  const danhDau = () => { try { const s = docSeen(); s.giong = Date.now(); localStorage.setItem('lpn:news', JSON.stringify(s)); } catch (e) { /* bỏ qua */ } };
  const laThuy = () => { try { return localStorage.getItem('lpn:who') === 'thuy' && localStorage.getItem('lpn:preview') !== '1'; } catch (e) { return false; } };
  const hoan = () => { try { return sessionStorage.getItem('lpn:giong-hoan') === '1'; } catch (e) { return false; } };

  const LOI = [
    'Gửi Thủy,',
    'Cuốn sách “Đêm dài nhất năm” anh làm cho em đang phải mượn giọng một người lạ để kể chuyện.',
    'Anh muốn người kể là em.',
    'Giáng sinh này, em cùng anh làm nốt cuốn sách nhé?',
    'Em chỉ cần nghe giọng mẫu từng câu, rồi đọc lại theo cách của em. Thu dở thoát ra vẫn còn nguyên, câu nào chưa ưng thì thu lại bao nhiêu lần cũng được.',
  ];
  const CSS = `
.tg { position: fixed; inset: 0; z-index: 40; display: flex; align-items: center; justify-content: center; padding: 20px;
  background: rgba(12, 9, 20, .72); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); animation: tg-hien .5s ease-out both; }
@keyframes tg-hien { from { opacity: 0; } }
.tg-giay { width: min(440px, 100%); max-height: 88vh; overflow: auto; background: #efe3c8; color: #3a2a22; border-radius: 6px 10px 8px 9px;
  padding: 26px 24px 20px; box-shadow: 0 18px 50px rgba(0, 0, 0, .5), inset 0 0 50px rgba(150, 110, 70, .22);
  font: 19px/1.6 'Patrick Hand', 'Be Vietnam Pro', cursive; animation: tg-len .6s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes tg-len { from { transform: translateY(24px) rotate(-1deg); opacity: 0; } }
.tg-giay p { margin: 0 0 10px; }
.tg-giay p:first-child { font-size: 21px; }
.tg-giay .tg-hoi { color: #b8405f; font-size: 21px; }
.tg-ky { text-align: right; margin: 14px 0 18px; color: #6a5444; }
.tg-nut { display: flex; gap: 10px; justify-content: flex-end; flex-wrap: wrap; }
.tg-nut button { font: 17px 'Be Vietnam Pro', system-ui, sans-serif; border-radius: 22px; padding: 10px 18px; border: 1.5px solid rgba(58, 42, 34, .3); background: transparent; color: #5a4636; }
.tg-nut .tg-mo { background: #b8405f; border-color: #b8405f; color: #fff4f6; font-weight: 600; }
`;
  window.THUGIONG = {
    onClose: null, open: false,
    show() {
      if (this.open || document.documentElement.classList.contains('need-lock')) return false;
      if (!XEM_THU && (Date.now() > DEN || !laThuy() || docSeen().giong || hoan())) return false;
      if (!document.getElementById('tg-css')) { const st = document.createElement('style'); st.id = 'tg-css'; st.textContent = CSS; document.head.appendChild(st); }
      const g = document.createElement('div'); g.className = 'tg'; g.setAttribute('role', 'dialog');
      const giay = document.createElement('div'); giay.className = 'tg-giay';
      LOI.forEach((s, i) => { const p = document.createElement('p'); p.textContent = s; if (i === 3) p.className = 'tg-hoi'; giay.appendChild(p); });
      const ky = document.createElement('p'); ky.className = 'tg-ky'; ky.textContent = '— anh Quang'; giay.appendChild(ky);
      const nut = document.createElement('div'); nut.className = 'tg-nut';
      const sau = document.createElement('button'); sau.textContent = 'Để lát nữa';
      const mo = document.createElement('button'); mo.className = 'tg-mo'; mo.textContent = 'Mình làm nhé';
      nut.append(sau, mo); giay.appendChild(nut); g.appendChild(giay); document.body.appendChild(g); this.open = true;
      const dong = () => { g.style.transition = 'opacity .4s'; g.style.opacity = '0'; setTimeout(() => { g.remove(); this.open = false; if (typeof this.onClose === 'function') this.onClose(); }, 400); };
      sau.onclick = () => { if (!XEM_THU) { try { sessionStorage.setItem('lpn:giong-hoan', '1'); } catch (e) { /* bỏ qua */ } } dong(); };
      mo.onclick = () => { if (!XEM_THU) danhDau(); location.assign('../story/dem-dai/giong.html'); };
      return true;
    },
  };
})();
