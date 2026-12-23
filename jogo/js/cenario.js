// Cenário com volume (issue #26, visual aprovado pelo usuário em 2026-12-22): ferramentas de pintura e desenho por trecho.
// Cada trecho troca o mundo antigo entre a e b por um canvas próprio, pintado uma vez. Fora dele nada muda.
// Ligar e desligar: cenario.on (tudo) ou TRECHOS[i].on (um só). Colisão e plataformas não passam por aqui.
'use strict';
const cenario={on:true};
const oficina={};                                          // peças que os trechos dividem
const TRECHOS=[];                                          // {id, a, b, on, pinta()}: veja cenario-casa.js
const trechoVivo=T=>cenario.on&&T.on&&T.c&&hist.cap===1;
const trechoEm=x=>TRECHOS.find(T=>x>=T.a&&x<T.b&&trechoVivo(T));

// ---------- tela de pintura: pixels de 32 bits, em coordenadas do mundo ----------
const cor32=h=>{const[r,v,b]=hex(h);return(255<<24|b<<16|v<<8|r)>>>0;};
const rampa=(...c)=>Uint32Array.from(c,cor32);
const folha32=(x0,y0,w,h)=>({x0,y0,w,h,d:new Uint32Array(w*h)});
function poe(T,x,y,c){x=Math.floor(x)-T.x0;y=Math.floor(y)-T.y0;if(x>=0&&y>=0&&x<T.w&&y<T.h)T.d[y*T.w+x]=c;}
function risco(T,x0,y0,x1,y1,c,e=1){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)for(let j=0;j<e;j++)poe(T,Math.round(lerp(x0,x1,i/n))+j,Math.round(lerp(y0,y1,i/n)),c);}
function emCanvas(T){const[c,q]=novo(T.w,T.h),i=q.createImageData(T.w,T.h);new Uint32Array(i.data.buffer).set(T.d);q.putImageData(i,0,0);return c;}
const tomDe=(r,v,x,y,gr=.5)=>r[clamp(Math.floor(v*r.length+(dither(x&3,y&3)-.5)*gr),0,r.length-1)];
const misto=(a,b,t)=>{t=clamp(t,0,1);const f=s=>Math.round(lerp(a>>s&255,b>>s&255,t))<<s;return(255<<24|f(16)|f(8)|f(0))>>>0;};
const escurece=(c,k)=>(255<<24|((c>>16&255)*k&255)<<16|((c>>8&255)*k&255)<<8|(c&255)*k&255)>>>0;

// Cinzas, terras e folhas em tons do céu coberto: frios em cima, quase pretos embaixo.
const apaga=(r,cinza=.42,k=.9)=>r.map(c=>{const a=c&255,b=c>>8&255,d=c>>16&255,l=a*.36+b*.5+d*.14,f=v=>Math.round(lerp(v,l,cinza)*k);return(255<<24|f(d)<<16|f(b)<<8|f(a))>>>0;});
const TINTA={
  casca:rampa('#0c0812','#150e1b','#201724','#2e2231','#403142','#574558','#756174','#9c879b'),
  galho:rampa('#0c0812','#17101d','#241a28','#352838','#4a3a4c','#665468','#8a768a'),
  terra:rampa('#0a060d','#130b14','#1e121d','#2d1c28','#402a34','#573b43','#735258','#97747a'),
  barro:rampa('#120a10','#1f1319','#2f1e25','#432d34','#593e43','#725356','#8e6d6d','#b3918d'),
  vara:rampa('#0d080d','#1a1015','#2a1b21','#3d2930','#543a3f','#70504f'),
  telha:rampa('#0f090f','#1c1118','#2c1b23','#40282f','#57383d','#714c4d','#8f6766','#b38d88'),
  pedra:rampa('#0e0a14','#18121f','#251c2d','#362a3f','#4b3c55','#66546f','#86728e','#ab98b0'),
  lenho:rampa('#0e090f','#1a1118','#291c24','#3b2a33','#523c45','#6e545c','#93767b'),
  folha:rampa('#0a0911','#12121b','#1c1e27','#2a2e36','#3d4346','#555c5b','#737973','#979a93'),
  seca:rampa('#130d12','#20161b','#322328','#483436','#634b47','#80665a','#a08670'),
  palha:rampa('#140d14','#231920','#38292d','#51403c','#6d5748','#8a7257','#aa9069'),
  cinza:rampa('#17151a','#252329','#35333a','#4a474e','#625e65','#7d787e','#9a959a')};
for(const k in TINTA)if(k!=='cinza')TINTA[k]=apaga(TINTA[k],k==='barro'||k==='telha'?.34:.45,k==='casca'||k==='galho'?.95:.86);

