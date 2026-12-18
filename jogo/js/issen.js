// O R por inteiro: UM CORTE SÓ (docs/04-ult.md). Referências do usuário: a Yamato do Vergil e o issen do Onimusha.
// Uma lua nasce atrás do alvo; ele atravessa de um lado ao outro; as espadas negras abrem dos dois lados; ele guarda a espada
// e só no clique o dano acontece e a lua parte. Regra do usuário: SIMETRIA, nunca símbolo. Tudo se espelha em torno do alvo:
// os cortes são rasos (nunca formam estrela) e as espadas deixam o alto e o chão abertos (nunca formam cruz nem roda).
'use strict';
const ISSEN={cortes:[2,4,6,8],ang:[.17,.3,.08,.42],meia:124,lento:.2,rapido:.075,nasce:.05,silencio:.5,raio:98,alto:44,fio:330};
const ASAS={n:[0,6,8,12],dentro:4,abre:.42,recua:.5,tiro:.08,voo:.08,segura:.5,raio:46,lamina:50,de:-1.08,ate:.12};
const LUNA={r:112,alto:66,nasce:.4,parte:.75,ang:-.2};
const astro={x:0,y:0,n:0,prox:0},coroa={t:0,q:[],al:[],fim:0},oni={k:0,lua:0,parte:0};
// ---------- o dano fica devendo até o clique da bainha ----------
function marca(e,d){ult.deve.set(e,(ult.deve.get(e)||0)+d);ult.vit.add(e);e.branco=.05;toca('impacto',.2,1.4);}
function cobra(){for(const[e,d]of ult.deve){if(!vivo(e))continue;const s=e.x>=pj.x?1:-1;fere(e,{dano:d,dir:s,ang:LUNA.ang,kb:0,forca:3,para:0,mudo:true});somaEstilo(d*7);}ult.deve.clear();}
// o centro da simetria: o meio dos inimigos no caminho, ou o meio do caminho
function preparaIssen(){const x0=ult.ini[0],x1=ult.fim[0],a=Math.min(x0,x1)-40,b=Math.max(x0,x1)+60,v=inimigos.filter(e=>vivo(e)&&e.x>a&&e.x<b),x=clamp(v.length?v.reduce((s,e)=>s+e.x,0)/v.length:(x0+x1)/2,margem.a+90,margem.b-90);
  Object.assign(astro,{x,y:chao(x)-Math.max(ISSEN.alto,v.length?v.reduce((s,e)=>s+chao(e.x)-meioY(e),0)/v.length:0),n:ISSEN.cortes[ult.nivel-1],prox:0});ult.deve=new Map();oni.lua=.001;oni.parte=0;sfx.metal(33,3.4,.34);}
// passada i: a par volta, a ímpar vai, cada uma no espelho da outra. Termina sempre do outro lado, de costas para eles
const ponta=(i,fim)=>{const s=(i%2?1:-1)*ult.dir*(fim?1:-1),a=ISSEN.ang[i>>1];return[astro.x+Math.cos(a)*ISSEN.meia*s,astro.y+Math.sin(a)*ISSEN.meia*(fim?1:-1)];};
function abreIssen(){Object.assign(ult,{fase:'issen',t:0,i:0,n:astro.n});astro.prox=.04;}
function passada(){const i=ult.i++,n=astro.n,[x0,y0]=ponta(i,false),[x1,y1]=ponta(i,true),a=Math.atan2(y1-y0,x1-x0);ult.cortes.push({x:astro.x,y:astro.y,a,t:ISSEN.fio,k:0,de:ult.t,nova:1});
  toca('saque',.36,1.05+i*.05);toca('corre',.3,1.3);aco(392*Math.pow(2,[0,3,7,10,12,15,19,22][i]/12),.024,1);fx.treme=Math.max(fx.treme,2.2+i*.3);vibra([0,.3+i*.05,.5,.06]);pj.f=x1>=x0?1:-1;pj.anim='Attack1';
  for(let k=0;k<7;k++){const u=k/7,x=lerp(x0,x1,u);fx.ecos.push({x,y:Math.min(chao(x),lerp(y0,y1,u)+24),f:pj.f,anim:'Run',q:(k*2)%8,l:.06+u*.2,L:.3});}
  pj.x=clamp(x1,margem.a+20,margem.b-20);pj.z=i===n-1?0:Math.max(0,chao(pj.x)-y1-24);pj.q=i%2?5:4;
  const lx=Math.max(ISSEN.raio,Math.abs(ult.fim[0]-ult.ini[0])/2+30);for(const e of inimigos)if(vivo(e)&&Math.abs(e.x-astro.x)<lx&&Math.abs(meioY(e)-astro.y)<ISSEN.raio&&(i<5||!e.T.chefe))marca(e,1);
  astro.prox=ult.t+lerp(ISSEN.lento,ISSEN.rapido,i/Math.max(1,n-1));}
