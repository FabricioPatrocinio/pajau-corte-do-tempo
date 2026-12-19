// O mapa do capítulo 4: mato seco, riacho com pinguela, ponto de ônibus, a estrada parada e a ponte grande.
// Mundo próprio, como o brejo: só é desenhado quando o capítulo começa. x vai de CAP4 em diante. Arte urbana, sem carro que ande.
'use strict';
const C4={a:CAP4+40,ini:CAP4+150,torre:12930,caramelo:13110,riacho:13390,mae:13520,rafael:13668,onibus:13800,asfalto:14060,corte:14470,pa:14860,pb:15640,fim:15940};
const EX=CAP4,EL=3500,PISTA=213;
PLANOS.push([C4.asfalto,EX+EL+200,PISTA]);
COLINAS.push([12760,110,12],[C4.riacho,120,-34],[13960,60,8]);
const PINGUELA=[13300,13482,Math.round(chao(13290))-2];
const estrada={c:null,ceu:null,camadas:[],nevoas:[],carros:[]};
// subidas: torre de alta tensão, ônibus tombado, carros, caminhão e placa
const LC=122,AC=42;                                     // carro em escala: 4,2 m por 1,45 m
const FILA=[[14150,0],[14296,1],[14580,2],[14716,0]],CAMINHAO4=14420;
piso(PINGUELA[0],PINGUELA[1],PINGUELA[2]);
{const b=Math.round(chao(C4.torre));for(const[h,a,c]of[[42,-34,30],[84,-26,34],[126,-30,24],[168,-20,26],[210,-40,40]])piso(C4.torre+a,C4.torre+c,b-h);}
{const b=Math.round(chao(C4.onibus+100));piso(C4.onibus-22,C4.onibus-2,b-36);piso(C4.onibus+4,C4.onibus+236,b-74);}
for(const[x]of FILA){piso(x+2,x+30,PISTA-25);piso(x+32,x+98,PISTA-AC);}
piso(CAMINHAO4+2,CAMINHAO4+34,PISTA-72);piso(CAMINHAO4+38,CAMINHAO4+150,PISTA-100);
for(const[x,t,z]of[[12930,'vida',210],[13960,'vida',74],[14490,'guarda',100],[14760,'vida',42]])frutos.push({x,tipo:t,z:assenta(x,z),espera:0});
RELATOS.push([12946,168,'TODO MUNDO SAIU DA CIDADE JUNTO. A ESTRADA PAROU NA PONTE.'],[13900,74,'O MOTORISTA FOI VER O QUE ERA NA PONTE. NÃO VOLTOU.'],[14540,100,'UMA LUZ CORTOU O CAMINHÃO. NÃO FEZ BARULHO NENHUM.']);
CEUS.enxofre={cor:'#a8924e',f:0,peso:'#ffffff'};CEUS.ponte={cor:'#5d6f7a',f:.5,peso:'#a9b4ba'};FUMACA.enxofre=.6;FUMACA.ponte=.8;
LARGOS.push([12780,13080],[13560,14060],[14380,14620],[14800,EX+EL]);

