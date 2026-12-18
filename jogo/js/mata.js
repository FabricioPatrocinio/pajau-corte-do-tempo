// Mata em chamas (pedido do usuário): trecho da estrada do capítulo 2. Troncos acesos caem e ferem quem estiver embaixo, ele ou as bestas.
// Todo tronco avisa antes: estalo, chuva de brasa e a marca no chão. Dá para sair, atrair a besta para baixo ou cortar no ar.
'use strict';
const MATA={a:5560,b:6820,cada:[2.6,4.8],aviso:1.15,cai:.42,raio:25,queima:3.4,dano:3,arvore:6010,tomba:5905};
const mata={k:0,prox:2.5,cai:[],fogo:[],ronco:0,estalo:0,grande:{est:'pe',t:0}};
const FOGO=['#6b1a12','#c9441c','#ff8f35','#ffe39a'];
const ARDE=[[5660,268],[5900,232],[6270,280],[6700,250]];                         // carnaúbas que já existem no cenário
const RASTEIRO=[[5592,20,20],[5735,30,26],[5848,18,18],[5990,34,30],[6090,22,20],[6180,30,34],[6300,16,16],[6600,26,28],[6672,18,20],[6776,24,24]];
const naMata=()=>hist.cap===2&&pj.x>MATA.a&&pj.x<MATA.b;
function zeraMata(){mata.cai.length=mata.fogo.length=0;mata.prox=3;if(mata.grande.est!=='caida')Object.assign(mata.grande,{est:'pe',t:0});}
const estala=(f=1,at=0)=>{for(let i=0;i<3;i++)chiado(.03,.22*f,'bandpass',rand(1400,4200),700,at+i*rand(.04,.12));};
function soltaTronco(x,alvo){mata.cai.push({x:clamp(x,MATA.a+10,MATA.b-10),t:0,L:rand(46,66),giro:rand(-.5,.5),s:Math.random()<.5?-1:1,corte:0,de:alvo});estala(1.4);}
function feridos(x,r,dano,alto=40){for(const e of inimigos)if(vivo(e)&&e.tipo!=='boneco'&&Math.abs(e.x-x)<r+e.T.corpo*.5&&e.z<alto)fere(e,{dano,dir:e.x>=x?1:-1,ang:1.3,kb:130,sobe:120,forca:2.2,para:0,mudo:true});
  if(Math.abs(pj.x-x)<r&&pj.z<alto&&pj.est!=='esquiva')fereHeroi(pj.x>=x?1:-1);}
