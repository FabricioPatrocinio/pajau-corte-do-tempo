// O mapa do capítulo 5: entrada da cidade grande. Avenida vazia, prédios que se sobem por andaime, sacada e telhado, e a praça em obras.
// Esboço aprovado pelo usuário em 2026-12-19 (ferramentas/esbocos/cidade.js). Subir nos prédios e ver a cidade do alto também é pedido dele.
// Mundo próprio: x vai de CAP5 em diante. Regra visual de sempre: borda clara = dá para pisar. O chão é plano (PISTA).
'use strict';
const C5={a:CAP5+40,ini:CAP5+150,lobo:CAP5+500,encontro:CAP5+690,andaime:CAP5+1060,muroA:CAP5+1336,muroB:CAP5+1486,muroH:300,janela:CAP5+1668,torre:CAP5+1830,praca:CAP5+2740,pa:CAP5+2770,pb:CAP5+3450,fim:CAP5+3860};
const EL5=3900;
PLANOS.push([CAP5-60,CAP5+EL5+200,PISTA]);LARGOS.push([CAP5,CAP5+EL5+200]);
// prédios da frente: [x, largura, altura, nome, cor do letreiro, opções]. Altura em andares de 96 px mais a mureta
const PREDIOS=[[230,150,292,'FARMÁCIA','#2c4a44'],[380,132,388,'ÓTICA','#4a3a34',{furo:1}],[660,172,292,'HOTEL','#34404c'],[832,150,436,'BANCO','#3a3f34',{corte:[330,-.34]}],[1070,236,388,'MÓVEIS','#4a3a34',{obra:1}],
  [1510,300,340,'MERCADO','#2c4a44',{acesa:[1,3]}],[1830,196,676,'EDIFÍCIO CENTRAL','#34404c',{torre:1}],[2050,176,292,'CINEMA','#4a2f34'],[2250,160,484,'CALÇADOS','#3a3f34',{corte:[372,.3]}],[2430,190,292,'PADARIA','#4a3a34',{furo:1}],[3590,200,436,'GARAGEM','#34404c',{corte:[300,.4]}]].map(([o,w,h,nome,cor,k={}],i)=>({x:CAP5+o,w,h,nome,cor,s:51+i*17,...k}));
const CARROS5=[[CAP5+545,1],[CAP5+1004,0],[CAP5+1905,2],[CAP5+2290,1]];
const ANDAIMES=[[C5.andaime,134,9],[C5.pa+12,92,5],[C5.pb-104,92,5]];                       // [x, largura, níveis]: de 42 em 42 px, meio a meio
const SACADAS=[];                                                                          // degraus das fachadas: [x0, x1, altura, tipo]
for(const[x]of CARROS5){piso(x+2,x+30,PISTA-25);piso(x+32,x+98,PISTA-AC);}
for(const[x,w,n]of ANDAIMES)for(let i=1;i<=n;i++){const e=i%2?0:1,m=w*.56;piso(x+(e?w-m:0),x+(e?w:m),PISTA-i*42);}
{const por=(a,b,h,t)=>{SACADAS.push([CAP5+a,CAP5+b,h,t]);piso(CAP5+a,CAP5+b,PISTA-h);};
  por(236,374,90,'toldo');por(250,310,130,'sacada');por(300,366,172,'ar');por(250,316,214,'sacada');por(318,372,254,'ar');
  por(666,826,90,'toldo');por(680,740,130,'sacada');por(746,806,172,'ar');por(680,744,214,'sacada');por(752,812,254,'ar');
  por(1516,1700,90,'toldo');por(1714,1780,130,'ar');por(1640,1704,172,'sacada');por(1716,1784,214,'ar');por(1640,1704,256,'sacada');por(1722,1790,298,'ar');
  por(1814,1912,376,'sacada');por(1908,1990,418,'ar');por(1850,1920,460,'sacada');por(1908,1990,502,'ar');por(1850,1920,544,'sacada');por(1908,1990,586,'ar');por(1850,1920,630,'sacada');
  por(2056,2220,90,'toldo');por(2080,2140,130,'ar');por(2150,2214,172,'sacada');por(2080,2140,214,'ar');por(2150,2214,254,'sacada');}
