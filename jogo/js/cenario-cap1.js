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

// ================= 2. CARNAUBAL: abrigos nas árvores =================
// abrigo sobre o galho: tábuas amarradas; o que ficou em cima depende de quem morou
function abrigo(T,R,a,i,tem){const[l,h,c]=a.g[i],y=Math.round(chao(a.x)-h),x0=Math.round(l>0?a.x+13:a.x-c),x1=Math.round(l>0?a.x+c:a.x-13),w=x1-x0,em=u=>Math.round(l>0?x0+w*u:x1-w*u);
  for(let x=x0-3,k=0;x<x1+2;x+=9,k++)tabua(T,x,y,Math.min(10,x1+3-x),4,.06-(k%3)*.05,false);pisa(T,Math.min(a.x-l*9,x0),Math.max(a.x-l*9,x1),y);tabua(T,x0,y+4,w,2,-.14);viga(T,[[em(.62),y+6],[a.x+l*11,y+27]],1.7,-.03);
  for(const u of[.3,.78])for(let j=-1;j<8;j++){poe(T,em(u)+(j&1),y+j,TINTA.palha[5]);poe(T,em(u)+1+(j&1),y+j,TINTA.palha[3]);}
  if(tem.lona){const p=em(.9);viga(T,[[p,y],[p+l*2,y-32]],1.4,-.02);lona(T,Math.min(a.x+l*6,p+l*4),l>0?y-46:y-31,Math.max(a.x+l*6,p+l*4),l>0?y-31:y-46,tem.lona);}
  if(tem.cadeira)cadeira(T,em(tem.cadeira),y,-l);if(tem.panela)panela(T,em(tem.panela),y);if(tem.trouxa){seixo(T,em(tem.trouxa),y,8,8,n,{r:TINTA.telha});poe(T,em(tem.trouxa),y-9,TINTA.telha[6]);}if(tem.bau)bau(T,em(tem.bau)-8,y,17,10);
  if(tem.rede)rede(T,x0+6,y+8,x1-6,y+8,tem.rede);
  if(tem.luz){caixa.lamp??=tufo((q,k)=>{for(let j=0;j<15;j++)poe(q,k*j*.2,-24+j,TINTA.palha[4]);const x=k*3.4,C=TINTA.pedra;for(let j=0;j<10;j++)for(let e=-3;e<=3;e++){const aro=j<2||j>7;if(aro&&Math.abs(e)>(j===0?1:3))continue;poe(q,x+e,-10+j,aro||Math.abs(e)===3?C[e>1?6:3]:cor32(Math.abs(e)+Math.abs(j-5)<3?'#ffe3a2':'#e8963f'));}},10,26);R.plantas.push({x:em(tem.luz),y:y+30,t:caixa.lamp,f:i*2,v:1.1,e:0});R.lampadas.push([em(tem.luz),y+25,i]);}
  if(tem.balde){caixa.balde??=tufo((q,k)=>{for(let j=0;j<34;j++)poe(q,k*j*.22,-36+j,TINTA.palha[j%3?3:5]);for(let j=0;j<8;j++)for(let e=-4+(j>>2);e<=4-(j>>2);e++)poe(q,k*7.6+e,-3+j-4,TINTA.pedra[e>2?6:e<-2?2:j<1?5:4]);},16,38);R.plantas.push({x:em(tem.balde),y:y+42,t:caixa.balde,f:i*2,v:.9,e:0});}
  if(tem.pano){caixa.panos??=[pecaDeRoupa('pano',17,24,TINTA.cinza.slice(0,5)),pecaDeRoupa('camisa',15,16,TINTA.seca.slice(0,6)),pecaDeRoupa('pano',12,30,TINTA.telha.slice(0,5))];const t=caixa.panos[i%3];R.plantas.push({x:em(tem.pano),y:y+5+t.h-2,t,f:i*1.7,v:1+i*.1,e:0});}}
