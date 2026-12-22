// Abertura (cena do usuário): pôr do sol, cemitério. Pajau nasce da lama, se arrasta, se vê na água, sente um cheiro
// e o pano o leva até a espada. O jogador já segura a direção: é ele quem arrasta. Lenta de propósito.
'use strict';
// segundos de cada parte; "rasteja" não tem fim, depende do jogador
const ABRE={preto:7,sol:7.5,mao:4.4,sai:5.2,cai:3.6,agua:7.2,aroma:8.4,levanta:3.4},ORDEM=['preto','sol','mao','sai','cai','rasteja','agua','aroma','levanta'];
const ab={fase:'preto',t:0,puxa:0,fim:0,espera:0,pular:0,voo:0,visto:new Set(),bolhas:[],corvos:0,gemido:0};
const POCA_ABRE=188,PARA_EM=POCA_ABRE-27,CABO_NO_CHAO=()=>[ESPADA,chao(ESPADA)-50];
function comecaAbertura(){Object.assign(ab,{fase:'preto',t:0,puxa:0,fim:TUMULO,espera:0,pular:0,voo:0,corvos:0,gemido:0});ab.visto.clear();ab.bolhas.length=0;pj.lama=1;poente.k=1;poente.desce=0;clima.chuva=0;}
const manco=()=>hist.cap===1&&!hist.espada&&jogo.comecou&&hist.cena==='livre';
function segueAbertura(){ab.fase=ORDEM[ORDEM.indexOf(ab.fase)+1];ab.t=0;}
function fechaAbertura(){Object.assign(hist,{cena:'livre',trava:false,preto:0,t:0});pj.est='livre';pj.z=0;pj.f=1;pj.x=Math.max(pj.x,PARA_EM);ab.voo=1;ab.fim=PARA_EM;limpaFila();}
// pular pede dois toques, para ninguém perder a cena sem querer
aoApertar.push(c=>{if(hist.cena!=='cova'||['KeyF','KeyM','KeyH','KeyA','KeyD','ArrowLeft','ArrowRight','KeyS','KeyW','ArrowUp','ArrowDown'].includes(c))return;if(ab.pular>0)fechaAbertura();else if(hist.t>.5)ab.pular=2.6;});
// notas soltas, com cello por baixo: o tema dela quase inteiro, mas sem terminar
function canta(de,ate,tempo=1.15,vol=.15){if(!mus.bus||!som.musicaOn)return;let p=som.ctx.currentTime+.15;TEMA.slice(de,ate).forEach(([m,d],i)=>{piano(m,p,vol);if(i%3===0){const a=ACORDES[((de+i)/4|0)%4];cello(a[0],p,tempo*3.2,.05);coro(a[2],p,tempo*3,.018);}p+=d*tempo;});mus.ate=p;}
const som2={lama:(f=1)=>{chiado(.34,.3*f,'lowpass',700,120);chiado(.12,.16*f,'bandpass',420,900,.1);tom('sine',120,48,.2,.2*f);},folego:(f=1)=>{chiado(.8,.2*f,'bandpass',500,1500);chiado(1.1,.15*f,'bandpass',1100,380,.9);},gota:()=>{tom('sine',900,1900,.07,.1);tom('sine',1500,700,.16,.05,.05);},corvo:()=>{for(const a of[0,.34,.7])chiado(.2,.16,'bandpass',1500,850,a);}};
const barro=['#8a6248','#5c3d33','#2b1a1c'];
function passoAbertura(dt){const t=ab.t+=dt,A=ABRE,x=TUMULO,y=chao(x),F=ab.fase,uma=(id,q,f)=>{if(t>=q&&!ab.visto.has(id)){ab.visto.add(id);f();}},jorra=(n,f=1)=>{for(let i=0;i<n;i++)solta(x+rand(-15,15),y-rand(5),rand(-60,60)*f,rand(-190,-40)*f,rand(.4,.9),barro,{g:460,s:Math.random()<.5?3:2});};
  ab.pular=Math.max(0,ab.pular-dt);for(let i=ab.bolhas.length-1;i>=0;i--)if((ab.bolhas[i].t+=dt)>.7)ab.bolhas.splice(i,1);hist.preto=F==='preto'?1:F==='sol'?1-smooth((t-.2)/3.4):0;pj.vx=0;pj.f=1;pj.z=F==='preto'||F==='sol'||F==='mao'?-60:F==='sai'?lerp(-54,0,smooth((t-.3)/(A.sai-1))):0;
  if(Math.random()<dt*9)solta(cam.x+rand(W),cam.y+rand(H*.25,H*.8),rand(4,14),rand(-9,3),rand(2,4.5),['#ffe6a8','#ffb45e','#a8582e'],{onda:14,a:1});                              // pó dourado no ar
  if(F==='preto'){uma('p1',.9,()=>sfx.pulso());uma('p2',3,()=>sfx.pulso());uma('p3',5.1,()=>{sfx.pulso();sfx.vento();});if(t>A.preto)segueAbertura();}
  else if(F==='sol'){uma('s1',.1,()=>canta(0,7));uma('s2',5,()=>sfx.vento());if(t>A.sol)segueAbertura();}
  else if(F==='mao'){if(Math.random()<dt*10)ab.bolhas.push({x:rand(-17,17),r:rand(1,3.4),t:0});uma('m0',.2,()=>som2.lama(.6));
    uma('m1',1.2,()=>{som2.lama(1.3);sfx.pulso();jorra(26);fx.treme=4;vibra([0,.7,.5,.2]);});uma('m2',1.5,()=>{ab.corvos=.01;som2.corvo();});uma('m3',2.9,()=>{som2.lama(1.2);jorra(20);fx.treme=3;vibra([0,.5,.4,.16]);});if(t>A.mao)segueAbertura();}
  else if(F==='sai'){if(Math.random()<dt*26)jorra(1);for(const[i,q]of[.4,1.5,2.7,3.7].entries())uma('e'+i,q,()=>{som2.lama(1.1);jorra(14,.8);fx.treme=2.5;vibra([0,.45,.5,.22]);});uma('e9',1.9,()=>som2.folego(1.6));if(t>A.sai)segueAbertura();}
  else if(F==='cai'){uma('c1',.05,()=>{som2.lama(1.4);poeira(x+8,y,6);jorra(12,.6);fx.treme=4;vibra([0,.8,.5,.16]);});uma('c2',.9,()=>som2.folego(1.3));uma('c3',1.4,()=>fala('...AR.'));uma('c4',2.7,()=>som2.folego());if(t>A.cai){segueAbertura();hist.trava=true;}}
  else if(F==='rasteja'){const quer=!!(teclas.KeyD||teclas.ArrowRight);if(quer)ab.espera=0;else ab.espera+=dt;const anda1=quer||ab.espera>14;               // sem ninguém no controle, ele vai sozinho
    if(anda1||ab.puxa%1>.06){const a=ab.puxa;ab.puxa+=dt*.78;const k=ab.puxa%1;pj.x=Math.min(PARA_EM,pj.x+Math.max(0,Math.sin(k*Math.PI*2))*21*dt);if((a|0)!==(ab.puxa|0)||(a%1<.5&&k>=.5)){som2.lama(.55);vibra([0,.22,.3,.1]);solta(pj.x+22,y-1,rand(-20,20),rand(-40,-10),.4,barro,{g:300,s:2});if(((ab.gemido+=1)%4)===0)som2.folego(.8);}}
    uma('r1',4,()=>canta(7,11,1.3,.12));ab.fim=Math.max(ab.fim,pj.x);if(pj.x>=PARA_EM-.5)segueAbertura();}
  else if(F==='agua'){uma('a1',.9,()=>{som2.gota();ondaNaPoca(POCA_ABRE-14,1);});uma('a2',1.7,()=>{som2.gota();ondaNaPoca(POCA_ABRE-8,.8);});uma('a3',2.6,()=>fala('ESSE ROSTO...'));uma('a4',4.1,()=>{som2.gota();ondaNaPoca(POCA_ABRE-11,1.2);sfx.pulso();hist.pontada=1.2;});uma('a5',4.9,()=>fala('DE QUEM É?'));if(t>A.agua)segueAbertura();}
  else if(F==='aroma'){uma('o1',.2,()=>{sfx.vento();sopraCapim(x,200,5);});uma('o2',1.6,()=>{som2.folego(.7);fala('ESSE CHEIRO...');});uma('o3',3,()=>{canta(0,11,1,.16);sfx.vento();sopraCapim(x,240,7);});ab.voo=smooth((t-3)/3.2);uma('o4',6.2,()=>{aco(660,.03,2.6);vibra([0,.15,.5,.3]);const[a,b]=CABO_NO_CHAO();fx.ondas.push({x:a,y:b,r:54,l:.9,L:.9,c:'#ffe0a0',ach:1});for(let i=0;i<18;i++){const q=rand(TAU);solta(a,b,Math.cos(q)*rand(20,90),Math.sin(q)*rand(20,90),rand(.5,1.2),['#ffffff','#ffd27a','#a85a2a'],{a:.95});}});uma('o5',6.9,()=>fala('VOCÊ.'));if(t>A.aroma)segueAbertura();}
  else if(F==='levanta'){uma('l1',.1,()=>som2.folego(.9));uma('l2',1.5,()=>som2.lama(.5));if(t>A.levanta)fechaAbertura();}}
