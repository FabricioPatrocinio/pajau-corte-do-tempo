// O brejo do capítulo 3: um mundo próprio, de dia, com buritis, paredão de arenito, cachoeira e água clara que reflete.
// Fica fora do mundo noturno (amb.mundo) e só é desenhado quando o capítulo começa. x do mundo vai de CAP3 em diante.
'use strict';
const C3={a:CAP3+60,ini:CAP3+200,pedra:10214,queda:10330,lava:10262,estrada:10960,cidade:11660,portao:12120,fim:12320};
const BX=CAP3,BL=3480;                                  // origem e largura do desenho
COLINAS.push([9160,150,10],[9430,90,-9],[9690,120,-11],[10370,540,-14],[11120,110,-10],[11420,170,18],[11900,150,8]);
const brejo={c:null,camadas:[],agua:null,som:null,luz:1};
// águas: [centro, profundidade no centro]. As margens saem do relevo.
const AGUAS=[[9430,7],[9690,9],[10370,15],[11120,8]].map(([c,p])=>{const n=Math.round(chao(c))-p;let a=c,b=c;while(chao(a)>n+.5)a--;while(chao(b)>n+.5)b++;return{a,b,n};});
const naAgua=x=>AGUAS.find(q=>x>q.a&&x<q.b);
// degraus do paredão, à direita da queda: [x0, x1, altura]
const DEGRAUS=[[10452,10512,42],[10520,10584,82],[10446,10514,122],[10524,10590,164],[10440,10516,204]];
for(const[a,b,h]of DEGRAUS)piso(a,b,Math.round(chao(10370))-h);
piso(11236,11300,Math.round(chao(11268))-40);piso(11310,11372,Math.round(chao(11340))-80);
for(const[x,t,z]of[[10556,'vida',164],[11340,'vida',80],[11820,'guarda',4]])frutos.push({x,tipo:t,z:assenta(x,z),espera:0});
RELATOS.push([10478,204,'AQUI EM CIMA O AR É LIMPO. SE ESCONDAM NA SERRA.'],[11268,40,'PARECIA UM ANJO. QUEM CHEGOU PERTO MORREU.'],[11910,4,'NÃO FORAM OS MONSTROS QUE CORTARAM ESSA PAREDE.']);

// ---------- peças ----------
// buriti: tronco liso e claro, coroa redonda de leques, saia de folha seca e cachos vermelhos
function buriti(q,x,b,h,r,C,e=2){const topo=b-h,cv=(r()-.5)*7*e,px=y=>x+Math.sin((y-topo)/h*2.6)*cv*.5;
  for(let y=topo;y<b;y++){const k=(y-topo)/h,l=(k>.93?3.4+(k-.93)*22:k<.08?2.6:3.2)*e,X=Math.round(px(y)-l/2);R(q,X,y,Math.round(l),1,(b-y)%(4*e)===0?C[0]:C[1]);if(e>=1){R(q,X,y,1,1,C[0]);R(q,X+Math.round(l)-Math.max(1,e|0),y,Math.max(1,e|0),1,C[2]);}}
  const ox=px(topo),leque=(a,len,raio,c,cl)=>{const ex=ox+Math.cos(a)*len,ey=topo+Math.sin(a)*len+Math.abs(Math.cos(a))*len*.22,n=Math.round(9+raio*.9);linha(q,ox,topo,ex,ey,c);for(let i=0;i<n;i++){const s=a+(i/(n-1)-.5)*4.3,L=raio*(.8+.2*Math.cos((s-a)*1.2)),fx0=ex+Math.cos(s)*L,fy=ey+Math.sin(s)*L+L*.16;linha(q,ex,ey,fx0,fy,s<-.2&&s>-2.2&&i%2?cl:c);}};
  for(let i=0;i<7;i++){const a=.5+i/6*2.15;leque(a,6*e,5.5*e,C[6],C[7]);}                                          // folhas secas penduradas
  for(const s of[-1,1])for(let j=0;j<9*e;j++)R(q,ox+s*(3+j*.12)*e*.8+(j%3),topo+2*e+j,2,1,j%3?C[8]:C[0]);          // cachos
  const n=e>=1.5?15:10;for(let i=0;i<n;i++){const a=-Math.PI/2+(i/(n-1)-.5)*3.9+(r()-.5)*.2;leque(a,(8+r()*5)*e,(6+r()*2)*e,i%2?C[3]:C[4],C[5]);}}
