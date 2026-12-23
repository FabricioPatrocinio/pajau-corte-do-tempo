// Guardar a espada: o prazer de terminar. Duas animações (pedido do usuário):
// seca  = fecha o combo se ele ficar parado; qualquer ação interrompe.
// calma e curta = o fim do corte final (bainha.js): sacode, gira, desliza devagar, para... e o clique parte os monstros.
'use strict';
// A frase dele (usuário): matar a besta é livrá-la do tormento de viver fazendo o mal. É a primeira da partida e a que mais volta; as outras só variam o mesmo sentido.
const PAZ=['DESCANSA. TU TAMBÉM.','ACABOU O TEU TORMENTO.','PRONTO. NÃO PRECISA MAIS FAZER O MAL.','DESCANSA. JÁ PASSOU.'],paz={ultima:-1};
function fraseDaPaz(){let i=0;if(paz.ultima===0&&Math.random()<.65||paz.ultima>0&&Math.random()<.15)do i=1+(Math.random()*(PAZ.length-1)|0);while(i===paz.ultima);paz.ultima=i;return PAZ[i];}
const GUA={seca:{gira:.17,entra:.22,clique:.44,fim:.56},calma:{saca:.2,sacode:.46,gira:1.12,entra:1.24,para:2.3,clique:2.72,fim:3.3},curta:{saca:0,sacode:.12,gira:.4,entra:.46,para:.86,clique:1,fim:1.25},raio:340,boca:16};
const gua={modo:'',t:0,de:0,foi:0,veu:0};
const haPerigo=()=>inimigos.some(e=>vivo(e)&&e.tipo!=='boneco'&&Math.abs(e.x-pj.x)<GUA.raio)||naArena()||lamentos.length>0;
function comecaGuarda(modo,de=.6){Object.assign(gua,{modo,t:0,de,foi:0});pj.est='guarda';pj.t=0;pj.combo=-1;for(const k in fila)fila[k]=0;if(modo!=='seca')pj.vx=0;}
// fim de combo: parado, guarda com gesto; andando, só o encaixe
function terminaCombo(ang){if(!eixo()&&apoiado()&&!hist.trava&&pj.hp>0)comecaGuarda('seca',ang);else encaixa(.6);}
function passoGuarda(dt){gua.veu=clamp(gua.veu+(pj.est==='guarda'&&gua.modo==='calma'&&gua.t<GUA.calma.clique?dt*2.4:-dt*3.5),0,1);
  if(pj.est!=='guarda')return;const C=GUA[gua.modo],calma=gua.modo!=='seca',lenta=gua.modo==='calma';gua.t+=dt;const t=gua.t,uma=(n,q,f)=>{if(gua.foi<n&&t>=q){gua.foi=n;f();}};
  pj.vx*=Math.pow(.0005,dt);
  if(!bai.fase&&(eixo()||fila.golpe>0||fila.esquiva>0||fila.pulo>0||fila.defesa>0||fila.lamina>0||!apoiado())){const segue=pj.combo>=0&&fila.golpe>0;if(segue)pj.esp=laminaGuarda()?.e??IAI.bainha;if(gua.foi<9&&!segue)encaixa(.5);pj.est='livre';return;}
  if(calma){fila.lamina=0;
    uma(1,0,()=>{sfx.sacaCalma();for(let i=0;i<8;i++)solta(...ancora('s'),pj.f*rand(20,90),rand(-60,0),rand(.15,.4),ROXO_A,{risco:1});});
    uma(2,C.saca+.1,()=>{toca('golpe',.4,.8);const[x,y]=pontaGuarda();for(let i=0;i<16;i++)solta(x,y,pj.f*rand(40,210),rand(-50,60),rand(.3,.7),['#4a2a66','#1c1030','#08060e'],{g:420,s:2});sopraCapim(pj.x+pj.f*40,60,pj.f*4);});
    uma(3,C.sacode+.08,()=>toca('corre',.22,.75));uma(4,C.gira+.04,()=>sfx.desliza(C.para-C.gira,1));if(lenta)uma(5,C.clique-1.25,()=>fala(fraseDaPaz()));
    if(t>C.entra&&t<C.para&&Math.random()<dt*40)solta(...ancora('s'),rand(-14,14),rand(-46,-12),rand(.2,.5),ROXO_A,{g:-10});
    uma(9,C.clique,()=>{parteTodos();encaixa(lenta?1.5:1.1,lenta);if(!lenta)return;pj.guarda=4;fx.ondas.push({x:pj.x,y:chao(pj.x),r:150,l:1,L:1,c:'#c9a6ff'});sopraCapim(pj.x,260,9);sopraCapim(pj.x-60,200,-9);});}
  else{uma(1,C.gira,()=>sfx.desliza(.2,.6));uma(9,C.clique,()=>encaixa(.9));}
  if(t>=C.fim)pj.est='livre';}
