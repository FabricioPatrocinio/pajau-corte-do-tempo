// O resto do capítulo 1 no padrão da casa de taipa (criação livre a pedido do usuário, 2026-12-22; aguarda ele jogar).
// Cada lugar tem uma imagem: covas, abrigos nas árvores, sapatos na porta, rastro da fuga, ossada, vultos.
// Só pintura: chao(x), PLAT, itens e cenas são os mesmos. Peças em `oficina` (cenario-casa.js), ferramentas em cenario.js.
'use strict';
{
const{chaoNovo,viga,tabua,telhadoBarro,cercaNova,carnaubaNova,mandacaruNovo,carcaca,covaAberta,pecaDeRoupa,juazeiro,planoDeTras,etapasDe,caixa,planosMortos,beira,n,m}=oficina,pe=x=>Math.round(chao(x))+1,BORDA=cor32('#cbbfc6'),BORDA2=cor32('#8d858c'),BREU=cor32('#07060a');
const CALCARIO=rampa('#17151c','#26232c','#38343f','#4c4752','#625c67','#7b747e','#968e95','#b0a8aa'),TIJOLO=rampa('#140d10','#22151a','#341f24','#482b2e','#5c3938','#714a45','#8a6158','#a47d70');
const pisa=(T,a,b,y)=>{for(let x=a;x<b;x++){poe(T,x,y,(x*7+y)%13?BORDA:BORDA2);}};
const corda=(T,x0,y0,x1,y1,s,c=TINTA.palha)=>{const L=Math.ceil(Math.hypot(x1-x0,y1-y0));for(let i=0;i<=L;i++){const t=i/L;poe(T,Math.round(lerp(x0,x1,t)),Math.round(lerp(y0,y1,t)+Math.sin(t*Math.PI)*s),c[i%3?3:5]);}};
const vao=(T,x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=Math.round(x+i)-T.x0,Y=Math.round(y+j)-T.y0;if(X>=0&&X<T.w&&Y>=0&&Y<T.h)T.d[Y*T.w+X]=0;}};
const placa=(T,x,y,w,h,f,op)=>relevo(T,x,y,w,h,(X,Y,o)=>f(X-x,Y-y,o,X,Y),op);

// ---------- objetos de quem fugiu ----------
function mala(T,x,b,c,aberta){placa(T,x-11,b-10,23,11,(i,j,o)=>{if((i<1||i>21)&&(j<1||j>9))return false;o.r=c;o.z=Math.min(i,22-i,j+1,11-j,3)+n(i/3,j/3);o.s=(i===5||i===16)?-.12:j===4?-.16:0;});for(const i of[5,16]){poe(T,x-11+i,b-6,TINTA.cinza[5]);poe(T,x-11+i,b-5,TINTA.cinza[3]);}
  if(aberta){placa(T,x-14,b-22,21,13,(i,j,o)=>{const k=i-(12-j)*.35;if(k<0||k>17)return false;const borda=k<2||k>15||j<2;o.r=borda?c:TINTA.palha;o.z=borda?2:-1+n(i/3,j/3);o.s=borda?0:-.16;});for(let i=-9;i<10;i++){const h=2+n((x+i)/3,4)*5|0;for(let k=0;k<h;k++)poe(T,x+i,b-10-k,[TINTA.cinza,TINTA.telha,TINTA.palha][(x+i)/5&1?0:(i+20)%3][2+(k>h-2?2:0)]);}}
  else{risco(T,x-3,b-11,x-2,b-13,c[5]);risco(T,x-2,b-13,x+3,b-13,c[5]);risco(T,x+3,b-13,x+4,b-11,c[5]);}}
