// O R por inteiro: uma travessia só, o ar que trinca como vidro e as espadas negras (docs/04-ult.md).
// Regra do usuário: o poder dele nunca forma estrela, pentagrama ou qualquer símbolo religioso ou esotérico. Trincas são irregulares
// e quase paralelas de propósito (cinco cortes cruzados já lembram um pentagrama), e as espadas param como horas de um relógio.
'use strict';
const VIDRO={cortes:[3,5,7,9],ang:[-.34,-.5,-.22,1.02,-.4,-.58,-.28,1.2,-.36],fora:[-3,25,-27,8,49,-50,12,-34,-15],meia:124,lento:.12,rapido:.045,nasce:.07,segura:.3,raio:86,achata:.8,alto:54};
const COROA={n:[0,6,8,12],dentro:4,surge:.42,gira:.8,tiro:.055,voo:.085,segura:.42,raio:44,lamina:52};
const astro={x:0,y:0,rot:0,n:0,prox:0,golpes:0,v:[]},coroa={t:0,q:[],al:[]};
// trinca i: um corte reto, com ângulo e desvio próprios; par vai, ímpar volta
const ponta=(i,fim)=>{const a=VIDRO.ang[i],d=VIDRO.fora[i],l=(VIDRO.meia-Math.abs(d)*.7)*(fim===(i%2===0)?1:-1),c=Math.cos(a),q=Math.sin(a);return[astro.x+c*l-q*d,astro.y+(q*l+c*d)*VIDRO.achata];};
function abreVidro(){const v=[...ult.vit],m=f=>v.reduce((s,e)=>s+f(e),0)/v.length,x=v.length?m(e=>e.x):(ult.ini[0]+ult.fim[0])/2,y=v.length?m(meioY):chao(x)-(ult.ini[1]+ult.fim[1])/2-30;
  Object.assign(astro,{x:clamp(x,margem.a+90,margem.b-90),y:Math.min(y,chao(x)-VIDRO.alto),n:VIDRO.cortes[ult.nivel-1],rot:-Math.PI/2,prox:.1,golpes:Math.min(5,ult.nivel*2-1)});
  Object.assign(ult,{fase:'vidro',t:0,i:0,n:astro.n,some:true});ult.cortes.length=0;sfx.corteAr();}
function trinca(){const i=ult.i++,n=astro.n,[x0,y0]=ponta(i,false),[x1,y1]=ponta(i,true),a=Math.atan2(y1-y0,x1-x0),H=astro.golpes;
  ult.cortes.push({x:(x0+x1)/2,y:(y0+y1)/2,a,t:Math.hypot(x1-x0,y1-y0)/2+26,k:0,de:ult.t,nova:1});toca('saque',.34,1.1+i*.05);aco(392*Math.pow(2,[0,3,7,10,12,15,19,22,24][i]/12),.022,.9);fx.treme=Math.max(fx.treme,2+i*.35);vibra([0,.25+i*.05,.5,.05]);
  pj.x=clamp(x1,margem.a+20,margem.b-20);pj.z=Math.max(0,chao(pj.x)-y1-24);pj.f=x1>=x0?1:-1;pj.anim=i%2?'Attack2':'Attack1';pj.q=4;eco(.26);
  for(let j=0;j<5;j++)solta(x1,y1,Math.cos(a)*rand(60,190),Math.sin(a)*rand(60,190),rand(.15,.4),TOM.pajau,{g:60,risco:1});
  if(Math.floor((i+1)*H/n)>Math.floor(i*H/n)){const lx=Math.max(VIDRO.raio,Math.abs(ult.fim[0]-ult.ini[0])/2+30);for(const e of inimigos)if(vivo(e)&&Math.abs(e.x-astro.x)<lx&&Math.abs(meioY(e)-astro.y)<VIDRO.raio+24){ult.vit.add(e);const d=pj.f;fere(e,{dir:d,ang:d>0?a:Math.PI-a,kb:0,forca:1.4,para:0});}}
  astro.prox=ult.t+lerp(VIDRO.lento,VIDRO.rapido,i/Math.max(1,n-2));}