function bateNoChao(x,L,f=1){const y=chao(x);sfx.abalo(.34*f);toca('impacto',.6,.6);vibra([0,.7*f,.5,.16],[.2,.25*f,.3,.2]);fx.treme=Math.max(fx.treme,7*f);poeira(x,y,12);fx.ondas.push({x,y,r:44*f,l:.4,L:.4,c:'#ff9a45',ach:.2});for(let i=0;i<30*f;i++)solta(x+rand(-L/3,L/3),y-rand(8),rand(-170,170),rand(-260,-40),rand(.4,1.3),['#ffe9b0','#ff8f35','#8a2f1c'],{g:300,s:Math.random()<.3?2:1});}
// o golpe em curso alcança o tronco?
const cortaTronco=(q,y)=>(pj.est==='golpe'&&pj.arcoFeito&&pj.t<pj.golpe.prep+pj.golpe.ativo+.08||pj.est==='iaido'||laminas.some(l=>Math.abs(l.x-q.x)<30&&Math.abs(l.y-y)<60))&&Math.abs(q.x-pj.x)<58&&y>peY()-96&&y<peY()-4;
function passoMata(dt){const M=MATA,d=hist.cap===2?Math.min(pj.x-M.a+160,M.b+160-pj.x)/260:0;mata.k=lerp(mata.k,clamp(d,0,1),1-Math.pow(.2,dt));if(mata.k<.02)return;
  if((mata.ronco-=dt)<=0){mata.ronco=1.1;chiado(1.7,.17*mata.k,'lowpass',260,140);chiado(1.5,.05*mata.k,'bandpass',900,500);}if((mata.estalo-=dt)<=0){mata.estalo=rand(.15,.9);estala(.35*mata.k);}
  if(Math.random()<dt*34*mata.k)solta(cam.x+rand(W),chao(pj.x)-rand(0,30),rand(-8,26),rand(-80,-28),rand(1,2.8),['#ffe39a','#ff8f35','#8a2f1c'],{g:-8,onda:18,a:.995});
  const livre=hist.cena==='livre'&&pj.hp>0;
  if(livre&&naMata()&&(mata.prox-=dt)<=0){mata.prox=rand(...M.cada);const e=inimigos.filter(e=>vivo(e)&&Math.abs(e.x-pj.x)<190),b=e.length&&Math.random()<.55?e[Math.random()*e.length|0]:null;soltaTronco(b?b.x+rand(-10,10):pj.x+pj.vx*.7+rand(-34,34),b);}
  for(let i=mata.cai.length-1;i>=0;i--){const q=mata.cai[i];q.t+=dt;if(q.corte){if(q.t>.75)mata.cai.splice(i,1);continue;}
    if(q.t<M.aviso){if(Math.random()<dt*50)solta(q.x+rand(-14,14),cam.y+rand(20),rand(-10,10),rand(120,220),rand(.5,.9),['#ffe39a','#ff8f35','#8a2f1c'],{a:1});if(!q.e2&&q.t>M.aviso*.6){q.e2=true;estala(1.6);vibra([0,.15,.4,.12]);}continue;}
    const k=(q.t-M.aviso)/M.cai,y=alturaTronco(q,k);if(cortaTronco(q,y)){q.corte=1;q.y=y;q.t=0;feito('tronco');somaEstilo(34);ganhaFome('tronco',2);fx.para=.07;fx.treme=5;toca('divide',.8);sfx.instante();vibra([0,.8,.7,.1]);riscos(q.x,y);continue;}
    if(k>=1){mata.cai.splice(i,1);bateNoChao(q.x,q.L);feridos(q.x,M.raio,M.dano);mata.fogo.push({x:q.x,t:0});}}
  for(let i=mata.fogo.length-1;i>=0;i--){const q=mata.fogo[i];q.t+=dt;if(q.t>M.queima){mata.fogo.splice(i,1);continue;}if(q.t>.35&&q.t<M.queima-.5&&livre&&Math.abs(pj.x-q.x)<13&&pj.z<10&&pj.est!=='esquiva')fereHeroi(pj.x>=q.x?1:-1);}
  const G1=mata.grande;if(G1.est==='pe'&&livre&&pj.x>M.tomba){Object.assign(G1,{est:'range',t:0});sfx.metal(30,2.4,.35);estala(2);fala('VAI CAIR.');vibra([0,.3,.6,1.2]);}
  else if(G1.est==='range'||G1.est==='tomba'){G1.t+=dt;if(G1.est==='range'){fx.treme=Math.max(fx.treme,1.2);if(Math.random()<dt*9)estala(1.2);if(G1.t>1.5){G1.est='tomba';G1.t=0;sfx.abalo(.3);}}
    else if(G1.t>=1.15){G1.est='caida';for(let i=0;i<7;i++)bateNoChao(M.arvore-28-i*27,40,i===3?1.5:.7);for(const e of inimigos)if(vivo(e)&&e.x<M.arvore&&e.x>M.arvore-215)fere(e,{dano:6,dir:-1,ang:1.4,kb:80,forca:3,para:0,mudo:true});if(pj.x<M.arvore&&pj.x>M.arvore-212&&pj.z<24&&pj.est!=='esquiva')fereHeroi(-1);sfx.abalo(.9);fx.treme=13;fx.lento=.35;vibra([0,1,1,.45],[.5,.5,.3,.4]);}}}