function colchao(T,x,b){placa(T,x,b-13,64,14,(i,j,o)=>{const y0=4+Math.sin(i*.09)*3-(i>46?(i-46)*.16:0);if(j<y0||j>y0+8||(i<2||i>61)&&(j<y0+2||j>y0+6)||n(i/3,j/3+9)>.86)return false;o.r=CALCARIO;o.z=Math.min(j-y0,y0+8-j,2)+Math.sin(i*.8)*.8+n(i/4,j/3);o.s=-.12+(Math.floor(i/5)%2?-.1:.02)-(n(i/11,j/6+4)>.62?.2:0);});}
function cadeira(T,x,b,d=1,r=TINTA.lenho){viga(T,[[x-5*d,b-20],[x-5*d,b]],1.2,.06,r);viga(T,[[x+4*d,b-9],[x+5*d,b]],1.2,.02,r);tabua(T,x-6,b-10,12,2,.08);for(const j of[19,15])risco(T,x-7*d,b-j,x-4*d,b-j,r[5]);risco(T,x-7*d,b-20,x-6*d,b-10,r[4]);}
function panela(T,x,b,e=5){placa(T,x-e-1,b-e-3,e*2+3,e+4,(i,j,o)=>{const u=(i-e-1)/e,y=j-2;if(Math.abs(u)>1||y<0||y>e+1||y>e*.6&&Math.abs(u)>1-(y-e*.6)*.16)return false;o.r=TINTA.pedra;o.z=Math.sqrt(1-u*u)*e*.8;o.s=y<1?.16:-.14;});risco(T,x-e-2,b-e,x-e-1,b-e,TINTA.pedra[5]);risco(T,x+e+1,b-e,x+e+2,b-e,TINTA.pedra[6]);}
function bau(T,x,b,w,h,s=0){placa(T,x,b-h,w,h+1,(i,j,o)=>{o.r=TINTA.lenho;const f=i<3||i>w-4||j===5||j===h-3;o.z=(f?2.4:1)+n(i/9+x,j/1.4)*1.4;o.s=s+(f?.03:-.05)+(n(i/8,j/2)-.5)*.1;});poe(T,x+(w>>1),b-h+7,TINTA.cinza[5]);}
function rede(T,x0,y0,x1,y1,c){const w=x1-x0;corda(T,x0,y0,x0+w*.2,y0+9,0);corda(T,x1,y1,x1-w*.2,y1+9,0);placa(T,x0+w*.18|0,Math.min(y0,y1)+4,w*.66|0,30,(i,j,o)=>{const u=i/(w*.64),y=6+Math.sin(clamp(u,0,1)*Math.PI)*12;if(u>1||j<y||j>y+7+n(i/4,2)*3||j>y+8&&(i%3))return false;o.r=c;o.z=(j-y<2?2:0)+Math.sin(j*.9)*.6;o.s=(j-y<2?.26:.1)+(Math.floor(i/4)%3===0?-.14:.05);});}
function lona(T,x0,y0,x1,y1,c=TINTA.cinza){const w=x1-x0;placa(T,x0,Math.min(y0,y1)-3,w,34,(i,j,o)=>{const u=i/w,y=lerp(y0,y1,u)-Math.min(y0,y1)+3+Math.sin(u*Math.PI)*4,h=10+n((x0+i)/7,3)*14+(u>.8?7:0);if(j<y||j>y+h||n((x0+i)/5,j/4+20)>.84)return false;o.r=c;o.z=Math.sin(i*.42+j*.1)*1.6+n(i/3,j/8)*1.4;o.s=(j-y<2?.28:.06)-(j-y)*.006;});}
// escada de mão: d inclina, falta = degraus que sumiram
function escada(T,x,b,h,d,falta=[]){for(const s of[-5,5])viga(T,[[x+s,b],[x+s+d*.5,b-h*.5],[x+s+d,b-h]],1.3,.06);for(let i=1;i<h/7;i++){if(falta.includes(i))continue;const t=i*7/h;tabua(T,Math.round(x-5+d*t),Math.round(b-i*7),11,2,.05);}}
function garras(T,x,y,l,k=4){for(let i=0;i<k;i++)for(let j=0;j<l;j++){const X=x+i*4+Math.sin(j*.13+i)*1.4-j*.16,Y=y+j+i*2,e=Math.sin(j/l*Math.PI);if(e<.15)continue;poe(T,X,Y,BREU);if(e>.45)poe(T,X-1,Y,TINTA.casca[0]);if(j%5!==3)poe(T,X+1,Y,TINTA.barro[e>.55?6:4]);}}
const SOLA=cor32('#050407');
function sapato(T,x,y,l,c,k){const C=[TINTA.lenho,TINTA.seca,TINTA.telha,TINTA.cinza,TINTA.palha,TINTA.barro][c%6],u=C.length-1,bota=false,cano=bota?8:3;for(let i=-1;i<=l;i++){const alto=i<0||i>=l?0:i<l*.45?cano:i<l*.7?2:1;for(let j=0;j<=alto+1;j++)poe(T,x+i,y-j,j>alto||i<0||i>=l?SOLA:j===0?C[1]:j===alto?C[u]:C[i<1?u-3:u-1-(j===1?1:0)]);}for(let i=1;i<l*.45-1;i++)poe(T,x+i,y-cano,SOLA);if(!bota&&k%2)poe(T,x+(l*.55|0),y-2,C[u]);}
function pegadas(T,a,b,ac,q){for(let i=0;i<q;i++){const x=a+ac()*(b-a),p=4+ac()*13,y=pe(x)+p;if(p>beira(x)-3)continue;const e=ac()<.3?2:3;for(let k=0;k<e+1;k++){poe(T,x+k,y,TINTA.terra[1]);poe(T,x+k,y+1,TINTA.terra[k<e?1:5]);}poe(T,x+e+2,y,TINTA.terra[2]);}}
// carnaúba queimada: coluna de carvão rachada, sem copa, com brasa velha nas fendas
function carnaubaQueimada(T,x,h,sem){const b=pe(x),cv=(acaso(sem)-.5)*12,C=rampa('#060508','#0c0a0e','#141116','#1f1b21','#2c272d','#3d373d','#565056'),cx=t=>x+Math.sin(t*2.4)*cv;relevo(T,x-22,b-h-12,44,h+15,(X,Y,o)=>{const j=b-Y,t=j/h,r=t<.1?lerp(8.5,5,t/.1):lerp(5,3.9,t)+(n(j/9,sem)-.5)*1.3,u=(X-cx(t))/r;if(Math.abs(u)>1||j>h-14+n(X/1.7,sem)*24)return false;const f=1-Math.abs(2*n(X/2.6,j/19)-1),g1=Math.min(j%8,3);o.r=C;o.z=Math.sqrt(1-u*u)*r*.7+n(X/1.6,j/3)*2.2+(g1<1?-1:0)-(f>.86?1.7:0);o.s=(n(X/4,j/15)-.5)*.16+(t>.9?.05:0);if(f>.93&&n(X/3,j/26+7)>.6)o.r=TIJOLO,o.s+=.1;},{base:.36,forca:.3,cinza:.3});
  for(let i=0;i<5;i++){const y=b-h+12+i*5,s=i%2?1:-1;if(acaso(i+sem)>.35)risco(T,cx(1)+s*3,y,cx(1)+s*(8+acaso(i*3+sem)*9),y+6+acaso(i+sem)*14,C[2]);}}