// qual quadro do corpo em cada parte
function quadroAbertura(){const F=ab.fase,t=ab.t;if(F==='sai')return['Emerge',Math.min(11,t/ABRE.sai*13|0)];if(F==='cai')return['Rasteja',6];if(F==='rasteja')return['Rasteja',(ab.puxa%1)*12|0];if(F==='agua')return['Olha',t*3.2%8|0];
  if(F==='aroma')return['Cheira',Math.min(7,Math.max(0,(t-.8)*4.4)|0)];if(F==='levanta')return['Levanta',Math.min(9,t/ABRE.levanta*10.5|0)];return['Emerge',0];}
// câmera da cena: devolve [x do foco, largura da vista]
function cameraAbertura(){if(hist.cena==='pega')return[ESPADA-6,hist.t<.2?320:LB];if(hist.cena!=='cova')return null;const F=ab.fase,t=ab.t;if(F==='preto'||F==='sol')return[TUMULO+lerp(130,24,smooth((t-2)/5.4)*(F==='sol'?1:0)),LB];
  if(F==='aroma')return[lerp(pj.x+20,ESPADA-22,smooth((t-3.4)/2.8)),320];if(F==='levanta')return[lerp(ESPADA-22,pj.x+30,smooth(t/2)),t>1.6?LB:320];return[pj.x+(F==='agua'?26:14),320];}
