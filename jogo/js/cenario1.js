// Cenário do capítulo 1 com a arte CC0 do cemitério (ferramentas/gerar_cenario1.py), no mesmo dobro de pontos do Pajau.
// O chão, as pedras e as árvores continuam nos lugares de terreno.js: aqui só muda a pele.
'use strict';
const imgCN1=new Image();totalImg++;imgCN1.onload=()=>prontos++;imgCN1.src=CN1.src;
function peca1(q,n,x,y,f=1,k=1){const[a,b,w,h]=CN1.p[n],W2=w/2*k,H2=h/2*k;q.save();q.translate(Math.round(x*2)/2,Math.round(y*2)/2);if(f<0)q.scale(-1,1);q.drawImage(imgCN1,a,b,w,h,-W2/2,-H2,W2,H2);q.restore();}      // x,y = meio da base
// [peça, x, lado]: fundo fica atrás de casas e cercas; frente, junto do chão
const FUNDO1=[['arv3',476,1],['arv1',690,-1],['arv3',1010,1],['arv2',1210,1],['arv3',1404,-1],['arv1',1500,1],['arv2',1850,1],['arv3',1990,-1],['arv1',2450,1],['arv3',2590,1],['arv2',2790,-1],['arv3',3360,1],['arv1',3470,-1],['arv3',3960,-1]];
const FRENTE1=[['vulto',604,1],['moita',720,1],['cruz',795,1],['lapa',905,1],['tufo',980,1],['lapb',1165,1],['moita',1300,-1],['cruz',1345,-1],['lapc',1445,1],['vulto',1880,-1],['lapa',1935,1],['moita',2405,1],['cruz',2560,1],['lapb',2655,1],['tufo',2735,1],['lapc',2800,-1],['moita',3140,1],['vulto',3215,1],['cruz',3300,1],['lapa',3395,-1],['moita',3530,-1],['lapb',3610,1],['cruz',3720,-1],['moita',3830,1],['lapc',3905,1]];
const PT=512,pt1=new Map(),FIM1=6850;                 // o chão de ossos vai até a entrada da rua do capítulo 2
const FUNDO2=[['arv3',4480,1],['arv2',4890,1],['arv3',5230,-1],['arv1',5560,1],['arv3',5960,1],['arv2',6330,-1]],FRENTE2=[['lapa',4380,1],['cruz',4740,-1],['vulto',5090,1],['lapb',5490,1],['cruz',5890,1],['lapc',6030,1],['lapa',6720,1]];
function tiraDeChao(q,x,y,u){const[a,b,w]=CN1.p.chao,t=Math.floor(u/64),s=t%2?63.5-((u%64)+64)%64:((u%64)+64)%64;q.drawImage(imgCN1,a+Math.min(w-1,Math.round(s*2)),b,1,96,x,y-22,.5,48);}
function fazParte1(i){const x0=i*PT,[c,q]=novo(PT*2,(AB+250)*2);q.scale(2,2);q.translate(-x0,250);
  for(const[a,b,h]of PEDRAS){if(b<x0-10||a>x0+PT+10)continue;const y0=Math.round(chao((a+b)/2)-h),[sx,sy]=CN1.p.chao;      // pedra escalável: muro de ossos
    for(let x=a-3;x<b+3;x+=.5){const p=chao(x)+6,fora=x<a?a-x:x>b?x-b:0;for(let y=y0+fora*3,l=0;y<p;y+=24,l++){const s=(((x-a)+l*23)%64+64)%64;q.drawImage(imgCN1,sx+(s*2|0),sy+48,1,48,x,y,.5,Math.min(24,p-y));}}
    const s=q.createLinearGradient(0,y0,0,y0+h);s.addColorStop(0,'rgba(8,5,16,0)');s.addColorStop(1,'rgba(8,5,16,.62)');q.globalCompositeOperation='source-atop';q.fillStyle=s;q.fillRect(a-4,y0,b-a+8,h+6);q.globalCompositeOperation='source-over';
    for(let x=a-3;x<b+3;x+=.5)tiraTopo(q,x,y0,x-a);}
  for(const t of ARVORES)if(Math.abs(t.x-x0-PT/2)<PT/2+180)vesteArvore(q,t);
  for(const[n,x,f]of x0<CAP1-99?FRENTE1:FRENTE2)if(Math.abs(x-x0-PT/2)<PT/2+60)peca1(q,n,x,chao(x)+3,f);
  for(let x=x0;x<Math.min(x0+PT,FIM1);x+=.5){const y=Math.round(chao(x)*2)/2+1,fim=x>FIM1-90?(FIM1-x)/90:1;if(dither(x*2|0,3)>fim)continue;R2(q,x,y+25,.5,AB-y,'#09070e');tiraDeChao(q,x,y,x);}
  if(x0>=CAP1-99){q.globalCompositeOperation='source-atop';q.fillStyle='rgba(22,40,54,.4)';q.fillRect(x0,-250,PT,AB+250);}
  return c;}
