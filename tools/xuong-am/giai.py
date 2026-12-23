# NHẠC CẢNH GIỌT MỰC (giai9): muc7 (giọt mực run giữa trang trắng, lặp) · ru7a/ru7b/ru7c (khúc ru ba bè, mở dần theo tay dỗ, lặp)
# · no7 (mực nở thành trời đêm, một lần, có chỗ trống đúng nhịp cho tám ngôi sao) · dem7 (đêm sâu, lặp).   chạy: ~/lpn-xuong/venv/bin/python giai.py [tên…]
# Vẫn một câu "mi mi mi": lúc đầu kèn clarinet thổi hụt hơi, hai bé dỗ thì nó thành bài ru ba phách, lên tới trời thì cả dàn nhạc cùng ngân.
import sys
from dan import *
def rai(b,d,t,notes,dt,v=.45,g=.8,p0=-.4,p1=.4,vang=.6,rel=None,dai=None,toi=None):
    L=notes.split() if isinstance(notes,str) else notes; n=max(1,len(L)-1)
    for i,x in enumerate(L):
        o={}
        if rel: o['rel']=rel
        if toi: o['toi']=toi
        b.dat(t+i*dt,tieng(d,x,dai,v*(.86+.28*i/n),**o),g,p0+(p1-p0)*i/n,vang)
# ---------- giọt mực run: 12 nhịp ba phách, lặp 25,92 giây ----------
def muc7():
    P=.72; b=Ban(36*P,'troi',vong=1)
    b.choi('ly','E5:12 F5:6 E5:12 D5:6',0,P,.3,.5,vang=.9,att=1.5,rel=2.4)
    b.choi('vlnt','E5+B5:6 E5+A5:6 F5+A5:6 E5+B5:6 E5+A5:6 D5+G#5:6',0,P,.2,.45,att=1.6,rel=2.2,lien=1.12,hinh=[.35,1,.45],vang=.8)
    b.choi('vct','A2+E3:12 F2+C3:6 A2+E3:6 F2+C3:6 E2+B2:6',0,P,.24,.5,att=1.6,rel=2.2,lien=1.1,hinh=[.4,1,.5],vang=.6)
    # kèn hụt hơi: hai nốt, rồi một nốt, mãi mới đủ ba
    o=dict(att=.06,rel=.6,vang=.85,pan=.12,toi=4200); b.choi('cla','.:4 E5:1 E5:1.6 .:5.4 | E5:2*.8 .:7 | .:1 E5:1*.8 E5:1*.8 D#5:3*.7 .:9',0,P,.36,.8,lien=.95,hinh=[.5,1,.7,.35],**o)
    # run: hai cú búng khẽ sát nhau
    for k in (2,5.5,10,14.5,17,21,25.5,29,33.5): b.dat(k*P,tieng('vlnp','E5' if k<20 else 'D5',None,.17),.5,.18,.7); b.dat(k*P+.11,tieng('vlnp','E5' if k<20 else 'D5',None,.13),.5,.22,.7)
    for t,n in ((0,'A2'),(12,'F2'),(18,'A2'),(30,'E2')): b.dat(t*P,tieng('harp',n,None,.3),.7,.15,.7)
    for t,n,p in ((3,'B5',-.4),(9,'E6',.4),(19.5,'A5',-.5),(27,'E6',.5),(32,'G#5',-.3)): b.dat(t*P,tieng('chime',n if so(n)<92 else 'E6',None,.16),.5,p,1.0)
    for t,g,p in ((6.2,.035,-.5),(17.5,.03,.5)): b.dat(t,fx('mark','slowDesc1',g),1,p,.95)
    xuat('muc7',chot(b.ra(1.2),-26,vong=1,dich=(-13,-6,-3.5,-8,-14,-20)),104,vong=1); print('   vòng',36*P)
