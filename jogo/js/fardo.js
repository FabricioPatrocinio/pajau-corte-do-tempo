// GUARDADO: o Fardo está fora do capítulo 4 desde 2026-12-22 (issue #12). Quem guarda a ponte é o Sineiro (cavaleiro.js). Para voltar: capitulo4.chefe='fardo', em cap4.js.
// Fardo: um gigante que carrega nas costas os carros de quem tentou fugir.
// Inspirações pedidas pelo usuário (só a sensação): o tamanho e a escalada de Shadow of the Colossus, a penitência de Blasphemous, cortar o que ele atira como em DMC.
// Ele não se fere de frente. soco = a mão prende na ponte: bata nela ou suba pelo braço até a nuca · varre = pule · carro = corte no ar
// Esforço cheio: ele desaba e a cabeça fica no chão. O corpo fica atrás da ponte (desenhaPlano4); mãos e cabeça, na frente.
'use strict';
const FARDO='FARDO',FD={crava:[3.6,2.8],tonto:4.6,segue:46,braco:104,nuca:152,cai:26,sacode:5,carro:.98,corta:82,onda:210};
TIPOS.fardo={hp:165,vel:0,perto:0,corpo:22,alt:30,aviso:1,ativo:.2,rec:.8,espera:[.6,1.1],chefe:true};
Object.assign(GL,{soco:{aviso:1.2,ativo:.14,rec:.7},varre:{aviso:1.05,ativo:1.15,rec:.8},carro:{aviso:1.15,ativo:.25,rec:1.1}});
const BARRO=['#111216','#1f2026','#35343a','#5d5750','#a3906a'],PO=['#a39a7a','#6f6d64','#3b3d40'],LATA=['#d8cba2','#8f8768','#6e4029'];
const fd={gx:15250,gy:150,hx:15250,hz:120,M:[{x:15130,z:8},{x:15370,z:8}],luz:0,golpes:0,treme:0,corpo:null,s:0,de:0,pega:-1};
const carrosAr=[],rachas=[],ESCADA=Array.from({length:5},()=>({x0:1e9,x1:1e9,y:0}));PLAT.push(...ESCADA);
const tiraEscada=()=>{for(const p of ESCADA)p.x0=p.x1=1e9;};
function zeraFardo(){Object.assign(fd,{gx:15250,gy:150,hx:15250,hz:120,luz:0,golpes:0,treme:0,pega:-1});fd.M[0]={x:15130,z:-160};fd.M[1]={x:15370,z:-160};carrosAr.length=rachas.length=0;tiraEscada();}
function nasceFardo(){const i=inimigos.findIndex(e=>e.tipo==='fardo');if(i>=0)inimigos.splice(i,1);const e=chefe.e=nasce('fardo',fd.gx);e.T={...TIPOS.fardo};e.g='soco';e.p={...POSE.cruz};e.oco=true;e.z=-500;inimigos.push(e);Object.assign(chefe,{fase:1,postura:0,ultimo:'',hpL:1});chefe.espadas.length=chefe.fogos.length=0;tiraEscada();carrosAr.length=rachas.length=0;return e;}
function comecaFardo(de=1){hist.chefe='luta';hist.cena='livre';hist.trava=false;hist.silencio=false;chefe.viu=hist.cap;chefe.titulo=0;fd.luz=1;if(!chefe.e||!inimigos.includes(chefe.e))nasceFardo();Object.assign(chefe.e,{est:'livre',t:0,esp:de});}
function voltaAoFardo(){zeraFardo();Object.assign(fd,{gy:0,hz:FD.nuca,luz:1});fd.M[0].z=fd.M[1].z=8;nasceFardo();comecaFardo(1.8);}

