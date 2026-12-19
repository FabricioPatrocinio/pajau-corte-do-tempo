// Luzeiro, o primeiro que caiu: queda de cometa, luta em duas fases e fim. Roteiro em docs/13-historia.md.
// hist.chefe: nada → queda → luta → morre → vencido. Todo golpe tem aviso; brilho vermelho = dá para defender e usar o Corte do Instante.
'use strict';
const ARENAS={1:{a:3500,b:3940,gatilho:3590,cai:3800}},ARENA={...ARENAS[1]};       // ARENA é a do capítulo atual; quem troca é zeraChefe
const QUEDA={estrela:1.4,mexe:4.2,cai:7.8,bate:10.4,som:10.62,sorri:13.6,espadas:15.2,levanta:18,fala:19.4};      // segundos da cena. Lenta de propósito (pedido do usuário)
TIPOS.luzeiro={hp:110,vel:62,perto:74,corpo:13,alt:34,aviso:.6,ativo:.2,rec:.8,espera:[.5,1],chefe:true};
// corpo = golpe com o próprio corpo: vale defesa perfeita e Corte do Instante
const GL={
  varrida:{aviso:.58,ativo:.26,rec:.7,corpo:true},
  estocada:{aviso:.74,ativo:.42,rec:.95,corpo:true},
  espadas:{aviso:.7,ativo:1.1,rec:.8},
  cometa:{aviso:.8,ativo:1.12,rec:1.25}};
const BRASA=['#ffffff','#ffd68c','#ff8a3d','#7a2a1e'],LUZEIRO='LUZEIRO';
const chefe={e:null,fase:1,postura:0,ultimo:'',espadas:[],fogos:[],viu:false,titulo:9,feitos:new Set(),alvoX:0,acesas:0,hpL:1};
const CHEFOES={};      // chefes novos se registram aqui: nome, sub, passo, posa, fere, desenha, aparou, sangue
const jaViu=()=>chefe.viu===hist.cap;      // viu guarda o capítulo: conhecer um chefe não pula a cena do próximo
const naArena=()=>['queda','luta','morre'].includes(hist.chefe);
function zeraChefe(){Object.assign(ARENA,ARENAS[hist.cap]||ARENAS[1]);hist.chefe='nada';hist.cratera=0;Object.assign(chefe,{e:null,fase:1,postura:0,titulo:9,acesas:0,hpL:1});chefe.espadas.length=chefe.fogos.length=0;chefe.feitos.clear();}
function nasceChefe(){const i=inimigos.findIndex(e=>e.tipo==='luzeiro');if(i>=0)inimigos.splice(i,1);const e=chefe.e=nasce('luzeiro',ARENA.cai);e.T={...TIPOS.luzeiro};e.g='varrida';e.p={...POSE.ajoelha};inimigos.push(e);
  Object.assign(chefe,{fase:1,postura:0,ultimo:'',hpL:1});chefe.fogos.length=0;chefe.espadas=Array.from({length:5},(_,i)=>({i,est:'orbita',t:0,x:e.x+(i-2)*16,y:chao(e.x)-110,a:Math.PI/2,esp:0}));return e;}
function comecaLuta(de=1.1){hist.chefe='luta';hist.cena='livre';hist.trava=false;hist.cratera=1;chefe.viu=hist.cap;chefe.acesas=5;chefe.titulo=0;if(!chefe.e||!inimigos.includes(chefe.e))nasceChefe();Object.assign(chefe.e,{est:'livre',t:0,esp:de,f:-1});}
function voltaAoChefe(){if(hist.cap===3){voltaAoSerafim();return;}if(hist.cap===2){voltaACabriola();return;}if(hist.cap===4){voltaAoFardo();return;}if(hist.cap===5){voltaAoCapataz();return;}nasceChefe();comecaLuta(1.5);}

// ---------- a queda ----------
function passoQueda(dt){const t=hist.t,Q=QUEDA,x=ARENA.cai,y=chao(x),uma=(id,q,f)=>{if(t>=q&&!chefe.feitos.has(id)){chefe.feitos.add(id);f();}};
  uma('a',Q.estrela,()=>{tom('sine',1320,1310,2.6,.05);tom('sine',1987,1975,2.2,.02,.3);});
  for(let i=0;i<3;i++)uma('v'+i,Q.estrela+.7+i*.85,()=>{sfx.coracao();vibra([0,.3,.1,.09],[.21,.18,.05,.08]);});
  LASCAS.forEach(([s,d,u],i)=>uma('l'+i,s+d,()=>{sfx.trovao(.3+i*.06,u*2-1);sfx.abalo(.22);vibra([0,.4,.2,.16]);fx.treme=Math.max(fx.treme,2.5);}));
  uma('b',Q.mexe,()=>{sfx.metal(35,3.6,.5);fala('AQUELA ESTRELA... ESTÁ VINDO PRA CÁ.');});
  uma('b2',Q.cai,()=>{sfx.metal(36,3,.7);sfx.metal(42,2.6,.4,.9);vibra([0,.7,.5,.3]);});uma('b3',Q.bate-PESO.surdo,()=>{fx.lento=PESO.lento;});
  if(t>Q.mexe&&t<Q.bate){const k=(t-Q.mexe)/(Q.bate-Q.mexe);fx.treme=Math.max(fx.treme,k*k*5);sopraCapim(lerp(pj.x,x,.5),420,-k*dt*60);if(Math.random()<k*dt*40)solta(pj.x+rand(-200,260),chao(pj.x)-1,rand(-60,-10),rand(-40,-8),rand(.4,.9),['#8a6f74','#5c4655'],{s:2});}
  // impacto: primeiro a luz, um instante de silêncio, e só então o estrondo
  if(t>Q.bate-.45&&t<Q.bate)aura(.5,1);
  uma('c',Q.bate,()=>{balao=null;hist.cratera=1;pj.est='defesa';pj.t=0;pj.vx=-70;aura(2.6,1.35);sopraImpacto();fx.treme=9;fx.lento=0;fx.para=.34;});
  uma('d',Q.som,()=>{sfx.impactoCeu();fx.lento=.9;vibra([0,1,1,.95],[.97,.75,.4,.3],[1.4,.5,.2,.28],[1.9,.35,.1,.26],[2.5,.22,0,.24],[3.1,.12,0,.2]);fx.treme=26;for(const r of[90,170,280])fx.ondas.push({x,y,r,l:.5+r/400,L:.5+r/400,c:'#ffd68c',ach:.2});sopraCapim(x,620,-7);
    for(let i=0;i<150;i++){const a=-rand(.15,Math.PI-.15),v=rand(80,520);solta(x+rand(-20,20),y-3,Math.cos(a)*v,Math.sin(a)*v,rand(.5,1.8),Math.random()<.45?BRASA:['#a98a84','#5c3d4b','#2a1a28'],{g:420,s:rand()<.5?3:2,risco:Math.random()<.3?1:0,a:.985});}});
  if(t>Q.som&&t<Q.levanta+.6&&Math.random()<dt*60){const s=x+rand(-46,46);solta(s,chao(s)-rand(8),rand(-16,16),rand(-46,-12),rand(1,2.1),['#4a3440','#33232f','#1a1220'],{g:-6,a:.97,s:4,onda:14});}
  uma('e',Q.sorri,()=>{nasceChefe();chefe.acesas=0;sfx.metal(30,4,.45);sfx.riso();vibra([0,.15,.5,.5]);});
  for(let i=0;i<5;i++)uma('f'+i,Q.espadas+i*.46,()=>{chefe.acesas=i+1;const s=chefe.espadas[i];sfx.acende(i);sfx.abalo(.2+i*.04);vibra([0,.3+i*.08,.5,.12]);fx.treme=Math.max(fx.treme,2);for(let k=0;k<12;k++)solta(s.x,s.y+rand(-18,22),rand(-50,50),rand(-60,30),rand(.2,.6),BRASA,{risco:1});});
  uma('g',Q.levanta,()=>{sfx.abalo(.6);sfx.metal(35,3.2,.6);vibra([0,.8,.4,.35],[.5,.35,.1,.2]);fx.treme=7;poeira(x,y,30);});
  uma('h',Q.fala,()=>{diz(LUZEIRO,'ENTÃO É VOCÊ O MORTO QUE LEVANTOU.',3);diz(LUZEIRO,'EU FUI O PRIMEIRO QUE CAIU.',2.6);});
  if(chefe.e)passoPose(chefe.e,dt);passoEspadas(dt);
  if(chefe.feitos.has('h')&&!legendas.length)comecaLuta();}