// boneco de galho: brinquedo caído
function boneca(T,x,b){for(const[i,j,c]of[[0,0,3],[1,0,4],[2,0,4],[3,-1,4],[4,-1,5],[5,-1,3],[6,-2,5],[7,-2,5],[7,-3,6],[6,-3,5],[8,-2,4],[2,-2,4],[3,-3,4],[1,1,2],[-1,0,5],[-2,1,5]])poe(T,x+i,b+j,TINTA.palha[c]);poe(T,x+7,b-2,BREU);risco(T,x+8,b-4,x+9,b-1,TINTA.casca[2]);}
function cavalinho(T,x,b){risco(T,x,b,x+20,b-6,TINTA.lenho[5]);risco(T,x,b+1,x+20,b-5,TINTA.lenho[2]);placa(T,x+18,b-14,10,11,(i,j,o)=>{if(j<3?i<2||i>5:j<6?i<1:i<1||i>4)return false;o.r=TINTA.seca;o.z=2+n(i/2,j/2);});poe(T,x+22,b-11,BREU);for(let j=0;j<7;j++)poe(T,x+18-(j%2),b-13+j,TINTA.palha[4]);}

// ---------- moldes tirados da igreja antiga (a casa de taipa usa o andaime) ----------
const IB=Math.round(chao(IGREJA+60))+2;let igrejaVelha=null;
const igrejaDe=()=>{if(igrejaVelha)return igrejaVelha;const l=amb.luzes.length,[c,q]=novo(420,AB+TOPO);q.translate(-2020,TOPO);igreja(q,IGREJA,n);amb.luzes.length=l;return igrejaVelha=c;};
const daIgreja=(T,x,y,w,h,op)=>esculpe(T,x,y,w,h,q=>q.drawImage(igrejaDe(),2020,-TOPO),op);
oficina.andaime=T=>{daIgreja(T,IGREJA-64,IB-178,62,178,{r:TINTA.lenho,gasto:.2,claro:1.1,cores:false});vao(T,IGREJA-90,IB-43,24,44);for(const i of[0,52])for(let j=0;j<44;j++)for(let k=0;k<3;k++)poe(T,IGREJA-62+i+k,IB-j,TINTA.lenho[k===2?5:2]);for(const j of[84,126,168])pisa(T,IGREJA-64,IGREJA-2,IB-j);corda(T,IGREJA-40,IB-166,IGREJA-38,IB-104,0);};