for(const P of PREDIOS)if(!P.corte)piso(P.x+2,P.x+P.w-2,PISTA-P.h);                          // telhados
piso(C5.muroA+4,C5.muroB-4,PISTA-C5.muroH);piso(CAP5+1574,CAP5+1634,PISTA-384);                // prédio caído e caixa d'água
for(const[x,t,z]of[[CAP5+1120,'vida',210],[CAP5+1770,'vida',340],[CAP5+1880,'guarda',550],[CAP5+2180,'vida',172],[C5.pa+30,'vida',210],[C5.pb-30,'guarda',210]])frutos.push({x,tipo:t,z:assenta(x,z),espera:0});
RELATOS.push([CAP5+1270,388,'DIA 2. AS MÁQUINAS CHEGARAM. TODO MUNDO BATEU PALMA.'],[CAP5+1604,384,'DIA 5. CORTARAM A RUA DE CIMA. TINHA GENTE MORANDO LÁ.'],[CAP5+1990,676,'DAQUI EU CONTEI SEIS GUINDASTES. ONTEM ERAM CINCO.']);
CEUS.chumbo={cor:'#56686c',f:.85,peso:'#ffffff'};FUMACA.chumbo=.42;
const cidade={c:null,ceu:null,camadas:[],nevoas:[]},FRIA=['#ffffff','#eaffff','#9fe3ee','#4ba3b8'];

// pinta um canvas inteiro de uma vez: f(x,y) devolve a cor ou nada. Bem mais rápido que um retângulo por pixel
const cor32=(m=>c=>{let v=m.get(c);if(v===undefined){const[r,g1,b]=hex(c);m.set(c,v=(255<<24|b<<16|g1<<8|r)>>>0);}return v;})(new Map());
function pinta5(w,h,f){const[c,q]=novo(w,h),I=q.createImageData(c.width,c.height),D=new Uint32Array(I.data.buffer);for(let y=0,i=0;y<c.height;y++)for(let x=0;x<c.width;x++,i++){const k=f(x,y);if(k)D[i]=cor32(k);}q.putImageData(I,0,0);return[c,q];}
const n5=ruido(5151),m5=ruido(5252),reta5=(q,x0,y0,x1,y1,c,w=1)=>linha(q,x0,y0,x1,y1,c,w);

