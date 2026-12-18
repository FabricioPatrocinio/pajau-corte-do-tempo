// Efeitos: partículas, arco de corte por pixel, lâmina, marcas de impacto, tremor e hit-stop.
'use strict';
const fx={lento:0,para:0,treme:0,dir:0,p:[],arcos:[],marcas:[],ecos:[],ondas:[]};
const TOM={pajau:['#ffffff','#cfe2ff','#7f9fe0','#3c3f8f'],sombra:['#f3dcff','#b98af0','#6a3fa6','#2c1850']};
function solta(x,y,vx,vy,vida,cores,o={}){if(fx.p.length<700)fx.p.push({x,y,vx,vy,l:vida,L:vida,c:cores,g:o.g||0,a:o.a??.98,s:o.s||1,risco:o.risco||0,onda:o.onda||0,f:rand(TAU)});}
function impacto(x,y,ang,forca=1,cores=TOM.pajau){
  for(let i=0;i<9+forca*7;i++){const a=ang+rand(-.55,.55)+(Math.random()<.22?Math.PI:0),v=rand(60,300)*(.7+forca*.3);solta(x,y,Math.cos(a)*v,Math.sin(a)*v-20,rand(.12,.34),cores,{g:260,a:.94,risco:1});}
  for(let i=0;i<6+forca*5;i++)solta(x+rand(-6,6),y+rand(-8,8),Math.cos(ang)*rand(20,120)+rand(-30,30),rand(-80,20),rand(.35,.8),['#4b3d72','#231b36','#0b0912'],{g:-18,a:.95,s:rand()<.5?3:2,onda:8});   // tinta de sombra
  fx.marcas.push({x,y,a:ang,l:.17,L:.17,t:26+forca*12});}
function poeira(x,y,n,dir=0){for(let i=0;i<n;i++)solta(x+rand(-5,5),y-rand(2),rand(-26,26)-dir*rand(10,50),rand(-26,-4),rand(.25,.6),['#8a6f74','#5c4655','#332637'],{g:20,a:.94,s:rand()<.4?2:1});}
function bate(para,treme,dir=0){fx.para=Math.max(fx.para,para);fx.treme=Math.max(fx.treme,treme);fx.dir=dir;}
function passoEfeitos(dt){
  for(let i=fx.p.length-1;i>=0;i--){const p=fx.p[i];p.l-=dt;if(p.l<=0){fx.p.splice(i,1);continue;}const k=Math.pow(p.a,dt*60);p.vx*=k;p.vy=p.vy*k+p.g*dt;p.x+=p.vx*dt+(p.onda?Math.sin(p.l*7+p.f)*p.onda*dt:0);p.y+=p.vy*dt;}
  for(const n of['arcos','marcas','ecos','ondas'])for(let i=fx[n].length-1;i>=0;i--){fx[n][i].l-=dt;if(fx[n][i].l<=0)fx[n].splice(i,1);}}

// Corte: faixa de elipse com cabeça rápida e cauda que afina. Calculado por pixel, sem suavização.
// a0→a1 em radianos olhando para a direita; f=-1 espelha. A elipse inclinada (rot) dá a profundidade do golpe.
function arco(o){fx.arcos.push(Object.assign({rx:50,ry:34,rot:0,e:.42,L:.2,cor:TOM.pajau,f:1},o,{l:o.L||.2}));}
function desenhaArco(o,cx){const k=1-o.l/o.L,cab=outCubic(k/.42),cau=smooth((k-.22)/.78),vao=cab-cau;if(vao<=.01)return;
  const bx=Math.round((o.ref?o.ref.x+o.dx*o.f:o.x)-cx),by=Math.round(o.ref?chao(o.ref.x)-o.ref.z+o.dy:o.y),M=Math.ceil(Math.max(o.rx,o.ry))+1,cs=Math.cos(o.rot),sn=Math.sin(o.rot),vai=o.a1>o.a0?1:-1,span=Math.abs(o.a1-o.a0);
  for(let y=-M;y<=M;y++)for(let x=-M;x<=M;x++){const u=(x*cs+y*sn)/o.rx,v=(-x*sn+y*cs)/o.ry,d2=u*u+v*v;if(d2>1||d2<.12)continue;
    const t=((((Math.atan2(v,u)-o.a0)*vai)%TAU+TAU)%TAU)/span;if(t>cab||t<cau)continue;const q=(t-cau)/vao,e=o.e*Math.pow(q,.8)*(q>.93?(1-q)/.07*.6+.4:1)*(1-k*.45),d=1-Math.sqrt(d2);if(d>e)continue;
    const z=d/e+(1-q)*.35,w=z+(dither(x+128,y+128)-.5)*.3;if(w>1.12)continue;g.fillStyle=o.cor[w<.3?0:w<.56?1:w<.84?2:3];g.fillRect(bx+x*o.f,by+y,1,1);}}