// os pedaços saem do lugar: cada trinca empurra um lado da imagem ao longo do próprio corte
const[cvV,qV]=novo(960,540);
function desenhaVidro(cx,cy){const n=ult.cortes.length,solto=ult.fase==='vidro'&&ult.i>=astro.n?smooth((ult.t-astro.prox+.04)/.16):ult.fase==='chuva'&&!cerco.on?1-smooth(coroa.t/.22):0;if(solto<=0||!n)return;
  for(let i=0;i<n;i++){const[a,b]=ponta(i,false),[c,d]=ponta(i,true),L=Math.hypot(c-a,d-b)||1,ux=(c-a)/L,uy=(d-b)/L,m=(i%2?-1:1)*(2+i%3)*solto,x=(a+c)/2-cx,y=(b+d)/2+cy;qV.clearRect(0,0,W,H);qV.drawImage(buf,0,0);g.save();g.beginPath();g.moveTo(x-ux*L/2,y-uy*L/2);g.lineTo(x+ux*L/2,y+uy*L/2);g.lineTo(x+ux*L*.28-uy*56,y+uy*L*.28+ux*56);g.lineTo(x-ux*L*.34-uy*38,y-uy*L*.34+ux*38);g.closePath();g.clip();g.drawImage(cvV,0,0,W,H,Math.round(ux*m),Math.round(uy*m),W,H);g.globalAlpha=.1*solto;R(g,0,0,W,H,i%2?'#b98aff':'#dfe8ff');g.restore();}g.globalAlpha=1;}
// devolve true quando o ar trincou inteiro e o silêncio passou
function passoVidro(){for(const c of ult.cortes)c.k=outCubic((ult.t-c.de)/VIDRO.nasce);if(ult.i<astro.n){if(ult.t>=astro.prox)trinca();return false;}return ult.t>=astro.prox+VIDRO.segura;}
// ---------- a lâmina negra: corpo preto, vulto em volta e raios pequenos que mal aparecem (pedido do usuário) ----------
function espadaNegra(x,y,a,L=48){const c=Math.cos(a),s=Math.sin(a),t=amb.t,id=Math.round(x*.1+a*7);
  for(let v=3;v>0;v--){g.globalAlpha=.1+.05*Math.sin(t*5+v+id);const o=Math.sin(t*3.1+v*1.9+id)*v*1.5;for(let i=-8;i<L;i+=2)R(g,x-c*v*3+c*i-s*(o+Math.sin(i*.2+t*6)*1.3),y-s*v*3+s*i+c*(o+Math.sin(i*.2+t*6)*1.3),2,2,v>1?'#4a1f86':'#7a4fc0');}
  g.globalAlpha=1;for(let i=-12;i<=L;i+=.8){const u=i/L,m=i<-1?1:i<1.5?4.4:2.2*(u>.78?(1-u)/.22:1)+.3;for(let o=-m;o<=m;o+=.8)R(g,x+c*i-s*o,y+s*i+c*o,1,1,i<-1?'#1c1426':o>m-1?(Math.sin(i*.5-t*9+id)>.82?'#a98be0':'#4b3570'):o<-m+1?'#1a1226':'#050308');}
  const k=t*7+id*1.37,n=Math.floor(k);if(acaso(n+id)>.72&&k-n<.5){let i=acaso(n)*L*.7,px=x+c*i,py=y+s*i;g.globalAlpha=.5;for(let j=0;j<3;j++){const nx=px+(acaso(n*3+j)-.5)*13+c*4,ny=py+(acaso(n*5+j)-.5)*13+s*4;linha(g,px,py,nx,ny,j?'#7d5cc4':'#c9b4ff');px=nx;py=ny;}g.globalAlpha=1;}}
