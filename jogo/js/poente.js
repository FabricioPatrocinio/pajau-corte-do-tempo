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
function fazContra(){const[c,q]=novo(640,AB+TOPO),[b,p]=novo(640,AB+TOPO);q.drawImage(amb.mundo,0,0);q.globalCompositeOperation='source-atop';q.globalAlpha=.66;R(q,0,0,640,AB+TOPO,'#2a1430');q.globalAlpha=.62;for(let x=0;x<640;x++)R(q,x,Math.round(chao(x))+TOPO+1,1,AB,'#26361c');q.globalAlpha=1;
  p.drawImage(amb.mundo,0,0);p.globalCompositeOperation='destination-out';p.drawImage(amb.mundo,0,1);p.globalCompositeOperation='source-in';R(p,0,0,640,AB+TOPO,'#ffc070');q.globalAlpha=.75;q.drawImage(b,0,0);q.globalCompositeOperation='destination-out';const d=q.createLinearGradient(520,0,640,0);d.addColorStop(0,'rgba(0,0,0,0)');d.addColorStop(1,'#000');q.globalAlpha=1;q.fillStyle=d;q.fillRect(520,0,120,AB+TOPO);return c;}
function desenhaContra(cx){if(poente.k<=0||cx>640)return;contra??=fazContra();g.globalAlpha=poente.k;g.drawImage(contra,-cx,-TOPO);g.globalAlpha=1;}
// sombras compridas: as próprias cruzes e lápides, viradas para o chão e deitadas para cá
let sombras=null;
function fazSombras(){const[c,q]=novo(560,46);q.globalAlpha=1;for(let j=0;j<46;j++){const y=j*2.1;q.drawImage(amb.mundo,0,0,1,1,0,0,0,0);for(let x=0;x<560;x+=8){const b=Math.round(chao(x+4))+TOPO-2;q.drawImage(amb.mundo,x,b-y|0,8,1,x,j,8,1);}}q.globalCompositeOperation='source-in';const d=q.createLinearGradient(0,0,0,46);d.addColorStop(0,'rgba(20,6,28,.72)');d.addColorStop(1,'rgba(20,6,28,0)');q.fillStyle=d;q.fillRect(0,0,560,46);return c;}
function passoPoente(dt){if(!jogo.comecou||hist.cap!==1){poente.k=0;return;}if(hist.espada&&hist.cena!=='pega'||hist.cena==='pega'&&hist.t>0){poente.desce=Math.min(1,poente.desce+dt/7);poente.k=Math.max(0,1-smooth((poente.desce-.25)/.75));}}
const solNaTela=(cx,cy=0)=>[SOL.x-cx*.018,SOL.y+poente.desce*70-Math.round(cy*.04)];
function desenhaPoente(cx,cy=0){const k=poente.k;if(k<=0)return;g.globalAlpha=k;g.drawImage(ceuPoente,0,0);const[x,y]=solNaTela(cx,cy),t=amb.t;luz(x,y,150,'#ff7a3a',.5*k);luz(x,y,86,'#ffb45a',.6*k);g.globalAlpha=k;g.drawImage(cvSol,Math.round(x-SOL.r),Math.round(y-SOL.r));
  g.globalCompositeOperation='lighter';for(let i=0;i<11;i++){const a=-Math.PI+(i+.5)/11*Math.PI+Math.sin(t*.07+i)*.07,l=340,w=.035+.03*acaso(i*4.4);g.globalAlpha=k*(.055+.035*Math.sin(t*.5+i*2.1));g.fillStyle='#ffb765';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a-w)*l,y+Math.sin(a-w)*l);g.lineTo(x+Math.cos(a+w)*l,y+Math.sin(a+w)*l);g.fill();}g.globalAlpha=1;g.globalCompositeOperation='source-over';}
// ---------- o campo (pedido do usuário, 2026-12-19): o cemitério continua por um campo verde até o horizonte, onde o sol se põe ----------
// quatro planos com horizonte de verdade. Profundidade de campo: o mais longe e o capim colado na câmera ficam fora de foco
const HORIZ=134,campo={p:null,frente:null,fios:[]};
function cruzLonge(q,x,b,h,cor,fio,r){const l=Math.max(1,Math.round(h/9)),a=Math.round(h*.3),tipo=r();if(tipo<.68){R(q,x-(l>>1),b-h,l,h,cor);R(q,x-Math.round(h*.27),b-h+a,Math.round(h*.54)+l,l,cor);R(q,x-(l>>1),b-h,l,1,fio);R(q,x-Math.round(h*.27),b-h+a,Math.round(h*.54)+l,1,fio);}
  else{const w=Math.round(h*.5),t=Math.round(h*.62);for(let i=-w/2;i<w/2;i++){const c=Math.round(Math.sqrt(1-(i/(w/2+.5))**2)*w*.35);R(q,x+i,b-t-c,1,t+c,cor);R(q,x+i,b-t-c,1,1,fio);}}}
