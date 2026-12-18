// Capítulo 2, "Quem reza": a estrada das velas, a rua das cruzes de giz e a vigília na capela do bairro.
// Mora no mesmo mundo, de CAP1 em diante. Paleta fria (GRADE) para a luz das velas mandar.
'use strict';
const C2={ini:4440,rua:6860,praca:7790,porta:8130,fim:8640},ONDE_CANTA=7350;
const GRADE='#8fc6c0';
const FACHADAS=[[6890,128,112,'#3f5a5c','#86a8a2'],[7032,108,96,'#5c5348','#b5a184'],[7154,140,122,'#4a4a63','#9a98bd'],[7308,112,100,'#4f5c46','#9db08a'],[7434,132,116,'#63504a','#c4a290'],[7580,118,98,'#41586a','#8fb0c4']];   // [x, largura, altura, parede, beira]
const TELHADOS2=FACHADAS.map(([x,w,h])=>[x,x+w,h]);

// ---------- mapa ----------
function poste(q,x,b,aceso){for(let j=0;j<188;j++){R(q,x-2,b-j,4,1,j%23<2?'#1a1c22':'#2c2a30');R(q,x+1,b-j,1,1,'#7d8f90');}R(q,x-20,b-178,40,3,'#2c2a30');R(q,x-20,b-178,40,1,'#7d8f90');for(const i of[-18,-8,8,17])R(q,x+i,b-183,2,5,'#8fb0ac');linha(q,x-12,b-176,x-1,b-164,'#2c2a30',2);if(aceso!==undefined){linha(q,x,b-128,x+16,b-134,'#2c2a30',2);R(q,x+12,b-134,9,3,'#4b5a5c');}}
function fios(q,xs,pe){for(let i=1;i<xs.length;i++){const[a,b]=[xs[i-1],xs[i]];for(const[o,s]of[[-18,15],[17,20]])for(let x=a;x<=b;x++){const u=(x-a)/(b-a);R(q,x+o,lerp(pe(a),pe(b),u)-183+Math.sin(u*Math.PI)*s,1,1,'#12161c');}}}
// caminhão pau de arara, 6,6 m: capô, cabine e toldo servem de degrau
function caminhao(q,x,b){const A='#2f4a55',B='#4d727c',F='#a9cdcb',roda=c=>{for(let j=-15;j<=15;j++)for(let i=-15;i<=15;i++){const d=Math.hypot(i,j);if(d<15)R(q,x+c+i,b-14+j,1,1,d<5?'#5d6a6c':d<7?'#1a1c22':d>13.4&&i>0&&j<0?'#5d6a6c':'#0f1014');}};
  R(q,x+62,b-32,130,6,'#3a2d24');for(let i=66;i<190;i+=3)R(q,x+i,b-52,2,20,i%4?'#5c4634':'#49382a');for(const j of[52,42,33])R(q,x+64,b-j,128,2,'#8a6f50');for(const i of[66,96,126,156,188]){R(q,x+i,b-84,3,34,'#3a2d24');R(q,x+i+2,b-84,1,34,'#8a6f50');}
  for(let i=60;i<196;i++){const y=b-86-Math.sin((i-60)/136*Math.PI)*2;R(q,x+i,y,1,9+((i*5)%7===0?5:0),i%17<2?'#3b4a3e':'#566a56');R(q,x+i,y,1,1,'#c4d8b8');}
  R(q,x+22,b-64,40,40,A);R(q,x+22,b-64,40,3,B);R(q,x+22,b-64,40,1,F);R(q,x+28,b-58,26,16,'#0f1a20');linha(q,x+32,b-44,x+46,b-57,'#3d5a64');R(q,x+59,b-60,2,36,F);R(q,x,b-38,24,22,A);R(q,x,b-38,24,1,F);for(let i=3;i<18;i+=3)R(q,x+i-2,b-32,1,12,'#12222a');R(q,x-5,b-20,68,5,'#5d6a6c');R(q,x-3,b-34,6,7,'#ffe9b0');roda(14);roda(88);roda(170);
  for(const[i,c]of[[78,'#6a3f2a'],[104,'#3f4a6a'],[139,'#6a5a2a']]){R(q,x+i,b-62,16,10,c);R(q,x+i,b-62,16,1,'#c4b090');R(q,x+i+6,b-65,4,3,'#2a2024');}}
