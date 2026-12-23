// Pajau: movimento, combo de quatro cortes, corte aéreo, teleporte, tecido e desenho da espada.
'use strict';
const pj={x:110,z:0,vx:0,vz:0,f:1,hp:6,hpMax:6,est:'livre',t:0,anim:'Idle',q:0,clk:0,passo:0,combo:-1,janela:0,bateu:false,imune:0,esfria:0,arEsq:true,cabelo:[],tEco:0,piso:null,desce:0,guarda:4,gEspera:0,contra:0};
// prep → ativo → rec, em segundos. arco: ver efeitos.js. Encadeia a partir de "liga".
const GOLPES=[
  {nome:'saque',prep:.07,ativo:.1,rec:.17,liga:.2,corpo:'Corte1',avanca:120,alc:64,dano:1,kb:70,ang:-.75,forca:1,a:{dx:6,dy:-25,rx:60,ry:38,rot:-.3,a0:1.15,a1:-2.2,e:.4,L:.23}},
  {nome:'descida',prep:.06,ativo:.1,rec:.17,liga:.19,corpo:'Corte2',avanca:130,alc:66,dano:1,kb:80,ang:.7,forca:1,a:{dx:8,dy:-27,rx:60,ry:42,rot:.28,a0:-2.5,a1:.8,e:.42,L:.23}},
  {nome:'ceifa',prep:.07,ativo:.1,rec:.18,liga:.22,corpo:'Corte3',avanca:170,alc:76,dano:1,kb:100,ang:-.08,forca:1.4,a:{dx:8,dy:-23,rx:72,ry:17,rot:-.1,a0:2.7,a1:-1.5,e:.62,L:.25}},
  {nome:'racha-chão',prep:.17,ativo:.12,rec:.3,liga:.5,corpo:'Corte4',avanca:210,alc:84,dano:2,kb:210,ang:1.15,forca:2.4,final:true,a:{dx:12,dy:-30,rx:74,ry:60,rot:.1,a0:-2.8,a1:.78,e:.36,L:.32}}];
const AEREO={nome:'meia-lua',prep:.04,ativo:.12,rec:.12,liga:9,corpo:'CorteAr',avanca:40,alc:60,dano:1,kb:60,ang:.5,forca:1.2,ar:true,a:{dx:4,dy:-24,rx:56,ry:52,rot:.2,a0:-2.6,a1:1.6,e:.34,L:.24}};
// Passada: px andados em um ciclo de 12 quadros. Tem de bater com PE_CORRE e PE_ANDA (ferramentas/desenhar_pajau.py), senão o pé patina.
const PASSADA={Run:74,Anda:42},VEL={corre:132,anda:50,manca:34},corpoNovo=()=>pj.anim.startsWith('Corte')||pj.anim==='Guarda'||CORPO_ESPADA.has(pj.anim);
const devagar=()=>!!(teclas.KeyC||pad.devagar);
// 3 quadros de preparo, 3 de corte, 4 de volta, espalhados pelos tempos do golpe
function quadroGolpe(G){if(!G.corpo)return G.q[pj.t<G.prep?0:pj.t<G.prep+G.ativo?1:2];const t=pj.t,p=G.prep,a=G.ativo;return[G.corpo,t<p?Math.min(2,t/p*3|0):t<p+a?3+Math.min(2,(t-p)/a*3|0):6+Math.min(3,(t-p-a)/G.rec*4|0)];}
// mão da espada nos corpos novos: acompanha o ombro, que agora se mexe
function maoDe(e){if(!corpoNovo())return[pj.x+pj.f*(8+Math.cos(e)*12),peY()-32+Math.sin(e)*13];const o=ancora('o');return[o[0]+pj.f*(3.5+Math.cos(e)*13),o[1]+5+Math.sin(e)*12];}
const perto2=(a,b)=>b+Math.atan2(Math.sin(a-b),Math.cos(a-b));                    // o mesmo ângulo a, na volta mais próxima de b
// Teleporte: some, cruza dist em dur segundos sem ser tocado e reaparece. espera = recarga.
// Para cima: surge sobre o inimigo mais perto e paira. Para trás: recua sem tirar os olhos dele.
const TELE={dist:104,dur:.12,espera:.45,imune:.27,sobe:92,acima:16,paira:.42,caca:185,recuo:78,teto:300};
const querSubir=()=>!hist.trava&&!!(teclas.KeyW||teclas.ArrowUp||pad.cima);
const maisPerto=r=>inimigos.filter(e=>vivo(e)&&Math.abs(e.x-pj.x)<r&&Math.abs(e.z-pj.z)<150).sort((a,b)=>Math.abs(a.x-pj.x)-Math.abs(b.x-pj.x))[0];
// Escolhe o destino do teleporte: {x,z} para cima ou null para o passo comum; pj.rumo é o lado do movimento.
function preparaTele(ix){pj.alvoT=null;pj.rumo=ix||pj.f;pj.longe=TELE.dist;const e=maisPerto(TELE.caca);
  if(querSubir()){const z=e?e.z+e.T.alt*2+TELE.acima:pj.z+TELE.sobe,lado=e?(e.x>=pj.x?1:-1):pj.f;pj.alvoT={x:clamp(e?e.x+lado*16:pj.x+ix*34,margem.a+22,margem.b-60),z:Math.min(TELE.teto,Math.max(z,pj.z+12)),e};pj.f=lado;return;}
  if(ix&&e&&e.tipo!=='boneco'&&(e.x-pj.x)*ix<0&&Math.abs(e.x-pj.x)<150){pj.f=-ix;pj.longe=TELE.recuo;pj.olha=.55;}else if(ix)pj.f=ix;}