aoApertar.push(c=>{if(hist.cena!=='queda'||c==='KeyF'||c==='KeyM')return;if(jaViu()&&hist.t>.6){for(const k of[...'abcdefgh','b2','b3','v0','v1','v2',...LASCAS.map((_,i)=>'l'+i)])chefe.feitos.add(k);vib.fila.length=0;fx.lento=0;for(let i=0;i<5;i++)chefe.feitos.add('f'+i);legendas.length=0;balao=null;fx.p.length=0;comecaLuta();}
  else if(hist.t>QUEDA.fala&&legendas.length&&legendas[0].t>.4)legendas.shift();});

// ---------- dano, postura e morte ----------
function fereChefe(e,{dano,dir,ang,forca,mudo,para}){if(e.tipo==='serafim')return fereSerafim(e,{dano,dir,ang,forca,mudo,para});const C=CHEFOES[e.tipo],SG=C?.sangue||BRASA;const r=C?.fere(e,{dano,dir,forca});if(r!=null)return r;if(hist.chefe!=='luta'||e.est==='vira'||e.z>70)return false;const tonto=e.est==='tonto',d=dano*(ultAtiva()?2:1)*(tonto?1.5:1);e.hp-=d;e.branco=.06;impacto(e.x,meioY(e),dir>0?ang:Math.PI-ang,forca,TOM.pajau);
  if(!mudo)toca('impacto',.75);sfx.peso();sfx.abalo(.1+Math.min(3,forca)*.07);bate(para+(forca>=2?.03:0),1.5+forca,dir);somaEstilo(8+forca*5);for(let i=0;i<4+d*2;i++)solta(e.x,meioY(e),dir*rand(20,180),rand(-130,30),rand(.3,.8),SG,{g:260,risco:1});
  if(e.hp<=0){morreChefe(e,dir);return true;}
  if(viraNaHora(e))return true;
  if(!tonto){chefe.postura+=d*1.5+forca*.7;if(forca>=3){chefe.postura+=18;if(e.z<=0){e.est='rec';e.t=0;e.vx=dir*60;}}if(chefe.postura>=100&&e.z<=0)quebraPostura(e);}
  return true;}
// a mudança de fase nunca corta o R no meio: se ele estiver em curso, o chefe só vira quando o golpe acaba
function viraNaHora(e){if(chefe.fase!==1||e.hp>e.T.hp*.5||ultAtiva()&&ult.fase!=='nada')return false;(VIRADAS[e.tipo]||viraChefe)(e);return true;}
const VIRADAS={};
function quebraPostura(e){chefe.postura=0;e.est='tonto';e.t=0;e.vx=0;sfx.perfeita();sfx.parar();sfx.abalo(.7);sfx.metal(42,2.4,.5);vibra([0,.9,.8,.4],[.5,.4,.2,.25]);fx.lento=.9;grito('POSTURA QUEBRADA','#ffd68c');fx.ondas.push({x:e.x,y:meioY(e),r:60,l:.4,L:.4,c:'#ffd68c',ach:1});}
function aparouChefe(e){if(CHEFOES[e.tipo]?.aparou?.(e))return;e.est='rec';e.t=0;e.vx=pj.f*90;chefe.postura+=30;if(chefe.postura>=100)quebraPostura(e);}
function viraChefe(e){chefe.fase=2;chefe.postura=0;Object.assign(e,{est:'vira',t:0,vx:0});sfx.riso();sfx.trovao(.9,0,.2);raioNoCeu(true,true);sfx.abalo(.9);sfx.metal(34,3.6,.8);vibra([0,1,.7,.6],[.75,.6,.5,.3],[1.15,.4,.3,.3]);fx.treme=12;fx.lento=1.2;grito('A ESTRELA ACENDEU','#ffb45e');fx.ondas.push({x:e.x,y:meioY(e),r:130,l:.6,L:.6,c:'#ff8a3d',ach:1});
  if(Math.abs(pj.x-e.x)<110&&!ultAtiva()){pj.vx=Math.sign(pj.x-e.x||1)*260;}for(let i=0;i<60;i++){const a=rand(TAU),v=rand(60,320);solta(e.x,meioY(e),Math.cos(a)*v,Math.sin(a)*v,rand(.3,1),BRASA,{a:.95,risco:1});}}