// ---------- prédios da frente ----------
const C_F=['#0f1417','#1d262b','#2e3a40','#42525a','#7d8f92','#c9d3c8'];
function fachada5(q,P){const{x,w,h,s}=P,A=96,b=PISTA+1,r=semente(s*37),H5=h+2,[fa,sl]=P.corte||[0,0],topo=i=>P.corte?fa+i*sl:h;
  const[c,p]=pinta5(w,H5,(i,y)=>{const j=H5-1-y,t=topo(i);if(j>t)return null;const v=n5((x+i)/10,j/15)*.6+m5((x+i)/3,j/4)*.4,u=j%A;
    if(P.corte&&j>t-1.2)return'#d9e6df';if(P.corte&&j>t-2.4)return'#8a5230';if(!P.corte){if(j>h-1)return C_F[5];if(j>h-10)return j>h-3||j<h-8?C_F[4]:v>.5?C_F[3]:C_F[2];}
    if(i>w-9)return v>.6?C_F[1]:C_F[0];if(i<2)return C_F[3];return u<3?C_F[4]:u<6?C_F[1]:v>.8&&u>20&&j>A?'#5c4036':v>.67?C_F[3]:v<.34?C_F[1]:C_F[2];});
  // janelas: 28 por 42 px. Vidro quebrado, lençol pendurado, uma acesa na rua inteira
  for(let i=12;i<w-38;i+=46)for(let a=1;a*A+70<h+30;a++){const X=i,j=a*A+66,y=H5-j,ac=P.acesa&&P.acesa[0]+1===a&&P.acesa[1]===(i-12)/46;if(j+6>Math.min(topo(i),topo(i+28))-8)continue;p.fillStyle=ac?'#f0c478':C_F[0];p.fillRect(X,y,28,42);R(p,X-2,y+42,32,3,C_F[4]);
    if(ac){R(p,X,y,28,8,'#c98f4a');for(let k=0;k<42;k+=2)R(p,X+20,y+k,8,1,'#c98f4a');R(p,X+7,y+18,7,24,'#5c3b20');R(p,X+8,y+12,5,7,'#5c3b20');}else for(let k=0;k<17;k++)R(p,X+2+k*.5,y+3+k,3,1,k%5?C_F[2]:C_F[4]);
    R(p,X+13,y,2,42,C_F[2]);R(p,X,y+20,28,1,C_F[2]);if(!ac&&r()<.3)for(let k=0;k<24;k++)R(p,X+2+k,y+36-Math.abs(12-k)*.4,1,6+(k%5),'#6d7f7c');if(!ac&&r()<.22)for(let k=0;k<46;k++)R(p,X+(r()*26|0),y-k*.8,2+r()*3,1,'#0b0c0d');}
  // térreo: porta de aço e letreiro apagado
  const Y=H5;R(p,8,Y-68,w-16,68,C_F[0]);for(let j=0;j<60;j++)R(p,10,Y-j,w-20,1,j%5===0?C_F[4]:j%5<3?C_F[2]:C_F[1]);if(P.furo)for(let i=0;i<46;i++)for(let j=0;j<40-Math.abs(i-20)*.8;j++)R(p,26+i,Y-j,1,1,j>37-Math.abs(i-20)*.8?C_F[4]:'#07090b');
  R(p,6,Y-86,w-12,17,P.cor);R(p,6,Y-86,w-12,1,C_F[5]);R(p,6,Y-70,w-12,1,C_F[0]);for(let i=0;i<90;i++)R(p,8+(i*53)%(w-16),Y-85+(i*13)%15,1+i%3,1,i%2?C_F[1]:'#3a2a24');texto(p,P.nome,w/2,Y-82,'#dfe6da',P.nome.length*8>w-20?1:2,.5);
  if(P.obra){for(let i=0;i<w-12;i++)for(let j=A*2;j<h-12;j++)if(n5(i/30,j/40)>.56&&(i+j)%2===0)R(p,i,Y-j,1,1,'#3d5a56');}                                               // tela de obra, rasgada
  q.drawImage(c,x,b-H5+1);if(P.corte)return;
  // em cima do telhado: antena, caixa d'água, saída de escada. Tudo atrás de quem anda
  const t=b-h;reta5(q,x+w*.82,t,x+w*.82,t-40,C_F[1],2);for(const k of[8,15,22])reta5(q,x+w*.82-9+k*.2,t-40+k,x+w*.82+10-k*.2,t-40+k,C_F[4]);if(w>180&&!P.torre){R(q,x+14,t-34,34,34,C_F[1]);R(q,x+14,t-34,34,1,C_F[4]);R(q,x+21,t-26,15,26,C_F[0]);}}
function sacada5(q,[x0,x1,h,tipo]){const y=PISTA-h,w=x1-x0;
  if(tipo==='toldo'){R(q,x0,y,w,4,C_F[2]);R(q,x0,y,w,2,C_F[5]);for(let i=8;i<w;i+=40)reta5(q,x0+i,y,x0+i+10,y-13,C_F[1],2);}
  else if(tipo==='ar'){R(q,x0,y,w,4,C_F[2]);R(q,x0,y,w,2,C_F[5]);for(const o of[6,w/2+3]){const l=w/2-9;R(q,x0+o,y+4,l,17,'#7d8f92');R(q,x0+o,y+4,l,1,C_F[5]);R(q,x0+o+l-4,y+4,4,17,C_F[3]);for(let j=7;j<19;j+=3)R(q,x0+o+3,y+j,l-10,1,C_F[1]);R(q,x0+o+4,y+21,1,20+(x0%13),'#5c4036');}}
  else{R(q,x0,y,w,8,C_F[3]);R(q,x0,y,w,2,C_F[5]);R(q,x0,y+7,w,2,C_F[0]);for(let i=1;i<w;i+=6)R(q,x0+i,y-19,1,19,C_F[1]);R(q,x0,y-20,w,1,C_F[4]);}}
