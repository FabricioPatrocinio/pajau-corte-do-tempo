// Terreno: onde dá para pisar. Toda plataforma é "de uma via": atravessa por baixo, pisa por cima, S desce.
// Regra visual: borda clara = dá para subir. O pulo alcança ~50 px; mantenha degraus de até 42.
'use strict';
const PLAT=[];
const piso=(x0,x1,y)=>PLAT.push({x0,x1,y});
// galhos: [lado, altura acima do chão, comprimento]
const ARVORES=[
  {x:860,h:205,g:[[1,40,74],[-1,80,78],[1,120,84],[-1,160,70]]},
  {x:1090,h:190,g:[[-1,118,92],[1,78,70],[1,156,62]]},
  {x:1770,h:180,g:[[-1,40,66],[1,80,74],[-1,120,80]]},
  {x:2640,h:210,seca:true,g:[[1,42,70],[-1,82,76],[1,122,90],[-1,162,64]]},
  {x:3260,h:200,seca:true,g:[[-1,42,70],[1,82,66],[-1,122,84]]}];
// colunas de pedra: [x0, x1, altura acima do chão]
const PEDRAS=[[560,600,30],[1225,1262,38],[2820,2862,40],[2896,2936,78],[2968,3030,116],[3072,3110,78]];
const CASA=1560,IGREJA=2130,TUMULO=120,ESPADA=236,BARREIRA=2420;
for(const a of ARVORES)for(const[l,h,c]of a.g){const y=Math.round(chao(a.x)-h);piso(l>0?a.x-9:a.x-c,l>0?a.x+c:a.x+9,y);}
for(const[a,b,h]of PEDRAS)piso(a,b,Math.round(chao((a+b)/2)-h));
piso(CASA+72,CASA+96,Math.round(chao(CASA+84))-24);piso(CASA+4,CASA+62,Math.round(chao(CASA+18))-53);                    // barril e telhado
{const b=Math.round(chao(IGREJA+18));piso(IGREJA-44,IGREJA-12,b-30);piso(IGREJA+32,IGREJA+128,b-70);piso(IGREJA-4,IGREJA+31,b-110);}   // carroça, nave e torre
const FRUTOS=[[905,'vida',120],[800,'guarda',160],[1140,'vida',78],[1244,'guarda',38],[1590,'vida',53],[1830,'vida',80],[2205,'vida',70],[2131,'guarda',110],[2700,'vida',122],[3000,'vida',116],[2590,'guarda',162],[3200,'vida',122]];
// relatos dos que fugiram, sempre no alto: recompensa de quem escala
const RELATOS=[[826,160,'DIA 1. O SOL DESCEU E NÃO VOLTOU.'],[1580,53,'DIA 4. ELES SEGUEM A LUZ. APAGUEM TUDO.'],[2154,110,'DIA 9. O SINO CHAMA GENTE. E CHAMA ELES.'],[2612,162,'DIA 12. VI UM HOMEM CORTAR A LUA.']];
// encosta frutos e relatos na plataforma mais próxima, para o relevo não deixá-los flutuando
function assenta(x,z){let m=z,d=34;for(const p of PLAT)if(x>=p.x0-6&&x<=p.x1+6){const h=chao(x)-p.y;if(Math.abs(h-z)<d){d=Math.abs(h-z);m=h;}}return m;}
for(const f of FRUTOS)f[2]=assenta(f[0],f[2]);for(const r of RELATOS)r[1]=assenta(r[0],r[1]);
function desenhaArvore(q,a,r,n){const b=Math.round(chao(a.x))+2,C=a.seca?['#1c1422','#2c2133','#57435f','#8d7594']:['#1d1726','#2e2537','#584862','#8f7c96'];
  const tronco=(x0,y0,x1,y1,e0,e1,curva=0)=>{const L=Math.ceil(Math.hypot(x1-x0,y1-y0));for(let i=0;i<=L;i++){const t=i/L,x=lerp(x0,x1,t),y=lerp(y0,y1,t)+Math.sin(t*Math.PI)*curva,e=lerp(e0,e1,t);R(q,x-e/2,y-e/2,Math.max(1,e),Math.max(1,e),C[0]);}};
  for(let y=b-a.h;y<b;y++){const t=(b-y)/a.h,l=(30*Math.pow(1-t,1.2)+9+(t<.1?(.1-t)*190:0)),c=a.x+Math.sin(t*5)*3;for(let i=-l/2;i<l/2;i++){const v=n((a.x+i*1.6)/4,y/17),k=i/l+.5;R(q,c+i,y,1,1,v>.72?C[2]:k>.9?C[3]:v<.32?C[0]:C[1]);}}
  for(const s of[-1,1])for(let k=0;k<3;k++)tronco(a.x+s*8,b-12+k*3,a.x+s*(24+k*9),b+1,7-k,2,-2);
  const folha=(x,y,rx,ry)=>{for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i*i)/(rx*rx)+(j*j)/(ry*ry),v=n((x+i)/5,(y+j)/4);if(d>.45+v*.75)continue;R(q,x+i,y+j,1,1,v>.66&&j<ry*.3?(j<-ry*.35?'#6b5f86':'#463d5c'):v<.35?'#171324':'#2a2440');}};
  if(!a.seca){folha(a.x-18,b-a.h+4,46,20);folha(a.x+24,b-a.h-6,44,22);folha(a.x+2,b-a.h-20,36,17);}else for(const g of[-2.1,-1.5,-.9])galhoSeco(q,a.x,b-a.h+4,g,30,2.6,C[1],C[3],r);
  for(const[l,h,c]of a.g){const y=Math.round(chao(a.x)-h),x1=a.x+l*c;tronco(a.x,y+15,a.x+l*c*.45,y+4,11,7,1);
    for(let i=0;i<c;i++){const e=Math.round(lerp(8,3,i/c)+n(i/7,h)*2);R(q,a.x+l*i,y,1,e,i%9===4?C[0]:C[1]);}
    if(!a.seca){folha(x1-l*4,y-4,15,9);folha(x1-l*22,y+8,24,9);folha(x1-l*48,y+9,15,6);for(let k=0;k<4;k++){const x=x1-l*(6+k*13);for(let j=0;j<9+k*4;j++)R(q,x+Math.sin(j*.5+k),y+6+j,1,1,'#2a2440');}}
    else for(let k=0;k<3;k++)galhoSeco(q,x1-l*k*19,y+2,-1.57+l*(.9-k*.25),11,1.2,C[1],null,r);
    for(let x=Math.min(a.x-l*9,x1);x<Math.max(a.x-l*9,x1);x++){R(q,x,y,1,1,'#c9b2c0');if(n(x/4,h)>.45)R(q,x,y+1,1,1,C[3]);}}}