function morreChefe(e,dir){hist.chefe='morre';Object.assign(e,{hp:0,est:'cai',t:0,vx:0,z:0,vz:0});chefe.fogos.length=0;hist.cena='apaga';hist.t=0;hist.trava=true;chefe.feitos.clear();for(const s of chefe.espadas){s.est='apaga';s.t=0;}
  toca('divide',.9);sfx.instante();sfx.abalo(.95,.1);sfx.metal(35,5,.6,.4);vibra([0,1,1,.6],[.8,.5,.3,.35],[1.4,.3,.15,.3],[2,.15,0,.3]);paraRonco();fx.lento=2.2;fx.para=.22;fx.treme=12;Object.assign(clarao,{t:.42,x:e.x,y:meioY(e),a:dir>0?-.3:.3});somaEstilo(80);}
const passoApaga=dt=>passoJuizo(dt);      // a execução fica em juizo.js

// ---------- luta ----------
const meta=(e,g)=>{e.g=g;e.est='aviso';e.t=0;e.bateu=false;e.travou=false;Object.assign(e.T,{aviso:GL[g].aviso,ativo:GL[g].ativo,rec:GL[g].rec});chefe.ultimo=g;GL[g].corpo?sfx.aviso():sfx.acende(1);};
function escolheGolpe(e,ad){const f2=chefe.fase===2,l=ad<104?[['varrida',5],['espadas',1.2],['cometa',f2?2:0],['estocada',.8]]:[['estocada',3.4],['espadas',3],['cometa',f2?2.6:0]],q=l.map(([n,p])=>[n,n===chefe.ultimo&&n!=='varrida'?p*.15:p]);let s=rand(q.reduce((a,[,p])=>a+p,0));for(const[n,p]of q)if((s-=p)<=0)return n;return q[0][0];}
function passoChefe(e,dt){if(e.tipo==='serafim'){passoSerafim(e,dt);return;}if(CHEFOES[e.tipo]){CHEFOES[e.tipo].passo(e,dt);return;}e.vazio=0;if(e.est==='morto')return;if(hist.chefe!=='luta')return;const dx=pj.x-e.x,ad=Math.abs(dx),f2=chefe.fase===2;chefe.titulo+=dt;chefe.postura=Math.max(0,chefe.postura-dt*3.5);
  if(e.est==='livre'){e.f=dx<0?-1:1;e.esp-=dt;const alvo=ad-e.T.perto*.85,anda=Math.abs(alvo)>14;e.vx=lerp(e.vx,anda?Math.sign(alvo)*e.f*e.T.vel*(f2?1.35:1)*(alvo<0?.6:1):0,dt*6);e.anda=anda;const pe=Math.floor((e.passo||0)/Math.PI);if(anda&&pe!==e.pe){sfx.abalo(.17);vibra([0,.2,0,.06]);fx.treme=Math.max(fx.treme,1.1);poeira(e.x,chao(e.x),3);}e.pe=pe;if(e.esp<=0&&pj.hp>0)meta(e,escolheGolpe(e,ad));}
  else if(e.est==='aviso'){e.vx*=Math.pow(.01,dt);const A=e.T.aviso;if(e.t<A*.6)e.f=dx<0?-1:1;
    if(e.g==='cometa'&&e.t>.34){if(!e.travou){e.travou=true;sfx.pulo();toca('corre',.5,.7);poeira(e.x,chao(e.x),16);fx.treme=3;}e.z=420*Math.pow((e.t-.34)/(A-.34),1.4);if(Math.random()<dt*60)solta(e.x,chao(e.x)-e.z+10,rand(-12,12),rand(20,80),.5,BRASA,{s:2});}
    if(e.t>=A){e.est='ataca';e.t=0;e.bateu=false;
      if(e.g==='varrida'){e.vx=e.f*230;toca('corre',.5,.7);arco({ref:e,dx:8,dy:-30,rx:84,ry:34,rot:e.dupla?-.2:.15,a0:e.dupla?1.9:-2.6,a1:e.dupla?-1.5:1.1,e:.42,L:.3,f:e.f,cor:BRASA});}
      else if(e.g==='estocada'){e.vx=e.f*640;toca('corre',.6,.6);sfx.some();}
      else if(e.g==='espadas'){const n=f2?5:3;chefe.espadas.filter(s=>s.est==='orbita').slice(0,n).forEach((s,i)=>{s.est='mira';s.t=-i*(f2?.2:.27);});}
      else{chefe.alvoX=pj.x;}}}
  else if(e.est==='ataca'){const frente=dx*e.f;
    if(e.g==='varrida'){e.vx*=Math.pow(.006,dt);if(!e.bateu&&frente>-16&&frente<84&&Math.abs(pj.z-e.z)<42&&e.t<.2){const r=fereHeroi(e.f,e);if(hist.chefe!=='luta'||e.est!=='ataca')return;e.bateu=r;}}
    else if(e.g==='estocada'){e.vx=e.f*640*(1-smooth((e.t-.28)/.14));if(Math.random()<dt*90)solta(e.x-e.f*14,chao(e.x)-rand(50),-e.f*rand(20,90),rand(-30,10),rand(.2,.5),BRASA,{risco:1});
      if(!e.bateu&&frente>-20&&frente<50&&Math.abs(pj.z-e.z)<40){const r=fereHeroi(e.f,e);if(hist.chefe!=='luta'||e.est!=='ataca')return;e.bateu=r;}}
    else if(e.g==='cometa'){const t=e.t;if(t<.6){chefe.alvoX=lerp(chefe.alvoX,clamp(pj.x,ARENA.a+20,ARENA.b-20),1-Math.pow(.004,dt));e.z=420;}e.x=chefe.alvoX;e.vx=0;if(t>=.94)e.z=Math.max(0,420*(1-(t-.94)/.16));
      if(t>=.94&&t-dt<.94){sfx.cometaCurto();sfx.metal(40,.8,.4);}
      if(e.z<=0&&!e.bateu){e.bateu=true;sfx.trovao(.95);sfx.abalo(.85);vibra([0,1,.9,.45],[.5,.5,.2,.25],[.85,.25,0,.2]);fx.treme=15;fx.para=.12;fx.lento=.35;const y=chao(e.x);fx.ondas.push({x:e.x,y,r:80,l:.45,L:.45,c:'#ffd68c',ach:.22});sopraCapim(e.x,260,6);
        for(let i=0;i<60;i++){const a=-rand(.1,3.04),v=rand(60,360);solta(e.x,y-2,Math.cos(a)*v,Math.sin(a)*v,rand(.3,1),i%2?BRASA:['#a98a84','#5c3d4b'],{g:480,s:2});}
        for(const d of[-1,1])chefe.fogos.push({x:e.x+d*26,d,r:0});if(Math.abs(pj.x-e.x)<38&&pj.z<46)fereHeroi(pj.x<e.x?-1:1);}}
    if(e.est==='ataca'&&e.t>=e.T.ativo&&e.z<=0){if(e.g==='varrida'&&f2&&!e.dupla){e.dupla=true;meta(e,'varrida');e.dupla=true;e.T.aviso=.36;}else{e.dupla=false;e.est='rec';e.t=0;}}}
  else if(e.est==='rec'){e.vx*=Math.pow(.002,dt);if(e.t>=e.T.rec){e.est='livre';e.t=0;e.esp=f2?rand(.12,.4):rand(.25,.65);}}
  else if(e.est==='tonto'){e.vx=0;if(e.t>2.3){e.est='livre';e.t=0;e.esp=.5;}}
  else if(e.est==='vira'){e.vx=0;if(e.t>1.5)meta(e,'cometa');}
  if(!['aviso','ataca'].includes(e.est)||e.g!=='cometa')e.z=Math.max(0,e.z-dt*900);
  e.x=clamp(e.x+e.vx*dt,ARENA.a+14,ARENA.b-14);
  if(Math.random()<dt*(f2?26:12))solta(e.x+rand(-12,12),chao(e.x)-e.z-rand(10,76),rand(-10,10)-e.f*10,rand(-50,-14),rand(.5,1.1),BRASA,{g:-16,onda:12,s:rand()<.3?2:1});
  passoPose(e,dt);passoEspadas(dt);passoFogos(dt);if(hist.cena==='livre'&&chefe.titulo>14)feito('chefe');}
