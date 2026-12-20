# Trilha original sintetizada (sem direitos autorais): 120 BPM, pop/house leve, ~21 s
import numpy as np, wave, sys
SR=44100; BPM=120; B=60/BPM; DUR=float(sys.argv[2]) if len(sys.argv)>2 else 21
N=int(SR*DUR); L=np.zeros(N); R=np.zeros(N)
def add(sig,t,pan=0.):
    i=int(t*SR); j=min(N,i+len(sig))
    if i>=N: return
    L[i:j]+=sig[:j-i]*(1-max(pan,0)); R[i:j]+=sig[:j-i]*(1+min(pan,0))
def env(n,a=.005,r=.2):
    t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
def kick():
    n=int(.35*SR);t=np.arange(n)/SR;f=50+110*np.exp(-t*30)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)*.95
def hat(o=False):
    n=int((.18 if o else .05)*SR);return np.random.randn(n)*np.exp(-np.arange(n)/SR/(.06 if o else .012))*.13
def clap():
    n=int(.22*SR);x=np.random.randn(n)*np.exp(-np.arange(n)/SR/.05)*.32
    return np.convolve(x,np.ones(8)/8,'same')
def tone(f,d,vol=.2,wave_='saw',r=.25):
    n=int(d*SR);t=np.arange(n)/SR
    if wave_=='saw': s=sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,7))
    elif wave_=='sq': s=sum(np.sin(2*np.pi*f*k*t)/k for k in (1,3,5))
    else: s=np.sin(2*np.pi*f*t)
    return s*env(n,.01,r)*vol
SH=int(sys.argv[3]) if len(sys.argv)>3 else 0
np.random.seed(SH+7)
n2f=lambda m:440*2**((m+SH-69)/12)
# progressão I–V–vi–IV em Dó (C G Am F), animada
prog=[[60,64,67],[55,59,62,67],[57,60,64],[53,57,60,65]]
bass=[36,43,45,41]
beats=int(DUR/B)
for b in range(beats):
    t=b*B; bar=b//4; ch=prog[bar%4]
    intro=b<4
    add(kick(),t) if not intro or b%2==0 else None
    if not intro and b%2==1: add(clap(),t,.1)
    add(hat(),t+B/2,-.3); add(hat(),t+B/4,.3) if not intro else None
    if b%4==3: add(hat(True),t+3*B/4,.2)
    if not intro:
        add(tone(n2f(bass[bar%4]),B*.45,.32,'sq',.12),t+B/2)
        add(tone(n2f(bass[bar%4]),B*.3,.25,'sq',.1),t)
    # acordes "pluck" em contratempo
    for m in ch: add(tone(n2f(m+12),B*.4,.05,'saw',.09),t+B/2,(m%3-1)*.4)
    # melodia simples no 2º tempo de cada compasso
    if not intro and b%4 in (0,2):
        mel=[72,76,74,79,72,77,76,74][(b//2)%8]
        add(tone(n2f(mel),B*.9,.07,'sin',.3),t,.15)
# "riser" antes do cartão final (ruído subindo)
mix=np.stack([L,R],1)
fade=int(1.2*SR); mix[-fade:]*=np.linspace(1,0,fade)[:,None]; mix[:int(.05*SR)]*=np.linspace(0,1,int(.05*SR))[:,None]
mix=np.tanh(mix*1.3)/np.tanh(1.3)*0.85
with wave.open(sys.argv[1],'w') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
print('ok',sys.argv[1])
