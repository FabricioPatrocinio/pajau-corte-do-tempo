// Espantalhos guardam amuletos. Poucos, sempre no meio de um roçado: bater até desmanchar, pegar o que cai.
// patua = mais uma vida. lasca = pedaço da lua cortada, mais dois cortes na ult (R começa com 2 e vai até 6).
'use strict';
const ROCADOS=[[618,745],[1428,1540],[2448,2556],[4920,5040]];                            // milho seco: [x inicial, x final]
const ESPANTALHOS=[[682,'patua'],[1484,'lasca'],[2502,'lasca'],[4982,'patua']];                // [x, o que guarda]
const VIDA0=6,ULT_MAX=3;
const amuletos=[];
const AMULETO={
  patua:{nome:'PATUÁ DE CORPO FECHADO',cor:'#ffb45e',tons:['#fff0c8','#ffb45e','#7a4a1e'],pega(){pj.hpMax++;pj.hp=pj.hpMax;return'+1 DE VIDA';},falas:['PATUÁ. ALGUÉM COSTURAVA ISSO PRA MIM.','OUTRO. QUANTO MEDO ESSA GENTE TINHA.']},
  lasca:{nome:'LASCA DA LUA',cor:'#b9c4ff',tons:['#ffffff','#b9c4ff','#5a4fc0'],pega(){ult.max=Math.min(ULT_MAX,ult.max+1);ult.cd=0;return`O  R  CHEGA AO ESTÁGIO ${tetoR()}`;},falas:['UM PEDAÇO DA LUA. CORTA SÓ DE OLHAR.','A ESPADA PUXA ISSO. COMO SE FOSSE DELA.']}};
function zeraAmuletos(){amuletos.length=0;pj.hpMax=VIDA0;ult.max=1;hist.pegos={patua:0,lasca:0};}
function soltaAmuleto(x,tipo,z=30){amuletos.push({x,z,tipo,vz:190,t:0});const c=AMULETO[tipo].tons;for(let i=0;i<20;i++){const a=rand(TAU),v=rand(30,150);solta(x,chao(x)-z,Math.cos(a)*v,Math.sin(a)*v,rand(.3,.8),c,{a:.93,risco:1});}}
// cada golpe arranca palha; no fim ele se desmancha e solta o que escondia
function bateEspantalho(e,dir){e.t=0;e.lado=dir;const y=chao(e.x);for(let i=0;i<9;i++)solta(e.x+rand(-8,8),y-rand(18,42),dir*rand(10,130)+rand(-30,30),rand(-120,10),rand(.4,1),['#e0bd7c','#a8875a','#5c3f2a'],{g:240,a:.95,s:rand()<.4?2:1});
  if(e.hp>0)return;e.est='morto';sfx.palha();toca('divide',.5,1.2);fx.ondas.push({x:e.x,y:y-28,r:44,l:.4,L:.4,c:AMULETO[e.guarda].cor,ach:1});sopraCapim(e.x,120,5);soltaAmuleto(e.x,e.guarda);feito('boneco');
  for(let i=0;i<46;i++)solta(e.x+rand(-10,10),y-rand(12,50),rand(-130,130),rand(-200,-20),rand(.5,1.5),['#e0bd7c','#a8875a','#5c3f2a'],{g:190,a:.95,s:rand()<.5?2:1,onda:20});}
function passoAmuletos(dt){for(let i=amuletos.length-1;i>=0;i--){const a=amuletos[i],A=AMULETO[a.tipo];a.t+=dt;a.vz-=520*dt;a.z+=a.vz*dt;if(a.z<16){a.z=16;a.vz=a.vz<-60?-a.vz*.4:0;}
  if(Math.random()<dt*9)solta(a.x+rand(-6,6),chao(a.x)-a.z-rand(8),rand(-4,4),rand(-28,-10),rand(.5,1),A.tons);
  if(a.t<.55||pj.hp<=0||Math.abs(pj.x-a.x)>18||Math.abs(pj.z-a.z+12)>34)continue;
  amuletos.splice(i,1);const diz1=A.pega(),n=hist.pegos[a.tipo]++;sfx.amuleto(a.tipo);grito(A.nome,A.cor);hist.ganho={t:0,texto:diz1,cor:A.cor};fala(A.falas[n%A.falas.length]);fx.lento=.35;somaEstilo(30);
  fx.ondas.push({x:pj.x,y:peY()-26,r:70,l:.6,L:.6,c:A.cor,ach:1});for(let k=0;k<30;k++){const q=k/30*TAU;solta(pj.x+Math.cos(q)*46,peY()-26+Math.sin(q)*46,-Math.cos(q)*95,-Math.sin(q)*95,.46,A.tons,{a:1,risco:1});}}}
// patuá: bolsinha de couro costurada com cordão. lasca: caco fino e claro da lua.
function desenhaAmuleto(tipo,x,y){x=Math.round(x);y=Math.round(y);if(tipo==='patua'){for(let i=0;i<7;i++){R(g,x-3+Math.abs(i-3)*.2-(i<3?3-i:0)*.6,y-12+i,1,1,'#c98a45');R(g,x+3-Math.abs(i-3)*.2+(i<3?3-i:0)*.6,y-12+i,1,1,'#c98a45');}R(g,x-5,y-5,11,11,'#1d120e');R(g,x-4,y-4,9,9,'#7a4a1e');R(g,x-4,y-4,9,2,'#b5793a');R(g,x+3,y-4,2,9,'#5c3416');R(g,x,y-2,1,5,'#ffd68c');R(g,x-2,y,5,1,'#ffd68c');}
  else{for(let i=-9;i<=9;i++){const l=3.6*(1-Math.abs(i+2)/12),o=i*.35;R(g,x+o-l/2-1,y+i,l+2,1,'#1a1438');}for(let i=-8;i<=8;i++){const l=3.6*(1-Math.abs(i+2)/11),o=i*.35;R(g,x+o-l/2,y+i,l,1,'#cdbfee');R(g,x+o-l/2,y+i,1,1,'#ffffff');}}}