function passoFogos(dt){for(let i=chefe.fogos.length-1;i>=0;i--){const q=chefe.fogos[i];q.x+=q.d*215*dt;q.r+=215*dt;if(Math.random()<dt*50)solta(q.x,chao(q.x)-rand(10),rand(-14,14),rand(-80,-20),rand(.2,.5),BRASA,{s:2});
  if(Math.abs(pj.x-q.x)<10&&pj.z<15)fereHeroi(q.d);if(q.r>230||q.x<ARENA.a||q.x>ARENA.b)chefe.fogos.splice(i,1);}}
// espadas: orbita (sobre ele) → mira (linha fina) → voa → fincada → volta. Defesa perfeita devolve; um corte na hora derruba.
function passoEspadas(dt){const e=chefe.e;if(!e)return;for(const s of chefe.espadas){s.t+=dt;const ox=e.x+(s.i-2)*17-e.f*6,oy=chao(e.x)-Math.min(e.z,30)-118-(2-Math.abs(s.i-2))*8+Math.sin(amb.t*2.2+s.i)*3,k=1-Math.pow(.002,dt);
  if(s.est==='orbita'||s.est==='volta'){s.x=lerp(s.x,ox,k);s.y=lerp(s.y,oy,k);s.a=lerp(s.a,Math.PI/2+(s.i-2)*-.09,k);if(s.est==='volta'&&s.t>.5)s.est='orbita';}
  else if(s.est==='mira'){if(s.t<0)continue;if(s.t<.36){const a=Math.atan2(peY()-24-s.y,pj.x-s.x);s.a=lerp(s.a,a,1-Math.pow(.0005,dt));}if(s.t>.5){s.est='voa';s.t=0;s.vx=Math.cos(s.a)*470;s.vy=Math.sin(s.a)*470;toca('corre',.35,1.3);}}
  else if(s.est==='voa'){s.x+=s.vx*dt;s.y+=s.vy*dt;if(Math.random()<dt*50)solta(s.x,s.y,rand(-20,20),rand(-20,20),.35,BRASA,{});const d=s.vx<0?-1:1;
    if(Math.abs(s.x-pj.x)<13&&Math.abs(s.y-(peY()-26))<30&&pj.hp>0&&pj.est!=='esquiva'&&!s.foi){
      if(pj.est==='defesa'&&pj.t<DUELO.perfeita){s.est='rebate';s.t=0;sfx.perfeita();bate(.07,3,-d);somaEstilo(24);grito('DEVOLVIDA','#9fe8ff');ult.cd=Math.max(0,ult.cd-.6);feito('chefe');}
      else if(pj.est==='golpe'&&pj.arcoFeito&&pj.t<pj.golpe.prep+pj.golpe.ativo+.09&&d*pj.f<=0){s.est='cai';s.t=0;s.vx=pj.f*90;s.vy=-210;sfx.bloqueia();bate(.05,2,pj.f);somaEstilo(14);tentaRevide(e);}
      else if(pj.est==='defesa'&&d*pj.f<0){pj.guarda-=1;pj.gEspera=1.1;sfx.bloqueia();s.est='cai';s.t=0;s.vx=-d*70;s.vy=-170;if(pj.guarda<=0){pj.guarda=0;pj.est='dor';pj.t=-.45;grito('GUARDA QUEBRADA','#ff6f8f');}}
      else if(fereHeroi(d))s.foi=true;}
    if(s.est==='voa'&&s.y>chao(s.x)-13){s.est='fincada';s.t=0;s.foi=false;sfx.peso();poeira(s.x,chao(s.x),7);}if(s.est==='voa'&&s.t>2){s.est='volta';s.t=0;s.foi=false;}}
  else if(s.est==='rebate'){const a=Math.atan2(meioY(e)-s.y,e.x-s.x);s.a=a;s.x+=Math.cos(a)*620*dt;s.y+=Math.sin(a)*620*dt;solta(s.x,s.y,0,0,.25,TOM.pajau,{});if(Math.hypot(e.x-s.x,meioY(e)-s.y)<16||s.t>1.5){if(s.t<1.5){fere(e,{dano:3,dir:Math.cos(a)<0?-1:1,ang:0,forca:2,para:.07});chefe.postura+=12;}if(s.est==='rebate'){s.est='volta';s.t=0;}}}
  else if(s.est==='cai'||s.est==='apaga'){s.vx=(s.vx||0);s.vy=(s.vy||0)+620*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a+=dt*(s.est==='cai'?11:2);const c=chao(s.x)-9;if(s.y>c){s.y=c;s.vx=s.vy=0;if(s.est==='cai'){s.est='fincada';s.a=Math.PI/2+.4;}}}
  else if(s.est==='fincada'&&s.t>.9){s.est='volta';s.t=0;}}}

