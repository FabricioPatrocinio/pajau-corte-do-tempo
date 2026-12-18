// Cabriola, a que chama pelo nome: chefe do capítulo 2. Pedido do usuário: um chupa-cabra misturado com monstro nordestino, sem ser literal.
// Vem de duas histórias: o chupa-cabra (língua que suga) e a Cabra Cabriola (imita a voz de quem a pessoa ama para abrirem a porta).
// garra = defende · bote = sai da sombra · língua = se acerta, ela bebe e se cura; cortar ou defender na hora a deixa aberta
// voz (fase 2) = três vultos chamam; o verdadeiro tem casco e chocalho. Cortar o falso a faz cair em cima dele.
'use strict';
const CABRIOLA='CABRIOLA',CB={lingua:235,corta:58,bebe:5,cresce:9,voz:[9,17],dura:7,salto:150,tonto:2.6};
TIPOS.cabriola={hp:130,vel:72,perto:72,corpo:13,alt:34,aviso:.6,ativo:.2,rec:.8,espera:[.5,1],chefe:true};
Object.assign(GL,{garra:{aviso:.66,ativo:.26,rec:.85,corpo:true},bote:{aviso:.72,ativo:.66,rec:.95},lingua:{aviso:.82,ativo:.6,rec:.85,corpo:true},voz:{aviso:.8,ativo:CB.dura,rec:.5}});
Object.assign(ARENAS,{2:{a:7532,b:8640,gatilho:1e9,cai:8130}});
const PELO=['#130f15','#322833','#6e5e61','#b9c8bd'],OSSO=['#2b2624','#7d7468','#cfc6b2','#fffbea'],FEL=['#f6ffc2','#d8ff6a','#7fa02c','#2c3a14'],SANGUE_C=['#5a0f1c','#8a1a2a','#2a0a12'];
const vultos=[],terra=[],pedacos=[];
Object.assign(POSE,{
  cLivre:{qx:-4,qy:-36,inc:15,m1x:27,m1y:-19,a:0,m2x:7,m2y:-15,p1x:9,p1y:0,p2x:-12,p2y:0},
  cGarraA:{qx:-8,qy:-37,inc:3,m1x:-17,m1y:-76,a:0,m2x:21,m2y:-33,p1x:14,p1y:0,p2x:-15,p2y:0},
  cGarraB:{qx:9,qy:-29,inc:24,m1x:54,m1y:-15,a:0,m2x:-14,m2y:-40,p1x:23,p1y:0,p2x:-18,p2y:0},
  cVoltaA:{qx:4,qy:-34,inc:10,m1x:26,m1y:-14,a:0,m2x:-20,m2y:-72,p1x:18,p1y:0,p2x:-14,p2y:0},
  cVoltaB:{qx:11,qy:-30,inc:25,m1x:-4,m1y:-28,a:0,m2x:54,m2y:-24,p1x:24,p1y:0,p2x:-16,p2y:0},
  cAgacha:{qx:-6,qy:-19,inc:23,m1x:22,m1y:-2,a:0,m2x:-1,m2y:-2,p1x:12,p1y:0,p2x:-17,p2y:0},
  cVoa:{qx:0,qy:-38,inc:26,m1x:40,m1y:-60,a:0,m2x:25,m2y:-72,p1x:-16,p1y:-14,p2x:-27,p2y:-8},
  cLingua:{qx:-8,qy:-31,inc:9,m1x:17,m1y:-11,a:0,m2x:-22,m2y:-17,p1x:15,p1y:0,p2x:-19,p2y:0},
  cErgue:{qx:0,qy:-40,inc:-4,m1x:30,m1y:-66,a:0,m2x:-28,m2y:-62,p1x:9,p1y:0,p2x:-10,p2y:0}});
function nasceCabriola(x=ARENA.cai,z=0){const i=inimigos.findIndex(e=>e.tipo==='cabriola');if(i>=0)inimigos.splice(i,1);const e=chefe.e=nasce('cabriola',x);e.T={...TIPOS.cabriola};e.g='garra';e.p={...POSE.cAgacha};Object.assign(e,{z,boca:0,cab:.2,papo:0,cotoco:0,vozEm:4,dobro:false,suga:0});inimigos.push(e);Object.assign(chefe,{fase:1,postura:0,ultimo:'',hpL:1});chefe.espadas.length=chefe.fogos.length=vultos.length=terra.length=pedacos.length=0;return e;}
function comecaCabriola(de=1.2){vig.est='chefe';hist.chefe='luta';hist.cena='livre';hist.trava=false;hist.silencio=false;chefe.viu=hist.cap;chefe.titulo=0;legendas.length=0;if(!chefe.e||!inimigos.includes(chefe.e))nasceCabriola();Object.assign(chefe.e,{est:'livre',t:0,esp:de,z:0});}
function voltaACabriola(){nasceCabriola(pj.x+230);comecaCabriola(1.6);}

