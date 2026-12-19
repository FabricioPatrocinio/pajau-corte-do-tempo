// Capataz, chefe do capítulo 5: parece um guindaste de obra até se ver que tem pernas. É dele a luz reta dos capítulos 3 e 4.
// Esboço aprovado pelo usuário em 2026-12-19. Nome, luta e cena de entrada são proposta.
// mira = a luz trava onde você está: saia · risca = a luz varre o chão: suma através dela ou esteja no alto · pisa = a pata prende: bata nela
// Os andaimes da praça levam à lança (piso LANCA): lá em cima se bate na lente, até ele sacudir. Esforço cheio: as pernas dobram e a lente desce ao chão.
'use strict';
const CAPATAZ='CAPATAZ',CZ={hub:108,mastro:144,lanca:[26,212],tras:84,anda:42,preso:[3.3,2.6],tonto:4.8,sacode:6,cansa:7,onda:200,cai:66,passo:30};
TIPOS.capataz={hp:170,vel:0,perto:0,corpo:20,alt:26,aviso:1,ativo:.2,rec:.8,espera:[.6,1.1],chefe:true,frio:true};
Object.assign(GL,{mira:{aviso:1.2,ativo:.34,rec:.6},risca:{aviso:1.15,ativo:1.5,rec:.7},pisa:{aviso:1.05,ativo:.13,rec:.6}});
Object.assign(ARENAS,{5:{a:C5.pa,b:C5.pb,gatilho:1e9,cai:CAP5+3130}});
const CASA_PES=[-72,-30,34,76],OBRA=['#0d1216','#252c30','#4a4f46','#8a7f55','#c9c39a'];
const cp={x:0,gy:0,f:-1,v:-1,lo:150,cabo:0,pe:[],luz:0,feixe:0,treme:0,golpes:0,noAlto:0,rot:0,de:0,alvo:0,chama:0,quente:0};
const LANCA={x0:1e9,x1:1e9,y:0};PLAT.push(LANCA);
const lancaZ=()=>CZ.hub+CZ.mastro-cp.gy,lenteX=()=>cp.x+cp.v*cp.lo,lenteZ=()=>lancaZ()-16-cp.cabo;
function zeraCapataz(){Object.assign(cp,{x:ARENAS[5].cai,gy:22,f:-1,v:-1,lo:150,cabo:0,luz:0,feixe:0,treme:0,golpes:0,noAlto:0,rot:0,solta:0,chama:0,pe:CASA_PES.map(o=>({x:ARENAS[5].cai+o,z:0,t:1,de:0,para:0}))});LANCA.x0=LANCA.x1=1e9;}
function nasceCapataz(){const i=inimigos.findIndex(e=>e.tipo==='capataz');if(i>=0)inimigos.splice(i,1);const e=chefe.e=nasce('capataz',cp.x);e.T={...TIPOS.capataz};e.g='mira';e.p={...POSE.cruz};e.oco=true;e.z=-500;inimigos.push(e);Object.assign(chefe,{fase:1,postura:0,ultimo:'',hpL:1});chefe.espadas.length=chefe.fogos.length=0;rachas.length=0;return e;}
function comecaCapataz(de=1){hist.chefe='luta';hist.cena='livre';hist.trava=false;hist.silencio=false;chefe.viu=hist.cap;chefe.titulo=0;cp.luz=1;cp.gy=0;cp.feixe=0;if(!chefe.e||!inimigos.includes(chefe.e))nasceCapataz();Object.assign(chefe.e,{est:'livre',t:0,esp:de});}
function voltaAoCapataz(){for(let i=inimigos.length-1;i>=0;i--)if(inimigos[i].solta5)inimigos.splice(i,1);zeraCapataz();nasceCapataz();comecaCapataz(1.8);}