// ---------- carros ----------
const PINTURA=[['#3a2320','#6b3a30','#9a5b46','#d19a78'],['#232b33','#3f4d58','#667883','#a9bcc2'],['#35321f','#645d3c','#938a5c','#cfc592']];
// carro velho, de lado, olhando para a direita. Vidro quebrado, poeira e ferrugem. b = chão
function carro(q,x,b,k,n=ruido(90+k)){const C=PINTURA[k],topo=i=>i<6?17-(6-i)*.6:i<30?24-(30-i)*.12:i<42?24+(i-30)*1.45:i<86?42-(Math.abs(i-64)>20?1:0):i<102?42-(i-86)*1.05:i<118?25-(i-102)*.25:21-(i-118)*1.6;
  for(let i=0;i<LC;i++){const h=topo(i),sob=(Math.abs(i-24)<13||Math.abs(i-98)<13)?0:0;for(let j=5+sob;j<h;j++){const v=n(i/8,j/5),u=j/h;R(q,x+i,b-j,1,1,j>h-1.6?C[3]:v>.72&&u<.6?'#6e4029':v<.27?C[0]:u>.82||j>21&&j<24?C[2]:j<9?C[0]:C[1]);}}
  for(let i=36;i<96;i++)for(let j=26;j<39;j++){const a=34+(j-26)*.72+3,c=97-(j-26)*.96-4;if(i<a||i>c||Math.abs(i-65)<2)continue;R(q,x+i,b-j,1,1,(i+j*1.4)%26<5?'#8fa3a6':n(i/4,j/4)>.66?'#0c0f12':'#27343a');}
  for(let j=8;j<25;j++){R(q,x+65,b-j,1,1,C[0]);R(q,x+38,b-j,1,1,C[0]);R(q,x+92,b-j,1,1,C[0]);}R(q,x+56,b-22,6,1,C[3]);R(q,x+83,b-22,6,1,C[3]);
  R(q,x-1,b-13,4,4,'#15171b');R(q,x+LC-4,b-13,5,4,'#15171b');R(q,x+LC-6,b-20,4,4,'#d8d2a8');R(q,x+1,b-20,3,4,'#8a2a22');
  for(const c of[24,98])for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++){const d=Math.hypot(i,j);if(d<12&&j<-2&&d>=10)continue;if(d<10)R(q,x+c+i,b-9+j,1,1,d<4?'#7b8183':d<5.5?'#2b2d31':d>8.6&&j<0?'#3a3d42':'#101114');}
  for(let i=10;i<LC-8;i+=7)if(n(i/3,2)>.5)R(q,x+i,b-topo(i)+1,3,1,'#b8ab86');}
function caminhao4(q,x,b,n){for(let i=38;i<152;i++)for(let j=26;j<100;j++){const v=n(i/10,j/7);R(q,x+i,b-j,1,1,j>97?'#d8cba2':i%14===0?'#3d4248':v>.7?'#6e4029':v<.3?'#464c52':'#5c646a');}
  for(let i=2;i<36;i++)for(let j=14;j<72;j++){if(i<8&&j>48+(i-2)*2)continue;const v=n(i/7,j/6);R(q,x+i,b-j,1,1,j>69?'#d8cba2':v>.7?'#6e4029':v<.3?'#26303a':'#3b4a56');}for(let i=6;i<24;i++)for(let j=42;j<62;j++)if(j<46+(i-4)*2.4)R(q,x+i,b-j,1,1,(i+j)%17<4?'#8fa3a6':'#1b252b');
  R(q,x,b-20,40,6,'#1d2025');R(q,x-2,b-26,4,5,'#d8d2a8');R(q,x+36,b-26,118,5,'#1d2025');for(const c of[18,112,136])for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){const d=Math.hypot(i,j);if(d<12)R(q,x+c+i,b-12+j,1,1,d<4?'#7b8183':d>10.6&&j<0?'#3a3d42':'#101114');}
  // corte reto que atravessa o baú: aberto, fundido na borda
  for(let i=0;i<118;i++){const X=x+36+i,y=b-88+Math.round(i*.42);for(let j=-3;j<=3;j++)R(q,X,y+j,1,1,Math.abs(j)<2?'#07080a':Math.abs(j)<3?'#5a2c1c':'#d08a4a');}}
// ônibus de linha tombado de lado: o lado virou teto
function onibus(q,x,b,n){const L=238,A=74;for(let i=0;i<L;i++)for(let j=0;j<A;j++){const v=n(i/13,j/7),q1=i<5||i>L-6?2:0;if(j>A-3-q1&&(i<3||i>L-4))continue;R(q,x+i,b-j,1,1,j>A-3?'#f0e2b4':j>44&&j<52?'#8c3a2a':v>.74?'#7a4a30':v<.28?'#6d6a58':j>58?'#b5ab86':'#938b6c');}
  for(let i=14;i<L-20;i+=26){R(q,x+i,b-40,20,26,'#4a4636');R(q,x+i+1,b-39,18,24,'#14181b');for(let k=0;k<9;k++)R(q,x+i+3+k,b-36+k*2,2,1,k%3?'#39474c':'#8fa3a6');}
  R(q,x+8,b-A-3,8,4,'#2b2d31');R(q,x+190,b-A-3,12,4,'#2b2d31');for(const c of[-2,L])for(let j=20;j<60;j+=13)R(q,x+c,b-j,3,7,j>40?'#8a2a22':'#d8d2a8');texto(q,'RODOVIÁRIA',x+L/2,b-57,'#4a2a22',1,.5);
  for(let i=0;i<26;i++){R(q,x-24+i*.9,b-36+((i*7)%3),2,36,i%3?'#5c4a34':'#463826');}R(q,x-24,b-37,24,2,'#d8cba2');}                  // caixotes do bagageiro