// ---------- entrada: o monte de carros atrás da ponte acende os faróis e se levanta ----------
const DF={alarme:.7,olhos:2.3,sobe:4,mao:[5.1,6.2],ruge:7.6,fim:9.6};
function comecaErgue(){Object.assign(hist,{cena:'ergue',t:jaViu()?DF.sobe-.4:0,trava:true,chefe:'queda',silencio:true});chefe.feitos.clear();if(jaViu())for(const k of['a','b','c'])chefe.feitos.add(k);legendas.length=0;balao=null;pj.vx=0;pj.f=fd.gx>pj.x?1:-1;for(const k in fila)fila[k]=0;nasceFardo();}
function passoErgue(dt){const t=hist.t,uma=(id,q,f)=>{if(hist.t>=q&&!chefe.feitos.has(id)){chefe.feitos.add(id);f();}};pj.vx=0;if(pj.hp>0&&t>.4)pj.est='livre';pj.f=fd.gx>pj.x?1:-1;
  uma('a',DF.alarme,()=>sfx.alarme(.5));uma('b',DF.olhos,()=>{sfx.farol();vibra([0,.3,.3,.15]);});fd.luz=lerp(fd.luz,t>DF.olhos?1:t>DF.alarme&&(t*5|0)%2?.35:0,dt*9);
  uma('c',DF.olhos+.5,()=>{fala('ISSO NÃO É SÓ CARRO.');});
  uma('s',DF.sobe,()=>{sfx.abalo(1);sfx.metal(26,6,.8);sfx.lataria(1);vibra([0,.8,.6,2.4]);});if(t>DF.sobe){const k=smooth((t-DF.sobe)/2.9);fd.gy=150*(1-k);fd.hz=lerp(40,FD.nuca,k);if(t<DF.sobe+3){fx.treme=Math.max(fx.treme,4+k*3);if(Math.random()<dt*70)solta(fd.gx+rand(-130,130),PISTA-rand(0,120*k),rand(-20,20),rand(-30,40),rand(.6,1.4),PO,{g:160,s:2});if(Math.random()<dt*3)sfx.lataria(.4);}}
  for(let s=0;s<2;s++){const q=DF.mao[s],m=fd.M[s],x=fd.gx+(s?1:-1)*138;if(t>q-.9){const k=clamp((t-q+.9)/.9,0,1);m.x=x;m.z=k<.7?lerp(-60,90,smooth(k/.7)):90*(1-Math.pow((k-.7)/.3,2))+8;}uma('m'+s,q,()=>bateNaPonte(x,.8));}
  uma('r',DF.ruge,()=>{sfx.urro();sfx.alarme(.35);vibra([0,1,.9,.9],[.9,.6,.4,.5]);fx.treme=13;fx.ondas.push({x:fd.gx,y:PISTA-FD.nuca,r:220,l:.9,L:.9,c:'#ffe9a0'});});
  passoRachas(dt,false);posaFardo(chefe.e,dt);if(t>DF.fim)comecaFardo();}