function ponte(q,a,b,y){for(let x=a;x<b;x++){R(q,x,y,1,5,x%9===0?'#1c1712':(x/9|0)%3?'#5c4634':'#6d5540');R(q,x,y,1,1,'#c4b090');}for(let x=a+14;x<b;x+=44){const p=Math.round(chao(x))+2;for(let j=y+5;j<p;j++){R(q,x,j,4,1,'#3a2d24');R(q,x+3,j,1,1,'#8a6f50');}linha(q,x,p-4,x+40,y+6,'#2f251e',2);}for(let x=a+2;x<b;x+=22){R(q,x,y-24,2,24,'#4b3a2c');R(q,x+1,y-24,1,24,'#a08a68');}for(let x=a+2;x<b-18;x++)R(q,x,y-20+Math.sin((x-a)/22*Math.PI)**2*4,1,1,'#a08a68');}
function cruzGiz(q,x,y,s=1){for(let i=0;i<13*s;i++)if((i*7)%5)R(q,x,y+i,2,1,'#dfe8e2');for(let i=-4*s;i<=5*s;i++)if((i*3+30)%7)R(q,x+i,y+4*s,1,2,'#dfe8e2');}
// casa de rua com platibanda, porta e janela fechadas. Toda porta tem uma cruz de giz.
function fachada(q,[x,w,h,c,beira],pe,n,k){const b=pe(x+w/2)+2;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=n((x+i)/10,j/7),u=n((x+i)/25+3,j/19);R(q,x+i,b-h+j,1,1,i>w-3?beira:i<2?'#15181f':u>.68?((j/5|0)+(i/9|0))%2?'#5a4038':'#4a342e':j>h-16&&v>.4?mistura(c,'#14181c',.5):v>.68?mistura(c,beira,.22):v<.3?mistura(c,'#14181c',.35):c);}
  R(q,x-3,b-h,w+6,6,mistura(c,beira,.55));R(q,x-3,b-h,w+6,1,'#e6f2ec');R(q,x-1,b-h+20,w+2,2,mistura(c,beira,.5));for(let i=8;i<w-12;i+=18){if(k%3===0)R(q,x+i,b-h+9,10,7,mistura(c,beira,.4));else if(k%3===1)for(let j=0;j<5;j++)R(q,x+i+5-j,b-h+9+j,j*2+1,1,mistura(c,beira,.5));else R(q,x+i+3,b-h+8,3,9,mistura(c,beira,.5));}
  const px=x+(k%2?14:w-44);R(q,px-4,b-70,38,70,mistura(c,beira,.5));R(q,px,b-66,30,66,'#241c1a');for(const i of[0,15])R(q,px+i,b-66,14,66,k%2?'#4a3a30':'#3a4640');for(let i=0;i<30;i+=15)for(const j of[58,30])R(q,px+i+3,b-j,8,20,'#241c1a');cruzGiz(q,px+14,b-50,1.6);R(q,px-6,b-3,42,4,'#7d8f90');
  for(const jx of w>120?[x+(k%2?62:18),x+(k%2?96:50)]:[x+(k%2?66:20)]){R(q,jx-3,b-64,28,38,mistura(c,beira,.5));R(q,jx,b-61,22,32,'#171a1e');for(const i of[0,11])R(q,jx+i,b-61,10,32,k%2?'#3a4640':'#4a3a30');for(let j=4;j<30;j+=4)R(q,jx+1,b-61+j,20,1,'#1a1614');if(k%2)linha(q,jx-4,b-58,jx+26,b-34,'#5c4634',3);R(q,jx-5,b-26,32,3,'#a9bdb8');}}
