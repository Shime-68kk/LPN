#!/usr/bin/env python3
# Tạo giọng đọc bằng gemini-3.8-flash-tts của Google. Mỗi lần gọi gửi cả một nhóm câu (hạn mức miễn phí chỉ khoảng 10 lần gọi một ngày),
# mỗi câu có lời dặn riêng về cách đọc; giữa hai câu chèn một chỗ nghỉ dài để cắt ra.
# Dùng: GEMINI_API_KEY=… python3 google.py <nhóm.json> <thư mục ra> [--giong Tên] [--thu]
#   nhóm.json: { "giong": "Sulafat", "cau": [ { "id": "M1-01", "doc": "…", "cach": "…" }, … ] }
#   --thu: chỉ in ra thứ sẽ gửi, không gọi Google.
# Khoá không bao giờ ghi vào file hay in ra màn.
import base64, json, os, re, subprocess, sys, urllib.request

NGHI = ' <long pause> <long pause> '

def goi(cau, giong, khoa):
    noi = []
    for i, c in enumerate(cau):
        noi.append({'type': 'text', 'text': c['doc'] + (NGHI if i < len(cau) - 1 else ''),
                    'annotations': [{'type': 'speech_metadata', 'style': c['cach']}]})
    than = {'model': 'gemini-3.8-flash-tts', 'input': [{'type': 'user_input', 'content': noi}],
            'response_format': {'type': 'audio'}, 'generation_config': {'speech_config': [{'voice': giong}]}}
    if khoa is None:
        print(json.dumps(than, ensure_ascii=False, indent=1)); return None
    q = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions',
                               data=json.dumps(than).encode(), headers={'x-goog-api-key': khoa, 'Content-Type': 'application/json'})
    try:
        r = json.load(urllib.request.urlopen(q, timeout=300))
    except urllib.error.HTTPError as e:
        sys.exit(f'Google trả lỗi {e.code}: {e.read().decode()[:600]}')
    am = [x for b in r.get('steps', []) if b.get('type') == 'model_output' for x in b.get('content', []) if x.get('type') == 'audio']
    if not am: sys.exit('Không có tiếng trong câu trả lời: ' + json.dumps(r)[:400])
    return base64.b64decode(am[-1]['data'])

def cat(f, n):  # tìm n-1 khoảng lặng dài nhất để tách n câu
    log = subprocess.run(['ffmpeg', '-nostats', '-i', f, '-af', 'silencedetect=noise=-42dB:d=0.45', '-f', 'null', '-'], capture_output=True, text=True).stderr
    a = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', log)]; b = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', log)]
    h, m, s = re.search(r'Duration: (\d+):(\d+):([0-9.]+)', log).groups(); dai = int(h) * 3600 + int(m) * 60 + float(s)
    lang = [(x, y) for x, y in zip(a, b) if x > 0.3 and y < dai - 0.3]
    chon = sorted(sorted(lang, key=lambda g: g[0] - g[1])[:n - 1])
    if len(chon) < n - 1: return None, dai, lang
    moc, t = [], 0.0
    for x, y in chon: moc.append((t, x + 0.18)); t = max(0.0, y - 0.12)
    moc.append((t, dai)); return moc, dai, lang

def main():
    d = json.load(open(sys.argv[1], encoding='utf8')); ra = sys.argv[2]; os.makedirs(ra, exist_ok=True)
    giong = sys.argv[sys.argv.index('--giong') + 1] if '--giong' in sys.argv else d['giong']
    thu = '--thu' in sys.argv; khoa = None if thu else os.environ.get('GEMINI_API_KEY') or sys.exit('Thiếu GEMINI_API_KEY')
    w = goi(d['cau'], giong, khoa)
    if w is None: return
    goc = os.path.join(ra, '_goc-' + os.path.splitext(os.path.basename(sys.argv[1]))[0] + '.wav'); open(goc, 'wb').write(w)
    moc, dai, lang = cat(goc, len(d['cau']))
    print(f'{goc}: {dai:.1f} giây, {len(d["cau"])} câu, {len(lang)} chỗ lặng')
    if not moc: sys.exit('Không tách đủ câu, giữ bản gốc để cắt tay.')
    for c, (a, b) in zip(d['cau'], moc):
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', goc, os.path.join(ra, c['id'] + '.wav')], check=True)
        print(f"  {c['id']}: {b - a:.2f} giây · {len(c['doc']) / max(0.1, b - a):.1f} chữ cái/giây")

if __name__ == '__main__': main()
