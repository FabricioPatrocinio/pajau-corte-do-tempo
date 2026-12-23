// Sineiro, chefe do capítulo 4: um cavaleiro de elmo de sino e foice de cabo longo, que fechou a ponte. Pedido do dono na issue #12:
// no lugar do gigante, um cavaleiro das trevas de tamanho humano, desenho próprio. Nome, visual e falas são proposta.
// É um duelo: parado, ele apara golpe de frente e devolve com o ombro. Abre a guarda quem defende na hora, corta no instante ou some para as costas dele.
// Fase 1: ceifa (de lado) · racha (a lâmina prende no asfalto: é a sua vez) · gancho (estoca longe e puxa).
// Fase 2: ceifa em duas voltas · investida arrastando a lâmina · dobre (três ondas no chão, uma por batida) · racha com fenda.
// O corpo é sprite de ferramentas/desenhar_cavaleiro.py. r = quanto o quadro já andou: o pé de apoio não escorrega.
'use strict';
const SINEIRO='SINEIRO',SI={x:15290,vel:[44,56],dist:92,prende:[2,1.5],puxa:.62,repele:.95,tonto:3,gira:.42,corre:225,correAte:330,recua:.62,bate:.8,onda:290,golpes:[4,3]};
TIPOS.sineiro={hp:185,vel:44,perto:100,corpo:13,alt:34,aviso:.9,ativo:.26,rec:.85,espera:[.5,1],chefe:true};
Object.assign(GL,{ceifa:{aviso:.95,ativo:.26,rec:.85,corpo:true},ceifa2:{aviso:.62,ativo:.26,rec:1,corpo:true},racha:{aviso:1.15,ativo:.22,rec:.2,corpo:true},gancho:{aviso:.9,ativo:.46,rec:.75,corpo:true},ombro:{aviso:.55,ativo:.18,rec:.7,corpo:true},
  investe:{aviso:.9,ativo:9,rec:.1},sobe:{aviso:.32,ativo:.26,rec:1.05,corpo:true},dobre:{aviso:1,ativo:SI.bate*2+.24,rec:1.35}});
// janela do dano em segundos, alcance à frente e altura máxima de Pajau para ainda ser atingido
const FERE_S={ceifa:[.13,.25,86,42],ceifa2:[.12,.25,88,88],racha:[.13,.22,94,62],gancho:[.06,.2,118,50],ombro:[.04,.18,46,46],sobe:[.12,.25,88,110]};
const FAGULHA=['#ffffff','#ffd68c','#ff8a3d','#7a2a1e'],ASFALTO=['#a39a7a','#6f6d64','#3b3d40'],BRONZE_=['#fff0c8','#c9b478','#80693a','#2e281b'];
const cav={ondas:[],arma:null,an:'',i:0,puxou:false};
// a folha vai para um canvas uma vez só: assim o navegador não decodifica o PNG grande durante a luta
{totalImg++;const i=new Image();i.onload=()=>{const[c,q]=novo(i.naturalWidth,i.naturalHeight);q.drawImage(i,0,0);cav.folha=c;prontos++;};i.onerror=()=>console.error('sprite não carregou: cavaleiro');i.src='../assets/gerados/cavaleiro.png';imgs.cavaleiro=i;}
const zeraSineiro=()=>{cav.ondas.length=0;cav.arma=null;cav.an='';};
function nasceSineiro(x=SI.x,f=-1){const i=inimigos.findIndex(e=>e.tipo==='sineiro');if(i>=0)inimigos.splice(i,1);const e=chefe.e=nasce('sineiro',x);e.T={...TIPOS.sineiro};Object.assign(e,{g:'ceifa',p:{...POSE.cruz},f,ciclo:0,blq:0,pe:0});inimigos.push(e);Object.assign(chefe,{fase:1,postura:0,ultimo:'',hpL:1});chefe.espadas.length=chefe.fogos.length=0;zeraSineiro();return e;}
function comecaSineiro(de=.9){hist.chefe='luta';hist.cena='livre';hist.trava=false;hist.silencio=false;chefe.viu=hist.cap;chefe.titulo=0;legendas.length=0;if(chefe.e?.tipo!=='sineiro'||!inimigos.includes(chefe.e))nasceSineiro();muda(chefe.e,'livre');chefe.e.esp=de;}
function voltaAoSineiro(){nasceSineiro();comecaSineiro(1.7);}
const muda=(e,est)=>{e.est=est;e.t=0;};

