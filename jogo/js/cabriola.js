// Cabriola, a que chama pelo nome: chefe do capítulo 2. Pedido do usuário: um chupa-cabra misturado com monstro nordestino, sem ser literal.
// Vem de duas histórias: o chupa-cabra (língua que suga) e a Cabra Cabriola (imita a voz de quem a pessoa ama para abrirem a porta).
// garra = defende · bote = sai da sombra · língua = se acerta, ela bebe e se cura; cortar ou defender na hora a deixa aberta
// voz (fase 2) = três vultos chamam; o verdadeiro tem os braços compridos demais e bate os dentes. Cortar o falso a faz cair em cima dele.
'use strict';
const CABRIOLA='CABRIOLA',CB={lingua:235,corta:58,bebe:5,cresce:9,voz:[9,17],dura:7,salto:104,tonto:2.6};
TIPOS.cabriola={hp:130,vel:72,perto:104,corpo:26,alt:46,aviso:.6,ativo:.2,rec:.8,espera:[.5,1],chefe:true};
Object.assign(GL,{garra:{aviso:.66,ativo:.26,rec:.85,corpo:true},bote:{aviso:.72,ativo:.66,rec:.95},lingua:{aviso:.82,ativo:.6,rec:.85,corpo:true},voz:{aviso:.8,ativo:CB.dura,rec:.5}});
Object.assign(ARENAS,{2:{a:7532,b:8640,gatilho:1e9,cai:8130}});
const PELO=['#17161d','#34323d','#5d5a66','#c9c6cc'],FEL=['#f3efe0','#c9c6cc','#8d8a94','#34323d'],SANGUE_C=['#5a0f1c','#8a1a2a','#2a0a12'];
const vultos=[],terra=[],pedacos=[];
function nasceCabriola(x=ARENA.cai,z=0){const i=inimigos.findIndex(e=>e.tipo==='cabriola');if(i>=0)inimigos.splice(i,1);const e=chefe.e=nasce('cabriola',x);e.T={...TIPOS.cabriola};e.g='garra';e.p={...POSE.cAgacha};Object.assign(e,{z,boca:0,cab:.2,papo:0,cotoco:0,vozEm:4,dobro:false,suga:0});inimigos.push(e);Object.assign(chefe,{fase:1,postura:0,ultimo:'',hpL:1});chefe.espadas.length=chefe.fogos.length=vultos.length=terra.length=pedacos.length=0;return e;}
function comecaCabriola(de=1.2){vig.est='chefe';hist.chefe='luta';hist.cena='livre';hist.trava=false;hist.silencio=false;chefe.viu=hist.cap;chefe.titulo=0;legendas.length=0;if(!chefe.e||!inimigos.includes(chefe.e))nasceCabriola();Object.assign(chefe.e,{est:'livre',t:0,esp:de,z:0});}
function voltaACabriola(){nasceCabriola(pj.x+230);comecaCabriola(1.6);}