function planoColunas(){caixa.col??=[[53,.7,34,190,['#1d1b24','#25222d','#2f2b38','#3a3644','#464150'],'#35323d',30],[59,.86,30,200,['#0b0a0e','#121015','#1a171e','#25222a','#322e37'],'#24212b',46]].map(([sem,f,y,alt,tons,nev,p])=>{const P=planoDeTras(sem,980,alt,{f,y,tons,nev,perfilA:9,arv:[]}),q=P.c.getContext('2d'),r=semente(sem);q.globalCompositeOperation='destination-over';for(let x=30;x<950;x+=p+r()*p*1.3){const h=70+r()*100,b=alt-22,e=f>.8?5:3;for(let j=0;j<h;j++){const X=x+Math.sin(j/h*2.2)*(r.k??=5),l=e+(j<8?2:0)-(j>h-5&&(j%2)?2:0),k=clamp((j-6)/60,0,1),c=mistura(nev,tons[1],k);R(q,X,b-j,l,1,c);R(q,X+l-1,b-j,1,1,mistura(nev,tons[j%7?3:1],k));}if(r()<.35)for(let i=0;i<5;i++)linha(q,x+4,b-h+4,x+4+(r()-.5)*24,b-h+10+r()*12,tons[1]);}return P;});return caixa.col.map(p=>({...p}));}
TRECHOS.push({id:'carnaubal',a:580,b:1360,on:true,fresta:1010,soltas:12,copa:[960,40,420],lampadas:[],vivo(cx){for(const[x,y,i]of this.lampadas)if(x>cx-60&&x<cx+W+60)luz(x-cx+balanco(x,i*2,1.1,1),y,52,'#e88a3a',.5+.06*Math.sin(amb.t*7+i)+.05*Math.sin(amb.t*12.7+i*3));},etapas(){this.lampadas=[];const a1=ARVORES.find(a=>a.x===860),a2=ARVORES.find(a=>a.x===1090);return etapasDe(this,[
  (T,ac,R)=>{for(const[x,h,s]of[[660,236,21],[735,284,24],[1000,226,27],[1195,262,33]])carnaubaQueimada(T,x,h,s);carnaubaQueimada(T,812,150,36);carnaubaQueimada(T,1168,118,39);carnaubaQueimada(T,1322,170,42);mandacaruNovo(T,640,90,ac);mandacaruNovo(T,960,78,ac);mandacaruNovo(T,1300,110,ac);cercaNova(T,596,642,ac,.4);},
  (T,ac)=>{chaoNovo(T,ac);pegadas(T,760,1340,ac,130);},
  // sem galhos na ponta do lado direito: é por ali que se vê, do alto, a pessoa de vermelho
  (T,ac,R)=>{juazeiro(T,{...a1,limpo:2},ac,R.atras,R.frente,R.galhos);const y=chao(860)-126;R.galhos=R.galhos.filter(q=>q.x<900||Math.abs(q.y-y)>52);R.atras=R.atras.filter(q=>q.x<900||Math.abs(q.y-y)>52);R.frente=R.frente.filter(q=>q.x<900||Math.abs(q.y-y)>52);},
  (T,ac,R)=>{juazeiro(T,{...a2,esp:1,limpo:2},ac,R.atras,R.frente,R.galhos);const y=chao(1090)-122,vista=q=>q.x<900||q.x>1050||Math.abs(q.y-y)>48;R.galhos=R.galhos.filter(vista);R.atras=R.atras.filter(vista);},
  (T,ac,R)=>{const v=pe(860);[{pano:.8},{rede:TINTA.telha},{balde:.86},{cadeira:.55,luz:.8},{lona:TINTA.cinza,panela:.3,trouxa:.75},{lona:TINTA.seca,cadeira:.4}].forEach((t,i)=>abrigo(T,R,a1,i,t));
    escada(T,900,v+1,40,-4,[2,4]);for(const[x,y,l,k]of[[846,v-34,26,4],[854,v-78,30,4],[849,v-122,26,3],[858,v-160,20,3]])garras(T,x,y,l,k);},
  (T,ac,R)=>{const v=pe(1090);[{luz:.85},{rede:TINTA.cinza},{lona:TINTA.telha,bau:.7},{pano:.6,panela:.3},{lona:TINTA.cinza,cadeira:.6,trouxa:.35}].forEach((t,i)=>abrigo(T,R,a2,i,t));escada(T,1044,v+2,38,6,[3]);
    for(const[x,y,l,k]of[[1080,v-30,30,4],[1087,v-74,26,4],[1078,v-112,24,3]])garras(T,x,y,l,k);corda(T,1090-66,Math.round(chao(1090)-42),1090-66,pe(1024)-6,0);},
  (T,ac,R)=>{esculpe(T,550,170,60,56,q=>desenhaPilar(q,560,600,30,n),{r:CALCARIO,gasto:.3});const b=pe(1243),y=Math.round(chao((1225+1262)/2)-38);bau(T,1224,b+1,22,b-y-14);bau(T,1245,b+1,19,b-y-15,-.05);bau(T,1226,y+15,34,15,.03);pisa(T,1225,1262,y);corda(T,1235,y+1,1235,y+15,0);corda(T,1252,y+1,1252,y+15,0);
    seixo(T,772,pe(770)+1,17,11,n);seixo(T,935,pe(935)+1,11,8,n);carcaca(T,612);mala(T,982,pe(982),TINTA.lenho,1);panela(T,1134,pe(1134)+1,6);cadeira(T,1158,pe(1158)+1,1);boneca(T,915,pe(915)+4);cavalinho(T,1270,pe(1280)+6);oficina.roca(R,618,745,ac);}],
  {planos:planoColunas,pulaCapim:(x,ac)=>ac()<.35,galhosPerto:[[700,0],[1016,1],[1212,0]]});}});

