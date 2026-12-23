# DÀN NHẠC NHỎ: mẫu nhạc cụ thật (VSCO-2 CE + VCSL, CC0) → chơi theo bản nhạc viết bằng chữ, trộn, vang, nén, xuất mp3.
# dùng: from dan import *   (chạy bằng ~/lpn-xuong/venv/bin/python)
import os,re,json,subprocess,numpy as np,soundfile as sf
from scipy import signal
M=os.path.expanduser('~/lpn-xuong/mau/'); SR=44100; B=json.load(open(M+'bang.json')); RNG=np.random.default_rng(9)
TEN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def so(n): # 'F#4' 'Bb3' → số midi
    if isinstance(n,(int,float)): return n
    m=re.match(r'([A-Ga-g])([#b]*)(-?\d)$',n); v=TEN[m[1].upper()]+12*(int(m[3])+1)
    for c in m[2]: v+=1 if c=='#' else -1
    return v
_c={}
def mau(d,i):
    k=(d,i)
    if k not in _c:
        q=B[d][i]; x,sr=sf.read(M+d+'/'+q['f'],always_2d=True,dtype='float32'); x=x[q['on']:q['on']+int((q['dai']+.25)*sr)]
        x=np.repeat(x,2,1) if x.shape[1]==1 else x[:,:2]; n=len(x); f=min(n,int(.2*sr)); x[-f:]*=np.linspace(1,0,f)[:,None]**1.5; _c[k]=(x,sr)
    return _c[k]
def doc(x,p): # nội suy bậc ba tại vị trí p
    n=len(x); i=p.astype(np.int64); f=(p-i).astype(np.float32)[:,None]; g=lambda k: x[np.clip(i+k,0,n-1)]; a,b,c,d=g(-1),g(0),g(1),g(2); y=b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a))); y[i>=n-1]=0; return y
# mỗi nhạc cụ: giữ (sus) hay gảy/gõ (plk), vào tiếng, nhả tiếng, chỗ ngồi trái phải, vang, độ to gốc
NC={ 'vln':('sus',.10,.38,-.38,.42,.9),'vlnf':('sus',.06,.34,-.38,.42,1.0),'vla':('sus',.10,.38,.12,.42,.85),'vc':('sus',.10,.42,.34,.4,.95),'vcf':('sus',.06,.36,.34,.4,1.0),'cb':('sus',.10,.45,.45,.34,1.0),
 'vlnt':('sus',.12,.4,-.3,.45,.9),'vct':('sus',.12,.4,.32,.42,.95),'violin':('sus',.05,.3,-.08,.45,.9),'horn':('sus',.05,.35,-.2,.55,.95),'tuba':('sus',.05,.3,.3,.4,1.0),
 'sao':('sus',.05,.25,-.1,.45,.8),'cla':('sus',.04,.2,.12,.4,.8),'oboe':('sus',.04,.22,.04,.42,.72),'fag':('sus',.03,.2,.2,.38,.9),'harmo':('sus',.05,.25,0,.4,.6),'reco':('sus',.04,.2,-.12,.42,.7),'organ':('sus',.2,.8,0,.55,.8),
 'vlnp':('plk',0,.5,-.35,.4,.95),'vcp':('plk',0,.6,.3,.36,1.0),'cbp':('plk',0,.7,.35,.3,1.05),'harp':('plk',0,1.2,-.22,.42,1.0),'glock':('plk',0,1.6,.2,.5,.55),'chime':('plk',0,2.2,-.12,.55,.6),'tub':('plk',0,3,.1,.6,.7),
 'vib':('plk',0,1.6,.15,.5,.8),'vibb':('sus',.05,1.4,.1,.6,.7),'ly':('sus',.5,1.4,-.05,.6,.5),'kali':('plk',0,1.0,.05,.4,.8),'tranh':('plk',0,1.2,-.1,.42,.85),'psal':('plk',0,1.4,.1,.5,.7),'piano':('plk',0,.7,0,.36,.95) }