let zomba=0;
const laminas=[],apoiado=()=>pj.z<=0||!!pj.piso,peY=()=>chao(pj.x)-pj.z;
function iniciaGolpe(i){const contra=pj.contra>0&&i>=0;pj.golpe=contra?CONTRA:i<0?AEREO:GOLPES[i];if(contra){pj.contra=0;fx.lento=.2;grito('CONTRA-CORTE','#9fe8ff');sfx.perfeita();i=3;}pj.combo=i<0?-1:i;pj.de=pj.est==='guarda'?laminaGuarda()?.e??IAI.bainha:pj.est==='golpe'||pj.combo>=0?pj.esp??IAI.bainha:IAI.bainha;pj.est='golpe';pj.t=0;pj.bateu=false;pj.arcoFeito=false;fila.golpe=0;
  const ix=eixo();if(!(pj.olha>0))pj.f=ix||(rato.x+cam.x>=pj.x?1:-1);}
const eixo=()=>hist.trava?0:(teclas.KeyD||teclas.ArrowRight?1:0)-(teclas.KeyA||teclas.ArrowLeft?1:0);
function fereHeroi(dir,e=null){if(pj.hp<=0||ultAtiva()||pj.imune>0)return false;if(apara(dir,e))return true;pj.piso=null;pj.hp--;perdeFome();conta.golpes++;if(pj.hp<=0)conta.mortes++;pj.imune=1;pj.est=pj.hp>0?'dor':'morto';pj.t=0;pj.vx=dir*150;pj.vz=90;pj.z=Math.max(pj.z,.1);estilo.v*=.4;
  bate(.09,5,dir);sfx.dor();for(let i=0;i<12;i++)solta(pj.x,chao(pj.x)-pj.z-28,dir*rand(20,160),rand(-110,20),rand(.2,.5),['#ff8fa0','#e0283f','#5c0f22'],{g:380,risco:1});escolheQuadro();return true;}      // o corpo troca já no impacto: a pausa do golpe congelava o quadro antigo, sem o braço
