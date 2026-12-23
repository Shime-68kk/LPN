# NHẠC CAO TRÀO: bốn chỗ thắt nhất của trang thứ chín được cả dàn nhạc đẩy lên.   chạy: ~/lpn-xuong/venv/bin/python cao.py [tên…]
# mo16   dua9: sách bật nhịp trở lại (pha trưởng, 120 phách/phút): 9 phách dồn → nổ ở giây 4,5, khớp phách một của am/jb/dua.mp3
# vot16  dua9: cả đội lao vút lên trời, 10 giây
# hoi19  tiec9: giọt mực bước vào tranh: "Jingle Bells" chơi chậm, cả dàn nhạc, nổ ở giây 1,5
# cham9  cảnh hai ô cửa: hai đốm sáng gặp nhau (rê trưởng, cùng giọng bản still-dream), nổ ở giây 1,6
import sys
from dan import *
from giai import rai
def no(b,t,k=1.,tim='Timpani2_Roll'): # một cú nổ của dàn nhạc: trống lớn, cồng, chũm choẹ, chuông gió
    b.dat(t,fx('bd','v7',.9*k),1,0,.7); b.dat(t,fx('gong','gong_mf',.3*k,.9,0,5,0,3),1,.05,.6); b.dat(t,fx('timp',tim,.34*k,1,0,1.6,.01,1.3),.8,.1,.6); b.dat(t+.01,fx('cym','hit_f1',.3*k,.95),1,-.25,.7); b.dat(t+.12,fx('mark','slowAsc1',.12*k,.95),1,.35,.9)
def don(b,t,d,k=1.): # dồn tới lúc nổ: chũm choẹ và trống định âm lăn to dần, dứt đúng lúc t
    ten='cresc_4s' if d>3 else 'cresc_2s'; y=fx('cym',ten,.42*k); i=int(np.argmax(np.convolve(np.abs(y).mean(1),np.ones(2000)/2000,'same'))); b.dat(t-i/SR,y,1,-.2,.5)
    y=fx('timp','Timpani2_Roll',.4*k,1,0,min(d,3.4),0,.05); y=y*(np.linspace(.06,1,len(y))**1.7)[:,None]; b.dat(t-len(y)/SR,y,.9,.12,.5)
def dan_(b,t,P,d,cb,vc,va,v2,v1,ho,v=.55,att=.06,rel=.9,h=(1,.82,.9),tb=1): # cả dàn dây và kèn cùng một hợp âm
    z=dict(rel=rel,lien=1.04,hinh=list(h)); q=':%g'%d
    b.choi('cb',cb+q,t,P,v,.85,att=att,**z); b.choi('vcf',vc+q,t,P,v,.85,att=att,**z); b.choi('vla',va+q,t,P,v*.95,.75,att=att+.02,**z); b.choi('vlnf',v2+q,t,P,v*.95,.7,att=att+.02,**z); b.choi('vln',v1+q,t,P,v,.8,att=att+.04,pan=-.5,**z); b.choi('horn',ho+q,t,P,v,.75,att=max(.04,att*.7),vang=.7,**z)
    if tb: b.choi('tuba',cb.split('+')[-1]+q,t,P,v*.8,.6,att=att,**z)