// ---------- corpo: esqueleto com poses que se misturam ----------
// qx,qy quadril · inc inclinação do tronco · m1 mão da espada · a ângulo da espada · m2 outra mão · p1,p2 pés. Tudo olhando para a direita.
const POSE={
  cruz:{qx:0,qy:-38,inc:1,m1x:32,m1y:-78,a:1.5,m2x:-32,m2y:-78,p1x:10,p1y:2,p2x:-10,p2y:2},
  livre:{qx:0,qy:-36,inc:4,m1x:17,m1y:-28,a:1.25,m2x:-13,m2y:-30,p1x:9,p1y:0,p2x:-10,p2y:0},
  ajoelha:{qx:-2,qy:-20,inc:9,m1x:17,m1y:-19,a:1.5,m2x:9,m2y:-4,p1x:11,p1y:0,p2x:-17,p2y:0},
  varreA:{qx:-5,qy:-34,inc:-5,m1x:-23,m1y:-60,a:-2.4,m2x:17,m2y:-44,p1x:15,p1y:0,p2x:-14,p2y:0},
  varreB:{qx:8,qy:-31,inc:12,m1x:38,m1y:-38,a:.35,m2x:-20,m2y:-40,p1x:22,p1y:0,p2x:-18,p2y:0},
  voltaA:{qx:4,qy:-31,inc:10,m1x:24,m1y:-20,a:1.9,m2x:-18,m2y:-42,p1x:18,p1y:0,p2x:-14,p2y:0},
  voltaB:{qx:8,qy:-35,inc:6,m1x:32,m1y:-70,a:-.9,m2x:-20,m2y:-34,p1x:20,p1y:0,p2x:-16,p2y:0},
  furaA:{qx:-9,qy:-25,inc:13,m1x:-17,m1y:-38,a:-.06,m2x:26,m2y:-42,p1x:13,p1y:0,p2x:-23,p2y:0},
  furaB:{qx:8,qy:-27,inc:17,m1x:42,m1y:-40,a:.02,m2x:-20,m2y:-46,p1x:25,p1y:0,p2x:-30,p2y:-3},
  chama:{qx:0,qy:-38,inc:-3,m1x:22,m1y:-86,a:-1.3,m2x:-22,m2y:-84,p1x:8,p1y:0,p2x:-9,p2y:0},
  encolhe:{qx:0,qy:-19,inc:11,m1x:-14,m1y:-22,a:2.6,m2x:20,m2y:-12,p1x:12,p1y:0,p2x:-13,p2y:0},
  cai:{qx:0,qy:-38,inc:12,m1x:15,m1y:-12,a:1.5,m2x:-24,m2y:-72,p1x:5,p1y:-6,p2x:-12,p2y:-14}};
function misturaPose(e,P,v,dt){const k=1-Math.pow(v,dt),p=e.p;for(const n in P){let d=P[n]-p[n];if(n==='a')d=Math.atan2(Math.sin(d),Math.cos(d));p[n]+=d*k;}e.passo=(e.passo||0)+e.vx*e.f*dt*.085;}
function passoPose(e,dt){if(e.tipo==='serafim'){posaSerafim(e,dt);return;}if(CHEFOES[e.tipo]){CHEFOES[e.tipo].posa(e,dt);return;}let P=POSE.livre,v=.0006;const A=e.est==='aviso',K=e.est==='ataca';
  if(hist.cena==='queda')P=hist.t<QUEDA.levanta?POSE.ajoelha:POSE.livre;else if(e.est==='preso'||cerco.on)P=POSE.cruz;else if(e.est==='cai'||e.est==='tonto')P=POSE.ajoelha;else if(e.est==='vira')P=POSE.chama;
  else if(A||K){P=e.g==='varrida'?(e.dupla?(A?POSE.voltaA:POSE.voltaB):A?POSE.varreA:POSE.varreB):e.g==='estocada'?(A?POSE.furaA:POSE.furaB):e.g==='espadas'?POSE.chama:e.z>0||K?POSE.cai:POSE.encolhe;if(K)v=1e-12;}
  else if(e.est==='rec')P=e.g==='varrida'?(e.dupla?POSE.voltaB:POSE.varreB):e.g==='estocada'?POSE.furaB:e.g==='cometa'?POSE.ajoelha:POSE.livre;
  misturaPose(e,P,v,dt);}