// ---------- relevo: altura vira luz ----------
// f(x,y,o) preenche o.z (altura em px), o.r (rampa) e o.s (luz somada); devolve false onde é vazio.
// A luz é a da lua atrás da fumaça: fraca, do alto e um pouco da direita. Nada de contraluz duro.
const ruidoCinza=ruido(4471);
const LUZ={x:.42,y:-.78};
function relevo(T,x0,y0,w,h,f,{base=.4,forca=.34,oclusao=.07,grao=.5,cinza=0}={}){x0=Math.floor(x0);y0=Math.floor(y0);w=Math.ceil(w);h=Math.ceil(h);const L=w+2,Z=new Float32Array(L*(h+2)).fill(-99),S=new Float32Array(L*(h+2)),M=[],o={z:0,r:null,s:0};
  for(let j=0;j<h+2;j++)for(let i=0;i<L;i++){o.z=0;o.s=0;o.r=null;const k=j*L+i;if(f(x0+i-1,y0+j-1,o)===false)continue;Z[k]=o.z;S[k]=o.s;M[k]=o.r;}
  for(let j=1;j<=h;j++)for(let i=1;i<=w;i++){const k=j*L+i,z=Z[k];if(z<-90||!M[k])continue;const q=d=>Z[k+d]<-90?z-1.6:Z[k+d];
    const dx=clamp((q(1)-q(-1))*.5,-2.2,2.2),dy=clamp((q(L)-q(-L))*.5,-2.2,2.2),m=(q(1)+q(-1)+q(L)+q(-L))/4;
    const v=base+(-dx*LUZ.x-dy*LUZ.y)*forca+clamp(z-m,-2,1.2)*oclusao+S[k];const po=cinza&&dy>.45&&M[k]!==TINTA.cinza&&ruidoCinza((x0+i)/9,(y0+j)/6)<cinza*Math.min(1,dy);poe(T,x0+i-1,y0+j-1,tomDe(po?TINTA.cinza:M[k],po?v*.92:v,x0+i,y0+j,grao));}}
// tubos: tronco, raiz e galho. Cada caminho é [[x,y,raio],...]; onde dois se cruzam ganha o mais alto, então a junção é macia.
function dobra(p,passo=6){const s=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)],n=Math.max(1,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/passo));
    for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t,m=e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t2+(3*b[e]-a[e]-3*c[e]+d[e])*t3);s.push([m(0),m(1),Math.max(.6,lerp(b[2],c[2],t))]);}}s.push(p[p.length-1]);return s;}
function tubos(T,lista,{r=TINTA.casca,n,casca=1,base=.36,forca=.3,luz=null,corta=null,cinza=0}={}){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const cs=lista.map(p=>dobra(p));for(const c of cs)for(const[x,y,e]of c){x0=Math.min(x0,x-e-2);y0=Math.min(y0,y-e-2);x1=Math.max(x1,x+e+2);y1=Math.max(y1,y+e+2);}
  x0=Math.floor(x0);y0=Math.floor(y0);const w=Math.ceil(x1)-x0,h=Math.ceil(y1)-y0,Z=new Float32Array(w*h).fill(-99),A=new Float32Array(w*h),B=new Float32Array(w*h),E=new Float32Array(w*h);
  cs.forEach((c,id)=>{let ao=id*97;for(let i=0;i<c.length-1;i++){const[ax,ay,ar]=c[i],[bx,by,br]=c[i+1],ux=bx-ax,uy=by-ay,c2=ux*ux+uy*uy||1,cl=Math.sqrt(c2),m=Math.max(ar,br)+1;
      for(let y=Math.max(y0,Math.floor(Math.min(ay,by)-m));y<=Math.max(ay,by)+m&&y<y0+h;y++)for(let x=Math.max(x0,Math.floor(Math.min(ax,bx)-m));x<=Math.max(ax,bx)+m&&x<x0+w;x++){const t=clamp(((x-ax)*ux+(y-ay)*uy)/c2,0,1),px=x-ax-ux*t,py=y-ay-uy*t,d=Math.hypot(px,py),e=lerp(ar,br,t);if(d>e)continue;const z=Math.sqrt(e*e-d*d)*.9,k=(y-y0)*w+x-x0;if(z<=Z[k])continue;Z[k]=z;A[k]=ao+t*cl;B[k]=Math.asin(clamp((px*-uy+py*ux)/cl/e,-1,1))*e;E[k]=e;}ao+=cl;}});
  relevo(T,x0,y0,w,h,(x,y,o)=>{const i=x-x0,j=y-y0;if(i<0||j<0||i>=w||j>=h)return false;const k=j*w+i;if(Z[k]<-90||corta&&corta(x,y))return false;const a=A[k],s=B[k],e=E[k],g1=Math.min(1,e/7)*casca;
      const s1=s+(n(a/21,3.7)-.5)*7,f1=1-Math.abs(2*n(s1/3.6,a/17)-1),f2=1-Math.abs(2*n(s1/5+40,a/5.5)-1),fenda=smooth((f1-.74)/.24),trinca=smooth((f2-.86)/.14);
      o.z=Z[k]*.62-fenda*2.5*g1-trinca*1.1*g1+n(s1/2.1,a/6+9)*1.1*g1;o.r=r;o.s=-fenda*.16*g1+(n(s/9+3,a/26)-.5)*.16+(luz?luz(x,y):0);},{base,forca,cinza});}
