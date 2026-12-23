# CÚ ĐẤM CỦA DÀN NHẠC (cảnh đua): dam0 trúng đòn · dam1 đòn quyết định · hut nhạc bị hút mất (tiếng chạy ngược rồi cụt).   chạy: ~/lpn-xuong/venv/bin/python dam.py
from cao import *
def tram(b,t,f0,f1,d,g): n=int(d*SR); k=np.arange(n)/SR; f=f1+(f0-f1)*np.exp(-k*14); y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-k*(4.2/d)); y=np.tanh(y*1.8)*g; b.dat(t,np.stack([y,y],1).astype(np.float32),1,0,.15)
def dam0():
    b=Ban(1.6,'sanh'); tram(b,.0,150,46,.55,.8); b.dat(0,fx('bd','v7',.9),1,0,.35); b.dat(0,fx('timp','Timpani2_Roll',.3,1.05,0,.35,.0,.3),.8,.1,.4); b.dat(.004,fx('cym','hit_mp1',.2,1.1,0,.9,0,.7),1,-.2,.4); b.choi('tuba','F2:.3',0,1,.7,.7,att=.01,rel=.12); b.choi('horn','F3+C4:.25',0,1,.75,.6,att=.01,rel=.12); xuat('dam0',chot(vien(b.ra(.8),0,.6),-13,dich=(-6,-4,-5,-10,-15,-20)),112)
def dam1():
    b=Ban(4.6,'sanh'); tram(b,.0,170,40,1.1,1); no(b,0,1.05); dan_(b,0,1,.5,'F1+F2','F2+C3+A3','F3+A3+C4','A4+C5','F5+A5+C6','F3+A3+C4+F4',.85,.02,1.5,(1,.6,.3)); rai(b,'glock',.05,'F5 A5 C6 F6 A6 C7',.045,.3,.6,-.3,.4,.8); xuat('dam1',chot(vien(b.ra(1.05),0,2),-13.5,dich=(-7,-4,-4.5,-9,-14.5,-19)),128)
def hut():
    b=Ban(2.2,'sanh'); dan_(b,0,1,.5,'F1+F2','F2+C3+Ab3','F3+Ab3+C4','Ab4+C5','F5+Ab5+C6','F3+Ab3+C4+F4',.8,.02,1.0,(1,.6,.3)); b.dat(0,fx('cym','hit_f1',.3),1,0,.6); y=b.ra(1.1)[:int(1.5*SR)][::-1].copy(); y*=(np.linspace(.0,1,len(y))**2)[:,None]; xuat('hut',chot(y,-15),112)
dam0(); dam1(); hut()
