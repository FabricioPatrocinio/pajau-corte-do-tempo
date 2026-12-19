// Cenário do capítulo 1 e da estrada do 2: cemitério de hoje em campo aberto do Piauí (ferramentas/gerar_cenario1.py).
// As peças vêm na cor da tarde; de noite usa-se a mesma folha escurecida. Galhos, pedras e chão seguem os lugares de terreno.js.
'use strict';
const imgCN1=new Image();totalImg++;imgCN1.onload=()=>prontos++;imgCN1.src=CN1.src;
let folhaNoite=null;
function noite1(){if(folhaNoite)return folhaNoite;const[c,q]=novo(imgCN1.width,imgCN1.height);q.drawImage(imgCN1,0,0);q.globalCompositeOperation='multiply';R(q,0,0,c.width,c.height,'#6660a0');q.globalCompositeOperation='destination-in';q.drawImage(imgCN1,0,0);return folhaNoite=c;}
let folha1=null;                                           // qual das duas está em uso
function peca1(q,n,x,y,f=1,k=1){const[a,b,w,h]=CN1.p[n],W2=w/2*k,H2=h/2*k;q.save();q.translate(Math.round(x*2)/2,Math.round(y*2)/2);if(f<0)q.scale(-1,1);q.drawImage(folha1,a,b,w,h,-W2/2,-H2,W2,H2);q.restore();}      // x,y = meio da base
// [peça, x, lado, tamanho]. FUNDO fica atrás de casas e cercas; FRENTE, junto do chão. O cemitério vai até 470; depois é campo e estrada.
const FUNDO1=[['caju',14,1,1.15],['carn',300,1,1.1],['carn',338,-1,.86],['velha',566,1,1],['carn',690,-1,1],['caju',1010,1,1.1],['carn',1210,1,1.15],['carn',1250,-1,.9],['caju',1404,-1,1],['carn',1500,1,1],['velha',1850,1,.95],['carn',1990,-1,1.1],['caju',2450,1,1.1],['carn',2560,1,1],['carn',2600,-1,1.2],['caju',2790,-1,1],['velha',3360,1,1],['carn',3470,-1,1.1],['carn',3960,-1,1],['caju',4040,1,1]];
const FRENTE1=[['tuma',62,1],['dele',97,1],['tumc',176,1],['tumb',282,-1],['cruz',376,1],['tuma',418,1],['tumb',462,1],['cerca',500,1],['cerca',534,1],['moita',604,1],['cupim',722,1],['tufo',795,1],['moita',905,1],['tufo',980,1],['cupim',1165,1],['moita',1300,-1],['tufo',1345,-1],['cruz',1445,1],['moita',1890,-1],['tufo',1935,1],['cupim',2405,1],['moita',2560,1],['tufo',2655,1],['moita',2735,1],['cruz',3140,1],['moita',3215,1],['cupim',3300,1],['tufo',3395,-1],['moita',3530,-1],['tufo',3610,1],['cupim',3720,-1],['moita',3830,1],['tufo',3905,1]];
const PT=512,pt1=new Map(),FIM1=6850;                 // o barro vai até a entrada da rua do capítulo 2
const FUNDO2=[['carn',4480,1,1.1],['carn',4530,-1,.9],['caju',4890,1,1.1],['velha',5230,-1,1],['carn',5560,1,1],['carn',5960,1,1.15],['caju',6330,-1,1]],FRENTE2=[['moita',4380,1],['cruz',4740,-1],['cupim',5090,1],['moita',5490,1],['tufo',5890,1],['cupim',6030,1],['moita',6720,1]];
const TARDE_ATE=1536;                                      // só este trecho é visto com o sol ainda no céu
function tiraDeChao(q,x,y,u){const[a,b,w]=CN1.p.chao,t=Math.floor(u/64),s=t%2?63.5-((u%64)+64)%64:((u%64)+64)%64;q.drawImage(folha1,a+Math.min(w-1,Math.round(s*2)),b,1,96,x,y-22,.5,48);}
function fazParte1(i,tarde){folha1=tarde?imgCN1:noite1();const x0=i*PT,[c,q]=novo(PT*2,(AB+250)*2),fundo=tarde?'#0d080c':'#060409';q.scale(2,2);q.translate(-x0,250);
  if(tarde)fundoDe1(q,x0+PT/2,PT/2+130,0);
  for(const p of PEDRAS)if(p[1]>x0-10&&p[0]<x0+PT+10)ruina1(q,...p,tarde);
  for(const t of ARVORES)if(Math.abs(t.x-x0-PT/2)<PT/2+180)vesteArvore(q,t);
  for(const[n,x,f]of x0<CAP1-99?FRENTE1:FRENTE2)if(Math.abs(x-x0-PT/2)<PT/2+60)peca1(q,n,x,chao(x)+3,f);
  for(let x=x0;x<Math.min(x0+PT,FIM1);x+=.5){const y=Math.round(chao(x)*2)/2+1,fim=x>FIM1-90?(FIM1-x)/90:1;if(dither(x*2|0,3)>fim)continue;R2(q,x,y+25,.5,AB-y,fundo);tiraDeChao(q,x,y,x);}
  if(x0>=CAP1-99){q.globalCompositeOperation='source-atop';q.fillStyle='rgba(22,40,54,.34)';q.fillRect(x0,-250,PT,AB+250);}
  return c;}
