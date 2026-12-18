// Terreno: onde dá para pisar. Toda plataforma é "de uma via": atravessa por baixo, pisa por cima, S desce.
// Regra visual: borda clara = dá para subir. O pulo alcança ~50 px; mantenha degraus de até 42.
'use strict';
const PLAT=[];
const piso=(x0,x1,y)=>PLAT.push({x0,x1,y});
// galhos: [lado, altura acima do chão, comprimento]
const ARVORES=[
  {x:860,h:330,g:[[1,42,84],[-1,84,88],[1,126,96],[-1,168,84],[1,208,80],[-1,248,76]]},
  {x:1090,h:300,g:[[-1,42,66],[1,82,84],[-1,122,92],[1,162,78],[-1,202,70]]},
  {x:1880,h:285,g:[[-1,42,70],[1,82,80],[-1,122,76],[1,162,70]]},
  {x:2640,h:340,seca:true,g:[[1,42,78],[-1,84,82],[1,126,90],[-1,168,80],[1,208,76],[-1,248,70]]},
  {x:4700,h:300,g:[[1,42,78],[-1,84,70],[1,126,84],[-1,168,78],[1,208,66]]},
  {x:5790,h:320,seca:true,g:[[-1,42,74],[1,84,84],[-1,126,80],[1,168,78],[-1,208,70]]},
  {x:3260,h:300,seca:true,g:[[-1,42,76],[1,82,78],[-1,124,84],[1,166,72]]}];
// colunas de pedra: [x0, x1, altura acima do chão]
const PEDRAS=[[560,600,30],[1225,1262,38],[2820,2862,40],[2896,2936,78],[2968,3030,116],[3072,3110,78]];
const CASA=1560,IGREJA=2110,TUMULO=120,ESPADA=236,BARREIRA=2420;
for(const a of ARVORES)for(const[l,h,c]of a.g){const y=Math.round(chao(a.x)-h);piso(l>0?a.x-9:a.x-c,l>0?a.x+c:a.x+9,y);}
for(const[a,b,h]of PEDRAS)piso(a,b,Math.round(chao((a+b)/2)-h));
{const b=Math.round(chao(CASA+18))+1;piso(CASA+238,CASA+264,b-30);piso(CASA+172,CASA+234,b-69);piso(CASA+152,CASA+184,b-101);piso(CASA+34,CASA+138,b-126);}      // caixotes, puxadinho, beiral e cumeeira
{const x=IGREJA,b=Math.round(chao(x+60))+2;piso(x-86,x-24,b-42);piso(x-64,x-2,b-84);piso(x-64,x-2,b-126);piso(x-64,x+86,b-168);piso(x+86,x+284,b-168);piso(x+105,x+259,b-210);piso(x-4,x+84,b-250);}   // carroça, andaime, cornija, cumeeira e sineira
const CAMINHAO=5230,PONTE=[6330,6570,Math.round(chao(6330))-34];
{const x=CAMINHAO,b=Math.round(chao(x+90))+1;piso(x-2,x+24,b-38);piso(x+22,x+62,b-64);piso(x+60,x+196,b-87);piso(PONTE[0],PONTE[1],PONTE[2]);}
for(const[x,w,h]of[[6890,128,112],[7032,108,96],[7154,140,122],[7308,112,100],[7434,132,116],[7580,118,98]])piso(x-3,x+w+3,Math.round(chao(x+w/2))+3-h);
for(const[x,h]of[[7018,30],[7146,34],[7294,30],[7424,34],[7568,32]]){piso(x-2,x+16,Math.round(chao(x))+1-h);piso(x-7,x+21,Math.round(chao(x))+1-h-37);}
const FRUTOS=[[4760,'vida',126],[5360,'guarda',87],[5830,'vida',168],[6450,'vida',70],[7090,'vida',96],[7370,'guarda',100],[7640,'vida',98],[920,'vida',126],[800,'guarda',248],[1150,'vida',82],[1244,'guarda',38],[1650,'vida',126],[1930,'vida',82],[2300,'vida',210],[2136,'guarda',250],[2700,'vida',126],[3000,'vida',116],[2590,'guarda',248],[3200,'vida',124]];
// relatos dos que fugiram, sempre no alto: recompensa de quem escala
const RELATOS=[[4660,168,'PROMESSA: SE O SOL VOLTAR, EU SUBO A SERRA DE JOELHOS.'],[5735,208,'ELES ARRANCARAM AS PORTAS DAS CASAS PRA USAR DE ESCUDO.'],[7220,122,'UMA MOÇA PASSOU AQUI SOZINHA. FOI PRA CAPELA.'],[826,248,'DIA 1. A FUMAÇA TAPOU O SOL. ESTÁ CAINDO CINZA.'],[1690,126,'DIA 4. ELES SEGUEM A LUZ. APAGUEM TUDO.'],[2170,250,'DIA 9. O SINO CHAMA GENTE. MAS CHAMA ELES TAMBÉM.'],[2612,248,'DIA 12. A LUA APARECEU CORTADA.']];
// encosta frutos e relatos na plataforma mais próxima, para o relevo não deixá-los flutuando
function assenta(x,z){let m=z,d=34;for(const p of PLAT)if(x>=p.x0-6&&x<=p.x1+6){const h=chao(x)-p.y;if(Math.abs(h-z)<d){d=Math.abs(h-z);m=h;}}return m;}
for(const f of FRUTOS)f[2]=assenta(f[0],f[2]);for(const r of RELATOS)r[1]=assenta(r[0],r[1]);
function desenhaArvore(q,a,r,n){const b=Math.round(chao(a.x))+2,E=a.h/205,C=a.seca?['#1c1422','#2c2133','#57435f','#8d7594']:['#1d1726','#2e2537','#584862','#8f7c96'];
  const tronco=(x0,y0,x1,y1,e0,e1,curva=0)=>{const L=Math.ceil(Math.hypot(x1-x0,y1-y0));for(let i=0;i<=L;i++){const t=i/L,x=lerp(x0,x1,t),y=lerp(y0,y1,t)+Math.sin(t*Math.PI)*curva,e=lerp(e0,e1,t);R(q,x-e/2,y-e/2,Math.max(1,e),Math.max(1,e),C[0]);}};
  for(let y=b-a.h;y<b;y++){const t=(b-y)/a.h,l=(30*Math.pow(1-t,1.2)+9+(t<.1?(.1-t)*190:0))*(.55+E*.45),c=a.x+Math.sin(t*5)*3;for(let i=-l/2;i<l/2;i++){const v=n((a.x+i*1.6)/4,y/17),k=i/l+.5;R(q,c+i,y,1,1,v>.72?C[2]:k>.9?C[3]:v<.32?C[0]:C[1]);}}
  for(const s of[-1,1])for(let k=0;k<3;k++)tronco(a.x+s*8,b-12+k*3,a.x+s*(24+k*9),b+1,7-k,2,-2);
  const folha=(x,y,rx,ry)=>{for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i*i)/(rx*rx)+(j*j)/(ry*ry),v=n((x+i)/5,(y+j)/4);if(d>.45+v*.75)continue;R(q,x+i,y+j,1,1,v>.66&&j<ry*.3?(j<-ry*.35?'#6b5f86':'#463d5c'):v<.35?'#171324':'#2a2440');}};
  if(!a.seca){folha(a.x-40,b-a.h+14,62,26);folha(a.x+44,b-a.h+4,60,28);folha(a.x-8,b-a.h-14,66,30);folha(a.x+12,b-a.h-36,46,20);}else for(const g of[-2.1,-1.5,-.9])galhoSeco(q,a.x,b-a.h+4,g,46,2.8,C[1],C[3],r);
  for(const[l,h,c]of a.g){const y=Math.round(chao(a.x)-h),x1=a.x+l*c;tronco(a.x,y+15,a.x+l*c*.45,y+4,11,7,1);
    for(let i=0;i<c;i++){const e=Math.round(lerp(8,3,i/c)+n(i/7,h)*2);R(q,a.x+l*i,y,1,e,i%9===4?C[0]:C[1]);}
    if(!a.seca){folha(x1-l*4,y-4,15,9);folha(x1-l*22,y+8,24,9);folha(x1-l*48,y+9,15,6);for(let k=0;k<4;k++){const x=x1-l*(6+k*13);for(let j=0;j<9+k*4;j++)R(q,x+Math.sin(j*.5+k),y+6+j,1,1,'#2a2440');}}
    else for(let k=0;k<3;k++)galhoSeco(q,x1-l*k*19,y+2,-1.57+l*(.9-k*.25),11,1.2,C[1],null,r);
    for(let x=Math.min(a.x-l*9,x1);x<Math.max(a.x-l*9,x1);x++){R(q,x,y,1,1,'#c9b2c0');if(n(x/4,h)>.45)R(q,x,y+1,1,1,C[3]);}}}