// corpo da guarda: ver GUARDA em ferramentas/desenhar_pajau.py
function quadroGuarda(){const C=GUA[gua.modo],t=gua.t,p=(a,b,q0,n)=>q0+Math.min(n-1,Math.max(0,(t-a)/Math.max(.001,b-a)*n|0));
  return['Guarda',t<(C.sacode||0)?p(0,C.sacode,0,3):t<C.gira?p(C.sacode||0,C.gira,3,4):t<C.entra?p(C.gira,C.entra,7,2):t<C.clique?p(C.entra,C.para||C.clique,9,4):p(C.clique,C.fim,13,3)];}
function pontaGuarda(){const l=laminaGuarda();return l?[l.m[0]+Math.cos(l.e)*l.L*pj.f,l.m[1]+Math.sin(l.e)*l.L]:ancora('s');}
function laminaGuarda(){const C=GUA[gua.modo],t=gua.t,f=pj.f,y=peY(),an=IAI.bainha,[bx,by]=bocaBainha(),calma=gua.modo!=='seca';if(t>=C.clique)return null;
  const mao=maoDe,junto=d=>[bx-f*Math.cos(an)*d,by-Math.sin(an)*d],para=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
  let ini=calma?gua.de:perto2(gua.de,an),t0=0;
  if(calma){if(t<C.saca){const k=outCubic(t/C.saca),e=lerp(an,5.5,k);return{e,m:para(junto(6),mao(e),k),L:lerp(8,LAMINA,k)};}        // sai de baixo para cima
    if(t<C.sacode){const k=outCubic((t-C.saca)/(C.sacode-C.saca)),e=lerp(5.5,TAU+.5,k);return{e,m:mao(e),L:LAMINA};}
    ini=TAU+.5;t0=C.sacode;}
  if(t<C.gira){const k=smooth((t-t0)/(C.gira-t0)),e=lerp(ini,calma?an+(ini>TAU?0:TAU):an,k);return{e,m:para(mao(e),junto(GUA.boca),smooth((k-.45)/.55)),L:LAMINA};}
  if(t<C.entra)return{e:an,m:junto(GUA.boca),L:lerp(LAMINA,GUA.boca,(t-C.gira)/(C.entra-C.gira))};
  const fim=calma?C.para:C.clique,resto=calma?5:0,k=clamp((t-C.entra)/(fim-C.entra),0,1),d=lerp(GUA.boca,resto,calma?smooth(k):k*k);return{e:an,m:junto(d),L:Math.max(3,d)};}
function desenhaGuarda(cx){if(pj.est==='guarda'&&gua.modo!=='seca'){const C=GUA[gua.modo],t=gua.t,[x,y]=ancora('s');if(t>C.entra&&t<C.clique){const k=t<C.para?.35+.2*Math.sin(t*20):.2;luz(x-cx,y,16,'#b48aff',k);riscoFino(x-cx,y,0,4,1,'#ffffff','#c9b4ff');}
    if(t>=C.clique){const k=clamp((t-C.clique)/.4,0,1);luz(x-cx,y,60*(1-k),'#e6d4ff',1-k);riscoFino(x-cx,y,-.12*pj.f,90*outCubic(k),2.4*(1-k),'#ffffff','#b48aff');}}}
