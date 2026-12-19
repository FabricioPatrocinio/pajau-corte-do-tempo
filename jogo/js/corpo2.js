// O corpo da Cabriola (esboço aprovado pelo usuário em 2026-12-19): cerca de 5 m, pele no osso, sem chifre, braço que chega ao chão, boca que rasga até o peito.
// Local: x negativo é a frente, y negativo é para cima, pés em y=0. Peças em ossada.js; a luta fica em cabriola.js.
// Pose: h quadril · c peito · k nuca · ha giro da cabeça · m1/m2 mãos · p1/p2 pés (1 é o lado da frente)
'use strict';
const CB2={W:400,H:330,x:210,y:270,braco:[55,59],perna:[34.2,25.6],c:null,q:null,P:null};
Object.assign(POSE,{
  cLivre:{hx:26,hy:-74,cx:-10,cy:-112,kx:-36,ky:-126,ha:0,m1x:-54,m1y:-8,m2x:10,m2y:-6,p1x:16,p1y:-1,p2x:44,p2y:-1},
  cGarraA:{hx:22,hy:-76,cx:4,cy:-124,kx:-16,ky:-146,ha:-.2,m1x:22,m1y:-212,m2x:-22,m2y:-52,p1x:14,p1y:-1,p2x:46,p2y:-1},
  cGarraB:{hx:14,hy:-68,cx:-28,cy:-96,kx:-54,ky:-102,ha:.12,m1x:-118,m1y:-20,m2x:22,m2y:-34,p1x:-8,p1y:-1,p2x:48,p2y:-1},
  cVoltaA:{hx:18,hy:-72,cx:-16,cy:-114,kx:-40,ky:-130,ha:-.1,m1x:-26,m1y:-10,m2x:30,m2y:-202,p1x:2,p1y:-1,p2x:46,p2y:-1},
  cVoltaB:{hx:12,hy:-68,cx:-30,cy:-96,kx:-56,ky:-104,ha:.12,m1x:-8,m1y:-22,m2x:-116,m2y:-18,p1x:-8,p1y:-1,p2x:48,p2y:-1},
  cAgacha:{hx:30,hy:-44,cx:-8,cy:-62,kx:-35,ky:-68,ha:.06,m1x:-46,m1y:-7,m2x:-14,m2y:-5,p1x:10,p1y:-1,p2x:46,p2y:-1},
  cVoa:{hx:24,hy:-76,cx:-14,cy:-106,kx:-41,ky:-118,ha:-.1,m1x:-104,m1y:-128,m2x:-86,m2y:-62,p1x:62,p1y:-34,p2x:78,p2y:-48},
  cLingua:{hx:30,hy:-68,cx:-8,cy:-88,kx:-36,ky:-94,ha:-.08,m1x:-40,m1y:-7,m2x:0,m2y:-5,p1x:14,p1y:-1,p2x:46,p2y:-1},
  cErgue:{hx:20,hy:-78,cx:0,cy:-128,kx:-20,ky:-150,ha:-.55,m1x:-88,m1y:-128,m2x:-64,m2y:-58,p1x:8,p1y:-1,p2x:46,p2y:-1},
  cTonto:{hx:36,hy:-40,cx:-6,cy:-40,kx:-33,ky:-34,ha:.1,m1x:-84,m1y:-6,m2x:-46,m2y:-4,p1x:20,p1y:-1,p2x:64,p2y:-1},
  cPreso:{hx:14,hy:-66,cx:4,cy:-120,kx:-18,ky:-134,ha:.4,m1x:-66,m1y:-196,m2x:66,m2y:-190,p1x:-2,p1y:-4,p2x:36,p2y:-6}});
