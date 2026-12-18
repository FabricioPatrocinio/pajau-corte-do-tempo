// Serafim, o arqueiro vendado: chefe do capítulo 3. Pedido do usuário: repelir TODAS as flechas antes do corpo para surgir atrás dele; ele foge.
// salva = flechas em ritmo, contadas sobre a cabeça dele · pesada = uma só, que quebra a guarda · chuva = caem do céu, só desviar.
// Aparou a salva inteira: Pajau surge nas costas e ele fica aberto. Fora disso o corte entra pela metade e ele foge.
'use strict';
const SERAFIM='SERAFIM',SF={vel:430,forte:700,ritmo:[.5,.4],n:[[3,4],[4,6]],mira:.2,aberto:3.1,fuga:[2.6,1.9],corta:54,perto:104,voo:.78};
TIPOS.serafim={hp:105,vel:0,perto:230,corpo:12,alt:35,aviso:.8,ativo:1,rec:.6,espera:[.5,1],chefe:true};
Object.assign(GL,{salva:{aviso:.85},pesada:{aviso:1.35},chuva:{aviso:.9}});
Object.assign(ARENAS,{3:{a:10010,b:10720,gatilho:1e9,cai:10440}});
const PLUMA=['#ffffff','#e4e8f2','#a9b2c8','#5d667e'],flechas=[],salva1={n:0,foi:0,rep:0,ok:false,prox:0,marcas:[]};
const ombro=e=>[e.x+e.p.inc*e.f,chao(e.x)-e.z+e.p.qy-23];
function nasceSerafim(x=ARENA.cai,z=0){const i=inimigos.findIndex(e=>e.tipo==='serafim');if(i>=0)inimigos.splice(i,1);const e=chefe.e=nasce('serafim',x);e.T={...TIPOS.serafim};e.g='salva';e.p={...POSE.cruz};e.z=z;e.mira=Math.PI;e.fuga=1;e.puxa=0;inimigos.push(e);Object.assign(chefe,{fase:1,postura:0,ultimo:'',hpL:1});chefe.espadas.length=chefe.fogos.length=flechas.length=0;return e;}
function comecaSerafim(de=1.1){hist.chefe='luta';hist.cena='livre';hist.trava=false;hist.silencio=true;chefe.viu=true;chefe.titulo=0;povo.est='dentro';for(const p of POVO){p.ve=0;p.X=C3.queda;}if(!chefe.e||!inimigos.includes(chefe.e))nasceSerafim();Object.assign(chefe.e,{est:'livre',t:0,esp:de,z:0,f:-1});hist.feitos.delete('repele');}
function voltaAoSerafim(){nasceSerafim();comecaSerafim(1.6);}
// ---------- flechas ----------
function atira(e,forte=false){const[ox,oy]=ombro(e),a=Math.atan2(peY()-26-oy,pj.x-ox);e.mira=a;e.f=pj.x<e.x?-1:1;flechas.push({x:ox+Math.cos(a)*26,y:oy+Math.sin(a)*26,a,v:forte?SF.forte:SF.vel,t:0,est:'voa',forte,r:[]});e.puxa=0;e.recuo=.16;
  toca('corre',forte?.8:.5,forte?.7:1.25);tom('triangle',forte?120:210,forte?60:120,.22,.16);aco(forte?240:520,.03,.8);if(forte){sfx.abalo(.4);vibra([0,.6,.4,.14]);fx.treme=5;}for(let i=0;i<10;i++)solta(ox+Math.cos(a)*30,oy+Math.sin(a)*30,Math.cos(a)*rand(30,160)+rand(-40,40),Math.sin(a)*90+rand(-40,40),rand(.2,.4),PLUMA,{risco:1});}
function repeliu(f,e,devolve){salva1.rep++;f.est=devolve?'volta':'cai';f.t=0;f.vx=-Math.cos(f.a)*rand(60,150);f.vy=-rand(150,260);const n=[0,3,5,7,10,12][Math.min(5,salva1.rep-1)];aco(440*Math.pow(2,n/12),.05,1.1);sfx.bloqueia();bate(f.forte?.14:.05,f.forte?6:2.4,pj.f);somaEstilo(12);ganhaFome('flecha',1);vibra([0,.3+salva1.rep*.08,.6,.07]);
  for(let i=0;i<12;i++)solta(f.x,f.y,rand(-190,190),rand(-190,60),rand(.15,.4),['#ffffff','#ffe9a8','#8fb4ff'],{g:260,risco:1});fx.ondas.push({x:f.x,y:f.y,r:26,l:.25,L:.25,c:'#ffffff',ach:1});
  if(salva1.ok&&salva1.rep>=salva1.n){salva1.ok=false;surgeAtras(e);}}
