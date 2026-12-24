# Tính nhịp phụ đề cho giọng kể: chia mỗi câu kể thành từng cụm (ngắt ở "…", dấu chấm, dấu hỏi),
# dò khoảng lặng trong file am/ke2/<mã>.mp3 rồi gán mỗi chỗ ngắt vào khoảng lặng hợp nhất.
# Ghi ra story/dem-dai/am/ke2/nhip.json: { mã: { d: độ dài, c: [[giây bắt đầu, "cụm chữ"], ...] } }
# Chạy lại mỗi khi thu lại giọng: python3 tools/dem-dai/nhip-ke.py
import json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
KE = os.path.join(ROOT, 'story/dem-dai/am/ke2')
src = open(os.path.join(ROOT, '_loi-ke-dem-dai.md'), encoding='utf8').read().split('\n')
chu = {}
for i, l in enumerate(src):
    m = re.match(r'^(M[0-9A-Z]-\d\d) ', l)
    if m: chu[m.group(1)] = src[i + 1].strip()
chu.update({x['id']: x['chu'] for x in json.load(open(os.path.join(ROOT, 'story/dem-dai/am/ke/kich-ban.json'), encoding='utf8'))}) # bản trong game (tools/dem-dai/kich-ban.py ghi ra)

def chunks(s):
    parts = re.split(r'(?<=…)\s+|(?<=[.?!])\s+', s)
    out = []
    for p in parts:
        p = p.strip()
        if not p: continue
        if out and len(p) < 14: out[-1] += ' ' + p  # cụm quá ngắn thì nhập vào cụm trước
        else: out.append(p)
    return out

def probe(f):
    log = subprocess.run(['ffmpeg', '-nostats', '-i', f, '-af', 'silencedetect=noise=-40dB:d=0.22', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', log)]
    en = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', log)]
    d = float(re.search(r'Duration: (\d+):(\d+):([0-9.]+)', log).groups()[2]) + 60 * int(re.search(r'Duration: (\d+):(\d+)', log).group(2))
    return list(zip(st, en + [d] * (len(st) - len(en)))), d

res = {}
for id_, s in sorted(chu.items()):
    f = os.path.join(KE, id_ + '.mp3')
    if not os.path.exists(f): continue
    cs = chunks(s); gaps, d = probe(f)
    a0 = gaps[0][1] if gaps and gaps[0][0] < 0.05 else 0
    e0 = gaps[-1][0] if gaps and gaps[-1][1] >= d - 0.05 else d
    inner = [g for g in gaps if g[0] > a0 + 0.3 and g[1] < e0 - 0.3]
    w = [len(c) + 10 for c in cs]; tot = sum(w); acc = 0; starts = [round(a0, 2)]; last = a0
    for k in range(len(cs) - 1):
        acc += w[k]; t = a0 + (e0 - a0) * acc / tot
        cand = [g for g in inner if g[0] > last + 0.4 and g[1] > starts[-1] + 0.052 * len(cs[k]) and g[0] < t + 0.09 * len(cs[k + 1])]
        if cand:
            g = min(cand, key=lambda g: abs((g[0] + g[1]) / 2 - t) - 0.9 * (g[1] - g[0]))
            if abs((g[0] + g[1]) / 2 - t) < 2.5: last = g[1]; starts.append(round(g[1] - 0.05, 2)); continue
        last = t; starts.append(round(t, 2))
    res[id_] = {'d': round(d, 2), 'e': round(e0, 2), 'c': [[a, c] for a, c in zip(starts, cs)]}
    print(id_, ' | '.join(f'{a:.1f} {c[:18]}' for a, c in zip(starts, cs)))
json.dump(res, open(os.path.join(KE, 'nhip.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=0)