// ---------- entrada: os ataques param, e a voz da estrada volta. Ela está em cima da capela ----------
const EC={voz:2.6,pula:60,bate:60.62,berra:61.3,fim:62.9},IRMA='VOZ DE MULHER',FALSO='VOZ DO PAJAU';
function comecaVoz(){vig.est='chefe';vig.fe=10;Object.assign(hist,{cena:'cabra',t:0,trava:true,chefe:'queda',silencio:true});chefe.feitos.clear();legendas.length=0;balao=null;lamentos.length=0;pj.vx=0;for(const k in fila)fila[k]=0;nasceCabriola(C2.porta+60,172);chefe.e.f=-1;if(jaViu()){for(const k of['s1','s2','v'])chefe.feitos.add(k);hist.t=EC.pula;}}
function passoVoz(dt){const e=chefe.e,uma=(id,q,f)=>{if(hist.t>=q&&!chefe.feitos.has(id)){chefe.feitos.add(id);f();}};pj.vx=0;if(pj.hp>0&&apoiado()&&pj.est!=='livre'&&hist.t>.5)pj.est='livre';if(hist.t<EC.pula)pj.f=(hist.t>EC.voz?C2.porta:pj.x+pj.f)<pj.x?-1:1;
  uma('s1',.9,()=>sfx.dentes(.35));uma('s2',1.9,()=>sfx.dentes(.5));
  uma('v',EC.voz,()=>{diz(LONGE,'PAJAU...',2.2);diz(IRMA,'PADRE, ABRE A PORTA. SOU EU, SUA IRMÃ.',3.2);diz(PADRE,'EU ENTERREI MINHA IRMÃ.',2.8);diz(FALSO,'ENTÃO ABRE PRA MIM, PADRE. É O PAJAU.',3.4);diz(EU,'ESSA VOZ NÃO É MINHA.',2.2);});
  const l=legendas[0],fala1=hist.t<EC.pula&&l&&[LONGE,IRMA,FALSO].includes(l.quem);e.papo=lerp(e.papo,fala1?.8+.2*Math.sin(amb.t*16):0,dt*9);e.boca=lerp(e.boca,fala1?.35+.3*Math.sin(amb.t*13):0,dt*12);
  if(chefe.feitos.has('v')&&l!==chefe.ouviu){chefe.ouviu=l;if(fala1)sfx.vozes(l.quem===FALSO?.6:1);}
  if(hist.t<EC.pula){if(chefe.feitos.has('v')&&!legendas.length)hist.t=EC.pula;else hist.t=Math.min(hist.t,EC.pula-1);}
  const alvo=clamp(pj.x+(pj.x<C2.porta+40?170:-170),ARENA.a+40,ARENA.b-40);
  uma('p',EC.pula,()=>{chefe.alvoX=alvo;e.x0p=e.x;e.f=alvo<e.x?-1:1;sfx.dentes(1);toca('corre',.6,.6);for(let i=0;i<18;i++)solta(e.x+rand(-16,16),chao(e.x)-e.z,rand(-60,60),rand(-60,10),rand(.5,1.1),['#8b9a9c','#68757c','#4a5560'],{g:300,s:2});});
  if(hist.t>=EC.pula&&hist.t<EC.bate){const k=(hist.t-EC.pula)/(EC.bate-EC.pula);e.x=lerp(e.x0p,chefe.alvoX,k);e.z=172*(1-k)+Math.sin(k*Math.PI)*70;pj.f=e.x<pj.x?-1:1;}
  uma('b',EC.bate,()=>{e.z=0;e.f=pj.x<e.x?-1:1;pousaPesado(e,1);});
  uma('r',EC.berra,()=>{sfx.berro();vibra([0,.7,.6,.5],[.5,.5,.3,.3]);fx.treme=7;fx.ondas.push({x:e.x+e.f*20,y:chao(e.x)-60,r:120,l:.7,L:.7,c:'#ff9fb5'});});
  if(hist.t>EC.berra)e.boca=lerp(e.boca,1.1,dt*14);passoPedacos(dt);
  if(hist.t>=EC.fim)comecaCabriola(.9);}
aoApertar.push(c=>{if(hist.cena!=='cabra'||['KeyF','KeyM'].includes(c))return;if(legendas.length&&legendas[0].t>.5)legendas.shift();});
function pousaPesado(e,f){const x=e.x,y=chao(x);sfx.abalo(.5+f*.4);sfx.trovao(.25*f);sfx.pouso();sfx.dentes(.8);vibra([0,.9*f,.8*f,.3],[.3,.4*f,.2,.2]);fx.treme=Math.max(fx.treme,6+f*6);fx.para=Math.max(fx.para,.05+f*.05);fx.ondas.push({x,y,r:64,l:.4,L:.4,c:'#a9c4c0',ach:.2});sopraCapim(x,200,5);
  for(let i=0;i<40;i++){const a=-rand(.1,3.04),v=rand(50,300)*f;solta(x,y-2,Math.cos(a)*v,Math.sin(a)*v*.8,rand(.3,.9),['#8b9a9c','#5c6668','#333c42'],{g:460,s:2});}}

