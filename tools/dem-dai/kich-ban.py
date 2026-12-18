#!/usr/bin/env python3
# Sinh story/dem-dai/am/ke/kich-ban.json cho trang thu giọng (giong.html):
# chữ lấy từ KE_CHU trong ke.js (bản đang chạy trong game), tên chương và gợi ý cảnh lấy từ _loi-ke-dem-dai.md.
import json, re, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
ke = (R / 'story/dem-dai/ke.js').read_text()
chu = json.loads('{' + re.search(r'const KE_CHU = \{(.*?)\n\};', ke, re.S).group(1).rstrip().rstrip(',') + '}')
md = (R / '_loi-ke-dem-dai.md').read_text() if (R / '_loi-ke-dem-dai.md').exists() else ''
canh, chuong, cur = {}, {}, ''
for line in md.splitlines():
    m = re.match(r'## (.+)', line)
    if m: cur = m.group(1).strip(); cur = re.sub(r'\s*\(.*?\)\s*$', '', cur); continue
    m = re.match(r'(M[0-9CK]-\d\d)\s*\[(.*?)\]', line)
    if m: canh[m.group(1)] = m.group(2); chuong[m.group(1)] = cur
TEN = {'M0': 'Mở sách', 'MC': 'Chờ 23:38', 'MK': 'Lộ diện 23:38'}
def nhom(i):
    p = i[:2]
    if p in TEN: return TEN[p]
    return chuong.get(i) or ('Chương ' + p[1])
out = [{'id': i, 'nhom': nhom(i), 'canh': canh.get(i, ''), 'chu': chu[i]} for i in chu]
(R / 'story/dem-dai/am/ke/kich-ban.json').write_text(json.dumps(out, ensure_ascii=False, indent=0))
print(len(out), 'câu;', len({o['nhom'] for o in out}), 'nhóm')
for g in dict.fromkeys(o['nhom'] for o in out): print(' ', g, sum(o['nhom'] == g for o in out))