function torre4(q,x,b){const H4=330,w=y=>lerp(34,7,Math.min(1,y/210));for(let y=0;y<H4;y++){const l=w(y);for(const s of[-1,1])R(q,x+s*l,b-y,2,1,s>0?'#8d8666':'#34352f');}
  for(let y=0;y<H4-20;y+=21){const a=w(y),c=w(y+21);linha(q,x-a,b-y,x+c,b-y-21,'#4d4c40');linha(q,x+a,b-y,x-c,b-y-21,'#3a3a33');}for(const[y,l]of[[232,52],[270,40],[306,30]]){R(q,x-l,b-y,l*2,2,'#6b6650');linha(q,x-l,b-y,x,b-y-16,'#4d4c40');linha(q,x+l,b-y,x,b-y-16,'#4d4c40');for(const s of[-1,1])R(q,x+s*(l-2)-1,b-y+2,2,8,'#a9bcc2');}
  for(const[h,a,c]of[[42,-34,30],[84,-26,34],[126,-30,24],[168,-20,26],[210,-40,40]]){R(q,x+a,b-h,c-a,1,'#f0e2b4');R(q,x+a,b-h+1,c-a,3,'#6b6650');for(let i=a+3;i<c;i+=7)R(q,x+i,b-h+4,1,2,'#34352f');}}
function pontoOnibus(q,x,b,n){for(let i=-48;i<=48;i++)for(let j=0;j<74;j++){const parede=j<66&&i<40&&i>-42,v=n((x+i)/8,j/6);if(j>=66)R(q,x+i,b-j,1,1,j>72?'#e4d6a6':v>.6?'#a39a7a':'#7d775f');else if(parede)R(q,x+i,b-j,1,1,v>.8?'#4d4234':j<9+v*8?'#2f2d27':v<.28?'#3a382f':j>58?'#33312a':'#46443a');}
  for(const i of[-46,42]){R(q,x+i,b-66,5,66,'#8f876a');R(q,x+i+4,b-66,1,66,'#e4d6a6');R(q,x+i,b-66,1,66,'#4a4638');}R(q,x-34,b-15,66,4,'#b0a680');R(q,x-34,b-15,66,1,'#f0e2b4');for(const i of[-28,22])R(q,x+i,b-11,5,11,'#5d5a4a');
  R(q,x+4,b-56,24,18,'#c9bd94');R(q,x+5,b-55,22,16,'#8f8768');R(q,x+12,b-53,9,8,'#3c3a32');texto(q,'?',x+16,b-44,'#3c3a32');                                        // cartaz de alguém que sumiu
  for(let i=0;i<30;i++)R(q,x-42+i,b-2-(i%4===0?1:0),1,3,'#a8885a');}                                                                   // papelão no chão
function cerca(q,a,b0,pe){for(let x=a;x<b0;x+=44){const b=pe(x),t=((x*7)%9)-4;linha(q,x,b,x+t,b-34,'#4a3d2c',3);linha(q,x+2,b,x+t+2,b-34,'#a08a5c');}for(const h of[28,18,9])for(let x=a;x<b0;x++){const u=((x-a)%44)/44,y=pe(x)-h+Math.sin(u*Math.PI)*3;R(q,x,y,1,1,'#2a2a26');if(x%9===0)R(q,x,y-1,1,3,'#6b6650');}}
function placa4(q,x,b,l,t1,t2){for(const i of[8,l-12]){R(q,x+i,b-150,4,150,'#4d5350');R(q,x+i+3,b-150,1,150,'#a9b2a0');}R(q,x,b-150,l,44,'#e4e0c4');R(q,x+2,b-148,l-4,40,'#2c4a3c');for(let i=0;i<40;i++)R(q,x+4+(i*37)%(l-12),b-146+(i*13)%34,3,1,i%2?'#4f4632':'#223a30');texto(q,t1,x+l/2,b-142,'#e4e0c4',1,.5);texto(q,t2,x+l/2,b-126,'#e4e0c4',1,.5);}