const VERDE=['#5c5148','#8c8074','#c9bda6','#23442f','#33603b','#86b357','#6b5233','#a5834e','#93402c'];
const LONGE3=c=>[c,c,c,c,c,c,c,c,c];
function arbusto(q,x,b,l,a,n,C){for(let i=-l;i<=l;i++){const t=Math.sqrt(Math.max(0,1-(i/l)**2))*a*(.75+n((x+i)/6,3)*.5);for(let j=0;j<t;j++){const v=n((x+i)/4,(b-j)/3),u=j/t;R(q,x+i,b-j,1,1,v>.6&&u>.45?C[2]:v>.5||u>.82?C[1]:C[0]);}}}
function taboa(q,x,b,r,n=9){for(let i=0;i<n;i++){const h=16+r()*26,c=(r()-.5)*12,x0=x+(r()-.5)*16;linha(q,x0,b,x0+c*.4,b-h*.6,'#2c5233');linha(q,x0+c*.4,b-h*.6,x0+c,b-h,i%2?'#6f9c4b':'#3d6f3e');if(i%3===0){R(q,x0+c*.4-1,b-h*.6-9,3,8,'#6a4327');R(q,x0+c*.4+1,b-h*.6-9,1,8,'#a06a3c');}}}
// Serra da Ibiapaba, divisa do Ceará com o Piauí (referência do usuário): paredão de arenito mais alto que a tela, mata em cima e nos degraus
const topoSerra=(x,n)=>{const u=x-10370,e=u<0?smooth((x-10030)/190):smooth((10770-x)/170);return 470*e*(u<0?.62+.38*smooth((x-10120)/120):1)-n(x/13,3)*22*e-(n(x/34,8)>.55?26*e:0);};
// árvore de mata: tronco fino e copa larga feita de tufos. C = escuro, médio, claro
function copa(q,x,b,h,l,n,C,r){for(let j=0;j<h;j++)R(q,x+Math.sin(j*.09)*2,b-j,j<h*.3?3:2,1,'#3b3029');for(let k=0;k<4;k++)linha(q,x,b-h*.62,x+(r()-.5)*l*1.3,b-h*(.8+r()*.2),'#3b3029');for(const[d,e,m]of[[0,.1,.72],[-.46,-.02,.6],[.48,.0,.58],[-.2,-.07,.66],[.24,-.06,.62]])arbusto(q,Math.round(x+d*l),Math.round(b-h*(.78+e)),Math.round(l*m),Math.round(l*m*.95),n,C);}
const MATA3=['#1d3a2c','#2f5c3d','#6f9a4a'];
function paredao(q,n){const b=Math.round(chao(10370)),P=['#3b332f','#57483e','#75604d','#94795c','#bd9d74'],r=semente(611),topo=x=>b-topoSerra(x,n);
  for(let x=10030;x<10770;x++){const y0=Math.round(topo(x));if(y0>=b)continue;const bl=n(x/27,40),vao=Math.abs(x-C3.queda);for(let y=y0;y<b+3;y++){
      const Y=y+600+n(x/110,2)*20+bl*5,cam=Math.floor(Y/37),jun=Y%37-n(x/15,cam)*9,face=n(cam*7.3+x/26,cam*3.1+Y/46),tom=n(x/8,(y+600)/5);let i=face>.62?3:face>.38?2:1;if(jun>-1.5&&jun<.8)i=0;else if(jun>0&&jun<3)i=Math.min(4,i+1);if(tom<.3)i=Math.max(0,i-1);if(n(x/4,Y/90)>.8)i=Math.max(0,i-1);
      if(vao<46+n(1,y/30)*20){i=Math.max(0,i-1);if(vao<20)i=Math.min(i,1);}const gruta=y>b-64&&vao<78-(b-y)*.35;if(gruta)i=tom>.62?1:0;
      const musgo=n(x/9,(y+600)/13),perto=vao<74&&musgo>.66||jun<5&&n(x/11,cam)>.7||y>b-20&&musgo>.5;R(q,x,y,1,1,perto&&!gruta?(tom>.6?'#79a04c':tom>.42?'#3f6b3f':'#264a33'):P[i]);}}
  for(let x=10052;x<10752;x+=17+r()*16){const y=Math.round(topo(x));if(b-y<30)continue;r()<.5?copa(q,x,y+4,24+r()*26,13+r()*9,n,MATA3,r):arbusto(q,x|0,y+4,10+r()*8|0,9+r()*9,n,MATA3);}
  for(let k=0;k<34;k++){const x=10070+r()*660|0,y=b-60-r()*330|0;if(y<topo(x)+20||Math.abs(x-C3.queda)<34)continue;arbusto(q,x,y,5+r()*11|0,4+r()*8,n,MATA3);for(let c=0;c<3;c++){const h=8+r()*26;for(let j=0;j<h;j++)R(q,x-6+c*6+Math.sin(j*.2+c)*1.4,y+j,1,1,j%4?'#2f5c3d':'#6f9a4a');}}
  for(const[a,c,h]of DEGRAUS){const y=b-h;for(let x=a-4;x<=c+4;x++){const e=8+n(x/6,h)*11;for(let j=0;j<e;j++)R(q,x,y+j,1,1,j<1?'#f0dcae':j<3?'#bd9d74':n(x/5,j/3)>.5?'#75604d':'#4a3d35');if(n(x/4,h)>.6)for(let j=0;j<3+n(x/3,1)*8;j++)R(q,x,y+3+j,1,1,j%3?'#3f6b3f':'#79a04c');}}}