aoApertar.push(c=>{if(capitulo4.chefe!=='fardo'||hist.cena!=='ergue'||!jaViu()||hist.t<DF.sobe||['KeyF','KeyM'].includes(c))return;Object.assign(fd,{gy:0,hz:FD.nuca});fd.M[0].z=fd.M[1].z=8;fx.lento=0;comecaFardo();});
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
const ombroF=s=>[fd.gx+(s?1:-1)*66,126-fd.gy];
function poeEscada(s){const[ox,oz]=ombroF(s),m=fd.M[s],L=s?1:-1;[44,82,116].forEach((z,i)=>{const u=(i+1)/4,x=lerp(m.x,ox,u)+L*Math.sin(u*Math.PI)*10;Object.assign(ESCADA[i],{x0:x-25,x1:x+25,y:PISTA+1-z});});Object.assign(ESCADA[3],{x0:fd.gx-78,x1:fd.gx+78,y:PISTA+1-146});}
function passoFardo(e,dt){if(e.est==='morto'){if(e.t<3.4){fx.treme=Math.max(fx.treme,(3.4-e.t)*2.4);if(Math.random()<dt*60)solta(fd.gx+rand(-140,140),PISTA-rand(0,90),rand(-40,40),rand(-70,30),rand(.8,1.8),PO,{g:60,s:3,onda:10});if(Math.random()<dt*5)sfx.lataria(rand(.3,.8));}return;}if(hist.chefe!=='luta')return;
  const F=chefe.fase-1,F2=F===1;chefe.titulo+=dt;if(e.est!=='crava')chefe.postura=Math.max(0,chefe.postura-dt*1.6);const m=fd.M[fd.s],px=clamp(pj.x,ARENA.a+20,ARENA.b-20),vai=(q,x,z,v)=>{const k=1-Math.pow(v,dt);q.x=lerp(q.x,x,k);q.z=lerp(q.z,z,k);},casa=s=>vai(fd.M[s],fd.gx+(s?1:-1)*138,10,.05);
  if(['livre','aviso'].includes(e.est)&&e.g!=='varre'){const d=px-fd.gx;if(Math.abs(d)>50)fd.gx=clamp(fd.gx+Math.sign(d)*FD.segue*(F2?1.3:1)*dt,ARENA.a+200,ARENA.b-200);}
  if(e.est==='livre'){casa(0);casa(1);e.esp-=dt;if(e.esp<=0&&pj.hp>0&&!ultAtiva()){fd.s=px<fd.gx?0:1;meta(e,escolheFardo());if(F2)e.T.aviso*=.84;sfx.rangeFerro();fd.de=fd.M[fd.s].x;}}
  else if(e.est==='aviso'){const A=e.T.aviso,k=e.t/A;casa(1-fd.s);
    if(e.g==='soco'){vai(m,k<.78?clamp(px,fd.gx-185,fd.gx+185):m.x,172,k<.78?.004:.02);if(k>.78)m.x+=rand(-1,1);}
    else if(e.g==='varre'){vai(m,clamp(fd.gx+(fd.s?1:-1)*212,ARENA.a+6,ARENA.b-6),5,.004);if(k>.4&&Math.random()<dt*40)solta(m.x+rand(-18,18),PISTA-2,rand(-40,40),rand(-70,-20),rand(.3,.6),PO,{g:300,s:2});}
    else{if(k<.45)vai(m,fd.gx+(fd.s?1:-1)*52,196,.0006);else{if(fd.pega<0){fd.pega=Math.floor(rand(3));sfx.lataria(.7);fx.treme=Math.max(fx.treme,3);}vai(m,fd.gx+(fd.s?1:-1)*104,214,.003);}}
    if(e.t>=A){e.est='ataca';e.t=0;e.bateu=false;fd.de=e.g==='varre'?m.x:m.z;if(e.g==='varre'){sfx.lataria(.6);toca('corre',.8,.5);sfx.abalo(.5);}
      if(e.g==='carro'){const T=FD.carro,z0=m.z+20;carrosAr.push({x:m.x,z:z0,vx:(px-m.x)/T,vz:-z0/T+350*T,a:0,k:fd.pega,t:0,alvo:px});fd.pega=-1;toca('corre',.8,.55);sfx.abalo(.35);vibra([0,.5,.3,.15]);}}}
  else if(e.est==='ataca'){if(e.g==='soco'){m.z=Math.max(0,fd.de*(1-Math.pow(e.t/e.T.ativo,2)));if(e.t>=e.T.ativo){m.z=0;bateNaPonte(m.x,1);if(Math.abs(pj.x-m.x)<40&&pj.z<46)fereHeroi(pj.x<m.x?-1:1);if(hist.chefe!=='luta')return;for(const d of[-1,1])rachas.push({x:m.x+d*30,d,r:0});
        if(F2&&!e.dobro){fd.s=px<fd.gx?0:1;if(fd.M[fd.s]===m)fd.s=1-fd.s;meta(e,'soco');e.dobro=true;e.T.aviso=.72;}else{e.dobro=false;e.est='crava';e.t=0;fd.golpes=0;poeEscada(fd.s);}}}
    else if(e.g==='varre'){const k=clamp(e.t/e.T.ativo,0,1),x=lerp(fd.de,fd.gx+(fd.s?-1:1)*150,smooth(k)),d=Math.sign(x-m.x)||1;m.x=x;m.z=3;fx.treme=Math.max(fx.treme,3);vibraSempre(.5,.4);for(let i=0;i<2;i++)solta(m.x-d*rand(10,30),PISTA-rand(10),-d*rand(10,90),rand(-130,-30),rand(.3,.7),PO,{g:360,s:2});if(!e.bateu&&Math.abs(pj.x-m.x)<32&&pj.z<32&&fereHeroi(d))e.bateu=true;if(hist.chefe!=='luta')return;if(k>=1){e.est='rec';e.t=0;}}
    else if(e.t>=e.T.ativo){if(F2&&!e.dobro){fd.s=1-fd.s;meta(e,'carro');e.dobro=true;e.T.aviso=.85;}else{e.dobro=false;e.est='rec';e.t=0;}}}
  else if(e.est==='crava'){casa(1-fd.s);m.z=0;if(pj.z>30)e.t-=dt*.5;if(e.t>FD.crava[F]){tiraEscada();if(pj.z>60&&Math.abs(pj.x-fd.gx)<130)sacode(e);else{e.est='livre';e.t=0;e.esp=rand(.3,.7);sfx.rangeFerro();}}}
  else if(e.est==='sacode'){casa(0);casa(1);if(e.t>.7){e.est='livre';e.t=0;e.esp=.6;}}
  else if(e.est==='rec'){casa(0);casa(1);if(e.t>=e.T.rec){e.est='livre';e.t=0;e.esp=F2?rand(.2,.5):rand(.4,.8);}}
  else if(e.est==='tonto'){for(let s=0;s<2;s++)vai(fd.M[s],fd.gx+(s?1:-1)*122,0,.0005);if(!e.bateu&&e.t>.42){e.bateu=true;bateNaPonte(fd.gx,1);}if(e.t>FD.tonto){e.est='livre';e.t=0;e.esp=.7;sfx.rangeFerro();}}
  else if(e.est==='vira'){casa(0);casa(1);if(e.t>1.8){fd.s=px<fd.gx?0:1;meta(e,'carro');}}
  // onde ele pode ser ferido agora. Escondido = fora do alcance (z bem baixo); o R o alcança sempre
  const ab=e.est==='crava'||e.est==='tonto';e.oco=!ab;if(e.est==='crava'){const n=pj.z>70;if(pj.z>176){pj.paira=0;pj.vz=Math.min(pj.vz,-50);}e.x=n?fd.gx:m.x;e.z=n?146:0;}else if(e.est==='tonto'){e.x=fd.hx;e.z=0;}else{e.x=fd.gx;e.z=-500;}
  passoRachas(dt,true);passoCarrosAr(e,dt);posaFardo(e,dt);}
