// Fardo, chefe do capítulo 4: um gigante que carrega nas costas os carros de quem tentou fugir.
// Inspirações pedidas pelo usuário (só a sensação): o tamanho e a escalada de Shadow of the Colossus, a penitência de Blasphemous, cortar o que ele atira como em DMC.
// Ele não se fere de frente. soco = a mão prende na ponte: bata nela ou suba pelo braço até a nuca · varre = pule · carro = corte no ar
// Esforço cheio: ele desaba e a cabeça fica no chão. O corpo (corpo4.js) fica atrás da ponte (desenhaPlano4); o braço que luta e a cabeça caída, na frente.
// Ele tem lado: fd.f é para onde olha. Só um braço luta; o outro nunca solta as correntes dos carros.
'use strict';
const FARDO='FARDO',FD={crava:[3.6,2.8],tonto:4.6,segue:46,braco:104,nuca:212,cai:26,sacode:5,carro:.98,corta:82,onda:210};
TIPOS.fardo={hp:165,vel:0,perto:0,corpo:22,alt:30,aviso:1,ativo:.2,rec:.8,espera:[.6,1.1],chefe:true};
Object.assign(GL,{soco:{aviso:1.2,ativo:.14,rec:.7},varre:{aviso:1.05,ativo:1.15,rec:.8},carro:{aviso:1.15,ativo:.25,rec:1.1}});
Object.assign(ARENAS,{4:{a:C4.pa+30,b:C4.pb-30,gatilho:1e9,cai:15250}});
const PO=['#a39a7a','#6f6d64','#3b3d40'],LATA=['#d8cba2','#8f8768','#6e4029'];
const fd={gx:15250,gy:230,hx:15250,hz:120,f:-1,v:-1,M:[{x:15130,z:8},{x:0,z:0}],p:{...PF.cai},luz:0,golpes:0,treme:0,s:0,de:0,pega:-1,passo:0,anda:0,costas:0};
const ARRASTA=[[124,14,.06,1],[196,16,-.12,0],[168,42,.3,2]].map(([o,z,a,k])=>({o,z,a,k,x:15250+o}));          // os carros que ele puxa
const carrosAr=[],rachas=[],ESCADA=Array.from({length:5},()=>({x0:1e9,x1:1e9,y:0}));PLAT.push(...ESCADA);
const tiraEscada=()=>{for(const p of ESCADA)p.x0=p.x1=1e9;};
function zeraFardo(){Object.assign(fd,{gx:15250,gy:230,hx:15250,hz:120,f:-1,v:-1,luz:0,golpes:0,treme:0,pega:-1,anda:0,costas:0,s:0,p:{...PF.cai}});fd.M[0]={x:15160,z:-260};for(const q of ARRASTA)q.x=fd.gx+q.o;carrosAr.length=rachas.length=0;tiraEscada();}
function nasceFardo(){const i=inimigos.findIndex(e=>e.tipo==='fardo');if(i>=0)inimigos.splice(i,1);const e=chefe.e=nasce('fardo',fd.gx);e.T={...TIPOS.fardo};e.g='soco';e.p={...POSE.cruz};e.oco=true;e.z=-500;inimigos.push(e);Object.assign(chefe,{fase:1,postura:0,ultimo:'',hpL:1});chefe.espadas.length=chefe.fogos.length=0;tiraEscada();carrosAr.length=rachas.length=0;return e;}
function comecaFardo(de=1){hist.chefe='luta';hist.cena='livre';hist.trava=false;hist.silencio=false;chefe.viu=hist.cap;chefe.titulo=0;fd.luz=1;if(!chefe.e||!inimigos.includes(chefe.e))nasceFardo();Object.assign(chefe.e,{est:'livre',t:0,esp:de});}
function voltaAoFardo(){zeraFardo();Object.assign(fd,{gy:0,luz:1,p:{...PF.livre}});fd.M[0]={x:fd.gx-84,z:8};nasceFardo();comecaFardo(1.8);}

