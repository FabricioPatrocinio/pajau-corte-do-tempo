// Bestas do capítulo 2. Cada uma pede uma resposta diferente do jogador.
// penitente: avança atrás de uma porta arrancada; golpe de frente não passa. Teleporte para trás dele, golpe final ou ult.
// carpideira: flutua de longe e solta lamentos que perseguem. Corte derruba; defesa perfeita devolve.
'use strict';
Object.assign(TIPOS,{
  penitente:{hp:8,vel:38,perto:54,corpo:15,alt:27,aviso:.66,ativo:.2,rec:.8,espera:[.3,.8]},
  carpideira:{hp:4,vel:70,perto:999,corpo:11,alt:30,aviso:.85,ativo:.1,rec:.7,espera:[1.1,2]}});
const lamentos=[],PRANTO=['#ffffff','#b9fff0','#4fb0a8','#17383f'];
// porta na frente? bloqueia e devolve true
function aparaPorta(e,dir,forca,ang){if(e.tipo!=='penitente'||e.semPorta||ultAtiva()||dir!==-e.f||!['livre','aviso'].includes(e.est))return false;const x=e.x+e.f*15,y=chao(e.x)-30;
  if(forca>=2.2){e.porta=(e.porta??2)-1;sfx.palha();toca('divide',.5,.8);e.est='dor';e.t=0;e.tonto=1.1;e.vx=dir*90;for(let i=0;i<22;i++)solta(x,y+rand(-18,18),dir*rand(20,190),rand(-160,20),rand(.4,1),['#b5956a','#7a5a3a','#3a2a20'],{g:380,s:rand()<.5?3:2});
    if(e.porta<=0){e.semPorta=true;grito('PORTA PARTIDA','#e0bd7c');}return true;}
  e.branco=.04;sfx.bloqueia();bate(.04,2,dir);pj.vx=-dir*120;for(let i=0;i<8;i++)solta(x,y+rand(-14,14),-dir*rand(30,150),rand(-90,30),rand(.15,.4),['#ffe9b0','#b5956a'],{g:300,risco:1});feito('tentou');return true;}
function passoCarpideira(e,dt){const T=e.T,dx=pj.x-e.x,ad=Math.abs(dx);e.voo=12+Math.sin(amb.t*2+e.x0)*4;if(passoMedo(e,dt))return;
  if(e.est==='livre'){const visto=ad<300&&pj.hp>0;if(visto)e.f=dx<0?-1:1;const alvo=visto?(ad<130?-e.f:ad>190?e.f:0):Math.abs(e.x0-e.x)>12?Math.sign(e.x0-e.x)*.5:0;e.vx=lerp(e.vx,alvo*T.vel,dt*4);if(visto&&(e.esp-=dt)<=0){e.est='aviso';e.t=0;sfx.pranto();}}
  else if(e.est==='aviso'){e.vx*=Math.pow(.02,dt);e.f=dx<0?-1:1;if(Math.random()<dt*40){const a=rand(TAU);solta(e.x+Math.cos(a)*24,meioY(e)-12+Math.sin(a)*24,-Math.cos(a)*60,-Math.sin(a)*60,.38,PRANTO,{a:1});}
    if(e.t>=T.aviso){lamentos.push({x:e.x+e.f*12,y:meioY(e)-14,a:Math.atan2(peY()-24-meioY(e)+14,dx),t:0,de:e});e.est='rec';e.t=0;}}
  else if(e.est==='rec'){e.vx*=Math.pow(.05,dt);if(e.t>=T.rec)solto(e);}
  else if(e.est==='dor'){e.vx*=Math.pow(.02,dt);if(e.t>(e.tonto||.35)){e.tonto=0;solto(e);}}
  e.z=0;e.vz=0;e.x=clamp(e.x+e.vx*dt,margem.a+20,margem.b-60);if(Math.random()<dt*8)solta(e.x+rand(-7,7),chao(e.x)-rand(4,20),rand(-5,5),rand(5,18),rand(.5,1),PRANTO,{});}