function acerta(gp){let n=0,matou=false;const y=pj.z;for(const e of inimigos){const d=(e.x-pj.x)*pj.f;if(vivo(e)&&d>-16&&d<gp.alc+e.T.corpo*.6&&(Math.abs(e.z-y)<54||(!apoiado()&&e.z<y&&y-e.z<e.T.alt*2+40))){if(toqueVale()&&emAtaque(e)){instante(e);return 1;}n+=fere(e,{dano:gp.dano,dir:pj.f,ang:gp.ang,kb:gp.kb,forca:gp.forca,sobe:gp.final?130:gp.nome==='saque'?50:0,para:gp.final?.11:.06})?1:0;if(!vivo(e))matou=true;}}if(gp===CONTRA&&matou)abreCorrente();return n;}
function passoHeroi(dt){
  if(hist.trava||!hist.espada)for(const k in fila)if(hist.trava||(k!=='pulo'&&k!=='desce'))fila[k]=0;
  for(const k in fila)fila[k]=Math.max(0,fila[k]-dt);pj.desce=Math.max(0,pj.desce-dt);passoDuelo(dt);passoBainha(dt);passoIaido(dt);passoGuarda(dt);passoFome(dt);pj.t+=dt;pj.clk+=dt;pj.olha=Math.max(0,(pj.olha||0)-dt);pj.paira=apoiado()?0:Math.max(0,(pj.paira||0)-dt);zomba=Math.max(0,zomba-dt);pj.imune=Math.max(0,pj.imune-dt);pj.esqCd=Math.max(0,(pj.esqCd||0)-dt);pj.brota=Math.max(0,(pj.brota||0)-dt);
  if(pj.est!=='golpe'){pj.janela-=dt;if(pj.janela<=0&&pj.combo>=0){pj.combo=-1;if(pj.est==='livre')terminaCombo(.5);}}
  const ix=eixo(),noChao=apoiado(),livre=pj.est==='livre',cancela=pj.est==='golpe'&&pj.t>pj.golpe.prep+pj.golpe.ativo;
  if(pj.est==='morto'){pj.vx*=Math.pow(.02,dt);if(pj.t>2.1)recomeca();}
  else if(pj.est==='cova'||pj.est==='pega')pj.vx=0;
  else if(pj.est==='da'){pj.vx=0;if(pj.t>1.25)pj.est='livre';}
  else if(pj.est==='pose'){pj.vx*=Math.pow(.02,dt);if(pj.t>.32)pj.est='livre';}
  else if(pj.est==='defesa'){pj.vx*=Math.pow(.0005,dt);if(ix)pj.f=ix;if((!teclas.KeyQ&&pj.t>.2)||(pj.contra>0&&fila.golpe>0)){pj.est='livre';}}
  else if(pj.est==='dor'){if(pj.t>.28)pj.est='livre';}
  else if(pj.est==='esquiva'&&pj.alvoT){const A=pj.alvoT,k=clamp(pj.t/TELE.dur,0,1);pj.vx=pj.vz=0;pj.piso=null;pj.x=lerp(pj.deT[0],A.x,k);pj.z=lerp(pj.deT[1],A.z,k);if(k>=1)surgeAcima(A.e);}
  else if(pj.est==='esquiva'){pj.vz=0;const falta=pj.longe-pj.andou,v=Math.min(TELE.dist/TELE.dur,falta/Math.max(dt,.001));if(falta<=.5||pj.t>.25)reaparece();else{pj.vx=pj.rumo*v;pj.andou+=v*dt;}}
  else if(pj.est==='finda')pj.vx=0;
  else if(pj.est==='iaido'){}                                             // ver iaido.js
  else if(pj.est==='golpe'){const G=pj.golpe;if(pj.t<G.prep)pj.vx*=Math.pow(.02,dt);
    if(!pj.arcoFeito&&pj.t>=G.prep){pj.arcoFeito=true;const perto=inimigos.some(e=>vivo(e)&&(e.x-pj.x)*pj.f>0&&(e.x-pj.x)*pj.f<e.T.corpo+30);pj.vx=pj.f*G.avanca*(perto?.25:1);arco({ref:pj,f:pj.f,...G.a});toca('golpe',G.final?.85:.65,G.final?.8:1+pj.combo*.05);sopraCapim(pj.x+pj.f*35,70,pj.f*(G.final?6:3.5));if(G.final)eco(.3);if(!noChao)pj.vz=Math.max(pj.vz,60);}
    if(pj.arcoFeito&&!pj.bateu&&pj.t>=G.prep+.025){pj.bateu=true;if(acerta(G)&&!noChao){pj.arEsq=true;pj.esqCd=0;pj.paira=Math.max(pj.paira,.2);pj.vz=Math.max(pj.vz,0);}if(G.final&&!pj.piso){const x=pj.x+pj.f*62;poeira(x,chao(x),18);fx.ondas.push({x,y:chao(x),r:40,l:.35,L:.35,c:'#cfe2ff',ach:.16});for(let i=0;i<12;i++)solta(x+rand(-22,22),chao(x),rand(-40,40),rand(-190,-60),rand(.3,.6),['#a98a84','#5c3d4b'],{g:520,s:2});fx.treme=Math.max(fx.treme,3);sfx.peso();}}
    if(pj.arcoFeito)pj.vx*=Math.pow(.006,dt);
    if(fila.golpe>0&&pj.t>=G.liga&&!G.ar&&!G.final)iniciaGolpe(noChao?pj.combo+1:-1);
    else if(pj.t>=G.prep+G.ativo+G.rec||(G.ar&&noChao&&pj.t>.1)){pj.est='livre';pj.janela=G.final||G.ar?0:.42;if(G.final)pj.combo=-1;if(G.final||G.ar)terminaCombo(G.corpo?pj.esp:.6);else if(!ix&&noChao&&!hist.trava&&!Object.values(fila).some(v=>v>0)){const c=pj.combo;comecaGuarda('seca',pj.esp);pj.combo=c;}}}      // parado, a espada já vai para a bainha; atacar de novo segue o combo
  if(livre||pj.est==='livre'){const alvo=ix*(manco()?VEL.manca:devagar()?VEL.anda:VEL.corre);pj.vx=lerp(pj.vx,alvo,1-Math.pow(noChao?.00001:.004,dt));if(Math.abs(pj.vx)<2)pj.vx=0;if(ix&&!(pj.olha>0))pj.f=ix;}
  if(pj.est==='livre'||cancela){
    if(fila.defesa>0&&noChao&&pj.guarda>=1){fila.defesa=0;pj.est='defesa';pj.t=0;aura(.24,.82);pj.f=rato.x+cam.x>=pj.x?1:-1;const p=inimigos.filter(e=>vivo(e)&&(e.est==='aviso'||e.est==='ataca')).sort((a,b)=>Math.abs(a.x-pj.x)-Math.abs(b.x-pj.x))[0];if(p)pj.f=p.x>pj.x?1:-1;}
    else if(fila.desce>0&&pj.piso){fila.desce=0;pj.piso=null;pj.z-=1;pj.vz=-40;pj.desce=.16;pj.est='livre';}
    else if(fila.esquiva>0&&pj.esqCd<=0&&(noChao||pj.arEsq)){fila.esquiva=0;preparaTele(ix);if(pj.alvoT)fila.pulo=0;some();if(noChao)poeira(pj.x,peY(),8,pj.rumo);sopraCapim(pj.x,50,pj.rumo*5);}
    else if(fila.pulo>0&&noChao){fila.pulo=0;pj.est='livre';pj.vz=305;pj.piso=null;pj.z=Math.max(0,pj.z)+.1;sfx.pulo();poeira(pj.x,peY(),6);}
    else if(pj.est==='livre'&&fila.lamina>0&&iai.cd<=0)iniciaIaido();
    else if(pj.est==='livre'&&fila.golpe>0&&!laminas.length)iniciaGolpe(noChao?(pj.combo+1)%4:-1);}        // corte próximo espera a lâmina sumir (decisão da V12)
  const z0=pj.z,c0=chao(pj.x);
  if(!pj.piso&&pj.z>0){if(pj.vz>90&&!(teclas.Space||teclas.KeyW||teclas.ArrowUp)&&pj.est==='livre')pj.vz-=900*dt;pj.z+=pj.vz*dt;pj.vz-=900*dt*(pj.paira>0?.1:pj.est==='golpe'?.6:1);}
  pj.x=clamp(pj.x+pj.vx*dt,margem.a+22,margem.b-60);const c1=chao(pj.x);
  if(pj.piso){if(pj.x<pj.piso.x0-4||pj.x>pj.piso.x1+4){pj.piso=null;pj.vz=0;}pj.z=pj.piso?c1-pj.piso.y:z0+c1-c0;}
  else if(z0>0){pj.z+=c1-c0;let pousou=false;if(pj.vz<=0&&!pj.desce)for(const p of PLAT){const h=c1-p.y;if(pj.x>=p.x0-3&&pj.x<=p.x1+3&&z0+c1-c0>=h-1&&pj.z<=h){pj.piso=p;pj.z=h;pousou=true;break;}}
    if(pj.z<=0){pj.z=0;pousou=true;}if(pousou){corpoPousa(pj.vz);pj.vz=0;sfx.pouso();poeira(pj.x,peY(),7);sopraCapim(pj.x,pj.piso?0:30,2);}}
  if(apoiado())pj.arEsq=true;
  if(!bai.fase&&pj.est!=='esquiva'&&pj.est!=='morto')for(const e of inimigos){if(!vivo(e)||e.tipo==='boneco'||Math.abs(e.z-pj.z)>34||(e.T.chefe&&(e.est==='ataca'||e.est==='crava'||hist.cena==='queda')))continue;const d=e.x-pj.x,m=e.T.corpo+12;if(Math.abs(d)<m){const s=d<0?-1:1,s2=(m-Math.abs(d))*Math.min(1,dt*16);pj.x=clamp(pj.x-s*s2*.6,margem.a+22,margem.b-60);e.x+=s*s2*.4;}}   // corpos se empurram; só a esquiva atravessa
  if(Math.abs(pj.vx)>40&&apoiado()&&pj.est==='livre'){pj.passo+=Math.abs(pj.vx)*dt;if(pj.passo>PASSADA[devagar()?'Anda':'Run']/2){pj.passo=0;sfx.passo();poeira(pj.x-pj.f*4,peY(),2,pj.f);sopraCapim(pj.x,16,pj.f*2.5);}}
  for(let i=laminas.length-1;i>=0;i--){const l=laminas[i];l.r.push([l.x,l.y]);if(l.r.length>9)l.r.shift();l.x+=l.vx*dt;l.y+=l.vy*dt;l.l-=dt;let fim=l.l<=0;
    for(const e of inimigos)if(!fim&&vivo(e)&&Math.abs(l.x-e.x)<e.T.corpo+6&&Math.abs(l.y-meioY(e))<e.T.alt+6){acertaOnda(l,e);fim=true;}
    if(!fim&&l.y>chao(l.x)+2){fim=true;poeira(l.x,chao(l.x),8);for(let k=0;k<8;k++)solta(l.x,chao(l.x)-1,-l.vx*.2+rand(-60,60),rand(-130,-30),.25,TOM.pajau,{g:400,risco:1});}
    if(fim)laminas.splice(i,1);}
  if(hist.espada&&Math.random()<dt*7){const m=ancora('m');solta(m[0]-pj.f*rand(16),m[1]+rand(6),rand(-6,6),rand(-26,-10),rand(.4,.8),['#7d6cff','#3b2f8f','#14102a'],{g:-10,s:2,onda:10});}      // energia escura da bainha
  if(apoiado()&&Math.abs(pj.vx)>4)pj.ciclo=((pj.ciclo||0)+pj.vx*pj.f*dt/PASSADA[pj.anim==='Anda'?'Anda':'Run'])%1;else if(apoiado())pj.ciclo=0;      // de frente ou de costas, o pé segue o chão
  passoCorpo(dt);escolheQuadro();}
