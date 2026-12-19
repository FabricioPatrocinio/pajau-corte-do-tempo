// Abertura (cena do usuário): pôr do sol, cemitério. Pajau sai da cova a puxões, se arrasta, vê a espada, e o pano cai sobre ela
// enquanto ele pensa. Ele levanta, pega a espada e só então se lava na poça: a cor da roupa volta. Lenta de propósito.
'use strict';
// segundos de cada parte; "rasteja" não tem fim, depende do jogador
const ABRE={preto:7,sol:7.5,mao:4.6,sai:0,cai:3.2,aroma:8.4,levanta:5.2,lava:13.6},ORDEM=['preto','sol','mao','sai','cai','rasteja','aroma','levanta'],PUXOES=5;
const ab={fase:'preto',t:0,puxa:0,fim:0,espera:0,pular:0,voo:0,visto:new Set(),bolhas:[],corvos:0,gemido:0,puxao:0,forca:0,aperto:false,lavou:true};
const POCA_ABRE=330,PARA_EM=188,SAI_EM=TUMULO+30,CABO_NO_CHAO=()=>[ESPADA,chao(ESPADA)-60];
function comecaAbertura(){Object.assign(ab,{fase:'preto',t:0,puxa:0,fim:TUMULO,espera:0,pular:0,voo:0,corvos:0,gemido:0,puxao:0,forca:0,aperto:false,lavou:false});ab.visto.clear();ab.bolhas.length=0;pj.lama=1;poente.k=1;poente.desce=0;clima.chuva=0;}
const manco=()=>hist.cap===1&&!hist.espada&&jogo.comecou&&hist.cena==='livre';
function segueAbertura(){ab.fase=ORDEM[ORDEM.indexOf(ab.fase)+1];ab.t=0;}
function fechaAbertura(){Object.assign(hist,{cena:'livre',trava:false,preto:0,t:0});pj.est='livre';pj.z=0;pj.f=1;ab.voo=1;limpaFila();if(hist.espada){ab.lavou=true;pj.lama=0;}else{pj.x=Math.max(pj.x,PARA_EM);ab.fim=PARA_EM;}}
// depois de pegar a espada, a primeira água que ele encontra: ajoelha e se lava
function comecaLavar(){Object.assign(hist,{cena:'cova',trava:true,t:0});Object.assign(ab,{fase:'lava',t:0,pular:0});ab.visto.clear();pj.est='cova';pj.vx=0;pj.f=1;pj.x=POCA_ABRE-22;limpaFila();}
// pular pede dois toques, para ninguém perder a cena sem querer
aoApertar.push(c=>{if(hist.cena!=='cova'||['KeyF','KeyM','KeyH','KeyA','KeyD','ArrowLeft','ArrowRight','KeyS','KeyW','ArrowUp','ArrowDown'].includes(c))return;if(ab.pular>0)fechaAbertura();else if(hist.t>.5)ab.pular=2.6;});
// notas soltas, com cello por baixo: o tema dela quase inteiro, mas sem terminar
function canta(de,ate,tempo=1.15,vol=.15){if(!mus.bus||!som.musicaOn)return;let p=som.ctx.currentTime+.15;TEMA.slice(de,ate).forEach(([m,d],i)=>{piano(m,p,vol);if(i%3===0){const a=ACORDES[((de+i)/4|0)%4];cello(a[0],p,tempo*3.2,.05);coro(a[2],p,tempo*3,.018);}p+=d*tempo;});mus.ate=p;}
const som2={lama:(f=1)=>{chiado(.34,.3*f,'lowpass',700,120);chiado(.12,.16*f,'bandpass',420,900,.1);tom('sine',120,48,.2,.2*f);},folego:(f=1)=>{chiado(.8,.2*f,'bandpass',500,1500);chiado(1.1,.15*f,'bandpass',1100,380,.9);},gota:()=>{tom('sine',900,1900,.07,.1);tom('sine',1500,700,.16,.05,.05);},corvo:()=>{for(const a of[0,.34,.7])chiado(.2,.16,'bandpass',1500,850,a);}};
const barro=['#8a6248','#5c3d33','#2b1a1c'];
function passoAbertura(dt){const t=ab.t+=dt,A=ABRE,x=TUMULO,y=chao(x),F=ab.fase,uma=(id,q,f)=>{if(t>=q&&!ab.visto.has(id)){ab.visto.add(id);f();}},jorra=(n,f=1)=>{for(let i=0;i<n;i++)solta(x+rand(-15,15),y-rand(5),rand(-60,60)*f,rand(-190,-40)*f,rand(.4,.9),barro,{g:460,s:Math.random()<.5?3:2});};
  ab.pular=Math.max(0,ab.pular-dt);for(let i=ab.bolhas.length-1;i>=0;i--)if((ab.bolhas[i].t+=dt)>.7)ab.bolhas.splice(i,1);hist.preto=F==='preto'?1:F==='sol'?1-smooth((t-.2)/3.4):0;pj.vx=0;pj.f=1;pj.z=F==='preto'||F==='sol'||F==='mao'&&t<1.2?-60:0;
  if(Math.random()<dt*9)solta(cam.x+rand(W),cam.y+rand(H*.25,H*.8),rand(4,14),rand(-9,3),rand(2,4.5),['#ffe6a8','#ffb45e','#a8582e'],{onda:14,a:1});                              // pó dourado no ar
  if(F==='preto'){uma('p1',.9,()=>sfx.pulso());uma('p2',3,()=>sfx.pulso());uma('p3',5.1,()=>{sfx.pulso();sfx.vento();});if(t>A.preto)segueAbertura();}
  else if(F==='sol'){uma('s1',.1,()=>canta(0,7));uma('s2',5,()=>sfx.vento());if(t>A.sol)segueAbertura();}
  else if(F==='mao'){if(Math.random()<dt*10)ab.bolhas.push({x:rand(-17,17),r:rand(1,3.4),t:0});uma('m0',.2,()=>som2.lama(.6));
    uma('m1',1.2,()=>{som2.lama(1.3);sfx.pulso();jorra(26);fx.treme=4;vibra([0,.7,.5,.2]);});uma('m2',1.5,()=>{ab.corvos=.01;som2.corvo();});uma('m3',2.9,()=>{som2.lama(1.2);jorra(20);fx.treme=3;vibra([0,.5,.4,.16]);});if(t>A.mao)segueAbertura();}
  else if(F==='sai'){const quer=!!(teclas.KeyD||teclas.ArrowRight),novoAperto=quer&&!ab.aperto;ab.aperto=quer;ab.espera=quer?0:ab.espera+dt;ab.forca=Math.max(0,ab.forca-dt);      // cada toque para a direita é um puxão
    if(!ab.forca&&t>.5&&(novoAperto||quer&&ab.puxa>.9||ab.espera>6)){ab.puxao++;ab.forca=.75;ab.puxa=0;if(ab.espera>6)ab.espera=4.4;som2.lama(1.1);jorra(16,.8);fx.treme=2.5+ab.puxao*.5;vibra([0,.4+ab.puxao*.1,.5,.24]);if(ab.puxao%2===0)som2.folego(1.3);}ab.puxa+=dt;
    if(Math.random()<dt*(6+ab.puxao*3))solta(pj.x+rand(-10,14),y-rand(8,12+ab.puxao*5),rand(-8,8),rand(-6,10),rand(.5,.9),barro,{g:360,s:2});if(ab.puxao>=PUXOES&&ab.forca<=.1)segueAbertura();}
  else if(F==='cai'){pj.x=lerp(x,SAI_EM,queda(t));ab.fim=pj.x;ab.espera=0;uma('c1',.98,()=>{som2.lama(1.4);poeira(x+30,y,6);jorra(12,.6);fx.treme=4;vibra([0,.8,.5,.16]);});uma('c2',1.5,()=>som2.folego(1.3));uma('c3',1.9,()=>fala('...AR.'));uma('c4',2.5,()=>som2.folego());if(t>A.cai){ab.puxa=0;segueAbertura();hist.trava=true;}}
  else if(F==='rasteja'){const quer=!!(teclas.KeyD||teclas.ArrowRight);if(quer)ab.espera=0;else ab.espera+=dt;const anda1=quer||ab.espera>14;               // sem ninguém no controle, ele vai sozinho
    if(anda1||ab.puxa%1>.06){const a=ab.puxa;ab.puxa+=dt*.7;const k=ab.puxa%1;pj.x=Math.min(PARA_EM,pj.x+Math.max(0,puxada(ab.puxa)-puxada(a)));if(a%1<CRAVA&&k>=CRAVA){som2.lama(.55);vibra([0,.22,.3,.1]);for(let i=0;i<5;i++)solta(pj.x+34,y-1,rand(-22,14),rand(-46,-10),.45,barro,{g:300,s:i%2+1});if(((ab.gemido+=1)%4)===0)som2.folego(.8);}}
    uma('r1',4,()=>canta(7,11,1.3,.12));ab.fim=Math.max(ab.fim,pj.x);if(pj.x>=PARA_EM-.5)segueAbertura();}
  else if(F==='lava'){const molha=(id,q)=>uma(id,q,()=>{som2.gota();chiado(.5,.2,'bandpass',900,2600);ondaNaPoca(POCA_ABRE-6,1.3);vibra([0,.2,.4,.12]);for(let i=0;i<24;i++)solta(pj.x+rand(-4,18),peY()-rand(4,40),rand(-46,50),rand(-90,10),rand(.3,.8),i%3?['#fff0d8','#9fb4e0','#5f6fa8']:barro,{g:420,s:i%4?1:2});});     // a lama sai com a água
    uma('a1',.9,()=>{som2.gota();ondaNaPoca(POCA_ABRE-8,1);});uma('a2',1.7,()=>{som2.gota();ondaNaPoca(POCA_ABRE-4,.8);});uma('a3',2.3,()=>fala('ESSE ROSTO...'));uma('a4',3.4,()=>{sfx.pulso();hist.pontada=1.2;canta(7,11,1.2,.13);});
    molha('b1',4.2);molha('b2',5.4);molha('b3',6.6);molha('b4',7.8);pj.lama=1-[4.2,5.4,6.6,7.8].reduce((s,q)=>s+smooth((t-q)/.8),0)/4;if(t>A.lava){ab.lavou=true;pj.lama=0;fechaAbertura();}}
  else if(F==='aroma'){uma('o1',.2,()=>{sfx.vento();sopraCapim(x,200,5);});uma('o2',1.6,()=>{som2.folego(.7);fala('ESSE CHEIRO...');});uma('o3',3,()=>{canta(0,11,1,.16);sfx.vento();sopraCapim(x,240,7);});ab.voo=smooth((t-3)/3.2);uma('o4',6.2,()=>{aco(660,.03,2.6);vibra([0,.15,.5,.3]);const[a,b]=CABO_NO_CHAO();fx.ondas.push({x:a,y:b,r:54,l:.9,L:.9,c:'#ffe0a0',ach:1});for(let i=0;i<18;i++){const q=rand(TAU);solta(a,b,Math.cos(q)*rand(20,90),Math.sin(q)*rand(20,90),rand(.5,1.2),['#ffffff','#ffd27a','#a85a2a'],{a:.95});}});if(t>A.aroma)segueAbertura();}
  else if(F==='levanta'){uma('l1',.1,()=>som2.folego(.9));uma('l2',1.75,()=>{som2.lama(.9);vibra([0,.4,.4,.14]);poeira(pj.x+20,peY(),4);});uma('l3',2.5,()=>som2.folego(.6));if(t>A.levanta)fechaAbertura();}}