// ---------- plano do jogo ----------
function fazPlano4(){const[c,q]=novo(EL,AB+TOPO),r=semente(4242),n=ruido(414);q.translate(-EX,TOPO);const pe=x=>Math.round(chao(x))+1,naPonte=x=>x>C4.pa&&x<C4.pb;
  torre4(q,C4.torre,pe(C4.torre));
  for(const[x,h]of[[12560,90],[12700,118],[13030,84],[13210,132],[13545,106],[13740,92]]){const b=pe(x)+2;for(let y=0;y<h*.5;y++)R(q,x+Math.sin(y*.12)*2-2,b-y,Math.max(2,6-y*.08),1,y%7?'#2c2822':'#453d31');for(const a of[-2.3,-1.9,-1.45,-1.1,-.7])galhoSeco(q,x+Math.sin(h*.06)*2,b-h*.48,a,h*.5,3,'#2c2822','#8a7a52',r);}
  for(const[x,h]of[[12650,74],[12846,58],[13180,96],[13610,66]])mandacaru(q,x,pe(x),h,'#24302a','#7e8a56',r);
  for(let x=EX+10;x<C4.asfalto-30;x+=20+r()*52){if(Math.abs(x-C4.rafael)<60||Math.abs(x-C4.mae)<46||Math.abs(x-C4.caramelo)<34||(x>C4.onibus-30&&x<C4.onibus+245))continue;arbusto(q,x,pe(x),7+r()*15,6+r()*13,n,['#23251f','#3f3f2c','#8f8450']);}
  cerca(q,12500,12900,pe);pedra(q,13010,pe(13010),18,10,n);pedra(q,13250,pe(13250),22,13,n);pedra(q,13520,pe(13520),18,12,n);
  ponte(q,PINGUELA[0],PINGUELA[1],PINGUELA[2]);pontoOnibus(q,C4.rafael+2,pe(C4.rafael),n);onibus(q,C4.onibus,pe(C4.onibus+100),n);
  // chão: terra rachada até o asfalto
  for(let x=EX;x<EX+EL;x++){const y0=pe(x),rua=x>C4.asfalto;for(let y=y0;y<AB;y++){const d=y-y0,v=n(x/11,y/5)*.6+n(x/3,y/3)*.4;if(naPonte(x)){if(d>23)break;R(q,x,y,1,1,d<1?'#d9d0ae':d<3?'#8d8a7c':d>20?'#23252a':d===4||(x-C4.pa)%130<2?'#33353a':v>.62?'#6f6d64':v<.34?'#43454a':'#585952');continue;}
      R(q,x,y,1,1,rua?(d<1?'#bdb593':d<13?(v>.66?'#4a4b4d':v<.32?'#2b2d31':'#393b3e'):d<15?'#1b1c1f':v>.6?'#5a4c36':'#3d3426'):d<1?'#e0cb8c':d<3?'#a88f58':v>.63?'#75603e':v<.34?'#2f281d':d>26?'#40362a':'#57482f');}}
  for(let x=C4.asfalto;x<EX+EL;x++){const k=smooth((x-C4.asfalto)/40);if(k<1&&n(x/5,3)>k)R(q,x,pe(x),1,4,'#75603e');if((x|0)%64<34&&n(x/9,7)>.36)R(q,x,pe(x)+6,1,2,'#c9b25a');}
  for(let i=0;i<70;i++){let x=C4.asfalto+30+r()*(EL-1700),y=pe(x)+1;for(let k=0;k<12;k++){R(q,x,y,2,1,'#1b1c1f');x+=r()*4-1.4;y+=1;}}
  for(let i=0;i<230;i++){const x=EX+r()*1600,y=pe(x)+4+r()*40;let a=x,e=y;for(let k=0;k<7;k++){R(q,a,e,2,1,'#2f281d');a+=r()*5-2;e+=r()*2-.5;}}
  for(const[x,l,a]of[[12600,12,7],[13345,14,6],[13440,11,7],[14030,16,9]])pedra(q,x,pe(x),l,a,n);
  // estrada: postes, placa, carros parados e o que ficou para trás
  const ps=[14100,14330,14650,14840];for(const x of ps)poste(q,x,pe(x),1);fios(q,ps,pe);placa4(q,14186,pe(14200),118,'PONTE  1 KM','CIDADE  120 KM');
  FILA.forEach(([x,k])=>carro(q,x,PISTA+1,k,n));caminhao4(q,CAMINHAO4,PISTA+1,n);
  for(const[x,c1]of[[14286,'#7a4a30'],[14570,'#4d5a6a'],[14703,'#6a6040'],[14846,'#7a4a30']]){R(q,x-7,PISTA-11,15,12,c1);R(q,x-7,PISTA-11,15,1,'#d8cba2');R(q,x-2,PISTA-14,5,3,'#1d2025');R(q,x-1,PISTA-11,1,12,'#1d2025');}       // malas
  // ponte: pilares, mureta e cabos. O vão fica vazado para o gigante aparecer atrás
  for(let x=C4.pa+30;x<C4.pb;x+=150)for(let y=PISTA+24;y<AB;y++)for(let i=0;i<30;i++){const v=n((x+i)/7,y/7);R(q,x+i,y,1,1,i>26?'#8d8a7c':v>.6?'#585952':v<.35?'#26282c':'#3b3d40');}
  for(let x=C4.pa-60;x<C4.pb+90;x++){const u=(x-C4.pa)%40,falta=(x>15168&&x<15206)||(x>15352&&x<15376);if(falta)continue;R(q,x,PISTA-17,1,4,'#8d8a7c');R(q,x,PISTA-17,1,1,'#e4d6a6');if(u<5&&u>=0){R(q,x,PISTA-13,1,14,u>3?'#a39a7a':'#4a4b4d');}R(q,x,PISTA-3,1,4,'#4a4b4d');R(q,x,PISTA-9,1,1,'#585952');}
  carro(q,15690,PISTA+1,1,n);
  return c;}
