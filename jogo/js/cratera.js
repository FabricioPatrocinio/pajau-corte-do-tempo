// A arena do Luzeiro: o buraco que a queda abriu, com bordas em fogo. E a aura rosa, defesa absoluta do Pajau.
'use strict';
const ROSA=['#ffffff','#ffa0f4','#d63cff','#6a14b8'];
const CRAT={x0:ARENA.a-96,x1:ARENA.b+96,alto:150,c:null,chamas:[]};
// Altura da borda: sobe devagar por fora e cai em degrau quebrado para dentro da arena.
function bordaCratera(x){const d=x<ARENA.cai?ARENA.a+14-x:x-(ARENA.b-14);if(d<0)return 0;const u=d/108;if(u>1)return 0;const base=u<.14?u/.14:1-(u-.14)/.86;return Math.max(0,Math.pow(base,.8)*(44+acaso(Math.floor(x/9))*26)+(acaso(x*1.7)-.5)*5*base);}
function fazCratera(){const L=CRAT.x1-CRAT.x0,[c,q]=novo(L,CRAT.alto+40);CRAT.chamas.length=0;
  for(let i=0;i<L;i++){const x=CRAT.x0+i,y=Math.round(chao(x))-CHAO+CRAT.alto,h=Math.round(bordaCratera(x)),dir=x<ARENA.cai?1:-1;
    if(h>0){for(let j=0;j<h+3;j++){const v=j/h,r=acaso(Math.floor((x+j*dir*.6)/7)*3.1+Math.floor(j/6)*7.7);R(q,i,y-h+j,1,1,j<1?'#e08a4a':j<2?'#8a4a3a':r>.8?'#3c2434':r>.45?'#2a1828':'#1c101e');if(v>.25&&acaso(Math.floor((x+j*dir)/5)*2.3+j*.11)>.93)R(q,i,y-h+j,1,1,'#c9502a');}
      if(h>16&&acaso(x*.9)>.72)CRAT.chamas.push({x,y:h,a:8+acaso(x*2.1)*20,f:acaso(x)*9});}
    if(x>ARENA.a&&x<ARENA.b){const borda=Math.min(1,(x-ARENA.a)/60,(ARENA.b-x)/60),f=Math.round(5+borda*9+acaso(Math.floor(x/5))*4);                             // chão queimado
      for(let j=0;j<f;j++)R(q,i,y+j,1,1,j<1?'#5c3038':j<3?'#2c1620':dither(x,j)<j/f?'#120a12':'#1e1018');
      const r=acaso(Math.floor(x/13)*5.3);if(r>.4){const m=(x%13)-6;if(Math.abs(m)<2)R(q,i,y+2+Math.abs(m)+Math.floor(r*4),1,4,m===0?'#ffb45e':'#c9502a');}}}
  for(let k=0;k<26;k++){const x=ARENA.a+10+acaso(k*7.7)*(ARENA.b-ARENA.a-20),w=3+acaso(k*3)*7|0,h=2+acaso(k*5)*5|0,i=x-CRAT.x0|0,y=Math.round(chao(x))-CHAO+CRAT.alto;R(q,i,y-h,w,h+1,'#1c101e');R(q,i,y-h,w,1,'#8a4a3a');}           // pedras soltas
  CRAT.c=c;}
function desenhaCratera(cx){if(!hist.cratera||CRAT.x1<cx||CRAT.x0>cx+W)return;if(!CRAT.c)fazCratera();const t=amb.t,abre=hist.cena==='queda'?outCubic(clamp((hist.t-QUEDA.bate)/.55,0,1)):1,fogo=(hist.chefe==='vencido'?.3:1)*abre,X=ARENA.cai-cx,y0=chao(ARENA.cai);
  luz(X,y0-6,190,'#8a2a14',(.42+.05*Math.sin(t*3))*fogo);
  g.save();g.beginPath();const meio=(CRAT.x1-CRAT.x0)/2*abre;g.rect((CRAT.x0+CRAT.x1)/2-cx-meio,-TOPO,meio*2,TOPO*2);g.clip();g.drawImage(CRAT.c,CRAT.x0-Math.round(cx),CHAO-CRAT.alto);
  for(let i=-46;i<=46;i++){const u=Math.abs(i)/46,f=u<.9?(1-(u/.9)**2)*17:0,y=Math.round(chao(ARENA.cai+i));if(f<=0)continue;R(g,X+i,y,1,f,'#0e0914');R(g,X+i,y+f,1,2,'#5c2a22');const c=acaso(i*3.1);if(c>.5)R(g,X+i,y+f-c*5,1,2+c*3,Math.sin(t*3+i)>.2?'#ff8a3d':'#a8431f');}
  g.restore();
  for(const q of CRAT.chamas){const x=q.x-cx;if(x<-12||x>W+12)continue;const y=chao(q.x)-q.y+2,a=q.a*fogo*(.7+.3*Math.sin(t*9+q.f)+.12*Math.sin(t*23+q.f*3));
    for(let i=-4;i<=4;i++){const h=a*(1-Math.abs(i)/5)*(.75+.25*Math.sin(t*17+i*1.9+q.f)),o=Math.sin(t*5+q.f)*1.5;R(g,x+i+o*.5,y-h,1,h,'#a83a1c');R(g,x+i+o*.3,y-h*.68,1,h*.68,'#f07a2c');if(Math.abs(i)<3)R(g,x+i,y-h*.36,1,h*.36,'#ffe0a0');}}
  for(const x of[ARENA.a-8,ARENA.b+8])luz(x-cx,chao(x)-44,84,'#ff6a2a',(.5+.08*Math.sin(t*7+x))*fogo);}