const FIM_ISSEN=()=>astro.prox+ISSEN.silencio;
// devolve true quando todas passaram e o silêncio acabou
function passoIssen(){for(const c of ult.cortes)c.k=outCubic((ult.t-(c.de||0))/ISSEN.nasce);if(ult.i<astro.n){if(ult.t>=astro.prox)passada();return false;}pj.q=5;return ult.t>=FIM_ISSEN();}
// quanto da lâmina ainda está fora da bainha (1 = toda). Ele guarda devagar enquanto as espadas negras trabalham
function foraDaBainha(){if(ult.fase==='issen')return ult.nivel>1?1:1-smooth((ult.t-astro.prox-.12)/(ISSEN.silencio-.16));if(cerco.on)return 1-.86*smooth(cerco.t/(CERCO.gira+cerco.n*CERCO.passo+CERCO.segura));return 1-.9*smooth(coroa.t/Math.max(.1,coroa.fim));}
function desenhaGuardando(cx){const an=IAI.bainha,f=pj.f,[bx,by]=bocaBainha(),k=foraDaBainha(),d=3+k*(LAMINA-8),m=[bx-f*Math.cos(an)*d,by-Math.sin(an)*d],o=ancora('o'),h=desenhaBraco(o[0]-cx,o[1],m[0]-cx,m[1]);lamina(h[0],h[1],f>0?an:Math.PI-an,d);luz(bx-cx,by,9+6*(1-k),'#b48aff',.4+.3*(1-k));}
// ---------- a lâmina negra: corpo preto, vulto em volta e raios pequenos que mal aparecem (pedido do usuário) ----------
function espadaNegra(x,y,a,L=48){const c=Math.cos(a),s=Math.sin(a),t=amb.t,id=Math.round(x*.1+a*7);
  for(let v=3;v>0;v--){g.globalAlpha=.1+.05*Math.sin(t*5+v+id);const o=Math.sin(t*3.1+v*1.9+id)*v*1.5;for(let i=-8;i<L;i+=2)R(g,x-c*v*3+c*i-s*(o+Math.sin(i*.2+t*6)*1.3),y-s*v*3+s*i+c*(o+Math.sin(i*.2+t*6)*1.3),2,2,v>1?'#4a1f86':'#7a4fc0');}
  g.globalAlpha=1;for(let i=-12;i<=L;i+=.8){const u=i/L,m=i<-1?1:i<1.5?4.4:2.2*(u>.78?(1-u)/.22:1)+.3;for(let o=-m;o<=m;o+=.8)R(g,x+c*i-s*o,y+s*i+c*o,1,1,i<-1?'#1c1426':o>m-1?(Math.sin(i*.5-t*9+id)>.82?'#a98be0':'#4b3570'):o<-m+1?'#1a1226':'#050308');}
  const k=t*7+id*1.37,n=Math.floor(k);if(acaso(n+id)>.72&&k-n<.5){let i=acaso(n)*L*.7,px=x+c*i,py=y+s*i;g.globalAlpha=.5;for(let j=0;j<3;j++){const nx=px+(acaso(n*3+j)-.5)*13+c*4,ny=py+(acaso(n*5+j)-.5)*13+s*4;linha(g,px,py,nx,ny,j?'#7d5cc4':'#c9b4ff');px=nx;py=ny;}g.globalAlpha=1;}}