// Árvore escalável: tronco da árvore velha, galhos onde o jogo já os tinha, com casca e folha
function vesteArvore(q,a){const[sx,sy,tw,th]=CN1.p.tronco,b=chao(a.x)+3,E=a.h/205,T=folha1===imgCN1?['#2a1a1c','#5a3a30','#9a6a4c','#7a7c3c']:['#110c16','#2e2230','#5a4658','#34383c'];
  for(const[l,h,c]of a.g){const y=Math.round(chao(a.x)-h);for(let i=0;i<c;i+=.5){const x=a.x+l*i,e=lerp(13,3,i/c)+acaso(i*2|0)*1.6;R2(q,x,y,.5,e,T[0]);R2(q,x,y+1,.5,e*.34,T[1]);if(acaso((i*2|0)+h)>.8)R2(q,x,y+2,.5,e*.3,T[2]);}}
  for(let y=0;y<a.h;y+=.5){const t=y/a.h,l=(34*Math.pow(1-t,1.15)+13+(t<.1?(.1-t)*210:0))*(.55+E*.45),m=(y*2|0)%(th*2),lin=th-1-(m<th?m:th*2-1-m),c=a.x+Math.sin(t*5)*3;q.drawImage(folha1,sx,sy+lin,tw,1,c-l*.5,b-y,l,.5);}
  {const[vx,vy,vw]=CN1.p.velha,alt=290,k=.5*(.8+E*.25);q.drawImage(folha1,vx,vy,vw,alt,a.x-vw*k*.47,b-a.h-alt*k*.62,vw*k,alt*k);}      // copa
  for(const[l,h,c]of a.g){const y=Math.round(chao(a.x)-h),x0=Math.min(a.x-l*9,a.x+l*c),x1=Math.max(a.x-l*9,a.x+l*c);for(let x=x0;x<x1;x+=.5){R2(q,x,y,.5,1,T[2]);const v=acaso(x*2+h*7);if(v>.62)R2(q,x,y-1-v*2,.5,2+v*2,T[3]);if(v<.16)R2(q,x,y+4,.5,3+v*40,T[3]);}}}
