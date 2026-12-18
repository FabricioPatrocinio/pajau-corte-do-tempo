import math
from PIL import Image, ImageDraw
def H(s): return tuple(int(s[i:i+2],16) for i in(0,2,4))
W,HH,OX,OY=84,72,42,68
class F:
    def __init__(s): s.p={}
    def poly(s,pts,tons,lado=1,rim=True,larg=.5):
        # tons: sombra, base, luz, fio. lado=1: luz pela frente
        ys=[p[1] for p in pts]; rows={}
        for y in range(math.floor(min(ys)),math.ceil(max(ys))+1):
            xs=[]
            for (x0,y0),(x1,y1) in zip(pts,pts[1:]+pts[:1]):
                if (y0<=y+.01)!=(y1<=y+.01): xs.append(x0+(y+.01-y0)*(x1-x0)/(y1-y0))
            xs.sort()
            for a,b in zip(xs[::2],xs[1::2]):
                A,B=math.ceil(a-.5),math.floor(b+.5)
                for x in range(A,B+1):
                    t=(x-A)/max(1,B-A); t=t if lado>0 else 1-t
                    c=tons[3] if rim and x==(B if lado>0 else A) and B-A>1 else tons[2] if t>1-larg*.55 else tons[1] if t>.3 else tons[0]
                    s.p[(x,y)]=c
    def l(s,a,b,c,g=1):
        n=int(max(abs(b[0]-a[0]),abs(b[1]-a[1])))+1
        for i in range(n+1):
            x=a[0]+(b[0]-a[0])*i/n;y=a[1]+(b[1]-a[1])*i/n
            for k in range(g): s.p[(round(x)+k,round(y))]=c
    def px(s,c,*pts):
        for x,y in pts: s.p[(x,y)]=c
    def mapa(s,x,y,linhas,cor):
        for j,r in enumerate(linhas):
            for i,c in enumerate(r):
                if c!='.': s.p[(x+i,y+j)]=cor[c]
    def img(s):
        im=Image.new('RGBA',(W,HH));p=im.load()
        for (x,y),c in s.p.items():
            X,Y=x+OX,y+OY
            if 0<=X<W and 0<=Y<HH:p[X,Y]=c+(255,)
        return im
T=lambda *a:[H(c) for c in a]
PRETO=T('07070b','0d0d14','171823','4d5470'); PRETO_F=T('050508','08080d','0e0f16','1c1f2c')
SAP=T('050507','0a0a0e','15161d','7d86a0')
CAM=T('4d4c57','85838c','b3b0b4','d9d6d4'); CAM_F=T('33323c','4a4954','62606a','7d7b84')
PEL=T('4a3f46','7d6c70','a8979a','cdbfbe')
VER=T('3a0710','6e0d1b','a3162a','d02a3c')
ACO=H('aab4cc');ACO2=H('5a6380');BR=H('e6ecfa');COURO=H('1a151b');LAT=H('7a6238')
def pernas(f):
    # peso na perna de trás, vinco da calça, barra caindo no sapato
    f.poly([(1,-31),(5,-31),(8,-22),(9,-16),(11,-3),(8,-3),(5,-15),(2,-24)],PRETO_F)
    f.poly([(7,-3),(11,-3),(15,-1),(15,0),(7,0)],SAP)
    f.poly([(-4,-31),(3,-31),(2,-24),(-1,-16),(-4,-9),(-5,-3),(-8,-3),(-8,-10),(-5,-17)],PRETO)
    f.poly([(-9,-3),(-5,-3),(-1,-1),(-1,0),(-9,0)],SAP)
    f.l((-4,-27),(-4,-18),PRETO[0]); f.px(PRETO[0],(-1,-17),(-2,-16),(-3,-16),(-6,-5),(-5,-6),(8,-16),(7,-15))
def espada(f,x,y,a,n,cabo=9):
    c,s=math.cos(a),math.sin(a)
    for i in range(n):
        X,Y=x+c*i,y+s*i+math.sin(i/n*math.pi)*-1.2
        f.px(H('0a0b12'),(round(X),round(Y)+1)); f.px(H('3c4460') if i%9 else H('5c6688'),(round(X),round(Y)))
    for i in range(1,cabo+1): f.px(H('241c26') if i%2 else H('4a3d48'),(round(x-c*i),round(y-s*i))); f.px(COURO,(round(x-c*i),round(y-s*i)+1))
    for d in(-2,-1,0,1,2): f.px(LAT,(round(x-s*d),round(y+c*d)))
def mao(f,x,y): f.mapa(x,y,['ab.','abc','.bb'],{'a':PEL[1],'b':PEL[2],'c':PEL[3]})
CAB={'0':H('0b0b10'),'1':H('1b1c26'),'2':H('343848'),'3':H('6f7890'),'4':H('a9b3c8'),'5':H('dfe5f2'),
     's':PEL[2],'S':PEL[3],'p':PEL[1],'q':PEL[0],'@':H('a8e4ff'),'r':VER[2],'R':VER[3],'v':VER[1],'V':VER[0]}