// ---------- entrada: o vulto ajoelhado na ponte. O sino que ele ouve vem de dentro do elmo ----------
const DC={toca:.7,toca2:2.9,desperta:4.4,anda:4.2,fala:9};
function comecaDesperta(){const ja=jaViu();Object.assign(hist,{cena:'ergue',t:ja?DC.desperta:0,trava:true,chefe:'queda',silencio:true});chefe.feitos.clear();if(ja)for(const k of['a','a2','b','h'])chefe.feitos.add(k);legendas.length=0;balao=null;pj.vx=0;pj.f=1;for(const k in fila)fila[k]=0;nasceSineiro();chefe.e.est='espera';}
function passoDesperta(dt){const t=hist.t,e=chefe.e,uma=(id,q,f)=>{if(hist.t>=q&&!chefe.feitos.has(id)){chefe.feitos.add(id);f();}},D=DC.desperta;pj.vx=0;if(pj.hp>0&&t>.4)pj.est='livre';pj.f=1;
  uma('a',DC.toca,()=>{sfx.dobre(.45);fx.ondas.push({x:e.x,y:PISTA-30,r:90,l:1,L:1,c:'#8d8a7c'});});uma('b',DC.toca+.9,()=>diz(EU,'DE ONDE VEM ESSE SINO?',2.2));
  uma('a2',DC.toca2,()=>{sfx.dobre(.8);vibra([0,.3,.2,.4]);fx.treme=2;fx.ondas.push({x:e.x,y:PISTA-30,r:150,l:1.1,L:1.1,c:'#c9b478'});});
  if(t>D&&e.est==='espera')muda(e,'desperta');
  uma('o',D+.75,()=>{sfx.metal(30,3.4,.5);tom('sine',110,112,1.6,.1);vibra([0,.4,.3,.3]);});
  uma('p',D+1.9,()=>{sfx.rangeFerro();for(let i=0;i<26;i++)solta(e.x+rand(-22,18),PISTA-rand(8,50),rand(-14,14),rand(-4,26),rand(.6,1.5),ASFALTO,{g:90});});      // poeira que estava parada em cima dele
  uma('q',D+2.9,()=>{sfx.abalo(.5);sfx.placas(.8);vibra([0,.6,.4,.2]);fx.treme=5;poeira(e.x,PISTA,14);});
  uma('r',D+3.75,()=>{sfx.dobre(1);sfx.metal(28,4,.8);sfx.abalo(.9);vibra([0,1,.8,.6],[.7,.5,.3,.4]);fx.treme=10;fx.ondas.push({x:e.x,y:PISTA-50,r:200,l:.9,L:.9,c:'#c9b478'});sopraCapim(e.x,300,6);});
  uma('h',DC.fala,()=>{diz(SINEIRO,'NINGUÉM PASSA.',2);diz(EU,'EU PASSO.',1.6);});
  passoOndasS(dt,false);if(chefe.feitos.has('h')&&!legendas.length&&t>D+DC.anda)comecaSineiro();}
aoApertar.push(c=>{if(capitulo4.chefe!=='sineiro'||hist.cena!=='ergue'||!jaViu()||hist.t<DC.desperta+.5||['KeyF','KeyM'].includes(c))return;vib.fila.length=0;fx.lento=0;comecaSineiro(.8);});

// ---------- dano ----------
const pontaS=(e,k='t')=>{const a=quadroS(e)[2][k]||[0,-40];return[e.x+a[0]*e.f,chao(e.x)-e.z+a[1]];};
function fereSineiro(e,{dano,dir,forca}){if(hist.chefe!=='luta'||e.est==='vira'||e.z>70)return false;const R4=ultAtiva(),frente=dir===-e.f,y=meioY(e);
  if(!R4&&frente&&forca<3&&['livre','apara'].includes(e.est)){const[tx]=[e.x+e.f*14];muda(e,'apara');e.vx=0;e.blq++;e.hp=Math.max(1,e.hp-dano*.2);chefe.postura=Math.min(96,chefe.postura+dano*1.5);pj.vx=-dir*90;bate(.04,2,dir);sfx.bloqueia();sfx.placas(.35);somaEstilo(3);vibra([0,.3,.5,.07]);
    for(let i=0;i<12;i++)solta(tx,y-rand(-8,16),-dir*rand(20,200),rand(-160,60),rand(.15,.4),FAGULHA,{g:320,risco:1});if(e.hp<=e.T.hp*.5&&viraNaHora(e))return true;if(e.blq>=SI.golpes[chefe.fase-1]){e.blq=0;ataca(e,chefe.ultimo==='ombro'||Math.random()<.45?escolheS(e,Math.abs(pj.x-e.x)):'ombro');}return true;}
  const solto1=['tonto','crava','puxa','repele'].includes(e.est),d=dano*(R4?1.7:1)*(e.est==='tonto'?1.6:e.est==='crava'||e.est==='puxa'?1.3:!frente?1.15:1);e.hp-=d;e.branco=.06;impacto(e.x+dir*-4,y,dir>0?0:Math.PI,forca,TOM.pajau);toca('impacto',.75);sfx.peso();sfx.placas(.4+forca*.15);sfx.abalo(.1+Math.min(3,forca)*.07);bate(.055+(forca>=2?.03:0),1.5+forca,dir);somaEstilo(8+forca*5);
  for(let i=0;i<5+d*2;i++)solta(e.x+rand(-6,6),y+rand(-18,14),dir*rand(20,190),rand(-150,30),rand(.3,.8),i%3?FAGULHA:chefe.fase===2?BRASA:['#1a1210','#0b0b0f'],{g:320,risco:i%2,s:2});
  if(e.hp<=0){const f=e.f;cav.ondas.length=0;cav.arma={x:e.x,f};morreChefe(e,dir);sfx.dobre(.7);return true;}if(viraNaHora(e))return true;
  if(e.est!=='tonto'){chefe.postura+=d*(solto1?1.5:1.1)+forca*.6;if(chefe.postura>=100)deJoelhos(e);else if(forca>=3&&!R4&&!solto1)repele(e,14);}return true;}