// ---------- entrada: os ataques param, e a voz da estrada volta. Ela está em cima da capela ----------
const EC={voz:2.6,pula:60,bate:60.62,berra:61.3,fim:62.9},IRMA='VOZ DE MULHER',FALSO='VOZ DO PAJAU';
function comecaVoz(){vig.est='chefe';vig.fe=10;Object.assign(hist,{cena:'cabra',t:0,trava:true,chefe:'queda',silencio:true});chefe.feitos.clear();legendas.length=0;balao=null;lamentos.length=0;pj.vx=0;for(const k in fila)fila[k]=0;nasceCabriola(C2.porta+60,172);chefe.e.f=-1;if(jaViu()){for(const k of['s1','s2','v'])chefe.feitos.add(k);hist.t=EC.pula;}}
function passoVoz(dt){const e=chefe.e,uma=(id,q,f)=>{if(hist.t>=q&&!chefe.feitos.has(id)){chefe.feitos.add(id);f();}};pj.vx=0;if(pj.hp>0&&apoiado()&&pj.est!=='livre'&&hist.t>.5)pj.est='livre';if(hist.t<EC.pula)pj.f=(hist.t>EC.voz?C2.porta:pj.x+pj.f)<pj.x?-1:1;
  uma('s1',.9,()=>sfx.chocalho(.35));uma('s2',1.9,()=>sfx.chocalho(.5));
  uma('v',EC.voz,()=>{diz(LONGE,'PAJAU...',2.2);diz(EU,'DE NOVO ESSA VOZ.',2);diz(IRMA,'INÁCIO, ABRE A PORTA. É SUA IRMÃ.',3.2);diz(PADRE,'EU ENTERREI MINHA IRMÃ.',2.8);diz(FALSO,'ENTÃO ABRE PRA MIM, PADRE. É O PAJAU.',3.4);diz(EU,'ESSA VOZ NÃO É MINHA.',2.2);});
  const l=legendas[0],fala1=hist.t<EC.pula&&l&&[LONGE,IRMA,FALSO].includes(l.quem);e.papo=lerp(e.papo,fala1?.8+.2*Math.sin(amb.t*16):0,dt*9);e.boca=lerp(e.boca,fala1?.35+.3*Math.sin(amb.t*13):0,dt*12);
  if(chefe.feitos.has('v')&&l!==chefe.ouviu){chefe.ouviu=l;if(fala1)sfx.vozes(l.quem===FALSO?.6:1);}
  if(hist.t<EC.pula){if(chefe.feitos.has('v')&&!legendas.length)hist.t=EC.pula;else hist.t=Math.min(hist.t,EC.pula-1);}
  const alvo=clamp(pj.x+(pj.x<C2.porta+40?170:-170),ARENA.a+40,ARENA.b-40);
  uma('p',EC.pula,()=>{chefe.alvoX=alvo;e.x0p=e.x;e.f=alvo<e.x?-1:1;sfx.chocalho(1);toca('corre',.6,.6);for(let i=0;i<18;i++)solta(e.x+rand(-16,16),chao(e.x)-e.z,rand(-60,60),rand(-60,10),rand(.5,1.1),['#8b9a9c','#68757c','#4a5560'],{g:300,s:2});});
  if(hist.t>=EC.pula&&hist.t<EC.bate){const k=(hist.t-EC.pula)/(EC.bate-EC.pula);e.x=lerp(e.x0p,chefe.alvoX,k);e.z=172*(1-k)+Math.sin(k*Math.PI)*70;pj.f=e.x<pj.x?-1:1;}
  uma('b',EC.bate,()=>{e.z=0;e.f=pj.x<e.x?-1:1;pousaPesado(e,1);});
  uma('r',EC.berra,()=>{sfx.berro();vibra([0,.7,.6,.5],[.5,.5,.3,.3]);fx.treme=7;fx.ondas.push({x:e.x+e.f*20,y:chao(e.x)-60,r:120,l:.7,L:.7,c:'#d8ff6a'});});
  if(hist.t>EC.berra)e.boca=lerp(e.boca,1.1,dt*14);passoPedacos(dt);
  if(hist.t>=EC.fim)comecaCabriola(.9);}
aoApertar.push(c=>{if(hist.cena!=='cabra'||['KeyF','KeyM'].includes(c))return;if(legendas.length&&legendas[0].t>.5)legendas.shift();});
function pousaPesado(e,f){const x=e.x,y=chao(x);sfx.abalo(.5+f*.4);sfx.trovao(.25*f);sfx.pouso();sfx.chocalho(.8);vibra([0,.9*f,.8*f,.3],[.3,.4*f,.2,.2]);fx.treme=Math.max(fx.treme,6+f*6);fx.para=Math.max(fx.para,.05+f*.05);fx.ondas.push({x,y,r:64,l:.4,L:.4,c:'#a9c4c0',ach:.2});sopraCapim(x,200,5);
  for(let i=0;i<40;i++){const a=-rand(.1,3.04),v=rand(50,300)*f;solta(x,y-2,Math.cos(a)*v,Math.sin(a)*v*.8,rand(.3,.9),['#8b9a9c','#5c6668','#333c42'],{g:460,s:2});}}

// ---------- dano ----------
function fereCabriola(e,o){if(hist.chefe!=='luta')return false;if(e.est==='ataca'&&e.g==='voz'){achou(e,o.dir);return true;}if(e.est==='ataca'&&e.g==='lingua'&&o.forca>=3&&!ultAtiva()){cortaLingua(e,o.dano);return true;}return null;}
function abreCabriola(e){Object.assign(e,{est:'tonto',t:0,vx:0,dobro:false});chefe.postura=0;}
function cortaLingua(e,dano=5){const f=e.f,x=e.x+f*Math.min(CB.lingua,Math.abs(pj.x-e.x)),y=chao(e.x)-52;e.cotoco=CB.cresce;pedacos.push({x:x-f*20,y,vx:-f*rand(20,60),vy:-190,a:0,t:0,f});abreCabriola(e);sfx.corteV();sfx.berro();sfx.abalo(.5);aco(520,.05,1.2);vibra([0,.9,.8,.2],[.3,.4,.2,.2]);bate(.17,7,-f);fx.lento=.8;somaEstilo(45);ganhaFome('atras',3);feito('cabra');grito('LÍNGUA CORTADA','#d8ff6a');
  for(let i=0;i<46;i++)solta(x+rand(-8,8),y+rand(-4,4),rand(-200,200),rand(-220,60),rand(.4,1.1),i%3?SANGUE_C:FEL,{g:420,s:rand()<.4?2:1});fere(e,{dano,dir:f*-1||1,ang:.1,forca:2,para:0,mudo:true});}