// ================= 1. COVA SEM DONO =================
TRECHOS.push({id:'cova',a:0,b:580,on:true,soltas:0,etapas(){return etapasDe(this,[
  (T,ac,R)=>{carnaubaNova(T,478,258,12,R.atras);carnaubaNova(T,540,214,15,R.atras);cercaNova(T,336,440,ac,.2);},
  T=>{const r=()=>1,cem={sem:4021,vaos:[[76,150],[222,252],[268,364],[412,440]]};esculpe(T,0,90,470,140,q=>cemiterio(q,14,440,pe,n,cem),{r:CALCARIO,gasto:.8,cinza:.3,base:.35});},
  T=>{esculpe(T,262,60,110,160,q=>mausoleu(q,316,pe(316),n),{r:CALCARIO,gasto:.7,cinza:.25});esculpe(T,408,60,98,160,q=>portao(q,456,pe(456),66),{r:CALCARIO,gasto:.7,cinza:.25});},
  T=>{esculpe(T,506,80,74,142,q=>cruzeiro(q,542,pe(542)),{r:TINTA.lenho,gasto:.5});esculpe(T,60,170,110,56,q=>desenhaTumulo(q,TUMULO),{r:CALCARIO,gasto:.3,claro:1});for(const x of[90,97,172,258]){const l=amb.luzes.length;esculpe(T,x-3,pe(x)-12,8,13,q=>vela(q,x,pe(x),3+x%3),{r:TINTA.palha,gasto:0});amb.luzes.length=l;}},
  (T,ac,R)=>{caixa.gCova??=[galhada(41,62,-1.9),galhada(42,54,-.9)];const b=pe(262);tubos(T,[[[262,b+2,5],[260,b-14,4],[264,b-30,3.4],[258,b-44,2]],[[263,b-26,3],[272,b-38,1.6]],[[262,b-2,4],[272,b+3,2],[280,b+5,1]]],{r:TINTA.casca,n:m});R.galhos.push({t:caixa.gCova[0],x:259,y:b-40,f:1,v:.6},{t:caixa.gCova[1],x:270,y:b-34,f:2.6,v:.75});chaoNovo(T,ac);},
  // imagem do lugar: covas rasas sem nome, cada uma com a sua estaca, e a pá que ninguém recolheu
  (T,ac)=>{for(const[x,h]of[[36,5],[212,6],[288,5],[384,7],[428,5],[516,6]]){const b=pe(x)+1;placa(T,x-15,b-h-1,31,h+3,(i,j,o,X)=>{const u=(i-15)/15,al=(1-u*u)*h+n(X/3,h)*1.6;if(b-(b-h-1+j)>al)return false;o.r=TINTA.barro;o.z=(1-u*u)*4+n(X/3,j/2)*2.4;o.s=.02;},{cinza:.3});viga(T,[[x+13,b+1],[x+13+(x%5)-2,b-15-x%4]],1.4,.04);}
    viga(T,[[401,pe(400)-2],[405,pe(400)-22],[408,pe(400)-40]],1.6,.12);viga(T,[[403,pe(400)-41],[413,pe(400)-39]],1.4,.14);}],
  {pulaCapim:x=>x>66&&x<300,galhosPerto:[[330,1],[500,0]]});}});
}
