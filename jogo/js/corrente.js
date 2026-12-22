// Corrente do Instante (pedido do usuário, na linha do Issen em cadeia de Onimusha).
// Matar com contra-corte ou Corte do Instante acende o próximo inimigo. O anel fecha nele; apertar combo ou saque quando brilha
// leva Pajau até lá. Errar o tempo encerra. Os cortados ficam de pé e só se partem quando a espada volta à bainha.
'use strict';
const CORR={alcance:250,folga:.12,dur:.62,durMin:.36,aperta:.045,janela:.13,janelaMin:.085,lento:.16,solta:.34};
const corr={on:false,t:0,dur:0,jan:0,n:0,alvo:null,vit:[],solta:0,veu:0,toque:false};
aoApertar.push(c=>{if(corr.on&&(c==='Mouse0'||c==='Mouse2'))corr.toque=true;});
const alvoCorrente=()=>inimigos.filter(e=>vivo(e)&&!e.marca&&!e.T.chefe&&e.tipo!=='boneco'&&Math.abs(e.x-pj.x)<CORR.alcance&&Math.abs(e.z-pj.z)<110).sort((a,b)=>Math.abs(a.x-pj.x)-Math.abs(b.x-pj.x))[0]||null;
function acendeAlvo(){corr.alvo=alvoCorrente();corr.t=0;corr.toque=false;corr.dur=Math.max(CORR.durMin,CORR.dur-corr.n*CORR.aperta);corr.jan=Math.max(CORR.janelaMin,CORR.janela-corr.n*.008);if(corr.alvo)sfx.nivel(Math.min(3,1+corr.n));return!!corr.alvo;}
function abreCorrente(){if(corr.on||corr.solta>0||hist.trava||!alvoCorrente())return;corr.n=0;corr.vit.length=0;corr.on=true;acendeAlvo();}
function zeraCorrente(){zeraRevide();for(const e of inimigos)e.marca=false;Object.assign(corr,{on:false,alvo:null,solta:0,veu:0,n:0});corr.vit.length=0;}
function avancaCorrente(){const e=corr.alvo,d=e.x>=pj.x?1:-1,x0=pj.x,z0=pj.z;pj.piso=null;pj.z=Math.max(0,e.z);pj.x=clamp(e.x+d*(e.T.corpo+30),margem.a+22,margem.b-60);pj.f=d;const y=peY()-25;
  for(let i=0;i<8;i++){const k=i/8,x=lerp(x0,pj.x,k);fx.ecos.push({x,y:chao(x)-lerp(z0,pj.z,k),f:d,anim:'CorteContra',q:3+(i&1),l:.16+i*.05,L:.5});}
  Object.assign(clarao,{t:.3,x:(x0+e.x)/2,y,a:(corr.n%2?-1:1)*.14});e.marca=true;e.est='dor';e.t=0;e.vx=0;e.corteA=(corr.n%2?1:-1)*(.35+acaso(corr.n)*.5);corr.vit.push(e);corr.n++;
  for(let i=0;i<22;i++){const a=rand(TAU),v=rand(80,340);solta(e.x,y,Math.cos(a)*v,Math.sin(a)*v,rand(.15,.45),['#ffffff','#ffe9a8','#b48aff'],{g:160,risco:1});}
  sfx.instante();somaEstilo(45);ganhaFome('corrente'+corr.n,1);fx.treme=Math.max(fx.treme,4);grito('INSTANTE  x'+(corr.n+1),'#ffe9a8');if(!acendeAlvo())fechaCorrente();}
function fechaCorrente(){corr.on=false;corr.alvo=null;corr.solta=corr.vit.length?CORR.solta:0;pj.est='pose';pj.t=0;pj.vx=0;for(const k in fila)fila[k]=0;if(corr.vit.length>1)fala(sorte(['NENHUM DE VOCÊS VIU.','CONTEM QUANTOS SOBRARAM.','AINDA ESTÃO DE PÉ. POR POUCO.']));}
// dt é o tempo real: o mundo fica lento, o anel não. Devolve quanto o mundo anda.
function passoCorrente(dt){if(rev.fase){corr.veu=clamp(corr.veu+(rev.fase==='solta'?-dt*4:dt*7),0,1);return passoRevide(dt);}
  corr.veu=clamp(corr.veu+(corr.on||corr.solta>0?dt*7:-dt*4),0,1);
  if(corr.solta>0){pj.est='pose';pj.t=.1;pj.vx=0;pj.imune=Math.max(pj.imune,.5);corr.solta-=dt;if(corr.solta<=0){encaixa(1);sfx.estoura();fx.treme=7;for(const e of corr.vit){e.marca=false;if(vivo(e))fere(e,{dano:99,dir:pj.f,ang:e.corteA,kb:20,forca:3,para:.02,mudo:true});}corr.vit.length=0;if(!alvoCorrente())bate(.14,6,pj.f);}return .1;}
  if(!corr.on)return 1;pj.est='pose';pj.t=0;pj.vx=0;pj.vz=0;pj.imune=Math.max(pj.imune,.5);for(const k in fila)fila[k]=0;corr.t+=dt;const a=corr.alvo;
  if(!a||!vivo(a)){if(!acendeAlvo())fechaCorrente();return CORR.lento;}
  if(corr.toque){corr.toque=false;if(Math.abs(corr.t-corr.dur)<=corr.jan)avancaCorrente();else if(corr.t>CORR.folga){sfx.bloqueia();fechaCorrente();}}         // logo no começo, perdoa o botão do golpe anterior
  else if(corr.t>corr.dur+corr.jan)fechaCorrente();
  return CORR.lento;}
function desenhaCorrente(cx){for(const e of corr.vit)riscoFino(e.x-cx,meioY(e),e.corteA,26,1.6,'#ffffff','#b48aff');
  const e=corr.alvo;if(!corr.on||!e)return;const x=e.x-cx,y=meioY(e),k=clamp(corr.t/corr.dur,0,1.3),ja=Math.abs(corr.t-corr.dur)<=corr.jan,r=Math.max(9,lerp(52,11,Math.min(1,k))),c=ja?'#ffffff':'#ffb35c';
  for(let i=0;i<64;i++){const a=i/64*TAU+amb.t;R(g,x+Math.cos(a)*r,y+Math.sin(a)*r,ja?2:1,ja?2:1,c);if(i%16<5)R(g,x+Math.cos(a)*11,y+Math.sin(a)*11,1,1,'#ff8a3d');}
  if(ja){luz(x,y,46,'#ffe9a8',.95);riscoFino(x,y,0,30,2,'#ffffff','#ffe9a8');riscoFino(x,y,Math.PI/2,20,2,'#ffffff','#ffe9a8');}
  textoS(g,pad.ativo?botao(2)+' / '+botao(3):comTeclas('J OU CLIQUE'),x,y-e.T.alt-24,ja?'#ffffff':'#c98a45',opc.interface?2:1,.5);}