// ---------- desenho ----------
// lama sobre o corpo: mesma silhueta, manchas que encolhem quando a chuva lava
const[cvB,qB]=novo(100,72),[cvM,qM]=novo(100,72*16);
{const n=ruido(977),m=ruido(978);for(let y=0;y<72*16;y++)for(let x=0;x<100;x++){const v=n(x/7,y/6)*.6+m(x/2.6,y/2.3)*.4;qM.globalAlpha=1;R(qM,x,y,1,1,v>.72?'#8a5a38':v>.6?'#4a2d22':v>.42?'#2c1a18':'#190e12');}}
const mapaLama=(()=>{const n=ruido(555);return Array.from({length:8},(_,k)=>{const[c,q]=novo(100,72);for(let y=0;y<72;y++)for(let x=0;x<100;x++)if(n(x/5,y/5)*.75+dither(x,y)*.25<(k+1)/8*.64)R(q,x,y,1,1,'#000');return c;});})();
function enlameado(anim,q,x,y,f){const k=clamp(pj.lama,0,1);if(k<.08)return;qB.globalCompositeOperation='source-over';qB.clearRect(0,0,100,72);qB.drawImage(imgs[hist.espada?'pajau':'pajau-sem'],q*100,LINHAS[anim]*72,100,72,0,0,100,72);qB.globalCompositeOperation='source-in';qB.drawImage(cvM,0,(LINHAS[anim]*7+q*0)%200*-1);qB.globalCompositeOperation='destination-in';qB.drawImage(mapaLama[Math.min(7,k*8|0)],0,0);
  g.save();g.translate(Math.round(x),Math.round(y));if(f<0)g.scale(-1,1);g.globalAlpha=.86;g.drawImage(cvB,-50,-70);g.restore();g.globalAlpha=1;if(k>.4&&Math.random()<.12)solta(pj.x+rand(-12,12),y-rand(8,26),0,10,rand(.3,.6),barro,{g:380});}