function laje(q,x,b,l,a,n){for(let i=-l;i<=l;i++){const t=a*(1-Math.pow(Math.abs(i)/l,4));for(let j=0;j<t+3;j++){const v=n((x+i)/7,j/3);R(q,x+i,b+3-j,1,1,j>t+1?'#f0d6ae':v>.6?'#b08a68':v<.35?'#5a4238':'#856350');}}}
function fazPlano3(){const[c,q]=novo(BL,AB+TOPO),r=semente(8181),n=ruido(313);q.translate(-BX,TOPO);const pe=x=>Math.round(chao(x))+1;
  paredao(q,n);
  for(const[x,h]of[[9080,214],[9540,262],[9575,206],[10850,266],[11205,240]])buriti(q,x,pe(x),h,r,VERDE,2);
  for(const[x,h,l]of[[8980,150,52],[9240,120,40],[9330,176,58],[9820,160,56],[9900,118,40],[9985,186,60],[10800,170,56],[10930,130,44],[11020,108,38],[11480,120,40]])copa(q,x,pe(x),h,l,n,MATA3,r);
  for(let x=BX+20;x<11640;x+=26+r()*70){if(naAgua(x)||(x>10050&&x<10750))continue;arbusto(q,x,pe(x),9+r()*16,9+r()*17,n,['#23442f','#35603a','#79a650']);}
  for(const w of AGUAS){for(const x of[w.a-4,w.a+9,w.b-8,w.b+6])taboa(q,x,pe(x),r,8);}taboa(q,10700,pe(10700),r,12);
  cidade3(q,pe,n,r);
  laje(q,C3.pedra,pe(C3.pedra),30,19,n);laje(q,10290,pe(10290),13,10,n);laje(q,10420,pe(10420),17,13,n);laje(q,10642,pe(10642),34,24,n);
  for(const[x0,x1,h]of[[11236,11300,40],[11310,11372,80]]){const y=Math.round(chao((x0+x1)/2))-h;for(let x=x0-5;x<=x1+5;x++){const f=x<x0?x0-x:x>x1?x-x1:0,p=pe(x);for(let j=Math.round(y+f*5+(f?n(x/3,h)*6:0));j<p;j++){const v=n(x/9,j/4);R(q,x,j,1,1,j-y<1&&!f?'#fff0cf':j-y<3?'#e3b687':v>.6?'#b0805c':v<.33?'#5a3c32':'#86594a');}}}
  // solo: capim úmido em cima, terra escura; areia clara no fundo das águas
  for(let x=BX;x<BX+BL;x++){const y0=Math.round(chao(x)),w=naAgua(x),seco=smooth((x-11300)/400);for(let y=y0;y<H;y++){const p=y-y0,v=n(x/13,y/4.5),k=p/46+(v-.5)*.5+(dither(x,y)-.5)*.16;let cor;
      if(w)cor=p<2?'#e9dcae':k<.18?'#d3c08c':k<.45?'#b3a377':k<.75?'#84896c':'#5c7361';
      else{cor=k<.12?'#7d5a3c':k<.34?'#614430':k<.6?'#483226':k<.85?'#33241d':'#241a16';if(p<3)cor=seco>dither(x,y)?(p<1?'#e6c592':'#b08a5c'):p<1?(n(x/7,2)>.45?'#b5d277':'#86b357'):n(x/5,3)>.5?'#5d8c45':'#3d6f3e';}
      R(q,x,y,1,1,cor);}}
  for(let i=0;i<260;i++){const x=BX+r()*BL|0,w=naAgua(x),p=5+r()*34,y=pe(x)+p,l=2+r()*6|0;R(q,x,y,l,w?2:1,w?['#f4ead0','#8a7a5c','#a8684a'][i%3]:p<15?'#a07a54':'#5a4030');R(q,x,y+(w?2:1),l,1,w?'#6c6a52':'#1d1411');}
  for(const w of AGUAS)for(let x=w.a+8;x<w.b-8;x+=9+r()*26){const b=pe(x)+6+r()*26,h=5+r()*9;for(let k=0;k<3;k++)linha(q,x+k*2,b,x+k*2+(r()-.5)*7,b-h,k%2?'#5f9a5a':'#3a6b4a');}      // plantas no fundo
  return c;}
