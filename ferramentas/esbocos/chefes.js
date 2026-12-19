// Esboços parados dos chefes, dentro da cena real, para o usuário aprovar antes de animar. Não faz parte do jogo.
// node ferramentas/foto.mjs jogo/index.html <pasta> "w900;j:ferramentas/esbocos/chefes.js;e:ESBOCO('cabriola');w200;e:ESBOCO('cabriola');s:cabriola;e:ESBOCO('fardo');s:fardo"
'use strict';
{const n=ruido(4411),PELE=['#17161d','#34323d','#5d5a66','#8d8a94','#c9c6cc'],FERRO=['#0d0e11','#24262b','#474a50','#777468','#c7b58a'],FERRUGEM=['#1a0f0d','#3d2018','#6b3826','#9a5a36','#d19a5c'];
// membro afinado, com volume: luz de um lado, sombra do outro. b = barriga do músculo ou da junta
function membro(q,a,b,w0,w1,C,o={}){const[x0,y0]=a,[x1,y1]=b,L=Math.hypot(x1-x0,y1-y0),dx=(x1-x0)/L,dy=(y1-y0)/L,lz=o.luz??-1;for(let i=0;i<=L;i+=.5){const u=i/L,w=lerp(w0,w1,u)+(o.b||0)*Math.sin(u*Math.PI)+(n((x0+i)/5,y0/7)-.5)*(o.r??1.6),X=x0+dx*i,Y=y0+dy*i;for(let j=-w;j<=w;j+=.5){const k=j/w*(dx*0+(-dy))*lz*-1+(j/w)*dx*-.5,v=k*.8+(n((X-dy*j)/3.4,(Y+dx*j)/3.4)-.5)*.9,c=v>.62?4:v>.28?3:v>-.15?2:v>-.6?1:0;R(q,Math.round(X-dy*j),Math.round(Y+dx*j),1,1,C[Math.abs(j)>w-.6&&v<.5?0:c]);}}}
const junta2=(q,x,y,r,C)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r){const v=(-i-j)/r*.5+(n((x+i)/3,(y+j)/3)-.5)*.8;R(q,x+i,y+j,1,1,C[v>.5?4:v>.15?3:v>-.25?2:1]);}};
// ---- Cabriola: cerca de 5 m, pele esticada no osso, braços que chegam ao chão, boca que abre do queixo ao peito
function cabriolaNova(q,x,b){const p=(a,o)=>[x+a,b+o],H1=p(26,-74),peito=p(-10,-112),pesc=p(-30,-124),cab=p(-50,-120);
  membro(q,p(30,-72),p(50,-44),6,3.4,PELE,{b:2});membro(q,p(50,-44),p(38,-20),3.2,2.4,PELE);membro(q,p(38,-20),p(44,-1),2.4,1.8,PELE);membro(q,p(44,-1),p(33,0),1.8,1,PELE);
  membro(q,p(4,-110),p(22,-66),4,2.6,PELE);membro(q,p(22,-66),p(10,-6),2.6,1.8,PELE);for(const d of[-9,-3,4])membro(q,p(10,-7),p(10+d,0),1.4,.8,PELE);
  membro(q,H1,peito,9,15,PELE,{b:-3,r:2.4});
  for(let i=0;i<9;i++){const u=i/9,X=lerp(x+20,x-22,u),Y=lerp(b-78,b-112,u);for(let k=0;k<15;k++){const a=k/14;R(q,Math.round(X-a*3-Math.sin(a*2.6)*3),Math.round(Y-7+a*(13+u*9)),2,1,a<.45?PELE[4]:PELE[3]);R(q,Math.round(X-a*3-Math.sin(a*2.6)*3)+2,Math.round(Y-7+a*(13+u*9)),2,1,PELE[0]);}}
  for(let i=0;i<13;i++){const u=i/12,X=lerp(x+34,x-32,u),Y=lerp(b-82,b-134,u)-Math.sin(u*Math.PI)*9,h=5+Math.sin(u*Math.PI)*9;for(let j=0;j<h;j++)R(q,Math.round(X+j*.7),Math.round(Y-j),j<h*.4?3:j<h*.8?2:1,1,j>h*.6?PELE[4]:PELE[1]);}
  membro(q,p(20,-70),p(8,-38),8,4,PELE,{b:2});membro(q,p(8,-38),p(24,-18),3.6,2.6,PELE);junta2(q,x+8,b-38,4,PELE);membro(q,p(24,-18),p(16,-1),2.6,2,PELE);membro(q,p(16,-1),p(3,0),2,1,PELE);
  membro(q,peito,pesc,11,7,PELE);membro(q,pesc,cab,6.5,6,PELE);
  // braço da frente, comprido demais, com a mão aberta no chão
  membro(q,p(-14,-114),p(-36,-64),5.4,3,PELE,{b:1.5});junta2(q,x-36,b-64,4,PELE);membro(q,p(-36,-64),p(-54,-8),3,2,PELE);for(const[d,h]of[[-19,0],[-13,-1],[-6,0],[3,0]]){membro(q,p(-54,-9),p(-54+d*.6,-5+h),1.6,1.2,PELE);membro(q,p(-54+d*.6,-5+h),p(-54+d,0),1.2,.6,PELE);}
  // cabeça comprida, sem pelo e sem chifre; olhos pequenos e fundos
  membro(q,p(-36,-126),p(-60,-114),9.5,5.5,PELE,{r:1,b:1});for(let j=0;j<4;j++)for(let i=0;i<8-j;i++)R(q,x-55+i,b-121+j-(i>>1),1,1,j?'#08080b':'#34323d');R(q,x-52,b-121,2,1,'#f3efe0');R(q,x-61,b-116,2,2,'#08080b');
  // a boca: rasga do focinho ao peito. Dentro, as vozes: bocas menores
  for(let i=0;i<=44;i++){const u=i/44,X=lerp(x-61,x-19,u),Y=lerp(b-109,b-90,u)+Math.sin(u*Math.PI)*4,h=Math.sin(Math.min(1,u*1.12)*Math.PI)*11+1;for(let j=-h*.35;j<h;j++)R(q,Math.round(X+j*.25),Math.round(Y+j),2,1,j>h*.55?'#5b1620':'#14060a');if(i%3===0){R(q,Math.round(X),Math.round(Y-h*.35),1,3,'#e9e2cf');R(q,Math.round(X+h*.25),Math.round(Y+h-3),1,3,'#cfc6b0');}}
  for(const[a,o]of[[-50,-99],[-42,-95],[-35,-91]]){R(q,x+a,b+o,5,2,'#b8707a');R(q,x+a+1,b+o,3,1,'#050506');}
  for(let i=0;i<5;i++)for(let j=0;j<6+i*3;j++)R(q,x-55+i*7,b-96+i+j,1,1,j%3?'#c9c6cc':'#8d8a94');}
