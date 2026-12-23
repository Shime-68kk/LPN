# ĐIỆU VAN CỦA CON PHỐ: "Jingle Bells" nhịp ba. Mỗi bạn nhảy lên hàng kéo xe thì mang theo cây đàn của mình → sáu bè rời, chạy cùng lúc, bè nào có người thì mở.
from dan import *
import sys
P=60/156; N=32; T=N*3*P
C1='E5:2 E5:1 | E5:3 | E5:2 E5:1 | E5:3 | E5:2 G5:1 | C5:2 D5:1 | E5:6 | F5:2 F5:1 | F5:2 F5:1 | F5:2 E5:1 | E5:2 E5:1 | E5:2 D5:1 | D5:2 E5:1 | D5:3 | G5:3 | '
C2='E5:2 E5:1 | E5:3 | E5:2 E5:1 | E5:3 | E5:2 G5:1 | C5:2 D5:1 | E5:6 | F5:2 F5:1 | F5:2 F5:1 | F5:2 E5:1 | E5:2 E5:1 | G5:2 G5:1 | F5:2 D5:1 | C5:6'
HA=[('C2','E4 G4 C5'),('E2','G4 C5 E5'),('F2','A4 C5 E5'),('F#2','A4 C5 E5'),('G2','G4 C5 E5'),('A2','F#4 C5 D5'),('G2','F4 B4 E5'),('C2','E4 G4 C5'),('F2','F4 A4 C5'),('Ab2','F4 C5 D5'),('G2','E4 G4 C5'),('A2','E4 G4 C#5'),('D2','F#4 C5 E5'),('F#2','A4 C5 D5'),('G2','F4 B4 D5'),('F2','G4 B4 D5'),
    ('C2','E4 G4 C5'),('B1','E4 G#4 D5'),('A1','E4 A4 C5'),('G1','E4 G4 Bb4'),('F1','A4 C5 E5'),('F#1','A4 C5 D5'),('G1','G4 C5 E5'),('Bb1','E4 G4 C5'),('A1','F4 A4 C5'),('Ab1','F4 C5 D5'),('G1','E4 G4 C5'),('C#2','E4 G4 A4'),('D2','F4 A4 C5'),('G1','F4 B4 D5'),('C2','E4 G4 C5'),('C2','E4 G4 C5')]
def nen():
    b=Ban(T,'pho',vong=1)
    for k,(x,h) in enumerate(HA):
        t=k*3*P; b.dat(t,tieng('cbp',x,2.2*P,.72,rel=.3),.55,.2,.25); b.dat(t,tieng('vcp',so(x)+12,1.6*P,.58,rel=.3),.62,.28,.3); a=h.split()
        for j,u in enumerate((1,2)): 
            for i,n in enumerate(a[:3]): b.dat(t+u*P+i*.012,tieng('harp',n,.8*P,.46-.03*j,rel=.22),.75,-.3,.4)
        if k%4==3: 
            for i,n in enumerate(a+[str_(so(a[0])+12)]): b.dat(t+(2+i*.25)*P,tieng('harp',n,1.0,.36,rel=.5),.45,-.35,.5)
    m=C1+C2; b.choi('vib',m,0,P,.5,.62,vang=.5,tat=1,rel=.5,nguoi=.01); b.choi('glock',m.replace('5:','6:'),0,P,.42,.8,vang=.55,nguoi=.01); return b
