// O R por inteiro: uma travessia só, a estrela de cortes e a coroa de espadas negras (docs/04-ult.md).
// Uma ponta da estrela = um corte dado rápido demais para ser visto. As espadas negras nascem nas mesmas pontas.
'use strict';
const ESTRELA={pontas:[3,5,7,9],lento:.12,rapido:.045,nasce:.07,segura:.3,raio:86,achata:.8,alto:54};
const COROA={n:[0,5,7,9],dentro:5,surge:.42,gira:.8,tiro:.055,voo:.085,segura:.42,raio:44,lamina:52};
const astro={x:0,y:0,rot:0,n:0,prox:0,golpes:0,v:[]},coroa={t:0,q:[],al:[]};
const ponta=(k,r=ESTRELA.raio,giro=0)=>{const a=astro.rot+giro+k/astro.n*TAU;return[astro.x+Math.cos(a)*r,astro.y+Math.sin(a)*r*ESTRELA.achata];};
const salta=()=>(astro.n-1)/2;                                  // liga cada ponta às mais distantes: 3, 5, 7 e 9 pontas fecham num traço só
function abreEstrela(){const v=[...ult.vit],m=f=>v.reduce((s,e)=>s+f(e),0)/v.length,x=v.length?m(e=>e.x):(ult.ini[0]+ult.fim[0])/2,y=v.length?m(meioY):chao(x)-(ult.ini[1]+ult.fim[1])/2-30;
  Object.assign(astro,{x:clamp(x,margem.a+90,margem.b-90),y:Math.min(y,chao(x)-ESTRELA.alto),n:ESTRELA.pontas[ult.nivel-1],rot:-Math.PI/2,prox:.1,golpes:Math.min(5,ult.nivel*2-1)});
  Object.assign(ult,{fase:'estrela',t:0,i:0,n:astro.n,some:true});ult.cortes.length=0;sfx.corteAr();}
function corteDaEstrela(){const i=ult.i++,n=astro.n,s=salta(),[x0,y0]=ponta(i*s),[x1,y1]=ponta((i+1)*s),a=Math.atan2(y1-y0,x1-x0),H=astro.golpes;
  ult.cortes.push({x:(x0+x1)/2,y:(y0+y1)/2,a,t:Math.hypot(x1-x0,y1-y0)/2+26,k:0,de:ult.t,nova:1});toca('saque',.34,1.1+i*.05);aco(392*Math.pow(2,[0,3,7,10,12,15,19,22,24][i]/12),.022,.9);fx.treme=Math.max(fx.treme,2+i*.35);vibra([0,.25+i*.05,.5,.05]);
  pj.x=clamp(x1,margem.a+20,margem.b-20);pj.z=Math.max(0,chao(pj.x)-y1-24);pj.f=x1>=x0?1:-1;pj.anim=i%2?'Attack2':'Attack1';pj.q=4;eco(.26);
  for(let j=0;j<5;j++)solta(x1,y1,Math.cos(a)*rand(60,190),Math.sin(a)*rand(60,190),rand(.15,.4),TOM.pajau,{g:60,risco:1});
  if(Math.floor((i+1)*H/n)>Math.floor(i*H/n)){const lx=Math.max(ESTRELA.raio,Math.abs(ult.fim[0]-ult.ini[0])/2+30);for(const e of inimigos)if(vivo(e)&&Math.abs(e.x-astro.x)<lx&&Math.abs(meioY(e)-astro.y)<ESTRELA.raio+24){ult.vit.add(e);const d=pj.f;fere(e,{dir:d,ang:d>0?a:Math.PI-a,kb:0,forca:1.4,para:0});}}
  astro.prox=ult.t+lerp(ESTRELA.lento,ESTRELA.rapido,i/Math.max(1,n-2));}
