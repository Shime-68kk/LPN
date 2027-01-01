// Gửi thông báo đẩy khi nhật ký có bài mới hay bình luận mới (home/diary.js gọi sau khi lưu lên Firebase).
// Chạy riêng trên Cloudflare (worker "lpn-push"), tách khỏi trang chính vì cần giữ khoá bí mật VAPID.
//   POST /diary  { from: "quang" | "thuy", id: "<mã trang nhật ký>", cid?: "<mã bình luận>" }
//   POST /don    { ma, mau: [số mẫu], truoc, nhan, ai, man, thu }   đơn chơi của trang story/vo-tai-nghe/ (0đ), xem phần "Shop" bên dưới
// Worker tự đọc lại trang đó trên Firebase để soạn nội dung, nên không ai gửi được chữ tuỳ ý:
// chỉ báo khi bài / bình luận đúng là của người gửi, vừa viết trong 15 phút, và mỗi cái một lần
// (đánh dấu ở diary/{mã}/notified/{post | mã bình luận}; Firebase chỉ cho ghi vào diary/ và lpn/players/).
// Khoá bí mật: secret VAPID_JWK (privateJwk trong ~/.config/lpn-push/vapid.json). Cách cài: README.md cùng thư mục.

const DB = 'https://yeult-diary-default-rtdb.asia-southeast1.firebasedatabase.app/';
const PUBLIC_KEY = 'BIL-ajE7FIJEbzbnMxi92I9Ov_kbwBCJFrmapYuaQc-rWIKgZOUBr5Zj1ZJNTP29KFtFjrCVNKTRII6C8KOGumU';
const SUBJECT = 'https://lpn.luongquang060804.workers.dev';
const WHO = { thuy: 'Lệ Thủy', quang: 'Anh Quang' };
const FRESH = 15 * 60 * 1000;
const ORIGINS = [SUBJECT, /^http:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|172\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+)(:\d+)?$/];

const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const concat = (...parts) => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let i = 0;
  for (const p of parts) { out.set(p, i); i += p.length; }
  return out;
};
async function hmac(key, data) {
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, data));
}

// Chữ ký VAPID (JWT ES256) cho dịch vụ đẩy của máy nhận (Apple, Google, Mozilla).
async function vapidHeader(endpoint, jwk) {
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const head = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const body = b64u(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SUBJECT })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(head + '.' + body));
  return 'vapid t=' + head + '.' + body + '.' + b64u(sig) + ', k=' + PUBLIC_KEY;
}

// Mã hoá nội dung theo RFC 8291 (aes128gcm), giống tools/push.mjs nhưng dùng WebCrypto.
export async function encrypt(sub, text) {
  const uaPublic = unb64u(sub.keys.p256dh);
  const auth = unb64u(sub.keys.auth);
  const pair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPublic = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPublic, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, pair.privateKey, 256));
  const ikm = await hmac(await hmac(auth, shared), concat(enc.encode('WebPush: info\0'), uaPublic, asPublic, [1]));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, enc.encode('Content-Encoding: aes128gcm\0\x01'))).slice(0, 16);
  const nonce = (await hmac(prk, enc.encode('Content-Encoding: nonce\0\x01'))).slice(0, 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, concat(enc.encode(text), [2])));
  return concat(salt, [0, 0, 16, 0], [asPublic.length], asPublic, body);
}