// ================= 3. IGREJA DO ÚLTIMO SINO =================
// reboco sobre tijolo. topo(i) corta a parede; clar soma luz
function alvenaria(T,x,b,w,h,sem,{topo=()=>0,luz=()=>0,cheio=.58}={}){const q=ruido(sem);placa(T,x,b-h,w,h,(i,j,o)=>{if(j<topo(i))return false;const v=q(i/25,j/19)*.62+q(i/7+9,j/6)*.38,pePar=Math.max(0,(j-h+30)/30)*.08,perto=Math.max(0,1-(j-topo(i))/16)*.12,lim=cheio-pePar-perto,rac=1-Math.abs(2*q(i/19+40,j/27)-1);
    if(v>lim){const f=j/5|0,k=(i+(f%2)*6)%12,junta=j%5===4||k===0,id=((i+(f%2)*6)/12|0)*7+f*13;o.r=TIJOLO;o.z=junta?-3.4:-1.6+q(i/2,j/2)*1.1;o.s=(junta?-.16:(acaso(id)-.5)*.2)-(v-lim<.03?.16:0);if(!junta&&acaso(id+3)>.95){o.z=-5;o.s=-.3;}}
    else{o.r=CALCARIO;o.z=q(i/15,j/12)*2.6+q(i/3,j/3)*.8-(rac>.965?1.9:0);o.s=(q(i/31+3,j/43)-.5)*.3-(rac>.965?.14:0)-pePar*1.4-(q(i/3.2,j/60+5)>.68?.09:0);}
    o.s+=luz(i,j)-(i<3?.08:0)+(i>w-3?.12:0);},{base:.39,forca:.22,cinza:.12});}
const pilastra=(T,x,b,w,h)=>placa(T,x,b-h,w,h,(i,j,o)=>{if(n((x+i)/4,j/7+50)>.84)return false;o.r=CALCARIO;o.z=Math.min(i+1,w-i,3)*1.2+n(i/3,j/5)*1.4;o.s=.03+(j>h-14?-.08:0);},{base:.4,forca:.24});
function janelaQuente(T,x,b,w,h,quebra){const c=w/2,arco=i=>Math.round((1-Math.sqrt(Math.max(0,1-((i+.5-c)/c)**2)))*c);for(let i=-4;i<w+4;i++){const a=i<0||i>=w?c+3:arco(i);for(let j=-4;j<h+3;j++){const d=j>=a&&i>=0&&i<w&&j<h;if(j<a-4)continue;if(!d){poe(T,x+i,b-h+j,CALCARIO[clamp(4+(i>w?1:0)+(j<c?1:0)-(n((x+i)/3,j/4)>.6?2:0),1,7)]);continue;}
      const r=Math.hypot((i-c)/c,(j-h*.72)/(h*.75)),v=1-r*.6+(n((x+i)/4,j/7)-.5)*.3+(dither(i,j)-.5)*.1,mol=i===c||i===c-1||j%13===0||Math.abs(i-c)===7&&j>c;const furo=quebra&&n((x+i)/6+20,j/8)>.56;poe(T,x+i,b-h+j,mol&&!furo?BREU:furo?cor32(v>.62?'#ffcf86':'#d9853f'):cor32(v>.82?'#ffc774':v>.62?'#ef9a48':v>.42?'#c56a32':v>.24?'#8c4227':'#4f241d'));}}
  tabua(T,x-5,b,w+10,4,.12);}