// pedra solta ou enterrada
function seixo(T,x,b,l,a,n,{r=TINTA.pedra,fundo=0,s=0}={}){relevo(T,x-l,b-a,l*2+1,a+fundo+1,(X,Y,o)=>{const u=(X-x)/l,v=Y>b?(Y-b)/Math.max(1,fundo):(b-Y)/a,q=Math.pow(Math.abs(u),2.3)+Math.pow(v,2.1)+(n(X/5,Y/4)-.5)*.34;if(q>.92)return false;
    const face=Math.abs(2*n(X/7+x,Y/9)-1);o.z=Math.sqrt(1-Math.min(1,q))*a*.62+Math.min(.3,face)*5+n(X/2,Y/2)*.7;o.r=r;o.s=s-(Y>b-1?.12:0);},{base:.33,forca:.3});}

// ---------- folhagem: massa de folhas com quadros prontos ----------
// Folhas em ordem, do fundo escuro ao topo claro. No quadro k cada uma anda com a onda do vento, por posição: vizinhas vão juntas.
const QF=12;
const FOLHAS=[[[0,0,1],[1,0,0],[1,1,0],[2,1,-1]],[[0,1,0],[1,0,1],[2,0,0]],[[0,0,1],[0,1,0],[1,1,0],[1,2,-1]],[[1,0,1],[0,1,0],[1,1,0]],[[0,0,0],[1,0,1],[2,0,0],[1,1,-1]]];
function moita(sem,rx,ry,{dens=1,r=TINTA.folha,seca=TINTA.seca,sec=.045,base=.31,amp=1.25,blocos=0,pinga=.25}={}){const ac=semente(sem*131+7),n=ruido(sem+3),L=[],m=5,w=rx*2+m*2+6,h=Math.ceil(ry*2+m*2+10),cx=w>>1,cy=ry+m,bl=[];
  const nb=blocos||Math.max(4,Math.round(rx*ry/95));for(let i=0;i<nb;i++){const a=ac()*TAU,d=Math.sqrt(ac())*.68,e=.3+ac()*.2;bl.push([Math.cos(a)*d*rx,Math.sin(a)*d*ry,Math.max(6,rx*e*.86),Math.max(5,ry*e*1.15)]);}bl.sort((a,b)=>b[1]-a[1]);
  bl.forEach(([bx,by,ex,ey],ib)=>{const q=Math.round(ex*ey*.44*dens),alto=-by/ry;for(let y=-ey*.72;y<=ey*.72;y+=2)for(let x=-ex*.74;x<=ex*.74;x+=2)if((x/ex)**2+(y/ey)**2<.5)L.push([bx+x+ac(),by+y+ac()+1,base*(y>0?.2:.36),ac()*5|0,0]);
    for(let i=0;i<q*.55;i++){const a=ac()*TAU,d=Math.sqrt(ac())*.9;L.push([bx+Math.cos(a)*d*ex,by+Math.sin(a)*d*ey+1,base*.28+ac()*.07,ac()*5|0,0]);}
    for(let i=0;i<q;i++){const k=i/q,a=ac()*TAU,d=Math.pow(ac(),.6)*(1.02+(ac()<.12?.16:0)),u=Math.cos(a)*d,v=Math.sin(a)*d*(1-k*.18)-k*.16;const nz=Math.sqrt(Math.max(0,1-Math.min(1,d*d)));
      const luz=base+(u*LUZ.x-v*.85)*.4+nz*.05+alto*.13+(n(bx/7+u*3,by/7+v*3)-.5)*.12;L.push([bx+u*ex,by+v*ey,clamp(luz,.02,.97),ac()*5|0,ac()<sec?1:0]);}});
  for(let i=0;i<rx*pinga;i++){const x=(ac()*2-1)*rx*.8,y=ry*Math.sqrt(1-(x/rx)**2)*.72,q=2+ac()*5|0;for(let j=0;j<q;j++)L.push([x+Math.sin(j)*.8,y+j*1.7,base*.7-j*.02,ac()*5|0,ac()<sec*2?1:0,j]);}
  const fs=[];for(let k=0;k<QF;k++){const T=folha32(0,0,w,h),f=k/QF*TAU;for(const[x,y,v,q,s,solto=0]of L){const on=Math.sin(f-x*.11-y*.07),A=amp*(.55+.45*Math.min(1,Math.hypot(x/rx,y/ry)))+solto*.16,X=Math.round(cx+x+on*A),Y=Math.round(cy+y+Math.cos(f-x*.11)*A*.35),R1=s?seca:r;for(const[a,b,t]of FOLHAS[q])poe(T,X+(x>0?a:-a),Y+b,R1[clamp(Math.floor((v+t*.075)*R1.length),0,R1.length-1)]);}fs.push(emCanvas(T));}
  return{fs,w,h,cx,cy};}

