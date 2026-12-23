# TIẾNG TRẢ LỜI ĐÚNG: bốn nấc, mỗi nấc là câu nhạc kế tiếp của "Jingle Bells" (Pierpont 1857, hết bản quyền) — càng đúng dàn nhạc càng đầy.
from dan import *
P=60/132
def nen(): return Ban(5.2,'sanh')
# 1. "mi mi mi": đàn hạc rải, chuông nhỏ, dây gảy, dây kéo đỡ dưới (Đô thêm chín)
def dung1():
    b=nen(); t=.05; b.choi('harp','C3+G3+D4+E4+G4+C5+E5+G5',t,P,.55,1.1,rai=.045); 
    for i,u in enumerate((0,1,2)): b.dat(t+.32+u*P,tieng('glock','E6',None,.42+.1*i),.75,.18,.6); b.dat(t+.32+u*P,tieng('chime','E5',None,.5+.12*i),.8,-.12,.6); b.dat(t+.32+u*P,tieng('vlnp','E5',None,.6),.7,-.35,.45); b.dat(t+.32+u*P,tieng('vlnp','C5' if i<2 else 'G5',None,.45),.6,-.3,.45)
    b.choi('vln','G4+D5+E5:4',t+.3,P,.42,.8,att=.5,rel=1.5,hinh=[.35,.8,1,.7,.35]); b.choi('vla','C4+E4:4',t+.3,P,.4,.7,att=.5,rel=1.5,hinh=[.35,.8,1,.7,.35]); b.dat(t+.32,tieng('cbp','C2',None,.55),.9,.3,.35)
    b.dat(t+.32+2*P,fx('mark','fastAsc1',.16,1.1),1,.35,.7); xuat('dung1',chot(vien(b.ra(1.1),0,1.2),-18.5),112)
# 2. "mi mi mi" lần hai: La thứ chín → Fa trưởng bảy, sáo + clarinet đôi, dây lên
def dung2():
    b=nen(); t=.05; b.choi('harp','A2+E3+B3+C4+E4+G4+B4+E5',t,P,.58,1.1,rai=.04)
    for i,u in enumerate((0,1,2)): b.dat(t+.3+u*P,tieng('glock','E6',None,.45+.12*i),.75,.2,.6); b.dat(t+.3+u*P,tieng('chime','C6' if i<2 else 'A5',None,.5),.6,-.15,.6); b.dat(t+.3+u*P,tieng('vlnp','E5',None,.65),.7,-.35,.45); b.dat(t+.3+u*P,tieng('vcp',['A3','G3','F3'][i],None,.6),.8,.3,.4)
    b.choi('sao','E5:.9 E5:.9 E5:3.4*1.1',t+.3,P,.55,.62,hinh=[.8,1,.95,.7]); b.choi('cla','C5:.9 B4:.9 A4:3.4',t+.3,P,.5,.55,hinh=[.8,1,.95,.7])
    b.choi('vln','G4+B4:2 A4+C5+E5:3.4',t+.3,P,.5,.8,att=.25,rel=1.5,hinh=[.6,1,.9,.5]); b.choi('vc','A2+E3:2 F2+C3+A3:3.4',t+.3,P,.48,.8,att=.2,rel=1.5,hinh=[.6,1,.9,.5]); b.dat(t+.3,tieng('cbp','A1',None,.6),.9,.3,.35); b.dat(t+.3+2*P,tieng('cbp','F1',None,.65),.95,.3,.35)
    b.dat(t+.3+2*P,fx('tri','Triangle1_Hit_v1',.14),1,.4,.6); b.dat(t+.3+2*P,fx('btree','Stroke_4',.13),1,.3,.7); xuat('dung2',chot(vien(b.ra(1.1),0,1.2),-18),112)
# 3. "mi sol đô rê mi": kèn cor mở lời, đàn hạc chạy, dây dâng, về Đô
def dung3():
    b=Ban(6.2,'sanh'); t=.05; g=['F2','C3','A3','C4','E4','G4','A4','C5','E5','G5','A5','C6']
    for i,n in enumerate(g): b.dat(t+i*.034,tieng('harp',n,4*P+.25-i*.034 if i<7 else None,.42+.02*i,rel=.5),.9,-.3+.04*i,.5)
    t+=.36; m='E5:1 G5:1 C5:1.5 D5:.5 E5:4*1.1'; b.choi('glock','E6:1 G6:1 C6:1.5 D6:.5 E6:4',t,P,.5,.75); b.choi('horn','E4:1 G4:1 C4:1.5 D4:.5 E4:3.4',t,P,.55,.62,lien=1.04,hinh=[.85,1,.95,.8]); b.choi('sao',m,t,P,.6,.6,lien=1.02,hinh=[.8,1,.95,.75]); b.choi('vln',m,t,P,.6,.8,lien=1.06,att=.07,rel=.9,hinh=[.8,1,.95,.8])
    b.choi('vla','C4+A4:2 B3+F4:2 C4+G4:4',t,P,.55,.8,att=.15,rel=1.4,hinh=[.6,1,.8]); b.choi('vc','F2+C3:2 G2+D3:2 C3+G3+E4:4',t,P,.6,.9,att=.12,rel=1.4,hinh=[.7,1,.75]); b.choi('cbp','F1:1 F2:1 G1:1 G2:1 C2:4',t,P,.65,.75,tat=1,rel=.25); b.choi('vlnp','A4+C5:1 A4+C5:1 F4+B4:1 F4+B4:1 E5+G5:4',t,P,.5,.6,tat=1,rel=.2)
    b.dat(t+4*P-1.45,fx('cym','cresc_1.5s',.2),1,.3,.5); b.dat(t+4*P,fx('mark','asc1',.17),1,.35,.7); b.dat(t+4*P,tieng('chime','C6',None,.6),.6,-.2,.6); b.dat(t+4*P+.12,tieng('chime','G6',None,.5),.5,.2,.6); xuat('dung3',chot(vien(b.ra(1.1),0,1.4),-17),112)