// ---------- fundo ----------
function fazFundo3(){const T=['#86b7c6','#9cc6cc','#b4d4d0','#cbdfd0','#e2e6c8','#f6e6b8','#fdeecb'],[ceu1,q]=novo(LB,AB),via=ruido(77);
  for(let y=0;y<AB;y++)for(let x=0;x<LB;x++){const d=Math.hypot(x-SOL3.x,(y-SOL3.y)*1.2)/300,k=clamp(y/190*4.4+Math.max(0,1-d)**2*3.4+(via(x/70,y/10)-.5)*.8,0,5.99);R(q,x,y,1,1,T[Math.min(6,Math.floor(k+dither(x,y)))]);}
  brejo.ceu=ceu1;const nu=ruido(71,18),nv=ruido(72,48);{const[c,p]=novo(1440,84);for(let x=0;x<1440;x++)for(let y=0;y<84;y++){const v=nu(x/80,y/20)*.62+nv(x/30,y/8)*.38-Math.abs(y/84-.5)*.55;if(v<.43)continue;p.globalAlpha=clamp((v-.43)*9,0,1)>dither(x,y)?.85:0;R(p,x,y,1,1,v>.52?'#fffdf0':'#f3ecd6');}brejo.nuvem=c;}
  const faz=(f,des)=>{const L=LB+(BL-LB)*f+LB*(1-f)+LB,[c,p]=novo(L,AB);des(p,L);brejo.camadas.push({c,f});};
  const serra=(p,L,base,amp,e,cor,luzc,s)=>{const m=ruido(s);for(let x=0;x<L;x++){const v=m(x/e,1)*.7+m(x/(e*.3),5)*.3,mesa=Math.min(1,v*1.7),y=Math.round(base-amp*mesa);R(p,x,y,1,AB-y,cor);if(m((x+4)/e,1)>=m(x/e,1))R(p,x,y,1,2,luzc);if(amp>40)for(let j=y+5;j<y+amp*.5;j+=6)if(m(x/9,j)>.55)R(p,x,j,1,1,luzc);}};
  // a serra: mesa comprida e reta, parede de pedra em cima e mata descendo a encosta
  const chapada=(p,L,base,alt,s,C)=>{const m=ruido(s);for(let x=0;x<L;x++){const v=m(x/210,1),corte=smooth((v-.36)/.1),y=Math.round(base-alt*(.34+.66*corte)-m(x/17,4)*5),pa=alt*.36*corte;for(let j=y;j<AB;j++){const d=j-y,pedra=d<pa&&d>2;R(p,x,j,1,1,d<3?C[3]:pedra?(m(x/7,j/24)>.55?C[1]:C[0]):m(x/6,j/5)>.56?C[3]:C[2]);}const fio=x%337;if(corte>.95&&fio<2)for(let j=0;j<pa+12;j++)R(p,x,y+j,1,1,'#e9f1e4');}};
  faz(.05,(p,L)=>chapada(p,L,200,104,41,['#a9b8b0','#b7c3b6','#9fbab0','#abc4b5']));
  faz(.13,(p,L)=>chapada(p,L,212,80,43,['#8f9f93','#a3ac98','#7ea294','#8db09b']));
  const floresta=(p,L,base,alt,s,C,e)=>{const m=ruido(s),r=semente(s*7);for(let x=0;x<L;x++)R(p,x,base-12,1,AB-base+12,C[0]);for(let x=0;x<L;x+=7*e+r()*13*e)arbusto(p,x|0,base-(alt*m(x/60,2)|0),(9+r()*12)*e|0,(11+r()*13)*e,m,C);};
  faz(.28,(p,L)=>{floresta(p,L,206,34,51,['#55806f','#64917a','#86ad88'],.8);const r=semente(903);for(let x=60;x<L;x+=170+r()*260)buriti(p,x,206,56+r()*30,r,['#557f70','#648f7c','#7fa88c','#507d6c','#5b8a74','#86b08c','#6d8a6c','#7f9a78','#7b7f68'],.8);});
  faz(.52,(p,L)=>{floresta(p,L,212,44,52,['#2b5144','#3a6a50','#679760'],1.2);});
  brejo.nevoas=[nevoa(150,206,'#eef2dc',.5),nevoa(166,212,'#e2ecd6',.5),nevoa(180,218,'#d3e4cf',.4),nevoa(192,226,'#c4dcc4',.3)];}
