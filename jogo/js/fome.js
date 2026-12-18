// A fome da espada: estágios do R. Sobe com combo variado e acerto sem apanhar; levar dano derruba um estágio (docs/14).
// A partir do estágio 2 o R termina com espadas negras caindo do céu. No 4, cada monstro tem a sua finalização.
'use strict';
const FOME={passos:[0,8,18,30],nomes:['QUIETA','INQUIETA','ACORDADA','FAMINTA'],carga:[0,.68,1.3,1.85],cores:['#6f63d8','#9a6cff','#c86bff','#ff7af0'],chuva:[0,3,6,10]};
const ROXO_A=['#ffffff','#d9a0ff','#8a3cff'];
const fome={v:0,ultimo:'',calma:0,pisca:0};
const tetoR=()=>Math.min(4,ult.max+1),estagio=()=>{let n=1;for(let i=1;i<4;i++)if(fome.v>=FOME.passos[i])n=i+1;return Math.min(n,tetoR());};
function ganhaFome(tag,n=1){if(ultAtiva())return;const a=estagio(),lim=tetoR()<4?FOME.passos[tetoR()]-.5:FOME.passos[3]+4;fome.v=Math.min(lim,fome.v+n+(tag&&tag!==fome.ultimo?1:0));if(tag)fome.ultimo=tag;fome.calma=8;const b=estagio();
  if(b>a){fome.pisca=1.6;sfx.nivel(Math.min(3,b-1));aco(330*b,.04,1.6);fx.ondas.push({x:pj.x,y:peY()-26,r:34+b*10,l:.5,L:.5,c:FOME.cores[b-1],ach:1});}}
function perdeFome(){const n=estagio();fome.v=n>1?FOME.passos[n-2]:0;fome.ultimo='';}
const golpeAtual=()=>pj.est==='golpe'?pj.golpe.nome:pj.est==='iaido'||laminas.length?'saque'+iai.i:'outro';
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
// ---------- extensão do R: espadas negras ----------
const NEGRA={abre:.62,passo:.075,cai:.13,fica:.5};
const chuva=[];let chuvaT=0;
function abreChuva(){if(hist.chefe==='luta'&&chefe.e&&vivo(chefe.e)&&chefe.e.z<=60){abreCerco(chefe.e);return;}chuva.length=0;chuvaT=0;const n=FOME.chuva[ult.nivel-1],al=inimigos.filter(e=>(vivo(e)||ult.vit.has(e))&&e.tipo!=='boneco'&&e.x>cam.x-10&&e.x<cam.x+W+10).sort((a,b)=>Math.abs(a.x-pj.x)-Math.abs(b.x-pj.x));
  for(let i=0;i<n;i++){const e=al.length?al[i%al.length]:null,v=i/Math.max(1,al.length)|0,x=e?e.x+(v?(v%2?1:-1)*(8+v*6):0):pj.x+ult.dir*(40+i*26);chuva.push({x:clamp(x,cam.x+8,cam.x+W-8),e,i,inc:(acaso(i*3.7)-.5)*.34,alto:cam.y+34+acaso(i*5.1)*38,caiu:false,foi:0});}
  ult.fase='chuva';ult.t=0;raioNoCeu(false,true);sfx.trovao(.8,0);aco(220,.07,2.6);grito(ult.nivel===4?'A ESPADA TEM FOME':'CÉU NEGRO','#d9a0ff');}
function passoChuva(dt){if(cerco.on){passoPose(cerco.e,dt);return passoCerco(dt);}chuvaT+=dt;const C=NEGRA;for(const q of chuva){const t0=C.abre+q.i*C.passo;if(!q.foi&&chuvaT>=t0){q.foi=1;toca('lanca',.3,1.2);}
    if(!q.caiu&&chuvaT>=t0+C.cai){q.caiu=true;const y=chao(q.x);fx.treme=Math.max(fx.treme,6);sfx.peso();if(q.i%2===0)sfx.trovao(.35,q.i%4?.4:-.4);poeira(q.x,y,7);fx.ondas.push({x:q.x,y,r:34,l:.35,L:.35,c:'#c86bff',ach:.25});
      for(let i=0;i<12;i++)solta(q.x,y-rand(30),rand(-150,150),rand(-200,-20),rand(.2,.6),ROXO_A,{g:420,risco:1});
      for(const e of inimigos)if(vivo(e)&&Math.abs(e.x-q.x)<e.T.corpo+12){ult.vit.add(e);fere(e,{dano:e.T.chefe?2:3,dir:e.x>=pj.x?1:-1,ang:1.4,kb:0,forca:2.6,para:0,mudo:true});}}}
  return chuvaT>=C.abre+chuva.length*C.passo+C.cai+C.fica;}
