// Barra de vida nova: a vida é uma lâmina, a lua cortada mostra o R. Desenhada com o dobro de pontos, como o Pajau.
'use strict';
// lâmina inclinada: x,y canto de cima, l comprimento, h altura, c(v) = cor por linha (v de 0 a 1), ponta = quanto afina no fim
function fita(x,y,l,h,c,ponta=0,inc=.55){if(l<=0)return;for(let j=0;j<h;j+=.5){const v=j/h,d=(h-j)*inc,p=ponta*Math.abs(v-.15)/.85;g.fillStyle=typeof c==='function'?c(v):c;g.fillRect(Math.round((x+d)*2)/2,y+j,Math.max(.5,Math.round((l-p)*2)/2),.5);}}
const tons=(a,b,c,d)=>v=>v<.14?a:v<.45?b:v<.8?c:d;
const ROXOH={A:tons('#d9b0ff','#8a2be0','#5c14a6','#36086a'),B:tons('#8a5ac0','#4a1a78','#2c0d4c','#170628'),C:tons('#ffffff','#b48cff','#7a3df0','#43169a')};      // vida dos inimigos
const SANGUEH=tons('#d8404a','#a00d1c','#6c0712','#3b040b'),PERDIDA=tons('#f0dcd2','#c9a79c','#8f6d6a','#5b4248'),FERROH=tons('#3a3444','#1d1926','#15111c','#0d0a13');
let luaHud=null;
function fazLuaHud(){const[c,q]=novo(64,64),n=ruido(91),im=q.createImageData(64,64),d=im.data;for(let y=0;y<64;y++)for(let x=0;x<64;x++){const X=x-31.5,Y=y-31.5,corte=X*.42+Y,desl=corte>0?2:-2,r=Math.hypot(X-desl,Y+desl*.2);if(Math.abs(corte)<1.7||r>25)continue;
    const m=n(x/7,y/7)*.6+n(x/3,y/3)*.25+(1-r/25)*.15-(X+Y)*.006+(dither(x,y)-.5)*.16,k=m>.62?[244,240,255]:m>.48?[206,198,232]:m>.36?[150,140,190]:[98,88,140],i=(y*64+x)*4;d[i]=k[0];d[i+1]=k[1];d[i+2]=k[2];d[i+3]=255;}q.putImageData(im,0,0);return c;}
