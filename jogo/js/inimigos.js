// Inimigos de sombra. Todo ataque tem aviso legível antes do dano; só um deles ataca por vez.
'use strict';
const TIPOS={
  boneco:{hp:10,vel:0,perto:0,corpo:9,alt:22,aviso:9,ativo:0,rec:0,espera:[9,9]},
  lobo:{hp:4,vel:72,perto:64,corpo:28,alt:24,aviso:.46,ativo:.36,rec:.65,espera:[.2,.7]},
  cangaceiro:{hp:6,vel:44,perto:56,corpo:14,alt:30,aviso:.54,ativo:.2,rec:.6,espera:[.25,.8]}};
// Nada de inimigo antes da igreja: o começo é para aprender (pedido do usuário).
const ORIGEM=[['lobo',2180],['lobo',2270],['cangaceiro',2330],['lobo',2385],['lobo',2570],['cangaceiro',2690],['lobo',2800],['cangaceiro',2960],['lobo',3040],['cangaceiro',3180],['lobo',3290],['cangaceiro',3370],
  ['lobo',5130],['cangaceiro',5420],['penitente',5640],['penitente',5930],['lobo',5990],['carpideira',6420],['lobo',6480],['carpideira',6600],['penitente',6680],['cangaceiro',7000],['carpideira',7160],['lobo',7240],['penitente',7330],['lobo',7480],['carpideira',7540],['cangaceiro',7650]];
const inimigos=[],PASSOS={};                                // PASSOS: tipo novo que anda do seu jeito se registra aqui
function nasce(tipo,x0){const T=TIPOS[tipo];return{tipo,T,x0,x:x0,z:0,vx:0,vz:0,f:-1,hp:T.hp,est:'livre',t:rand(1),esp:rand(.3,1),bateu:false,branco:0,barra:0,corte:0,ang:0};}
function povoa(){inimigos.length=0;const daqui=x=>capDe(x)===hist.cap;for(const[t,x]of ORIGEM)if(daqui(x))inimigos.push(nasce(t,x));for(const[x,guarda]of ESPANTALHOS)if(daqui(x))inimigos.push(Object.assign(nasce('boneco',x),{guarda,t:9}));}
const vivo=e=>e.est!=='morto';
const meioY=e=>chao(e.x)-e.z-e.T.alt;
function fere(e,{dano=1,dir=1,ang=0,kb=90,sobe=0,forca=1,mudo=false,para=.055,vento=false}={}){if(!vivo(e))return false;if(e.T.chefe)return fereChefe(e,{dano,dir,ang,forca,mudo,para});
  if(aparaPorta(e,dir,forca,ang))return false;if(dano>0&&!vento&&e.tipo!=='boneco')dano=Math.max(dano,e.T.hp/2);      /* dois golpes matam qualquer inimigo comum (usuário, 2026-12-19) */e.hp-=dano;if(e.tipo!=='boneco'&&!mudo)ganhaFome(golpeAtual());e.branco=.06;e.barra=2.4;e.ang=ang;const y=meioY(e);impacto(e.x,y,dir>0?ang:Math.PI-ang,forca);
  if(!mudo)toca('impacto',.75);sfx.peso();bate(para,1.5+forca,dir);somaEstilo(10+forca*6);
  if(e.tipo==='boneco'){bateEspantalho(e,dir);return true;}
  if(e.hp<=0){e.est='morto';e.t=0;e.vx=dir*30;e.dir=dir;if(!e.final&&!e.partido)parteCorpo(e);toca('divide',.8);bate(ultAtiva()?0:para+.06,4,dir);somaEstilo(18);}
  else{const firme=(e.tipo==='cangaceiro'||e.T.firme)&&e.est==='aviso'&&e.t>.38&&forca<2;          // golpe leve tarde demais não cancela o cangaceiro
    e.vx=dir*kb;if(sobe){e.vz=sobe;e.z=Math.max(e.z,.1);}if(!firme){e.est='dor';e.t=0;}}
  return true;}
