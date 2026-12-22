// O peso dos chefes: som grave com distorção e eco, vibração em sequência e faixas de cinema (pedido do usuário: apreciar a queda).
// A queda em si está em chefe.js (QUEDA); aqui ficam o ronco do meteoro, o abalo, o metal grave e os estilhaços.
'use strict';
const PESO={faixa:36,surdo:.34,lento:1.15};       // faixa em px; surdo = segundos de cena sem som antes do impacto; lento = câmera lenta real
const cine={k:0},peso={bus:null,ronco:null};
// ---------- vibração: [daqui a quantos s, motor forte, motor fraco, duração em s] ----------
const vib={fila:[],ate:0,forte:0,fraco:0,prox:0};
function vibra(...l){for(const[at,s,w,d]of l)vib.fila.push({t:at,s,w,d});}
const vibraSempre=(s,w)=>{vib.forte=s;vib.fraco=w;};
function toqueVibra(p,s,w,d){const k=opc.vibra/100;if(!k)return;s*=k;w*=k;p.vibrationActuator?.playEffect?.('dual-rumble',{duration:d*1000,strongMagnitude:clamp(s,0,1),weakMagnitude:clamp(w,0,1)})?.catch?.(()=>{});}
// devolve true quando o chefe está usando a vibração, para o tremor comum não cortar a sequência
function passoVibra(p,dt){vib.ate-=dt;vib.prox-=dt;let saiu=null;for(let i=vib.fila.length-1;i>=0;i--){const q=vib.fila[i];q.t-=dt;if(q.t<=0){vib.fila.splice(i,1);if(!saiu||q.s>saiu.s)saiu=q;}}
  if(!pad.ativo)return false;if(saiu&&(vib.ate<=0||saiu.s>=.3)){toqueVibra(p,saiu.s,saiu.w,saiu.d);vib.ate=saiu.d;}
  else if(vib.ate<=0&&vib.prox<=0&&vib.forte+vib.fraco>.02){vib.prox=.1;toqueVibra(p,vib.forte,vib.fraco,.17);}
  return vib.ate>0;}
// ---------- som ----------
function saidaPesada(){const c=som.ctx;if(!c||!som.ligado||!tempo.bus)return null;if(peso.bus)return peso.bus;const b=c.createGain(),w=c.createWaveShaper(),f=c.createBiquadFilter(),v=c.createGain(),e=c.createGain(),n=1024,k=new Float32Array(n);
  for(let i=0;i<n;i++){const x=i/(n-1)*2-1;k[i]=Math.tanh(x*3.2)*.8;}w.curve=k;w.oversample='2x';f.type='lowpass';f.frequency.value=2600;v.gain.value=1.1;e.gain.value=.42;      // a distorção cria harmônicos: o grave aparece até em caixa pequena
  b.connect(w);w.connect(f);f.connect(v);v.connect(canal('efeitos',tempo.bus));f.connect(e);e.connect(canal('efeitos',tempo.eco));return peso.bus=b;}
function envelope(n,t,at,pico,fim){n.gain.setValueAtTime(.0001,t);n.gain.exponentialRampToValueAtTime(pico,t+at);n.gain.exponentialRampToValueAtTime(.0001,t+fim);}
// pancada no chão: grave que despenca e terra. f = força de 0 a 1
sfx.abalo=(f=1,at=0)=>{const b=saidaPesada();if(!b)return;const c=som.ctx,t=c.currentTime+at,o=c.createOscillator(),n=c.createGain(),L=.35+f*2.3;o.frequency.setValueAtTime(60+f*40,t);o.frequency.exponentialRampToValueAtTime(30,t+L*.35);o.frequency.exponentialRampToValueAtTime(21,t+L);envelope(n,t,.006,.9*f,L);o.connect(n);n.connect(b);o.start(t);o.stop(t+L+.05);
  const s=c.createBufferSource(),q=c.createBiquadFilter(),m=c.createGain();s.buffer=som.ruido;s.loop=true;q.type='lowpass';q.frequency.setValueAtTime(500+f*1700,t);q.frequency.exponentialRampToValueAtTime(60,t+L*.7);envelope(m,t,.004,.6*f,L*.75);s.connect(q);q.connect(m);m.connect(b);s.start(t,Math.random());s.stop(t+L);};
