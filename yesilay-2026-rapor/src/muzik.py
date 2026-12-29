# Özgün müzik + efekt sentezi (telifsiz, tamamen koddan üretilir). Kullanım: python3 muzik.py çıktı.wav
import sys, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR=48000; DUR=56.0; N=int(SR*DUR); rs=np.random.RandomState(4)
bus={k:np.zeros((N,2)) for k in ('drum','bass','mus','fx')}; send=np.zeros((N,2))
def add(b,x,t,g=1.,pan=0.,rev=0.):
    i=int(round(t*SR)); 
    if i>=N: return
    if i<0: x=x[-i:]; i=0
    x=x[:N-i]; st=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*1.414*g if x.ndim==1 else x*g
    bus[b][i:i+len(st)]+=st
    if rev: send[i:i+len(st)]+=st*rev
T=lambda d:np.arange(int(SR*d))/SR
def flt(x,f,k='low',o=2): return sosfilt(butter(o,np.clip(np.array(f)/(SR/2),1e-4,.99),k,output='sos'),x,axis=0)
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(t/max(a,1e-4),1)*np.exp(-np.maximum(t-a,0)/d)
noise=lambda d:rs.randn(int(SR*d))
hz=lambda m:440*2**((m-69)/12)
def saw(f,d,det=0): # bant sınırlı testere
    t=T(d); ph=(f*(1+det)*t+rs.rand())%1; dt=f/SR; x=2*ph-1
    a=ph<dt; u=ph[a]/dt; x[a]-=u+u-u*u-1; b=ph>1-dt; u=(ph[b]-1)/dt; x[b]-=u*u+u+u+1; return x
# --- davul ---
def kick(p=1.): t=T(.42); f=46+150*np.exp(-t*34); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8.5); x[:240]+=noise(.005)*np.linspace(.5,0,240); return np.tanh(x*2.1*p)*.85
def clap(): 
    x=np.zeros(int(SR*.32)); 
    for o in (0,.011,.022): i=int(o*SR); n=noise(.33)[:len(x)-i]; x[i:]+=n*np.exp(-np.arange(len(n))/SR*(60 if o<.02 else 17))
    return flt(x,[900,7500],'band')*.9
def hat(o=False): d=.26 if o else .055; n=noise(d); return flt(n,7800,'high',4)*np.exp(-T(d)*(13 if o else 75))*.5
def shaker(): d=.09; return flt(noise(d),[4500,11000],'band')*np.sin(np.pi*np.arange(int(SR*d))/(SR*d))**2*.5
def tom(f): t=T(.5); g=f*(1+.9*np.exp(-t*26)); return np.tanh(np.sin(2*np.pi*np.cumsum(g)/SR)*np.exp(-t*7)*1.7)+flt(noise(.5),2500)*np.exp(-t*50)*.4
def boom(d=1.6): t=T(d); f=34+90*np.exp(-t*9); return np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.6)*1.9)*.9+flt(noise(d),900)*np.exp(-t*9)*.5
def crash(d=2.2): return flt(noise(d),4200,'high')*np.exp(-T(d)*2.6)*.3
def whoosh(d,up=True,lo=300,hi=7000):
    n=noise(d); t=np.linspace(0,1,len(n)); out=np.zeros_like(n); K=14
    for k in range(K): # süpürülen bant
        fc=lo*(hi/lo)**(k/(K-1)); w=np.exp(-((t if up else 1-t)-k/(K-1))**2/.012); out+=flt(n,[fc*.7,min(fc*1.4,20000)],'band')*w
    return out*np.sin(np.pi*np.clip(t,0,1))**.7*1.1
