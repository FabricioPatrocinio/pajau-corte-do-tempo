// Primeira máquina (capítulo 5, esboço aprovado em 2026-12-19): quatro patas, placas claras, sem rosto. Silenciosa.
// Corta numa linha reta tudo o que está na frente, gente ou besta. Pular a linha, defender na hora ou passar para trás dela.
// Passo próprio em PASSOS (inimigos.js), como a carpideira. frio = não solta sombra nem rastro de olho.
'use strict';
const MQ={linha:200,alt:24,vira:.5,caca:210,acorda:430},PLACA=['#1b2226','#56636a','#93a1a4','#cbd5d2','#f4faf5'],ACO=['#090b0e','#1a1f25','#363f47','#66717a','#a5b2b8'],FAISCA=['#ffffff','#9fe3ee','#a5b2b8','#363f47'];
TIPOS.maquina={hp:8,vel:56,perto:112,corpo:30,alt:27,aviso:.85,ativo:.16,rec:1.05,espera:[.5,1.1],frio:true,firme:true};
const presaDaMaquina=e=>{let m=null,d=MQ.caca;for(const o of inimigos){if(o===e||o.tipo==='boneco'||o.T.frio||o.T.chefe||!vivo(o))continue;const a=Math.abs(o.x-e.x);if(a<d){d=a;m=o;}}return m;};
function passoMaquina(e,dt){const T=e.T,d0=pj.x-e.x;if(e.est!=='livre'&&e.est!=='dor')e.anda=0;
  if(e.est==='livre'){const vê=Math.abs(d0)<330&&pj.hp>0&&!emConversa(),presa=Math.abs(d0)<MQ.acorda&&!emConversa()&&presaDaMaquina(e),alvo=presa&&(!vê||Math.abs(presa.x-e.x)<Math.abs(d0))?presa.x:vê?pj.x:e.x0,caca=presa||vê,dx=alvo-e.x,ad=Math.abs(dx);
    e.esp-=dt;if(ad>6){const f=dx<0?-1:1;if(f===e.f)e.vira=0;else if((e.vira=(e.vira||0)+dt)>MQ.vira){e.f=f;e.vira=0;}}
    const quer=caca?(ad>T.perto+20?e.f:ad<58?-e.f*.7:0):ad>12?Math.sign(dx)*.6:0;e.vx=lerp(e.vx,quer*T.vel,dt*5);e.anda=Math.abs(e.vx)>8?e.vx:0;
    if(caca&&e.esp<=0&&ad<MQ.linha-14&&dx*e.f>0&&e.z===0&&!inimigos.some(o=>o!==e&&vivo(o)&&['aviso','ataca'].includes(o.est))){e.est='aviso';e.t=0;sfx.zumbe();}}
  else if(e.est==='aviso'){e.vx*=Math.pow(.01,dt);if(e.t>=T.aviso){e.est='ataca';e.t=0;e.bateu=false;riscoDaMaquina(e);}}
  else if(e.est==='ataca'){e.vx=0;const fr=(pj.x-e.x)*e.f;if(!e.bateu&&fr>8&&fr<MQ.linha&&Math.abs(pj.z-e.z)<MQ.alt){const r=fereHeroi(e.f,e);if(!vivo(e))return;e.bateu=r;if(e.est!=='ataca')return;}if(e.t>=T.ativo){e.est='rec';e.t=0;}}
  else if(e.est==='rec'){e.vx*=Math.pow(.01,dt);if(e.t>=T.rec)solto(e);}
  else if(e.est==='dor'){e.vx*=Math.pow(.02,dt);if(e.t>=(e.tonto||.28)&&e.z===0){e.tonto=0;solto(e);}}
  if(e.z>0||e.vz>0){e.z+=e.vz*dt;e.vz-=900*dt;if(e.z<=0){e.z=0;e.vz=0;sfx.abalo(.2);poeira(e.x,chao(e.x),6);}}
  const ph=Math.floor((e.passo||0)/Math.PI);e.passo=(e.passo||0)+e.vx*e.f*dt*.09;if(e.anda&&ph!==Math.floor(e.passo/Math.PI)&&Math.abs(d0)<300)sfx.pataDeFerro();
  e.x=clamp(e.x+e.vx*dt,margem.a+30,margem.b-60);for(const o of inimigos)if(o!==e&&o.tipo==='maquina'&&vivo(o)&&Math.abs(o.x-e.x)<70)e.x+=(e.x<o.x?-1:1)*30*dt;}