function some(){fx.sumicos.push({x:pj.x,y:peY(),f:pj.f,rumo:pj.rumo,anim:'TeleSai',q:0,n:6,l:.26,L:.26});fx.rastros.push({x:pj.x,y:peY()-28,ref:pj,l:.3,L:.3});pj.est='esquiva';pj.t=0;pj.andou=0;pj.deT=[pj.x,pj.z];pj.esqCd=TELE.espera;pj.imune=Math.max(pj.imune,TELE.imune);pj.arEsq=false;sfx.some();
  for(let i=0;i<14;i++)solta(pj.x+rand(-8,8),peY()-rand(4,52),pj.f*rand(40,190),rand(-12,12),rand(.12,.32),['#ffffff','#8fb4ff','#5a3fd0'],{risco:1,a:.93});}
// Em cima deles: o bicho perde Pajau de vista, e o ar vira dele por um instante.
function surgeAcima(e){pj.f=e?(e.x>=pj.x?1:-1):pj.f;reaparece();pj.vx=0;pj.vz=0;pj.paira=TELE.paira;pj.olha=.6;feito('acima');
  if(e&&vivo(e)&&e.tipo!=='boneco'){if(!e.T.chefe&&e.est==='aviso'){e.est='livre';e.t=0;e.esp=.7;}if(zomba<=0){zomba=7;fala(sorte(['AQUI EM CIMA.','PROCURANDO QUEM?','EU JÁ CORTEI COISA MAIOR.']));}}}