function repele(e,p=27){chefe.postura+=p;if(chefe.postura>=100){deJoelhos(e);return;}muda(e,'repele');e.vx=0;e.bateu=true;sfx.placas(1);const[x,y]=pontaS(e);for(let i=0;i<20;i++)solta(x,y,rand(-190,190),rand(-190,60),rand(.2,.5),FAGULHA,{g:300,risco:1});}
function deJoelhos(e){chefe.postura=0;e.blq=0;muda(e,'tonto');e.vx=0;sfx.perfeita();sfx.parar();sfx.dobre(.9);sfx.abalo(.8);sfx.placas(1);vibra([0,1,.8,.4],[.5,.5,.2,.3]);fx.lento=.95;fx.treme=9;grito('ELE CAIU DE JOELHOS','#ffd68c');fx.ondas.push({x:e.x,y:meioY(e),r:70,l:.45,L:.45,c:'#ffd68c',ach:1});poeira(e.x,chao(e.x),20);}
VIRADAS.sineiro=e=>{chefe.fase=2;chefe.postura=0;cav.ondas.length=0;e.blq=0;e.rachou=false;muda(e,'vira');e.vx=0;sfx.dobre(1);sfx.metal(34,3.6,.7);sfx.abalo(.8);vibra([0,1,.7,.5],[.7,.4,.3,.3]);fx.treme=10;fx.lento=1.1;};
// o sino abre: a brasa que havia dentro aparece
function racheiSino(e){e.rachou=true;const[x,y]=pontaS(e,'s');sfx.dobre(1.2);sfx.estoura();sfx.trovao(.6,0,.1);sfx.metal(27,5,.9);sfx.abalo(1);vibra([0,1,1,.6],[.65,.7,.5,.4],[1.1,.3,.2,.4]);fx.treme=15;fx.para=.12;fx.lento=.7;grito('O SINO RACHOU','#ffb45e');for(const r of[90,180])fx.ondas.push({x,y,r,l:.7,L:.7,c:'#ff9a45',ach:.7});if(Math.abs(pj.x-e.x)<130&&!ultAtiva())pj.vx=Math.sign(pj.x-e.x||1)*300;
  for(let i=0;i<80;i++){const a=rand(TAU),v=rand(40,300);solta(x,y,Math.cos(a)*v,Math.sin(a)*v,rand(.4,1.4),i%4?BRASA:BRONZE_,{g:i%4?60:380,a:.95,s:i%3?1:2,risco:i%2});}}

