# NHẠC TRANG THỨ CHÍN. Cả đêm chỉ có một giai điệu: "Jingle Bells" (Pierpont 1857, hết bản quyền) đội nhiều bộ mặt —
# bí ẩn thì nó đi rón rén ở giọng thứ, phố thì nó thành điệu van, Kẻ Khép Trang thì nó bị bẻ gãy, tới tiệc mới nghe trọn bài.
from dan import *
import sys
# ---------- tới một nơi mới ----------
def kham():
    P=60/84; b=Ban(18.5,'sanh'); t=2.0
    b.dat(.1,fx('timp','Timpani2_Roll',.5,1,0,2.3,1.6,.3),.5,.1,.5); b.dat(0.05,fx('cym','cresc_2s',.36),1,-.25,.5); b.dat(.15,fx('mark','slowAsc1',.22,1.15),1,.35,.7)
    G=['C2','G2','C3','D3','E3','F#3','G3','A3','B3','C4','D4','E4','F#4','G4','A4','B4','C5','D5','E5','F#5','G5','A5','B5','C6','D6','E6']
    for i,n in enumerate(G): b.dat(t-1.35+i*.052,tieng('harp',n,max(.4,1.5-i*.05),.4+.011*i,rel=.5),.85,-.35+.028*i,.55)
    b.choi('vct','C3+G3:2.6',t-1.9,P,.5,.6,att=1.0,rel=.4,hinh=[.1,.4,1]); b.choi('vlnt','G4+D5:2.6',t-1.9,P,.45,.5,att=1.2,rel=.4,hinh=[.05,.35,1])
    m='E4:1 E4:1 E4:2 | E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.5 D4:.5 | E4:4 | E4:3.6*.85'
    b.choi('horn',m,t,P,.72,.8,lien=1.0,vv=[.85,.9,1.05,1.1,.8]); b.choi('vc',m.replace('E4:3.6*.85','G3+E4:4.4'),t,P,.6,.55,lien=1.02)
    b.choi('vln','G5:4 | G#5:2 B5:2 | C6:2 A5:1 F#5:1 | A5:2 B5:2 | C6+E6:4.6',t,P,.66,.9,lien=1.08,att=.16,rel=1.0,vv=[.8,1,1.1,1.15,1],hinh=[.75,1,.95,.85]); b.choi('vlnf','E5+G4:4 | E5+B4:4 | E5+A4:2 F#5+C5:2 | E5+C5:2 F5+D5:2 | G5+E5:4.6',t,P,.5,.5,lien=1.06,att=.2,rel=1.0)
    b.choi('vla','C4+E4:4 | B3+E4:4 | A3+E4:2 A3+D4:2 | A3+E4:2 B3+D4:2 | G3+C4:4.6',t,P,.6,.8,att=.18,rel=1.1); b.choi('vcf','C3+G3:4 | G#2+E3:4 | A2+E3:2 F#2+D3:2 | F2+C3:2 G2+D3:2 | C2+G2:4.6',t,P,.6,.75,att=.14,rel=1.2); b.choi('cb','C2:4 | G#1:4 | A1:2 F#1:2 | F1:2 G1:2 | C2:4.4',t,P,.6,.5,att=.12,rel=1.2)
    A=['C4 G4 C5 E5 G5 E5 C5 G4','B3 E4 G#4 B4 E5 B4 G#4 E4','A3 E4 A4 C5 F#4 A4 C5 D5','F4 A4 C5 E5 G4 B4 D5 G5','C4 G4 C5 E5 G5 C6 E6 G6']
    for k,r in enumerate(A):
        for i,n in enumerate(r.split()): b.dat(t+(k*4+i*.5)*P,tieng('harp',n,1.4,.5,rel=.5),.7,-.3,.5)
    for k,r in enumerate(['E6:1 G6:1 E6:1 C7:1','E6:1 G#6:1 B6:2','C7:1 E6:1 F#6:1 A6:1','A6:1 E6:1 B6:1 D7:1','C7:.5 E6:.5 G6:.5 C7:.5 E7:2']): b.choi('glock',r,t+k*4*P,P,.42,.6,vang=.65)
    for k in (0,2,4): b.dat(t+k*4*P,fx('tri','Triangle1_Hit_v1',.13),1,.45,.6)
    b.dat(t,fx('bd','v3',.35),1,.05,.5); b.dat(t+16*P-3.0,fx('cym','cresc_4s',.34,1.25),1,-.2,.5); b.dat(t+16*P,fx('mark','desc1',.18),1,.3,.7); b.dat(t+16*P,tieng('tub','C5',None,.5),.8,.15,.6); b.dat(t+14*P,fx('timp','Timpani2_Roll',.4,1,0,1.6,1.2,.1),.5,.1,.5)
    xuat('kham',chot(vien(b.ra(1.1),0,2.2),-17),144)
