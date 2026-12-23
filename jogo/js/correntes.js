// Correntes da TEMPESTADE, a barra 3 do R (pedido do usuário, issue #9). Não confundir com corrente.js, a cadeia do Instante.
// Saem do chão dos dois lados de cada inimigo, laçam, e a tempestade as aperta: cada par de raios corre pelos elos e come a folga.
// Enquanto isso o alvo é erguido e elas o seguram. No clique da bainha, todas se partem. Só desenho: dano, alcance e tempos não mudam.
'use strict';
const ELO={nos:9,passo:6,sai:.24,vez:.022,folga:1.3,ergue:13,g:1050,vida:1.25,max:5,dist:[74,36]};
const elos={l:[],soltos:[],on:false,t:0,foi:0,parte:0,al:[]};
Object.assign(sfx,{
  elos:()=>{for(let i=0;i<7;i++){const a=i*.034+rand(.012);tom('square',rand(700,1500),rand(420,700),.035,.035,a);chiado(.03,.16,'bandpass',rand(2200,4200),1500,a);}tom('sine',90,46,.3,.25);},
  estica:f=>{tom('triangle',210+f*150,170+f*140,.22,.12);chiado(.06,.2,'bandpass',3000,1300);},
  partelos:()=>{tom('square',1250,300,.09,.12);for(let i=0;i<9;i++)tom('triangle',rand(1100,2600),rand(700,1100),.09,.05,.05+rand(.55));}});
// ---------- o elo: dois desenhos (de frente e de lado) em 16 ângulos, borda dura, luz sempre de cima ----------
const spElo={};
function elo(x,y,a,lado,cor=0){const q=((Math.round(a/Math.PI*16)%16)+16)%16,k=q+lado*16+cor*32;let c=spElo[k];
  if(!c){const[cv,d]=novo(13,13),an=q/16*Math.PI,co=Math.cos(an),si=Math.sin(an),dentro=(i,j)=>{const u=i*co+j*si,v=-i*si+j*co,r=Math.hypot(Math.max(0,Math.abs(u)-2),v);return lado?Math.abs(v)<=1.05&&Math.abs(u)<=4.2:r<=2.95&&r>1.15;},P=cor?['#8a3cff','#d9a0ff','#ffffff']:['#0a0616','#4a3a72','#b7a6dc'];
    for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++)if(dentro(i,j))R(d,i+6,j+6,1,1,P[!dentro(i,j-1)&&j<=1?2:!dentro(i,j+1)?0:1]);
    else if(!cor&&(dentro(i-1,j)||dentro(i+1,j)||dentro(i,j-1)||dentro(i,j+1)))R(d,i+6,j+6,1,1,'#0a0616');c=spElo[k]=cv;}
  g.drawImage(c,Math.round(x)-6,Math.round(y)-6);}
// ---------- onde cada corrente prende: peito e pernas; no lobo, pescoço e anca; no chefe, mãos e pés ----------
function garra(c){const e=c.e;if(!e)return[astro.x,astro.y];const b=chao(e.x)-e.z,l=e.T.corpo,h=e.T.alt;if(c.i!=null){const m=membros(e)[c.i];return m;}
  return e.tipo==='lobo'?[e.x+c.s*l*.5,b-h*(c.baixo?.55:1.15)]:[e.x+c.s*l*(c.baixo?.3:.5),b-h*(c.baixo?.45:1.15)];}
function novaCorrente(e,s,baixo,i){const l=e?e.T.corpo:10,viz=e?Math.min(999,...elos.al.filter(o=>(o.x-e.x)*s>0).map(o=>Math.abs(o.x-e.x))):999,d=Math.min(Math.max(ELO.dist[baixo],l+44-baixo*30),Math.max(5,viz*(baixo?.3:.42))),c={e,s,baixo,i,p:[],t:-elos.l.length*ELO.vez,pulso:9,folga:ELO.folga,corte:0,presa:false};c.ax=clamp((e?e.x:astro.x)+s*d,margem.a+4,margem.b-4);c.ay=chao(c.ax)+3;for(let j=0;j<ELO.nos;j++)c.p.push([c.ax,c.ay,c.ax,c.ay]);elos.l.push(c);}
function prendeElos(){zeraElos();Object.assign(elos,{on:true,t:0,foi:0,parte:0});const chefao=hist.chefe==='luta'&&chefe.e&&vivo(chefe.e)?chefe.e:null;
  const al=elos.al=inimigos.filter(e=>vivo(e)&&(!e.T.chefe||e===chefao)&&Math.abs(e.x-astro.x)<W*.5).sort((a,b)=>Math.abs(a.x-astro.x)-Math.abs(b.x-astro.x)).slice(0,ELO.max);
  // entre dois inimigos elas descem quase retas: correntes de vizinhos nunca se cruzam
  if(!al.length)for(const s of[-1,1])novaCorrente(null,s,0);
  for(const e of al){if(e.T.chefe){membros(e).map((m,i)=>[m[0],i]).sort((a,b)=>a[0]-b[0]).forEach(([,i],o)=>novaCorrente(e,o<2?-1:1,o===0||o===3?0:1,i));continue;}for(const baixo of al.length<3?[0,1]:[0])for(const s of[-1,1])novaCorrente(e,s,baixo);}sfx.elos();}