def str_(n): return ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'][n%12]+str(n//12-1)
def lac(): # ba chú lạc đà: clarinet, câu hát luyến như chợ đêm sa mạc
    b=Ban(T,'pho',vong=1); a='D#5:.34 E5:1.66 E5:1 | F5:.25 E5:.25 D#5:.25 E5:2.25 | D#5:.34 E5:1.66 E5:1 | E5:1.5 F5:.25 E5:.25 D#5:.5 E5:.5 | E5:1.5 F#5:.5 G5:1 | C5:1.5 B4:.25 C5:.25 D5:1 | D#5:.34 E5:2.66 | G5:.5 E5:.5 C5:.5 G4:.5 A4:.5 B4:.5 | '
    c1='F5:1.5 G5:.5 F5:1 | F5:.34 E5:.33 F5:1.33 Ab5:1 | G5:.5 F5:1 E5:1.5 | E5:1 C#5:.5 E5:.5 A5:1 | F#5:.5 E5:1 D5:1.5 | D5:1 C5:.5 D5:.5 E5:1 | D5:.34 C#5:.33 D5:2.33 | G5:1 F5:.5 E5:.5 D5:.5 C5:.5 | '
    c2='F5:1.5 G5:.5 F5:1 | F5:.34 E5:.33 F5:1.33 Ab5:1 | G5:.5 F5:1 E5:1.5 | E5:1 C#5:.5 E5:.5 A5:1 | G5:1.5 A5:.5 G5:1 | F5:1 D5:.5 E5:.5 F5:.5 D5:.5 | C5:1 E5:.5 G5:.5 C6:1 | C5:1.6 .:1.4'
    b.choi('cla',a+c1+a+c2,0,P,.7,.95,lien=.97,att=.025,rel=.12,pan=0,vang=.42,hinh=[.85,1,.9,.75]); b.choi('cla',' | '.join(['.:3']*16+['C5:2.8','B4:2.8 .:.2','A4:2.8 .:.2','Bb4:2.8 .:.2','A4:2.8 .:.2','A4:2.8 .:.2','G4:2.8 .:.2','Bb4:2.8 .:.2','A4:2.8 .:.2','Ab4:2.8 .:.2','G4:2.8 .:.2','A4:2.8 .:.2','F4:2.8 .:.2','F4:2.8 .:.2','E4:2.8 .:.2','E4:1.6 .:1.4']),0,P,.42,.5,pan=0,vang=.42); return b
def cuu(): # cừu con: dây gảy nhún nhảy phách hai, phách ba, cuối câu chạy một tràng
    b=Ban(T,'pho',vong=1)
    for k,(x,h) in enumerate(HA):
        t=k*3*P; a=h.split()
        if k%8==7: 
            for i,n in enumerate([a[0],a[1],a[2],str_(so(a[0])+12),str_(so(a[1])+12),str_(so(a[2])+12)]): b.dat(t+i*.5*P,tieng('vlnp',n,None,.62+.04*i),.85,0,.35)
        else:
            for u in (1,2): 
                for n in a[1:]: b.dat(t+u*P,tieng('vlnp',n,None,.6 if u==1 else .5),.62,0,.35)
            if k%2: b.dat(t+2.5*P,tieng('vlnp',so(a[2])+12 if so(a[2])<76 else a[2],None,.45),.6,0,.35)
    return b
def cho(): # chú chó: fagot lạch bạch
    b=Ban(T,'pho',vong=1)
    for k,(x,h) in enumerate(HA):
        t=k*3*P; g=so(x)+12; g=g+12 if g<43 else g; a=[so(n)-12 for n in h.split()]; a=[n if n>g-3 else n+12 for n in a]
        mau_=[[g,a[1],a[0]],[g,a[0],a[1]],[g,a[2],a[1]],[g,a[1],a[2]]][k%4]
        for i,n in enumerate(mau_): b.dat(t+i*P,tieng('fag',min(n,69),.42*P if i else .62*P,.72 if i==0 else .56,att=.012,rel=.09,hinh=[1,.8]),.95,0,.32)
        if k%8==3: 
            for i,n in enumerate((0,2,4,5)): b.dat(t+(2+i*.25)*P,tieng('fag',g+7+n,.2*P,.5,att=.01,rel=.06),.8,0,.3)
    return b
def chuot(): # chuột nhắt: chuông nhỏ + đàn gỗ chạy lon ton
    b=Ban(T,'pho',vong=1); H=[[0,1,2,3,2,1],[3,2,1,2,1,0],[0,2,1,3,2,4],[4,3,2,1,2,3]]
    for k,(x,h) in enumerate(HA):
        t=k*3*P; a=[so(n)+12 for n in h.split()]; a=a+[a[0]+12,a[1]+12]
        for i,j in enumerate(H[k%4]):
            if k%4==1 and i in (1,): continue
            if k%8==7 and i>3: continue
            b.dat(t+i*.5*P,tieng('glock',a[j],None,.5 if i%2==0 else .36),.62,0,.42); b.dat(t+i*.5*P,tieng('kali',a[j]-12 if a[j]-12<84 else a[j]-24,.35,.36,rel=.15),.5,0,.3)
    return b