// ---------- entrada: o monte de carros atrás da ponte acende os faróis e se levanta ----------
const DF={alarme:.7,olhos:2.3,sobe:4,mao:[5.1,6.2],ruge:7.6,fim:9.6};
function comecaErgue(){Object.assign(hist,{cena:'ergue',t:jaViu()?DF.sobe-.4:0,trava:true,chefe:'queda',silencio:true});chefe.feitos.clear();if(jaViu())for(const k of['a','b','c'])chefe.feitos.add(k);legendas.length=0;balao=null;pj.vx=0;pj.f=fd.gx>pj.x?1:-1;fd.f=fd.v=pj.x<fd.gx?-1:1;for(const k in fila)fila[k]=0;nasceFardo();}
function passoErgue(dt){const t=hist.t,uma=(id,q,f)=>{if(hist.t>=q&&!chefe.feitos.has(id)){chefe.feitos.add(id);f();}};pj.vx=0;if(pj.hp>0&&t>.4)pj.est='livre';pj.f=fd.gx>pj.x?1:-1;
  uma('a',DF.alarme,()=>sfx.alarme(.5));uma('b',DF.olhos,()=>{sfx.farol();vibra([0,.3,.3,.15]);});fd.luz=lerp(fd.luz,t>DF.olhos?1:t>DF.alarme&&(t*5|0)%2?.35:0,dt*9);
  uma('s',DF.sobe,()=>{sfx.abalo(1);sfx.metal(26,6,.8);sfx.lataria(1);vibra([0,.8,.6,2.4]);});if(t>DF.sobe){const k=smooth((t-DF.sobe)/2.9);fd.gy=230*(1-k);if(t<DF.sobe+3){fx.treme=Math.max(fx.treme,4+k*3);if(Math.random()<dt*70)solta(fd.gx+rand(-130,130),PISTA-rand(0,120*k),rand(-20,20),rand(-30,40),rand(.6,1.4),PO,{g:160,s:2});if(Math.random()<dt*3)sfx.lataria(.4);}}
  {const q=DF.mao[0],m=fd.M[0],x=fd.gx+fd.f*96;if(t>q-.9){const k=clamp((t-q+.9)/.9,0,1);m.x=x;m.z=k<.7?lerp(-120,150,smooth(k/.7)):150*(1-Math.pow((k-.7)/.3,2));}uma('m0',q,()=>bateNaPonte(x,.8));uma('m1',DF.mao[1],()=>bateNaPonte(fd.gx-fd.f*30,.6));}
  uma('r',DF.ruge,()=>{sfx.urro();sfx.alarme(.35);vibra([0,1,.9,.9],[.9,.6,.4,.5]);fx.treme=13;fx.ondas.push({x:fd.gx,y:PISTA-FD.nuca,r:220,l:.9,L:.9,c:'#ffe9a0'});});
  passoRachas(dt,false);posaFardo(chefe.e,dt);if(t>DF.fim)comecaFardo();}
aoApertar.push(c=>{if(hist.cena!=='ergue'||!jaViu()||hist.t<DF.sobe||['KeyF','KeyM'].includes(c))return;Object.assign(fd,{gy:0});fd.M[0]={x:fd.gx+fd.f*84,z:8};fx.lento=0;comecaFardo();});
function bateNaPonte(x,f){sfx.abalo(.55+f*.45);sfx.trovao(.3*f);sfx.lataria(.5*f);vibra([0,f,f,.35],[.35,.5*f,.3,.25]);fx.treme=Math.max(fx.treme,7+f*9);fx.para=Math.max(fx.para,.05+f*.06);fx.ondas.push({x,y:PISTA,r:80,l:.45,L:.45,c:'#e4d6a6',ach:.2});sopraCapim(x,240,6);for(let i=0;i<46;i++){const a=-rand(.1,3.04),v=rand(60,340)*f;solta(x+rand(-18,18),PISTA-2,Math.cos(a)*v,Math.sin(a)*v*.8,rand(.35,1),PO,{g:480,s:i%3?2:3});}}

// ---------- dano ----------
const naNuca=e=>e.est==='crava'&&e.z>70;
function fereFardo(e,{dano,dir,forca}){if(hist.chefe!=='luta'||e.est==='vira')return false;const R4=ultAtiva(),aberto=e.est==='tonto',nuca=naNuca(e);if(e.est!=='crava'&&!aberto&&!R4)return false;const d=dano*(R4?1.5:1)*(aberto?1.6:nuca?2.2:R4?1:.5);e.hp-=d;e.branco=.06;fd.treme=.18;
  impacto(e.x,meioY(e),dir>0?0:Math.PI,forca,TOM.pajau);toca('impacto',.75);sfx.peso();sfx.abalo(.12+Math.min(3,forca)*.07);bate(.05+(forca>=2?.03:0),1.5+forca,dir);somaEstilo(8+forca*5);for(let i=0;i<6+d*2;i++)solta(e.x+rand(-12,12),meioY(e)+rand(-12,12),dir*rand(20,170),rand(-140,30),rand(.3,.9),i%3?PO:['#ffffff','#ffe9a0','#c98a45'],{g:340,s:2});
  if(e.hp<=0){tiraEscada();rachas.length=carrosAr.length=0;morreChefe(e,dir);return true;}if(viraNaHora(e))return true;
  if(!aberto&&!R4&&dano>0){chefe.postura+=nuca?d*5+4:d*9+forca*2.4;if(nuca)fd.golpes++;if(chefe.postura>=100)derruba(e);else if(nuca&&fd.golpes>=FD.sacode)sacode(e);}return true;}