// ---------- brilho ----------
const somaLuz=f=>{g.save();g.globalCompositeOperation='lighter';f();g.restore();};
// reflexo que corre pela lâmina de tempos em tempos; l = trecho cheio
function reflexo(x,y,l,h,cada,fase,cor,larg2=16){const u=((amb.t+fase)%cada)/.75;if(u>1||l<6)return;const X=u*(l+larg2)-larg2;somaLuz(()=>{for(let i=0;i<larg2;i+=.5){const p=X+i;if(p<0||p>l)continue;g.globalAlpha=Math.sin(i/larg2*Math.PI)*.75;fita(x+p,y,.5,h,cor);}});}
function faisca(x,y,r,a,cor='#ffffff'){if(a<=0)return;somaLuz(()=>{g.globalAlpha=a;g.fillStyle=cor;g.fillRect(x-r,y,r*2+.5,.5);g.fillRect(x,y-r,.5,r*2+.5);g.fillRect(x-.5,y-.5,1.5,1.5);});}
// brasas que sobem da ponta da vida: posição só pelo tempo, sem guardar nada
function brasas(x,y,n,cores,s=0){somaLuz(()=>{for(let i=0;i<n;i++){const v=.7+acaso(i+s)*.6,u=(amb.t*v+acaso(i*7+s))%1;g.globalAlpha=(1-u)*.9;g.fillStyle=cores[i%cores.length];const e=u<.4?1:.5;g.fillRect(Math.round((x-u*(5+acaso(i*3+s)*9)+Math.sin(amb.t*4+i)*1.2)*2)/2,Math.round((y+3-u*11)*2)/2,e,e);}});}
// ponta de prata trabalhada entre a lua e a lâmina
function guardaPrata(x,y){for(let j=-9;j<=9;j+=.5){const k=Math.abs(j)/9,w=2.6*(1-k*k)+.8,X=x-j*.55+k*k*3.5;g.fillStyle='#05040a';g.fillRect(X-1,y+j,w+2,.5);g.fillStyle=k<.25?'#f4f2ff':k<.6?'#b4aecb':'#746e8c';g.fillRect(X,y+j,w,.5);g.fillStyle='#4a4560';g.fillRect(X+w-.5,y+j,.5,.5);}}
let hudHp=-1,hudGolpe=9,hudPronto=false,hudAcende=9,hudT=0;
function desenhaVida(){const dtH=clamp(amb.t-hudT,0,.1);hudT=amb.t;hudGolpe+=dtH;hudAcende+=dtH;if(pj.hp<hudHp)hudGolpe=0;hudHp=pj.hp;luaHud=luaHud||fazLuaHud();const n=pj.hpMax,L=n*14,v=clamp(pj.hp/n,0,1),a=clamp(hud.hpL/n,0,1),x=40,y=15,cheio=ult.fase==='carga'?1:ultAtiva()?1-ult.i/Math.max(1,ult.n):1-ult.cd/3.2,pronto=cheio>=1&&!ultAtiva(),pouca=v<=.34&&pj.hp>0,mx=25,my=24,q=hudGolpe<.3?1-hudGolpe/.3:0;if(pronto&&!hudPronto)hudAcende=0;hudPronto=pronto;
  somaLuz(()=>luz(x+L*v*.55,y+4,24+L*v*.2,pouca?'#c01830':'#7a1228',(pouca?.42+.25*Math.sin(amb.t*9):.3)+q*.5));
  fita(x-9,y-2,L+22,11,'#05040a',13);fita(x-7,y-1.5,L+18,10,FERROH,12);fita(x,y,L,7,'#1a0d14',6);if(a>v)fita(x,y,L*a,7,PERDIDA,a>.98?6:0);
  if(pouca)g.globalAlpha=.75+.25*Math.sin(amb.t*9);fita(x,y,L*v,7,SANGUEH,v>.98?6:0);g.globalAlpha=1;for(let i=1;i<n;i++)fita(x+i*14-.5,y,1,7,'#1a0d14');
  fita(x-4,y-1.5,L+14,.5,'#d9d5ea',0,0);fita(x-6,y+8,L+13,.5,'#57516c',0,0);
  reflexo(x,y,L*v,7,3.6,0,'#e0606a');if(q>0)somaLuz(()=>{g.globalAlpha=q;fita(x,y,L*v,7,'#ffffff');});
  if(v>0){const X=x+L*v;if(v<.98)somaLuz(()=>{g.globalAlpha=.65+.35*Math.sin(amb.t*6);fita(X-1.5,y,1.5,7,'#d8303c',0);});brasas(X,y,pouca?9:6,['#e0303c','#a00d1c','#ff5a5a']);}
  faisca(x+L+11,y-1.5,2+2*Math.max(0,Math.sin(amb.t*1.7)),.35+.45*Math.max(0,Math.sin(amb.t*1.7)));guardaPrata(x-4,y+4);                                          // fio de prata
  if(v>0)for(let i=0;i<5;i++){const u=(amb.t*(.16+acaso(i)*.12)+acaso(i*5))%1,X=x+3+acaso(i*3)*(L*v-6),h=u<.6?u*7:4.2;g.globalAlpha=u<.6?1:Math.max(0,1-(u-.6)/.4);g.fillStyle='#7a0814';g.fillRect(X,y+7,.5,h);g.fillStyle='#b3101f';g.fillRect(X-.5,y+7+h+(u>.6?(u-.6)*(u-.6)*70:0),1.5,1.5);}      // a lâmina pinga
  g.globalAlpha=1;
  for(let i=0;i<4;i++){const k=clamp(pj.guarda-i,0,1);fita(x+1+i*15,y+11,13.5,3,'#0b0910');if(k>0)fita(x+1.5+i*15,y+11.5,12.5*k,2,k>=1?tons('#e4f8ff','#8fd0f0','#4f8fb8','#4f8fb8'):'#3f5f80');}
  reflexo(x+1,y+11,Math.max(0,pj.guarda)*15,3,4.4,1.3,'#e8fbff',10);
  const s=estagio(),T=tetoR();for(let i=0;i<4;i++){const p=FOME.passos,k=i===0?1:clamp((fome.v-p[i-1])/(p[i]-p[i-1]),0,1);fita(x-1+i*15,y+16.5,13.5,3,'#0b0910');if(i<T)fita(x-.5+i*15,y+17,i<s?12.5:12.5*k,2,i<s?FOME.cores[i]:'#45386a');}
  for(let i=0;i<s&&i<4;i++)somaLuz(()=>{g.globalAlpha=.25+.25*Math.sin(amb.t*4-i*.9);fita(x-.5+i*15,y+16.5,12.5,3,FOME.cores[i]);});
  if(s>=4)brasas(x+58,y+15,5,[FOME.cores[3],'#ffffff'],40);
  luz(mx,my,30,'#6a4cff',pronto?.5+.16*Math.sin(amb.t*2.6):.16);if(hudAcende<.6)luz(mx,my,20+hudAcende*50,'#cfc4ff',(1-hudAcende/.6)*.9);g.fillStyle='#05040a';g.beginPath();g.arc(mx,my,16.5,0,TAU);g.fill();g.fillStyle='#8d87a4';g.beginPath();g.arc(mx,my,15.5,0,TAU);g.fill();g.fillStyle='#0c0914';g.beginPath();g.arc(mx,my,14.8,0,TAU);g.fill();
  g.globalAlpha=.22;g.drawImage(luaHud,mx-16,my-16,32,32);g.globalAlpha=pronto?1:.8;const c=Math.round(64*clamp(cheio,0,1));if(c>0)g.drawImage(luaHud,0,64-c,64,c,mx-16,my+16-c/2,32,c/2);g.globalAlpha=1;
  g.strokeStyle='#e9e6f6';g.lineWidth=.5;g.beginPath();g.arc(mx,my,15.6,-2.6,-1.1);g.stroke();
  if(pronto){const b=(amb.t%3.2)/.6;somaLuz(()=>{g.save();g.beginPath();g.arc(mx,my,14.5,0,TAU);g.clip();g.globalAlpha=.55+.3*Math.sin(amb.t*2.6);g.fillStyle='#b8a4ff';for(let i=-15;i<15;i+=.5)g.fillRect(mx+i,my-i*.42-.5,.5,1);if(b<1)for(let i=-15;i<15;i+=.5){g.globalAlpha=Math.max(0,1-Math.abs(i/15-(b*2.6-1.3))*2.2);g.fillStyle='#ffffff';g.fillRect(mx+i,my-i*.42-1,.5,2);}g.restore();});if(b>.7&&b<1.5)faisca(mx+13.5,my-5.5,5*Math.sin((b-.7)/.8*Math.PI),Math.sin((b-.7)/.8*Math.PI));}}