// ---------- os fios: as espadas negras prendem mãos e pés, um lado espelho do outro ----------
function membros(e){if(e.p)return[0,1,2,3].map(i=>{const q=prego(e,i);return[q.x,q.y];});const x=e.x,b=chao(e.x)-e.z,h=e.T.alt*2,l=e.T.corpo;return e.tipo==='lobo'?[[x+e.f*l*.75,b-3],[x-e.f*l*.75,b-3],[x+e.f*l*.45,b-3],[x-e.f*l*.45,b-3]]:[[x+l*1.1,b-h*.6],[x-l*1.1,b-h*.6],[x+l*.45,b-3],[x-l*.45,b-3]];}
function desenhaFios(e,cx,k,t){if(k<=0)return;const x=e.x-cx;membros(e).forEach((m,i)=>{const s=m[0]>=e.x?1:-1,X=m[0]-cx,y=m[1],L=(e.T.corpo+46)*k,sobe=i<2?-13:3;g.globalAlpha=k;for(let j=0;j<L;j+=1){const u=j/L,q=y+sobe*u*u+Math.sin(u*Math.PI)*Math.sin(t*24+i*2)*1.1;R(g,X+s*j,q,1,2,'#0a0616');if((j+(t*60|0))%17<2)R(g,X+s*j,q,1,1,'#cdb8ff');}for(let a=0;a<9;a++)R(g,X+Math.cos(a*.7)*3.4,y+Math.sin(a*.7)*2.2,2,2,'#0a0616');R(g,X-1,y-2,2,1,'#cdb8ff');});g.globalAlpha=1;}
// ---------- espadas negras: abrem dos dois lados, recuam como quem puxa o fôlego e entram aos pares ----------
function abreAsas(){if(hist.chefe==='luta'&&chefe.e&&vivo(chefe.e)&&chefe.e.z<=60){cobra();if(hist.chefe==='luta'&&vivo(chefe.e)&&chefe.e.est!=='vira'){abreCerco(chefe.e);return;}}
  const A=ASAS,n=A.n[ult.nivel-1],m=n/2,al=coroa.al=inimigos.filter(e=>vivo(e)&&e.tipo!=='boneco'&&Math.abs(e.x-astro.x)<W*.5).sort((a,b)=>Math.abs(a.x-astro.x)-Math.abs(b.x-astro.x));coroa.t=0;coroa.q=[];
  for(let i=0;i<n;i++)coroa.q.push({s:i%2?1:-1,u:(i>>1)/(m-1),vez:i>>1,dentro:0});if(ult.nivel===4)for(let i=0;i<A.dentro;i++)coroa.q.push({s:i%2?1:-1,u:.25+(i>>1)*.5,vez:m+(i>>1),dentro:1});coroa.q.forEach(q=>{q.e=al.length?al[q.vez%al.length]:null;});
  coroa.fim=horaDe({vez:Math.max(...coroa.q.map(q=>q.vez))})+A.voo+A.segura;coroa.boom=false;ult.fase='chuva';ult.t=0;sfx.trovao(.6,0);sfx.metal(40,2.6,.4);vibra([0,.5,.4,.25],[.45,.2,.3,.6]);grito(ult.nivel===4?'A ESPADA TEM FOME':'ASAS NEGRAS','#e6dcff');}