function passoRachas(dt,fere1){for(let i=rachas.length-1;i>=0;i--){const q=rachas[i];q.x+=q.d*215*dt;q.r+=215*dt;if(Math.random()<dt*80)solta(q.x,PISTA-rand(6),rand(-20,20),rand(-130,-40),rand(.2,.5),PO,{g:380,s:2});if(fere1&&Math.abs(pj.x-q.x)<10&&pj.z<15&&!pj.piso&&fereHeroi(q.d)&&hist.chefe!=='luta')return;if(q.r>FD.onda||q.x<ARENA.a||q.x>ARENA.b)rachas.splice(i,1);}}
function passoCarrosAr(e,dt){for(let i=carrosAr.length-1;i>=0;i--){const q=carrosAr[i];q.t+=dt;q.vz-=700*dt;q.x+=q.vx*dt;q.z+=q.vz*dt;q.a+=dt*(q.meio?q.meio*5:Math.sign(q.vx||1)*2.6);const d=q.vx<0?-1:1;
    if(q.meio){if(q.z<14&&q.vz<0){q.vz*=-.3;q.vx*=.5;q.z=14;q.a*=.6;if(!q.caiu){q.caiu=true;sfx.lataria(.5);fx.treme=Math.max(fx.treme,4);}}if(q.t>2.6)carrosAr.splice(i,1);continue;}
    if(Math.random()<dt*50)solta(q.x+rand(-40,40),PISTA-q.z+rand(-10,10),rand(-20,20),rand(-10,40),rand(.3,.7),LATA,{g:200});
    if(q.t>.3&&Math.abs(q.x-pj.x)<FD.corta&&Math.abs(q.z-pj.z-26)<78&&(cortando(d)||cortando(pj.x<q.x?-1:1))){parteCarro(e,i,q);continue;}
    if(q.z<=18){carrosAr.splice(i,1);bateNaPonte(q.x,.75);sfx.lataria(1);for(let k=0;k<34;k++)solta(q.x+rand(-40,40),PISTA-rand(4,30),rand(-220,220),rand(-260,-30),rand(.4,1.2),k%2?LATA:['#ffe9a0','#ff9a45','#6e4029'],{g:460,s:k%3?2:3});if(Math.abs(pj.x-q.x)<56&&pj.z<44){fereHeroi(pj.x<q.x?-1:1);if(hist.chefe!=='luta')return;}}}}
function parteCarro(e,i,q){carrosAr.splice(i,1);for(const s of[-1,1])carrosAr.push({...q,meio:s,t:0,vx:s*rand(120,190),vz:rand(150,230),x:q.x+s*18});feito('fardo2');sfx.corteV();sfx.lataria(1);aco(440,.06,1.6);sfx.instante();vibra([0,1,.9,.22],[.3,.4,.3,.2]);bate(.2,8,pj.f);fx.lento=.7;somaEstilo(45);ganhaFome('atras',3);grito('CORTOU AO MEIO','#9fe8ff');Object.assign(clarao,{t:.4,x:q.x,y:PISTA-q.z,a:Math.PI/2-.2*pj.f});
  for(let k=0;k<50;k++)solta(q.x,PISTA-q.z+rand(-22,22),rand(-260,260),rand(-220,90),rand(.3,.9),k%2?['#ffffff','#ffe9a8','#8fb4ff']:LATA,{g:380,risco:k%2});pj.imune=Math.max(pj.imune,.35);chefe.postura+=36;if(chefe.postura>=100&&!['tonto','vira'].includes(e.est))derruba(e);}
// cabeça e tronco perseguem a pose do momento
function posaFardo(e,dt){const t=amb.t,cena=hist.cena==='ergue',caido=['tonto','cai','preso'].includes(e.est),k=1-Math.pow(caido?.0008:.03,dt);fd.treme=Math.max(0,fd.treme-dt);if(!cena){fd.gy=lerp(fd.gy,caido?52:0,k);fd.hz=lerp(fd.hz,caido?FD.cai:(e.est==='vira'||e.est==='sacode'?FD.nuca+22:FD.nuca-(e.g==='varre'&&e.est==='ataca'?16:0)+Math.sin(t*1.3)*2.5),k);}
  fd.hx=lerp(fd.hx,fd.gx+(e.est==='sacode'?Math.sin(t*30)*13:caido?0:clamp((pj.x-fd.gx)*.12,-18,18)),1-Math.pow(.02,dt));
  if(e.est==='preso'||e.est==='cai'){for(let s=0;s<2;s++){fd.M[s].x=lerp(fd.M[s].x,fd.gx+(s?1:-1)*122,k);fd.M[s].z=lerp(fd.M[s].z,0,k);}if(hist.cena==='apaga')e.x=fd.hx;e.z=0;}}