// quanto o corpo já andou: só depois de cravar, e exatamente o que a mão cravada fica para trás em cada quadro
const CRAVA=.42;                                            // o mesmo valor de gerar_pajau3.py
function puxada(p){const Q=PJ2.a.Rasteja.q,n=Q.length,c=Math.ceil(CRAVA*n),m=i=>Q[i].m[0],u=clamp(p%1*n,c,n-1),i=Math.min(n-2,u|0),total=m(c)-m(n-1);return(p|0)*total+m(c)-lerp(m(i),m(i+1),u-i);}
// o tombo: começa devagar, como quem escorrega, e acelera até bater no chão
const TOMBO=1.05,queda=t=>clamp(t/TOMBO,0,1)**1.7;
// qual pose em cada parte; o segundo número é o andamento, de 0 a 1 (ou voltas, nos ciclos)
function quadroAbertura(){const F=ab.fase,t=ab.t;if(F==='mao')return t<2.2?['Mao',(t-1.15)/.9]:['Agarra',(t-2.2)/2.4];
  if(F==='sai'){const n=PUXOES,k=ab.puxao?outCubic(clamp(ab.puxa/.7,0,1)):0;return['Sai',clamp((Math.max(0,ab.puxao-1)+k)/n-(ab.puxa>.7&&ab.puxao<n?.018*smooth((ab.puxa-.7)/.4):0),0,1)];}
  if(F==='cai')return t<TOMBO?['Tomba',queda(t)]:['Rasteja',0];if(F==='rasteja')return['Rasteja',ab.puxa%1];
  if(F==='aroma')return t<.35?['Rasteja',ab.puxa%1]:t<2.1?['Sobe',(t-.35)/1.75]:['Escora',(t-2.1)/2.6];if(F==='levanta')return['Ergue',t/(ABRE.levanta-.3)];
  if(F==='lava')return t<1.3?['Ergue',1-.66*smooth(t/1.3)]:t<3.5?['Lava',.03*Math.sin(t*1.6)+.03]:t<8.3?['Lava',(t-3.5)/1.2]:['Ergue',.3+.7*(t-8.3)/4.6];return['Emerge',0];}