function lugarDaEspada(q,t){const A=ASAS,ab=outCubic(t/A.abre),L=(q.dentro?32:A.lamina)*ab,a=lerp(A.ate+.25,lerp(A.de,A.ate,q.u),ab),r=(q.dentro?14:A.raio)+L+smooth((t-A.abre)/A.recua)*(q.dentro?7:15)+Math.sin(amb.t*2.6+q.u*4)*1.2,c=Math.cos(a),s=Math.sin(a);return{x:astro.x+q.s*c*r,y:astro.y-4+s*r,a:Math.atan2(-s,-c*q.s),L};}
const horaDe=q=>ASAS.abre+ASAS.recua+q.vez*ASAS.tiro,alvoDe=q=>q.e?[q.e.x,meioY(q.e)]:[astro.x,astro.y-4];
function passoAsas(dt){if(cerco.on){passoPose(cerco.e,dt);return passoCerco(dt);}coroa.t+=dt;const A=ASAS,t=coroa.t;if(t<A.abre+A.recua)vibraSempre(t*.3,.08+t*.25);else vibraSempre(0,0);
  for(const e of coroa.al.slice(0,3))if(vivo(e)){e.vz=0;e.z=Math.max(e.z,16*smooth(t/.6));}      // os fios levantam o alvo do chão
  for(const q of coroa.q){const t0=horaDe(q);if(!q.de&&t>=t0){q.de=lugarDaEspada(q,t0);const[x,y]=alvoDe(q);q.a=Math.atan2(y-q.de.y,x-q.de.x);q.para=[x-Math.cos(q.a)*(q.de.L-13),y-Math.sin(q.a)*(q.de.L-13)];toca('lanca',.22,1.15+q.vez*.05);}
    if(q.de&&!q.caiu&&t>=t0+A.voo){q.caiu=true;const[x,y]=alvoDe(q);fx.treme=Math.max(fx.treme,4);sfx.peso();vibra([0,.5,.45,.06]);for(let j=0;j<7;j++)solta(x,y,Math.cos(q.a)*rand(40,240)+rand(-50,50),rand(-110,50),rand(.2,.5),['#ffffff','#2a1650','#0a0616'],{g:240,risco:1});if(q.e&&vivo(q.e))marca(q.e,q.e.T.chefe?2:3);}}
  return t>=coroa.fim;}
function desenhaAsas(cx){if(ult.fase!=='chuva'||cerco.on)return;const A=ASAS,t=coroa.t;for(const e of coroa.al.slice(0,3))desenhaFios(e,cx,smooth(t/.4),t);
  for(const q of coroa.q){const t0=horaDe(q);if(t<t0||!q.de){const o=lugarDaEspada(q,t);if(o.L>6){luz(o.x-cx,o.y,12,'#7a4cff',.3);espadaNegra(o.x-cx,o.y,o.a,o.L);}}
    else{const k=clamp((t-t0)/A.voo,0,1),x=lerp(q.de.x,q.para[0],k*k)-cx,y=lerp(q.de.y,q.para[1],k*k);if(k<1)linha(g,q.de.x-cx,q.de.y,x,y,'#0a0616',3);else if(t-t0<.22)riscoFino(q.para[0]-cx,q.para[1],q.a,96*(1-(t-t0)/.3),2,'#ffffff','#1c0f3a');espadaNegra(x,y,q.a,q.de.L);}}}
