// noi.js — nối hai máy: gửi, nhận, giờ chung. Mỗi tin có số riêng nên đi nhiều đường cùng lúc cũng chỉ nhận một lần.
// Đường đi: 'bc' (hai khung trong cùng một trang, để xem thử), 'ws' (máy chủ ở nhà), 'rtc' (thẳng máy sang máy), 'fb' (dự phòng qua Firebase, chỉ bật khi được phép).
'use strict';
window.HO = window.HO || {};
HO.noi = ({ phong, ben, duong = ['ws', 'rtc'], fb = '', may = '' }) => {
  const kia = ben === 'anh' ? 'em' : 'anh', goc = performance.timeOrigin, minh = () => goc + performance.now();
  const N = { ben, kia, co: false, tre: 0, lech: ben === 'anh' ? 0 : null, duongDung: '', nghe: {}, luc: 0 };
  const ma = Math.random().toString(36).slice(2, 7); let so = 0; const da = new Map(); // số tin đã nhận theo từng phiên của máy kia
  const cong = {}; // tên đường → { gui(chuỗi, gấp), mo }
  // giờ chung là giờ của máy hồng; máy tím cộng thêm độ lệch đo được (dịch từ từ cho khỏi giật)
  let lechNay = 0; N.gio = () => minh() + (ben === 'anh' ? 0 : lechNay);
  N.khi = (k, f) => { N.nghe[k] = f; return N; };
  const nhan = (s, duongNao) => {
    let g; try { g = JSON.parse(s); } catch (e) { return; } if (!g || g.b !== kia || !Array.isArray(g.d)) return;
    if (g.m) { let t = da.get(g.m); if (!t) { t = { max: 0, co: new Set() }; da.set(g.m, t); if (da.size > 4) da.delete(da.keys().next().value); } if (g.n) { if (t.co.has(g.n) || g.n < t.max - 600) return; t.co.add(g.n); t.max = Math.max(t.max, g.n); if (t.co.size > 900) t.co = new Set([...t.co].filter((x) => x > t.max - 600)); } }
    N.luc = minh(); if (cong[duongNao]) cong[duongNao].luc = N.luc; if (!N.co) { N.co = true; N.nghe.co && N.nghe.co(true); }
    for (const e of g.d) {
      if (e.k === '_p') { gui1({ k: '_q', a: e.a, b: minh() }, duongNao); continue; }
      if (e.k === '_q') { dongHo(e, duongNao); continue; }
      if (e.k === '_rtc') { rtcNhan(e); continue; }
      const f = N.nghe[e.k]; if (f) try { f(e); } catch (x) { console.error('noi', e.k, x); }
    }
  };
  const goi = (d, danhSo) => JSON.stringify({ b: ben, m: ma, n: danhSo ? ++so : 0, d });
  // chọn đường nhanh nhất đang mở cho tin chảy liên tục; tin quan trọng thì đi mọi đường
  const nhanhNhat = () => ['bc', 'rtc', 'ws', 'fb'].find((k) => cong[k] && cong[k].mo);
  const gui1 = (e, k) => { const c = cong[k]; if (c && c.mo) c.gui(goi([e], false)); };
  N.gui = (e) => { const s = goi([e], true); for (const k in cong) if (cong[k].mo) cong[k].gui(s); };
  let choFb = null; N.chay = (e) => { const k = nhanhNhat(); if (!k) return; N.duongDung = k; if (k === 'fb') { choFb = e; return; } cong[k].gui(goi([e], false), true); };
  // đo giờ
  const mau = []; const dongHo = (e, k) => { const t = minh(), r = t - e.a; if (r < 0 || r > 3000) return; mau.push({ r, l: e.b + r / 2 - t, t, k }); while (mau.length > 40) mau.shift();
    const moi = mau.filter((m) => t - m.t < 30000).sort((a, b) => a.r - b.r).slice(0, 5); N.tre = moi[0].r; const l = moi.reduce((a, m) => a + m.l, 0) / moi.length; if (N.lech === null) lechNay = l; N.lech = l; };
  let dem = 0; const nhip = () => { dem++; const k = nhanhNhat(); if (k) gui1({ k: '_p', a: minh() }, k); if (ben === 'em' && N.lech !== null) { const d = N.lech - lechNay; lechNay += Math.abs(d) > 400 ? d : Math.max(-4, Math.min(4, d)); }
    if (N.co && minh() - N.luc > 6500) { N.co = false; N.nghe.co && N.nghe.co(false); } };
  setInterval(nhip, 700); for (let i = 1; i < 9; i++) setTimeout(nhip, i * 160);

  // --- cùng một trang
  if (duong.includes('bc')) { const b = new BroadcastChannel('ho-' + phong); b.onmessage = (e) => nhan(e.data, 'bc'); cong.bc = { mo: true, gui: (s) => b.postMessage(s) }; }
  // --- máy chủ ở nhà
  if (duong.includes('ws')) { let cho = 400; const mo = () => { let w; try { w = new WebSocket((may ? 'wss://' + may : (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host) + '/ho/' + phong); } catch (e) { return; }
      const c = cong.ws = { mo: false, dong: () => { try { w.close(); } catch (e) {} }, gui: (s) => { if (w.readyState === 1 && w.bufferedAmount < 60000) w.send(s); } }; w.onopen = () => { c.mo = true; cho = 400; nhip(); chao(); }; w.onmessage = (e) => nhan(e.data, 'ws'); w.onclose = () => { c.mo = false; cho = Math.min(8000, cho * 1.7); setTimeout(mo, cho); }; w.onerror = () => {}; }; mo(); }
  // --- thẳng máy sang máy: máy hồng mời, máy tím đáp; bắt tay đi nhờ đường đang mở
  let pc = null, kenh = null, hen = 0, lanThu = 0; const rtcGui = (e) => N.gui(Object.assign({ k: '_rtc' }, e));
  const rtcDung = () => { clearTimeout(hen); if (pc) { pc.onicecandidate = pc.onconnectionstatechange = null; try { pc.close(); } catch (e) {} } pc = kenh = null; if (cong.rtc) cong.rtc.mo = false; };
  const gan = (d) => { kenh = d; const c = cong.rtc = { mo: false, gui: (s) => { if (d.readyState === 'open' && d.bufferedAmount < 60000) try { d.send(s); } catch (e) {} } }; d.onopen = () => { c.mo = true; clearTimeout(hen); lanThu = 0; nhip(); }; d.onclose = () => { c.mo = false; }; d.onmessage = (e) => nhan(e.data, 'rtc'); };
  const lap = (lan) => { rtcDung(); pc = new RTCPeerConnection({ iceServers: [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302'] }] }); pc.lan = lan; pc.cho = []; pc.onicecandidate = (e) => { if (e.candidate) rtcGui({ v: 'c', lan, c: e.candidate.toJSON() }); }; pc.ondatachannel = (e) => gan(e.channel);
    const p = pc; pc.onconnectionstatechange = () => { if (p === pc && (p.connectionState === 'failed' || p.connectionState === 'closed')) { if (cong.rtc) cong.rtc.mo = false; if (ben === 'anh') thuLai(); } }; return pc; };
  const thuLai = () => { clearTimeout(hen); if (++lanThu > 6) return; hen = setTimeout(rtcMoi, 1200 * lanThu); };
  const rtcMoi = async () => { if (ben !== 'anh' || !window.RTCPeerConnection || !duong.includes('rtc') || (cong.rtc && cong.rtc.mo)) return; try { const p = lap(Math.random().toString(36).slice(2, 7)); gan(p.createDataChannel('ho', { ordered: false, maxRetransmits: 1 })); await p.setLocalDescription(await p.createOffer()); rtcGui({ v: 'o', lan: p.lan, s: p.localDescription.sdp }); hen = setTimeout(() => { if (p === pc && !(cong.rtc && cong.rtc.mo)) thuLai(); }, 9000); } catch (e) { console.warn('rtc', e); } };
  const them = async (p, c) => { try { await p.addIceCandidate(c); } catch (e) {} };
  const rtcNhan = async (e) => { if (!window.RTCPeerConnection || !duong.includes('rtc')) return; try {
      if (e.v === 'o' && ben === 'em') { const p = lap(e.lan); await p.setRemoteDescription({ type: 'offer', sdp: e.s }); await p.setLocalDescription(await p.createAnswer()); rtcGui({ v: 'a', lan: e.lan, s: p.localDescription.sdp }); p.cho.splice(0).forEach((c) => them(p, c)); }
      else if (e.v === 'a' && ben === 'anh' && pc && pc.lan === e.lan) { const p = pc; await p.setRemoteDescription({ type: 'answer', sdp: e.s }); p.cho.splice(0).forEach((c) => them(p, c)); }
      else if (e.v === 'c' && pc && pc.lan === e.lan) { if (pc.remoteDescription) them(pc, e.c); else pc.cho.push(e.c); }
      else if (e.v === 'xin' && ben === 'anh' && !(cong.rtc && cong.rtc.mo)) { lanThu = 0; rtcMoi(); }
    } catch (x) { console.warn('rtc nhan', x); } };
  const chao = () => { if (duong.includes('rtc')) { if (ben === 'anh') setTimeout(rtcMoi, 300); else setTimeout(() => rtcGui({ v: 'xin' }), 500); } }; N.nghe._co = chao;
  // --- dự phòng qua Firebase: mỗi máy ghi đè một ô nhỏ của mình, ô giữ 24 tin gần nhất; máy kia nghe ô đó
  if (fb && duong.includes('fb')) { const o = (b) => fb + (b === 'anh' ? 'quang' : 'thuy') + '/ho/' + phong + '.json'; let ds = [], ban = false, can = false; const day = async () => { if (ban) { can = true; return; } ban = true; can = false; try { await fetch(o(ben), { method: 'PUT', body: JSON.stringify({ t: Date.now(), d: ds.slice(-14) }) }); } catch (e) {} ban = false; if (can) day(); };
    let id = 0; const c = cong.fb = { mo: false, gui: (s) => { const nhanh = ['rtc', 'ws'].some((k) => cong[k] && cong[k].mo && minh() - (cong[k].luc || -1e9) < 5000); if (nhanh && !s.includes('"_rtc"')) return; ds.push([++id, s]); if (ds.length > 30) ds = ds.slice(-14); day(); } }; const thay = new Set(); let es = null, esLuc = 0; const nghePut = (e) => { esLuc = minh(); let v; try { v = JSON.parse(e.data).data; } catch (x) { return; } if (!v || !v.d || Date.now() - v.t > 20000) return; for (const [i, s] of v.d) { const kk = i + s.length + s.slice(0, 40); if (thay.has(kk)) continue; thay.add(kk); if (thay.size > 400) thay.delete(thay.values().next().value); nhan(s, 'fb'); } }; const moEs = () => { if (es) try { es.close(); } catch (e) {} esLuc = minh(); es = new EventSource(o(kia)); es.addEventListener('put', nghePut); es.addEventListener('keep-alive', () => { esLuc = minh(); }); es.onopen = () => { esLuc = minh(); N.gui({ k: 'chao' }); if (!c.mo) { c.mo = true; nhip(); chao(); } }; }; moEs();
    // điện thoại vừa quay lại từ app khác, hoặc tai nghe im quá lâu (hay treo khi tắt màn hình): mở tai nghe mới, rồi nối thẳng lại từ đầu
    c.thuc = () => { moEs(); lanThu = 0; if (!(cong.rtc && cong.rtc.mo && minh() - (cong.rtc.luc || -1e9) < 3000)) { if (cong.rtc) cong.rtc.mo = false; setTimeout(chao, 700); } }; setInterval(() => { if (!document.hidden && !N.co && minh() - esLuc > 12000) moEs(); }, 3000);
    setInterval(() => { if (choFb && nhanhNhat() === 'fb') { c.gui(goi([choFb], true)); choFb = null; } }, 140); }
  // máy vừa mở khoá, hoặc im lặng quá lâu: đóng ổ cắm cũ để nó tự nối lại (điện thoại hay treo ổ cắm khi tắt màn hình)
  let lanThuc = 0; let fbThuc = 0; N.thuc = () => { if (cong.fb && cong.fb.thuc && minh() - fbThuc > 1500) { fbThuc = minh(); cong.fb.thuc(); } const c = cong.ws; if (!c || !c.dong || minh() - N.luc < 3500 || minh() - lanThuc < 6000) return; lanThuc = minh(); c.dong(); };
  setInterval(() => { if (N.luc && !N.co && minh() - N.luc > 12000 && minh() - lanThuc > 12000 && typeof document !== 'undefined' && !document.hidden) N.thuc(); }, 3000);
  N.moDuong = () => Object.keys(cong).filter((k) => cong[k].mo); N.cong = cong;
  // lúc mới nối lại thì chào một câu để máy kia biết và gửi lại trạng thái
  setTimeout(() => N.gui({ k: 'chao' }), 120); return N;
};