// Capela de Santa Luzia, padroeira da vista. Frente simples, sino na empena, dois pares de janelas.
function capela(q,x,pe,n){const b=pe(x)+2,w=212,h=150,A={esc:'#4a5560',base:'#68757c',claro:'#8b9a9c',fio:'#dcece4',fundo:'#2c3238',tijolo:'#6a4a40'};parede(q,x-w/2,b,w,h,n,A,1);
  for(let j=0;j<74;j++){const l=(w+6)*Math.pow(1-j/78,1.25);for(let i=-l/2;i<l/2;i++){const v=n((x+i)/9,(j+40)/6);R(q,x+i,b-h-j,1,1,Math.abs(i)>l/2-4?A.fio:v>.66?A.claro:v<.3?A.esc:A.base);}}R(q,x-w/2-5,b-h,w+10,5,A.claro);R(q,x-w/2-5,b-h,w+10,1,A.fio);
  for(const s of[-1,1]){R(q,x+s*(w/2-7)-7,b-h-26,14,h+26,A.claro);R(q,x+s*(w/2-7)+6,b-h-26,1,h+26,A.fio);for(let j=0;j<12;j++)R(q,x+s*(w/2-7)-7+j*.58,b-h-26-j,14-j*1.16,1,A.claro);}
  R(q,x-17,b-h-104,34,42,A.base);R(q,x-17,b-h-104,34,2,A.fio);R(q,x+15,b-h-104,2,42,A.fio);R(q,x-10,b-h-96,20,30,'#10141a');for(let j=0;j<17;j++){const l=7+j*.5;R(q,x-l/2,b-h-92+j,l,1,j>14?'#c99a55':'#8a6a3f');}for(let j=0;j<16;j++)R(q,x-19+j*1.15,b-h-104-j,38-j*2.3,1,j%4?'#5a6a70':'#3c474e');cruz(q,x,b-h-119,26,{tipo:'ferro'});
  R(q,x-27,b-92,54,92,A.claro);for(let i=0;i<27;i++)R(q,x-27+i,b-92-Math.round(Math.sqrt(729-(i-27)**2)*.7),54-i*2,1,A.claro);R(q,x-32,b-5,64,6,'#8b9a9c');R(q,x-38,b-2,76,4,'#68757c');R(q,x-32,b-5,64,1,A.fio);
  for(const i of[-82,-50,40,72]){R(q,x+i-3,b-104,18,56,A.claro);R(q,x+i,b-100,12,50,'#11161c');for(let k=0;k<6;k++)R(q,x+i+k,b-100-Math.round(Math.sqrt(36-(k-6)**2)),12-k*2,1,'#11161c');}
  const oc=b-h-30;for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){const d=Math.hypot(i,j);if(d<12.5)R(q,x+i,oc+j,1,1,d>10?A.fio:'#11161c');}R(q,x-27,b-h+12,54,11,'#2c3238');R(q,x-27,b-h+12,54,1,A.fio);texto(q,'SANTA LUZIA',x,b-h+15,'#f4f0e0',1,.5);}
function exvoto(q,x,b){R(q,x-9,b-26,18,26,'#4b3a2c');R(q,x-11,b-29,22,3,'#8a6f50');R(q,x-7,b-24,14,18,'#15120f');for(const i of[-5,0,4])R(q,x+i,b-12,2,5,'#d8c8b0');R(q,x-1,b-40,2,11,'#8a6f50');R(q,x-4,b-37,8,2,'#8a6f50');}
function mundoDois(q,pe,n,r){const T='#26333a',TL='#5f8084',F='#1e2a33',FL='#4d6c74';
  for(const[x,h]of[[4480,240],[4585,276],[5080,256],[5160,220],[5660,268],[5900,232],[6270,280],[6700,250],[7760,262],[8390,270],[8480,226],[8600,284]])carnauba(q,x,pe(x),h,T,TL,F,FL,r,2);
  for(const[x,h]of[[4540,92],[5140,110],[5560,84],[6040,118],[6240,80],[6760,96]])mandacaru(q,x,pe(x),h,'#1b2a2e','#4d7f7c',r);
  const ps=[4660,4890,5120,5350,5580,5810,6040,6270,6660,6850,7025,7300,7572,7720];for(const x of ps)poste(q,x,pe(x),x>6800?1:undefined);fios(q,ps,pe);
  ponte(q,PONTE[0],PONTE[1],PONTE[2]);caminhao(q,CAMINHAO,pe(CAMINHAO+90));FACHADAS.forEach((f,k)=>fachada(q,f,pe,n,k));
  for(const[x,h]of[[7018,30],[7146,34],[7294,30],[7424,34],[7568,32]]){const b=pe(x);R(q,x-2,b-h,18,h,'#4b3a2c');R(q,x-2,b-h,18,1,'#e6f2ec');for(let j=8;j<h;j+=9)R(q,x-2,b-j,18,1,'#1c1712');linha(q,x,b-2,x+14,b-h+2,'#33271d',2);}                    // caixotes entre as casas
  capela(q,C2.porta,pe,n);cruzeiro(q,7900,pe(7900));for(const x of[7850,8330])for(const i of[0,24]){R(q,x+i,pe(x)-12,3,12,'#3a4248');if(!i)R(q,x-3,pe(x)-14,34,3,'#8b9a9c');}
  for(const x of[4770,5460,6080])exvoto(q,x,pe(x));for(const x of[5000,5700,6210])ossada(q,x,pe(x));for(const[x,l,a]of[[4600,14,8],[5880,26,17],[6790,18,11],[8560,30,20]])pedra(q,x,pe(x),l,a,n);
  for(const x of[4740,5490,5610,6120,6740,7690]){const b=pe(x);R(q,x,b-3,6,3,'#4b3a2c');R(q,x+3,b-5,3,2,'#4b3a2c');R(q,x+10,b-2,6,2,'#4b3a2c');}}                                          // sapatos deixados: foram descalços, em promessa
