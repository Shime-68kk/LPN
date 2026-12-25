# Làm sạch giọng Thủy và khớp vào game: _giong-thuy/goc/<mã>.m4a + bản dò chữ (words) → <ra>/<mã>.mp3 + <ra>/nhip.json
#   ~/.cache/lpn-nghe/venv/bin/python tools/dem-dai/ghep-giong.py <thư mục dò chữ> <thư mục giọng cũ để so nhịp> <thư mục ra>
# - cắt tiếng "cộc" bấm Dừng ở cuối, tiếng gõ nằm lẻ trong chỗ lặng, vá tiếng gõ nằm đè lên lời (VA)
# - chỗ ngắt giữa các cụm và tốc độ đọc kéo nhẹ về phía giọng cũ (không đổi cao độ)
# - cân âm lượng bằng giọng cũ (-21 LUFS), lọc rất nhẹ để không rè
import sys, os, re, json, glob, subprocess, difflib, unicodedata, tempfile
import numpy as np
from concurrent.futures import ThreadPoolExecutor
G = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DO, CU, RA = sys.argv[1:4]; CHI = set(sys.argv[4:]); os.makedirs(RA, exist_ok=True)
SR, F = 48000, 240  # khung 5 ms
KB = {x['id']: x['chu'] for x in json.load(open(f'{G}/story/dem-dai/am/ke/kich-ban.json', encoding='utf8'))}
NC = json.load(open(f'{CU}/nhip.json', encoding='utf8'))
# tiếng gõ nằm sát lời, soi bằng mắt trên sóng âm (giây trong bản gốc): 'va' = dựng lại đoạn sóng bị đè, 'tat' = tắt hẳn (sau nó là chỗ lặng)
VA = {'M0-01': [('va', 17.4525, 17.4625), ('tat', 12.03, 12.16)], 'M1-03': [('tat', 6.67, 6.76), ('tat', 7.688, 7.76)], 'M2-03': [('tat', 3.194, 3.26)],
      'MT-14': [('va', 5.081, 5.092), ('va', 5.134, 5.150)]}
HET = {'M6-01': 10.80}  # sau giây này chỉ còn tiếng gõ
db = lambda v: 20 * np.log10(np.maximum(v, 1e-6))