// ---------- vento: rajadas que atravessam a tela. Tudo depende de amb.t, então para na ult ----------
const vento=(x,t=amb.t)=>{const a=Math.sin(t*.37-x*.0021),b=Math.sin(t*.83-x*.0043+1.7),c=Math.sin(t*.19+2.2);return clamp(.34+.3*a+.2*b+.16*c,0,1);};      // 0 parado, 1 rajada
const faseVento=(x,v=.46)=>{const f=amb.t*v+Math.sin(amb.t*.29-x*.002)*.5-x*.0036;return f-Math.floor(f);};      // volta inteira dos quadros
// balanço de um galho: lento e inteiro em px. Galhos de fase e ritmo diferentes nunca vão juntos.
const balanco=(x,f,ritmo,amp)=>(Math.sin(amb.t*ritmo+f)*.45+Math.sin(amb.t*ritmo*.43+f*2.1)*.25+vento(x)*.75)*amp;

// tufo que se curva: estados prontos, de -NT a NT
const NT=6;
function tufo(haste,w,h){const fs=[];for(let k=-NT;k<=NT;k++){const T=folha32(-w,-h,w*2+1,h+2);haste(T,k/NT);fs.push(emCanvas(T));}return{fs,w,h};}
function capimTufo(sem,n,alt,larg,cs){const ac=semente(sem*77+5),l=[];for(let i=0;i<n;i++)l.push([(ac()+ac()-1)*larg,alt*(.4+ac()*.6),(ac()-.5)*.9,.75+ac()*.5,cs[ac()*cs.length|0],ac()<.3]);l.sort((a,b)=>b[1]-a[1]);const w=Math.ceil(larg+alt*.9)+2;
  return tufo((T,k)=>{for(const[x,h,ab,m,r,esp]of l){const f=ab*.55+k*m*.8,n=Math.ceil(h);let px=null,py=0;for(let j=0;j<=n;j++){const t=j/n,X=Math.round(x+f*t*t*h*.72),Y=Math.round(-j+Math.abs(f)*t*t*h*.2),v=r[clamp(Math.floor((.06+t*t*.42+t*.36)*r.length),0,r.length-1)];if(px!==null)poe(T,X,Y,v);px=X;py=Y;}if(esp)for(let j=0;j<4;j++){poe(T,px+(f>0?j>>1:-(j>>1)),py-1+j,r[r.length-1-(j>>1)]);}}},w,Math.ceil(alt*1.1)+3);}
// corta a sobra transparente dos quadros: menos memória e menos ponto para misturar. O pé fica em (w,h) do recorte
function aparaQuadros(fs,w,h){let a=1e9,b=1e9,c=-1,d=-1;const L=fs[0].w;for(const T of fs)for(let k=0;k<T.d.length;k++)if(T.d[k]){const x=k%L,y=k/L|0;if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y;}
  return{fs:fs.map(T=>{const R1=folha32(0,0,c-a+1,d-b+1);for(let y=b;y<=d;y++)R1.d.set(T.d.subarray(y*L+a,y*L+c+1),(y-b)*R1.w);return emCanvas(R1);}),w:w-a,h:h-b,L:c-a+1,A:d-b+1};}