// ---------- a gaiola: uma caixa de linhas em volta do alvo, com um fio para cada mão e cada pé ----------
// Só gira em torno do eixo vertical: de nenhum ângulo forma estrela.
function membros(e){if(e.p)return[0,1,2,3].map(i=>{const q=prego(e,i);return[q.x,q.y];});const x=e.x,b=chao(e.x)-e.z,h=e.T.alt*2,l=e.T.corpo;return e.tipo==='lobo'?[[x+e.f*l*.75,b-3],[x-e.f*l*.75,b-3],[x+e.f*l*.45,b-3],[x-e.f*l*.45,b-3]]:[[x+l*1.1,b-h*.6],[x-l*1.1,b-h*.6],[x+l*.45,b-3],[x-l*.45,b-3]];}
function desenhaGaiola(e,cx,k,t){if(k<=0)return;const l=e.T.corpo+17,h=e.T.alt*2+20,x=e.x-cx,y1=chao(e.x)-e.z+7,y0=y1-h,ro=.5+t*.55,v=[0,1,2,3].map(i=>{const a=ro+i*TAU/4;return[Math.cos(a)*l*1.15,Math.sin(a)*8,Math.sin(a)];});
  const aresta=(a,b,q,c,al)=>{const n=Math.hypot(b[0]-a[0],b[1]-a[1]);g.globalAlpha=al;for(let i=0;i<=n*q;i+=1.2){const u=i/n;R(g,lerp(a[0],b[0],u),lerp(a[1],b[1],u),1,1,Math.sin(i*.35-t*14)>.93?'#f0e6ff':c);}};
  const cima=v.map(p=>[x+p[0],y0+p[1]]),baixo=v.map(p=>[x+p[0],y1+p[1]]);for(let i=0;i<4;i++){const j=(i+1)%4,f=v[i][2]+v[j][2]>0,al=f?.95:.45,c=f?'#a884ea':'#5c3d94';aresta(cima[i],cima[j],k,c,al);aresta(baixo[i],baixo[j],k,c,al);aresta(cima[i],baixo[i],k,v[i][2]>0?'#a884ea':'#5c3d94',v[i][2]>0?.95:.45);}
  const ord=[...v.keys()].sort((a,b)=>v[b][0]-v[a][0]),f=smooth((k-.5)*2),M=membros(e),canto=[cima[ord[0]],cima[ord[3]],baixo[ord[0]],baixo[ord[3]]];M.forEach((m,i)=>{const p=[m[0]-cx,m[1]],d=p[0]>=x?[cima[ord[0]],baixo[ord[0]]][i>>1]:[cima[ord[3]],baixo[ord[3]]][i>>1];g.globalAlpha=f;const n=Math.hypot(d[0]-p[0],d[1]-p[1]);for(let j=0;j<n*f;j+=1.2){const u=j/n,o=Math.sin(u*Math.PI)*Math.sin(t*22+i)*1.2;R(g,lerp(d[0],p[0],u),lerp(d[1],p[1],u)+o,1,1,'#d9c8ff');}if(f>.9){for(let a=0;a<10;a++)R(g,p[0]+Math.cos(a*.63)*3.4,p[1]+Math.sin(a*.63)*2.2,1,1,'#f0e6ff');}});g.globalAlpha=1;}
// ---------- espadas negras: param em volta, giram e entram ----------
function abreCoroa(){if(hist.chefe==='luta'&&chefe.e&&vivo(chefe.e)&&chefe.e.z<=60){ult.cortes.length=0;abreCerco(chefe.e);return;}
  const C=COROA,n=coroa.n=C.n[ult.nivel-1],al=coroa.al=inimigos.filter(e=>(vivo(e)||ult.vit.has(e))&&e.tipo!=='boneco'&&Math.abs(e.x-astro.x)<W*.5).sort((a,b)=>Math.abs(a.x-astro.x)-Math.abs(b.x-astro.x));
  coroa.t=0;coroa.q=[];for(let i=0;i<n;i++)coroa.q.push({k:i,vez:i,dentro:0});if(ult.nivel===4)for(let i=0;i<C.dentro;i++)coroa.q.push({k:i,vez:n+i*.6,dentro:1});coroa.q.forEach((q,i)=>{q.e=al.length?al[i%al.length]:null;});
  ult.fase='chuva';ult.t=0;raioNoCeu(false,true);sfx.trovao(.8,0);sfx.metal(40,2.6,.45);vibra([0,.5,.4,.25],[.35,.2,.3,.7]);grito(ult.nivel===4?'A ESPADA TEM FOME':'COROA NEGRA','#d9a0ff');}
const giroDaCoroa=t=>{const k=clamp((t-COROA.surge*.5)/(COROA.gira+COROA.surge*.5),0,1);return k*k*k*TAU*.75+Math.min(t,2)*.25;};
function lugarDaEspada(q,t){const C=COROA,g0=giroDaCoroa(t),s=outCubic(t/C.surge),aperta=smooth((t-C.surge-C.gira*.6)/(C.gira*.4))*10,L=(q.dentro?30:C.lamina)*s,r=(q.dentro?16:C.raio)-aperta*(q.dentro?.4:1)+L+(1-s)*50,a=q.dentro?astro.rot-g0*1.5+q.k/C.dentro*TAU:astro.rot+g0+q.k/coroa.n*TAU,y=astro.y-12;
  return{x:astro.x+Math.cos(a)*r,y:y+Math.sin(a)*r*VIDRO.achata,a:Math.atan2(-Math.sin(a)*VIDRO.achata,-Math.cos(a)),L};}
