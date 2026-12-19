// Corte final (pedido do usuário): K ou triângulo com um monstro ferido por perto. Pajau atravessa todos num corte só,
// eles ficam vivos e parados, ele guarda a espada devagar e só no clique da bainha se partem.
// Último grupo da luta = guarda lenta (GUA.calma), com a frase dele. Ainda tem gente em volta = guarda curta (GUA.curta).
'use strict';
const BAI={alcance:175,atras:34,ferido:.5,prep:.17,corre:.13,sobra:40,sao:3},bai={fase:'',t:0,vit:[],x0:0,x1:0,fim:false,vezes:0};
const alvoBainha=e=>vivo(e)&&!e.T.chefe&&e.tipo!=='boneco'&&!e.marca&&Math.abs(e.z-pj.z)<46,ferido=e=>e.hp<=e.T.hp*BAI.ferido;
const tempoParado=()=>bai.fase!=='';
function feridoPerto(){if(bai.fase||!hist.espada||hist.trava||hist.paz||hist.chefe==='luta'||ultAtiva()||corr.on||corr.solta>0||rev.fase||pj.hp<=0||!apoiado())return null;let m=null,d=BAI.alcance;for(const e of inimigos){const a=Math.abs(e.x-pj.x);if(a<d&&alvoBainha(e)&&ferido(e)){d=a;m=e;}}return m;}
const maoLivre=()=>['livre','guarda','pose'].includes(pj.est)||pj.est==='golpe'&&pj.t>pj.golpe.prep+pj.golpe.ativo||pj.est==='iaido'&&iai.t>IAI.saca+IAI.corta+IAI.segura;
// até onde um corte que atravessa pode levar: beira do galho, limites do mapa e a igreja fechada
function ateOnde(x){if(pj.piso)x=clamp(x,pj.piso.x0+2,pj.piso.x1-2);x=limiteDoMuro(clamp(x,margem.a+22,margem.b-60));return hist.cap===1&&!hist.igreja&&pj.x<BARREIRA?Math.min(x,BARREIRA-16):x;}
function tentaBainha(){if(!(fila.lamina>0)||!maoLivre())return false;const a=feridoPerto();if(!a)return false;const f=a.x>=pj.x?1:-1,v=inimigos.filter(e=>{const d=(e.x-pj.x)*f;return alvoBainha(e)&&d>-BAI.atras&&d<BAI.alcance+20;});
  const longe=Math.max(...v.map(e=>(e.x-pj.x)*f+e.T.corpo));const x1=ateOnde(pj.x+f*(longe+BAI.sobra));
  Object.assign(bai,{fase:'prep',t:0,vit:v,x0:pj.x,x1,fim:!inimigos.some(e=>vivo(e)&&e.tipo!=='boneco'&&!(v.includes(e)&&ferido(e))&&!(hist.cap===1&&!hist.igreja&&e.x0>BARREIRA)&&Math.abs(e.x-pj.x)<GUA.raio)&&!lamentos.length});
  for(const k in fila)fila[k]=0;laminas.length=0;Object.assign(iai,{i:-1,quer:false,janela:0});pj.est='finda';pj.t=0;pj.f=f;pj.vx=0;pj.combo=-1;v.forEach((e,i)=>{e.vx=0;e.fio=[-.5,.35,-.12,.7][i%4]*(i%3===2?-1:1);e.fioT=0;});
  sfx.sacaCalma();vibra([0,.2,.5,.14]);return true;}
function zeraBainha(){for(const e of bai.vit)e.fio=null;bai.vit=[];bai.fase='';}
function passoBainha(dt){if(!bai.fase){tentaBainha();return;}bai.t+=dt;pj.imune=Math.max(pj.imune,.35);for(const k in fila)fila[k]=0;
  if(bai.fase==='prep'){pj.vx=0;if(Math.random()<dt*70){const[x,y]=ancora('s');solta(x+rand(-26,26),y+rand(-20,20),pj.f*-rand(20,70),rand(-30,10),rand(.12,.3),ROXO_A,{risco:1});}
    if(bai.t>=BAI.prep){bai.fase='corre';bai.t=0;sfx.corteV();toca('golpe',.9,.8);}return;}
  if(bai.fase==='corre'){const k=clamp(bai.t/BAI.corre,0,1);pj.x=lerp(bai.x0,bai.x1,outCubic(k));fx.ecos.push({x:pj.x,y:peY(),f:pj.f,anim:'Attack1',q:4,l:.32,L:.42});
    if(k<1)return;const xm=(bai.x0+bai.x1)/2,y=peY()-27;Object.assign(clarao,{t:.3,x:xm,y,a:-.03*pj.f});fx.lento=.16;bate(.07,4,pj.f);vibra([0,.7,.9,.12]);sfx.instante();sopraCapim(xm,200,pj.f*8);poeira(bai.x1,peY(),10,pj.f);
    for(const e of bai.vit){const Y=meioY(e);for(let i=0;i<9;i++)solta(e.x,Y+rand(-8,8),pj.f*rand(40,230),rand(-50,40),rand(.15,.4),TOM.pajau,{risco:1});}
    bai.fase='guarda';bai.t=0;comecaGuarda(bai.fim?'calma':'curta');gua.t=GUA[gua.modo].saca;gua.foi=1;return;}
  // guarda: quem manda no tempo é a mão; o clique parte todos (guardar.js)
  if(bai.fase==='guarda'&&pj.est!=='guarda')zeraBainha();}