// galho seco: as pontas andam mais que a base, e cada ramo com seu atraso
function galhada(sem,L,ang,{fino=2.6,r=TINTA.galho,am=.5}={}){const w=Math.ceil(L*1.9),h=Math.ceil(L*1.9),fs=[];for(let k=-NT;k<=NT;k++){const ac=semente(sem*517+11),T=folha32(-w,-h,w*2,h*2),q=k/NT,g1=(x,y,a,l,e,n)=>{if(l<3.5||n>6)return;const p=[[x,y]];let X=x,Y=y,b=a;const torto=(ac()-.5)*.9,m=Math.max(3,Math.round(l/4));for(let i=0;i<m;i++){b+=torto/m+(ac()-.5)*.34+q*am*.05*(n+1);X+=Math.cos(b)*l/m;Y+=Math.sin(b)*l/m;p.push([X,Y]);}
        for(let i=0;i<m;i++){const E=Math.max(1,Math.round(lerp(e,e*.62,i/m))),[x0,y0]=p[i],[x1,y1]=p[i+1];risco(T,x0,y0,x1,y1,r[n<2?2:1],E);if(E>1||n<3)risco(T,x0,y0-1,x1,y1-1,r[n<2?5:4],1);if(E>2)risco(T,x0,y0+E-1,x1,y1+E-1,r[0],1);}
        const f=n<1?3:2;for(let i=0;i<f;i++){const s=i%2?1:-1,j=i===2?Math.max(1,m-2):m,c=p[j];g1(c[0],c[1],b+s*(.32+ac()*.55),l*(.55+ac()*.22),e*.62,n+1);}};g1(0,0,ang,L*.52,fino,0);fs.push(T);}return aparaQuadros(fs,w,h);}
function desenhaGalhadas(cx,l){for(const m of l){if(m.x-m.t.w+m.t.L<cx||m.x-m.t.w>cx+W||m.y-m.t.h>cam.y+H+8||m.y-m.t.h+m.t.A<cam.y-8)continue;const k=clamp(Math.round((Math.sin(amb.t*m.v+m.f)*.3+Math.sin(amb.t*m.v*2.3+m.f*1.7)*.12+(vento(m.x)-.35)*.8)*NT),-NT,NT);g.drawImage(m.t.fs[k+NT],m.x-cx-m.t.w,m.y-m.t.h);}}
function desenhaTufos(T,cx,lista){for(const c of lista){if(c.x<cx-44||c.x>cx+W+44)continue;const f=c.t,k=clamp(Math.round((Math.sin(amb.t*c.v+c.f)*.2+(vento(c.x)-.2)*.85+c.e*.16)*NT),-NT,NT);g.drawImage(f.fs[k+NT],c.x-cx-f.w,c.y-f.h);}}

// ---------- quadro a quadro ----------
function desenhaMoitas(cx,l){const y0=cam.y-8,y1=y0+H+16;for(const m of l){if(m.y-m.m.cy>y1||m.y-m.m.cy+m.m.h<y0)continue;const X=m.x+Math.round(balanco(m.x,m.f,m.v,m.a))-cx,Y=m.y+Math.round(balanco(m.x+90,m.f+1.3,m.v*.8,m.a*.4));if(X+m.m.w<0||X-m.m.w>W)continue;const q=m.m.fs[(faseVento(m.x,m.r)*QF|0)%QF];g.drawImage(q,X-m.m.cx,Y-m.m.cy);}}
// mundo antigo fora dos trechos, trecho novo dentro
function desenhaPlanoCenario(cx){const hs=[];for(const T of TRECHOS)if(trechoVivo(T)&&T.a<cx+W&&T.b>cx)hs.push(T);if(!hs.length)return false;let x=cx;const fim=cx+W,velho=(a,b)=>{if(b>a)g.drawImage(amb.mundo,a,0,b-a,AB+TOPO,a-cx,-TOPO,b-a,AB+TOPO);};
  for(const T of hs){velho(x,T.a);x=T.b;}velho(x,fim);
  for(const T of hs){desenhaMoitas(cx,T.atras);desenhaGalhadas(cx,T.galhos);const a=Math.max(cx,T.a),b=Math.min(fim,T.b);g.drawImage(T.c,a-T.a,0,b-a,AB+TOPO,a-cx,-TOPO,b-a,AB+TOPO);desenhaTufos(T,cx,T.plantas);desenhaTufos(T,cx,T.capimTras);desenhaMoitas(cx,T.frente);T.vivo?.(cx);}return true;}
