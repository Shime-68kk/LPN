# NHẠC CẢNH KHE SÁCH (trang9): khe5 (ghép tranh, lặp) · rua5 (trăng rửa mực) · lang5 (điệu nhảy trong tranh, lặp) · bong5 (cái bóng ngoài rìa tuyết)
# · binh5 (trời sáng, cái bóng lùi vào khe) · trao5 (mực trào, chạy theo đường trăng).   chạy: ~/lpn-xuong/venv/bin/python nhac5.py [tên…]
# Một ý xuyên suốt: "mi mi mi" (ba nốt đầu của Jingle Bells). Trong tranh nó là điệu nhảy của làng; cái bóng nhỏ thổi lại một mình bằng kèn clarinet;
# tới lúc mắt nó xanh lên thì nốt thứ ba tụt nửa cung — chính là ba nốt của Kẻ Khép Trang ở chương trước.
import sys
from dan import *
def rai(b,d,t,notes,dt,v=.45,g=.8,p0=-.4,p1=.4,vang=.6,rel=None,dai=None,toi=None): # rải một chuỗi nốt, chạy từ trái sang phải
    L=notes.split() if isinstance(notes,str) else notes; n=max(1,len(L)-1)
    for i,x in enumerate(L):
        o={}; 
        if rel: o['rel']=rel
        if toi: o['toi']=toi
        b.dat(t+i*dt,tieng(d,x,dai,v*(.86+.28*i/n),**o),g,p0+(p1-p0)*i/n,vang)