VIRADAS.cabriola=e=>{chefe.fase=2;chefe.postura=0;vultos.length=0;Object.assign(e,{est:'vira',t:0,vx:0,dobro:false,vozEm:0});sfx.berro();sfx.trovao(.7,0,.1);raioNoCeu(true,true);sfx.metal(34,3.6,.7);sfx.abalo(.9);vibra([0,1,.7,.6],[.75,.6,.5,.3]);fx.treme=11;fx.lento=1.1;grito('ELA GUARDOU MUITAS VOZES','#d8ff6a');fx.ondas.push({x:e.x,y:meioY(e),r:130,l:.6,L:.6,c:'#d8ff6a',ach:1});
  if(Math.abs(pj.x-e.x)<110&&!ultAtiva())pj.vx=Math.sign(pj.x-e.x||1)*260;for(let i=0;i<56;i++){const a=rand(TAU),v=rand(50,280);solta(e.x,meioY(e),Math.cos(a)*v,Math.sin(a)*v,rand(.4,1.2),i%2?FEL:PELO,{a:.95,s:2});}};

// ---------- vozes: três vultos, um deles tem casco ----------
const CHAMA=[['PAJAU...','ME AJUDA...','ESTOU AQUI...'],['ABRE A PORTA...','PAJAU...','ESTÁ FRIO...']];
function espalhaVozes(e){vultos.length=0;const l=[-145,145,pj.x>(ARENA.a+ARENA.b)/2?-255:255].map(d=>clamp(pj.x+d,ARENA.a+30,ARENA.b-30)),v=Math.floor(rand(3)),txt=sorte(CHAMA);l.forEach((x,i)=>vultos.push({x,ver:i===v,t:-i*.25,some:0,texto:txt[i],fala:i*.9}));e.x=l[v];e.z=0;e.vx=0;e.f=pj.x<e.x?-1:1;e.toca=.5;if(!hist.feitos.has('vozes'))fala('OLHA OS PÉS. UM DELES TEM CASCO.');}
function fumo2(x,n=26){for(let i=0;i<n;i++)solta(x+rand(-9,9),chao(x)-rand(62),rand(-26,26),rand(-46,-6),rand(.5,1.3),['#2a2a36','#15151d','#55606a'],{g:-14,s:3,onda:16});}
function achou(e,dir){feito('vozes');for(const v of vultos)fumo2(v.x,14);vultos.length=0;abreCabriola(e);sfx.corteV();sfx.berro();sfx.abalo(.6);vibra([0,.9,.8,.3],[.4,.4,.2,.2]);bate(.17,7,dir);fx.lento=.8;somaEstilo(50);ganhaFome('atras',3);grito('ACHEI VOCÊ','#9fe8ff');fere(e,{dano:5,dir,ang:.1,forca:2,para:0,mudo:true});}
function errou(e,v){for(const q of vultos)fumo2(q.x);vultos.length=0;sfx.riso();sfx.vozes(.7);grito('NÃO ERA ELA','#ff9fb5');const l=pj.x>v.x?-1:1;e.x=clamp(v.x+l*190,ARENA.a+20,ARENA.b-20);meta(e,'bote');e.T.aviso=.6;}
function passoVultos(e,dt){for(const v of vultos)v.t+=dt;if((e.toca-=dt)<=0){e.toca=1.05;sfx.chocalho(.55,clamp((e.x-pj.x)/260,-1,1));}if(Math.random()<dt*1.4)sfx.vozes(rand(.8,1.2));
  if(e.t<.5||ultAtiva())return;const v=vultos.find(v=>{const d=(v.x-pj.x)*pj.f;return d>-14&&d<66&&pj.z<50&&cortando(-pj.f);});if(v)v.ver?achou(e,pj.f):errou(e,v);}