// ---------- entrada: a obra acende sozinha ----------
const DC={luz:.8,corre:2,corta:3.9,pes:[5.2,5.7,6.2,6.7],ergue:7.1,vira:8.1,fim:9.6};
function comecaChega(){Object.assign(hist,{cena:'chega',t:jaViu()?DC.ergue-.3:0,trava:true,chefe:'queda',silencio:true});chefe.feitos.clear();legendas.length=0;balao=null;pj.vx=0;pj.f=1;for(const k in fila)fila[k]=0;if(jaViu())for(const k of['a','b','c','p0','p1','p2','p3'])chefe.feitos.add(k);nasceCapataz();}
function passoChega(dt){const t=hist.t,uma=(id,q,f)=>{if(hist.t>=q&&!chefe.feitos.has(id)){chefe.feitos.add(id);f();}};pj.vx=0;if(pj.hp>0&&t>.3)pj.est='livre';pj.f=1;
  uma('a',DC.luz,()=>{sfx.farol();vibra([0,.2,.4,.2]);});cp.luz=lerp(cp.luz,t>DC.luz?1:0,dt*7);
  if(t>DC.corre&&t<DC.corta-.3){cp.lo=lerp(cp.lo,206,1-Math.pow(.2,dt));if(Math.random()<dt*9)sfx.pataDeFerro();}uma('b',DC.corre,()=>sfx.rangeFerro());
  uma('c',DC.corta,()=>{cp.feixe=.5;soltaFeixe(lenteX(),PISTA);fx.para=.06;});
  DC.pes.forEach((q,i)=>{const k=clamp((t-q+.45)/.45,0,1);if(t>q-.45&&t<q+.1)cp.pe[i].z=Math.sin(k*Math.PI)*46;uma('p'+i,q,()=>{cp.pe[i].z=0;pisaFundo(cp.pe[i].x,.55);});});
  uma('e',DC.ergue,()=>{sfx.urroDeFerro();vibra([0,.7,.7,1]);});if(t>DC.ergue)cp.gy=22*(1-smooth((t-DC.ergue)/.9));
  uma('v',DC.vira,()=>{fx.treme=9;sfx.alarme(.35);vibra([0,.9,.8,.5]);});cp.feixe=Math.max(0,cp.feixe-dt*1.8);posaCapataz(chefe.e,dt);if(t>DC.fim)comecaCapataz();}
aoApertar.push(c=>{if(hist.cena!=='chega'||!jaViu()||hist.t<DC.ergue||['KeyF','KeyM'].includes(c))return;for(const p of cp.pe)p.z=0;fx.lento=0;comecaCapataz();});
function pisaFundo(x,f){sfx.abalo(.5+f*.45);sfx.lataria(.35*f);vibra([0,f,f*.8,.28],[.32,.4*f,.2,.2]);fx.treme=Math.max(fx.treme,5+f*8);fx.para=Math.max(fx.para,.03+f*.06);fx.ondas.push({x,y:PISTA,r:70,l:.4,L:.4,c:'#cbd5d2',ach:.2});for(let i=0;i<40*f;i++){const a=-rand(.1,3.04),v=rand(50,310)*f;solta(x+rand(-12,12),PISTA-2,Math.cos(a)*v,Math.sin(a)*v*.8,rand(.3,.9),PO,{g:480,s:i%3?2:3});}}

// ---------- dano ----------
const naLanca=()=>pj.z>170&&hist.cap===5;
function fereCapataz(e,{dano,dir,forca}){if(hist.chefe!=='luta'||e.est==='vira')return false;const R5=ultAtiva(),aberto=e.est==='tonto',alto=naLanca()&&!aberto;if(e.est!=='crava'&&!aberto&&!R5&&!alto)return false;if(!R5&&!aberto&&e.est==='sacode')return false;
  const d=dano*(R5?1.5:1)*(aberto?1.6:R5?1:alto?1.5:.6);e.hp-=d;e.branco=.06;cp.treme=.18;impacto(e.x,meioY(e),dir>0?0:Math.PI,forca,TOM.pajau);toca('impacto',.75);sfx.peso();aco(260,.05,1.1);bate(.05+(forca>=2?.03:0),1.5+forca,dir);somaEstilo(8+forca*5);
  for(let i=0;i<6+d*2;i++)solta(e.x+rand(-10,10),meioY(e)+rand(-10,10),dir*rand(20,190),rand(-150,30),rand(.2,.7),FAISCA,{g:380,risco:i%2,s:i%2?1:2});
  if(e.hp<=0){rachas.length=0;cp.feixe=0;morreChefe(e,dir);return true;}if(viraNaHora(e))return true;
  if(!aberto&&!R5&&dano>0){chefe.postura+=alto?d*4+3:d*9+forca*2.4;if(alto)cp.golpes++;if(chefe.postura>=100)dobraCapataz(e);else if(alto&&cp.golpes>=CZ.sacode)sacodeLanca(e);}return true;}