function passoFlechas(dt){const e=chefe.e;for(let i=flechas.length-1;i>=0;i--){const f=flechas[i];if(!f)continue;f.t+=dt;      // surgeAtras esvazia a lista no meio do laço
  if(f.est==='voa'){f.r.push([f.x,f.y]);if(f.r.length>9)f.r.shift();f.x+=Math.cos(f.a)*f.v*dt;f.y+=Math.sin(f.a)*f.v*dt;if(Math.random()<dt*40)solta(f.x,f.y,rand(-10,10),rand(-10,10),.4,PLUMA,{});const s=Math.cos(f.a)<0?-1:1,dx=Math.abs(f.x-pj.x),dy=Math.abs(f.y-peY()+26);
    if(pj.hp>0&&!f.foi&&!f.chuva){if(dx<SF.corta&&dy<40&&cortando(s))repeliu(f,e,f.forte);
      else if(dx<13&&dy<31&&pj.est!=='esquiva'){const de=pj.est==='defesa',frente=s*pj.f<0;
        if(de&&pj.t<DUELO.perfeita){sfx.perfeita();grito('DEVOLVIDA','#9fe8ff');repeliu(f,e,true);}
        else if(de&&frente&&!(f.forte&&pj.guarda<4)){pj.guarda-=f.forte?3.5:1;pj.gEspera=1.1;pj.vx=s*(f.forte?220:70);repeliu(f,e,false);if(pj.guarda<=0){pj.guarda=0;pj.est='dor';pj.t=-.3;grito('GUARDA QUEBRADA','#ff6f8f');}}
        else{salva1.ok=false;f.foi=true;if(fereHeroi(s)){flechas.splice(i,1);continue;}}}
      else if(dx>SF.corta&&(f.x-pj.x)*s>0)f.foi=true,salva1.ok=false;}
    if(f.chuva&&Math.abs(f.x-pj.x)<13&&f.y>peY()-50&&f.y<peY()&&!f.foi&&pj.est!=='esquiva'){f.foi=true;fereHeroi(pj.x<f.x?-1:1);}
    if(f.y>chao(f.x)-5){f.y=chao(f.x)-5;f.est='fincada';f.t=0;sfx.peso();const w=naAgua(f.x);if(w){ondaNaAgua(f.x,f.chuva?2:1);som2.gota();}for(let k=0;k<9;k++)solta(f.x,w?w.n:f.y,rand(-70,70),rand(-170,-40),rand(.2,.5),w?GOTA:PLUMA,{g:420});}
    else if(f.x<ARENA.a-260||f.x>ARENA.b+260||f.y<-TOPO-200)flechas.splice(i,1);}
  else if(f.est==='volta'){const[ox,oy]=[e.x,meioY(e)];f.a=Math.atan2(oy-f.y,ox-f.x);f.r.push([f.x,f.y]);if(f.r.length>9)f.r.shift();f.x+=Math.cos(f.a)*720*dt;f.y+=Math.sin(f.a)*720*dt;if(Math.hypot(ox-f.x,oy-f.y)<18||f.t>1.2){flechas.splice(i,1);if(hist.chefe==='luta')fere(e,{dano:f.forte?5:2,dir:Math.cos(f.a)<0?-1:1,forca:2,para:.07});if(hist.cena!=='livre')return;}}
  else if(f.est==='cai'){f.vy+=620*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.a+=dt*14;if(f.y>chao(f.x)-3)flechas.splice(i,1);}
  else if(f.est==='sobe'){f.y-=760*dt;if(f.y<-TOPO-60)flechas.splice(i,1);}
  else if(f.t>1.6)flechas.splice(i,1);}
  for(let i=salva1.marcas.length-1;i>=0;i--){const m=salva1.marcas[i];m.t-=dt;if(m.t<=0){salva1.marcas.splice(i,1);flechas.push({x:m.x,y:chao(m.x)-400,a:Math.PI/2,v:1150,t:0,est:'voa',chuva:true,r:[]});}}}
// a recompensa: o tempo falha e ele está nas costas do anjo
function surgeAtras(e){const x0=pj.x,y0=peY(),d=e.x>=pj.x?1:-1;flechas.length=0;e.z=0;e.est='tonto';e.t=0;e.vx=0;e.puxa=0;e.f=-d;let lado=d;if(e.x+d*36>ARENA.b-12||e.x+d*36<ARENA.a+12)e.x-=d*44;
  pj.piso=null;pj.z=0;pj.vz=0;pj.x=e.x+lado*36;pj.f=-lado;pj.est='pose';pj.t=.05;pj.vx=0;pj.cabelo=[];pj.panos=null;pj.imune=Math.max(pj.imune,.9);for(const k in fila)fila[k]=0;const y1=peY();
  for(let i=0;i<12;i++){const k=i/12;fx.ecos.push({x:lerp(x0,pj.x,k),y:lerp(y0,y1,k)-Math.sin(k*Math.PI)*10,f:d,anim:'Run',q:i%8,l:.14+k*.45,L:.6});}
  Object.assign(clarao,{t:.4,x:(x0+pj.x)/2,y:y1-25,a:Math.atan2(y1-y0,pj.x-x0)});fx.ondas.push({x:pj.x,y:y1-26,r:54,l:.45,L:.45,c:'#9fe8ff',ach:1},{x:x0,y:y0-26,r:34,l:.3,L:.3,c:'#ffffff',ach:1});
  sfx.corteV();sfx.surge();sfx.instante();sfx.abalo(.45);vibra([0,.9,.8,.18],[.3,.4,.2,.2]);bate(.16,6,d);fx.lento=.85;somaEstilo(50);ganhaFome('atras',4);ondaNaAgua(pj.x,2);feito('repele');
  grito('NAS COSTAS','#9fe8ff');fala(sorte(['OUVIU ESSA?','ACABARAM AS FLECHAS?','EU CONTEI TODAS.','AQUI ATRÁS.']));fere(e,{dano:3,dir:-lado,ang:.2,forca:2,para:0,mudo:true});}