function reaparece(){pj.est='livre';pj.vx=pj.rumo*120;pj.brota=.16;pj.chegou=pj.clk;pj.cabelo=[];pj.panos=null;escolheQuadro();const r=fx.rastros[fx.rastros.length-1];if(r&&r.ref===pj){r.ref=null;r.x1=pj.x;r.y1=peY()-28;}
  fx.sumicos.push({x:pj.x,y:peY(),f:pj.f,rumo:pj.rumo,anim:pj.anim,q:pj.q,l:.14,L:.14,volta:true});fx.ondas.push({x:pj.x,y:peY()-26,r:30,l:.22,L:.22,c:'#9fc0ff',ach:1});sfx.surge();sopraCapim(pj.x,60,pj.f*6);if(apoiado())poeira(pj.x,peY(),6);}
function eco(L){fx.ecos.push({x:pj.x,y:chao(pj.x)-pj.z,f:pj.f,anim:pj.anim,q:pj.q,l:L,L});}
function escolheQuadro(){let[a,q]=quadroParado();
  if(pj.est==='morto')[a,q]=quadroMorte();else if(pj.est==='dor')[a,q]=quadroDor();else if(pj.est==='esquiva'){a='Run';q=2;}
  else if(pj.est==='iaido')[a,q]=quadroIaido();
  else if(pj.est==='revide')[a,q]=quadroRevide();else if(pj.est==='finda')[a,q]=quadroFinda();
  else if(pj.est==='guarda')[a,q]=quadroGuarda();
  else if(pj.est==='golpe'){const G=pj.golpe;[a,q]=quadroGolpe(G);}
  else if(pj.est==='lava')[a,q]=quadroJoelho();
  else if(pj.est==='cova')[a,q]=quadroAbertura();else if(pj.est==='pega'){a=hist.espada?'Attack2':'Apoia';q=hist.espada?0:(hist.t*1.4&1);}else if(pj.est==='da')[a,q]=quadroDaComida();else if(pj.est==='pose'){a='Pose';q=Math.min(5,pj.t/.32*6|0);}else if(pj.est==='defesa')[a,q]=quadroDefesa();
  else if(quadroTele())[a,q]=quadroTele();
  else if(!apoiado())[a,q]=quadroAr();else if(corpoRecua()){a='Take Hit';q=7;}else if(manco()&&Math.abs(pj.vx)>4){a='Manca';q=(pj.clk*7|0)%8;}else if(manco()){a='Levanta';q=SPR.pajau.Levanta.length-1;}else if(Math.abs(pj.vx)>(devagar()?6:25)){a=devagar()||Math.abs(pj.vx)<62?'Anda':'Run';const v=(pj.ciclo||0)*12|0;q=(v%12+12)%12;if(a==='Run'&&corpoPousoCorrendo()){a='PousoCorre';q=Math.min(5,q);}}pj.anim=a;pj.q=q;pj.estQ=pj.est;}