function caiDaLanca(v){if(pj.z>90&&pj.est!=='morto'){pj.piso=null;pj.vz=v;pj.vx=(pj.x<cp.x?-1:1)*190;}}
function dobraCapataz(e){chefe.postura=0;cp.golpes=0;rachas.length=0;cp.feixe=0;Object.assign(e,{est:'tonto',t:0,dobro:false,bateu:false});sfx.urroDeFerro();sfx.perfeita();sfx.lataria(1);vibra([0,.9,.8,.5],[.6,1,.9,.5]);fx.lento=.9;grito('AS PERNAS DOBRARAM','#9fe3ee');feito('capataz1');caiDaLanca(120);}
function sacodeLanca(e){cp.golpes=0;cp.noAlto=0;cp.feixe=0;Object.assign(e,{est:'sacode',t:0,dobro:false});sfx.urroDeFerro();sfx.lataria(.7);fx.treme=8;vibra([0,.8,.8,.4]);caiDaLanca(200);}
VIRADAS.capataz=e=>{chefe.fase=2;chefe.postura=0;rachas.length=0;cp.feixe=0;Object.assign(e,{est:'vira',t:0,dobro:false});sfx.urroDeFerro();sfx.alarme(.6);sfx.trovao(.7);vibra([0,1,.9,.8],[.9,.7,.5,.5]);fx.treme=14;fx.lento=1;grito('ELE CHAMOU OUTRA','#9fe3ee');caiDaLanca(170);chamaMaquina();};
// as outras obedecem a ele: uma por vez, cai do alto. A luz dele também corta a máquina
function chamaMaquina(){if(inimigos.some(e=>e.solta5&&vivo(e)))return;const lado=pj.x<(ARENA.a+ARENA.b)/2?1:-1,e=nasce('maquina',lado>0?ARENA.b-60:ARENA.a+60);Object.assign(e,{z:320,vz:-60,f:-lado,solta5:true,esp:1.6});inimigos.push(e);cp.chama=0;sfx.zumbe();}