// ---------- luta ----------
const pontaLingua=e=>{const t=e.t;return CB.lingua*(t<.15?outCubic(t/.15):t<.3?1:Math.max(0,1-(t-.3)/.22));};
function escolheCabra(e,ad){if(chefe.fase===2&&e.vozEm<=0)return'voz';const L=e.cotoco>0?0:1,l=ad<110?[['garra',5],['bote',1.3],['lingua',1.2*L]]:[['lingua',3.6*L],['bote',2.8]],q=l.map(([n,p])=>[n,n===chefe.ultimo&&n!=='garra'?p*.35:p]);let s=rand(q.reduce((a,[,p])=>a+p,0));for(const[n,p]of q)if((s-=p)<=0)return n;return'bote';}
function passoCabriola(e,dt){passoPedacos(dt);if(e.est==='morto'||hist.chefe!=='luta')return;const dx=pj.x-e.x,ad=Math.abs(dx),F2=chefe.fase===2;chefe.titulo+=dt;chefe.postura=Math.max(0,chefe.postura-dt*3.5);e.cotoco=Math.max(0,e.cotoco-dt);e.suga=Math.max(0,e.suga-dt);if(F2)e.vozEm-=dt;
  if(e.est!=='ataca'&&vultos.length)vultos.length=0;
  if(e.est==='livre'){e.f=dx<0?-1:1;e.esp-=dt;const alvo=ad-e.T.perto*.9,anda=Math.abs(alvo)>14;e.vx=lerp(e.vx,anda?Math.sign(alvo)*e.f*e.T.vel*(F2?1.35:1)*(alvo<0?.6:1):0,dt*6);e.anda=anda;const pe=Math.floor((e.passo||0)/Math.PI);if(anda&&pe!==e.pe){sfx.casco();sfx.chocalho(.3);vibra([0,.14,0,.05]);poeira(e.x,chao(e.x),3);}e.pe=pe;if(e.esp<=0&&pj.hp>0&&!ultAtiva()){const g0=escolheCabra(e,ad);if(g0==='voz')e.vozEm=rand(...CB.voz);meta(e,g0);if(g0==='lingua')sfx.engole();}}
  else if(e.est==='aviso'){const A=e.T.aviso;e.vx*=Math.pow(.01,dt);if(e.t<A*.65)e.f=dx<0?-1:1;
    if(e.g==='voz'&&Math.random()<dt*90)solta(e.x+rand(-14,14),chao(e.x)-rand(76),rand(-20,20),rand(-40,-8),rand(.5,1.1),['#2a2a36','#15151d'],{g:-14,s:3,onda:16});
    if(e.t>=A){e.est='ataca';e.t=0;e.bateu=false;
      if(e.g==='garra'){e.vx=e.f*250;toca('corre',.5,.75);arco({ref:e,dx:12,dy:-32,rx:70,ry:38,rot:e.dobro?-.15:.2,a0:e.dobro?1.8:-2.5,a1:e.dobro?-1.4:1.1,e:.34,L:.28,f:e.f,cor:TOM.sombra});}
      else if(e.g==='bote'){e.de=e.x;chefe.alvoX=clamp(pj.x+pj.vx*.25,ARENA.a+20,ARENA.b-20);sfx.pulo();sfx.chocalho(.8);toca('corre',.6,.6);poeira(e.x,chao(e.x),14);}
      else if(e.g==='lingua'){sfx.lambe();e.vx=-e.f*30;}
      else{fumo2(e.x,34);espalhaVozes(e);sfx.vozes(1);}}}
  else if(e.est==='ataca'){const frente=dx*e.f;
    if(e.g==='garra'){e.vx*=Math.pow(.006,dt);if(!e.bateu&&frente>-16&&frente<76&&Math.abs(pj.z-e.z)<42&&e.t<.2){const r=fereHeroi(e.f,e);if(hist.chefe!=='luta'||e.est!=='ataca')return;e.bateu=r;}}
    else if(e.g==='bote'){const k=clamp(e.t/e.T.ativo,0,1);e.f=chefe.alvoX<e.de?-1:1;if(k<.45)chefe.alvoX=lerp(chefe.alvoX,clamp(pj.x,ARENA.a+20,ARENA.b-20),1-Math.pow(.02,dt));e.x=lerp(e.de,chefe.alvoX,k);e.z=Math.sin(k*Math.PI)*CB.salto;e.vx=0;
      if(k>=1&&!e.bateu){e.bateu=true;e.z=0;pousaPesado(e,.75);if(Math.abs(pj.x-e.x)<40&&pj.z<44)fereHeroi(pj.x<e.x?-1:1);if(F2)for(const d of[-1,1])terra.push({x:e.x+d*24,d,r:0});if(hist.chefe!=='luta')return;}}
    else if(e.g==='lingua'){const L=pontaLingua(e);if(!e.bateu&&e.t<.34&&frente>0&&pj.z<46){if(frente<L+CB.corta&&cortando(e.f)){cortaLingua(e);return;}
        if(frente<L+6){const r=fereHeroi(e.f,e);if(hist.chefe!=='luta'||e.est!=='ataca')return;e.bateu=r;if(r){e.hp=Math.min(e.T.hp*(F2?.5:1),e.hp+CB.bebe);e.suga=1.1;sfx.engole();grito('ELA BEBEU','#ff6f8f');}}}}
    else{passoVultos(e,dt);if(e.est!=='ataca')return;if(e.t>=CB.dura){for(const q of vultos)fumo2(q.x);vultos.length=0;meta(e,'bote');return;}}
    if(e.t>=e.T.ativo&&(e.g!=='bote'||e.bateu)){if(e.g==='garra'&&F2&&!e.dobro){meta(e,'garra');e.dobro=true;e.T.aviso=.36;}else if(e.g==='bote'&&F2&&!e.dobro&&Math.random()<.6){meta(e,'bote');e.dobro=true;e.T.aviso=.4;}else{e.dobro=false;e.est='rec';e.t=0;}}}
  else if(e.est==='rec'){e.vx*=Math.pow(.002,dt);if(e.t>=e.T.rec&&ad<125&&pj.hp>0&&Math.random()<(F2?.35:.5)){const d=dx<0?1:-1,x=clamp(e.x+d*175,ARENA.a+20,ARENA.b-20);Object.assign(e,{est:'salta',t:0,vx:0,de:e.x,ate:Math.abs(x-e.x)<90?clamp(e.x-d*210,ARENA.a+20,ARENA.b-20):x});sfx.pulo();sfx.chocalho(.6);poeira(e.x,chao(e.x),10);}else if(e.t>=e.T.rec){e.est='livre';e.t=0;e.esp=F2?rand(.2,.5):rand(.4,.85);}}
  else if(e.est==='salta'){const k=clamp(e.t/.46,0,1);e.x=lerp(e.de,e.ate,k);e.z=Math.sin(k*Math.PI)*54;if(k>=1){e.z=0;e.f=pj.x<e.x?-1:1;sfx.casco();poeira(e.x,chao(e.x),10);fx.treme=Math.max(fx.treme,2);e.est='livre';e.t=0;e.esp=.15;}}      // cabra pula para trás: abre distância para a língua
  else if(e.est==='tonto'){e.vx=0;if(Math.random()<dt*8)solta(e.x+e.f*30,chao(e.x)-40,rand(-10,10),rand(0,30),.7,SANGUE_C,{g:300});if(e.t>CB.tonto){e.est='livre';e.t=0;e.esp=.5;}}
  else if(e.est==='vira'){e.vx=0;if(e.t>1.6){e.vozEm=rand(...CB.voz);meta(e,'voz');}}
  if(e.suga>0&&Math.random()<dt*60){const k=rand();solta(lerp(pj.x,e.x,k),lerp(peY()-26,chao(e.x)-52,k),Math.sign(e.x-pj.x)*rand(60,160),rand(-20,20),.4,['#ff6f8f','#a8182c'],{a:1,s:2});}
  if(e.est!=='salta'&&(e.g!=='bote'||e.est!=='ataca'))e.z=Math.max(0,e.z-dt*900);if(!(e.g==='voz'&&e.est==='ataca'))e.x=clamp(e.x+e.vx*dt,ARENA.a+14,ARENA.b-14);
  for(let i=terra.length-1;i>=0;i--){const q=terra[i];q.x+=q.d*205*dt;q.r+=205*dt;if(Math.random()<dt*70)solta(q.x,chao(q.x)-rand(6),rand(-20,20),rand(-110,-40),rand(.2,.5),['#8b9a9c','#5c6668','#333c42'],{g:360,s:2});if(Math.abs(pj.x-q.x)<10&&pj.z<15&&fereHeroi(q.d)&&hist.chefe!=='luta')return;if(q.r>190||q.x<ARENA.a||q.x>ARENA.b)terra.splice(i,1);}
  posaCabriola(e,dt);if(chefe.titulo>30)feito('cabra');}
