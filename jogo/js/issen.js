// O R por inteiro (docs/04-ult.md): o tempo para, ele atravessa, cada estágio tem um golpe próprio (atos.js) e só no clique da bainha o dano acontece.
// Referência do usuário: as ultimates do Vergil e o issen do Onimusha, só o método. Regra dele: SIMETRIA, nunca símbolo.
'use strict';
const LUNA={alto:66,nasce:.4,parte:.6,ang:-.2};                          // a linha em que a tela se parte
const astro={x:0,y:0},oni={k:0,lua:0,parte:0,t:0};
// ---------- o dano fica devendo até o clique da bainha ----------
function marca(e,d){ult.deve.set(e,(ult.deve.get(e)||0)+d);ult.vit.add(e);e.branco=.05;toca('impacto',.2,1.4);}
function cobra(){for(const[e,d]of ult.deve){if(!vivo(e))continue;const s=e.x>=pj.x?1:-1;fere(e,{dano:d,dir:s,ang:LUNA.ang,kb:0,forca:3,para:0,mudo:true});somaEstilo(d*7);}ult.deve.clear();}
// o centro de tudo: o meio dos inimigos no caminho, ou o meio do caminho
function preparaIssen(){const x0=ult.ini[0],x1=ult.fim[0],a=Math.min(x0,x1)-40,b=Math.max(x0,x1)+60,v=inimigos.filter(e=>vivo(e)&&e.x>a&&e.x<b),x=clamp(v.length?v.reduce((s,e)=>s+e.x,0)/v.length:(x0+x1)/2,margem.a+90,margem.b-90);
  Object.assign(astro,{x,y:chao(x)-Math.max(44,v.length?v.reduce((s,e)=>s+chao(e.x)-meioY(e),0)/v.length:0)});ult.deve=new Map();ato.n=0;oni.lua=.001;oni.parte=0;sfx.metal(33,3.4,.34);}
// quanto da lâmina ainda está fora da bainha (1 = toda)
function foraDaBainha(){if(cerco.on)return 1-.86*smooth(cerco.t/(CERCO.gira+cerco.n*CERCO.passo+CERCO.segura));const[a,b]=ATOS[ato.n].guarda;return 1-smooth((ato.t-a)/(b-a));}
function desenhaGuardando(cx){const an=IAI.bainha,f=pj.f,[bx,by]=bocaBainha(),k=foraDaBainha(),d=3+k*(LAMINA-8),m=[bx-f*Math.cos(an)*d,by-Math.sin(an)*d],o=ancora('o'),h=desenhaBraco(o[0]-cx,o[1],m[0]-cx,m[1]);lamina(h[0],h[1],f>0?an:Math.PI-an,d);luz(bx-cx,by,9+6*(1-k),'#b48aff',.4+.3*(1-k));}
// ---------- a lâmina negra: corpo preto, vulto em volta e raios pequenos que mal aparecem (pedido do usuário) ----------
function espadaNegra(x,y,a,L=48){const c=Math.cos(a),s=Math.sin(a),t=oni.t,id=Math.round(x*.1+a*7);
  for(let v=3;v>0;v--){g.globalAlpha=.1+.05*Math.sin(t*5+v+id);const o=Math.sin(t*3.1+v*1.9+id)*v*1.5;for(let i=-8;i<L;i+=2)R(g,x-c*v*3+c*i-s*(o+Math.sin(i*.2+t*6)*1.3),y-s*v*3+s*i+c*(o+Math.sin(i*.2+t*6)*1.3),2,2,v>1?'#4a1f86':'#7a4fc0');}
  g.globalAlpha=1;for(let i=-12;i<=L;i+=.8){const u=i/L,m=i<-1?1:i<1.5?4.4:2.2*(u>.78?(1-u)/.22:1)+.3;for(let o=-m;o<=m;o+=.8)R(g,x+c*i-s*o,y+s*i+c*o,1,1,i<-1?'#1c1426':o>m-1?(Math.sin(i*.5-t*9+id)>.82?'#a98be0':'#4b3570'):o<-m+1?'#1a1226':'#050308');}
  const k=t*7+id*1.37,n=Math.floor(k);if(acaso(n+id)>.72&&k-n<.5){let i=acaso(n)*L*.7,px=x+c*i,py=y+s*i;g.globalAlpha=.5;for(let j=0;j<3;j++){const nx=px+(acaso(n*3+j)-.5)*13+c*4,ny=py+(acaso(n*5+j)-.5)*13+s*4;linha(g,px,py,nx,ny,j?'#7d5cc4':'#c9b4ff');px=nx;py=ny;}g.globalAlpha=1;}}
