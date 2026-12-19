// Close do rosto no R (esboço do Codex, ferramentas/esbocos/ultimate-sequencia.png): um corte em diagonal abre a tela.
// De um lado o olhar dele, do outro a cena parada. Raro de propósito: só nos estágios 3 e 4 (docs/19).
'use strict';
const ROSTO=[0,0,0,.95,1.15];                              // segundos por estágio
const imgRST=new Image();totalImg++;imgRST.onload=()=>prontos++;imgRST.src=RST.src;
const[rstC,rstQ]=novo(640,360);
function comecaRosto(){ult.fase='rosto';ult.t=0;ult.visto=0;sfx.parar();sfx.metal(64,1.4,.12);vibra([0,.35,.6,.1]);}
function passoRosto(){const D=ROSTO[ult.nivel];pj.anim='Attack1';pj.q=2;if(!ult.visto&&ult.t>.1){ult.visto=1;toca('saque',.7);fx.treme=2;vibra([0,.7,.5,.14]);}
  if(ult.visto===1&&ult.t>D-.14){ult.visto=2;toca('corre',.6);}if(ult.t>=D){ult.fase='saque';ult.t=0;}}
// O corte é o de docs/conceitos/corte-raio.md: núcleo branco, borda violeta e quatro raios curtos que não competem com a linha.
// Aqui ele ganha vida: treme 12 vezes por segundo e os raios se revezam
const RAMOS=[[.19,-1],[.38,1],[.64,-1],[.82,1]],CURVA=[0,1,-2,1,0,2,-1,1,-2,1,0];
function linhaDoRosto(k,fino){if(k<=.1)return;const q=ult.t*12|0,A=[100,360],B=[460,0],L=Math.hypot(360,360),N=[360/L,360/L],em=(u,d=0)=>[A[0]+360*u+N[0]*d,A[1]-360*u+N[1]*d],P=[];
  for(let i=0;i<=10&&i/10<=k;i++)P.push(em(i/10*1.04-.02,CURVA[i]+(i%10?(acaso(q*17+i)-.5)*1.6:0)));
  const traco=(p,c,l,a=1)=>{rstQ.globalAlpha=a;rstQ.strokeStyle=c;rstQ.lineWidth=l;rstQ.beginPath();p.forEach(([x,y],i)=>rstQ[i?'lineTo':'moveTo'](x,y));rstQ.stroke();rstQ.globalAlpha=1;};rstQ.lineJoin='round';
  for(const[l,a]of[[17,.07],[13,.1],[9.5,.16]])traco(P,'#7b4aff',l*fino,a);for(const[c,l]of[['#0f0822',6],['#8357ff',4.2],['#e1d3ff',2],['#ffffff',.9]])traco(P,c,l*fino);
  RAMOS.forEach(([u,l],i)=>{if(u>k||acaso((q>>1)*7+i*3)<.3)return;const e=.8+acaso((q>>1)+i*11)*.5,g1=[em(u),em(u+.022,l*7*e),em(u+.044,l*7*e),em(u+.078,l*17*e)];traco(g1,'#916aff',1.8*fino,.88);traco(g1.slice(1,3),'#f2e8ff',.8,.9);});}
function desenhaRosto(){if(ult.fase!=='rosto')return;const D=ROSTO[ult.nivel],t=ult.t,w=tela.width,h=tela.height,e=w/640,abre=outCubic(clamp((t-.08)/.16,0,1)),fecha=smooth(clamp((t-D+.13)/.13,0,1)),f=ult.dir,c=saida;
  c.save();if(f<0){c.translate(w,0);c.scale(-1,1);}
  const a=abre*(1-fecha),some=(1-a)*-70*e;                   // o lado do rosto desliza ao longo do corte e some do mesmo jeito
  if(a>0){c.save();c.beginPath();c.moveTo(0,0);c.lineTo(460*e,0);c.lineTo(100*e,h);c.lineTo(0,h);c.closePath();c.clip();c.globalAlpha=Math.min(1,a*1.6);c.fillStyle='#050409';c.fillRect(0,0,w,h);
    const z=e*(1.48+.07*t/D),x=-74*e+some*.7-t*5*e,y=-84*e-some*.7-t*3*e;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(imgRST,x,y,RST.w*z,RST.h*z);
    const ox=x+RST.olho[0]*z,oy=y+RST.olho[1]*z,b=clamp(1-Math.abs(t-D*.5)/.16,0,1);if(b>0){c.globalCompositeOperation='lighter';c.globalAlpha=b*.8;const L=c.createRadialGradient(ox,oy,0,ox,oy,20*e);L.addColorStop(0,'#cbb8ff');L.addColorStop(.25,'#6a44d8');L.addColorStop(1,'rgba(40,20,120,0)');c.fillStyle=L;c.fillRect(ox-22*e,oy-22*e,44*e,44*e);c.fillStyle='#ffffff';c.fillRect(ox-15*e*b,oy-.5*e,30*e*b,e);}
    c.restore();}
  rstQ.clearRect(0,0,640,360);linhaDoRosto(clamp(t/.1,0,1),1+.8*clamp(1-(t-.08)/.14,0,1)*(t>.08?1:0)-.75*fecha);c.imageSmoothingEnabled=false;c.drawImage(rstC,0,0,w,h);c.restore();c.imageSmoothingEnabled=false;}