// ---------- dano ----------
function fereCabriola(e,o){if(hist.chefe!=='luta')return false;if(e.est==='ataca'&&e.g==='voz'){achou(e,o.dir);return true;}if(e.est==='ataca'&&e.g==='lingua'&&o.forca>=3&&!ultAtiva()){cortaLingua(e,o.dano);return true;}return null;}
function abreCabriola(e){Object.assign(e,{est:'tonto',t:0,vx:0,dobro:false});chefe.postura=0;}
function cortaLingua(e,dano=5){const f=e.f,x=e.x+f*Math.min(CB.lingua,Math.abs(pj.x-e.x)),y=chao(e.x)-52;e.cotoco=CB.cresce;pedacos.push({x:x-f*20,y,vx:-f*rand(20,60),vy:-190,a:0,t:0,f});abreCabriola(e);sfx.corteV();sfx.berro();sfx.abalo(.5);aco(520,.05,1.2);vibra([0,.9,.8,.2],[.3,.4,.2,.2]);bate(.17,7,-f);fx.lento=.8;somaEstilo(45);ganhaFome('atras',3);feito('cabra');grito('LÍNGUA CORTADA','#ff9fb5');
  for(let i=0;i<46;i++)solta(x+rand(-8,8),y+rand(-4,4),rand(-200,200),rand(-220,60),rand(.4,1.1),i%3?SANGUE_C:FEL,{g:420,s:rand()<.4?2:1});fere(e,{dano,dir:f*-1||1,ang:.1,forca:2,para:0,mudo:true});}
VIRADAS.cabriola=e=>{chefe.fase=2;chefe.postura=0;vultos.length=0;Object.assign(e,{est:'vira',t:0,vx:0,dobro:false,vozEm:0});sfx.berro();sfx.trovao(.7,0,.1);raioNoCeu(true,true);sfx.metal(34,3.6,.7);sfx.abalo(.9);vibra([0,1,.7,.6],[.75,.6,.5,.3]);fx.treme=11;fx.lento=1.1;grito('ELA GUARDOU MUITAS VOZES','#ff9fb5');fx.ondas.push({x:e.x,y:meioY(e),r:130,l:.6,L:.6,c:'#ff9fb5',ach:1});
  if(Math.abs(pj.x-e.x)<110&&!ultAtiva())pj.vx=Math.sign(pj.x-e.x||1)*260;for(let i=0;i<56;i++){const a=rand(TAU),v=rand(50,280);solta(e.x,meioY(e),Math.cos(a)*v,Math.sin(a)*v,rand(.4,1.2),i%2?FEL:PELO,{a:.95,s:2});}};

// ---------- vozes: três vultos, um deles tem os braços até o chão ----------
const CHAMA=[['PAJAU...','ME AJUDA...','ESTOU AQUI...'],['ABRE A PORTA...','PAJAU...','ESTÁ FRIO...']];
function espalhaVozes(e){vultos.length=0;const l=[-145,145,pj.x>(ARENA.a+ARENA.b)/2?-255:255].map(d=>clamp(pj.x+d,ARENA.a+30,ARENA.b-30)),v=Math.floor(rand(3)),txt=sorte(CHAMA);l.forEach((x,i)=>vultos.push({x,ver:i===v,t:-i*.25,some:0,texto:txt[i],fala:i*.9}));e.x=l[v];e.z=0;e.vx=0;e.f=pj.x<e.x?-1:1;e.toca=.5;if(!hist.feitos.has('vozes'))fala('OS BRAÇOS. UM DELES NÃO É GENTE.');}
function fumo2(x,n=26){for(let i=0;i<n;i++)solta(x+rand(-9,9),chao(x)-rand(62),rand(-26,26),rand(-46,-6),rand(.5,1.3),['#2a2a36','#15151d','#55606a'],{g:-14,s:3,onda:16});}
function achou(e,dir){feito('vozes');for(const v of vultos)fumo2(v.x,14);vultos.length=0;abreCabriola(e);sfx.corteV();sfx.berro();sfx.abalo(.6);vibra([0,.9,.8,.3],[.4,.4,.2,.2]);bate(.17,7,dir);fx.lento=.8;somaEstilo(50);ganhaFome('atras',3);grito('ACHEI VOCÊ','#9fe8ff');fere(e,{dano:5,dir,ang:.1,forca:2,para:0,mudo:true});}
function errou(e,v){for(const q of vultos)fumo2(q.x);vultos.length=0;sfx.riso();sfx.vozes(.7);grito('NÃO ERA ELA','#ff9fb5');const l=pj.x>v.x?-1:1;e.x=clamp(v.x+l*190,ARENA.a+20,ARENA.b-20);meta(e,'bote');e.T.aviso=.6;}
function passoVultos(e,dt){for(const v of vultos)v.t+=dt;if((e.toca-=dt)<=0){e.toca=1.05;sfx.dentes(.55,clamp((e.x-pj.x)/260,-1,1));}if(Math.random()<dt*1.4)sfx.vozes(rand(.8,1.2));
  if(e.t<.5||ultAtiva())return;const v=vultos.find(v=>{const d=(v.x-pj.x)*pj.f;return d>-14&&d<66&&pj.z<50&&cortando(-pj.f);});if(v)v.ver?achou(e,pj.f):errou(e,v);}

