# Đo mẫu nhạc cụ: cắt lặng đầu, dò cao độ thật, độ to → ~/lpn-xuong/mau/bang.json
# chạy: ~/lpn-xuong/venv/bin/python tools/xuong-am/do_mau.py
import os,re,json,sys,numpy as np,soundfile as sf
M=os.path.expanduser('~/lpn-xuong/mau/')
N={'C':0,'C#':1,'D':2,'D#':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'A#':10,'B':11}
CHUONG={'glock','chime','tub','vib','vibb','ly','tri','btree','hb','nepal','kali'}
KHONG={'mark','btree','sleigh','cym','tri','fing','tranhg','frame','gong','nepal','hb','wood','ocean','bd','timp','gg','fs'}
def ten_midi(b):
    m=None
    for x in re.finditer(r'(?<![A-Za-z])([A-G]#?)(-?\d)(?!\d)',b.replace('_','|')): m=x; 
    if m is None: return None
    x=re.search(r'(?<![A-Za-z0-9])([A-G]#?)(-?\d)(?!\d)',b.replace('_',' ')); m=x or m
    return N[m.group(1)]+12*(int(m.group(2))+1)
def yin(x,sr,fmin=28,fmax=2400):
    n=int(sr*0.12); W=n; tmax=int(sr/fmin); 
    if len(x)<W+tmax+10: return None
    kq=[]
    for s in np.linspace(int(sr*.12),max(int(sr*.13),min(len(x)-W-tmax-1,int(sr*1.4))),5).astype(int):
        s=min(s,len(x)-W-tmax-1); a=x[s:s+W+tmax]; f=np.fft.rfft(a,2*len(a)); 
        b=np.zeros(len(a)); b[:W]=a[:W]; r=np.fft.irfft(np.conj(np.fft.rfft(b,2*len(a)))*f)[:tmax]
        c=np.cumsum(np.concatenate([[0],a*a])); e=c[W:W+tmax]-c[:tmax]; d=e[0]+e-2*r; d[0]=1; cm=d.copy(); cm[1:]=d[1:]*np.arange(1,tmax)/np.maximum(1e-12,np.cumsum(d[1:]))
        lo=int(sr/fmax); th=np.where(cm[lo:]<0.12)[0]
        if len(th): i=th[0]+lo; 
        else: i=lo+int(np.argmin(cm[lo:]))
        while i+1<tmax and cm[i+1]<cm[i]: i+=1
        if 0<i<tmax-1:
            y0,y1,y2=cm[i-1],cm[i],cm[i+1]; q=(y0-y2)/(2*(y0-2*y1+y2)+1e-12); kq.append((sr/(i+q),cm[i]))
    if not kq: return None
    kq.sort(key=lambda z:z[1]); return float(np.median([z[0] for z in kq[:3]]))
def dinh(x,sr,fmin=100,fmax=6000):
    a=x[int(sr*.03):int(sr*1.0)]; a=a*np.hanning(len(a)); f=np.abs(np.fft.rfft(a,1<<18)); k=np.fft.rfftfreq(1<<18,1/sr); s=(k>fmin)&(k<fmax); i=np.argmax(np.where(s,f,0)); return float(k[i])
B={}
for d in sorted(os.listdir(M)):
    if not os.path.isdir(M+d) or d=='fs': continue
    L=[]
    for b in sorted(os.listdir(M+d)):
        if not b.lower().endswith('.wav'): continue
        x,sr=sf.read(M+d+'/'+b,always_2d=True,dtype='float32'); m=x.mean(1) if x.shape[1]>1 else x[:,0]
        env=np.sqrt(np.convolve(m*m,np.ones(int(sr*.004))/int(sr*.004),'same')); pk=env.max()+1e-9; on=int(np.argmax(env>pk*0.03)); on=max(0,on-int(sr*.004))
        y=m[on:]; mid=ten_midi(b) if d not in KHONG else None; f=None
        if mid is not None: f=(dinh if d in CHUONG else yin)(y,sr)
        e2=env[on:]; sus=float(np.sqrt(np.mean(y[int(sr*.1):int(sr*1.1)]**2))) if len(y)>sr*.3 else float(np.sqrt(np.mean(y**2)))
        tail=np.where(e2>pk*0.02)[0]; L.append(dict(f=b,sr=sr,ch=x.shape[1],on=on,len=round(len(y)/sr,2),dai=round(tail[-1]/sr,2),pk=round(float(np.abs(x).max()),3),rms=round(sus,4),ten=mid,do=None if not f else round(69+12*np.log2(f/440),2)))
    if d not in KHONG:
        c=[q['do']-q['ten'] for q in L if q['ten'] is not None and q['do'] is not None]; oc=0
        if c: oc=int(np.round(np.median(c)/12))*12
        for q in L:
            if q['ten'] is None: continue
            lech=(q['do']-q['ten']-oc) if q['do'] is not None else 99
            q['midi']=q['ten']+oc; q['cent']=round(lech*100) if abs(lech)<0.6 else 0; q['ngo']=0 if abs(lech)<0.6 else round(lech,2)
        print(d,'quãng tám lệch',oc,'|',' '.join(f"{q['ten']}→{q['do']}{'!' if q.get('ngo') else ''}" for q in L)[:420])
    else: print(d,[(q['f'][:26],q['dai']) for q in L][:8])
    B[d]=L
json.dump(B,open(M+'bang.json','w'),ensure_ascii=False)