# ---------- khúc ru: 16 nhịp ba phách, 30,72 giây, ba bè chồng khít ----------
RU='E5:1 E5:1 E5:1 | E5:3 | E5:1 E5:1 E5:1 | E5:3 | E5:1 G5:1 C5:1 | D5:3 | E5:3 | .:3 | F5:1 F5:1 F5:1 | F5:1 E5:2 | E5:1 D5:1 D5:1 | E5:1 D5:2 | E5:1 E5:1 E5:1 | G5:1 F5:1 D5:1 | D5:2 B4:1 | C5:3'
HO=['C','C','Am','Am','F','G','C','C','F','CE','Dm','G','C','F','G','C']; TR={'C':'C3','Am':'A2','F':'F2','G':'G2','CE':'E2','Dm':'D3'}
RAI={'C':'G3 C4 E4 G4 C5','Am':'E3 A3 C4 E4 A4','F':'F3 A3 C4 F4 A4','G':'G3 B3 D4 G4 B4','CE':'G3 C4 E4 G4 C5','Dm':'F3 A3 D4 F4 A4'}
def ru7():
    P=.64; up=lambda s,k: re.sub(r'([A-G]#?)(\d)',lambda m:m[1]+str(int(m[2])+k),s)
    a=Ban(48*P,'nho',vong=1) # hộp nhạc: phím kim loại nhỏ + đàn hạc
    a.choi('kali',RU,0,P,.42,.95,vang=.55,pan=.06,nguoi=.012); a.choi('glock',up(RU,1),0,P,.17,.42,vang=.8,pan=.1,nguoi=.008)
    for k,h in enumerate(HO):
        t=k*3*P; a.dat(t,tieng('harp',TR[h],None,.36),.75,.12,.5)
        for i,n in enumerate(RAI[h].split()): a.dat(t+(.5+i*.5)*P+.008*i,tieng('harp',n,1.6,.24+.03*(i%2),rel=.9),.7,-.35+.16*i,.5)
    xuat('ru7a',chot(a.ra(1.1),-23,vong=1,dich=(-13,-5.5,-4,-7,-13,-18)),112,vong=1)
    b=Ban(48*P,'sanh',vong=1) # dây trầm ấm, kèn gỗ đi bè
    PA={'C':'C3+G3+E4','Am':'A2+E3+C4','F':'F2+C3+A3','G':'G2+D3+B3','CE':'E2+C3+G3','Dm':'D3+A3+F4'}
    b.choi('vct',' '.join(PA[h]+':3' for h in HO),0,P,.34,.8,att=.55,rel=1.1,lien=1.12,hinh=[.6,1,.7],vang=.55); b.choi('vla',' '.join({'C':'E4+G4','Am':'E4+A4','F':'F4+A4','G':'D4+G4','CE':'E4+G4','Dm':'D4+F4'}[h]+':3' for h in HO),0,P,.3,.6,att=.6,rel=1.1,lien=1.12,hinh=[.55,1,.7],vang=.55)
    b.choi('cla','.:3 | G4:1 A4:1 B4:1 | C5:3 | B4:1 A4:2 | A4:3 | B4:1.5 A4:1.5 | G4:3 | G4:1 A4:1 B4:1 | C5:3 | C5:1 B4:2 | A4:3 | B4:2 A4:1 | G4:3 | A4:3 | F4:3 | E4:3',0,P,.36,.6,att=.09,rel=.5,lien=1.0,hinh=[.7,1,.75],vang=.6,pan=.24,toi=3600)
    for k,h in enumerate(HO): b.dat(k*3*P,tieng('cbp',so(TR[h])-12 if so(TR[h])>=45 else TR[h],None,.36),.7,.25,.35)
    xuat('ru7b',chot(b.ra(1.0),-22.5,vong=1,dich=(-10,-4.5,-4.5,-10,-17,-23)),112,vong=1)
    c=Ban(48*P,'sanh',vong=1) # vĩ cầm và sáo ngân trên cao, chuông lấp lánh
    c.choi('vlnt',up(RU,0).replace('.:3','G5:3'),0,P,.42,.9,att=.12,rel=.7,lien=1.06,hinh=[.7,1,.8],vang=.6,pan=-.25); c.choi('sao',up(RU,1),0,P,.3,.42,att=.08,rel=.5,lien=1.0,hinh=[.7,1,.7],vang=.7,pan=.05)
    for k in range(16): h=HO[k]; n=RAI[h].split()[3 if k%2 else 4]; c.dat((k*3+1.5)*P,tieng('chime',so(n)+12,None,.24),.5,.45*(-1)**k,.9); c.dat((k*3+2.25)*P,tieng('chime',so(RAI[h].split()[2])+12,None,.17),.5,-.45*(-1)**k,.9)
    for t in (9.3,24.6): c.dat(t,fx('mark','slowAsc1',.05),1,.3,.9)
    xuat('ru7c',chot(c.ra(1.05),-23.5,vong=1,dich=(-22,-10,-4,-5.5,-11,-16)),112,vong=1); print('   vòng',48*P)