const cortando=d=>((pj.est==='golpe'&&pj.arcoFeito&&pj.t<pj.golpe.prep+pj.golpe.ativo+.09)||(pj.est==='iaido'&&iai.foi>=1&&iai.foi<3))&&d*pj.f<=0;
function passoLamentos(dt){for(let i=lamentos.length-1;i>=0;i--){const l=lamentos[i];l.t+=dt;let fim=l.t>4;
  if(l.volta){const e=l.de;if(!vivo(e))fim=true;else{l.a=Math.atan2(meioY(e)-l.y,e.x-l.x);if(Math.hypot(e.x-l.x,meioY(e)-l.y)<15){fere(e,{dano:4,dir:Math.cos(l.a)<0?-1:1,forca:2});fim=true;}}}
  else{let d=Math.atan2(peY()-25-l.y,pj.x-l.x)-l.a;d=Math.atan2(Math.sin(d),Math.cos(d));l.a+=clamp(d,-1.5*dt,1.5*dt);
    if(pj.hp>0&&pj.est!=='esquiva'){const s=Math.cos(l.a)<0?-1:1,perto=Math.abs(l.x-pj.x),alto=Math.abs(l.y-peY()+25);if(perto<52&&alto<36&&cortando(s)){fim=true;tentaRevide(l.de);sfx.corteV();somaEstilo(12);bate(.04,2,pj.f);}
      else if(perto<12&&alto<28){if(pj.est==='defesa'&&pj.t<DUELO.perfeita){l.volta=true;l.t=0;sfx.perfeita();bate(.07,3,-s);somaEstilo(26);grito('DEVOLVIDO','#9fe8ff');}else if(pj.est==='defesa'&&s*pj.f<0){pj.guarda=Math.max(0,pj.guarda-1);pj.gEspera=1.1;sfx.bloqueia();fim=true;}else if(fereHeroi(s))fim=true;}}}
  const v=l.volta?420:118;l.x+=Math.cos(l.a)*v*dt;l.y+=Math.sin(l.a)*v*dt;if(l.y>chao(l.x)-4)l.y=chao(l.x)-4;if(Math.random()<dt*30)solta(l.x,l.y,rand(-8,8),rand(-8,8),.5,PRANTO,{});
  if(fim){for(let k=0;k<14;k++)solta(l.x,l.y,rand(-110,110),rand(-110,110),rand(.2,.5),PRANTO,{a:.93,risco:1});lamentos.splice(i,1);}}}
function desenhaLamentos(cx){for(const l of lamentos){const x=l.x-cx,y=l.y,c=Math.cos(l.a),s=Math.sin(l.a);if(x<-40||x>W+40)continue;luz(x,y,26,l.volta?'#6f8fff':'#3fc0b0',.75);for(let i=0;i<16;i++){const u=i/16,w=6*(1-u);R(g,x-c*i*1.8-w/2,y-s*i*1.8-w/2+Math.sin(amb.t*12-i*.6)*u*3,w,w,u<.3?'#b9fff0':u<.6?'#4fb0a8':'#17383f');}
  for(let j=-5;j<=5;j++){const w=Math.sqrt(25-j*j)*1.7;R(g,x-w/2,y+j,w,1,'#e6fff8');}R(g,x-3,y-2,2,2,'#0e2a2e');R(g,x+2,y-2,2,2,'#0e2a2e');R(g,x-1,y+1,3,3,'#0e2a2e');}}        // rosto que chora

