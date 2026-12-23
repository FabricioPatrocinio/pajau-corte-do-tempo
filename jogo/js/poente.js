// Pôr do sol da abertura. O sol está parado na beira do mundo; quando Pajau arranca a espada, ele termina de cair e a noite começa.
// poente.k = quanto do céu ainda é tarde (1 a 0) · poente.desce = quanto o sol já afundou
'use strict';
const poente={k:0,desce:0},SOL={x:196,y:112,r:40};
const[ceuPoente,qPo]=novo(LB,AB);
{const C=['#2b2358','#4b3272','#7d4580','#b8607c','#e58a6a','#f7b25e','#ffd27a','#ffeeb4'],P=[0,.13,.26,.38,.49,.6,.71,.82],n=ruido(611),m=ruido(612);
  for(let y=0;y<AB;y++)for(let x=0;x<LB;x++){const d=Math.hypot(x-SOL.x,(y-SOL.y)*1.25)/330,v=clamp(y/AB+(.42-d)*.46+(dither(x,y)-.5)*.045,0,.999);let i=0;while(i<7&&v>P[i+1])i++;let c=C[i];
    const f=n(x/74,y/9)*.62+m(x/23,y/4)*.38,lim=.6-Math.max(0,y-60)/900;if(y<190&&f>lim){const b=f-lim,baixo=n(x/74,(y+3)/9)*.62+m(x/23,(y+3)/4)*.38<lim;c=baixo?(d<.34?'#fff4cc':d<.6?'#ffc878':'#f08c78'):b>.1?d<.4?'#b0607a':'#43305f':d<.5?'#d08078':'#6a4274';}        // nuvens acesas por baixo
    R(qPo,x,y,1,1,c);}}
const[cvSol,qSol]=novo(SOL.r*2+2,SOL.r*2+2);
{const r=SOL.r;for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.hypot(x,y);if(d>r)continue;const v=(y+r)/(2*r)+(dither(x+40,y+40)-.5)*.16;if(y>r*.1&&(y%7===0||(y%9===1&&y>r*.5)))continue;R(qSol,x+r+1,y+r+1,1,1,v<.3?'#fffbe0':v<.55?'#fff0a8':v<.8?'#ffd267':'#ffae48');}}
// contraluz: o cemitério vira silhueta, com um fio de ouro nas bordas viradas para o sol
let contra=null;
function fazContra(){const mundo=mundoDoPoente(),[c,q]=novo(640,AB+TOPO),[b,p]=novo(640,AB+TOPO);q.drawImage(mundo,0,0);q.globalCompositeOperation='source-atop';q.globalAlpha=.66;R(q,0,0,640,AB+TOPO,'#2a1430');q.globalAlpha=1;
  p.drawImage(mundo,0,0);p.globalCompositeOperation='destination-out';p.drawImage(mundo,0,1);p.globalCompositeOperation='source-in';R(p,0,0,640,AB+TOPO,'#ffc070');q.globalAlpha=.75;q.drawImage(b,0,0);q.globalCompositeOperation='destination-out';const d=q.createLinearGradient(520,0,640,0);d.addColorStop(0,'rgba(0,0,0,0)');d.addColorStop(1,'#000');q.globalAlpha=1;q.fillStyle=d;q.fillRect(520,0,120,AB+TOPO);return c;}
function desenhaContra(cx){if(poente.k<=0||cx>640)return;contra??=fazContra();g.globalAlpha=poente.k;g.drawImage(contra,-cx,-TOPO);g.globalAlpha=1;}
// sombras compridas: as próprias cruzes e lápides, viradas para o chão e deitadas para cá
let sombras=null;
function fazSombras(){const mundo=mundoDoPoente(),[c,q]=novo(560,46);q.globalAlpha=1;for(let j=0;j<46;j++){const y=j*2.1;q.drawImage(mundo,0,0,1,1,0,0,0,0);for(let x=0;x<560;x+=8){const b=Math.round(chao(x+4))+TOPO-2;q.drawImage(mundo,x,b-y|0,8,1,x,j,8,1);}}q.globalCompositeOperation='source-in';const d=q.createLinearGradient(0,0,0,46);d.addColorStop(0,'rgba(20,6,28,.72)');d.addColorStop(1,'rgba(20,6,28,0)');q.fillStyle=d;q.fillRect(0,0,560,46);return c;}
function passoPoente(dt){if(!jogo.comecou||hist.cap!==1){poente.k=0;return;}if(hist.espada&&hist.cena!=='pega'||hist.cena==='pega'&&hist.t>0){poente.desce=Math.min(1,poente.desce+dt/7);poente.k=Math.max(0,1-smooth((poente.desce-.25)/.75));}}
const solNaTela=(cx,cy=0)=>[SOL.x-cx*.018,SOL.y+poente.desce*70-Math.round(cy*.04)];
function desenhaPoente(cx,cy=0){const k=poente.k;if(k<=0)return;g.globalAlpha=k;g.drawImage(ceuPoente,0,0);const[x,y]=solNaTela(cx,cy),t=amb.t;luz(x,y,150,'#ff7a3a',.5*k);luz(x,y,86,'#ffb45a',.6*k);g.globalAlpha=k;g.drawImage(cvSol,Math.round(x-SOL.r),Math.round(y-SOL.r));
  g.globalCompositeOperation='lighter';for(let i=0;i<11;i++){const a=-Math.PI+(i+.5)/11*Math.PI+Math.sin(t*.07+i)*.07,l=340,w=.035+.03*acaso(i*4.4);g.globalAlpha=k*(.055+.035*Math.sin(t*.5+i*2.1));g.fillStyle='#ffb765';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a-w)*l,y+Math.sin(a-w)*l);g.lineTo(x+Math.cos(a+w)*l,y+Math.sin(a+w)*l);g.fill();}g.globalAlpha=1;g.globalCompositeOperation='source-over';}
