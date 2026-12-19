// O que é preto no R: fogo, raio e corrente (pedidos do usuário em 2026-12-19: raios negros, chamas negras, e corrente só se sair do chão).
// Preto só aparece na noite se tiver contorno: tudo aqui é pintado em três passadas, violeta por fora, claro na borda, preto por dentro.
'use strict';
const lingua=ruido(901),PRETO='#06030d',VIO=['#3a1180','#9a52f2','#e2c8ff'];
// ---------- fogo negro: línguas que nascem no chão e se juntam numa silhueta só. alt pode ser número ou função de x ----------
function fogoNegro(x0,x1,alt,k,cx,passo=16){if(k<=.02)return;const t=oni.t,L=[];for(let x=x0,i=Math.round(x0/passo);x<=x1;x+=passo,i++){if(x<cx-30||x>cx+W+30)continue;const a=typeof alt==='number'?alt*Math.sqrt(Math.max(0,1-Math.pow((x*2-x0-x1)/(x1-x0||1),2))):alt(x),h=a*k*(.35+1.05*lingua(i*1.31,t*1.3));if(h>3)L.push([x-cx,chao(x)+3,h,passo*1.9,i*1.7]);}
  for(const[folga,cor]of[[6,VIO[0]],[2.4,VIO[1]],[0,PRETO]])for(const[x,b,h,w0,i]of L)for(let y=folga?6:0;y<h+folga*1.5;y+=2){const u=Math.min(1,y/(h+folga*1.5)),cint=1-.28*Math.sin(u*7-t*7+i),w=(w0+folga)*Math.pow(1-u,1.15)*cint,X=x+Math.sin(t*2.8+i-y*.045)*u*(6+h*.12);if(w>=1)R(g,X-w/2,b-y,w,2,cor);}
  for(const[x,b,h,,i]of L)for(let j=0;j<2;j++){const p=(t*(.5+acaso(i+j)*.5)+acaso(i*3+j))%1,s=p<.5?2:1;g.globalAlpha=(1-p)*k;R(g,x+Math.sin(t*3+i+p*5)*10,b-h*.7-p*46,s,s+1,p<.35?VIO[2]:VIO[1]);}g.globalAlpha=1;}                    // fagulhas
// ---------- raio negro: miolo preto, borda que acende ----------
function raioNegro(x0,y0,x1,y1,e,seed,galhos=0){const D=Math.hypot(x1-x0,y1-y0),n=Math.max(3,D/13|0),nx=-(y1-y0)/D,ny=(x1-x0)/D,P=[];for(let i=0;i<=n;i++){const u=i/n,o=i&&i<n?(acaso(seed*3.7+i*i*1.3+i*7.1)-.5)*Math.min(34,D*.26):0;P.push([lerp(x0,x1,u)+nx*o,lerp(y0,y1,u)+ny*o]);}
  for(const[g1,c]of[[e+4,VIO[0]],[e+2,VIO[1]],[e+.6,VIO[2]],[e,PRETO]])for(let i=1;i<=n;i++)linha(g,P[i-1][0],P[i-1][1],P[i][0],P[i][1],c,Math.max(1,Math.round(g1*(1-i/n*.35))));
  for(let j=0;j<galhos;j++){const i=1+Math.floor(acaso(seed+j*11)*(n-1)),[x,y]=P[i],s=acaso(seed+j*5)<.5?-1:1;raioNegro(x,y,x+s*(16+acaso(seed+j)*30),y+(y1>y0?1:-1)*(14+acaso(seed+j*2)*26),Math.max(1,e-1),seed+j*31+1);}}
