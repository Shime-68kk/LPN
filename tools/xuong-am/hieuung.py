# TIẾNG ĐỘNG THẬT gom vào một tệp fx.mp3 + bảng chỗ (fx9map.js). Tệp thu CC0 (Freesound) + bộ gõ VSCO/VCSL.
from dan import *
L=[] # (tên, mảng, độ to đỉnh)
def them(ten,y,dinh=.6): y=np.asarray(y,np.float32); y=y/(np.abs(y).max()+1e-9)*dinh; L.append((ten,y))
def tron(dai,*lop,ph='nho',uot=.6,ra=.15): 
    b=Ban(dai,ph)
    for t,y,g,p,v in lop: b.dat(t,y,g,p,v)
    return vien(b.ra(uot),0,ra)
eq=lambda y,a=None,z=None: signal.sosfilt(signal.butter(2,[a,z] if a and z else (a or z),'band' if a and z else ('high' if a else 'low'),fs=SR,output='sos'),y,axis=0).astype(np.float32)
# giấy
for i,(f,o) in enumerate((('397548',{}),('119127',{}),('119128',{}),('397551',{}))): them('giay%d'%i,tep(f,cao=170,**o),.5)
them('giaynhieu',tep('172304',tu=.3,den=3.0,cao=160,ra=.5),.5); them('xegiay',tep('181773',cao=140),.55)
b=Ban(2.2,'nho'); b.dat(0,tep('397548',cao=120,toc=.82),1,-.2,.4); b.dat(.16,tep('119127',cao=120,toc=.8),.9,.2,.4); b.dat(.1,eq(tep('117136',tu=20,den=21.6,vao=.5,ra=.9),200,2600),.9,0,.4); them('giayto',vien(b.ra(.8),0,.4),.6)
# tuyết
for i,f in enumerate(('369777','369778','369779','384423')): them('buoc%d'%i,tep(f,den=.5,cao=90,ra=.12),.55)
b=Ban(1.4,'nho'); b.dat(0,tep('778568',den=.6),1,0,.3); b.dat(.03,tep('384423',den=1.0,toc=.8,ra=.4),.7,.1,.3); b.dat(0,eq(fx('bd','v2',1),None,160),.8,0,.2); them('bup',vien(b.ra(.6),0,.3),.7)
b=Ban(2.0,'nho'); y=eq(tep('117136',tu=30,den=31.7,vao=.08,ra=1.1),900,7000)
b.dat(0,y,1,0,.3); [b.dat(.06+k*.105+.006*k*k,tep(('369777','369778','369779')[k%3],toc=1.25-.05*k,den=.4),.75-.07*k,.3*(-1)**k,.3) for k in range(9)]; b.dat(.05,fx('sleigh','shake1',.8,1.1,.3,1.3,.01,.6),.5,0,.4); them('truot',vien(b.ra(.7),0,.5),.65)
# lục lạc
for i,(t,a,d) in enumerate((('Hit_rr1',0,.8),('Hit_rr2',0,.65),('sleighbell2_hit_2',0,.7))): them('lac%d'%i,fx('sleigh',t,1,1,a,d,0,.3),.5)
them('laclon',fx('sleigh','sleighbell1_shake1',1,1,.05,1.5,.02,.7),.6); them('lacdai',fx('sleigh','sleighbell2_shake1',1,1,.05,3.6,.05,1.4),.55)
# chuông thứ chín: chuông tay + chime + chuông nhỏ, ngân dài
b=Ban(4.6,'sanh'); b.dat(0,fx('hb','HB_1',.7),1,-.1,.6); b.dat(0,tieng('chime','E6',None,.75),1,.1,.6); b.dat(0,tieng('glock','B6',None,.45),.6,.2,.6); b.dat(.015,tieng('chime','E5',None,.5),.6,-.2,.6); b.dat(.0,fx('fing','Fing',.25,1.0),1,0,.6); them('chuong9',vien(b.ra(1),0,1.6),.6)
b=Ban(2.4,'nho'); b.dat(0,fx('nepal','fx1_short_r04',.7),1,0,.5); b.dat(0,tieng('chime','A6',1.0,.5),.6,.2,.5); them('keng',vien(b.ra(.9),0,.8),.5)
# gỗ, cửa, chai lọ
b=Ban(.9,'nho'); b.dat(0,fx('wood','click_ff',.6,.62),1,0,.4); b.dat(0,eq(fx('frame','HDrumS_Hand',1,1.15),None,420),.9,0,.4); them('go',vien(b.ra(.7),0,.3),.6)
b=Ban(.8,'nho'); b.dat(0,fx('wood','click_pp_rr2',.5,.9),1,0,.4); them('tach',vien(b.ra(.6),0,.3),.35)
them('cot',tep('377552',cao=80),.45); them('cot2',tep('502511',cao=80),.45); them('nut',tron(1.2,(0,tep('202230',tu=.12),1,0,.5)),.6); them('lo',tron(1.4,(0,tep('353105',tu=.18,den=.6),1,0,.5),uot=.7),.5); them('lodat',tron(1.2,(0,tep('171939',den=.5),1,0,.5),uot=.7),.5); them('naplo',tron(1.4,(0,tep('435000',den=.5),1,0,.5),uot=.7),.5)
them('cung',tep('458408',tu=.0,den=1.9,ra=.7,cao=300),.5); them('diem',tep('370362'),.55); them('tatnen',tep('242867',tu=.2),.45); them('but',tep('856167',tu=.4,den=2.4,cao=200,ra=.3),.4); them('giot',tron(2.4,(0,tep('395258',den=1.6),1,0,.6),ph='hang',uot=.8),.4)
# con vật, cánh, còi
them('cu',tep('465697',tu=.15,den=1.4,cao=150,ra=.3),.4); them('cuu',tep('237103',tu=.15,den=1.0,cao=150),.4); them('canh0',tep('543527',tu=.0,den=.42,thap=5200,ra=.12),.5); them('canh1',tep('543527',tu=2.68,den=3.1,thap=5200,ra=.12),.5); them('canh2',tep('543527',tu=3.75,den=4.15,thap=5200,ra=.12),.5)
them('coi',tep('71778',den=2.6,cao=180,thap=5200,ra=.8),.35)
# gió phép: gió Bắc Cực lọc theo đường cong (nhỏ → vút → tắt)
def vut(dai,f0,f1,f2,tu=8,q=1.1):
    y=tep('117136',tu=tu,den=tu+dai,chuan=1); n=len(y); o=np.zeros_like(y); H=1024; w=np.hanning(2*H)[:,None]
    for i in range(0,n-2*H,H): u=i/n; f=np.interp(u,[0,.45,1],[f0,f1,f2]); s=np.fft.rfft(y[i:i+2*H]*w,axis=0); k=np.fft.rfftfreq(2*H,1/SR)+1; g=1/(1+(q*2.2*np.log2(k/f))**2); o[i:i+2*H]+=np.fft.irfft(s*g[:,None],axis=0)
    e=np.interp(np.linspace(0,1,n),[0,.12,.42,.7,1],[0,.25,1,.35,0])**1.3; return o*e[:,None]