const horaDe=q=>COROA.surge+COROA.gira+q.vez*COROA.tiro;
const alvoDe=q=>q.e?[q.e.x,meioY(q.e)]:[astro.x,astro.y-12];
function passoCoroa(dt){if(cerco.on){passoPose(cerco.e,dt);return passoCerco(dt);}coroa.t+=dt;const C=COROA;let fim=0;
  if(coroa.t<C.surge+C.gira){const k=coroa.t/(C.surge+C.gira);vibraSempre(k*.35,.08+k*.3);if(Math.random()<dt*(3+k*16))sfx.corteAr();}else vibraSempre(0,0);
  for(const e of coroa.al.slice(0,3))if(vivo(e)){e.vz=0;e.z=Math.max(e.z,14*smooth(coroa.t/.5));}      // a gaiola levanta o alvo do chão
  for(const q of coroa.q){const t0=horaDe(q);fim=Math.max(fim,t0);if(!q.de&&coroa.t>=t0){q.de=lugarDaEspada(q,t0);const[x,y]=alvoDe(q);q.a=Math.atan2(y-q.de.y,x-q.de.x);q.para=[x-Math.cos(q.a)*(q.de.L-13),y-Math.sin(q.a)*(q.de.L-13)];toca('lanca',.24,1.2+q.vez*.03);}
    if(q.de&&!q.caiu&&coroa.t>=t0+C.voo){q.caiu=true;const[x,y]=alvoDe(q);fx.treme=Math.max(fx.treme,4.5);sfx.peso();toca('impacto',.4,.8);vibra([0,.55,.5,.06]);for(let j=0;j<9;j++)solta(x,y,Math.cos(q.a)*rand(40,260)+rand(-60,60),Math.sin(q.a)*rand(40,260)+rand(-80,40),rand(.2,.6),ROXO_A,{g:240,risco:1});
      if(q.e&&vivo(q.e)){ult.vit.add(q.e);fere(q.e,{dano:q.e.T.chefe?2:3,dir:Math.cos(q.a)>=0?1:-1,ang:q.a,kb:0,forca:2.2,para:0,mudo:true});}}}
  const bate=fim+C.voo;if(!coroa.boom&&coroa.t>=bate+.05){coroa.boom=true;sfx.abalo(.5);sfx.trovao(.5,0);fx.treme=10;vibra([0,1,.9,.3],[.4,.4,.2,.25]);for(const e of coroa.al.length?coroa.al:[astro])fx.ondas.push({x:e.x,y:e===astro?astro.y:meioY(e),r:62,l:.45,L:.45,c:'#d9a0ff',ach:1});}
  if(coroa.t>=bate+C.segura){coroa.boom=false;return true;}return false;}
function desenhaCoroa(cx){if(ult.fase!=='chuva'||cerco.on)return;const C=COROA,t=coroa.t,s=smooth(t/C.surge),some=1-smooth((t-C.surge-C.gira)/.3),y=astro.y-12;
  if(some>0){luz(astro.x-cx,y,84,'#6a14d8',.5*s*some);for(let i=0;i<72;i++){const a=i/72*TAU-t*1.4,r=C.raio+C.lamina+4;if(i%6<2){g.globalAlpha=.7*s*some;R(g,astro.x-cx+Math.cos(a)*r*s,y+Math.sin(a)*r*s*VIDRO.achata,1,1,i%6<1?'#f0dcff':'#7a3ce0');}}g.globalAlpha=1;}
  const fimC=horaDe({vez:Math.max(...coroa.q.map(q=>q.vez))})+C.voo;for(const e of coroa.al.slice(0,3))desenhaGaiola(e,cx,clamp(t/.5,0,1)*(1-smooth((t-fimC-.05)/.25)),t);
  for(const q of coroa.q){const t0=horaDe(q);if(t<t0||!q.de){const o=lugarDaEspada(q,t);if(o.L<6)continue;if(!q.dentro)luz(o.x-cx,o.y,20,'#6a3cc0',.3*s);
      const v=clamp((t-C.surge)/C.gira,0,1);for(let j=1;j<(q.dentro?2:3+v*7);j++){const b=lugarDaEspada(q,t-j*.012);R(g,b.x-cx,b.y,2,1,j<3?'#7a5cb8':'#2f1a58');}espadaNegra(o.x-cx,o.y,o.a,o.L);}
    else{const k=clamp((t-t0)/C.voo,0,1),x=lerp(q.de.x,q.para[0],k*k)-cx,yy=lerp(q.de.y,q.para[1],k*k);if(k<1)linha(g,q.de.x-cx,q.de.y,x,yy,'#6a45b0',2);else if(t-t0<.2)riscoFino(q.para[0]-cx+Math.cos(q.a)*q.de.L,q.para[1]+Math.sin(q.a)*q.de.L,q.a,74*(1-(t-t0)/.2),2,'#ffffff','#a03cff');espadaNegra(x,yy,q.a,q.de.L);if(k>=1&&!q.dentro)luz(x+Math.cos(q.a)*q.de.L,yy+Math.sin(q.a)*q.de.L,15,'#a03cff',.35);}}
  if((amb.t*18|0)%4===0&&some>0&&s>=1){const a=lugarDaEspada(coroa.q[(amb.t*18|0)%coroa.n],t);raioCurto(a.x-cx,a.y,astro.x-cx,y,'#c9a6ff');}}