def mo16():
    b=Ban(9.5,'sanh'); P=.5; X=4.5
    b.choi('vlnt','G4+C5:3 A4+D5:2 Bb4+E5:2 C5+G5:2',0,P,.62,.8,att=.2,rel=.12,vv=[.25,.45,.75,1.05]); b.choi('vct','C2+C3:9',0,P,.62,.85,att=.3,rel=.1,hinh=[.1,.35,1]); b.choi('vla','E4+G4:3 F4+A4:2 G4+Bb4:2 G4+C5:2',0,P,.5,.6,att=.15,rel=.12,vv=[.2,.4,.7,1])
    b.choi('vcp','C3 C3 C3 C3 C3 C3 C3 C3 C3',0,P,.5,.7,vv=[.35,.6,1]) # bước chân chạy
    b.choi('horn','.:3 C4:1 C4:1 E4:1 E4:1 G4:.5 G4:.5 Bb4:.5 Bb4:.5',0,P,.66,.85,att=.03,rel=.12,lien=.86,vv=[.5,.6,.85,1.1])
    for k in range(18): b.dat(k*.25,fx('sleigh','Hit_rr1' if k%2 else 'Hit_rr2',.05+.011*k),1,.3*(-1)**k,.4)
    for k,g in ((3,.16),(5,.26),(6,.32),(7,.42),(7.5,.4),(8,.6),(8.5,.7)): b.dat(k*P,fx('bd','v5',g),1,0,.4)
    don(b,X,4,1); rai(b,'harp',3.42,'C3 E3 G3 Bb3 C4 E4 G4 Bb4 C5 E5 G5 Bb5 C6 E6 G6',.07,.5,.9,-.5,.5,.6)
    no(b,X,1); dan_(b,X,1,1.7,'F1+F2','F2+C3+A3','F3+A3+C4','A4+C5','F5+A5+C6','F3+A3+C4+F4',.72,.03,1.7,(1,.7,.3)); rai(b,'glock',X,'F5 A5 C6 F6 A6 C7',.05,.4,.7,-.3,.4,.8)
    for i,n in enumerate(('F4','C5','F5')): b.dat(X+i*.02,tieng('chime',n,None,.55),.7,-.2+.2*i,.8)
    y=chot(vien(b.ra(1.05),0,2.2),-14,dich=(-8,-4.5,-4.5,-9,-14.5,-19)); t=np.arange(len(y))/SR; y=y*np.interp(t,[0,3,4.36,4.40,4.485,4.495],[.8,.62,.58,.1,.06,1])[:,None].astype(np.float32); xuat('mo16',y,144) # nín một hơi rồi mới nổ
def vot16(): # cất cánh: pha → rê giáng → mi giáng → pha, kèn đồng hát câu vút lên, rồi thoát ra khoảng không
    b=Ban(14,'sanh'); q=.9; don(b,q,1.4,.8); b.choi('vlnt','C5+E5+G5:.85',.03,1,.55,.8,att=.5,rel=.08,hinh=[.1,.5,1]); rai(b,'harp',.1,'C3 E3 G3 Bb3 C4 E4 G4 Bb4 C5 E5 G5 Bb5',.066,.5,.9,-.5,.4,.5)
    no(b,q,.95)
    for k,(u,d,a) in enumerate(((0,1.6,('F1+F2','F2+C3+A3','A3+C4+F4','A4+C5+F5','C6+F6','F3+C4+F4')),(1.6,1.6,('Db1+Db2' if 0 else 'Db2','Db2+Ab2+F3','Ab3+Db4+F4','Ab4+Db5+F5','Db6+F6','Db3+Ab3+F4')),(3.2,1.6,('Eb2','Eb2+Bb2+G3','Bb3+Eb4+G4','Bb4+Eb5+G5','Eb6+G6','Eb3+Bb3+G4')))):
        dan_(b,q+u,1,d,*a,v=.62+.05*k,att=.05 if k==0 else .12,rel=.5,h=(1,.85,1)); b.dat(q+u,fx('bd','v5',.5+.1*k),1,0,.6)
        for j in range(8): b.dat(q+u+j*.2,tieng('glock',(('F6','A6','C7','A6'),('F6','Ab6','Db7','Ab6'),('G6','Bb6','Eb7','Bb6'))[k][j%4],None,.22),.5,.4*(-1)**j,.8)
    b.choi('horn','C4:.4 F4:.4 A4:.8 | Ab4:.4 Db5:.4 F5:.8*.9 | Bb4:.4 Eb5:.4 G4:.4 Bb4:.4',q,1,.72,.9,att=.03,rel=.3,lien=1.0,vang=.7,pan=-.1)
    b.choi('violin','F5:.4 A5:.4 C6:.8 | Db6:.4 Ab5:.4 Db6:.8 | Eb6:.8 G6:.8',q,1,.55,.6,att=.05,rel=.3,lien=1.05)
    f=q+4.8; don(b,f,1.6,.9); no(b,f,1.05); dan_(b,f,1,2.6,'F1+F2','F2+C3+A3','F3+C4+A4','A4+C5+F5','F5+C6+F6','F3+C4+F4+A4',.78,.04,3.6,(1,.8,.35)); b.choi('organ','F3+C4+F4+A4:3',f,1,.3,.6,att=.1,rel=3.5,toi=2600)
    rai(b,'harp',f,'F2 C3 F3 A3 C4 F4 A4 C5 F5 A5 C6 F6 A6 C7',.08,.5,.9,-.5,.5,.7); b.choi('chime','F5:.5 C6:.5 A5:.5 F6:2',f+1,1,.3,.6,vang=.95)
    xuat('vot16',chot(vien(b.ra(1.15),0,4),-14.5,dich=(-8.5,-4.5,-4.5,-9,-14.5,-19)),144)
