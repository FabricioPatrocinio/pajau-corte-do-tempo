// Corpo de chefe em peças pintadas: cada osso é pintado uma vez na pose do esboço e depois só gira em volta da junta.
// Assim o desenho aprovado pelo usuário (ferramentas/esbocos/chefes.js) aparece igual no jogo, e o quadro fica barato.
// peca(a,b,folga,pinta): a e b são as juntas na pose do esboço. poe(q,P,A,B): põe a peça com as juntas em A e B.
'use strict';
const COURO=['#17161d','#34323d','#5d5a66','#8d8a94','#c9c6cc'],FERRO=['#0d0e11','#24262b','#474a50','#777468','#c7b58a'],FERRUGEM=['#1a0f0d','#3d2018','#6b3826','#9a5a36','#d19a5c'],grao=ruido(4411);
function membro(q,a,b,w0,w1,C,o={}){const[x0,y0]=a,[x1,y1]=b,L=Math.hypot(x1-x0,y1-y0),dx=(x1-x0)/L,dy=(y1-y0)/L;for(let i=0;i<=L;i+=.5){const u=i/L,w=lerp(w0,w1,u)+(o.b||0)*Math.sin(u*Math.PI)+(grao((x0+i)/5,y0/7)-.5)*(o.r??1.6),X=x0+dx*i,Y=y0+dy*i;
  for(let j=-w;j<=w;j+=.5){const v=(j/w)*(-dy-dx*.5)*.8+(grao((X-dy*j)/3.4,(Y+dx*j)/3.4)-.5)*.9,c=v>.62?4:v>.28?3:v>-.15?2:v>-.6?1:0;R(q,Math.round(X-dy*j),Math.round(Y+dx*j),1,1,C[Math.abs(j)>w-.6&&v<.5?0:c]);}}}
function bola(q,x,y,r,C){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r){const v=(-i-j)/r*.5+(grao((x+i)/3,(y+j)/3)-.5)*.8;R(q,x+i,y+j,1,1,C[v>.5?4:v>.15?3:v>-.25?2:1]);}}
function peca(a,b,folga,pinta){const x=Math.floor(Math.min(a[0],b[0])-folga),y=Math.floor(Math.min(a[1],b[1])-folga),[c,q]=novo(Math.abs(a[0]-b[0])+folga*2+2,Math.abs(a[1]-b[1])+folga*2+2);q.translate(-x,-y);pinta(q);return{c,x,y,a,ang:Math.atan2(b[1]-a[1],b[0]-a[0]),L:Math.hypot(b[0]-a[0],b[1]-a[1])};}
function poe(q,P,A,B){const an=Math.atan2(B[1]-A[1],B[0]-A[0]),d=an-P.ang,s=clamp(Math.hypot(B[0]-A[0],B[1]-A[1])/P.L,.6,1.5);if(Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))<.012&&Math.abs(s-1)<.015){q.drawImage(P.c,Math.round(A[0]-P.a[0]+P.x),Math.round(A[1]-P.a[1]+P.y));return;}
  q.save();q.translate(Math.round(A[0]),Math.round(A[1]));q.rotate(an);q.scale(s,1);q.rotate(-P.ang);q.drawImage(P.c,P.x-P.a[0],P.y-P.a[1]);q.restore();}
// junta do meio de um membro com dois ossos de tamanhos l1 e l2. s escolhe para que lado dobra
function dobra(a,b,l1,l2,s){const D=Math.hypot(b[0]-a[0],b[1]-a[1]),d=clamp(D,Math.abs(l1-l2)+.5,l1+l2-.2),t=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*s;return[a[0]+Math.cos(t)*l1,a[1]+Math.sin(t)*l1];}
// ponta que o membro alcança de verdade (o alvo pode estar longe demais)
function alcanca(a,b,L){const D=Math.hypot(b[0]-a[0],b[1]-a[1]);return D<=L?b:[a[0]+(b[0]-a[0])*L/D,a[1]+(b[1]-a[1])*L/D];}