def chon(d,m):
    L=B[d]; t=[(abs(m-(q['midi']+q['cent']/100))+(6 if q.get('ngo') and d not in('tub','vlnp','vcp','cbp','vibb') else 0),i) for i,q in enumerate(L) if q.get('midi') is not None]; lo=min(t)[0]; ok=[i for v,i in t if v<lo+.6]; return int(RNG.choice(ok))
def tieng(d,n,dai,v=.7,**o): # một nốt → mảng (n,2)
    kieu,att,rel,_,_,g0=NC[d]; att=o.get('att',att); rel=o.get('rel',rel); m=so(n)+o.get('lech',0)+RNG.normal(0,.018); i=chon(d,m); q=B[d][i]; x,sr=mau(d,i); goc=q['midi']+q['cent']/100; r=2**((m-goc)/12)*sr/SR; bo=o.get('bo',0)*sr
    if kieu=='sus':
        N=int((dai+rel)*SR); co=(len(x)-bo)/r; p=np.arange(N)*r+bo
        if N>co*.93: # dài hơn mẫu: vòng lại phần giữa, chồng mờ
            a=.28*len(x)+bo*.5; b=.86*len(x); L=b-a; X=min(L*.35,.5*sr); y=np.zeros((N,2),np.float32); y1=doc(x,np.where(p<b,p,b)); w=np.clip((b-p)/X,0,1); y+=y1*np.sqrt(w)[:,None]; k=1; s0=b-X
            while True:
                pp=p-s0+a-0; act=(p>=s0)&(p<s0+(b-a)); 
                if not act.any(): break
                u=np.clip((p-s0)/X,0,1)*np.clip((s0+(b-a)-p)/X,0,1); yy=doc(x,np.where(act,pp,0)); y+=yy*(np.sqrt(u)*act)[:,None].astype(np.float32); s0+=(b-a)-X; k+=1
                if k>60: break
        else: y=doc(x,p)
        t=np.arange(N)/SR; e=np.clip(t/max(att,1e-3),0,1); e=e*e*(3-2*e); e*=np.where(t>dai,np.clip(1-(t-dai)/rel,0,1)**1.7,1); h=o.get('hinh')
        if h: # nét to nhỏ trong nốt: danh sách điểm 0..1
            e*=np.interp(t/dai,np.linspace(0,1,len(h)),h)
        y=y*e[:,None].astype(np.float32); ref=q['rms']+1e-5; y=y*(.085/ref)
    else:
        co=len(x)/r/SR; N=int(min(co,(dai+rel) if dai else co)*SR); y=doc(x,np.arange(N)*r); t=np.arange(N)/SR
        if dai: y=y*(np.where(t>dai,np.clip(1-(t-dai)/rel,0,1)**2,1))[:,None].astype(np.float32)
        y=y*(.42/(q['pk']+1e-5))
    c=o.get('toi') # làm tối âm sắc khi chơi nhẹ
    if c is None and kieu=='sus': c=1800+9000*v
    if c and c<16000: y=signal.sosfilt(signal.butter(1,c,'low',fs=SR,output='sos'),y,axis=0).astype(np.float32)
    return y*(g0*v**1.35)
def fx(d,ten,g=1.0,toc=1.0,dau=0,dai=None,vao=0,ra=0,nguoc=0): # tiếng đơn trong kho (không cao độ)
    i=[k for k,q in enumerate(B[d]) if ten in q['f']][0]; x,sr=mau(d,i); y=doc(x,np.arange(int(len(x)/toc/sr*SR))*toc*sr/SR); y=y[int(dau*SR):]; 
    if dai: y=y[:int(dai*SR)].copy()
    if nguoc: y=y[::-1].copy()
    return vien(y,vao,ra)*(g*.5/(np.abs(y).max()+1e-6))
