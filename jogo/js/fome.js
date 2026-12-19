// A fome da espada: estágios do R. Sobe com combo variado e acerto sem apanhar; levar dano derruba um estágio (docs/14).
// A partir do estágio 2 o R abre as asas de espadas negras (issen.js). No 4, cada monstro tem a sua finalização.
'use strict';
const FOME={passos:[0,8,18,30],nomes:['QUIETA','INQUIETA','ACORDADA','FAMINTA'],carga:[0,.68,1.3,1.85],cores:['#6f63d8','#9a6cff','#c86bff','#ff7af0']};
const ROXO_A=['#ffffff','#d9a0ff','#8a3cff'];
const fome={v:0,ultimo:'',calma:0,pisca:0};
const tetoR=()=>Math.min(4,ult.max+1),estagio=()=>{let n=1;for(let i=1;i<4;i++)if(fome.v>=FOME.passos[i])n=i+1;return Math.min(n,tetoR());};
function ganhaFome(tag,n=1){if(ultAtiva())return;const a=estagio(),lim=tetoR()<4?FOME.passos[tetoR()]-.5:FOME.passos[3]+4;fome.v=Math.min(lim,fome.v+n+(tag&&tag!==fome.ultimo?1:0));if(tag)fome.ultimo=tag;fome.calma=8;const b=estagio();
  if(b>a){fome.pisca=1.6;sfx.nivel(Math.min(3,b-1));aco(330*b,.04,1.6);fx.ondas.push({x:pj.x,y:peY()-26,r:34+b*10,l:.5,L:.5,c:FOME.cores[b-1],ach:1});}}
function perdeFome(){const n=estagio();fome.v=n>1?FOME.passos[n-2]:0;fome.ultimo='';}
const golpeAtual=()=>avn.fila.length?'avanco':pj.est==='golpe'?pj.golpe.nome:pj.est==='iaido'||laminas.length?'saque'+iai.i:'outro';
function passoFome(dt){fome.pisca=Math.max(0,fome.pisca-dt);fome.calma=Math.max(0,fome.calma-dt);if(fome.calma<=0&&!haPerigo())fome.v=Math.max(0,fome.v-dt*.8);
  const n=estagio();if(n>1&&hist.espada&&Math.random()<dt*(n-1)*9){const[x,y]=naBainha(Math.random());solta(x,y,rand(-12,12),rand(-40,-12),rand(.25,.6),ROXO_A,{g:-12,s:n>3?2:1});}}
const naBainha=k=>{const s=ancora('s'),b=ancora('b'),d=Math.hypot(b[0]-s[0],b[1]-s[1])||1;return[s[0]+(b[0]-s[0])/d*45*k,s[1]+(b[1]-s[1])/d*45*k];};
// a própria bainha conta o estágio: brilho, luz vazando, raios
function desenhaFome(cx){const n=estagio();if(n<2||!hist.espada||['morto','esquiva','cova'].includes(pj.est)||ultAtiva())return;const a=naBainha(0),b=naBainha(1),c=FOME.cores[n-1],t=amb.t;
  if(n>=3)for(let i=0;i<45;i+=1)if(Math.sin(i*.7-t*9)>(n===4?-.1:.45))R(g,lerp(a[0],b[0],i/45)-cx,lerp(a[1],b[1],i/45),1,1,i%3?c:'#ffffff');
  luz(lerp(a[0],b[0],.4)-cx,lerp(a[1],b[1],.4),12+n*5,c,.12*n+.06*Math.sin(t*8));
  if(n===4&&(t*14|0)%3===0){const k=acaso(t*14|0),p=naBainha(k);raioCurto(p[0]-cx,p[1],p[0]-cx+(acaso((t*14|0)+3)-.5)*34,p[1]+(acaso((t*14|0)+7)-.5)*34,c);}}