// câmera da cena: devolve [x do foco, largura da vista]
function cameraAbertura(){if(hist.cena==='pega')return[ESPADA-6,LB];if(hist.cena!=='cova')return null;const F=ab.fase,t=ab.t;if(F==='preto'||F==='sol')return[TUMULO+lerp(130,24,smooth((t-2)/5.4)*(F==='sol'?1:0)),LB];
  if(F==='aroma')return[lerp(pj.x+20,ESPADA-22,smooth((t-3.4)/2.8)),LB];if(F==='lava'&&t>8)return[pj.x+46,LB];if(F==='levanta')return[lerp(ESPADA-22,pj.x+30,smooth(t/2)),LB];return[pj.x+(F==='lava'?20:F==='aroma'?20:F==='mao'||F==='sai'?26:14),LB];}
// ---------- desenho ----------
// a luz da tarde abre um claro atrás dele: a silhueta precisa ler sempre
function desenhaHaloDoNascido(cx){if(poente.k<=0||pj.z<-50)return;luz(pj.x-cx+4,chao(pj.x)-Math.max(0,pj.z)-18,46,'#ffb45e',.6*poente.k);}
function passoLama(dt){if(ab.corvos)ab.corvos+=dt;if(pj.lama>0&&ab.lavou)pj.lama=Math.max(0,pj.lama-dt*(.012+clima.chuva*.04));}
// a cova: a boca fica atrás do corpo, o monte de terra na frente (peças de gerar_cenario1.py); e o rastro que ele deixa
const bordaLama=Array.from({length:60},(_,i)=>acaso(i*3.1));
const covaAberta=()=>hist.cena!=='cova'||!['preto','sol'].includes(ab.fase)&&(ab.fase!=='mao'||ab.t>1.15);
function pecaDaCova(n,cx,dy){const[a,b,w,h]=CN1.p[n],x=TUMULO-cx-w/4,y=Math.round(chao(TUMULO))+dy,q=imgCN1,k=1-poente.k;g.drawImage(q,a,b,w,h,x,y,w/2,h/2);if(k>.01){g.globalAlpha=k;g.drawImage(noite1(),a,b,w,h,x,y,w/2,h/2);g.globalAlpha=1;}}
function desenhaLamacal(cx){if(hist.cap!==1||TUMULO-cx<-90||TUMULO-cx>W+90)return;if(covaAberta())pecaDaCova('covat',cx,-9);
  g.fillStyle='#24130f';for(let x=TUMULO+34;x<ab.fim+6;x+=.5){const m=Math.sin(x*.21)*.5+Math.sin(x*.083+1)*.5,e=Math.min(1,(x-TUMULO-34)/14,(ab.fim+6-x)/10);g.globalAlpha=.42*e;g.fillRect(x-cx,chao(x)+2.2+m*.6,.5,(1.6+m*.7)*e);g.globalAlpha=.26*e;g.fillRect(x-cx,chao(x)+5+m*.8,.5,.75*e);}g.globalAlpha=1;
  const p=TUMULO-cx-66,q=Math.round(chao(TUMULO-60))+1;linha(g,p,q,p+9,q-31,'#3a2430',2);linha(g,p+1,q,p+10,q-31,'#9a6a4c');R(g,p+6,q-33,8,2,'#5c3d33');R(g,p-3,q-5,7,6,'#4a4458');R(g,p-3,q-5,7,1,'#a39ab8');}              // a pá de quem o enterrou