def hoi19(): # Jingle Bells đi chậm, trang trọng: mi mi mi (la la la ở giọng pha)
    b=Ban(23,'sanh'); q=1.5; P=.62; don(b,q,1.6,.9); b.choi('vlnt','G4+C5+E5:1.4',.05,1,.55,.8,att=.8,rel=.1,hinh=[.08,.45,1]); b.choi('vct','C3+G3:1.4',.05,1,.55,.8,att=.8,rel=.1,hinh=[.08,.45,1]); rai(b,'harp',.35,'C3 E3 G3 Bb3 C4 E4 G4 Bb4 C5 E5 G5 Bb5 C6 E6 G6',.074,.5,.9,-.5,.5,.6)
    no(b,q,1); CA='A4:1 A4:1 A4:2 | A4:1 A4:1 A4:2 | A4:1 C5:1 F4:1.5 G4:.5 | A4:4'; up=lambda s,k: re.sub(r'([A-G][#b]?)(\d)',lambda m:m[1]+str(int(m[2])+k),s)
    b.choi('horn',CA,q,P,.74,.95,att=.03,rel=.35,lien=1.0,vang=.7); b.choi('vlnf',up(CA,0),q,P,.6,.75,att=.05,rel=.4,lien=1.05); b.choi('vln',up(CA,1),q,P,.66,.95,att=.06,rel=.4,lien=1.05,pan=-.5); b.choi('sao',up(CA,1),q,P,.45,.4,lien=.95); b.choi('glock',up(CA,2),q,P,.3,.5,vang=.8); b.choi('chime',up(CA,1),q,P,.34,.55,vang=.9)
    for k,(d,cb,vc,va,ho) in enumerate(((4,'F1+F2','F2+C3+A3','C4+F4','C3+F3+A3'),(4,'D2','D2+A2+F3','D4+F4','D3+F3+A3'),(2,'Bb1','Bb1+F2+D3','Bb3+D4+F4','Bb2+F3+D4'),(2,'C2','C2+G2+E3','G3+C4+E4','C3+G3+E4'),(4,'F1+F2','F2+C3+A3','C4+F4+A4','F3+C4+F4'))):
        t=q+(0,4,8,10,12)[k]*P; z=dict(rel=.5,lien=1.05,hinh=[1,.85,.9]); v=.56+.03*k
        for ins,n in (('cb',cb),('vcf',vc),('vla',va),('horn',ho),('tuba',cb.split('+')[-1])): b.choi(ins,n+':%g'%d,t,P,v*(.75 if ins=='horn' else 1),.7,att=.06,**z)
        b.dat(t,fx('bd','v5',.5),1,0,.5); rai(b,'harp',t,{'F':'F3 A3 C4 F4 A4 C5 F5','D':'D3 F3 A3 D4 F4 A4 D5','B':'Bb2 D3 F3 Bb3 D4 F4 Bb4','C':'C3 E3 G3 C4 E4 G4 C5'}[cb[0]],P/2,.4,.75,-.4,.4,.55)
    for k in range(24): b.dat(q+k*P/2+(0 if k<24 else 0),fx('sleigh','Hit_rr1' if k%2 else 'Hit_rr2',.16 if k%2==0 else .09),1,.35,.4)
    f=q+12*P; don(b,f,1.6,.8); no(b,f,.85); rai(b,'glock',f+.1,'F5 A5 C6 F6 A6 C7',.07,.34,.7,-.3,.4,.9)
    # lắng xuống: đàn hạc và dây, ba tiếng chuông gọi
    g=f+4*P
    for k,(vc,va,vl,hp) in enumerate((('Bb2+F3','D4+F4','Bb4+D5','Bb2 F3 Bb3 D4 F4 Bb4'),('A2+F3','C4+F4','A4+C5','A2 F3 C4 F4 A4 C5'),('G2+D3','Bb3+D4','G4+Bb4+D5','G2 D3 Bb3 D4 G4 Bb4'),('F2+C3','A3+C4+F4','A4+C5+F5','F2 C3 A3 C4 F4 A4'))):
        t=g+k*3*P; z=dict(att=.5,rel=1.4,lien=1.1,hinh=[.7,1,.6]); v=.42-.05*k; b.choi('vct',vc+':3',t,P,v,.7,**z); b.choi('vla',va+':3',t,P,v,.6,**z); b.choi('vlnt',vl+':3',t,P,v,.7,**z); rai(b,'harp',t,hp,P/2,.32-.03*k,.75,-.4,.4,.6)
    b.choi('chime','A5:1 A5:1 A5:4 | A5:1 A5:1 A5:4',g,P,.24,.5,vang=.95)
    xuat('hoi19',chot(vien(b.ra(1.1),0,3.5),-15,dich=(-8.5,-4.5,-4.5,-9,-14.5,-19)),144)