const SOL3={x:132,y:86};
function fazBrejo(){if(brejo.c)return;const w=W,h=H;W=LB;H=AB;fazFundo3();brejo.c=fazPlano3();W=w;H=h;const r=semente(5151);
  for(let x=BX+10;x<C3.portao-60;x+=3+r()*9){if(naAgua(x)||(x>10128&&x<10660&&r()<.4))continue;const l=[],seco=x>11480;for(let i=0;i<2+(r()*4|0);i++)l.push({d:(r()-.5)*8|0,h:5+r()*(r()<.2?18:9),f:r()*TAU,c:(seco?['#c9a868','#e0c489','#9c8450']:['#86b357','#b5d277','#5d8c45'])[r()*3|0],b:seco?'#7d6238':'#3d6f3e'});amb.capim.push({x,l,e:0});}}
function desenhaCeu3(cx,cy){const t=amb.t,s0=f=>Math.round(-cy*f),x=SOL3.x-cx0(cx)*.01,y=SOL3.y+s0(.04);g.drawImage(brejo.ceu,0,0);g.globalAlpha=.8;nuvem(brejo.nuvem,18,1.5,cx*.02);g.globalAlpha=1;luz(x,y,120,'#ffdf9a',.34);luz(x,y,44,'#fff2c8',.8);for(let j=-13;j<=13;j++){const l=Math.sqrt(169-j*j);R(g,x-l,y+j,l*2,1,'#fffdf2');}
  for(let i=0;i<7;i++){const u=((t*5+i*13)%620)-60,b=Math.sin(t*6+i*1.4)*2.4,X=u+i%3*9,Y=58+(i*17)%31+Math.sin(t*.4+i)*3;if(brejo.luz<.6)break;linha(g,X-4,Y-b,X,Y,'#5b7d84');linha(g,X,Y,X+4,Y-b,'#5b7d84');}
  desenhaRaioCeu(cy);}