function raioCurto(x0,y0,x1,y1,c,g1=1){let x=x0,y=y0;const n=Math.max(3,Math.hypot(x1-x0,y1-y0)/11|0);for(let i=1;i<=n;i++){const k=i/n,X=lerp(x0,x1,k)+(i<n?(Math.random()-.5)*9:0),Y=lerp(y0,y1,k)+(i<n?(Math.random()-.5)*5:0);linha(g,x,y,X,Y,c,g1);x=X;y=Y;}}
function desenhaFomeHud(){const n=estagio(),T=tetoR();for(let i=0;i<4;i++){const a=FOME.passos[i],b=FOME.passos[i+1]??a+1,k=i===0?1:clamp((fome.v-FOME.passos[i-1])/(a-FOME.passos[i-1]),0,1),x=98+i*9;R(g,x,27,7,3,i<T?'#2c2440':'#15111f');if(i<T)R(g,x,27,i<n?7:7*k,3,i<n?FOME.cores[i]:'#5a4a86');}
  if(fome.pisca>0){g.globalAlpha=Math.min(1,fome.pisca);textoS(g,'ESPADA '+FOME.nomes[n-1],98,18,FOME.cores[n-1]);g.globalAlpha=1;}}
// ---------- finalizações: como cada um acaba ----------
// cada morte comum é um corte diferente: perde a parte de cima, racha ao meio, vira fatias
let vezDoCorte=0;
function parteCorpo(e){const m=['arranca','partido','quatro','arranca','alto','fatias'][vezDoCorte++%6];if(m==='partido')e.partido=true;else e.final=m;}
const FINAL={lobo:'alto',cangaceiro:'fatias',penitente:'quatro',carpideira:'ergue'};
function marcaFinais(){for(const e of ult.vit){if(e.T.chefe||e.tipo==='boneco')continue;if(vivo(e))fere(e,{dano:99,dir:ult.dir,ang:ult.ang,kb:0,forca:3,para:0,mudo:true});e.final=FINAL[e.tipo];e.t=0;e.vx=0;}}
// desenha o corpo (já em cvE, pés em 80,100) aos pedaços; k vai de 0 a 1
function desenhaFinal(e,x,y,k){const s=outCubic(k),f=1-smooth((k-.55)/.45),P=(sx,sy,sw,sh,dx,dy,a=f)=>{if(sh<=0)return;g.globalAlpha=Math.max(0,a);g.drawImage(cvE,sx,sy,sw,sh,Math.round(x-80+sx+dx),Math.round(y-100+sy+dy),sw,sh);};
  if(e.final==='arranca'){const m=Math.round(100-e.T.alt*1.35),d=e.dir||1,cai=smooth((k-.25)/.5);      /* a parte de cima voa girando; a de baixo fica de pé um instante e cede */
    g.globalAlpha=f;g.save();g.translate(x,y);g.rotate(-d*cai*.5);g.drawImage(cvE,0,m,160,120-m,-80,m-100,160,120-m);g.restore();
    g.save();g.translate(Math.round(x+d*s*34),Math.round(y-(100-m)-12-Math.sin(Math.min(1,k*1.3)*Math.PI)*34+k*k*26));g.rotate(d*k*4.2);g.drawImage(cvE,0,0,160,m,-80,12-m,160,m);g.restore();if(k<.3)riscoFino(x,y-(100-m),-.16*d,46,1.2,'#ffffff','#c9b4ff');}
  else if(e.final==='fatias')for(let j=0;j<8;j++){const at=clamp((k-j*.035)/.8,0,1),o=outCubic(at);P(0,24+j*10,160,10,(j%2?1:-1)*o*(16-j),at*at*(8-j)*5);if(k<.4)R(g,x-26*(1-k*2),y-76+j*10,52*(1-k*2),1,'#ffffff');}
  else if(e.final==='alto'){const h=Math.sin(Math.min(1,k*1.25)*Math.PI)*62;P(0,0,80,120,-s*20,-h);P(80,0,80,120,s*20,-h*.85);if(k<.35)riscoFino(x,y-40,-1.25,44,1.5,'#ffffff','#c9b4ff');}
  else if(e.final==='quatro'){const m=66;P(0,0,80,m,-s*22,-s*16+k*k*30);P(80,0,80,m,s*22,-s*16+k*k*30);P(0,m,80,54,-s*13,0);P(80,m,80,54,s*13,0);if(k<.35)riscoFino(x,y-34,-.22,44,1.5,'#ffffff','#c9b4ff');}
  else for(let j=0;j<40;j++){const a=acaso(j*2.7),at=clamp((k-(1-j/40)*.25)/.75,0,1);P(0,j*3,160,3,(a-.5)*at*46,-at*at*(60+a*90),f*(1-at*.6));}
  g.globalAlpha=1;if(k<.7&&Math.random()<.5)solta(e.x+rand(-16,16),y-rand(60),rand(-40,40),rand(-90,-20),rand(.3,.8),ROXO_A,{g:-20});}