// ---------- luta ----------
const pontaLingua=e=>{const t=e.t;return CB.lingua*(t<.15?outCubic(t/.15):t<.3?1:Math.max(0,1-(t-.3)/.22));};
function escolheCabra(e,ad){if(chefe.fase===2&&e.vozEm<=0)return'voz';const L=e.cotoco>0?0:1,l=ad<110?[['garra',5],['bote',1.3],['lingua',1.2*L]]:[['lingua',3.6*L],['bote',2.8]],q=l.map(([n,p])=>[n,n===chefe.ultimo&&n!=='garra'?p*.35:p]);let s=rand(q.reduce((a,[,p])=>a+p,0));for(const[n,p]of q)if((s-=p)<=0)return n;return'bote';}
function passoCabriola(e,dt){passoPedacos(dt);if(e.est==='morto'||hist.chefe!=='luta')return;const dx=pj.x-e.x,ad=Math.abs(dx),F2=chefe.fase===2;chefe.titulo+=dt;chefe.postura=Math.max(0,chefe.postura-dt*3.5);e.cotoco=Math.max(0,e.cotoco-dt);e.suga=Math.max(0,e.suga-dt);if(F2)e.vozEm-=dt;
  if(e.est!=='ataca'&&vultos.length)vultos.length=0;
  if(e.est==='livre'){e.f=dx<0?-1:1;e.esp-=dt;const alvo=ad-e.T.perto*.9,anda=Math.abs(alvo)>14;e.vx=lerp(e.vx,anda?Math.sign(alvo)*e.f*e.T.vel*(F2?1.35:1)*(alvo<0?.6:1):0,dt*6);e.anda=anda;const pe=Math.floor((e.passo||0)/Math.PI);if(anda&&pe!==e.pe){sfx.pata();sfx.dentes(.3);vibra([0,.14,0,.05]);poeira(e.x-e.f*(pe%2?-40:20),chao(e.x),4);fx.treme=Math.max(fx.treme,1.2);}e.pe=pe;if(e.esp<=0&&pj.hp>0&&!ultAtiva()){const g0=escolheCabra(e,ad);if(g0==='voz')e.vozEm=rand(...CB.voz);meta(e,g0);if(g0==='lingua')sfx.engole();}}
  else if(e.est==='aviso'){const A=e.T.aviso;e.vx*=Math.pow(.01,dt);if(e.t<A*.65)e.f=dx<0?-1:1;
    if(e.g==='voz'&&Math.random()<dt*90)solta(e.x+rand(-14,14),chao(e.x)-rand(76),rand(-20,20),rand(-40,-8),rand(.5,1.1),['#2a2a36','#15151d'],{g:-14,s:3,onda:16});
    if(e.t>=A){e.est='ataca';e.t=0;e.bateu=false;
      if(e.g==='garra'){e.vx=e.f*170;toca('corre',.6,.6);sfx.abalo(.2);arco({ref:e,dx:44,dy:-72,rx:88,ry:74,rot:e.dobro?-.15:.2,a0:e.dobro?1.8:-2.5,a1:e.dobro?-1.4:1.1,e:.34,L:.28,f:e.f,cor:TOM.sombra});}
      else if(e.g==='bote'){e.de=e.x;chefe.alvoX=clamp(pj.x+pj.vx*.25,ARENA.a+20,ARENA.b-20);sfx.pulo();sfx.dentes(.8);toca('corre',.6,.6);poeira(e.x,chao(e.x),14);}
      else if(e.g==='lingua'){sfx.lambe();e.vx=-e.f*30;}
      else{fumo2(e.x,34);espalhaVozes(e);sfx.vozes(1);}}}
  else if(e.est==='ataca'){const frente=dx*e.f;
    if(e.g==='garra'){e.vx*=Math.pow(.006,dt);if(!e.bateu&&frente>-26&&frente<122&&Math.abs(pj.z-e.z)<56&&e.t<.2){const r=fereHeroi(e.f,e);if(hist.chefe!=='luta'||e.est!=='ataca')return;e.bateu=r;}}
    else if(e.g==='bote'){const k=clamp(e.t/e.T.ativo,0,1);e.f=chefe.alvoX<e.de?-1:1;if(k<.45)chefe.alvoX=lerp(chefe.alvoX,clamp(pj.x,ARENA.a+20,ARENA.b-20),1-Math.pow(.02,dt));e.x=lerp(e.de,chefe.alvoX,k);e.z=Math.sin(k*Math.PI)*CB.salto;e.vx=0;
      if(k>=1&&!e.bateu){e.bateu=true;e.z=0;pousaPesado(e,.75);if(Math.abs(pj.x-e.x)<58&&pj.z<50)fereHeroi(pj.x<e.x?-1:1);if(F2)for(const d of[-1,1])terra.push({x:e.x+d*24,d,r:0});if(hist.chefe!=='luta')return;}}
    else if(e.g==='lingua'){const L=pontaLingua(e);if(!e.bateu&&e.t<.34&&frente>0&&pj.z<46){if(frente<L+CB.corta&&cortando(e.f)){cortaLingua(e);return;}
        if(frente<L+6){const r=fereHeroi(e.f,e);if(hist.chefe!=='luta'||e.est!=='ataca')return;e.bateu=r;if(r){e.hp=Math.min(e.T.hp*(F2?.5:1),e.hp+CB.bebe);e.suga=1.1;sfx.engole();grito('ELA BEBEU','#ff6f8f');}}}}
    else{passoVultos(e,dt);if(e.est!=='ataca')return;if(e.t>=CB.dura){for(const q of vultos)fumo2(q.x);vultos.length=0;meta(e,'bote');return;}}
    if(e.t>=e.T.ativo&&(e.g!=='bote'||e.bateu)){if(e.g==='garra'&&F2&&!e.dobro){meta(e,'garra');e.dobro=true;e.T.aviso=.36;}else if(e.g==='bote'&&F2&&!e.dobro&&Math.random()<.6){meta(e,'bote');e.dobro=true;e.T.aviso=.4;}else{e.dobro=false;e.est='rec';e.t=0;}}}
  else if(e.est==='rec'){e.vx*=Math.pow(.002,dt);if(e.t>=e.T.rec&&ad<125&&pj.hp>0&&Math.random()<(F2?.35:.5)){const d=dx<0?1:-1,x=clamp(e.x+d*190,ARENA.a+20,ARENA.b-20);Object.assign(e,{est:'salta',t:0,vx:0,de:e.x,ate:Math.abs(x-e.x)<90?clamp(e.x-d*210,ARENA.a+20,ARENA.b-20):x});sfx.pulo();sfx.dentes(.6);poeira(e.x,chao(e.x),10);}else if(e.t>=e.T.rec){e.est='livre';e.t=0;e.esp=F2?rand(.2,.5):rand(.4,.85);}}
  else if(e.est==='salta'){const k=clamp(e.t/.46,0,1);e.x=lerp(e.de,e.ate,k);e.z=Math.sin(k*Math.PI)*54;if(k>=1){e.z=0;e.f=pj.x<e.x?-1:1;sfx.pata();poeira(e.x,chao(e.x),10);fx.treme=Math.max(fx.treme,2);e.est='livre';e.t=0;e.esp=.15;}}      // ela pula para trás: abre distância para a língua
  else if(e.est==='tonto'){e.vx=0;if(Math.random()<dt*8)solta(e.x+e.f*30,chao(e.x)-40,rand(-10,10),rand(0,30),.7,SANGUE_C,{g:300});if(e.t>CB.tonto){e.est='livre';e.t=0;e.esp=.5;}}
  else if(e.est==='vira'){e.vx=0;if(e.t>1.6){e.vozEm=rand(...CB.voz);meta(e,'voz');}}
  if(e.suga>0&&Math.random()<dt*60){const k=rand();solta(lerp(pj.x,e.x,k),lerp(peY()-26,chao(e.x)-52,k),Math.sign(e.x-pj.x)*rand(60,160),rand(-20,20),.4,['#ff6f8f','#a8182c'],{a:1,s:2});}
  if(e.est!=='salta'&&(e.g!=='bote'||e.est!=='ataca'))e.z=Math.max(0,e.z-dt*900);if(!(e.g==='voz'&&e.est==='ataca'))e.x=clamp(e.x+e.vx*dt,ARENA.a+14,ARENA.b-14);
  for(let i=terra.length-1;i>=0;i--){const q=terra[i];q.x+=q.d*205*dt;q.r+=205*dt;if(Math.random()<dt*70)solta(q.x,chao(q.x)-rand(6),rand(-20,20),rand(-110,-40),rand(.2,.5),['#8b9a9c','#5c6668','#333c42'],{g:360,s:2});if(Math.abs(pj.x-q.x)<10&&pj.z<15&&fereHeroi(q.d)&&hist.chefe!=='luta')return;if(q.r>190||q.x<ARENA.a||q.x>ARENA.b)terra.splice(i,1);}
  posaCabriola(e,dt);if(chefe.titulo>30)feito('cabra');}