TRECHOS.push({id:'igreja',a:2104,b:2440,on:true,fresta:2352,soltas:7,copa:[2320,60,200],etapas(){const x=IGREJA,b=IB,nx=x+80,nw=204;return etapasDe(this,[
  (T,ac,R)=>{igrejaDe();carnaubaQueimada(T,2425,200,51);oficina.andaime(T);
    // nave: reboco caído, canto direito desabado até os tijolos
    alvenaria(T,nx,b,nw,162,311,{topo:i=>i>nw-34?(i-nw+34)*.0:0,luz:(i,j)=>[29,80,131,180].reduce((s,k)=>s+Math.max(0,1-Math.hypot(i-k,(j-68)*.7)/34)*.13,0)-smooth((22-j)/22)*.2});for(const i of[0,50,101,152,196])pilastra(T,nx+i,b,8,160);},
  T=>{for(const[i,q]of[[17,0],[68,1],[119,0],[168,1]])janelaQuente(T,nx+i,b-58,24,72,q);},
  // telhado com rombo: o céu, os caibros e o clarão de dentro
  T=>{telhadoBarro(T,nx+nw/2,b-162,nw+18,154,48);const rombo=(X,Y)=>Math.hypot((X-(nx+142))/42,(Y-(b-184))/17)+(n(X/7,Y/5)-.5)*.75<1&&Y>b-205&&Y<b-169;for(let Y=b-206;Y<b-168;Y++)for(let X=nx+80;X<nx+nw;X++)if(rombo(X,Y)){const k=(Y-b+206)/38,q=k+(n(X/9,Y/7)-.5)*.3+(dither(X&3,Y&3)-.5)*.16;poe(T,X,Y,cor32(q>.9?'#a8552c':q>.72?'#6a3022':q>.5?'#35191a':q>.28?'#1a0f13':'#0c090d'));}
    for(let i=0;i<7;i++){const X=nx+104+i*13,q=i===2||i===5;viga(T,[[X,b-168],[X+(i-3)*-1,q?b-182:b-207]],1.8,-.06);}viga(T,[[nx+96,b-190],[nx+190,b-186]],1.7,-.04);tabua(T,x+105,b-210,154,4,.1);pisa(T,x+105,x+259,b-210);},
  T=>{tabua(T,x-64,b-168,348,6,.06);pisa(T,x-64,x+284,b-168);
    alvenaria(T,x,b,80,296,517,{cheio:.6,luz:(i,j)=>(i>68?.05:0)-(j>126&&j<136||j>80&&j<88?.12:0)});for(const i of[0,71])pilastra(T,x+i,b,9,296);for(const j of[152,212,296])tabua(T,x-4,b-j,88,5,.1);
    let X=x+58;for(let j=0;j<150;j++){X+=(n(j/4,9)-.5)*2.2-.12;poe(T,X,b-250+j,BREU);if(j%3)poe(T,X+1,b-250+j,BREU);poe(T,X+2,b-250+j,CALCARIO[6]);}},
  T=>{telhadoBarro(T,x+40,b-297,90,8,38);daIgreja(T,x+20,b-362,40,30,{gasto:0});daIgreja(T,x+12,b-292,56,76,{r:TINTA.lenho,gasto:0});daIgreja(T,x+20,b-202,40,40,{r:CALCARIO,gasto:.2,claro:1.1});daIgreja(T,x+5,b-108,70,109,{r:TINTA.lenho,gasto:.2,claro:1.05});pisa(T,x-4,x+84,b-250);
    for(let j=3;j<70;j++)if(n(j/5,21)>.42)poe(T,x+41,b-j,cor32(n(j/3,22)>.5?'#ef9a48':'#8c4227'));for(let i=-17;i<18;i++)if(Math.abs(i)>2)poe(T,x+40+i,b-5,cor32(n(i/3,23)>.4?'#c56a32':'#4f241d'));},
  // entulho do canto que caiu
  (T,ac)=>{for(let i=0;i<34;i++){const u=ac(),X=2376+u*58,q=(1-Math.abs(u-.4)*1.5)*13;seixo(T,X|0,b-ac()*Math.max(0,q)|0,3+ac()*7|0,2+ac()*5|0,n,{r:ac()<.5?TIJOLO:CALCARIO});}viga(T,[[2372,b],[2408,b-19],[2432,b-26]],2.3,.02);viga(T,[[2392,b],[2416,b-14]],1.8,-.05);chaoNovo(T,ac);},
  // imagem do lugar: os sapatos de quem entrou, em fila, virados para a porta. Ninguém saiu.
  (T,ac)=>{const par=(X,y,l,c,k)=>{X=Math.round(X);for(let i=-2;i<l+6;i++)for(let j=-2;j<4;j++)if(((i-l/2-1)/(l/2+4))**2+((j-.5)/3)**2<1)poe(T,X+i,y-1+j,TINTA.terra[0]);sapato(T,X+3,y-2,l,c,k);sapato(T,X,y+1,l,c,k);};
    for(let i=0;i<9;i++){const X=2194+i*21+ac()*5;par(X,pe(X)-1,[9,8,6,9,8][i%5],i*5+1,i);}
    for(let f=0;f<2;f++)for(let i=0;i<8;i++){const X=2106+f*13+i*26+ac()*4;if(X>2296)continue;par(X,pe(X)+8+f*9,[10,7,9,10,8][(i*3+f*2)%5],ac()*6|0,i*3+f*2+1);}
    boneca(T,2205,pe(2205)+30);for(const X of[2108,2186]){for(let j=0;j<4;j++)poe(T,X,pe(X)-j,TINTA.palha[5]);}}],
  {pulaCapim:x=>x<2290});},
  // fumaça que sai do rombo
  vivo(cx){if(!bruma.nuvens)fazFumo();for(let i=0;i<9;i++){const v=(amb.t*.055+i/9)%1,x=2322+Math.sin(i*4+amb.t*.2)*7+v*(46+vento(2320)*40),y=IB-196-v*150;fumo(1,x-cx,y,Math.sin(v*Math.PI)*.3);}g.globalAlpha=1;luz(2330-cx,IB-180,46,'#c45a2a',.3+.07*Math.sin(amb.t*5.3)+.04*Math.sin(amb.t*11));}});