// Fundo do trecho, de trás para a frente: véu de cinza, serra de árvores mortas, névoa, árvores perto, luz da fresta, névoa rasteira clara.
// A névoa clara fica logo atrás de quem luta: é ela que recorta Pajau e as bestas no escuro.
const presenca=(T,cx)=>smooth(Math.min(cx+W/2-T.a+130,T.b+130-cx-W/2)/200);
function fazBafo(alt,cor,sem,forca){const L=960,T=folha32(0,0,L,alt),a=ruido(sem,12),b=ruido(sem+3,32),c=cor32(cor)&0xffffff;for(let y=0;y<alt;y++)for(let x=0;x<L;x++){const u=y/alt,v=Math.pow(Math.sin(Math.min(1,u*1.25)*Math.PI*.5),1.6)*(u>.8?(1-u)*5:1)*(.55+a(x/80,y/16)*.6+b(x/30,y/8)*.25),q=Math.floor(clamp(v*forca,0,.95)*14+dither(x,y)*.8)/14;if(q>0)T.d[y*L+x]=((q*255&255)<<24|c)>>>0;}return emCanvas(T);}
function fazFresta(){const w=230,h=260,T=folha32(0,0,w,h),c=cor32('#8d8c9c')&0xffffff,n=ruido(5151);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const m=150-y*.34,l=16+y*.2,u=(x-m)/l;if(Math.abs(u)>1)continue;const v=Math.pow(1-Math.abs(u),1.1)*(.5+n((x+y*.34)/7,2)*.75)*Math.min(1,(h-y)/70)*Math.min(1,y/30),q=Math.floor(v*.34*20+dither(x,y)*.8)/20;if(q>0)T.d[y*w+x]=((clamp(q,0,1)*255&255)<<24|c)>>>0;}return emCanvas(T);}
const bafo={};
function faixaDeNevoa(c,cx,par,vel,y,al){const L=c.width,x=-(((cx*par+amb.t*vel)%L+L)%L);g.globalAlpha=al;for(let X=x;X<W;X+=L)g.drawImage(c,Math.round(X),Math.round(y));g.globalAlpha=1;}
// quanto o lugar é escuro: [x, força do véu]. Cresce de quem sai do pôr do sol até a estrada
const VEU=[[0,.16],[560,.24],[1000,.42],[1360,.5],[2900,.5],[3500,.4],[4150,.34]];
const veuEm=x=>{let i=1;while(i<VEU.length-1&&x>VEU[i][0])i++;const[a,p]=VEU[i-1],[b,q]=VEU[i];return lerp(p,q,clamp((x-a)/(b-a),0,1));};
function desenhaFundoCenario(cx,cy){if(!TRECHOS.some(T=>trechoVivo(T)))return;const dia=1-clamp(poente.k,0,1);if(dia<=0)return;const oy=H-AB,s0=f=>oy-(cy+oy)*f;bafo.longe??=fazBafo(120,'#3b3844',811,.62);bafo.perto??=fazBafo(104,'#6a6573',822,.7);bafo.luz??=fazFresta();
  g.globalAlpha=veuEm(cx+W/2)*dia*(1-.45*visao.k*(pj.x<1400?1:0));R(g,0,0,W,H,'#0c0b10');g.globalAlpha=1;
  for(let i=0;i<2;i++){for(const T of TRECHOS){if(!trechoVivo(T)||!T.planos[i])continue;const k=presenca(T,cx)*dia,p=T.planos[i];if(k<=0)continue;const x=Math.round(p.x-(cx+W/2-(T.a+T.b)/2)*p.f+W/2-p.c.width/2);if(x>=W||x+p.c.width<=0)continue;g.globalAlpha=k*(p.al||1);g.drawImage(p.c,x,Math.round(p.y+s0(p.f)));g.globalAlpha=1;}if(!i)faixaDeNevoa(bafo.longe,cx,.6,5,CHAO-112+s0(.7),dia);}
  for(const T of TRECHOS){if(!trechoVivo(T)||!T.fresta)continue;const lx=T.fresta-cx-150+Math.round((cx+W/2-T.fresta)*.25);if(lx<W&&lx>-230){g.globalAlpha=presenca(T,cx)*dia*(.72+.16*Math.sin(amb.t*.23)+.08*Math.sin(amb.t*.61));g.drawImage(bafo.luz,lx,Math.round(CHAO-250+s0(.9)));g.globalAlpha=1;}}
  faixaDeNevoa(bafo.perto,cx,.85,-8,CHAO-92+s0(.92),.8*dia);
  desenhaVulto(cx,Math.round(s0(vulto.f)));}                                    /* a pista vista do alto (visao.js) fica por cima dos planos */