// ---- Fardo: ferragem, asfalto e cintos de segurança em forma de gente, curvado de tanto puxar
function fardoNovo(q,x,b){const p=(a,o)=>[x+a,b+o];
  const cinto=(a,c,s,cor='#7a2a26')=>{const L=Math.hypot(c[0]-a[0],c[1]-a[1]);for(let i=0;i<L;i++){const u=i/L,X=lerp(a[0],c[0],u),Y=lerp(a[1],c[1],u)+Math.sin(u*Math.PI)*s;R(q,Math.round(X),Math.round(Y),2,3,i%5?cor:'#b5564a');}R(q,c[0]-1,c[1],4,5,'#c7b58a');};
  const viga=(a,c,w)=>{membro(q,a,c,w,w*.8,FERRO,{r:.6});const L=Math.hypot(c[0]-a[0],c[1]-a[1]);for(let i=5;i<L;i+=9){const u=i/L;R(q,lerp(a[0],c[0],u)-1,lerp(a[1],c[1],u)-1,2,2,'#0d0e11');}};
  const corrente=(a,c,s)=>{const L=Math.hypot(c[0]-a[0],c[1]-a[1]);for(let i=0;i<L;i+=4){const u=i/L,X=lerp(a[0],c[0],u),Y=lerp(a[1],c[1],u)+Math.sin(u*Math.PI)*s;R(q,X-1,Y-1,4,(i/4|0)%2?2:4,'#0d0e11');R(q,X,Y,2,(i/4|0)%2?1:3,'#a39a7a');}};
  // carros arrastados atrás dele, presos por correntes nos ombros
  for(const[a,o,r,k]of[[124,-14,.06,1],[196,-16,-.12,0],[168,-42,.3,2]]){q.save();q.translate(x+a,b+o);q.rotate(r);q.drawImage(estrada.carros[k],-LC/2,-AC/2);q.restore();}corrente(p(-6,-196),p(84,-24),30);corrente(p(10,-186),p(150,-40),26);corrente(p(-2,-190),p(140,-22),44);
  // perna de trás
  viga(p(34,-104),p(66,-60),6);membro(q,p(66,-60),p(52,-4),7,5,FERRUGEM);membro(q,p(56,-5),p(34,-1),5,3,FERRO);
  // tronco: chassi curvado, costelas de para-lama, pedaços de asfalto na coluna
  membro(q,p(36,-104),p(24,-150),12,14,FERRO);membro(q,p(24,-150),p(-12,-196),16,19,FERRUGEM,{r:3});
  for(let i=0;i<7;i++){const u=i/6,X=lerp(x+28,x-18,u),Y=lerp(b-128,b-190,u);for(let k=0;k<30;k++){const a=k/29,w=20+u*12;R(q,Math.round(X-Math.sin(a*2.7)*w*.8+4),Math.round(Y+a*(16+u*5)),3,2,a<.35?FERRO[4]:a<.7?FERRO[3]:FERRO[2]);R(q,Math.round(X-Math.sin(a*2.7)*w*.8+4),Math.round(Y+a*(16+u*5))+2,3,2,FERRO[0]);}}
  for(let i=0;i<10;i++){const u=i/9,X=lerp(x+50,x+2,u),Y=lerp(b-116,b-214,u)-Math.sin(u*Math.PI)*-4;junta2(q,Math.round(X),Math.round(Y),8+(i%3),['#0f1013','#1d1f24','#33353b','#4b4d52','#7d7a70']);if(i%3===1)R(q,X-5,Y-3,9,2,'#d9b152');}
  // coração: um farol aceso dentro das costelas
  luz(x-2,b-160,34,'#ffb45e',.55);junta2(q,x-2,b-160,5,['#ffcf7a','#ffcf7a','#ffe9a0','#fffbe0','#ffffff']);
  // perna da frente e braços compridos: um puxa a corrente, o outro apoia na ponte
  viga(p(28,-106),p(-4,-62),7);junta2(q,x-4,b-62,8,FERRUGEM);membro(q,p(-4,-62),p(12,-5),7,5,FERRUGEM);membro(q,p(14,-5),p(-12,-1),5,3,FERRO);
  viga(p(-16,-192),p(-64,-128),6);junta2(q,x-64,b-128,7,FERRUGEM);membro(q,p(-64,-128),p(-78,-34),6,4.6,FERRO);viga(p(-60,-122),p(-73,-44),2);for(const d of[-16,-6,5,15]){membro(q,p(-78,-34),p(-78+d,-15),3.4,2.6,FERRUGEM);membro(q,p(-78+d,-15),p(-78+d*1.25,0),2.6,1.2,FERRO);}
  viga(p(-8,-196),p(34,-168),5);membro(q,p(34,-168),p(-2,-196),4,3.6,FERRUGEM);
  // cabeça: um para-brisa rachado num capô dobrado. Um farol aceso, o outro quebrado
  membro(q,p(-18,-204),p(-40,-212),9,10,FERRO);const cx=x-54,cy=b-212;for(let j=-19;j<=20;j++){const w=15-Math.abs(j)*.22-(j>8?(j-8)*.5:0);for(let i=-w;i<=w;i++){const v=n((cx+i)/5,(cy+j)/4)-i/w*.3;R(q,cx+i,cy+j,1,1,Math.abs(i)>w-1.3?FERRUGEM[4]:v>.7?FERRUGEM[3]:v>.42?FERRUGEM[2]:FERRUGEM[1]);}}
  for(let j=-13;j<-2;j++)for(let i=-10;i<=10;i++)R(q,cx+i,cy+j,1,1,(i*2+j)%13===0||(i-j)%11===0?'#b9cdd0':'#141b20');for(let j=0;j<4;j++)R(q,cx-9,cy+8+j*3,18,1,j%2?'#0d0e11':'#777468');
  junta2(q,cx-8,cy+3,4,['#ffe9a0','#ffe9a0','#fffbe0','#ffffff','#ffffff']);luz(cx-8,cy+3,44,'#ffe9a0',.8);junta2(q,cx+8,cy+3,4,['#0b0b0e','#0b0b0e','#24262b','#24262b','#474a50']);
  cinto(p(-22,-180),p(26,-128),8);cinto(p(6,-188),p(-30,-136),10);cinto(p(-66,-126),p(-58,-92),0);cinto(p(30,-110),p(40,-70),0,'#4a4c50');cinto(p(-40,-200),p(-34,-166),0,'#4a4c50');}
window.ESBOCO=q=>{window.requestAnimationFrame=()=>0;jogo.comecou=true;q==='fardo'?continuaCap4():continuaCap2();Object.assign(hist,{entra:0,preto:0,trava:false,cena:'livre',chefe:'vencido'});limpa();legendas.length=0;hud.t=9;inimigos.length=0;for(const g of GATILHOS)hist.visto.add(g[0]);const f=q==='fardo';if(f)hist.visto.add('c4fim').add('c4luz').add('b4');pj.x=f?C4.pa+250:8030;cam.x=pj.x-(f?150:170);for(let i=0;i<50;i++){atualiza(1/60);hist.t=0;legendas.length=0;hud.t=9;}
  medeVista(f?640:LB);const c=cam.x=Math.round(pj.x-(f?190:150));cam.y=AB-H;desenha();g.save();g.translate(0,-Math.round(cam.y));f?fardoNovo(g,400,PISTA+1):cabriolaNova(g,290,Math.round(chao(c+290))+1);g.restore();saida.drawImage(buf,0,0,tela.width,tela.height);return[W,H,buf.width];};}'ok'