const alturaTronco=(q,k)=>lerp(Math.min(cam.y-40,chao(q.x)-250),chao(q.x)-6,k*k);
function riscos(x,y){for(let i=0;i<34;i++){const a=rand(TAU);solta(x,y,Math.cos(a)*rand(60,280),Math.sin(a)*rand(60,240),rand(.3,.9),i%2?['#ffe9b0','#ff8f35','#8a2f1c']:TOM.pajau,{g:240,risco:1});}}
// ---------- desenho ----------
function chama(x,y,l,h,s=0,a=1){const t=amb.t;g.globalAlpha=a;for(let c=0;c<4;c++)for(let i=-l;i<=l;i+=2){const u=i/l,v=(1-u*u)*h*(.62+.22*Math.sin(t*9+i*.55+s)+.2*Math.sin(t*15.7-i*.9+s*2))*[1,.74,.48,.22][c];if(v>1)R(g,x+i+Math.sin(t*4+s+i*.2)*v*.06,y-v,2,v,FOGO[c]);}g.globalAlpha=1;}
// fogo alto no horizonte, atrás de tudo
function desenhaMataLonge(cx,cy){const k=mata.k;if(k<.03)return;const oy=H-AB,y=s=>Math.round(CHAO-6+oy-(cy+oy)*s),t=amb.t;for(const[f,p,l,h,a]of[[.45,64,34,58,.55],[.7,92,30,82,.8]]){const x0=-((cx*f)%p+p)%p;for(let x=x0,i=Math.floor(cx*f/p);x<W+p;x+=p,i++){const z=acaso(i*3.3+p);luz(x,y(f)-20,Math.round(l*2),'#ff5a1e',.34*k);chama(x+z*20,y(f),l*(.7+z*.5)|0,h*(.6+z*.7),i*2.1,a*k);}}
  g.globalAlpha=.3*k;for(let i=0;i<16;i++){const x=((acaso(i)*800+t*(9+i%4*3)-cx*.4)%(W+160)+W+160)%(W+160)-80;R(g,x,H*.1+acaso(i+9)*H*.3+Math.sin(t*.5+i)*4,60+acaso(i+4)*70,5+i%3*3,'#1a1014');}g.globalAlpha=1;}
function desenhaMata(cx){const k=mata.k;if(k<.03)return;const t=amb.t,ve=x=>x>cx-90&&x<cx+W+90;
  for(const[x,h]of ARDE){if(!ve(x))continue;const b=chao(x);for(let j=18;j<h-14;j+=20)chama(x-cx+Math.sin(j)*3,b-j+10,5,22+10*acaso(j+x),j+x,.85*k);luz(x-cx,b-h,62,'#ff7a2a',.7*k);for(const[dx,dy,l,a]of[[-16,10,15,34],[14,8,15,36],[0,-4,19,52]])chama(x-cx+dx,b-h+dy+12,l,a,x+dx,k);}
  for(const[x,l,h]of RASTEIRO){if(!ve(x))continue;luz(x-cx,chao(x)-h*.5,l*2+14,'#ff6a22',.42*k);chama(x-cx,chao(x)+1,l,h,x,.8*k);}
  desenhaGrande(cx);}
