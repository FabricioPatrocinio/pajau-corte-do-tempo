// O corpo do Fardo (esboço aprovado pelo usuário em 2026-12-19): ferragem, asfalto e cintos de segurança, curvado de tanto puxar os carros de quem fugiu.
// Um braço luta, o outro nunca larga as correntes. Local: x negativo é a frente, y negativo é para cima. Peças em ossada.js; a luta fica em fardo.js.
// Pose: h quadril · c ombros · k cabeça. A mão é fd.M[0], em coordenada do mundo.
'use strict';
const CB4={W:620,H:370,x:310,y:300,P:null,c:null,q:null},PF={
  livre:{hx:34,hy:-104,cx:-12,cy:-196,kx:-54,ky:-212},ergue:{hx:36,hy:-107,cx:4,cy:-203,kx:-34,ky:-226},crava:{hx:40,hy:-110,cx:-46,cy:-124,kx:-96,ky:-112},varre:{hx:44,hy:-84,cx:-32,cy:-134,kx:-78,ky:-146},
  puxa:{hx:30,hy:-100,cx:16,cy:-190,kx:-22,ky:-212},joga:{hx:30,hy:-100,cx:-34,cy:-184,kx:-76,ky:-196},cai:{hx:42,hy:-54,cx:-30,cy:-66,kx:-88,ky:-26},ruge:{hx:30,hy:-108,cx:0,cy:-206,kx:-24,ky:-240}};
