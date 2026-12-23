// O que as espadas negras fazem com um chefe (pedido do usuário).
// cerco: o R no chefe. Elas não caem: erguem, circulam e entram todas. juízo: a execução, com interrogatório.
// Chefes são demônios: respondem com mentira e contradição. Nada do que eles dizem confirma a história.
'use strict';
const CERCO={desce:.55,gira:1.75,passo:.07,segura:.45,alto:46,lamina:32},JUIZO={pregos:1.2,passo:.26,ergue:2.5,fala:4.3,alto:62,anda:30,anel:10};
const INTERROGA={luzeiro:[[EU,'POR QUE VOCÊS VIERAM?',2.2],[LUZEIRO,'DEUS MANDOU. ELE CANSOU DE VOCÊS.',3],[EU,'MENTIRA.',1.5],[LUZEIRO,'ENTÃO PENSE. TUDO COMEÇOU DEPOIS QUE TE ENTERRARAM.',3.8],[EU,'O QUE EU TENHO COM ISSO?',2.4],[LUZEIRO,'DESCUBRA SOZINHO.',2.2]]};
const SUPLICA={luzeiro:[[LUZEIRO,'ESPERA! SE EU MORRER, VÃO CAIR OUTROS!',3],[EU,'QUE CAIAM.',1.8]]};
// espada do anel: deitada em volta do alvo, ponta para dentro. Metade passa por trás dele
function anelNegro(x,y,n,rot,raio,surge,frente,entra=()=>0,L=46){for(let i=0;i<n;i++){const a=rot+i/n*TAU,s=Math.sin(a),tr=s<0;if(tr===frente)continue;const k=entra(i),r=lerp(raio,15,k),c=Math.cos(a),px=x+c*(r+L),py=y+s*(r+L)*.42-(1-surge)*210,an=Math.atan2(-s*.42,-c);
    g.globalAlpha=Math.min(1,surge*2)*(tr?.75:1);luz(px-c*20,py-s*8,20,'#6a3cc0',.3);for(let j=1;j<7;j++){const b=a-j*.055;R(g,x+Math.cos(b)*(r+L-16),y+Math.sin(b)*(r+L-16)*.42-(1-surge)*210,2,1,j<3?'#d9a0ff':'#5a1fb0');}espadaNegra(px,py,an,L);}g.globalAlpha=1;}
// ---------- R no chefe ----------
const cerco={on:false,e:null,n:0,t:0,rot:0,foi:0,z:0,fim:false};
function abreCerco(e){Object.assign(cerco,{on:true,e,n:[0,5,8,12][ult.nivel-1],t:0,rot:0,foi:0,z:e.z,fim:false});ult.fase='chuva';ult.t=0;raioNoCeu(false,true);sfx.trovao(.9);sfx.metal(34,3.2,.7);vibra([0,.6,.4,.3],[.5,.3,.3,.8]);grito(ult.nivel===4?'NENHUMA SAÍDA':'CERCO NEGRO','#d9a0ff');}
const entraCerco=i=>clamp((cerco.t-CERCO.gira-i*CERCO.passo)/.09,0,1);
function passoCerco(dt){const q=cerco,e=q.e,C=CERCO;q.t+=dt;const gk=clamp(q.t/C.gira,0,1);if(q.t<C.gira)q.rot+=dt*(1.5+gk*gk*11);e.z=lerp(q.z,CHEFOES[e.tipo]?.alto??C.alto,smooth(q.t/1));vibraSempre(0,0);
  while(q.foi<q.n&&q.t>=C.gira+q.foi*C.passo+.07){const i=q.foi++;fere(e,{dano:2,dir:i%2?1:-1,ang:rand(-1,1),kb:0,forca:1.4,para:0,mudo:true});sfx.abalo(.17);toca('impacto',.5,.8);vibra([0,.55,.5,.07]);fx.treme=Math.max(fx.treme,5);for(let j=0;j<8;j++)solta(e.x,meioY(e),rand(-200,200),rand(-160,60),rand(.2,.6),ROXO_A,{g:240,risco:1});}
  const fim=C.gira+q.n*C.passo+C.segura;if(!q.fim&&q.t>=fim-.12){q.fim=true;sfx.abalo(.75);vibra([0,1,1,.5],[.55,.5,.3,.3],[.95,.2,.1,.25]);fx.treme=14;for(const r of[60,110])fx.ondas.push({x:e.x,y:meioY(e),r,l:.5,L:.5,c:'#d9a0ff',ach:1});for(let i=0;i<60;i++){const a=rand(TAU),v=rand(90,420);solta(e.x,meioY(e),Math.cos(a)*v,Math.sin(a)*v,rand(.3,.9),ROXO_A,{g:120,risco:1});}}
  if(q.t>=fim){q.on=false;if(e.tipo==='serafim'&&vivo(e)&&e.est!=='vira'&&ult.nivel<3)foge(e);return true;}return false;}