// metal grave de cinema: serras desafinadas com o filtro abrindo e fechando. dest: barramento da música ou dos efeitos
function metal(m,t,dur,vol,dest,brilho=900){const c=som.ctx,q=c.createBiquadFilter(),n=c.createGain();q.type='lowpass';q.Q.value=1.4;q.frequency.setValueAtTime(90,t);q.frequency.exponentialRampToValueAtTime(brilho,t+dur*.16);q.frequency.exponentialRampToValueAtTime(110,t+dur);envelope(n,t,Math.min(.12,dur*.1),vol,dur*1.15);q.connect(n);n.connect(dest);
  for(const[k,d,v]of[[0,-11,1],[0,9,1],[-12,0,1.1],[7,5,.4]]){const o=c.createOscillator(),g1=c.createGain();o.type='sawtooth';o.frequency.value=hz(m+k);o.detune.value=d;g1.gain.value=v*.4;o.connect(g1);g1.connect(q);o.start(t);o.stop(t+dur*1.2);}}
sfx.metal=(m=35,dur=2.6,vol=.5,at=0)=>{const b=saidaPesada();if(b)metal(m,som.ctx.currentTime+at,dur,vol,b);};
sfx.corteAr=()=>{chiado(.14,.09,'bandpass',rand(1800,3200),700);};
sfx.coracao=()=>{sfx.abalo(.16);sfx.abalo(.11,.21);};
// tambor grande da luta: pele funda e batida de madeira
function tambao(t,v){const c=som.ctx,o=c.createOscillator(),n=c.createGain(),s=c.createBufferSource(),q=c.createBiquadFilter(),m=c.createGain();o.frequency.setValueAtTime(118,t);o.frequency.exponentialRampToValueAtTime(44,t+.11);o.frequency.exponentialRampToValueAtTime(31,t+.8);envelope(n,t,.004,v,.95);o.connect(n);n.connect(mus.bus);o.start(t);o.stop(t+1);
  s.buffer=som.ruido;q.type='lowpass';q.frequency.setValueAtTime(1500,t);q.frequency.exponentialRampToValueAtTime(140,t+.16);envelope(m,t,.003,v*.5,.2);s.connect(q);q.connect(m);m.connect(mus.bus);s.start(t,Math.random());s.stop(t+.25);}
// uma medida da luta tem 8 passos; a fase 2 dobra os tambores
function musicaChefe(t,i,M){const F2=chefe.fase===2,k=i%8,comp=(i/8|0)%4,a=ACORDES[comp],bom=estilo.r;
  if(k===0){metal(a[0]-12,t,M*7.6,F2?.2:.17,mus.bus,F2?1500:800);if(comp===0)for(const[f,v,d]of[[1,.07,5],[2.76,.035,3],[5.4,.016,1.8]])voz('sine',hz(47)*f,t,.02,v,{at:.005,corte:6000,fim:d*.4});}
  const b=(F2?[.75,0,.3,.55,0,.6,.35,.45]:[.7,0,0,.42,0,0,.5,0])[k];if(b)tambao(t,b);if(F2||k%2===0)cello([a[0],a[0],a[0]+12,a[0],a[0]+7,a[0]+7,a[0]+6,a[0]+3][k]-12,t,M*.6,.1);
  if(k===0&&(F2||bom>=2))coro(a[2]+12,t,M*7,.03);if(bom>=3&&k===0&&comp%2===0){let p=t;for(const[m,d]of TEMA.slice(comp*2,comp*2+4)){cello(m,p,d*M*2.3,.055);p+=d*M*2.7;}}}
// ---------- o meteoro: o som acompanha a cena, inclusive na câmera lenta ----------
function ligaRonco(){const b=saidaPesada();if(!b||peso.ronco)return;const c=som.ctx,s=c.createBufferSource(),q=c.createBiquadFilter(),o=c.createOscillator(),o2=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),on=c.createGain(),v=c.createGain();s.buffer=som.ruido;s.loop=true;q.type='bandpass';q.Q.value=.6;q.frequency.value=120;o.type='sawtooth';o.frequency.value=32;o2.frequency.value=520;l.frequency.value=11;lg.gain.value=.22;on.gain.value=.5;v.gain.value=0;
  const o2n=c.createGain();o2n.gain.value=.04;s.connect(q);q.connect(v);o.connect(on);on.connect(v);o2.connect(o2n);o2n.connect(v);const tremulo=c.createGain();tremulo.gain.value=.8;l.connect(lg);lg.connect(tremulo.gain);v.connect(tremulo);tremulo.connect(b);for(const n of[s,o,o2,l])n.start();peso.ronco={v,q,o,o2,l,nos:[s,o,o2,l]};}
