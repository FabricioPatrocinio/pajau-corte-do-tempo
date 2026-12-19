// Barra de vida nova: a vida é uma lâmina, a lua cortada mostra o R. Desenhada com o dobro de pontos, como o Pajau.
'use strict';
// lâmina inclinada: x,y canto de cima, l comprimento, h altura, c(v) = cor por linha (v de 0 a 1), ponta = quanto afina no fim
function fita(x,y,l,h,c,ponta=0,inc=.55){if(l<=0)return;for(let j=0;j<h;j+=.5){const v=j/h,d=(h-j)*inc,p=ponta*Math.abs(v-.15)/.85;g.fillStyle=typeof c==='function'?c(v):c;g.fillRect(Math.round((x+d)*2)/2,y+j,Math.max(.5,Math.round((l-p)*2)/2),.5);}}
const tons=(a,b,c,d)=>v=>v<.14?a:v<.45?b:v<.8?c:d;
const SANGUEH=tons('#ff9c9c','#c8283e','#8e1428','#540a1a'),PERDIDA=tons('#f0dcd2','#c9a79c','#8f6d6a','#5b4248'),FERROH=tons('#3a3444','#1d1926','#15111c','#0d0a13');
let luaHud=null;
function fazLuaHud(){const[c,q]=novo(64,64),n=ruido(91),im=q.createImageData(64,64),d=im.data;for(let y=0;y<64;y++)for(let x=0;x<64;x++){const X=x-31.5,Y=y-31.5,corte=X*.42+Y,desl=corte>0?2:-2,r=Math.hypot(X-desl,Y+desl*.2);if(Math.abs(corte)<1.7||r>25)continue;
    const m=n(x/7,y/7)*.6+n(x/3,y/3)*.25+(1-r/25)*.15-(X+Y)*.006+(dither(x,y)-.5)*.16,k=m>.62?[244,240,255]:m>.48?[206,198,232]:m>.36?[150,140,190]:[98,88,140],i=(y*64+x)*4;d[i]=k[0];d[i+1]=k[1];d[i+2]=k[2];d[i+3]=255;}q.putImageData(im,0,0);return c;}
function desenhaVida(){luaHud=luaHud||fazLuaHud();const n=pj.hpMax,L=n*14,v=clamp(pj.hp/n,0,1),a=clamp(hud.hpL/n,0,1),x=40,y=15,cheio=ult.fase==='carga'?1:ultAtiva()?1-ult.i/Math.max(1,ult.n):1-ult.cd/3.2,pronto=cheio>=1&&!ultAtiva(),pouca=v<=.34&&pj.hp>0,mx=25,my=24;
  fita(x-9,y-2,L+22,11,'#05040a',13);fita(x-7,y-1.5,L+18,10,FERROH,12);fita(x,y,L,7,'#1a0d14',6);if(a>v)fita(x,y,L*a,7,PERDIDA,a>.98?6:0);
  if(pouca)g.globalAlpha=.75+.25*Math.sin(amb.t*9);fita(x,y,L*v,7,SANGUEH,v>.98?6:0);g.globalAlpha=1;for(let i=1;i<n;i++)fita(x+i*14-.5,y,1,7,'#1a0d14');
  fita(x-4,y-1.5,L+12,.5,'#b9b4cc',0,0);                                          // fio de prata
  for(let i=0;i<4;i++){const k=clamp(pj.guarda-i,0,1);fita(x+1+i*15,y+11,13.5,3,'#0b0910');if(k>0)fita(x+1.5+i*15,y+11.5,12.5*k,2,k>=1?tons('#e4f8ff','#8fd0f0','#4f8fb8','#4f8fb8'):'#3f5f80');}
  const s=estagio(),T=tetoR();for(let i=0;i<4;i++){const p=FOME.passos,k=i===0?1:clamp((fome.v-p[i-1])/(p[i]-p[i-1]),0,1);fita(x-1+i*15,y+16.5,13.5,3,'#0b0910');if(i<T)fita(x-.5+i*15,y+17,i<s?12.5:12.5*k,2,i<s?FOME.cores[i]:'#45386a');}
  if(pronto)luz(mx,my,26,'#7a5cff',.3+.12*Math.sin(amb.t*3));g.fillStyle='#05040a';g.beginPath();g.arc(mx,my,16.5,0,TAU);g.fill();g.fillStyle='#8d87a4';g.beginPath();g.arc(mx,my,15.5,0,TAU);g.fill();g.fillStyle='#0c0914';g.beginPath();g.arc(mx,my,14.8,0,TAU);g.fill();
  g.globalAlpha=.22;g.drawImage(luaHud,mx-16,my-16,32,32);g.globalAlpha=pronto?1:.8;const c=Math.round(64*clamp(cheio,0,1));if(c>0)g.drawImage(luaHud,0,64-c,64,c,mx-16,my+16-c/2,32,c/2);g.globalAlpha=1;}
desenhaFomeHud=function(){if(fome.pisca>0){g.globalAlpha=Math.min(1,fome.pisca);textoS(g,'ESPADA '+FOME.nomes[estagio()-1],40,40,FOME.cores[estagio()-1]);g.globalAlpha=1;}};
const BRASAH=tons('#ffe2a0','#e8873a','#a84a1e','#5e2412'),CINZAH=tons('#e8cdb8','#b98d74','#7a5848','#4a342e');
function barraChefe2(x,y,l,v,a,post,tonto,fase){fita(x-8,y-2,l+18,10,'#05040a',12);fita(x-6,y-1.5,l+14,9,FERROH,10);fita(x,y,l,6,'#1c1012',5);if(a>v)fita(x,y,l*a,6,CINZAH,a>.98?5:0);fita(x,y,l*v,6,fase===2?tons('#fff0c0','#ff9a45','#d8501c','#7c2410'):BRASAH,v>.98?5:0);fita(x+l/2-.5,y,1,6,'#05040a');fita(x,y+9,l,1.5,'#1a1620',3);fita(x,y+9,l*post,1.5,tonto?'#ffffff':'#ffe2a0',post>.98?3:0);}