const pregoFardo=(e,i)=>{const s=i%2,[x,y,a]=i<2?[fd.M[s].x,PISTA-14-fd.M[s].z,Math.PI/2+(s?1:-1)*.34]:[fd.hx+(s?22:-22),PISTA-fd.hz-12,Math.PI/2+(s?1:-1)*.8];return{x,y,ang:a};};
CHEFOES.fardo={nome:FARDO,sub:'O QUE CARREGA QUEM FUGIU',passo:passoFardo,posa:posaFardo,fere:fereFardo,desenha:desenhaFardo,prego:pregoFardo,alto:0,tonto:FD.tonto};
INTERROGA.fardo=[[EU,'QUEM ESTAVA NESSES CARROS?',2.4],[FARDO,'GENTE CANSADA. EU CARREGO.',2.8],[EU,'ELES PEDIRAM?',1.8],[FARDO,'TODOS PEDIRAM.',2],[EU,'MENTIRA.',1.5],[FARDO,'NA FRENTE TEM COISA DE FERRO. ELA NÃO CARREGA NINGUÉM. ELA APAGA.',4.2],[EU,'QUEM FEZ ELA?',1.8],[FARDO,'VOCÊS.',2]];
SUPLICA.fardo=[[FARDO,'SE EU CAIR, ELES CAEM JUNTO!',2.6],[EU,'ELES JÁ PODEM DESCER.',2.4]];

// ---------- arte: peças pintadas uma vez ----------
function fazFardo(){const n=ruido(808),rocha=(q,x,y,u,bord)=>{const v=n(x/9,y/7)*.6+n(x/3.2,y/3)*.4;return bord?BARRO[4]:u>.62&&v>.42?BARRO[3]:v>.66?BARRO[3]:v<.32?BARRO[0]:u>.1?BARRO[2]:BARRO[1];};
  // corpo: 360 x 340, ponte em y=256
  const[c,q]=novo(360,340),X0=180,Y0=256,carroEm=(x,z,a,k)=>{q.save();q.translate(X0+x,Y0-z);q.rotate(a);q.drawImage(estrada.carros[k],-LC/2-2,-AC/2-3);q.restore();};
  for(const[x,z,a,k]of[[-96,96,-1.25,1],[98,100,1.2,0],[-74,168,-.5,2],[78,170,.46,1],[2,196,.06,0],[-34,222,-.22,1],[46,228,.3,2]])carroEm(x,z,a,k);
  for(let z=-84;z<152;z++){const l=z<60?lerp(60,82,smooth((z+84)/144)):z<128?lerp(82,96,smooth((z-60)/68)):lerp(96,30,Math.pow((z-128)/24,1.5)),y=Y0-z;for(let i=-l;i<l;i++){const u=i/l,o=n((X0+i)/6,y/6)*5;if(Math.abs(i)>l-o)continue;const peito=z>70&&z<130&&Math.abs(i)<60,cost=peito&&(z+Math.abs(i)*.35|0)%13<3;R(q,X0+i,y,1,1,cost?(n(i/5,z/3)>.35?BARRO[3]:BARRO[0]):rocha(q,X0+i,y,z/150-Math.abs(u)*.5,Math.abs(i)>l-o-1.6&&z>40));}}
  for(let i=0;i<9;i++){let x=X0+(acaso(i*3)-.5)*120,y=Y0-20-acaso(i*7)*110;for(let k=0;k<26;k++){R(q,x,y,2,1,k%4?'#08080b':'#c98a45');x+=acaso(i*31+k)*5-2.4;y+=1.3;}}                // fendas
  const corrente=(x0,z0,x1,z1,s)=>{const L=Math.hypot(x1-x0,z1-z0);for(let i=0;i<L;i+=5){const u=i/L,x=X0+lerp(x0,x1,u),y=Y0-lerp(z0,z1,u)+Math.sin(u*Math.PI)*s;R(q,x-2,y-2,5,5,'#0c0d10');R(q,x-1,y-1,(i/5|0)%2?4:2,(i/5|0)%2?2:4,'#8d8a7c');R(q,x-1,y-1,1,1,'#f0e2b4');}};corrente(-88,134,56,52,12);corrente(88,134,-56,52,12);corrente(-92,120,92,120,26);corrente(-60,30,60,30,14);
  fd.corpo=c;
  // cabeça: 84 x 92. Pedra gasta, grade de carro no lugar dos dentes, dois faróis
  const[h,p]=novo(84,92);for(let y=0;y<92;y++){const v=y/92,l=v<.3?lerp(20,35,smooth(v/.3)):v<.55?35-(v-.3)*14:lerp(31,19,smooth((v-.55)/.45));for(let i=-l;i<l;i++){const o=n(i/4+40,y/5)*4;if(Math.abs(i)>l-o)continue;const u=i/l,fundo=v>.55&&v<.72&&Math.abs(u)>.5;R(p,42+i,y,1,1,fundo?BARRO[0]:rocha(p,i+300,y,.75-v*.6-Math.abs(u)*.4,y<3||Math.abs(i)>l-o-1.5));}}
  for(const s of[-1,1]){for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){const d=Math.hypot(i,j);if(d<12.5)R(p,42+s*17+i,40+j,1,1,d>10.5?'#0b0b0e':d>9?'#8d8a7c':'#3a372c');}for(let i=0;i<18;i++)R(p,42+s*(5+i*1.4),25+i*.42-(i>12?(i-12)*.2:0),3,4,BARRO[i%5?3:4]);}                 // órbitas e sobrancelha pesada
  for(let i=-15;i<=15;i++){const a=62+Math.abs(i)*.12;R(p,42+i,a,1,18-Math.abs(i)*.35,i%5===0?'#0b0b0e':'#6f6d64');R(p,42+i,a,1,1,'#e4d6a6');if(i%5!==0)R(p,42+i,a+6,1,2,'#26282c');}R(p,39,40,6,12,BARRO[0]);for(let i=0;i<14;i++)R(p,40+Math.sin(i)*1.5,4+i*1.6,2,2,i%3?'#08080b':'#c98a45');fd.cab=h;
  // mão fechada: 66 x 52
  const[m,w]=novo(70,56);for(let k=0;k<4;k++)for(let j=-15;j<=24;j++)for(let i=-8;i<=8;i++){const d=j<0?Math.hypot(i,j*.62):Math.abs(i)+(j>18?(j-18)*.8:0);if(d<8.6)R(w,13+k*14.5+i,24+j+(k===0||k===3?3:0),1,1,j<-6&&d>6?BARRO[4]:rocha(w,k*31+i+90,j+60,.5-j*.03,false));}for(let k=0;k<3;k++)for(let j=0;j<30;j++)R(w,20+k*14.5,20+j,1,1,'#08080b');for(let i=4;i<66;i++)for(let j=0;j<11;j++)if(n(i/4,j/3)>.25)R(w,i,j+1+Math.abs(i-35)*.12,1,1,j<1?BARRO[4]:rocha(w,i+200,j,.5,false));fd.mao=m;
  // blocos do braço
  fd.bloco=[40,36,32,28].map((l,k)=>{const[b,z]=novo(l+4,l+4),r=l/2;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j)+n((i+k*40)/4,j/4)*5-2;if(d<r)R(z,r+2+i,r+2+j,1,1,rocha(z,i+k*50,j+k*30,-j/r*.8,j<0&&d>r-1.7));}return b;});}