function passoPedacos(dt){for(let i=pedacos.length-1;i>=0;i--){const q=pedacos[i];q.t+=dt;q.vy+=560*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;const c=chao(q.x)-2;if(q.y>c){q.y=c;q.vy=q.t<3?-rand(20,70)*(1-q.t/3):0;q.vx*=.4;}if(q.t>6)pedacos.splice(i,1);}}
function posaCabriola(e,dt){let P=POSE.cLivre,v=.0006,boca=.08,cab=.28,papo=0;const A=e.est==='aviso',K=e.est==='ataca',k=A?clamp(e.t/e.T.aviso,0,1):0;
  if(hist.cena==='cabra'){const t=hist.t;P=t<EC.pula?POSE.cAgacha:t<EC.bate?POSE.cVoa:t<EC.berra?POSE.cAgacha:POSE.cErgue;if(t>=EC.berra)cab=-.5;misturaPose(e,P,t<EC.bate&&t>EC.pula?1e-6:.0004,dt);e.cab=lerp(e.cab,cab,dt*9);return;}
  if(e.est==='preso'||cerco.on){P=POSE.cPreso;boca=e.pavor?.9:.2+(legendas[0]?.quem===CABRIOLA?.4+.3*Math.sin(amb.t*13):0);papo=legendas[0]?.quem===CABRIOLA?1:0;cab=0;}
  else if(e.est==='cai'||e.est==='tonto'){P=POSE.cTonto;boca=.6;}else if(e.est==='salta')P=POSE.cAgacha;else if(e.est==='vira'){P=POSE.cErgue;boca=1.1;cab=-.55;papo=1;}
  else if(A||K){if(e.g==='garra')P=e.dobro?(A?POSE.cVoltaA:POSE.cVoltaB):A?POSE.cGarraA:POSE.cGarraB;else if(e.g==='bote'){P=A?POSE.cAgacha:POSE.cVoa;cab=A?-.1:.35;boca=K?.9:.2;}else if(e.g==='lingua'){P=POSE.cLingua;boca=A?.2+k*.7:.95;papo=A?k:.4;cab=.02;}else{P=POSE.cErgue;papo=1;boca=.5;cab=-.3;}if(K)v=1e-10;}
  else if(e.est==='rec'){P=e.g==='garra'?(e.dobro?POSE.cVoltaB:POSE.cGarraB):e.g==='bote'?POSE.cAgacha:POSE.cLivre;boca=.35;}
  misturaPose(e,P,v,dt);const q=1-Math.pow(.0002,dt);e.boca=lerp(e.boca,boca,q);e.cab=lerp(e.cab,cab,q);e.papo=lerp(e.papo,papo,q);}