// primeiro plano: quase preto, só nas bordas de baixo, abaixo do pé de quem luta
function desenhaFrenteCenario(cx,cy){const oy=H-AB;for(const T of TRECHOS){if(!trechoVivo(T))continue;const m=(T.a+T.b)/2,f=1.28;for(const p of T.perto){const X=Math.round(W/2+(p.x-m)-(cx+W/2-m)*f);if(X-p.t.w+(p.t.L||p.t.w*2)<0||X-p.t.w>W)continue;const k=clamp(Math.round((Math.sin(amb.t*p.v+p.f)*.35+(vento(p.x)-.35)*.8)*NT),-NT,NT);g.drawImage(p.t.fs[k+NT],X-p.t.w,Math.round(H+p.y-p.t.h-(cy+oy)*f));}}}
function desenhaCapimCenario(cx){for(const T of TRECHOS)if(trechoVivo(T)&&T.a<cx+W+40&&T.b>cx-40)desenhaTufos(T,cx,T.capim);}
// água parada: espelha o que já foi desenhado, com onda curta de vento e anel onde algo toca
const[cvAg,qAg]=novo(200,110),aneis=[];
function anel(x,j,f=1){if(aneis.length<24)aneis.push({x,j,t:0,f});}
function passoCenario(dt){passoObra();for(const T of TRECHOS)if(T.passo&&trechoVivo(T))T.passo(dt);for(let i=aneis.length-1;i>=0;i--)if((aneis[i].t+=dt)>2.4)aneis.splice(i,1);for(const T of TRECHOS){if(!trechoVivo(T)||Math.abs(pj.x-(T.a+T.b)/2)>900)continue;{const k=Math.pow(.02,dt);for(const c of T.capim)c.e*=k;for(const c of T.capimTras)c.e*=k;}
    for(const A of T.aguas){if(Math.random()<dt*.5)anel(A.x+rand(-.7,.7)*A.rx,rand(4,A.h-4),.55);if(jogo.comecou&&apoiado()&&Math.abs(pj.vx)>20&&Math.abs(pj.x-A.x)<A.rx&&Math.random()<dt*5)anel(pj.x+rand(-4,4),rand(1,5),.7);}}}
function sopraCenario(x,raio,forca){for(const T of TRECHOS)if(trechoVivo(T))for(const l of[T.capim,T.capimTras])for(const c of l){const d=c.x-x;if(Math.abs(d)<raio)c.e=clamp(c.e+forca*(1-Math.abs(d)/raio),-7,7);}}
function desenhaAguaCenario(cx,cy){const t=amb.t;for(const T of TRECHOS){if(!trechoVivo(T))continue;for(const A of T.aguas){const x0=A.x-A.rx-cx,y0=A.y+cy;if(x0>W||x0+A.rx*2<0||y0>H)continue;const alt=Math.min(100,Math.ceil(A.h*A.e)+6),sy=A.pe+cy-alt;if(sy<0)continue;
      qAg.clearRect(0,0,200,110);qAg.drawImage(buf,x0-6,sy,A.rx*2+12,alt,0,0,A.rx*2+12,alt);const sopro=vento(A.x);
      for(let j=0;j<A.h;j++){const l=A.linhas[j];if(!l)continue;const pr=j/A.h;for(const[a,b]of l){let d=Math.sin(t*1.5+j*.62)*(.35+sopro*1.1*pr)+Math.sin(t*2.7-j*1.35)*sopro*.7;for(const o of aneis)d+=Math.sin((o.t*22-Math.abs(j-o.j)*2.4)*.55)*1.5*o.f*Math.exp(-o.t*1.7);
          g.drawImage(cvAg,clamp(6+a+Math.round(d),0,A.rx*2+12-(b-a)),alt-2-Math.floor(j*A.e),b-a,1,x0+a,y0+j,b-a,1);}}
      g.globalAlpha=1-ult.escuro*.85;g.drawImage(A.veu,x0,y0);g.globalAlpha=1;if(ult.escuro>.4)continue;
      for(let i=0;i<13;i++){const j=2+(i*7)%(A.h-3),l=A.linhas[j]?.[0];if(!l)continue;const s=Math.sin(t*(.7+i%4*.13)+i*2.4)+sopro*.5;if(s<.5)continue;const c=l[0]+(l[1]-l[0])*(.5+.42*Math.sin(i*3.1+t*.05)),w=2+(s-.5)*7|0;g.globalAlpha=(s-.5)*.42;R(g,x0+clamp(c,l[0]+1,l[1]-w-1),y0+j,w,1,'#a99fcb');}
      for(const o of aneis){const r=o.t*17+1;g.globalAlpha=Math.max(0,.5*o.f*(1-o.t/1.6));for(let a=0;a<26;a++){const q=a/26*TAU,X=Math.round(o.x-A.x+A.rx+Math.cos(q)*r),J=Math.round(o.j+Math.sin(q)*r*.28),l=A.linhas[J];if(l&&l.some(([p,z])=>X>=p&&X<z))R(g,x0+X,y0+J,1,1,'#b3a9d6');}}g.globalAlpha=1;}}}