function desenhaPilar(q,a,b,h,n){const y0=Math.round(chao((a+b)/2)-h),e=6;for(let x=a-e;x<=b+e;x++){const fora=x<a?a-x:x>b?x-b:0,y=y0+(fora?fora*4+n(x/3,h)*7:0),p=Math.round(chao(x))+2;for(let j=Math.round(y);j<p;j++){const v=n(x/9,j/4.2);R(q,x,j,1,1,j-y<1?(fora?'#8d7594':'#d8c2cc'):j-y<2&&!fora?'#8d7594':v>.63?'#4d3a56':v<.3?'#1a1220':x>b-4?'#57435f':'#2f2338');}}}
function desenhaTumulo(q,x){const b=Math.round(chao(x))+1;for(let i=-20;i<21;i++){const h=Math.round(Math.sqrt(Math.max(0,1-(i/21)**2))*8);R(q,x+i,b-h+1,1,h+2,i%4?'#4e3040':'#3a2233');}                              // fechada: quem abre a terra é desenhaFenda, em clima.js
  const l=x-36;R(q,l,b-30,20,31,'#574a66');R(q,l+2,b-33,16,3,'#574a66');R(q,l+2,b-33,16,1,'#b5a3c4');R(q,l+18,b-30,2,30,'#b5a3c4');R(q,l,b-30,1,30,'#33263f');texto(q,'PAJAU',l+1,b-25,'#140d1a');for(const j of[16,12,8])R(q,l+4,b-j,12-(j%3)*2,1,'#33263f');}