// a árvore que tomba: em pé, rangendo, caindo e depois carvão no chão
function desenhaGrande(cx){const q=mata.grande,x0=MATA.arvore-cx,b=chao(MATA.arvore),L=205;if(x0<-230||x0>W+230)return;const a=q.est==='pe'?0:q.est==='range'?Math.sin(q.t*30)*.008+q.t*.035:q.est==='tomba'?.05+1.5*Math.pow(clamp(q.t/1.15,0,1),2.6):1.55,c=Math.cos(a),s=Math.sin(a),caida=q.est==='caida';
  for(let j=0;j<L;j+=2){const w=lerp(9,5,j/L)*(caida?.8:1),x=x0-s*j,y=caida?chao(MATA.arvore-j)-3:b-c*j;if(Math.abs(c)>.5){R(g,x-w/2,y,w,2,j%14<3?'#3a241f':'#1c1216');R(g,x+w/2-1,y,1,2,'#c9602c');}else{R(g,x,y-w/2,2,w,j%14<3?'#3a241f':'#1c1216');R(g,x,y-w/2,2,1,(j+amb.t*20|0)%9<3?'#ff8f35':'#c9441c');}}
  const px=x0-s*L,py=caida?chao(MATA.arvore-L)-3:b-c*L;if(!caida){for(let i=0;i<9;i++){const r=-1.57-a+(i-4)*.42;linha(g,px,py,px+Math.cos(r)*30,py+Math.sin(r)*24+6,'#2a1a1c',2);}luz(px,py,70,'#ff7a2a',.8);for(const[dx,l,h]of[[-18,14,36],[16,14,38],[0,20,58]])chama(px+dx,py+14,l,h,dx);}
  for(let j=24;j<L;j+=caida?34:26){const x=x0-s*j,y=caida?chao(MATA.arvore-j)-3:b-c*j;chama(x,y+(caida?0:8),caida?9:6,caida?14:26,j,caida?.7:.9);}}
function desenhaTroncos(cx){const M=MATA;for(const q of mata.fogo){const f=Math.min(1,q.t*6,(M.queima-q.t)*2);luz(q.x-cx,chao(q.x)-8,34,'#ff7a2a',.6*f);chama(q.x-cx,chao(q.x)+1,15,30*f,q.x);}
  for(const q of mata.cai){const x=q.x-cx,y0=chao(q.x);if(q.corte){const k=q.t;for(const l of[-1,1])tronco1(x+l*(10+k*95),q.y-40*k+320*k*k,q.L*.5,q.giro+l*k*7,Math.max(0,1-k*1.2));if(k<.22)riscoFino(x,q.y,-.5*pj.f,90*(1-k*3),3,'#ffffff','#8f7dff');continue;}
    const a=clamp(q.t/M.aviso,0,1),r=M.raio*(1.5-.5*a);luz(x,y0,40,'#ff5a1e',.25+.45*a);for(let i=0;i<34;i++){const u=i/34*TAU+amb.t*2;if(i%4<2)R(g,x+Math.cos(u)*r,y0+1+Math.sin(u)*r*.18,2,1,a>.6&&(amb.t*14|0)%2?'#ffe9b0':'#ff8f35');}
    if(q.t>=M.aviso){const k=(q.t-M.aviso)/M.cai,y=alturaTronco(q,k);luz(x,y,46,'#ff8f35',.8);for(let i=1;i<12;i++){g.globalAlpha=1-i/12;R(g,x-5+Math.sin(i+amb.t*20)*3,y-i*9*k-10,10-i*.6,9,FOGO[i<3?3:i<6?2:1]);}g.globalAlpha=1;tronco1(x,y,q.L,q.giro+k*q.s*.8);}}}
function tronco1(x,y,L,a,al=1){const c=Math.cos(a),s=Math.sin(a);g.globalAlpha=al;for(let i=-L/2;i<L/2;i+=1.5){const w=9-Math.abs(i/L)*4;R(g,x+c*i-w/2,y+s*i-w/2,w,w,(i+L|0)%9<3?'#c9441c':'#1c1216');}for(let i=-L/2;i<L/2;i+=5)R(g,x+c*i-1,y+s*i-4-acaso((i+amb.t*20)|0)*7,3,6,i%2?'#ff8f35':'#ffe39a');g.globalAlpha=1;}
function desenhaCalor(){const k=mata.k;if(k<.03)return;g.globalCompositeOperation='soft-light';g.globalAlpha=.34*k;R(g,0,0,W,H,'#ffa04e');g.globalCompositeOperation='source-over';g.globalAlpha=1;}
GATILHOS.push(['c2mata',MATA.a+14,()=>diz(EU,'A MATA TODA ACESA. E NINGUÉM PRA APAGAR.')]);
DICAS.push([MATA.a+60,MATA.b-60,'tronco','A MATA CAI. SAIA DE BAIXO OU CORTE NO AR']);
