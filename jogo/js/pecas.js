// Peças de cemitério reutilizáveis. Cada função desenha em qualquer canvas q, com o pé em (x, b).
// Para montar outro cemitério, chame cemiterio(q, x0, x1, pé, opções): muda a semente, muda o arranjo.
'use strict';
const TOM_PEDRA={esc:'#241a2c',base:'#453753',claro:'#6d5c7d',fio:'#b5a3c4',musgo:'#2f4038'};
const TOM_LENHO={esc:'#1c131f',base:'#382839',claro:'#5f4759',fio:'#97788a',musgo:'#2f4038'};
const TOM_MEIO={esc:'#1a1226',base:'#2a1f38',claro:'#3d2f50',fio:'#63527c',musgo:'#23202f'};
const TOM_LONGE={esc:'#181026',base:'#1d1430',claro:'#2c2044',fio:'#4b3a68',musgo:'#1d1430'};
// barra inclinada com fio de lua em cima/direita
function barraCruz(q,x,y,w,h,inc,T){for(let j=0;j<h;j++){const d=Math.round(inc*(h-j));R(q,x+d,y+j,w,1,T.base);R(q,x+d+w-1,y+j,1,1,T.fio);R(q,x+d,y+j,1,1,T.esc);if(j%7===3&&w>2)R(q,x+d+1,y+j,w-2,1,T.esc);}R(q,x+Math.round(inc*h),y,w,1,T.fio);}
// tipo: 'lenho' simples · 'pedra' com pontas largas · 'celta' com anel · 'ferro' fina e rendada
function cruz(q,x,b,alt,{tipo='lenho',inc=0,pano=null,flores=false,T}={}){const P=T||(tipo==='lenho'?TOM_LENHO:TOM_PEDRA),w=tipo==='ferro'?2:tipo==='lenho'?3:5,br=Math.round(alt*(tipo==='celta'?.3:.34)),yb=b-Math.round(alt*.7),cx=x+Math.round(inc*alt*.7);
  if(tipo!=='lenho'){R(q,x-br*.7,b-4,br*1.4,4,P.base);R(q,x-br*.7,b-4,br*1.4,1,P.fio);}
  if(tipo==='celta')for(let i=0;i<44;i++){const a=i/44*TAU;R(q,cx+Math.cos(a)*br*.62,yb+1+Math.sin(a)*br*.62,2,2,i>26&&i<40?P.fio:P.claro);}
  barraCruz(q,x-(w>>1),b-alt,w,alt,inc,P);
  for(let i=-br;i<=br;i++){const y=yb+Math.round(i*inc*1.2);R(q,cx+i,y,1,w,P.base);R(q,cx+i,y,1,1,P.fio);R(q,cx+i,y+w-1,1,1,P.esc);}
  if(tipo==='pedra'){for(const s of[-1,1])R(q,cx+s*br-(s<0?1:0),yb-1,2,w+2,P.claro);R(q,x+Math.round(inc*alt)-4,b-alt-1,8,2,P.claro);}
  if(tipo==='ferro')for(const[a,c]of[[-br,0],[br,0],[0,-alt*.3]]){R(q,cx+a-1,yb+c-1,4,4,P.claro);R(q,cx+a,yb+c,2,2,P.esc);}
  if(tipo!=='lenho'&&tipo!=='ferro')for(let i=0;i<5;i++)R(q,x-w/2+(i*3)%w,b-6-i*2,2,1,P.musgo);
  if(pano)for(let i=0;i<12;i++){R(q,cx-br+2+Math.sin(i*.6)*1.4,yb+w+i,4-(i>8?1:0),1,i%5===4?'#1a1220':pano);}
  if(flores)for(let i=0;i<5;i++){R(q,x-7+i*3,b-2-(i%2),1,3,'#33443a');R(q,x-8+i*3,b-4-(i%2),2,2,['#8f2a4a','#c9b4d8','#6a3f8f'][i%3]);}}
// lápide: topo redondo, reto ou quebrado
function lapide(q,x,b,w,h,{topo='redondo',inc=0,nome=null,T=TOM_PEDRA}={}){for(let i=0;i<w;i++){const k=(i-w/2+.5)/(w/2),t=topo==='redondo'?Math.round((1-Math.sqrt(1-k*k*.96))*w*.42):topo==='quebrado'?Math.round((i*7%5)+Math.max(0,i-w*.5)*.9):i<2||i>w-3?2:0;
    for(let j=t;j<h;j++){const d=Math.round(inc*(h-j)),g0=(i*5+j*3)%17===0;R(q,x-w/2+i+d,b-h+j,1,1,i===w-1||j===t?T.fio:i===0?T.esc:g0?T.claro:j>h-5&&(i+j)%3===0?T.musgo:T.base);}}
  if(nome)texto(q,nome,x+inc*h*.6,b-h+9,T.esc,1,.5);else for(let j=0;j<3;j++)R(q,x-w*.28+inc*h*.6,b-h+9+j*4,w*(.56-j*.1),1,T.esc);linha(q,x+w*.1,b-h*.5,x+w*.3,b-h*.25,T.esc);}
