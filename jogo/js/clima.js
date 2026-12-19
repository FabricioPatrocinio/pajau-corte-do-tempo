// Clima: chuva leve, neblina rente ao chão, raios no céu em intervalos aleatórios e a fenda do túmulo.
// Tudo anda com amb.t, então a chuva e os raios param no ar durante a ult.
'use strict';
const CLIMA={forte:760,some:1480,raioMin:5,raioMax:14,gotas:64};          // chuva cheia até "forte"; acaba em "some", antes da casa
const clima={chuva:1,prox:4,espera:0,raio:null,trovoes:[]};
const forcaChuva=x=>1-smooth((x-CLIMA.forte)/(CLIMA.some-CLIMA.forte));
const acaso=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};

// Raio desenhado uma vez: tronco quebrado com ramos. Uma distância só decide brilho, atraso e força do trovão.
// perto = cai em cima dele; mudo = quem chamou toca o próprio trovão.
function raioNoCeu(perto=false,mudo=false){const x0=rand(50,W-50),fim=rand(150,196),p=[],r=[];let x=x0,y=-6;
  while(y<fim){const nx=x+rand(-11,11),ny=y+rand(5,13);p.push([x,y,nx,ny]);if(Math.random()<.2&&y>20){let a=nx,b=ny;const s=Math.random()<.5?-1:1;for(let i=0,n=2+rand(5)|0;i<n;i++){const c=a+s*rand(3,12),d=b+rand(3,10);r.push([a,b,c,d]);a=c;b=d;}}x=nx;y=ny;}
  const longe=perto?0:clamp(rand(.12,.8)+(1-clima.chuva)*.35,0,1);clima.raio={t:0,p,r,x:x0,f:1-longe*.5};if(!mudo)clima.trovoes.push({t:perto?.16:TROVAO.atraso+longe*TROVAO.porLonge,f:1-longe*.72,p:x0/W*2-1});}
// hora certa: raio ao acaso espera a fala, a lembrança e o tema dela terminarem (no máximo 7 s)
const horaDeSilencio=()=>!legendas.length&&!balao&&!(som.ctx&&som.ctx.currentTime<mus.ate);
const brilhoRaio=()=>{const q=clima.raio;return q?q.f*Math.max(Math.exp(-q.t*13),q.t>.12?.75*Math.exp(-(q.t-.12)*7):0):0;};      // dois pulsos curtos
function passoClima(dt){const alvo=!jogo.comecou?1:hist.cap===1&&(!hist.espada||!ab.lavou)?0:forcaChuva(pj.x);clima.chuva=lerp(clima.chuva,alvo,1-Math.pow(.3,dt));
  if(clima.raio&&(clima.raio.t+=dt)>.9)clima.raio=null;
  for(let i=clima.trovoes.length-1;i>=0;i--){const q=clima.trovoes[i];if((q.t-=dt)<=0){sfx.trovao(q.f,q.p);clima.trovoes.splice(i,1);}}
  if((hist.cena==='livre'&&hist.espada||!jogo.comecou)&&hist.cap<3&&(clima.prox-=dt)<=0&&(horaDeSilencio()||(clima.espera+=dt)>7)){clima.espera=0;clima.prox=rand(CLIMA.raioMin,CLIMA.raioMax)/Math.max(.35,clima.chuva);raioNoCeu();}}
// no céu, atrás das silhuetas: elas aparecem recortadas no clarão
function desenhaRaioCeu(cy){const b=brilhoRaio();if(b<.02)return;const q=clima.raio,s=-cy*.05;g.globalCompositeOperation='lighter';g.globalAlpha=b*.4;R(g,0,0,W,H,'#6d6ad0');g.globalAlpha=1;g.globalCompositeOperation='source-over';luz(q.x,60+s,130,'#6a6cff',b*.7);
  if(b>.1){for(const[a,c,d,e]of q.r)linha(g,a,c+s,d,e+s,b>.4?'#b9b4ff':'#6f62c8');for(const[a,c,d,e]of q.p)linha(g,a-1,c+s,d-1,e+s,'#7f6cf0',3);for(const[a,c,d,e]of q.p)linha(g,a,c+s,d,e+s,b>.25?'#ffffff':'#c9c4ff');}}

// Chuva: posição é conta de amb.t, sem guardar gota por gota.
function gotas(cx,cy,n,f,vel,tam,cor,al){const t=amb.t,lw=LB+60,lh=AB+40;g.globalAlpha=al;g.fillStyle=cor;
  for(let i=0;i<n;i++){const v=vel*(.85+acaso(i+n)*.3),y=((acaso(i)*lh+t*v+cy*f)%lh+lh)%lh-20,x=((acaso(i+.5)*lw-t*v*.22-cx*f)%lw+lw)%lw-30;for(let X=x;X<W+30;X+=lw)for(let Y=y;Y<H+20;Y+=lh)for(let k=0;k<tam;k++)g.fillRect(Math.round(X+k*.22),Math.round(Y-k),1,1);}g.globalAlpha=1;}
