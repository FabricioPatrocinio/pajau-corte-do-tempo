// Som: arquivos para lâmina e música, síntese (Web Audio, herdada da V10) para vento, grilos, passos e graves.
'use strict';
const som={ligado:true,musicaOn:true,iniciado:false,banco:{},golpe:null,ctx:null};
for(const[n,f]of Object.entries({golpe:'blade-swing',lanca:'blade-throw',impacto:'blade-impact',divide:'blade-split',saque:'sword-01-audione',corre:'sword-whizz-velcronator'})){const a=new Audio('../assets/audio/'+f+'.mp3');a.preload='auto';som.banco[n]=a;}
som.musica=new Audio('../assets/audio/music-sertao.ogg');som.musica.loop=true;som.musica.volume=0;
function iniciaSom(){if(som.iniciado)return;som.iniciado=true;if(som.musicaOn)som.musica.play().catch(()=>{});
  try{const c=som.ctx=new(window.AudioContext||window.webkitAudioContext)(),m=som.mestre=c.createGain();m.gain.value=.5;m.connect(c.destination);
    const b=som.ruido=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const v=c.createBufferSource(),f=c.createBiquadFilter(),gn=c.createGain(),lfo=c.createOscillator(),lg=c.createGain();v.buffer=b;v.loop=true;f.type='lowpass';f.frequency.value=430;gn.gain.value=.05;lfo.frequency.value=.11;lg.gain.value=.028;lfo.connect(lg);lg.connect(gn.gain);v.connect(f);f.connect(gn);gn.connect(m);v.start();lfo.start();
    const cs=c.createBufferSource(),cf=c.createBiquadFilter(),cg=som.chuva=c.createGain();cs.buffer=b;cs.loop=true;cs.playbackRate.value=1.3;cf.type='bandpass';cf.frequency.value=3400;cf.Q.value=.35;cg.gain.value=0;cs.connect(cf);cf.connect(cg);cg.connect(m);cs.start();montaMusica();}catch(_){som.ctx=null;}}
// Só um golpe de lâmina por vez (decisão da V12); impactos podem somar.
function toca(n,vol=.7,vel=1){if(!som.iniciado||!som.ligado)return;const c=som.banco[n].cloneNode();c.volume=vol;c.playbackRate=vel*rand(.94,1.07);if(n==='golpe'||n==='lanca'||n==='corre'){if(som.golpe)som.golpe.pause();som.golpe=c;}c.play().catch(()=>{});}
function tom(tipo,f0,f1,dur,pico,at=0){const c=som.ctx;if(!c||!som.ligado)return;const t=c.currentTime+at,o=c.createOscillator(),n=c.createGain();o.type=tipo;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);n.gain.setValueAtTime(.0001,t);n.gain.exponentialRampToValueAtTime(pico,t+.008);n.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(n);n.connect(som.mestre);o.start(t);o.stop(t+dur+.05);}
function chiado(dur,pico,tipo,f0,f1,at=0){const c=som.ctx;if(!c||!som.ligado)return;const t=c.currentTime+at,b=c.createBufferSource(),f=c.createBiquadFilter(),n=c.createGain();b.buffer=som.ruido;b.loop=true;f.type=tipo;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);n.gain.setValueAtTime(.0001,t);n.gain.exponentialRampToValueAtTime(pico,t+.01);n.gain.exponentialRampToValueAtTime(.0001,t+dur);b.connect(f);f.connect(n);n.connect(som.mestre);b.start(t);b.stop(t+dur+.05);}
const sfx={passo:()=>chiado(.05,.07,'lowpass',700,300),pulo:()=>chiado(.13,.12,'bandpass',500,1500),pouso:()=>chiado(.1,.2,'lowpass',500,120),
  // teleporte: o ar é sugado (some) e um fio de metal responde quando ele volta (surge)
  some:()=>{chiado(.11,.5,'bandpass',900,7200);tom('sine',240,1500,.1,.2);tom('sine',130,44,.16,.35);},
  surge:()=>{chiado(.09,.42,'bandpass',6800,1100);tom('sine',1500,120,.12,.2);[[2217,.1,.4],[3322,.06,.32],[4986,.035,.24]].forEach(([f,p,d])=>tom('sine',f,f*.992,d,p,.015));},
  peso:()=>{tom('sine',130,38,.28,.5);chiado(.12,.22,'lowpass',1800,200);},
  aviso:()=>{tom('triangle',1480,1980,.13,.07);},rosnado:()=>{tom('sawtooth',92,58,.3,.1);},dor:()=>{tom('square',210,70,.2,.1);chiado(.12,.2,'lowpass',1200,200);},
  nivel:n=>{tom('sine',300+n*150,620+n*220,.3,.14);tom('triangle',1200+n*300,1300+n*300,.5,.04);},parar:()=>{tom('sine',180,42,1.1,.4);chiado(.5,.2,'lowpass',2800,180);},
  embainha:()=>{chiado(.05,.5,'bandpass',2500,1800);tom('square',1300,900,.05,.05);},estoura:()=>{tom('sine',95,28,.9,.7);chiado(.7,.45,'lowpass',2200,80);[1850,2780,3710].forEach((f,i)=>tom('sine',f,f*.97,.8-i*.15,.05));}};