// Lâmina longa do Pajau: fio claro, dorso escuro, guarda dourada. ~1,3x a altura dele.
function lamina(x,y,a,L,al=1,sombra=false){const c=Math.cos(a),s=Math.sin(a),nx=-s,ny=c,lado=c<0?-1:1;if(L<3)return;g.globalAlpha=al;
  for(let i=0;i<=L;i++){const t=i/L,cv=Math.sin(t*Math.PI*.9)*L*.045*-lado,e=t>.9?(1-t)*10:1,px=x+c*i+nx*cv,py=y+s*i+ny*cv;
    for(const[o,cor]of sombra?[[1.5,'#1c162d'],[.5,'#6b5a9c'],[-.5,'#b98af0']]:[[1.6,'#2b3558'],[.7,'#8ea3cc'],[-.2,'#dfe8fa'],[-1,'#ffffff']])if(e>.5||Math.abs(o)<.8)R(g,px+nx*o*lado*e,py+ny*o*lado*e,1,1,cor);}
  for(let i=-3;i<=3;i++)R(g,x+nx*i+c,y+ny*i+s,1,1,sombra?'#6b5a9c':'#e2bd6c');linha(g,x-c*7,y-s*7,x-c,y-s,sombra?'#2a2140':'#8f1433',2);g.globalAlpha=1;}
function riscoFino(x,y,a,t,larg,c0,c1){const c=Math.cos(a),s=Math.sin(a);for(let i=-t;i<=t;i++){const e=larg*(1-Math.abs(i)/t);R(g,x+c*i-e/2,y+s*i-e/2,Math.max(1,e),Math.max(1,e),c1);}for(let i=-t*.8;i<=t*.8;i++)R(g,x+c*i,y+s*i,1,1,c0);}
function desenhaEfeitosTras(cx){for(const e of fx.ecos){const k=e.l/e.L;g.globalAlpha=k*.5;desenhaQuadro('pajauEco',e.anim,e.q,e.x-cx,e.y,e.f);g.globalAlpha=1;}}
function desenhaEfeitos(cx){
  for(const o of fx.arcos)desenhaArco(o,cx);
  for(const o of fx.ondas){const k=1-o.l/o.L,r=o.r*outCubic(k);for(let i=0;i<60;i++){const a=i/60*TAU;if(dither(i,o.r|0)<k*.9)continue;R(g,o.x-cx+Math.cos(a)*r,o.y+Math.sin(a)*r*(o.ach||.3),k<.4?2:1,1,o.c);}}
  for(const p of fx.p){const k=1-p.l/p.L,c=p.c[Math.min(p.c.length-1,k*p.c.length|0)];if(p.risco){linha(g,p.x-cx,p.y,p.x-cx-p.vx*.022,p.y-p.vy*.022,c);}else{const s=Math.max(1,Math.round(p.s*(1-k*.5)));R(g,p.x-cx,p.y,s,s,c);}}
  for(const m of fx.marcas){const k=m.l/m.L;riscoFino(m.x-cx,m.y,m.a,m.t*(1.25-k*.25),4*k,'#ffffff','#a98cf0');}}

// Quadros dos sprites gerados. Colunas/linhas seguem ferramentas/gerar_sprites.py.
const LINHAS={Idle:0,Run:1,Jump:2,Fall:3,Attack1:4,Attack2:5,'Take Hit':6,Death:7},LINLOBO={Run:0,Attack:1,Barking:2};
const tinta={};
function tingida(n,cor){const k=n+cor;if(!tinta[k]){const i=imgs[n];if(!i.complete||!i.naturalWidth)return i;const[c,q]=novo(i.width,i.height);q.drawImage(i,0,0);q.globalCompositeOperation='source-in';R(q,0,0,i.width,i.height,cor);tinta[k]=c;}return tinta[k];}
function desenhaQuadro(n,anim,q,x,y,f,ctx=g,branco=null){const lobo=n==='lobo',w=lobo?112:100,h=lobo?64:72,pe=lobo?63:70,img=n==='pajau'&&!hist.espada?imgs['pajau-sem']:n==='pajauEco'?tingida('pajau','#5a5fd0'):branco?tingida(n,branco):imgs[n];
  x=Math.round(x);y=Math.round(y);ctx.save();ctx.translate(x,y);if(f<0)ctx.scale(-1,1);ctx.drawImage(img,q*w,(lobo?LINLOBO:LINHAS)[anim]*h,w,h,-w/2,-pe,w,h);ctx.restore();}