// devolve true quando a estrela ficou pronta e o silêncio passou
function passoEstrela(){for(const c of ult.cortes)c.k=outCubic((ult.t-c.de)/ESTRELA.nasce);if(ult.i<astro.n){if(ult.t>=astro.prox)corteDaEstrela();return false;}return ult.t>=astro.prox+ESTRELA.segura;}
// ---------- espadas negras: nascem nas pontas, giram e entram ----------
function abreCoroa(){if(hist.chefe==='luta'&&chefe.e&&vivo(chefe.e)&&chefe.e.z<=60){ult.cortes.length=0;abreCerco(chefe.e);return;}
  const C=COROA,n=astro.n,al=coroa.al=inimigos.filter(e=>(vivo(e)||ult.vit.has(e))&&e.tipo!=='boneco'&&Math.abs(e.x-astro.x)<W*.5).sort((a,b)=>Math.abs(a.x-astro.x)-Math.abs(b.x-astro.x));
  coroa.t=0;coroa.q=[];for(let i=0;i<n;i++)coroa.q.push({k:i*salta()%n,vez:i,dentro:0});if(ult.nivel===4)for(let i=0;i<C.dentro;i++)coroa.q.push({k:i,vez:n+i*.6,dentro:1});coroa.q.forEach((q,i)=>{q.e=al.length?al[i%al.length]:null;});
  ult.fase='chuva';ult.t=0;raioNoCeu(false,true);sfx.trovao(.8,0);sfx.metal(40,2.6,.45);vibra([0,.5,.4,.25],[.35,.2,.3,.7]);grito(ult.nivel===4?'A ESPADA TEM FOME':'COROA NEGRA','#d9a0ff');}
const giroDaCoroa=t=>{const k=clamp((t-COROA.surge*.5)/(COROA.gira+COROA.surge*.5),0,1);return k*k*k*TAU*.75+Math.min(t,2)*.25;};
function lugarDaEspada(q,t){const C=COROA,g0=giroDaCoroa(t),s=outCubic(t/C.surge),aperta=smooth((t-C.surge-C.gira*.6)/(C.gira*.4))*10,L=(q.dentro?30:C.lamina)*s,r=(q.dentro?16:C.raio)-aperta*(q.dentro?.4:1)+L+(1-s)*50,a=q.dentro?astro.rot-g0*1.5+q.k/C.dentro*TAU:astro.rot+g0+q.k/astro.n*TAU,y=astro.y-12;
  return{x:astro.x+Math.cos(a)*r,y:y+Math.sin(a)*r*ESTRELA.achata,a:Math.atan2(-Math.sin(a)*ESTRELA.achata,-Math.cos(a)),L};}
const horaDe=q=>COROA.surge+COROA.gira+q.vez*COROA.tiro;
const alvoDe=q=>q.e?[q.e.x,meioY(q.e)]:[astro.x,astro.y-12];
function passoCoroa(dt){if(cerco.on){passoPose(cerco.e,dt);return passoCerco(dt);}coroa.t+=dt;const C=COROA;let fim=0;
  if(coroa.t<C.surge+C.gira){const k=coroa.t/(C.surge+C.gira);vibraSempre(k*.35,.08+k*.3);if(Math.random()<dt*(3+k*16))sfx.corteAr();}else vibraSempre(0,0);
  for(const q of coroa.q){const t0=horaDe(q);fim=Math.max(fim,t0);if(!q.de&&coroa.t>=t0){q.de=lugarDaEspada(q,t0);const[x,y]=alvoDe(q);q.a=Math.atan2(y-q.de.y,x-q.de.x);q.para=[x-Math.cos(q.a)*(q.de.L-13),y-Math.sin(q.a)*(q.de.L-13)];toca('lanca',.24,1.2+q.vez*.03);}
    if(q.de&&!q.caiu&&coroa.t>=t0+C.voo){q.caiu=true;const[x,y]=alvoDe(q);fx.treme=Math.max(fx.treme,4.5);sfx.peso();toca('impacto',.4,.8);vibra([0,.55,.5,.06]);for(let j=0;j<9;j++)solta(x,y,Math.cos(q.a)*rand(40,260)+rand(-60,60),Math.sin(q.a)*rand(40,260)+rand(-80,40),rand(.2,.6),ROXO_A,{g:240,risco:1});
      if(q.e&&vivo(q.e)){ult.vit.add(q.e);fere(q.e,{dano:q.e.T.chefe?2:3,dir:Math.cos(q.a)>=0?1:-1,ang:q.a,kb:0,forca:2.2,para:0,mudo:true});}}}
  const bate=fim+C.voo;if(!coroa.boom&&coroa.t>=bate+.05){coroa.boom=true;sfx.abalo(.5);sfx.trovao(.5,0);fx.treme=10;vibra([0,1,.9,.3],[.4,.4,.2,.25]);for(const e of coroa.al.length?coroa.al:[astro])fx.ondas.push({x:e.x,y:e===astro?astro.y:meioY(e),r:62,l:.45,L:.45,c:'#d9a0ff',ach:1});}
  if(coroa.t>=bate+C.segura){coroa.boom=false;return true;}return false;}