them('vut',vut(1.5,260,1500,420),.5); them('vutto',vut(2.6,160,1900,240,14)+.0,.62); them('vutnhe',vut(1.0,500,2600,900,22),.36)
# ---- cảnh Kẻ Khép Trang: thì thào không thành lời, chữ bò như kiến, tay mực chộp xuống giấy, sách sập, tim đập ----
def thiThao(hat,dai,am): # nhiều giọng thì thào chồng nhau: phụ âm xì ngắn rồi nguyên âm lọc qua khoang miệng, không ra chữ nào
    g=np.random.default_rng(hat); N=int(dai*SR); o=np.zeros((N,2),np.float32); NA=[(730,1250,2600),(420,1900,2700),(320,2400,3100),(480,960,2500),(360,820,2400),(600,1700,2550)]; H=512; w=np.hanning(2*H); k=np.fft.rfftfreq(2*H,1/SR)
    for v in range(3):
        t=.05+v*.11+g.random()*.08; pan=(-.5,.45,0)[v]; hs=(1,.86,1.16)[v]; lv=(1,.55,.4)[v]
        while t<dai-.5:
            d=g.uniform(.17,.34); pa=g.choice([0,1,2],p=[.5,.3,.2]); dp=g.uniform(.05,.11) if pa else .015; a,b=NA[g.integers(6)],NA[g.integers(6)]; n=int((dp+d)*SR); y=np.zeros(n+2*H); x=g.standard_normal(n+2*H)
            for i in range(0,n,H):
                u=np.clip((i/SR-dp)/d,0,1); F=[(q*(1-u)+r*u)*hs for q,r in zip(a,b)]; G=sum(A/(1+((k-f)/B9)**2) for f,A,B9 in zip(F,(1,.62,.4),(90,130,200)))+.012; G=G*(k>140)
                if i/SR<dp: c=5200 if pa==1 else 2600; G=.5*np.exp(-((k-c)/(1900 if pa==1 else 1100))**2)
                y[i:i+2*H]+=np.fft.irfft(np.fft.rfft(x[i:i+2*H]*w)*G)
            e=np.interp(np.arange(len(y))/SR,[0,dp*.5,dp,dp+.05,dp+d*.6,dp+d],[0,.7,.4,1,.75,0]); y=y*e; y=y/(np.abs(y).max()+1e-9)*g.uniform(.5,1)*lv; i0=int(t*SR); m=min(len(y),N-i0); L9=(pan+1)*np.pi/4; o[i0:i0+m]+=(y[:m,None]*np.array([np.cos(L9),np.sin(L9)])).astype(np.float32); t+=dp+d*g.uniform(.7,1.05)+(g.uniform(.12,.3) if g.random()<.24 else 0)
    b=Ban(dai+1.2,'hang'); b.dat(0,o,1,0,.42); b.dat(.0,eq(o,None,700)*.18,1,0,.3); u=np.linspace(0,1,b.n); y=b.ra(.9); return vien(y*np.interp(u,[0,.12,.7,1],[.35,1,.9,.3])[:,None],.05,.7)*am