function passoPedacos(dt){for(let i=pedacos.length-1;i>=0;i--){const q=pedacos[i];q.t+=dt;q.vy+=560*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;const c=chao(q.x)-2;if(q.y>c){q.y=c;q.vy=q.t<3?-rand(20,70)*(1-q.t/3):0;q.vx*=.4;}if(q.t>6)pedacos.splice(i,1);}}
function posaCabriola(e,dt){let P=POSE.cLivre,v=.0006,boca=.08,cab=.28,papo=0;const A=e.est==='aviso',K=e.est==='ataca',k=A?clamp(e.t/e.T.aviso,0,1):0;
  if(hist.cena==='cabra'){const t=hist.t;P=t<EC.pula?POSE.cAgacha:t<EC.bate?POSE.cVoa:t<EC.berra?POSE.cAgacha:POSE.cErgue;if(t>=EC.berra)cab=-.5;misturaPose(e,P,t<EC.bate&&t>EC.pula?1e-6:.0004,dt);e.cab=lerp(e.cab,cab,dt*9);return;}
  if(e.est==='preso'||cerco.on){P=POSE.cruz;boca=e.pavor?.9:.2+(legendas[0]?.quem===CABRIOLA?.4+.3*Math.sin(amb.t*13):0);papo=legendas[0]?.quem===CABRIOLA?1:0;cab=0;}
  else if(e.est==='cai'||e.est==='tonto'){P=POSE.ajoelha;boca=.6;cab=.9;}else if(e.est==='salta')P=POSE.cAgacha;else if(e.est==='vira'){P=POSE.cErgue;boca=1.1;cab=-.55;papo=1;}
  else if(A||K){if(e.g==='garra')P=e.dobro?(A?POSE.cVoltaA:POSE.cVoltaB):A?POSE.cGarraA:POSE.cGarraB;else if(e.g==='bote'){P=A?POSE.cAgacha:POSE.cVoa;cab=A?-.1:.35;boca=K?.9:.2;}else if(e.g==='lingua'){P=POSE.cLingua;boca=A?.2+k*.7:.95;papo=A?k:.4;cab=.02;}else{P=POSE.cErgue;papo=1;boca=.5;cab=-.3;}if(K)v=1e-10;}
  else if(e.est==='rec'){P=e.g==='garra'?(e.dobro?POSE.cVoltaB:POSE.cGarraB):e.g==='bote'?POSE.cAgacha:POSE.cLivre;boca=.35;}
  misturaPose(e,P,v,dt);const q=1-Math.pow(.0002,dt);e.boca=lerp(e.boca,boca,q);e.cab=lerp(e.cab,cab,q);e.papo=lerp(e.papo,papo,q);}
CHEFOES.cabriola={nome:CABRIOLA,sub:'A QUE CHAMA PELO NOME',passo:passoCabriola,posa:posaCabriola,fere:fereCabriola,desenha:desenhaCabriola,aparou:e=>{if(e.g!=='lingua')return false;cortaLingua(e,3);return true;},sangue:SANGUE_C};
INTERROGA.cabriola=[[EU,'POR QUE ME CHAMOU NA ESTRADA?',2.4],[CABRIOLA,'PRA VER SE MORTO RESPONDE.',2.6],[EU,'DE QUEM SÃO ESSAS VOZES?',2.2],[CABRIOLA,'DE QUEM ME ABRIU A PORTA. EU NUNCA MATEI NINGUÉM.',3.8],[EU,'MENTIRA.',1.5],[CABRIOLA,'TEM COISA PIOR QUE EU NO CAMINHO.',2.8],[EU,'EU SEI.',1.4]];
SUPLICA.cabriola=[[CABRIOLA,'NÃO! EU SOU SÓ UMA CRIANÇA!',2.6],[EU,'A CRIANÇA ESTÁ LÁ DENTRO.',2.2]];
DICAS.push([7540,8640,'cabra','CORTE A LÍNGUA DELA NO AR, OU DEFENDA NA HORA CERTA',()=>hist.chefe==='luta']);