def du(): # đủ đội: dây kéo, kèn cor, sáo, trống da, lục lạc
    b=Ban(T,'pho',vong=1); m=C1+C2; b.choi('vln',m.replace('5:','5:'),0,P,.62,.62,lien=1.03,att=.06,rel=.3,hinh=[.8,1,.9]); b.choi('vlnf',m.replace('5:','6:'),0,P,.42,.26,lien=1.02,att=.07,rel=.3)
    b.choi('horn',' | '.join('%s:2.9 .:.1'%n for n in ['G3','C4','C4','C4','C4','C4','B3','C4','C4','D4','C4','C#4','C4','D4','D4','D4','C4','D4','C4','Bb3','C4','C4','C4','Bb3','C4','D4','C4','C#4','D4','B3','C4','C4']),0,P,.52,.42,hinh=[.7,1,.8]); b.choi('vla',' | '.join('%s+%s:3'%tuple(str_(so(n)-(0 if so(n)<70 else 12)) for n in h.split()[:2]) for _,h in HA),0,P,.45,.45,lien=1.0,att=.1,rel=.3); b.choi('vc',' | '.join('%s:3'%str_(so(x)+12) for x,_ in HA),0,P,.5,.45,lien=1.0,att=.08,rel=.35)
    d='G5:3 | C6:2 B5:1 | A5:3 | C6:2 A5:1 | G5:2 E6:1 | D6:1.5 C6:.5 A5:1 | B5:2 A5:.5 B5:.5 | C6:3 | A5:2 C6:1 | D6:2 C6:1 | C6:2 G5:1 | A5:1 G5:.5 A5:.5 C#6:1 | C6:3 | A5:2 C6:1 | B5:1 D6:.5 B5:.5 G5:1 | B5:3 | G5:3 | G#5:2 B5:1 | A5:1 C6:.5 A5:.5 E5:1 | G5:3 | A5:2 C6:1 | A5:2 D6:1 | C6:3 | Bb5:3 | A5:1 C6:.5 A5:.5 F5:1 | D6:3 | C6:2 G5:1 | A5:3 | F5:1 A5:1 C6:1 | B5:1 D6:1 F6:1 | E6:2 G6:1 | C6:1.6 .:1.4'
    b.choi('sao',d,0,P,.58,.55,lien=.98,hinh=[.8,1,.85])
    for k in range(N):
        t=k*3*P; b.dat(t,fx('frame','HDrumL_Hit_v2',.32),1,.1,.4)
        for u in range(3): b.dat(t+u*P,fx('sleigh',['Hit_rr1','Hit_rr2'][(k+u)%2],.2 if u==0 else .12),1,.35,.3)
        if k%2: b.dat(t+2.5*P,fx('sleigh','Hit_rr2',.07),1,.35,.3)
        if k%8==0: b.dat(t,fx('tri','Triangle1_Hit_v1',.1),1,.45,.5)
        if k%8==7: b.dat(t+3*P-1.45,fx('cym','cresc_1.5s',.1,1,0,2.6),1,-.3,.4)
    return b