// o estado mudou depois da escolha do quadro (comando no meio da pausa do golpe, cena, chefe): troca o corpo antes de desenhar
function acertaQuadro(){if(pj.est===pj.estQ)return;if(ultAtiva()){[pj.anim,pj.q]=quadroUlt();pj.estQ=pj.est;}else escolheQuadro();}
function ancora(k){const s=SPR.pajau[pj.anim][pj.q][k];return[pj.x+s[0]*pj.f,chao(pj.x)-pj.z+s[1]];}
const FIO=4;                                    // pontos do cabelo: liso, até o ombro
// Cabelo: corrente de pontos com vento e inércia. Presa no tempo congelado como todo o resto.
function passoCabelo(dt){const c=ancora('c'),b=[c[0]-pj.f*6,c[1]+2];if(!pj.cabelo.length||Math.abs(pj.cabelo[0][0]-b[0])>60)pj.cabelo=Array.from({length:FIO},(_,i)=>[b[0]-pj.f*i,b[1]+i*3]);
  pj.cabelo[0]=b;for(let i=1;i<FIO;i++){const p=pj.cabelo[i],a=pj.cabelo[i-1],v=Math.sin(amb.t*3.1-i*.7)*.9;const tx=a[0]-pj.f*(1.15+i*.09)-pj.f*Math.max(-20,pj.vx*pj.f)*.012+v*.35-.2*pj.f,ty=a[1]+3-Math.min(1.7,Math.abs(pj.vx)*.011)+Math.sin(amb.t*11-i*.9)*Math.min(.8,Math.abs(pj.vx)*.006)+pj.vz*-.004+v*.2,k=1-Math.pow(.00002,dt*(1.15-i*.06));p[0]=lerp(p[0],tx,k);p[1]=lerp(p[1],ty,k);
    const dx=p[0]-a[0],dy=p[1]-a[1],d=Math.hypot(dx,dy)||1;if(d>2.8){p[0]=a[0]+dx/d*2.8;p[1]=a[1]+dy/d*2.8;}}}
function desenhaCabelo(cx){const c=pj.cabelo;for(const[cor,o,l]of[['#4c5570',-1,1],['#76819c',0,2],['#a5b0c6',1.4,1],['#cfd7e6',2.2,1]])for(let i=1;i<c.length;i++){if(l===1&&o>2&&i===c.length-1)continue;for(let k=0;k<4;k++){const t=k/4,fim=1-(i-1+t)/(c.length-1)*.6;R(g,lerp(c[i-1][0],c[i][0],t)-cx+o*pj.f*fim,lerp(c[i-1][1],c[i][1],t),l,1,cor);}}}
// Tecido: correntes de pontos com inércia, peso e vento. a = âncora do sprite, n pontos de seg px, l = largura na base e na ponta.
// O vermelho é só do pano dela: é o que o olho deve seguir na tela.
const PANO_DELA=['#3a0710','#74101d','#a8182c','#d43045'];
// O pano dela vai amarrado na bainha; antes de ele ter a espada, na mão (decisão do usuário: fora do pescoço).
const noPano=()=>ancora(hist.espada?'b':'m');
const PANOS=[
  {id:'dela',dx:0,dy:0,n:11,seg:2.2,l:[2.6,1.6],peso:105,vento:230,c:PANO_DELA},
  {id:'dela',dx:-.5,dy:1,n:7,seg:2.1,l:[2,1.2],peso:140,vento:190,c:PANO_DELA}];
// Mancha seca no pano: sangue, talvez dela. O jogo nunca confirma de quem é (decisão do usuário).
const MANCHA=['#2a0409','#4a0a12'],naMancha=(u,q)=>Math.abs(u-.5+Math.sin(q*7)*.05)<.17||Math.abs(u-.8)<.04&&q>.3;
const temPano=()=>hist.pano;
function passoPanos(dt){if(dt<=0)return;if(!pj.panos)pj.panos=PANOS.map(()=>[]);
  PANOS.forEach((P,k)=>{const c=pj.panos[k],b=noPano(),bx=b[0]+P.dx*pj.f,by=b[1]+P.dy;
    if(!c.length||Math.abs(c[0].x-bx)>50||Math.abs(c[0].y-by)>50){c.length=0;for(let i=0;i<P.n;i++){const x=bx-pj.f*i*P.seg*.5,y=by+i*P.seg*.8;c.push({x,y,ax:x,ay:y});}}
    c[0].x=bx;c[0].y=by;const ar=Math.pow(.05,dt*(P.peso<200?1.3:2)),t=amb.t;
    for(let i=1;i<P.n;i++){const p=c[i],chama=P.id==='dela'&&hist.cap===1&&passagemAberta()&&pj.x>TX-520?-520:P.vento,vx=(p.x-p.ax)*ar,vy=(p.y-p.ay)*ar,rajada=.65+.35*Math.sin(t*1.1)+.5*Math.sin(t*5.3-i*.75+k*2);p.ax=p.x;p.ay=p.y;p.x+=vx-(chama<0?chama*rajada:chama*rajada*pj.f*.8+chama*.2)*dt*dt;      /* perto da Boca aberta o pano puxa para lá */p.y+=vy+(P.peso+Math.sin(t*6.1-i*.9+k)*P.vento*.5)*dt*dt;}
    for(let n=0;n<3;n++)for(let i=1;i<P.n;i++){const a=c[i-1],p=c[i],dx=p.x-a.x,dy=p.y-a.y,d=Math.hypot(dx,dy)||1,e=(d-P.seg)/d;if(i===1){p.x-=dx*e;p.y-=dy*e;}else{a.x+=dx*e*.3;a.y+=dy*e*.3;p.x-=dx*e*.7;p.y-=dy*e*.7;}}
    for(let i=1;i<P.n;i++){const p=c[i],y=peY()-1;if(pj.z>=0&&p.y>y){p.y=y;p.ax=lerp(p.ax,p.x,.5);}}});}