// ---------- desenho ----------
const curva=(x,y,a,n,da,e0,e1,cor)=>{for(let i=0;i<n;i++){const w=lerp(e0,e1,i/n);R(g,x-w/2,y-w/2,w,w,cor(i,n));x+=Math.cos(a);y+=Math.sin(a);a+=da(i/n);}return[x,y];};
function cabecaCabra(x,y,f,ang,boca,T,e){const c=Math.cos(ang)*f,s=Math.sin(ang),px=-s*f,py=c*f,P=(i,o)=>[x+c*i+px*o,y+s*i+py*o],br=T===OSSO?null:'#ffffff';      // px,py aponta para baixo do focinho
  // chifre de trás, quebrado
  const[q0,q1]=P(-1,-5),cb=f>0?Math.PI:0;curva(q0,q1,-Math.PI/2-f*.5,11,()=>f*-.04,4.6,3.6,(i,n)=>br||(i>n-3?'#e8dcc0':i%3?'#3d352f':'#6b5e50'));
  // mandíbula
  const a2=ang+boca*.75,c2=Math.cos(a2)*f,s2=Math.sin(a2),jx=x+px*4,jy=y+py*4;for(let i=0;i<17;i++)for(let o=0;o<3.4-i*.09;o+=.8)R(g,jx+c2*i-s2*f*o,jy+s2*i+c2*f*o,1,1,o<1?T[2]:T[1]);for(let i=6;i<17;i+=2)R(g,jx+c2*i+s2*f*1.6,jy+s2*i-c2*f*1.6,1,2,T[3]);
  for(let i=0;i<9;i++){const l=7+((i*5)%4)*2;for(let j=0;j<l;j++)R(g,jx+c2*(6+i*.8)-s2*f*(3+j)+Math.sin(amb.t*3+i+j*.3)*j*.12,jy+s2*(6+i*.8)+c2*f*(3+j*.2)+j*.8,1,1,br||(j>l-3?'#8d948a':'#3c363c'));}      // barba
  if(boca>.3)luz(...P(10,3),9,'#8a1a2a',.5);
  // crânio comprido, de osso à mostra
  for(let i=-7;i<=21;i+=.8){const u=(i+7)/28,h0=i<4?6-Math.abs(i+1)*.35:lerp(5,2.6,(i-4)/17),h1=i<3?4.6:lerp(4,2.4,(i-3)/18);for(let o=-h0;o<=h1;o+=.8){const q=o/(o<0?h0:h1);R(g,...P(i,o),1,1,q<-.55?T[3]:q<.15?T[2]:u>.5&&q>.6?T[0]:T[1]);}}
  for(let i=9;i<21;i+=2)R(g,...P(i,3),1,2,T[3]);for(const[i,o]of[[18,-.5],[19,-.4],[18,.5]])R(g,...P(i,o),1.6,1.6,T[0]);linha(g,...P(6,-3),...P(14,-1),T[1]);
  // chifre da frente: sobe, vai para trás e volta
  const[h0,h1]=P(1,-5);curva(h0,h1,-Math.PI/2-f*.25,46,u=>-f*(.015+u*.115),5.6,1.4,(i,n)=>br||(i%4===0?'#8d8069':i>n-9?'#e8dcc0':i%4===1?'#2c2622':'#54493e'));
  linha(g,...P(-4,0),x-f*13,y+3,br||'#463b45',3);linha(g,...P(-4,-1),x-f*13,y+2,br||'#8d948a');                                                // orelha caída
  // olho: pupila deitada
  const[ox,oy]=P(3,-1.2),w=e.est==='aviso',R1=w?clamp(e.t/e.T.aviso,0,1):0,vm=w&&GL[e.g].corpo;for(let i=-2.6;i<=2.6;i+=.8)for(let o=-2;o<=2;o+=.8)if(i*i/6.8+o*o/4<1)R(g,ox+i,oy+o,1,1,'#0b090d');R(g,ox-1.5,oy-1,3,2,FEL[1]);R(g,ox-1.5,oy-.4,3,1,'#141808');luz(ox,oy,9+R1*16,vm?'#ff2f5c':FEL[1],.55+R1*.4);
  if(R1>.45){const r=(R1-.45)*34,k=vm?'#ff9fb5':FEL[0];R(g,ox-r,oy,r*2,1,k);R(g,ox,oy-r*.6,1,r*1.2,k);}
  return P(19,2.5);}