// a luz da tarde abre um claro atrás dele: a silhueta precisa ler sempre
function desenhaHaloDoNascido(cx){if(poente.k<=0||pj.z<-50)return;luz(pj.x-cx+4,chao(pj.x)-Math.max(0,pj.z)-18,46,'#ffb45e',.6*poente.k);}
function passoLama(dt){if(ab.corvos)ab.corvos+=dt;if(pj.lama>0&&hist.espada&&hist.cena!=='pega')pj.lama=Math.max(0,pj.lama-dt*(.012+clima.chuva*.04));}
// cova de lama, rastro e bolhas
const bordaLama=Array.from({length:60},(_,i)=>acaso(i*3.1));
function desenhaLamacal(cx){if(hist.cap!==1||TUMULO-cx<-90||TUMULO-cx>W+90)return;const b=Math.round(chao(TUMULO))+1,x0=TUMULO-cx,aberto=hist.cena!=='cova'||!['preto','sol'].includes(ab.fase),t=amb.t;
  for(let i=-28;i<=28;i++){const e=1-(i/28)**2;if(e<=0)continue;const p=Math.sqrt(e)*9+bordaLama[i+28]*2.4,m=aberto?Math.sqrt(Math.max(0,1-(i/16)**2)):0;const topo=-Math.round(m?1+m*2:bordaLama[(i+40)%60]*2);for(let j=topo;j<p;j++){const c=(m>0&&j<m*6)?(j<topo+1?'#6b4630':'#120a0e'):j<topo+1?'#a0714e':dither(i+30,j)>.6?'#4e3129':'#38231f';R(g,x0+i,b+j,1,1,c);}
    if(Math.sin(i*1.7+t*.9)>.93)R(g,x0+i,b+Math.round(p*.55),3,1,poente.k>.1?'#ffc27a':'#8f86b8');}
  if(aberto)for(const[a,h]of[[-25,5],[-20,7],[20,6],[26,4]])for(let j=0;j<h;j++)R(g,x0+a-(h-j)/1.6,b-j,(h-j)*1.3+2,1,j>h-2?'#8a6248':'#4a2f2b');
  for(let i=ab.bolhas.length-1;i>=0;i--){const q=ab.bolhas[i];const r=q.r*Math.sin(q.t/.7*Math.PI);R(g,x0+q.x-r,b+1-r,r*2,r*1.4,'#5a3b30');R(g,x0+q.x-r*.4,b+1-r,1,1,'#ffd9a0');}
  for(let x=TUMULO+14;x<ab.fim+18;x++){const k=bordaLama[x%60],y=Math.round(chao(x))+1;R(g,x-cx,y+1+k*2,1,3+k*3,k>.6?'#4e3129':'#38231f');if(x%11===0)R(g,x-cx,y+3,2,1,poente.k>.1?'#e89a5a':'#6f6796');}
  const p=x0-58,q=b;linha(g,p,q,p+9,q-31,'#3a2430',2);linha(g,p+1,q,p+10,q-31,'#9a6a4c');R(g,p+6,q-33,8,2,'#5c3d33');R(g,p-3,q-5,7,6,'#4a4458');R(g,p-3,q-5,7,1,'#a39ab8');}                                          // a pá de quem o enterrou
