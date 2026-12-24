'use strict';
// Lá thư rủ Thủy thu giọng kể cho "Đêm dài nhất năm" (Giáng sinh 2026) + ô "Giọng kể của em" dưới thẻ cốt truyện.
// - Máy Thủy: thư tự hiện mỗi lần mở web (sau màn khoá) cho tới khi Thủy bấm "Gửi cho anh" ở trang thu
//   (Firebase diary/_giong/_xong). Đã thu được vài câu thì thư ghi số câu và nút thành "Thu tiếp".
// - Máy anh Quang: thấy đúng lá thư ấy một lần để xem Thủy thấy gì (xem lại: home/?bao=giong),
//   ô dưới thẻ Noel ghi "Giọng kể của Thủy" và số câu Thủy đã thu.
// - Ô dưới thẻ Noel luôn có trên cả hai máy, lỡ bỏ qua thư vẫn vào được trang thu.
// Lời thư: nháp Claude viết theo ý anh Quang.
(() => {
  const DEN = Date.parse('2027-01-16T00:00:00+07:00'); // 25/12 anh Quang mở lại: sách có thêm trang thứ chín, mời Thủy thu lời kể
  const DS = 'https://yeult-diary-default-rtdb.asia-southeast1.firebasedatabase.app/diary/_giong.json?shallow=true';
  const TONG = 129; // số câu trong am/ke/kich-ban.json
  const qs = (() => { try { return new URLSearchParams(location.search); } catch (e) { return new URLSearchParams(); } })();
  const XEM_THU = qs.get('bao') === 'giong';
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  const GIA = XEM_THU && /^(thuy|quang)$/.test(qs.get('ai') || '') ? qs.get('ai') : ''; // xem thử như máy ai: home/?bao=giong&ai=thuy
  const ai = () => GIA || (ls('lpn:preview') === '1' ? '' : ls('lpn:who') || '');
  const tt = () => { try { return JSON.parse(ls('lpn:giong:tt')) || {}; } catch (e) { return {}; } }; // { n: số câu đã thu, xong: đã bấm gửi }
  const hoan = () => { try { return sessionStorage.getItem('lpn:giong-hoan') === '1'; } catch (e) { return false; } };
  const LINK = '../story/dem-dai/giong.html';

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
.tg-giay .tg-da { color: #6a5444; font-size: 18px; }
.tg-ky { text-align: right; margin: 14px 0 18px; color: #6a5444; }
.tg-nut { display: flex; gap: 10px; justify-content: flex-end; flex-wrap: wrap; }
.tg-nut button { font: 17px 'Be Vietnam Pro', system-ui, sans-serif; border-radius: 22px; padding: 10px 18px; border: 1.5px solid rgba(58, 42, 34, .3); background: transparent; color: #5a4636; }
.tg-nut .tg-mo { background: #b8405f; border-color: #b8405f; color: #fff4f6; font-weight: 600; }
.tg-o { display: flex; align-items: center; gap: 12px; margin: 10px 0 0; padding: 12px 16px; border-radius: 18px; text-decoration: none;
  background: #efe3c8; color: #3a2a22; box-shadow: 0 6px 18px rgba(20, 12, 30, .18), inset 0 0 30px rgba(150, 110, 70, .2); }
.tg-o:active { transform: scale(.985); }
.tg-o .tg-o-chu { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.tg-o b { font: 600 17px 'Fraunces', Georgia, serif; }
.tg-o small { font: 15px 'Patrick Hand', 'Be Vietnam Pro', cursive; color: #6a5444; }
.tg-o .tg-vach { height: 5px; border-radius: 4px; background: rgba(58, 42, 34, .12); overflow: hidden; margin-top: 4px; }
.tg-o .tg-vach i { display: block; height: 100%; background: linear-gradient(90deg, #c9506f, #f0a0b8); border-radius: 4px; }
.tg-o .tg-di { flex: none; font: 600 14px 'Be Vietnam Pro', system-ui, sans-serif; color: #fff4f6; background: #b8405f; border-radius: 999px; padding: 7px 13px; }
`;
  const css = () => { if (!document.getElementById('tg-css')) { const st = document.createElement('style'); st.id = 'tg-css'; st.textContent = CSS; document.head.appendChild(st); } };

  // ô "Giọng kể của em" ngay dưới thẻ Noel
  function veO() {
    if (Date.now() > DEN || !ai()) return;
    const noel = document.getElementById('story-card'); if (!noel) return;
    css();
    let o = document.getElementById('tg-o');
    if (!o) { o = document.createElement('a'); o.id = 'tg-o'; o.className = 'tg-o'; o.href = LINK; noel.insertAdjacentElement('afterend', o); }
    const { n = 0, xong } = tt(), laAnh = ai() === 'quang';
    const tieuDe = laAnh ? 'Giọng kể của Thủy' : 'Giọng kể của em';
    const phu = xong ? `Đã gửi anh ${n} câu` + (laAnh ? '' : ' · cảm ơn em') : n ? `Đã thu ${n}/${TONG} câu` : laAnh ? 'Thủy chưa thu câu nào' : 'Cùng anh làm nốt cuốn sách nhé';
    const nut = laAnh ? 'Xem' : xong ? 'Nghe lại' : n ? 'Thu tiếp' : 'Bắt đầu';
    o.innerHTML = `<span class="tg-o-chu"><b></b><small></small><span class="tg-vach"><i></i></span></span><span class="tg-di"></span>`;
    o.querySelector('b').textContent = tieuDe; o.querySelector('small').textContent = phu; o.querySelector('.tg-di').textContent = nut;
    o.querySelector('.tg-vach i').style.width = Math.min(100, (100 * n) / TONG) + '%';
  }
  // đếm số câu đã thu trên Firebase (nhẹ: chỉ lấy tên các câu), nhớ lại để lần sau hiện ngay
  async function capNhat() {
    try {
      const x = (await (await fetch(DS, { cache: 'no-store' })).json()) || {};
      ls('lpn:giong:tt', JSON.stringify({ n: Object.keys(x).filter((k) => k[0] !== '_').length, xong: !!x._xong, at: Date.now() }));
    } catch (e) { /* không có mạng: dùng số cũ */ }
    veO();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { veO(); capNhat(); }); else { veO(); capNhat(); }

  window.THUGIONG = {
    onClose: null, open: false,
    show() {
      if (this.open || document.documentElement.classList.contains('need-lock')) return false;
      const who = ai(), { n = 0, xong } = tt();
      if (!XEM_THU) {
        if (Date.now() > DEN || !who || hoan() || (document.body.classList.contains('nb-yen') && !ls('lpn:noel26'))) return false; // đang chơi dở quả châu với bốn ngọn đèn thì đừng chen vào
        if (who === 'thuy' && xong) return false; // Thủy đã gửi xong: thôi nhắc
        if (who === 'quang' && ls('lpn:giong:anh-xem')) return false; // máy anh: hiện một lần cho anh xem
        if (who !== 'thuy' && who !== 'quang') return false;
      }
      css();
      const g = document.createElement('div'); g.className = 'tg'; g.setAttribute('role', 'dialog');
      const giay = document.createElement('div'); giay.className = 'tg-giay';
      LOI.forEach((s, i) => { const p = document.createElement('p'); p.textContent = s; if (i === 3) p.className = 'tg-hoi'; giay.appendChild(p); });
      if (n && !xong) { const p = document.createElement('p'); p.className = 'tg-da'; p.textContent = `Em đã thu được ${n}/${TONG} câu rồi đó.`; giay.appendChild(p); }
      const ky = document.createElement('p'); ky.className = 'tg-ky'; ky.textContent = '— anh Quang'; giay.appendChild(ky);
      const nut = document.createElement('div'); nut.className = 'tg-nut';
      const sau = document.createElement('button'); sau.textContent = 'Để lát nữa';
      const mo = document.createElement('button'); mo.className = 'tg-mo'; mo.textContent = n && !xong ? 'Thu tiếp' : 'Mình làm nhé';
      nut.append(sau, mo); giay.appendChild(nut); g.appendChild(giay); document.body.appendChild(g); this.open = true;
      const daXem = () => { if (!XEM_THU && who === 'quang') ls('lpn:giong:anh-xem', '1'); };
      const dong = () => { g.style.transition = 'opacity .4s'; g.style.opacity = '0'; setTimeout(() => { g.remove(); this.open = false; if (typeof this.onClose === 'function') this.onClose(); }, 400); };
      // "Để lát nữa": thôi trong lần mở web này, lần mở sau thư lại hiện (ô dưới thẻ Noel thì lúc nào cũng có)
      sau.onclick = () => { if (!XEM_THU) { try { sessionStorage.setItem('lpn:giong-hoan', '1'); } catch (e) { /* bỏ qua */ } } daXem(); dong(); };
      mo.onclick = () => { daXem(); try { sessionStorage.setItem('lpn:giong-hoan', '1'); } catch (e) { /* bỏ qua */ } location.assign(LINK); };
      return true;
    },
  };
})();