function andaime5(q,[x,w,n]){const b=PISTA+1,H5=n*42+22;for(const o of[0,w*.5,w-3]){for(let j=0;j<H5;j++){R(q,x+o,b-j,3,1,'#3d3a30');R(q,x+o+2,b-j,1,1,'#8f8a6a');}R(q,x+o-2,b-2,7,3,'#8f8a6a');}
  for(let i=0;i<=n;i++){const y=b-i*42;if(i<n){reta5(q,x+2,y,x+w*.5,y-42,i%2?'#3d3a30':'#57523f');reta5(q,x+w-2,y,x+w*.5,y-42,i%2?'#57523f':'#3d3a30');}R(q,x,y-20,w,1,'#57523f');}
  for(let i=1;i<=n;i++){const e=i%2?0:1,m=w*.56,a=x+(e?w-m:0),y=PISTA-i*42;R(q,a,y,m,5,'#5c4a34');R(q,a,y,m,1,'#e4d6a6');R(q,a,y+1,m,1,'#a08a5c');R(q,a,y+5,m,1,'#1b1612');for(let k=a+9;k<a+m;k+=17)R(q,k,y+1,1,4,'#2e2519');}}
// a metade de cima de um prédio, deitada na avenida: ninguém passa por baixo
function caido5(q){const a=C5.muroA,w=C5.muroB-a,h=C5.muroH,[c]=pinta5(w+60,h+3,(X,y)=>{const i=X-30,j=h+2-y,d=(n5(X/7,j/9)-.5)*22*(1-j/h*.7),lado=j<h*.55?14*(1-j/(h*.55)):0;if(i<-lado+d*.4||i>w+lado+d*.6||j>h)return null;const u=(i+j*.18)%88,v=n5(X/9,j/12)*.6+m5(X/3,j/4)*.4;
    if(j>h-1)return C_F[5];if(j>h-4)return C_F[4];if(i+d*.4>w+lado-5)return C_F[0];if(u<4)return C_F[4];if(u<7)return C_F[0];const jx=u>26&&u<66,jy=(j+i*.05)%52;if(jx&&jy>12&&jy<40)return(i+j)%19<3?C_F[2]:'#07090b';if(jx&&jy>=40&&jy<43)return C_F[4];return v>.74?'#5c4036':v>.6?C_F[3]:v<.34?C_F[1]:C_F[2];});
  q.drawImage(c,a-30,PISTA-h-1);
  const r=semente(909);for(let i=0;i<70;i++){const s=r()<.5,x=s?a-rand5(r,0,46):a+w+rand5(r,0,46),k=3+r()*9;R(q,x,PISTA+2-k,k*1.5,k,C_F[1+(r()*3|0)]);R(q,x,PISTA+2-k,k*1.5,1,C_F[4]);}for(let i=0;i<14;i++){const x=a+r()*w,y=PISTA-r()*h*.8;reta5(q,x,y,x+(r()-.5)*34,y-8-r()*16,'#5c4036',1);}}
const rand5=(r,a,b)=>a+r()*(b-a);
function lobo5(q,x,b){const[c,p]=novo(120,68);p.translate(60,2);p.scale(1,-1);desenhaQuadro('lobo','Attack',3,0,0,1,p,'#75688f');p.translate(0,1);desenhaQuadro('lobo','Attack',3,0,0,1,p,null);const D=p.getImageData(0,0,120,68).data,fundo=(a,e)=>{for(let y=67;y>0;y--)for(let X=a;X<e;X++)if(D[(y*120+X)*4+3]>40)return y;return 0;},k0=56;
  for(let i=-46;i<50;i++)R(q,x+i,b+1,1,1+(i%7===0),n5(i/5,4)>.35?'#1c0d18':'#10151a');
  for(const[a,e,dx]of[[0,k0,-7],[k0,120,6]]){const y=fundo(Math.max(a,k0-22),Math.min(e,k0+22));q.save();q.translate(x+dx,b);q.rotate(dx<0?-.1:.07);q.drawImage(c,a,0,e-a,68,a-k0,-y,e-a,68);q.restore();for(let k=3;k<y-18;k++)R(q,x+dx,b-k,1,1,k%3?'#dff6f4':'#8fb8bd');}}
