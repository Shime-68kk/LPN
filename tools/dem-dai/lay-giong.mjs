// Lấy giọng kể Thủy đã thu ở story/dem-dai/giong.html về máy để ghép vào game.
//   node --dns-result-order=ipv4first tools/dem-dai/lay-giong.mjs        → chỉ xem đã thu bao nhiêu câu, đã bấm "Gửi cho anh" chưa
//   node --dns-result-order=ipv4first tools/dem-dai/lay-giong.mjs --tai  → tải hết về _giong-thuy/ (không đưa lên git):
//        goc/<mã>.<webm|m4a> bản gốc, <mã>.mp3 đã lọc ồn (cắt tiếng ù thấp, giảm xì nền) và cân âm lượng.
// Ghép vào game: xem đầu file tools/dem-dai/ghep-giong.py (làm sạch, khớp nhịp, ghi ra story/dem-dai/am/ke3/), rồi tăng ?v= trong ke.js.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const DB = 'https://yeult-diary-default-rtdb.asia-southeast1.firebasedatabase.app/diary/_giong';
const RA = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../_giong-thuy');
const tai = process.argv.includes('--tai');

const ds = await (await fetch(DB + '.json?shallow=true')).json() || {};
const ma = Object.keys(ds).filter((k) => k[0] !== '_').sort();
const xong = await (await fetch(DB + '/_xong.json')).json();
console.log(`Đã thu ${ma.length} câu.`, xong ? `Thủy bấm "Gửi cho anh" lúc ${new Date(xong.at).toLocaleString('vi-VN')} (${xong.n} câu).` : 'Chưa bấm "Gửi cho anh".');
console.log(ma.join(' '));
if (!tai) process.exit(0);

fs.mkdirSync(path.join(RA, 'goc'), { recursive: true });
for (const id of ma) {
  const x = await (await fetch(`${DB}/${id}.json`)).json();
  if (!x || !x.d) continue;
  const [, mime, b64] = x.d.match(/^data:([^;,]+)[^,]*,(.*)$/) || [];
  const duoi = /mp4|m4a|aac/.test(mime || '') ? 'm4a' : /ogg/.test(mime || '') ? 'ogg' : 'webm';
  const goc = path.join(RA, 'goc', `${id}.${duoi}`);
  fs.writeFileSync(goc, Buffer.from(b64, 'base64'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', goc, '-ac', '1', '-ar', '48000',
    '-af', 'highpass=f=80,afftdn=nf=-28,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.15,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.3,areverse,loudnorm=I=-18:TP=-2:LRA=9',
    '-b:a', '96k', path.join(RA, `${id}.mp3`)]);
  console.log('  ' + id, x.len + 's', new Date(x.at).toLocaleString('vi-VN'));
}
console.log('Xong →', RA);