// ---------- dano ----------
function fereSerafim(e,{dano,dir,ang,forca,mudo,para}){if(hist.chefe!=='luta'||e.est==='vira'||e.est==='voa'||e.z>70)return false;const aberto=e.est==='tonto'||cerco.on,d=dano*(ultAtiva()?1.6:1)*(aberto?1.45:.5);e.hp-=d;e.branco=.06;impacto(e.x,meioY(e),dir>0?ang:Math.PI-ang,forca,TOM.pajau);
  if(!mudo)toca('impacto',.75);sfx.peso();sfx.abalo(.1+Math.min(3,forca)*.07);bate(para,1.5+forca,dir);somaEstilo(aberto?8+forca*5:3);for(let i=0;i<5+d*2;i++)solta(e.x+rand(-8,8),meioY(e)+rand(-16,16),dir*rand(10,120),rand(-120,10),rand(.6,1.5),PLUMA,{g:60,a:.95,s:rand()<.4?2:1,onda:20});
  if(e.hp<=0){flechas.length=0;salva1.marcas.length=0;morreChefe(e,dir);return true;}
  if(chefe.fase===1&&e.hp<=e.T.hp*.5){viraSerafim(e);return true;}
  if(!aberto&&!ultAtiva()&&e.fuga<1.5)foge(e);return true;}
function viraSerafim(e){chefe.fase=2;Object.assign(e,{est:'vira',t:0,vx:0,puxa:0});flechas.length=0;salva1.ok=false;sfx.trovao(.8,0,.1);raioNoCeu(true,true);sfx.metal(34,3.6,.8);sfx.abalo(.9);vibra([0,1,.7,.5],[.8,.5,.4,.3]);fx.treme=11;fx.lento=1;grito('ELE ESCUTA O SEU CORAÇÃO','#dfe8ff');fx.ondas.push({x:e.x,y:meioY(e),r:140,l:.7,L:.7,c:'#ffffff',ach:1});
  if(Math.abs(pj.x-e.x)<120&&!ultAtiva())pj.vx=Math.sign(pj.x-e.x||1)*280;for(let i=0;i<70;i++){const a=rand(TAU),v=rand(40,280);solta(e.x,meioY(e),Math.cos(a)*v,Math.sin(a)*v,rand(.6,1.8),PLUMA,{a:.95,s:rand()<.4?2:1,onda:18});}}
// ---------- decisões ----------
function foge(e){const alto=chefe.fase===2&&Math.random()<.45,op=(alto?[[10482,122],[10552,82]]:[[ARENA.a+70,0],[ARENA.b-60,0],[10250,0],[10400,0]]).filter(([x])=>Math.abs(x-pj.x)>(alto?110:190)&&Math.abs(x-e.x)>40),[x,z]=op.length?sorte(op):[pj.x<(ARENA.a+ARENA.b)/2?ARENA.b-60:ARENA.a+70,0];
  Object.assign(e,{est:'voa',t:0,vx:0,puxa:0,de:[e.x,e.z],para:[x,z?chao(x)-(Math.round(chao(10370))-z):0],fuga:SF.fuga[chefe.fase-1]});salva1.ok=false;chiado(.5,.3,'bandpass',300,900);chiado(.4,.22,'bandpass',260,800,.28);ondaNaAgua(e.x,2);for(let i=0;i<22;i++)solta(e.x+rand(-16,16),meioY(e)+rand(-20,30),rand(-90,90),rand(-70,50),rand(.8,2),PLUMA,{g:26,a:.96,s:rand()<.4?2:1,onda:24});}