// ---------- fundo: entardecer sujo, cor de enxofre ----------
function fazFundo4(){const T=['#14171c','#1c2026','#282b2e','#3b3a35','#57503b','#7d6c41','#a98e4b','#cdb163'],[c,q]=novo(LB,AB),v=ruido(404);for(let y=0;y<AB;y++)for(let x=0;x<LB;x++){const k=clamp(Math.pow(y/196,1.7)*6.9+(v(x/90,y/9)-.5)*1.7+Math.max(0,1-Math.hypot(x-330,(y-188)*1.8)/190)*1.3,0,7);R(q,x,y,1,1,T[Math.min(7,Math.floor(k+dither(x,y)))]);}estrada.ceu=c;
  const faz=(f,des)=>{const[c1,p]=novo(LB*3+(EL-LB)*f,AB);des(p,c1.width);estrada.camadas.push({c:c1,f});};
  const perfil=(p,L,base,amp,e,cor,cl,s)=>{const m=ruido(s);for(let x=0;x<L;x++){const y=Math.round(base-amp*(m(x/e,1)*.7+m(x/(e*.3),4)*.3));R(p,x,y,1,AB-y,cor);R(p,x,y,1,1,cl);}};
  faz(.04,(p,L)=>perfil(p,L,206,46,130,'#6d6142','#93804d',21));
  // cidade que ele deixou: prédios baixos, alguns partidos em linha reta
  faz(.11,(p,L)=>{perfil(p,L,206,14,60,'#544c39','#7d6c41',22);const r=semente(77);for(let x=40;x<L;x+=12+r()*46){const w=10+r()*20,h=16+r()*44,y=204-h,t=r()<.3?r()*.9+.3:0;for(let i=0;i<w;i++){const d=t?i*t:0;R(p,x+i,y+d,1,h-d+10,i>w-2?'#7d6c41':'#4a4434');}for(let j=y+12;j<198;j+=6)for(let i=3;i<w-3;i+=5)if(r()<.13)R(p,x+i,j+(t?8:0),2,2,'#f2d98a');}});
  faz(.24,(p,L)=>{perfil(p,L,208,16,44,'#3d3930','#5f5740',23);for(let x=60;x<L;x+=210){const b=200;for(let y=0;y<96;y++){const l=lerp(11,2,Math.min(1,y/62));R(p,x-l,b-y,1,1,'#2d2b27');R(p,x+l,b-y,1,1,'#2d2b27');if(y%9<1)linha(p,x-l,b-y,x+l,b-y-8,'#2d2b27');}for(const[y,l]of[[64,17],[78,14],[90,10]])R(p,x-l,b-y,l*2,1,'#2d2b27');for(const[y,l]of[[64,17],[78,14],[90,10]])for(const s of[-1,1])for(let i=0;i<210;i++){const u=i/210;R(p,x+s*l+i,b-y+2+Math.sin(u*Math.PI)*15,1,1,'#34312b');}}});
  faz(.5,(p,L)=>{const r=semente(79),m=ruido(24);perfil(p,L,212,17,30,'#272620','#4a4534',24);for(let x=20;x<L;x+=30+r()*80){const h=22+r()*40;for(let y=0;y<h*.5;y++)R(p,x,208-y,2,1,'#1e1d19');for(const a of[-2.2,-1.6,-1])galhoSeco(p,x,209-h*.5,a,h*.5,1.6,'#1e1d19',null,r);}for(let x=0;x<L;x+=2)if(m(x/5,8)>.45)R(p,x,203-m(x/7,2)*14,2,12,'#23221d');});
  estrada.nevoas=[nevoa(150,208,'#a98e4b',.42),nevoa(168,214,'#7d6c41',.4),nevoa(180,220,'#57503b',.4),nevoa(194,228,'#3b3a35',.4)];}