function viga(q,a,c,w){membro(q,a,c,w,w*.8,FERRO,{r:.6});const L=Math.hypot(c[0]-a[0],c[1]-a[1]);for(let i=5;i<L;i+=9){const u=i/L;R(q,lerp(a[0],c[0],u)-1,lerp(a[1],c[1],u)-1,2,2,'#0d0e11');}}
function cinto(q,a,c,s,cor='#7a2a26'){const L=Math.hypot(c[0]-a[0],c[1]-a[1]);for(let i=0;i<L;i++){const u=i/L;R(q,lerp(a[0],c[0],u),lerp(a[1],c[1],u)+Math.sin(u*Math.PI)*s,2,3,i%5?cor:'#b5564a');}R(q,c[0]-1,c[1],4,5,'#c7b58a');}
function elosDoFardo(a,c,s){const L=Math.hypot(c[0]-a[0],c[1]-a[1]);for(let i=0;i<L;i+=4){const u=i/L,X=lerp(a[0],c[0],u),Y=lerp(a[1],c[1],u)+Math.sin(u*Math.PI)*s,o=(i/4|0)%2;R(g,X-1,Y-1,4,o?2:4,'#0d0e11');R(g,X,Y,2,o?1:3,'#a39a7a');}}
function fazFardo(){[CB4.c,CB4.q]=novo(CB4.W,CB4.H);const P=CB4.P={},C5=['#0f1013','#1d1f24','#33353b','#4b4d52','#7d7a70'];
  P.coxa2=peca([34,-104],[66,-60],14,q=>viga(q,[34,-104],[66,-60],6));P.canela2=peca([66,-60],[52,-4],26,q=>{membro(q,[66,-60],[52,-4],7,5,FERRUGEM);membro(q,[56,-5],[34,-1],5,3,FERRO);});
  P.coxa1=peca([28,-106],[-4,-62],14,q=>viga(q,[28,-106],[-4,-62],7));P.canela1=peca([-4,-62],[12,-5],28,q=>{bola(q,-4,-62,8,FERRUGEM);membro(q,[-4,-62],[12,-5],7,5,FERRUGEM);membro(q,[14,-5],[-12,-1],5,3,FERRO);});
  P.tronco=peca([34,-104],[-12,-196],44,q=>{membro(q,[36,-104],[24,-150],12,14,FERRO);membro(q,[24,-150],[-12,-196],16,19,FERRUGEM,{r:3});
    for(let i=0;i<7;i++){const u=i/6,X=lerp(28,-18,u),Y=lerp(-128,-190,u);for(let k=0;k<30;k++){const a=k/29,w=20+u*12,x=X-Math.sin(a*2.7)*w*.8+4,y=Math.round(Y+a*(16+u*5));R(q,x,y,3,2,a<.35?FERRO[4]:a<.7?FERRO[3]:FERRO[2]);R(q,x,y+2,3,2,FERRO[0]);}}
    for(let i=0;i<10;i++){const u=i/9,X=lerp(50,2,u),Y=lerp(-116,-214,u)+Math.sin(u*Math.PI)*4;bola(q,Math.round(X),Math.round(Y),8+(i%3),C5);if(i%3===1)R(q,X-5,Y-3,9,2,'#d9b152');}
    bola(q,-2,-160,5,['#ffcf7a','#ffcf7a','#ffe9a0','#fffbe0','#ffffff']);cinto(q,[-22,-180],[26,-128],8);cinto(q,[6,-188],[-30,-136],10);cinto(q,[30,-110],[40,-70],0,'#4a4c50');});
  P.puxa=peca([-8,-196],[34,-168],16,q=>{viga(q,[-8,-196],[34,-168],5);membro(q,[34,-168],[-2,-196],4,3.6,FERRUGEM);});
  P.braco=peca([-16,-192],[-64,-128],14,q=>viga(q,[-16,-192],[-64,-128],6));
  P.mao=peca([-64,-128],[-78,-34],38,q=>{bola(q,-64,-128,7,FERRUGEM);membro(q,[-64,-128],[-78,-34],6,4.6,FERRO);viga(q,[-60,-122],[-73,-44],2);for(const d of[-16,-6,5,15]){membro(q,[-78,-34],[-78+d,-15],3.4,2.6,FERRUGEM);membro(q,[-78+d,-15],[-78+d*1.25,0],2.6,1.2,FERRO);}cinto(q,[-66,-126],[-58,-92],0);});
  P.pescoco=peca([-18,-204],[-40,-212],14,q=>membro(q,[-18,-204],[-40,-212],9,10,FERRO));
  // cabeça: um para-brisa rachado num capô dobrado. Os faróis acendem por cima
  const[c,q]=novo(40,48),cx=19,cy=22;for(let j=-19;j<=20;j++){const w=15-Math.abs(j)*.22-(j>8?(j-8)*.5:0);for(let i=-w;i<=w;i++){const v=grao((cx+i+400)/5,(cy+j)/4)-i/w*.3;R(q,cx+i,cy+j,1,1,Math.abs(i)>w-1.3?FERRUGEM[4]:v>.7?FERRUGEM[3]:v>.42?FERRUGEM[2]:FERRUGEM[1]);}}
  for(let j=-13;j<-2;j++)for(let i=-10;i<=10;i++)R(q,cx+i,cy+j,1,1,(i*2+j)%13===0||(i-j)%11===0?'#b9cdd0':'#141b20');for(let j=0;j<4;j++)R(q,cx-9,cy+8+j*3,18,1,j%2?'#0d0e11':'#777468');for(const s of[-8,8])bola(q,cx+s,cy+3,4,['#0b0b0e','#0b0b0e','#24262b','#24262b','#474a50']);P.cabeca=c;}