function parteTodos(){const v=bai.vit.filter(vivo),f=pj.f;bai.vit=[];bai.fase='';let n=0;
  for(const e of v){const Y=meioY(e),mata=ferido(e);const a=e.fio*f;fere(e,{dano:mata?99:BAI.sao,dir:e.f,ang:Math.abs(e.fio),kb:0,forca:3,para:0,mudo:true});e.fio=null;
    if(!vivo(e)){n++;if(e.tipo==='lobo'||e.tipo==='penitente')Object.assign(e,{partido:true,dir:1,ang:a});else e.final=FINAL[e.tipo];e.t=0;e.vx=0;}else e.tonto=1;
    for(let i=0;i<22;i++)solta(e.x+rand(-5,5),Y+rand(-18,18),rand(-230,230),rand(-200,30),rand(.25,.8),i%3?['#4a2a66','#1c1030','#08060e']:ROXO_A,{g:380,risco:i%3?0:1,s:i%3?2:1});}
  if(!v.length)return;bai.vezes++;feito('bainha');ganhaFome('bainha',2+n);somaEstilo(24+n*16);sfx.estoura();toca('divide',.9);bate(.1,bai.fim?8:5,f);vibra([0,.9,.8,.2]);if(n>1)grito(n+' DE UMA VEZ','#d9a0ff');}
// o fio de luz no corpo de quem já foi cortado e ainda não sabe; cresce junto com a lâmina que entra
function desenhaBainha(cx){if(bai.fase==='guarda'){const C=GUA[gua.modo]||GUA.curta,k=clamp((gua.t-C.entra)/(C.para-C.entra),0,1),novo1=clamp(1-bai.t/.35,0,1);
    for(const e of bai.vit){if(!vivo(e))continue;const x=e.x-cx,y=meioY(e)-(e.voo||0)-4,l=e.T.corpo+12,a=e.fio*pj.f,p=.4+.6*Math.max(k,novo1);g.globalAlpha=p;riscoFino(x,y,a,l*(.75+.25*k),.8+k*.9,'#ffffff','#b48aff');g.globalAlpha=1;luz(x,y,10+k*16,'#b48aff',.25+k*.45);
      const s=(bai.t*1.7+e.x0)%1*2-1;R(g,x+Math.cos(a)*l*s,y+Math.sin(a)*l*s,2,1,'#ffffff');if(Math.random()<.1+k*.25)solta(e.x+Math.cos(a)*rand(-l,l),y+rand(-4,4),rand(-8,8),rand(10,40),rand(.2,.5),ROXO_A,{g:90});}return;}
  if(bai.fase==='prep'){const[x,y]=ancora('s'),k=bai.t/BAI.prep;luz(x-cx,y,12+k*22,'#c9b4ff',.8*k);riscoFino(x-cx,y,-.1*pj.f,30*k,1.6,'#ffffff','#b48aff');return;}
  const e=feridoPerto();if(!e)return;for(const q of inimigos)if(alvoBainha(q)&&ferido(q)&&Math.abs(q.x-pj.x)<BAI.alcance){const b=.5+.5*Math.sin(amb.t*6+q.x0);luz(q.x-cx,meioY(q)-(q.voo||0),16,'#b48aff',.25+.25*b);}
  const y=meioY(e)-e.T.alt-(e.voo||0)-26+Math.sin(amb.t*5);textoS(g,(pad.ativo?botao(3):'K')+(bai.vezes<4?'   CORTE FINAL':''),clamp(e.x-cx,60,W-60),y,'#ffffff',1,.5);}