function semaforo5(q,x,b){for(let j=0;j<168;j++){R(q,x,b-j,4,1,'#0f1417');R(q,x+3,b-j,1,1,'#7d8f92');}reta5(q,x,b-166,x+74,b-172,'#0f1417',3);reta5(q,x,b-167,x+74,b-173,'#7d8f92');q.save();q.translate(x+66,b-170);q.rotate(.16);R(q,-6,0,13,33,'#0f1417');R(q,-6,0,1,33,'#7d8f92');for(let i=0;i<3;i++){R(q,-3,3+i*10,7,7,'#1d262b');R(q,-2,4+i*10,3,2,['#5a2a26','#5a4a26','#26483a'][i]);}q.restore();}
function tapume5(q,a,b0){const b=PISTA+1;for(let x=a;x<b0;x++){const k=(x-a)%34,h=62+((x-a)/34|0)%3*3,v=n5(x/6,2);for(let j=0;j<h;j++)R(q,x,b-j,1,1,j>h-2?'#8f8a6a':k<1?'#14171a':k<2?'#66716f':j<5+v*7?'#262b2c':n5(x/1.7,j/30)>.7?'#4d4a3e':(x%9<1)?'#2c3334':'#3a4344');}}

// ---------- plano do jogo ----------
const FUNDO5=270;
function fazPlano5(){const[c,q]=novo(EL5,AB+TOPO5),r=semente(5151);q.translate(-CAP5,TOPO5);
  // rua: meio-fio, asfalto molhado, faixa gasta, sulcos retos
  const[rua]=pinta5(EL5,AB-PISTA,(i,d)=>{const x=i,v=n5(x/13,d/4)*.6+m5(x/3,d/2)*.4;return d<1?'#b4c0ba':d<2?'#8d9894':d<7?(x%34<1?'#2a3237':v>.6?'#66716f':'#4d5857'):d<9?'#12171a':v>.68?'#39434a':v<.33?'#161b1f':'#232b30';});q.drawImage(rua,CAP5,PISTA);
  for(let x=0;x<EL5;x++)if(x%92<48&&n5(x/7,2)>.34)R(q,CAP5+x,PISTA+22,1,2,'#8a9488');
  for(const[a,e]of[[560,1200],[1900,2420],[2800,3420]])for(let x=a;x<e;x++){R(q,CAP5+x,PISTA+14,1,2,'#050708');R(q,CAP5+x,PISTA+13,1,1,x%3?'#7a4a30':'#c7794a');}
  for(const[o,l]of[[150,86],[1010,70],[1980,96],[3040,110]])for(let x=-l;x<l;x++)for(let y=26;y<37;y++){const e=1-(x/l)**2-((y-31)/5.5)**2+(n5((x+o)/8,y/2)-.5)*.5;if(e>0)R(q,CAP5+o+x,PISTA+y,1,1,m5((x+o)/9,y)>.62?'#95a39a':y%3?'#36454a':'#4d5f61');}
  for(const P of PREDIOS)fachada5(q,P);for(const s of SACADAS)sacada5(q,s);andaime5(q,ANDAIMES[0]);
  // caixa d'água em cima do mercado, degrau para a torre
  {const x=CAP5+1574,y=PISTA-384;for(const o of[4,28,52]){R(q,x+o,y+30,3,15,C_F[1]);R(q,x+o+2,y+30,1,15,C_F[4]);}for(let j=0;j<31;j++)for(let i=0;i<60;i++)R(q,x+i,y+j,1,1,j<2?C_F[5]:i>52?C_F[1]:j%10===9?C_F[1]:n5(i/7,j/5)>.6?C_F[4]:C_F[3]);}
  caido5(q);semaforo5(q,CAP5+532,PISTA+1);semaforo5(q,CAP5+2650,PISTA+1);for(const x of[190,1000,2030,2420,2690,3540])poste(q,CAP5+x,PISTA+1,1);
  // praça em obras: tapume, vergalhão, tubo de concreto e os dois andaimes
  tapume5(q,CAP5+2700,CAP5+2776);tapume5(q,CAP5+3456,CAP5+3560);for(const a of ANDAIMES.slice(1))andaime5(q,a);
  for(let i=0;i<9;i++)for(const X of[CAP5+3010,CAP5+3230])reta5(q,X+i*7,PISTA,X+i*7+(r()-.5)*8,PISTA-24-r()*20,i%2?'#5c4036':'#7a5a3a',1);
  CARROS5.forEach(([x,k])=>carro(q,x,PISTA+1,k,ruido(90+k)));lobo5(q,C5.lobo,PISTA+9);
  for(let i=0;i<160;i++){const x=CAP5+r()*EL5,y=PISTA+r()*44;R(q,x,y,1+r()*4,1,i%3?'#66716f':'#95a39a');}
  return c;}