def vien(y,vao=0,ra=0):
    y=y.copy()
    if vao: n=min(len(y),int(vao*SR)); y[:n]*=(np.linspace(0,1,n)**1.6)[:,None]
    if ra: n=min(len(y),int(ra*SR)); y[-n:]*=(np.linspace(1,0,n)**1.8)[:,None]
    return y
def tep(f,g=1.0,**o): # tệp thu ngoài (freesound…)
    p=M+'fs/%s.mp3'%f; w='/tmp/claude-1000/s/733924611375/scratchpad/am-%s.wav'%f
    if not os.path.exists(w): subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-ar',str(SR),'-ac','2',w],check=True)
    y,_=sf.read(w,always_2d=True,dtype='float32'); a,b=o.get('tu',0),o.get('den'); y=y[int(a*SR):int(b*SR) if b else None].copy(); toc=o.get('toc',1)
    if toc!=1: y=doc(y,np.arange(int(len(y)/toc))*toc)
    if o.get('cao'): y=signal.sosfilt(signal.butter(2,o['cao'],'high',fs=SR,output='sos'),y,axis=0)
    if o.get('thap'): y=signal.sosfilt(signal.butter(2,o['thap'],'low',fs=SR,output='sos'),y,axis=0)
    if o.get('chuan',1): y=y*(.5/(np.abs(y).max()+1e-6))
    return vien(y.astype(np.float32),o.get('vao',.003),o.get('ra',.03))*g
# ---------- phòng vang ----------
_p={}
def phong(kieu='sanh'):
    if kieu in _p: return _p[kieu]
    rt,pre,lop,som={'sanh':((2.9,2.5,1.9,1.0),.022,1.0,.5),'nho':((1.1,1.0,.8,.5),.008,.8,.8),'pho':((1.3,1.2,.9,.45),.03,.6,.55),'hang':((4.2,3.6,2.2,.9),.045,1.2,.6),'troi':((5.5,5.2,4.2,2.2),.06,1.2,.2)}[kieu]; rng=np.random.default_rng(3); n=int(max(rt)*1.15*SR); y=np.zeros((n,2)); t=np.arange(n)/SR; W=[(None,260),(260,1300),(1300,4800),(4800,None)]
    for (a,b),T,k in zip(W,rt,(.9,1,.8,.42)):
        w=rng.standard_normal((n,2)); s=signal.butter(2,[a,b] if a and b else (b or a),'band' if a and b else ('low' if b else 'high'),fs=SR,output='sos'); y+=signal.sosfilt(s,w,axis=0)*(10**(-3*t/T))[:,None]*k
    y*=(1-np.exp(-t/.018))[:,None]; y/=np.sqrt((y**2).sum(0))[None]; y*=lop; e=np.zeros((n+int(.2*SR),2)); 
    for k in range(18): d=.006+.075*rng.random()**1.2; e[int(d*SR),k%2]+=rng.choice([-1,1])*som*.42*np.exp(-d*22)
    e=signal.sosfilt(signal.butter(1,5200,'low',fs=SR,output='sos'),e,axis=0); d=int(pre*SR); e[d:d+n]+=y*.8; _p[kieu]=e.astype(np.float32); return _p[kieu]