def riser(d): t=np.linspace(0,1,int(SR*d)); n=flt(noise(d),2500,'high')*t**2.4*.34; f=220*2**(t*2); s=np.sin(2*np.pi*np.cumsum(f)/SR)*t**2*.16; return n+s
def blip(f,d=.07): t=T(d); return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*45)*.4
def bell(f,d=1.4): t=T(d); return sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*k)*a for r,k,a in ((1,3,1),(2.76,5,.5),(5.4,8,.28),(8.9,13,.12)))*.4
# bağlama benzeri tel (Karplus–Strong, çift tel)
def tel(m,d=.9,br=None,damp=None):
    br=br or np.clip(.5-(m-57)*.014,.12,.5); damp=damp or np.clip(.9965+(m-57)*.00009,.99,.9992)
    out=np.zeros(int(SR*d))
    for det in (1.,1.004,2.003):
        P=SR/(hz(m)*det); L=int(P); fr=P-L; b=flt(rs.randn(L),min(9000,2500+hz(m)*8)); b-=b.mean(); y=np.zeros(len(out)+L+2); y[1:L+1]=b
        n=len(out); i=0
        while i<n: # blok blok geri besleme
            j=min(n,i+L-2); s=np.arange(i+L+1,j+L+1); a=y[s-L]*(1-fr)+y[s-L-1]*fr; c=y[s-L-1]*(1-fr)+y[np.maximum(s-L-2,0)]*fr; y[s]=damp*((1-br*.5)*a+br*.5*c); i=j
        out+=y[L+1:L+1+n]*(.35 if det>1.5 else .6)
    out*=np.minimum(np.arange(len(out))/60,1)*np.minimum((len(out)-np.arange(len(out)))/2000,1); return out/np.max(np.abs(out))*.6
def stab(ms,d=.3,cut=3200): x=sum(saw(hz(m),d,k) for m in ms for k in (-.004,.004)); return flt(x,cut)*env(len(x),.004,d*.42)*.12
def pad(ms,d): 
    L=sum(saw(hz(m),d,-.003) for m in ms); R=sum(saw(hz(m),d,.003) for m in ms); x=flt(np.stack([L,R],1),900); n=len(x); e=np.minimum(np.arange(n)/(SR*.5),1)*np.minimum((n-np.arange(n))/(SR*.5),1); return x*e[:,None]*.07