// ---------- luta ----------
function escolheCapataz(px){const F2=chefe.fase===2,perto=Math.abs(px-cp.x)<185,l=[['pisa',perto?5:0],['mira',3.2],['risca',F2?2.8:2]].map(([n,p])=>[n,n===chefe.ultimo?p*(n==='pisa'?.6:.2):p]);let s=rand(l.reduce((a,[,p])=>a+p,0));for(const[n,p]of l)if((s-=p)<=0)return n;return'mira';}
const pataDaFrente=px=>{let b=0,d=1e9;cp.pe.forEach((p,i)=>{const o=Math.abs(p.x-px);if(o<d){d=o;b=i;}});return b;};
function passoCapataz(e,dt){if(e.est==='morto'){mataCapataz(e,dt);return;}if(hist.chefe!=='luta')return;const F2=chefe.fase===2,px=clamp(pj.x,ARENA.a+12,ARENA.b-12),vaiLente=(x,v)=>{const lo=clamp((x-cp.x)*cp.f,CZ.lanca[0]+8,CZ.lanca[1]-6);cp.lo=lerp(cp.lo,lo,1-Math.pow(v,dt));};
  chefe.titulo+=dt;if(e.est!=='crava')chefe.postura=Math.max(0,chefe.postura-dt*1.4);cp.feixe=Math.max(0,cp.feixe-dt*4);
  cp.noAlto=naLanca()&&pj.piso===LANCA?cp.noAlto+dt:Math.max(0,cp.noAlto-dt*2);if(cp.noAlto>CZ.cansa&&!['tonto','vira','sacode'].includes(e.est))sacodeLanca(e);
  if(F2&&!inimigos.some(o=>o.solta5&&vivo(o))&&(cp.chama+=dt)>22)chamaMaquina();
  if(e.est==='livre'){const d=px-cp.x,quer=Math.abs(d)>200?Math.sign(d):Math.abs(d)<60?-Math.sign(d||1)*.8:0,x=cp.x;cp.x=clamp(cp.x+quer*CZ.anda*(F2?1.35:1)*dt,ARENA.a+165,ARENA.b-165);cp.anda=cp.x-x;if((px-cp.x)*cp.f<-14)cp.f*=-1,sfx.rangeFerro();vaiLente(px,.2);e.esp-=dt;if(e.esp<=0&&pj.hp>0&&!ultAtiva())comecaGolpe5(e,naLanca()?'mira':escolheCapataz(px),px);}
  else if(e.est==='aviso'){const k=e.t/e.T.aviso;cp.anda=0;
    if(e.g==='mira'){if((px-cp.x)*cp.f<-20&&k<.4)cp.f*=-1;if(k<.66)vaiLente(px,.0025);}
    else if(e.g==='risca')vaiLente(cp.x+cp.f*(e.fora?CZ.lanca[1]:CZ.lanca[0]),.01);
    else{const p=cp.pe[cp.pata];p.t=1;if(k<.74){cp.alvo=lerp(cp.alvo,clamp(px,ARENA.a+20,ARENA.b-20),1-Math.pow(.02,dt));const o=cp.alvo-cp.x;if(Math.abs(o)>112)cp.x=clamp(cp.x+Math.sign(o)*Math.min(Math.abs(o)-112,150*dt),ARENA.a+120,ARENA.b-120);}p.x=lerp(p.x,cp.alvo,1-Math.pow(.004,dt));p.z=96*smooth(k/.5);}
    if(e.t>=e.T.aviso){e.est='ataca';e.t=0;e.bateu=false;cp.de=cp.lo;if(e.g==='mira'){cp.feixe=1;soltaFeixe(lenteX(),PISTA);}else if(e.g==='risca'){cp.feixe=1;sfx.raioReto();sfx.raioLongo();}else cp.deZ=cp.pe[cp.pata].z;}}
  else if(e.est==='ataca'){
    if(e.g==='mira'){cp.feixe=Math.max(cp.feixe,1-smooth(e.t/e.T.ativo));if(!e.bateu&&e.t<.22&&Math.abs(pj.x-lenteX())<14&&pj.z<lenteZ()-20&&fereHeroi(pj.x<lenteX()?-1:1))e.bateu=true;if(hist.chefe!=='luta')return;if(e.t>=e.T.ativo)repete(e,'mira',F2?2:0,px,.62);}
    else if(e.g==='risca'){const k=clamp(e.t/e.T.ativo,0,1);cp.lo=lerp(cp.de,e.fora?CZ.lanca[0]:CZ.lanca[1],smooth(k));cp.feixe=1;const x=lenteX();fx.treme=Math.max(fx.treme,2.4);vibraSempre(.3,.5);
        if(!cortes5.length||Math.abs(cortes5[cortes5.length-1].x-x)>9)cortes5.push({x,y:PISTA,t:4});for(let i=0;i<2;i++)solta(x,PISTA-2,rand(-140,140),rand(-190,-30),rand(.2,.6),['#ffffff','#ffd9a0','#c7794a'],{g:420,risco:1});
        for(const o of inimigos)if(o.solta5&&vivo(o)&&Math.abs(o.x-x)<16)fere(o,{dano:99,dir:1,ang:Math.PI/2,forca:2,mudo:true,para:0});
        if(!e.bateu&&Math.abs(pj.x-x)<12&&pj.z<lenteZ()-20&&fereHeroi(pj.x<x?-1:1))e.bateu=true;if(hist.chefe!=='luta')return;if(k>=1)repete(e,'risca',F2?1:0,px,.5);}
    else{const p=cp.pe[cp.pata];p.z=Math.max(0,cp.deZ*(1-Math.pow(e.t/e.T.ativo,2)));if(e.t>=e.T.ativo){p.z=0;pisaFundo(p.x,1);if(Math.abs(pj.x-p.x)<26&&pj.z<60)fereHeroi(pj.x<p.x?-1:1);if(hist.chefe!=='luta')return;if(F2)for(const d of[-1,1])rachas.push({x:p.x+d*22,d,r:0});e.est='crava';e.t=0;}}}
  else if(e.est==='crava'){cp.anda=0;vaiLente(px,.4);if(e.t>CZ.preso[F2?1:0]){e.est='livre';e.t=0;e.esp=F2?rand(.2,.5):rand(.4,.8);sfx.rangeFerro();}}
  else if(e.est==='rec'){if(e.t>=e.T.rec){e.est='livre';e.t=0;e.esp=F2?rand(.2,.5):rand(.4,.9);}}
  else if(e.est==='sacode'){cp.v=cp.f*Math.cos(Math.min(1,e.t/.8)*Math.PI*2);if(e.t>.8){cp.v=cp.f;e.est='livre';e.t=0;e.esp=.7;}}
  else if(e.est==='tonto'){if(!e.bateu&&e.t>.45){e.bateu=true;pisaFundo(cp.x,1);}if(e.t>CZ.tonto){e.est='livre';e.t=0;e.esp=.8;sfx.rangeFerro();}}
  else if(e.est==='vira'){if(e.t>1.7)comecaGolpe5(e,'risca',px);}
  // onde ele pode ser ferido agora; fora disso fica fora de alcance, e só o R o acha
  const ab=e.est==='tonto',alto=naLanca()&&!ab&&e.est!=='sacode';e.oco=!(ab||alto||e.est==='crava');if(ab){e.x=lenteX();e.z=0;}else if(alto){e.x=lenteX();e.z=lancaZ()-4;}else if(e.est==='crava'){e.x=cp.pe[cp.pata].x;e.z=0;}else{e.x=cp.x;e.z=-500;}
  passoRachas(dt,true);posaCapataz(e,dt);}