async function db(path, method, body) {
  const res = await fetch(DB + path + '.json', {
    method: method || 'GET',
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error('Firebase ' + res.status);
  return res.json();
}

const snippet = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);

// Soạn thông báo từ dữ liệu thật trên Firebase; trả null nếu không có gì để báo.
async function compose({ from, id, cid }) {
  if (!WHO[from] || typeof id !== 'string' || !/^[\w-]{1,64}$/.test(id)) return null;
  if (cid !== undefined && (typeof cid !== 'string' || !/^[\w-]{1,64}$/.test(cid))) return null;
  const entry = await db('diary/' + id);
  if (!entry) return null;
  const name = WHO[from];
  if (cid) {
    const list = Array.isArray(entry.comments) ? entry.comments : Object.values(entry.comments || {});
    const c = list.find((x) => x && x.id === cid);
    if (!c || c.by !== from || !(Date.now() - c.timestamp < FRESH)) return null;
    return { key: cid, title: name + ' vừa bình luận!', body: '“' + snippet(String(c.text || ''), 120) + '”' };
  }
  if (entry.author !== from || !(Date.now() - entry.timestamp < FRESH)) return null;
  const text = String(entry.text || '').trim();
  return {
    key: 'post',
    title: name + ' vừa viết nhật ký!',
    body: text ? snippet(text, 140) : 'Có một tấm ảnh mới, chạm để xem nha 📷',
  };
}

// Gửi một thông báo tới mọi máy của một người, trả số máy đã nhận.
async function push(env, to, payload) {
  const subs = (await db('lpn/players/' + to + '/push')) || {};
  const jwk = JSON.parse(env.VAPID_JWK);
  let sent = 0;
  for (const [sid, sub] of Object.entries(subs)) {
    try {
      const res = await fetch(sub.endpoint, {
        method: 'POST',
        headers: {
          Authorization: await vapidHeader(sub.endpoint, jwk),
          'Content-Encoding': 'aes128gcm',
          'Content-Type': 'application/octet-stream',
          TTL: String(3 * 24 * 3600),
          Urgency: 'high',
        },
        body: await encrypt(sub, payload),
      });
      if (res.ok) sent++;
      // Máy đã tắt thông báo hay gỡ app: địa chỉ nhận hết hạn, xoá khỏi Firebase.
      if (res.status === 404 || res.status === 410) await db('lpn/players/' + to + '/push/' + sid, 'DELETE');
    } catch (e) { /* máy này lỗi thì thử máy khác */ }
  }
  return sent;
}

async function notify(req, env) {
  const msg = await compose(req);
  if (!msg) return { sent: 0, skip: 'nothing' };
  // Mỗi bài / bình luận chỉ báo một lần.
  const mark = 'diary/' + req.id + '/notified/' + msg.key;
  if (await db(mark)) return { sent: 0, skip: 'done' };
  await db(mark, 'PUT', Date.now());
  const to = req.from === 'quang' ? 'thuy' : 'quang';
  const payload = JSON.stringify({ title: msg.title, body: msg.body, url: 'home/?mo=nhat-ky', tag: 'nhat-ky-' + req.id + '-' + msg.key });
  return { sent: await push(env, to, payload) };
}

// ===== Shop vỏ tai nghe (story/vo-tai-nghe/) =====
// Đơn lưu ở lpn/players/quang/shop/{mã}; cùng một mã gửi lại thì trả số cũ, không báo lần hai.
// Sổ trống thì đếm từ số 1. thu: chỉ kiểm, không lưu, không báo.
const MAU = { 1: 'Nắp và thân', 2: 'Đóng thì ngủ, mở thì thức', 3: 'Lưng tựa lưng', 4: 'Chung chăn', 5: 'Đội vỏ dừa', 6: 'Giọt nước ánh sáng', 7: 'Cầm lái', 8: 'Thương muốn ăn luôn', 9: 'Đè bẹp', 10: 'Véo má' }, TMOC = ['', 'cá voi', 'nghiêng ô', 'rái cá nắm tay', 'cánh cụt tặng sỏi', 'đuôi chụm đuôi', 'nấm che cho ốc', 'khủng long ôm trứng', 'ong thơm má hoa', 'một cốc hai ống hút', 'T xoa đầu Q', 'hai bé tai nghe', 'bóng bay chở em'], TCHAT = ['', 'men viền vàng', 'gỗ', 'nhung'], GOI = (k) => (k > 11 ? MAU[k] : k + '. ' + MAU[k]);
TMOC.forEach((t, m) => { if (m) MAU[11 + m] = 'Móc khóa ' + t; }); // món 12 trở đi là móc khóa: số món = số móc + 11
// Mở bằng link ngoài app thì không có tên người dùng: đoán theo cỡ màn hình điện thoại của hai người.
const MAY = { '393x852': 'thuy', '428x926': 'quang' };
export async function order(req, env) {
  const ma = typeof req.ma === 'string' && /^[a-z0-9]{4,12}$/.test(req.ma) ? req.ma : null;
  const mau = Array.isArray(req.mau) ? [...new Set(req.mau.map(Number))].filter((k) => MAU[k]) : [];
  if (!ma || !mau.length) return null;
  const treo = {}; for (const k of mau) { const m = Number((req.treo || {})['m' + k]); if (k < 10 && TMOC[m] && (k !== 6 || m > 2)) treo['m' + k] = m; } // móc mua thêm treo vào mẫu
  const chat = {}; for (const k of mau) { const c = Number((req.chat || {})['m' + k]); if (TCHAT[c] && (k > 11 || k === 6 || treo['m' + k])) chat['m' + k] = c; } // chất liệu móc
  const ban = (k) => (chat['m' + k] ? ' bản ' + TCHAT[chat['m' + k]] : ''), them = (k) => (treo['m' + k] ? ' thêm móc ' + TMOC[treo['m' + k]] + ban(k) : ''), dem = mau.length + Object.keys(treo).length;
  const nhan = String(req.nhan || '').trim().slice(0, 500);
  const truoc = mau.includes(Number(req.truoc)) ? Number(req.truoc) : mau.length === 1 ? mau[0] : 0;
  const who = Object.hasOwn(WHO, req.ai) ? req.ai : Object.hasOwn(MAY, req.man) ? MAY[req.man] : '';
  const ai = WHO[who] || 'Máy lạ';
  const cu = (await db('lpn/players/quang/shop')) || {};
  if (cu[ma]) return { so: cu[ma].so };
  const ds = Object.values(cu);
  if (ds.filter((d) => Date.now() - d.at < 3600000).length >= 12) return { ban: true };
  const so = Math.max(0, ...ds.map((d) => d.so || 0)) + 1;
  if (req.thu) return { so, thu: true };
  await db('lpn/players/quang/shop/' + ma, 'PUT', { so, at: Date.now(), ai: who, mau, treo, chat, truoc, nhan });
  const body = [
    truoc ? 'Làm trước: ' + GOI(truoc) + (truoc > 11 ? ban(truoc) : them(truoc) && ',' + them(truoc)) : '',
    nhan ? 'Ghi chú: “' + snippet(nhan, 300) + '”' : 'Không có ghi chú.',
    'Đơn số ' + so + (mau.length > 1 ? ', ' + (mau.length === Object.keys(MAU).length ? 'lấy hết cả shop' : dem + ' món: ' + [['vỏ số ', mau.filter((k) => k < 12).map((k) => k + them(k))], ['móc khóa ', mau.filter((k) => k > 11).map((k) => TMOC[k - 11] + ban(k))]].filter((x) => x[1].length).map((x) => x[0] + x[1].join(', ')).join('; ')) : ''),
    'Bấm vào để xem việc cần làm.',
  ].filter(Boolean).join('\n');
  const sent = await push(env, 'quang', JSON.stringify({ title: ai + ' vừa đặt hàng', body, url: 'story/vo-tai-nghe/?don=' + ma, tag: 'shop-' + ma }));
  return { so, sent };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = ORIGINS.some((o) => (typeof o === 'string' ? o === origin : o.test(origin)));
    const cors = allowed ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' } : {};
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const path = new URL(request.url).pathname;
    if (request.method !== 'POST' || (path !== '/diary' && path !== '/don') || !allowed) return new Response('Không có gì ở đây.', { status: 404 });
    let req;
    try { req = await request.json(); } catch (e) { return new Response('Sai định dạng.', { status: 400, headers: cors }); }
    try {
      if (path === '/don') {
        const d = await order(req || {}, env);
        return Response.json(d || { loi: 'đơn trống' }, { status: !d ? 400 : d.ban ? 429 : 200, headers: cors });
      }
      return Response.json(await notify(req, env), { headers: cors });
    } catch (e) {
      return Response.json({ sent: 0, error: e.message }, { status: 502, headers: cors });
    }
  },
};
