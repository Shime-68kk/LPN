// xuất bộ hình Noel cho trang chủ:  node noel-nha.mjs <thư mục ra> [tên,tên]   (cần máy chủ 8080; tên: mai day nhanh chau giay chan loc xe)
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; const D = path.dirname(new URL(import.meta.url).pathname), rq = createRequire(path.join(D, '../sinh-nhat/x.js')), { chromium } = rq('playwright'); const RA = process.argv[2], CHON = (process.argv[3] || 'mai,day,nhanh,chau,giay,chan,loc,xe').split(','); fs.mkdirSync(RA, { recursive: true });
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--disable-gpu'] }), p = await b.newPage(); p.on('pageerror', (e) => console.log('LỖI', e.message)); p.on('console', (m) => console.log(m.text()));
await p.route('**/__trong', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><body></body>' })); await p.goto('http://localhost:8080/__trong');
await p.addScriptTag({ content: ['lo.js', 'huou16.js', 'noel-nha.js'].map((f) => fs.readFileSync(path.join(D, f), 'utf8')).join('\n') + `
window.__ra = async (t) => { const tai = (u) => new Promise((ok, k) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => k(new Error(u)); i.src = u; }), N = '/home/noel/', V = '/story/dem-dai/ve/'; let cv, q = 0.9;
  if (t === 'mai') { X = 2.6; cv = nuong('a', 0, 0, 390, 236, mai19); q = 0.8; }
  if (t === 'day') { X = 3; const k = nuong('a', 0, -6, 390, 104, day19); let z; [cv, z] = tam(k.width, k.height); z.filter = 'drop-shadow(0 18px 14px rgba(34,0,16,.6))'; z.drawImage(k, 0, 0); q = 0.88; }
  if (t === 'nhanh') { X = 3; cv = nuong('a', 0, -8, 100, 84, nhanhNho19); }
  if (t === 'chau') { X = 2.2; const [a, s] = [await tai(N + 'toi.webp'), await tai(N + 'sang.webp')]; cv = nuong('a', -190, -262, 380, 418, (c) => chau19(c, a, s)); }
  if (t === 'giay') { X = 1.5; cv = nuong('a', 0, 0, 300, 300, giay19); q = 0.8; }
  if (t === 'chan') { X = 2.8; const A = { cay: await tai(V + 'e1cay.webp'), nha: await tai(V + 'e5nha.webp'), den: await tai(V + 'e6den.webp'), thong: await tai(V + 'e5thong.webp') }; cv = nuong('a', 0, 0, 390, 220, (c) => chan19(c, A)); q = 0.86; }
  if (t === 'loc') { cv = tamLoc19(); q = 0.74; }
  if (t === 'xe') { X = 1.5; const im = await tai(V + 'xe.webp'), M = (await (await fetch(V + 'xe.js')).text()).match(/=(\\{.*\\});?/)[1]; cv = nuong('a', -225, -190, 420, 235, (c) => xe19(c, im, JSON.parse(M).m)); }
  const u = await new Promise((ok) => cv.toBlob((bb) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(bb); }, 'image/webp', q)); return { u, w: cv.width, h: cv.height }; }; window.__den = () => ({ DENMAI, DENDAY });` });
for (const t of CHON) { const T = Date.now(), r = await p.evaluate((x) => __ra(x), t); fs.writeFileSync(path.join(RA, t + '.webp'), Buffer.from(r.u.split(',')[1], 'base64')); console.log(t, r.w + 'x' + r.h, (fs.statSync(path.join(RA, t + '.webp')).size / 1024).toFixed(0) + ' KB', ((Date.now() - T) / 1000).toFixed(1) + 's'); }
console.log(JSON.stringify(await p.evaluate(() => { const d = __den(); return { mai: d.DENMAI, day: d.DENDAY.map((q) => q.map((v) => +(+v).toFixed(2))) }; }))); await b.close();