const CORPO={
  // pano pesado sobre um corpo curvado, sem rosto: só dois pontos de luz
  penitente(q,e,x,y,b){const f=e.f,t=amb.t,an=e.anda&&e.est==='livre'?Math.sin(e.t*7):0,bate1=e.est==='ataca'?1:e.est==='aviso'?-smooth(e.t/e.T.aviso)*.8:0,inc=bate1*5*f,cai=e.est==='dor'?4:0;
    for(const s of[-1,1])R(q,x+s*5+an*s*3-1,y-5,4,5,'#0b0911');
    for(let j=0;j<50;j++){const v=j/49,w=v<.16?7+Math.sqrt(v/.16)*6:13+v*9,cx0=x+f*(6*(1-v)*(1-v)+3*(1-v))+inc*(1-v)-f*cai*(1-v),yy=y-52+j+cai;for(let i=-w/2;i<w/2;i++){const u=i/w*f,d=Math.sin(i*.9+v*3+(v>.3?Math.sin(t*2+i)*.5:0)),c=b||(u>.36?'#8f9aa8':d>.55?'#4a5262':d<-.5?'#161a24':'#2b303d');if(j>46&&(i|0)%3===0)continue;R(q,cx0+i,yy,1,1,c);}}
    const hx=x+f*9+inc,hy=y-45+cai;if(!b){for(let j=0;j<9;j++)R(q,hx-3+(f>0?0:-1),hy+j-3,6-Math.abs(j-4)*.6,1,'#07060c');for(const o of[0,3])R(q,hx-1+o*f*.8-(f<0?0:1),hy,1,2,e.est==='aviso'?'#ff6f8f':'#c6a0ff');}
    for(let i=0;i<10;i++)R(q,x-f*2+Math.sin(i*.8)*2,y-34+i*2,1,2,b||'#8a6b45');                                             // cordão
    if(!e.semPorta&&e.est!=='morto'){const px=x+f*(17+bate1*11)+(e.est==='dor'?-f*5:0),L=15,A=50,torto=e.est==='aviso'?-f*.12:0;for(let j=0;j<A;j++){const d=torto*(A-j);R(q,px-L/2+d,y-A+j-(e.est==='aviso'?4:1),L,1,b||(j<2||j>A-3?'#3a2a20':j%16===15?'#4b3626':'#7a5a3a'));R(q,px-L/2+d+(f>0?L-2:0),y-A+j-1,2,1,b||'#b5956a');if(!b&&j%16!==15)for(const k of[4,9])R(q,px-L/2+k+d,y-A+j-1,1,1,'#553d28');}
      if(!b){const g1=(e.porta??2)<2;R(q,px-1,y-40,2,17,'#e8e2d6');R(q,px-5,y-35,10,2,'#e8e2d6');if(g1){linha(q,px-6,y-46,px+4,y-20,'#1d130e',2);linha(q,px+2,y-32,px-5,y-8,'#1d130e');}}}},                   // cruz de giz
  carpideira(q,e,x,y,b){const f=e.f,t=amb.t,yy=y-(e.voo||12),ch=e.est==='aviso'?e.t/e.T.aviso:0;
    for(let j=0;j<56;j++){const v=j/55,w=v<.2?6+Math.sqrt(v/.2)*5:v<.42?11-(v-.2)*8:9.2+(v-.42)*19,o=Math.sin(t*3-v*5)*v*v*6-f*v*v*9-e.vx*v*v*.06;for(let i=-w/2;i<w/2;i++){if(v>.8&&Math.sin(i*1.7+t*2)>1-(v-.8)*5)continue;const u=i/w*f,c=b||(u>.34?'#5f7f88':Math.sin(i*1.1+v*6)>.6?'#2a3b45':'#10151d');R(q,x+o+i,yy-58+j,1,1,c);}}
    if(b)return;const hx=x+f*1.5,hy=yy-50;for(let j=0;j<9;j++)R(q,hx-3,hy+j-3,6-Math.abs(j-3)*.5,1,j<8?'#b9c9c8':'#7f9496');R(q,hx-2,hy,2,1,'#0b1014');R(q,hx+1,hy,2,1,'#0b1014');R(q,hx-1,hy+3,3,1+ch*4,'#0b1014');for(const o of[-2,2])for(let i=0;i<9;i++)if((i+t*9|0)%4)R(q,hx+o,hy+1+i,1,1,'#8fffe8');
    const my=lerp(yy-30,yy-52,ch);for(const s of[-1,1]){linha(q,x+s*4,yy-40,x+s*(8+ch*5),my+3,'#10151d',3);R(q,x+s*(8+ch*5),my,2,4,'#b9c9c8');}}};
Object.assign(sfx,{pranto:()=>{const f=rand(560,680);tom('sine',f,f*1.5,.5,.06);tom('sine',f*1.5,f*.8,.8,.05,.4);tom('triangle',f*1.01,f*1.48,.5,.03);}});