function fazCampo(){const r=semente(1912),n=ruido(1913),n2=ruido(1914),borrado=(c,v)=>{const[d,q]=novo(c.width,c.height);q.filter='blur('+v+'px)';q.drawImage(c,0,0);q.filter='none';return d;};
  // C = sombra, corpo, claro, ponta acesa
  const plano=(f,topo,rola,C,des)=>{const L=Math.ceil(LB+680*f+60),[c,q]=novo(L,AB),y0=x=>Math.round(topo-rola*(n(x/95,topo)*.7+n(x/31,topo+9)*.3));for(let x=0;x<L;x++){const a=y0(x),sol=Math.max(0,1-Math.abs(x-30-SOL.x)/200);for(let y=a;y<AB;y++){const d=y-a,v=n(x/(16+d*.7),y/(3.4+d*.1))*.74+n2(x/2.4,y/2)*.26+sol*.12-d*.003+(dither(x,y)-.5)*.07;R(q,x,y,1,1,d<1?C[3]:v>.79?C[3]:v>.6?C[2]:v>.4?C[1]:C[0]);}}des?.(q,L,y0);campo.p.push({c,f});};campo.p=[];
  plano(.02,HORIZ,1,['#6f6a35','#8f8340','#b59a4c','#f3c56a'],(q,L,y0)=>{for(let x=0;x<L;x++){const h=3+n(x/70,5)*17*smooth(Math.abs(x-30-SOL.x)/120);R(q,x,HORIZ-h,1,h+1,'#a45f5c');R(q,x,HORIZ-h,1,1,'#d98a68');const m=n(x/9,6)*6-1.5;if(m>0)R(q,x,HORIZ-m,1,m+1,'#6b4f45');}
    for(let i=0;i<34;i++){const x=r()*L|0,y=HORIZ+3+r()*12|0;cruzLonge(q,x,y,2+(y-HORIZ)*.2|0,'#5a4a38','#e8b864',r);}});
  campo.p[0].c=borrado(campo.p[0].c,.8);
  plano(.06,153,5,['#4b5a2a','#647134','#8a8c3e','#dcb458'],(q,L,y0)=>{for(const[x,h]of[[44,24],[372,30],[398,20]]){const b=y0(x)+2;R(q,x-1,b-h,2,h,'#3e3328');arbusto(q,x,b-h*.45,h*.42|0,h*.62,n,['#38482a','#50602e','#b98f48']);}
    for(const[d,m]of[[4,17],[12,13]])for(let i=0;i<m;i++){const x=(i+.2+r()*.5)/m*L|0;cruzLonge(q,x,y0(x)+d,6+d*.35+r()*3|0,'#43402e','#f0bd62',r);}});
  plano(.12,171,6,['#35481f','#4b6128','#6b7a32','#cfa850'],(q,L,y0)=>{for(const[d,m]of[[3,9],[15,7]])for(let i=0;i<m;i++){const x=(i+.2+r()*.6)/m*L|0,b=y0(x)+d;if(Math.abs(x-40-SOL.x)<26)continue;R(q,x-5,b-2,11,3,'#2f3d1d');cruzLonge(q,x,b,13+d*.4+r()*6|0,'#352f2a','#f2b65c',r);}
    for(let x=0;x<L;x+=26){const b=y0(x)+1;R(q,x,b-9,1,10,'#352f2a');R(q,x,b-9,1,1,'#f2b65c');for(let i=0;i<26;i++)R(q,x+i,Math.round(lerp(b,y0(x+i)+1,.6))-7+Math.sin(i/26*Math.PI)*1.6,1,1,'#4a3d30');}});
  plano(.24,193,5,['#22341a','#334c20','#4c6528','#b09a46'],(q,L,y0)=>{for(let i=0;i<6;i++){const x=(i+.15+r()*.7)/6*L|0,b=y0(x)+5;if(Math.abs(x-50-SOL.x)<46)continue;R(q,x-10,b-2,21,4,'#1b2815');cruzLonge(q,x,b,25+r()*9|0,'#2c2326','#f7b056',r);}});
  for(const[i,m,h0]of[[1,170,4],[2,210,7],[3,190,12]]){const P=campo.p[i],L=P.c.width,q=P.c.getContext('2d').getImageData(0,0,L,AB).data;for(let k=0;k<m;k++){const x=r()*L|0;let y=HORIZ-20;while(y<AB-1&&(q[(y*L+x)*4+3]<200||q[(y*L+x)*4+1]<q[(y*L+x)*4]*.8&&y<[0,146,163,186][i]))y++;y+=r()*[0,10,16,18][i]|0;campo.fios.push({i,x,y,h:h0*(.6+r()),f:r()*TAU,c:r()<.45?['','#e6bb5c','#d9b152','#c2a54a'][i]:['','#7d8a3c','#64782f','#486126'][i]});}}
  const[c,q]=novo(900,90);for(let i=0;i<120;i++){const x=r()*900,h=26+r()*56,d=(r()-.5)*26,w=2+r()*3|0;linha(q,x,92,x+d*.4,92-h*.6,i%4?'#14200f':'#23351a',w);linha(q,x+d*.4,92-h*.6,x+d,92-h,i%5?'#1a2913':'#7a6a30',Math.max(1,w-1));}campo.frente=borrado(c,1.8);}