// ================= 4. ESTRADA DA FUGA =================
const PAPEL=[rampa('#14171a','#1f2427','#2d3335','#3e4543','#525850','#676b5f','#7e8070'),rampa('#19130f','#292019','#3c3024','#534331','#6b5840','#846f52','#9c8768'),rampa('#16131b','#231e29','#342d3a','#48404e','#5e5463','#756a78','#8d8290')];for(let i=0;i<3;i++)PAPEL[i]=apaga(PAPEL[i],.4,.95);
// casas abertas ao meio: cada bloco antigo virou um cômodo, com o mesmo topo
function ruinas(T,ac){const X0=2806,X1=3126,H1=132,q=ruido(909),blocos=PEDRAS.filter(p=>p[0]>2800&&p[0]<3100).map(([a,b,h])=>({a,b,y:Math.round(chao((a+b)/2)-h)})),dentro=X=>blocos.find(k=>X>=k.a-2&&X<=k.b+2);
  const topo=X=>{const k=dentro(X);if(k)return X<k.a||X>k.b?k.y+3:k.y;const e=blocos.reduce((r,k)=>Math.min(r,k.y+9+Math.min(Math.abs(X-k.a),Math.abs(X-k.b))*.95),1e9);return Math.min(e,pe(X)-26)+q(X/4,3)*13;};
  const sala=X=>X<2884?0:X<3052?1:2;relevo(T,X0,60,X1-X0,170,(X,Y,o)=>{const b=pe(X);if(Y>b||X<X0+q(Y/6,1)*9||X>X1-q(Y/6,2)*12)return false;const t=topo(X);if(Y<t)return false;const d=Y-t,k=dentro(X),bl=blocos.some(z=>Math.abs(X-z.a)<4||Math.abs(X-z.b)<4)&&k,v=q(X/19,Y/16)*.6+q(X/6+9,Y/6)*.4,fora=d<4+q(X/5,8)*7||bl;
    if(fora||v>.61){const f=Y/5|0,i=(X+(f%2)*6)%12;o.r=TIJOLO;o.z=Y%5===4||i===0?-3:-.6+q(X/2,Y/2);o.s=(acaso(((X+(f%2)*6)/12|0)*7+f*13)-.5)*.2-(k?0:.08)+(bl?.05:0);return;}
    const P=PAPEL[sala(X)],s=sala(X),i=((X%14)+14)%14,j=((Y+(Math.floor(X/14)%2)*7)%14+14)%14,flor=Math.abs(i-7)+Math.abs(j-7),lista=s===1?(X%8<3):s===0?flor<3||flor===5&&(i+j)%2:(X%12<1||Y%12<1);o.r=v>.56?CALCARIO:P;o.z=q(X/11,Y/9)*2+(v>.56?-1.2:0)-(v>.55&&v<.565?1:0);o.s=(v>.56?-.12:lista?.13:0)-(b-Y<13?-.02:0)-(k?0:.1)-Math.max(0,(Y-b+40)/40)*.12;if(b-Y<12&&v<=.56){o.r=TINTA.lenho;o.s=b-Y===11?.1:-.05;}},{base:.38,forca:.2,cinza:.16});
  for(const k of blocos){pisa(T,k.a,k.b+1,k.y);for(let X=k.a;X<=k.b;X++)poe(T,X,k.y+1,TIJOLO[6]);}
  // janela com o céu do outro lado, e o retângulo claro de um retrato que levaram
  const y=pe(3000)-86;vao(T,2984,y,28,36);for(const[a,b,c,d]of[[2982,y-2,2982,y+38],[3013,y-2,3013,y+38],[2980,y-3,3016,y-3],[2979,y+38,3017,y+38]])viga(T,[[a,b],[c,d]],1.8,.08);risco(T,2998,y,2998,y+18,TINTA.lenho[4],2);risco(T,2984,y+17,2997,y+17,TINTA.lenho[4]);risco(T,3003,y+36,3008,y+22,TINTA.cinza[4]);
  for(const[X,Y,w,h]of[[2906,pe(2912)-62,13,17],[3086,pe(3090)-58,12,15]])for(let j=0;j<h;j++)for(let i=0;i<w;i++){const f=i<1||j<1||i>w-2||j>h-2;poe(T,X+i,Y+j,f?PAPEL[1][1]:PAPEL[X<3000?1:2][5+((i+j)%5===0?-1:0)]);}
  // cama de ferro e cadeira
  const cb=pe(2944)+1;for(const X of[2939,2963])viga(T,[[X,cb],[X,cb-(X<2950?26:18)]],1.2,.1,TINTA.pedra);risco(T,2939,cb-26,2939,cb-12,TINTA.pedra[5]);risco(T,2939,cb-11,2963,cb-11,TINTA.pedra[5],2);for(let j=14;j<26;j+=5)risco(T,2936,cb-j,2942,cb-j,TINTA.pedra[5]);cadeira(T,3060,pe(3060)+1,-1);}