function desenhaChuvaNegra(cx){if(ult.fase!=='chuva')return;const C=NEGRA;for(const q of chuva){const t0=C.abre+q.i*C.passo,s=smooth((chuvaT-q.i*.03)/.3),k=clamp((chuvaT-t0)/C.cai,0,1),L=62,dx=Math.sin(q.inc),yc=chao(q.x)+5,x=q.x-cx,y=lerp(q.alto+L,yc,k*k),px=x-dx*L,py=y-L*Math.cos(q.inc);if(s<=0)continue;
    if(k<=0){luz(px,py+20,34,'#8a2aff',.55*s);if((amb.t*20+q.i*3|0)%6===0)raioCurto(px,-TOPO,px,py,'#c9a6ff');}
    else if(k<1){for(const[o,c]of[[-2,'#5a1fb0'],[0,'#ffffff'],[2,'#c86bff']])R(g,x+o,q.alto,1,Math.max(0,y-q.alto),c);}
    else{luz(x,yc-14,26,'#a03cff',.6);if(chuvaT-t0<.26){raioCurto(x+(q.i%2?9:-9),-TOPO,x,yc-20,'#e6d4ff',2);}}
    lamina(px,py,Math.PI/2-q.inc,L*s+1);}}
// ---------- finalizações: como cada um acaba ----------
const FINAL={lobo:'alto',cangaceiro:'fatias',penitente:'cruz',carpideira:'ergue'};
function marcaFinais(){for(const e of ult.vit){if(e.T.chefe||e.tipo==='boneco')continue;if(vivo(e))fere(e,{dano:99,dir:ult.dir,ang:ult.ang,kb:0,forca:3,para:0,mudo:true});e.final=FINAL[e.tipo];e.t=0;e.vx=0;}}
// desenha o corpo (já em cvE, pés em 80,100) aos pedaços; k vai de 0 a 1
function desenhaFinal(e,x,y,k){const s=outCubic(k),f=1-smooth((k-.55)/.45),P=(sx,sy,sw,sh,dx,dy,a=f)=>{if(sh<=0)return;g.globalAlpha=Math.max(0,a);g.drawImage(cvE,sx,sy,sw,sh,Math.round(x-80+sx+dx),Math.round(y-100+sy+dy),sw,sh);};
  if(e.final==='fatias')for(let j=0;j<8;j++){const at=clamp((k-j*.035)/.8,0,1),o=outCubic(at);P(0,24+j*10,160,10,(j%2?1:-1)*o*(16-j),at*at*(8-j)*5);if(k<.4)R(g,x-26*(1-k*2),y-76+j*10,52*(1-k*2),1,'#ffffff');}
  else if(e.final==='alto'){const h=Math.sin(Math.min(1,k*1.25)*Math.PI)*62;P(0,0,80,120,-s*20,-h);P(80,0,80,120,s*20,-h*.85);if(k<.35)R(g,x,y-110,1,110,'#ffffff');}
  else if(e.final==='cruz'){const m=66;P(0,0,80,m,-s*22,-s*16+k*k*30);P(80,0,80,m,s*22,-s*16+k*k*30);P(0,m,80,54,-s*13,0);P(80,m,80,54,s*13,0);if(k<.35){R(g,x-40,y-34,80,1,'#ffffff');R(g,x,y-84,1,84,'#ffffff');}}
  else for(let j=0;j<40;j++){const a=acaso(j*2.7),at=clamp((k-(1-j/40)*.25)/.75,0,1);P(0,j*3,160,3,(a-.5)*at*46,-at*at*(60+a*90),f*(1-at*.6));}
  g.globalAlpha=1;if(k<.7&&Math.random()<.5)solta(e.x+rand(-16,16),y-rand(60),rand(-40,40),rand(-90,-20),rand(.3,.8),ROXO_A,{g:-20});}