function comecaGolpe5(e,g1,px){meta(e,g1);if(chefe.fase===2)e.T.aviso*=.86;cp.pata=pataDaFrente(px);cp.alvo=cp.pe[cp.pata].x;e.fora=(px-cp.x)*cp.f>120||rand()<.5;e.vezes=0;if(g1==='pisa')sfx.rangeFerro();else sfx.zumbe();}
// fase 2: o mesmo golpe volta, mais rápido. A risca volta pelo caminho que fez
function repete(e,g1,n,px,f){if((e.vezes||0)<n){const v=(e.vezes||0)+1,fora=!e.fora;meta(e,g1);e.vezes=v;e.fora=fora;e.T.aviso*=f;sfx.zumbe();}else{e.vezes=0;e.est='rec';e.t=0;}}
// pés que andam sozinhos: cada um tem seu lugar; passa quando fica para trás
function posaCapataz(e,dt){const caido=['tonto','cai','preso'].includes(e.est),cena=hist.cena==='chega';cp.treme=Math.max(0,cp.treme-dt);if(e.est!=='sacode')cp.v=clamp(cp.v+Math.sign(cp.f-cp.v)*Math.min(Math.abs(cp.f-cp.v),dt*3.4),-1,1);
  if(!cena){cp.gy=lerp(cp.gy,caido?CZ.cai:0,1-Math.pow(caido?.002:.08,dt));cp.cabo=lerp(cp.cabo,caido?lancaZ()-16-20:0,1-Math.pow(caido?.004:.05,dt));}
  const preso=i=>['aviso','ataca','crava'].includes(e.est)&&e.g==='pisa'&&i===cp.pata;
  if(!cena)cp.pe.forEach((p,i)=>{if(preso(i))return;const casa=cp.x+CASA_PES[i]*(caido?1.25:1);if(p.t>=1){p.z=Math.max(0,p.z-dt*300);if(Math.abs(casa-p.x)>(caido?6:CZ.passo)&&!cp.pe.some((o,j)=>j!==i&&o.t<1)){p.t=0;p.de=p.x;p.para=casa+Math.sign(casa-p.x)*(caido?0:16);}}else{p.t=Math.min(1,p.t+dt/.36);p.x=lerp(p.de,p.para,smooth(p.t));p.z=Math.sin(p.t*Math.PI)*20;if(p.t>=1){p.z=0;if(hist.chefe==='luta'){sfx.abalo(.22);sfx.pataDeFerro();vibra([0,.22,.2,.08]);fx.treme=Math.max(fx.treme,2);poeira(p.x,PISTA,4);}}}});
  const anda=Math.abs(cp.v)>.9&&['luta'].includes(hist.chefe)&&!caido&&e.est!=='sacode';if(anda){const a=cp.x+cp.f*CZ.lanca[0],b=cp.x+cp.f*CZ.lanca[1];Object.assign(LANCA,{x0:Math.min(a,b),x1:Math.max(a,b),y:PISTA-lancaZ()});if(pj.piso===LANCA&&cp.anda)pj.x+=cp.anda;}else LANCA.x0=LANCA.x1=1e9;
  if(caido&&hist.chefe!=='luta'){e.x=hist.cena==='apaga'?lenteX():e.x;e.z=0;}}
