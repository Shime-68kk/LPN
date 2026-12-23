'use strict';
// TRANG THỨ CHÍN · CẢNH 8: ĐẠI SẢNH LÂU ĐÀI (lau9)
// Đại sảnh đá cổ với nến bay lơ lửng, ô cửa vòm kính chì nhìn ra trăng sao, và tám bức tranh khung vàng
// giữ kỷ niệm của tám đêm cũ (lửa Yule, lạc đà & ngôi sao, cừu con máng cỏ, chó & quả cam, cây thông nến,
// chuột nhạc trưởng, lá thư vượt biển, mũ len đêm đình chiến).
// Chạm vào từng bức tranh để tranh sống dậy. Đủ tám bức thì cú đưa thư bay qua ô cửa thả lá thư xuống,
// cả đội lên xe trượt bay tiếp lên bầu trời đêm.

const LD = { t0: 0, pha: 'vao', tranh: [], xep: [], bayHat: [], nhin: 0, cuoiT: 0, chamT: 0, giupT: 0, cuT: 0, thuT: 0, thuMo: 0, bayT: 0, xong: 0 };
const SAN_L = 720;
// 8 khung tranh phóng to (~gấp đôi diện tích) xếp so le bám theo độ cong tường vòm (vùng iPhone 852x393: y≈130..770)
const KHUNG8 = [
  { id: 'lua',   ten: 'Ngọn lửa',   x: 168,  y: 232, r: -0.048, mau: '255,170,80' },
  { id: 'sao',   ten: 'Ngôi sao',   x: 462,  y: 268, r: -0.022, mau: '255,224,140' },
  { id: 'cuu',   ten: 'Máng cỏ',    x: 204,  y: 466, r:  0.030, mau: '255,214,150' },
  { id: 'cam',   ten: 'Chiếc tất',  x: 492,  y: 500, r:  0.018, mau: '255,168,96' },
  { id: 'thong', ten: 'Cây thông',  x: 1138, y: 268, r:  0.022, mau: '150,230,175' },
  { id: 'chuot', ten: 'Đêm đàn',    x: 1432, y: 232, r:  0.048, mau: '200,178,255' },
  { id: 'thu',   ten: 'Lá thư',     x: 1108, y: 500, r: -0.018, mau: '175,210,255' },
  { id: 'mu',    ten: 'Mũ len',     x: 1396, y: 466, r: -0.030, mau: '255,190,175' },
];
const TW = 258, TH = 186;
const NEN_LD = [
  [318, 150, 0.78], [625, 166, 0.72], [678, 224, 0.58],
  [922, 224, 0.58], [975, 166, 0.72], [1282, 150, 0.78],
  [652, 360, 0.55], [948, 360, 0.55],
];
const NOT_LD = [72, 74, 76, 79, 81, 83, 84, 88];

Object.assign(KE_CHU, {
  'MT-12': 'Chiếc xe trượt đáp xuống đại sảnh một toà lâu đài cổ. Nến bay lơ lửng trên cao, còn dọc hai bức tường là tám khung tranh vàng đang ngủ yên.',
  'MT-13': 'Đúng lúc ấy, một chú cú bay ngang ô cửa, thả xuống một lá thư.',
  'MT-14': 'Đêm nào cũng vậy. Ở mép tranh, luôn có một cái bóng nhỏ đứng ngoài nhìn vào.',
});

// ---------- vẽ nền đại sảnh lâu đài (vẽ sẵn 1 lần) ----------
let BGL = null;
function bakeLau() {
  const [cv, c] = layer(W, H); BGL = cv;
  // tường đá tông xanh-tím đêm dịu cùng họ với giai9 + bóng cong chiều sâu hình vòm
  tuongDa(c, [[-20, -20], [W + 20, -20], [W + 20, SAN_L + 10], [-20, SAN_L + 10]], '#232440', 19, { bw: 62, bh: 28, vua: '#14152a' });
  const gCong = c.createLinearGradient(0, 0, W, 0);
  gCong.addColorStop(0, 'rgba(6,8,22,.64)');
  gCong.addColorStop(0.24, 'rgba(8,10,26,.22)');
  gCong.addColorStop(0.5, 'rgba(26,30,58,0)');
  gCong.addColorStop(0.76, 'rgba(8,10,26,.22)');
  gCong.addColorStop(1, 'rgba(6,8,22,.64)');
  c.fillStyle = gCong; c.fillRect(-20, -20, W + 40, SAN_L + 30);
  // lớp tối dịu phía trên để nét gạch chìm mềm, không rối mắt
  const gDiu = c.createLinearGradient(0, 0, 0, SAN_L);
  gDiu.addColorStop(0, 'rgba(8,10,28,.45)');
  gDiu.addColorStop(0.55, 'rgba(12,16,38,.12)');
  gDiu.addColorStop(1, 'rgba(10,12,28,.32)');
  c.fillStyle = gDiu; c.fillRect(-20, -20, W + 40, SAN_L + 30);
  // các đường gờ đá cong chạy dọc tường tạo dáng tường cong vòm
  [185, 390, 595].forEach((yy, idx) => {
    const go = curve([[-20, yy - 38], [380, yy - 8], [800, yy + 10], [1220, yy - 8], [W + 20, yy - 38]], false, 10);
    inkMo(c, go, 3.2, 'rgba(14,10,24,.55)', idx + 20);
    inkMo(c, go.map(([x, y]) => [x, y + 3]), 1.4, 'rgba(218,188,136,.16)', idx + 30);
  });
  // vòm trần đêm phép cong sâu phía trên cùng
  const tran = [[-20, -20], [W + 20, -20], [W + 20, 172], [1280, 134], [800, 92], [320, 134], [-20, 172]];
  const gt = c.createLinearGradient(0, 0, 0, 160);
  gt.addColorStop(0, '#07091e'); gt.addColorStop(0.7, '#121636'); gt.addColorStop(1, 'rgba(18,22,54,0)');
  c.fillStyle = gt; c.fill(poly(tran));
  seed = 31;
  for (let i = 0; i < 90; i++) {
    c.globalAlpha = 0.25 + rnd() * 0.65; c.fillStyle = rnd() > 0.7 ? '#ffe8c2' : '#dfe8ff';
    c.beginPath(); c.arc(rnd() * W, rnd() * 145, 0.7 + rnd() * 1.1, 0, 6.283); c.fill();
  }
  c.globalAlpha = 1;
  // các trụ cột đá & vòm nhọn tạo chiều sâu đại sảnh
  [72, 608, 992, 1528].forEach((cx, i) => {
    const cot = [[cx - 24, 96], [cx + 24, 96], [cx + 28, SAN_L], [cx - 28, SAN_L]];
    tuongDa(c, cot, '#483e5a', 40 + i * 7, { bw: 28, bh: 22, vua: '#191326' });
    inkKin(c, cot, 2.4, INK, i + 2);
    // đầu cột chạm viền vàng mờ
    const dau = [[cx - 32, 118], [cx + 32, 118], [cx + 28, 136], [cx - 28, 136]];
    paint(c, dau, '#5b4f6e'); inkKin(c, dau, 2, INK, i + 8);
    inkLine(c, [[cx - 26, 127], [cx + 26, 127]], 1.8, 'rgba(220,182,108,.55)', i);
  });
  // vòm nối hai bên ô cửa trung tâm
  const vomGiua = curve([[608, 180], [670, 108], [800, 86], [930, 108], [992, 180]], false, 8);
  inkMo(c, vomGiua, 6, '#1a1428', 5);
  inkMo(c, vomGiua, 2.2, 'rgba(218,180,108,.4)', 6);
  // sàn đá lát phối cảnh nhẹ + thảm đỏ viền vàng ở giữa
  tuongDa(c, [[-20, SAN_L], [W + 20, SAN_L], [W + 20, H + 20], [-20, H + 20]], '#2d263b', 11, { bw: 96, bh: 30, vua: '#141020' });
  const gs = c.createLinearGradient(0, SAN_L, 0, H); gs.addColorStop(0, 'rgba(8,6,18,.35)'); gs.addColorStop(1, 'rgba(6,4,14,.75)');
  c.fillStyle = gs; c.fillRect(-20, SAN_L, W + 40, H - SAN_L + 20);
  const tham = [[620, SAN_L], [980, SAN_L], [1070, H + 10], [530, H + 10]];
  const gth = c.createLinearGradient(0, SAN_L, 0, H); gth.addColorStop(0, '#6a2232'); gth.addColorStop(1, '#3e121e');
  c.fillStyle = gth; c.fill(poly(tham));
  inkLine(c, [[636, SAN_L], [552, H + 10]], 3.2, '#c89b52', 1);
  inkLine(c, [[964, SAN_L], [1048, H + 10]], 3.2, '#c89b52', 2);
  inkLine(c, [[-20, SAN_L], [W + 20, SAN_L]], 3, INK);
  // hai ngọn đuốc tường nhỏ hai bên cửa sổ
  [650, 950].forEach((tx, i) => {
    inkLine(c, [[tx, 490], [tx, 430]], 4, '#241b28', i);
    paint(c, [[tx - 9, 432], [tx + 9, 432], [tx + 6, 444], [tx - 6, 444]], '#8c693a');
  });
}