function zeraElos(){elos.on=false;elos.l.length=elos.soltos.length=elos.al.length=0;elos.parte=0;}
function parteElos(){if(!elos.on)return;elos.on=false;elos.parte=.001;sfx.partelos();
  for(const c of elos.l){c.corte=3+(acaso(c.ax)*3|0);const[mx,my]=c.p[c.corte];for(const[j,q]of c.p.entries()){const u=j<c.corte?-1:1,f=1-Math.abs(j-c.corte)/ELO.nos;q[2]=q[0]+(c.s*u*rand(1.5,3.4)*f);q[3]=q[1]+rand(1.2,3.6)*f;}
    for(let k=0;k<3;k++)elos.soltos.push({x:mx,y:my,vx:rand(-120,120),vy:rand(-230,-90),a:rand(TAU),va:rand(-16,16),l:k%2});for(let k=0;k<8;k++)solta(mx,my,rand(-190,190),rand(-150,40),rand(.2,.5),ROXO_A,{g:300,risco:1});}}
// ---------- corda com peso: nós ligados por distância fixa, gravidade e chão ----------
function passoElos(dt){if(!elos.on&&!elos.parte)return;elos.t+=dt;const T=TEMP;
  if(elos.on){if(ult.fase!=='chuva'&&ult.fase!=='fim'){zeraElos();return;}
    if(furia.foi>elos.foi){elos.foi=furia.foi;const m=elos.foi>T.dist.length;for(const c of elos.l){c.pulso=0;c.bate=m?3.2:1.7;}sfx.estica(elos.foi/6);}
    for(const e of elos.al)if(vivo(e)&&!e.T.chefe&&e.tipo!=='boneco'){e.vz=0;e.z=Math.max(e.z,ELO.ergue*smooth((elos.t-T.sobe)/.8));}}
  else if((elos.parte+=dt)>ELO.vida){zeraElos();return;}
  for(const c of elos.l){c.t+=dt;c.pulso+=dt;if(elos.on&&c.t<0)continue;const p=c.p,n=p.length,[gx,gy]=garra(c),k=clamp(c.t/ELO.sai,0,1),e=k*k*(3-2*k);c.gx=gx;
    if(k>=1&&!c.presa&&elos.on){c.presa=true;for(let j=0;j<5;j++)solta(gx,gy,rand(-90,90),rand(-90,30),rand(.12,.3),ROXO_A,{g:200,risco:1});}
    if(!c.saiu){c.saiu=true;poeira(c.ax,c.ay-3,7);for(let j=0;j<6;j++)solta(c.ax,c.ay-3,rand(-70,70),rand(-190,-60),rand(.2,.5),j%2?ROXO_A:['#5c4655','#332637'],{g:420,s:j%2?1:2});}
    const tx=lerp(c.ax,gx,e),ty=lerp(c.ay,gy,e)-Math.sin(k*Math.PI)*34,alvo=lerp(ELO.folga,1,Math.min(1,elos.foi/T.dist.length));c.folga=lerp(c.folga,alvo,1-Math.pow(.0001,dt));
    if(elos.on)c.L=Math.hypot(tx-c.ax,ty-c.ay)*c.folga/(n-1);c.bate=(c.bate||0)*Math.pow(.004,dt);const teso=elos.on&&c.folga<1.04,g2=ELO.g*(dt*dt);
    for(let j=0;j<n;j++){const q=p[j],vx=(q[0]-q[2])*.97,vy=(q[1]-q[3])*.97;q[2]=q[0];q[3]=q[1];q[0]+=vx+(c.bate>.1?rand(-1,1)*c.bate*.5:0);q[1]+=vy+g2+(c.bate>.1||teso?rand(-1,1)*Math.max(c.bate,teso?.35:0):0);}
    for(let v=0;v<9;v++){if(elos.on||c.t<9)p[0][0]=c.ax,p[0][1]=c.ay;if(elos.on)p[n-1][0]=tx,p[n-1][1]=ty;
      for(let j=1;j<n;j++){if(!elos.on&&j===c.corte)continue;const a=p[j-1],b=p[j],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01,m=(d-c.L)/d*.5;if(d<c.L*(elos.on?1:.7))continue;a[0]+=dx*m;a[1]+=dy*m;b[0]-=dx*m;b[1]-=dy*m;}}
    if(teso){const f=.5*smooth((1.04-c.folga)/.04);for(let j=1;j<n-1;j++){const u=j/(n-1),q=p[j];q[0]=lerp(q[0],lerp(p[0][0],p[n-1][0],u),f);q[1]=lerp(q[1],lerp(p[0][1],p[n-1][1],u),f);}}          // esticada: vira uma reta que treme
    for(let j=1;j<n;j++){const y=chao(p[j][0])-1;if(p[j][1]>y&&!(elos.on&&k<1)){p[j][1]=y;p[j][2]=lerp(p[j][2],p[j][0],.5);}}}
  for(const s of elos.soltos){s.vy+=620*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a+=s.va*dt;const y=chao(s.x)-2;if(s.y>y){s.y=y;s.vy*=-.38;s.vx*=.55;s.va*=.4;}}}