// o fundo esquenta: silhuetas viram vinho, com a névoa dourada
function desenhaTomPoente(cx,vy){const k=poente.k;if(k<=0)return;g.globalCompositeOperation='color';g.globalAlpha=.5*k;R(g,0,0,W,H,'#b8683c');g.globalCompositeOperation='source-over';g.globalAlpha=1;}
function desenhaSombras(cx){const k=poente.k*(1-poente.desce);if(k<=0||cx>600)return;sombras??=fazSombras();g.globalAlpha=k;for(let j=0;j<46;j++)g.drawImage(sombras,0,j,560,1,Math.round(-cx-j*.5),Math.round(chao(cx+W/2))+2+j,560,1);g.globalAlpha=1;}
function desenhaBanhoDeSol(cx,cy){const k=poente.k;if(k<=0)return;g.globalCompositeOperation='soft-light';g.globalAlpha=.42*k;R(g,0,0,W,H,'#ffb05a');g.globalCompositeOperation='source-over';g.globalAlpha=1;luz((SOL.x-cx*.018)/LB*W,(SOL.y/AB)*H+poente.desce*60,Math.round(W*.3),'#ffb04c',.26*k);}
// ---------- poças ----------
// [x, meia largura, altura]. Espelham o que estiver desenhado acima delas: ele, a espada, os raios.
const POCAS=[[POCA_ABRE,40,25],[392,20,8],[628,26,10],[905,22,8],[1168,18,7]],ondas2=[];
const[cvP,qP]=novo(120,140);
function ondaNaPoca(x,f=1){ondas2.push({x,t:0,f});}
function passoPocas(dt){for(let i=ondas2.length-1;i>=0;i--)if((ondas2[i].t+=dt)>2.2)ondas2.splice(i,1);if(clima.chuva>.15&&hist.cap===1)for(const p of POCAS)if(Math.abs(p[0]-cam.x-W/2)<W&&Math.random()<dt*7*clima.chuva)ondaNaPoca(p[0]+rand(-.8,.8)*p[1],.35);
  if(apoiado()&&Math.abs(pj.vx)>20)for(const p of POCAS)if(Math.abs(pj.x-p[0])<p[1]&&Math.random()<dt*9){ondaNaPoca(pj.x,.7);solta(pj.x,chao(pj.x),rand(-40,40),rand(-70,-30),.3,['#ffffff','#9fb4e0'],{g:380});}}
function desenhaPocas(cx,cy){if(hist.cap!==1)return;const t=amb.t;for(const[px,rx,h]of POCAS){const x0=Math.round(px-cx);if(x0+rx<-4||x0-rx>W+4)continue;const y0=Math.round(chao(px))+3+cy,L=rx*2+24,E=1.45,alt=Math.ceil(h*E)+4;if(y0>H||y0-alt<1-alt)continue;
    qP.clearRect(0,0,120,140);qP.drawImage(buf,x0-rx-12,y0-3-alt,L,alt,0,0,L,alt);
    for(let j=0;j<h;j++){const u=(j+.5)/h*2-1,w=Math.round(rx*Math.sqrt(1-u*u)*(1+(acaso(j+px)-.5)*.1));if(w<1)continue;let d=Math.sin(t*1.3+j*.45)*.8;for(const o of ondas2){const r=o.t*30;if(Math.abs(o.x-px)<rx+8)d+=Math.sin((r-j*2.2)*.5)*2*o.f*Math.exp(-o.t*1.6);}
      R(g,x0-w-1,y0+j,w*2+2,1,'#1b1017');g.drawImage(cvP,12+rx-w+Math.round(d),Math.max(0,alt-1-j*E|0),w*2,1,x0-w,y0+j,w*2,1);g.globalAlpha=.1+.16*j/h;R(g,x0-w,y0+j,w*2,1,poente.k>.3?'#3a1430':'#101030');g.globalAlpha=1;}
    const brilho=poente.k>.3?'#ffe2a6':'#b9c4ff';for(let i=0;i<7;i++){const j=2+(i*5)%(h-3),a=Math.sin(t*1.1+i*2.3);if(a>.25){g.globalAlpha=(a-.25)*.8;const w=rx*Math.sqrt(1-((j+.5)/h*2-1)**2)*.8;R(g,x0+(acaso(i+px)*2-1)*w,y0+j,3+a*5,1,brilho);}}
    for(const o of ondas2){const X=o.x-px;if(Math.abs(X)>rx)continue;const r=o.t*26+1;g.globalAlpha=Math.max(0,.42*o.f*(1-o.t/1.4));for(let a=0;a<30;a++){const q=a/30*TAU,ex=X+Math.cos(q)*r,ey=h/2+Math.sin(q)*r*.3;if((ex/rx)**2+((ey-h/2)/(h/2))**2<.92)R(g,x0+ex,y0+ey,1,1,brilho);}}g.globalAlpha=1;}}