// do mundo para o local e de volta. fd.v vai de -1 a 1 quando ele se vira
const ladoF=()=>-fd.v,noFardo=(x,z)=>[(x-fd.gx)*-fd.f,-z],doFardo=(a,b)=>[fd.gx-a*fd.f,PISTA+1+b+fd.gy];
const bolaDeLuz=(x,y,r,al)=>{if(al<.05)return;g.globalAlpha=Math.min(1,al);for(let j=-r;j<=r;j++){const l=Math.sqrt(r*r-j*j);R(g,x-l,y+j,l*2,1,Math.abs(j)<r*.6?'#fffbe0':'#ffe08a');}g.globalAlpha=1;};
function comLado(cx,f){g.save();g.translate(Math.round(fd.gx-cx),PISTA+1+Math.round(fd.gy));const v=ladoF();g.scale(Math.abs(v)<.12?.12*Math.sign(v||1):v,1);f();g.restore();}
// corpo inteiro, menos o braço que luta e a cabeça caída, que passam na frente
function pintaFardo(cx,br,semCabeca){if(!CB4.c)fazFardo();const q=CB4.q,P=CB4.P,p=fd.p,t=amb.t,ar=Math.sin(t*1.3)*1.6,s=Math.sin(fd.passo)*fd.anda,c=Math.cos(fd.passo)*fd.anda;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,CB4.W,CB4.H);q.translate(CB4.x,CB4.y);
  const H=[p.hx,p.hy+Math.abs(c)*3],C=[p.cx,p.cy+ar+Math.abs(c)*4],K=[p.kx,p.ky+ar*1.5+Math.abs(c)*5],perna=(A,F,n)=>{const J=dobra(A,F,54.4,58,n===1?1:-1);poe(q,P['coxa'+n],A,J);poe(q,P['canela'+n],J,F);};
  perna([H[0],H[1]],[52+s*26,-4-Math.max(0,c)*16],2);poe(q,P.tronco,H,C);const A2=[C[0]+4,C[1]];poe(q,P.puxa,A2,[A2[0]+42+Math.sin(t*1.1)*2,A2[1]+28]);perna([H[0]-6,H[1]-2],[12-s*26,-5-Math.max(0,-c)*16],1);
  if(!semCabeca){poe(q,P.pescoco,[C[0]-6,C[1]-8],[K[0]+14,K[1]]);q.drawImage(P.cabeca,Math.round(K[0]-19),Math.round(K[1]-22));}
  if(br){q.globalCompositeOperation='source-atop';q.globalAlpha=br;R(q,-CB4.x,-CB4.y,CB4.W,CB4.H,'#ffffff');q.globalAlpha=1;q.globalCompositeOperation='source-over';}
  comLado(cx,()=>g.drawImage(CB4.c,-CB4.x,-CB4.y));return{H,C,K};}
function luzesDoFardo(cx,K){const e=chefe.e,v=ladoF(),X=fd.gx-cx+K[0]*v,Y=PISTA+1+K[1]+fd.gy,L=fd.luz*(e?.est==='tonto'?((amb.t*9|0)%3?.35:.8):1),F2=chefe.fase===2;bolaDeLuz(X-8*v,Y+3,4,L);luz(X-8*v,Y+3,44,F2?'#ff9a45':'#ffe9a0',.8*L);if(F2&&acaso(amb.t*9|0)>.3){bolaDeLuz(X+8*v,Y+3,3,L*.8);luz(X+8*v,Y+3,26,'#ff9a45',.6*L);}}
// o braço: de pé, dobra no cotovelo; preso na ponte, estica e vira escada
function bracoDoFardo(cx,preso){const P=CB4.P,m=fd.M[0];if(!P)return;comLado(cx,()=>{g.translate(0,-Math.round(fd.gy));const O=[fd.p.cx-4,fd.p.cy+4+fd.gy],M=noFardo(m.x,m.z+34),J=preso?[(O[0]+M[0])/2,(O[1]+M[1])/2]:(([a,b])=>fd.p.cy>-100&&b[1]<a[1]?b:a)([dobra(O,M,80,95,-1),dobra(O,M,80,95,1)]),D=Math.hypot(M[0]-O[0],M[1]-O[1]);let J2=J;if(!preso&&D>174){const u=80/175;J2=[lerp(O[0],M[0],u),lerp(O[1],M[1],u)];}poe(g,P.braco,O,J2);poe(g,P.mao,J2,M);});}
function cabecaNaFrente(cx){const p=fd.p,P=CB4.P;comLado(cx,()=>{const a=[p.cx-6,p.cy-8],b=[p.kx+8,p.ky-12],m=[(a[0]+b[0])/2-6,(a[1]+b[1])/2-5];poe(g,P.pescoco,a,m);poe(g,P.pescoco,m,b);g.drawImage(P.cabeca,Math.round(p.kx-19),Math.round(p.ky-22));});}