function desenhaCerco(cx,frente){const q=cerco;if(!q.on)return;const x=q.e.x-cx,y=meioY(q.e);if(!frente)luz(x,y,80,'#6a14d8',.6);anelNegro(x,y,q.n,q.rot,lerp(64,52,clamp(q.t/CERCO.gira,0,1)),smooth(q.t/CERCO.desce),frente,entraCerco,CERCO.lamina);if(frente)desenhaFios(q.e,cx,clamp(q.t/.6,0,1)*(1-smooth((q.t-CERCO.gira-q.n*CERCO.passo-.1)/.25)),q.t);
  if(frente&&q.foi&&(amb.t*30|0)%2)raioCurto(x+rand(-30,30),-TOPO,x,y,'#c9a6ff');}
// ---------- execução ----------
const jz={lado:1,rot:0,t0:0,anel:0};
const prego=(e,i)=>{const X9=CHEFOES[e.tipo]?.prego;if(X9)return X9(e,i);const p=e.p,f=e.f,X=e.x,Y=chao(e.x)-e.z,[a,b,h]=[[p.m1x,p.m1y,1],[p.m2x,p.m2y,1],[p.p1x,p.p1y-4,0],[p.p2x,p.p2y-4,0]][i],l=(i%2?-1:1)*f;return{x:X+a*f,y:Y+b,ang:h?Math.PI/2+l*.42:Math.PI/2+l*1.02};};
function passoJuizo(dt){const e=chefe.e,t=hist.t,J=JUIZO,uma=(id,q,f)=>{if(hist.t>=q&&!chefe.feitos.has(id)){chefe.feitos.add(id);f();}},livre=!ultAtiva()&&pj.hp>0;if(livre&&pj.est!=='livre'&&t>.6&&t<40)pj.est='livre';
  const anda=(s,v)=>{pj.x=clamp(pj.x+s*v*dt,ARENA.a+16,ARENA.b-16);pj.vx=s*v;pj.f=s;};
  if(t<.1)jz.lado=pj.x>=e.x?1:-1;
  if(t<20&&apoiado()&&livre){const alvo=clamp(e.x+jz.lado*84,ARENA.a+16,ARENA.b-16),d=alvo-pj.x;if(t>.9&&t<3.6&&Math.abs(d)>4)anda(Math.sign(d),Math.min(90,Math.abs(d)*4+20));else{pj.vx=0;pj.f=e.x>=pj.x?1:-1;}}
  for(let i=0;i<4;i++)uma('p'+i,J.pregos+i*J.passo+.12,()=>{const q=prego(e,i);sfx.abalo(.45);toca('impacto',.8,.7);aco(300+i*40,.04,1.4);vibra([0,.8,.6,.12]);fx.treme=Math.max(fx.treme,6);for(let j=0;j<16;j++)solta(q.x,q.y,rand(-130,130),rand(-160,20),rand(.2,.7),j%2?ROXO_A:BRASA,{g:340,risco:1});});
  uma('j1',J.ergue,()=>{e.est='preso';sfx.metal(34,4,.6);sfx.terra();vibra([0,.35,.4,1.4]);});if(t>J.ergue&&e.est==='preso')e.z=(CHEFOES[e.tipo]?.alto??J.alto)*smooth((t-J.ergue)/1.5)+Math.sin(amb.t*1.8)*1.5;
  uma('j2',J.fala,()=>INTERROGA[e.tipo].forEach(l=>diz(...l)));
  // depois do "mentira", as lâminas torcem
  if(legendas[0]?.texto==='MENTIRA.'&&!chefe.feitos.has('tor')){chefe.feitos.add('tor');e.branco=.12;sfx.abalo(.3);aco(520,.05,1.2);vibra([0,.6,.8,.25]);fx.treme=4;for(let i=0;i<4;i++){const q=prego(e,i);for(let j=0;j<9;j++)solta(q.x,q.y,rand(-90,90),rand(-120,10),rand(.2,.6),BRASA,{g:300,risco:1});}}
  if(chefe.feitos.has('j2')&&!chefe.feitos.has('j3'))hist.t=Math.min(hist.t,19);      // a conversa dura o quanto precisar
  if(chefe.feitos.has('j2')&&!legendas.length)uma('j3',0,()=>{hist.t=20;e.pavor=true;jz.anel=0;sfx.metal(36,5,.5);sfx.trovao(.4);raioNoCeu(false,true);});
  if(hist.t>=20&&e.est==='preso'){const k=clamp((hist.t-20)/6,0,1);jz.anel=Math.min(1,jz.anel+dt*1.4);jz.rot+=dt*(1.2+k*8+(hist.t>=40?6:0));if(hist.t<40){vibraSempre(k*.3,.1+k*.35);if(Math.random()<dt*(2+k*9))sfx.corteAr();}
    if(hist.t>20.9&&hist.t<40&&livre)anda(jz.lado,J.anda);uma('j4',22.2,()=>SUPLICA[e.tipo].forEach(l=>diz(...l)));
    if(chefe.feitos.has('j4')&&!legendas.length&&hist.t>25)uma('j5',0,()=>{hist.t=40;pj.vx=0;comecaGuarda('seca',.5);});
    if(hist.t>=40&&pj.est!=='guarda')pj.vx=0;                                     // de costas. O som da bainha é a sentença
    uma('j6',40.5,()=>{fx.lento=1.3;sfx.metal(28,5,.8);sfx.abalo(1);vibra([0,1,1,.7],[.8,.6,.4,.35],[1.4,.35,.2,.3],[2,.15,.1,.3]);fx.treme=13;});
    uma('j7',40.85,()=>acabaChefe(e));}}