// ô cửa sổ vòm kính chì trung tâm nhìn ra bầu trời đêm + mặt trăng
function veCuaVom(c, now) {
  const x0 = 692, x1 = 908, yBot = 500, yTop = 148;
  const pts = [[x0, yBot], [x0, 250]];
  for (let k = 0; k <= 14; k++) {
    const a = Math.PI - (k / 14) * Math.PI;
    pts.push([800 + Math.cos(a) * 108, 250 - Math.sin(a) * 102]);
  }
  pts.push([x1, 250], [x1, yBot]);
  kinhChi(c, pts, 14, {
    toi: 1, o: 24, vien: 6,
    ben: () => {
      const g = c.createLinearGradient(0, yTop, 0, yBot);
      g.addColorStop(0, '#070c26'); g.addColorStop(0.6, '#142048'); g.addColorStop(1, '#263464');
      c.fillStyle = g; c.fillRect(x0 - 4, yTop - 4, x1 - x0 + 8, yBot - yTop + 8);
      // sao & trăng bạc qua ô kính
      seed = 88;
      for (let i = 0; i < 42; i++) {
        const sx = x0 + 12 + rnd() * (x1 - x0 - 24), sy = yTop + 14 + rnd() * 290;
        const tw = 0.5 + 0.5 * Math.sin(now * 0.002 + i * 2.1);
        c.fillStyle = `rgba(235,242,255,${0.35 + 0.6 * tw})`;
        c.beginPath(); c.arc(sx, sy, 0.9 + rnd() * 1.1, 0, 6.283); c.fill();
      }
      sang(c, 830, 224, 120, '180,205,255', 0.45);
      const gm = c.createRadialGradient(824, 218, 4, 830, 224, 34);
      gm.addColorStop(0, '#fffdf4'); gm.addColorStop(1, '#dce2f4');
      c.fillStyle = gm; c.beginPath(); c.arc(830, 224, 34, 0, 6.283); c.fill();
      // đỉnh núi tuyết xa ở đáy cửa sổ
      paint(c, curve([[x0 - 4, yBot], [x0 + 46, 430], [800, 456], [x1 - 48, 422], [x1 + 4, yBot]], true, 4), '#172042');
    },
  });
  // bậu cửa đá
  const bau = [[x0 - 14, yBot], [x1 + 14, yBot], [x1 + 10, yBot + 18], [x0 - 10, yBot + 18]];
  paint(c, bau, '#5a4f6e'); inkKin(c, bau, 2.2, INK, 7);
}