them('thi0',thiThao(5,2.9,1),.42); them('thi1',thiThao(23,3.3,1),.42)
g9=np.random.default_rng(4); b=Ban(4.4,'nho'); ng=eq(tep('172304',tu=.3,den=3.0),1400,None)
for k in range(230): # chân chữ lạo xạo: rất nhiều hạt giấy li ti, dày dần rồi thưa
    t=4.0*g9.beta(1.7,1.9); i=int(g9.uniform(.1,2.4)*SR); n=int(g9.uniform(.006,.026)*SR); y=ng[i:i+n]*np.hanning(n)[:,None]; b.dat(t,y/(np.abs(y).max()+1e-6)*g9.uniform(.08,.34),1,g9.uniform(-.8,.8),.12)
them('kien',vien(b.ra(.5),.1,.6),.34)
b=Ban(1.8,'nho'); b.dat(0,tep('384423',den=.6,toc=.5,thap=2400),1,0,.4); b.dat(.02,tep('395258',den=1.0,toc=.42),.7,.1,.6); b.dat(0,eq(fx('bd','v2',1.2),None,120),1,0,.3); b.dat(.0,tep('119127',cao=120,toc=.62),.55,-.1,.3); them('nhot',vien(b.ra(.8),0,.5),.66)
b=Ban(3.4,'hang'); b.dat(0,tep('397548',cao=80,toc=.5),1,-.15,.5); b.dat(.0,tep('119128',cao=80,toc=.55),.9,.2,.5); b.dat(.0,fx('wood','click_ff',.9,.36),1,0,.6); b.dat(0,eq(fx('bd','v2',1.5,.8),None,140),1.4,0,.5); b.dat(0,eq(fx('frame','HDrumS_Hand',1,.62),None,320),1,0,.6); b.dat(.03,eq(tep('117136',tu=40,den=42,vao=.01,ra=1.8),60,420),.6,0,.4); them('sap',vien(b.ra(.9),0,1.0),.8)
b=Ban(1.3,'nho'); [b.dat(t,eq(fx('bd','v2',1,.86),None,75),q,0,.2) for t,q in ((0,1),(.27,.72))]; them('tim',vien(b.ra(.5),0,.3),.62)
# ---- cảnh kho lọ: lùn cười, sáp nứt, lọ lắc, bánh răng, cửa đồng lăn, giấy hơ nóng, tiếng các bạn ----
def cuoi9(tu,den,toc,am=1,cao=420): # tiếng cười đồ chơi kéo cao lên thành giọng lùn, thêm hơi thở lạnh đằng sau
    y=tep('483159',tu=tu,den=den,cao=cao/toc,thap=9500,toc=toc,vao=.01,ra=.06); b=Ban(len(y)/SR+.9,'nho'); b.dat(0,y,1,0,.42); b.dat(.055,eq(y,900,5200)*.34,1,.3,.5); b.dat(0,eq(tep('483159',tu=tu,den=den,toc=toc*.5,vao=.01,ra=.06)[:len(y)],200,1500)*.16,1,-.2,.4); return vien(b.ra(.75),0,.35)