// depois da grade fria, pinta o que tem luz própria
function luzesDois(q,pe){for(let x=4560;x<7800;x+=34+((x*7)%41)){if((x>CAMINHAO-20&&x<CAMINHAO+210)||(x>PONTE[0]-10&&x<PONTE[1]+10))continue;vela(q,x,pe(x),3+x%3,(x|0)%3===0);}
  R(q,CAMINHAO-3,pe(CAMINHAO+90)-34,6,7,'#ffe9b0');amb.luzes.push({x:CAMINHAO-4,y:pe(CAMINHAO)-31,r:46,c:'#ffb45e',f:2.7},{x:CAMINHAO-40,y:pe(CAMINHAO)-22,r:40,c:'#c98a45',f:2.7});
  for(const x of[4770,5460,6080]){for(const i of[-4,1,4])vela(q,x+i,pe(x)-7,3,i===1);}for(let i=-30;i<=30;i+=6)if(Math.abs(i)>7)vela(q,C2.porta+i*1.6,pe(C2.porta+i),3+Math.abs(i)%4,i%12===0);}

// ---------- cinza no ar: alguma coisa queima longe ----------
function desenhaCinzas(cx,cy){const q=quantaCinza();if(q<1)return;const t=amb.t;for(let i=0;i<q;i++){const v=9+acaso(i)*15,f=.5+acaso(i+7)*.8,x=((acaso(i+3)*700+Math.sin(t*.7+i)*14-t*v*.8-cx*f)%(W+40)+W+40)%(W+40)-20,y=((acaso(i+5)*600+t*v+cy*-f)%(H+20)+H+20)%(H+20)-10;g.globalAlpha=.25+acaso(i+9)*.4;R(g,x,y,acaso(i+2)>.75?2:1,1,i%9===0?'#ffb45e':'#a9c4c0');}g.globalAlpha=1;}

// ---------- história ----------
const PADRE='PADRE INÁCIO',CRIANCA='CRIANÇA',GENTE='GENTE NA CAPELA',MULHER='MULHER NA CAPELA',LONGE='ALGUÉM, LONGE';
GATILHOS.push(
  ['c2voz',C2.ini+34,()=>{diz(LONGE,'PAJAU...',2);doi('ESSA VOZ. EU CONHEÇO ESSA VOZ.');}],
  ['c2vela',4760,()=>diz(EU,'VELA ACESA NA BEIRA DA ESTRADA. PASSOU GENTE REZANDO.')],
  ['c2cam',CAMINHAO-120,()=>diz(EU,'PARARAM O CAMINHÃO E FORAM A PÉ. O FAROL AINDA TÁ ACESO.')],
  ['c2pen',5560,()=>{sfx.bloqueia();diz(EU,'SE ESCONDE ATRÁS DA PORTA. ENTÃO EU APAREÇO ATRÁS DELE.');}],
  ['c2mao',6110,()=>doi('EU SABIA REZAR. ALGUÉM ME ENSINOU SEGURANDO MINHA MÃO.')],
  ['c2car',6300,()=>{sfx.pranto();diz(EU,'ESSE CHORO NÃO É DE GENTE.');}],
  ['c2giz',6905,()=>diz(EU,'TODA PORTA COM UMA CRUZ DE GIZ. E NINGUÉM DENTRO.')],
  ['c2canto',7640,()=>{diz(EU,'TÃO CANTANDO.');doi('ESSA MÚSICA... ALGUÉM CANTAVA ISSO PRA MIM.');}]);