// vẽ nội dung sống động bên trong từng bức tranh (tâm (0, 0), kích thước lòng tranh 172×124)
function veNoiDungTranh(c, id, now, k) {
  const w = 172, h = 124, t = now * 0.001, mv = ease(k);
  const gNen = (a, b) => { const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h); };

  if (id === 'lua') { // Đêm 1: khúc gỗ lửa Yule trong rừng tuyết
    gNen('#101532', '#261a2c');
    [-60, -34, 38, 64].forEach((tx, i) => { const hh = 42 + (i % 2) * 14; paint(c, [[tx - 14, 46], [tx, 46 - hh], [tx + 14, 46]], '#141a30'); });
    paint(c, [[-w / 2, 42], [w / 2, 42], [w / 2, h / 2], [-w / 2, h / 2]], '#ccd4ea');
    // hai khúc gỗ chéo nhau
    paint(c, [[-38, 42], [28, 30], [32, 42], [-34, 52]], '#5a3622');
    paint(c, [[-30, 30], [36, 42], [32, 52], [-34, 42]], '#442618');
    inkLine(c, [[-36, 42], [30, 32]], 1.8, '#221410');
    const fl = 0.78 + 0.22 * Math.sin(t * 9 * mv + 1), sw = Math.sin(t * 6 * mv) * 5 * mv;
    sang(c, 0, 14, 84, '255,165,70', 0.35 + 0.58 * mv * fl);
    const cao = 36 + 24 * mv * fl;
    paint(c, curve([[-24, 36], [-26, 16], [-16 + sw * 0.5, 8], [-8, 22], [sw, 36 - cao], [10, 18], [20 + sw * 0.4, 10], [24, 24], [20, 36]], true, 4), '#ff7e2e');
    paint(c, curve([[-13, 36], [-12, 22], [sw * 0.5, 36 - cao * 0.72], [11, 20], [13, 36]], true, 4), '#ffe28c');
    if (mv > 0.1) for (let i = 0; i < 6; i++) { const u = (t * 0.7 + i / 6) % 1; lap(c, Math.sin(i * 4 + u * 8) * 24, 24 - u * 72, 1.5, (1 - u) * mv, '255,220,140'); }
  } else if (id === 'sao') { // Đêm 2: ngôi sao lạ & lạc đà qua sa mạc
    gNen('#0a1234', '#2c2544');
    paint(c, curve([[-w / 2, 24], [-30, 10], [34, 26], [w / 2, 16], [w / 2, h / 2], [-w / 2, h / 2]], true, 4), '#7e5c3e');
    const tw = 0.8 + 0.2 * Math.sin(t * 5);
    starAt(c, 34, -30, (6 + 5 * mv) * tw, 0.55 + 0.45 * mv, '255,238,180');
    const dx = Math.sin(t * 1.4) * 14 * mv, nhun = Math.abs(Math.sin(t * 4.2)) * 4 * mv;
    drawCamel(c, -20 + dx, 46 - nhun, 0.34, { cloth: '#9c3c4a' });
  } else if (id === 'cuu') { // Đêm 3: máng cỏ ấm & cừu con nhảy
    gNen('#161830', '#3a2a24');
    // mái chuồng gỗ
    paint(c, [[-76, -12], [0, -54], [76, -12], [68, -4], [0, -42], [-68, -4]], '#4a2e20');
    sang(c, 0, 12, 82, '255,214,135', 0.3 + 0.55 * mv * (0.85 + 0.15 * Math.sin(t * 3)));
    paint(c, [[-w / 2, 42], [w / 2, 42], [w / 2, h / 2], [-w / 2, h / 2]], '#c89e52');
    const nhay = Math.abs(Math.sin(t * 4.5)) * 12 * mv;
    drawSheep(c, -22 + Math.sin(t * 1.6) * 8 * mv, 44 - nhay, 0.48, { dir: 1 });
    drawSheep(c, 32, 46 - Math.abs(Math.sin(t * 4.5 + 1.4)) * 8 * mv, 0.36, { dir: -1 });
  } else if (id === 'cam') { // Đêm 4: chiếc tất bên cửa sổ, chú chó & quả cam
    gNen('#1a223e', '#3a2b36');
    // ô cửa mái ngói Myra
    paint(c, [[-64, -46], [-16, -46], [-16, 4], [-64, 4]], '#263458');
    inkKin(c, [[-64, -46], [-16, -46], [-16, 4], [-64, 4]], 2, '#5a3a26', 2);
    // chiếc tất đỏ treo cạnh cửa
    const lac = Math.sin(t * 3.2) * 0.14 * mv;
    c.save(); c.translate(-40, -14); c.rotate(lac);
    paint(c, [[-8, 0], [8, 0], [8, 28], [18, 34], [14, 44], [-8, 38]], '#b83242');
    paint(c, [[-10, -2], [10, -2], [10, 6], [-10, 6]], '#f4ead8');
    c.restore();
    paint(c, [[-w / 2, 44], [w / 2, 44], [w / 2, h / 2], [-w / 2, h / 2]], '#584438');
    drawCho9(c, 28, 48 - Math.abs(Math.sin(t * 5)) * 4 * mv, 0.48, { dir: -1, vay: mv });
    orangeAt(c, -8 + Math.sin(t * 2.6) * 14 * mv, 40 - Math.abs(Math.cos(t * 2.6)) * 5 * mv, 0.85);
  } else if (id === 'thong') { // Đêm 5: cây thông xanh & sao đậu cành
    gNen('#0a1530', '#1d2d4a');
    paint(c, [[-w / 2, 44], [w / 2, 44], [w / 2, h / 2], [-w / 2, h / 2]], '#dce4f6');
    const nghieng = Math.sin(t * 2) * 0.04 * mv;
    c.save(); c.translate(0, 48); c.rotate(nghieng);
    paint(c, [[-7, 0], [7, 0], [5, -20], [-5, -20]], '#5a3a26');
    [[0, -96, 26], [0, -74, 38], [0, -48, 50]].forEach(([x, y, rw]) => {
      paint(c, [[x, y], [x - rw, y + 34], [x + rw, y + 34]], '#1e5a44');
      inkKin(c, [[x, y], [x - rw, y + 34], [x + rw, y + 34]], 1.4, '#0f2d22', rw);
    });
    starAt(c, 0, -98, 5 + 3 * mv, 0.6 + 0.4 * mv, '255,232,160');
    [[-16, -54], [18, -46], [-26, -24], [24, -22], [0, -34]].forEach(([nx, ny], i) => {
      const al = 0.25 + 0.75 * mv * (0.7 + 0.3 * Math.sin(t * 6 + i * 1.7));
      sang(c, nx, ny, 18, '255,195,120', al);
      c.fillStyle = `rgba(255,244,200,${al})`; c.beginPath(); c.arc(nx, ny, 2.4, 0, 6.283); c.fill();
    });
    c.restore();
  } else if (id === 'chuot') { // Đêm 6: chuột nhạc trưởng & ghi-ta
    gNen('#161430', '#34243e');
    paint(c, [[-w / 2, 44], [w / 2, 44], [w / 2, h / 2], [-w / 2, h / 2]], '#4c3832');
    // thân đàn ghi-ta dựa bên trái
    c.save(); c.translate(-34, 18); c.rotate(-0.22);
    paint(c, curve(oval(0, 10, 18, 22, 10), true, 3), '#a86434');
    paint(c, curve(oval(0, -10, 13, 14, 10), true, 3), '#b8723e');
    c.fillStyle = '#26140c'; c.beginPath(); c.arc(0, 4, 6, 0, 6.283); c.fill();
    inkLine(c, [[0, -18], [0, -56]], 6, '#5c341c');
    c.restore();
    drawMouse(c, 26, 46 - Math.abs(Math.sin(t * 5.2)) * 5 * mv, 1.35, { sway: Math.sin(t * 5.2) * 0.28 * mv });
    if (mv > 0.1) for (let i = 0; i < 3; i++) {
      const u = (t * 0.45 + i / 3) % 1, nx = -4 + i * 24 + Math.sin(u * 6 + i) * 8, ny = 12 - u * 54;
      c.save(); c.globalAlpha = (1 - u) * mv;
      c.fillStyle = '#ffe6b4'; c.beginPath(); c.ellipse(nx, ny, 4.5, 3.2, -0.4, 0, 6.283); c.fill();
      inkLine(c, [[nx + 3.5, ny], [nx + 3.5, ny - 13], [nx + 10, ny - 10]], 1.8, '#ffe6b4');
      c.restore();
    }
  } else if (id === 'thu') { // Đêm 7: lá thư dấu sáp đỏ bay qua đại dương đêm
    gNen('#0a1536', '#183258');
    // sóng đêm
    for (let i = 0; i < 3; i++) {
      const y0 = 26 + i * 14, off = Math.sin(t * 2.2 * mv + i * 1.5) * 10;
      paint(c, curve([[-w / 2, y0], [-40 + off, y0 - 7], [20 + off, y0 + 5], [w / 2, y0 - 4], [w / 2, h / 2], [-w / 2, h / 2]], true, 4), ['#1a3a64', '#142d52', '#0e2240'][i]);
    }
    starAt(c, -48, -34, 4.5, 0.7, '230,240,255');
    // phong bì chao lượn
    const fy = -8 + Math.sin(t * 3.1) * 12 * mv, frot = Math.sin(t * 2.4) * 0.16 * mv;
    c.save(); c.translate(Math.sin(t * 1.5) * 14 * mv, fy); c.rotate(frot);
    paint(c, [[-34, -20], [34, -20], [34, 20], [-34, 20]], '#f2e6ca');
    inkKin(c, [[-34, -20], [34, -20], [34, 20], [-34, 20]], 1.8, '#5a4434', 3);
    inkLine(c, [[-34, -20], [0, 4], [34, -20]], 1.6, '#8a725a');
    c.fillStyle = '#b82e40'; c.beginPath(); c.arc(0, 4, 6.5, 0, 6.283); c.fill();
    if (mv > 0.2) sang(c, 0, 4, 26, '255,150,170', 0.45 * mv);
    c.restore();
  } else { // Đêm 8: hàng nến hai bờ tuyết & mũ len
    gNen('#0e1430', '#23284a');
    paint(c, [[-w / 2, 30], [w / 2, 30], [w / 2, h / 2], [-w / 2, h / 2]], '#d8e0f2');
    // hàng nến nhỏ bình yên dọc bờ tuyết
    for (let i = 0; i < 5; i++) {
      const nx = -60 + i * 30, ny = 32;
      c.fillStyle = '#efe2c8'; c.fillRect(nx - 2.5, ny - 12, 5, 12);
      const al = 0.25 + 0.75 * mv * (0.75 + 0.25 * Math.sin(t * 7 + i * 2));
      sang(c, nx, ny - 16, 20, '255,205,125', al);
      c.fillStyle = `rgba(255,236,180,${al})`; c.beginPath(); c.arc(nx, ny - 15, 2.5, 0, 6.283); c.fill();
    }
    const nhun = Math.sin(t * 3.8) * 5 * mv, rot = Math.sin(t * 2.5) * 0.12 * mv;
    muLen(c, 0, -4 + nhun, 0.78, 0.25, rot);
  }
}