function desenhaMaos(cx){if(hist.cap!==1||TUMULO-cx<-90||TUMULO-cx>W+90)return;const t=amb.t;
  if(covaAberta())pecaDaCova('covaf',cx,-17);else{const b=Math.round(chao(TUMULO))+1;for(let i=-30;i<=30;i++){const h=Math.sqrt(1-(i/31)**2)*9+bordaLama[i+30]*2,u=i/30;for(let j=0;j<h;j++)R(g,TUMULO-cx+i,b-j+2,1,1,j>h-2?'#a06a4a':bordaLama[(i*7+j*13+400)%60]>.6?'#6a4232':'#4a2c24');}}      // antes: só o monte de terra fofa
  for(const q of ab.bolhas){const h=q.r*Math.sin(q.t/.7*Math.PI);R(g,TUMULO-cx+q.x-q.r,chao(TUMULO)-5-h,q.r*2,h+1,'#7a4c38');}}
// corvos na lápide e na cruz: voam quando a mão sai
function desenhaCorvos(cx){if(hist.cap!==1||hist.espada||(hist.cena!=='cova'&&!ab.corvos)||ab.corvos>6)return;const v=ab.corvos,t=amb.t;[[TUMULO-25,30,1],[58,29,-1],[TUMULO+58,2,-1]].forEach(([x,h,f],i)=>{const k=Math.max(0,v-i*.12),X=x-cx+(k?k*k*9*(i===1?-1:1)+k*34*(i===1?-1:1):0),Y=chao(x)-h-k*46-Math.sin(k*2)*5;const c='#0c0912',d=k?(i===1?-1:1):f;R(g,X-3,Y,6,3,c);R(g,X+d*3-(d<0?1:0),Y-2,2,3,c);R(g,X+d*5-(d<0?1:0),Y-1,2,1,'#5c4a30');R(g,X-d*5,Y+1,3,1,c);
    if(k){const a=Math.sin(t*22+i)*7;linha(g,X,Y,X-5,Y-a,c,2);linha(g,X,Y,X+5,Y-a,c,2);}else{R(g,X-1,Y+3,1,2,c);if(Math.sin(t*1.3+i*2)>.9)R(g,X+d*3,Y+1,2,1,c);}});}