// Árvore escalável: tronco de ossos da árvore grande do pack, galhos com musgo. Os galhos ficam onde o jogo já os tinha.
function vesteArvore(q,a){const[sx,sy]=CN1.p.arv3,b=chao(a.x)+3,E=a.h/205,R0=212,RN=104;      // trecho do tronco usado, em pontos: linhas R0..R0+RN
  for(const[l,h,c]of a.g){const y=Math.round(chao(a.x)-h);for(let i=0;i<c;i+=.5){const x=a.x+l*i,e=lerp(13,3,i/c)+acaso(i*2|0)*1.6;R2(q,x,y,.5,e,'#0b0811');R2(q,x,y+1,.5,e*.34,'#3a2c44');if(acaso((i*2|0)+h)>.8)R2(q,x,y+2,.5,e*.3,'#70606f');}}
  for(let y=0;y<a.h;y+=.5){const t=y/a.h,l=(34*Math.pow(1-t,1.15)+13+(t<.1?(.1-t)*210:0))*(.55+E*.45),m=(y*2|0)%(RN*2),lin=R0+(RN-1-(m<RN?m:RN*2-1-m)),c=a.x+Math.sin(t*5)*3;q.drawImage(imgCN1,sx+104,sy+lin,100,1,c-l*.62,b-y,l*1.24,.5);}
  for(const[l,h,c]of a.g){const y=Math.round(chao(a.x)-h),x0=Math.min(a.x-l*9,a.x+l*c),x1=Math.max(a.x-l*9,a.x+l*c);for(let x=x0;x<x1;x+=.5){const[p,w]=CN1.p.chao,s=((x-x0)%64+64)%64;q.drawImage(imgCN1,p+(s*2|0),w+18,1,26,x,y-6.5,.5,9);}}}
function R2(q,x,y,w,h,c){q.fillStyle=c;q.fillRect(x,y,w,h);}
function tiraTopo(q,x,y,u){const[a,b]=CN1.p.chao,s=((u%64)+64)%64;q.drawImage(imgCN1,a+(s*2|0),b+14,1,38,x,y-15,.5,19);}
const desenhaPlanoAntes=desenhaPlano;
desenhaPlano=function(cx){const no1=hist.cap===1||hist.cap===2&&cx<FIM1;if(!no1||!jogo.comecou&&hist.cap>2){desenhaPlanoAntes(cx);return;}
  for(const[n,x,f]of hist.cap===1?FUNDO1:FUNDO2)if(x>cx-120&&x<cx+W+120)peca1(g,n,x-cx,chao(x)+4,f,n==='arv3'?1.15:1);
  desenhaPlanoAntes(cx);
  for(let i=Math.floor(cx/PT);i*PT<Math.min(cx+W,FIM1);i++){if(i<0)continue;let c=pt1.get(i);if(!c){c=fazParte1(i);pt1.set(i,c);if(pt1.size>6)pt1.delete(pt1.keys().next().value);}g.drawImage(c,i*PT-cx,-250,PT,AB+250);}};
// Camadas de longe: serra pontuda e colinas de covas no lugar do carnaubal
function camada1(i,n,f,y,passo){const L=LB+(CAP3-LB)*f+LB*2.2,[c,q]=novo(L*2,H*2);q.scale(2,2);const[a,b,w,h]=CN1.p[n];for(let x=0,k=0;x<L;x+=w/2*passo,k++){q.save();if(k%2){q.translate(x*2+w/2*passo,0);q.scale(-1,1);}q.drawImage(imgCN1,a,b,w,h,x,y,w/2*passo+.5,h/2*passo);q.restore();}amb.camadas[i]={c,f,d:2};}
const montaAntes=montaAmbiente;
montaAmbiente=function(){montaAntes();camada1(2,'montes',.3,116,1);camada1(3,'colinas',.56,150,1);};
