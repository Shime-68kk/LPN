# TIẾNG NỀN CẢNH ĐUA XE TRƯỢT: vó phi trên tuyết + lục lạc cương, tàu hơi nước, sóng mực. Cả ba quay vòng liền mạch,
# hai vòng đầu đúng 16 phách của "Jingle Bells" (0,50003 giây một phách) nên khớp nhịp nhạc. Chạy: ~/lpn-xuong/venv/bin/python dua.py
from dan import *
P=.50003; D=16*P; g=np.random.default_rng(16)
eq=lambda y,a=None,z=None: signal.sosfilt(signal.butter(2,[a,z] if a and z else (a or z),'band' if a and z else ('high' if a else 'low'),fs=SR,output='sos'),y,axis=0).astype(np.float32)
tuyet=[tep(f,den=.42,cao=110,ra=.14) for f in ('369777','369778','369779','384423')]
# ---- vó phi: mỗi phách một sải, chân chạm liền ba tiếng, ba con lạc đà lệch nhau một chút, chó và cừu nhẹ hơn ----
b=Ban(D,'pho',vong=1); bd=eq(fx('bd','v2',1),None,190); bd=vien(bd[:int(.26*SR)],0,.18)
for k in range(16):
    for con,(tre,to,cao,pan) in enumerate(((.0,.8,1.0,.05),(-.055,.55,1.09,.18),(-.11,.42,1.17,.3))):
        for i,(u,v) in enumerate(((0,1),(.2,.62),(.38,.8))):
            t=(k+u)*P+tre+g.normal(0,.006); q=doc(bd,np.arange(int(len(bd)/cao/1.35))*cao*1.35); b.dat(t,q,to*v*.62*g.uniform(.85,1.1),pan,.12); s=tuyet[g.integers(4)]; r=g.uniform(1.15,1.5); b.dat(t-.004,doc(s,np.arange(int(len(s)/r))*r)[:int(.17*SR)]*np.linspace(1,0,int(.17*SR))[:,None]**1.4,to*v*.5*g.uniform(.7,1.1),pan+g.uniform(-.1,.1),.14)
    for u in (.08,.3,.55,.78): s=tuyet[g.integers(3)]; b.dat((k+u)*P+g.normal(0,.01),doc(s,np.arange(int(len(s)/2.0))*2.0)[:int(.09*SR)]*np.linspace(1,0,int(.09*SR))[:,None],.16*g.uniform(.6,1.1),.42+g.uniform(-.1,.1),.1)
    # lục lạc trên dây cương: phách mạnh rung đủ, phách nhẹ rung khẽ
    b.dat(k*P+.012,fx('sleigh','Hit_rr1' if k%2==0 else 'Hit_rr2',1,1.0+.02*g.normal(),0,.5,0,.24),(.5 if k%4==0 else .36 if k%2==0 else .24)*g.uniform(.9,1.1),.1,.2); b.dat((k+.5)*P+.012,fx('sleigh','sleighbell2_hit_2',1,1.12,0,.34,0,.2),.17*g.uniform(.8,1.1),.22,.2)
n=b.n; w=eq(tep('117136',tu=14,den=14+D+1.2),1700,6800); x=int(1.0*SR); a=w[:n].copy(); u=np.linspace(0,1,x)[:,None]; a[:x]=a[:x]*np.sqrt(u)+w[n:n+x]*np.sqrt(1-u); t=np.arange(n)/SR/P; a*=(.36+.64*np.abs(np.sin(np.pi*t))**2)[:,None]; a/=np.abs(a).max(); b.dat(0,a,.3,-.25,.08) # càng xe rẽ tuyết
y=chot(b.ra(.6),-23,vong=1,canh=0,nen=1.7,tran=.7); xuat('phi',y,96,0,vong=1)
# ---- tàu hơi nước: phì phò theo nửa phách, bánh sắt gõ mối ray ----
b=Ban(D,'troi',vong=1); hoi=eq(tep('117136',tu=2,den=22),240,3600); cl=fx('wood','click_ff',.8,.5,0,.2,0,.15)
for k in range(32):
    i=int(g.uniform(0,18)*SR); L=int(.3*SR); e=np.interp(np.arange(L)/SR,[0,.018,.07,.3],[0,1,.42,0])[:,None]; q=hoi[i:i+L]*e; q=q/(np.abs(q).max()+1e-6); b.dat(k*P/2,q,(1 if k%4==0 else .56 if k%2==0 else .68)*.7,0,.3)
    if k%4 in(0,1): b.dat(k*P/2+(.05 if k%4==0 else -.09),eq(cl,None,900),.5,.1,.3)
r=eq(tep('117136',tu=24,den=24+D+1.2),45,210); x=int(1.0*SR); a=r[:n].copy(); a[:x]=a[:x]*np.sqrt(u)+r[n:n+x]*np.sqrt(1-u); b.dat(0,a/np.abs(a).max(),.5,0,.1)
y=chot(b.ra(.7),-25,vong=1,canh=0,nen=1.4,tran=.7); xuat('tau',y,80,0,vong=1)
# ---- sóng mực: ầm ầm trầm, giấy và nước cuộn, tim đập chậm ----
D2=9.0; b=Ban(D2,'hang',vong=1); n2=b.n; r=eq(tep('117136',tu=30,den=30+D2+1.6),38,260); x=int(1.5*SR); u2=np.linspace(0,1,x)[:,None]; a=r[:n2].copy(); a[:x]=a[:x]*np.sqrt(u2)+r[n2:n2+x]*np.sqrt(1-u2); t=np.arange(n2)/SR; a*=(.62+.38*np.sin(2*np.pi*t/4.5))[:,None]; b.dat(0,a/np.abs(a).max(),1,-.15,.2)
for k in range(9): s=tep(('384423','369777','395258')[k%3],den=.9,thap=1500,ra=.4); q=.34+.1*g.random(); b.dat(k*1.0+g.uniform(-.2,.2),doc(s,np.arange(int(len(s)/q))*q),.42*g.uniform(.7,1.1),g.uniform(-.5,.3),.35)
for k in range(6):
    for tt,q in((0,1),(.27,.7)): b.dat(k*1.5+tt,eq(fx('bd','v2',1,.72),None,72),.9*q,-.1,.25)
for k in range(5): s=tep('119128',cao=300,toc=.5,ra=.5); b.dat(g.uniform(0,D2),s,.13,g.uniform(-.6,.2),.4)
y=chot(b.ra(.8),-23,vong=1,canh=0,nen=1.6,tran=.75); xuat('songmuc',y,80,0,vong=1)