desenhaFomeHud=function(){if(fome.pisca>0){g.globalAlpha=Math.min(1,fome.pisca);textoS(g,'ESPADA '+FOME.nomes[estagio()-1],40,40,FOME.cores[estagio()-1]);g.globalAlpha=1;}};
const BRASAH=tons('#ffe2a0','#e8873a','#a84a1e','#5e2412'),CINZAH=tons('#e8cdb8','#b98d74','#7a5848','#4a342e');
function barraChefe2(x,y,l,v,a,post,tonto,fase){fita(x-8,y-2,l+18,10,'#05040a',12);fita(x-6,y-1.5,l+14,9,FERROH,10);fita(x,y,l,6,'#1c1012',5);if(a>v)fita(x,y,l*a,6,CINZAH,a>.98?5:0);fita(x,y,l*v,6,fase===2?tons('#f6e4ff','#c060ff','#8420d8','#450a80'):ROXOH[roxo],v>.98?5:0);fita(x-3,y-1.5,l+12,.5,'#cfc4e4',0,0);somaLuz(()=>luz(x+l*v,y+3,fase===2?22:15,'#7a2aff',.45+.12*Math.sin(amb.t*5)));reflexo(x,y,l*v,6,4.2,.8,'#e8d0ff',22);if(v>0)brasas(x+l*v,y,fase===2?12:6,['#b45cff','#7a2aff','#e8d0ff'],80);fita(x+l/2-.5,y,1,6,'#05040a');fita(x,y+9,l,1.5,'#1a1620',3);fita(x,y+9,l*post,1.5,tonto?'#ffffff':'#ffe2a0',post>.98?3:0);}
