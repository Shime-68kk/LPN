#!/usr/bin/env python3
# Ghép tiếng ghi-ta thật thành một tệp: python3 -I ghita.py <thư mục samples> <tệp ra.mp3>
# Nguồn: FreePats "Spanish classical guitar" 2019-06-18, thu từng nốt trên đàn cổ điển dây ni-lông, CC0 1.0 (https://freepats.zenvoid.org/Guitar/acoustic-guitar.html)
import sys, subprocess, array, math
D, RA = sys.argv[1], sys.argv[2]; SR = 32000
NOT = [('F2', 41), ('G2', 43), ('C3', 48), ('F3', 53), ('G3', 55), ('A3', 57), ('B3', 59), ('C4', 60), ('D4', 62), ('E4', 64), ('F4', 65), ('G4', 67), ('A4', 69), ('B4', 71), ('C5', 72), ('D5', 74), ('E5', 76), ('F5', 77)]
ra, dau = array.array('f', [0.0] * int(SR * 0.1)), []
for ten, m in NOT:
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{D}/{ten}.flac', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = array.array('f'); x.frombytes(b); pk = max(max(x), -min(x)); i0 = next(i for i, v in enumerate(x) if abs(v) > pk * 0.05); i0 = max(0, i0 - int(SR * 0.006))
    n = min(len(x) - i0, int(SR * (3.4 if m < 58 else 3.0 if m < 70 else 2.6))); y = x[i0:i0 + n]; f = int(SR * 0.9)
    r = math.sqrt(sum(v * v for v in y[int(SR * .01):int(SR * .5)]) / (SR * .49)); k = min(0.16 / r, 0.94 / max(max(y), -min(y)))
    for i in range(n): y[i] *= k * (min(1, i / 48)) * (1 if i < n - f else 0.5 + 0.5 * math.cos(math.pi * (i - n + f) / f))
    dau.append((m, round(len(ra) / SR, 4), round(n / SR, 3))); print(ten, m, 'gốc', round(len(x) / SR, 2), 's, giữ', round(n / SR, 2), 's, nhân', round(k, 2), 'đỉnh', round(max(max(y), -min(y)), 2))
    ra.extend(y); ra.extend([0.0] * int(SR * 0.14))
p = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '80k', RA], input=ra.tobytes(), check=True)
print('[' + ', '.join(f'[{m}, {a}, {d}]' for m, a, d in dau) + ']', round(len(ra) / SR, 1), 's')