function derruba(e){chefe.postura=0;tiraEscada();rachas.length=0;Object.assign(e,{est:'tonto',t:0,dobro:false});fd.pega=-1;sfx.urro();sfx.perfeita();sfx.metal(30,4,.6);vibra([0,.9,.8,.5],[.6,1,.9,.5]);fx.lento=.9;grito('ELE CAIU DE JOELHOS','#ffd68c');feito('fardo1');e.bateu=false;if(pj.z>60){pj.piso=null;pj.vx=(pj.x<fd.gx?-1:1)*120;}}
function sacode(e){fd.golpes=0;tiraEscada();Object.assign(e,{est:'sacode',t:0});sfx.urro();sfx.lataria(.8);fx.treme=8;vibra([0,.8,.8,.4]);if(pj.z>50){pj.piso=null;pj.vz=190;pj.vx=(pj.x<fd.gx?-1:1)*230;pj.est='livre';}}
VIRADAS.fardo=e=>{chefe.fase=2;chefe.postura=0;tiraEscada();rachas.length=0;fd.pega=-1;Object.assign(e,{est:'vira',t:0,dobro:false});sfx.urro();sfx.alarme(.6);sfx.metal(27,5,.9);sfx.abalo(1);vibra([0,1,.9,.8],[.9,.7,.5,.5]);fx.treme=14;fx.lento=1;grito('ELE NÃO SOLTA NINGUÉM','#ffe9a0');if(pj.z>50){pj.piso=null;pj.vz=160;pj.vx=(pj.x<fd.gx?-1:1)*230;}for(let i=0;i<70;i++)solta(fd.gx+rand(-120,120),PISTA-rand(60,230),rand(-120,120),rand(-120,60),rand(.6,1.6),i%2?LATA:PO,{g:260,s:2});};

