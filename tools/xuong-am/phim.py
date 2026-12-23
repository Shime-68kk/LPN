# NHẠC KẾT PHIM (cảnh phim9, sau bữa tiệc): 120 phách/phút, pha trưởng.   chạy: ~/lpn-xuong/venv/bin/python phim.py
# 2,0 nổ: tên phim · 10,0 chín thẻ nhân vật, mỗi thẻ 4 giây (thẻ thứ bảy: Kẻ Khép Trang, pha thứ) · 46,0 cả đội, "Jingle Bells" cả dàn nhạc · 63,1 hợp xướng ngân không lời · 93,7 câu cuối · 105 hết
import sys,os
from cao import *
P=.5
OST={'F':'F3 C4 A3 C4 F4 C4 A3 C4','Dm':'D3 A3 F3 A3 D4 A3 F3 A3','Bb':'Bb2 F3 D3 F3 Bb3 F3 D3 F3','C':'C3 G3 E3 G3 C4 G3 E3 G3','Fm':'F3 C4 Ab3 C4 F4 C4 Ab3 C4','Db':'Db3 Ab3 F3 Ab3 Db4 Ab3 F3 Ab3','Gm':'G2 D3 Bb2 D3 G3 D3 Bb2 D3'}
BAS={'F':'F1+F2','Dm':'D2','Bb':'Bb1','C':'C2','Fm':'F1+F2','Db':'Db2','Gm':'G1+G2'}
HOA={'F':'C4+F4+A4','Dm':'D4+F4+A4','Bb':'D4+F4+Bb4','C':'C4+E4+G4','Fm':'C4+F4+Ab4','Db':'Db4+F4+Ab4','Gm':'D4+G4+Bb4'}
up=lambda s,k: re.sub(r'([A-G][#b]?)(\d)',lambda m:m[1]+str(int(m[2])+k),s)
def phim():
    b=Ban(110,'sanh')
    # ---- tên phim
    don(b,2,1.9,.9); b.choi('vlnt','G4+C5+E5:3.6',.1,P,.5,.8,att=1.1,rel=.1,hinh=[.05,.4,1]); b.choi('vct','C3+G3:3.6',.1,P,.5,.8,att=1.1,rel=.1,hinh=[.05,.4,1]); rai(b,'harp',.9,'C3 E3 G3 Bb3 C4 E4 G4 Bb4 C5 E5 G5 Bb5 C6 E6 G6',.07,.5,.9,-.5,.5,.6)
    no(b,2,1); T='A4:1 A4:1 A4:2 | A4:1 A4:1 A4:2 | A4:1 C5:1 F4:1.5 G4:.5 | A4:3.6'
    b.choi('horn',T,2,P,.8,1,att=.03,rel=.3,lien=.98,vang=.65); b.choi('vln',up(T,1),2,P,.68,.95,att=.04,rel=.35,pan=-.4); b.choi('vlnf',T,2,P,.62,.7,att=.04,rel=.35); b.choi('glock',up(T,2),2,P,.26,.45,vang=.8)
    for t,d,cb,vc,va,v2,v1,ho in ((2,3.6,'F1+F2','F2+C3+A3','C4+F4','A4+C5','C5+F5','F3+C4'),(6,1.9,'Db2','Db2+Ab2+F3','Ab3+Db4','F4+Ab4','Ab4+Db5','Db3+Ab3'),(8,1.9,'C2','C2+G2+E3','G3+C4','E4+Bb4','G4+C5','C3+G3')): dan_(b,t,1,d,cb,vc,va,v2,v1,ho,v=.56,att=.05,rel=.5,h=(1,.8,.95))
    for k in range(16): b.dat(2+k*.5,fx('sleigh','Hit_rr1' if k%2 else 'Hit_rr2',.2 if k%2==0 else .12),1,.3,.4)
    for t in (6,8): b.dat(t,fx('bd','v5',.6),1,0,.6)
    don(b,10,1.5,.7)
    # ---- chín thẻ
    THE=[('F','C',.95),('Dm','Bb',.8),('Bb','F',.62),('C','F',.72),('F','C',.5),('Db','Bb',.45),('Fm','Db',1),('Bb','C',.8),('F','C',1)]
    for k,(h1,h2,m) in enumerate(THE):
        t=10+4*k; ac=k in (0,6,8); b.dat(t,fx('bd','v7' if ac else 'v5',.8*m),1,0,.6); b.dat(t,fx('timp','Timpani2_Roll',.26*m,1,0,.9,.01,.7),.8,.1,.5); b.dat(t+.01,fx('cym','hit_f1' if ac else 'hit_mp1',.2*m,1),1,-.25,.6)
        for j,h in enumerate((h1,h2)):
            q=t+2*j; O=OST[h].split(); b.choi('vcp',' '.join(n+':.5' for n in O),q,P,.5+.2*m,.85,vv=[1,.6,.7,.6]); b.choi('vlnp',' '.join(up(n,1)+':.5' for n in O),q,P,.4+.15*m,.55,vv=[1,.55,.65,.55],pan=-.35)
            b.choi('cb',BAS[h]+':3.6',q,P,.4+.2*m,.8,att=.05,rel=.25,hinh=[1,.6,.6]); b.choi('vla',HOA[h]+':3.6',q,P,.3+.2*m,.5,att=.12,rel=.3,hinh=[.8,.7,1])
            for g,a in ((0,.5),(1.5,.3),(2,.42),(3,.34),(3.5,.28)): b.dat(q+g*P,fx('bd','v5',a*m),1,0,.4)
            for g in range(4): b.dat(q+g*P,fx('sleigh','Hit_rr1' if g%2 else 'Hit_rr2',.17 if g%2==0 else .1),1,.35,.35)
        if k<8: don(b,t+4,.9,.35+.25*(k in (5,7)))
    H=dict(att=.03,rel=.2,lien=.95,vang=.55)
    b.choi('horn','C4:.5 F4:.5 A4:1 C5:2 | Bb4:.5 A4:.5 G4:1 C5:2',10,P,.82,1,**H); b.choi('tuba','F2:1 C2:1 F2:1 C2:1 | C2:1 G2:1 C2:2',10,P,.6,.8,**H)                       # ông già Noel
    b.choi('oboe','A4:.5 D5:.5 E5:.5 F5:.5 E5:.25 F5:.25 E5:.5 C#5:1 | D5:.5 F5:.5 G5:.5 A5:.5 G5:.5 F5:.5 D5:1',14,P,.66,1,att=.04,rel=.2,vang=.6,pan=.15)      # lạc đà: thảo nguyên phương Đông
    b.choi('cla','F4:.5 .:.5 D5:.5 .:.5 Bb4:.5 A4:.5 Bb4:1 | C5:.5 .:.5 A4:.5 .:.5 F4:.5 G4:.5 A4:1',18,P,.62,1,att=.03,rel=.12,vang=.5); b.choi('fag','Bb2:1 F2:1 Bb2:1 F2:1 | F2:1 C2:1 F2:2',18,P,.5,.7,**H) # cừu
    b.choi('sao','G5:.25 A5:.25 G5:.25 E5:.25 G5:.5 C6:.5 G5:.5 E5:.5 G5:1 | A5:.25 Bb5:.25 A5:.25 F5:.25 A5:.5 C6:.5 A5:.5 F5:.5 A5:1',22,P,.6,.95,att=.02,rel=.12,vang=.5) # chó chạy
    b.choi('glock','C6:.25 .:.25 F6:.25 .:.25 A6:.25 G6:.25 F6:.5 C6:.5 .:.5 A6:1 | G6:.25 .:.25 E6:.25 .:.25 C6:.25 E6:.25 G6:.5 C7:.5 .:.5 G6:1',26,P,.42,.9,vang=.6); b.choi('vlnp','C5:.5 F5:.5 A5:.5 F5:.5 C5:.5 F5:.5 A5:1 | G5:.5 E5:.5 C5:.5 E5:.5 G5:.5 E5:.5 C5:1',26,P,.5,.7) # chuột rón rén
    b.choi('cla','F5:1 F5:1 F5:2*.8 | F5:1 F5:1 D5:2*.7',30,P,.5,1,att=.08,rel=.5,vang=.85,toi=3800); b.choi('vlnt','Ab5+Db6:4 F5+Bb5:4',30,P,.32,.7,att=.4,rel=.6,vang=.8); rai(b,'harp',30,'Db4 F4 Ab4 Db5 F5 Ab5 Db6',.14,.42,.8,-.4,.4,.8) # giọt mực: ba nốt hụt hơi
    # Kẻ Khép Trang: câu "mi mi mi" lộn ngược, pha thứ, kèn trầm và cồng
    b.dat(34,fx('gong','gong_mf',.45,.8,0,4,0,2.5),1,.05,.6); KK='Ab3:1 Ab3:1 Ab3:2 | Ab3:1 F3:1 Db3:1.5 E3:.5'
    b.choi('horn',KK,34,P,.95,1.1,**H); b.choi('tuba',up(KK,-1),34,P,.9,1,**H); b.choi('vcf',up(KK,-1),34,P,.85,1,**H); b.choi('organ','F2+C3+Ab3:4 Db2+Ab2+F3:4',34,P,.4,.7,att=.05,rel=.3)
    b.choi('horn','D4:.5 F4:.5 Bb4:1 F4:.5 Bb4:.5 D5:1 | E4:.5 G4:.5 C5:1 G4:.5 C5:.5 E5:1',38,P,.8,1,**H); b.choi('vlnf','F5:2 Bb5:2 | G5:2 C6:2',38,P,.66,.9,att=.1,rel=.3)      # người gác đèn
    b.choi('violin','A5:1.5 G5:.5 F5:1 C6:1 | Bb5:1 A5:.5 G5:.5 E5:1 G5:1',42,P,.78,1,att=.05,rel=.3,vang=.6); b.choi('vln','C5+F5+A5:4 | C5+E5+G5+Bb5:4',42,P,.62,.8,att=.08,rel=.3,hinh=[.7,.9,1.1]); b.choi('horn','F3+C4+A4:4 | C4+E4+Bb4:4',42,P,.6,.8,att=.05,rel=.2) # người mở sách
    don(b,46,1.8,.9); rai(b,'harp',44.9,'C3 E3 G3 Bb3 C4 E4 G4 Bb4 C5 E5 G5 Bb5 C6 E6 G6',.072,.5,.9,-.5,.5,.6)
    # ---- cả đội
    J='A4:1 A4:1 A4:2 | A4:1 A4:1 A4:2 | A4:1 C5:1 F4:1.5 G4:.5 | A4:4 | Bb4:1 Bb4:1 Bb4:1.5 Bb4:.5 | Bb4:1 A4:1 A4:1.5 A4:.5 | C5:1 C5:1 Bb4:1 G4:1 | F4:3.8'
    no(b,46,1.05); b.choi('horn',J,46,P,.82,1,att=.02,rel=.2,lien=.95,vang=.6); b.choi('vln',up(J,1),46,P,.72,1,att=.03,rel=.25,pan=-.45); b.choi('vlnf',J,46,P,.62,.8,att=.03,rel=.25); b.choi('sao',up(J,1),46,P,.5,.45,lien=.92); b.choi('glock',up(J,2),46,P,.2,.35,vang=.75)
    for i,(h,vc) in enumerate((('F','F2+C3+A3'),('F','F2+C3+A3'),('F','F2+C3+A3'),('F','F2+C3+A3'),('Bb','Bb2+F3+D4'),('F','F2+C3+A3'),('C','C2+G2+E3'),('F','F2+C3+A3'))):
        q=46+2*i; b.choi('cb',BAS[h]+':1.9 '+BAS['C' if h=='F' else 'F' if h=='Bb' else 'C']+':1.9',q,P,.62,.85,att=.03,rel=.2,hinh=[1,.7,.6]); b.choi('tuba',BAS[h].split('+')[-1]+':1 .:1 '+('C2' if h!='Bb' else 'F2')+':1 .:1',q,P,.6,.7,att=.03,rel=.15); b.choi('vcf',vc+':3.8',q,P,.5,.7,att=.05,rel=.2); b.choi('vla','.:.5 '+HOA[h]+':.5 .:.5 '+HOA[h]+':.5 .:.5 '+HOA[h]+':.5 .:.5 '+HOA[h]+':.5',q,P,.55,.7,att=.02,rel=.1)
        for g,a in ((0,.62),(1,.3),(2,.5),(3,.34)): b.dat(q+g*P,fx('bd','v5',a),1,0,.4)
        for g in range(8): b.dat(q+g*P/2,fx('sleigh','Hit_rr1' if g%2 else 'Hit_rr2',.24 if g%4==0 else .13),1,.35,.35)
    don(b,54,1.4,.6); no(b,54,.6); don(b,60,1.6,.7); no(b,60,.75); rai(b,'harp',60,'F2 C3 F3 A3 C4 F4 A4 C5 F5 A5 C6 F6',.08,.5,.9,-.5,.5,.7)
    # ---- danh đề: giọng người thật. Đoạn ngân không lời cuối bài "Silent Night" (Singing Sergeants, Ban nhạc Không quân Mỹ, 1990; thuộc về công chúng)
    y=chot(vien(b.ra(1.05)[:int(63.6*SR)],0,1.6),-15,dich=(-8.5,-4.5,-4.5,-9,-14.5,-19)); h=ca(67.35,43); d=int(63.1*SR); z=np.zeros((d+len(h),2),np.float32); z[:len(y)]+=y; z[d:]+=h; xuat('phim',z,144)
def ca(tu,dai): # nén rất nhẹ để chỗ khẽ vẫn nghe được trên loa điện thoại
    import subprocess; x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(tu),'-t',str(dai),'-i',os.path.expanduser('~/lpn-xuong/mau/hop-xuong-1990.mp3'),'-af','acompressor=threshold=-34dB:ratio=2.2:attack=60:release=700:makeup=5,highpass=f=70','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)
    x=x*10**((-20-lufs(x))/20); n=int(.25*SR); w=np.ones(len(x)); w[:n]=np.linspace(0,1,n); m=int(2.5*SR); w[-m:]=np.linspace(1,0,m); return np.clip(x*w[:,None],-.89,.89).astype(np.float32)
phim()
