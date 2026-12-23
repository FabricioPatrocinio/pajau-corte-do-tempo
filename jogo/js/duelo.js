// Duelo: defesa (Q), defesa perfeita, contra-corte e Corte do Instante.
// Instante: atacar no mesmo momento em que o golpe inimigo chega. Só vale clique "limpo" (sem martelar o botão).
'use strict';
const DUELO={limpo:.3,validade:.28,perfeita:.17,contra:.8,avisoFinal:.12};
const toque={t:-9,limpo:false},clarao={t:0,x:0,y:0,a:0};
aoApertar.push(c=>{if(c==='Mouse0'){toque.limpo=jogo.t-toque.t>DUELO.limpo;toque.t=jogo.t;}if(c==='KeyQ')fila.defesa=.12;});
const CONTRA={nome:'contra-corte',prep:.03,ativo:.12,rec:.22,liga:9,corpo:'CorteContra',avanca:300,alc:92,dano:4,kb:220,ang:-.35,forca:3,final:true,a:{dx:10,dy:-25,rx:84,ry:34,rot:-.2,a0:2.2,a1:-2,e:.5,L:.32}};
const sorte=l=>l[Math.random()*l.length|0];
function emAtaque(e){return e.tipo!=='boneco'&&!(e.T.chefe&&!GL[e.g].corpo)&&((e.est==='aviso'&&e.t>=e.T.aviso-DUELO.avisoFinal)||(e.est==='ataca'&&!e.bateu&&e.t<.24));}
const toqueVale=()=>toque.limpo&&jogo.t-toque.t<DUELO.validade&&pj.est==='golpe';
function instante(e){const d=e.x>=pj.x?1:-1,x0=pj.x,y=chao(pj.x)-pj.z-25;toque.limpo=false;e.bateu=true;
  for(let i=0;i<7;i++)fx.ecos.push({x:lerp(x0,e.x+d*46,i/7),y:chao(pj.x)-pj.z,f:d,anim:'CorteContra',q:3+(i&1),l:.2+i*.05,L:.5});
  pj.x=clamp(e.x+d*(e.T.corpo+30),margem.a+22,margem.b-60);pj.f=d;pj.est='pose';pj.t=0;pj.vx=d*60;pj.imune=Math.max(pj.imune,.8);escolheQuadro();for(const k in fila)fila[k]=0;
  Object.assign(clarao,{t:.42,x:(x0+e.x)/2,y,a:d>0?-.1:.1});
  for(let i=0;i<34;i++){const a=rand(TAU),v=rand(90,420);solta(e.x-d*12,y,Math.cos(a)*v,Math.sin(a)*v,rand(.2,.6),['#ffffff','#ffe9a8','#ff9a45','#7a2a1e'],{g:240,a:.94,risco:1});}
  fx.ondas.push({x:e.x,y,r:70,l:.4,L:.4,c:'#ffe9a8',ach:1});sfx.instante();fere(e,{dano:6,dir:d,ang:-.1,kb:60,forca:3,para:.2,mudo:true});bate(.2,7,d);fx.lento=.5;somaEstilo(70);ganhaFome('instante',3);
  grito('CORTE DO INSTANTE','#ffe9a8');fala(sorte(['TARDE DEMAIS.','EU VI ANTES.','UM SEGUNDO É MUITO.','JÁ ACABOU.']));if(!vivo(e))abreCorrente();}
// devolve true se a defesa resolveu o golpe
function apara(dir,e){if(!e)return false;if(toqueVale()){instante(e);return true;}
  if(pj.est!=='defesa')return false;const perfeita=pj.t<DUELO.perfeita,x=pj.x+(e.x>pj.x?12:-12),y=chao(pj.x)-pj.z-28;if(!perfeita&&(e.x-pj.x)*pj.f<0)return false;
  for(let i=0;i<(perfeita?22:9);i++){const a=rand(TAU),v=rand(60,perfeita?300:170);solta(x,y,Math.cos(a)*v,Math.sin(a)*v,rand(.15,.4),perfeita?['#ffffff','#9fe8ff','#3c6fd0']:['#ffe9a8','#c98a45'],{g:260,risco:1});}
  if(perfeita){pj.f=e.x>pj.x?1:-1;corpoTranco();pj.contra=DUELO.contra;if(e.T.chefe)aparouChefe(e);else{e.est='dor';e.t=0;e.tonto=1;e.vx=pj.f*70;}sfx.perfeita();aura(.55,.8);bate(.1,3,-pj.f);fx.lento=.3;fx.ondas.push({x,y,r:38,l:.3,L:.3,c:'#9fe8ff',ach:1});ult.cd=Math.max(0,ult.cd-1);somaEstilo(26);ganhaFome('perfeita',3);grito('DEFESA PERFEITA','#9fe8ff');if(Math.random()<.6)fala(sorte(['LENTO.','PREVISÍVEL.','MINHA VEZ.']));}
  else{corpoTranco();pj.guarda-=1;pj.gEspera=1.1;pj.vx=dir*110;sfx.bloqueia();bate(.05,2,dir);if(pj.guarda<=0){pj.guarda=0;pj.est='dor';pj.t=-.45;sfx.dor();grito('GUARDA QUEBRADA','#ff6f8f');escolheQuadro();}}
  return true;}
function passoDuelo(dt){pj.contra=Math.max(0,pj.contra-dt);pj.gEspera=Math.max(0,pj.gEspera-dt);if(pj.est!=='defesa'&&!pj.gEspera)pj.guarda=Math.min(4,pj.guarda+dt*.85);}
function desenhaClarao(cx,cy){if(clarao.t<=0)return;const k=clarao.t/.42;if(k>.78&&!opc.clarao){g.globalCompositeOperation=oni.lua>0?'screen':'difference';R(g,0,0,W,H,oni.lua>0?'#8f6ad0':'#efe6ff');g.globalCompositeOperation='source-over';}
  g.globalAlpha=Math.min(1,k*1.6);riscoFino(clarao.x-cx,clarao.y-cy,clarao.a,420,7*k,'#ffffff',oni.lua>0?'#b04cff':'#ffb35c');g.globalAlpha=1;}