# 4. trọn câu "fa fa fa fa · fa mi mi mi mi · sol sol fa rê · đô": cả dàn, trống định âm, chuông lớn
def dung4():
    P=60/144; b=Ban(9.4,'sanh'); t=.35; b.dat(0,fx('mark','fastAsc1',.2,1.2),1,-.3,.6); b.dat(0,fx('cym','cresc_1.5s',.1,3.2),1,.3,.4)
    m='F5:1 F5:1 F5:1.5 F5:.5 | F5:1 E5:1 E5:1 E5:.5 E5:.5 | G5:1 G5:1 F5:1 D5:1 | C5:5*1.15'; m6=m.replace('5:','6:'); h='F4:1 F4:1 F4:1.5 F4:.5 | F4:1 E4:1 E4:1 E4:.5 E4:.5 | G4:1 G4:1 F4:1 D4:1 | C4:4.4*1.1'
    b.choi('vlnf',m,t,P,.68,.8,lien=.92,att=.03,rel=.5,vv=[.8,.9,1,1.1]); b.choi('vln',m6,t,P,.55,.45,lien=.95,att=.04,rel=.6); b.choi('horn',h,t,P,.7,.66,lien=.95,vv=[.8,.9,1.05,1.1]); b.choi('glock',m6,t,P,.5,.62); b.choi('sao',m6,t,P,.55,.42,lien=.9)
    b.choi('vla','A4+C5:2 Ab4+C5:2 | G4+C5:2 G4+C#5:2 | A4+C5:2 G4+B4:2 | E4+G4:4.6',t,P,.62,.8,att=.08,rel=1.2); b.choi('vcf','F3+C4:2 F3+C4:2 | G3+E4:2 A3+E4:2 | D3+A3:2 G3+D4:2 | C3+G3+E4:4.6',t,P,.62,.8,att=.08,rel=1.4); b.choi('cb','F1:2 Ab1:2 | G1:2 A1:2 | D2:2 G1:2 | C2:4.6',t,P,.62,.5,att=.05,rel=1.2); b.choi('cbp','F2:1 F2:1 Ab2:1 Ab2:1 | G2:1 G2:1 A2:1 A2:1 | D2:1 D2:1 G2:1 B1:1 | C2:4',t,P,.7,.6,tat=1,rel=.2); b.choi('tuba','.:4 .:4 D2:2 G1:2 | C2:4',t,P,.6,.4,lien=.96)
    for i in range(12): b.dat(t+i*P,fx('sleigh',['Hit_rr1','Hit_rr2'][i%2],.17 if i%2 else .22),1,.35,.35)
    T=t+12*P; r=fx('timp','Timpani2_Roll',.62,2**(.0/12),0,2.2,1.3,.12); b.dat(T-2.05,r,.5,.1,.5); b.dat(T-1.9,fx('cym','cresc_2s',.34),1,-.2,.5); b.dat(T,fx('bd','v5',.5),1,.05,.5); b.dat(T,tieng('tub','C5',None,.62),1.1,.15,.6); b.dat(T+.02,tieng('tub','G5',None,.4),.8,-.15,.6); b.dat(T,fx('mark','asc1',.22),1,.3,.6)
    for i,n in enumerate(['C3','E3','G3','C4','E4','G4','C5','E5','G5','C6','E6','G6','C7']): b.dat(T+.05+i*.042,tieng('harp',n,None,.62),.9,-.35+.05*i,.55)
    for i,(u,n) in enumerate(((0,'C6'),(1,'E6'),(2,'G6'),(3.5,'C7'))): b.dat(T+.5+u*.2,tieng('glock',n,None,.5),.6,.2-.1*i,.65)
    xuat('dung4',chot(vien(b.ra(1.05),0,2),-15.5),128)
# chưa đúng: không chê, chỉ nghiêng đầu — clarinet trầm + fagot rơi nửa cung, dây gảy khẽ
def sai():
    b=Ban(2.6,'nho'); P=.23; b.choi('cla','E4:1 Eb4:1 D4:2.6',.04,P,.5,.7,lien=.95,hinh=[.7,1,.8,.5]); b.choi('fag','C3:1 B2:1 Bb2:2.6',.04,P,.5,.7,lien=.95,hinh=[.7,1,.8,.5]); b.choi('vcp','A2:1 .:1 E2:2',.04,P,.55,.8); b.dat(.04+2*P,fx('wood','click_pp_rr1',.2),1,.2,.5); xuat('sai',chot(vien(b.ra(.9),0,.6),-21),96)
if __name__=='__main__':
    import sys
    for f in (sys.argv[1:] or ['dung1','dung2','dung3','dung4','sai']): globals()[f]()