function desenhaPanos(cx,id){if(!pj.panos)return;PANOS.forEach((P,k)=>{if(P.id!==id)return;const c=pj.panos[k];
  for(let passe=0;passe<2;passe++)for(let i=1;i<c.length;i++){const a=c[i-1],p=c[i],dx=p.x-a.x,dy=p.y-a.y,d=Math.hypot(dx,dy)||1,n=Math.ceil(d*1.3);let nx=-dy/d,ny=dx/d;if(ny>0||(ny===0&&nx<0)){nx=-nx;ny=-ny;}
    for(let j=0;j<n;j++){const u=(i-1+j/n)/(c.length-1),L=lerp(P.l[0],P.l[1],u),x=lerp(a.x,p.x,j/n)-cx,y=lerp(a.y,p.y,j/n);if(!passe)continue;
      const dobra=Math.sin(u*9-amb.t*5+k);for(let o=-L/2;o<=L/2;o+=.9){const q=o/L+.5;R(g,x+nx*o,y+ny*o,1,1,tomDoPano(u,q)?tomDoPano(u,q)[q>.84?3:q>.5?2:q>.14?1:0]:naMancha(u,q)?MANCHA[q>.6?1:0]:P.c[q>.84?3:q+dobra*.18>.5?2:q>.14?1:0]);}}}});}
function desenhaNo(cx){const p=noPano(),x=Math.round(p[0]-cx),y=Math.round(p[1]);if(hist.espada)for(const[a,c]of[[-1,1],[0,2],[1,3]])R(g,x+a*pj.f,y-1-(a===0?1:0),1,4,PANO_DELA[c]);else{R(g,x-2,y-2,4,1,PANO_DELA[3]);R(g,x-2,y-1,4,2,PANO_DELA[2]);R(g,x-1,y+1,3,1,PANO_DELA[1]);}}
// Braço da espada: nos quadros de golpe ele é desenhado aqui, para a mão acompanhar a lâmina de verdade.
function desenhaBraco(ox,oy,mx,my){const dx=mx-ox,dy=my-oy,d=Math.min(18.5,Math.hypot(dx,dy))||1,a=Math.atan2(dy,dx),k=Math.acos(clamp(d/19,-1,1))*pj.f,cxx=ox+Math.cos(a+k)*9.5,cyy=oy+Math.sin(a+k)*9.5,X=ox+Math.cos(a)*d,Y=oy+Math.sin(a)*d;
  const t=(x0,y0,x1,y1,e,c)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0))*1.4;for(let i=0;i<=n;i++)R(g,lerp(x0,x1,i/n)-e/2,lerp(y0,y1,i/n)-e/2,e,e,c);};
  const rx=lerp(cxx,X,.45),ry=lerp(cyy,Y,.45);t(ox,oy,cxx,cyy,3.1,'#0b0b11');t(cxx,cyy,X,Y,1.9,'#a0949c');t(cxx,cyy+.8,X,Y+.8,1,'#6f6370');t(cxx,cyy,rx,ry,2.6,'#0f0f16');t(ox,oy-1.3,cxx,cyy-1.3,1,'#59617f');t(cxx,cyy-1,rx,ry-1,1,'#59617f');
  R(g,rx,ry+1,1,3,'#1b1d28');R(g,lerp(cxx,X,.56),lerp(cyy,Y,.56)+1,1,2,'#0f0f16');R(g,lerp(ox,cxx,.5),lerp(oy,cyy,.5),2,1,'#6c7085');      // manga rasgada: o resto do braço é pele e osso
  const b=Math.atan2(Y-cyy,X-cxx);R(g,X+Math.cos(b)*2-1,Y+Math.sin(b)*2-1,3,2,'#d8cbca');R(g,X+Math.cos(b)*2-1,Y+Math.sin(b)*2+1,2,1,'#80707a');return[X+Math.cos(b)*2,Y+Math.sin(b)*2];}