function desenhaAmuletos(cx){for(const a of amuletos){const x=a.x-cx;if(x<-40||x>W+40)continue;const y=chao(a.x)-a.z-4+Math.sin(amb.t*2.6)*2,A=AMULETO[a.tipo];luz(x,y,30+Math.sin(amb.t*4)*3,A.cor,.7);desenhaAmuleto(a.tipo,x,y);}}
function desenhaBoneco(e,x,y){
  if(e.est==='morto'){linha(g,x,y,x+1,y-15,'#3a2a38',3);R(g,x-1,y-18,1,3,'#6b4a3a');R(g,x+1,y-17,1,2,'#6b4a3a');for(let i=-15;i<=15;i++){const h=3.4*(1-Math.abs(i)/17)+((i*7)%3)*.5;R(g,x+i,y-h,1,h+1,(i+30)%4?'#8a6b45':'#5c3f2a');}R(g,x+8,y-5,13,2,'#3a2a38');R(g,x+10,y-9,8,4,'#3a2a38');return;}       // só estaca, palha e chapéu
  const k=Math.max(0,1-e.t*2.2),s=Math.sin(e.t*26)*k*6*(e.lado||1),c=e.branco>0?'#ffffff':null,gasto=1-e.hp/e.T.hp;luz(x+s*.6,y-27,13+gasto*9,AMULETO[e.guarda].cor,(.16+gasto*.45)*(.75+.25*Math.sin(amb.t*3)));
  linha(g,x,y,x+s*.3,y-20,'#3a2a38',3);linha(g,x-14+s*.8,y-33,x+14+s*.8,y-31,c||'#6b4a3a',3);for(const l of[-1,1])for(let j=0;j<6;j++)R(g,x+l*(13+j%2)+s*.8,y-32+j,1,2,c||'#a8875a');
  for(let j=0;j<22;j++){const l=(j<3||j>18?9:12)-(gasto>.5&&j%5===1?4:0);R(g,x-l/2+s*(.4+j*.03),y-17-j,l,1,c||(j%6===0?'#5c3f2a':(j+(e.x|0))%3?'#a8875a':'#8a6b45'));}
  R(g,x-4+s,y-46,9,8,c||'#b5956a');R(g,x-8+s,y-47,17,2,c||'#3a2a38');R(g,x-4+s,y-51,9,4,c||'#3a2a38');for(const o of[-2,2]){R(g,x+s+o-1,y-43,2,1,'#1a1018');R(g,x+s+o,y-44,1,3,'#1a1018');}for(let i=-2;i<=2;i++)R(g,x+s+i,y-40+(i%2?0:1),1,1,'#1a1018');}
// milho seco em fileiras, desenhado uma vez no mundo. Pés de 1,6 a 2,1 m, uns tombados: ninguém colheu.
function rocado(q,a,b,pe,sem){const r=semente(sem*7919+11);for(let x=a-8;x<b+8;x+=9)for(let i=-5;i<=5;i++)R(q,x+i,pe(x+i)-Math.max(0,3-Math.abs(i)*.6),1,3,i<0?'#5c3d4b':'#3a2233');
  for(const[f,T]of[[0,['#231a2c','#3b2d3d','#51404a']],[4,['#2f2430','#5e4a48','#8f7358']]])for(let x=a+f;x<b;x+=8+r()*5){const tomba=r()<.14,h=46+r()*14,l=tomba?(r()<.5?-1:1)*h*.6:(r()-.5)*7,b0=pe(x),H1=tomba?h*.55:h;
    for(let j=0;j<=H1;j++){const t=j/H1;R(q,x+l*t*t,b0-j,j%9===0?3:2,1,T[1]);R(q,x+l*t*t+1,b0-j,1,1,T[2]);}
    for(let k=0;k<5;k++){const t=.22+k*.16,s=k%2?1:-1,L=8+r()*7,px=x+l*t*t,py=b0-H1*t;for(let i=0;i<L;i++){const u=i/L,y=py-Math.sin(u*2.6)*5+u*u*7;R(q,px+s*i,y,1,u<.6?2:1,u<.15?T[0]:u>.6?T[1]:T[2]);}}
    if(r()<.45){const px=x+l*.36+2,py=b0-H1*.62;R(q,px,py,3,7,T[0]);R(q,px+1,py+1,1,5,f?'#c99a55':T[2]);}
    for(let k=-2;k<=2;k++)linha(q,x+l,b0-H1,x+l+k*2.4,b0-H1-6+Math.abs(k),T[k>0?2:1]);}
  for(let i=0;i<3;i++){const x=a+14+r()*(b-a-28),b0=pe(x)+1;for(let j=0;j<6;j++){const w=Math.sqrt(1-((j-2.5)/3.3)**2)*10;R(q,x-w/2,b0-j-1,w,1,j>3?'#b5793a':'#7a4a2a');}R(q,x,b0-8,1,2,'#4d5a3a');}}      // jerimuns esquecidos