function R2(q,x,y,w,h,c){q.fillStyle=c;q.fillRect(x,y,w,h);}
// Coluna escalável: parede que sobrou de casa derrubada, tijolo à vista com resto de reboco
function ruina1(q,a,b,h,tarde){const y0=Math.round(chao((a+b)/2)-h),C=tarde?['#4a2a24','#8a4c38','#a8623f','#c9855a','#c8b8a0','#a39480']:['#1c141f','#3f2832','#503340','#6d4a52','#6a6682','#514d68'];
  for(let x=a;x<b;x+=.5){const pe=chao(x)+6;for(let y=y0;y<pe;y+=.5){const l=Math.floor((y-y0)/4),u=x-a+(l%2?5:0),t=Math.floor(u/10),jx=((u%10)+10)%10<.7,jy=(y-y0)%4<.7,n=acaso(l*7.3+t*3.1+a),reb=Math.sin(x*.17+a)+Math.sin(y*.13+a*.7)+Math.sin((x+y)*.31)*.4>.75&&y>y0+3,g0=acaso((x*2|0)*1.7+(y*2|0)*9.1);
      if((x<a+4||x>b-4)&&l%2===(x<a+4?0:1)&&acaso(l+a)>.55&&!reb)continue;                       // ponta de tijolo faltando
      let c=jx||jy?C[0]:n>.75?C[3]:n>.35?C[2]:C[1];if(reb)c=g0>.9?C[5]:g0<.05?C[0]:C[4];else if(g0>.94)c=C[0];R2(q,x,y,.5,.5,c);}
    R2(q,x,y0,.5,1,C[4]);if(acaso(x*5)>.72)R2(q,x,y0-1-acaso(x*9)*3,.5,4,tarde?'#8a7a42':'#3c4048');}
  const s=q.createLinearGradient(a,0,b,0);s.addColorStop(0,'rgba(10,6,16,.4)');s.addColorStop(.5,'rgba(10,6,16,0)');q.fillStyle=s;q.globalCompositeOperation='source-atop';q.fillRect(a,y0,b-a,h+6);q.globalCompositeOperation='source-over';}
function fundoDe1(q,meio,raio,cx){for(const[n,x,f,k]of hist.cap===1?FUNDO1:FUNDO2)if(Math.abs(x-meio)<raio)peca1(q,n,x-cx,chao(x)+4,f,k);}
const desenhaPlanoAntes=desenhaPlano;
function partes1(cx,tarde){for(let i=Math.floor(cx/PT);i*PT<Math.min(cx+W,tarde?TARDE_ATE:FIM1);i++){if(i<0)continue;const id=tarde?'t'+i:i;let c=pt1.get(id);if(!c){c=fazParte1(i,tarde);pt1.set(id,c);if(pt1.size>6)pt1.delete(pt1.keys().next().value);}g.drawImage(c,i*PT-cx,-250,PT,AB+250);}}
desenhaPlano=function(cx){const no1=hist.cap===1||hist.cap===2&&cx<FIM1,k=hist.cap===1&&jogo.comecou?poente.k:0;if(!no1||!jogo.comecou&&hist.cap>2){desenhaPlanoAntes(cx);return;}
  if(k<1){folha1=noite1();fundoDe1(g,cx+W/2,W/2+130,cx);desenhaPlanoAntes(cx);partes1(cx,false);}
  if(k>0){g.globalAlpha=k;partes1(cx,true);g.globalAlpha=1;}};
// Camadas de longe, de noite: campo com morro de topo reto e carnaubal; cerca e postes
function camada1(i,n,f,y){const L=LB+(CAP3-LB)*f+LB*2.2,[c,q]=novo(L*2,H*2);const[a,b,w,h]=CN1.p[n];for(let x=0,k=0;x<L*2;x+=w,k++){q.save();if(k%2&&n==='montes'){q.translate(x+w,0);q.scale(-1,1);}else q.translate(x,0);q.drawImage(imgCN1,a,b,w,h,0,y*2,w,h);q.restore();}amb.camadas[i]={c,f,d:2};}
const montaAntes=montaAmbiente;
montaAmbiente=function(){const guarda=[cemiterio,mausoleu,portao,cruzeiro,ossada,desenhaTumulo,desenhaArvore,desenhaPilar],nada=()=>{};cemiterio=mausoleu=portao=ossada=desenhaTumulo=desenhaArvore=desenhaPilar=nada;const cz=cruzeiro;cruzeiro=(q,x,b)=>{if(x>CAP1)cz(q,x,b);};      // o cemitério antigo, feito em código, sai
  montaAntes();[cemiterio,mausoleu,portao,cruzeiro,ossada,desenhaTumulo,desenhaArvore,desenhaPilar]=guarda;amb.capim=amb.capim.filter(c=>Math.abs(c.x-TUMULO)>52);camada1(2,'montes',.12,128);camada1(3,'colinas',.36,100);};