// ---------- luta ----------
function escolheFardo(){const F2=chefe.fase===2,l=[['soco',4.4],['varre',2],['carro',F2?3:2]].map(([n,p])=>[n,n===chefe.ultimo?p*(n==='soco'?.5:.12):p]);let s=rand(l.reduce((a,[,p])=>a+p,0));for(const[n,p]of l)if((s-=p)<=0)return n;return'soco';}
// o braço esticado: da mão (z 34) ao ombro curvado (z 120). Em cima, as costas dele
function poeEscada(){const m=fd.M[0],ox=fd.gx-(PF.crava.cx-4)*fd.f;[44,82,116].forEach((z,i)=>{const x=lerp(m.x,ox,(z-34)/86);Object.assign(ESCADA[i],{x0:x-25,x1:x+25,y:PISTA+1-z});});const a=fd.gx-fd.f*40,b=fd.gx+fd.f*78;Object.assign(ESCADA[3],{x0:Math.min(a,b),x1:Math.max(a,b),y:PISTA+1-146});}
function viraSe(px,dt){const d=(px-fd.gx)*fd.f;fd.costas=d<0?fd.costas+dt:0;if(fd.costas>.45){fd.f*=-1;fd.costas=0;sfx.rangeFerro();}}
function passoFardo(e,dt){if(e.est==='morto'){if(e.t<3.4){fx.treme=Math.max(fx.treme,(3.4-e.t)*2.4);if(Math.random()<dt*60)solta(fd.gx+rand(-140,140),PISTA-rand(0,90),rand(-40,40),rand(-70,30),rand(.8,1.8),PO,{g:60,s:3,onda:10});if(Math.random()<dt*5)sfx.lataria(rand(.3,.8));}return;}if(hist.chefe!=='luta')return;
  const F=chefe.fase-1,F2=F===1;chefe.titulo+=dt;if(e.est!=='crava')chefe.postura=Math.max(0,chefe.postura-dt*1.6);const m=fd.M[0],px=clamp(pj.x,ARENA.a+20,ARENA.b-20),vai=(q,x,z,v)=>{const k=1-Math.pow(v,dt);q.x=lerp(q.x,x,k);q.z=lerp(q.z,z,k);},casa=()=>vai(m,fd.gx+fd.f*84-Math.sin(fd.passo)*fd.anda*20,8+Math.max(0,Math.cos(fd.passo))*fd.anda*16,.05);
  if(['livre','aviso'].includes(e.est)&&e.g!=='varre'){const d=(px-fd.gx)*fd.f,x=fd.gx,v=d>150?1:d<105&&d>-20?-.7:0;fd.gx=clamp(fd.gx+v*fd.f*FD.segue*(F2?1.3:1)*dt,ARENA.a+150,ARENA.b-150);const ve=(fd.gx-x)*fd.f/dt;fd.quer=Math.abs(ve)>4?1:0;const a=Math.floor(fd.passo/Math.PI);fd.passo+=ve*dt*.05;if(a!==Math.floor(fd.passo/Math.PI)){sfx.abalo(.3);sfx.lataria(.2);vibra([0,.3,.2,.1]);fx.treme=Math.max(fx.treme,3);}}else fd.quer=0;
  if(e.est==='livre'){casa();viraSe(px,dt);e.esp-=dt;if(e.esp<=0&&pj.hp>0&&!ultAtiva()){fd.f=px<fd.gx?-1:1;meta(e,escolheFardo());if(F2)e.T.aviso*=.84;sfx.rangeFerro();fd.de=m.x;}}
  else if(e.est==='aviso'){const A=e.T.aviso,k=e.t/A;
    if(e.g==='soco'){vai(m,k<.78?fd.gx+fd.f*clamp((px-fd.gx)*fd.f,92,190):m.x,190,k<.78?.004:.02);if(k>.78)m.x+=rand(-1,1);}
    else if(e.g==='varre'){vai(m,clamp(fd.gx+fd.f*208,ARENA.a+6,ARENA.b-6),4,.004);if(k>.4&&Math.random()<dt*40)solta(m.x+rand(-18,18),PISTA-2,rand(-40,40),rand(-70,-20),rand(.3,.6),PO,{g:300,s:2});}
    else{if(k<.45)vai(m,fd.gx-fd.f*64,34,.0006);else{if(fd.pega<0){fd.pega=Math.floor(rand(3));sfx.lataria(.7);fx.treme=Math.max(fx.treme,3);}vai(m,fd.gx+fd.f*44,232,.003);}}
    if(e.t>=A){e.est='ataca';e.t=0;e.bateu=false;fd.de=e.g==='varre'?m.x:m.z;if(e.g==='varre'){sfx.lataria(.6);toca('corre',.8,.5);sfx.abalo(.5);}
      if(e.g==='carro'){const T=FD.carro,z0=m.z+20;carrosAr.push({x:m.x,z:z0,vx:(px-m.x)/T,vz:-z0/T+350*T,a:0,k:fd.pega,t:0,alvo:px});fd.pega=-1;toca('corre',.8,.55);sfx.abalo(.35);vibra([0,.5,.3,.15]);}}}
  else if(e.est==='ataca'){if(e.g==='soco'){m.z=Math.max(0,fd.de*(1-Math.pow(e.t/e.T.ativo,2)));if(e.t>=e.T.ativo){m.z=0;bateNaPonte(m.x,1);if(Math.abs(pj.x-m.x)<40&&pj.z<46)fereHeroi(pj.x<m.x?-1:1);if(hist.chefe!=='luta')return;for(const d of[-1,1])rachas.push({x:m.x+d*30,d,r:0});
        if(F2&&!e.dobro){meta(e,'soco');e.dobro=true;e.T.aviso=.72;}else{e.dobro=false;e.est='crava';e.t=0;fd.golpes=0;poeEscada();}}}
    else if(e.g==='varre'){const k=clamp(e.t/e.T.ativo,0,1),x=lerp(fd.de,fd.gx-fd.f*96,smooth(k)),d=Math.sign(x-m.x)||1;m.x=x;m.z=3;fx.treme=Math.max(fx.treme,3);vibraSempre(.5,.4);for(let i=0;i<2;i++)solta(m.x-d*rand(10,30),PISTA-rand(10),-d*rand(10,90),rand(-130,-30),rand(.3,.7),PO,{g:360,s:2});if(!e.bateu&&Math.abs(pj.x-m.x)<32&&pj.z<32&&fereHeroi(d))e.bateu=true;if(hist.chefe!=='luta')return;if(k>=1){e.est='rec';e.t=0;}}
    else if(e.t>=e.T.ativo){if(F2&&!e.dobro){meta(e,'carro');e.dobro=true;e.T.aviso=.85;}else{e.dobro=false;e.est='rec';e.t=0;}}}
  else if(e.est==='crava'){m.z=0;if(pj.z>30)e.t-=dt*.5;if(e.t>FD.crava[F]){tiraEscada();if(pj.z>60&&Math.abs(pj.x-fd.gx)<130)sacode(e);else{e.est='livre';e.t=0;e.esp=rand(.3,.7);sfx.rangeFerro();}}}
  else if(e.est==='sacode'){casa();if(e.t>.7){e.est='livre';e.t=0;e.esp=.6;}}
  else if(e.est==='rec'){casa();if(e.t>=e.T.rec){e.est='livre';e.t=0;e.esp=F2?rand(.2,.5):rand(.4,.8);}}
  else if(e.est==='tonto'){vai(m,fd.gx+fd.f*128,0,.0005);if(!e.bateu&&e.t>.42){e.bateu=true;bateNaPonte(fd.gx,1);}if(e.t>FD.tonto){e.est='livre';e.t=0;e.esp=.7;sfx.rangeFerro();}}
  else if(e.est==='vira'){casa();if(e.t>1.8){fd.f=px<fd.gx?-1:1;meta(e,'carro');}}
  // onde ele pode ser ferido agora. Escondido = fora do alcance (z bem baixo); o R o alcança sempre
  const ab=e.est==='crava'||e.est==='tonto';e.oco=!ab;if(e.est==='crava'){const n=pj.z>70;if(pj.z>176){pj.paira=0;pj.vz=Math.min(pj.vz,-50);}e.x=n?fd.gx+fd.f*62:m.x;e.z=n?146:0;}else if(e.est==='tonto'){e.x=fd.hx;e.z=0;}else{e.x=fd.gx;e.z=-500;}
  passoRachas(dt,true);passoCarrosAr(e,dt);posaFardo(e,dt);}