DICAS.push([5540,6020,'costas','O TELEPORTE ATRAVESSA O INIMIGO: ATAQUE PELAS COSTAS'],[6320,6760,'lamento','CORTE O LAMENTO NO AR, OU DEFENDA NA HORA E ELE VOLTA']);
const vig={est:'nada',onda:0,fe:10,feV:10,t:0,fila:[],porta:0,golpe:0,estrelas:0};
const ONDAS=[[[0,'lobo',-1],[.6,'lobo',1],[2.2,'lobo',-1],[4,'cangaceiro',1]],[[0,'penitente',-1],[1,'carpideira',1],[3,'lobo',-1],[4.5,'penitente',1],[7,'lobo',1]],[[0,'cangaceiro',-1],[.4,'cangaceiro',1],[3,'carpideira',-1],[4,'penitente',1],[7,'carpideira',1],[8,'penitente',-1],[10,'lobo',-1],[10.5,'lobo',1]]];
const naVigia=()=>vig.est==='luta'||vig.est==='pausa';
function comecaCap2(){Object.assign(mata.grande,{est:'pe',t:0});hist.cap=2;margem.a=CAP1+180;margem.b=MUNDO;limpa();bruma.k=1;zeraVisao();povoa();zeraConta();zeraChefe();lamentos.length=0;Object.assign(hist,{branco:0,silencio:false,paz:false,cena:'livre',t:0,trava:false,espada:true,pano:true,igreja:true,luta:true,chefe:'vencido',preto:0,abre:0,fim:0,res:null,entra:4.2,pontada:0,aviso:0,marco:0});Object.assign(vig,{est:'nada',onda:0,fe:10,feV:10,t:0,fila:[],porta:0,golpe:0,estrelas:0});
  for(const[id,x]of GATILHOS)x>CAP1?hist.visto.delete(id):hist.visto.add(id);hist.visto.add('p');for(const r of relatosDo(2))hist.lidos.delete(r[0]);clima.chuva=0;clima.trovoes.length=0;clima.prox=12;mus.trecho=Math.max(mus.trecho,9);pj.x=C2.ini;cam.x=margem.a;hud.lugar=-1;hud.t=9;salva();}
const MARCOS=[C2.ini,5080,5900,6640,7230,7760];
function voltaCap2(){if(vig.est!=='nada'){for(let i=inimigos.length-1;i>=0;i--)if(inimigos[i].vigia)inimigos.splice(i,1);Object.assign(vig,{fe:Math.max(6,vig.fe),t:0,golpe:0});if(naVigia())comecaOnda();return 8000;}
  const m=MARCOS[hist.marco];for(const e of inimigos)if(e.tipo!=='boneco'&&e.x0>m+60)Object.assign(e,nasce(e.tipo,e.x0),{semPorta:false,porta:2});return m;}
// O adro vira arena: quem ficou vivo na estrada some, e ninguém se afasta da porta que defende.
function fechaAdro(){for(let i=inimigos.length-1;i>=0;i--)if(!inimigos[i].vigia)inimigos.splice(i,1);margem.a=C2.porta-620;}
function comecaOnda(){if(vig.onda===0)fechaAdro();vig.est='luta';vig.t=0;vig.entre=0;vig.fila=ONDAS[vig.onda].map(q=>[...q]);grito(['PRIMEIRO ATAQUE','SEGUNDO ATAQUE','ÚLTIMO ATAQUE'][vig.onda],'#ffd68c');sfx.sino();}
function passoCap2(dt){hist.entra=Math.max(0,hist.entra-dt);while(hist.marco<MARCOS.length-1&&pj.x>MARCOS[hist.marco+1]&&!emLuta())hist.marco++;
  vig.feV=lerp(vig.feV,vig.fe,1-Math.pow(.1,dt));vig.golpe=Math.max(0,vig.golpe-dt);passoLamentos(dt);
  if(vig.est==='nada'&&pj.x>C2.porta-70&&apoiado()&&pj.est==='livre'&&!emLuta()){Object.assign(hist,{cena:'porta',trava:true,t:0});vig.est='fala';pj.vx=0;pj.f=1;legendas.length=0;balao=null;lamentos.length=0;sfx.bateu();
    diz(EU,'ABRE. TEM BESTA VINDO ATRÁS DE MIM.',2.8);diz(PADRE,'QUEM TÁ AÍ? BESTA TAMBÉM APRENDEU A PEDIR PRA ENTRAR.',3.6);diz(EU,'EU NÃO SOU BESTA.',2);diz(PADRE,'A ÚLTIMA DISSE A MESMA COISA. COM A VOZ DA MINHA IRMÃ.',3.8);diz(EU,'ENTÃO NÃO ABRE.',2);diz(PADRE,'NÃO IA ABRIR.',1.8);diz(EU,'ELAS VÊM PELO CANTO DE VOCÊS. EU FICO AQUI FORA.',3.2);return;}
  if(!naVigia())return;vig.t+=dt;
  for(let i=vig.fila.length-1;i>=0;i--){const[t,tipo,l]=vig.fila[i];if(vig.t<t+1.4)continue;vig.fila.splice(i,1);const e=nasce(tipo,C2.porta+l*rand(8,20));e.x=clamp(pj.x+l*(W/2+50),CAP1+250,MUNDO-70);e.vigia=true;e.f=-l;inimigos.push(e);}
  if(vig.est==='luta'&&!vig.fila.length&&!inimigos.some(e=>e.vigia&&vivo(e))){lamentos.length=0;vig.onda++;vig.t=0;if(vig.onda>=ONDAS.length)comecaAmem();else{vig.est='pausa';vig.fe=Math.min(10,vig.fe+2);diz(...[[GENTE,'PAROU? CONTINUA CANTANDO. NÃO PARA!',3],[CRIANCA,'PADRE, TEM ALGUÉM LUTANDO LÁ FORA. SOZINHO.',3.4]][vig.onda-1]);}}
  if(vig.est==='pausa'&&vig.t>4.6&&!legendas.length)comecaOnda();
  if(vig.fe<=0&&pj.hp>0){vig.fe=0;legendas.length=0;grito('AS VELAS APAGARAM','#8fb0ac');pj.hp=0;pj.est='morto';pj.t=0;conta.mortes++;sfx.apaga();}}