// o corte: um instante, reto, sem barulho de trovão
function riscoDaMaquina(e){const y=chao(e.x)-e.z-20,x0=e.x+e.f*38,x1=e.x+e.f*MQ.linha;sfx.raioCurto();vibra([0,.3,.6,.1]);fx.treme=Math.max(fx.treme,2.5);riscos5.push({x0,x1,y,t:0});for(let i=0;i<22;i++)solta(lerp(x0,x1,rand()),y,rand(-20,20),rand(-40,40),rand(.1,.35),FAISCA,{risco:1});
  for(const o of inimigos)if(o!==e&&o.tipo!=='boneco'&&!o.T.frio&&!o.T.chefe&&vivo(o)&&(o.x-e.x)*e.f>0&&Math.abs(o.x-e.x)<MQ.linha&&o.z<30){fere(o,{dano:99,dir:e.f,ang:0,kb:0,forca:2,mudo:true,para:0});o.partido=true;o.ang=0;}}
const riscos5=[];                                                                       // cortes no ar, somem rápido
// ---------- corpo ----------
const CM={c:null,q:null,P:null};
function fazMaquina(){[CM.c,CM.q]=novo(130,100);const P=CM.P={},M=(q,a,c,w0,w1,C,b=0)=>membro(q,a,c,w0,w1,C,{r:.25,b});
  P.corpo=peca([-50,-78],[42,-40],8,q=>{M(q,[-24,-51],[30,-53],9,7.5,PLACA,1.4);for(let i=-22;i<30;i++){R(q,i,-44,1,2,ACO[1]);if(i%13===0)R(q,i,-60,1,17,ACO[2]);}R(q,4,-55,9,7,ACO[1]);for(let i=0;i<3;i++)R(q,5,-54+i*2,7,1,ACO[3]);
    M(q,[31,-53],[40,-57],4,2.4,ACO);M(q,[-8,-61],[2,-70],3,2.4,ACO);M(q,[-40,-73],[26,-69],2.6,2.2,PLACA);R(q,-40,-70,66,1,ACO[1]);for(let i=-34;i<24;i+=8)R(q,i,-74,1,4,ACO[2]);R(q,-46,-76,7,7,ACO[1]);
    M(q,[-25,-52],[-37,-49],8.2,5.6,PLACA,.6);for(let i=0;i<13;i++)R(q,-43+i,-51+(i*.12|0),1,4,ACO[0]);
    for(let i=0;i<46;i++){const a=-40+m5(i,3)*30;if(m5(i*2.3,5)>.5)R(q,a,-58+(i*7)%15,1,1+i%2,i%3?'#2c1016':'#4a1a20');}});
  P.c2=peca([-15,-46],[-30,-38],7,q=>M(q,[-15,-46],[-30,-38],3.4,2.6,ACO));P.b2=peca([-30,-38],[-20,-17],7,q=>M(q,[-30,-38],[-20,-17],2.6,1.7,ACO));P.a2=peca([-20,-17],[-25,-1],6,q=>M(q,[-20,-17],[-25,-1],1.7,1.2,ACO));
  P.c1=peca([-19,-47],[-35,-42],9,q=>{M(q,[-19,-47],[-35,-42],4.6,3.6,PLACA,.8);bola(q,-35,-42,4,ACO);});P.b1=peca([-35,-42],[-26,-18],9,q=>{M(q,[-35,-42],[-26,-18],4,2.5,PLACA,1);linha(q,-31,-36,-22,-21,ACO[4]);bola(q,-26,-18,3,ACO);});P.a1=peca([-26,-18],[-34,-1],7,q=>M(q,[-26,-18],[-34,-1],2.3,1.5,ACO));}
