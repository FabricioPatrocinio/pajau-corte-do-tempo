// Música que reage à cena, composta no código em Si menor (o tom de music-sertao.ogg).
// Três avisos (pedido do usuário): lugar desconhecido = tensao; monstro em cima = luta; todos mortos = alívio (venceu).
// O tema dela começa em pedaços: cada lembrança toca um trecho maior, e ele só fica inteiro no fim do capítulo.
'use strict';
const TEMA=[[78,1.5],[74,.5],[73,1],[71,2],[79,1.5],[78,.5],[74,1],[73,2],[76,1],[74,1],[73,.5],[74,.5],[71,1.5],[70,1.5],[71,3]];      // [nota midi, tempos]
const ACORDES=[[47,54,62],[43,50,59],[40,55,64],[42,49,58]];                                                                      // Bm, G, Em, F#
const mus={bus:null,t:0,passo:0,seco:0,trecho:0,ate:0,vol:0,cena:'',briga:false,folga:0,tenso:0,calma:0,lugar:-1,alvos:new Set()};
const PERTO={entra:260,sai:430,fareja:620,novo:15};       // distâncias em px; novo = segundos de tensão ao chegar num lugar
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
function cenaMusical(){if(!jogo.comecou)return'titulo';if(hist.cena==='fim')return'fim';if(hist.cena==='cova')return'cova';if(hist.cena==='queda'||hist.cena==='apaga')return'queda';if(ultAtiva())return'ult';if(hist.cena==='estrelas')return'queda';if(hist.cena==='amem'||hist.cena==='porta')return'canto';if(hist.cena==='desce')return desc.t<DS.tiro?'brejo':'fim';if(hist.cena==='lava')return'brejo';if(hist.cena==='cabra')return'fim';if(hist.cena==='ergue'||hist.cena==='chega')return'fim';if(hist.cena==='come')return'vazio';if(pj.hp<=0)return'morte';if(hist.chefe==='luta')return'chefe';
  if(mus.briga)return'luta';if(mus.calma>0)return'alivio';if(hist.cena==='velho'||(mus.tenso>0&&!naVigia()))return'tensao';if(hist.cap===2&&pj.x>ONDE_CANTA)return'canto';if(colosso.lamento>0)return'lamento';if(hist.cap===5&&visao.k>.8)return'alto';if(hist.cap>=3)return pj.x<C3.estrada+150?'brejo':'vazio';return visao.k>.3?'alto':'anda';}
// quem manda na música: começa a briga, percebe que todos caíram, e desconfia de lugar novo
function passoClimaMusical(dt){mus.tenso=Math.max(0,mus.tenso-dt);mus.calma=Math.max(0,mus.calma-dt);if(!hist.espada||hist.cena!=='livre'||pj.hp<=0||naArena()){mus.briga=false;mus.alvos.clear();return;}
  let d=1e9;for(const e of inimigos){if(e.tipo==='boneco'||!vivo(e))continue;const k=Math.abs(e.x-pj.x);d=Math.min(d,k);if(k<PERTO.entra)mus.alvos.add(e);}
  if(d<PERTO.entra){mus.folga=0;mus.calma=0;if(!mus.briga){mus.briga=true;entraBriga();}}
  else if(mus.briga&&(d>PERTO.sai||(mus.folga+=dt)>2.5)){const todos=mus.alvos.size>0&&[...mus.alvos].every(e=>!vivo(e));mus.briga=false;mus.alvos.clear();if(todos&&d>PERTO.sai)venceu();}
  if(hud.lugar!==mus.lugar){if(mus.lugar>=0&&hud.lugar>1&&!LUGAR_CALMO.has(LUGARES[hud.lugar][1]))chegou();mus.lugar=hud.lugar;}
  if(!mus.briga&&!mus.calma&&d<PERTO.fareja)mus.tenso=Math.max(mus.tenso,1.2);}