function chocalhoV(x,y,s){x+=Math.sin(amb.t*7)*s*2;R(g,x-3,y,6,2,'#6b5230');for(let j=0;j<6;j++)R(g,x-3-j*.35,y+1+j,6+j*.7,1,j===1?'#ffe0a0':j>4?'#5c4424':'#b08a4a');R(g,x+Math.sin(amb.t*11)*s*2-1,y+7,2,2,'#e8dcc0');}
function perna2(x0,y0,x1,y1,f,T){const px=x1-f*7,py=y1-14,[jx,jy]=junta(x0,y0,px,py,15.5,-f);osso(x0,y0,jx,jy,8.5,5,T);osso(jx,jy,px,py,4.6,3,T);osso(px,py,x1,y1-3,2.8,2.4,T);for(let j=0;j<5;j++)R(g,x1-2-j*.35+(f<0?-1:0),y1-4+j,4.4+j*.7,1,j===0?T[3]:j>3?'#000000':'#17131a');for(let i=0;i<6;i++)R(g,lerp(x0,jx,.3+i*.12)-f*4,lerp(y0,jy,.3+i*.12)+(i%2),2,4,T[1]);}
function braco2(x0,y0,bx,by,f,T,abre){const d=Math.hypot(bx-x0,by-y0),k=Math.min(1,43/d),x1=x0+(bx-x0)*k,y1=y0+(by-y0)*k,[jx,jy]=junta(x0,y0,x1,y1,22,f);osso(x0,y0,jx,jy,5,3.2,T);osso(jx,jy,x1,y1,3.6,2.4,T);const a=Math.atan2(y1-jy,x1-jx);for(let i=-1.5;i<=1.5;i++){const b=a+i*.3*abre;linha(g,x1,y1,x1+Math.cos(b)*7,y1+Math.sin(b)*7,T[2],1.6);linha(g,x1+Math.cos(b)*7,y1+Math.sin(b)*7,x1+Math.cos(b+f*.5)*14,y1+Math.sin(b+f*.5)*14,T[3]);}}
function desenhaCabriola(e,cx){if(e.est==='morto'||(e.g==='voz'&&e.est==='ataca'))return;const p=e.p,f=e.f,t=amb.t,X=e.x-cx,Y=chao(e.x)-e.z,br=e.branco>0,T=br?['#d8ff6a','#eaffb0','#ffffff','#ffffff']:PELO,alto=hist.cena==='cabra'&&hist.t<EC.pula,some=e.g==='voz'&&e.est==='aviso'?1-clamp(e.t/e.T.aviso,0,1):1;
  const tr=br?(Math.random()<.5?-1:1):e.est==='tonto'||e.pavor?Math.sin(t*34)*(e.pavor?1.5:.6):0,qx=X+p.qx*f+tr,qy=Y+p.qy+(e.est==='livre'?Math.sin(t*2.2):0),ox=qx+p.inc*f,oy=qy-25;
  if(!alto)R(g,X-16,chao(e.x)+1,32*clamp(1-e.z/260,.2,1),2,'#070a0e');g.globalAlpha=alto?clamp((hist.t-EC.voz)/1.4,0,1):some;if(!alto)luz(qx,qy-14,56,chefe.fase===2?'#7fa02c':'#8fc6c0',.16);
  const s=Math.sin(e.passo||0),an=e.est==='livre'&&Math.abs(e.vx)>14,c=Math.cos(e.passo||0),p1=[p.p1x+(an?s*11:0),p.p1y-(an?Math.max(0,c)*7:0)],p2=[p.p2x-(an?s*11:0),p.p2y-(an?Math.max(0,-c)*7:0)],ab=e.est==='ataca'||e.est==='aviso'?1.4:.8;
  braco2(ox-3*f,oy+4,X+p.m2x*f+tr,Y+p.m2y,f,T,ab);perna2(qx-2*f,qy,X+p2[0]*f+tr,Y+p2[1],f,T);perna2(qx+2*f,qy,X+p1[0]*f+tr,Y+p1[1],f,T);
  // rabo curto e espinhos nas costas, que se arrepiam no aviso
  for(let i=0;i<9;i++)R(g,qx-f*(5+i*.9),qy-3-i*.5+Math.sin(t*4+i*.4),3-i*.2,3,T[1]);const eri=e.est==='aviso'||e.est==='vira'?1.5:1;
  for(let i=0;i<9;i++){const v=i/8,x=lerp(qx,ox,v)-f*lerp(3,7,v),y=lerp(qy,oy,v)-1,l=(6+Math.sin(v*Math.PI)*9)*eri+Math.sin(t*3+i)*.8;linha(g,x,y,x-f*l*.86,y-l*.62,T[1],2);linha(g,x-f*l*.4,y-l*.3,x-f*l*.86,y-l*.62,T[3]);}
  // tronco: costela à mostra e barriga funda
  for(let j=0;j<=28;j++){const v=j/28,x=lerp(qx,ox,v)-f*Math.sin(v*Math.PI)*2.5,w=v<.45?lerp(10,8,v/.45):lerp(8,19,Math.pow((v-.45)/.55,.8));for(let i=-w/2;i<w/2;i++){const u=i/w*f,r=v>.4&&j%4===0&&u>-.25;R(g,x+i,qy-j*.96,1,1,r?T[3]:v>.4&&j%4===1&&u>-.25?T[0]:u>.34?T[2]:u>-.1?T[1]:T[0]);}}
  for(let i=0;i<13;i++){const l=5+((i*7)%4)*2;for(let j=0;j<l;j++)R(g,ox-f*(7-i*1.1)+Math.sin(t*2.5+i)*j*.1,oy-2+j,1,1,j>l-2?T[2]:T[1]);}                                             // juba suja nos ombros
  const hx=ox+f*11,hy=oy-11-Math.max(0,-e.cab)*8+Math.max(0,e.cab-.3)*10;osso(ox+f*2,oy+2,hx-f*3,hy+2,9,6.5,T);
  const pr=3+e.papo*5,ppx=lerp(ox,hx,.55)+f*1,ppy=lerp(oy,hy,.5)+5;for(let j=-pr;j<=pr;j++){const l=Math.sqrt(pr*pr-j*j);R(g,ppx-l,ppy+j,l*2,1,br?'#ffffff':e.papo>.15?mistura('#2c3a14',j<0?FEL[0]:FEL[1],clamp(e.papo*(.6+.3*Math.sin(t*15)),0,1)):T[1]);}if(e.papo>.1)luz(ppx,ppy,14+e.papo*16,FEL[1],e.papo*.7);
  const bx=lerp(ox,hx,.35)+f*3,by=lerp(oy,hy,.35)+9;chocalhoV(bx,by,an||e.est==='aviso'?1.4:.5);
  const boca=cabecaCabra(hx,hy,f,e.cab,e.boca,br?['#d8ff6a','#eaffb0','#ffffff','#ffffff']:OSSO,e);
  braco2(ox+4*f,oy+4,X+p.m1x*f+tr,Y+p.m1y,f,T,ab);
  if(e.g==='lingua'&&e.est==='ataca')linguaV(boca[0]-f*8,boca[1]+2,f,pontaLingua(e)-Math.abs(boca[0]-X)+8,t);else if(e.est==='tonto'&&e.cotoco>0)linguaV(boca[0]-f*6,boca[1]+2,f,9,t);
  if(e.est==='aviso'&&e.g==='lingua')for(let i=34;i<CB.lingua;i+=7)if(i/CB.lingua<e.t/e.T.aviso*1.25)R(g,X+f*(i+t*150%7),Y-44,3,1,i%2?'#ff6f8f':'#7a2a3a');
  g.globalAlpha=1;if(e.est==='tonto')for(let i=0;i<4;i++){const a=t*6+i*1.57;R(g,hx+Math.cos(a)*16,hy-24+Math.sin(a)*4,2,2,'#d8ff6a');}}
function linguaV(x,y,f,L,t){for(let i=0;i<L;i++){const u=i/Math.max(1,L),w=u>.94?5.5:lerp(4.4,2.6,u),o=Math.sin(i*.09-t*26)*3*Math.sin(u*Math.PI)+u*u*8;R(g,x+f*i,y+o-w/2,1,w,'#6a1022');R(g,x+f*i,y+o-w/2,1,1,i%9<2?'#ffb0c0':'#d2405c');}}
function desenhaVultoDela(v,cx){const x=v.x-cx,y=chao(v.x),t=amb.t,a=clamp(v.t/.6,0,1),f=pj.x<v.x?-1:1,b=Math.sin(t*1.3+v.x)*1.5,C=['#05060a','#12151d','#2b3440','#6f8a8c'];if(a<=0)return;g.globalAlpha=a;luz(x,y-28,40,'#8fc6c0',.2);
  if(v.ver){for(const s of[-1,1]){linha(g,x+s*3,y-14,x+s*4-f*3,y-8,C[3],3);linha(g,x+s*4-f*3,y-8,x+s*4+f*1,y-3,C[3],2);R(g,x+s*4+f*1-2,y-3,4,3,'#cfc6b2');R(g,x+s*4+f*1,y-3,1,3,'#0b090d');}}                          // casco fendido
  else for(const s of[-1,1]){R(g,x+s*3-1,y-15,3,14,C[2]);R(g,x+s*3-1+(f>0?0:-3),y-2,6,2,C[3]);}
  for(let j=0;j<33;j++){const u=j/33,w=lerp(13,9,u)+(j>26?3-(j-26)*.6:0);for(let i=-w/2;i<w/2;i++)R(g,x+i+b*u,y-12-j,1,1,i*f>w/2-1.6?C[3]:i*f>1?C[1]:C[0]);}for(const s of[-1,1])for(let j=0;j<21;j++)R(g,x+s*(6+j*.06)+b*.8-1,y-41+j,2.4,1,s===f?C[2]:C[0]);
  for(let j=-5;j<=5;j++){const l=Math.sqrt(25-j*j)*1.7;R(g,x-l/2+b+f*1.5,y-50+j,l,1,C[0]);R(g,x+b+f*1.5+(f>0?l/2-1:-l/2),y-50+j,1,1,C[3]);}for(let j=0;j<13;j++)R(g,x+b-f*(2+j*.14)-2,y-54+j,4,1,C[0]);      // cabeça baixa, sem rosto
  const q=(v.t+v.fala)%2.8;if(v.t>.3&&q<1.9){g.globalAlpha=a*clamp(Math.min(q*3,(1.9-q)*2),0,1)*.95;textoS(g,v.texto,x,y-78-q*4,'#cfe6e0',1,.5);}
  if(v.ver){g.globalAlpha=a;const p=.35+.3*Math.sin(t*9);luz(x+b,y-41,10,FEL[1],p);R(g,x+b-1+f*2,y-42,2,2,FEL[2]);}g.globalAlpha=1;}