def catcanh(): # cất cánh
    P=60/150; b=Ban(13.5,'sanh'); t=.15; b.dat(0,fx('timp','Timpani2_Roll',.5,1,0,16*P+.3,1.5,.2),.55,.1,.5); b.dat(16*P-3.4+t,fx('cym','cresc_4s',.4,1.1),1,-.2,.5)
    for k in range(16): b.dat(t+k*P,fx('sleigh',['Hit_rr1','Hit_rr2'][k%2],.1+.008*k),1,.35,.3)
    o='E4 G4 C5 G4 '*4; X=[('C5','G4','E4'),('D5','G4','E4'),('E5','B4','G4'),('F#5','C5','A4')]
    for k in range(8):
        a=[['G4','C5','E5','C5'],['G4','D5','E5','D5'],['A4','C5','E5','C5'],['A4','C5','F#5','C5'],['B4','D5','G5','D5'],['B4','E5','G5','E5'],['C5','F5','A5','F5'],['D5','F5','B5','F5']][k]
        for i,n in enumerate(a*2): b.dat(t+(k*2+i*.25)*P,tieng('vlnf' if k>3 else 'vln',n,.23*P,.5+.04*k,att=.012,rel=.09),.6,-.35,.4)
    b.choi('horn','E4:1 E4:1 E4:2 | E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.5 D4:.5 | E4:2 D4:1 G4:1',t,P,.78,.7,lien=.93,vv=[.75,.85,1,1.15]); b.choi('glock','E6:1 E6:1 E6:2 | E6:1 E6:1 E6:2 | E6:1 G6:1 C6:1.5 D6:.5 | E6:2 D6:1 G6:1',t,P,.45,.6); b.choi('vcf','C3+G3:4 | A2+E3:4 | F2+C3:2 D3+F#2:2 | G2+D3:4',t,P,.6,.75,att=.06,rel=.3,vv=[.7,1.1]); b.choi('cb','C2:4 A1:4 F1:2 F#1:2 G1:4',t,P,.55,.5,att=.05,rel=.3,vv=[.7,1.1])
    for i in range(28): b.dat(t+14*P+i*.028,tieng('harp',['C','D','E','F#','G','A','B'][i%7]+str(3+i//7),.8,.5,rel=.5),.75,-.4+.03*i,.5)
    Q=t+16*P; b.dat(Q,fx('bd','v5',.5),1,0,.6); b.dat(Q,fx('mark','asc1',.3),1,.3,.6); b.dat(Q,tieng('tub','C5',None,.7),1,.15,.6); b.dat(Q+.5,tieng('tub','G5',None,.5),.8,-.15,.6); b.dat(Q+1,tieng('tub','E5',None,.5),.8,.15,.6)
    b.choi('vlnf','G5+C6:3 A5+D6:1 B5+E6:6',Q,P,.72,.85,att=.04,rel=1.8,hinh=[1,.85,.7]); b.choi('vla','E4+G4:3 F#4+A4:1 G4+C5:6',Q,P,.66,.8,att=.05,rel=1.8,hinh=[1,.85,.7]); b.choi('vcf','C3+G3:4 C3+G3:6',Q,P,.68,.8,att=.04,rel=2,hinh=[1,.85,.7]); b.choi('cb','C2:10',Q,P,.62,.5,rel=2); b.choi('horn','C4:1 G4:2 E4:1 | G4:6',Q,P,.75,.65,lien=1,rel=1.4); b.choi('sao','E6:.5 G6:.5 E6:.5 C6:.5 G6:1 F#6:1 | G6:6',Q,P,.6,.42,rel=1.2); xuat('catcanh',chot(vien(b.ra(1.05),0,2.4),-15.5),144)
if __name__=='__main__':
    if len(sys.argv)>1: catcanh(); sys.exit()
    S={'pho-nen':(nen(),0),'pho-lac':(lac(),1),'pho-cuu':(cuu(),1),'pho-cho':(cho(),1),'pho-chuot':(chuot(),1),'pho-du':(du(),0)}; Y={k:b.ra(.9) for k,(b,_) in S.items()}
    for k in Y: Y[k]=signal.sosfilt(signal.butter(2,45,'high',fs=SR,output='sos'),np.concatenate([Y[k]]*2),axis=0)[len(Y[k]):]
    dich={'pho-nen':-21.5,'pho-lac':-22.5,'pho-cuu':-24.5,'pho-cho':-25,'pho-chuot':-26,'pho-du':-20.5}
    for k in Y: Y[k]=Y[k]*10**((dich[k]-lufs(Y[k]))/20)
    s=sum(Y.values()); print('cả dàn LUFS %.1f đỉnh %.2f'%(lufs(s),np.abs(s).max())); 
    for k in Y: xuat(k,np.clip(Y[k],-.98,.98).astype(np.float32),64 if S[k][1] else 112,S[k][1],vong=1)
    xuat('thu-pho',chot(np.concatenate([s]).astype(np.float32),-17,canh=0),112); print('vòng',T); catcanh()