function passoCratera(dt){if(!hist.cratera||Math.abs(pj.x-ARENA.cai)>520)return;const f=hist.chefe==='vencido'?.25:1;if(Math.random()<dt*34*f&&CRAT.chamas.length){const q=CRAT.chamas[Math.random()*CRAT.chamas.length|0];solta(q.x,chao(q.x)-q.y-6,rand(-16,16),rand(-70,-26),rand(.8,1.9),['#ffe0a0','#ff8a3d','#7a2a1e'],{g:-14,s:rand()<.3?2:1,onda:16});}
  if(Math.random()<dt*10*f)solta(rand(ARENA.a,ARENA.b),chao(pj.x)-2,rand(-8,8),rand(-44,-14),rand(.8,1.6),['#ff8a3d','#7a2a1e'],{g:-8,onda:12});}
// ---------- aura rosa ----------
function aura(seg,f=1){pj.aura=seg;pj.auraL=Math.max(seg,pj.auraL&&pj.aura>0?pj.auraL:0);pj.auraF=f;}
// o estouro passa por fora da aura: riscos de brasa que desviam dele
function sopraImpacto(){const x=pj.x,y=peY()-26;for(let i=0;i<90;i++){const l=i%2?1:-1,h=rand(34,70);solta(x+rand(30,190),y+l*h*.4-18,-rand(320,620),l*rand(10,90)-60,rand(.25,.7),BRASA,{risco:1});}
  for(let i=0;i<40;i++){const a=rand(Math.PI,TAU);solta(x+Math.cos(a)*30,y+Math.sin(a)*38,Math.cos(a)*rand(60,200),Math.sin(a)*rand(60,200),rand(.4,1),ROSA,{risco:1});}
  fx.ondas.push({x,y,r:74,l:.7,L:.7,c:'#ffa6dc',ach:1});}
function passoAura(dt){if(!(pj.aura>0))return;pj.aura-=dt;if(Math.random()<dt*46*pj.auraF){const a=rand(TAU);solta(pj.x+Math.cos(a)*24,peY()-26+Math.sin(a)*32,rand(-10,10),rand(-70,-24),rand(.3,.7),ROSA,{g:-20});}}
// Esfera fechada em volta do corpo: nada entra. Pré-desenhada; em jogo só giram os brilhos.
const ESFERA={R:37,c:null};
function fazEsfera(){const r=ESFERA.R,[c,q]=novo(r*2+2,r*2+2);for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.hypot(x,y)/r;if(d>1)continue;const alto=Math.hypot(x+r*.36,y+r*.42)/r,p=dither(x+r,y+r);let cor=null,al=1;
    if(d>.965)cor='#ffffff';else if(d>.9)cor='#ff9af4';else if(d>.83)cor='#d63cff';else{al=.05+.66*Math.pow(d,4.2);cor=d+p*.2>.72?'#b026ff':d+p*.2>.45?'#8a1cf0':'#6a14b8';}
    if(alto<.2&&d<.9){cor='#ffd9fb';al=.34*(1-alto/.2)+.06;}q.globalAlpha=al;R(q,x+r,y+r,1,1,cor);}q.globalAlpha=1;ESFERA.c=c;}
function desenhaAura(cx){if(!(pj.aura>0))return;if(!ESFERA.c)fazEsfera();const t=amb.t,k=Math.min(1,pj.aura*5,(pj.auraL-pj.aura)*14+.45),F=pj.auraF,r=Math.round(ESFERA.R*(.72+.28*F)*(1+Math.max(0,.12-(pj.auraL-pj.aura))*1.6)+Math.sin(t*16)*.8),x=Math.round(pj.x-cx),y=Math.round(peY()-26);
  luz(x,y,r*2.2,'#c030ff',.38*k);g.globalAlpha=k;g.drawImage(ESFERA.c,x-r,y-r,r*2+1,r*2+1);
  for(let m=0;m<3;m++)for(let i=0;i<26;i++){const a=t*(2.6+m)*(m%2?-1:1)+m*2.1+i*.035;R(g,x+Math.cos(a)*(r-1-m*4),y+Math.sin(a)*(r-1-m*4),i>18?2:1,i>18?2:1,m?ROSA[1]:ROSA[0]);}           // arcos de luz correndo na casca
  for(let i=0;i<7;i++){const a=i/7*TAU+t*.7,e=(t*1.6+i/7)%1;g.globalAlpha=k*(1-e);R(g,x+Math.cos(a)*(r+e*15),y+Math.sin(a)*(r+e*15),2,2,ROSA[1]);}g.globalAlpha=1;}
