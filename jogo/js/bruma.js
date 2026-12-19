// Névoa entre capítulos (decisão do usuário): nada de portal. A estrada some na névoa, Pajau entra andando e sai em outra parte do mapa.
'use strict';
const BRUMA={entra:TX-96,passo:46,dura:3.8,some:4.5};
const bruma={k:0,dir:1,nuvens:null};
function fazFumo(){const cor=[['#8b86a6',.5],['#5f5a78',.6],['#b3aec6',.34]];bruma.nuvens=cor.map(([c,a],j)=>{const L=150,A=64,[cv,q]=novo(L,A);for(let y=0;y<A;y+=2)for(let x=0;x<L;x+=2){const d=Math.hypot((x-L/2)/(L/2),(y-A/2)/(A/2)),v=1-d+Math.sin(x*.09+j*2)*.08+Math.sin(y*.17+x*.05)*.07;if(v<=0)continue;const n=Math.min(1,v*1.5)+(dither(x/2,y/2)-.5)*.16;q.globalAlpha=clamp(Math.round(n*6)/6,0,1)*a;R(q,x,y,2,2,c);}return cv;});}
function fumo(i,x,y,a){if(a<=.02)return;g.globalAlpha=Math.min(1,a);g.drawImage(bruma.nuvens[i%3],Math.round(x-75),Math.round(y-32));}
// barranco de névoa no fim (cap. 1) e no começo (cap. 2) da estrada; engole quem entra
function desenhaBanco(cx){const tres=hist.cap>=3,Q=hist.cap===5?{a:C5.a,c:C5.pb,p:C5.fim-170,f:C5.fim}:hist.cap===4?{a:C4.a,c:C4.pa,p:C4.fim-170,f:C4.fim}:{a:C3.a,c:C3.cidade,p:C3.portao-70,f:C3.fim},fimDe3=tres&&cx>Q.c,um=hist.cap===1||fimDe3,x0=tres?(um?Q.p:Q.a-60):um?TX-190:CAP1+150,x1=tres?(um?Q.f:Q.a+230):um?CAP1+60:CAP1+400;if(x1<cx-80||x0>cx+W+80)return;if(!bruma.nuvens)fazFumo();const t=amb.t,f=hist.cap===1&&!passagemAberta()?.75:1;
  for(let i=0;i<46;i++){const u=acaso(i*3.1),x=lerp(x0,x1,u)+Math.sin(t*.16+i)*16,d=um?(x-x0)/(x1-x0):1-(x-x0)/(x1-x0),alto=acaso(i*7.7);fumo(i,x-cx,chao(clamp(x,margem.a,margem.b))-6-alto*alto*130*(.4+d)+Math.sin(t*.3+i*1.7)*4,clamp(d*1.7,0,1)*f*(1-alto*.45));}g.globalAlpha=1;}
function entraNaBruma(dir){Object.assign(hist,{cena:'bruma',t:0,trava:true});bruma.dir=dir;legendas.length=0;balao=null;sfx.vento();sfx.metal(35,5,.28);sfx.sino();vibra([0,.15,.3,.6],[.9,.08,.2,.7]);}
function passoNaBruma(dt){bruma.k=Math.min(1,bruma.k+dt/(BRUMA.dura-.5));pj.est='livre';pj.f=bruma.dir;pj.vx=bruma.dir*60;pj.x=clamp(pj.x+bruma.dir*BRUMA.passo*dt,margem.a+22,margem.b-12);if(Math.random()<dt*.5)sfx.vento();if(hist.t>BRUMA.dura){hist.cena='fim';hist.fim=0;pj.vx=0;fechaCapitulo();}}
function passoBruma(dt){if(hist.cena!=='bruma'&&hist.cena!=='fim'&&hist.entra<2.4)bruma.k=Math.max(0,bruma.k-dt/BRUMA.some);}
function desenhaBruma(){const k=bruma.k;if(k<=0)return;if(!bruma.nuvens)fazFumo();const t=amb.t;for(let i=0;i<54;i++){const v=acaso(i*5.3),L=W+200,x=((acaso(i*2.9)*L+t*(10+v*26)*(i%2?1:.6))%L)-100,y=H-acaso(i*8.1)*(H+30)*Math.min(1,.35+k);fumo(i,x,y,k*1.5-v*.5);}
  g.globalAlpha=smooth((k-.25)/.75)*.94;R(g,0,0,W,H,'#4a4560');g.globalAlpha=1;}