const LUGAR_CALMO=new Set();
function entraBriga(){mus.tenso=0;if(!som.musicaOn)return;sfx.metal(35,2.4,.34);sfx.abalo(.3);if(mus.bus)for(const[a,v]of[[0,.55],[.16,.4],[.32,.7]])tambao(som.ctx.currentTime+a,v);}
function chegou(){mus.tenso=PERTO.novo;if(mus.bus&&som.musicaOn){metal(30,som.ctx.currentTime+.05,5,.1,mus.bus,420);sfx.vento();}}
// todos caíram: o grave solta, o acorde abre em maior e a melodia dela responde
function venceu(){mus.calma=8.5;mus.tenso=0;sfx.parar();if(!mus.bus||!som.musicaOn)return;const t=som.ctx.currentTime+.35;[[38,0],[50,0],[57,.06],[62,.12],[66,.2],[74,.5],[78,.9],[81,1.35]].forEach(([m,a],i)=>i<2?cello(m,t,3.6,.08):piano(m,t+a,.15));coro(62,t+.2,4.4,.034);coro(69,t+.5,4.2,.028);}
const MAR=.31;                                                                   // segundos por colcheia na luta
function passoMusica(dt){if(!som.iniciado)return;const c=som.ctx;passoClimaMusical(dt);passoColosso(dt);const cena=cenaMusical();
  const base={titulo:.16,cova:.015,anda:.15,alto:.05,luta:.015,tensao:.03,alivio:.07,brejo:0,vazio:0,lamento:0,chefe:0,canto:0,queda:0,ult:.02,morte:.02,fim:0}[cena]*(c&&c.currentTime<mus.ate?.22:1);mus.vol=lerp(mus.vol,hist.espada?base:Math.min(base,.04),1-Math.pow(.35,dt));som.musica.volume=clamp(mus.vol,0,1);
  if(!c||!mus.bus||!som.musicaOn)return;const agora=c.currentTime;mus.filtro.frequency.setTargetAtTime(cena==='ult'?240:cena==='morte'?500:9000,agora,.12);
  if(cena!==mus.cena){if(cena==='fim'&&hist.cena==='fim')tocaTema(TEMA.length,agora+1.2,.95,.2,true);if(cena==='luta'||mus.cena==='luta'||cena==='chefe')mus.passo=0;mus.cena=cena;mus.t=agora+.08;}
  if(mus.t<agora-.5)mus.t=agora+.08;
  while(mus.t<agora+.25){const t=mus.t,i=mus.passo++;
    if(cena==='chefe'&&hist.cap===3)mus.t+=musicaSerafim(t,i);
    else if(cena==='vazio')mus.t+=musicaVazio(t,i);
    else if(cena==='chefe'&&hist.cap===5)mus.t+=musicaCapataz(t,i);
    else if(cena==='chefe'&&hist.cap===4)mus.t+=musicaFardo(t,i);
    else if(cena==='chefe'&&hist.cap===2)mus.t+=musicaCabra(t,i);
    else if(cena==='chefe'){const M=MAR*(chefe.fase===2?.94:1.22);musicaChefe(t,i,M);mus.t+=M;}
    else if(cena==='luta'){const comp=(i/16|0)%4,a=ACORDES[comp],k=i%8,f=estilo.r;cello([a[0],a[0],a[0]+7,a[0],a[0]+12,a[0],a[0]+7,a[0]+3][k],t,MAR*.55,.1);if(i%16===0)metal(a[0]-12,t,MAR*14,.1,mus.bus,700);
      if(k===0||k===3||k===6)tambao(t,k?.34:.6);if(f>=1&&k%2)voz('triangle',hz(a[2]+12+(k>4?3:0)),t,MAR*.4,.03,{corte:1800,fim:.08});if(f>=2&&k===0)coro(a[2]+12,t,MAR*7,.022);if(hist.cap===2&&naVigia()&&i%8===0){const[m,d]=TEMA[(i/8|0)%TEMA.length];coro(m-12,t,MAR*7,.05*vig.feV/10);}if(f>=3&&i%16===0){let p=t;for(const[m,d]of TEMA.slice(comp*4%12,comp*4%12+4)){cello(m,p,d*MAR*2.6,.05);p+=d*MAR*3.2;}}      // o tema dela entra quando ele luta bem
      mus.t+=MAR;}
    else if(cena==='cova'||(cena==='anda'&&!hist.espada)){const a=ACORDES[i%4];cello(a[0]-(i%2?0:12),t,3.6,.09);coro(a[2],t+.4,3.4,.022);if(i%2)piano(a[2]+12,t+1.9,.12);mus.t+=4.2;}
    else if(cena==='tensao'){const k=i%4;cello([35,36,35,34][k],t,3.1,.085);voz('sine',hz([82,83,81,82][k]),t+.4,2.4,.02,{at:1.1,corte:5000,vib:14,fim:.5});if(k%2===0){tambor(t,.3);tambor(t+.24,.2);}if(k===3)metal(29,t,3.4,.07,mus.bus,360);mus.t+=2.7;}      // meio tom de distância: nada resolve
    else if(cena==='brejo'){const a=[[35,54,62,66],[43,50,59,66],[38,57,62,69],[42,49,58,64]][i%4];cello(a[0],t,6.2,.085);cello(a[1]-12,t+.5,5.6,.045);coro(a[2],t+.3,5.8,.026);if(i%2)coro(a[3]+12,t+1.4,4.6,.012);if(t>mus.ate){piano(a[1]+12,t+.1,.1);piano(a[2]+12,t+1.5,.085);const[m]=TEMA[(i*2)%15];piano(m,t+3.1,.1);if(i%3===2)piano(m+12,t+4.6,.04);}mus.t+=6.4;}      // fundo e devagar: cello, coro e uma nota do tema dela por vez
    else if(cena==='alivio'){const a=[[50,57,66],[43,50,59],[45,52,61]][i%3];coro(a[1]+12,t,2.6,.02);if(t>mus.ate&&i)piano(a[2]+12,t+.5,.08);mus.t+=2.7;}
    else if(cena==='canto'){const[m,d]=TEMA[i%TEMA.length],v=hist.cap===2?clamp(1-(C2.porta-pj.x)/900,.12,1)*(hist.cena==='amem'?.6:1):.5;for(const[o,q]of[[-12,1],[-24,.8],[-19,.35]])coro(m+o,t,d*1.05,.045*v*q);if(i%4===0)cello(ACORDES[(i/4|0)%4][0],t,3.6,.035*v);mus.t+=d*1.05;}
    else if(cena==='alto'){const a=ACORDES[[0,2,1,3][i%4]];coro(a[1]+12,t,4.2,.034);coro(a[2]+12,t+.3,4,.028);if(i%2===0&&t>mus.ate)piano(TEMA[(i*2)%8][0]+12,t+1.6,.06);mus.t+=4.6;}
    else mus.t+=.5;}}
aoApertar.push(c=>{if(c==='KeyM'&&mus.bus)mus.bus.gain.setTargetAtTime(som.musicaOn?.8:0,som.ctx.currentTime,.1);});