// ---------- luta ----------
const cabe=(e,ad)=>chefe.fase===1?(ad<112?[['ceifa',4],['racha',3.2],['ombro',ad<58?1:0]]:[['gancho',4],['racha',ad<128?1.5:0]]):ad<112?[['ceifa',4],['racha',2.2],['ombro',ad<58?.8:0],['dobre',1.3]]:ad<165?[['gancho',2.4],['investe',1.6],['dobre',2]]:[['investe',4],['dobre',2.6]];
function escolheS(e,ad){const l=cabe(e,ad).map(([n,p])=>[n,n===chefe.ultimo?p*.25:p]);let s=rand(l.reduce((a,[,p])=>a+p,0));for(const[n,p]of l)if(p&&(s-=p)<=0)return n;return'ceifa';}
function ataca(e,g){meta(e,g);e.vx=0;cav.puxou=false;if(chefe.fase===2&&g!=='sobe'&&g!=='ceifa2')e.T.aviso*=.88;sfx.placas(.3);if(g==='dobre')sfx.aviso();if(g==='racha')sfx.rangeFerro();}
function golpeNoChao(x,f=1){sfx.abalo(.5+f*.4);sfx.placas(.7*f);vibra([0,.9*f,.8*f,.3],[.3,.35*f,.2,.2]);fx.treme=Math.max(fx.treme,5+f*7);fx.para=Math.max(fx.para,.05+f*.05);const y=chao(x);fx.ondas.push({x,y,r:70,l:.42,L:.42,c:'#e4d6a6',ach:.2});sopraCapim(x,200,5);for(let i=0;i<34;i++){const a=-rand(.1,3.04),v=rand(60,320)*f;solta(x+rand(-6,6),y-2,Math.cos(a)*v,Math.sin(a)*v*.85,rand(.3,.9),i%4?ASFALTO:FAGULHA,{g:480,s:i%3?2:1,risco:i%4?0:1});}}
// às vezes ele recua de frente para abrir distância: é o que traz a estocada e a investida para a luta
function abreEspaco(e,esp){muda(e,'livre');e.ciclo=0;e.vx=0;e.esp=esp;const d=(pj.x-e.x)*e.f,atras=e.f>0?e.x-ARENA.a:ARENA.b-e.x;if(d>0&&d<120&&atras>170&&pj.hp>0&&Math.random()<(chefe.fase===2?.5:.38))muda(e,'recua');}
const ondaS=(x,d,ate=SI.onda)=>cav.ondas.push({x:x+d*18,d,r:0,ate});
function passoSineiro(e,dt){if(e.est==='morto'){return;}if(hist.chefe!=='luta'){segueRaiz(e);return;}const F=chefe.fase-1,F2=F===1,dx=pj.x-e.x,ad=Math.abs(dx),frente=dx*e.f;chefe.titulo+=dt;chefe.postura=Math.max(0,chefe.postura-dt*2.6);e.z=Math.max(0,e.z-dt*700);
  if(e.est==='livre'){const costas=frente<-6;if(costas&&ad>10){muda(e,'gira');e.virou=false;e.vx=0;sfx.placas(.25);}
    else{e.esp-=dt;const alvo=ad-SI.dist,anda=Math.abs(alvo)>16||e.anda&&Math.abs(alvo)>5,v=anda&&pj.hp>0?Math.sign(alvo)*e.f*SI.vel[F]*(alvo<0?.7:1):0;e.anda=anda;e.vx=lerp(e.vx,v,1-Math.pow(.002,dt));if(Math.abs(e.vx)<4&&!v)e.vx=0;
      const c0=e.ciclo;e.ciclo=((e.ciclo+e.vx*e.f*dt/SINE_Q.passada.Anda)%1+1)%1;if(e.vx&&(c0<.5)!==(e.ciclo<.5)){sfx.abalo(.16);sfx.placas(.22);vibra([0,.2,0,.06]);fx.treme=Math.max(fx.treme,1);poeira(e.x+e.f*12,chao(e.x),3);}
      if(e.t>1.6)e.blq=0;if(e.esp<=0&&pj.hp>0&&!ultAtiva()&&(ad<190||F2))ataca(e,escolheS(e,ad));}}
  else if(e.est==='gira'){if(!e.virou&&e.t>SI.gira*.5){e.virou=true;e.f=dx<0?-1:1;sfx.abalo(.12);}if(e.t>=SI.gira){muda(e,'livre');e.ciclo=0;}}
  else if(e.est==='apara'){if(e.t>.5){muda(e,'livre');e.esp=Math.min(e.esp,.35);}}
  else if(e.est==='aviso'){const A=e.T.aviso;if(e.g==='dobre'||e.g==='racha')vibraSempre(e.t/A*.3,e.t/A*.25);if(e.g==='investe'&&e.t>A*.6)faisca(e,dt,.5);
    if(e.t>=A){e.bateu=false;
      if(e.g==='investe'){muda(e,'corre');e.de=e.x;e.ciclo=0;toca('corre',.7,.55);sfx.abalo(.4);}
      else{muda(e,'ataca');e.nb=0;if(e.g==='gancho'){toca('corre',.6,.8);sfx.corteAr();}else if(e.g==='ombro')sfx.some();else if(e.g!=='dobre'){toca('corre',.7,.62);sfx.corteAr();}}}}
  else if(e.est==='corre'){e.vx=e.f*SI.corre*Math.min(1,.4+e.t*2.4);e.x+=e.vx*dt;const c0=e.ciclo;e.ciclo=(e.ciclo+Math.abs(e.vx)*dt/SINE_Q.passada.Corre)%1;if((c0<.5)!==(e.ciclo<.5)){sfx.abalo(.22);sfx.placas(.4);vibra([0,.4,.3,.08]);fx.treme=Math.max(fx.treme,2);poeira(e.x,chao(e.x),5,e.f);}faisca(e,dt,1);
    if(frente<(e.t<.3?56:96)||Math.abs(e.x-e.de)>SI.correAte||e.x<ARENA.a+40||e.x>ARENA.b-40)ataca(e,'sobe');}
  else if(e.est==='ataca'){const w=FERE_S[e.g];
    if(w&&!e.bateu&&e.t>=w[0]&&e.t<=w[1]&&frente>-14&&frente<w[2]&&pj.z<w[3]){const r=fereHeroi(e.f,e);if(hist.chefe!=='luta'||e.est!=='ataca')return;e.bateu=r;if(r&&e.g==='gancho'&&pj.est==='dor'){pj.vx=-e.f*300;pj.vz=60;sfx.placas(.6);}}
    if(e.g==='racha'&&!e.nb&&e.t>.16){e.nb=1;const x=e.x+e.f*76;golpeNoChao(x,1);if(F2){ondaS(x,e.f);sfx.trovao(.3);}}
    if(e.g==='dobre'){const n=Math.floor((e.t-.1)/SI.bate)+1;if(e.t>.1&&n>e.nb&&n<=3){e.nb=n;const x=e.x+e.f*15;golpeNoChao(x,.7);sfx.dobre(.8+n*.1);for(const d of[-1,1])ondaS(x,d);const[sx,sy]=pontaS(e,'s');fx.ondas.push({x:sx,y:sy,r:90,l:.6,L:.6,c:'#ff9a45',ach:.8});}}
    if(e.t>=e.T.ativo){if(e.g==='ceifa'&&F2)ataca(e,'ceifa2');else muda(e,'rec');}}
  else if(e.est==='rec'){if(e.t>=e.T.rec){if(e.g==='racha'){muda(e,'crava');sfx.rangeFerro();}else abreEspaco(e,F2?rand(.25,.6):rand(.45,.95));}}
  else if(e.est==='recua'){const k=e.t/SI.recua;e.vx=-e.f*190*(1-k*.6);const c0=e.ciclo;e.ciclo=((e.ciclo+e.vx*e.f*dt/SINE_Q.passada.Anda)%1+1)%1;if((c0<.5)!==(e.ciclo<.5)){sfx.placas(.3);sfx.abalo(.1);poeira(e.x,chao(e.x),4,-e.f);}if(k>=1||e.x<ARENA.a+30||e.x>ARENA.b-30){e.vx=0;ataca(e,F2?(Math.random()<.7?'investe':'dobre'):'gancho');}}
  else if(e.est==='crava'){const k=Math.sin(e.t/1.7*TAU*2-.6);if(k>.9&&!e.nb2){e.nb2=true;sfx.placas(.3);vibra([0,.15,.2,.08]);const[x,y]=pontaS(e);for(let i=0;i<6;i++)solta(x,y,rand(-40,40),rand(-90,-20),.4,ASFALTO,{g:300});}if(k<0)e.nb2=false;if(e.t>SI.prende[F]){muda(e,'puxa');sfx.rangeFerro();}}
  else if(e.est==='puxa'){if(e.t>SI.puxa*.4&&!e.nb2){e.nb2=true;const x=e.x+e.f*70;for(let i=0;i<16;i++)solta(x,chao(x),-e.f*rand(10,120),rand(-180,-30),rand(.3,.7),ASFALTO,{g:420,s:2});sfx.placas(.6);}if(e.t>=SI.puxa){e.nb2=false;abreEspaco(e,rand(.3,.7));}}
  else if(e.est==='repele'){if(e.t>SI.repele){muda(e,'livre');e.ciclo=0;e.esp=F2?.25:.45;}}
  else if(e.est==='tonto'){if(e.t>SI.tonto){muda(e,'levanta');sfx.rangeFerro();}}
  else if(e.est==='levanta'){if(e.t>.7){muda(e,'livre');e.ciclo=0;e.esp=.4;sfx.abalo(.25);}}
  else if(e.est==='vira'){vibraSempre(.15+.2*Math.min(1,e.t),.3);const[x,y]=pontaS(e,'s');if(!e.rachou&&Math.random()<dt*50)solta(x+rand(-6,6),y+rand(-6,6),rand(-20,20),rand(-50,-10),.5,BRASA,{});if(!e.rachou&&e.t>1.75)racheiSino(e);if(e.t>2.6){muda(e,'livre');e.ciclo=0;ataca(e,ad>150?'investe':'dobre');}}
  segueRaiz(e);if(e.est==='recua')e.x+=e.vx*dt;else if(e.est==='livre')e.x+=e.vx*dt;e.x=clamp(e.x,ARENA.a+22,ARENA.b-22);
  if(F2&&e.rachou&&Math.random()<dt*22){const[x,y]=pontaS(e,'s');solta(x+rand(-5,5),y+rand(-8,6),rand(-10,10)-e.f*12,rand(-46,-16),rand(.5,1.1),BRASA,{g:-14,onda:12,s:rand()<.3?2:1});}
  passoOndasS(dt,true);if(chefe.titulo>40)feito('sineiro2');}