function desenhaCabriolaTras(cx){if(hist.cap!==2||!chefe.e)return;const e=chefe.e,k=e.g==='voz'&&hist.chefe==='luta'?(e.est==='aviso'?clamp(e.t/e.T.aviso,0,1):e.est==='ataca'?1:0):0;chefe.breu=lerp(chefe.breu||0,k,.08);if(chefe.breu>.02){g.globalAlpha=chefe.breu*.62;R(g,0,-TOPO,W,H+TOPO*2,'#04070c');g.globalAlpha=1;}for(const v of vultos)desenhaVultoDela(v,cx);}
function desenhaCabriolaFrente(cx){if(hist.cap!==2||!chefe.e)return;const e=chefe.e;for(const q of terra){const x=q.x-cx,y=chao(q.x);for(let i=-9;i<=9;i++){const h=(1-Math.abs(i)/10)*15*(.8+.2*Math.sin(amb.t*30+i));R(g,x+i,y-h,1,h,i*q.d>3?'#8b9a9c':i%3?'#333c42':'#5c6668');}}
  for(const q of pedacos)for(let i=0;i<18;i++){const o=Math.sin(i*.5+q.t*(q.t<3?14:0))*2.4;R(g,q.x-cx+i-9,q.y+o-2,1,3,i%5?'#8a1a2a':'#d2405c');}
  if(hist.chefe==='luta'&&e.g==='bote'&&e.est==='ataca'&&e.z>0){const k=clamp(e.t/e.T.ativo,0,1),x=chefe.alvoX-cx,y=chao(chefe.alvoX),r=lerp(44,26,k);for(let i=0;i<40;i++){const a=i/40*TAU;R(g,x+Math.cos(a)*r,y+Math.sin(a)*r*.16,2,1,k>.6?'#ffffff':'#ff6f8f');}}}

// ---------- música e som ----------
// passos graves e vazios, um sopro que não resolve; quando ela abre a guarda, a orquestra vira (colosso.js)
const CABRA_=[[38,45,53],[37,44,52],[38,45,50],[34,46,49]];
function musicaCabra(t,i){const aberto=chefe.e?.est==='tonto',F2=chefe.fase===2;if(aberto){musicaVirada(t,i,COLOSSO.vira);return COLOSSO.vira;}const M=F2?.25:.31,k=i%16,a=CABRA_[(i/16|0)%4],b=[.8,0,0,.35,0,0,.6,0,0,.35,0,0,.5,0,F2?.4:0,F2?.4:0][k];if(b)tambao(t,b);
  if([0,3,6,9,12].includes(k))voz('sawtooth',hz(a[k%2]),t,M*.8,.1,{at:.012,corte:F2?820:520,fim:.09});if(k===0){cordas(a[2]+12,t,M*14,F2?.045:.03,F2?1700:900);coro(a[2]+(F2?13:12),t+M*2,M*12,.024);}if(k===8)cello(a[0]+(F2?13:12),t,M*6,.06);if(F2&&k===10)trompa(a[2],t,M*4,.055);
  if(k%8===5)for(const f of[2093,2780])voz('triangle',f*rand(.98,1.02),t,.01,.02,{at:.003,corte:8000,fim:.07});return M;}
Object.assign(sfx,{
  chocalho:(v=1)=>{for(let i=0;i<4;i++){const a=i*.085+rand(.02);tom('triangle',rand(840,910),780,.13,.11*v,a);tom('sine',rand(2080,2200),2050,.1,.05*v,a);chiado(.04,.06*v,'bandpass',2600,1500,a);}},
  casco:()=>{tom('triangle',260,90,.07,.16);chiado(.05,.14,'bandpass',1100,400);},
  berro:()=>{for(let i=0;i<11;i++){const f=430-i*13+(i%2?46:0);tom('sawtooth',f,f*.9,.1,.1,i*.075);tom('square',f*.5,f*.46,.1,.05,i*.075);}chiado(.9,.16,'bandpass',900,420);tom('sine',74,40,1.1,.34);},
  lambe:()=>{chiado(.2,.4,'bandpass',420,2600);tom('sawtooth',190,620,.18,.12);},
  engole:()=>{for(let i=0;i<4;i++){tom('sine',150+i*12,80,.1,.22,i*.14);chiado(.07,.1,'lowpass',500,200,i*.14);}},
  vozes:(k=1)=>{const f=rand(250,330)*k;[1,2.02,3.1].forEach((m,i)=>tom('triangle',f*m,f*m*.82,.8,.045/(i+1),.02*i));chiado(.7,.05,'bandpass',1300*k,700*k);}});