function passoRachas(dt,fere1){for(let i=rachas.length-1;i>=0;i--){const q=rachas[i];q.x+=q.d*215*dt;q.r+=215*dt;if(Math.random()<dt*80)solta(q.x,PISTA-rand(6),rand(-20,20),rand(-130,-40),rand(.2,.5),PO,{g:380,s:2});if(fere1&&Math.abs(pj.x-q.x)<10&&pj.z<15&&!pj.piso&&fereHeroi(q.d)&&hist.chefe!=='luta')return;if(q.r>FD.onda||q.x<ARENA.a||q.x>ARENA.b)rachas.splice(i,1);}}
function passoCarrosAr(e,dt){for(let i=carrosAr.length-1;i>=0;i--){const q=carrosAr[i];q.t+=dt;q.vz-=700*dt;q.x+=q.vx*dt;q.z+=q.vz*dt;q.a+=dt*(q.meio?q.meio*5:Math.sign(q.vx||1)*2.6);const d=q.vx<0?-1:1;
    if(q.meio){if(q.z<14&&q.vz<0){q.vz*=-.3;q.vx*=.5;q.z=14;q.a*=.6;if(!q.caiu){q.caiu=true;sfx.lataria(.5);fx.treme=Math.max(fx.treme,4);}}if(q.t>2.6)carrosAr.splice(i,1);continue;}
    if(Math.random()<dt*50)solta(q.x+rand(-40,40),PISTA-q.z+rand(-10,10),rand(-20,20),rand(-10,40),rand(.3,.7),LATA,{g:200});
    if(q.t>.3&&Math.abs(q.x-pj.x)<FD.corta&&Math.abs(q.z-pj.z-26)<78&&(cortando(d)||cortando(pj.x<q.x?-1:1))){parteCarro(e,i,q);continue;}
    if(q.z<=18){carrosAr.splice(i,1);bateNaPonte(q.x,.75);sfx.lataria(1);for(let k=0;k<34;k++)solta(q.x+rand(-40,40),PISTA-rand(4,30),rand(-220,220),rand(-260,-30),rand(.4,1.2),k%2?LATA:['#ffe9a0','#ff9a45','#6e4029'],{g:460,s:k%3?2:3});if(Math.abs(pj.x-q.x)<56&&pj.z<44){fereHeroi(pj.x<q.x?-1:1);if(hist.chefe!=='luta')return;}}}}