function fazCabriola(){[CB2.c,CB2.q]=novo(CB2.W,CB2.H);const m=(q,a,b,w0,w1,o)=>membro(q,a,b,w0,w1,COURO,o),P=CB2.P={};
  P.coxa2=peca([30,-72],[50,-44],12,q=>m(q,[30,-72],[50,-44],6,3.4,{b:2}));P.canela2=peca([50,-44],[38,-20],9,q=>m(q,[50,-44],[38,-20],3.2,2.4));
  P.pata2=peca([38,-20],[44,-1],14,q=>{m(q,[38,-20],[44,-1],2.4,1.8);m(q,[44,-1],[33,0],1.8,1);});
  P.braco2=peca([4,-110],[22,-66],9,q=>m(q,[4,-110],[22,-66],4,2.6));P.mao2=peca([22,-66],[10,-6],14,q=>{m(q,[22,-66],[10,-6],2.6,1.8);for(const d of[-9,-3,4])m(q,[10,-7],[10+d,0],1.4,.8);});
  P.tronco=peca([26,-74],[-10,-112],26,q=>{m(q,[26,-74],[-10,-112],9,15,{b:-3,r:2.4});for(let i=0;i<9;i++){const u=i/9,X=lerp(20,-22,u),Y=lerp(-78,-112,u);for(let k=0;k<15;k++){const a=k/14,x=Math.round(X-a*3-Math.sin(a*2.6)*3),y=Math.round(Y-7+a*(13+u*9));R(q,x,y,2,1,a<.45?COURO[4]:COURO[3]);R(q,x+2,y,2,1,COURO[0]);}}});
  P.coxa1=peca([20,-70],[8,-38],13,q=>m(q,[20,-70],[8,-38],8,4,{b:2}));P.canela1=peca([8,-38],[24,-18],9,q=>{m(q,[8,-38],[24,-18],3.6,2.6);bola(q,8,-38,4,COURO);});
  P.pata1=peca([24,-18],[16,-1],16,q=>{m(q,[24,-18],[16,-1],2.6,2);m(q,[16,-1],[3,0],2,1);});
  P.pescoco=peca([-10,-112],[-36,-126],18,q=>{m(q,[-10,-112],[-30,-124],11,7);m(q,[-30,-124],[-50,-120],6.5,6);});
  P.braco1=peca([-14,-114],[-36,-64],11,q=>m(q,[-14,-114],[-36,-64],5.4,3,{b:1.5}));
  P.mao1=peca([-36,-64],[-54,-8],22,q=>{bola(q,-36,-64,4,COURO);m(q,[-36,-64],[-54,-8],3,2);for(const[d,h]of[[-19,0],[-13,-1],[-6,0],[3,0]]){m(q,[-54,-9],[-54+d*.6,-5+h],1.6,1.2);m(q,[-54+d*.6,-5+h],[-54+d,0],1.2,.6);}});
  P.cranio=peca([-36,-126],[-60,-114],14,q=>{m(q,[-36,-126],[-60,-114],9.5,5.5,{r:1,b:1});for(let j=0;j<4;j++)for(let i=0;i<8-j;i++)R(q,-55+i,-121+j-(i>>1),1,1,j?'#08080b':'#34323d');R(q,-61,-116,2,2,'#08080b');});}