function escolheFlecha(){const F2=chefe.fase===2,l=[['salva',4],['pesada',chefe.ultimo==='pesada'?.2:1.8],['chuva',chefe.ultimo==='chuva'?.1:F2?2:1]];let s=rand(l.reduce((a,[,p])=>a+p,0));for(const[n,p]of l)if((s-=p)<=0)return n;return'salva';}
function passoSerafim(e,dt){if(e.est==='morto'||hist.chefe!=='luta'){passoFlechas(dt);return;}const F=chefe.fase-1,dx=pj.x-e.x,ad=Math.abs(dx);chefe.titulo+=dt;e.fuga=Math.max(0,e.fuga-dt);e.recuo=Math.max(0,(e.recuo||0)-dt);const alvoA=()=>{const[ox,oy]=ombro(e);return Math.atan2(peY()-26-oy,pj.x-ox);};
  if(!['tonto','voa','vira'].includes(e.est))e.f=dx<0?-1:1;
  if(e.est==='livre'){e.puxa=0;if(pj.hp>0&&ad<SF.perto&&e.fuga<=0&&e.z<60)foge(e);else if((e.esp-=dt)<=0&&pj.hp>0&&!ultAtiva()){const g0=escolheFlecha();e.g=chefe.ultimo=g0;e.est='aviso';e.t=0;e.T.aviso=GL[g0].aviso*(F?.85:1);if(g0!=='chuva'){const[a,b]=SF.n[F];Object.assign(salva1,{n:g0==='pesada'?1:a+Math.floor(rand(b-a+1)),foi:0,rep:0,ok:true});}tom('sawtooth',80,g0==='pesada'?170:130,e.T.aviso,.05);sfx.aviso();}}
  else if(e.est==='aviso'){e.puxa=smooth(e.t/(e.T.aviso*.9));if(e.g!=='chuva'&&!(e.g==='pesada'&&e.t>e.T.aviso-.22))e.mira=alvoA();else if(e.g==='chuva')e.mira=-Math.PI/2-e.f*-.25;if(e.g==='pesada'){vibraSempre(e.puxa*.35,e.puxa*.3);if(Math.random()<dt*60){const a=rand(TAU),[ox,oy]=ombro(e);solta(ox+Math.cos(a)*40,oy+Math.sin(a)*40,-Math.cos(a)*90,-Math.sin(a)*90,.42,['#ffffff','#ff9fb5','#ff2f5c'],{a:1});}}
    if(e.t>=e.T.aviso){e.est='ataca';e.t=0;salva1.prox=0;if(e.g==='chuva'){const n=F?8:6;for(let i=0;i<3;i++)flechas.push({x:e.x+e.f*(8+i*5),y:meioY(e)-40-i*20,a:-Math.PI/2,v:0,t:0,est:'sobe',r:[]});toca('corre',.6,.9);for(let i=0;i<n;i++)salva1.marcas.push({x:clamp(i%2?pj.x+rand(-150,150):pj.x+(i-n/2)*34,ARENA.a+10,ARENA.b-10),t:1+i*.15,L:1+i*.15});}}}
  else if(e.est==='ataca'){if(e.g==='chuva'){if(e.t>1.1){e.est='rec';e.t=0;}}
    else{salva1.prox-=dt;if(salva1.foi<salva1.n&&salva1.prox<=0){atira(e,e.g==='pesada');salva1.foi++;salva1.prox=SF.ritmo[F];}else if(salva1.foi<salva1.n){e.puxa=smooth(1-salva1.prox/SF.ritmo[F]);e.mira=alvoA();}
      if(salva1.foi>=salva1.n&&!flechas.some(f=>f.est==='voa'&&!f.foi)&&e.est==='ataca'&&e.t>.5){e.est='rec';e.t=0;}}}
  else if(e.est==='rec'){e.puxa=0;if(e.t>e.T.rec*(F?.7:1)){e.est='livre';e.t=0;e.esp=rand(.35,.8)*(F?.7:1);if(ad<150&&e.fuga<=0)foge(e);}}
  else if(e.est==='voa'){const k=clamp(e.t/SF.voo,0,1),s=smooth(k);e.f=e.para[0]<e.de[0]?-1:1;e.x=lerp(e.de[0],e.para[0],s);e.z=lerp(e.de[1],e.para[1],s)+Math.sin(k*Math.PI)*96;if(Math.random()<dt*36)solta(e.x,meioY(e),rand(-20,20),rand(-10,30),rand(.8,1.6),PLUMA,{g:24,onda:22});if(k>=1){e.z=e.para[1];e.est='livre';e.t=0;e.esp=rand(.25,.6);e.vz=0;ondaNaAgua(e.x,1.6);sfx.pouso();}}
  else if(e.est==='tonto'){e.puxa=0;e.z=Math.max(0,e.z-dt*500);if(e.t>SF.aberto){e.fuga=0;foge(e);}}
  else if(e.est==='vira'){e.z=Math.max(0,e.z-dt*300);if(e.t>1.6)foge(e);}
  passoFlechas(dt);if(chefe.e)posaSerafim(e,dt);}
const bracoArco=(a,f)=>{const c=Math.cos(a)*f,s=Math.sin(a);return[c,s];};
function posaSerafim(e,dt){let P=POSE.livreA,v=.0008;const A=e.mira,[c,s]=bracoArco(A,e.f);if(hist.cena==='desce'&&desc.t<DS.pousa)P=POSE.plana;else if(e.est==='preso'||cerco.on)P=POSE.cruz;else if(e.est==='cai'||e.est==='tonto')P=POSE.ajoelha;else if(e.est==='vira')P=POSE.cruz;else if(e.est==='voa')P=POSE.voaA;
  else if(e.puxa>0||e.recuo>0||e.est==='ataca'){const k=e.puxa;P={qx:-3*k,qy:-37,inc:2-3*k,m1x:c*30,m1y:-61+s*30,a:0,m2x:c*(e.recuo>0?-20:16-30*k),m2y:-61+s*(e.recuo>0?-20:16-30*k),p1x:13,p1y:0,p2x:-13,p2y:0};v=1e-8;}
  misturaPose(e,P,v,dt);}