// ---------- corrente: elos de ferro que rompem o chão e esticam até o alvo ----------
function correnteDoChao(x0,x1,y1,k,cx){if(k<=.02)return;const t=oni.t,X0=x0-cx,Y0=chao(x0)+6,X1=lerp(X0,x1-cx,k),Y1=lerp(Y0,y1,k),D=Math.hypot(X1-X0,Y1-Y0),n=Math.max(1,D/8|0),a=Math.atan2(Y1-Y0,X1-X0),c=Math.cos(a),s=Math.sin(a),o=i=>Math.sin(i/n*Math.PI)*((1-k)*-14+Math.sin(t*46+i)*.5);
  for(let i=0;i<=n;i++){const px=X0+c*i*8-s*o(i),py=Y0+s*i*8+c*o(i);if(py>chao(px+cx)+2)continue;if(i%2)for(const[w,cor]of[[2,'#08050f'],[0,'#4a3a70']])for(let j=-5;j<=5;j++)R(g,px+c*j-1-w/2,py+s*j-1-w/2,2+w,2+w,cor);
    else for(const[w,cor]of[[2,'#08050f'],[0,'#6f5aa6']])for(let q=0;q<16;q++){const b=q/16*TAU,u=Math.cos(b)*5.4,v=Math.sin(b)*3.4;R(g,px+c*u-s*v-1-w/2,py+s*u+c*v-1-w/2,2+w,2+w,w?cor:v<-1.5?'#c9b4ff':cor);}}
  if(k>.97)for(let q=0;q<14;q++){const b=q/14*TAU;R(g,x1-cx+Math.cos(b)*5-1,y1+Math.sin(b)*3.4-1,2,2,Math.sin(b)<-.3?'#b9a6e0':'#120c1e');}      // argola fechada no membro
  for(let i=-7;i<=7;i++){const h=(1-Math.abs(i)/8)*(3+2*acaso(i+x0));R(g,X0+i*1.5,chao(x0)+1-h,2,h+1,i%3?'#1c1426':'#5a4a78');}}                       // terra quebrada na saída
// prende um alvo: duas correntes nos comuns, quatro nos chefes, sempre espelhadas
function prende(e,cx,k){if(k<=0)return;membros(e).slice(0,e.T.chefe?4:2).forEach((m,i)=>{const s=m[0]>=e.x?1:-1;correnteDoChao(m[0]+s*(i<2?40:62),m[0],m[1],outCubic(clamp(k*1.25-(i>>1)*.2,0,1)),cx);});}
// ---------- espinho: espada negra que rompe o chão, ponta para cima ----------
function espinho(x,a,L,k,cx){const b=chao(x)+3,h=L*k,c=Math.cos(a),s=Math.sin(a),X=x-cx;if(h<3)return;for(let i=0;i<h;i+=.8){const u=1-(h-i)/L,m=4.6*Math.pow(Math.max(0,(h-i)/L),.55)*(L>60?1:.72)+.4;for(const[f,q]of[[1.3,VIO[0]]])R(g,X+c*i-m-f,b+s*i,m*2+f*2,1,q);R(g,X+c*i-m,b+s*i,m*2,1,PRETO);R(g,X+c*i+m-1,b+s*i,1,1,(i*.3-oni.t*9+x|0)%5?'#8a6ad0':'#f1e6ff');if(i>8&&i<h*.62)R(g,X+c*i-.5,b+s*i,1,1,'#2a1b48');}
  for(let i=-6;i<=6;i++){const q=(1-Math.abs(i)/7)*(4+3*acaso(i*3+x));R(g,X+i*1.8,b-2-q,2,q+2,i%3?'#1c1426':'#5a4a78');}}
// ---------- a sombra dele: o próprio corpo, três vezes maior, só contorno e olho ----------
const vultoDele={},SOMBRA=3.1;          // quantas vezes maior que ele
function sombraDele(q){if(vultoDele[q])return vultoDele[q];let w=100,h=72;const[,k]=novo(w,h);desenhaQuadro('pajau','Attack1',q,50,70,1,k,'#ffffff');const d=k.getImageData(0,0,w,h).data;let m=new Uint8Array(w*h);for(let i=0;i<w*h;i++)m[i]=d[i*4+3]>90?1:0;
  for(let v=0;v<2;v++){const M=new Uint8Array(w*h*4),p=(x,y)=>x<0||y<0||x>=w||y>=h?0:m[y*w+x];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const P=p(x,y),A=p(x,y-1),B=p(x+1,y),C=p(x-1,y),D=p(x,y+1),i=y*2*w*2+x*2;M[i]=C===A&&C!==D&&A!==B?A:P;M[i+1]=A===B&&A!==C&&B!==D?B:P;M[i+w*2]=D===C&&D!==B&&C!==A?C:P;M[i+w*2+1]=B===D&&B!==A&&D!==C?D:P;}m=M;w*=2;h*=2;}     // amplia sem virar bloco (EPX duas vezes)
  const w4=w;w=Math.round(w*SOMBRA/4);h=Math.round(h*SOMBRA/4);const[c,z]=novo(w,h),p=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&m[Math.floor(y*4/SOMBRA)*w4+Math.floor(x*4/SOMBRA)];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(p(x,y)){const b=!p(x-1,y)||!p(x+1,y)||!p(x,y-1),b2=!p(x-2,y)||!p(x+2,y)||!p(x,y-2);R(z,x,y,1,1,b?VIO[1]:b2?VIO[0]:PRETO);}return vultoDele[q]={c,w,h};}