// vẽ cả khung tranh vàng chạm khắc + bóng ngủ / sáng tỉnh
function veKhung8(c, T, now) {
  const k = T.tinh ? ease(smooth(T.tinh, T.tinh + 850, now)) : 0;
  const rung = T.tinh && now - T.tinh < 550 ? Math.sin((now - T.tinh) * 0.045) * 0.05 * (1 - (now - T.tinh) / 550) : 0;
  c.save(); c.translate(T.x, T.y); c.rotate((T.r || 0) + rung);
  // hào quang mời chạm (chỉ khi chưa tỉnh và đang ở pha chạm) hoặc hào quang ấm sau khi tỉnh
  if (k > 0.02) sang(c, 0, 0, 155, T.mau, 0.48 * k);
  else if (LD.pha === 'cham') {
    const p = 0.5 + 0.5 * Math.sin(now * 0.0035 + T.i * 1.1);
    sang(c, 0, 0, 128, '255,222,150', 0.22 * p);
  }
  // bóng đổ khung tranh lên tường đá
  c.fillStyle = 'rgba(6,4,14,.55)'; c.fillRect(-TW / 2 + 6, -TH / 2 + 8, TW, TH);
  // khung gỗ mạ vàng
  const ngoai = [[-TW / 2, -TH / 2], [TW / 2, -TH / 2], [TW / 2, TH / 2], [-TW / 2, TH / 2]];
  const gf = c.createLinearGradient(-TW / 2, -TH / 2, TW / 2, TH / 2);
  gf.addColorStop(0, k > 0.2 ? '#e8c474' : '#8a7040');
  gf.addColorStop(0.5, k > 0.2 ? '#b8893c' : '#5e4a2a');
  gf.addColorStop(1, k > 0.2 ? '#f0cf80' : '#7a6238');
  c.fillStyle = gf; c.fill(poly(ngoai));
  inkKin(c, ngoai, 2.8, '#201510', T.i + 1);
  // bốn góc chạm tròn nhỏ kiểu khung cổ
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([dx, dy]) => {
    c.fillStyle = k > 0.2 ? '#f8e09c' : '#967c4a';
    c.beginPath(); c.arc(dx * (TW / 2 - 6), dy * (TH / 2 - 6), 5, 0, 6.283); c.fill();
    c.strokeStyle = '#261a10'; c.lineWidth = 1.4; c.stroke();
  });
  // lòng tranh (phóng tương xứng với khung to gấp đôi diện tích, không gắn bảng tên thừa)
  const iw = 230, ih = 158;
  c.save(); c.beginPath(); c.rect(-iw / 2, -ih / 2, iw, ih); c.clip();
  c.save(); c.scale(iw / 172, ih / 124);
  veNoiDungTranh(c, T.id, now, k);
  c.restore();
  // cái bóng nhỏ ở mép tranh: lúc đầu chỉ thoáng một cái chớp mắt lục, soi đèn vào mới thấy hẳn
  if (k > 0.5) {
    const ben = T.i % 2 ? 1 : -1, bx = ben * (iw / 2 - 26), by = ih / 2 - 10, thay = T.bong ? smooth(T.bong, T.bong + 700, now) : 0, chop = !T.bong && (now + T.i * 1370) % 7000 < 260 ? 0.8 : 0, a = Math.max(thay, chop * 0.55, (T.soi || 0) * 0.8);
    if (a > 0.02) { c.save(); c.globalAlpha = a; if (thay > 0.05 || T.soi > 0.1) sang(c, bx, by - 24, 58, '200,215,255', 0.35 * a); veGiot(c, bx, by, 0.56, now, { run: 0.35, gan: 0.6, nhin: -ben }); c.restore(); }
  }
  // lớp ngủ yên phủ tối lên tranh chưa chạm
  if (k < 0.99) {
    c.fillStyle = `rgba(10,12,28,${0.58 * (1 - k)})`;
    c.fillRect(-iw / 2, -ih / 2, iw, ih);
  }
  c.restore();
  inkKin(c, [[-iw / 2, -ih / 2], [iw / 2, -ih / 2], [iw / 2, ih / 2], [-iw / 2, ih / 2]], 2.2, '#2a1c12', T.i + 9);
  c.restore();
}