const pregoCapataz=(e,i)=>{const p=i<2?[cp.pe[i?3:0].x,PISTA-30]:i===2?[cp.x,PISTA-CZ.hub+cp.gy]:[lenteX(),PISTA-lenteZ()];return{x:p[0],y:p[1],ang:Math.PI/2+(i%2?1:-1)*.42};};
// morte: a lança se solta e cai apoiada na base; depois o mastro tomba para trás. Os dois ficam na praça
function mataCapataz(e,dt){cp.luz=Math.max(0,cp.luz-dt*.8);LANCA.x0=LANCA.x1=1e9;if(cp.solta<1){const a=cp.solta;cp.solta=Math.min(1,Math.pow(Math.max(0,e.t-.15)/.95,2));if(cp.solta>=1&&a<1){pisaFundo(cp.x+cp.f*170,.9);sfx.lataria(1);}}if(cp.rot<1.46){const a=cp.rot;cp.rot=Math.min(1.46,Math.pow(Math.max(0,e.t-1.2),2.3)*.17);fx.treme=Math.max(fx.treme,cp.rot*5);if(Math.random()<dt*5)sfx.lataria(.4);if(cp.rot>=1.46&&a<1.46){const x=cp.x-cp.f*130;for(const d of[0,60,-60])pisaFundo(x+d,1);sfx.trovao(.8);for(let i=0;i<90;i++)solta(x+rand(-130,130),PISTA-rand(8),rand(-60,60),rand(-120,-10),rand(.8,2),PO,{g:60,s:3,onda:10});}}}
CHEFOES.capataz={nome:CAPATAZ,sub:'O QUE MANDA CORTAR',passo:passoCapataz,posa:posaCapataz,fere:fereCapataz,desenha:()=>{},prego:pregoCapataz,alto:0,tonto:CZ.tonto,sangue:FAISCA};
INTERROGA.capataz=[];SUPLICA.capataz=[];
DICAS.push([C5.pa,C5.pb,'capataz1','QUANDO A PATA PRENDER, BATA NELA. OU SUBA PELO ANDAIME ATÉ A LANÇA',()=>hist.chefe==='luta'&&['crava','livre'].includes(chefe.e?.est)&&chefe.titulo>3.4],[C5.pa,C5.pb,'capataz2','ATRAVESSE A LUZ COM O TELEPORTE',()=>hist.chefe==='luta'&&chefe.e?.g==='risca'&&['aviso','ataca'].includes(chefe.e.est)]);

// ---------- desenho ----------
const DZ={coxa:null,canela:null,mastro:null,lanca:null,longe:null};
function trelica(q,x0,y0,x1,y1,w0,w1,p){const D=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/D,uy=(y1-y0)/D;for(let d=0,s=1;d<D-1;d+=p,s=-s){const e=Math.min(D,d+p),a=lerp(w0,w1,d/D),b=lerp(w0,w1,e/D);linha(q,x0+ux*d-uy*a*s,y0+uy*d+ux*a*s,x0+ux*e+uy*b*s,y0+uy*e-ux*b*s,OBRA[2],1);linha(q,x0+ux*d+uy*a*s,y0+uy*d-ux*a*s,x0+ux*e-uy*b*s,y0+uy*e+ux*b*s,OBRA[1],1);}
  for(const s of[-1,1]){linha(q,x0-uy*w0*s,y0+ux*w0*s,x1-uy*w1*s,y1+ux*w1*s,OBRA[0],3);for(let i=0;i<D;i++){const u=i/D,w=lerp(w0,w1,u),X=x0+ux*i-uy*w*s,Y=y0+uy*i+ux*w*s,v=n5(i/5,s*9+w0);R(q,X+1,Y+1,1,1,v>.72?'#5c3a28':v<.5?OBRA[2]:OBRA[3]);if(s*(ux>.5?-1:uy)>0&&v>.35)R(q,X+(ux>.5?0:1),Y,1,1,OBRA[4]);}}}
function chapa(q,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=n5((x+i+300)/2.2,(y+300)/9+j/16),u=j/h;R(q,x+i,y+j,1,1,j<1||i<1?OBRA[4]:i>w-3||j>h-3?OBRA[0]:v>.6+.3*(1-u)?'#5c3a28':u>.72?OBRA[1]:v<.4?OBRA[2]:OBRA[3]);}}
function fazCapataz(){DZ.coxa=peca([0,0],[62,0],12,q=>trelica(q,0,0,62,0,6,4.5,9));DZ.canela=peca([0,0],[96,0],12,q=>{trelica(q,0,0,94,0,4.5,1.6,9);R(q,90,-3,8,6,OBRA[0]);});
  const[c,q]=novo(130,220);q.translate(65,170);trelica(q,0,0,0,-CZ.mastro,8,7,13);chapa(q,-18,-9,37,21);for(let i=0;i<5;i++)R(q,-15+i*7,4,4,5,i%2?OBRA[0]:'#c9b25a');chapa(q,-13,-CZ.mastro-5,26,17);
  // cabine: vidro quebrado, banco vazio. Ninguém dirige
  chapa(q,9,-CZ.mastro+13,22,24);R(q,12,-CZ.mastro+17,16,13,'#0b1014');for(let k=0;k<11;k++)R(q,13+k,-CZ.mastro+18+k,2,1,k%4?'#42525a':'#a5b2b8');DZ.mastro=c;
  const[d,p]=novo(340,70);p.translate(110,50);trelica(p,0,0,CZ.lanca[1]+6,-2,6,4,13);trelica(p,0,0,-CZ.tras,1,6,5,13);chapa(p,-CZ.tras-4,-2,28,24);linha(p,0,-6,0,-38,OBRA[0],4);linha(p,1,-6,1,-38,OBRA[3]);linha(p,0,-38,150,-7,OBRA[0],2);linha(p,0,-39,150,-8,OBRA[2]);linha(p,0,-38,-74,-5,OBRA[0],2);for(let i=CZ.lanca[0];i<CZ.lanca[1];i++){R(p,i,-6,1,1,'#f0f6ea');R(p,i,-5,1,1,OBRA[4]);}texto(p,'07',-CZ.tras+10,6,OBRA[0],1,.5);DZ.lanca=d;}
