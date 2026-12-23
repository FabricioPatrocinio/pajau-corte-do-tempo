// Trilha dos gigantes. Inspiração de clima pedida pelo usuário: Shadow of the Colossus. Melodias originais, nada citado.
// A regra: o caminho quase não tem música; o chefe tem orquestra; a música VIRA quando o jogador abre a guarda dele; a morte dele soa triste.
'use strict';
const COLOSSO={caca:.27,caca2:.225,vira:.195,vazio:13,lamento:24};     // segundos por passo; vazio = intervalo na estrada; lamento = duração depois da morte
const colosso={modo:'',vez:0,lamento:0};
function cordas(m,t,dur,vol=.05,brilho=1300){for(const d of[-12,-4,5,13])voz('sawtooth',hz(m),t,dur,vol*.36,{at:Math.min(.7,dur*.32),corte:brilho,det:d,vib:6,fim:.4});}
// trompa: o som abre depois do ataque, como sopro de longe
function trompa(m,t,dur,vol=.06){const c=som.ctx,q=c.createBiquadFilter(),n=c.createGain();q.type='lowpass';q.frequency.setValueAtTime(260,t);q.frequency.linearRampToValueAtTime(1500,t+Math.min(.16,dur*.4));q.frequency.linearRampToValueAtTime(620,t+dur+.2);n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(vol,t+.05);n.gain.setTargetAtTime(0,t+dur,.16);q.connect(n);n.connect(mus.bus);
  for(const[k,d,v]of[[0,-6,.5],[0,6,.5],[-12,0,.45]]){const o=c.createOscillator(),a=c.createGain();o.type='sawtooth';o.frequency.value=hz(m+k);o.detune.value=d;a.gain.value=v;o.connect(a);a.connect(q);o.start(t);o.stop(t+dur+1);}}
// ele está longe e atira: cordas graves que insistem, tambor esparso, coro que não resolve
const CACA=[[35,47,50,54],[36,48,52,55],[33,45,50,52],[34,46,49,54]];
const PASSO_CACA=[0,0,1,0,2,0,1,3,0,0,1,0];
function musicaCaca(t,i,M,F2){const k=i%12,a=CACA[(i/12|0)%4],b=F2?[.7,0,.3,.5,0,.3,.6,0,.3,.5,.4,.4]:[.62,0,0,0,0,0,.4,0,0,0,0,.26];
  voz('sawtooth',hz(a[PASSO_CACA[k]]),t,M*.45,k%3?.07:.11,{at:.012,corte:F2?950:640,fim:.07});voz('sawtooth',hz(a[0]),t,M*.45,.06,{at:.012,corte:420,det:8,fim:.07});if(b[k])tambao(t,b[k]);
  if(k===0){cordas(a[3]+12,t,M*11,F2?.05:.034,F2?1900:1000);coro(a[2]+12,t,M*10,.022);if((i/12|0)%4===0)trompa(a[0]+12,t,M*5,.07);}
  if(F2&&k===6){trompa(a[3],t,M*2.4,.06);trompa(a[2],t+M*3,M*2.6,.055);}}
// nas costas dele: a orquestra inteira abre em maior. Uma frase dura o tempo da abertura (SF.aberto)
const VIRADA=[[[62,3],[69,3],[74,4],[73,2],[71,4]],[[66,3],[69,3],[78,4],[76,2],[74,4]],[[67,3],[71,3],[76,4],[74,2],[81,4]]],BAIXO=[[38,57,62,66],[43,55,62,67],[45,57,61,64],[38,57,66,69]];
function musicaVirada(t,i,M){const k=i%16,a=BAIXO[(i/4|0)%4];if(i%4===0){cello(a[0],t,M*3.8,.12);cordas(a[1],t,M*3.8,.05,2200);cordas(a[2],t,M*3.8,.05,2400);cordas(a[3]+12,t,M*3.8,.045,3000);coro(a[2]+12,t,M*3.8,.03);}
  const b=[.8,0,.3,0,.6,0,.35,.35][i%8];if(b)tambao(t,b);voz('sawtooth',hz(a[[1,2,3,2][i%4]]+12),t,M*.5,.035,{at:.01,corte:2600,fim:.06});
  if(k===0){let p=t;for(const[m,d]of VIRADA[colosso.vez%3]){trompa(m,p,d*M*.86,.1);cordas(m+12,p,d*M*.9,.04,3200);p+=d*M;}}}