// âm thanh: mở tranh, cú vỗ cánh, lá thư rơi
function tingTranh(n) {
  if (!ac) return;
  const t = ac.currentTime, m = NOT_LD[n % NOT_LD.length];
  glass(t, m, 0.055, 2.2, 0.75);
  glass(t + 0.11, m + 4, 0.032, 1.8, 0.65);
}
function amCuVong() {
  if (!ac) return;
  const t = ac.currentTime;
  for (let i = 0; i < 4; i++) burst(t + i * 0.34, 0.16, 'bandpass', 650, 1.4, 0.045);
}

// đánh thức một bức tranh (do người chơi chạm hoặc ông già Noel tự giúp nếu chờ lâu)
function tinhTranh(T, tuDong) {
  if (T.tinh || LD.pha !== 'cham') return;
  const now = performance.now();
  T.tinh = now; LD.chamT = now; LD.nhin = T.x < 800 ? -0.8 : 0.8; LD.cuoiT = now + 1800;
  const dem = LD.tranh.filter((q) => q.tinh).length;
  tingTranh(dem - 1);
  // bụi phép bắn quanh khung tranh
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * 6.283 + Math.random() * 0.3, sp = 55 + Math.random() * 95;
    LD.bayHat.push({ x: T.x + (Math.random() - 0.5) * TW * 0.7, y: T.y + (Math.random() - 0.5) * TH * 0.7, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 25, t: now, rgb: T.mau });
  }
  if (dem === 1) { hintsOff(); if (!tuDong) noi('Ồ! Bức tranh tỉnh dậy rồi kìa!', 'ong', 2200); }
  else if (dem === 4 && !tuDong) khen(4, 'Được một nửa rồi! Cả đại sảnh sáng hẳn lên.', 2400);
  else if (dem === 7 && !tuDong) khen(7, 'Còn đúng một bức nữa thôi!', 2000);
  if (dem >= LD.tranh.length) xongLau();
}

// người chơi chạm nhanh qua mấy bức liền thì thôi câu này, không để chữ vừa loé lên đã mất
function khen(n, s, ms) { setTimeout(() => { if (V.cur === 'lau9' && LD.pha === 'cham' && LD.tranh.filter((q) => q.tinh).length === n) noi(s, 'ong', ms); }, 450); }

async function xongLau() {
  if (LD.pha !== 'cham') return;
  LD.pha = 'thu'; hintsOff();
  const now0 = performance.now();
  if (ac) { const t = ac.currentTime; [72, 76, 79, 84, 88].forEach((m, i) => glass(t + i * 0.09, m, 0.05, 2.8, 0.85)); }
  LD.cuoiT = now0 + 5000;
  { const u = performance.now() - J.noiT; if (J.noi && u < 1000) await waitMs(1000 - u); } // câu trước vừa hiện thì để đọc kịp đã
  await noiCho('Đủ cả tám đêm rồi!', 'ong', 2000, 2300);
  // đại sảnh tối đi; chỉ còn ngọn đèn của bé hồng. Kéo ánh đèn qua tranh thì thấy cái bóng.
  LD.cuoiT = 0; LD.pha = 'soi'; LD.soiT = LD.chamT = performance.now(); LD.den = [800, 560];
  if (ac) tone(ac.currentTime, 130, 98, 0.05, 2.2, 'sine', verb || master);
  noi('Khoan. Hình như ở mép tranh… có ai đó.', 'ong', 3000); hints(['kéo ánh đèn lồng tới mép các bức tranh', 'đưa đèn thật gần từng bức, nhìn hai mép dưới'], 3);
  await new Promise((ok) => { LD.soiXong = ok; });
  LD.pha = 'thu'; hintsOff(); LD.nhin = 0;
  for (const T of LD.tranh) if (!T.bong) { T.bong = performance.now(); giotMuc(0.05); await waitMs(330); } // các bức còn lại lần lượt tự lộ ra
  await waitMs(900); await keP('MT-14'); await waitMs(400);
  await noiCho('Nó đi theo tụi mình từ đêm đầu tiên. Vậy mà chẳng ai ngoái lại.', 'ong', 3800, 4200);
  LD.khung9 = performance.now(); paperFlip(0); await waitMs(1700);
  await noiCho('Còn khung thứ chín thì vẫn để trống. Chẳng ai biết nó chờ cái gì.', 'ong', 3600, 4000);
  // cú đưa thư bay qua cửa sổ rồi thả lá thư xuống
  LD.cuT = performance.now(); amCuVong();
  await waitMs(2300);
  LD.thuT = performance.now();
  if (ac) glass(ac.currentTime, 84, 0.045, 2.2, 0.8);
  await waitMs(2200);
  LD.thuMo = performance.now();
  await keP('MT-13'); await waitMs(300); LD.doc = performance.now(); await waitMs(5200); LD.doc = 0;
  await waitMs(700);
  LD.cuoiT = performance.now() + 4000; lucLac(1); hoHo(800, 380, 0.85, 'to');
  await noiCho('Lên xe thôi cả đội! Điểm tiếp theo… ở tận ngoài kia cơ!', 'ong', 3000, 2400);
  LD.pha = 'bay'; LD.bayT = performance.now(); whoosh(1); lucLac(0.8);
  await waitMs(2600);
  LUU.set('j7', Date.now());
  if (SC.vutru9) go('vutru9', 1800); else go('chuong9', 1600);
}