// o cheiro: fios que passam por ele e seguem até a espada
function desenhaAroma(cx){if(hist.cena!=='cova'||ab.fase!=='aroma')return;const t=ab.t,k=smooth(t/1.2)*(1-smooth((t-6.6)/1.4));for(let f=0;f<4;f++)for(let i=0;i<46;i++){const u=i/46,p=t*.34-u*.42-f*.05;if(p<0||p>1)continue;const x=lerp(TUMULO-30,ESPADA,p),y=chao(x)-30-Math.sin(p*Math.PI)*(20+f*5)+Math.sin(p*16+f*1.9+t*1.4)*5;g.globalAlpha=k*(1-u)*.75;R(g,x-cx,y,u<.3?2:1,1,f%2?'#ff9d8a':'#ffd9a8');}g.globalAlpha=1;}
function desenhaTextoAbertura(){if(hist.cena!=='cova')return;const t=ab.t,F=ab.fase;if(F==='preto')[['A FUMAÇA ABRIU. DEU PRA VER O SOL.',1.1,'#f0b489'],['NINGUÉM FICOU PARA VER.',3.5,'#9a6f72']].forEach(([s,q,c],i)=>{g.globalAlpha=clamp(Math.min((t-q)*1.1,(ABRE.preto-.1-t)*1.6),0,1);textoS(g,s,W/2,116+i*22,c,2,.5);});
  if((F==='rasteja'||F==='sai')&&ab.espera>1.2){g.globalAlpha=Math.min(1,ab.espera-1.2)*(.7+.3*Math.sin(amb.t*4));textoS(g,F==='sai'?(pad.ativo?'TOQUE PARA A DIREITA   PUXAR':'TOQUE  D   PUXAR'):pad.ativo?'SEGURE PARA A DIREITA':'SEGURE  D',W/2,H-30,'#ffe6c8',1,.5);}
  if(ab.pular>0){g.globalAlpha=Math.min(1,ab.pular);textoS(g,(pad.ativo?botao(0):'ESPAÇO')+' DE NOVO PULA A CENA',W-12,H-14,'#b79a94',1,1);}g.globalAlpha=1;}