CHEFOES.cabriola={nome:CABRIOLA,sub:'A QUE ROUBA VOZES',passo:passoCabriola,posa:posaCabriola,fere:fereCabriola,desenha:desenhaCabriola,prego:pregoCabra,alto:24,aparou:e=>{if(e.g!=='lingua')return false;cortaLingua(e,3);return true;},sangue:SANGUE_C};
// sem interrogatório (usuário, 2026-12-19): uma das vozes presas nela se solta e agradece
INTERROGA.cabriola=[];
SUPLICA.cabriola=[[IRMA,'OBRIGADA.',2.4]];
DICAS.push([7540,8640,'cabra','CORTE A LÍNGUA DELA NO AR, OU DEFENDA NA HORA CERTA',()=>hist.chefe==='luta']);

// ---------- desenho ----------
function desenhaCabriola(e,cx){if(e.est==='morto'||(e.g==='voz'&&e.est==='ataca'))return;const f=e.f,t=amb.t,aviso=e.est==='aviso',tr=e.branco>0?(Math.random()<.5?-1:1):e.est==='tonto'||e.pavor?Math.sin(t*34)*(e.pavor?1.5:.6):0,X=Math.round(e.x-cx+tr),Y=Math.round(chao(e.x)-e.z)+1,alto=hist.cena==='cabra'&&hist.t<EC.pula,some=e.g==='voz'&&aviso?1-clamp(e.t/e.T.aviso,0,1):1,M=(p)=>[X-p[0]*f,Y+p[1]];
  if(!alto)R(g,X-52,chao(e.x)+1,104*clamp(1-e.z/260,.3,1),2,'#070a0e');g.globalAlpha=alto?clamp((hist.t-EC.voz)/1.4,0,1):some;if(!alto)luz(X,Y-84,84,chefe.fase===2?'#b86a78':'#8fa6c0',.14);
  const o=pintaCabriola(e,{br:e.branco>0?.75:0,som1:e.papo,arrepio:aviso||e.est==='vira'?1.45:1,anda:e.est==='livre'?clamp(Math.abs(e.vx)/50,0,1):0});g.save();g.translate(X,Y);g.scale(-f,1);g.drawImage(CB2.c,-CB2.x,-CB2.y);g.restore();
  const[ox,oy]=M(o.olho),[bx,by]=M(o.boca),R1=aviso?clamp(e.t/e.T.aviso,0,1):0,vm=aviso&&GL[e.g].corpo;luz(ox,oy,7+R1*16,vm?'#ff2f5c':'#f3efe0',.45+R1*.45);if(e.boca>.3||e.papo>.1)luz(bx,by,16+e.boca*12,'#8a1a2a',.45);
  if(R1>.45){const r=(R1-.45)*44,k=vm?'#ff9fb5':'#ffffff';R(g,ox-r,oy,r*2,1,k);R(g,ox,oy-r*.6,1,r*1.2,k);}
  if(e.g==='lingua'&&e.est==='ataca')linguaV(bx,by,X+f*Math.max(40,pontaLingua(e)),Y-34,t);else if(e.est==='tonto'&&e.cotoco>0)linguaV(bx,by,bx+f*12,by+7,t);
  if(aviso&&e.g==='lingua')for(let i=70;i<CB.lingua;i+=7)if(i/CB.lingua<e.t/e.T.aviso*1.25)R(g,X+f*(i+t*150%7),Y-36,3,1,i%2?'#ff6f8f':'#7a2a3a');
  g.globalAlpha=1;if(e.est==='tonto'){const[kx,ky]=M(o.K);for(let i=0;i<4;i++){const a=t*6+i*1.57;R(g,kx+Math.cos(a)*18,ky-22+Math.sin(a)*4,2,2,'#f3efe0');}}}