const cx0=cx=>cx-BX;
function desenhaCamadas3(cx,cy){const t=amb.t,oy=H-AB,s0=f=>Math.round(oy-(cy+oy)*f);brejo.camadas.forEach((c,i)=>{g.drawImage(c.c,-Math.round(cx0(cx)*c.f),s0(c.f));const y=s0(c.f);if(y+AB<H)R(g,0,y+AB,W,H-y-AB,['#9fbab0','#7ea294','#55806f','#2b5144'][i]);g.globalAlpha=.85;for(let x=0;x<W;x+=LB)g.drawImage(brejo.nevoas[i],x,Math.round(Math.sin(t*.17+i*1.7)*3)+y);g.globalAlpha=1;});
  g.globalCompositeOperation='lighter';const sx=(SOL3.x-cx0(cx)*.01)*W/LB,sy=SOL3.y*H/AB;for(let i=0;i<6;i++){const a=.35+i*.27+Math.sin(t*.06+i)*.05,l=W,w=.028+.02*acaso(i*3.1);g.globalAlpha=brejo.luz*(.05+.03*Math.sin(t*.35+i*2));g.fillStyle='#ffe6ac';g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+Math.cos(a-w)*l,sy+Math.sin(a-w)*l);g.lineTo(sx+Math.cos(a+w)*l,sy+Math.sin(a+w)*l);g.fill();}g.globalAlpha=1;g.globalCompositeOperation='source-over';}
function desenhaPlano3(cx){g.drawImage(brejo.c,cx-BX,0,W,AB+TOPO,0,-TOPO,W,AB+TOPO);const pal=1-brejo.luz;if(pal>.05){g.globalCompositeOperation='multiply';g.globalAlpha=pal*.75;R(g,0,-cam.y-TOPO,W,H+TOPO*2,'#8d97b4');g.globalAlpha=1;g.globalCompositeOperation='source-over';}desenhaQueda3(cx);}
// ---------- cachoeira ----------
// véu de noiva: fina, cai de mais alto que a tela, bate num degrau e se abre em fios que o vento leva
function desenhaQueda3(cx){const X=C3.queda-cx;if(X<-170||X>W+170)return;const t=amb.t,n=AGUAS[2].n,y0=n-446,yd=n-232,vento=Math.sin(t*.5)*3+Math.sin(t*1.3)*1.4,larg=y=>y<yd?5+(y-y0)/214*7:13+Math.pow((y-yd)/232,.8)*21,desvio=y=>y<yd?0:Math.pow((y-yd)/232,2)*vento;
  for(let y=y0;y<n;y+=2){const l=larg(y);g.globalAlpha=y<yd?.5:.34;R(g,X-l+desvio(y),y,l*2,2,'#a9cfcb');g.globalAlpha=.3;R(g,X-l*.5+desvio(y),y,l,2,'#e4f4ee');}
  for(let k=0;k<190;k++){const u=acaso(k*1.7)*2-1,v=150+acaso(k*2.3)*130,h=n-y0,y=y0+(acaso(k*5.1)*h+t*v)%h,l=8+acaso(k)*24,fora=Math.abs(u)>.8&&y>yd?1.35:1;g.globalAlpha=.25+.6*acaso(k*9.1);R(g,X+u*larg(y)*fora+desvio(y),y,k%5?1:2,Math.min(l,n-y),k%3?'#ffffff':'#d7efe9');}
  for(const[dx,a]of[[-62,300],[55,180],[71,330]])for(let k=0;k<12;k++){const y=(acaso(k*3+dx)*a+t*170)%a;g.globalAlpha=.5;R(g,X+dx+Math.sin(y*.03+dx)*2,n-a+y,1,9+acaso(k)*13,'#e4f4ee');}
  for(let k=0;k<22;k++){const a=(t*1.3+acaso(k*3))%1;g.globalAlpha=(1-a)*.7;R(g,X+(acaso(k*7)*2-1)*(12+a*12),yd-Math.sin(a*Math.PI)*9,2,1,'#ffffff');}
  for(let k=0;k<16;k++){const a=(t*(.1+acaso(k)*.12)+acaso(k*3))%1,x=X+(acaso(k*7)*2-1)*(18+a*90)+vento*a*6;luz(x,n-6-a*(14+acaso(k*2)*46),16+a*26,'#dff0e8',Math.sin(a*Math.PI)*.2);}g.globalAlpha=1;luz(X,n-18,96,'#e6f5ea',.26);}