// corpo atrás da ponte; dormindo, só o monte de carros aparece
function desenhaCorpoFardo(cx){if(hist.cap!==4||(hist.chefe==='vencido'&&(!chefe.e||chefe.e.t>5)))return;if(!fd.corpo)fazFardo();const e=chefe.e,x=Math.round(fd.gx-cx),afunda=e&&e.est==='morto'?Math.pow(e.t,1.8)*26:0,tr=fd.treme>0?rand(-1,1)*2:0;if(x<-260||x>W+260)return;const y=PISTA+1+fd.gy+afunda+Math.sin(amb.t*1.3)*1.5;g.drawImage(fd.corpo,Math.round(x-180+tr),Math.round(y-256));
  if(hist.chefe!=='nada'){const p=(amb.t*2|0)%2,F=chefe.fase===2||hist.cena==='ergue';for(const[a,z]of[[-112,150],[116,152],[60,200],[-54,206]])if(F&&(a>0)===!!p)luz(x+a,y-z,20,'#ff8a3d',.8*fd.luz);}
  if(afunda){const d=afunda;for(const s of[0,1]){bracoFardo(s,cx,d);}cabecaFardo(x,y-FD.cai+30,0);}
  else if(hist.chefe==='nada')luz(x,y-150,60,'#ffe9a0',.06);}