function parteCarro(e,i,q){carrosAr.splice(i,1);for(const s of[-1,1])carrosAr.push({...q,meio:s,t:0,vx:s*rand(120,190),vz:rand(150,230),x:q.x+s*18});feito('fardo2');sfx.corteV();sfx.lataria(1);aco(440,.06,1.6);sfx.instante();vibra([0,1,.9,.22],[.3,.4,.3,.2]);bate(.2,8,pj.f);fx.lento=.7;somaEstilo(45);ganhaFome('atras',3);grito('CORTOU AO MEIO','#9fe8ff');Object.assign(clarao,{t:.4,x:q.x,y:PISTA-q.z,a:Math.PI/2-.2*pj.f});
  for(let k=0;k<50;k++)solta(q.x,PISTA-q.z+rand(-22,22),rand(-260,260),rand(-220,90),rand(.3,.9),k%2?['#ffffff','#ffe9a8','#8fb4ff']:LATA,{g:380,risco:k%2});pj.imune=Math.max(pj.imune,.35);chefe.postura+=36;if(chefe.postura>=100&&!['tonto','vira'].includes(e.est))derruba(e);}
// tronco e cabeça perseguem a pose do momento; a cabeça no mundo (hx, hz) sai daí
function posaFardo(e,dt){const cena=hist.cena==='ergue',caido=['tonto','cai','preso'].includes(e.est),k=1-Math.pow(caido?.0008:e.est==='ataca'?.0002:.03,dt);fd.treme=Math.max(0,fd.treme-dt);fd.v=clamp(fd.v+(fd.f-fd.v>0?1:-1)*Math.min(Math.abs(fd.f-fd.v),dt*7),-1,1);fd.anda=lerp(fd.anda,fd.quer&&!cena?1:0,1-Math.pow(.02,dt));
  let P=PF.livre;if(cena)P=hist.t<DF.sobe+1?PF.cai:hist.t<DF.ruge?PF.livre:PF.ruge;else if(caido)P=PF.cai;else if(e.est==='vira'||e.est==='sacode')P=PF.ruge;else if(e.est==='crava'||e.est==='ataca'&&e.g==='soco')P=PF.crava;else if(e.est==='aviso')P=e.g==='soco'?PF.ergue:e.g==='varre'?PF.varre:e.t<e.T.aviso*.45?PF.puxa:PF.ergue;else if(e.est==='ataca')P=e.g==='varre'?PF.varre:PF.joga;
  for(const n in P)fd.p[n]=lerp(fd.p[n],P[n],cena?1-Math.pow(.02,dt):k);if(!cena)fd.gy=lerp(fd.gy,0,k);const tr=e.est==='sacode'?Math.sin(amb.t*30)*13:0;fd.hx=fd.gx-fd.p.kx*fd.f+tr;fd.hz=-fd.p.ky;if(e.est==='tonto')e.x=fd.hx;
  if(e.est==='preso'||e.est==='cai'){const m=fd.M[0];m.x=lerp(m.x,fd.gx+fd.f*128,k);m.z=lerp(m.z,0,k);if(hist.cena==='apaga')e.x=fd.hx;e.z=0;}
  for(const q of ARRASTA){const alvo=fd.gx-fd.f*q.o,d=alvo-q.x,v=Math.sign(d)*Math.min(Math.abs(d)*2.4,230)*dt;q.x+=v;if(!cena&&Math.abs(v)>dt*14&&q.z<20&&Math.random()<dt*26)solta(q.x+rand(-40,40),PISTA-3,rand(-40,40),rand(-70,-10),rand(.2,.5),['#ffe9a0','#ff9a45'],{g:300,risco:1});}}
const pregoFardo=(e,i)=>{const p=fd.p,m=fd.M[0],[x,y]=i===0?[m.x,PISTA-20-m.z]:doFardo(...[[p.cx,p.cy-6],[p.hx,p.hy-6],[p.kx,p.ky-10]][i-1]);return{x,y,ang:Math.PI/2+(i%2?1:-1)*.42};};
CHEFOES.fardo={nome:FARDO,sub:'O QUE CARREGA QUEM FUGIU',passo:passoFardo,posa:posaFardo,fere:fereFardo,desenha:desenhaFardo,prego:pregoFardo,alto:0,tonto:FD.tonto};
INTERROGA.fardo=[];
SUPLICA.fardo=[];