// o corpo anda o quanto o quadro manda: soma a diferença de r entre um quadro e o próximo do mesmo movimento
function segueRaiz(e){const[an,i,q]=quadroS(e);if(cav.an!==an){cav.an=an;cav.r=cav.raiz(an)[0].r||0;}const d=(q.r||0)-cav.r;cav.r=q.r||0;if(d)e.x+=d*e.f;}
cav.raiz=an=>(SINE_Q[arteS(chefe.e)][an]||SINE_Q[1][an]);
function faisca(e,dt,k){const[x,y]=pontaS(e);vibraSempre(.35*k,.5*k);for(let i=0;i<3;i++)if(Math.random()<dt*70*k)solta(x+rand(-4,4),Math.min(y,chao(x))-1,-e.f*rand(40,220),rand(-150,-20),rand(.15,.5),FAGULHA,{g:380,risco:1});if(Math.random()<dt*9*k)aco(rand(500,900),.02,.4);}
function passoOndasS(dt,fere1){for(let i=cav.ondas.length-1;i>=0;i--){const q=cav.ondas[i],d=190*dt;q.x+=q.d*d;q.r+=d;if(Math.random()<dt*70)solta(q.x,chao(q.x)-rand(6),rand(-20,20),rand(-130,-40),rand(.2,.5),i%2?ASFALTO:BRASA,{g:380,s:2});if(fere1&&Math.abs(pj.x-q.x)<9&&pj.z<14&&!pj.piso&&fereHeroi(q.d)&&hist.chefe!=='luta')return;if(q.r>q.ate||q.x<ARENA.a-10||q.x>ARENA.b+10)cav.ondas.splice(i,1);}}