function desenhaMaos(cx){if(hist.cena!=='cova'||ab.fase!=='mao')return;const b=chao(TUMULO)+1,t=ab.t;for(const[q,dx,s]of[[1.2,7,1],[2.9,-8,-1]]){const k=outCubic((t-q)/.5);if(k<=0)continue;const cai=smooth((t-q-.7)/.45),h=20*k*(1-cai*.55),x=TUMULO-cx+dx+s*cai*7,y=b-h,ab1=Math.sin(t*7+dx)*(1-cai);linha(g,TUMULO-cx+dx,b+1,x,y+3,'#14101a',4);linha(g,TUMULO-cx+dx+1,b+1,x+1,y+3,'#4a3028',2);R(g,x-2,y,5,4,'#6a4838');R(g,x-1,y,3,2,'#b09088');
    for(let i=0;i<4;i++){const a=-1.57+(i-1.5)*(.34+ab1*.14)+s*cai*1.35,l=5-Math.abs(i-1.5)*.6;linha(g,x-1+i,y,x-1+i+Math.cos(a)*l,y+Math.sin(a)*l+cai*2,i%2?'#a5867c':'#6a4838');}}}
// corvos na lápide e na cruz: voam quando a mão sai
function desenhaCorvos(cx){if(hist.cap!==1||hist.espada||(hist.cena!=='cova'&&!ab.corvos)||ab.corvos>6)return;const v=ab.corvos,t=amb.t;[[TUMULO-28,36,1],[TUMULO-21,36,-1],[TUMULO+66,2,-1]].forEach(([x,h,f],i)=>{const k=Math.max(0,v-i*.12),X=x-cx+(k?k*k*9*(i===1?-1:1)+k*34*(i===1?-1:1):0),Y=chao(x)-h-k*46-Math.sin(k*2)*5;const c='#0c0912',d=k?(i===1?-1:1):f;R(g,X-3,Y,6,3,c);R(g,X+d*3-(d<0?1:0),Y-2,2,3,c);R(g,X+d*5-(d<0?1:0),Y-1,2,1,'#5c4a30');R(g,X-d*5,Y+1,3,1,c);
    if(k){const a=Math.sin(t*22+i)*7;linha(g,X,Y,X-5,Y-a,c,2);linha(g,X,Y,X+5,Y-a,c,2);}else{R(g,X-1,Y+3,1,2,c);if(Math.sin(t*1.3+i*2)>.9)R(g,X+d*3,Y+1,2,1,c);}});}
// o cheiro: fios que passam por ele e seguem até a espada
function desenhaAroma(cx){if(hist.cena!=='cova'||ab.fase!=='aroma')return;const t=ab.t,k=smooth(t/1.2)*(1-smooth((t-6.6)/1.4));for(let f=0;f<4;f++)for(let i=0;i<46;i++){const u=i/46,p=t*.34-u*.42-f*.05;if(p<0||p>1)continue;const x=lerp(TUMULO-30,ESPADA,p),y=chao(x)-30-Math.sin(p*Math.PI)*(20+f*5)+Math.sin(p*16+f*1.9+t*1.4)*5;g.globalAlpha=k*(1-u)*.75;R(g,x-cx,y,u<.3?2:1,1,f%2?'#ff9d8a':'#ffd9a8');}g.globalAlpha=1;}
function desenhaTextoAbertura(){if(hist.cena!=='cova')return;const t=ab.t,F=ab.fase;if(F==='preto')[['A FUMAÇA ABRIU. DEU PRA VER O SOL.',1.1,'#f0b489'],['NINGUÉM FICOU PARA VER.',3.5,'#9a6f72']].forEach(([s,q,c],i)=>{g.globalAlpha=clamp(Math.min((t-q)*1.1,(ABRE.preto-.1-t)*1.6),0,1);textoS(g,s,W/2,116+i*22,c,2,.5);});
  if(F==='rasteja'&&ab.espera>1.2){g.globalAlpha=Math.min(1,ab.espera-1.2)*(.7+.3*Math.sin(amb.t*4));amplia(W/2,H-20);textoS(g,pad.ativo?'SEGURE PARA A DIREITA':comTeclas('SEGURE  D'),W/2,H-30,'#ffe6c8',1,.5);normal();}
  if(ab.pular>0){g.globalAlpha=Math.min(1,ab.pular);amplia(W-12,H-9);textoS(g,(pad.ativo?botao(0):comTeclas('ESPAÇO'))+' DE NOVO PULA A CENA',W-12,H-14,'#b79a94',1,1);normal();}g.globalAlpha=1;}