// desenha olhando para a esquerda, no canvas próprio; quem chama espelha
function pintaMaquina(e){if(!CM.c)fazMaquina();const q=CM.q,P=CM.P,av=e.est==='aviso'?clamp(e.t/e.T.aviso,0,1):0,at=e.est==='ataca'?1:0,rec=e.est==='rec'?1-clamp(e.t/e.T.rec,0,1):0,dor=e.est==='dor'?1:0,ph=e.passo||0,an=clamp(Math.abs(e.vx||0)/40,0,1),ab=av*5-at*2+rec*3+dor*4+Math.abs(Math.sin(ph))*an*1.2;
  q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,130,100);q.translate(66,92);const perna=(a,F,n,d)=>{const s=Math.sin(ph+F),lev=Math.max(0,Math.cos(ph+F))*an*6,A=[a+dor*2,-47+ab],p0=d>0?42:-34,f=[p0-(n===2?d*9:0)-s*an*7,-1-lev],j=[a+d*17-s*an*3,-42+ab*1.5-lev*.4],k=[a+d*7+(f[0]-p0)*.6,-18+ab*.5-lev*.8];poe(q,P['c'+n],A,j);poe(q,P['b'+n],j,k);poe(q,P['a'+n],k,f);R(q,f[0]-5,f[1]-2,10,3,ACO[n===1?2:0]);if(n===1)R(q,f[0]-5,f[1]-2,10,1,ACO[4]);};
  perna(-12,Math.PI,2,-1);perna(22,0,2,1);q.drawImage(P.corpo.c,P.corpo.x,Math.round(P.corpo.y+ab-av*2));texto(q,'07',20,Math.round(-54+ab-av*2),ACO[2],1,.5);perna(-19,0,1,-1);perna(26,Math.PI,1,1);
  const o=e.est==='morto'||dor?.25:rec>0?.45:1;if(o>.3){R(q,-42,Math.round(-50+ab-av*2),8,1,FRIA[1]);R(q,-42,Math.round(-49+ab-av*2),5,1,FRIA[2]);}if(av||at)R(q,-47,Math.round(-74+ab-av*2),3,3,FRIA[0]);return ab-av*2;}
CORPO.maquina=(q,e,x,y,b)=>{const ab=pintaMaquina(e);if(b){const p=CM.q;p.globalCompositeOperation='source-atop';R(p,-66,-92,130,100,b);p.globalCompositeOperation='source-over';}
  if(q===g&&e.est!=='morto'){const s=e.T.corpo;g.globalAlpha=.6;R(g,x-44,chao(e.x)+1,88,3,'#07090b');g.globalAlpha=1;}
  q.save();q.translate(Math.round(x),Math.round(y)+1);q.scale(-e.f,1);q.drawImage(CM.c,-66,-92);q.restore();if(q!==g||e.est==='morto')return;
  const k=e.est==='aviso'?e.t/e.T.aviso:e.est==='ataca'?1:0;luz(x+e.f*40,y-48+ab,12+k*12,FRIA[3],.5+k*.4);
  if(e.est==='aviso'){const Y=y-20;for(let i=44;i<MQ.linha;i+=6)if(i/MQ.linha<k*1.5)R(g,x+e.f*i,Y,k>.72?5:2,1,k>.72?'#ffffff':'#ff6f8f');if(k>.5)luz(x+e.f*46,y-72+ab,8+k*12,FRIA[2],k);}};
function desenhaRiscos5(cx){for(const r of riscos5){const k=1-r.t/.32;g.globalAlpha=clamp(k*1.4,0,1);const a=Math.min(r.x0,r.x1)-cx,w=Math.abs(r.x1-r.x0);R(g,a,r.y-3*k,w,Math.max(1,6*k),FRIA[3]);R(g,a,r.y-1,w,Math.max(1,3*k),FRIA[2]);R(g,a,r.y,w,1,'#ffffff');g.globalAlpha=1;luz(a+w/2,r.y,60,FRIA[3],k*.5);}}
PASSOS.maquina=passoMaquina;
Object.assign(sfx,{zumbe:()=>{tom('sine',420,1480,.8,.045);tom('triangle',210,740,.8,.03);},raioCurto:()=>{tom('sine',2940,2900,.22,.07);tom('sawtooth',96,60,.2,.12);chiado(.16,.16,'bandpass',5600,3000);},pataDeFerro:()=>{chiado(.04,.07,'bandpass',1500,700);tom('square',150,90,.04,.018);}});