// ---------- fundo: céu de chumbo e a cidade em planos. Do alto, os telhados de perto descem e a cidade aparece inteira ----------
function fazFundo5(){const T=['#0c1014','#12181d','#1a2329','#263238','#36454a','#4d5f61','#6d7f7c','#95a39a'],n=ruido(511),m=ruido(512);
  cidade.ceu=pinta5(LB,AB,(x,y)=>T[clamp(Math.floor(1.1+Math.pow((y+30)/270,1.7)*4.4+(n(x/95,y/13)-.5)*2.1+(m(x/27,y/7)-.5)*.8+Math.max(0,1-Math.hypot((x-300)*.7,(y-214)*1.5)/170)*1.8+dither(x,y)),0,7)])[0];
  const faz=(f,o)=>{const L=Math.ceil(970+(EL5-480)*f),w=[],r=semente(o.s);for(let x=-10;x<L;){const l=o.l[0]+r()*o.l[1]|0,t=r();w.push({x,l,h:o.h[0]+Math.pow(r(),1.6)*o.h[1],s:r()*99,corte:t<.2?(r()-.5)*.9:0,ant:t>.6,cx:t>.45&&t<.75});x+=l+(r()<.3?r()*o.vao|0:0);}
    const em=new Int16Array(L).fill(-1);w.forEach((b,k)=>{for(let i=Math.max(0,b.x);i<Math.min(L,b.x+b.l);i++)em[i]=k;});const base=FUNDO5+o.b,C=o.c;
    const[c,q]=pinta5(L,FUNDO5*2+AB,(x,y)=>{const b=w[em[x]],j=base-y;if(!b)return j<o.ruela?C[0]:null;const i=x-b.x,t=b.h+b.corte*(i-b.l/2);if(j>t)return null;if(j>t-1)return b.corte?'#a8b6b0':C[4];const A=o.andar,u=((j%A)+A)%A,vi=i%o.jan,v=n((x+b.s)/9,j/13),quina=i>b.l*.82;if(quina)return C[0];if(u<1)return C[3];
      if(i>2&&i<b.l*.8&&vi>=1&&vi<o.jan*.6&&u>A*.3&&u<A*.8)return acaso(Math.floor(i/o.jan)+Math.floor(j/A)*31+b.s)<.12?C[3]:C[0];return v>.64?C[3]:v<.34?C[1]:C[2];});
    for(const b of w){const y=base-b.h;if(b.corte)continue;if(b.ant)R(q,b.x+b.l*.6,y-o.andar*1.6,1,o.andar*1.6,C[1]);if(b.cx){R(q,b.x+b.l*.15,y-o.andar*.6,b.l*.3,o.andar*.6,C[1]);R(q,b.x+b.l*.15,y-o.andar*.6,b.l*.3,1,C[4]);}}
    cidade.camadas.push({c,f,cor:C[0]});};
  faz(.02,{s:61,l:[14,22],h:[8,66],vao:8,b:200,ruela:3,andar:5,jan:4,c:['#3a4b49','#415452','#485b59','#506462','#6a7f7b']});
  faz(.045,{s:65,l:[16,24],h:[6,78],vao:14,b:202,ruela:2,andar:6,jan:5,c:['#2d3b3c','#334343','#3a4b4c','#425556','#5f7471']});
  faz(.08,{s:62,l:[20,30],h:[8,92],vao:22,b:204,ruela:2,andar:8,jan:6,c:['#212d31','#28363a','#2e3e44','#364850','#56686a']});
  faz(.125,{s:66,l:[26,34],h:[6,96],vao:34,b:207,ruela:1,andar:11,jan:8,c:['#19232a','#202c31','#263339','#2e3e46','#4d5f61']});
  faz(.19,{s:63,l:[34,44],h:[4,100],vao:52,b:210,ruela:0,andar:14,jan:10,c:['#12191d','#182227','#1f2b31','#27363c','#465860']});
  faz(.3,{s:64,l:[56,60],h:[-34,110],vao:150,b:212,ruela:-60,andar:25,jan:15,c:['#0c1114','#12191d','#182227','#202c32','#42525a']});
  cidade.nevoas=[nevoa(150,208,'#6d7f7c',.5),nevoa(166,214,'#56686a',.42),nevoa(180,220,'#42525a',.4),nevoa(194,228,'#2e3a40',.4)];}