// folhas secas que se soltam da copa e atravessam na rajada: conta de amb.t, sem guardar nada
function desenhaFolhasSoltas(cx){for(const T of TRECHOS){if(!trechoVivo(T))continue;for(let i=0;i<T.soltas;i++){const v=.11+acaso(i+3)*.07,q=amb.t*v+acaso(i*1.7),n=Math.floor(q),u=q-n,x=(T.copa||[0,0,0])[0]+(acaso(n*3.1+i)-.5)*T.copa[2]-u*150-Math.sin(u*9+i)*9-cx,y=lerp(T.copa[1],chao(clamp(x+cx,T.a,T.b))+4,u)+Math.sin(u*14+i)*4;if(x<-4||x>W+4)continue;const k=Math.sin(amb.t*5+i*2);g.globalAlpha=Math.min(1,u*8,(1-u)*10);R(g,x,y,k>.2?2:1,1,i%3?'#6f5a50':'#8f7a63');if(k<-.3)R(g,x,y+1,1,1,'#3a2c30');}g.globalAlpha=1;}}
// Montagem em etapas: o cemitério na carga; o resto no título e no escuro da abertura, uma etapa por quadro.
// Quem chega a um trecho antes da hora espera só por ele. T.etapas() devolve a lista de passos.
const obra=[];
function terminaTrecho(T){for(let i=0;i<obra.length;i++)if(obra[i].T===T){obra[i].f();obra.splice(i--,1);}}
function montaCenario(){TRECHOS.sort((a,b)=>a.a-b.a);for(const T of TRECHOS)for(const f of T.etapas())obra.push({T,f});terminaTrecho(TRECHOS[0]);}
function passoObra(){if(!obra.length||hist.cap!==1)return;for(const T of TRECHOS)if(!T.c&&jogo.comecou&&T.a<cam.x+W+260&&T.b>cam.x-260)terminaTrecho(T);if(obra.length&&(!jogo.comecou||hist.preto>.9||jogo.t%.25<.02))obra.shift().f();}
// canvas de 0 a 640 como está na tela: o contraluz e as sombras do pôr do sol nascem daqui
function mundoDoPoente(){const[c,q]=novo(640,AB+TOPO);q.drawImage(amb.mundo,0,0);for(const T of TRECHOS)if(cenario.on&&T.on&&T.c&&T.a<640){q.clearRect(T.a,0,T.b-T.a,AB+TOPO);q.drawImage(T.c,T.a,0);}return c;}
// Esculpe: pega o desenho antigo como molde e devolve com volume, trinca e desgaste. A silhueta e o lugar não mudam.
function esculpe(T,x0,y0,w,h,desenha,{r=TINTA.pedra,gasto=.5,base=.37,claro=.85,cinza=.12,cores=true}={}){const[,q]=novo(w,h),luzes=amb.luzes.length;q.translate(-x0,-y0);desenha(q);amb.luzes.length=luzes;const p=q.getImageData(0,0,w,h).data,D=new Uint8Array(w*h),n=ruidoCinza,A=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&p[(j*w+i)*4+3]>127;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(A(i,j)){let d=1;while(d<4&&A(i-d,j)&&A(i+d,j)&&A(i,j-d)&&A(i,j+d))d++;D[j*w+i]=d;}
  relevo(T,x0,y0,w,h,(x,y,o)=>{const i=x-x0,j=y-y0;if(!A(i,j))return false;const k=j*w+i,d=D[k],R1=p[k*4],G1=p[k*4+1],B1=p[k*4+2];if(d===1&&gasto&&(D[k+1]>1||D[k-1]>1||D[k-w]>1||D[k+w]>1)&&n(x/2.6,y/2.6)>1-gasto*.36)return false;const f=1-Math.abs(2*n(x/13+30,y/17)-1),t=f>.95&&n(x/40,y/40+5)>.42;
    o.z=d*1.15+n(x/6,y/5)*1.7+n(x/2,y/2)*.6-(t?1.8:0);o.r=r;o.s=((R1*.35+G1*.4+B1*.25)/255-.34)*claro+(n(x/23,y/19+8)-.5)*.16-(t?.1:0);},{base,forca:.2,cinza});
  if(cores)for(let k=0;k<w*h;k++){const a=p[k*4],b=p[k*4+1],c=p[k*4+2],mx=Math.max(a,b,c);if(p[k*4+3]>127&&mx>110&&mx-Math.min(a,b,c)>62&&a>c)poe(T,x0+k%w,y0+(k/w|0),(255<<24|c<<16|b<<8|a)>>>0);}}
function desenhaVultosDaNevoa(cx){for(const T of TRECHOS)if(T.vultos&&trechoVivo(T)&&T.a<cx+W+20&&T.b>cx)T.vultos(cx);}