function bracoFardo(s,cx,dy=0){const[ox,oz]=ombroF(s),m=fd.M[s],x0=ox-cx,y0=PISTA+1-oz+dy,x1=m.x-cx,y1=PISTA+1-m.z-30+dy,[jx,jy]=junta(x0,y0,x1,y1,FD.braco*.98,s?-1:1),B=fd.bloco,poe=(b,x,y)=>g.drawImage(b,Math.round(x-b.width/2),Math.round(y-b.height/2));
  if(chefe.e?.est==='crava'&&s===fd.s&&ESCADA[0].x0<1e8){for(let i=9;i>=2;i--){const u=i/9;poe(B[u>.7?0:u>.4?1:2],lerp(x1,x0,u)+(s?1:-1)*Math.sin(u*Math.PI)*10,PISTA+1+6-u*145);}g.drawImage(fd.mao,Math.round(x1-35),Math.round(y1-18));return;}   // preso, o braço estica e vira escada
  for(let i=0;i<=4;i++)poe(B[i<2?0:1],lerp(x0,jx,i/4.5),lerp(y0,jy,i/4.5));for(let i=0;i<=5;i++)poe(B[i<2?1:i<4?2:3],lerp(jx,x1,i/5.2),lerp(jy,y1,i/5.2));g.drawImage(fd.mao,Math.round(x1-35),Math.round(y1-18));}
function cabecaFardo(x,y,luzes){const e=chefe.e,br=e&&e.branco>0;g.drawImage(fd.cab,Math.round(x-42),Math.round(y-46));const L=luzes*(e?.est==='tonto'?((amb.t*9|0)%3?.35:.8):1);for(const s of[-1,1]){const X=x+s*17,Y=y-6;if(L>.05){for(let j=-8;j<=8;j++){const l=Math.sqrt(64-j*j);g.globalAlpha=Math.min(1,L);R(g,X-l,Y+j,l*2,1,br?'#ffffff':Math.abs(j)<5?'#fffbe0':'#ffe08a');}g.globalAlpha=1;luz(X,Y,40,chefe.fase===2?'#ff9a45':'#ffe9a0',.7*L);}}if(br){luz(x,y,50,'#ffffff',.5);}}
function desenhaFardo(e,cx){if(e.est==='morto'||!fd.corpo)return;const x=fd.hx-cx,tr=(fd.treme>0||e.pavor)?rand(-1,1)*2:0,y=PISTA+1-fd.hz,ny=PISTA+1-138+fd.gy;
  for(let s=0;s<2;s++)if(fd.M[s].z>-70){const X=fd.M[s].x-cx;g.globalAlpha=.55;R(g,X-30,PISTA+1,60*clamp(1-fd.M[s].z/260,.25,1),3,'#08080b');g.globalAlpha=1;bracoFardo(s,cx);if(e.branco>0&&e.est==='crava'&&s===fd.s)luz(X,PISTA-26,44,'#ffffff',.6);}
  if(hist.cena==='ergue'&&hist.t<DF.sobe&&fd.gy>90){if(fd.luz>.04)for(const s of[-1,1]){luz(fd.gx-cx+s*17,PISTA-34,34,'#ffe9a0',fd.luz*.9);R(g,fd.gx-cx+s*17-6,PISTA-39,12,9,fd.luz>.5?'#fffbe0':'#8f8768');}return;}
  for(let i=0;i<4;i++){const b=fd.bloco[1];g.drawImage(b,Math.round(lerp(fd.gx-cx,x,i/4)-b.width/2),Math.round(lerp(ny,y+6,i/4)-b.height/2));}cabecaFardo(x+tr,y,fd.luz);
  if(fd.pega>=0){const m=fd.M[fd.s];g.save();g.translate(Math.round(m.x-cx),Math.round(PISTA-m.z-38));g.rotate((fd.s?1:-1)*.12+Math.sin(amb.t*16)*.02);g.drawImage(estrada.carros[fd.pega],-LC/2,-AC/2);g.restore();}
  if(e.est==='crava'){const k=.6+.4*Math.sin(amb.t*8);for(const p of ESCADA)if(p.x0<1e8){const X=p.x0-cx,l=p.x1-p.x0;R(g,X,p.y,l,6,'#26282c');R(g,X,p.y,l,2,'#f0e2b4');R(g,X,p.y+2,l,2,'#8d8a7c');}luz(fd.gx-cx,PISTA-166,34,'#9fe8ff',k*.7);luz(fd.M[fd.s].x-cx,PISTA-24,40,'#9fe8ff',k*.45);}}