Object.assign(POSE,{livreA:{qx:0,qy:-40,inc:1,m1x:17,m1y:-43,a:1,m2x:-9,m2y:-36,p1x:5,p1y:-1,p2x:-6,p2y:1},plana:{qx:0,qy:-42,inc:0,m1x:24,m1y:-50,a:1,m2x:-24,m2y:-50,p1x:3,p1y:5,p2x:-3,p2y:8},voaA:{qx:0,qy:-38,inc:12,m1x:18,m1y:-40,a:1,m2x:-16,m2y:-52,p1x:-10,p1y:-8,p2x:-20,p2y:-12}});
// ---------- a descida: sem estrondo. Ele vem devagar, e é isso que assusta ----------
const DS={pluma:1.4,luz:6.4,desce:7.4,pousa:15.4,arma:21,tiro:24.2,corta:24.62,fim:26.6},desc={t:0};
function comecaDescida(){Object.assign(hist,{cena:'desce',t:0,trava:true,chefe:'queda',silencio:true});chefe.feitos.clear();legendas.length=0;balao=null;pj.vx=0;desc.t=0;b3.pluma={x:pj.x-26,y:-40};if(chefe.viu)hist.t=DS.arma-.2;}
function passoDescida(dt){const t=desc.t=hist.t,x=ARENA.cai,uma=(id,q,f)=>{if(t>=q&&!chefe.feitos.has(id)){chefe.feitos.add(id);f();}},e=chefe.e;if(pj.est!=='livre'&&pj.est!=='pose'&&t<DS.tiro)pj.est='livre';pj.vx=0;
  uma('a',.3,()=>{calaAgua();if(mus.bus&&som.musicaOn)coro(83,som.ctx.currentTime+.4,6,.02);});uma('a2',1,()=>diz(MENINO,'MÃE... OS PASSARINHOS PARARAM.',2.8));
  const p=b3.pluma;if(p){const n=AGUAS[2].n;if(p.y<n){p.y=Math.min(n,p.y+dt*44);p.x+=Math.sin(t*2.2)*dt*26;}else if(!p.foi){p.foi=1;ondaNaAgua(p.x,1.4);som2.gota();fala('UMA PENA.');}}
  uma('b',DS.luz,()=>{sfx.metal(47,6,.3);if(mus.bus&&som.musicaOn)for(const[m,d]of[[59,0],[66,.8],[71,1.6],[78,2.6],[83,3.8]])coro(m,som.ctx.currentTime+.2+d,7.4-d,.028);vibra([0,.1,.3,1.4]);});
  if(t>DS.desce&&!chefe.e)nasceSerafim(x,330);if(e&&t<DS.pousa+.1){const k=clamp((t-DS.desce)/(DS.pousa-DS.desce),0,1);e.z=330*Math.pow(1-k,1.6);e.f=-1;e.est='livre';if(Math.random()<dt*5)solta(e.x+rand(-40,40),meioY(e)+rand(-30,30),rand(-8,8),rand(6,20),rand(1.5,3),PLUMA,{onda:26,s:rand()<.3?2:1});}
  uma('c',9.2,()=>{diz(ANTIGO,'É UM ANJO. DEUS LEMBROU DA GENTE.',3);diz(LAVA,'AJOELHA, MENINO. AJOELHA.',2.4);});
  uma('d',DS.pousa,()=>{ondaNaAgua(x,3);ondaNaAgua(x-20,2);sfx.abalo(.35);sfx.metal(35,4,.4);vibra([0,.4,.2,.3]);fx.treme=3;});
  uma('e',16.4,()=>{diz(MENINA,'POR QUE ELE TÁ COM OS OLHOS TAMPADOS?',2.8);});
  if(e&&t>DS.arma-.3)e.f=-1;if(e&&t>DS.arma&&t<DS.tiro){e.est='aviso';e.g='salva';const[ox,oy]=ombro(e);e.mira=Math.atan2(chao(10162)-18-oy,10162-ox);e.puxa=smooth((t-DS.arma)/2.4);if(legendas.length<1)uma('f2',DS.arma+1.5,()=>diz(EU,'ELE TÁ MIRANDO NELA.',1.6));}
  uma('f',DS.arma,()=>{legendas.length=0;tom('sawtooth',70,150,3,.06);sfx.coracao();});uma('f1',DS.arma+1.6,()=>sfx.coracao());
  uma('g',DS.tiro,()=>{legendas.length=0;const a=e.mira,[ox,oy]=ombro(e);flechas.push({x:ox+Math.cos(a)*26,y:oy+Math.sin(a)*26,a,v:560,t:0,est:'cena',r:[]});e.puxa=0;e.recuo=.2;toca('corre',.7,.9);sfx.abalo(.35);const x0=pj.x;if(Math.abs(pj.x-10196)>14){some();pj.x=10196;pj.est='pose';pj.t=0;for(let i=0;i<9;i++)fx.ecos.push({x:lerp(x0,10196,i/9),y:peY(),f:-1,anim:'Run',q:i%8,l:.14+i*.04,L:.5});}pj.f=1;sfx.surge();povo.est='foge';povo.t=0;fx.lento=1.1;});
  for(const f of flechas)if(f.est==='cena'){f.r.push([f.x,f.y]);if(f.r.length>9)f.r.shift();f.x+=Math.cos(f.a)*f.v*dt;f.y+=Math.sin(f.a)*f.v*dt;if(f.x<pj.x+26){f.est='cai';f.t=0;f.vx=90;f.vy=-240;pj.est='pose';pj.t=0;arco({ref:pj,f:1,dx:8,dy:-28,rx:64,ry:40,rot:-.3,a0:-2.2,a1:1.3,e:.42,L:.3});aco(660,.08,1.8);sfx.instante();bate(.18,6,1);vibra([0,1,.9,.2]);Object.assign(clarao,{t:.36,x:pj.x+26,y:peY()-28,a:-.5});for(let i=0;i<30;i++)solta(pj.x+26,peY()-28,rand(-260,260),rand(-240,80),rand(.2,.6),['#ffffff','#ffe9a8','#8fb4ff'],{g:260,risco:1});}}
  if(e)e.recuo=Math.max(0,(e.recuo||0)-dt);
  uma('h',DS.tiro+1.1,()=>{if(e)e.est='livre';diz(EU,'CORRE TODO MUNDO PRA TRÁS DA ÁGUA!',2.2);diz(SERAFIM,'EU SÓ ACERTO QUEM MERECE.',2.6);diz(EU,'ELA É UMA CRIANÇA.',2);diz(SERAFIM,'POR ISSO EU NÃO OLHO.',2.8);});
  passoFlechas2(dt);if(e)posaSerafim(e,dt);if(chefe.feitos.has('h')&&!legendas.length){flechas.length=0;comecaSerafim();}}