// besta que chega na porta sem ninguém no caminho bate nela, e velas se apagam lá dentro
function bateNaPorta(e,dt){if(!e.vigia||!naVigia()||e.tipo==='carpideira'||e.est!=='livre'||Math.abs(e.x-C2.porta)>40||Math.abs(pj.x-e.x)<60)return;e.soco=(e.soco??1.7)-dt;if(e.soco>0||vig.t<vig.entre)return;e.soco=1.8;vig.entre=vig.t+1.5;vig.fe=Math.max(0,vig.fe-1);vig.golpe=.4;sfx.bateu();fx.treme=Math.max(fx.treme,4);poeira(C2.porta+rand(-18,18),chao(C2.porta)-30,8);for(let i=0;i<10;i++)solta(C2.porta+rand(-20,20),chao(C2.porta)-rand(10,60),rand(-70,70),rand(-60,20),.5,['#b5956a','#5c4634'],{g:300});}
function comecaAmem(){margem.a=CAP1+180;vig.est='amem';Object.assign(hist,{cena:'amem',t:0,trava:true});pj.vx=0;sfx.parar();for(const k in fila)fila[k]=0;}
function passoCenas2(dt){const t=hist.t,uma=(id,q,f)=>{if(hist.t>=q&&!hist.visto.has(id)){hist.visto.add(id);f();}};
  if(hist.cena==='porta'){if(!legendas.length){hist.cena='livre';hist.trava=false;vig.onda=0;comecaOnda();}return true;}
  if(hist.cena==='amem'){if(pj.est!=='morto'&&apoiado()&&pj.est!=='livre'&&t>.5)pj.est='livre';const alvo=C2.porta-74;if(t>.8&&t<6&&Math.abs(pj.x-alvo)>5&&!ultAtiva()){const s=Math.sign(alvo-pj.x);pj.x+=s*Math.min(110*dt,Math.abs(alvo-pj.x));pj.vx=s*60;pj.f=s;}else if(t>.8){pj.vx=0;pj.f=1;}
    vig.porta=smooth((t-3)/1.8);uma('am1',3,()=>{sfx.range();vig.fe=10;});
    uma('am2',5,()=>{diz(PADRE,'FICA ONDE TU TÁ. DEIXA EU TE VER NA LUZ.',3);diz(CRIANCA,'FOI ELE, PADRE. EU VI PELO BURACO DA PORTA.',3);diz(PADRE,'QUEM LUTA COM BESTA PODE SER BESTA TAMBÉM.',3.2);diz(EU,'PODE.',1.6);diz(PADRE,'...PELO MENOS NÃO MENTE.',2.4);
      diz(MULHER,'PADRE... EU CONHEÇO ELE. É O PAJAU.',3);diz(MULHER,'CARREGOU MEU PAI NAS COSTAS NA CHEIA. ERA UM BOM RAPAZ.',4);diz(EU,'ERA.',1.5);diz(MULHER,'ELE RIA, PADRE. ESSE AÍ TÁ SECO DE FOME E CHEIO DE ÓDIO.',4);diz(EU,'O ÓDIO É O QUE ME DEIXA DE PÉ.',2.8);
      diz(CRIANCA,'UMA MOÇA PASSOU AQUI. DISSE QUE TU VINHA.',3.4);diz(EU,'QUE MOÇA?',1.8);diz(CRIANCA,'NÃO SEI. TINHA SANGUE NA MANGA DELA.',3);diz(PADRE,'SE ERA DELA, ELA NÃO DISSE.',2.8);diz(CRIANCA,'ELA DISSE O NOME. EU REPETI PRA NÃO ESQUECER.',3.4);diz(EU,'E QUAL ERA?',1.8);diz(CRIANCA,'...ESQUECI.',2.4);diz(PADRE,'EU TAMBÉM OUVI. ESSE NOME NÃO FICA EM NINGUÉM.',3.6);});
    if(hist.visto.has('am2')&&!legendas.length)uma('am3',0,()=>{hist.t=20;hist.pontada=1.5;sfx.pulso();lembra();fala('NEM EM MIM.');hist.nome=3.5;});
    if(hist.visto.has('am3'))uma('am4',24,()=>{diz(EU,'ELA FOI PRA ONDE?',2);diz(CRIANCA,'PRA ONDE AS ESTRELAS TÃO CAINDO.',3.4);});
    if(hist.visto.has('am4')&&!legendas.length)uma('am5',0,()=>{hist.t=40;hist.cena='estrelas';vig.estrelas=.01;sfx.cometa();});return true;}
  if(hist.cena==='estrelas'){vig.estrelas+=dt;if(vig.estrelas<3)fx.treme=Math.max(fx.treme,vig.estrelas);uma('es1',41.6,()=>{sfx.trovao(.7,-.6);raioNoCeu(false,true);});uma('es2',43,()=>sfx.trovao(.5,.6));uma('es3',43.6,()=>diz(EU,'NÃO ERA UMA. ERAM TODAS.',3.6));if(hist.visto.has('es3')&&!legendas.length)entraNaBruma(-1);return true;}
  return false;}