// ---------- qual quadro mostrar ----------
const arteS=e=>e&&chefe.fase===2&&(e.est!=='vira'||e.rachou)?2:1;
function quadroS(e){const D=SINE_Q[arteS(e)],t=e.t,vez=(an,dur,laco)=>{const l=D[an]||SINE_Q[1][an],k=t/dur;return[an,l,laco?Math.floor((k%1)*l.length):Math.min(l.length-1,Math.floor(k*l.length))];};let r;
  if(cerco.on||e.est==='preso'||e.z>8)r=['Preso',D.Preso,Math.floor(amb.t/(e.pavor?.5:1.9)%1*D.Preso.length)];
  else if(e.est==='espera')r=['Espera',SINE_Q[1].Espera,Math.floor(amb.t/3%1*12)];else if(e.est==='desperta')r=vez('Desperta',4.2);
  else if(['aviso','ataca','rec'].includes(e.est)&&SINE_Q.cortes[e.g]){const[a,k,c]=SINE_Q.cortes[e.g],p=(d,n)=>Math.min(n-1,Math.floor(t/d*n));r=[e.g,D[e.g],e.est==='aviso'?p(e.T.aviso,a):e.est==='ataca'?a+p(e.T.ativo,k):a+k+p(e.T.rec,c)];}
  else if(e.g==='dobre'&&e.est==='aviso')r=vez('DobreA',e.T.aviso);else if(e.g==='dobre'&&e.est==='ataca')r=vez('DobreK',SI.bate,true);else if(e.g==='dobre'&&e.est==='rec')r=vez('DobreR',e.T.rec);
  else if(e.g==='investe'&&e.est==='aviso')r=vez('investe',e.T.aviso);else if(e.est==='corre')r=['Corre',D.Corre,Math.floor(e.ciclo*D.Corre.length)];
  else if(e.est==='crava')r=vez('Presa',1.7,true);else if(e.est==='puxa')r=vez('Arranca',SI.puxa);else if(e.est==='repele')r=vez('Repele',SI.repele);else if(e.est==='apara')r=vez('Bloqueia',.5);else if(e.est==='gira')r=vez('Gira',SI.gira);
  else if(e.est==='tonto'||e.est==='cai')r=t<.55?vez('Ajoelha',.55):vez('Joelho',1.6,true);else if(e.est==='levanta')r=vez('Levanta',.7);else if(e.est==='vira')r=vez('Vira',2.6);
  else if(Math.abs(e.vx)>5)r=['Anda',D.Anda,Math.min(D.Anda.length-1,Math.floor((e.ciclo||0)*D.Anda.length))];else r=['Parado',D.Parado,Math.floor(amb.t/2.6%1*D.Parado.length)];
  return[r[0],r[2],r[1][r[2]]];}
