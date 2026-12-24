#!/usr/bin/env python3
# Sinh story/dem-dai/am/ke/kich-ban.json cho trang thu giọng (giong.html):
# chữ lấy từ KE_CHU trong ke.js và các man*.js (bản đang chạy trong game; phần mới MJ, MT nằm trong man10–man19), tên chương và gợi ý cảnh lấy từ _loi-ke-dem-dai.md.
import json, re, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
ke = (R / 'story/dem-dai/ke.js').read_text()
chu = json.loads('{' + re.search(r'const KE_CHU = \{(.*?)\n\};', ke, re.S).group(1).rstrip().rstrip(',') + '}')
for f in sorted((R / 'story/dem-dai').glob('man*.js')): # phần mới: Object.assign(KE_CHU, { 'MJ-01': '…' })
    for m in re.finditer(r"'(M[JT]-\d\d)': '((?:[^'\\]|\\.)*)'", f.read_text()): chu[m.group(1)] = m.group(2).replace("\\'", "'")
for i in ('MT-01', 'MT-02'): chu.pop(i, None) # chữ hiện trên trang, Kẻ Khép Trang nói, không phải lời kể
thieu = [i for i in chu if not (R / f'story/dem-dai/am/ke2/{i}.mp3').exists()]
assert not thieu, thieu
md = (R / '_loi-ke-dem-dai.md').read_text() if (R / '_loi-ke-dem-dai.md').exists() else ''
canh, chuong, cur = {}, {}, ''
for line in md.splitlines():
    m = re.match(r'## (.+)', line)
    if m: cur = m.group(1).strip(); cur = re.sub(r'\s*\(.*?\)\s*$', '', cur); continue
    m = re.match(r'(M[0-9CK]-\d\d)\s*\[(.*?)\]', line)
    if m: canh[m.group(1)] = m.group(2); chuong[m.group(1)] = cur
TEN = {'M0': 'Mở sách', 'MC': 'Chờ 23:38', 'MK': 'Lộ diện 23:38'}
# phần mới (trang thứ chín): (câu cuối của nhóm, tên nhóm)
MOI = [('MJ-06', 'Phần mới · Món quà thứ chín'), ('MT-05', 'Phần mới · Dưới đáy gáy sách'), ('MT-11', 'Phần mới · Vệt trăng giữa hai vách giấy'), ('MT-22', 'Phần mới · Khung tranh thứ chín')]
CANH_MOI = {
 'MJ-01': 'chiếc chuông nhỏ rung trên bậu cửa', 'MJ-02': 'sách tự lật từng trang, xe trượt trống trơn', 'MJ-03': 'gáy sách bung ra thành cánh cửa sang phố tuyết', 'MJ-04': 'cả đội lên xe trượt',
 'MJ-05': 'tàu hơi nước qua cầu đá, xe vào vạch xuất phát', 'MJ-06': 'xe trượt lao vút lên trời', 'MT-00': 'cả con phố nhỏ lại thành một trang giấy', 'MT-03': 'xe trượt trống, chỉ còn vệt mực lục',
 'MT-04': 'kho lọ thuỷ tinh mờ sương', 'MT-05': 'cánh cửa đồng xoay mở', 'MT-06': 'khe hẹp giữa hai vách giấy', 'MT-07': 'ánh trăng rửa trôi lớp mực, bức tranh cũ hiện ra',
 'MT-08': 'cái bóng nhỏ đứng ngoài rìa tuyết', 'MT-09': 'trời sáng, cái bóng lùi vào khe tối', 'MT-10': 'vỏ mực vỡ, còn lại một giọt mực run', 'MT-11': 'bầu trời đầy sao',
 'MT-12': 'xe đáp xuống lâu đài, tám khung tranh', 'MT-14': 'cái bóng nhỏ ở mép từng bức tranh', 'MT-13': 'chú cú thả lá thư', 'MT-15': 'bay ra ngoài bầu trời, không còn tiếng gì',
 'MT-16': 'chuyện có thật về hai phi hành gia', 'MT-17': 'nhìn xuống miền Bắc ban đêm', 'MT-18': 'hai đốm sáng ở xa nhau', 'MT-19': 'một ngón tay che vừa cả hai đốm sáng',
 'MT-20': 'quay về đại sảnh, treo khung thứ chín', 'MT-21': 'mọi người đứng đủ trong khung tranh', 'MT-22': 'phần giấy trắng còn lại' }
canh.update(CANH_MOI)
la_moi = lambda i: i[:2] in ('MJ', 'MT')
def nhom(i):
    p = i[:2]
    if la_moi(i): return next(ten for het, ten in MOI if i <= het)
    if p in TEN: return TEN[p]
    return chuong.get(i) or ('Chương ' + p[1])
out = [{'id': i, 'nhom': nhom(i), 'canh': canh.get(i, ''), 'chu': chu[i]} for i in sorted(chu, key=lambda i: (la_moi(i), 0 if not la_moi(i) else {'MT-14': 'MT-125'}.get(i, i)) if la_moi(i) else (False, 0))]
(R / 'story/dem-dai/am/ke/kich-ban.json').write_text(json.dumps(out, ensure_ascii=False, indent=0))
print(len(out), 'câu;', len({o['nhom'] for o in out}), 'nhóm')
for g in dict.fromkeys(o['nhom'] for o in out): print(' ', g, sum(o['nhom'] == g for o in out))