# ---------- nền bí ẩn (lặp): bè trầm bò xuống từng nửa cung, "mi mi mi" rón rén trên chuông nhỏ ----------
def bian():
    P=60/92; b=Ban(48*P,'hang',vong=1); t=0
    m='E5:2 E5:1 | E5:3 | E5:2 E5:1 | E5:3 | E5:2 G5:1 | C5:2 D5:1 | E5:3 | .:3 | F5:2 F5:1 | F5:2 F5:1 | F5:1 E5:2 | E5:2 E5:1 | E5:1 D5:2 | D5:2 E5:1 | D5:3 | G5:3'
    b.choi('glock',m.replace('5:','6:'),t,P,.33,.62,vang=.8,nguoi=.012); b.choi('vib',m,t,P,.4,.62,vang=.7,nguoi=.012); b.choi('chime',m.replace('5:','5:'),t,P,.26,.4,vang=.9,nguoi=.02)
    ba=['A2','G#2','G2','F#2','F2','D2','E2','E2','D2','B2','C3','C3','Bb2','Bb2','E2','E2']; tren=['C4 E4','C4 E4','C4 E4','A3 C4','A3 C4','F3 A3','A3 B3','G#3 B3','F3 A3','D3 A3','A3 E4','G3 E4','D4 F4','D4 F4','G#3 D4','G#3 D4']
    for k,(x,y) in enumerate(zip(ba,tren)):
        b.dat((k*3)*P,tieng('cbp',x,None,.5),.7,.25,.45); a,c=y.split(); b.dat((k*3+1)*P,tieng('harp',a,1.6,.36,rel=.6),.75,-.3,.6); b.dat((k*3+1.5)*P,tieng('harp',c,1.6,.34,rel=.6),.75,-.25,.6); b.dat((k*3+2)*P,tieng('harp',so(a)+12,1.6,.32,rel=.6),.7,-.2,.6)
    b.choi('vct','A2+E3:3 G#2+E3:3 G2+E3:3 F#2+C3:3 F2+C3:3 D2+A2:3 E2+B2:6 D2+A2:3 B2+F3:3 C3+E3:6 Bb2+F3:6 E2+B2:6',t,P,.32,.55,att=.4,rel=.8,lien=1.1,vv=[.7,1,.8,1.1,.7]); b.choi('vlnt','E5:6 E5+C6:6 E5:3 F5:3 E5+B5:6 F5+A5:6 E5+C6:6 D5+E5:6 D5+G#5:6',t,P,.27,.5,att=.8,rel=1.2,lien=1.1,hinh=[.5,1,.5])
    for k,n in ((0,'E5'),(12,'C5'),(24,'F5'),(36,'D5')): b.dat(k*P,tieng('ly',n,5.5,.5),.5,.1*(-1)**(k//12),.8); b.dat((k+6)*P,tieng('vibb',so(n)-12,3.4,.5),.42,-.2,.8)
    b.dat(22*P,fx('btree','Stroke_4',.07),1,.4,.9); b.dat(46*P,fx('mark','slowDesc1',.05),1,-.4,.9); xuat('bian',chot(b.ra(1.1),-23,vong=1),112,vong=1); print('   vòng',48*P)
# ---------- Kẻ Khép Trang: ba nốt ấy bị ghì xuống đáy, bẻ lệch nửa cung ----------
def khep():
    P=.46; b=Ban(9.5,'hang'); t=1.7; b.dat(0,fx('cym','cresc_1.5s',.3,.9),1,-.3,.6); b.dat(.0,fx('gong','scrape',.3,1.2,0,3.4,.8,1.2),1,.3,.7); b.choi('vct','E3+F3:3.6',.05,P,.55,.7,att=1.3,rel=.2,hinh=[.05,.3,1])
    for i,(u,d,n) in enumerate(((0,.7,0),(1,.7,0),(2,4.2,-1))):
        for d_,no,g in (('tuba','E2',.75),('vcf','E2',.85),('fag','E2',.7),('horn','E3',.5),('cb','E1',.6),('vcf','B2',.4)): b.dat(t+u*P,tieng(d_,so(no)+n*(1 if no!='B2' else -1),d*P,.72+.06*i,att=.025,rel=.9 if i>1 else .12,hinh=[1,.7,.55] if i<2 else [1,.75,.8,.35]),g,NC[d_][3],.5)
        b.dat(t+u*P,fx('bd','v3',.5),1,0,.6)
    b.dat(t+2*P,fx('gong','gong_p',.4,1.12,0,6,0,3),1,.1,.6); b.choi('vlnt','Bb4+B4+E5:6',t+2*P,P,.42,.55,att=.5,rel=1.6,hinh=[.4,1,.5,.1]); b.choi('vibb','Bb3:5 ',t+2.2*P,P,.6,.5); b.choi('cla','D#3:5',t+2*P,P,.5,.6,att=.2,rel=1.2,hinh=[.6,1,.6]); b.dat(t+2.1*P,fx('cym','bow_13',.14),1,-.4,.8)
    xuat('khep',chot(vien(b.ra(1.1),0,2),-18,dich=(-6,-4,-6,-11,-18,-24)),128)
def khepnen():
    b=Ban(32,'hang',vong=1); P=1.0
    for k in range(32): b.dat(k,fx('wood',['click_pp_rr1','click_pp_rr3'][k%2],.05 if k%2 else .075,.8 if k%2 else .72),1,.25*(-1)**k,.7)
    b.choi('cb','E2:8 F2:8 E2:8 D#2:8',0,P,.42,.62,att=1.5,rel=2,lien=1.12,hinh=[.6,1,.6]); b.choi('vct','B2+E3:8 C3+F3:8 Bb2+E3:8 A2+D#3:8',0,P,.34,.6,att=2,rel=2,lien=1.12,hinh=[.3,1,.3]); b.choi('cla','.:2 E3:1 E3:1 E3:3 .:9 .:2 E3:1 E3:1 D#3:4 .:8',0,P,.42,.5,att=.12,rel=.7,vang=.7); b.choi('fag','.:10 F2:1 F2:1 E2:3 .:9 .:2 B2:1 A2:1 B2:3 .:1',0,P,.42,.5,att=.1,rel=.7,vang=.7)
    b.choi('vlnt','.:4 E5+F5:5 .:7 .:4 D#5+E5:5 .:7',0,P,.3,.42,att=1.6,rel=2,hinh=[.2,1,.2]); b.dat(5,tieng('ly','E5',6,.45),.4,-.3,.9); b.dat(21,tieng('ly','D#5',6,.45),.4,.3,.9); b.dat(14,fx('cym','bow_20',.06),1,.4,.9); b.dat(30,fx('cym','bow_7',.05),1,-.4,.9)
    xuat('khepnen',chot(b.ra(1.1),-24,vong=1,dich=(-6,-4,-6,-11,-18,-23)),96,vong=1); print('   vòng 32')
# ---------- phép loé ----------
def phep():
    b=Ban(4.6,'sanh'); b.dat(.02,fx('mark','fastAsc1',.7,1.1),1,.2,.6); 
    for i,n in enumerate(['E4','G4','B4','D5','E5','G5','B5','D6','E6','G6','B6']): b.dat(.03+i*.045,tieng('harp',n,1.2,.42,rel=.8),.5,-.4+.07*i,.6)
    for i,n in enumerate(['E6','B6','G6','D7','E7']): b.dat(.34+i*.085,tieng('glock',n,None,.4),.55,.3-.12*i,.7)
    b.choi('vln','B4+E5+G5:3',.1,.6,.4,.32,att=.35,rel=1.6,hinh=[.3,1,.6,.2]); b.dat(.4,tieng('vibb','B4',2.2,.5),.22,-.1,.8); b.dat(.45,tieng('chime','E6',None,.45),.5,.1,.7); xuat('phep',chot(vien(b.ra(1.1),0,1.2),-20,dich=(-40,-22,-4.5,-5.5,-7.5,-9)),112)
# ---------- ngã xuống giếng sách: hạc và chuông nhỏ rơi từng bậc, dây tuột xuống nửa cung một ----------
def roi4():
    b=Ban(6.4,'hang'); P=.42; X=[88,86,84,83,81,80,77,76,74,72,71,69,68,65,64,62,60,59,57,56,53,52,50,48,47,45]
    for i,n in enumerate(X): t=.12+i*.118+.0016*i*i; b.dat(t,tieng('harp',n,1.5,.5-.006*i,rel=.7),.8,-.45+.036*i,.6); b.dat(t+.06,tieng('chime' if n>62 else 'kali',max(n,60),None,.34),.42,.4-.03*i,.7) if i%2==0 else 0
    for u,n in ((.3,'E6'),(1.35,'E6'),(2.4,'E5'),(3.35,'E5')): b.dat(u,tieng('glock',so(n) if so(n)>78 else so(n)+12,None,.36),.5,.25,.8)
    b.choi('vlnt','C5+E5:2 B4+D#5:2 Bb4+D5:2 A4+C#5:2 G#4+C5:2',.05,P,.42,.62,att=.35,rel=.5,lien=1.15,hinh=[.6,1,.7]); b.choi('vct','A3:2 G#3:2 G3:2 F#3:2 F3:2',.05,P,.45,.62,att=.35,rel=.5,lien=1.15,hinh=[.6,1,.8]); b.choi('cb','A1:5 E1:4.6',.1,P,.42,.5,att=.6,rel=.5)
    b.dat(1.2,fx('cym','cresc_2s',.17,.8),1,-.2,.6); b.dat(3.5,fx('mark','desc1',.1,.9),1,.35,.8); xuat('roi4',chot(vien(b.ra(1.1),0,1.0),-19.5),112)
# ---------- tới kho lọ: sáu ngọn nến là sáu nốt, rồi cả gian kho hiện ra ----------
def kham4():
    b=Ban(15.2,'hang'); P=.66; b.dat(0,fx('gong','gong_p',.16,.9,0,5,.3,3),1,.1,.6)
    for i,n in enumerate(['A4','C5','E5','G5','B5','E6']):
        t=.05+i*.5; b.dat(t,tieng('harp',n,None,.55),.9,[-.45,.45,-.6,.6,-.7,.7][i],.55); b.dat(t+.01,tieng('chime',so(n)+(12 if i<3 else 0),None,.5),.7,[-.4,.4,-.5,.5,-.6,.6][i],.7); b.dat(t,tieng('vib',so(n)-12 if i>3 else n,None,.4),.5,0,.6)
        if i%2==0: b.dat(t,tieng('ly',n if so(n)<82 else 'E5',3.2,.42),.4,0,.8)
    b.choi('vct','A2+E3:4.6',.4,P,.5,.7,att=2.2,rel=.6,hinh=[.05,.4,1]); b.choi('vlnt','E5+B5:4.6',.4,P,.42,.6,att=2.4,rel=.5,hinh=[.04,.35,1]); b.dat(1.55,fx('cym','cresc_2s',.26),1,-.2,.5)
    t=3.55; b.dat(t,fx('timp','Timpani2_Roll',.35,.94,0,1.8,.05,1.4),.6,.1,.5); b.dat(t,fx('btree','Stroke_4',.16),1,.4,.8); b.dat(t,fx('bd','v3',.3),1,0,.5)
    for i,n in enumerate(['A1','E2','A2','B2','C3','E3','G3','A3','B3','C4','E4','G4','B4','C5','E5','G5','B5','E6']): b.dat(t-.62+i*.036,tieng('harp',n,None if i>6 else 2.0,.42+.014*i,rel=.6),.8,-.4+.04*i,.55)
    m='E4:1 E4:1 E4:2 | E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.5 D4:.5 | E4:4.6*.9'
    b.choi('horn',m,t,P,.6,.72,lien=1.02,vv=[.8,.9,1.1,1,.7]); b.choi('vc',m,t,P,.5,.5,lien=1.04)
    b.choi('vln','C5+E5:4 | C5+A5:4 | B4+G5:2 D5+F#5:2 | B4+E5:4.8',t,P,.56,.85,lien=1.1,att=.24,rel=1.6,hinh=[.6,1,.95,.75],vv=[.85,1,1.05,.8]); b.choi('vla','A3+G4:4 | A3+F4:4 | G3+E4:2 A3+D4:2 | G3+C4:4.8',t,P,.52,.8,lien=1.08,att=.24,rel=1.6,hinh=[.6,1,.9,.7]); b.choi('vcf','A2+E3:4 | F2+C3:4 | C3+G3:2 D3+A3:2 | A2+E3:4.8',t,P,.52,.75,lien=1.06,att=.2,rel=1.8,hinh=[.7,1,.9,.6]); b.choi('cb','A1:4 | F1:4 | C2:2 D2:2 | A1:4.8',t,P,.55,.5,att=.15,rel=1.6)
    for k,r in enumerate(['A5 C6 E6 B6 G6 E6 C6 B5','A5 C6 F6 A6 E6 C6 A5 F5','G5 C6 E6 G6 A5 D6 F#6 A6','B5 C6 E6 G6 B6 E7 B6 G6']):
        for i,n in enumerate(r.split()): b.dat(t+(k*4+i*.5)*P,tieng('chime',n,None,.32+.03*(i%4==0)),.36,.3-.08*i,.75)
    b.choi('glock','E6:1 E6:1 E6:2 | E6:1 E6:1 E6:2 | E6:1 G6:1 C6:1.5 D6:.5 | E6:4',t,P,.34,.42,vang=.8); b.dat(t+12*P,fx('mark','slowAsc1',.1),1,-.35,.8); xuat('kham4',chot(vien(b.ra(1.1),0,3.0),-18.5),128)
# ---------- cửa đồng mở, ánh trăng tràn vào ----------
def trang4():
    b=Ban(14.5,'hang'); P=.72; t=.1
    b.choi('vln','E5+B5:4 | E5+C6:4 | D5+B5:4 | E5+G5+C6:5',t,P,.5,.85,att=1.1,rel=2,lien=1.12,hinh=[.3,.8,1,.8],vv=[.6,.9,1.1,.9]); b.choi('vla','G4+C5:4 | A4+C5:4 | G4+F#4:4 | G4+C5:5',t,P,.45,.7,att=1.1,rel=2,lien=1.12,hinh=[.3,.8,1,.7],vv=[.6,.9,1.1,.9]); b.choi('vcf','C3+G3:4 | F2+C3+A3:4 | D3+A3:4 | C3+G3+E4:5',t,P,.48,.75,att=.9,rel=2,lien=1.1,hinh=[.4,1,.8],vv=[.6,.9,1.05,.9]); b.choi('cb','C2:4 | F1:4 | D2:4 | C2:5',t,P,.45,.5,att=.6,rel=1.8,vv=[.6,1,1,.9])
    for k,r in enumerate(['C3 G3 D4 E4 G4 B4 E5 G5','F2 C3 A3 C4 E4 A4 C5 E5','D3 A3 D4 F#4 A4 B4 D5 F#5','C3 G3 C4 E4 G4 D5 E5 G5']):
        for i,n in enumerate(r.split()): b.dat(t+(k*4+i*.5)*P,tieng('harp',n,2.2,.42+.02*k,rel=.9),.8,-.35+.04*i,.6)
    b.choi('sao','.:2 E5:1 E5:1 | E5:3 G5:1 | F#5:2 D5:2 | E5:4.5',t,P,.5,.6,att=.12,rel=.9,hinh=[.6,1,.9,.6],vang=.7); b.choi('glock','E6:1 E6:1 E6:2 | E6:1 E6:1 E6:2 | E6:1 G6:1 C6:1.5 D6:.5 | E6:4',t,P,.34,.5,vang=.8); b.choi('ly','E5:8 D5:4 E5:5',t,P,.4,.4,vang=.8)
    b.dat(t+.1,fx('btree','Stroke_4',.1,.9),1,.3,.8); b.dat(t+8*P-1.9,fx('cym','cresc_2s',.17),1,-.2,.5); b.dat(t+12*P,fx('mark','slowAsc1',.1),1,.3,.8); xuat('trang4',chot(vien(b.ra(1.1),0,3.0),-19.5),128)
if __name__=='__main__':
    for f in (sys.argv[1:] or ['kham','bian','khep','khepnen','phep']): globals()[f]()