// khung tranh thứ chín: toan trắng, phủ khăn; dùng lại ở bữa tiệc (trong: hàm vẽ nội dung)
function veKhung9(c, x, y, s, now, o = {}) {
  const w = 600, h = 370, a = o.hien ?? 1; if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(6,4,14,.5)'; c.fillRect(-w / 2 + 12, -h / 2 + 16, w, h);
  const g = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, '#f0cf80'); g.addColorStop(0.35, '#a87a34'); g.addColorStop(0.6, '#e2b95e'); g.addColorStop(1, '#8c6228'); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h);
  inkKin(c, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 4, '#201510', 3);
  const iw = w - 64, ih = h - 64; c.strokeStyle = 'rgba(60,36,14,.7)'; c.lineWidth = 3; c.strokeRect(-iw / 2 - 13, -ih / 2 - 13, iw + 26, ih + 26); c.strokeStyle = 'rgba(255,236,180,.5)'; c.lineWidth = 2; c.strokeRect(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16);
  // hoa lá chạm ở bốn góc và giữa các cạnh
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([dx, dy], i) => { c.save(); c.translate(dx * (w / 2 - 16), dy * (h / 2 - 16)); c.scale(-dx, -dy); for (let k = 0; k < 3; k++) { c.save(); c.rotate(k * 0.7 + 0.08); paint(c, curve([[0, 0], [16, -7], [42 - k % 2 * 8, 0], [16, 7]], true, 4), '#ffe6a4'); inkLine(c, [[4, 0], [34, 0]], 1.6, '#7a5220', i + k); c.restore(); } c.restore(); });
  c.save(); c.beginPath(); c.rect(-iw / 2, -ih / 2, iw, ih); c.clip(); c.fillStyle = '#e9dfc8'; c.fillRect(-iw / 2, -ih / 2, iw, ih);
  seed = 6; c.globalAlpha *= 0.25; for (let i = 0; i < 60; i++) { c.fillStyle = rnd() > 0.5 ? '#fff8e6' : '#c8b898'; c.fillRect(-iw / 2 + rnd() * iw, -ih / 2 + rnd() * ih, 20 + rnd() * 60, 1.4); } c.globalAlpha = a; if (o.trong) o.trong(c, iw, ih); c.restore();
  inkKin(c, [[-iw / 2, -ih / 2], [iw / 2, -ih / 2], [iw / 2, ih / 2], [-iw / 2, ih / 2]], 3, '#2a1c12', 5);
  if (o.mo !== undefined && o.mo < 1) { // tấm khăn nhung tuột xuống
    const m = ease(o.mo), y0 = -h / 2 - 14 + m * (h + 30), p = [[-w / 2 - 14, y0]]; for (let i = 0; i <= 10; i++) p.push([-w / 2 - 14 + (i / 10) * (w + 28), y0 + (i % 2 ? 12 : -4) * m]); for (let i = 10; i >= 0; i--) p.push([-w / 2 - 18 + (i / 10) * (w + 36), h / 2 + 26 + (i % 2 ? 10 : 0)]);
    const gk = c.createLinearGradient(-w / 2, 0, w / 2, 0); for (let i = 0; i <= 8; i++) gk.addColorStop(i / 8, i % 2 ? '#5c1c2e' : '#8a3046'); c.fillStyle = gk; c.globalAlpha = a * (1 - smooth(0.85, 1, o.mo)); c.fill(poly(p)); inkKin(c, p, 3, '#2a0c16', 2); }
  c.restore();
}
function veThuMoi(c, now, t0) { // lá thư mở ra, nét mực viết tay
  const u = now - t0, a = smooth(0, 500, u) * (1 - smooth(4700, 5200, u)); if (a <= 0) return;
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(4,4,14,.45)'; c.fillRect(-400, -400, W + 800, H + 800); c.translate(800, 430 + (1 - ease(smooth(0, 700, u))) * 60); c.rotate(-0.018);
  sang(c, 0, 0, 480, '255,220,160', 0.3); const p = [[-310, -140], [-100, -146], [120, -139], [308, -144], [314, 0], [306, 142], [90, 147], [-130, 140], [-312, 146], [-306, 10]]; c.fillStyle = 'rgba(0,0,0,.4)'; c.fill(poly(p.map(([x, y]) => [x + 9, y + 12]))); paint(c, p, '#f1e5c9'); inkKin(c, p, 2.4, '#6a5038', 4);
  text(c, 'Tiệc bày ở khung thứ chín.', 0, -52, 44, smooth(500, 1200, u), 'center', '58,40,34'); text(c, 'Nhớ mời cả người vẫn đứng ngoài khung.', 0, 16, 38, smooth(1500, 2300, u), 'center', '58,40,34');
  c.globalAlpha = a * smooth(2400, 2700, u); c.fillStyle = '#b82e40'; c.beginPath(); c.arc(0, 88, 24, 0, 6.283); c.fill(); starAt(c, 0, 88, 8, 1, '255,214,190'); c.restore();
}