function desenhaGuardaTela(){if(gua.veu>0){const h=Math.round(20*smooth(gua.veu));R(g,0,0,W,h,'#030206');R(g,0,H-h,W,h,'#030206');}}
// ---------- som: aço, madeira e uma sala que responde ----------
function sala(){const c=som.ctx;if(som.sala)return som.sala;const n=c.sampleRate*2.2|0,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.6);}const v=c.createConvolver(),q=c.createGain();v.buffer=b;q.gain.value=.5;v.connect(q);q.connect(canal('efeitos',som.mestre));return som.sala=v;}
const temSom=()=>som.ctx&&som.ligado;
// parcial de metal: frequências que não são múltiplas, é isso que soa a lâmina e não a sino
function aco(base,vol,dur,at=0){if(!temSom())return;const c=som.ctx,t=c.currentTime+at;[[1,1,1],[2.76,.55,.7],[5.4,.3,.45],[8.93,.16,.28]].forEach(([r,v,d])=>{const o=c.createOscillator(),n=c.createGain();o.frequency.value=base*r*(1+(Math.random()-.5)*.004);n.gain.setValueAtTime(.0001,t);n.gain.exponentialRampToValueAtTime(vol*v,t+.004);n.gain.exponentialRampToValueAtTime(.0001,t+dur*d);o.connect(n);n.connect(canal('efeitos',som.mestre));n.connect(sala());o.start(t);o.stop(t+dur*d+.05);});}
// aço raspando na boca da bainha: ruído em duas ressonâncias que sobem, com grão que desacelera junto com a mão
function raspa(dur,vol){if(!temSom())return;const c=som.ctx,t=c.currentTime,b=c.createBufferSource(),env=c.createGain(),lfo=c.createOscillator(),lg=c.createGain();b.buffer=som.ruido;b.loop=true;env.gain.setValueAtTime(.0001,t);env.gain.linearRampToValueAtTime(vol,t+dur*.2);env.gain.linearRampToValueAtTime(vol*.55,t+dur*.8);env.gain.linearRampToValueAtTime(.0001,t+dur);
  for(const[f0,f1,q,v]of[[1900,3300,9,1],[4300,6900,14,.7],[900,1250,5,.35]]){const f=c.createBiquadFilter(),n=c.createGain();f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);n.gain.value=v*2.4;b.connect(f);f.connect(n);n.connect(env);}
  lfo.type='triangle';lfo.frequency.setValueAtTime(74,t);lfo.frequency.linearRampToValueAtTime(22,t+dur);lg.gain.value=vol*.3;lfo.connect(lg);lg.connect(env.gain);lfo.start(t);lfo.stop(t+dur);env.connect(canal('efeitos',som.mestre));env.connect(sala());b.start(t);b.stop(t+dur+.05);}
Object.assign(sfx,{
  desliza:(dur=.16,f=.55)=>raspa(dur,.16*f),
  sacaCalma:()=>{raspa(.2,.14);aco(1480,.05,1.1,.04);},
  // "tchk... clac": a trava de metal entra, a guarda bate na madeira logo depois, um grave curto dá o peso
  encaixa:(f=1,calma=false)=>{chiado(.012,.5*f,'highpass',6200,4200);tom('square',2900,2100,.012,.07*f);tom('triangle',410,230,.055,.42*f,.026);tom('sine',760,610,.04,.2*f,.026);chiado(.022,.3*f,'bandpass',1500,700,.026);tom('sine',104,52,.16,.34*f,.028);aco(calma?1180:1560,(calma?.075:.03)*f,calma?2.8:.8,.03);if(calma){tom('sine',58,34,.7,.4,.03);aco(590,.03,3.2,.05);}}});
