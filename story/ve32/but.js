// Bút vẽ chung cho cả game: mọi phòng, mọi đồ đều đi qua đây để giữ một nét.
(() => {
const NET = '#17110f', W = 1000, H = 461;
const R = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const lg = (g, x0, y0, x1, y1, ...c) => { const l = g.createLinearGradient(x0, y0, x1, y1); c.forEach((v, i) => Array.isArray(v) ? l.addColorStop(v[0], v[1]) : l.addColorStop(c.length < 2 ? 0 : i / (c.length - 1), v)); return l; };
const rg = (g, x, y, r, ...c) => { const l = g.createRadialGradient(x, y, 0, x, y, r); c.forEach((v, i) => Array.isArray(v) ? l.addColorStop(v[0], v[1]) : l.addColorStop(c.length < 2 ? 0 : i / (c.length - 1), v)); return l; };
const net = (g, w = 2.6, m = NET) => { g.strokeStyle = m; g.lineWidth = w; g.stroke(); };
const P = (g, ...a) => { g.beginPath(); for (const s of a) { const [k, ...v] = s; k === 'M' ? g.moveTo(...v) : k === 'L' ? g.lineTo(...v) : k === 'Q' ? g.quadraticCurveTo(...v) : k === 'C' ? g.bezierCurveTo(...v) : k === 'A' ? g.arc(...v) : k === 'E' ? g.ellipse(...v) : g.closePath(); } };
const DONG = ['#7c5725', '#e8c77e', '#a97b36', '#5c3d18'], GO = ['#94663f', '#70472d', '#482c1c'];
// vân gỗ nằm ngang trong một vùng
const van = (g, x, y, w, h, n, q, o = .16) => { for (let i = 0; i < n; i++) { const a = x + q() * w, b = y + 2 + q() * (h - 4), l = 24 + q() * 70; g.strokeStyle = `rgba(36,18,10,${o * (.5 + q())})`; g.lineWidth = .7 + q() * .6; g.beginPath(); g.moveTo(a, b); g.bezierCurveTo(a + l * .3, b + (q() - .5) * 3, a + l * .6, b + (q() - .5) * 3, a + l, b + (q() - .5) * 2); g.stroke(); } };
const oc = (g, x, y, r = 5, a = .5) => { g.fillStyle = rg(g, x - r * .3, y - r * .3, r * 1.35, '#f1d391', '#8f672c'); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); net(g, 1.4); g.beginPath(); g.moveTo(x - Math.cos(a) * r * .62, y - Math.sin(a) * r * .62); g.lineTo(x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62); net(g, 1.4); };
window.BUT = { NET, W, H, R, mk, rr, lg, rg, net, P, DONG, GO, van, oc };
})();