const junta=(x0,y0,x1,y1,l,s)=>{const d=Math.min(2*l-.1,Math.hypot(x1-x0,y1-y0)),a=Math.atan2(y1-y0,x1-x0)+Math.acos(d/(2*l))*s;return[x0+Math.cos(a)*l,y0+Math.sin(a)*l];};
const TL_=['#0a060b','#1d1015','#4a1f1c','#c9602c'];
function osso(x0,y0,x1,y1,e0,e1,T,lado=-1){const L=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/L,ny=(x1-x0)/L,s=(ny*-1>0?1:-1)*lado;for(let i=0;i<=L;i+=.8){const t=i/L,e=lerp(e0,e1,t)*(1+.22*Math.sin(t*Math.PI)),x=lerp(x0,x1,t),y=lerp(y0,y1,t);for(let o=-e/2;o<=e/2;o+=.8){const q=(o*s)/e+.5;R(g,x+nx*o,y+ny*o,1,1,q>.82?T[3]:q>.55?T[2]:q>.2?T[1]:T[0]);}}}
function espadaBrasa(x,y,a,L=46,calor=1){const c=Math.cos(a),s=Math.sin(a);for(let i=-9;i<=L;i+=.8){const t=i/L,m=i<0?1.1:i<3?4.6-i:2.5*(t>.8?(1-t)/.2:1)+.2;for(let o=-m;o<=m;o+=.8){const q=t*calor+Math.sin(amb.t*9+i*.5)*.05,cor=i<0?'#2a1216':q<.3?'#140a10':q<.48?'#5a1f1a':q<.68?'#c9502a':q<.88?'#ff9a45':'#ffe9b0';R(g,x+c*i-s*o,y+s*i+c*o,1,1,Math.abs(o)<.5&&t>.1&&t<.55?'#ff8a3d':cor);}}}
function desenhaSorriso(x,y,f,k=1){for(let i=-5;i<=5;i++){const h=2.6-Math.abs(i)*.42;R(g,x+i*f*.9+f,y-Math.abs(i)*.55,1,Math.max(1,h*k),'#ffffff');}for(const i of[-3,-1,1,3])R(g,x+i*f*.9+f,y-Math.abs(i)*.55,1,1,'#d9c2b0');}
function desenhaChefe(e,cx){if(e.est==='morto')return;if(e.tipo==='serafim'){desenhaSerafim(e,cx);return;}if(CHEFOES[e.tipo]){CHEFOES[e.tipo].desenha(e,cx);return;}const p=e.p,f=e.f,X=e.x-cx,Y=chao(e.x)-e.z,t=amb.t,cena=hist.cena==='queda';
  const treme=e.branco>0?(Math.random()<.5?-1:1):e.est==='tonto'||e.pavor?Math.sin(t*34)*(e.pavor?1.5:.6):0,qx=X+p.qx*f+treme,qy=Y+p.qy+(e.est==='livre'?Math.sin(t*2.4)*1:0),ox=qx+p.inc*f,oy=qy-25,hx=ox+p.inc*.5*f,hy=oy-11;
  const vis=cena?smooth((hist.t-QUEDA.levanta+.5)/.9):1;if(e.z>0||!cena)R(g,X-15,chao(e.x)+1,30*clamp(1-e.z/300,.2,1),2,'#0b0711');
  if(vis<.05){luz(hx,hy+3,14,'#ffd9b0',.3*smooth((hist.t-QUEDA.sorri)/.4));if(hist.t>QUEDA.sorri)desenhaSorriso(hx,hy+3,f,smooth((hist.t-QUEDA.sorri)/.5));return;}
  const T=e.branco>0?['#ffd68c','#ffe9c0','#ffffff','#ffffff']:chefe.fase===2?['#12070a','#2b1114','#7a2a1a','#ff9a45']:TL_,ap=e.est==='cai'?.55:1;
  luz(qx,qy-12,52,'#c9502a',(.3+.06*Math.sin(t*7))*ap*vis*(chefe.fase===2?1.5:1));g.globalAlpha=vis;
  // capa em tiras, barra em brasa
  for(let i=0;i<15;i++){const u=i/14,l=20+((i*7)%5)*5+(i%3)*3,x0=ox-f*(1+u*9),y0=oy+u*5;for(let j=0;j<l;j++){const v=j/l,x=x0-f*(v*v*13+v*Math.max(-6,Math.min(26,e.vx*f*.06)))+Math.sin(t*4-j*.17+i*.6)*v*3.4,y=y0+j*(1-Math.min(.5,Math.abs(e.vx)*.0012));R(g,x,y,2,1,v>.93?'#ffb45e':v>.8?'#a8431f':(i+j)%7===0?T[2]:i%4===0?T[1]:T[0]);}}
  // chama da cabeça: rastro do cometa que ele foi
  for(let i=0;i<26;i++){const u=i/25,x=hx-f*(3+u*(17+Math.abs(e.vx)*.03)),y=hy-4-u*9-e.z*.02+Math.sin(t*9-i*.55)*u*4,l=(1-u)*6*ap;if(l<.6)continue;R(g,x-l/2,y-l/2,l,l,u<.25?'#ffd68c':u<.6?'#ff8a3d':'#8a2f1c');}
  const s=Math.sin(e.passo||0),an=e.est==='livre'&&Math.abs(e.vx)>14,pes=[[p.p1x+(an?s*9:0),p.p1y-(an?Math.max(0,Math.cos(e.passo))*6:0)],[p.p2x-(an?s*9:0),p.p2y-(an?Math.max(0,-Math.cos(e.passo))*6:0)]];
  const perna=([a,b],o)=>{const px=X+a*f+treme,py=Y+b,[jx,jy]=junta(qx+o*f,qy,px,py-2,19.5,-f);osso(qx+o*f,qy,jx,jy,6.4,4.4,T);osso(jx,jy,px,py,4.6,1.4,T);for(let i=0;i<6;i++)R(g,jx+f*i*.8,jy-i,1.6,1,T[i>3?3:1]);for(let i=0;i<5;i++)R(g,px-f*1+f*i,py-1,2,1,T[i>2?3:0]);};
  const braco=(mx,my,o,arma)=>{const bx=X+mx*f+treme,by=Y+my,[jx,jy]=junta(ox+o*f,oy+2,bx,by,17.5,f),d=Math.hypot(bx-ox-o*f,by-oy-2),k=Math.min(1,34.8/d),fx0=ox+o*f+(bx-ox-o*f)*k,fy0=oy+2+(by-oy-2)*k;if(arma){const a=f>0?p.a:Math.PI-p.a;espadaBrasa(fx0,fy0,a,48,(chefe.fase===2?1.25:1)*(e.est==='cai'?.35:1));}
    osso(ox+o*f,oy+2,jx,jy,5.4,3.6,T);osso(jx,jy,fx0,fy0,3.8,2,T);for(let i=0;i<6;i++)R(g,jx-f*i*.8,jy-i*.7,1.6,1,T[i>3?3:1]);for(let i=-1;i<=1;i++)linha(g,fx0,fy0,fx0+f*(4-Math.abs(i)),fy0+i*2+2,T[3]);};
  braco(p.m2x,p.m2y,-5,false);perna(pes[1],-2);perna(pes[0],2);
  for(let j=0;j<=27;j++){const v=j/27,x=lerp(qx,ox,v),y=qy-j*.96,w=lerp(6.5,19,Math.pow(v,1.5));for(let i=-w/2;i<w/2;i++){const u=i/w*f;R(g,x+i,y,1,1,u>.4?T[3]:u>.2?T[2]:j%6===2&&u>-.2?T[2]:u>-.3?T[1]:T[0]);}}
  for(const l of[-1,1])for(const m of[-1,1])linha(g,ox-l*8,oy+1,qx+l*m*1,qy-8,'#7a4a1e');                                                  // cartucheiras cruzadas
  for(let i=0;i<5;i++){const k=i/4;R(g,lerp(ox-8,qx+1,k),lerp(oy+1,qy-8,k),2,2,'#ffb45e');R(g,lerp(ox+8,qx-1,k),lerp(oy+1,qy-8,k),2,2,'#ffb45e');}
  for(let j=0;j<12;j++){const w=10-j*.62;R(g,hx-w/2+f*j*.12,hy-4+j,w,1,T[0]);}desenhaSorriso(hx,hy+3,f);
  // chapéu de couro em meia-lua, com a estrela acesa
  const ch=(x,y)=>{for(let i=-14;i<=14;i++){const h=Math.sqrt(1-(i/14.5)**2)*13;R(g,x+i,y-h,1,h+Math.abs(i)*.13,Math.abs(i)>12?T[3]:T[1]);R(g,x+i,y-h,1,1.6,T[3]);if(i%4===0)R(g,x+i*.82,y-h*.78,1,1,'#ffb45e');}R(g,x-14,y,29,2,T[2]);};ch(Math.round(hx),Math.round(hy-4));
  const ex=Math.round(hx),ey=Math.round(hy-10),br=e.est==='aviso'?e.t/e.T.aviso:e.est==='vira'?1:.25+.1*Math.sin(t*5);for(const[a,b]of[[0,0],[1,0],[-1,0],[0,-1],[0,1],[0,-2],[2,0],[-2,0],[-1,2],[1,2]])R(g,ex+a,ey+b,1,1,'#fff0c8');
  braco(p.m1x,p.m1y,5,e.est!=='preso'&&hist.chefe!=='morre');g.globalAlpha=1;
  const defende=GL[e.g].corpo,cor=defende?'#ff2f5c':'#ffb45e';luz(ex,ey,10+br*16,e.est==='aviso'?cor:'#ffb45e',(.5+br*.5)*ap*vis);
  if(e.est==='aviso'&&br>.45){const r=(br-.45)*34;R(g,ex-r,ey,r*2,1,defende?'#ff9fb5':'#ffe9b0');R(g,ex,ey-r*.6,1,r*1.2,defende?'#ff9fb5':'#ffe9b0');}
  if(e.est==='aviso'&&e.g==='estocada')for(let i=20;i<270;i+=7){const q=(i+t*180%7);if(q/270<br*1.3)R(g,X+f*q,Y-38,3,1,i%2?'#ff6f8f':'#7a2a3a');}
  if(e.est==='tonto')for(let i=0;i<4;i++){const a=t*6+i*1.57;R(g,hx+Math.cos(a)*15,hy-20+Math.sin(a)*4,2,2,'#ffd68c');}}