// ---------- água: fundo visível + espelho do que está acima ----------
const[cvA,qA]=novo(1040,420),ondas3=[];
function ondaNaAgua(x,f=1){if(ondas3.length<40)ondas3.push({x,t:0,f});}
let pisou=0;
function passoBrejo(dt){if(hist.cap!==3)return;const t=amb.t;for(let i=ondas3.length-1;i>=0;i--)if((ondas3[i].t+=dt)>2.4)ondas3.splice(i,1);
  const w=naAgua(pj.x);if(w&&pj.z<14&&!pj.piso&&pj.est!=='esquiva'){pisou-=dt*Math.abs(pj.vx);if(pisou<0&&Math.abs(pj.vx)>14){pisou=24;ondaNaAgua(pj.x,.9);chiado(.16,.07,'bandpass',900,2400);for(let i=0;i<7;i++)solta(pj.x+rand(-6,6),w.n,rand(-55,55)+pj.vx*.2,rand(-95,-30),rand(.25,.5),GOTA,{g:420});}if(pj.z>0&&pj.vz<-60&&pj.z<12&&!pj.molhou){pj.molhou=true;ondaNaAgua(pj.x,2);som2.gota();chiado(.4,.2,'bandpass',500,1800);for(let i=0;i<20;i++)solta(pj.x+rand(-8,8),w.n,rand(-110,110),rand(-190,-50),rand(.3,.7),GOTA,{g:460});}if(pj.z<=0&&pj.vz===0)pj.molhou=false;}
  if(Math.random()<dt*5)ondaNaAgua(C3.queda+rand(-30,30),.55);
  if(Math.random()<dt*2){const a=AGUAS[Math.random()*4|0];ondaNaAgua(rand(a.a,a.b),.3);}
  passoSomDagua(dt);}
const GOTA=['#ffffff','#d4f5ee','#8fd0c8'];
function desenhaAguas3(cx,cy){if(hist.cap!==3)return;const t=amb.t;for(const w of AGUAS){if(w.b<cx-60||w.a>cx+W+60)continue;const y0=w.n+cy,h=H-y0;if(h<=0||y0<8)continue;const E=1.25,alt=Math.min(y0,Math.ceil(h*E)+2,420);qA.clearRect(0,0,W,alt);qA.drawImage(buf,0,(y0-alt)*DP,W*DP,alt*DP,0,0,W,alt);
    const pal=1-brejo.luz;for(let j=0;j<h;j++){const abre=Math.pow(j,1.12)*.9,a=Math.round(w.a-cx-abre+Math.sin(j*.7+w.a)*3),b=Math.round(w.b-cx+abre+Math.sin(j*.6+w.b)*3),x0=Math.max(0,a),x1=Math.min(W,b);if(x1<=x0)continue;const u=j/Math.max(52,h);let d=Math.sin(t*1.5+j*.5)*(.7+j*.05)+Math.sin(t*.8-j*.23)*.9;
      g.globalAlpha=.3;R(g,x0,y0+j,x1-x0,1,pal>.5?'#3d6670':'#3fa598');g.globalAlpha=lerp(.66,.3,u);const s=Math.round(d),sx=clamp(x0+s,0,W-1),l=Math.min(x1-x0,W-sx);const sy=alt-1-Math.round(j*E);if(sy>=0)g.drawImage(cvA,sx,sy,l,1,x0,y0+j,l,1);
      if(a>=0&&a<W){g.globalAlpha=.5;R(g,a,y0+j,3,1,'#f4ffe9');}if(b>0&&b<=W){g.globalAlpha=.5;R(g,b-3,y0+j,3,1,'#f4ffe9');}}
    g.globalAlpha=.8;for(let x=Math.max(0,Math.round(w.a-cx));x<Math.min(W,w.b-cx);x+=2)if(Math.sin((x+cx)*.21+t*1.7)+Math.sin((x+cx)*.083-t)>.5)R(g,x,y0,2,1,'#ffffff');
    // sol partido na superfície e rede de luz no fundo
    for(let i=0;i<54;i++){const a=Math.sin(t*(.8+acaso(i)*1.2)+i*2.1);if(a<.2)continue;const x=w.a+acaso(i*3.3+w.a)*(w.b-w.a)-cx,j=3+acaso(i*6.1)*(h-6);if(x<0||x>W)continue;g.globalAlpha=(a-.2)*.75*brejo.luz;R(g,x,y0+j,3+a*(3+j*.18),1,i%3?'#fff7cf':'#ffffff');}
    for(const o of ondas3){if(o.x<w.a||o.x>w.b)continue;const r=o.t*30+2,X=o.x-cx,Y=y0+6;g.globalAlpha=Math.max(0,.75*Math.min(1.2,o.f)*(1-o.t/2.2));for(let a=0;a<46;a++){const q=a/46*TAU,ey=Math.sin(q)*r*.26;if(ey<-5)continue;R(g,X+Math.cos(q)*r,Y+ey,2,1,'#ffffff');}}g.globalAlpha=1;}}
