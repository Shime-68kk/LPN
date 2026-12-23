// Kiểm bảng lồng tiếng: câu nào trong bảng không còn trong game, và câu ông nói nào trong game chưa có trong bảng.
import fs from 'node:fs';
import { ONG, KE9, CHU_MUC } from './vai.mjs';
const D = new URL('../../../story/dem-dai/', import.meta.url), f = fs.readdirSync(D).filter((x) => /^(man1\d|dung1\d|canh9)\.js$/.test(x));
const S = f.map((x) => fs.readFileSync(new URL(x, D), 'utf8')).join('\n');
const bang = new Set(ONG.map((x) => x[1])), thieu = [...bang].filter((t) => !S.includes(t));
const goi = new Set([...S.matchAll(/\b(?:noi|noiCho|noi16|loi|khen|mung|xongMot)\(\s*(?:[^'"()]{0,40},\s*)?'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1]).filter((t) => /\p{L}/u.test(t)));
console.log('câu của ông trong bảng:', ONG.length, '· không thấy trong game:', thieu.length ? thieu : 'không có');
console.log('gọi trong game mà chưa có trong bảng:', [...goi].filter((t) => !bang.has(t)));
console.log('mã kể thiếu trong game:', Object.keys(KE9).filter((k) => !S.includes("'" + k + "'")), '· chữ mực:', CHU_MUC.filter((x) => !S.includes(x[1])).map((x) => x[1]));