function desenhaChefeTras(cx){desenhaCabriolaTras(cx);if(!chefe.e)return;for(const s of chefe.espadas){if(s.i>=chefe.acesas||chefe.e.est==='morto')continue;const x=s.x-cx,voa=s.est==='voa'||s.est==='rebate';
    if(s.est==='mira'&&s.t>0){const k=s.t/.5;for(let i=12;i<420;i+=8)if((i/420)<k*1.4&&s.y+Math.sin(s.a)*i<chao(s.x+Math.cos(s.a)*i))R(g,x+Math.cos(s.a)*i,s.y+Math.sin(s.a)*i,2,1,k>.7?'#ffe9b0':'#a8431f');}
    if(voa)for(let i=0;i<24;i++){g.globalAlpha=(1-i/24)*.6;R(g,x-Math.cos(s.a)*i*2.2,s.y-Math.sin(s.a)*i*2.2,2,2,s.est==='rebate'?'#9fc0ff':'#ff8a3d');}g.globalAlpha=s.est==='apaga'?clamp(1.6-s.t*.6,0,1):1;
    espadaBrasa(x-Math.cos(s.a)*13,s.y-Math.sin(s.a)*13,s.a,30,s.est==='apaga'?.3:1.1);g.globalAlpha=1;if(s.est!=='apaga')luz(x,s.y,20,'#ff8a3d',voa?.7:.35);}}
function desenhaChefeFrente(cx,cy){const t=amb.t,e=chefe.e;desenhaCerco(cx,true);desenhaJuizo(cx,true);desenhaLascas(cx,cy);
  for(const q of chefe.fogos){const x=q.x-cx,y=chao(q.x);luz(x,y-6,24,'#ff8a3d',.7);for(let i=-7;i<=7;i++){const h=(1-Math.abs(i)/8)*17*(.75+.25*Math.sin(t*24+i*1.7));R(g,x+i,y-h,1,h,'#c9502a');R(g,x+i,y-h*.65,1,h*.65,'#ff9a45');R(g,x+i,y-h*.3,1,h*.3,'#ffe9b0');}}
  if(e&&hist.chefe==='luta'&&e.g==='cometa'&&e.est==='ataca'&&e.z>0){const k=clamp(e.t/.94,0,1),x=chefe.alvoX-cx,y=chao(chefe.alvoX),r=lerp(46,30,k);luz(x,y,r*1.4,'#ff8a3d',.3+k*.5);for(let i=0;i<40;i++){const a=i/40*TAU+t*2;if(i%4<2)R(g,x+Math.cos(a)*r,y+Math.sin(a)*r*.16,2,1,k>.65?'#ffe9b0':'#ff8a3d');}if(k>.65)for(let j=0;j<250;j+=9)R(g,x,y-j,1,4,'#a8431f');if(e.t>.94)for(let i=0;i<60;i++)R(g,x-i*.1+rand(-3,3),y-e.z-40-i*4,Math.max(1,8-i*.12),5,i<14?'#ffe9b0':i<34?'#ff9a45':'#8a2f1c');}
  desenhaSerafimFrente(cx,cy);desenhaCabriolaFrente(cx);desenhaFardoFrente(cx);if(hist.cap===1&&naArena()&&hist.cena!=='queda')for(const X of[ARENA.a-8,ARENA.b+8]){const x=X-cx;if(x<-40||x>W+40)continue;luz(x,chao(X)-14,44,'#c9502a',.5);for(let i=-9;i<=9;i++){const h=(1-Math.abs(i)/10)*(34+10*Math.sin(t*5+X))*(.7+.3*Math.sin(t*13+i*2.1));R(g,x+i,chao(X)-h,1,h,'#7a2a1e');R(g,x+i,chao(X)-h*.6,1,h*.6,'#c9602c');R(g,x+i,chao(X)-h*.28,1,h*.28,'#ffb45e');}}
  if(hist.cena!=='queda')return;const q=hist.t,Q=QUEDA;
  if(q>=Q.cai&&q<Q.bate){const k=Math.pow((q-Q.cai)/(Q.bate-Q.cai),1.9),[x0,y0]=estrelaNoMundo(cx,cy),x1=ARENA.cai-cx,y1=chao(ARENA.cai),x=lerp(x0,x1,k),y=lerp(y0,y1,k),a=Math.atan2(y1-y0,x1-x0),r=lerp(3,15,k),c=Math.cos(a),s=Math.sin(a);
    for(let i=0;i<620;i++){const u=Math.pow(i/620,1.4),d=u*Math.hypot(x-x0,y-y0),w=r*(1-u)*1.25+1,j=rand(-w,w);R(g,x-c*d-s*j,y-s*d+c*j,u<.3?5:3,u<.3?4:3,u<.12?'#ffffff':u<.35?'#ffe9b0':u<.65?'#ff9a45':'#8a2f1c');}
    luz(x,y,40+k*90,'#ff9a45',.9);for(let j=-r;j<=r;j++){const l=Math.sqrt(r*r-j*j);R(g,x-l,y+j,l*2,1,Math.abs(j)<r*.6?'#ffffff':'#ffe9b0');}}
  if(q>=Q.bate){const b=Math.exp(-(q-Q.bate)*3.2);if(b>.02){g.globalAlpha=b;R(g,0,-cy,W,H,'#fff3dc');g.globalAlpha=1;}luz(ARENA.cai-cx,chao(ARENA.cai)-10,120,'#ff8a3d',.8*Math.exp(-(q-Q.bate)*.5));}}