function desenhaCoroa(cx){if(ult.fase!=='chuva'||cerco.on)return;const C=COROA,t=coroa.t,s=smooth(t/C.surge),some=1-smooth((t-C.surge-C.gira)/.3),y=astro.y-12;
  if(some>0){luz(astro.x-cx,y,84,'#6a14d8',.5*s*some);const n=astro.n,gi=giroDaCoroa(t),p=k=>{const[a,b]=ponta(k,C.raio*s,gi);return[a-cx,b-12];};for(let i=0;i<n;i++){const a=p(i*salta()),b=p((i+1)*salta());g.globalAlpha=.55*s*some;linha(g,a[0],a[1],b[0],b[1],'#8a3cff');}        // a estrela vira o eixo da coroa
    for(let i=0;i<72;i++){const a=i/72*TAU-t*1.4,r=C.raio+C.lamina+4;if(i%9<6){g.globalAlpha=.7*s*some;R(g,astro.x-cx+Math.cos(a)*r*s,y+Math.sin(a)*r*s*ESTRELA.achata,1,1,i%9<2?'#f0dcff':'#7a3ce0');}}g.globalAlpha=1;}
  for(const q of coroa.q){const t0=horaDe(q);if(t<t0||!q.de){const o=lugarDaEspada(q,t);if(o.L<6)continue;if(!q.dentro)luz(o.x-cx,o.y,18,'#8a2aff',.5*s);
      const v=clamp((t-C.surge)/C.gira,0,1);for(let j=1;j<(q.dentro?2:3+v*7);j++){const b=lugarDaEspada(q,t-j*.012);R(g,b.x-cx,b.y,2,1,j<3?'#d9a0ff':'#5a1fb0');}lamina(o.x-cx,o.y,o.a,o.L);}
    else{const k=clamp((t-t0)/C.voo,0,1),x=lerp(q.de.x,q.para[0],k*k)-cx,yy=lerp(q.de.y,q.para[1],k*k);if(k<1)linha(g,q.de.x-cx,q.de.y,x,yy,'#c86bff',2);else if(t-t0<.2)riscoFino(q.para[0]-cx+Math.cos(q.a)*q.de.L,q.para[1]+Math.sin(q.a)*q.de.L,q.a,74*(1-(t-t0)/.2),2,'#ffffff','#a03cff');lamina(x,yy,q.a,q.de.L);if(k>=1&&!q.dentro)luz(x+Math.cos(q.a)*q.de.L,yy+Math.sin(q.a)*q.de.L,15,'#a03cff',.35);}}
  if((amb.t*18|0)%4===0&&some>0&&s>=1){const a=lugarDaEspada(coroa.q[(amb.t*18|0)%astro.n],t);raioCurto(a.x-cx,a.y,astro.x-cx,y,'#c9a6ff');}}