function desenhaHeroi(cx){const x=pj.x-cx,y=chao(pj.x)-pj.z,k=pj.piso?.8:clamp(1-pj.z/90,.3,1);if((pj.est==='cova'&&pj.z<=-55)||pj.est==='esquiva'||ult.some)return;if(pj.z>=0)R(g,x-13*k,pj.piso?y+1:chao(pj.x)+1,26*k,2,'#0b0711');
  if(pj.imune>0&&pj.esqCd<=0&&pj.hp>0&&!ultAtiva()&&!bai.fase&&!rev.fase&&(amb.t*18|0)%2)g.globalAlpha=.45;
  const m=ancora('m');let esp=null;                                       // espada: na mão só durante o golpe; parada, fica na bainha
  if(pj.est==='golpe'&&!ultAtiva()){const G=pj.golpe,A=G.a;if(pj.t<G.prep){esp=A.a0+A.rot;if(G.corpo)esp=lerp(perto2(pj.de??esp,esp),esp,smooth(pj.t/G.prep));if(G.final&&pj.t>.1)luz(m[0]-cx+Math.cos(esp)*50*pj.f,m[1]+Math.sin(esp)*50,12,'#9fc0ff',.8);}else esp=lerp(A.a0,A.a1,outCubic((pj.t-G.prep)/A.L/.42))+A.rot;pj.esp=esp;}                  // a lâmina segue a mesma curva da cabeça do arco
  const ia=ultAtiva()?laminaUlt():pj.est==='finda'?laminaFinda():pj.est==='iaido'?laminaIaido():pj.est==='guarda'?laminaGuarda():pj.est==='revide'?laminaRevide():null;if(ia)esp=ia.e;if(pj.est==='pose')esp=.25;if(pj.est==='pega'&&hist.espada)esp=-1.25;const cl=corpoLamina();if(cl)esp=cl.e;if(pj.est==='defesa'){const a=m[0]-cx+pj.f*10;if(pj.t<DUELO.perfeita)luz(a,m[1]-14,26,'#ff8fd0',.8);}
  if(pj.contra>0)luz(x,y-26,30,'#5cc8ff',.5+.3*Math.sin(amb.t*30));
  const buraco=pj.est==='cova'&&pj.z<0;if(buraco){g.save();g.beginPath();g.rect(x-40,-TOPO,80,chao(pj.x)+TOPO-1);g.clip();}       // ainda dentro da terra
  const ang=esp===null?0:pj.f>0?esp:Math.PI-esp,frente=esp!==null&&(!!ia||corpoNovo()||(pj.t>=(pj.golpe?.prep||0)&&pj.est==='golpe'));
  const mao=ia?ia.m:frente?maoDe(esp):m,LE=ia?ia.L:cl?cl.L:LAMINA;
  const pf=y+2-mao[1],LL=esp===null?0:ia&&(LE<LAMINA||ia.livre)?LE:Math.sin(ang)>0?Math.min(LE,Math.max(16,pf/Math.sin(ang))):LE;      // a ponta para no chão
  if(esp!==null&&!frente)lamina(mao[0]-cx,mao[1],ang,LL);
  const solto=(corpoNovo()?esp!==null:pj.anim.startsWith('Attack')&&pj.q>=4),alto=solto&&esp!==null&&Math.sin(esp)<-.25&&!(ia&&LE<LAMINA);      // braço erguido passa por trás da cabeça, para não tapar o rosto
  const braco=()=>{const o=ancora('o'),h=desenhaBraco(o[0]-cx,o[1],mao[0]-cx,mao[1]);if(frente)lamina(h[0],h[1],ang,LL);};
  if(alto)braco();
  if(temPano())desenhaPanos(cx,'dela');
  desenhaQuadro('pajau',pj.anim,pj.q,x,y,pj.f,g,corpoBranco()?'#ffffff':pj.brota>.1?'#dfe8ff':null);if(pj.lama>0)enlameado(pj.anim,pj.q,x,y,pj.f);if(pj.brota>0)luz(x,y-28,34,'#6f8fff',pj.brota*4);if(pj.est!=='morto'&&!(pj.lama>.7&&pj.est==='cova'))desenhaCabelo(cx);if(temPano())desenhaNo(cx);
  if(solto){if(!alto)braco();}
  else if(frente)lamina(mao[0]-cx,mao[1],ang,LL);
  if(iai.brilho>0&&!ultAtiva()){const[bx,by]=bocaBainha();luz(bx-cx,by,15,'#b48aff',iai.brilho*6);riscoFino(bx-cx,by,.3*pj.f,3+iai.brilho*60,1.5,'#ffffff','#c9b4ff');}
  g.globalAlpha=1;if(buraco)g.restore();}
function desenhaLaminas(cx){for(const l of laminas){l.r.forEach(([x,y],i)=>{const k=(i+1)/l.r.length;if(i%2===0)desenhaOnda(l,cx,x,y,k*.22,.6+k*.3);});desenhaOnda(l,cx);luz(l.x-cx,l.y,30,'#8a2aff',.6);}}
