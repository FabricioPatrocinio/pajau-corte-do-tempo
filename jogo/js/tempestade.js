// Som da tempestade: trovão com eco de serra e chuva em três camadas. O desenho da chuva e dos raios fica em clima.js.
// Distância manda em tudo: raio perto estala logo e forte; raio longe demora, só ronca e ecoa mais.
'use strict';
const TROVAO={atraso:.35,porLonge:3.1,estalo:.62,volume:1.15,eco:.95};      // atraso em s; estalo = a partir de que força ele racha antes de roncar
const CHUVA={leito:.3,corpo:.14,fio:.045,pingos:13,rajada:1.5};                // volumes das camadas, pingos por segundo, reforço depois de raio perto
const tempo={bus:null,rajada:0};

function montaTempestade(){const c=som.ctx,t=tempo;t.bus=c.createGain();t.filtro=c.createBiquadFilter();t.filtro.type='lowpass';t.filtro.frequency.value=14000;
  const lim=c.createDynamicsCompressor();lim.threshold.value=-12;lim.ratio.value=8;lim.attack.value=.004;lim.release.value=.3;t.bus.connect(t.filtro);t.filtro.connect(lim);lim.connect(som.mestre);
  // eco: o som bate em quatro serras e volta cada vez mais tarde, mais fraco e mais escuro
  const sr=c.sampleRate,n=sr*5.5|0,b=c.createBuffer(2,n,sr),serras=[[.46,.8],[.98,.6],[1.75,.55],[2.8,.42]];
  for(let k=0;k<2;k++){const d=b.getChannelData(k);let y=0;for(let i=0;i<n;i++){const s=i/sr,ab=.3*Math.exp(-s*2.6);let e=.14*Math.exp(-s*.8);for(const[q,v]of serras){const u=s-q*(k?1.05:.96);if(u>0&&u<.9)e+=v*Math.exp(-u*9)*Math.min(1,u*60);}y+=(Math.random()*2-1-y)*(ab+.018);d[i]=y*e*Math.min(1,(n-i)/sr)/Math.sqrt(ab+.018);}}
  t.eco=c.createConvolver();t.eco.buffer=b;t.eco.connect(t.bus);
  t.chuva=c.createGain();t.chuva.gain.value=0;t.chuva.connect(canal('ambiente',t.filtro));
  for(const[tipo,f,Q,v,vel]of[['lowpass',520,.3,CHUVA.leito,.7],['bandpass',1900,.4,CHUVA.corpo,1],['highpass',6200,.3,CHUVA.fio,1.3]]){const s=c.createBufferSource(),q=c.createBiquadFilter(),g1=c.createGain();s.buffer=som.ruido;s.loop=true;s.playbackRate.value=vel;q.type=tipo;q.frequency.value=f;q.Q.value=Q;g1.gain.value=v;s.connect(q);q.connect(g1);g1.connect(t.chuva);s.start(0,Math.random()*1.5);}}
function lado(p){const q=som.ctx.createStereoPanner();q.pan.value=clamp(p,-1,1);return q;}

// f: 1 = em cima dele, .2 = no horizonte. p: lado em que o raio caiu (-1 a 1). at: daqui a quantos segundos.
sfx.trovao=(f=1,p=0,at=0)=>{const c=som.ctx;if(!c||!som.ligado||!tempo.bus)return;const t=c.currentTime+at,seco=c.createGain(),manda=c.createGain(),pan=lado(p*.75);
  seco.gain.value=TROVAO.volume*f;manda.gain.value=TROVAO.eco*(.35+f*.65);pan.connect(seco);seco.connect(canal('ambiente',tempo.bus));pan.connect(manda);manda.connect(canal('ambiente',tempo.eco));
  const ruido=(quando,dur,vel)=>{const s=c.createBufferSource();s.buffer=som.ruido;s.loop=true;s.playbackRate.value=vel;s.start(quando,Math.random()*1.5);s.stop(quando+dur);return s;};
  // estalo: rajada de estouros secos e irregulares, o ar rasgando
  if(f>TROVAO.estalo)for(let i=0,u=0;i<7;i++){const s=ruido(t+u,.3,1.2),q=c.createBiquadFilter(),n=c.createGain(),v=(i?rand(.25,.7):1)*(f-.35);q.type='bandpass';q.frequency.value=rand(900,3400);q.Q.value=.5;n.gain.setValueAtTime(.0001,t+u);n.gain.exponentialRampToValueAtTime(v,t+u+.003);n.gain.exponentialRampToValueAtTime(.0001,t+u+rand(.06,.22));s.connect(q);q.connect(n);n.connect(pan);u+=rand(.02,.11);}
  // ronco: volume sobe e desce ao acaso, como trovão de verdade, e vai ficando mais grave
  const dur=3.4+(1-f)*2.4,N=72,sobe=lerp(.75,.03,smooth((f-.3)/.6)),curva=new Float32Array(N),ondas=Array.from({length:6},()=>[rand(0,.7)*dur,rand(.12,.4),rand(.3,.8)]);
  for(let i=0;i<N;i++){const s=i/(N-1)*dur;let v=.4;for(const[q,l,a]of ondas)v+=a*Math.exp(-(((s-q)/l)**2));curva[i]=i===N-1?0:v*Math.min(1,s/sobe+.02)*Math.exp(-s*1.05)*Math.min(1,(dur-s)/.6);}
  const r=ruido(t,dur,.55),q=c.createBiquadFilter(),n=c.createGain();q.type='lowpass';q.frequency.setValueAtTime(170+f*f*900,t);q.frequency.exponentialRampToValueAtTime(75,t+dur*.8);q.Q.value=.6;n.gain.value=0;n.gain.setValueCurveAtTime(curva,t,dur);r.connect(q);q.connect(n);n.connect(pan);
  const o=c.createOscillator(),on=c.createGain();o.frequency.setValueAtTime(54,t);o.frequency.exponentialRampToValueAtTime(27,t+1.6);on.gain.setValueAtTime(.0001,t);on.gain.exponentialRampToValueAtTime(.4*f,t+sobe+.03);on.gain.exponentialRampToValueAtTime(.0001,t+2.2);o.connect(on);on.connect(pan);o.start(t);o.stop(t+2.3);
  if(f>.8)tempo.rajada=1;};

// pingo solto, perto do ouvido
function pingo(){const c=som.ctx,t=c.currentTime,o=c.createOscillator(),n=c.createGain(),p=lado(rand(-.9,.9)),f=rand(700,2300);o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.5,t+.025);n.gain.setValueAtTime(rand(.008,.03),t);n.gain.exponentialRampToValueAtTime(.0001,t+rand(.025,.06));o.connect(n);n.connect(p);p.connect(tempo.chuva);o.start(t);o.stop(t+.07);}
// k = chuva na tela. Na ult o mundo para: a chuva some e o trovão que ecoava fica abafado.
function somTempestade(dt,k,parado){const c=som.ctx,q=tempo;if(!c||!q.bus)return;q.rajada=Math.max(0,q.rajada-dt/5);const a=c.currentTime,v=.84+.16*Math.sin(amb.t*.37)*Math.sin(amb.t*.13+1);
  q.chuva.gain.setTargetAtTime(som.ligado&&!parado?k*v*(1+(CHUVA.rajada-1)*q.rajada):0,a,parado?.05:.35);q.filtro.frequency.setTargetAtTime(parado?220:14000,a,parado?.06:.3);if(!parado&&k>.1&&Math.random()<CHUVA.pingos*k*dt)pingo();}