// ---------- a lua atrás do alvo ----------
const luaGrande=(()=>{const r=LUNA.r,[c,q]=novo(r*2,r*2),n=ruido(4242),m=ruido(77),T=['#5d567f','#7b739f','#9a92bd','#bab3d8','#e4deF6'];for(let y=-r;y<r;y++)for(let x=-r;x<r;x++){const d=Math.hypot(x+.5,y+.5)/r;if(d>1)continue;const v=n((x+r)/34,(y+r)/30)*.62+m((x+r)/9,(y+r)/8)*.3+.16-d*d*.12+(dither(x+r,y+r)-.5)*.1;R(q,x+r,y+r,1,1,d>.985?T[4]:T[v>.66?3:v>.5?2:v>.36?1:0]);}return c;})();
function passoOni(dt){const viva=ultAtiva()&&ult.fase!=='fim',alvo=viva?ult.fase==='carga'?clamp(ult.t,0,1)*ult.nivel*.2:1:0;oni.k=lerp(oni.k,alvo,1-Math.pow(viva?.002:.02,dt));if(oni.k<.01)oni.k=0;if(oni.parte>0){oni.parte+=dt/LUNA.parte;if(oni.parte>=1)oni.parte=oni.lua=0;}else if(oni.lua>0){if(viva)oni.lua=Math.min(1,oni.lua+dt/LUNA.nasce);else oni.lua=0;}}
function desenhaLua(cx){if(oni.lua<=0)return;const k=outCubic(oni.lua),p=oni.parte,r=LUNA.r,X=Math.round(astro.x-cx),Y=Math.round(chao(astro.x)-LUNA.alto+(1-k)*80),a=LUNA.ang*ult.dir,c=Math.cos(a),s=Math.sin(a),o=outCubic(p)*26,v=outCubic(p)*9,al=k*(1-smooth((p-.35)/.65));
  g.save();g.beginPath();g.moveTo(-4,-TOPO*2);for(let x=-4;x<=W+8;x+=6)g.lineTo(x,chao(x+cx)+1);g.lineTo(W+8,-TOPO*2);g.closePath();g.clip();luz(X,Y,200,'#8a78e8',.5*al);
  for(const l of p>0?[-1,1]:[0]){g.save();if(l){g.beginPath();g.moveTo(X-c*300,Y-s*300);g.lineTo(X+c*300,Y+s*300);g.lineTo(X+c*300-s*l*300,Y+s*300+c*l*300);g.lineTo(X-c*300-s*l*300,Y-s*300+c*l*300);g.closePath();g.translate(Math.round(c*l*o-s*l*v),Math.round(s*l*o+c*l*v));g.clip();}g.globalAlpha=al;g.drawImage(luaGrande,X-r,Y-r);g.restore();}g.restore();g.globalAlpha=1;}
// ---------- a forma dele: cabelo que sobe, fumaça negra e o olho que risca o ar. Sem chifre, sem marca ----------
function desenhaOniTras(cx){if(oni.k<.08||ult.some||pj.hp<=0)return;const t=amb.t,x=pj.x-cx,y=peY();for(let i=0;i<30;i++){const p=(t*(1.1+acaso(i)*.8)+acaso(i*3))%1,bx=x+(acaso(i*7)-.5)*(22-p*10),by=y-acaso(i*5)*44-p*30,L=(5+acaso(i*9)*11)*oni.k;g.globalAlpha=oni.k*(1-p)*.95;for(let j=0;j<L;j++){const w=3.4*(1-j/L)+.6;R(g,bx+Math.sin(j*.45+t*7+i)*1.6-w/2-pj.f*j*.25,by-j,w,1,i%4?'#06030e':'#4b2a96');}}g.globalAlpha=1;}
function desenhaOniFrente(cx){if(oni.k<.08||ult.some||pj.hp<=0)return;const t=amb.t,f=pj.f,c=ancora('c'),x=c[0]-cx-f*5,y=c[1]-3;for(const pas of[0,1])for(let i=0;i<7;i++){const a=.12+i*.15,L=(13+acaso(i*3)*8)*oni.k;for(let j=0;j<L;j+=.8){const u=j/L,w=4.4*(1-u*u)+.4,X=x+f*(i*.7-1)-f*Math.cos(a)*j+Math.sin(t*7+i*.8-j*.22)*u*2.4,Y=y+3-i*.9-Math.sin(a)*j-u*u*6;if(!pas)R(g,X-w/2-.5,Y-1,w+1,2,'#4c5570');else R(g,X-w/2,Y,w,1,u>.8?'#76819c':u>.55||i%3===0?'#a5b0c6':i%2?'#f1f4fa':'#cfd7e6');}}
  luz(c[0]-cx,c[1],7,'#9fe4ff',.35*oni.k);R(g,c[0]-cx-(f<0?1:0),c[1],2,1,'#ffffff');for(let i=2;i<17*oni.k;i++){g.globalAlpha=.8-i/22;R(g,c[0]-cx-f*i*1.3,c[1]-i*.12+Math.sin(t*12-i*.5)*i*.1,2,1,i<5?'#dff6ff':'#9fe4ff');}g.globalAlpha=1;}