// libélulas
function desenhaLibelulas(cx){if(hist.cap!==3||brejo.luz<.5)return;const t=amb.t;for(let i=0;i<9;i++){const b=[9430,9690,10180,10470,10620,11120,9640,10060,10700][i],p=Math.floor(t*.5+i*.37),k=smooth((t*.5+i*.37-p)*2.4),P=n=>[b+(acaso(n+i*31)-.5)*110,(AGUAS[2].n)-12-acaso(n*1.7+i*17)*46],[x0,y0]=P(p),[x1,y1]=P(p+1),x=lerp(x0,x1,k)-cx,y=lerp(y0,y1,k)+Math.sin(t*9+i);if(x<-5||x>W+5)continue;R(g,x-3,y,6,1,'#1d5f78');R(g,x+2,y-1,2,2,'#4fc7d9');if((t*30+i|0)%2){R(g,x-2,y-3,2,3,'#f4ffff');R(g,x+1,y-3,1,3,'#f4ffff');}}}
// ---------- som: a água é contínua e cresce perto da queda ----------
function passoSomDagua(){const c=som.ctx;if(!c||!som.iniciado)return;if(!brejo.som){const s=c.createBufferSource(),f=c.createBiquadFilter(),l=c.createBiquadFilter(),n=c.createGain(),m=c.createGain();s.buffer=som.ruido;s.loop=true;f.type='bandpass';f.frequency.value=720;f.Q.value=.35;l.type='lowpass';l.frequency.value=170;n.gain.value=m.gain.value=0;s.connect(f);f.connect(n);s.connect(l);l.connect(m);n.connect(som.mestre);m.connect(som.mestre);s.start();brejo.som={n,m};}
  const d=Math.abs(pj.x-C3.queda),k=Math.max(0,1-d/900),v=hist.cap===3&&jogo.comecou&&som.ligado?(.015+k*k*.17)*(hist.silencio?.12:1):0,t=c.currentTime;brejo.som.n.gain.setTargetAtTime(v,t,.5);brejo.som.m.gain.setTargetAtTime(v*2.4,t,.5);}
const calaAgua=()=>{if(brejo.som)for(const k of['n','m'])brejo.som[k].gain.setTargetAtTime(0,som.ctx.currentTime,.2);};
let canto3=1;function passoPassaros(dt){if((canto3-=dt)>0||hist.silencio)return;canto3=rand(1.2,4.4);const q=rand(),f=rand(1900,3300);if(q<.5)for(let i=0;i<2+rand(3);i++)tom('sine',f*(1+i*.06),f*(1.22+i*.04),.1,.022,i*.15);else if(q<.8){tom('sine',f,f*.72,.3,.02);tom('sine',f*.9,f*1.25,.2,.018,.36);}else for(let i=0;i<6;i++)tom('triangle',f*.8,f*.86,.04,.016,i*.07);}