// depois da morte: ninguém comemora
const LAMENTO=[[71,3],[73,1],[74,4],[69,3],[66,1],[67,4],[66,2],[64,2],[61,3],[62,1],[59,6]];
function comecaLamento(){colosso.lamento=COLOSSO.lamento;if(!mus.bus||!som.musicaOn)return;let t=som.ctx.currentTime+.8,n=0;const T=.74;mus.ate=t+30*T;for(const[m,d]of LAMENTO){coro(m,t,d*T*1.05,.062);voz('sine',hz(m+12),t,d*T,.018,{at:.3,corte:4000,vib:16,fim:.4});if(n%2===0)cordas([35,43,38,42,40,35][n/2|0],t,d*T*2,.09,800);t+=d*T;n++;}}
function musicaSerafim(t,i){const aberto=chefe.e?.est==='tonto',F2=chefe.fase===2,M=aberto?COLOSSO.vira:F2?COLOSSO.caca2:COLOSSO.caca;aberto?musicaVirada(t,i,M):musicaCaca(t,i,M,F2);return M;}
// o Sineiro (cavaleiro.js): um dobre rachado marca o compasso, cordas graves andam no passo dele, e quase não há melodia.
// Fase 2: o sino abriu, o compasso aperta e a trompa responde ao dobre. De joelhos, a orquestra vira, como nos outros
const DOBRE_=[[35,42,47,50],[33,40,45,52],[31,38,47,50],[34,41,46,49]];
function sinoRachado(t,m,v){for(const[k,a,d]of[[.5,.5,1.5],[1,1,1.3],[1.19,.6,.9],[1.52,.35,.7],[2.03,.45,.6],[2.71,.22,.35],[3.96,.1,.2]]){voz('sine',hz(m)*k,t,.02,v*a,{at:.004,corte:7000,fim:d});voz('sine',hz(m)*k*1.011,t,.02,v*a*.5,{at:.004,corte:7000,fim:d*.8});}voz('square',hz(m)*1.02,t,.03,v*.12,{at:.003,corte:1500,fim:.12});}
function musicaSineiro(t,i){if(chefe.e?.est==='tonto'){musicaVirada(t,i,COLOSSO.vira);return COLOSSO.vira;}const F2=chefe.fase===2,M=F2?.255:.33,k=i%16,c=(i/16|0)%4,a=DOBRE_[c],b=(F2?[.8,0,.3,0,.5,0,.3,.35,.75,0,.3,.3,.5,0,.4,.4]:[.7,0,0,0,0,0,.35,0,.55,0,0,0,0,0,0,.3])[k];if(b)tambao(t,b);
  if(k===0||F2&&k===8)sinoRachado(t,a[0]+24,F2?.1:.12);if([0,3,8,11].includes(k)||F2&&k%4===2)voz('sawtooth',hz(a[k%8===3?1:0]),t,M*(F2?.9:1.9),.11,{at:.02,corte:F2?820:460,fim:.12});
  if(k===0){cordas(a[1],t,M*15,.05,F2?1500:700);coro(a[3]+12,t+M*2,M*12,.026);}if(k===8)cello(a[2]-12,t,M*7,.07);
  if(k===12&&c%2){trompa(a[2],t,M*3.2,.06);if(F2)trompa(a[3],t+M*2,M*2.4,.06);}if(F2&&k%2)voz('sawtooth',hz(a[1+(k>>1)%3]+12),t,M*.4,.035,{at:.01,corte:1300,fim:.06});return M;}
// troca na hora em que a guarda abre ou fecha, sem esperar o compasso acabar
function passoColosso(dt){colosso.lamento=Math.max(0,colosso.lamento-dt);const m=hist.cap>=2&&hist.chefe==='luta'?(chefe.e?.est==='tonto'?'vira':'caca'):'';if(m===colosso.modo)return;if(m==='vira')colosso.vez++;colosso.modo=m;if(m&&som.ctx){mus.passo=0;mus.t=som.ctx.currentTime+.03;}}
// estrada e cidade: vento, e de longe em longe uma corda sozinha
function musicaVazio(t,i){const a=[[47,66],[43,62],[40,59],[45,61]][i%4];cordas(a[0],t,6,.075,650);if(i%2)voz('sine',hz(a[1]+12),t+2.2,3.4,.035,{at:1.2,corte:3000,vib:12,fim:.8});else coro(a[1],t+1.5,4.5,.03);return COLOSSO.vazio;}