const vela=(q,x,b,h=4,mundo=true)=>{R(q,x,b-h,2,h,'#e8dcd0');R(q,x,b-1,3,1,'#b8a8a0');R(q,x,b-h-2,1,2,'#ffd68c');if(mundo)amb.luzes.push({x,y:b-h-1,r:12,c:'#ff8a3d',f:1+(x%9)*.7});};
function monte(q,x,b,w=26,h=6){for(let i=-w/2;i<w/2;i++){const k=Math.round(Math.sqrt(Math.max(0,1-(i/(w/2))**2))*h);R(q,x+i,b-k+1,1,k+1,i%4?'#4e3040':'#3a2233');if(k>1&&i%3)R(q,x+i,b-k+1,1,1,'#8a6a74');}}
// mausoléu pequeno com cruz celta no topo
function mausoleu(q,x,b,n){const w=88,h=90,T=TOM_PEDRA;       // porta de 2,1 m
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=n((x+i)/7,(j)/5);R(q,x-w/2+i,b-h+j,1,1,i>w-3?T.fio:j%9===8?T.esc:v>.66?T.claro:v<.3?T.esc:T.base);}
  for(let j=0;j<22;j++)R(q,x-(w/2+4)*(1-j/24),b-h-j,(w+8)*(1-j/24),1,j===0||j===21?T.fio:j%4?T.base:T.esc);R(q,x-w/2-4,b-h,w+8,3,T.claro);R(q,x-w/2-4,b-h,w+8,1,T.fio);R(q,x-w/2-5,b-4,w+10,4,T.claro);R(q,x-w/2-5,b-4,w+10,1,T.fio);
  for(const i of[-40,-30,26,36])for(let j=0;j<h-7;j++){R(q,x+i,b-5-j,4,1,T.claro);R(q,x+i+3,b-5-j,1,1,T.fio);}
  R(q,x-17,b-62,34,58,'#0b0710');for(let i=0;i<17;i++)R(q,x-17+i,b-62-Math.round(Math.sqrt(289-(i-17)**2)*.6),34-i*2,1,'#0b0710');for(let i=-14;i<17;i+=5)R(q,x+i,b-66,1,62,'#5f5070');for(const j of[24,46])R(q,x-17,b-j,34,1,'#5f5070');
  cruz(q,x,b-h-21,34,{tipo:'celta'});}
function portao(q,x,b,w=46){const T=TOM_PEDRA;for(const s of[-1,1]){const p=x+s*w/2;for(let j=0;j<104;j++){R(q,p-7,b-j,14,1,j%10===9?T.esc:T.base);R(q,p+6,b-j,1,1,T.fio);}R(q,p-10,b-108,20,4,T.claro);R(q,p-10,b-108,20,1,T.fio);cruz(q,p,b-108,22,{tipo:'ferro'});}
  for(let i=-w/2+5;i<=w/2-5;i++){const y=b-108-Math.round(Math.sqrt(Math.max(0,1-(i/(w/2-4))**2))*22);R(q,x+i,y,1,2,'#5f5070');if(i%6===0)R(q,x+i,y-4,1,4,'#8a7192');}
  for(let i=0;i<3;i++)R(q,x-w/2+9+i*5,b-82,1,80,'#4b3d60');linha(q,x-w/2+8,b-76,x-w/2+21,b-71,'#6b5a80',2);linha(q,x-w/2+8,b-14,x-w/2+21,b-9,'#6b5a80',2);}
// Mausoléu e portão entram por posição; o resto a semente espalha em duas fileiras, sem cobrir os vãos pedidos.
function cemiterio(q,x0,x1,pe,n,{sem=7,vaos=[],passo=14}={}){const r=semente(sem),livre=x=>!vaos.some(([a,b])=>x>a&&x<b),pano=['#5c1f33','#3b3158','#4a3543'];
  for(let x=x0+5;x<x1;x+=13+r()*15){const k=r(),a=r(),i=(r()-.5)*.22;if(k<.75)cruz(q,x,pe(x)-1,30+a*26,{tipo:['lenho','celta','pedra'][k*4|0],inc:i,T:TOM_MEIO});else lapide(q,x,pe(x)-1,12,20+a*8|0,{inc:i,T:TOM_MEIO});}
  for(let x=x0;x<x1;x+=passo*(.65+r()*.8)){const k=r(),a=r(),i=(r()-.5)*.26,b=pe(x);if(!livre(x))continue;
    if(k<.34)cruz(q,x,b,22+a*20,{inc:i,pano:a>.6?pano[a*30%3|0]:null});else if(k<.5)cruz(q,x,b,26+a*18,{tipo:'pedra',inc:i*.4,flores:a>.5});else if(k<.6)cruz(q,x,b,30+a*14,{tipo:'celta',inc:i*.3});else if(k<.7)cruz(q,x,b,24+a*14,{tipo:'ferro',inc:i*.6});
    else lapide(q,x,b,13+a*5|0,17+a*9|0,{topo:a<.4?'redondo':a<.7?'quebrado':'reto',inc:i*.6});
    if(r()<.4)monte(q,x+9,b+1,20,4);if(r()<.2)vela(q,x+8,b,3+a*4|0);}}
// fileiras distantes, só silhueta, para a profundidade
function cemiterioLonge(q,x0,x1,pe,sem){const r=semente(sem);for(let x=x0;x<x1;x+=7+r()*15){const k=r(),a=r();if(k<.7)cruz(q,x,pe(x),13+a*19,{tipo:k<.45?'lenho':'celta',inc:(r()-.5)*.3,T:TOM_LONGE});else lapide(q,x,pe(x),9+a*4|0,11+a*7|0,{inc:(r()-.5)*.2,T:TOM_LONGE});}}