const pregoS=(e,i)=>{const q=quadroS(e)[2],a=q[['m1','m2','p1','p2'][i]],l=(i%2?-1:1)*e.f;return{x:e.x+a[0]*e.f,y:chao(e.x)-e.z+a[1],ang:Math.PI/2+l*(i<2?.42:1.02)};};
CHEFOES.sineiro={nome:SINEIRO,sub:'O QUE FECHOU A PONTE',passo:passoSineiro,posa:()=>{},fere:fereSineiro,desenha:desenhaSineiro,prego:pregoS,tonto:SI.tonto,aparou:e=>{repele(e);return true;},sangue:FAGULHA};
INTERROGA.sineiro=[[EU,'POR QUE TODO MUNDO PAROU AQUI?',2.6],[SINEIRO,'EU TOQUEI O SINO. ELES VIERAM ATRÁS DO SOM.',3.6],[EU,'E DEPOIS?',1.6],[SINEIRO,'DEIXEI TODOS PASSAREM.',2.4],[EU,'MENTIRA.',1.5],[SINEIRO,'NA FRENTE TEM COISA DE FERRO. ELA NÃO CHAMA NINGUÉM. ELA APAGA.',4.2],[EU,'QUEM FEZ ELA?',1.8],[SINEIRO,'VOCÊS.',2]];
SUPLICA.sineiro=[[SINEIRO,'ESPERA! SEM MIM, NINGUÉM GUARDA A PONTE!',2.8],[EU,'ENTÃO ELA ESTÁ ABERTA.',2.2]];
DICAS.push([C4.pa,C4.pb,'sineiro1','A LÂMINA PRENDEU NO CHÃO. ATAQUE',()=>hist.chefe==='luta'&&chefe.e?.tipo==='sineiro'&&chefe.e.est==='crava'],[C4.pa,C4.pb,'sineiro2','PULE A ONDA A CADA BATIDA',()=>hist.chefe==='luta'&&chefe.e?.tipo==='sineiro'&&chefe.e.g==='dobre']);

// ---------- desenho ----------
const branca=novo(260,200);
function poeQuadro(q,x,y,f,branco=false){const[sx,sy,w,h,ox,oy]=q;let im=cav.folha,ax=sx,ay=sy;if(branco){const c=branca[1];c.globalCompositeOperation='source-over';c.clearRect(0,0,260,200);c.drawImage(im,sx,sy,w,h,0,0,w,h);c.globalCompositeOperation='source-in';R(c,0,0,w,h,'#ffe9c8');im=branca[0];ax=ay=0;}
  g.save();g.translate(Math.round(x),Math.round(y)-1);if(f<0)g.scale(-1,1);g.drawImage(im,ax,ay,w,h,ox,oy,w,h);g.restore();}