SC.lau9 = {
  enter() {
    if (!BGL) bakeLau(); bakeBay9();
    const now = performance.now();
    Object.assign(LD, {
      t0: now, pha: 'vao', nhin: 0, cuoiT: 0, chamT: now, giupT: 0, cuT: 0, thuT: 0, thuMo: 0, bayT: 0, xong: 0, bayHat: [], khung9: 0, doc: 0, soiT: 0, soiXong: null, den: [800, 560],
      tranh: KHUNG8.map((q, i) => ({ ...q, i, tinh: 0 })),
    });
    J.ho = []; J.noi = null; hoLoad(); keLoad(['MT-12', 'MT-13', 'MT-14']);
    (async () => {
      await waitMs(600);
      await keP('MT-12');
      await waitMs(350);
      await noiCho('Tám bức tranh này giữ kỷ niệm của tám đêm mình đã đi qua. Chạm vào từng bức để đánh thức chúng nhé!', 'ong', 3800, 2200);
      LD.pha = 'cham'; LD.chamT = performance.now();
      hints(['chạm vào từng bức tranh khung vàng trên tường', 'đánh thức đủ tám bức tranh kỷ niệm'], 3);
    })();
  },
  leave() { hintsOff(); },
  draw(c, now, dt) {
    if (!BGL) bakeLau(); bakeBay9();
    const dem = LD.tranh.filter((q) => q.tinh).length;
    c.drawImage(BGL, 0, 0);
    veCuaVom(c, now);
    // ánh trăng mềm toả đều từ mặt trăng xuống sàn (không có mép cắt ngang giữa ô kính)
    sang(c, 830, 224, 240, '180,205,255', 0.32 + dem * 0.015);
    sang(c, 800, 460, 290, '165,195,250', 0.16 + dem * 0.012, 1.35);
    suong(c, 'lau', 500, 250, 0.004, 0.38, now, '175,190,235');
    // hai ngọn đuốc nhỏ cạnh cửa vòm
    [650, 950].forEach((tx, i) => {
      const fl = 0.85 + 0.15 * Math.sin(now * 0.015 + i * 2);
      sang(c, tx, 420, 110, '255,180,100', 0.55 * fl);
      paint(c, curve([[tx - 6, 430], [tx, 412 - fl * 5], [tx + 6, 430]], true, 3), '#ffba5a');
    });
    // 8 bức tranh khung vàng
    LD.tranh.forEach((T) => veKhung8(c, T, now));
    if (LD.khung9) veKhung9(c, 1290, SAN_L - 66, 0.44, now, { mo: smooth(LD.khung9, LD.khung9 + 1500, now), hien: smooth(LD.khung9 - 10, LD.khung9 + 500, now) });
    // soi đèn: tranh nào nằm trong vầng sáng thì cái bóng hiện dần
    if (LD.pha === 'soi') for (const T of LD.tranh) { const bx = T.x + (T.i % 2 ? 1 : -1) * 90, d = dist(LD.den, [bx, T.y + 50]); T.soi = lerp(T.soi || 0, d < 120 ? 1 : 0, 1 - Math.exp(-dt * 3.4)); if (T.soi > 0.8 && !T.bong && now - LD.soiT > 1700 && now - LD.chamT > 1200) { T.bong = now; LD.chamT = now; giotMuc(0.08); const n = LD.tranh.filter((q) => q.bong).length; if (n === 1) noi('Kia! Có đôi mắt nhìn vào kìa!', 'ong', 2200); if (n === 2) noi('Bức này cũng có…', 'ong', 1800); if (n >= 3 && LD.soiXong) { const f = LD.soiXong; LD.soiXong = null; setTimeout(f, 900); } } }
    // nến bay lơ lửng khắp đại sảnh
    NEN_LD.forEach(([x, y, s], i) => nenBay(c, x, y, s, now, i, 0.94));

    // cú đưa thư bay qua ô cửa vòm rồi lượn đi
    if (LD.cuT) {
      const u = (now - LD.cuT) / 4200;
      if (u >= 0 && u < 1) {
        const cx = lerp(695, 960, ease(u)) + Math.sin(u * Math.PI * 2) * 38;
        const cy = lerp(215, 290, Math.sin(u * Math.PI)) - (u > 0.65 ? (u - 0.65) * 260 : 0);
        const s = 0.95 + Math.sin(u * Math.PI) * 0.65;
        cuBay(c, cx, cy, s, now, Math.min(1, u * 5, (1 - u) * 4));
      }
    }
    // lá thư rơi chậm từ chú cú xuống tay hai bé
    if (LD.thuT && LD.pha !== 'bay') {
      const u = ease(smooth(LD.thuT, LD.thuT + 2000, now));
      const lx = lerp(815, 745, u) + Math.sin(u * Math.PI * 3) * 26 * (1 - u);
      const ly = lerp(310, 610, u);
      const rot = Math.sin(now * 0.004) * 0.18 * (1 - u * 0.7);
      c.save(); c.translate(lx, ly); c.rotate(rot);
      sang(c, 0, 0, 75, '255,226,165', 0.65);
      paint(c, [[-24, -15], [24, -15], [24, 15], [-24, 15]], '#f4e8cd');
      inkKin(c, [[-24, -15], [24, -15], [24, 15], [-24, 15]], 2, '#4a3628', 4);
      inkLine(c, [[-24, -15], [0, 3], [24, -15]], 1.6, '#846d58');
      c.fillStyle = '#b82e40'; c.beginPath(); c.arc(0, 3, 5, 0, 6.283); c.fill();
      c.restore();
    }

    // xe trượt & các bạn: bình thường nghỉ bên trái; khi pha='bay' thì cả đội lên xe bay vút lên ô cửa trăng
    const bayU = LD.bayT ? ease(smooth(LD.bayT, LD.bayT + 2400, now)) : 0;
    const vui = LD.cuoiT && now < LD.cuoiT;
    if (bayU < 0.02) {
      drawDoi(c, 225, SAN_L, 0.44, now, { lac: 3, cuu: 1, cho: 1, chuot: 1, ong: false, do: { sao: 1, lua: 1, thong: 1, bao: 1 } });
      // bé tím
      const bEm = vui ? 'cuoi' : LD.cuT ? 'ngac' : null;
      cu(c, 695, SAN_L, { nhay: vui ? Math.abs(Math.sin(now * 0.013)) * 13 : 0, cao: 62 }, (c2) =>
        drawEm(c2, 0, 0, 0.64, { look: LD.nhin * 0.6, nhin: LD.nhin, bieu: bEm }));
      // bé hồng cầm đèn lồng
      const hx = 780;
      cu(c, hx, SAN_L, { nhay: vui ? Math.abs(Math.sin(now * 0.013 + 1.1)) * 11 : 0, cao: 72 }, (c2) =>
        drawAnh(c2, 0, 0, 0.64, { look: LD.nhin * 0.6, nhin: LD.nhin, bieu: vui ? 'cuoi' : LD.cuT ? 'ngac' : null }));
      const lx = hx + 26, ly = SAN_L - 36;
      inkLine(c, [[hx + 18, SAN_L - 34], [lx + 8, ly - 4]], 6, INK, 1, false);
      inkLine(c, [[hx + 18, SAN_L - 34], [lx + 8, ly - 4]], 4, '#ff9fb8', 2, false);
      drawLantern(c, lx + 10, ly + 14, 0.85, P9.pink, 1);
      // ông già Noel
      cu(c, 925, SAN_L, { nhay: vui ? Math.abs(Math.sin(now * 0.018)) * 6 : 0, cao: 170 }, (c2) =>
        drawOng(c2, 0, 0, 0.8, { look: LD.nhin * 0.4, nhin: LD.nhin, cuoi: vui }));
      J.ongXY = [915, 535];
    } else {
      // cả đội lên xe bay vòng lên hướng bầu trời đêm
      if (!LD.duong) LD.duong = duong9([[-700, SAN_L], [225, SAN_L], [470, SAN_L - 6], [660, 610], [770, 480], [815, 370], [835, 270], [850, 150]]);
      const D = LD.duong, sc = lerp(0.44, 0.05, bayU), A0 = lerp(925, D.dai - 190, bayU), at = D.at(A0, sc);
      dai9(c, at, sc, 1500, smooth(0.05, 0.4, bayU) * (1 - smooth(0.85, 1, bayU)), now);
      const kq = veDoiTheo(c, at, sc, now, { chay: 1, troi: (u) => (SAN_L - at(u)[1]) / 60, dat: SAN_L, cuoi: true, da: 0.6 * (1 - bayU) }), dx = kq.xe[0], dy = kq.xe[1];
      sang(c, dx, dy - 20 * sc, 60 + 300 * sc, '255,215,140', 0.6 * (1 - bayU * 0.5));
      J.ongXY = [clamp(dx, 260, 1340), clamp(dy - 140, 220, 560)];
    }

    // hạt bụi phép bắn ra khi chạm tranh
    LD.bayHat = LD.bayHat.filter((h) => {
      const u = (now - h.t) / 950; if (u >= 1) return false;
      h.x += h.vx * dt; h.y += h.vy * dt; h.vy += 40 * dt;
      lap(c, h.x, h.y, 2.4 * (1 - u * 0.5), 1 - u, h.rgb);
      return true;
    });
    bui(c, now, 26, 60, 140, W - 120, 560, '255,222,155', 0.72, 120);

    // lớp tối nhẹ mở sáng ở cửa trăng, nến, nhân vật và các bức tranh đã tỉnh
    const loSang = [
      { x: 800, y: 310, r: 340, a: 0.72 },
      { x: 790, y: 650, r: 300, a: 0.75 },
      { x: 240, y: 670, r: 230, a: 0.5 },
      ...LD.tranh.filter((q) => q.tinh).map((q) => ({ x: q.x, y: q.y, r: 195, a: 0.7 })),
      ...NEN_LD.slice(0, 8).map(([x, y]) => ({ x, y: y - 24, r: 135, a: 0.42 })),
    ];
    const toi = LD.soiT ? smooth(LD.soiT, LD.soiT + 1400, now) * (1 - (LD.khung9 ? smooth(LD.khung9, LD.khung9 + 2500, now) : 0)) : 0;
    if (toi > 0.01) { darkness(c, 0.2 + 0.62 * toi, [{ x: LD.den[0], y: LD.den[1], r: 250, a: 0.98 }, { x: 800, y: 650, r: 210, a: 0.6 }, { x: 800, y: 300, r: 200, a: 0.25 }, ...LD.tranh.filter((q) => q.bong).map((q) => ({ x: q.x, y: q.y + 20, r: 170, a: 0.6 }))], '6,6,20'); if (LD.pha === 'soi') { sang(c, LD.den[0], LD.den[1], 210, '255,190,150', 0.3); mem9(c, 'dom', LD.den[0], LD.den[1], 34, 34, 0.9); } }
    else darkness(c, 0.36 - dem * 0.022, loSang, '8,6,20');
    if (LD.doc) veThuMoi(c, now, LD.doc);
    veHo(c, now); veNoi(c, now);
    vignette(c, 0.52); grain(c, 0.4);

    if (LD.pha === 'soi' && now - LD.chamT > 16000) { const T = LD.tranh.find((q) => !q.bong); if (T) { LD.chamT = now; const q = [T.x + (T.i % 2 ? 1 : -1) * 90, T.y + 50]; LD.den = q; } }
    // không bao giờ kẹt: chậm tay >18s thì ông già Noel tự đánh thức hộ 1 bức
    if (LD.pha === 'cham' && now - LD.chamT > 18000 && now - LD.giupT > 14000) {
      const ngu = LD.tranh.find((q) => !q.tinh);
      if (ngu) {
        LD.giupT = now;
        noi('Để ông gọi hộ bức này nhé!', 'ong', 2000);
        tinhTranh(ngu, true);
      }
    }
  },
  down(p) {
    if (LD.pha === 'soi') { LD.den = [...p]; LD.keo = 1; return; }
    if (LD.pha !== 'cham') return;
    const hit = LD.tranh.find((q) => !q.tinh && Math.abs(p[0] - q.x) < TW * 0.56 && Math.abs(p[1] - q.y) < TH * 0.58);
    if (hit) { tinhTranh(hit, false); return; }
    // chạm ông già Noel: cười HÔ nhỏ vui vẻ
    if (dist(p, [925, SAN_L - 80]) < 85 * TAY) { LD.cuoiT = performance.now() + 1200; hoHo(925, SAN_L - 190, 0.45, 'nho'); }
  },
  move(p, b) { if (LD.pha === 'soi' && b) { LD.den = [...p]; LD.nhin = p[0] < 800 ? -0.8 : 0.8; } },
  up() { return true; },
};
