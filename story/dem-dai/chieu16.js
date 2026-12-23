'use strict';
// BA QUẢ CẦU PHÉP DỄ BẤM HƠN (cảnh đua): đầy thì to lên, có vòng sóng và chữ gọi; chạm gần đó là trúng; mải chạy quá thì đội tự tung giúp, không quả nào đầy rồi để phí.
const CH16 = { day: [0, 0, 0], lan: 0, tung: 0, noi: 0, tu: 0, id: -1 };
const CHO16 = () => (CH16.lan < 1 ? 5600 : 4200); // quả đầu tiên chờ lâu hơn cho người chơi kịp hiểu
const ban16 = () => { const T = CT.trum && CT.trum.don; return D16.cat || (T && !T.xong && T.k === 'nuot'); }; // đang có đòn khác giữ màn hình
{ const cu = chamCau16; chamCau16 = function (p) {
  if (cu(p)) { CH16.lan++; CH16.tung = performance.now(); return true; }
  const L = [0, 1, 2].filter((k) => D16.cau[k] >= 0.999); if (!L.length || ban16()) return false; // ngón cái chạm lệch: cả dải bên phải đều tính là chạm vào quả cầu gần nhất
  const g = L.sort((a, b) => dist(p, CAU16[a]) - dist(p, CAU16[b]))[0], q = CAU16[g]; if (p[0] < q[0] - 250 || Math.abs(p[1] - q[1]) > 190) return false; if (cu(q)) { CH16.lan++; CH16.tung = performance.now(); return true; } return false;
}; }
{ const cu = cau16; cau16 = function (c, now, dt) {
  const D = D16, dang = DU.phase === 'dua' && !D.cat && nhacGio() < NHIP.dai - 6.6; if (CH16.id !== D.id) Object.assign(CH16, { id: D.id, day: [0, 0, 0], lan: 0, tung: 0, noi: 0, tu: 0 });
  if (D.cauV > 0.02) [0, 1, 2].forEach((i) => { // vẽ dưới quả cầu: quầng gọi và sóng lan
    const san = D.cau[i] >= 0.999; if (!san) { CH16.day[i] = 0; return; } if (!CH16.day[i]) { CH16.day[i] = now; if (!CH16.noi) { CH16.noi = 1; noi16('Quả cầu đầy phép rồi! Chạm vào nó đi hai đứa!', 2400); } }
    const [x, y] = CAU16[i], t = now - CH16.day[i], a0 = D.cauV; c.save(); c.globalAlpha *= a0; sang(c, x, y, 210, CHIEU16[i].rgb, 0.55 + 0.25 * Math.sin(now * 0.007)); c.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) { const u = (t / 1500 + k / 3) % 1; c.strokeStyle = `rgba(${CHIEU16[i].rgb},${0.75 * (1 - u)})`; c.lineWidth = 6 * (1 - u) + 1; c.beginPath(); c.arc(x, y, 52 + 74 * u, 0, TAU16); c.stroke(); } c.restore();
  });
  cu(c, now, dt); if (D.cauV <= 0.02) return;
  const L = [0, 1, 2].filter((i) => CH16.day[i]); if (!L.length) return; const dau = L.sort((a, b) => CH16.day[a] - CH16.day[b])[0], t = now - CH16.day[dau], [x, y] = CAU16[dau];
  c.save(); c.globalAlpha *= D.cauV; // vòng chờ quanh quả cầu: chạy hết vòng thì đội tung giúp
  c.lineCap = 'round'; c.strokeStyle = 'rgba(20,8,38,.6)'; c.lineWidth = 9; c.beginPath(); c.arc(x, y, 58, 0, TAU16); c.stroke(); c.strokeStyle = '#fff2c6'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 58, -Math.PI / 2, -Math.PI / 2 + TAU16 * clamp(1 - t / CHO16(), 0.001, 1)); c.stroke();
  const nay = Math.abs(Math.sin(now * 0.006)) * 12, tx = x - 86 - nay, ty = y - 52; c.font = `42px ${HAND}`; c.textAlign = 'right'; c.lineJoin = 'round'; c.lineWidth = 9; c.strokeStyle = 'rgba(20,8,38,.9)'; const s = CH16.lan < 2 ? 'chạm vào đây' : 'chạm!'; c.strokeText(s, tx, ty); c.fillStyle = '#ffd9e8'; c.fillText(s, tx, ty);
  for (const [w, m] of [[10, 'rgba(20,8,38,.9)'], [4.5, '#ffd9e8']]) { c.strokeStyle = m; c.lineWidth = w; c.beginPath(); c.moveTo(tx + 8, ty - 10); c.quadraticCurveTo(tx + 34, ty - 14, tx + 40, ty + 10); c.moveTo(tx + 28, ty + 2); c.lineTo(tx + 41, ty + 13); c.lineTo(tx + 49, ty - 4); c.stroke(); } // mũi tên vẽ tay chỉ vào quả cầu
  c.restore(); c.textAlign = 'left';
  if (dang && !ban16() && t > CHO16() && now - CH16.tung > 2600 && now > (CT.giuT || 0)) { const g = CT.giu, truoc = CH16.lan; if (chamCau16(CAU16[dau])) { CT.giu = g; CH16.lan = truoc; CH16.tu++; if (CH16.tu === 1) setTimeout(() => V.cur === 'dua9' && noi16('Để cả đội tung giúp một tay nhé!', 1700), 1500); } } // giữ nguyên ngón tay đang giữ lửa
}; }
