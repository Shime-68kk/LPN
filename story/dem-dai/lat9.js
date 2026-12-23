'use strict';
// LẬT SÁCH NHƯ THẬT. Trang cũ nằm yên; tờ giấy nhấc lên từ mép phải, trang mới bên phải lộ dần ở phía dưới;
// mặt sau tờ giấy đã in sẵn trang trái mới, hạ xuống tới đâu che trang cũ tới đó. Không còn cảnh chữ hiện sẵn rồi giấy mới lật đè lên.
const LAT9 = { t0: 0, ms: 1250, A: null, Ax: null, B: null, Bx: null, dang: 0 };
const TO9 = { y0: 56, y1: 804, r: 500 }; // mép trên, mép dưới, bề rộng tờ giấy
// nguồn hình: { im, f: toạ độ trong cảnh → điểm ảnh }
const nguonLop9 = (ten) => { const q = LOP9[ten]; if (!q || !q.xong) return null; const m = q.m, kx = q.im.width / m[2], ky = q.im.height / m[3]; return { im: q.im, f: (x, y) => [(x - m[0]) * kx, (y - m[1]) * ky], kx, ky }; };
function toGiay9(c, k, truoc, sau) {
  const n = 44, dr = TO9.r / n, uon = Math.sin(k * Math.PI), H9 = TO9.y1 - TO9.y0, X = [0], Z = [0];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, a = clamp(k + uon * 0.34 * (u - 0.5) * (k < 0.5 ? 1 : 0.8), 0, 1) * Math.PI; X.push(X[i] + Math.cos(a) * dr); Z.push(Z[i] + Math.sin(a) * dr); }
  const mep = SX + X[n], hu = k < 0.5 ? 1 : -1; c.save();
  // bóng tờ giấy đổ xuống trang bên dưới
  const bx = hu > 0 ? Math.max(mep, SX) : Math.min(mep, SX), rb = 40 + 130 * uon, q = c.createLinearGradient(bx, 0, bx + hu * rb, 0); q.addColorStop(0, `rgba(30,14,16,${0.42 * uon})`); q.addColorStop(1, 'rgba(30,14,16,0)'); c.save(); c.beginPath(); c.rect(hu > 0 ? SX : SX - TO9.r, TO9.y0 + 16, TO9.r, H9 - 32); c.clip(); c.fillStyle = q; c.fillRect(hu > 0 ? bx : bx - rb, TO9.y0, rb, H9); c.restore();
  for (let i = 0; i < n; i++) {
    const x0 = X[i], x1 = X[i + 1], w = x1 - x0; if (Math.abs(w) < 0.12) continue; const S = w > 0 ? truoc : sau; if (!S) continue; const d0 = i * dr, sx = w > 0 ? SX + d0 : SX - d0 - dr, a = S.f(sx, TO9.y0), b = S.f(sx + dr, TO9.y1), z = (Z[i] + Z[i + 1]) / 2 / TO9.r, no = H9 * 0.045 * z, dx = SX + Math.min(x0, x1);
    c.drawImage(S.im, a[0], a[1], b[0] - a[0], b[1] - a[1], dx - 0.35, TO9.y0 - no, Math.abs(w) + 0.7, H9 + no * 2);
    const ngh = 1 - Math.abs(w) / dr, toi = 0.4 * ngh + (w < 0 ? 0.12 * uon : 0.03 * uon); if (toi > 0.01) { c.fillStyle = `rgba(48,24,20,${toi})`; c.fillRect(dx, TO9.y0 + 14 - no, Math.abs(w), H9 - 28 + no * 2); }
  }
  c.restore();
}
// giấy trắng lật nhanh (lúc mở đầu, lúc khép sách)
{ const cu = drawFlip; drawFlip = function (c, k, ph) { const a = co20('sach') && nguonLop9('s1phai'), b = a && nguonLop9('s1trai'); if (!a || !b) return cu(c, k, ph); toGiay9(c, k, a, b); }; }
// vừa mở bìa: bên trái mới chỉ có mặt trong bìa, tờ đầu tiên lật sang thì mới có trang giấy
{ const cu = drawPage; drawPage = function (c, side) { if (side < 0 && ((CANHVE === 'sach' && !B.coTrai) || (CANHVE === 'sach2' && !B2.coTrai))) return; cu(c, side); }; }
// ---------- lật có nội dung: chụp trang cũ, đổi trạng thái, rồi cho tờ giấy đi qua ----------
function chepMan9(ten) { if (!LAT9[ten] || LAT9[ten].width !== cv.width || LAT9[ten].height !== cv.height) { [LAT9[ten], LAT9[ten + 'x']] = layer(cv.width, cv.height); } const x = LAT9[ten + 'x']; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(cv, 0, 0); }
function latDay9(doi, ms = 1250) { // doi(): việc đổi sang trang mới
  const S = SC[V.cur]; CANHVE = V.cur; setT(g); g.globalAlpha = 1; S.draw(g, performance.now(), 0); chepMan9('A'); doi(); LAT9.t0 = performance.now(); LAT9.ms = FAST ? 200 : ms; LAT9.dang = 1; paperFlip(1); return waitMs(ms);
}
OVER.unshift((c, now) => {
  if (!LAT9.dang) return; const u = clamp((now - LAT9.t0) / LAT9.ms, 0, 1); if (u >= 1) { LAT9.dang = 0; return; }
  chepMan9('B'); setT(c); const m = c.getTransform(), f = (x, y) => [x * m.a + m.e, y * m.d + m.f], k = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  // nửa trái còn là trang cũ cho tới khi tờ giấy phủ lên
  const [ax, ay] = f(SX - TO9.r, TO9.y0), [bx, by] = f(SX, TO9.y1); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(LAT9.A, ax, ay, bx - ax, by - ay, ax, ay, bx - ax, by - ay); c.restore();
  toGiay9(c, k, { im: LAT9.A, f }, { im: LAT9.B, f });
});
const TO_SACH9 = /^(het[2-8]|trang[2-8])$/, NUT9 = { het2: 19.9, het3: 17.9, het4: 20.9, het5: 15.9, het6: 16.9, het7: 14.9, het8: 14.9 };
{ const cu = go; go = function (ten, ms) {
  if (ten === V.cur || !TO_SACH9.test(ten) || !TO_SACH9.test(V.cur || '') || !co20('sach')) return cu(ten, ms);
  const S = SC[V.cur]; if (NUT9[V.cur]) S.t0 = Math.max(S.t0, performance.now() - NUT9[V.cur] * 1000); // chụp trang cũ lúc chưa có hàng nút
  latDay9(() => { cu(ten, ms); V.prev = null; V.k = 1; SC[ten].t0 -= 1700; });
}; }
// trang cuối cùng: tới giây 36 thì lật sang tờ sau
OVER.push((c, now) => { const S = SC.ket; if (V.cur === 'ket' && !S.lat && S.t0 && now - S.t0 > 36000 && now - S.t0 < 60000 && !LAT9.hen) { LAT9.hen = 1; setTimeout(() => { LAT9.hen = 0; if (V.cur === 'ket' && !S.lat) latDay9(() => { S.lat = 1; }, 1500); }, 0); } });