function desenhaChuvaLonge(cx,cy){const k=clima.chuva;if(k>.03)gotas(cx,-cy,CLIMA.gotas*k|0,.5,300,5,'#7f86c8',.42);}
function desenhaChuvaPerto(cx,cy){const k=clima.chuva;if(k<=.03)return;gotas(cx,-cy,CLIMA.gotas*.6*k|0,1.15,430,9,'#b3bdf0',.4);}
function desenhaRespingos(cx){const k=clima.chuva,t=amb.t*2.1;if(k<=.03)return;for(let i=0;i<30*k;i++){const s=t+acaso(i+90)*7,n=Math.floor(s),q=s-n;if(q>.3)continue;const base=acaso(i*3.7+n*1.3)*LB,a=q/.3*3|0;for(let x=((base-cx)%LB+LB)%LB;x<W;x+=LB){const y=Math.round(chao(x+cx));R(g,x-a,y-1-a%2,1,1,'#aab4ea');R(g,x+a,y-1-a%2,1,1,'#aab4ea');if(!a)R(g,x,y-2,1,2,'#dfe4ff');}}}

// Neblina rente ao chão: duas faixas que se repetem e correm em velocidades diferentes.
function fazNeblina(sem,alt){const L=960,[c,q]=novo(L,alt),a=ruido(sem,12),b=ruido(sem+5,32);for(let x=0;x<L;x++)for(let y=0;y<alt;y++){const v=a(x/80,y/18)*.65+b(x/30,y/8)*.35,k=clamp((v-.34)*2.4,0,1)*Math.sin(Math.min(1,y/(alt*.62))*Math.PI/2)*Math.min(1,(alt-y)/14),n=Math.floor(k*5+dither(x,y)*.95)/5;if(n>0){q.globalAlpha=n*.72;R(q,x,y,1,1,y<alt*.4?'#a79ad0':'#7c6aa6');}}return c;}
const neblina=[fazNeblina(303,74),fazNeblina(404,56),fazNeblina(505,104)];
// densidade por lugar: cemitério fechado, resto do caminho mais limpo. Novos lugares com bruma: acrescente [centro, alcance, força].
const BRUMAS=[[200,420,1],[2180,330,.6]],densidade=x=>BRUMAS.reduce((m,[c,a,f])=>Math.max(m,f*(1-smooth((Math.abs(x-c)-a*.5)/(a*.5)))),.18);
function desenhaNeblina(cx,cy,qual){if(hist.cap>=3)return;const oy=H-AB,d=densidade(cx+W/2),k=(qual===2?d*d*.85:.35+.65*d)*(1-ult.escuro*.75)*(1-poente.k*.55);const c=neblina[qual],L=c.width,x=-(((amb.t*[-7,13,4][qual]+cx*[.9,1.2,.7][qual])%L+L)%L),y=[CHAO-62,CHAO-30,CHAO-96][qual]+Math.sin(amb.t*.3+qual*2)*3+oy-(cy+oy)*[.9,1.1,.7][qual];g.globalAlpha=k*[1,.8,.95][qual];for(let X=x;X<W;X+=L)g.drawImage(c,Math.round(X),Math.round(y));g.globalAlpha=1;}

// Fenda do túmulo: o chão se abre de hist.abre=0 a 1 e depois repousa entreaberto.
const RACHAS=[[-9,-1,38],[-5,-1,23],[7,1,30],[11,1,44],[2,1,17]].map(([x,s,n],j)=>{const p=[[x,3]];for(let i=0;i<n;i+=3){const[a,b]=p[p.length-1];p.push([a+s*(1.6+acaso(i+j*9)*1.6),Math.min(34,b+(acaso(i*2.1+j)-.3)*3)]);}return p;});
function desenhaFenda(cx){const o=hist.abre;if(o<=.01)return;const x0=TUMULO-cx,b=Math.round(chao(TUMULO))+1,t=amb.t,lg=18*o;if(x0<-70||x0>W+70)return;
  luz(x0,b-2,24+30*o+Math.sin(t*5)*3,'#7a3dff',.35+.5*o);
  // buraco escuro de borda quebrada; a luz vaza do meio e se apaga no fundo
  for(let i=-Math.ceil(lg);i<=lg;i++){const e=Math.abs(i)/lg;if(e>1)continue;const topo=b-Math.round(Math.sqrt(Math.max(0,1-(i/21)**2))*8),f=6+(1-e*e)*16*o+acaso(i+40)*9*o,meio=Math.abs(i+Math.sin(i*.9+t)*1.5)/lg;for(let j=topo;j<b+f;j++){const k=(j-topo)/(f+b-topo),v=(1-meio*1.5)*(1-k*.9)+Math.sin(t*3+i*.6+j*.3)*.08+(dither(i+64,j)-.5)*.34;R(g,x0+i,j,1,1,k>.86?'#1a0f1c':v>.82?'#e4d4ff':v>.62?'#9a63f0':v>.4?'#4a2494':v>.2?'#23123f':'#0a0612');}}
  for(const p of RACHAS){const n=Math.floor((p.length-1)*clamp(o*1.15,0,1));for(let i=0;i<n;i++){const[a,c]=p[i],[d,e]=p[i+1];linha(g,x0+a,b+c,x0+d,b+e,'#0e0718',2);linha(g,x0+a,b+c,x0+d,b+e,(i+(t*8|0))%7<2?'#d9c2ff':'#7a3dff');}}}