# ---------- mực nở thành trời: thả tay 0 · nín thở 1,2 · bung 1,45 · tám ngôi sao từ 6,0 mỗi 0,68 giây ----------
def no7():
    b=Ban(19.5,'sanh'); q=1.45
    rai(b,'harp',.04,'G2 C3 D3 E3 G3 A3 C4 D4 E4 G4 A4 C5 D5 E5 G5 A5 C6 D6 E6',.056,.4,.85,-.5,.5,.55); b.dat(.0,fx('cym','cresc_2s',.3,1.5),1,-.15,.4); b.choi('vlnt','G4+C5+D5:1.05',.05,1,.5,.7,att=.7,rel=.12,hinh=[.1,.5,1]); b.choi('vct','G2+D3:1.05',.05,1,.5,.7,att=.7,rel=.12,hinh=[.1,.5,1])
    # bung ra: đô, la giáng, si giáng, rồi về đô đúng lúc ngôi sao đầu tiên sáng
    b.dat(q,fx('bd','v5',.8),1,0,.7); b.dat(q,fx('gong','gong_p',.34,.9,0,5,0,3),1,.05,.6); b.dat(q,fx('timp','Timpani2_Roll',.22,.9,0,1.8,.02,1.4),.7,.1,.6); b.dat(q+.02,fx('cym','hit_mp1',.16,.9),1,-.25,.7); b.dat(q+.1,fx('mark','asc1' if False else 'slowAsc1',.16,.9),1,.3,.9)
    for k,(u,d,cb,vc,va,v2,v1,ho) in enumerate(((0,1.72,'C1+C2','C2+G2+E3','G3+C4+E4','G4+C5+D5','E5+G5+D6','C3+G3+E4'),(1.7,1.52,'Ab1','Ab2+Eb3+C4','Ab3+C4+Eb4','G4+C5+Eb5','Eb5+Ab5+C6','Ab2+Eb3+C4'),(3.2,1.42,'Bb1','Bb2+F3+D4','Bb3+D4+F4','A4+D5+F5','F5+Bb5+D6','Bb2+F3+D4'))):
        z=dict(rel=1.0,lien=1.08); b.choi('cb',cb+':%g'%d,q+u,1,.56,.8,att=.1 if k==0 else .3,hinh=[1,.8,.9],**z); b.choi('vcf',vc+':%g'%d,q+u,1,.58,.85,att=.08 if k==0 else .3,hinh=[.9,1,.9],**z); b.choi('vla',va+':%g'%d,q+u,1,.52,.75,att=.12 if k==0 else .35,hinh=[.8,1,.95],**z)
        b.choi('vln',v2+':%g'%d,q+u,1,.5,.75,att=.14 if k==0 else .35,hinh=[.75,1,.95],**z); b.choi('vln',v1+':%g'%d,q+u,1,.5+.06*k,.8,att=.2 if k==0 else .35,hinh=[.7,1,1],pan=-.5,**z); b.choi('horn',ho+':%g'%d,q+u,1,.5+.05*k,.75,att=.08,hinh=[.8,1,.9],vang=.7,**z); b.choi('organ',ho.replace('3','4').replace('2','3')+':%g'%d,q+u,1,.2,.5,att=.3,rel=1.2,lien=1.1,toi=2600)
    rai(b,'harp',q+.05,'C2 G2 C3 E3 G3 C4 D4 E4 G4 C5 D5 E5 G5',.085,.5,.85,-.5,.4,.6); rai(b,'harp',q+1.7,'Ab2 Eb3 Ab3 C4 Eb4 G4 Ab4 C5 Eb5 G5 Ab5',.1,.44,.8,.45,-.4,.6); rai(b,'harp',q+3.2,'Bb2 F3 Bb3 D4 F4 A4 Bb4 D5 F5 A5 Bb5 D6',.09,.46,.8,-.45,.45,.6)
    b.choi('horn','G4:.5 C5:.5 E5:.7 | Eb5:.75 C5:.75 | D5:.7 F5:.7',q,1,.6,.8,att=.05,rel=.4,lien=1.03,vang=.7,pan=-.1); b.dat(q+3.0,fx('cym','cresc_2s',.26,1.25),1,.2,.6)
    # tám ngôi sao: đô | la thứ | pha | đô; chừa chỗ cho tiếng chuông của trò chơi
    s=6.0; N=.68
    for k,(cb,vc,va,vl,hp) in enumerate((('C2','C3+G3','E4+G4','C5+E5+G5','C3 G3 C4 E4 G4 C5'),('A1','A2+E3','C4+G4','C5+E5+A5','A2 E3 A3 C4 E4 G4'),('F1','F2+C3','A3+E4','C5+F5+A5','F2 C3 F3 A3 C4 E4'),('E2','G2+E3','C4+G4','C5+E5+G5','E3 G3 C4 E4 G4 C5'))):
        t=s+k*2*N; z=dict(rel=.9,lien=1.1,hinh=[.8,1,.85]); b.choi('cb',cb+':1.36',t,1,.36,.6,att=.12,**z); b.choi('vct',vc+':1.36',t,1,.4+.03*k,.75,att=.2,**z); b.choi('vla',va+':1.36',t,1,.36+.03*k,.6,att=.25,**z); b.choi('vlnt',vl+':1.36',t,1,.36+.05*k,.75,att=.25,**z); rai(b,'harp',t,hp,.17,.32+.03*k,.75,-.4,.4,.65)
    b.dat(s,fx('bd','v5',.34),1,0,.6); f=s+8*N # cuốn sách hiện ra
    b.dat(f-.02,fx('tri','Triangle1_Hit_v1',.14),1,.35,.8); b.dat(f,fx('mark','slowAsc1',.2,1.05),1,-.3,.85); b.dat(f,fx('cym','hit_mp1',.1),1,-.2,.8); b.dat(f,fx('bd','v5',.4),1,0,.6); rai(b,'harp',f,'C2 G2 C3 G3 C4 E4 G4 C5 E5 G5 C6 E6 G6',.075,.46,.85,-.5,.5,.65)
    for d,n,v,g in (('cb','C1+C2',.44,.7),('vct','C3+G3+E4',.46,.8),('vla','G3+C4+E4',.42,.65),('vln','E5+G5+C6',.5,.85),('horn','C3+G3+E4',.42,.6),('organ','C4+E4+G4',.18,.45)): b.choi(d,n+':2.8',f,1,v,g,att=.16,rel=3.0,hinh=[1,.8,.45])
    b.choi('chime','E5:.6 E5:.6 E5:1.8',f+1.1,1,.24,.5,vang=.95); xuat('no7',chot(vien(b.ra(1.15),0,3.2),-17,dich=(-9,-4.5,-4.5,-9,-15,-20)),144)