def doc(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
def muc(x): L = len(x) // F; return db(np.sqrt((x[:L * F].reshape(L, F) ** 2).mean(1)))
def doan(noi):  # [bắt đầu, kết thúc) các khung True
    d = np.diff(np.r_[0, noi.astype(int), 0]); return list(zip(np.flatnonzero(d == 1), np.flatnonzero(d == -1)))

def va(x, a, b, p=260, n=5000):  # dựng lại x[a:b] từ sóng hai bên (nội suy tự hồi quy)
    from scipy.linalg import solve_toeplitz
    lo, hi = a - n, b + n; s = x[lo:hi].copy(); g = np.arange(a - lo, b - lo); s[g] = 0
    for _ in range(3):
        r = np.correlate(s, s, 'full')[len(s) - 1:len(s) + p]; r[0] *= 1.0001
        w = np.r_[1, -solve_toeplitz(r[:p], r[1:p + 1])]; m = len(g); k0 = g[0]
        A = np.zeros((m + p, len(s[k0 - p:k0 + m + p])))
        for i in range(m + p): A[i, i:i + p + 1] = w[::-1]
        y = s[k0 - p:k0 + m + p].copy(); U = A[:, p:p + m]; y[p:p + m] = 0
        s[g] = np.linalg.lstsq(U, -A @ y, rcond=None)[0]
    x[a:b] = s[g]

def keo(x, tem):  # đọc nhanh/chậm lại, giữ cao độ: ghép các khúc 36 ms ở chỗ hai sóng trùng pha nhất (không qua biến đổi phổ nên không rè)
    if tem == 1: return x
    N, H, R = 1728, 864, 480; w = np.hanning(N + 1)[:N]; m = int(len(x) / tem); y = np.zeros(m + 2 * N); X = np.r_[np.zeros(R + N), x, np.zeros(R + 3 * N)]; o0 = R + N; tr = None
    for k in range(m // H + 1):
        p = o0 + int(k * H * tem)
        if tr is not None:
            t = X[tr + H:tr + H + N]; v = X[p - R:p + R + N]; c = np.correlate(v, t, 'valid'); e = np.convolve(v * v, np.ones(N), 'valid'); p += int(np.argmax(c / np.sqrt(e + 1e-6))) - R
        y[k * H:k * H + N] += X[p:p + N] * w; tr = p
    return y[:m]

def cum(s):  # cùng cách chia với nhip-ke.py
    out = []
    for p in re.split(r'(?<=…)\s+|(?<=[.?!])\s+', s):
        p = p.strip()
        if not p: continue
        if out and len(p) < 14: out[-1] += ' ' + p
        else: out.append(p)
    return out
tk = lambda s: re.findall(r'\w+', unicodedata.normalize('NFC', s).lower())

def lam(i):
    x = doc(f'{G}/_giong-thuy/goc/{i}.m4a').copy(); E = muc(x); L = len(E); ghi = []
    # 1. tiếng bấm Dừng: khung to đầu tiên trong 0,26 giây cuối mà ngay trước đó là chỗ lặng
    coc = next((k for k in range(L - 52, L) if E[k] > -26 and E[max(0, k - 5):k].min() < -45), L)
    het = coc - 3
    while het > 0 and E[het] > -50: het -= 1
    if i in HET: het = min(het, int(HET[i] * SR / F))
    x = x[:het * F]; E = E[:het]
    for kieu, a, b in VA.get(i, []):
        a, b = int(a * SR), int(b * SR)
        if kieu == 'va': va(x, a, b)
        else: x[a:b] *= 0; x[a - 96:a] *= np.linspace(1, 0, 96); x[b:b + 96] *= np.linspace(0, 1, 96)
        ghi.append(f'{kieu} {a / SR:.2f}')
    E = muc(x); nen = np.percentile(E[E > -90], 8)
    # 2. tiếng lẻ rất ngắn nằm giữa chỗ lặng: không phải lời
    S = doan(E > nen + 13); lon = [s for s in S if s[1] - s[0] >= 14]
    dau0, cuoi0 = lon[0][0], lon[-1][1]; bo = []
    for j, (a, b) in enumerate(S):
        tr = a - (S[j - 1][1] if j else -99); sa = (S[j + 1][0] if j + 1 < len(S) else 10 ** 6) - b
        if b - a <= 9 and ((tr >= 16 and sa >= 9) or (a < dau0 and dau0 - b >= 9) or (a >= cuoi0 and tr >= 9)): bo.append((a, b))
    for a, b in bo:
        p, q = max(0, a - 2) * F, min(len(x), (b + 3) * F); q0 = x[p:q]; q0[:] = 0
        ghi.append(f'gõ {a * F / SR:.2f}')
    for j, (a, b) in enumerate(S):
        if 9 < b - a <= 22 and j and j + 1 < len(S) and a - S[j - 1][1] >= 14 and S[j + 1][0] - b >= 14: ghi.append(f'NGỜ {a * F / SR:.2f}-{b * F / SR:.2f}')
    E = muc(x); S = [s for s in doan(E > nen + 13) if s[1] - s[0] >= 4]
    a0, e0 = S[0][0], S[-1][1]
    # 3. chỗ lặng: hạ nền êm dần (không cắt cụt), nền dưới lời giữ nguyên
    K = np.convolve(np.pad(10 ** (E / 20), 3, 'edge'), np.ones(7) / 7, 'valid'); g = np.clip((db(K) - (nen + 16)) * 1.0, -16, 0)
    g = np.array([g[max(0, k - 3):k + 9].max() for k in range(len(g))]); g = np.convolve(np.pad(g, 4, 'edge'), np.ones(9) / 9, 'valid')
    x *= 10 ** (np.interp(np.arange(len(x)), np.arange(len(g)) * F + F / 2, g) / 20)
    # 4. chỗ ngắt giữa các cụm: ghép chữ máy nghe được với lời trong game
    W = json.load(open(f'{DO}/{i}.json')); T = [(t, w[0], w[1]) for w in W for t in tk(w[2])]; C = [c[1] for c in NC[i]['c']]; C = C if tk(' '.join(C)) == tk(KB[i]) else cum(KB[i])  # giữ đúng cách chia cụm của game: hình bám theo số thứ tự cụm
    A = [(t, k) for k, c in enumerate(C) for t in tk(c)]
    P = [None] * len(A)
    for o, p, q, r, s in difflib.SequenceMatcher(None, [a[0] for a in A], [t[0] for t in T], False).get_opcodes():
        for z in range(p, q):
            if s > r: v = r + (z - p) * (s - r) / (q - p); P[z] = (T[min(s - 1, int(v))][1], T[min(s - 1, int(v))][2])
    im = [(a, b) for a, b in doan(E <= nen + 13) if a > a0 and b < e0 and b - a >= 14]
    moc = []; prev = a0
    for k in range(1, len(C)):
        z = next(j for j, a in enumerate(A) if a[1] == k); l = P[z - 1]; r = P[z]
        t = np.mean([v for v in (l and l[1], r and r[0]) if v is not None] or [0]) * SR / F
        cd = [s for s in im if s[0] > prev + 40 and abs((s[0] + s[1]) / 2 - t) < 170]
        if cd: s = min(cd, key=lambda s: abs((s[0] + s[1]) / 2 - t) - 1.1 * (s[1] - s[0]))
        else: s = (int(t), int(t)); ghi.append(f'KHÔNG THẤY CHỖ NGẮT cụm {k} @{t * F / SR:.2f}')
        moc.append(s); prev = s[1]
    # 5. so nhịp với giọng cũ
    y = doc(f'{CU}/{i}.mp3'); Y = muc(y); ny = np.percentile(Y, 85) - 30; sy = doan(Y > ny); ya, ye = sy[0][0], sy[-1][1]
    ly = [(a, b) for a, b in doan(Y <= ny) if a > ya and b < ye and b - a >= 14]
    cn = NC[i]['c']; nc = []
    for k in range(1, len(C)):
        t = (cn[k][0] + 0.05) * SR / F if k < len(cn) else 0; s = min(ly, key=lambda s: abs(s[1] - t), default=None); nc.append((s[1] - s[0]) * F / SR if s and abs(s[1] - t) < 60 else 0.45)
    nm, no = (e0 - a0 - sum(b - a for a, b in im)) * F / SR, (ye - ya - sum(b - a for a, b in ly)) * F / SR
    ti = nm / no; tem = 1.0 if abs(ti - 1) < 0.06 else float(np.clip(ti ** 0.6, 0.93, 1.08))
    # 6. dựng lại: từng khúc lời giữ nguyên, chỗ lặng dài/ngắn lại
    ngat = {s: nc[k] for k, s in enumerate(moc) if s[1] > s[0]}
    out = [np.zeros(int(0.03 * SR))]; n = len(out[0]); anh = []  # anh: (giây gốc, giây mới)
    x0 = max(0, a0 - 8); x[x0 * F:a0 * F] *= np.linspace(0, 1, (a0 - x0) * F); vt = x0 * F  # vt: mẫu đang đọc tới trong bản gốc
    for s in im:
        cu = (s[1] - s[0]) * F / SR; m = ngat.get(s)
        if m is not None: m *= tem; mu = float(np.clip(cu, 0.75 * m, max(1.25 * m, 0.45))) if m >= 0.2 else max(cu, 0.25); mu = min(max(mu, 0.28), 1.5)
        else: mu = min(cu, 0.62)
        d = int((mu - cu) * SR)
        if abs(d) < 0.03 * SR: continue
        g2 = int(s[0] + s[1]) // 2 * F; anh.append((vt, n))
        if d > 0:
            u = x[vt:g2]; out += [u, np.random.randn(d) * 10 ** (min(nen - 16, -72) / 20)]; n += len(u) + d; vt = g2
        else:
            c1, c2 = g2 + d // 2, g2 + d // 2 - d; u = x[vt:c1].copy(); v = min(240, len(u)); u[-v:] *= np.linspace(1, 0, v); x[c2:c2 + 240] *= np.linspace(0, 1, 240); out.append(u); n += len(u); vt = c2
    cuoi = min(len(x), (e0 + 24) * F); u = x[vt:cuoi].copy(); v = min(len(u), max(cuoi - e0 * F, 5 * F)); u[-v:] *= np.cos(np.linspace(0, np.pi / 2, v)); anh.append((vt, n)); out += [u, np.zeros(int(0.05 * SR))]
    z = np.concatenate(out)
    def den(t):  # giây gốc → giây trong file mới
        q = t * SR; b = anh[0]
        for a in anh:
            if a[0] <= q + 1: b = a
        return (q - b[0] + b[1]) / SR / tem
    # 7. lọc nhẹ, chỉnh tốc độ, cân tiếng
    with tempfile.TemporaryDirectory() as td:
        lo = f'highpass=f=75,afftdn=nr=6:nf={max(-80, min(-20, nen)):.0f}'  + ',acompressor=threshold=-22dB:ratio=2:attack=12:release=160:knee=6'
        t1 = f'{td}/a.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', lo, '-c:a', 'pcm_f32le', t1], input=keo(z, tem).astype('<f8').tobytes(), check=True)
        lg = subprocess.run(['ffmpeg', '-nostats', '-i', t1, '-af', 'apad=pad_dur=1,ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
        lu = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', lg)[-1])
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t1, '-af', f'volume={-21 - lu:.2f}dB,alimiter=limit=0.63:attack=3:release=60:level=0', '-ac', '1', '-ar', str(SR), '-b:a', '96k', f'{RA}/{i}.mp3'], check=True)
    f = doc(f'{RA}/{i}.mp3'); d = len(f) / SR; fe = muc(f); hh = doan(fe > -46); e = hh[-1][1] * F / SR
    c = [[0 if k == 0 else round(den(moc[k - 1][1] * F / SR) - 0.05, 2), s] for k, s in enumerate(C)]
    chu = [[a[0], round(den(P[j][0]), 2)] for j, a in enumerate(A) if P[j]]
    return i, {'d': round(d, 2), 'e': round(e, 2), 'c': c}, dict(ti=round(ti, 2), tem=round(tem, 3), cu=NC[i]['d'], ghi=ghi, chu=chu, nghi=[round(float((s[1] - s[0]) * F / SR), 2) for s in moc], nghicu=[round(float(v), 2) for v in nc])

if __name__ == '__main__':
    ds = [i for i in sorted(KB) if os.path.exists(f'{DO}/{i}.json') and (not CHI or i in CHI)]
    with ThreadPoolExecutor(3) as p: kq = list(p.map(lam, ds))
    pn = f'{RA}/nhip.json'; nh = json.load(open(pn)) if CHI and os.path.exists(pn) else {}
    nh.update({i: n for i, n, _ in kq}); json.dump(nh, open(pn, 'w', encoding='utf8'), ensure_ascii=False, indent=0)
    json.dump({i: b for i, _, b in kq}, open(f'{RA}/bao-cao.json', 'w', encoding='utf8'), ensure_ascii=False)
    for i, n, b in kq: print(i, f"cũ {b['cu']} mới {n['d']} | tốc độ {b['ti']} chỉnh {b['tem']} | nghỉ {b['nghi']} cũ {b['nghicu']}", b['ghi'] or '')