// a surpresa da estrada: uma porta em pé, com batente e trinco, e casa nenhuma em volta
function portaSozinha(T,x){const b=pe(x)+1;placa(T,x-13,b-62,27,62,(i,j,o)=>{o.r=PAPEL[0];const al=(i>4&&i<11||i>15&&i<22)&&(j>6&&j<27||j>33&&j<55);o.z=(al?-1.4:1)+n((x+i)/1.4,j/15)*1.5;o.s=(al?-.07:.02)+(n(i/4,j/4+70)>.62?-.13:0);},{base:.44,forca:.3});viga(T,[[x-16,b],[x-16,b-66]],2.6,.09);viga(T,[[x+16,b],[x+16,b-66]],2.6,.12);viga(T,[[x-20,b-67],[x+20,b-67]],2.8,.12);for(const[i,c]of[[0,5],[1,6]])for(let j=0;j<3;j++)poe(T,x+8+i,b-30+j,TINTA.palha[c]);tabua(T,x-19,b-2,39,3,.08);}
function carrocaTombada(T,x,b){const roda=(cx,cy,r0,s)=>placa(T,cx-r0-1,cy-r0-1,r0*2+3,r0*2+3,(i,j,o)=>{const X=i-r0-1,Y=j-r0-1,d=Math.hypot(X,Y),t=Math.atan2(Y,X)+.3;if(d>r0)return false;const aro=d>r0-3,raio=Math.abs(((t*8/TAU+8.5)%1)-.5)*d*.785<1;if(!aro&&!raio&&d>3.2)return false;o.r=TINTA.lenho;o.z=aro?2:d<3.2?4:1;o.s=s;},{base:.42,forca:.24});
  roda(x+48,b-27,14,-.05);placa(T,x,b-27,58,28,(i,j,o)=>{const y=27-j,h=lerp(24,12,i/58);if(y>h||i%9===8&&y>3||n(i/4,j/5)>.86)return false;o.r=TINTA.lenho;o.z=n(i/9,j/1.3)*2+(y>h-3?2:0);o.s=(y>h-2?.12:-.05)-(Math.floor(i/9)%2)*.05;},{cinza:.25});viga(T,[[x+4,b-20],[x-20,b-9],[x-40,b+2]],2.2,.03);viga(T,[[x+4,b-10],[x-26,b+1]],2,-.03);roda(x+20,b-12,14,.05);}
TRECHOS.push({id:'estrada',a:2440,b:3440,on:true,fresta:3150,soltas:12,copa:[2900,20,700],etapas(){const a1=ARVORES.find(a=>a.x===2640),a2=ARVORES.find(a=>a.x===3260);return etapasDe(this,[
  (T,ac,R)=>{carnaubaQueimada(T,2446,196,61);carnaubaNova(T,3400,240,17,R.atras);mandacaruNovo(T,2572,104,ac);mandacaruNovo(T,2790,80,ac);mandacaruNovo(T,3346,92,ac);cercaNova(T,3180,3222,ac,.7);cercaNova(T,3300,3330,ac,.5);},
  (T,ac)=>ruinas(T,ac),
  (T,ac)=>{portaSozinha(T,3148);chaoNovo(T,ac);pegadas(T,2460,3420,ac,330);},
  (T,ac,R)=>juazeiro(T,{...a1,esp:1},ac,R.atras,R.frente,R.galhos),
  (T,ac,R)=>juazeiro(T,a2,ac,R.atras,R.frente,R.galhos),
  // o rastro: o que pesava foi ficando
  (T,ac,R)=>{const M=[TINTA.lenho,TINTA.telha,TINTA.pedra];for(const[x,c,o]of[[2470,0,1],[2560,2,0],[2612,1,1],[2790,2,1],[3052,0,1],[3188,1,0],[3216,2,1],[3372,0,1]])mala(T,x,pe(x)+1,M[c],o);carrocaTombada(T,2716,pe(2740)+1);colchao(T,3296,pe(3320)+2);cadeira(T,2596,pe(2596)+1,1);cavalinho(T,2486,pe(2496)+7);boneca(T,3024,pe(3024)+6);boneca(T,2828,pe(2828)+5);panela(T,2772,pe(2772)+2,5);panela(T,3240,pe(3240)+4,4);carcaca(T,3186);
    for(let i=0;i<34;i++){const x=2456+ac()*960,p=4+ac()*13;if(p>beira(x)-3)continue;sapato(T,x|0,pe(x)+p|0,6+ac()*3|0,ac()*6|0,1);}for(let i=0;i<26;i++){const x=2456+ac()*960|0,y=pe(x)+3+ac()*13|0,c=TINTA.cinza;for(let k=0;k<4;k++){poe(T,x+k,y,c[6]);poe(T,x+k+1,y+1,c[5]);}}
    seixo(T,3424,pe(3424)+1,18,14,n);oficina.roca(R,2448,2556,ac);
    caixa.panos2??=[pecaDeRoupa('pano',11,20,TINTA.cinza.slice(0,5)),pecaDeRoupa('camisa',14,15,TINTA.telha.slice(0,5))];R.plantas.push({x:2988,y:pe(3000)-67,t:caixa.panos2[0],f:1,v:1.1,e:0},{x:2594,y:Math.round(chao(2640)-126)+17,t:caixa.panos2[1],f:3,v:1.2,e:0},{x:3200,y:Math.round(chao(3260)-124)+20,t:caixa.panos2[0],f:5,v:.9,e:0});}],
  {pulaCapim:(x,ac)=>x>2806&&x<3126&&ac()<.75||Math.abs(x-3148)<20||x>2690&&x<2780,galhosPerto:[[2560,0],[2806,1],[3104,0],[3300,1]]});}});