# ---------- đêm sâu: 8 nhịp bốn phách, lặp 26,88 giây ----------
def dem7():
    P=.84; b=Ban(32*P,'troi',vong=1); H=[('C2','C3+G3+E4','G4+C5+E5','C3 G3 C4 E4 G4 C5 E5 G5'),('B1','B2+G3+E4','G4+B4+E5','B2 G3 B3 E4 G4 B4 E5 G5'),('A1','A2+E3+C4','G4+C5+E5','A2 E3 A3 C4 E4 G4 C5 E5'),('F1','F2+C3+A3','E4+A4+C5','F2 C3 F3 A3 C4 E4 A4 C5'),('E2','E2+C3+G3','G4+C5+E5','E2 C3 G3 C4 E4 G4 C5 E5'),('F1','F2+C3+A3','F4+A4+D5','F2 C3 F3 A3 D4 F4 A4 D5'),('G1','G2+D3+A3','G4+C5+D5','G2 D3 G3 C4 D4 G4 C5 D5'),('C2','C3+G3+E4','G4+C5+E5','C3 G3 C4 E4 G4 C5 E5 G5')]
    for k,(cb,vc,vl,hp) in enumerate(H):
        t=k*4*P; z=dict(rel=1.8,lien=1.12,hinh=[.6,1,.7]); b.choi('cb',cb+':4',t,P,.32,.55,att=.8,**z); b.choi('vct',vc+':4',t,P,.32,.75,att=.9,**z); b.choi('vlnt',vl+':4',t,P,.27,.65,att=1.0,vang=.7,**z); rai(b,'harp',t,hp,P*.5,.24,.7,-.4,.4,.7)
        b.dat(t+2.5*P,tieng('chime',['E6','G5','E6','C6','G5','A5','D6','E6'][k],None,.17),.5,.5*(-1)**k,.95)
    b.choi('oboe','.:4 | .:4 | E5:1 E5:1 E5:2 | E5:1 E5:1 E5:2 | E5:1 G5:1 C5:1.5 D5:.5 | F5:1.5 E5:.5 D5:2 | D5:4 | E5:4',0,P,.3,.62,att=.1,rel=.7,lien=1.0,hinh=[.6,1,.75,.5],vang=.75,pan=-.12); b.choi('glock','E6:1 E6:1 E6:2 | .:4 | .:4 | .:4 | .:4 | .:4 | .:4 | .:2 G6:1 E6:1',0,P,.17,.45,vang=.95)
    xuat('dem7',chot(b.ra(1.15),-23,vong=1,dich=(-10,-5,-4,-8.5,-15,-20)),120,vong=1); print('   vòng',32*P)
if __name__=='__main__':
    for t in (sys.argv[1:] or ['muc7','ru7','no7','dem7']): globals()[t]()