function passoFlechas2(dt){for(let i=flechas.length-1;i>=0;i--){const f=flechas[i];if(f.est!=='cai')continue;f.vy+=620*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.a+=dt*14;if(f.y>chao(f.x)-3)flechas.splice(i,1);}}
// já viu a cena? um toque pula direto para a luta
aoApertar.push(c=>{if(hist.cena!=='desce'||['KeyF','KeyM'].includes(c)||!chefe.viu||hist.t<DS.arma||legendas.length)return;vib.fila.length=0;fx.lento=0;if(!chefe.e)nasceSerafim();flechas.length=0;comecaSerafim();});
INTERROGA.serafim=[[EU,'QUEM TE MANDOU?',2],[SERAFIM,'NINGUÉM MANDA MAIS. O CÉU ESVAZIOU.',3],[EU,'MENTIRA.',1.5],[SERAFIM,'ELA ESTAVA DE BRANCO. ESPERANDO POR TI.',3.2],[SERAFIM,'E TU NÃO FOI PORQUE JÁ SABIA.',3],[EU,'SABIA DO QUÊ?',1.8],[SERAFIM,'QUE O FIM ERA TEU CONVIDADO.',3.2],[EU,'VOCÊ FALA DEMAIS PRA QUEM NÃO VIU NADA.',2.8]];
SUPLICA.serafim=[[SERAFIM,'ESPERA! EU VI O ROSTO DELA!',2.6],[EU,'COM OS OLHOS TAMPADOS?',2.2]];
// ---------- desenho ----------
const SFT=['#23283a','#59617a','#a7afc4','#eef1f8'];
function desenhaFlecha(f,cx){const x=f.x-cx,c=Math.cos(f.a),s=Math.sin(f.a),L=f.forte?34:24,cor=f.forte?'#ff5a7c':'#ffe9a8';f.r.forEach(([a,b],i)=>{const k=i/f.r.length,n=f.r[i+1]||[f.x,f.y];g.globalAlpha=k*.55;linha(g,a-cx,b,n[0]-cx,n[1],f.est==='volta'?'#8fb4ff':cor,f.forte?3:1);});g.globalAlpha=1;luz(x,f.y,f.forte?26:16,cor,.55);
  for(let i=-L;i<=0;i+=.8)R(g,x+c*i,f.y+s*i,f.forte?2:1,f.forte?2:1,i>-L*.2?'#ffffff':'#e9d9b0');for(let i=0;i<6;i++)for(const l of[-1,1]){R(g,x-c*i-s*l*i*.55,f.y-s*i+c*l*i*.55,1,1,'#ffffff');R(g,x-c*(L-i)-s*l*(1+i*.5),f.y-s*(L-i)+c*l*(1+i*.5),2,1,'#c3cbe0');}}
// asa: penas em leque. bate = 0 fechada, 1 aberta
function asa(x,y,f,abre,T=PLUMA){const cam1=[[13,44,1,'#8f9ab4','#c3cbe0'],[12,31,.62,'#b4bdd2','#e4e8f2'],[9,17,.3,'#d4daea','#ffffff']];
  for(const[n,comp,fora,c0,c1]of cam1)for(let i=n-1;i>=0;i--){const u=i/(n-1),a=lerp(1.7,-.5-abre*.95,u),L=(comp*(.62+.38*Math.sin(.5+u*2.2)))*(.74+abre*.4),c=-Math.cos(a)*f,s1=Math.sin(a),o=(8+u*13)*(.45+abre*.55),px=x+c*o*.55-f*u*abre*9,py=y+s1*o*.35-u*(5+abre*13);
    for(let j=0;j<L;j+=.9){const v=j/L,w=(v<.72?5.6:5.6*Math.sqrt(1-((v-.72)/.28)**2))*(fora>.9?1:.9),X=px+c*j,Y=py+s1*j+v*v*4;for(let k=-w/2;k<w/2;k++)R(g,X-s1*k,Y+c*k,1,1,k*f>w*.3?c0:v>.93&&fora>.9?T[2]:c1);}}}