aoApertar.push(c=>{if(['KeyF','KeyM','KeyD','KeyA','KeyH'].includes(c)||!jogo.comecou)return;
  if(['velho','porta','amem','estrelas','apaga'].includes(hist.cena)&&legendas.length&&legendas[0].t>.5)legendas.shift();});

// ---------- desenho vivo ----------
function pessoa(x,y,h,tipo,f=1){const t=amb.t,c=['#17120f','#33261c','#8a6038','#ffcf8a'],w=tipo==='padre'?15:tipo==='menina'?9:12;for(let j=0;j<h*.74;j++){const v=j/(h*.74),l=w*(.55+v*.5);for(let i=-l/2;i<l/2;i++)R(g,x+i,y-h*.74+j,1,1,i>l/2-1.5?c[2]:i<-l/2+1.5?c[2]:c[tipo==='menina'?1:0]);}const r=h>40?5:4,hy=y-h*.74-r+1;for(let j=-r;j<=r;j++){const l=Math.sqrt(r*r-j*j)*1.8;R(g,x-l/2,hy+j,l,1,tipo==='veu'?c[1]:'#b5805a');}if(tipo!=='veu'){R(g,x-r,hy-r,r*2,r*.9,c[0]);if(tipo==='menina')for(const s of[-1,1])R(g,x+s*5-1,hy-1,2,7,c[0]);}if(tipo==='padre'){R(g,x-1,y-h*.6,2,10,'#ffcf8a');R(g,x-3,y-h*.6+3,6,2,'#ffcf8a');}if(tipo==='menina'){R(g,x+f*7,y-16,3,6,'#ffd68c');luz(x+f*8,y-13,26,'#ffb45e',.7+.1*Math.sin(t*9));linha(g,x+f*3,y-17,x+f*8,y-18,'#b5805a');}}
function desenhaCap2(cx){if(hist.cap!==2)return;const t=amb.t,x=C2.porta-cx,b=Math.round(chao(C2.porta))+3;if(x<-200||x>W+200)return;const fe=vig.feV/10;
  [-82,-50,40,72].forEach((o,k)=>{const f=clamp(fe*4-k*.75,0,1),tr=.8+.12*Math.sin(t*6+k*2)+.08*Math.sin(t*13+k);if(f<.03)return;for(let j=0;j<50;j++)R(g,x+o,b-100+j,12,1,mistura('#11161c',j>34?'#ffe9b0':'#e0883a',f*tr*(.45+j/90)));for(let i=0;i<3;i++)if(fe*12>k*3+i){R(g,x+o+1+i*4,b-57,2,7,'#fff6de');R(g,x+o+1+i*4,b-59-(t*8+i|0)%2,2,2,'#ffffff');}R(g,x+o+6,b-104,1,54,'#2c2a26');R(g,x+o,b-76,12,1,'#2c2a26');luz(x+o+6,b-72,46,'#ff9a45',.6*f*tr);});
  const r=fe*(.8+.2*Math.sin(t*3));for(let i=0;i<8;i++){const a=i/8*TAU+.2;linha(g,x+Math.cos(a)*3,b-183+Math.sin(a)*3,x+Math.cos(a)*9,b-183+Math.sin(a)*9,mistura('#11161c','#ffb45e',clamp(r,0,1)),2);}
  const p=vig.porta,sac=vig.golpe>0?Math.sin(t*70)*vig.golpe*5:0,arco1=(i)=>Math.round(Math.sqrt(Math.max(0,441-(i-21)**2))*.75);for(let i=0;i<42;i++){const H1=88+arco1(i);if(p>.01){R(g,x-21+i,b-H1-5,1,H1,mistura('#3a2416','#ffd68c',.25+.5*p*(1-Math.abs(i-21)/26)));}}
  luz(x,b-40,60+p*90,'#ffb45e',(.18*fe+p*.6)*(.9+.1*Math.sin(t*5)));
  if(p>.2){pessoa(x-12,b-5,52,'veu');pessoa(x+13,b-5,48,'veu');pessoa(x+2,b-4,54,'padre');if(hist.t>4.2||hist.cena!=='amem')pessoa(x-27*smooth((hist.cena==='amem'?hist.t-4.2:9)/1.2)-4,b-3,33,'menina',-1);}
  const l=21*(1-p*.82);for(const s of[-1,1])for(let i=0;i<l;i++){const u=s<0?i:41-i,H1=88+arco1(u),X=s<0?x-21+i:x+20-i;R(g,X+sac,b-H1-5,1,H1,i%5===4?'#1d140e':'#5c4430');if(i===0)R(g,X+sac,b-H1-5,1,H1,'#a08a68');if(p<.1)for(const j of[28,62])R(g,X+sac,b-j-5,1,3,'#2a2624');}
  if(p<.1){cruzGiz(g,x-1+sac,b-76,2);if(fe>0)R(g,x-18,b-6,36,1,'#ffb45e');}
  if(naVigia()&&Math.random()<.12*fe)solta(C2.porta+rand(-90,90),b-rand(60,180),rand(-5,5),rand(-26,-12),rand(1,2),['#fff0c8','#ffb45e','#7a4a1e'],{onda:9});}