// onde a estrela nasce: no corte da lua
const estrelaNaTela=cx=>[LUA.x-cx*.018+3,LUA.y-1],estrelaNoMundo=(cx,cy)=>{const[x,y]=estrelaNaTela(cx);return[x*W/LB,y*H/AB-cy];};
function desenhaEstrela(cx){if(hist.cena!=='queda')return;const q=hist.t,Q=QUEDA;if(q>Q.bate+.2)return;const[x,y]=estrelaNaTela(cx),k=smooth((q-Q.estrela)/1.4),m=smooth((q-Q.mexe)/(Q.cai-Q.mexe));if(k<=0)return;
  g.globalCompositeOperation='lighter';g.globalAlpha=(m*.3+smooth((q-Q.cai)/.8)*.35);R(g,0,0,W,H,'#a8531f');g.globalAlpha=1;g.globalCompositeOperation='source-over';if(q>Q.cai+.1)return;
  luz(x,y,18+k*18+m*46,'#ff9a45',.9*k);const r=k*7+m*20+Math.sin(amb.t*17)*1.5;for(let i=-r;i<=r;i++){const w=Math.max(1,(1-Math.abs(i)/r)*(1+m*4));R(g,x+i,y-w/2,1,w,'#fff0c8');R(g,x-w/2,y+i*.8,w,1,'#fff0c8');}for(let j=-2-m*4;j<=2+m*4;j++)R(g,x-(2+m*4-Math.abs(j)),y+j,(2+m*4-Math.abs(j))*2+1,1,'#ffffff');}
function desenhaBarraChefe(){const e=chefe.e;if(!e||!['luta','morre'].includes(hist.chefe))return;const[N,S]=e.tipo==='serafim'?[SERAFIM,'O QUE NÃO OLHA QUEM MATA']:CHEFOES[e.tipo]?[CHEFOES[e.tipo].nome,CHEFOES[e.tipo].sub]:[LUZEIRO,'O PRIMEIRO QUE CAIU'],l=190,x=W/2-l/2+18,y=20;chefe.hpL=lerp(chefe.hpL,Math.max(0,e.hp)/e.T.hp,.06);textoS(g,N,x,y-9,'#ffd68c');R(g,x-1,y-1,l+2,6,'#07050d');R(g,x,y,l,4,'#2a1a1c');R(g,x,y,l*chefe.hpL,4,'#8a5a3a');const v=l*Math.max(0,e.hp)/e.T.hp;R(g,x,y,v,4,chefe.fase===2?'#ff8a3d':'#d9702f');R(g,x,y,v,1,'#ffd68c');R(g,x+l/2,y,1,4,'#07050d');
  R(g,x,y+7,l,1,'#241c30');R(g,x,y+7,l*clamp(e.est==='tonto'?1-e.t/(CHEFOES[e.tipo]?.tonto||2.3):chefe.postura/100,0,1),1,e.est==='tonto'?'#ffffff':'#ffe9b0');
  if(chefe.titulo<3.2&&!ultAtiva()&&hist.chefe==='luta'&&!legendas.length&&!gritos.length){const a=clamp(Math.min(chefe.titulo*3,(3.2-chefe.titulo)*1.5),0,1);g.globalAlpha=a;textoS(g,N,W/2,78,'#fff0c8',5,.5);riscoFino(W/2,112,0,120*outCubic(chefe.titulo),1.4,'#ffffff','#ff8a3d');textoS(g,S,W/2,120,'#ffb45e',1,.5);g.globalAlpha=1;}}
// câmera: na queda mostra os dois; na luta fica entre eles sem perder o Pajau
function focoChefe(){if(hist.cena==='cabra')return lerp(pj.x,chefe.e.x,smooth((hist.t-1.6)/1.4)*.5);if(vultos.length)return pj.x;if(hist.cena==='ergue')return lerp(pj.x,fd.gx,smooth((hist.t-.6)/1.6)*.7);if(hist.cap===4&&naArena()&&!ultAtiva())return lerp(pj.x,fd.gx,.4);if(hist.cena==='corta')return pj.x+110*smooth(hist.t/.8);if(hist.cena==='chega')return lerp(pj.x,cp.x,smooth((hist.t-.4)/1.4)*.6);if(hist.cap===5&&naArena()&&!ultAtiva())return lerp(pj.x,cp.x,.4);if(hist.cena==='lava')return b3.fase<3?pj.x:pj.x-30;if(hist.cena==='desce')return desc.t<DS.tiro?pj.x-20:lerp(pj.x,ARENA.cai-60,smooth((desc.t-DS.tiro-.4)/.8)*.6);if(hist.cena==='queda')return lerp(pj.x,ARENA.cai,hist.t<QUEDA.mexe?.2:.5);if(!naArena()||!chefe.e||ultAtiva())return null;return clamp(lerp(pj.x,chefe.e.x,.42),pj.x-W/2+70,pj.x+W/2-70);}
Object.assign(sfx,{
  cometa:()=>{chiado(2.8,.4,'bandpass',180,2600);tom('sine',70,150,2.8,.3);tom('sawtooth',1400,160,2.8,.03);},cometaCurto:()=>{chiado(.22,.5,'bandpass',3200,400);tom('sine',900,60,.22,.3);},
  impactoCeu:()=>{sfx.trovao(1);sfx.abalo(1);sfx.abalo(.7,.42);sfx.abalo(.4,1.15);sfx.metal(28,5.5,.7,.15);tom('sine',3180,3150,4.2,.018,.5);chiado(.1,.8,'highpass',2400,900);for(let i=0;i<18;i++)chiado(.09,.24,'bandpass',rand(300,1500),180,.7+i*rand(.11,.2));},
  acende:i=>{chiado(.3,.3,'bandpass',500,2600);tom('triangle',520+i*110,500+i*110,.5,.09);tom('sine',1560+i*330,1540+i*330,.7,.03);},
  riso:()=>{for(let i=0;i<6;i++){tom('sawtooth',128-i*7,86-i*5,.15,.12,i*.19);chiado(.1,.07,'bandpass',700,380,i*.19);}},
  apaga:()=>{chiado(2.4,.3,'bandpass',2200,260);[740,988,1480].forEach((f,i)=>tom('sine',f,f*.99,2.2-i*.4,.07,i*.16));tom('sine',60,30,1.6,.4);}});