function desenhaFardoFrente(cx){if(hist.cap!==4||!chefe.e)return;const e=chefe.e,t=amb.t;for(const q of rachas){const x=q.x-cx;for(let i=-9;i<=9;i++){const h=(1-Math.abs(i)/10)*15*(.8+.2*Math.sin(t*30+i));R(g,x+i,PISTA+1-h,1,h,i*q.d>3?'#e4d6a6':i%3?'#3b3d40':'#6f6d64');}}
  for(const q of carrosAr){const im=estrada.carros[q.k],x=Math.round(q.x-cx),y=Math.round(PISTA-q.z);if(!q.meio){const k=clamp(q.t/FD.carro,0,1),X=q.alvo-cx,r=lerp(64,44,k);for(let i=0;i<44;i++){const a=i/44*TAU;R(g,X+Math.cos(a)*r,PISTA+2+Math.sin(a)*r*.12,3,1,k>.6?'#ffffff':'#ff6f8f');}}
    g.save();g.translate(x,y);g.rotate(q.a);g.globalAlpha=q.meio?clamp((2.6-q.t)*1.6,0,1):1;if(q.meio){const w=im.width/2;g.drawImage(im,q.meio<0?0:w,0,w,im.height,-w/2,-im.height/2,w,im.height);R(g,q.meio<0?w/2-2:-w/2,-im.height/2+3,2,im.height-8,q.t<.5?'#ffffff':q.t<1.1?'#ffb45e':'#8a4a2a');}else g.drawImage(im,-im.width/2,-im.height/2);g.restore();g.globalAlpha=1;}
  if(hist.chefe!=='luta'||e.est!=='aviso')return;const m=fd.M[fd.s],k=clamp(e.t/e.T.aviso,0,1);
  if(e.g==='soco'){const x=m.x-cx,r=lerp(70,38,k);g.globalAlpha=.25+.4*k;R(g,x-r*.8,PISTA+1,r*1.6,4,'#08080b');g.globalAlpha=1;for(let i=0;i<40;i++){const a=i/40*TAU;R(g,x+Math.cos(a)*r,PISTA+2+Math.sin(a)*r*.13,2,1,k>.78?'#ffffff':'#ff6f8f');}}
  if(e.g==='varre'){const d=fd.s?-1:1;for(let i=30;i<360;i+=10)if(i/360<k*1.3)R(g,m.x-cx+d*(i+t*120%10),PISTA-6,5,1,k>.75?'#ffffff':'#ff6f8f');}}

// ---------- música e som ----------
// marcha lenta de quem carrega peso: dois golpes e um respiro. Quando ele desaba, a orquestra vira (colosso.js)
const MARCHA=[[33,45,52,57],[31,43,50,55],[29,41,48,57],[32,44,51,56]];
function musicaFardo(t,i){if(chefe.e?.est==='tonto'){musicaVirada(t,i,COLOSSO.vira);return COLOSSO.vira;}const F2=chefe.fase===2,M=F2?.3:.36,k=i%12,a=MARCHA[(i/12|0)%4],b=[1,0,0,.7,0,0,0,0,F2?.4:0,.45,F2?.35:0,F2?.45:0][k];if(b)tambao(t,b);
  if(k===0||k===3)voz('sawtooth',hz(a[0]),t,M*2.4,.13,{at:.03,corte:420,fim:.3});if(F2&&k%2===1)voz('sawtooth',hz(a[1+(k>>1)%2]),t,M*.5,.07,{at:.012,corte:900,fim:.08});if(k===0){coro(a[2]+12,t,M*11,.034);coro(a[3]+12,t+M*3,M*8,.026);cordas(a[2],t,M*11,.05,F2?1500:800);}
  if(k===6){trompa(a[1],t,M*3,.085);trompa(a[2],t+M*.04,M*3,.06);}if(F2&&k===9)trompa(a[3],t,M*2.6,.07);return M;}
CHEFES4.fardo={arena:{a:C4.pa+30,b:C4.pb-30,gatilho:1e9,cai:15250},zera:zeraFardo,cena:comecaErgue,passo:passoErgue,volta:voltaAoFardo,foco:()=>fd.gx,musica:musicaFardo,fundo:desenhaCorpoFardo,frente:desenhaFardoFrente};
Object.assign(sfx,{
  lataria:(f=1)=>{for(let i=0;i<6;i++){const a=i*rand(.02,.05);chiado(.12,.28*f,'bandpass',rand(700,2600),300,a);tom('square',rand(180,520),rand(90,160),.16,.05*f,a);}tom('sine',90,38,.4,.35*f);},
  alarme:(v=.5)=>{for(let i=0;i<9;i++){tom('square',i%2?620:830,i%2?610:820,.15,.035*v,i*.17);tom('square',i%2?415:555,i%2?410:550,.15,.02*v,i*.17);}},
  farol:()=>{chiado(.05,.2,'highpass',3000,1500);tom('sine',118,120,1.4,.12);tom('triangle',236,240,1.2,.05);},
  urro:()=>{sfx.metal(29,3.4,.7);tom('sawtooth',74,40,1.9,.24);tom('sawtooth',79,43,1.8,.18,.04);tom('square',148,70,1.5,.05,.02);chiado(1.7,.28,'lowpass',900,140);sfx.abalo(.6);},
  rangeFerro:()=>{tom('sawtooth',rand(130,180),rand(70,100),.7,.05);chiado(.6,.07,'bandpass',1500,600);}});
