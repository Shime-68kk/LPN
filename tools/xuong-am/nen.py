# NHẠC NỀN: cắt đoạn mở đầu + vòng lặp từ bản nhạc thật → story/dem-dai/am/nen/<tên>.mp3 và nen.js (đầu vòng, cuối vòng).
#   ~/lpn-xuong/venv/bin/python nen.py [tên…]
# Nhạc của Scott Buckley (scottbuckley.com.au) và Kevin MacLeod (incompetech.com), giấy phép CC BY 4.0: PHẢI ghi tên (am/nen/GHI-CONG.txt + trang cuối).
import sys,os,subprocess,json,re
import numpy as np
from scipy import signal
from scipy.ndimage import uniform_filter1d as uf, maximum_filter1d as mf
SR=44100; G=os.path.dirname(os.path.abspath(__file__)); RA=os.path.join(G,'../../story/dem-dai/am/nen/'); os.makedirs(RA,exist_ok=True)
S=os.path.expanduser('~/lpn-xuong/nhac-tai/sb/mp3/'); K=os.path.expanduser('~/lpn-xuong/nhac-tai/km/mp3/')
# tên: (tệp, giây bắt đầu lấy, đầu vòng, cuối vòng, giây nối mềm, độ to LUFS)
BAI=dict(
  sach=(S+'midvinter',0,44.598,101.655,.35,-20),
  doi=(S+'snowfall',27,51.931,131.953,.9,-20),
  camac=(S+'walls',0,28.391,93.256,.5,-20),
  belem=(K+'adeste_fideles_waltz',0,22.046,104.344,.12,-20),
  rung=(S+'firstsnow',0,4.819,68.346,.4,-20),
  lang=(S+'amberlight',0,30.897,87.393,1.0,-20),
  luandon=(S+'frankincense',0,25.207,115.693,1.2,-20),
  cuaso=(S+'moonlight',0,48.491,102.152,.5,-20),
  khep=(S+'blackwaltz',4,46.967,113.341,.4,-19.5),
)
import importlib.util
if os.path.exists(G+'/nen_them.py'): sp=importlib.util.spec_from_file_location('nen_them',G+'/nen_them.py'); md=importlib.util.module_from_spec(sp); sp.loader.exec_module(md); BAI.update(md.them(S,K))
def doc(f,a,b): # đọc đoạn a→b giây, hai kênh
    r=subprocess.run(['ffmpeg','-v','error','-ss','%.4f'%max(0,a),'-i',f+'.mp3','-t','%.4f'%(b-max(0,a)),'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout; return np.frombuffer(r,np.float32).reshape(-1,2).copy()
def K_(y): b1,a1=[1.53512485958697,-2.69169618940638,1.19839281085285],[1,-1.69065929318241,.73248077421585]; return signal.lfilter([1,-2,1],[1,-1.99004745483398,.99007225036621],signal.lfilter(b1,a1,y,axis=0),axis=0)
def lufs(y): 
    z=K_(y); n=int(.4*SR); h=n//4; c=np.concatenate([[0],np.cumsum((z**2).sum(1))]); p=np.array([(c[min(i+n,len(z))]-c[i])/n for i in range(0,max(1,len(z)-n+1),h)]); L=-.691+10*np.log10(p+1e-12); k=p[L>-70]; g=-.691+10*np.log10(k.mean())-10; k=k[(-.691+10*np.log10(k))>g]; return -.691+10*np.log10(k.mean())
def deu(y,dich,manh=.55,xuong=5,len_=7.5): # nắn độ to thật chậm: đoạn khẽ được nâng lên, đoạn to hạ xuống, giữ hình của bản nhạc
    e=uf((K_(y)**2).sum(1),int(3.2*SR),mode='nearest'); L=-.691+10*np.log10(e+1e-7); g=np.clip((dich-L)*manh,-xuong,len_); g=np.where(L<-46,g*np.clip((L+60)/14,0,1),g); return uf(g,int(2.6*SR),mode='nearest')
def lam(ten):
    f,a,ls,le,xf,to=BAI[ten]; D=.5; y=doc(f,a-.0,le+1.5); d0=int(round((ls-a)*SR)); d1=int(round((le-a)*SR)); n=int(xf*SR)
    y=signal.sosfiltfilt(signal.butter(2,32,'high',fs=SR,output='sos'),y,axis=0)
    # dò lại chỗ nối cho khớp sóng trong ±25 ms
    m=y.mean(1); r=int(.35*SR); A=m[d0-r:d0+r]; best=(-9,0)
    for k in range(-int(.025*SR),int(.025*SR),7):
        B=m[d1+k-r:d1+k+r]
        if len(B)==len(A): c=float((A*B).sum()/np.sqrt((A*A).sum()*(B*B).sum()+1e-9)); best=max(best,(c,k))
    d1+=best[1]
    v=y[:d1].copy(); w=np.linspace(0,1,n)[:,None]; tq=best[0]
    if tq>.6: ra,vao=1-w,w                       # hai đoạn giống nhau: nối thẳng
    else: ra,vao=np.cos(w*np.pi/2),np.sin(w*np.pi/2) # khác nhau: nối đều năng lượng
    v[d1-n:d1]=y[d1-n:d1]*ra+y[d0-n:d0]*vao
    g=deu(np.concatenate([v,v[d0:d0+int(4*SR)]]),to)[:d1]; q=int(5*SR); w=np.linspace(0,1,q); w=w*w*(3-2*w); g[d1-q:d1]=g[d1-q:d1]*(1-w)+(g[d0]+(g[d1-q:d1]-g[d1-1])*0)*w; v*=(10**(g/20))[:,None]
    v*=10**((to-lufs(v[d0:]))/20); v=np.concatenate([np.zeros((int(D*SR),2)),v,v[d0:d0+int(D*SR)]]).astype(np.float32)
    vao=int(.03*SR); v[int(D*SR):int(D*SR)+vao]*=np.linspace(0,1,vao)[:,None]
    for _ in range(2): p=np.abs(v).max(1); nn=int(.004*SR); gg=np.minimum(1,.84/np.maximum(mf(p,2*nn+1),1e-6)); v=v*uf(gg,nn)[:,None]
    w_=np.clip(v,-.97,.97).astype(np.float32).tobytes(); subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-c:a','libmp3lame','-b:a','96k','-joint_stereo','1','-map_metadata','-1',RA+ten+'.mp3'],input=w_,check=True)
    N=10; L=len(v)//N; print('%-9s %5.1fs  vòng %.3f→%.3f  khớp %.2f (lệch %d ms)  LUFS %.1f  đỉnh %.2f  %dKB | %s'%(ten,len(v)/SR,D+d0/SR,D+d1/SR,tq,best[1]*1000/SR,lufs(v),np.abs(v).max(),os.path.getsize(RA+ten+'.mp3')//1024,' '.join('%.0f'%(20*np.log10(np.sqrt((v[i*L:(i+1)*L]**2).mean())+1e-6)) for i in range(N))),flush=True)
    return [round(D+d0/SR,4),round(D+d1/SR,4),round(len(v)/SR,2)]
if __name__=='__main__':
    J=G+'/nen.json'; O=json.load(open(J)) if os.path.exists(J) else {}
    for t in (sys.argv[1:] or BAI): O[t]=lam(t)
    json.dump(O,open(J,'w'),indent=0); open(RA+'nen.js','w').write('window.VONG_NEN='+json.dumps(O,separators=(',',':'))+';\n')