// pinta o corpo no canvas próprio, virado para a esquerda. Devolve olho e boca, em coordenadas locais
function pintaCabriola(e,{br=0,som1=0,arrepio=1,anda=0}={}){if(!CB2.c)fazCabriola();const q=CB2.q,P=CB2.P,p=e.p,t=amb.t,s=Math.sin(e.passo||0)*anda,c=Math.cos(e.passo||0)*anda,ar=Math.sin(t*2.1)*1.2;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,CB2.W,CB2.H);q.translate(CB2.x,CB2.y);
  const H=[p.hx,p.hy+Math.abs(s)*2],C=[p.cx,p.cy+ar+Math.abs(c)*2],K=[p.kx,p.ky+ar*1.3+Math.abs(c)*3],M1=[p.m1x+s*20,p.m1y-Math.max(0,-c)*13],M2=[p.m2x-s*18,p.m2y-Math.max(0,c)*11],F1=[p.p1x-s*18,p.p1y-Math.max(0,c)*10],F2=[p.p2x+s*18,p.p2y-Math.max(0,-c)*10];
  const perna=(A,F,n)=>{const T=[F[0]+(n===1?8:-6),F[1]-(n===1?17:19)],J=dobra(A,T,n===1?34.2:34.4,n===1?25.6:26.8,n===1?1:-1),T2=alcanca(A,T,60);poe(q,P['coxa'+n],A,J);poe(q,P['canela'+n],J,T2);poe(q,P['pata'+n],T2,[T2[0]+F[0]-T[0],T2[1]+F[1]-T[1]]);};
  const braco=(A,M,n)=>{const l=n===1?[54.6,58.8]:[47.5,61.2],M9=alcanca(A,M,l[0]+l[1]-.4),J=dobra(A,M9,l[0],l[1],M[1]<A[1]-20?-1:n===1?-1:1);poe(q,P['braco'+n],A,J);poe(q,P['mao'+n],J,M9);};
  perna([H[0]+4,H[1]+2],F2,2);braco([C[0]+14,C[1]+2],M2,2);poe(q,P.tronco,H,C);
  // espinhos das costas: arrepiam antes do golpe
  const dx=C[0]-H[0],dy=C[1]-H[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,sg=nx*.69+ny*-.72>0?1:-1;for(let i=0;i<13;i++){const u=i/12,B=u<.8?[lerp(H[0],C[0],u/.8),lerp(H[1],C[1],u/.8)]:[lerp(C[0],K[0],(u-.8)/.2*.8),lerp(C[1],K[1],(u-.8)/.2*.8)],o=u<.8?lerp(8,16,u/.8):lerp(15,9,(u-.8)/.2),h=(5+Math.sin(u*Math.PI)*9)*arrepio+Math.sin(t*3+i)*.6,X=B[0]+nx*sg*o,Y=B[1]+ny*sg*o;for(let j=0;j<h;j++)R(q,X+(nx*sg*.45+.45)*j,Y+(ny*sg*.45-.65)*j,j<h*.4?3:j<h*.8?2:1,1,j>h*.6?COURO[4]:COURO[1]);}
  perna([H[0]-6,H[1]+4],F1,1);poe(q,P.pescoco,C,K);braco([C[0]-4,C[1]-2],M1,1);
  const cs=Math.cos(-p.ha),sn=Math.sin(-p.ha),gira=(a,b)=>[K[0]+a*cs-b*sn,K[1]+a*sn+b*cs],bico=gira(-24,12);poe(q,P.cranio,K,bico);const olho=gira(-15.5,5);R(q,olho[0]-1,olho[1],2,1,'#f3efe0');
  // a boca: do focinho ao peito, com bocas menores dentro
  const S=gira(-25,17),G=[C[0]-9,C[1]+22],amp=8+e.boca*19;let meio=[0,0];for(let i=0;i<=44;i++){const u=i/44,X=lerp(S[0],G[0],u),Y=lerp(S[1],G[1],u)+Math.sin(u*Math.PI)*4,h=Math.sin(Math.min(1,u*1.12)*Math.PI)*amp+1;if(i===15)meio=[X,Y+h*.3];for(let j=-h*.35;j<h;j++)R(q,X+j*.25,Y+j,2,1,j>h*.55?'#5b1620':'#14060a');if(i%3===0){R(q,X,Y-h*.35,1,3,'#e9e2cf');R(q,X+h*.25,Y+h-3,1,3,'#cfc6b0');}
    if(i===10||i===19||i===28){const a=1+som1*(2.5+1.5*Math.sin(t*15+i)),Z=Y+h*.22;R(q,X-1,Z-a/2,6,2+a,'#b8707a');R(q,X,Z+1-a/2,4,a,'#050506');if(a>2)R(q,X,Z+1-a/2,4,1,'#e9e2cf');}}
  for(let i=0;i<5;i++){const u=.14+i*.17,X=lerp(S[0],G[0],u),Y=lerp(S[1],G[1],u)+amp*.95*Math.sin(Math.min(1,u*1.12)*Math.PI);for(let j=0;j<5+i*2+Math.sin(t*2+i*2)*3;j++)R(q,X+2,Y+j,1,1,j%3?'#c9c6cc':'#8d8a94');}
  if(br){q.globalCompositeOperation='source-atop';q.globalAlpha=br;R(q,-CB2.x,-CB2.y,CB2.W,CB2.H,'#ffffff');q.globalAlpha=1;q.globalCompositeOperation='source-over';}
  return{olho,boca:meio,K};}
const pregoCabra=(e,i)=>{const p=e.p,[a,b]=[[p.m1x,p.m1y+4],[p.m2x,p.m2y+4],[p.p1x,p.p1y-6],[p.p2x,p.p2y-6]][i],l=i%2?-1:1;return{x:e.x-a*e.f,y:chao(e.x)-e.z+b,ang:Math.PI/2+l*(i<2?.42:1.02)*-e.f};};