// ---------- desenho: tudo atrás do inimigo, menos o laço ----------
function fieira(c,cx,de,ate,ordem,some){const p=c.p,piso=c.ay+1,q=faixa(c);let falta=0,m=0;for(let j=de;j!==ate;j+=ordem){const a=p[j],b=p[j+ordem],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);if(d<.4)continue;const an=Math.atan2(dy,dx);while(falta<=d){const x=a[0]+dx*falta/d,y=a[1]+dy*falta/d;if(acaso(m*7+c.ax)>=some&&(!elos.on||y<piso))elo(x-cx,y,an,m&1,x>=q[0]&&x<=q[1]?1:0);m++;falta+=ELO.passo;}falta-=d;}}
// o raio entra pela ponta do chão e corre até o inimigo
function faixa(c){if(!elos.on||c.pulso>.21)return[1,0];const gx=c.gx??c.ax,L=gx-c.ax,f=c.pulso/.17;if(elos.foi>TEMP.dist.length&&c.pulso<.12)return[-1e9,1e9];const a=c.ax+L*(f-.17),b=c.ax+L*(f+.17);return a<b?[a,b]:[b,a];}
const quente=(c,x)=>{const q=faixa(c);return x>=q[0]&&x<=q[1]?1:0;};
function desenhaElosTras(cx){if(!elos.l.length)return;const some=elos.on?0:smooth((elos.parte-.6)/(ELO.vida-.6));
  for(const c of elos.l){if(c.t<0)continue;const X=c.ax-cx,n=c.p.length;if(elos.on){luz(X,c.ay-4,13+(c.pulso<.2?9:0),'#8a3cff',.55);for(let i=-6;i<=6;i+=2)R(g,X+i,c.ay-2-(3-Math.abs(i)*.4)*(acaso(i+c.ax)),2,2,i%3?'#1a1226':'#5a3a8c');fieira(c,cx,n-1,0,-1,0);if(c.pulso<.17){const j=clamp(Math.round(c.pulso/.17*(n-1)),0,n-1),q=c.p[j];luz(q[0]-cx,q[1],17,'#a64cff',.8);raioCurto(q[0]-cx,q[1],q[0]-cx+rand(-14,14),q[1]-rand(6,22),'#d9a0ff');}}
    else{fieira(c,cx,0,c.corte-1,1,some);fieira(c,cx,n-1,c.corte,-1,some);}}
  for(const[i,s]of elos.soltos.entries())if(acaso(i*3.7)>=some)elo(s.x-cx,s.y,s.a,s.l);}
// o laço em volta do corpo: poucos elos, na frente
function desenhaElosFrente(cx){if(!elos.on)return;for(const c of elos.l){if(!c.presa||!c.e)continue;const[gx,gy]=garra(c),x=gx-cx,k=clamp((c.t-ELO.sai)/.1,0,1),q=quente(c,gx);
  if(c.i!=null){for(let j=-1;j<=1;j++)elo(x+j*4,gy+(j?0:2),j*.5,j&1,q);continue;}
  if(c.e.tipo==='lobo'){if(c.baixo)continue;const h=c.e.T.alt*.95*k;for(let y=0,m=0;y<=h;y+=5,m++)elo(x+c.s*Math.sin(y/h*Math.PI)*3,gy+y,Math.PI/2-c.s*Math.cos(y/h*Math.PI)*.5,m&1,q);continue;}
  const w=Math.abs(gx-c.e.x)*k;for(let u=0,m=0;u<=w;u+=5,m++)elo(x-c.s*u,gy+Math.sin((u/Math.max(1,w))*Math.PI/2)*3,c.s*(1-u/Math.max(1,w))*-.5,m&1,q);}}