them('khuc0',cuoi9(5.86,6.98,1.2),.5); them('khuc1',cuoi9(7.96,8.8,1.26),.5); them('khuc2',cuoi9(3.34,4.05,1.3),.42)
g9=np.random.default_rng(12); b=Ban(1.5,'nho'); vo=tep('377552',cao=700); vo2=tep('370362',cao=1200)
for k in range(26): # sáp khô nứt: mấy tiếng rắc rồi vụn rơi lách tách
    t=[0,.07,.1,.22,.25,.31][k] if k<6 else .3+.8*g9.random()**1.6; i=int(g9.uniform(.02,.5)*SR); n=int(g9.uniform(.008,.03 if k>5 else .06)*SR); y=(vo if k%3 else vo2)[i:i+n]; 
    if len(y)<200: continue
    y=y*np.hanning(len(y))[:,None]; b.dat(t,y/(np.abs(y).max()+1e-6)*(g9.uniform(.5,1) if k<6 else g9.uniform(.06,.24)),1,g9.uniform(-.4,.4),.25)
them('xi',vien(b.ra(.6),0,.3),.5)
b=Ban(2.0,'nho'); dat9=tep('171939',den=.32,ra=.2); kn=tep('353105',tu=.18,den=.42,ra=.16); t=0
for k in range(9): b.dat(t,dat9,.95*.82**k,(-1)**k*.16,.35); b.dat(t+.02,kn,.4*.8**k,(-1)**k*.2,.4); t+=.21*.84**k+.02
them('lung',vien(b.ra(.7),0,.5),.5)
b=Ban(1.9,'nho'); t=0
for k in range(13): b.dat(t,fx('wood',['click_pp_rr1','click_pp_rr2','click_pp_rr3'][k%3],.6,1.5-.03*k),.8,.15*(-1)**k,.35); b.dat(t+.004,eq(fx('nepal','fx1_short_r0%d'%(1+k%4),.5,1.9),1800,None)[:int(.05*SR)]*np.linspace(1,0,int(.05*SR))[:,None],.5,.1,.3); t+=.055+.0062*k+.0009*k*k
b.dat(t+.02,tep('445100',tu=1.02,den=1.5,cao=90,ra=.3),.55,0,.4); them('rang',vien(b.ra(.6),0,.4),.5)
b=Ban(6.6,'hang'); y=tep('578491',tu=2.4,den=7.4,cao=38,thap=2600,vao=.5,ra=.9); b.dat(.5,y,1,.1,.35); b.dat(.5,tep('578491',tu=6.2,den=11.0,cao=60,thap=1200,toc=.8,vao=.8,ra=1.2),.6,-.2,.4); b.dat(.0,tep('445100',tu=.9,den=1.7,cao=50,ra=.4),.95,0,.5); b.dat(.9,fx('cym','bow_13',.2,.62,0,3.6,.9,1.4),1,.3,.6)
for k in range(17): b.dat(.62+k*.25+.0,fx('wood',['click_pp_rr1','click_pp_rr3'][k%2],.13,.72),1,.1,.4)
b.dat(4.85,eq(fx('bd','v3',1.1,.8),None,170),1,.15,.4); b.dat(4.85,tep('184843',tu=1.42,den=2.1,cao=70,ra=.4),.5,.2,.6); b.dat(4.86,fx('gong','gong_2_mp',.2,1.3,0,1.6,0,1.2),1,0,.5); them('cuadong',vien(b.ra(.8),0,1.2),.8)
b=Ban(2.6,'nho'); y=eq(tep('414767',tu=20,den=22.4,vao=.25,ra=.9),2600,11000); b.dat(0,y,.5,0,.2); b.dat(0,eq(tep('242867',tu=.2,toc=.5,vao=.3,ra=.6),1800,8000)[:int(2.2*SR)],.35,.1,.3); them('nong',vien(b.ra(.4),.05,.8),.3)
b=Ban(1.7,'nho'); b.dat(0,eq(fx('bd','v2',1),None,140),1,0,.2); b.dat(.0,tep('778568',den=.5,toc=.8,cao=60),.6,.05,.3); b.dat(.03,tep('119127',cao=150,toc=.7),.5,-.2,.3); [b.dat(.05+.075*k+.004*k*k,dat9,.3*.8**k,.4*(-1)**k,.4) for k in range(7)]; b.dat(.06,fx('sleigh','Hit_rr2',.3,1.1,0,.6,0,.3),1,.3,.4); them('uych',vien(b.ra(.7),0,.5),.72)
sq=tep('188043',den=.225,cao=900,ra=.03); b=Ban(.9,'nho'); b.dat(0,sq,1,0,.3); b.dat(.2,doc(sq,np.arange(int(len(sq)/1.12))*1.12),.8,.05,.3); them('chit',vien(b.ra(.6),0,.3),.26)
b=Ban(1.5,'nho'); b.dat(0,tep('583142',tu=.10,den=.34,cao=180,ra=.08),1,0,.35); b.dat(.3,tep('583142',tu=.62,den=.86,cao=180,ra=.08,toc=1.05),.92,.05,.35); them('gau',vien(b.ra(.65),0,.4),.42)
b=Ban(2.4,'nho'); b.dat(0,tep('385912',tu=.05,den=1.75,cao=110,thap=3600,vao=.12,ra=.7,toc=1.12),1,0,.35); them('lacda',vien(b.ra(.6),0,.6),.36)
# ---- ghép thành một dải ----
def xong():
    d={}; T=.05; kho=[]; 
    for ten,y in L: m=y.mean(1); m=m/(np.abs(m).max()+1e-9)*np.abs(y).max(); kho+= [np.zeros(int(.06*SR),np.float32),m.astype(np.float32),np.zeros(int(.09*SR),np.float32)]
    t=0
    for i,(ten,y) in enumerate(L): t+=.06; d[ten]=[round(t,3),round(len(y)/SR,3)]; t+=len(y)/SR+.09
    y=np.concatenate(kho)[:,None]; w='/tmp/claude-1000/s/733924611375/scratchpad/fx.wav'; sf.write(w,y,SR,subtype='PCM_16'); subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-c:a','libmp3lame','-b:a','96k',RA+'fx.mp3'],check=True)
    # đàn chuông (celesta): mỗi ba nửa cung một nốt
    C={}; kho=[]; t=0
    for n in range(57,99,3):
        b=Ban(3.4,'nho'); 
        if n<79: b.dat(0,tieng('vib',n,None,.55),.9,0,.35); b.dat(0,tieng('chime',max(n,60),None,.5),.7,0,.4); b.dat(0,tieng('kali',n,None,.35),.35,0,.3) if n<80 else 0
        if n>=72: b.dat(0,tieng('glock',max(n,79),None,.5),.8 if n>=79 else .35,0,.4)
        if n>=79: b.dat(0,tieng('chime',n if n<=96 else n-12,None,.45),.8,0,.4); b.dat(0,tieng('harp',n,None,.4),.6,0,.3)
        y=vien(b.ra(.7),0,1.4).mean(1); y=y/np.abs(y).max()*.5; kho+=[np.zeros(int(.06*SR),np.float32),y.astype(np.float32),np.zeros(int(.04*SR),np.float32)]; C[n]=round(t+.06,3); t+=.1+len(y)/SR
    y=np.concatenate(kho)[:,None]; w='/tmp/claude-1000/s/733924611375/scratchpad/cel.wav'; sf.write(w,y,SR,subtype='PCM_16'); subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-c:a','libmp3lame','-b:a','72k',RA+'cel.mp3'],check=True)
    open(RA+'../../fx9map.js','w').write('// tự sinh bởi tools/xuong-am/hieuung.py — chỗ của từng tiếng trong am/t9/fx.mp3 [giây bắt đầu, dài] và am/t9/cel.mp3\nwindow.FX9='+json.dumps(d,separators=(',',':'))+';\nwindow.CEL9='+json.dumps(C,separators=(',',':'))+';\n')
    print(len(L),'tiếng','%.1fs'%(len(np.concatenate([q for q in kho]))/SR),os.path.getsize(RA+'fx.mp3')//1024,'KB',os.path.getsize(RA+'cel.mp3')//1024,'KB')
# ---- vòng nền: gió tuyết, lửa, chợ Noel ----
def vong(ten,f,tu,dai,to,cao=None,thap=None,X=2.0,mono=0,kb=96): 
    y=tep(f,tu=tu,den=tu+dai+X,cao=cao,thap=thap,vao=0,ra=0); n=int(dai*SR); x=int(X*SR); a=y[:n].copy(); u=np.linspace(0,1,x)[:,None]; a[:x]=a[:x]*np.sqrt(u)+y[n:n+x]*np.sqrt(1-u); L0=lufs(a); a=np.clip(a*10**((to-L0)/20),-.9,.9); xuat(ten,a,kb,mono,vong=1)
def ho(): # tiếng cười của ông
    y=tep('331333',tu=2.12,den=4.95,cao=60,thap=9000,ra=.3); y=y+eq(y,90,320)*.5; e=np.interp(np.arange(len(y))/SR,[0,.3,.6,1,1.4,1.9,2.4,2.8],[1,1,1.05,1.1,1.5,1.8,1.7,1.5]); y=y*e[:,None]; b=Ban(3.5,'nho'); b.dat(0,y,1,0,.3); y=vien(b.ra(.6),0,.5); y=chot(y,-16,canh=0,nen=1.6); global RA; r=RA; RA=RA+'../jb/'; globals()['RA']=RA
    import dan; dan.RA=RA; xuat('hohoho',y,96,1); dan.RA=r; RA=r
if __name__=='__main__':
    xong()
    if len(__import__('sys').argv)<2: vong('gio','117136',12,18,-26,cao=70); vong('lua','414767',8,14,-27,cao=90,mono=1,kb=64); vong('cho','457618',30,24,-30,cao=160,thap=6500,kb=80); ho()