function passoInimigos(dt){if(tempoParado()){for(const e of inimigos)e.branco=Math.max(0,e.branco-dt);return;}                 // no corte final o mundo segura a respiração
  const ocupado=inimigos.some(e=>e.est==='aviso'||e.est==='ataca');let vez=!ocupado;
  for(const e of inimigos){const T=e.T;e.t+=dt;e.branco=Math.max(0,e.branco-dt);e.barra=Math.max(0,e.barra-dt);if(e.tipo==='boneco'||e.marca)continue;if(e.T.chefe){passoChefe(e,dt);continue;}
    if(e.est==='morto'){e.x+=e.vx*dt;e.vx*=Math.pow(.05,dt);if(e.t<.9&&e.T.frio){if(Math.random()<dt*40)solta(e.x+rand(-T.corpo,T.corpo),chao(e.x)-e.z-rand(T.alt*2),rand(-60,60),rand(-90,-10),rand(.2,.6),FAISCA,{g:300,risco:1});}else if(e.t<.9&&Math.random()<dt*70)solta(e.x+rand(-T.corpo,T.corpo),chao(e.x)-rand(T.alt*2),rand(-14,14),rand(-50,-12),rand(.5,1.1),['#6a4fa6','#33254f','#100b1c'],{g:-20,s:rand()<.5?3:2,onda:14});
      continue;}
    if(PASSOS[e.tipo]){PASSOS[e.tipo](e,dt);continue;}if(e.tipo==='carpideira'){passoCarpideira(e,dt);continue;}if(passoMedo(e,dt))continue;bateNaPorta(e,dt);
    const dx=pj.x-e.x,ad=Math.abs(dx),visto=ad<(e.vigia?140:230)&&pj.hp>0&&pj.z-e.z<92&&!emConversa();
    if(e.z>0||e.vz>0){e.z+=e.vz*dt;e.vz-=760*dt;if(e.z<=0){e.z=0;e.vz=0;poeira(e.x,chao(e.x),4);}}
    if(e.est==='livre'){const alvo=visto?dx-Math.sign(dx)*(vez?T.perto*.8:104):e.x0-e.x;e.esp-=dt;if(visto){const f=dx<0?-1:1;if(e.tipo!=='penitente'||f===e.f)e.vira=0;else e.vira=(e.vira||0)+dt;if(e.tipo!=='penitente'||e.vira>.75)e.f=f;}
      const anda=Math.abs(alvo)>8;if(anda){const s=Math.sign(alvo);e.vx=lerp(e.vx,s*T.vel*(visto?1:e.vigia?1.1:.5),dt*7);if(!visto)e.f=s;}else e.vx*=Math.pow(.001,dt);
      e.anda=anda;if(visto&&vez&&(e.tipo!=='penitente'||dx*e.f>0)&&ad<T.perto&&e.esp<=0&&e.z===0){e.est='aviso';e.t=0;e.vx=-e.f*22;vez=false;e.tipo==='lobo'?sfx.rosnado():sfx.aviso();}}
    else if(e.est==='aviso'){e.vx*=Math.pow(.01,dt);if(e.t<T.aviso*.6&&e.tipo!=='penitente')e.f=dx<0?-1:1;if(e.t>=T.aviso){e.est='ataca';e.t=0;e.bateu=false;
        if(e.tipo==='lobo'){e.vx=e.f*250;e.vz=118;e.z=.1;toca('corre',.28,.8);}else{e.vx=e.f*120;toca('corre',.4,.72);arco({ref:e,dx:4,dy:-25,rx:54,ry:30,rot:-.25,a0:1.5,a1:-2.1,e:.36,L:.26,f:e.f,cor:TOM.sombra});}}}
    else if(e.est==='ataca'){if(e.tipo!=='lobo')e.vx*=Math.pow(.004,dt);const frente=dx*e.f,alc=e.tipo==='lobo'?40:60;
      if(!e.bateu&&frente>-12&&frente<alc&&Math.abs(pj.z-e.z)<(e.tipo==='lobo'?34:44)&&e.t<T.ativo){const r=fereHeroi(e.f,e);if(!vivo(e))continue;e.bateu=r;if(r)e.vx*=.2;if(e.est!=='ataca')continue;}
      if(e.t>=T.ativo&&e.z===0){e.est='rec';e.t=0;}}
    else if(e.est==='rec'){e.vx*=Math.pow(.002,dt);if(e.t>=T.rec)solto(e);}
    else if(e.est==='dor'){e.vx*=Math.pow(.02,dt);if(e.t>=(e.tonto||.3)&&e.z===0){e.tonto=0;solto(e);}}
    const preso=!hist.igreja;e.x=clamp(e.x+e.vx*dt,preso&&e.x0>BARREIRA?BARREIRA+30:24,preso&&e.x0<BARREIRA?BARREIRA-30:margem.b-(hist.cap>1?60:130));
    for(const o of inimigos)if(o!==e&&o.tipo!=='boneco'&&vivo(o)&&Math.abs(o.x-e.x)<26)e.x+=(e.x<o.x?-1:1)*22*dt;                     // não empilham
    if(Math.random()<dt*9)solta(e.x-e.f*rand(T.corpo),chao(e.x)-e.z-rand(8,T.alt*1.7),rand(-8,8)-e.f*8,rand(-26,-8),rand(.4,.9),['#4b3d72','#1c162d'],{g:-8,s:2,onda:10});}}
function solto(e){e.est='livre';e.t=0;e.esp=rand(...e.T.espera);}
function quadroInimigo(e){if(e.tipo==='lobo'){if(e.est==='aviso')return['Barking',Math.min(4,e.t*12|0)];if(e.est==='ataca')return['Attack',Math.min(5,1+(e.t*14|0))];if(e.est==='dor'||e.est==='morto')return['Attack',3];if(e.est==='rec')return['Attack',7];return e.anda?['Run',(e.t*12|0)%10]:['Barking',0];}
  if(e.est==='aviso')return['Attack1',Math.min(3,e.t*9|0)];if(e.est==='ataca')return['Attack1',4];if(e.est==='rec')return['Attack1',e.t<.3?5:2];if(e.est==='dor')return['Take Hit',1];if(e.est==='morto')return['Take Hit',1];return e.anda?['Run',(e.t*9|0)%8]:['Idle',(e.t*7|0)%8];}