function desenhaHud2(){if(naVigia()){const x=W/2-60;textoS(g,'A FÉ DELES',W/2,10,'#ffd68c',1,.5);for(let i=0;i<10;i++){const a=i<vig.fe,X=x+i*12+4;R(g,X,24,3,8,a?'#e8dcd0':'#3a3640');if(a){R(g,X,21-(amb.t*8+i|0)%2,3,3,'#ffd68c');R(g,X+1,20,1,2,'#ffffff');}}if(vig.golpe>0){g.globalAlpha=vig.golpe*2;textoS(g,'ESTÃO NA PORTA!',W/2,38,'#ff9a45',1,.5);g.globalAlpha=1;}}
  if(hist.entra>0){const e=hist.entra;g.globalAlpha=clamp(e/1.6,0,1);R(g,0,0,W,H,'#05030a');g.globalAlpha=clamp(Math.min((4.2-e)*1.6,e*1.2),0,1);textoS(g,'CAPÍTULO 2',W/2,104,'#8fc6c0',2,.5);textoS(g,'QUEM REZA',W/2,124,'#f4f0ff',5,.5);g.globalAlpha=1;}
  if(hist.nome>0){const k=hist.nome;g.globalAlpha=clamp(Math.min((3.5-k)*1.4,k),0,1);textoS(g,'A MENINA ESQUECIDA',W/2,76,'#ff6a72',4,.5);g.globalAlpha=1;}}
function desenhaEstrelas2(cx){if(vig.estrelas<=0||hist.cap!==2)return;const[x0,y0]=estrelaNaTela(cx);g.globalCompositeOperation='lighter';g.globalAlpha=clamp(vig.estrelas*.12,0,.3);R(g,0,0,W,H,'#a8531f');g.globalAlpha=1;g.globalCompositeOperation='source-over';luz(x0,y0,50,'#ff9a45',clamp(vig.estrelas*.5,0,.9));
  for(let i=0;i<22;i++){const k=(vig.estrelas-.5-i*.24)/2.2;if(k<=0||k>1.5)continue;const a=.12+acaso(i*3.3)*2.9,L=Math.min(1,k)*430,c=Math.cos(a),s=Math.sin(a)*.75+.12;for(let j=0;j<130;j++){const d=L-j*1.5;if(d<0)break;R(g,x0+c*d,y0+s*d+d*d*.0005,j<6?4:j<50?2:1,j<6?3:j<50?2:1,j<6?'#ffffff':j<40?'#ffd68c':j<85?'#ff8a3d':'#7a2a1e');}}}
Object.assign(sfx,{bateu:()=>{for(const a of[0,.19,.4]){const c=som.ctx;if(!c)return;tom('sine',120,52,.16,.5,a);chiado(.06,.4,'lowpass',900,200,a);}},range:()=>{tom('sawtooth',92,148,1.5,.035);tom('sawtooth',210,170,1.2,.02,.2);chiado(1.4,.07,'bandpass',700,1500);}});