// ---------- desenho ----------
const MONTE=[[-78,14,.1,2],[4,16,-.05,1],[-34,44,.5,0]];          // carros largados no meio da ponte; é debaixo deles que ele dorme. Quando levanta, eles despencam da ponte
const carroEm=(x,z,a,k)=>{g.save();g.translate(Math.round(x),Math.round(PISTA+1-z));g.rotate(a);g.drawImage(estrada.carros[k],-LC/2,-AC/2);g.restore();};
function desenhaCorpoFardo(cx){if(hist.cap!==4)return;const e=chefe.e,x0=15250-cx;if(x0>-300&&x0<W+300)if(hist.chefe!=='vencido'){const u=hist.chefe==='nada'?0:hist.cena==='ergue'?clamp((hist.t-DF.sobe)/1.3,0,1):1;if(u<1)for(const[o,z,a,k]of MONTE)carroEm(x0+o*(1+u*1.4),z+Math.sin(u*Math.PI)*46-u*u*150,a*(1+u*9),k);}if(hist.chefe==='vencido'&&(!e||e.t>5)){for(const q of ARRASTA)carroEm(q.x-cx,q.z,q.a,q.k);return;}
  const x=fd.gx-cx;if(x<-420||x>W+420)return;if(!CB4.c)fazFardo();const afunda=e&&e.est==='morto'?Math.pow(e.t,1.8)*26:0,caido=e&&['tonto','cai','preso','morto'].includes(e.est),gy=fd.gy;fd.gy+=afunda;
  if(hist.chefe!=='nada'){const tr=fd.treme>0?rand(-1,1)*2:0,[ax,ay]=doFardo(fd.p.cx+8,fd.p.cy);const pinta=()=>{const o=pintaFardo(cx-tr,e&&e.branco>0?.45:0,caido&&!afunda);if(!caido||afunda)luzesDoFardo(cx,o.K);const[lx,ly]=doFardo(lerp(o.H[0],o.C[0],.6)-9,lerp(o.H[1],o.C[1],.6));luz(lx-cx,ly,34,chefe.fase===2?'#ff7a35':'#ffb45e',(.4+.2*Math.sin(amb.t*(chefe.fase===2?7:3)))*fd.luz);};
    if(!afunda)for(const[i,s]of[[0,30],[1,26],[2,44]])elosDoFardo([ax-cx,ay],[ARRASTA[i].x-cx,PISTA+1-ARRASTA[i].z-8],s);pinta();if(afunda)bracoDoFardo(cx);}
  for(const q of ARRASTA)carroEm(q.x-cx,q.z,q.a,q.k);if(hist.chefe==='nada')luz(x,PISTA-40,60,'#ffe9a0',.06);fd.gy=gy;}
function desenhaFardo(e,cx){if(e.est==='morto'||!CB4.c)return;const m=fd.M[0],X=m.x-cx,caido=['tonto','cai','preso'].includes(e.est);
  if(hist.cena==='ergue'&&hist.t<DF.sobe){if(fd.luz>.04)for(const s of[-1,1]){luz(fd.gx-cx+s*14,PISTA-34,30,'#ffe9a0',fd.luz*.9);R(g,fd.gx-cx+s*14-4,PISTA-38,8,7,fd.luz>.5?'#fffbe0':'#8f8768');}return;}
  if(m.z>-100){g.globalAlpha=.55;R(g,X-24,PISTA+1,48*clamp(1-m.z/300,.25,1),3,'#08080b');g.globalAlpha=1;bracoDoFardo(cx,e.est==='crava');if(e.branco>0&&e.est==='crava')luz(X,PISTA-26,44,'#ffffff',.6);}
  if(caido){cabecaNaFrente(cx);luzesDoFardo(cx,[fd.p.kx,fd.p.ky]);if(e.branco>0)luz(fd.hx-cx,PISTA-fd.hz,50,'#ffffff',.5);}
  if(fd.pega>=0){g.save();g.translate(Math.round(X),Math.round(PISTA-m.z-38));g.rotate(fd.f*.12+Math.sin(amb.t*16)*.02);g.drawImage(estrada.carros[fd.pega],-LC/2,-AC/2);g.restore();}
  if(e.est==='crava'){const k=.6+.4*Math.sin(amb.t*8);ESCADA.forEach((p,i)=>{if(p.x0>1e8)return;const x=p.x0-cx,l=p.x1-p.x0;if(i<3){R(g,x,p.y,l,5,'#24262b');R(g,x,p.y,l,2,'#f0e2b4');R(g,x,p.y+2,l,1,'#777468');}else for(let j=0;j<l;j+=9)R(g,x+j,p.y,5,2,'#f0e2b4');});luz(fd.gx+fd.f*62-cx,PISTA-166,34,'#9fe8ff',k*.7);luz(X,PISTA-24,40,'#9fe8ff',k*.45);}}