function desenhaPilar(q,a,b,h,n){const y0=Math.round(chao((a+b)/2)-h),e=6;for(let x=a-e;x<=b+e;x++){const fora=x<a?a-x:x>b?x-b:0,y=y0+(fora?fora*4+n(x/3,h)*7:0),p=Math.round(chao(x))+2;for(let j=Math.round(y);j<p;j++){const v=n(x/9,j/4.2);R(q,x,j,1,1,j-y<1?(fora?'#8d7594':'#d8c2cc'):j-y<2&&!fora?'#8d7594':v>.63?'#4d3a56':v<.3?'#1a1220':x>b-4?'#57435f':'#2f2338');}}}
function desenhaIgreja(q,x,n){const b=Math.round(chao(x+18))+1;
  const parede=(a,l,h)=>{for(let j=0;j<h;j++)for(let i=0;i<l;i++){const v=n((a+i)/7,j/5);if(v<.2&&n((a+i)/3,j/3)>.5)R(q,a+i,b-h+j,1,1,'#3a2a3a');else R(q,a+i,b-h+j,1,1,i>l-3?'#a892b0':v>.68?'#7d6a88':v<.34?'#4a3b56':'#645372');}R(q,a,b-4,l,4,'#33263f');};
  parede(x+32,98,58);for(let j=0;j<13;j++)R(q,x+28+j*.6,b-58-j,106-j*1.2,1,j%4===3?'#20141f':j===12?'#d8c2cc':'#4b3346');
  parede(x-2,32,112);for(let j=0;j<24;j++){const l=32*(1-j/24);R(q,x+14-l/2,b-112-j,l,1,j%5===4?'#20141f':'#4b3346');}R(q,x-6,b-112,40,3,'#8d7594');R(q,x-6,b-112,40,1,'#d8c2cc');R(q,x+13,b-152,2,18,'#1a1220');R(q,x+9,b-147,10,2,'#1a1220');
  for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const d=Math.hypot(i,j);if(d<8)R(q,x+14+i,b-94+j,1,1,d>6.5?'#33263f':'#d9cfe0');}R(q,x+14,b-99,1,6,'#1a1220');R(q,x+14,b-94,4,1,'#1a1220');linha(q,x+8,b-100,x+20,b-88,'#33263f');      // relógio parado, rachado
  R(q,x+8,b-80,12,16,'#120a12');R(q,x+10,b-76,8,7,'#8a6a3f');R(q,x+9,b-70,10,2,'#c99a55');R(q,x+13,b-68,2,2,'#5c4327');
  R(q,x+6,b-31,16,31,'#1a0f18');for(let i=0;i<8;i++)R(q,x+6+i,b-31-Math.min(i,4),16-i*2,1,'#1a0f18');R(q,x+13,b-31,1,31,'#4b3346');for(const j of[9,20])linha(q,x+3,b-j-5,x+25,b-j,'#7a5c4a',2);
  for(const i of[44,70,96]){R(q,x+i,b-42,10,22,'#1a0f18');R(q,x+i+1,b-41,8,20,'#c2342c');R(q,x+i+2,b-39,6,16,'#ff7a3a');R(q,x+i+4,b-41,1,20,'#1a0f18');R(q,x+i,b-31,10,1,'#1a0f18');amb.luzes.push({x:x+i+5,y:b-30,r:26,c:'#ff4a2a',f:1+i*.01});}
  for(const[i,h]of[[-44,0]]){R(q,x+i,b-30,32,3,'#5a4154');R(q,x+i,b-30,32,1,'#d8c2cc');for(let k=0;k<32;k+=5)R(q,x+i+k,b-27,4,15,k%2?'#3d2836':'#33202f');for(const c of[5,25])for(let a=0;a<24;a++)R(q,x+i+c+Math.cos(a/24*TAU)*8,b-8+Math.sin(a/24*TAU)*8,2,2,'#5a4154');}}
function desenhaTumulo(q,x){const b=Math.round(chao(x))+1;for(let i=-20;i<21;i++){const h=Math.round(Math.sqrt(Math.max(0,1-(i/21)**2))*8);R(q,x+i,b-h+1,1,h+2,i%4?'#4e3040':'#3a2233');}                              // fechada: quem abre a terra é desenhaFenda, em clima.js
  const l=x-36;R(q,l,b-30,20,31,'#574a66');R(q,l+2,b-33,16,3,'#574a66');R(q,l+2,b-33,16,1,'#b5a3c4');R(q,l+18,b-30,2,30,'#b5a3c4');R(q,l,b-30,1,30,'#33263f');texto(q,'PAJAU',l+1,b-25,'#140d1a');for(const j of[16,12,8])R(q,l+4,b-j,12-(j%3)*2,1,'#33263f');}