Object.assign(sfx,{
  // aço contra aço: parciais inarmônicas longas, estalo e um grave. Só toca no Corte do Instante.
  instante:()=>{chiado(.04,.9,'highpass',6000,3000);[[1187,.2,1.7],[1871,.16,1.5],[2643,.13,1.2],[3967,.09,.9],[5410,.05,.6]].forEach(([f,p,d])=>{tom('sine',f,f*.995,d,p);tom('sine',f*1.007,f,d*.8,p*.5);});tom('sine',160,30,.7,.7,.03);chiado(.5,.3,'bandpass',5200,500,.05);},
  perfeita:()=>{[1568,2349,3520].forEach((f,i)=>tom('triangle',f,f*.99,.5-i*.1,.11));chiado(.05,.4,'highpass',4500,2500);},bloqueia:()=>{tom('square',420,180,.09,.1);tom('triangle',900,640,.16,.1);chiado(.06,.35,'bandpass',2200,1200);},
  selo:n=>{tom('sawtooth',70+n*18,34,.5,.2);tom('sine',420+n*160,90,.4,.16);chiado(.35,.28,'bandpass',900+n*500,3800);},brilho:()=>{tom('sine',1760,1780,.35,.14);tom('sine',2637,2650,.45,.1,.03);},falha:()=>tom('square',190,90,.14,.06),
  // trovão: f perto de 1 estala antes de roncar; longe só ronca
  trovao:f=>{if(f>.8)chiado(.16,.4*f,'highpass',2600,700);chiado(2.6,.5*f,'lowpass',260+f*260,45,.04);chiado(1.5,.35*f,'lowpass',150,50,.5);tom('sine',58,26,1.6,.4*f,.03);},
  terra:()=>{chiado(2.4,.55,'lowpass',90,420);tom('sine',34,62,2.2,.4);for(let i=0;i<6;i++)chiado(.07,.3,'bandpass',rand(500,1200),240,.2+i*rand(.22,.36));},
  vento:()=>{chiado(1.5,.3,'bandpass',300,1500);chiado(1.2,.16,'bandpass',1800,600,.4);},
  pulso:()=>{tom('sine',64,36,.16,.5);tom('sine',58,32,.2,.4,.2);tom('sine',1320,1290,.9,.018,.05);},
  // bainha: o aço raspa (desliza) e a guarda bate na madeira (encaixa)
  desliza:()=>{chiado(.15,.2,'bandpass',2300,6200);tom('sine',2400,3900,.14,.02);},encaixa:(f=1)=>{chiado(.018,.7*f,'highpass',5200,3000);tom('square',2100,1500,.03,.09*f);tom('triangle',520,330,.07,.28*f,.004);tom('sine',3150,3110,.28,.05*f,.006);},
  corteV:()=>{tom('sawtooth',300,60,.16,.12);chiado(.16,.3,'bandpass',5200,900);},
  fruto:()=>[660,880,1320].forEach((f,i)=>tom('triangle',f,f,.2,.09,i*.06)),papel:()=>{chiado(.18,.16,'highpass',2600,5200);tom('triangle',990,1180,.3,.06,.08);},
  sino:()=>[196,392,466,588,784].forEach((f,i)=>tom('sine',f,f*.995,3.2-i*.45,.13-i*.018))});
function somChuva(k){if(som.chuva)som.chuva.gain.value=lerp(som.chuva.gain.value,som.ligado?k*.06:0,.08);}
let grilo=2;function passoSom(dt){grilo-=dt;if(grilo<=0){grilo=rand(.9,3.2);const f=rand(3900,4700);for(let i=0;i<3;i++)tom('sine',f,f*.99,.045,.011,i*.07);}}
aoApertar.push(c=>{iniciaSom();if(c==='KeyM'){som.musicaOn=!som.musicaOn;som.musicaOn?som.musica.play().catch(()=>{}):som.musica.pause();}});