function desenhaFardoFrente(cx){if(hist.cap!==4||!chefe.e)return;const e=chefe.e,t=amb.t;for(const q of rachas){const x=q.x-cx;for(let i=-9;i<=9;i++){const h=(1-Math.abs(i)/10)*15*(.8+.2*Math.sin(t*30+i));R(g,x+i,PISTA+1-h,1,h,i*q.d>3?'#e4d6a6':i%3?'#3b3d40':'#6f6d64');}}
  for(const q of carrosAr){const im=estrada.carros[q.k],x=Math.round(q.x-cx),y=Math.round(PISTA-q.z);if(!q.meio){const k=clamp(q.t/FD.carro,0,1),X=q.alvo-cx,r=lerp(64,44,k);for(let i=0;i<44;i++){const a=i/44*TAU;R(g,X+Math.cos(a)*r,PISTA+2+Math.sin(a)*r*.12,3,1,k>.6?'#ffffff':'#ff6f8f');}}
    g.save();g.translate(x,y);g.rotate(q.a);g.globalAlpha=q.meio?clamp((2.6-q.t)*1.6,0,1):1;if(q.meio){const w=im.width/2;g.drawImage(im,q.meio<0?0:w,0,w,im.height,-w/2,-im.height/2,w,im.height);R(g,q.meio<0?w/2-2:-w/2,-im.height/2+3,2,im.height-8,q.t<.5?'#ffffff':q.t<1.1?'#ffb45e':'#8a4a2a');}else g.drawImage(im,-im.width/2,-im.height/2);g.restore();g.globalAlpha=1;}
  if(hist.chefe!=='luta'||e.est!=='aviso')return;const m=fd.M[0],k=clamp(e.t/e.T.aviso,0,1);
  if(e.g==='soco'){const x=m.x-cx,r=lerp(70,38,k);g.globalAlpha=.25+.4*k;R(g,x-r*.8,PISTA+1,r*1.6,4,'#08080b');g.globalAlpha=1;for(let i=0;i<40;i++){const a=i/40*TAU;R(g,x+Math.cos(a)*r,PISTA+2+Math.sin(a)*r*.13,2,1,k>.78?'#ffffff':'#ff6f8f');}}
  if(e.g==='varre'){const d=-fd.f;for(let i=30;i<310;i+=10)if(i/360<k*1.3)R(g,m.x-cx+d*(i+t*120%10),PISTA-6,5,1,k>.75?'#ffffff':'#ff6f8f');}}

// ---------- música e som ----------
// marcha lenta de quem carrega peso: dois golpes e um respiro. Quando ele desaba, a orquestra vira (colosso.js)
const MARCHA=[[33,45,52,57],[31,43,50,55],[29,41,48,57],[32,44,51,56]];
function musicaFardo(t,i){if(chefe.e?.est==='tonto'){musicaVirada(t,i,COLOSSO.vira);return COLOSSO.vira;}const F2=chefe.fase===2,M=F2?.3:.36,k=i%12,a=MARCHA[(i/12|0)%4],b=[1,0,0,.7,0,0,0,0,F2?.4:0,.45,F2?.35:0,F2?.45:0][k];if(b)tambao(t,b);
  if(k===0||k===3)voz('sawtooth',hz(a[0]),t,M*2.4,.13,{at:.03,corte:420,fim:.3});if(F2&&k%2===1)voz('sawtooth',hz(a[1+(k>>1)%2]),t,M*.5,.07,{at:.012,corte:900,fim:.08});if(k===0){coro(a[2]+12,t,M*11,.034);coro(a[3]+12,t+M*3,M*8,.026);cordas(a[2],t,M*11,.05,F2?1500:800);}
  if(k===6){trompa(a[1],t,M*3,.085);trompa(a[2],t+M*.04,M*3,.06);}if(F2&&k===9)trompa(a[3],t,M*2.6,.07);return M;}
Object.assign(sfx,{
  lataria:(f=1)=>{for(let i=0;i<6;i++){const a=i*rand(.02,.05);chiado(.12,.28*f,'bandpass',rand(700,2600),300,a);tom('square',rand(180,520),rand(90,160),.16,.05*f,a);}tom('sine',90,38,.4,.35*f);},
  alarme:(v=.5)=>{for(let i=0;i<9;i++){tom('square',i%2?620:830,i%2?610:820,.15,.035*v,i*.17);tom('square',i%2?415:555,i%2?410:550,.15,.02*v,i*.17);}},
  farol:()=>{chiado(.05,.2,'highpass',3000,1500);tom('sine',118,120,1.4,.12);tom('triangle',236,240,1.2,.05);},
  urro:()=>{sfx.metal(29,3.4,.7);tom('sawtooth',74,40,1.9,.24);tom('sawtooth',79,43,1.8,.18,.04);tom('square',148,70,1.5,.05,.02);chiado(1.7,.28,'lowpass',900,140);sfx.abalo(.6);},
  rangeFerro:()=>{tom('sawtooth',rand(130,180),rand(70,100),.7,.05);chiado(.6,.07,'bandpass',1500,600);}});
