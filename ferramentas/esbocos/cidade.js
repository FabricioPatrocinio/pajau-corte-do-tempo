// Esboço parado do capítulo 5: a entrada da cidade grande e a primeira máquina. Só para o usuário aprovar; não faz parte do jogo.
// node ferramentas/foto.mjs jogo/index.html <pasta> "w900;j:ferramentas/esbocos/cidade.js;e:CIDADE();w300;e:CIDADE();s:cidade"
'use strict';
{const LX=640,LY=270,CH=228,n=ruido(5151),n2=ruido(5252);
const PLACA=['#1b2226','#56636a','#93a1a4','#cbd5d2','#f4faf5'],ACO=['#090b0e','#1a1f25','#363f47','#66717a','#a5b2b8'],FRIA=['#eaffff','#9fe3ee','#4ba3b8'];
const reta=(q,x0,y0,x1,y1,c,w=1)=>{const L=Math.ceil(Math.hypot(x1-x0,y1-y0));for(let i=0;i<=L;i++)R(q,Math.round(lerp(x0,x1,i/L)),Math.round(lerp(y0,y1,i/L)),w,w,c);};
const brilho=(q,x,y,r,c,a)=>{q.save();q.globalCompositeOperation='lighter';const G1=q.createRadialGradient(x,y,0,x,y,r);G1.addColorStop(0,c);G1.addColorStop(1,'#000000');q.globalAlpha=a;q.fillStyle=G1;q.fillRect(x-r,y-r,r*2,r*2);q.restore();};
// céu: chumbo frio, com uma claridade doente rente aos prédios
function ceu5(q){const T=['#0c1014','#12181d','#1a2329','#263238','#36454a','#4d5f61','#6d7f7c','#95a39a'];for(let y=-90;y<LY;y++)for(let x=0;x<LX;x++){const k=1.1+Math.pow((y+90)/304,1.7)*4.6+(n(x/95,y/13)-.5)*2.1+(n2(x/27,y/7)-.5)*.8+Math.max(0,1-Math.hypot((x-352)*.8,(y-206)*1.5)/170)*1.7+Math.max(0,1-Math.hypot((x-470)*.5,y-20)/110)*1.5;R(q,x,y,1,1,T[clamp(Math.floor(k+dither(x,y)),0,7)]);}}
// prédio com andares; o corte reto separa o topo, que escorregou alguns pixels
function predio(q,x,b,w,h,o){const[c,p]=novo(w+26,h+40),r=semente(o.s),A=o.andar,V=o.vao,C=o.c,by=h+30;
  for(let i=0;i<w;i++)for(let j=0;j<h;j++){const v=n((i+o.s*7)/9,j/13)*.65+n2(i/3,j/4)*.35,quina=i>w-Math.max(3,w*.16);R(p,i,by-j,1,1,quina?C[0]:j%A<(A>20?3:1)?C[3]:v>.66?C[3]:v<.33?C[1]:C[2]);}
  for(let a=0;a*A<h-A*.7;a++)for(let i=V*.35;i<w*.82-V*.4;i+=V){const jw=V*.56|0,jh=A*.5|0,y=by-a*A-A*.82|0,t=r(),X=i|0;R(p,X,y,jw,jh,t<.1?'#050708':C[0]);if(A>20){R(p,X,y,jw,1,'#050708');R(p,X,y+jh,jw+1,2,C[4]);if(t>.3)for(let k=0;k<jh-2;k++)R(p,X+1+(k*.5|0)%jw,y+1+k,2,1,k%4?C[1]:C[3]);R(p,X+(jw>>1),y,1,jh,C[1]);
      if(t<.22){for(let k=0;k<jh*1.1;k++)R(p,X-1+(r()*jw|0),y-k*.8,2+r()*3,1,'#0b0c0d');}if(t>.8){R(p,X+jw-8,y+jh+3,9,6,C[4]);R(p,X+jw-8,y+jh+5,9,1,C[1]);}}
    if(o.acesa&&a===o.acesa[0]&&Math.round((i-V*.35)/V)===o.acesa[1]){R(p,X,y,jw,jh,'#c98f4a');R(p,X,y,jw,1,'#5c3b20');if(A>20){R(p,X+2,y+2,jw-4,jh-3,'#f0c478');R(p,X+(jw>>1),y,1,jh,'#5c3b20');}}}
  if(o.topo){R(p,w*.2,by-h-9,w*.28,9,C[1]);R(p,w*.2,by-h-9,w*.28,1,C[4]);reta(p,w*.6,by-h,w*.6,by-h-22,C[1]);}
  if(!o.corte){q.drawImage(c,x,b-by);return;}
  const[hc,sl,dx]=o.corte,yc=i=>by-hc+i*sl;for(let i=0;i<w+26;i++){const y=Math.round(yc(i));q.drawImage(c,i,y,1,h+40-y,x+i,b-by+y,1,h+40-y);if(y>0)q.drawImage(c,i,0,1,y-2,x+i+dx,b-by+Math.round(dx*sl)+(o.cai||0),1,y-2);if(i<w){R(q,x+i,b-by+y,1,1,'#d9e6df');R(q,x+i,b-by+y+1,1,1,'#7a4a30');}}}
// a torre que parece guindaste de obra, até se ver que ela tem pernas
function guindaste(q,x,b){const C='#0a0e11',L='#5b6d70',tr=(x0,y0,x1,y1,w0,w1,p)=>{const D=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/D,uy=(y1-y0)/D,w=u=>lerp(w0,w1,u);reta(q,x0-uy*w0,y0+ux*w0,x1-uy*w1,y1+ux*w1,C,2);reta(q,x0+uy*w0,y0-ux*w0,x1+uy*w1,y1-ux*w1,L,1);reta(q,x0+uy*w0+1,y0-ux*w0,x1+uy*w1+1,y1-ux*w1,C,1);
    for(let d=0,s=1;d<D-p;d+=p,s=-s){const a=w(d/D),e=w((d+p)/D);reta(q,x0+ux*d-uy*a*s,y0+uy*d+ux*a*s,x0+ux*(d+p)+uy*e*s,y0+uy*(d+p)-ux*e*s,C,1);}};
  const Q=[x,b-104];for(const[jx,jy,px,w]of[[-34,-74,-46,3.4],[-15,-66,-20,3],[19,-68,27,3],[37,-76,54,3.4]]){tr(Q[0],Q[1],x+jx,b+jy,5,w,9);tr(x+jx,b+jy,x+px,b,w,1.6,8);R(q,x+jx-4,b+jy-4,8,8,C);R(q,x+jx-3,b+jy-4,5,1,L);R(q,x+px-5,b-3,11,4,C);}
  R(q,x-13,b-116,27,16,C);R(q,x-13,b-116,27,1,L);tr(x,b-114,x+2,b-250,7,6,12);R(q,x-11,b-262,26,15,C);R(q,x-11,b-262,26,1,L);
  tr(x+4,b-254,x-212,b-262,6,4,13);tr(x+4,b-254,x+84,b-251,6,5,13);R(q,x+66,b-252,24,20,C);R(q,x+66,b-252,24,1,L);reta(q,x+2,b-262,x+2,b-292,C,4);reta(q,x+2,b-292,x-150,b-265,C,2);reta(q,x+2,b-292,x+74,b-255,C,2);
  // a lente anda pela lança, onde ficaria o gancho
  const lx=x-176;R(q,lx-9,b-259,19,9,C);R(q,lx-9,b-259,19,1,L);R(q,lx-4,b-250,9,5,C);R(q,lx-3,b-246,7,2,FRIA[0]);return[lx,b-244];}
// primeira máquina: 2,3 m, quatro pernas, placas claras e limpas no meio de tudo sujo. Sem rosto: só uma fenda
function maquina(q,x,b){const p=(a,o)=>[x+a,b+o],m=(a,c,w0,w1,C,bb=0)=>membro(q,p(...a),p(...c),w0,w1,C,{r:.25,b:bb});
  for(let i=-48;i<52;i++)R(q,x+i,b+1,1,2,n(i/4,1)>.35?'#07090b':'#11161a');
  // pernas de trás do par, no escuro
  for(const[a,j,k,f]of[[[-12,-46],[-27,-38],[-17,-17],[-22,-1]],[[22,-47],[36,-40],[25,-18],[31,-1]]]){m(a,j,3.4,2.6,ACO);m(j,k,2.6,1.7,ACO);m(k,f,1.7,1.2,ACO);R(q,x+f[0]-4,b-2,8,2,ACO[0]);}
  // corpo: cápsula baixa, com a régua do corte em cima
  m([-24,-51],[30,-53],9,7.5,PLACA,1.4);for(let i=-22;i<30;i++){R(q,x+i,b-44,1,2,ACO[1]);if(i%13===0)R(q,x+i,b-60,1,17,ACO[2]);}R(q,x+4,b-55,9,7,ACO[1]);for(let i=0;i<3;i++)R(q,x+5,b-54+i*2,7,1,ACO[3]);
  m([31,-53],[40,-57],4,2.4,ACO);m([-8,-61],[2,-70],3,2.4,ACO);m([-40,-73],[26,-69],2.6,2.2,PLACA);R(q,x-40,b-70,66,1,ACO[1]);for(let i=-34;i<24;i+=8)R(q,x+i,b-74,1,4,ACO[2]);R(q,x-46,b-76,7,7,ACO[1]);R(q,x-47,b-74,2,3,FRIA[0]);
  // frente: placa lisa com a fenda
  m([-25,-52],[-37,-49],8.2,5.6,PLACA,.6);for(let i=0;i<13;i++){R(q,x-43+i,b-51+(i*.12|0),1,4,ACO[0]);}R(q,x-42,b-50,8,1,FRIA[0]);R(q,x-42,b-49,5,1,FRIA[1]);
  // pernas da frente, com pistão
  for(const[a,j,k,f]of[[[-19,-47],[-35,-42],[-26,-18],[-34,-1]],[[26,-48],[44,-43],[33,-19],[42,-1]]]){m(a,j,4.6,3.6,PLACA,.8);bola(q,x+j[0],b+j[1],4,ACO);m(j,k,4,2.5,PLACA,1);reta(q,x+j[0]+4,b+j[1]+6,x+k[0]+4,b+k[1]-3,ACO[4]);bola(q,x+k[0],b+k[1],3,ACO);m(k,f,2.3,1.5,ACO);R(q,x+f[0]-6,b-3,11,3,ACO[2]);R(q,x+f[0]-6,b-3,11,1,ACO[4]);}
  // o que já cortou: respingo seco nas pernas e na frente
  for(let i=0;i<80;i++){const a=-46+n2(i,3)*34,o=-2-Math.pow(n(i*3.1,9),1.6)*52;if(q.getImageData(0,0,1,1)&&n2(i*2.3,5)>.42)R(q,x-40+((i*17)%19),b-3-((i*23)%34),1,1+i%2,i%3?'#2c1016':'#4a1a20');}
  texto(q,'07',x+20,b-54,ACO[2],1,.5);}
// cangaceiro partido reto: as máquinas cortam tudo, homem ou monstro
function partido(q,x,b){for(let i=-46;i<50;i++)R(q,x+i,b+1,1,1+(i%7===0),n(i/5,4)>.35?'#1c0d18':'#10151a');
  // o lobo do jogo, tombado de costas, pintado à parte e colado em duas metades
  const[c,p]=novo(120,68);p.translate(60,2);p.scale(1,-1);desenhaQuadro('lobo','Attack',3,0,0,1,p,'#75688f');p.translate(0,1);desenhaQuadro('lobo','Attack',3,0,0,1,p,null);
  // cada metade encosta no chão pelo ponto mais baixo dela
  const D=p.getImageData(0,0,120,68).data,fundo=(a,e)=>{for(let y=67;y>0;y--)for(let X=a;X<e;X++)if(D[(y*120+X)*4+3]>40)return y;return 0;},corte=56;
  for(const[a,e,dx]of[[0,corte,-7],[corte,120,6]]){const y=fundo(Math.max(a,corte-22),Math.min(e,corte+22));q.save();q.translate(x+dx,b);q.rotate(dx<0?-.1:.07);q.drawImage(c,a,0,e-a,68,a-corte,-y,e-a,68);q.restore();for(let k=3;k<y-18;k++)R(q,x+dx,b-k,1,1,k%3?'#dff6f4':'#8fb8bd');}}
function rua(q){for(let x=0;x<LX;x++)for(let y=CH;y<LY;y++){const d=y-CH,v=n(x/13,y/4)*.6+n2(x/3,y/2)*.4;R(q,x,y,1,1,d<2?'#8d9894':d<6?(x%34<1?'#2a3237':v>.6?'#66716f':'#4d5857'):d<8?'#12171a':v>.68?'#39434a':v<.33?'#161b1f':'#232b30');}
  for(let x=0;x<LX;x++)if(x%92<48&&n(x/7,2)>.34)R(q,x,CH+21,1,2,'#8a9488');
  // sulco do feixe: reto, atravessa a rua inteira e some embaixo do prédio
  for(let x=236;x<LX;x++){R(q,x,CH+13,1,2,'#050708');R(q,x,CH+12,1,1,x%3?'#7a4a30':'#c7794a');}
  // poça comprida: devolve a claridade do céu
  for(let x=60;x<232;x++)for(let y=CH+25;y<CH+36;y++){const e=1-Math.pow((x-146)/86,2)-Math.pow((y-CH-30.5)/5.5,2)+(n(x/8,y/2)-.5)*.5;if(e>0)R(q,x,y,1,1,n2(x/9,y)>.62?'#95a39a':y%3?'#36454a':'#4d5f61');}}
function loja(q,x,b,w,nome,cor,o={}){const C=['#0f1417','#1d262b','#2e3a40','#42525a','#7d8f92'],A=96;
  for(let i=0;i<w;i++)for(let j=0;j<b+94;j++){const v=n((x+i)/10,j/15)*.6+n2((x+i)/3,j/4)*.4,u=j%A;R(q,x+i,b-j,1,1,u<3?C[4]:u<6?C[1]:v>.67?C[3]:v<.34?C[1]:C[2]);if(v>.8&&u>20&&j>A)R(q,x+i,b-j,1,1,'#5c4036');}
  for(let i=10;i<w-34;i+=46)for(let a=1;a<4;a++){const X=x+i,y=b-a*A-66;R(q,X,y,28,42,C[0]);R(q,X-2,y+42,32,3,C[4]);R(q,X+13,y,2,42,C[2]);R(q,X,y+20,28,1,C[2]);for(let k=0;k<17;k++)R(q,X+2+k*.5,y+3+k,3,1,k%5?C[2]:C[4]);if((i/46|0)%2===a%2){for(let k=0;k<24;k++)R(q,X+2+k,y+36-Math.abs(12-k)*.4,1,6,'#6d7f7c');}}
  // porta de aço da loja, com letreiro e toldo
  R(q,x+8,b-68,w-16,68,C[0]);for(let j=0;j<60;j++)R(q,x+10,b-j,w-20,1,j%5===0?C[4]:j%5<3?C[2]:C[1]);if(o.aberta)for(let i=0;i<46;i++)for(let j=0;j<40-Math.abs(i-20)*.8;j++)R(q,x+26+i,b-j,1,1,j>37-Math.abs(i-20)*.8?C[4]:'#07090b');
  R(q,x+6,b-88,w-12,19,cor);R(q,x+6,b-88,w-12,1,'#c9d3c8');R(q,x+6,b-70,w-12,1,C[0]);for(let i=0;i<90;i++)R(q,x+8+(i*53)%(w-16),b-87+(i*13)%17,1+i%3,1,i%2?C[1]:'#3a2a24');texto(q,nome,x+w/2,b-84,'#dfe6da',2,.5);}
function semaforo(q,x,b){for(let j=0;j<168;j++){R(q,x,b-j,4,1,'#0f1417');R(q,x+3,b-j,1,1,'#7d8f92');}reta(q,x,b-166,x+74,b-172,'#0f1417',3);reta(q,x,b-167,x+74,b-173,'#7d8f92');q.save();q.translate(x+66,b-170);q.rotate(.16);R(q,-6,0,13,33,'#0f1417');R(q,-6,0,1,33,'#7d8f92');for(let i=0;i<3;i++){R(q,-3,3+i*10,7,7,'#1d262b');R(q,-2,4+i*10,3,2,['#5a2a26','#5a4a26','#26483a'][i]);}q.restore();}
window.CIDADE=()=>{window.requestAnimationFrame=()=>0;jogo.comecou=true;continuaCap4();Object.assign(hist,{entra:0,preto:0,trava:false,cena:'livre',chefe:'vencido'});limpa();legendas.length=0;hud.t=9;inimigos.length=0;for(const t of GATILHOS)hist.visto.add(t[0]);pj.x=C4.asfalto+150;cam.x=pj.x-168;for(let i=0;i<60;i++){atualiza(1/60);hist.t=0;legendas.length=0;}
  medeVista(LX);const q=g,y0=LY-H;q.save();q.translate(0,-y0);ceu5(q);
  const F=['#1c262b','#27343a','#2f3e44','#394a50','#4d5f61'],M=['#0e1417','#172025','#202c32','#2c3b42','#5b6d70'];
  for(const[x,w,h,s]of[[176,34,74,1],[214,26,112,2],[246,40,86,3],[292,24,132,4],[322,30,70,5],[438,34,98,6],[476,28,126,7],[410,24,62,9]])predio(q,x,CH-8,w,h,{s,andar:9,vao:7,c:F,topo:s%2,corte:s===4?[96,.34,5]:s===7?[100,-.3,-4]:null});
  brilho(q,350,196,120,'#31474a',.5);
  const[lx,ly]=guindaste(q,492,CH-6);
  for(const[x,w,h,s,k,ac]of[[196,62,150,11,null,null],[262,50,104,12,null,[1,1]],[314,58,168,13,[112,.42,9],null],[548,70,188,14,null,null]])predio(q,x,CH-2,w,h,{s,andar:25,vao:15,c:M,topo:1,corte:k,acesa:ac,cai:k?2:0});
  // o feixe: uma linha reta, sem tremor, do guindaste até a rua
  q.save();q.globalCompositeOperation='lighter';for(const[w,a,c]of[[15,.07,FRIA[2]],[7,.16,FRIA[2]],[3,.5,FRIA[1]]]){q.globalAlpha=a;R(q,lx-(w>>1),ly,w,CH-ly-2,c);}q.restore();R(q,lx,ly,1,CH-ly-2,'#ffffff');brilho(q,lx,ly,30,FRIA[2],.8);brilho(q,lx,CH-4,46,'#7fb7be',.8);
  for(let i=0;i<40;i++){const a=-Math.PI*n2(i,7),r=4+n(i*3,2)*30;R(q,lx+Math.cos(a)*r,CH-3+Math.sin(a)*r*.7,1,1,i%3?'#ffd9a0':'#ffffff');}
  for(let y=150;y<CH;y++)for(let x=170;x<LX;x++){const v=n(x/60,y/10)+(y-150)/190+(dither(x,y)-.5)*.16;if(v>.92)R(q,x,y,1,1,v>1.06?'#5f7170':'#45565a');}
  loja(q,-40,CH,120,'FARMÁCIA','#2c4a44');loja(q,80,CH,104,'ÓTICA','#4a3a34',{aberta:true});loja(q,566,CH,120,'HOTEL','#34404c');
  rua(q);semaforo(q,190,CH+1);
  q.save();q.translate(588,CH+3);q.rotate(0);q.drawImage(estrada.carros[1],-LC/2,-AC-3);q.restore();
  partido(q,300,CH+12);maquina(q,456,CH+9);brilho(q,416,CH-41,26,FRIA[2],.8);
  // luz fria que a máquina joga no chão, e o feixe no asfalto molhado
  for(let x=330;x<418;x++)for(let y=CH+8;y<CH+12;y++)if((x+y)%2&&n(x/6,y)>.45)R(q,x,y,1,1,'#4ba3b8');
  q.restore();
  // Pajau de verdade, com o desenho do jogo
  const X=pj.x,Z=pj.z;pj.f=1;const d=Math.round(chao(pj.x))-(CH+9);g.save();g.translate(0,-y0-d);desenhaHeroi(Math.round(pj.x-152));g.restore();
  g.globalAlpha=.9;g.save();for(let i=0;i<70;i++){const a=n(i,1)*LX*1.2-40,b=n2(i,2)*LY*1.2-20;R(g,a%LX,b,1,1,i%4?'#6d7f7c':'#95a39a');}g.restore();g.globalAlpha=1;pj.x=X;pj.z=Z;
  saida.drawImage(buf,0,0,tela.width,tela.height);return[W,H,d];};}'ok'