// ================= 5. LAJEDO DA QUEDA =================
// a ossada: costelas como arcos no horizonte, espinha meio enterrada e o crânio deitado. Ninguém no jogo comenta.
function planoOssada(){if(!caixa.ossada){const L=1000,A=236,T=folha32(0,0,L,A),O=rampa('#201e27','#2a2732','#363340','#444050','#545061','#676274','#7d788a'),q=[];const ch=x=>A-30-Math.sin(x*.006)*5;
    for(let i=0;i<9;i++){const x=300+i*62-(i>5?(i-5)*8:0),h=[104,142,168,182,184,172,146,112,74][i],d=26+h*.2,e=lerp(5.5,8,h/184);q.push([[x-10,ch(x)+16,e+1],[x+d*.55,ch(x)-h*.42,e],[x+d*.5,ch(x)-h*.82,e*.8],[x-d*.35,ch(x)-h,e*.55],[x-d*1.15,ch(x)-h*.86,e*.22]]);}
    q.push([[250,ch(0)+4,9],[360,ch(0)-8,11],[520,ch(0)-13,12],[700,ch(0)-7,10],[820,ch(0)+4,7],[930,ch(0)+15,4]]);tubos(T,q,{r:O,n:m,casca:.5,base:.36,forca:.24,cinza:0});for(let i=0;i<22;i++){const x=270+i*28;tubos(T,[[[x,ch(0)-4,4],[x+3,ch(0)-22-Math.sin(i/22*Math.PI)*8,2]]],{r:O,n:m,casca:.3,base:.36});}
    relevo(T,40,70,240,150,(X,Y,o)=>{const u=(X-172)/88,v=(Y-164)/60,cr=u*u+v*v+(n(X/22,Y/22)-.5)*.2,foc=Math.hypot((X-88)/60,(Y-184)/27)<1,olho=Math.hypot((X-134)/23,(Y-150)/19)+(n(X/8,Y/8)-.5)*.2<1,nariz=Math.hypot((X-62)/9,(Y-176)/7)<1;if(cr>1&&!foc||Y>ch(X)+8)return false;const trinca=1-Math.abs(2*n(X/27+8,Y/31)-1);if(olho||nariz)return false;const de=Y>190&&X<140&&(X%11<2);o.r=O;o.z=Math.sqrt(Math.max(0,1-Math.min(1,foc&&cr>1?Math.hypot((X-88)/60,(Y-184)/27)**2:cr)))*26+n(X/9,Y/8)*3-(trinca>.96?3:0)-(de?4:0);o.s=-(trinca>.96?.1:0);},{base:.36,forca:.17,oclusao:.03});
    const furo=cor32('#15131b');for(let y=120;y<190;y++)for(let x=40;x<165;x++){const k=y*L+x;if(!T.d[k]&&Math.hypot((x-134)/27,(y-150)/23)<1.1||!T.d[k]&&Math.hypot((x-62)/10,(y-176)/8)<1.1)T.d[k]=furo;}
    const N=cor32('#35323d'),r=rampa('#1d1b24','#25222d','#2f2b38');for(let x=0;x<L;x++){const be=Math.min(1,x/80,(L-x)/80),y0=Math.round(ch(x)+4-n(x/40,4)*13-n(x/7,5)*4);for(let y=y0;y<A;y++)if(dither(x,y)<be*1.2)poe(T,x,y,r[y-y0<2?2:y-y0<7?1:0]);for(let y=60;y<A;y++){const k=y*L+x;if(T.d[k])T.d[k]=misto(T.d[k],N,Math.round(smooth((y-128)/102)*.86*8+(n(x/40,y/9)-.5)*1.6)/8);}}
    caixa.ossada=emCanvas(T);}
  return[{c:caixa.ossada,f:.5,y:-2,x:130},{...planosMortos()[1],al:.55}];}
