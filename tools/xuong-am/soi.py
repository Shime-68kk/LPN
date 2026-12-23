# Soi tiếng (tôi không nghe được nên phải đo): phổ, dải trầm/trung/cao, nốt nổi nhất theo từng nhịp
import sys,os,subprocess,numpy as np,soundfile as sf
T='/tmp/claude-1000/s/733924611375/scratchpad/'; TEN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
def soi(p,buoc=.25):
    w=T+'soi.wav'; subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-ar','44100','-ac','2',w],check=True); y,sr=sf.read(w); m=y.mean(1); S=np.abs(np.fft.rfft(m*np.hanning(len(m))))**2; k=np.fft.rfftfreq(len(m),1/sr); D=[(30,120),(120,400),(400,1200),(1200,3500),(3500,8000),(8000,18000)]; t=S.sum(); print(os.path.basename(p),'%.1fs'%(len(m)/sr),'dải dB:',' '.join('%d-%d:%.0f'%(a,b,10*np.log10(S[(k>=a)&(k<b)].sum()/t+1e-9)) for a,b in D),'| rộng trái-phải %.2f'%(np.std(y[:,0]-y[:,1])/(np.std(m)*2+1e-9)))
    n=8192; o=[]
    for i in range(0,len(m)-n,int(buoc*sr)):
        a=np.abs(np.fft.rfft(m[i:i+n]*np.hanning(n),4*n)); f=np.fft.rfftfreq(4*n,1/sr); pk=[j for j in range(20,len(a)-1) if a[j]>a[j-1] and a[j]>=a[j+1] and 60<f[j]<3000]; pk.sort(key=lambda j:-a[j]); s=[]
        for j in pk[:5]:
            mm=69+12*np.log2(f[j]/440); s.append('%s%d'%(TEN[int(round(mm))%12],round(mm)//12-1)+('' if abs(mm-round(mm))<.3 else '?'))
        o.append(' '.join(dict.fromkeys(s)))
    return o
if __name__=='__main__':
    b=float(os.environ.get('BUOC','.25'))
    for p in sys.argv[1:]:
        o=soi(p,b); 
        if os.environ.get('NOT'): print('\n'.join('  %.2f %s'%(i*b,x) for i,x in enumerate(o[:60])))