function desenhaTomPoente(cx,vy){const k=poente.k;if(k<=0)return;if(!campo.p)fazCampo();const oy=H-AB,s0=f=>Math.round(oy-(vy+oy)*f),t=amb.t,mx=Math.round((LB-W)/2),X=SOL.x-mx-cx*.018,Y=120+s0(.02)+poente.desce*62,u=s0(.02);
  g.globalAlpha=k;R(g,0,0,W,H,'#2b2358');g.drawImage(ceuPoente,-mx,u);if(u>0)g.drawImage(ceuPoente,0,0,LB,1,0,0,W,u);g.globalAlpha=k;const br=1-poente.desce*.6;luz(X,Y,170,'#ff7a3a',.34*k*br);luz(X,Y,84,'#ffb45a',.3*k*br);g.globalAlpha=k;g.drawImage(cvSol,Math.round(X-SOL.r),Math.round(Y-SOL.r));
  g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=-Math.PI+(i+.5)/9*Math.PI+Math.sin(t*.07+i)*.07,w=.03+.03*acaso(i*4.4);g.globalAlpha=k*br*(.045+.03*Math.sin(t*.5+i*2.1));g.fillStyle='#ffb765';g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(a-w)*340,Y+Math.sin(a-w)*340);g.lineTo(X+Math.cos(a+w)*340,Y+Math.sin(a+w)*340);g.fill();}g.globalCompositeOperation='source-over';
  campo.p.forEach((P,i)=>{const x0=-Math.round(cx*P.f)-mx-30*(i>0),y0=s0(P.f);g.globalAlpha=k;g.drawImage(P.c,x0+(i?0:-30),y0);if(y0+AB<H)R(g,0,y0+AB,W,H-y0-AB,'#22341a');
    for(const b of campo.fios){if(b.i!==i)continue;const x=b.x+x0;if(x<-3||x>W+3)continue;const v=(Math.sin(t*1.4+b.f*.3+b.x*.03)*.8+Math.sin(t*.5+b.x*.01)*.7)*b.h*.16;linha(g,x,b.y+y0,x+v,b.y+y0-b.h,b.c);}
    luz(X,HORIZ+s0(.02)+6+i*13,120+i*26,['#ffb45a','#ff9a4a','#ff8a45','#ff7a3a'][i],k*br*[.2,.15,.12,.09][i]);});                                     // a luz corre baixa por cima do capim
  g.globalAlpha=1;}
function desenhaCapimPerto(cx){const k=poente.k;if(k<=0||!campo.frente)return;const v=Math.sin(amb.t*.6)*4;g.globalAlpha=.92*k;g.drawImage(campo.frente,-Math.round(cx*1.5)-60+v,H-Math.min(50,H*.2));g.globalAlpha=1;}
function desenhaSombras(cx){const k=poente.k*(1-poente.desce);if(k<=0||cx>600)return;sombras??=fazSombras();g.globalAlpha=k;for(let j=0;j<46;j++)g.drawImage(sombras,0,j,560,1,Math.round(-cx-j*.5),Math.round(chao(cx+W/2))+2+j,560,1);g.globalAlpha=1;}
function desenhaBanhoDeSol(cx,cy){const k=poente.k;if(k<=0)return;g.globalCompositeOperation='soft-light';g.globalAlpha=.42*k;R(g,0,0,W,H,'#ffc06a');g.globalCompositeOperation='source-over';g.globalAlpha=1;luz((SOL.x-cx*.018)/LB*W,(SOL.y/AB)*H+poente.desce*60,Math.round(W*.3),'#ffb04c',.05*k);desenhaCapimPerto(cx);}
// ---------- poças ----------
// [x, meia largura, altura]. Espelham o que estiver desenhado acima delas: ele, a espada, os raios.
const POCAS=[[POCA_ABRE,40,25],[392,20,8],[628,26,10],[905,22,8],[1168,18,7]],ondas2=[];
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
