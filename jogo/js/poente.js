// Pôr do sol da abertura. O sol está parado na beira do mundo; quando Pajau arranca a espada, ele termina de cair e a noite começa.
// poente.k = quanto do céu ainda é tarde (1 a 0) · poente.desce = quanto o sol já afundou
'use strict';
const poente={k:0,desce:0},SOL={x:334,y:146,r:19};
// o fundo da tarde vem pronto em CT1 (gerar_cenario1.py): céu, campo com morro e carnaubal, cerca com postes
const imgCT1=new Image();totalImg++;imgCT1.onload=()=>prontos++;imgCT1.src=CT1.src;const imgCEU=new Image();totalImg++;imgCEU.onload=()=>prontos++;imgCEU.src=CT1.ceu;
const[cvSol,qSol]=novo(SOL.r*8+8,SOL.r*8+8);
{const r=SOL.r*4,d=qSol.createLinearGradient(0,0,0,r*2);d.addColorStop(.3,'#fff4d2');d.addColorStop(.75,'#ffe6a8');d.addColorStop(1,'#ffcf86');qSol.fillStyle=d;qSol.beginPath();qSol.arc(r+4,r+4,r,0,TAU);qSol.fill();}
function passoPoente(dt){if(!jogo.comecou||hist.cap!==1){poente.k=0;return;}if(hist.espada&&ab.lavou){poente.desce=Math.min(1,poente.desce+dt/7);poente.k=Math.max(0,1-smooth((poente.desce-.25)/.75));}}
const solNaTela=(cx,cy=0)=>[SOL.x-cx*.018,SOL.y+poente.desce*52-Math.round(cy*.04)];
// ---------- o campo: o cemitério continua por um campo aberto até o horizonte, onde o sol se põe ----------
function desenhaTomPoente(cx,vy){const k=poente.k;if(k<=0)return;const oy=H-AB,s0=f=>Math.round(oy-(vy+oy)*f),t=amb.t,mx=Math.round((LB-W)/2),X=SOL.x-mx-cx*.018,Y=SOL.y+s0(.02)+poente.desce*52,u=s0(.02),br=1-poente.desce*.6;
  const P=(n,x,y)=>{const[a,b,w,h]=CT1.p[n];g.drawImage(imgCT1,a,b,w,h,Math.round(x*DP)/DP,Math.round(y*DP)/DP,w/4,h/4);},ceu=(x,y,w)=>{g.imageSmoothingEnabled=true;g.drawImage(imgCEU,x,y,w,AB);g.imageSmoothingEnabled=false;};
  g.globalAlpha=k;R(g,0,0,W,H,'#1c1a38');ceu(W>LB?0:-mx,u,Math.max(W,LB));luz(X,Y,120,'#ff9a5a',.3*k*br);g.globalAlpha=k;g.imageSmoothingEnabled=true;g.drawImage(cvSol,X-SOL.r-1,Y-SOL.r-1,SOL.r*2+2,SOL.r*2+2);g.imageSmoothingEnabled=false;
  g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const a=-Math.PI+(i+.5)/7*Math.PI+Math.sin(t*.07+i)*.07,w=.03+.03*acaso(i*4.4);g.globalAlpha=k*br*(.03+.02*Math.sin(t*.5+i*2.1));g.fillStyle='#ffb765';g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(a-w)*340,Y+Math.sin(a-w)*340);g.lineTo(X+Math.cos(a+w)*340,Y+Math.sin(a+w)*340);g.fill();}g.globalCompositeOperation='source-over';
  g.globalAlpha=k;const x0=-mx-cx*.03,y0=128+s0(.04);P('longe',x0,y0);if(x0+540<W)P('longe',x0+540,y0);if(y0+142<H)R(g,0,y0+142,W,H-y0-142,'#5a3c30');g.globalAlpha=k;for(let x=-mx-cx*.16-40;x<W;x+=612)if(x>-612)P('meio',x,100+s0(.16));luz(X,HORIZ+s0(.04)+8,150,'#ffb45a',.16*k*br);g.globalAlpha=1;}