TRECHOS.push({id:'lajedo',a:3440,b:3960,on:true,soltas:0,etapas(){return etapasDe(this,[
  (T,ac,R)=>{carnaubaQueimada(T,3464,206,71);mandacaruNovo(T,3446,74,ac);seixo(T,3452,pe(3452)+1,24,30,n);seixo(T,3480,pe(3480)+1,11,9,n);mala(T,3490,pe(3490)+1,TINTA.telha,0);chaoNovo(T,ac);},
  (T,ac)=>{for(const[x,l,a]of[[3562,12,4],[3655,15,5],[3820,10,4],[3900,15,8],[3946,20,17]])seixo(T,x,pe(x)+1,l,a,n);}],
  {planos:planoOssada,pulaCapim:x=>x>3500&&x<3940,galhosPerto:[[3476,0]]});}});

// ================= 6. A NÉVOA =================
// [x, altura em px, jeito]. Parados, de frente para ele. Somem quando ele chega perto; na luta do lajedo não aparecem.
const VULTOS=[[3974,49,0],[3999,33,1],[4011,55,2],[4036,52,0],[4052,31,1],[4070,57,0],[4094,53,2],[4120,50,0]].map(([x,h,j],i)=>({x,h,j,k:0,i}));
function silhueta(h,j,i){const w=30,T=folha32(0,0,w,h+4),c=cor32('#1b1922'),d=cor32('#2a2733');const cb=h*.13,om=h*(j===2?.13:.11);for(let y=0;y<h;y++){const t=y/h;let l=t<.15?Math.sqrt(Math.max(0,1-((t-.075)/.08)**2))*cb*.75:t<.2?cb*.35:t<.26?lerp(cb*.5,om,(t-.2)/.06):t<.55?om*(1-(t-.26)*.5):j===2?om*(.86+(t-.55)*1.5):om*.72;const s=(j===1?0:Math.sin(t*3+i)*.8);for(let x=-Math.ceil(l);x<=l;x++){if(j!==2&&t>.58&&Math.abs(x)<1)continue;if(t>.86&&dither(x&3,y&3)<(t-.86)*6)continue;poe(T,w/2+x+s,y+2,x>l-1.5?d:c);}if(t>.26&&t<.6&&j!==1)for(const q of[-1,1])poe(T,w/2+q*(om+.8)+s,y+2,c);}return emCanvas(T);}
TRECHOS.push({id:'nevoa',a:3960,b:4150,on:true,soltas:0,etapas(){return etapasDe(this,[
  (T,ac,R)=>{carnaubaQueimada(T,3972,190,81);mandacaruNovo(T,3996,96,ac);seixo(T,3974,pe(3974)+1,22,20,n);cercaNova(T,4010,4120,ac,.3);mala(T,4046,pe(4046)+1,TINTA.lenho,0);chaoNovo(T,ac);pegadas(T,3970,4130,ac,50);
    for(let x=4086;x<4150;x++)for(let y=140;y<AB;y++){const k=(x-4086)/64;if(n(x/7,y/5)*.55+dither(x&3,y&3)*.45<k){const i=(y-T.y0)*T.w+x-T.x0;T.d[i]=0;}}},
  ()=>{for(const v of VULTOS)v.c=silhueta(v.h,v.j,v.i);}],{});},
  passo(dt){const some=hist.chefe==='queda'||hist.chefe==='luta';for(const v of VULTOS){const d=Math.abs(pj.x-v.x),alvo=some||d<104?0:d>132?1:v.k>.5?1:0;v.k=lerp(v.k,alvo,1-Math.pow(alvo?.7:.05,dt));}},
  // desenhados depois do barranco de névoa: recortes escuros dentro do claro
  vultos(cx){if(!bruma.nuvens)fazFumo();for(const v of VULTOS){if(!v.c||v.k<.02)continue;const longe=v.i%3===1?0:v.i%3*3,x=v.x-cx,y=pe(v.x)-v.h-2-longe,z=1-v.k;fumo(0,x,y+v.h*.6,.24+.1*Math.sin(amb.t*.4+v.i));g.globalAlpha=v.k*(.84-longe*.05-v.i*.03);g.drawImage(v.c,Math.round(x-15-z*4),Math.round(y-z*10));if(z>.05)fumo(1,x,y+v.h*.4-z*14,z*v.k*2.2);}g.globalAlpha=1;}});
// a ponta do mundo antigo fica por baixo do fim do trecho: a névoa do capítulo cobre a emenda
const finda=TRECHOS[TRECHOS.length-1].etapas;TRECHOS[TRECHOS.length-1].etapas=function(){const l=finda.call(this),f=l.pop();l.push(()=>{f();const[c,q]=novo(this.b-this.a,AB+TOPO);q.drawImage(amb.mundo,4086,0,64,AB+TOPO,4086-this.a,0,64,AB+TOPO);q.drawImage(this.c,0,0);this.c=c;});return l;};
}