function coto(x,y,f,t){for(let i=0;i<5;i++){const a=.6-i*.42,L=13+i*4,c=-Math.cos(a)*f,s=Math.sin(a);linha(g,x,y,x+c*L,y+s*L,'#17141c',2);linha(g,x+c*L*.4,y+s*L*.4-1,x+c*L,y+s*L-1,'#6a5f66');if((t*3+i|0)%4===0)R(g,x+c*L,y+s*L-2,1,2,'#ff8a5c');}}
function arcoDele(x,y,a,puxa,mx,my,forte,t){const c=Math.cos(a),s=Math.sin(a),H1=36,verga=5+puxa*9,P=u=>{const k=Math.abs(u),r=(1-k*k)*verga-verga+(k>.8?(k-.8)*26:0);return[x+c*r-s*u*H1,y+s*r+c*u*H1];};luz(x,y,36,forte?'#ff5a7c':'#ffe9c0',.2+puxa*.4);
  for(let i=-50;i<=50;i++){const u=i/50,[a1,b1]=P(u),w=3.6-Math.abs(u)*2.1;R(g,a1-w/2,b1-w/2,w+1,w+1,'#2c2433');R(g,a1-w/2,b1-w/2,w,w,i%11===0?'#ffffff':Math.abs(u)<.16?'#8a6b45':'#e6d3a0');}
  const[a0,b0]=P(-1),[a2,b2]=P(1),h=puxa>.04?[mx,my]:[(a0+a2)/2,(b0+b2)/2];linha(g,a0,b0,h[0],h[1],'#ffffff');linha(g,h[0],h[1],a2,b2,'#ffffff');
  if(puxa>.04){const L=Math.hypot(x-mx,y-my)+10;for(let i=0;i<L;i++)R(g,mx+c*i,my+s*i,forte?2:1,forte?2:1,i>L-7?'#ffffff':forte?'#ffb0c0':'#ffe9a8');luz(mx+c*L,my+s*L,10+puxa*12,forte?'#ff2f5c':'#fff0c0',.5+puxa*.4);}}
function desenhaSerafim(e,cx){if(e.est==='morto')return;const p=e.p,f=e.f,t=amb.t,X=e.x-cx,flutua=['tonto','cai'].includes(e.est)?0:Math.sin(t*2.1)*2.4+3,Y=chao(e.x)-e.z-flutua,tr=e.branco>0?(Math.random()<.5?-1:1):e.pavor?Math.sin(t*34)*1.5:0,qx=X+p.qx*f+tr,qy=Y+p.qy,ox=qx+p.inc*f,oy=qy-25,hx=ox+p.inc*.4*f,hy=oy-11,T=e.branco>0?['#ffffff','#ffffff','#ffffff','#ffffff']:SFT;
  R(g,X-13,chao(e.x)+1,26*clamp(1-e.z/260,.2,1),2,'#1a2430');luz(qx,qy-14,60,'#dfe8ff',.16+.05*Math.sin(t*3));
  const abre=e.est==='voa'?.5+.5*Math.sin(t*19):hist.cena==='desce'&&desc.t<DS.pousa+1?.82+.12*Math.sin(t*2.4):e.est==='vira'||e.est==='preso'||cerco.on?1:e.est==='tonto'||e.est==='cai'?.05:.28+.07*Math.sin(t*2.1);
  coto(ox+f*3,oy+3,-f,t);asa(ox-f*2,oy+3,f,abre);
  // manto rasgado
  for(let i=0;i<13;i++){const u=i/12-.5,l=30+((i*7)%5)*4;for(let j=0;j<l;j++){const v=j/l,x=qx+u*(11+v*17)-f*v*v*6+Math.sin(t*2.6-j*.16+i)*v*2.6,y=qy-3+j;if(v>.82&&(i+j)%3===0)continue;R(g,x,y,2,1,e.branco>0?'#ffffff':u*f>.25?T[3]:(i%3===0)?T[1]:T[2]);}}
  const membro=(x0,y0,x1,y1,L,s,a,b)=>{const[jx,jy]=junta(x0,y0,x1,y1,L,s);osso(x0,y0,jx,jy,a,b,T);osso(jx,jy,x1,y1,b,b*.6,T);};
  for(const[a,b,o]of[[p.p2x,p.p2y,-2],[p.p1x,p.p1y,2]]){membro(qx+o*f,qy,X+a*f+tr,Y+b-2,19.5,-f,5,3.4);R(g,X+a*f+tr-1,Y+b-2,4,2,T[2]);}
  const maoX=m=>X+m*f+tr,lim=(x0,y0,x1,y1)=>{const d=Math.hypot(x1-x0,y1-y0),k=Math.min(1,34/d);return[x0+(x1-x0)*k,y0+(y1-y0)*k];},M2=lim(ox-4*f,oy+2,maoX(p.m2x),Y+p.m2y),M1=lim(ox+4*f,oy+2,maoX(p.m1x),Y+p.m1y);
  membro(ox-4*f,oy+2,M2[0],M2[1],17.5,f,4.4,3);
  for(let j=0;j<=27;j++){const v=j/27,x=lerp(qx,ox,v),w=lerp(6,16,Math.pow(v,1.4));for(let i=-w/2;i<w/2;i++){const u=i/w*f;R(g,x+i,qy-j*.96,1,1,u>.32?T[3]:u>0?T[2]:(j%6===2&&v>.35)?T[0]:T[1]);}}
  for(let i=0;i<7;i++)R(g,ox+f*(i*.6-1),oy+6+i*2,1,2,'#1a1620');                                                       // rachadura no peito
  for(let j=0;j<12;j++){const w=8.6-Math.max(0,j-6)*1;for(let i=-w/2;i<w/2;i++)R(g,hx+i+f*j*.1,hy-5+j,1,1,i*f>w*.18?T[3]:i*f<-w*.25?T[1]:T[2]);}
  for(let i=0;i<16;i++)for(const k of[0,1,2]){const u=i/15;R(g,hx-f*(2+k)+Math.sin(t*2+u*4+k)*u*3-f*u*(6+Math.abs(e.vx)*.01),hy-6+i*1.2,2,2,e.branco>0?'#ffffff':k?'#d9dde8':'#9aa2b8');}
  R(g,hx-5,hy-2,10,4,'#f7f5ee');R(g,hx-5,hy+1,10,1,'#c9c4b8');R(g,hx+f*1,hy-1,2,2,'#a8182c');for(let i=0;i<15;i++){const u=i/14;R(g,hx-f*(5+i),hy-1+Math.sin(t*3.4-u*5)*u*4+u*3,2,2,u>.7?'#c9c4b8':'#f7f5ee');}for(let j=0;j<5;j++)R(g,hx+f*2,hy+2+j,1,1,j%2?'#7a1020':'#a8182c');      // venda branca e um fio de sangue
  for(let i=0;i<30;i++){const a=i/30*TAU;if(i>20&&i<26)continue;R(g,hx+Math.cos(a)*10,hy-13+Math.sin(a)*2.8+(i>25?-2:0),2,1,Math.sin(a)>0?'#fff6d8':'#c9a868');}luz(hx,hy-13,18,'#fff0c0',e.est==='tonto'?.15:.4);      // auréola quebrada
  const a=p.m1x||1,mira=e.puxa>.02||e.recuo>0||e.est==='ataca'?e.mira:f>0?.25:Math.PI-.25;if(!['preso','cai'].includes(e.est)&&!cerco.on)arcoDele(M1[0],M1[1],mira,e.puxa,M2[0],M2[1],e.g==='pesada'&&e.est==='aviso',t);
  membro(ox+4*f,oy+2,M1[0],M1[1],17.5,f,4.6,3);
  if(e.est==='aviso'&&e.g==='pesada'&&hist.chefe==='luta'){const c=Math.cos(e.mira),s=Math.sin(e.mira);for(let i=34;i<460;i+=6)if(i/460<e.puxa*1.3)R(g,M1[0]+c*i,M1[1]+s*i,e.puxa>.85?4:2,1,e.puxa>.85?'#ffffff':'#ff5a7c');}
  if(e.est==='tonto'){for(let i=0;i<4;i++){const q=t*6+i*1.57;R(g,hx+Math.cos(q)*15,hy-20+Math.sin(q)*4,2,2,'#9fe8ff');}}}