_N='C C# D D# E F F# G G# A A# B'.split(); _ten=lambda m:_N[m%12]+str(m//12-1)
def cham9(ten='cham9',len_=0): # nhẹ mà rộng: không có trống lớn đập mạnh, chỉ dây dâng và một tiếng cồng trầm
    b=Ban(12,'troi'); q=1.6; up=lambda t: ' '.join(re.sub(r'([A-G]#?\d)',lambda m:'%s'%_ten(so(m[1])+len_),x) for x in t.split()); y=fx('cym','cresc_2s',.24); i=int(np.argmax(np.convolve(np.abs(y).mean(1),np.ones(2000)/2000,'same'))); b.dat(q-i/SR,y,1,-.15,.7)
    b.choi('vlnt',up('A4+D5+E5:1.55'),.05,1,.5,.8,att=1.0,rel=.3,hinh=[.05,.4,1]); b.choi('vct',up('A2+E3:1.55'),.05,1,.5,.8,att=1.0,rel=.3,hinh=[.05,.4,1]); rai(b,'harp',.5,up('D3 E3 A3 D4 E4 A4 D5 E5 F#5 A5 D6 E6 A6'),.082,.36,.85,-.5,.5,.75)
    b.dat(q,fx('bd','v3',.5),1,0,.8); b.dat(q,fx('gong','gong_p',.3,.85,0,6,0,4),1,.05,.7); b.dat(q+.05,fx('mark','slowAsc1',.16,.9),1,.3,.95)
    z=dict(rel=4.2,hinh=[.75,1,.4],lien=1.0)
    for d,n,v,g,a in (('cb','D1+D2',.5,.7,.15),('vcf','D2+A2+F#3',.55,.8,.18),('vla','A3+D4+E4',.5,.7,.25),('vlnt','F#4+A4+D5',.5,.8,.3),('vln','A5+D6+F#6',.44,.7,.4),('horn','D3+A3+F#4',.46,.65,.1),('organ','D4+F#4+A4',.22,.5,.4)): b.choi(d,up(n)+':3.4',q,1,v,g,att=a,**z)
    b.choi('chime',up('A5:.6 D6:.6 F#6:.6 A5:2'),q+.3,1,.3,.55,vang=1.0); b.choi('horn',up('A3:.8 D4:.8 F#4:2.2'),q+.2,1,.5,.6,att=.12,rel=1.2,lien=1.05,vang=.9,pan=-.1)
    xuat(ten,chot(vien(b.ra(1.25),0,4),-16.5,dich=(-9,-4.5,-4.5,-9,-14.5,-19)),144)
def cham9f(): cham9('cham9f',3)
if __name__=='__main__':
    for t in (sys.argv[1:] or ['mo16','vot16','hoi19','cham9','cham9f']): globals()[t]()