function acabaChefe(e){const y=meioY(e);e.est='morto';e.t=0;e.pavor=false;sfx.apaga();sfx.estoura();toca('divide',.9);fx.treme=10;for(const r of[70,140])fx.ondas.push({x:e.x,y,r,l:.8,L:.8,c:'#d9a0ff',ach:1});
  for(let i=0;i<190;i++)solta(e.x+rand(-18,18),y+rand(-40,38),rand(-70,70),rand(-130,30),rand(1,3.2),i%3?BRASA:ROXO_A,{g:-18,a:.985,onda:22,s:rand()<.4?2:1});hist.chefe='vencido';hist.cena='livre';hist.trava=false;hist.t=0;feito('chefe');if(hist.cap>=3)comecaLamento();soltaAmuleto(e.x,'patua',40);}
function desenhaJuizo(cx,frente){const e=chefe.e;if(hist.cena!=='apaga'||!e||e.est==='morto')return;const t=hist.t,J=JUIZO,x=e.x-cx,y=meioY(e);
  if(frente)for(let i=0;i<4;i++){const k=clamp((t-J.pregos-i*J.passo)/.12,0,1);if(k<=0)continue;const q=prego(e,i),d=34+(1-k*k)*250,c=Math.cos(q.ang),s=Math.sin(q.ang);luz(q.x-cx,q.y,15,'#8a2aff',.6);espadaNegra(q.x-cx-c*d,q.y-s*d,q.ang,56);if(e.est==='preso'&&((amb.t*9+i*2|0)%5===0))raioCurto(q.x-cx-c*34,q.y-s*34,q.x-cx-c*34+rand(-16,16),q.y-s*34-rand(10,40),'#b46aff');}
  if(t>=20){const k=clamp((t-20)/6,0,1);if(!frente)luz(x,y,90,'#6a14d8',.45*jz.anel);anelNegro(x,y,J.anel,jz.rot,lerp(72,46,t>=40?1:k),smooth(jz.anel),frente,i=>clamp((t-40.5-i*.02)/.07,0,1));}}