# ---------- bàn trộn ----------
class Ban:
    def __init__(s,dai,phong_='sanh',vong=0): s.n=int(dai*SR); s.kho=np.zeros((s.n,2),np.float32); s.gui=np.zeros((s.n,2),np.float32); s.ph=phong_; s.vong=vong # vong: bản nhạc quay vòng liền mạch
    def dat(s,t,y,g=1,pan=0,vang=.4,rong=1):
        i=int(t*SR); y=np.asarray(y,np.float32)*g
        if rong<1: m=y.mean(1,keepdims=True); y=m+(y-m)*rong
        a=(pan+1)*np.pi/4; y=y*np.array([np.cos(a)*1.414,np.sin(a)*1.414],np.float32)
        if s.vong:
            while i<0: i+=s.n
            i%=s.n
            while len(y): k=min(len(y),s.n-i); s.kho[i:i+k]+=y[:k]; s.gui[i:i+k]+=y[:k]*vang; y=y[k:]; i=0
        else:
            if i<0: y=y[-i:]; i=0
            k=min(len(y),s.n-i)
            if k>0: s.kho[i:i+k]+=y[:k]; s.gui[i:i+k]+=y[:k]*vang
    def choi(s,d,nhac,t0=0,phach=.5,v=.7,g=1,**o): # chơi một bè viết bằng chữ: "E5:1 G5:.5 .:1 C4+E4+G4:3 | …"  *.8 sau nốt = độ mạnh riêng; ~ = nối liền
        t=t0; run=o.pop('nguoi',.007); pan=o.pop('pan',NC[d][3]); vang=o.pop('vang',NC[d][4]); lien=o.pop('lien',1.0); vv=o.pop('vv',None); L=[x for x in nhac.replace('|',' ').split()]; tong=sum(float((re.search(r':([\d./]+)',x) or [0,'1'])[1]) for x in L); da=0
        rai=o.pop('rai',0); len_=o.pop('ngan',None)
        for x in L:
            m=re.match(r'([^:*]+)(?::([\d.]+))?(?:\*([\d.]+))?$',x); du=float(m[2] or 1); k=float(m[3] or 1)
            if m[1]!='.':
                vk=v*k*(np.interp(da/tong,np.linspace(0,1,len(vv)),vv) if vv else 1); ns=m[1].split('+')
                for j,a in enumerate(ns): dd=(len_ if len_ else du*phach*lien); s.dat(t+rai*j+abs(RNG.normal(0,run)),tieng(d,a,None if NC[d][0]=='plk' and not len_ and not o.get('tat') else dd,min(1.2,vk*(1+RNG.normal(0,.035))),**{q:w for q,w in o.items() if q!='tat'}),g/len(ns)**.35,pan,vang)
            t+=du*phach; da+=du
        return t
    def ra(s,uot=1.0): 
        ir=phong(s.ph)
        if s.vong: 
            n=s.n; f=np.fft.rfft(s.gui,axis=0); k=np.zeros((n,2),np.float32); 
            for i in range(0,len(ir),n): q=ir[i:i+n]; k[:len(q)]+=q
            w=np.fft.irfft(f*np.fft.rfft(k,axis=0),n,axis=0)
        else: w=signal.fftconvolve(s.gui,ir,axes=0)[:s.n]
        return s.kho+w*uot*.55
# ---------- hoàn thiện ----------
def lufs(y): 
    b1,a1=[1.53512485958697,-2.69169618940638,1.19839281085285],[1,-1.69065929318241,.73248077421585]; b2,a2=[1,-2,1],[1,-1.99004745483398,.99007225036621]; z=signal.lfilter(b2,a2,signal.lfilter(b1,a1,y,axis=0),axis=0); n=int(.4*SR); h=n//4; c=np.concatenate([[0],np.cumsum((z**2).sum(1))]); p=np.array([(c[min(i+n,len(z))]-c[i])/n for i in range(0,max(1,len(z)-n+1),h)]); L=-.691+10*np.log10(p+1e-12); k=p[L>-70]; 
    if not len(k): return -99
    g=-.691+10*np.log10(k.mean())-10; k=k[(-.691+10*np.log10(k))>g]; return -.691+10*np.log10(k.mean())
