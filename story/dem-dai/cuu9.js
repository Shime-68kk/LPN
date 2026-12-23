'use strict';
// CỨU TRANH. Trình duyệt có lúc làm mất sạch các tấm đã vẽ sẵn trong bộ nhớ (vừa mở ứng dụng khác rồi quay lại, máy hụt bộ nhớ đồ hoạ):
// nhân vật mất thân, nền trống trơn. Ở đây ta canh chuyện đó và vẽ lại ngay, cảnh đang chơi không đứt.
const CUU9 = { hen: 0, luc: -1e9, taiCho: ['chuong9', 'pho9', 'khep9', 'kho9', 'trang9', 'dua9', 'giai9', 'lau9', 'vutru9', 'traidat9', 'tiec9'], soi: null };
const banCu9 = () => (V.cur === 'lau9' && K18.cu) || (['vutru9', 'traidat9', 'tiec9'].includes(V.cur) && K19.cu); // bốn cảnh cuối đang chạy bằng bản vẽ dự phòng thì vẫn phải mở lại cảnh
function cuuTranh() {
  CUU9.hen = 0; CUU9.luc = performance.now(); const thu = (f) => { try { f(); } catch (e) { setTimeout(() => { throw e; }); } }, sach = (o) => { for (const k in o) delete o[k]; };
  if (V.cur && (!CUU9.taiCho.includes(V.cur) || banCu9()) && ac) { const u = new URLSearchParams(location.search); u.set('vao', V.cur === 'ket' && SC.ket.het ? 'chuong9' : V.cur); location.replace(location.pathname + '?' + u); return; } // cảnh cũ vẽ nền một lần từ đầu: mở lại đúng cảnh ấy
  for (const t in window.TAM9 || {}) if (TAM9[t].xong && TAM9[t].im) thu(() => mip9(TAM9[t]));
  [() => hatPhim(), () => { grainPat = null; }, () => { DK.m = null; DK.c = null; }, () => sach(SANG), () => sach(SUONG), () => sach(SAO9), () => { LOA.a = null; }, () => { _tu9 = undefined; }, () => sach(TRONG9), () => { _ma9 = undefined; }, () => { _bg9 = undefined; }, () => sach(N9.nhuom), () => sach(CHU9), () => { _gy9 = undefined; }, () => { _bv9 = undefined; },
    () => { K12.hoM = null; IN12 = null; TIA12 = null; if (CH12.s) apChu12(CH12.s); }, () => { NGOAI14 = null; TIA14 = null; sach(CT14); if (V.cur === 'kho9' && DO9[KH.vong] && K14.cau && K14.cau.length) { const cu = K14.cau; cau14(DO9[KH.vong]); K14.cau.forEach((q, i) => { if (cu[i]) Object.assign(q, { h: cu[i].h, n: cu[i].n, bay: cu[i].bay }); }); } },
    () => { KE15 = null; TIA15 = null; KINH15 = null; sach(M15); if (K15.xe) K15.xe.cv = null; if (V.cur === 'trang9' && !K15.cu && K15.t0) nuong15(); },
    () => { BG = BG2 = BG3 = BG4 = BG5 = BG6 = BG7 = BG8 = BG9 = null; }, () => { BGP = BGD = BGK = BGV = BGL = BGVU = BGT = null; VAN = CQ9 = CUNG = THITRAN = null; sach(HINH9); sach(LINH8); sach(OFF9); },
    () => { CQ16 = null; KINH16 = null; sach(TAM16); OFF16.clear(); sach(CHM16); if (['dua9', 'lau9', 'vutru9', 'traidat9', 'tiec9'].includes(V.cur)) bakeBay9(); }, () => { sach(D17); HATDEN17 = null; MU17.m = MU17.e = MU17.n = null; if (V.cur === 'giai9' && !K17.cu && K17.t0) { nuong17(); K17.chu.forEach((q) => q.dat && inChu17(q)); } },
    () => { K18.khungToi = null; K19.mat = null; HAT19.length = 0; D20.nua = null; }].forEach(thu);
}
const goiCuu9 = () => { if (CUU9.hen || performance.now() - CUU9.luc < 900) return; CUU9.hen = setTimeout(cuuTranh, 60); };
cv.addEventListener('contextrestored', goiCuu9); // máy báo thẳng
// máy không báo (iPhone): lâu lâu soi một chấm trên tấm mẫu, mất màu là biết
function soi9() { let q = CUU9.soi; if (!q) { const [k, x] = layer(420, 420); x.fillStyle = '#ff8040'; x.fillRect(0, 0, 420, 420); q = CUU9.soi = { k, x }; return; } let mat = 0; try { mat = q.x.getImageData(210, 210, 1, 1).data[3] < 200; } catch (e) { mat = 0; } if (mat) { CUU9.soi = null; goiCuu9(); } }
soi9(); addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { setTimeout(soi9, 250); setTimeout(soi9, 1500); } }); addEventListener('pageshow', () => setTimeout(soi9, 400)); if (!('oncontextlost' in cv)) setInterval(() => { if (document.visibilityState === 'visible') soi9(); }, 5000);