function desenhaSineiro(e,cx){if(e.est==='morto'||!cav.folha)return;const[an,,q]=quadroS(e),t=amb.t,X=e.x-cx,Y=chao(e.x)-e.z,f=e.f,tr=e.branco>0?(Math.random()<.5?-1:1):e.pavor?Math.sin(t*34)*1.5:e.est==='vira'&&!e.rachou&&e.t>.5?Math.sin(t*50)*.8:0,F2=arteS(e)===2;
  R(g,X-20,chao(e.x)+1,40*clamp(1-e.z/260,.3,1),2,'#0b0b0e');if(F2)luz(X,Y-44,54,'#c9502a',.24+.05*Math.sin(t*7));poeQuadro(q.q,X+tr,Y,f,e.branco>0);
  const ox=X+q.c[0]*f+tr,oy=Y+q.c[1]-1,apagado=e.est==='espera'||e.est==='desperta'&&e.t<.75;if(apagado)return;
  const av=e.est==='aviso',br=av?clamp(e.t/e.T.aviso,0,1):e.est==='corre'?.6:e.est==='ataca'?1:0,vm=GL[e.g].corpo||e.g==='investe';luz(ox,oy,F2?7:5,F2?'#ff8a3d':'#ff2f3c',e.est==='tonto'||e.est==='cai'?.2:.4);
  if(br>0&&hist.chefe==='luta'){luz(ox,oy,6+br*7,'#ff2f5c',.3+br*.4);if(av){const k=clamp((br-.4)/.6,0,1),r=k*24,c=vm?'#ff9fb5':'#ffe9b0';if(k>0){R(g,ox-r,oy,r*2,1,c);R(g,ox,oy-r*.6,1,r*1.2,c);}}}
  if(e.est!=='tonto')for(let i=1;i<9;i++){const v=e.vx*.03;g.globalAlpha=.6-i*.065;R(g,ox-v*i-f*i*.7,oy-i*.3+Math.sin(t*8-i*.8)*1.1,1,1,F2?'#ff9a45':'#ff4a3c');}g.globalAlpha=1;      // o olho deixa rastro
  if(av&&hist.chefe==='luta'){if(e.g==='gancho')for(let i=30;i<150;i+=7)if(i/150<br*1.25)R(g,X+f*(i+t*120%7),Y-41,3,1,br>.8?'#ffffff':i%2?'#ff6f8f':'#7a2a3a');if(e.g==='dobre'||(e.g==='racha'&&F2))for(const d of e.g==='dobre'?[-1,1]:[f])for(let i=(d===f&&e.g==='racha'?80:24);i<260;i+=12)if(i/260<br*1.2)R(g,X+d*(i+t*60%12),chao(e.x)-3,5,1,br>.8?'#ffe9b0':'#ff8a3d');}
  if(e.est==='crava'){const[x,y]=pontaS(e);luz(x-cx,y,26,'#9fe8ff',.35+.2*Math.sin(t*8));}
  if(e.est==='tonto')for(let i=0;i<4;i++){const a=t*6+i*1.57,[x,y]=pontaS(e,'s');R(g,x-cx+Math.cos(a)*15,y-14+Math.sin(a)*4,2,2,'#ffd68c');}}
// antes da luta é só um vulto de joelhos no meio da ponte; depois da morte, só a foice continua lá, fincada
function desenhaVultoS(cx){if(!cav.folha)return;if(hist.chefe==='nada'){const x=SI.x-cx;if(x<-80||x>W+80)return;R(g,x-20,PISTA+1,40,2,'#0b0b0e');poeQuadro(SINE_Q[1].Espera[Math.floor(amb.t/3%1*12)].q,x,PISTA,-1);}
  else if(cav.arma&&['morre','vencido'].includes(hist.chefe)&&(!chefe.e||['preso','morto'].includes(chefe.e.est))){const x=cav.arma.x+cav.arma.f*17-cx;if(x<-60||x>W+60)return;R(g,x-6,PISTA+1,13,2,'#0b0b0e');poeQuadro(SINE_Q.arma[0].q,x,PISTA,cav.arma.f);}}
function desenhaSineiroFrente(cx){const t=amb.t;for(const q of cav.ondas){const x=q.x-cx,y=chao(q.x),k=clamp((q.ate-q.r)/60,0,1);luz(x,y-6,18,'#ff8a3d',.5*k);for(let i=-9;i<=9;i++){const h=(1-Math.abs(i)/10)*16*k*(.8+.2*Math.sin(t*30+i));R(g,x+i,y+1-h,1,h,i*q.d>3?'#ffb45e':i%3?'#3b3d40':'#6f6d64');}}}
CHEFES4.sineiro={arena:{a:C4.pa+30,b:C4.pb-30,gatilho:1e9,cai:SI.x},zera:zeraSineiro,cena:comecaDesperta,passo:passoDesperta,volta:voltaAoSineiro,foco:()=>chefe.e?.x??SI.x,musica:(t,i)=>musicaSineiro(t,i),fundo:()=>{},vulto:desenhaVultoS,frente:desenhaSineiroFrente};

// ---------- som ----------
Object.assign(sfx,{
  // sino de bronze com rachadura: parciais que batem uma na outra e um zumbido curto
  dobre:(f=1)=>{const v=Math.min(1,f);[[98,.34,3.4],[196,.3,2.8],[233,.17,2.2],[298,.1,1.7],[398,.12,1.4],[531,.05,.9],[776,.03,.6]].forEach(([h1,p,d])=>{tom('sine',h1,h1*.995,d,p*v);tom('sine',h1*1.012,h1*1.006,d*.8,p*v*.5);});tom('square',201,196,.12,.05*v);chiado(.06,.35*v,'bandpass',2400,900);if(f>.7)sfx.abalo(.3*v);},
  placas:(f=1)=>{for(let i=0;i<4;i++){const a=i*rand(.012,.04);chiado(.05,.2*f,'bandpass',rand(1800,4200),900,a);tom('triangle',rand(420,1100),rand(300,600),.1,.05*f,a);}}});