const[cvE,qE]=novo(160,120);
const T0=e=>e.T.corpo*.8;
function desenhaInimigos(cx){for(const e of inimigos){if(e.x<cx-90||e.x>cx+W+90)continue;const x=e.x-cx,y=Math.round(chao(e.x)-e.z);if(e.tipo==='boneco'){desenhaBoneco(e,x,y);continue;}if(e.T.chefe){desenhaChefe(e,cx);continue;}const[an,q]=quadroInimigo(e);
  if(e.est==='morto'){const TF=e.final||e.partido?1.5:.95;if(e.t>TF)continue;const k=e.t/TF,a=e.dir>0?e.ang:Math.PI-e.ang,ux=Math.cos(a),uy=Math.sin(a),s=e.partido?smooth(k*1.15)*24:outCubic(k)*11;      // corpo partido pelo corte
    qE.clearRect(0,0,160,120);if(CORPO[e.tipo])CORPO[e.tipo](qE,e,80,100,e.t<.06?'#ffffff':null);else desenhaQuadro(e.tipo,an,q,80,100,e.f,qE,e.t<.06?'#ffffff':null);if(e.final){desenhaFinal(e,x,y,k);continue;}const px=80,py=100-e.T.alt;
    for(const l of[-1,1]){g.save();g.translate(Math.round(x-80-uy*l*s+ux*l*s*.5),Math.round(y-100+ux*l*s+uy*l*s*.5+(l>0?0:k*k*8)));g.beginPath();g.moveTo(px-ux*200,py-uy*200);g.lineTo(px+ux*200,py+uy*200);g.lineTo(px+ux*200-uy*l*200,py+uy*200+ux*l*200);g.lineTo(px-ux*200-uy*l*200,py-uy*200+ux*l*200);g.closePath();g.clip();g.globalAlpha=1-smooth((k-.35)/.65);g.drawImage(cvE,0,0);g.restore();}continue;}
  const treme=e.branco>0||e.medo>0&&e.est==='livre'?(Math.random()<.5?-1:1):0;R(g,x-e.T.corpo*.8,chao(e.x)+1,e.T.corpo*1.6,2,'#0b0711');
  if(CORPO[e.tipo])CORPO[e.tipo](g,e,x+treme,y,e.branco>0?'#d9c8ff':null);else desenhaQuadro(e.tipo,an,q,x+treme,y,e.f,g,e.branco>0?'#d9c8ff':null);
  const ol=CORPO[e.tipo]?e.tipo==='penitente'?[10,-46]:[2,-50-(e.voo||0)]:e.tipo==='lobo'?SPR.lobo[an][q]:SPR.cangaceiro[an][q].c,ox=x+ol[0]*e.f,oy=y+ol[1]+1;
  if(e.tonto){for(let i=0;i<3;i++){const a=amb.t*7+i*2.1;R(g,x+Math.cos(a)*11,y-e.T.alt*2-8+Math.sin(a)*3,2,2,'#9fe8ff');}}
  if(e.T.frio){}else if(e.est==='aviso'){const k=e.t/e.T.aviso;luz(ox,oy,9+k*9,'#ff2f5c',.55+.35*Math.sin(e.t*40));R(g,ox-1,oy,3,1,'#ffd9e2');if(k>.55){const r=(k-.55)*22;R(g,ox-r,oy,r*2,1,'#ff6f8f');R(g,ox,oy-r*.7,1,r*1.4,'#ff6f8f');}}
  else if(vivo(e)){luz(ox,oy,9,'#8a5cff',.7);const v=e.vx*.05;for(let i=1;i<9;i++){g.globalAlpha=.75-i*.085;R(g,ox-v*i-e.f*i*.8,oy-i*.35+Math.sin(amb.t*9-i*.8+e.x0)*1.2,1,1,i<3?'#f4e8ff':'#a06bff');}g.globalAlpha=1;}          // o olho deixa rastro
  if(vivo(e)&&!e.T.frio&&!ultAtiva()&&!corr.on&&Math.random()<.16)solta(e.x+rand(-T0(e),T0(e)),y-rand(e.T.alt*.4,e.T.alt*1.9),rand(-8,8)-e.vx*.2,rand(-34,-10),rand(.5,1.1),['#1c1230','#0c0814','#050409'],{g:-14,s:rand()<.5?3:2,onda:12});
  if(e.barra>0&&vivo(e)){const l=24,yb=y-e.T.alt*2-14;fita(x-l/2-1,yb-1,l+2,3.5,'#07050c',2);fita(x-l/2,yb-.5,l*e.hp/e.T.hp,2.5,ROXOH[roxo]);}}}
