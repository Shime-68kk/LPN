'use strict';
// CHẠM ĐỂ ĐỌC TIẾP (trang thứ chín). Phần này chữ tự chạy theo độ dài câu; ai đọc nhanh thì chạm là qua, không phải ngồi đợi.
// Đang có bóng thoại thì qua bóng thoại, đang lời kể thì qua cụm chữ sau. Cảnh đua (dua9) đã tự lo cái chạm của nó.
for (const s of CUU9.taiCho) {
  if (s === 'dua9' || !SC[s]) continue; const up0 = SC[s].up;
  SC[s].up = function (p, moved) {
    const noi9 = J.noi, ke9 = KE.dang, r = up0 ? up0.call(this, p, moved) : true; if (!p || moved) return r;
    if (J.choNoi && J.noi === J.choNoi) chamThoai(); else if (!noi9 && ke9 && KE.dang === ke9) keTiep(); return r;
  };
}
