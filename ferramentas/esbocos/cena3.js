// Esboço parado do Pajau novo e do R de um corte só, na cena real. Não faz parte do jogo. Precisa de window.P3 (imagens de pajau3.py em data URI).
'use strict';
{const im={};for(const k in P3){im[k]=new Image();im[k].src=P3[k];}
const mostra=()=>{saida.imageSmoothingEnabled=false;saida.drawImage(buf,0,0,tela.width,tela.height);};
const poe=(k,x)=>{const X=Math.round(x),Y=Math.round(chao(x+cam.x)-cam.y);R(g,X-11,Y+1,24,2,'#0b0711');g.drawImage(im[k],X-50,Y-69);};
const calma=()=>{hud.t=9;hist.dica=null;legendas.length=0;pj.imune=0;ult.fase='nada';ult.escuro=0;oni.lua=oni.k=0;fx.treme=0;};
// o atual, a opção A e a opção B, lado a lado
window.TRIO=()=>{calma();inimigos.length=0;desenha();poe('a',pj.x-cam.x+90);poe('b',pj.x-cam.x+180);mostra();};
// R novo: nada explode. O mundo perde a cor, uma linha de 1 px atravessa tudo, e o que está acima dela escorregou
window.UMCORTE=(k,o={})=>{const{ang=-.2,ox=300,oy=170,dx=5,px=150}=o;calma();const X=pj.x;pj.x=-9999;desenha();pj.x=X;
  const c=Math.cos(ang),s=Math.sin(ang),w=buf.width,h=buf.height,lado=(x,y)=>-(x-ox)*s+(y-oy)*c,[A,q]=novo(w,h);q.drawImage(buf,0,0);const I=q.getImageData(0,0,w,h),D=I.data,[B,r]=novo(w,h),J=r.createImageData(w,h),E=J.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const l=lado(x,y),cima=l<0,X0=clamp(Math.round(cima?x-dx*c:x),0,w-1),Y0=clamp(Math.round(cima?y-dx*s:y),0,h-1),i=(Y0*w+X0)*4,j=(y*w+x)*4,L=D[i]*.3+D[i+1]*.5+D[i+2]*.2,m=.82,v=cima?.92:.66;
    E[j]=(D[i]*(1-m)+L*m*.96)*v;E[j+1]=(D[i+1]*(1-m)+L*m*.96)*v;E[j+2]=(D[i+2]*(1-m)+L*m*1.12)*v;E[j+3]=255;if(l>=0&&l<1.6){E[j]=4;E[j+1]=3;E[j+2]=8;}}
  r.putImageData(J,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(B,0,0);
  for(let t=-600;t<600;t++){const x=ox+t*c,y=oy+t*s,d=Math.abs(t+20)/330,a=1-d;if(a<=0)continue;g.globalAlpha=Math.min(1,a*1.5);R(g,x,y,1,1,a>.45?'#ffffff':'#b9b4dc');}
  g.globalAlpha=1;poe(k,px);g.restore();mostra();};}