function fazEstrada(){if(estrada.c)return;const w=W,h=H;W=LB;H=AB;fazFundo4();estrada.c=fazPlano4();estrada.carros=[0,1,2].map(k=>{const[c,q]=novo(LC+4,AC+6);carro(q,2,AC+3,k);return c;});W=w;H=h;const r=semente(6161);
  for(let x=EX+10;x<C4.asfalto+20;x+=4+r()*13){if(Math.abs(x-C4.rafael)<52||Math.abs(x-C4.mae)<34||Math.abs(x-C4.caramelo)<24)continue;const l=[];for(let i=0;i<2+(r()*3|0);i++)l.push({d:(r()-.5)*8|0,h:4+r()*(r()<.2?15:7),f:r()*TAU,c:['#c2a860','#8f8450','#e0cb8c'][r()*3|0],b:'#57482f'});amb.capim.push({x,l,e:0});}
  for(let x=C4.asfalto+20;x<EX+EL;x+=40+r()*90)amb.capim.push({x,l:[{d:0,h:6+r()*6,f:r()*TAU,c:'#8f8450',b:'#3f3f2c'},{d:3,h:4+r()*5,f:r()*TAU,c:'#c2a860',b:'#57482f'}],e:0});
  amb.luzes.push({x:14296+LC-4,y:PISTA-18,r:36,c:'#ffe9a0',f:3.1},{x:CAMINHAO4,y:PISTA-24,r:30,c:'#ffe9a0',f:4.3},{x:14650+16,y:PISTA-132,r:40,c:'#ffdf8a',f:5.2});}
function desenhaCeu4(cx,cy){g.drawImage(estrada.ceu,0,0);const t=amb.t;for(let i=0;i<3;i++){const x=90+i*150-(cx-EX)*.012,b=206;for(let k=0;k<34;k++){const y=b-k*5-(t*4+i*3)%5;g.globalAlpha=.34*(1-k/34);R(g,x+Math.sin(k*.3+t*.25+i)*k*.4+k*(.9+i*.2),y,4+k*.6,5,'#1c1d1f');}g.globalAlpha=1;luz(x,b-4,26,'#ff9a45',.3+.06*Math.sin(t*6+i));}desenhaRaioCeu(cy);}
function desenhaCamadas4(cx,cy){const t=amb.t,oy=H-AB,s0=f=>Math.round(oy-(cy+oy)*f);estrada.camadas.forEach((c,i)=>{const y=s0(c.f);g.drawImage(c.c,-Math.round((cx-EX)*c.f),y);if(y+AB<H)R(g,0,y+AB,W,H-y-AB,['#6d6142','#4a4434','#3d3930','#272620'][i]);for(let x=0;x<W;x+=LB)g.drawImage(estrada.nevoas[i],x,y+Math.round(Math.sin(t*.16+i*1.7)*2));});}
function desenhaPlano4(cx){desenhaCorpoFardo(cx);g.drawImage(estrada.c,cx-EX,0,W,AB+TOPO,0,-TOPO,W,AB+TOPO);}