def pescoco(f): f.poly([(0,-54),(4,-54),(4,-49),(-2,-49)],PEL,rim=False)
def A():   # O ENTERRADO: camisa suja, colete, pano no punho
    f=F(); espada(f,5,-29,2.62,36)
    f.poly([(3,-48),(6,-47),(8,-39),(9,-31),(6,-31),(4,-39)],CAM_F)
    pernas(f); pescoco(f)
    f.poly([(-5,-49),(4,-50),(7,-46),(5,-38),(4,-30),(-4,-30),(-4,-38),(-7,-46)],CAM)
    f.poly([(-4,-49),(0,-49),(4,-40),(5,-30),(-4,-30),(-5,-38),(-6,-45)],PRETO)
    f.l((2,-48),(5,-38),PRETO[1]);f.l((3,-38),(3,-35),PRETO[1]); f.px(PRETO[3],(2,-40),(3,-36),(3,-32))
    f.px(H('3c352f'),(4,-44),(5,-43),(5,-41),(4,-36))
    f.poly([(-8,-47),(-4,-48),(-3,-41),(-4,-38),(-8,-38),(-9,-42)],CAM); f.px(H('5d544c'),(-7,-40),(-6,-41),(-6,-44))
    f.poly([(-8,-38),(-4,-38),(3,-32),(2,-29),(-2,-31),(-7,-35)],PEL)
    f.poly([(-5,-37),(-2,-36),(1,-32),(-1,-30),(-5,-34)],VER,rim=False); f.l((-4,-33),(-7,-26),VER[2]); f.l((-5,-33),(-8,-24),VER[1]); f.px(VER[0],(-8,-23),(-7,-25))
    mao(f,2,-32)
    f.mapa(-3,-60,['...122....','.1122321..','1112233321','1121223322','1111212332','11101s2s3.','.1101q2@..','.110ssSS..','..10qsSS..','..1.qss...','.....qs...'],CAB)
    return f.img()
def B():   # LUTO: terno preto justo, sem capa, cabelo branco liso cobrindo um olho
    f=F(); espada(f,6,-30,2.45,37)
    f.poly([(3,-49),(7,-48),(9,-39),(9,-31),(6,-31),(4,-39)],PRETO_F)
    pernas(f); pescoco(f)
    f.poly([(-6,-50),(4,-51),(8,-47),(5,-38),(6,-27),(-5,-27),(-3,-37),(-8,-47)],PRETO)
    f.poly([(2,-50),(5,-49),(6,-44),(4,-40)],T('12131b','20222d','2c2f3d','3c4052'),rim=False)
    f.l((2,-50),(4,-40),PRETO[3]); f.l((4,-39),(5,-28),PRETO[0]); f.px(H('8d96b0'),(4,-37)); f.l((-3,-38),(2,-37),PRETO[0])
    f.poly([(-9,-48),(-4,-50),(-3,-41),(-4,-37),(-8,-37),(-9,-42)],PRETO)
    f.poly([(-8,-38),(-4,-38),(3,-33),(2,-29),(-2,-31),(-7,-34)],PRETO); f.l((1,-33),(0,-30),CAM[2])
    mao(f,2,-32)
    f.poly([(-4,-52),(4,-52),(4,-49),(-4,-48)],VER,rim=False); f.l((-4,-50),(-9,-45),VER[2]);f.l((-9,-45),(-12,-38),VER[1]);f.l((-8,-45),(-11,-37),VER[2]); f.l((-5,-49),(-9,-46),VER[0])
    f.mapa(-6,-60,['....33444...','..3344455...','.2334445554.','.2334454555.','.233344s54s.','2233434q5@s.','223343.qs5S.','22334.3pss5.','2.23343.q.5.','2.2334....4.','..2.33......','..2..3......','.....2......'],CAB)
    return f.img()
def C():   # PENITENTE: pano nos olhos, peito marcado, camisa aberta
    f=F(); espada(f,7,-31,1.95,32,10)
    f.poly([(3,-48),(7,-47),(10,-39),(9,-33),(6,-33),(5,-39)],CAM_F)
    pernas(f); pescoco(f)
    f.poly([(-5,-49),(4,-50),(7,-46),(5,-38),(4,-30),(-4,-30),(-4,-38),(-7,-46)],CAM)
    f.poly([(1,-50),(4,-49),(6,-44),(5,-36),(3,-31),(2,-40)],PEL)
    f.px(PEL[0],(3,-43),(4,-43),(3,-40),(4,-40),(4,-37)); f.l((2,-47),(5,-41),H('6a2230'))
    f.poly([(-4,-32),(5,-32),(5,-30),(-4,-30)],PRETO)
    f.poly([(-8,-48),(-4,-49),(-3,-41),(-4,-32),(-7,-30),(-8,-40)],CAM)
    f.px(H('5d544c'),(-7,-36),(-6,-37),(-6,-34),(-5,-43),(-3,-33)); f.poly([(-7,-31),(-4,-31),(-4,-26),(-6,-26)],PEL,rim=False)
    mao(f,6,-35)
    f.mapa(-3,-60,['...1221....','.11222321..','.112233232.','1122222332.','vVvrrrrRRr.','vvvvrrrrRr.','.11qpsssS..','.11qqpsSS..','.1..qpss...','.....qp....'],CAB)
    f.l((-3,-55),(-10,-53),VER[2]);f.l((-10,-53),(-16,-47),VER[2]);f.l((-9,-53),(-15,-46),VER[1]);f.l((-3,-54),(-9,-49),VER[1]);f.l((-9,-49),(-12,-42),VER[1])
    return f.img()