def bas(m,d,cut=520): x=saw(hz(m),d)*.55+np.sin(2*np.pi*hz(m-12 if m>40 else m)*T(d))*.75; return flt(x,cut)*np.minimum(np.arange(len(x))/150,1)*np.minimum((len(x)-np.arange(len(x)))/900,1)*np.exp(-T(d)*1.2)
B=.5
CH={'Am':([57,60,64,69],33),'F':([57,60,65,69],29),'C':([55,60,64,67],36),'G':([55,59,62,67],31),'Dm':([57,62,65,69],38),'E':([56,59,64,68],28)}
PROG=['Am','F','C','G']; chord=lambda t:CH[PROG[int(t//2)%4]]
kicks=[]
def K(t,g=1.): add('drum',kick(),t,.95*g); kicks.append(t)
RIFF=[(0,69),(.25,72),(.5,74),(.75,76),(1,74),(1.25,72),(1.5,74),(1.75,71)]; RIFF2=[(0,76),(.375,74),(.75,72),(1,74),(1.375,72),(1.75,69)]
def riff(t0,R,g=.5,up=0,pan=.18):
    for o,m in R: add('mus',tel(m+up,.7),t0+o,g*(1.12 if o%.5==0 else .85),pan*(-1 if int(o*4)%2 else 1),.28)
def groove(a,b,lvl=2,bassline=True,h=1):
    t=a
    while t<b-1e-6:
        bt=round((t-a)/B); K(t) if lvl>=2 or bt%4 in (0,) else None
        if lvl==1 and bt%4==2: pass
        if bt%2==1: add('drum',clap(),t,.62,0,.12)
        if h: 
            add('drum',hat(),t,.4,.25); add('drum',hat(lvl>=3),t+.25,.62 if lvl<3 else .5,-.2); add('drum',hat(),t+.125,.2,.35); add('drum',hat(),t+.375,.28,-.35)
        if lvl>=2 and bt%4==3: K(t+.375,.7)
        if bassline:
            r=chord(t)[1]
            for o,k in ((0,0),(.25,12),(.375,0)) if bt%2==0 else ((.125,0),(.25,0),(.375,7 if bt%4==3 else 12)): add('bass',bas(r+k,.13 if o else .2),t+o,.62)
        if lvl>=2 and bt%2==0: add('mus',stab(chord(t)[0]),t+.25,.62 if lvl<3 else .8,0,.2)
        t+=B
def pads(a,b,g=1.):
    t=a
    while t<b-1e-6: d=min(2,b-t); add('mus',pad(chord(t)[0],d+.35),t,g,0,.25); t+=2
# ===== Düzenleme (sahnelere kilitli) =====
add('fx',boom(1.4),0,.75,0,.2); add('fx',crash(1.2),0,.25)
for i in range(4): add('drum',hat(),i*.5,.5); add('drum',hat(),i*.5+.25,.3)
riff(0,[(0,57),(.5,64),(.75,69),(1.25,72),(1.5,71)],.6); add('fx',riser(1.4),.55,.7)
for i,t in enumerate((2,2.25,2.5,2.75)): add('drum',tom([70,82,98,117][i]),t,.7,[-.3,.3,-.15,.15][i],.15); add('fx',whoosh(.22),t-.1,.45,[.5,-.5,.3,-.3][i])
add('fx',whoosh(.6),2.92,.8); 
for t,ms in ((3.35,[45,57,64]),(3.6,[45,60,69]),(3.85,[45,64,72,76])): K(t); add('drum',clap(),t,.55,0,.3); add('mus',stab([m+12 for m in ms],.4,4200),t,1.2,0,.35)
add('fx',crash(),3.85,.6); add('fx',whoosh(.5,False),4.5,.8); add('fx',boom(2),5.0,1.,0,.3); pads(5,8,1.3)
for i,m in enumerate((69,72,76,81,84)): add('mus',bell(hz(m)),5.6+i*.125,.22,(-1)**i*.4,.6)
riff(6,RIFF,.42); add('fx',riser(1.3),6.7,.9)
for i in range(6): add('drum',clap(),7.25+i*.125,.12+.06*i)
# Mart
add('fx',crash(),8,.7); groove(8,11,1); riff(8,RIFF,.6); riff(10,RIFF2[:4],.55); pads(8,14,.6)
for i in range(14): add('fx',bell(hz([69,72,74,76,79,81,84][i%7]+(12 if i>6 else 0)),.6),8.6+i*.14,.1,rs.rand()*1.4-.7,.5)
add('fx',whoosh(.75),10.3,.9)
K(11); K(11.75,.7); K(12); K(12.75,.7); K(13)
for i in range(24): add('drum',shaker(),11+i*.125,.55 if i%4==0 else .3,(-1)**i*.3)
for i in range(6): add('drum',clap(),11.5+i*.5,.5 if i%2==0 else 0,0,.12); add('drum',flt(noise(.09),700)*np.exp(-T(.09)*45),11+i*.5,.8,(-1)**i*.35)
for t in np.arange(11,14,.5): add('bass',bas(chord(t)[1],.32),t,.6)
riff(11,RIFF[4:],.5); riff(12,RIFF2,.6); add('fx',riser(.9),13.1,.8)
# Fest
add('fx',boom(1.2),14,.7); add('fx',crash(),14,.5); groove(14,17,2)
for t in (14.35,14.65,14.95): z=np.sign(np.sin(2*np.pi*100*T(.2)))*.2+flt(noise(.2),[2500,9000],'band')*.5; add('fx',z*(np.sin(2*np.pi*31*T(.2))>0)*np.exp(-T(.2)*7),t,.5,.2); add('mus',stab(chord(t)[0]+[81],.35,5000),t+.16,.9,0,.4)
riff(16,RIFF,.5); add('fx',riser(.8),16.2,.7); add('fx',crash(),17,.8); groove(17,20,3); riff(17,RIFF[4:],.7,0); riff(18,RIFF,.75); add('fx',boom(1),17.85,.6)
for t in np.arange(17,20,.5): add('fx',whoosh(.18),t-.06,.28,(-1)**int(t*2)*.6)
# Bisiklet
add('fx',whoosh(.5),19.75,.8); groove(20,22,2); riff(20,RIFF2,.6)
for i in range(44): add('fx',flt(noise(.012),3000,'high')*np.linspace(1,0,576),20.1+i*.034,.32,.3)
for t in (20.56,20.72): add('fx',bell(2350,.9),t,.42,.3,.3)
add('fx',whoosh(.5),21.5,.7,.5); groove(22,24,2); riff(22,RIFF,.55)
for i in range(60): add('fx',blip(hz([81,84,86,88,91,93][rs.randint(6)]),.03),22.1+i*.029,.07,rs.rand()*1.6-.8,.2)
add('fx',riser(.85),23.7,.9); add('fx',boom(1.6),24.55,1,0,.25); add('fx',crash(),24.55,.7); groove(24.5,26,3); riff(24.5,RIFF[:6],.7)
# Voleybol
add('fx',whoosh(.4),25.75,.7); groove(26,28,1); pads(26,28,.5)
for t,g in ((26.3,.7),(26.75,.7),(27.25,.6),(27.75,.6),(28,1.3)): add('fx',tom(190)[:9000]*np.linspace(1,0,9000),t,.62*g,0,.3); add('fx',flt(noise(.05),[800,5000],'band')*np.exp(-T(.05)*70),t,.8*g)
add('fx',riser(.9),27.1,.7); add('fx',whoosh(.5,False,200,5000),28.25,.9); add('fx',boom(1.5),28.7,1,0,.2)
for t in (29.25,29.75): add('fx',flt(noise(.06),[1200,6000],'band')*np.exp(-T(.06)*60),t,1.1); add('drum',tom(110),t+.05,.6); K(t)
ch=flt(noise(1.6),[500,3800],'band')*(1+.3*np.sin(2*np.pi*7*T(1.6)))*env(int(SR*1.6),.18,.55); add('fx',ch,29.75,.32,-.3,.3); add('fx',np.roll(ch,900),29.75,.32,.3,.3); add('fx',crash(),29.75,.8); groove(29.5,31,3); riff(29.75,[(0,76),(.125,79),(.25,81),(.5,84),(.75,81),(1,84)],.7)
# Bir tıkla başlar (kırılma)
add('fx',whoosh(.4,False),30.85,.7); add('bass',flt(saw(hz(33),1.1),260)*.5*np.minimum(np.arange(int(SR*1.1))/9000,1),31,.6)
for i in range(4): add('drum',hat(),31+i*.25,.4)
cl=np.zeros(4800); cl[:300]=noise(.00625)*np.linspace(1,0,300); cl[2600:2800]=noise(200/SR)*np.linspace(.6,0,200); add('fx',flt(cl,1500,'high'),32,1.6,0,.25); add('fx',boom(.8),32,.6)
tt=32.02
for i in range(64): 
    if tt<33.95: add('fx',blip(hz(70+(i*5)%24),.06),tt,.3,rs.rand()*1.6-.8,.12)
    tt+=.16+(.012-.16)*min(1,i/34)
add('fx',riser(1.85),32.1,1.); add('bass',flt(saw(hz(32),1.9,0)+saw(hz(33),1.9,.01),500)*np.linspace(.15,.6,int(SR*1.9)),32.05,.55); add('drum',kick(),33,1); add('fx',boom(1),33,.8)
add('fx',whoosh(.75),33.88,1.2); add('fx',boom(1.4),34.5,.9,0,.2); add('fx',crash(),34.5,.6); groove(34.5,36,2); riff(34.5,RIFF[:6],.6); add('drum',clap(),35.22,.9,0,.4); add('mus',stab([69,76,81],.3,5000),35.22,.9,0,.3)
# Yaşam Merkezi
add('fx',whoosh(.5),35.75,.8); pads(36,42,1.1); groove(36,38,1,True,1); riff(36,RIFF2,.5)
for i,t in enumerate((37.5,38,38.5,39)): add('drum',tom([82,98,110,131][i]),t,.9,[-.2,.3,-.3,.1][i],.25); add('mus',bell(hz([69,72,76,81][i]),1.2),t,.3,0,.5)
groove(38,42,2); add('mus',bell(hz(88),1.8),39.5,.4,0,.6); riff(40,RIFF,.65); add('fx',riser(1.6),40.4,1)
for i in range(8): add('drum',clap(),41+i*.125,.12+.06*i)
# Özet
for i in range(6): t=42+i*.5; K(t); add('drum',clap(),t,.7,0,.2); add('fx',whoosh(.16),t-.1,.5,(-1)**i*.5); add('mus',stab([m+(12 if i>3 else 0) for m in chord(t)[0]],.38,3000+i*500),t,1.25,0,.25); add('bass',bas(chord(t)[1],.4),t,.8); add('drum',hat(True),t+.25,.4)
add('fx',riser(1.4),43.6,.7); add('fx',boom(1.5),45,1,0,.2); add('fx',crash(),45,.9); groove(45,47,3); riff(45,RIFF,.8); add('fx',whoosh(.4),45.4,.7); add('drum',tom(98),45.65,.7)
# 115
add('fx',whoosh(.5,False),46.8,.7); pads(47,51,1.5); add('fx',boom(1.6),47,.5)
for t in (48,48.12,48.24,49,49.12,49.24,50,50.12,50.24): add('mus',bell(1318,.35),t,.2,-.2,.5); add('mus',bell(1661,.35),t+.03,.14,.2,.5)
riff(47,[(0,69),(.5,72),(1,76),(2,74),(2.5,72),(3,69)],.5); 
for t in np.arange(47,51,1): K(t,.6); add('bass',bas(chord(t)[1],.7,300),t,.6)
add('fx',riser(1.2),49.75,.8)
# Kapanış
add('fx',boom(2.2),51,1,0,.3); add('fx',crash(3),51,.8); groove(51,55,3); riff(51,RIFF[4:],.75); riff(52,RIFF,.75); riff(54,RIFF2[:4],.7)
add('fx',whoosh(.4),52,.4); K(55); add('fx',boom(1.),55,.8,0,.4); add('mus',stab([57,64,69,72,76],1.,4500),55,1.6,0,.7); add('mus',tel(69,1.,.4),55,.9,0,.6); add('mus',tel(57,1.,.4),55,.8,0,.6)
# ===== Miks =====
sc=np.ones(N)
for t in kicks: i=int(t*SR); n=int(.26*SR); m=min(n,N-i); sc[i:i+m]=np.minimum(sc[i:i+m],.25+.75*(np.arange(m)/n)**.8)
irn=int(SR*1.7); ir=rs.randn(irn,2)*np.exp(-np.arange(irn)/SR*3.6)[:,None]; ir=flt(flt(ir,6000),250,'high'); ir/=np.sqrt((ir**2).sum(0))
wet=np.stack([fftconvolve(send[:,k],ir[:,k])[:N] for k in (0,1)],1)
mix=bus['drum']*.8+bus['bass']*.62*sc[:,None]+bus['mus']*.95*(.35+.65*sc[:,None])+bus['fx']*.6+wet*.75
mix=flt(mix,28,'high'); mix/=np.percentile(np.abs(mix),99.7); mix=np.tanh(mix*.95)/np.tanh(1.2)
f=int(.6*SR); mix[-f:]*=np.linspace(1,0,f)[:,None]**1.5; mix[:48]*=np.linspace(0,1,48)[:,None]
mix/=np.max(np.abs(mix))/.94; wavfile.write(sys.argv[1],SR,(mix*32767).astype(np.int16)); print('ok',len(kicks),'kick')
