// Música que reage à cena, composta no código em Si menor (o tom de music-sertao.ogg).
// O tema dela começa em pedaços: cada lembrança toca um trecho maior, e ele só fica inteiro no fim do capítulo.
'use strict';
const TEMA=[[78,1.5],[74,.5],[73,1],[71,2],[79,1.5],[78,.5],[74,1],[73,2],[76,1],[74,1],[73,.5],[74,.5],[71,1.5],[70,1.5],[71,3]];      // [nota midi, tempos]
const ACORDES=[[47,54,62],[43,50,59],[40,55,64],[42,49,58]];                                                                      // Bm, G, Em, F#
const mus={bus:null,t:0,passo:0,seco:0,trecho:0,ate:0,vol:0,cena:''};
const hz=m=>440*Math.pow(2,(m-69)/12);
function montaMusica(){const c=som.ctx;mus.bus=c.createGain();mus.bus.gain.value=som.musicaOn?.8:0;mus.filtro=c.createBiquadFilter();mus.filtro.type='lowpass';mus.filtro.frequency.value=9000;
  const eco=c.createConvolver(),n=c.sampleRate*3|0,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2);}eco.buffer=b;
  const molhado=c.createGain();molhado.gain.value=.5;mus.bus.connect(mus.filtro);mus.filtro.connect(som.mestre);mus.filtro.connect(eco);eco.connect(molhado);molhado.connect(som.mestre);mus.t=c.currentTime+.1;mus.passo=0;}
function voz(tipo,f,t,dur,vol,{at=.02,corte=2400,vib=0,fim=.3,det=0}={}){const c=som.ctx,o=c.createOscillator(),n=c.createGain(),q=c.createBiquadFilter();o.type=tipo;o.frequency.value=f;o.detune.value=det;q.type='lowpass';q.frequency.value=corte;
  n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(vol,t+at);n.gain.setTargetAtTime(0,t+dur,fim);if(vib){const l=c.createOscillator(),g1=c.createGain();l.frequency.value=5.2;g1.gain.setValueAtTime(0,t);g1.gain.linearRampToValueAtTime(vib,t+dur*.6);l.connect(g1);g1.connect(o.detune);l.start(t);l.stop(t+dur+fim*5);}
  o.connect(q);q.connect(n);n.connect(mus.bus);o.start(t);o.stop(t+dur+fim*5);}
// piano abafado: ataque curto, parciais que somem cada uma no seu tempo
function piano(m,t,vol=.16){const f=hz(m);[[1,1,1.5],[2,.42,.9],[3,.18,.6],[4.02,.09,.35]].forEach(([k,v,d])=>voz('sine',f*k,t,.01,vol*v,{at:.006,corte:7000,fim:d*Math.min(1.4,260/f+.4)}));}
function cello(m,t,dur,vol=.07){voz('sawtooth',hz(m),t,dur,vol,{at:Math.min(.35,dur*.3),corte:760,vib:9,fim:.25});voz('sawtooth',hz(m),t,dur,vol*.6,{at:Math.min(.4,dur*.3),corte:520,det:7,fim:.25});}
function coro(m,t,dur,vol=.02){for(const d of[-9,0,8])voz('triangle',hz(m),t,dur,vol,{at:dur*.4,corte:1100,det:d,vib:5,fim:1.1});}
function tambor(t,v=.5){const c=som.ctx,o=c.createOscillator(),n=c.createGain();o.frequency.setValueAtTime(92,t);o.frequency.exponentialRampToValueAtTime(36,t+.16);n.gain.setValueAtTime(v,t);n.gain.exponentialRampToValueAtTime(.001,t+.42);o.connect(n);n.connect(mus.bus);o.start(t);o.stop(t+.45);}
// toca o tema a partir do começo, n notas; devolve a duração
function tocaTema(n,t,tempo=.82,vol=.17,inteiro=false){let p=t;TEMA.slice(0,n).forEach(([m,d],i)=>{piano(m,p,vol);if(inteiro)cello(m-12,p,d*tempo*.9,.035);if(i%4===0){const a=ACORDES[(i/4|0)%4];cello(a[0],p,tempo*3.4,.045);piano(a[1],p+.05,vol*.4);piano(a[2],p+tempo*.5,vol*.35);}p+=d*tempo;});mus.ate=p+.8;return p-t;}
function lembra(){if(!mus.bus)return;mus.trecho=Math.min(TEMA.length-1,mus.trecho+(mus.trecho?2:4));const t=som.ctx.currentTime+.25;if(t>mus.ate)tocaTema(mus.trecho,t);}
function cenaMusical(){if(!jogo.comecou)return'titulo';if(hist.cena==='fim')return'fim';if(hist.cena==='cova')return'cova';if(hist.cena==='queda'||hist.cena==='apaga')return'queda';if(ultAtiva())return'ult';if(hist.cena==='estrelas')return'queda';if(hist.cena==='amem'||hist.cena==='porta')return'canto';if(pj.hp<=0)return'morte';if(hist.chefe==='luta')return'chefe';
  if(hist.luta&&inimigos.some(e=>e.tipo!=='boneco'&&vivo(e)&&Math.abs(e.x-pj.x)<250))return'luta';if(hist.cap===2&&pj.x>ONDE_CANTA)return'canto';return visao.k>.3?'alto':'anda';}