function pintaCapataz(q,cx,s){if(!DZ.coxa)fazCapataz();const X=Math.round(s.x-cx+(s.treme>0?rand(-1.5,1.5):0)),Y=Math.round(PISTA-CZ.hub+s.gy),perna=(i)=>{const p=s.pe[i],d=CASA_PES[i]<0?-1:1,A=[X+d*(i===0||i===3?13:7),Y+4],F=[p.x-cx,PISTA+1-p.z],J=dobra(A,F,62,96,-d);poe(q,DZ.coxa,A,J);poe(q,DZ.canela,J,alcanca(J,F,96));bola(q,Math.round(J[0]),Math.round(J[1]),5,OBRA);R(q,F[0]-9,F[1]-5,18,5,OBRA[0]);R(q,F[0]-9,F[1]-5,18,1,OBRA[4]);R(q,F[0]-6,F[1]-9,12,4,OBRA[1]);};
  perna(1);perna(2);q.save();q.translate(X,Y);if(s.rot)q.rotate(-s.f*s.rot);q.drawImage(DZ.mastro,-65,-170);if(s.solta){q.restore();q.save();q.translate(X,Y);}q.save();q.translate(0,lerp(-CZ.mastro+1,-14,s.solta||0));if(s.solta)q.rotate(-s.f*.2*s.solta);const v=Math.abs(s.v)<.06?.06*Math.sign(s.v||1):s.v;q.scale(v,1);q.drawImage(DZ.lanca,-110,-50);q.restore();
  if(!s.solta){   // carrinho da lente, cabo e olho
  const lx=s.v*s.lo,ly=-CZ.mastro+9;R(q,lx-10,ly-6,21,9,OBRA[0]);R(q,lx-10,ly-6,21,1,OBRA[4]);if(s.cabo>2){for(const o of[-3,3])R(q,lx+o,ly+3,1,s.cabo,OBRA[4]);}const yy=ly+3+s.cabo;R(q,lx-7,yy,15,8,OBRA[0]);R(q,lx-7,yy,15,1,OBRA[3]);R(q,lx-5,yy+8,11,3,OBRA[1]);R(q,lx-3,yy+8,7,3,s.luz>.4?FRIA[1]:'#2e3a40');if(s.luz>.4)R(q,lx-1,yy+9,3,1,'#ffffff');s.olho=[X+lx,Y+yy+9];}
  q.restore();perna(0);perna(3);return s.olho;}
const CP2={c:null,q:null};
function desenhaCapataz(cx){if(hist.cap!==5||!cp.pe.length)return;const x=cp.x-cx,e=chefe.e;if(x<-420||x>W+420)return;for(const p of cp.pe){const k=clamp(1-p.z/120,.3,1);g.globalAlpha=.55;R(g,p.x-cx-15*k,PISTA+1,30*k,3,'#07090b');g.globalAlpha=1;}
  const caido=hist.chefe==='vencido'||e?.est==='morto';const[lx,ly]=pintaCapataz(g,cx,cp);if(caido)return;
  const br=e?.branco>0,k=cp.luz,av=e?.est==='aviso'&&e.g!=='pisa'?clamp(e.t/e.T.aviso,0,1):0;luz(lx,ly,20+av*22+(chefe.fase===2&&hist.chefe==='luta'?6:0),FRIA[3],k*(.7+av*.3));luz(lx,ly,8+av*8,FRIA[2],k);if(br)luz(e.x-cx,meioY(e),56,'#ffffff',.6);
  if(hist.chefe==='nada')luz(x,PISTA-CZ.hub,60,FRIA[3],.05);}
