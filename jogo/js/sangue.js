// Sangue (pedido do usuário, 2026-12-19): gotasS que voam no sentido do corte, caem e mancham o chão. Máquina e espantalho não sangram.
'use strict';
// Regra de cor (usuário): vermelho é do Pajau, roxo é dos inimigos, tanto no sangue quanto na vida.
const SANG=['#b3101f','#7d0a16','#4f0710','#d8283a'],ROXOS={A:['#8a2be0','#5c14a6','#36086a','#b45cff'],B:['#4a1a78','#2c0d4c','#170628','#7a34b8'],C:['#b48cff','#7a3df0','#43169a','#f0e0ff']};
let roxo='A',hpSangue=-1;const gotasS=[],manchasS=[];
const sangraEle=e=>!e.T.frio&&!e.T.maquina&&e.tipo!=='boneco'&&e.tipo!=='maquina'&&e.tipo!=='capataz'&&e.tipo!=='fardo';
function jorra(x,y,dir,ang,n,v=1,cores=ROXOS[roxo]){const c=Math.cos(ang)*dir,s=Math.sin(ang);for(let i=0;i<n;i++){const f=(40+Math.random()*210)*v,ab=(Math.random()-.5)*.9,X=c*Math.cos(ab)-s*Math.sin(ab),Y=c*Math.sin(ab)+s*Math.cos(ab);gotasS.push({x:x+rand(-4,4),y:y+rand(-6,6),vx:X*f+rand(-20,20),vy:Y*f-rand(20,130)*v,s:Math.random()<.22?1.5:Math.random()<.6?1:.5,c:cores[Math.random()*4|0],e:cores[2],t:0});}if(gotasS.length>420)gotasS.splice(0,gotasS.length-420);}
function sangra(e,dir,ang,morreu){if(!sangraEle(e))return;const y=meioY(e);jorra(e.x,y,dir,ang,morreu?60:24,morreu?1.25:1);if(morreu)e.jorro=.55;}
function passoSangue(dt){if(dt<=0)return;if(pj.hp<hpSangue&&jogo.comecou)jorra(pj.x,peY()-32,-pj.f,-.35,34,1,SANG);hpSangue=pj.hp;for(let i=gotasS.length-1;i>=0;i--){const p=gotasS[i];p.t+=dt;p.vy+=520*dt;p.vx*=Math.pow(.35,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;const b=chao(p.x);if(p.y>=b+1){manchasS.push({x:Math.round(p.x*2)/2,w:p.s*2+Math.random()*3.5,d:Math.random()*3,t:0,c:p.c,e:p.e});gotasS.splice(i,1);}else if(p.t>3)gotasS.splice(i,1);}
  if(manchasS.length>260)manchasS.splice(0,manchasS.length-260);for(const m of manchasS)m.t+=dt;while(manchasS.length&&manchasS[0].t>22)manchasS.shift();
  for(const e of inimigos)if(e.jorro>0){e.jorro-=dt;if(Math.random()<dt*70){const y=chao(e.x)-e.z-e.T.alt*1.3;jorra(e.x+rand(-3,3),y,e.dir||1,-1.35,2,.8);}}}
function desenhaManchas(cx){for(const m of manchasS){if(m.x<cx-6||m.x>cx+W+6)continue;g.globalAlpha=clamp((22-m.t)/4,0,.92);const y=Math.round((chao(m.x)+m.d)*2)/2;g.fillStyle=m.t<1.2?m.c:m.e;g.fillRect(m.x-cx-m.w/2,y,m.w,.5+(m.w>3?.5:0));if(m.w>3.4&&m.d<1){g.fillStyle=m.e;g.fillRect(m.x-cx,y,.5,1+m.t*.5>3?3:1+m.t*.5);}}g.globalAlpha=1;}
function desenhaGotas(cx){for(const p of gotasS){const n=Math.min(4,Math.hypot(p.vx,p.vy)/70);g.fillStyle=p.c;for(let k=0;k<=n;k++)g.fillRect(Math.round((p.x-cx-p.vx*.006*k)*2)/2,Math.round((p.y-p.vy*.006*k)*2)/2,Math.max(.5,p.s-k*.25),Math.max(.5,p.s-k*.25));}}
const trasAntesSangue=desenhaEfeitosTras,passoEfAntes=passoEfeitos,laminasAntes=desenhaLaminas,fereAntes=fere;
desenhaEfeitosTras=function(cx){desenhaManchas(cx);trasAntesSangue(cx);};
desenhaLaminas=function(cx){desenhaGotas(cx);laminasAntes(cx);};
passoEfeitos=function(dt){passoEfAntes(dt);if(!tempoParado()&&!ultAtiva())passoSangue(dt);};
fere=function(e,o={}){const antes=e.hp,era=vivo(e),r=fereAntes(e,o);if(r&&era&&e.hp<antes)sangra(e,o.dir||1,o.ang||0,!vivo(e));return r;};