# ---------- khe sách: ánh trăng nhỏ giọt, 16 nhịp ba phách, lặp ----------
def khe5():
    P=.75; b=Ban(48*P,'hang',vong=1)
    ba=['E2','E2','C3','C3','A2','A2','F#2','B2','E2','D2','G2','C3','A2','F#2','B2','B2']
    hoa=['B3 E4 G4 B4 F#5','G3 D4 F#4 B4 E5','G3 E4 G4 B4 F#5','E3 C4 G4 B4 D5','E3 C4 E4 G4 B4','G3 C4 E4 A4 B4','A3 C4 E4 A4 C5','A3 D#4 F#4 A4 E5','B3 E4 G4 B4 E5','A3 D4 F#4 A4 D5','B3 D4 G4 B4 D5','G3 E4 G4 B4 E5','F#3 C4 E4 A4 C5','A3 C4 E4 A4 C5','B3 E4 F#4 A4 B4','A3 D#4 F#4 B4 D#5']
    for k in range(16):
        t=k*3*P; b.dat(t,tieng('harp',ba[k],None,.42),.8,.2,.55); L=hoa[k].split()
        for i,n in enumerate(L): b.dat(t+(.5+i*.5)*P+.012*i,tieng('harp',n,2.0,.27+.03*(i==4),rel=1.1),.78,-.45+.2*i,.62)
        if k%2==1: b.dat(t+1.5*P,tieng('chime',L[-1],None,.3),.6,.42*(-1)**(k//2),.95)
    # ba nốt mi ở rất xa, có vọng
    m='E6:2 E6:1 | E6:3 | .:3 | .:3 | E6:2 E6:1 | E6:3 | .:3 | D#6:3 | E6:2 G6:1 | F#6:2 D6:1 | B5:3 | .:3 | E6:2 E6:1 | C6:3 | B5:3 | .:3'
    b.choi('glock',m,0,P,.27,.6,vang=.95,nguoi=.012); b.choi('vib',m.replace('5:','4:').replace('6:','5:'),0,P,.3,.55,vang=.85,nguoi=.012)
    for t,n,p in ((3.0,'E6',.5),(12,'E6',-.5),(21,'F#6',.5),(30,'C6',-.5)): b.dat(t*1.0+.42,tieng('glock',so(n) if so(n)>=84 else 84,None,.13),.5,p,1.0)
    b.choi('ly','E5:12 E5:6 D#5:6 E5:6 D5:6 E5:6 F#5:6',0,P,.36,.5,vang=.9,att=1.4,rel=2.4)
    b.choi('vlnt','E5+B5:12 E5+C6:6 D#5+A5:6 E5+B5:6 D5+B5:6 E5+C6:6 F#5+B5:6',0,P,.2,.42,att=1.8,rel=2.4,lien=1.12,hinh=[.4,1,.5],vang=.75)
    b.choi('vct','E3+B3:6 C3+G3:6 A2+E3:6 F#2+C3:3 B2+F#3:3 E3+B3:3 D3+A3:3 G2+D3:3 C3+G3:3 A2+E3:3 F#2+C3:3 B2+F#3:6',0,P,.27,.55,att=1.3,rel=1.9,lien=1.12,hinh=[.45,1,.5],vang=.6)
    b.choi('sao','.:9 .:3 .:3 .:3 .:1 B4:1 C5:1 B4:3 .:3 .:3 .:1 B4:1 D5:1 E5:3 .:3 .:3 .:3 .:3',0,P,.34,.42,att=.2,rel=1.1,hinh=[.4,1,.6,.4],vang=.95)
    for t,g,p in ((8.7,.05,-.5),(26.6,.045,.55)): b.dat(t,fx('mark','slowDesc1' if p<0 else 'slowAsc1',g),1,p,.95)
    xuat('khe5',chot(b.ra(1.15),-24,vong=1,dich=(-11,-5,-3.5,-8,-14,-19)),112,vong=1); print('   vòng',48*P)
# ---------- trăng rửa mực: dâng 3,8 giây, bung khi lao qua vòng (5,4 giây) ----------
def rua5():
    b=Ban(10.5,'hang'); t=.05
    b.choi('cb','E2:3.6 E1:2.6',t,1,.5,.8,att=1.6,rel=1.4,lien=1.05,hinh=[.2,.8,1]); b.choi('vct','E3+B3:1.9 C3+G3:1.8 A2+E3:1.7',t,1,.5,.75,att=.7,rel=.9,lien=1.1,hinh=[.4,1],vv=[.5,.8,1.1])
    b.choi('vlnt','B4+E5:1.9 C5+E5+G5:1.8 E5+A5+C6:1.7',t,1,.5,.75,att=.7,rel=.9,lien=1.1,hinh=[.4,1],vv=[.45,.8,1.15]); b.choi('vln','E5+G5:1.9 E5+B5:1.8 E5+C6:1.6',t,1,.46,.7,att=.9,rel=.8,lien=1.1,hinh=[.3,1],vv=[.4,.8,1.2])
    for k,(u,c) in enumerate(((0,'E3 G3 B3 E4 G4 B4 E5 G5'),(1.9,'C3 G3 C4 E4 G4 C5 E5 G5'),(3.7,'A2 E3 A3 C4 E4 A4 C5 E5'))): rai(b,'harp',t+u,c,.17-.03*k,.36+.07*k,.8,-.45,.35,.6,.9,2.2)
    for i,n in enumerate(['E5','G5','B5','E6','G6','B6','E7']): b.dat(t+.25+i*.23,tieng('chime' if so(n)<92 else 'glock',n,None,.3+.02*i),.55,.45*(-1)**i,.9)
    b.dat(t+1.45,fx('ocean' if False else 'cym','cresc_4s',.34,1.02),1,-.15,.55); b.dat(t+2.3,fx('mark','slowAsc1',.2,1.05),1,.3,.8); b.dat(t+3.3,fx('timp','Timpani2_Roll',.3,1,0,2.1,1.9,.12),.6,.1,.5)
    b.choi('horn','E4:.55 E4:.55 E4:1.0 | E4:.55 E4:.55 E4:1.2',t+1.75,1,.52,.7,att=.05,rel=.6,vv=[.5,.8,1.1]); b.choi('glock','E6:.55 E6:.55 E6:1.0 | E6:.55 E6:.55 E6:1.2',t+1.75,1,.34,.5,vang=.8)
    q=t+5.4; rai(b,'harp',q-.62,'E3 A3 B3 E4 A4 B4 E5 A5 B5 E6',.055,.5,.9,-.4,.5,.6); b.dat(q,fx('cym','hit_mp1',.2),1,.2,.7); b.dat(q,fx('bd','v5',.55),1,0,.6); b.dat(q,fx('btree','Stroke_4',.2),1,.4,.8); b.dat(q,fx('tranhg','Gliss_Up_Med',.22,1.0),1,-.35,.5) if False else None
    for d,n,v in (('vln','E5+A5+E6',.5),('vla','C4+E4+A4',.45),('vcf','A2+E3',.5),('cb','A1',.5)): b.choi(d,n+':1.5',q,1,v,.8,att=.06,rel=2.4,hinh=[1,.7,.35])
    xuat('rua5',chot(vien(b.ra(1.1),0,2.2),-17.5),128)
# ---------- điệu nhảy của làng: đàn vĩ, đàn gảy, trống tay, chuông lục lạc; 48 phách ở nhịp 110, lặp ----------
def lang5():
    P=60/110; b=Ban(48*P,'pho',vong=1)
    A='A4:.5 B4:.5 C5:.5 D5:.5 E5:1*1.15 E5:1 | D5:.5 E5:.25 D5:.25 B4:.5 G4:.5 D5:1*1.1 D5:1 | C5:.5 D5:.5 E5:.5 C5:.5 F5:.5*1.1 E5:.5 D5:.5 C5:.5 | B4:.5 C5:.25 B4:.25 G#4:.5 B4:.5 A4:1.25*1.1 .:.25 E4:.25 G#4:.25'
    A2='E5:1*1.15 E5:1 E5:1.25*1.1 D5:.25 E5:.5 | E5:1*1.15 E5:1 E5:1*1.1 F5:.5 E5:.5 | E5:1*1.1 G5:1*1.15 C5:1.5 D5:.5 | E5:1.5*1.1 D5:.25 C5:.25 B4:.5 C5:.5 B4:1'
    C='A5:.5*1.1 G5:.5 E5:.5 G5:.5 A5:1*1.15 A5:.5 B5:.5 | G5:.5*1.1 E5:.5 D5:.5 E5:.5 G5:1*1.1 G5:.5 A5:.5 | F5:.5*1.1 E5:.5 C5:.5 E5:.5 D5:.5*1.1 C5:.5 B4:.5 D5:.5 | C5:.5 B4:.5 A4:.5 G#4:.5 A4:1*1.15 A4:.75 .:.25'
    t=0
    for k,m in enumerate((A,A2,C)): b.choi('violin',m,t+k*16*P,P,.74,1.0,att=.022,rel=.09,lien=.93,hinh=[1,.86,.72,.6],toi=9000,vang=.4,pan=-.22,nguoi=.006)
    # dây buông kéo kèm: la – mi, đổi theo hoà âm
    b.choi('violin','A3+E4:4 G3+D4:4 A3+C4:4 E4:2 A3+E4:2 | A3+E4:4 G3+C4:4 G3+D4:4 E4+B4:4 | A3+E4:4 G3+D4:4 A3+C4:4 E4:2 A3+E4:2',t,P,.42,.5,att=.05,rel=.15,lien=.96,hinh=[1,.6,.8,.55],toi=4200,vang=.4,pan=-.18)
    for k in range(48): # nốt láy trước phách mạnh
        if k%8==4 and k<44: b.dat((k-.12)*P,tieng('violin','F5' if k<16 else ('F#5' if k<32 else 'B5'),.05,.5,att=.01,rel=.04),.7,-.22,.4)
    H=['A','G','F','EA','A','C','G','E','A','G','F','EA']; goc={'A':('A2','E3'),'G':('G2','D3'),'F':('F2','C3'),'C':('C3','G2'),'E':('E2','B2')}; hop={'A':'A3+C4+E4','G':'G3+B3+D4','F':'A3+C4+F4','C':'G3+C4+E4','E':'G#3+B3+E4'}
    for i,h in enumerate(H):
        for u in range(4):
            c=h if len(h)==1 else h[u//2]; T=(i*4+u)*P; b.dat(T,tieng('cbp',so(goc[c][0]) if u%2==0 else so(goc[c][1]),None,.62 if u%2==0 else .46),.85,.28,.3); b.dat(T,tieng('vcp',goc[c][u%2],None,.42),.6,.3,.35)
            for j,(x,v) in enumerate(((.5,.42),(.75,.24) if u%2 else (.5,0))):
                if v: 
                    for a,n in enumerate(hop[c].split('+')): b.dat(T+x*P+.009*a,tieng('vlnp',n,None,v),.62,-.42+.08*a,.4); b.dat(T+x*P+.007*a,tieng('psal',so(n)+12,None,v*.8),.5,.4,.45)
            b.dat(T,fx('frame','HDrumL_Hand',.42 if u%2==0 else .16),.9,-.06,.35)
            if u%2==1: b.dat(T,fx('frame','HDrumS_Hit_v2',.26),.8,.16,.35); b.dat(T+.004,fx('wood','click_mp',.09,.62),1,-.3,.5); b.dat(T+.013,fx('wood','click2_mp',.08,.55),1,.35,.5) # vỗ tay, giậm chân
            b.dat(T+.5*P,fx('frame','HDrumS_Hand',.12),.8,.18,.35); b.dat(T+.75*P,fx('frame','HDrumS_Hand',.07),.8,.2,.35)
            if i>=4: b.dat(T+.5*P,fx('sleigh','Hit_rr1' if u%2 else 'Hit_rr2',.075 if i<8 else .1),.8,.32,.4)
    b.choi('reco',A2.replace('E5:1.25*1.1 D5:.25','E5:1.5'),16*P,P,.34,.45,att=.03,rel=.12,lien=.95,vang=.5,pan=.24); b.choi('reco',C.replace('A5:.5 B5:.5','A5:.25 B5:.25 A5:.5'),32*P,P,.42,.6,att=.025,rel=.1,lien=.94,vang=.5,pan=.24)
    b.choi('organ','A3+E4:12 A3+E4:4 | A3+E4:4 G3+E4:4 G3+D4:4 E4+B4:4 | A3+E4:16',0,P,.16,.32,att=.3,rel=.4,toi=1400,pan=.1,vang=.4)
    b.choi('glock','.:16 E6:1 E6:1 E6:2 | E6:1 E6:1 E6:2 | E6:1 G6:1 C6:1.5 D6:.5 | E6:4 | .:16',0,P,.24,.35,vang=.7); b.dat(31.0*P,fx('sleigh','sleighbell1_shake1',.12,1.05),.8,.3,.45)
    xuat('lang5',chot(b.ra(1.0),-20.5,vong=1,dich=(-9.5,-5,-4,-7.5,-13.5,-19)),136,vong=1); print('   vòng',48*P)
# ---------- cái bóng ngoài rìa tuyết: một cây clarinet thổi lại điệu nhảy, có những chỗ trống chờ người đáp ----------
def bong5():
    b=Ban(17.5,'troi'); P=.66
    b.choi('harmo','E5+B5:6 | E5+A5:5 | D5+A5:4',.2,1,.3,.6,att=1.6,rel=2.4,lien=1.1,hinh=[.4,1,.6],vang=.8); b.choi('ly','E5:7 | E5:7',.3,1,.3,.5,att=1.5,rel=2.6,vang=.9); b.choi('vct','A2+E3:5 | F2+C3:5 | E2+B2:4.5',4.6,1,.24,.5,att=1.4,rel=2.2,lien=1.1,hinh=[.4,1,.6])
    o=dict(att=.05,rel=.5,vang=.75,pan=.32,toi=5200)
    b.choi('cla','E5:1 E5:1 E5:2.2 | .:1.8 | E5:1 E5:1 E5:2.2',1.0,P,.44,.95,lien=.97,hinh=[.7,1,.75,.5],vv=[.75,1,.9],**o) # mỗi bước chân một nốt
    b.choi('cla','E5:1*.9 G5:2.1 | .:.5 E5:1*.85 D5:1*.8 C5:1.6*.8 | B4:1*.7 A4:4*.7',7.1,P,.44,.95,lien=1.0,hinh=[.6,1,.85,.55],vv=[1,1.05,.8,.6],**o) # giơ tay vẫy… rồi cúi đầu
    b.choi('vibb','E4:3 | G4:3 | E4:3',1.0,1.9,.34,.35,vang=.9); rai(b,'harp',9.4,'A3 C4 E4 B4',.34,.26,.75,-.3,.3,.8); b.dat(11.6,tieng('harp','A2',None,.34),.8,.1,.7); b.choi('vc','.:.5 A3:1.2 G3:1.2 E3:3.4',10.2,1,.3,.5,att=.35,rel=1.6,hinh=[.5,1,.6],vang=.7)
    b.dat(6.6,fx('mark','slowDesc1',.045),1,.4,.95); xuat('bong5',chot(vien(b.ra(1.15),0,2.6),-22.5,dich=(-14,-6,-3.5,-8,-15,-21)),112)
# ---------- trời sáng: ấm dần rồi vắng dần; ba nốt tụt xuống trong khe ----------
def binh5():
    b=Ban(29,'sanh'); P=.8; t=.05; H=[('C3+G3','C2','E4+G4','G4+C5+E5'),('F2+C3','F1','F4+A4','A4+C5+F5'),('G2+D3','G1','D4+G4','B4+D5+G5')]
    for k,(x,y,z,w) in enumerate(H): u=t+k*2*P*1.12; b.choi('vcf',x+':2',u,P*1.12,.46+.04*k,.75,att=.35,rel=1.0,lien=1.1,hinh=[.6,1,.9]); b.choi('cb',y+':2',u,P*1.12,.4,.6,att=.3,rel=1.0,lien=1.05); b.choi('vla',z+':2',u,P*1.12,.44+.05*k,.75,att=.4,rel=1.0,lien=1.1,hinh=[.6,1,.9]); b.choi('vln',w+':2',u,P*1.12,.42+.08*k,.85,att=.45,rel=1.0,lien=1.12,hinh=[.55,1,.95]); 
    for k,c in enumerate(('C3 G3 C4 E4 G4 C5 E5 G5','F3 C4 F4 A4 C5 F5 A5 C6','G3 D4 G4 B4 D5 G5 B5 D6')): rai(b,'harp',t+k*2*P*1.12,c,.105,.38,.75,-.45,.3,.55,.9,2.2)
    b.choi('horn','C4:1 G4:1 | A4:1.5 G4:.5 | B4:1 D5:1',t,P*1.12,.46,.6,att=.08,rel=.6,lien=1.02,vv=[.7,1,1.1]); b.choi('sao','.:2 | C6:.5 A5:.5 F5:.5 G5:.5 | B5:1 D6:1',t,P*1.12,.4,.5,att=.05,rel=.4,hinh=[.8,1,.7]); b.dat(t+3.3,fx('cym','cresc_2s',.16,1.0),1,-.2,.5)
    q=t+6*P*1.12 # ≈ 5,4 giây: mặt trời lên hẳn
    b.dat(q,fx('mark','desc1',.12),1,.3,.7); b.dat(q,fx('tri','Triangle1_Hit_v1',.1),1,.4,.7)
    for d,n,v,g in (('vln','E5+G5+C6',.52,.9),('vla','C4+E4+G4',.48,.75),('vcf','C3+G3',.5,.75),('cb','C2',.45,.6)): b.choi(d,n+':2.6',q,1,v,g,att=.12,rel=1.8,hinh=[1,.8,.45])
    b.choi('oboe','E5:1 E5:1 E5:1.8 | .:.4 E5:1*.9 D5:1*.85 C5:2*.8',q+.5,.72,.4,.7,att=.06,rel=.5,hinh=[.7,1,.7],vang=.65,vv=[1,.9,.7]) # ai về nhà nấy
    b.choi('vlnt','E5+A5:2.6 | D5+G5:2.2',q+2.9,1,.28,.55,att=.7,rel=1.6,lien=1.1,hinh=[.6,1,.4]); b.choi('vct','A2+E3:2.4 | E2+B2:2.4',q+2.9,1,.3,.6,att=.6,rel=1.2,lien=1.1,hinh=[.7,1,.6]); b.dat(q+2.9,tieng('harp','A2',None,.34),.8,.2,.6); b.dat(q+3.6,tieng('harp','E4',2,.26),.8,-.2,.7); b.dat(q+4.3,tieng('harp','C5',2,.24),.8,-.3,.7); b.dat(q+5.4,tieng('harp','E2',None,.32),.8,.2,.6)
    z=t+10.0 # trong khe: ba nốt, nốt cuối tụt nửa cung khi mắt xanh lên
    b.choi('cla','E4:.62 E4:.62 E4:.9',z-.95,1,.4,.75,att=.06,rel=.3,hinh=[.7,1,.7],vang=.85,pan=.3,toi=3000); b.choi('cla','D#4:2.6',z+1.25,1,.42,.75,att=.25,rel=1.6,hinh=[.4,1,.7,.3],vang=.9,pan=.3,toi=2600)
    b.choi('vcf','E2+B2:1.9 | D#2+A2:2.6',z-.8,1,.34,.62,att=.7,rel=1.7,lien=1.08,hinh=[.4,1,.6]); b.choi('vlnt','B4+E5:1.9 | A4+D#5:2.6',z-.8,1,.24,.5,att=.9,rel=1.7,lien=1.08,hinh=[.4,1,.4]); b.dat(z+1.2,fx('cym','bow_20',.07),1,.35,.9)
    # lùi ra: đàn dây buồn, đi xuống từng bậc, tan
    y=z+4.0; b.choi('vc','.:.6 C4:1.6 B3:1.2 A3:1.2 E3:4.6',y,1,.46,.85,att=.28,rel=2.2,lien=1.04,hinh=[.55,1,.8],vang=.55,vv=[.9,1,.7]); b.choi('vlnt','E5+A5:3.4 | D5+F5:2.4 | C5+E5:5',y,1,.3,.6,att=1.0,rel=2.6,lien=1.1,hinh=[.5,1,.6]); b.choi('vla','C4+E4:3.4 | A3+D4:2.4 | A3+C4:5',y,1,.32,.6,att=.9,rel=2.4,lien=1.1,hinh=[.5,1,.6]); b.choi('vct','A2+E3:3.4 | F2+D3:2.4 | A2+E3:5',y,1,.34,.6,att=.8,rel=2.4,lien=1.1,hinh=[.5,1,.6])
    for u,n in ((.1,'A3'),(.75,'E4'),(1.4,'A4'),(3.5,'F3'),(4.1,'D4'),(5.9,'A3'),(6.6,'E4'),(7.3,'C5'),(8.4,'E5')): b.dat(y+u,tieng('harp',n,2.4,.27,rel=1),.75,-.3,.7)
    b.dat(y+9.4,tieng('chime','E5',None,.2),.5,.2,.95); xuat('binh5',chot(vien(b.ra(1.1),0,4),-20),128)
# ---------- mực trào ----------
def trao5():
    b=Ban(13.6,'hang'); t=.05; X=dict(att=.02,rel=.12)
    # 0 → 2,3: hút vào
    b.dat(t+.0,fx('cym','cresc_2s',.42,.9),1,-.2,.55); b.choi('vct','E3+F3:2.2',t,1,.55,.8,att=1.6,rel=.12,hinh=[.05,.3,1]); b.choi('vlnt','B4+C5+E5:2.2',t,1,.46,.7,att=1.7,rel=.12,hinh=[.04,.3,1]); b.choi('cb','E1:2.2',t,1,.5,.6,att=1.2,rel=.2,hinh=[.1,.4,1]); rai(b,'harp',t+.9,'E5 D#5 C5 B4 A4 G4 F4 E4 D#4 C4 B3 A3 G3 F3 E3',.085,.42,.8,.5,-.3,.6); b.dat(t+.15,fx('gong','scrape',.26,1.15,0,2.4,.6,.6),1,.3,.7)
    def don(u,v=1,n3=0): # ba nốt Kẻ Khép Trang đánh một lần
        for d_,no,g in (('tuba','E2',.8),('vcf','E2',.85),('fag','E2',.65),('horn','E3',.6),('cb','E1',.65),('vcf','B2',.4)): b.dat(u,tieng(d_,so(no)-n3,.34 if not n3 else 1.5,.8*v,att=.02,rel=.12 if not n3 else .6,hinh=[1,.7,.55]),g,NC[d_][3],.5)
        b.dat(u,fx('bd','v7',.62*v),1,0,.6); b.dat(u,fx('frame','HDrumL_Hit_v3',.4*v),1,-.1,.5)
    q=t+2.3; don(q-.72,.72); don(q-.36,.84); don(q,1.05,1); b.dat(q,fx('gong','gong_p',.36,1.12,0,4.6,0,2.4),1,.1,.6); b.dat(q,fx('cym','hit_f1',.2,.86,0,3.4,0,2),1,-.2,.6)
    b.choi('vlnt','A#4+B4+E5:2.0',q+.05,1,.36,.55,att=.05,rel=.4,hinh=[1,.4,.7]); b.choi('cla','D#4:1.8',q+.2,1,.42,.5,att=.3,rel=.5,hinh=[.5,1,.6],vang=.7)
    # 4,45: vành nứt
    s=t+4.45; b.dat(s,fx('bd','v7',.62),1,0,.6); b.dat(s,fx('timp','Timpani2_Roll',.4,.94,0,1.2,.02,.9),.7,.1,.5); b.choi('vlnf','F5+B5+E6:.9',s,1,.62,.7,att=.02,rel=.3,hinh=[1,.5,.2]); b.choi('horn','B3+F4:1.0',s,1,.66,.8,att=.03,rel=.3,hinh=[1,.6,.4]); b.choi('vcf','E2+B2:1.0',s,1,.7,.8,**X)
    # 5,5 → 9,6: phi theo đường trăng (nhịp 168)
    P=60/168; g0=t+5.5; O=['E2 E2 B2 E2','E2 E2 B2 E2','F2 F2 C3 F2','D2 D2 A2 D2','E2 E2 B2 E2','C2 C2 G2 C2']; 
    for k in range(12): 
        a=O[(k//2)%6].split(); 
        for j,(u,v) in enumerate(((0,.8),(.5,.5),(.75,.5))): b.dat(g0+(k+u)*P,tieng('vcf',a[(k%2)*2+(1 if j else 0)] if j else a[(k%2)*2],.12,v,att=.012,rel=.07),.9,.3,.35); b.dat(g0+(k+u)*P,tieng('vla',so(a[(k%2)*2])+24,.1,v*.8,att=.012,rel=.06),.7,.1,.35)
        b.dat(g0+k*P,fx('frame','HDrumL_Hit_v2' if k%2==0 else 'HDrumS_Hit_v2',.36),1,-.05,.4); b.dat(g0+(k+.5)*P,fx('frame','HDrumS_Hand',.16),1,.15,.4); b.dat(g0+k*P,fx('sleigh','Hit_rr1' if k%2 else 'Hit_rr2',.24),1,.3,.4); b.dat(g0+(k+.5)*P,fx('sleigh','Hit_rr2',.13),1,.3,.4); b.dat(g0+k*P,tieng('cbp',a[(k%2)*2],None,.7),.8,.35,.3)
    b.choi('horn','E4:1 E4:1 E4:2 | E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.3 D4:.7',g0,P,.7,.95,att=.025,rel=.14,lien=.92,vv=[.8,1,1.15]); b.choi('vlnf','B4+E5:1 B4+E5:1 B4+E5:2 | C5+E5:1 C5+E5:1 C5+F5:2 | B4+E5:1 E5+G5:1 G4+C5:1.3 A4+D5:.7',g0,P,.6,.8,att=.03,rel=.14,lien=.95,vv=[.7,1,1.15]); b.choi('glock','E6:1 E6:1 E6:2 | E6:1 E6:1 E6:2 | E6:1 G6:1 C6:1.3 D6:.7',g0,P,.42,.5,vang=.6)
    b.dat(g0+7*P,fx('cym','cresc_1.5s',.36,1),1,-.2,.5)
    e=g0+12*P; rai(b,'harp',e-.5,'B3 E4 G#4 B4 E5 G#5 B5 E6',.06,.5,.9,-.4,.4,.6); b.dat(e,fx('cym','hit_f1',.2,1,0,5,0,3),1,.2,.6); b.dat(e,fx('bd','v7',.55),1,0,.6); b.dat(e,fx('btree','Stroke_10',.2),1,.4,.8); b.dat(e,fx('timp','Timpani2_Roll',.34,1,0,1.8,.02,1.5),.7,.1,.5) # bay vào vệt trăng: mi trưởng sáng bừng
    for d,n,v,g in (('vlnf','E5+G#5+B5+E6',.62,1.0),('vla','B3+E4+G#4',.58,.8),('horn','E4+B4',.64,.8),('vcf','E2+B2',.62,.85),('cb','E1',.55,.65)): b.choi(d,n+':1.7',e,1,v,g,att=.03,rel=2.0,hinh=[1,.85,.6])
    b.choi('chime','E6:.35 B6:.35 E6:.35 G#6:.35 B6:.35',e+.1,1,.4,.6,vang=.8); xuat('trao5',chot(vien(b.ra(1.05),0,1.8),-16.5),144); print('   kết ở',round(e,2))
if __name__=='__main__':
    for f in (sys.argv[1:] or ['khe5','rua5','lang5','bong5','binh5','trao5']): globals()[f]()