function desenhaCapatazFrente(cx){const e=chefe.e;if(!e||e.tipo!=='capataz'||hist.chefe==='vencido')return;const X=Math.round(lenteX()-cx),y0=PISTA-lenteZ()+12,t=amb.t;
  if(cp.feixe>.02)colunaDeLuz(X,y0,PISTA+1,cp.feixe);
  for(const q of rachas){const x=q.x-cx;for(let i=-9;i<=9;i++){const h=(1-Math.abs(i)/10)*15*(.8+.2*Math.sin(t*30+i));R(g,x+i,PISTA+1-h,1,h,i*q.d>3?'#cbd5d2':i%3?'#363f47':'#66717a');}}
  if(hist.chefe!=='luta')return;const k=clamp(e.t/e.T.aviso,0,1);
  if(e.est==='aviso'&&e.g==='mira')miraDeLuz(X,y0,PISTA+1,k);
  if(e.est==='aviso'&&e.g==='risca'){miraDeLuz(X,y0,PISTA+1,k*.6);const d=(e.fora?-1:1)*cp.f;for(let i=10;i<188;i+=10)if(i/188<k*1.3)R(g,X+d*(i+t*90%10),PISTA-3,6,2,k>.75?'#ffffff':'#ff6f8f');}
  if(e.est==='aviso'&&e.g==='pisa'){const x=cp.alvo-cx,r=lerp(46,24,k);g.globalAlpha=.3+.35*k;R(g,x-r*.8,PISTA+1,r*1.6,4,'#07090b');g.globalAlpha=1;for(let i=0;i<36;i++){const a=i/36*TAU;R(g,x+Math.cos(a)*r,PISTA+2+Math.sin(a)*r*.14,2,1,k>.74?'#ffffff':'#ff6f8f');}}
  if(e.est==='crava')luz(e.x-cx,PISTA-20,38,FRIA[2],.35+.2*Math.sin(t*8));if(naLanca()&&!e.oco)luz(X,y0-8,30,FRIA[2],.5+.25*Math.sin(t*8));}
// a mesma figura, pequena e apagada, andando entre os prédios do fundo
function desenhaLonge5(x,b,u){if(!DZ.longe){const[c,q]=novo(420,400);q.translate(0,90);pintaCapataz(q,0,{x:230,gy:0,f:-1,v:-1,lo:150,cabo:0,luz:0,rot:0,treme:0,pe:CASA_PES.map(o=>({x:230+o,z:0}))});q.globalCompositeOperation='source-atop';q.globalAlpha=.82;R(q,0,-90,420,400,'#10171b');DZ.longe=c;}
  const E=1.12,passo=u>0?Math.abs(Math.sin(u*2.4))*2:0;g.drawImage(DZ.longe,Math.round(x-230*E),Math.round(b-(PISTA+90)*E-passo),Math.round(420*E),Math.round(400*E));const lx=x-150*E,ly=b-passo-(CZ.hub+CZ.mastro-20)*E;luz(lx,ly,26,FRIA[3],.35+clamp(u,0,1)*.5);R(g,lx-1,ly,3,2,FRIA[1]);}

// ---------- música e som ----------
// máquina que insiste: a caçada do Serafim, com batida de bate-estaca e ferro. Quando as pernas dobram, a orquestra vira
function musicaCapataz(t,i){if(chefe.e?.est==='tonto'){musicaVirada(t,i,COLOSSO.vira);return COLOSSO.vira;}const F2=chefe.fase===2,M=F2?.235:.285;musicaCaca(t,i,M,F2);if(i%6===0)tambao(t,.75);if(i%12===9)metal(33,t,1.1,.06,mus.bus,1500);if(F2&&i%3===1)voz('square',hz(47),t,.04,.028,{at:.004,corte:1300,fim:.03});return M;}
Object.assign(sfx,{urroDeFerro:()=>{sfx.metal(26,4,.8);tom('sawtooth',58,44,1.8,.2);tom('sawtooth',61,46,1.7,.14,.05);tom('square',880,220,1.1,.03);chiado(1.5,.2,'bandpass',900,240);sfx.abalo(.6);},raioLongo:()=>{tom('sawtooth',104,98,1.5,.08);tom('sine',1960,1900,1.5,.03);chiado(1.5,.1,'bandpass',4200,3600);}});