function linguaV(x0,y0,x1,y1,t){const L=Math.max(6,Math.abs(x1-x0));for(let i=0;i<L;i++){const u=i/L,w=u>.94?6:lerp(5.4,2.8,u),x=lerp(x0,x1,u),y=lerp(y0,y1,smooth(Math.min(1,u*1.5)))+Math.sin(i*.09-t*26)*3*Math.sin(u*Math.PI);R(g,x,y-w/2,1,w,'#6a1022');R(g,x,y-w/2,1,1,i%9<2?'#ffb0c0':'#d2405c');}}
function desenhaVultoDela(v,cx){const x=v.x-cx,y=chao(v.x),t=amb.t,a=clamp(v.t/.6,0,1),f=pj.x<v.x?-1:1,b=Math.sin(t*1.3+v.x)*1.5,C=['#05060a','#12151d','#2b3440','#6f8a8c'];if(a<=0)return;g.globalAlpha=a;luz(x,y-28,40,'#8fc6c0',.2);
  for(const s of[-1,1]){R(g,x+s*3-1,y-15,3,14,C[2]);R(g,x+s*3-1+(f>0?0:-3),y-2,6,2,C[3]);}
  for(let j=0;j<33;j++){const u=j/33,w=lerp(13,9,u)+(j>26?3-(j-26)*.6:0);for(let i=-w/2;i<w/2;i++)R(g,x+i+b*u,y-12-j,1,1,i*f>w/2-1.6?C[3]:i*f>1?C[1]:C[0]);}const bl=v.ver?39:20;for(const s of[-1,1]){for(let j=0;j<bl;j++)R(g,x+s*(6+j*(v.ver?.14:.06))+b*.8*(1-j/bl)-1,y-41+j,2.4,1,v.ver&&j>18||s===f?C[2]:C[0]);if(v.ver)for(const d of[-3,0,3])R(g,x+s*11.5+d-1,y-3+Math.abs(d)*.4,1,4,C[3]);}
  for(let j=-5;j<=5;j++){const l=Math.sqrt(25-j*j)*1.7;R(g,x-l/2+b+f*1.5,y-50+j,l,1,C[0]);R(g,x+b+f*1.5+(f>0?l/2-1:-l/2),y-50+j,1,1,C[3]);}for(let j=0;j<13;j++)R(g,x+b-f*(2+j*.14)-2,y-54+j,4,1,C[0]);      // cabeça baixa, sem rosto
  const q=(v.t+v.fala)%2.8;if(v.t>.3&&q<1.9){g.globalAlpha=a*clamp(Math.min(q*3,(1.9-q)*2),0,1)*.95;textoS(g,v.texto,x,y-78-q*4,'#cfe6e0',1,.5);}
  g.globalAlpha=1;}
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
  dentes:(v=1,lado=0)=>{for(let i=0;i<7;i++){const a=i*.055+rand(.015);tom('square',rand(1500,2300),rand(700,900),.02,.05*v,a);chiado(.018,.16*v,'bandpass',3200,1800,a);}},
  pata:()=>{tom('sine',120,48,.14,.3);chiado(.09,.16,'lowpass',700,200);tom('square',900,400,.02,.03,.03);},
  berro:()=>{for(const[f,v,a]of[[520,.06,0],[392,.07,.05],[311,.07,.02],[660,.035,.1],[98,.16,0]]){tom('sawtooth',f*rand(.97,1.03),f*.52,1.2,v,a);tom('sawtooth',f*1.013,f*.5,1.25,v*.6,a+.02);}chiado(1.1,.22,'bandpass',1500,380);tom('sine',66,34,1.3,.36);},
  lambe:()=>{chiado(.2,.4,'bandpass',420,2600);tom('sawtooth',190,620,.18,.12);},
  engole:()=>{for(let i=0;i<4;i++){tom('sine',150+i*12,80,.1,.22,i*.14);chiado(.07,.1,'lowpass',500,200,i*.14);}},
  vozes:(k=1)=>{const f=rand(250,330)*k;[1,2.02,3.1].forEach((m,i)=>tom('triangle',f*m,f*m*.82,.8,.045/(i+1),.02*i));chiado(.7,.05,'bandpass',1300*k,700*k);}});