const MAR=.31;                                                                   // segundos por colcheia na luta
function passoMusica(dt){if(!som.iniciado)return;const c=som.ctx,cena=cenaMusical();
  const base={titulo:.16,cova:.015,anda:.15,alto:.05,luta:.05,chefe:0,canto:0,queda:0,ult:.02,morte:.02,fim:0}[cena]*(c&&c.currentTime<mus.ate?.22:1);mus.vol=lerp(mus.vol,hist.espada?base:Math.min(base,.04),1-Math.pow(.35,dt));som.musica.volume=clamp(mus.vol,0,1);
  if(!c||!mus.bus||!som.musicaOn)return;const agora=c.currentTime;mus.filtro.frequency.setTargetAtTime(cena==='ult'?240:cena==='morte'?500:9000,agora,.12);
  if(cena!==mus.cena){if(cena==='fim')tocaTema(TEMA.length,agora+1.2,.95,.2,true);if(cena==='luta'||mus.cena==='luta')mus.passo=0;mus.cena=cena;mus.t=agora+.08;}
  if(mus.t<agora-.5)mus.t=agora+.08;
  while(mus.t<agora+.25){const t=mus.t,i=mus.passo++;
    if(cena==='luta'||cena==='chefe'){const CH=cena==='chefe',F2=CH&&chefe.fase===2,comp=(i/16|0)%4,a=ACORDES[comp],k=i%8,f=CH?Math.max(estilo.r,F2?3:1):estilo.r;if(CH&&k%4===0)cello(a[0]-12+(comp===3&&k?6:0),t,MAR*1.8,.1);if(F2&&k%2)tambor(t,.22);cello([a[0],a[0],a[0]+7,a[0],a[0]+12,a[0],a[0]+7,a[0]+3][k],t,MAR*.55,.075);
      if(k===0||k===3||k===6)tambor(t,k?.3:.5);if(f>=1&&k%2)voz('triangle',hz(a[2]+12+(k>4?3:0)),t,MAR*.4,.03,{corte:1800,fim:.08});if(f>=2&&k===0)coro(a[2]+12,t,MAR*7,.022);if(hist.cap===2&&naVigia()&&i%8===0){const[m,d]=TEMA[(i/8|0)%TEMA.length];coro(m-12,t,MAR*7,.05*vig.feV/10);}if(f>=3&&i%16===0){let p=t;for(const[m,d]of TEMA.slice(comp*4%12,comp*4%12+4)){cello(m,p,d*MAR*2.6,.05);p+=d*MAR*3.2;}}      // o tema dela entra quando ele luta bem
      mus.t+=MAR*(F2?.8:CH?.9:1);}
    else if(cena==='cova'||(cena==='anda'&&!hist.espada)){const a=ACORDES[i%4];cello(a[0]-(i%2?0:12),t,3.6,.09);coro(a[2],t+.4,3.4,.022);if(i%2)piano(a[2]+12,t+1.9,.12);mus.t+=4.2;}
    else if(cena==='canto'){const[m,d]=TEMA[i%TEMA.length],v=hist.cap===2?clamp(1-(C2.porta-pj.x)/900,.12,1)*(hist.cena==='amem'?.6:1):.5;for(const[o,q]of[[-12,1],[-24,.8],[-19,.35]])coro(m+o,t,d*1.05,.045*v*q);if(i%4===0)cello(ACORDES[(i/4|0)%4][0],t,3.6,.035*v);mus.t+=d*1.05;}
    else if(cena==='alto'){const a=ACORDES[[0,2,1,3][i%4]];coro(a[1]+12,t,4.2,.034);coro(a[2]+12,t+.3,4,.028);if(i%2===0&&t>mus.ate)piano(TEMA[(i*2)%8][0]+12,t+1.6,.06);mus.t+=4.6;}
    else mus.t+=.5;}}
aoApertar.push(c=>{if(c==='KeyM'&&mus.bus)mus.bus.gain.setTargetAtTime(som.musicaOn?.8:0,som.ctx.currentTime,.1);});