DICH=(-9,-5,-4.5,-9,-15.5,-21); DAI=[(30,120),(120,400),(400,1200),(1200,3500),(3500,8000),(8000,18000)]
def can(y,manh=.7,tran=5.5,dich=DICH,tram=1): # cân dải trầm/trung/cao về gần một bản hoà âm dàn nhạc thật; mỗi dải chỉ nhích tối đa vài dB
    m=y.mean(1); S=np.abs(np.fft.rfft(m))**2; k=np.fft.rfftfreq(len(m),1/SR); T=S.sum()+1e-12; L=[10*np.log10(S[(k>=a)&(k<b)].sum()/T+1e-6) for a,b in DAI]; g=[np.clip((d-l)*manh,-tran,tran) for d,l in zip(dich,L)]
    if tram: g[0]=min(g[0],1.0); g[1]=min(g[1],2.5)
    g[5]=min(g[5],g[4]+1.5); c=[np.sqrt(a*b) for a,b in DAI]; G=np.interp(np.log(np.maximum(k,20)),np.log([25]+c+[19000]),[g[0]-2]+g+[g[5]-2]); from scipy.ndimage import gaussian_filter1d; q=np.geomspace(20,SR/2,400); GG=gaussian_filter1d(np.interp(np.log(q),np.log(np.maximum(k,20)),G),14,mode='nearest'); H=10**(np.interp(np.log(np.maximum(k,20)),np.log(q),GG)/20); return np.fft.irfft(np.fft.rfft(y,axis=0)*H[:,None],len(y),axis=0).astype(np.float32)
def chot(y,to=-17,tran=.89,nen=2.0,nguong=-20,vong=0,canh=.7,dich=DICH): # cân dải, nén nhẹ, chỉnh độ to, chặn đỉnh
    if canh: y=can(y,canh,dich=dich)
    y=signal.sosfilt(signal.butter(2,30,'high',fs=SR,output='sos'),np.concatenate([y,y]) if vong else y,axis=0); y=y[len(y)//2:] if vong else y; L=lufs(y); y=y*10**((to-L)/20)
    if nen>1:
        n=int(.06*SR); yy=np.concatenate([y[-n*4:],y]) if vong else y; e=np.sqrt(signal.lfilter([1/n],[1,-(1-1/n)],(yy**2).mean(1))); e=e[n*4:] if vong else e; d=20*np.log10(e+1e-6); gr=np.where(d>nguong+6,(nguong-d)*(1-1/nen),0); gr=np.where((d>nguong-6)&(d<=nguong+6),-(1-1/nen)*(d-nguong+6)**2/24,gr); y=y*(10**(gr/20))[:,None]; y=y*10**((to-lufs(y))/20)
    for _ in range(2): # chặn đỉnh nhìn trước
        p=np.abs(y).max(1); n=int(.004*SR); from scipy.ndimage import maximum_filter1d as mf, uniform_filter1d as uf; q=mf(p,2*n+1,mode='wrap' if vong else 'nearest'); gg=np.minimum(1,tran/np.maximum(q,1e-6)); gg=uf(gg,n,mode='wrap' if vong else 'nearest'); y=y*gg[:,None]
    return np.clip(y,-.97,.97).astype(np.float32)
RA=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../story/dem-dai/am/t9/'); os.makedirs(RA,exist_ok=True)
def xuat(ten,y,kbps=128,mono=0,vong=0,dem=.5): # vong: thêm đệm hai đầu để lặp không hở (phần lặp nằm từ dem → dem+độ dài)
    if vong: d=int(dem*SR); y=np.concatenate([y[-d:],y,y[:d]])
    if mono: y=y.mean(1,keepdims=True)
    w='/tmp/claude-1000/s/733924611375/scratchpad/ra-%s.wav'%ten.replace('/','_'); sf.write(w,y,SR,subtype='PCM_16'); subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-c:a','libmp3lame','-b:a','%dk'%kbps,RA+ten+'.mp3'],check=True)
    e=np.sqrt((y**2).mean(1)); n=len(y)//8 or 1; print('%-14s %5.1fs  LUFS %5.1f  đỉnh %.2f  %4dKB  hình to nhỏ: %s'%(ten,len(y)/SR,lufs(y if y.shape[1]==2 else np.repeat(y,2,1)),np.abs(y).max(),os.path.getsize(RA+ten+'.mp3')//1024,' '.join('%.0f'%(20*np.log10(np.sqrt((y[i*n:(i+1)*n]**2).mean())+1e-6)) for i in range(8))))