const HORIZ=176;
function desenhaBanhoDeSol(cx,cy){const k=poente.k;if(k<=0)return;g.globalCompositeOperation='soft-light';g.globalAlpha=.42*k;R(g,0,0,W,H,'#ffc06a');g.globalCompositeOperation='source-over';g.globalAlpha=1;luz((SOL.x-cx*.018)/LB*W,(SOL.y/AB)*H+poente.desce*60,Math.round(W*.3),'#ffb04c',.05*k);}
// ---------- poças ----------
// [x, meia largura, altura]. Espelham o que estiver desenhado acima delas: ele, a espada, os raios.
const POCAS=[[POCA_ABRE,40,25],[500,20,8],[628,26,10],[905,22,8],[1168,18,7]],ondas2=[];
const[cvP,qP]=novo(120,140);
function ondaNaPoca(x,f=1){ondas2.push({x,t:0,f});}
function passoPocas(dt){for(let i=ondas2.length-1;i>=0;i--)if((ondas2[i].t+=dt)>2.2)ondas2.splice(i,1);if(clima.chuva>.15&&hist.cap===1)for(const p of POCAS)if(Math.abs(p[0]-cam.x-W/2)<W&&Math.random()<dt*7*clima.chuva)ondaNaPoca(p[0]+rand(-.8,.8)*p[1],.35);
  if(apoiado()&&Math.abs(pj.vx)>20)for(const p of POCAS)if(Math.abs(pj.x-p[0])<p[1]&&Math.random()<dt*9){ondaNaPoca(pj.x,.7);solta(pj.x,chao(pj.x),rand(-40,40),rand(-70,-30),.3,['#ffffff','#9fb4e0'],{g:380});}}
function desenhaPocas(cx,cy){if(hist.cap!==1)return;const t=amb.t;for(const[px,rx,h]of POCAS){const x0=Math.round(px-cx);if(x0+rx<-4||x0-rx>W+4)continue;const y0=Math.round(chao(px))+3+cy,L=rx*2+24,E=1.45,alt=Math.ceil(h*E)+4;if(y0>H||y0-alt<1-alt)continue;
    qP.clearRect(0,0,120,140);qP.drawImage(buf,(x0-rx-12)*DP,(y0-3-alt)*DP,L*DP,alt*DP,0,0,L,alt);
    for(let j=0;j<h;j++){const u=(j+.5)/h*2-1,w=Math.round(rx*Math.sqrt(1-u*u)*(1+(acaso(j+px)-.5)*.1));if(w<1)continue;let d=Math.sin(t*1.3+j*.45)*.8;for(const o of ondas2){const r=o.t*30;if(Math.abs(o.x-px)<rx+8)d+=Math.sin((r-j*2.2)*.5)*2*o.f*Math.exp(-o.t*1.6);}
      R(g,x0-w-1,y0+j,w*2+2,1,'#1b1017');g.drawImage(cvP,12+rx-w+Math.round(d),Math.max(0,alt-1-j*E|0),w*2,1,x0-w,y0+j,w*2,1);g.globalAlpha=.1+.16*j/h;R(g,x0-w,y0+j,w*2,1,poente.k>.3?'#3a1430':'#101030');g.globalAlpha=1;}
    const brilho=poente.k>.3?'#ffe2a6':'#b9c4ff';for(let i=0;i<7;i++){const j=2+(i*5)%(h-3),a=Math.sin(t*1.1+i*2.3);if(a>.25){g.globalAlpha=(a-.25)*.8;const w=rx*Math.sqrt(1-((j+.5)/h*2-1)**2)*.8;R(g,x0+(acaso(i+px)*2-1)*w,y0+j,3+a*5,1,brilho);}}
    for(const o of ondas2){const X=o.x-px;if(Math.abs(X)>rx)continue;const r=o.t*26+1;g.globalAlpha=Math.max(0,.42*o.f*(1-o.t/1.4));for(let a=0;a<30;a++){const q=a/30*TAU,ex=X+Math.cos(q)*r,ey=h/2+Math.sin(q)*r*.3;if((ex/rx)**2+((ey-h/2)/(h/2))**2<.92)R(g,x0+ex,y0+ey,1,1,brilho);}}g.globalAlpha=1;}}