function afinaRonco(k,vol){const r=peso.ronco;if(!r)return;const a=som.ctx.currentTime;r.v.gain.setTargetAtTime(vol,a,vol?.12:.03);r.q.frequency.setTargetAtTime(110+k*k*1500,a,.1);r.o.frequency.setTargetAtTime(30+k*34,a,.1);r.o2.frequency.setTargetAtTime(900-k*640,a,.1);r.l.frequency.setTargetAtTime(7+k*17,a,.1);}
function paraRonco(){const r=peso.ronco;if(!r)return;peso.ronco=null;const a=som.ctx.currentTime;r.v.gain.setTargetAtTime(0,a,.03);for(const n of r.nos)n.stop(a+.4);}
const ficaSurdo=()=>hist.cena==='queda'&&hist.t>QUEDA.bate-PESO.surdo&&hist.t<QUEDA.bate+.12;
// estilhaços que se soltam antes do corpo principal: [sai, dura, para onde (px da vista, 0 a 1)]
const LASCAS=[[5.1,1.5,.12],[5.9,1.3,.94],[6.8,1.2,.3],[7.9,1.1,.86],[8.7,.9,.06]];
function passoPeso(dt){const cena=['queda','apaga','cabra','ergue'].includes(hist.cena)||(hist.cena==='desce'&&desc.t>=DS.tiro)||(hist.cena==='lava'&&b3.fase>0)?1:chefe.e?.est==='vira'?.5:0;cine.k=lerp(cine.k,cena,1-Math.pow(cena?.06:.02,dt));if(cine.k<.004)cine.k=0;vibraSempre(0,0);
  const mudo0=ficaSurdo();if(som.ctx&&mudo0!==peso.mudo){peso.mudo=mudo0;som.mestre.gain.setTargetAtTime(mudo0?.012:.5,som.ctx.currentTime,mudo0?.05:.015);}      // silêncio de verdade: abaixa tudo
  if(hist.cena!=='queda'){paraRonco();return;}const t=hist.t,Q=QUEDA;
  if(t>Q.mexe&&t<Q.bate){const k=(t-Q.mexe)/(Q.bate-Q.mexe),mudo=ficaSurdo();ligaRonco();afinaRonco(k,mudo?0:.05+k*k*.8);if(!mudo)vibraSempre(k*k*.75,.06+k*.45);
    if(k>.35)for(let i=0;i<2;i++)if(Math.random()<dt*50*k){const x=cam.x+rand(W);solta(x,chao(x)-1,rand(-8,8),rand(-70,-16)*k,rand(.6,1.5),['#b08a7c','#6a4a50','#3a2833'],{g:-22,s:rand()<.3?2:1});}}      // pedrinhas sobem do chão
  else if(peso.ronco)paraRonco();}
function desenhaLascas(cx,cy){if(hist.cena!=='queda')return;const[x0,y0]=estrelaNoMundo(cx,cy);LASCAS.forEach(([s,d,u],i)=>{const k=(hist.t-s)/d;if(k<=0||k>1.5)return;const x1=u*W,y1=chao(cx+x1)-16,a=Math.atan2(y1-y0,x1-x0),q=Math.min(1,k*k),x=lerp(x0,x1,q),y=lerp(y0,y1,q),L=Math.hypot(x1-x0,y1-y0)*Math.min(q,.34);
    if(k<1)for(let j=0;j<90;j++){const v=j/90;R(g,x-Math.cos(a)*L*v,y-Math.sin(a)*L*v,v<.2?3:v<.6?2:1,v<.2?3:v<.6?2:1,v<.1?'#ffffff':v<.35?'#ffd68c':v<.7?'#ff8a3d':'#7a2a1e');}else luz(x1,y1,90*(1.5-k)*2,'#ff9a45',(1.5-k)*1.6);});}
// a faixa de baixo encolhe quando a câmera abre, para não cobrir o chão
function desenhaFaixas(){if(cine.k<=0)return;const h=Math.round(PESO.faixa*cine.k),b=Math.round(h*Math.min(1,400/visao.vw));R(g,0,0,W,h,'#020104');R(g,0,H-b,W,b,'#020104');}