// contagem da salva: um risco por flecha; aceso = repelida
function desenhaSerafimFrente(cx,cy){if(hist.cap!==3)return;for(const f of flechas)desenhaFlecha(f,cx);const e=chefe.e,t=amb.t;
  for(const m of salva1.marcas){const x=m.x-cx,y=chao(m.x),k=1-m.t/m.L,r=lerp(24,9,k);g.globalAlpha=.4+.6*k;for(let i=0;i<30;i++){const a=i/30*TAU;R(g,x+Math.cos(a)*r,y-9+Math.sin(a)*r*.26,2,1,k>.7?'#ffffff':'#c8452f');}for(let j=0;j<220;j+=10)if(k>.55)R(g,x,y-10-j,1,5,'#ffffff');g.globalAlpha=1;}
  const p=b3.pluma;if(p&&hist.cena==='desce'){const x=p.x-cx,a=Math.sin(t*2.2)*.6;for(let i=-6;i<=6;i++)R(g,x+Math.cos(a)*i,p.y-3+Math.sin(a)*i,2,Math.abs(i)<4?2:1,i>3?'#c3cbe0':'#ffffff');luz(x,p.y-3,14,'#ffffff',.4);}
  if(hist.cena==='desce'&&desc.t>DS.luz&&desc.t<DS.arma){const k=smooth((desc.t-DS.luz)/2)*(1-smooth((desc.t-DS.pousa-1)/3)),x=ARENA.cai-cx;g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){g.globalAlpha=.07*k;g.fillStyle='#f4f6ff';g.beginPath();g.moveTo(x-16-i*5,-cy);g.lineTo(x+16+i*5,-cy);g.lineTo(x+40+i*13,H-cy);g.lineTo(x-40-i*13,H-cy);g.fill();}g.globalAlpha=1;g.globalCompositeOperation='source-over';}
  if(!e||hist.chefe!=='luta'||e.g==='chuva'||!['aviso','ataca'].includes(e.est))return;const n=salva1.n,y=chao(e.x)-e.z-104;for(let i=0;i<n;i++){const x=e.x-cx+(i-(n-1)/2)*9,ok=i<salva1.rep,foi=i<salva1.foi;R(g,x-2,y-1,5,11,'#0c1018');R(g,x-1,y,3,9,ok?'#9fe8ff':!salva1.ok?'#4a3a44':foi?'#ffe9a8':'#8d94a8');if(ok)luz(x,y+4,10,'#9fe8ff',.7);}}
function desenhaHudSerafim(){const e=chefe.e;if(!e||hist.chefe!=='luta'||e.est!=='tonto')return;const k=1-e.t/SF.aberto;R(g,W/2-40,40,80,2,'#1a2430');R(g,W/2-40,40,80*clamp(k,0,1),2,'#9fe8ff');}