// ---------- mãos e pés de cada alvo, onde as correntes prendem ----------
function membros(e){if(e.p)return[0,1,2,3].map(i=>{const q=prego(e,i);return[q.x,q.y];});const x=e.x,b=chao(e.x)-e.z,h=e.T.alt*2,l=e.T.corpo;return e.tipo==='lobo'?[[x+e.f*l*.75,b-3],[x-e.f*l*.75,b-3],[x+e.f*l*.45,b-3],[x-e.f*l*.45,b-3]]:[[x+l*1.1,b-h*.6],[x-l*1.1,b-h*.6],[x+l*.45,b-3],[x-l*.45,b-3]];}
// ---------- a presença: sobe com a carga, some com o clique ----------
function passoOni(dt){oni.t+=dt;          // o mundo para no R, então o que é dele tem relógio próprio
  const viva=ultAtiva()&&ult.fase!=='fim',alvo=viva?ult.fase==='carga'?clamp(ult.t,0,1)*ult.nivel*.2:1:0;oni.k=lerp(oni.k,alvo,1-Math.pow(viva?.002:.02,dt));if(oni.k<.01)oni.k=0;
  if(oni.parte>0){oni.parte+=dt/LUNA.parte;if(oni.parte>=1)oni.parte=oni.lua=0;}else if(oni.lua>0)oni.lua=viva?Math.min(1,oni.lua+dt/LUNA.nasce):0;}
// ---------- a forma dele: cabelo que sobe, fumaça negra e o olho que risca o ar. Sem chifre, sem marca ----------
function desenhaOniTras(cx){if(oni.k<.08||ult.some||pj.hp<=0)return;const t=oni.t,x=pj.x-cx,y=peY();for(let i=0;i<30;i++){const p=(t*(1.1+acaso(i)*.8)+acaso(i*3))%1,bx=x+(acaso(i*7)-.5)*(22-p*10),by=y-acaso(i*5)*44-p*30,L=(5+acaso(i*9)*11)*oni.k;g.globalAlpha=oni.k*(1-p)*.95;for(let j=0;j<L;j++){const w=3.4*(1-j/L)+.6;R(g,bx+Math.sin(j*.45+t*7+i)*1.6-w/2-pj.f*j*.25,by-j,w,1,i%4?'#06030e':'#4b2a96');}}g.globalAlpha=1;}
function desenhaOniFrente(cx){if(oni.k<.08||ult.some||pj.hp<=0)return;const t=oni.t,f=pj.f,c=ancora('c'),x=c[0]-cx-f*5,y=c[1]-3;for(const pas of[0,1])for(let i=0;i<7;i++){const a=.12+i*.15,L=(9+acaso(i*3)*5)*oni.k;for(let j=0;j<L;j+=.8){const u=j/L,w=4.4*(1-u*u)+.4,X=x+f*(i*.7-1)-f*Math.cos(a)*j+Math.sin(t*7+i*.8-j*.22)*u*2.4,Y=y+3-i*.9-Math.sin(a)*j-u*u*6;if(!pas)R(g,X-w/2-.5,Y-1,w+1,2,'#4c5570');else R(g,X-w/2,Y,w,1,u>.8?'#76819c':u>.55||i%3===0?'#a5b0c6':i%2?'#f1f4fa':'#cfd7e6');}}
  luz(c[0]-cx,c[1],7,'#9fe4ff',.35*oni.k);R(g,c[0]-cx-(f<0?1:0),c[1],2,1,'#ffffff');for(let i=2;i<17*oni.k;i++){g.globalAlpha=.8-i/22;R(g,c[0]-cx-f*i*1.3,c[1]-i*.12+Math.sin(t*12-i*.5)*i*.1,2,1,i<5?'#dff6ff':'#9fe4ff');}g.globalAlpha=1;}