function fazCidade(){if(cidade.c)return;const w=W,h=H;W=LB;H=AB;fazEstrada();W=LB;H=AB;fazFundo5();cidade.c=fazPlano5();W=w;H=h;const P=PREDIOS[5];amb.luzes.push({x:P.x+12+3*46+14,y:PISTA-2*96-44,r:54,c:'#ffb45e',f:1.7});}

// fumaça de três incêndios longe e, no fim, as outras luzes que acendem
const GRUAS=[[.18,120],[.36,150],[.52,104],[.68,138],[.83,116]];                             // [posição na vista, altura] dos guindastes do fundo
function desenhaCeu5(cx,cy){g.drawImage(cidade.ceu,0,0);const t=amb.t;for(let i=0;i<3;i++){const x=70+i*170-(cx-CAP5)*.01,b=212;for(let k=0;k<36;k++){const y=b-k*5-(t*4+i*3)%5;g.globalAlpha=.36*(1-k/36);R(g,x+Math.sin(k*.3+t*.25+i)*k*.4+k*(.9+i*.2),y,4+k*.6,5,'#0c1014');}g.globalAlpha=1;luz(x,b-4,20,'#ff9a45',.22+.06*Math.sin(t*6+i));}}
// quanto ele já subiu, de 0 a 1. No alto o horizonte fica na altura dos olhos e cada fileira de telhados desce um pouco mais que a de trás
const alturaVista=cy=>smooth(clamp(-(cy+H-AB)/330,0,1));
function desenhaCamadas5(cx,cy){const t=amb.t,oy=H-AB,al=alturaVista(cy),s0=f=>Math.round(oy-al*168+Math.max(0,-(cy+oy))*f*lerp(1,1.75,al));cidade.camadas.forEach((c,i)=>{const y=s0(c.f)-FUNDO5;g.drawImage(c.c,-Math.round((cx-CAP5)*c.f),y);const e=y+c.c.height;if(e<H)R(g,0,e,W,H-e,c.cor);
    for(let x=0;x<W;x+=LB)g.globalAlpha=i<4?1:.6,g.drawImage(cidade.nevoas[i%4],x,y+FUNDO5+Math.round(Math.sin(t*.16+i*1.7)*2));g.globalAlpha=1;if(i===0)desenhaGruas(cx,s0(.03));if(i===3)desenhaVulto5(cx,s0(.12));});}
function desenhaGruas(cx,y0){const k=e5.luzes;GRUAS.forEach(([u,h],i)=>{const x=Math.round(u*960-(cx-CAP5)*.04+20),b=y0+206,d=i%2?-1:1;if(x<-60||x>W+60)return;const C='#1a2428';R(g,x,b-h,2,h,C);R(g,x-(d>0?14:44),b-h,58,2,C);linha(g,x+1,b-h-10,x+d*42,b-h,C);linha(g,x+1,b-h-10,x-d*13,b-h,C);R(g,x,b-h-10,2,10,C);const a=clamp(k-i*.7,0,1);if(a>0){const X=x+d*30;luz(X,b-h+4,16,FRIA[3],a);R(g,X-1,b-h+2,3,2,FRIA[0]);}});}
function desenhaPlano5(cx){g.drawImage(cidade.c,cx-CAP5,0,W,AB+TOPO5,0,-TOPO5,W,AB+TOPO5);}
