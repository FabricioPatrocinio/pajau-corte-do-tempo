// Capítulo 3, "Água clara": o único lugar onde amanheceu. Gente se banhando, o pano lavado, o anjo que desce e a estrada até a cidade.
// Do usuário: cachoeira num brejo do Piauí, dia tranquilo, som profundo; eles eram noivos e o fim veio antes. Falas são proposta.
'use strict';
const LAVA='LAVADEIRA',MENINO='MENINO',MENINA='MENINA',ANTIGO='VELHO DO BREJO';
Object.assign(CEUS,{manha:{cor:'#9cc6cc',f:0,peso:'#ffffff'},palido:{cor:'#7d8ba6',f:.8,peso:'#8f97ad'},seca:{cor:'#c79a63',f:.42,peso:'#e6d4ba'}});
LARGOS.push([10060,10700],[11640,12400]);
LUGARES.push([CAP3,'ONDE AMANHECEU'],[9880,'A CACHOEIRA'],[C3.estrada,'ESTRADA DE AREIA'],[C3.cidade,'A CIDADE ACESA']);
for(const n of['ONDE AMANHECEU','A CACHOEIRA'])LUGAR_CALMO.add(n);
ORIGEM.push(['lobo',11070],['cangaceiro',11190],['lobo',11390],['carpideira',11500],['penitente',11690],['lobo',11790],['cangaceiro',11880]);
FINAIS[3]=['A CIDADE TEM LUZ. E NÃO É VELA.'];
GATILHOS.push(
  ['c3dia',C3.ini+70,()=>{fala('É DIA.');}],
  ['c3sol',9300,()=>diz(EU,'O SOL ANDOU. SÓ AQUI.')],
  ['c3riso',9560,()=>{sfx.risada();diz(EU,'RISO DE CRIANÇA. EU TINHA ESQUECIDO ESSE SOM.');}],
  ['c3vem',9900,()=>{diz(MENINO,'MÃE! TEM UM HOMEM TODO DE PRETO!',2.6);diz(LAVA,'TÔ VENDO. NÃO CHEGA PERTO DELE.',2.6);diz(EU,'EU SÓ VIM PELA ÁGUA.',2.2);diz(LAVA,'ENTÃO ENTRA. A ÁGUA NÃO PERGUNTA NADA.',3);}],
  ['c3seca',11010,()=>diz(EU,'A LUZ VAI FICANDO PRA TRÁS.')],
  ['c3cid',C3.cidade+10,()=>diz(EU,'UMA CIDADE INTEIRA. ACESA. E NINGUÉM NA RUA.')],
  ['c3reto',11860,()=>{diz(EU,'ESSE CORTE NA PAREDE... É RETO DEMAIS.');diz(EU,'BESTA NÃO CORTA ASSIM.');}]);
DICAS.push([10040,10760,'repele','CORTE OU DEFENDA TODAS AS FLECHAS: VOCÊ SURGE ATRÁS DELE']);
const b3={pano:0,tinge:0,fase:0,depois:0,frase:0,texto:'',pluma:null,avisou:0};

// ---------- gente ----------
const PELE=[['#4a2a1c','#7a4a30','#b57a52'],['#5c3724','#935f3e','#c99468'],['#3a2117','#5f3826','#935f3e']];
const POVO=[
  {id:'lava',x:C3.pedra+8,h:44,f:1,pose:'agacha',sobre:18,pele:1,r:['#5a4a6a','#8f7f9f','#c9bdd0'],cab:'#1d1514',lenco:'#d9cdb0'},
  {id:'menino',x:10128,h:29,f:1,pose:'brinca',pele:0,r:['#4a5a3a','#7f9460','#b5c98a'],cab:'#15100f',nu:1},
  {id:'menina',x:10162,h:27,f:-1,pose:'brinca',pele:1,r:['#8a4a3a','#c97a5c','#eeb08f'],cab:'#1d1514',tranca:1},
  {id:'moca',x:10408,h:45,f:-1,pose:'cabelo',pele:2,r:['#3f5f70','#6f97a6','#b5d3d6'],cab:'#15100f',longo:1},
  {id:'pai',x:10556,h:48,f:-1,pose:'lava',pele:0,r:['#6a5a44','#a08e6c','#d6c8a2'],cab:'#15100f',nu:1},
  {id:'filho',x:10538,h:24,f:1,pose:'pe',pele:0,r:['#6a5a2a','#a3934a','#ddd08a'],cab:'#15100f',nu:1},
  {id:'velho',x:10646,h:44,f:-1,pose:'senta',sobre:23,pele:2,r:['#5c5a56','#96938a','#d2cfc2'],cab:'#d9d6cc',chapeu:1}];
const povo={est:'calma',t:0};
function zeraPovo(est='calma'){povo.est=est;povo.t=0;POVO.forEach((p,i)=>Object.assign(p,{X:p.x,ve:est==='dentro'?0:1,corre:0,esp:i*.12}));}
function passoPovo(dt){povo.t+=dt;for(const p of POVO){p.corre=0;if(povo.est==='foge'&&povo.t>p.esp){const d=C3.queda+(p.x<C3.queda?-9:9)-p.X;if(Math.abs(d)>3){p.X+=Math.sign(d)*Math.min(Math.abs(d),(p.h<32?92:112)*dt);p.corre=Math.sign(d);if(Math.random()<dt*9)ondaNaAgua(p.X,.6);}else p.ve=Math.max(0,p.ve-dt*2);}
    else if(povo.est==='volta'&&povo.t>p.esp*2){p.ve=Math.min(1,p.ve+dt*1.5);const d=(p.volta??p.x)-p.X;if(Math.abs(d)>2){p.X+=Math.sign(d)*Math.min(Math.abs(d),48*dt);p.corre=Math.sign(d);}}
    else if(povo.est==='calma'&&p.pose==='brinca'&&Math.random()<dt*2.2){const n=AGUAS[2].n;for(let i=0;i<7;i++)solta(p.X+p.f*9,n-3,p.f*rand(20,90),rand(-120,-50),rand(.35,.6),GOTA,{g:360});ondaNaAgua(p.X+p.f*14,.6);}}}
function desenhaPovo(cx,atras){for(const p of POVO){const some=p.ve<=0;if(some||p.X<cx-40||p.X>cx+W+40||(atras!==(p.X>C3.queda-34&&p.X<C3.queda+34)))continue;g.globalAlpha=p.ve;gente(Math.round(p.X-cx),Math.round(chao(p.X))+1-(p.corre||povo.est!=='calma'?0:p.sobre||0),p);g.globalAlpha=1;}}
function gente(x,y,p){const t=amb.t+p.x,f=p.corre||p.f,[s0,s1,s2]=PELE[p.pele],[r0,r1,r2]=p.r,E=p.h/46,an=p.corre?Math.sin(t*(p.h<32?15:12)):0,pose=p.corre||povo.est!=='calma'?'pe':p.pose,baixo=pose==='agacha'?13*E:pose==='senta'?15*E:0,m=(a,b,c,d,w,cor)=>linha(g,a,b,c,d,cor,Math.max(1,Math.round(w*E)));
  const qx=x,qy=y-21*E+baixo,ox=x+f*(pose==='agacha'?7+Math.sin(t*3.4)*2:pose==='lava'?4:1)*E,oy=qy-15*E,w=9*E;
  if(pose==='agacha'){m(qx,qy,qx+f*9*E,qy-1,5,r0);m(qx+f*9*E,qy-1,qx+f*5*E,y-1,4,s1);}else if(pose==='senta'){m(qx,qy,qx+f*10*E,qy,5,r1);m(qx+f*10*E,qy,qx+f*(11+Math.sin(t*1.3))*E,qy+13*E,4,s1);}
  else for(const[l,c]of[[-1,s0],[1,s1]]){const k=l*an*7*E;m(qx+l*1.6*E,qy,qx+l*2*E+k,y-1,4,c);}
  const saia=!p.nu&&pose!=='senta';for(let j=0;j<=15*E;j++){const u=j/(15*E),X=lerp(ox,qx,u),l=w*(p.nu?.84-.12*u:.82+.12*u);for(let i=-l/2;i<l/2;i++){const k=i/l*f;R(g,X+i,oy+j,1,1,p.nu?(k>.2?s2:k<-.25?s0:s1):k>.22?r2:k<-.25?r0:r1);}}
  if(saia||p.nu){const L=(saia?(pose==='agacha'?6:13):7)*E;for(let j=0;j<L;j++){const l=w*(.92+j/L*(saia?.55:.15));for(let i=-l/2;i<l/2;i++){const k=i/l*f;R(g,qx+i+an*j*.2,qy+j,1,1,k>.24?r2:k<-.2||(i+j*.3|0)%4===0?r0:r1);}}}
  const hx=ox+f*1.5*E,hy=oy-6*E,rr=4.2*E;for(let j=-rr;j<=rr;j++){const l=Math.sqrt(rr*rr-j*j)*1.75;for(let i=-l/2;i<l/2;i++)R(g,hx+i,hy+j,1,1,i*f>l*.16?s2:i*f<-l*.28?s0:s1);}
  for(let j=-rr-1;j<rr*.1;j++){const l=Math.sqrt(Math.max(0,(rr+1)**2-j*j))*1.8,c=p.lenco||p.cab;R(g,hx-l/2-(f>0?0:-l*.28),hy+j,l*(j<-rr*.2?1:.72),1,c);}
  if(p.longo)for(let i=0;i<15*E;i++)R(g,hx-f*(3+i*.28)+Math.sin(t*2+i*.3)*.8,hy-1+i,3,1,p.cab);if(p.tranca)for(let i=0;i<8;i++)R(g,hx-f*(3+(i>4?1:0)),hy+i,2,1,p.cab);
  if(p.chapeu){R(g,hx-8,hy-rr-1,16,2,'#c9b07c');R(g,hx-5,hy-rr-5,9,4,'#e0cb9a');R(g,hx-5,hy-rr-2,9,1,'#7a5a3a');}
  const mao=(ax,ay,bx,by,c)=>{m(ax,ay,(ax+bx)/2-f*1.5,(ay+by)/2+2*E,3,c);m((ax+bx)/2-f*1.5,(ay+by)/2+2*E,bx,by,3,c);};
  if(pose==='agacha'){const k=Math.sin(t*3.4)*3;mao(ox,oy+2,ox+f*(11+k)*E,qy+3*E,s0);mao(ox,oy+2,ox+f*(14+k)*E,qy+3*E,s1);for(let i=0;i<9;i++)R(g,ox+f*(9+i+k),qy+4*E+Math.sin(i+t*3)*1,1,3,i%3?'#efe8da':'#c9bfae');}
  else if(pose==='cabelo'){mao(ox,oy+2,hx-f*7,hy+3+Math.sin(t*1.6)*4,s0);mao(ox,oy+2,hx-f*6,hy-2+Math.sin(t*1.6)*4,s1);}
  else if(pose==='lava'){mao(ox,oy+2,ox+f*13,oy+13*E+Math.sin(t*3)*2,s0);mao(ox,oy+2,ox+f*15,oy+11*E+Math.sin(t*3+1)*2,s1);}
  else if(pose==='brinca'){const k=Math.max(0,Math.sin(t*2.6))*9;mao(ox,oy+2,ox+f*7,oy+10*E-k,s0);mao(ox,oy+2,ox+f*9,oy+11*E-k,s1);}
  else if(p.corre){mao(ox,oy+2,ox+an*8*E,oy+11*E,s0);mao(ox,oy+2,ox-an*8*E,oy+11*E,s1);}
  else{mao(ox,oy+2,ox-f*2*E,qy+2,s0);mao(ox,oy+2,ox+f*4*E,qy+1,s1);}}

// ---------- começo, volta e progresso ----------
const MARCOS3=[C3.ini,10190,C3.estrada+30,11450];
function comecaCap3(){fazBrejo();hist.cap=3;margem.a=C3.a;margem.b=C3.fim;limpa();bruma.k=1;zeraVisao();povoa();zeraConta();zeraChefe();zeraPovo();lamentos.length=flechas.length=0;Object.assign(hist,{cena:'livre',t:0,trava:false,espada:true,pano:true,igreja:true,luta:true,preto:0,abre:0,fim:0,res:null,entra:4.2,pontada:0,aviso:0,marco:0,nome:0,branco:0,banho:false,silencio:false,paz:false});
  Object.assign(b3,{pano:0,tinge:0,fase:0,depois:0,frase:0,pluma:null,avisou:0});for(const[id,x]of GATILHOS)capDe(x)===3?hist.visto.delete(id):hist.visto.add(id);hist.visto.add('p');for(const r of relatosDo(3))hist.lidos.delete(r[0]);feito('repele');
  clima.chuva=0;clima.raio=null;clima.trovoes.length=0;mus.trecho=Math.max(mus.trecho,11);mus.lugar=-1;brejo.luz=1;pj.x=C3.ini;cam.x=margem.a;cam.y=0;hud.lugar=-1;hud.t=9;salva();}
function continuaCap3(){const a=leSalvo()||{},e=a.e3||a;zeraAmuletos();pj.hpMax=e.hpMax||VIDA0;ult.max=e.ult||1;hist.pegos={...hist.pegos,...e.pegos};comecaCap3();}
function voltaCap3(){flechas.length=0;if(hist.chefe==='luta')return ARENA.a+90;const m=MARCOS3[hist.marco];for(const e of inimigos)if(e.tipo!=='boneco'&&e.x0>m+60)Object.assign(e,nasce(e.tipo,e.x0),{semPorta:false,porta:2});return m;}
const vaiPara=(x,v,dt)=>{const d=x-pj.x;if(Math.abs(d)<2){pj.vx=0;return true;}pj.est='livre';pj.f=Math.sign(d);pj.vx=pj.f*v;pj.x+=pj.f*Math.min(Math.abs(d),v*.35*dt);return false;};
function frase(t,d=4.6){b3.texto=t;b3.frase=d;}
function passoCap3(dt){hist.entra=Math.max(0,hist.entra-dt);b3.frase=Math.max(0,b3.frase-dt);passoPovo(dt);passoPassaros(dt);passoLamentos(dt);
  const alvo=hist.cena==='desce'||naArena()?.22:1;brejo.luz=lerp(brejo.luz,alvo,1-Math.pow(.45,dt));
  while(hist.marco<MARCOS3.length-1&&pj.x>MARCOS3[hist.marco+1]&&(hist.marco>0||hist.banho)&&(hist.marco>1||hist.chefe==='vencido')&&!emLuta())hist.marco++;
  // perto de gente ele não saca (combinado antigo do usuário)
  hist.paz=!['luta','queda','morre'].includes(hist.chefe)&&povo.est!=='dentro'&&pj.x>9960&&pj.x<10720;b3.avisou=Math.max(0,b3.avisou-dt);if(hist.paz&&(fila.golpe>0||fila.lamina>0)){fila.golpe=fila.lamina=0;if(!b3.avisou&&!legendas.length&&!balao){b3.avisou=7;fala('AQUI NÃO. TEM CRIANÇA.');}}
  if(hist.cena!=='livre')return;
  if(!hist.banho&&pj.x>=C3.pedra+30&&apoiado()&&pj.est==='livre'&&!legendas.length){Object.assign(hist,{cena:'lava',t:0,trava:true});b3.fase=0;balao=null;pj.vx=0;return;}
  if(!hist.banho&&pj.x>C3.queda+20)pj.x=C3.queda+20;
  if(hist.banho&&hist.chefe==='nada'){pj.x=clamp(pj.x,ARENA.a,ARENA.b);if(!legendas.length)b3.depois+=dt;if(b3.depois>3.5&&apoiado()&&pj.est==='livre')comecaDescida();return;}
  if(hist.chefe==='vencido'&&povo.est==='dentro'&&hist.t>1.6){povo.est='volta';povo.t=0;hist.silencio=false;}
  if(hist.chefe==='vencido'&&povo.est==='volta'&&povo.t>2.6&&!hist.visto.has('c3fim')&&!emLuta()){hist.visto.add('c3fim');diz(LAVA,'TU MATOU UM ANJO.',2.4);diz(EU,'AQUILO NÃO ERA ANJO.',2.2);diz(LAVA,'E TU? O QUE É QUE TU É?',2.6);diz(EU,'AINDA NÃO SEI.',2);diz(MENINA,'A MOÇA DO PANO FOI PRA CIDADE. FOI SOZINHA.',3.2);diz(ANTIGO,'LÁ TEM LUZ DE NOITE. LUZ QUE NÃO É VELA. NÃO VAI NÃO.',3.8);diz(EU,'ELA FOI.',1.8);}
  if(pj.x>C3.portao-30&&apoiado()&&!emLuta()&&!legendas.length)entraNaBruma(1);}
// ---------- o banho e o pano ----------
function passoCenas3(dt){const t=hist.t,uma=(id,q,f)=>{if(hist.t>=q&&!hist.visto.has(id)){hist.visto.add(id);f();}};
  if(hist.cena==='desce'){passoCap3(dt);passoDescida(dt);return true;}if(hist.cena!=='lava')return false;passoCap3(dt);
  if(b3.fase===0){if(vaiPara(C3.queda,62,dt)){b3.fase=1;hist.t=0;pj.f=1;for(const id of['l1','l2','l3','l4','l5','l6','l7','l8','l9'])hist.visto.delete(id);}return true;}
  if(b3.fase===1){pj.est='livre';pj.vx=0;if(Math.random()<dt*70){const s=Math.random()<.5?-1:1;solta(pj.x+s*rand(4,9),peY()-rand(34,52),s*rand(20,80),rand(-30,20),rand(.3,.6),GOTA,{g:420});}if(t<6&&Math.random()<dt*16)solta(pj.x+rand(-7,7),peY()-rand(4,40),rand(-5,5),rand(20,60),rand(.5,.9),['#6a4a34','#3f2c20'],{g:200,s:rand()<.4?2:1});
    uma('l1',.4,()=>{canta(0,7,1.35,.16);ondaNaAgua(pj.x,1.6);});uma('l2',2,()=>fala('ISSO...'));uma('l3',3.8,()=>fala('ISSO EU SINTO.'));if(t>7.6){b3.fase=2;}return true;}
  if(b3.fase===2){if(vaiPara(C3.lava,48,dt)){b3.fase=3;hist.t=0;pj.f=-1;pj.est='lava';pj.t=0;}return true;}
  pj.est='lava';pj.vx=0;pj.f=-1;if(t>1.6)hist.pano=false;b3.pano=smooth((t-1.2)/.8);const molha=t>2&&b3.fase===3;if(molha&&Math.random()<dt*2.4)ondaNaAgua(pj.x-22,.5);b3.tinge=lerp(b3.tinge,molha&&hist.branco<1?1:0,1-Math.pow(.5,dt));
  uma('l4',.6,()=>{diz(LAVA,'DÁ AQUI ESSE PANO, MOÇO.',2.4);diz(EU,'NÃO. ESSE EU LAVO.',2.4);diz(LAVA,'TU TÁ PURO OSSO. FAZ QUANTO TEMPO QUE TU NÃO COME?',3.4);diz(EU,'TRÊS SEMANAS.',1.8);diz(LAVA,'NINGUÉM AGUENTA ISSO, MOÇO.',2.4);diz(EU,'EU NÃO AGUENTEI.',2.6);});
  if(hist.visto.has('l4')&&!legendas.length)uma('l5',2.4,()=>{hist.t=20;som2.gota();canta(7,11,1.4,.13);fala('NÃO SAI.');});
  if(hist.visto.has('l5'))uma('l6',22.2,()=>{diz(LAVA,'SANGUE VELHO NÃO SAI COM ÁGUA.',3);diz(LAVA,'MAS OLHA A PONTA. ESSE PANO ERA BRANCO.',3.4);});
  if(hist.visto.has('l6')&&(legendas.length<2||t>28))hist.branco=Math.min(1,hist.branco+dt/4);
  if(hist.visto.has('l6')&&!legendas.length)uma('l7',0,()=>{hist.t=30;hist.pontada=1.5;sfx.pulso();fala('BRANCO.');});
  uma('l8',32.4,()=>{canta(0,15,1.2,.17);diz(LAVA,'COSTURA FINA, FEITA À MÃO. É BARRA DE VESTIDO DE NOIVA.',4);diz(LAVA,'E ESSE TEU TERNO...',2.4);diz(LAVA,'TU TÁ VESTIDO DE NOIVO, MOÇO.',3.2);diz(EU,'TINHA UM DIA MARCADO.',2.8);diz(EU,'EU NÃO LEMBRO DO ROSTO DELA. MAS LEMBRO DE TER PRESSA.',4.2);});
  if(hist.visto.has('l8')&&!legendas.length)uma('l9',0,()=>{hist.t=60;frase('O FIM VEIO ANTES',5.4);});
  if(hist.t>=60){if(hist.t>65&&!hist.visto.has('l10')){hist.visto.add('l10');diz(EU,'DE QUEM É ESSE SANGUE?',2.6);diz(LAVA,'A ÁGUA NÃO DIZ.',2.6);}
    if(hist.t>66&&!legendas.length){hist.pano=true;pj.panos=null;hist.branco=1;b3.pano=0;b3.tinge=0;hist.banho=true;hist.visto.delete('l10');Object.assign(hist,{cena:'livre',trava:false,t:0});pj.est='livre';b3.depois=0;}}
  return true;}
aoApertar.push(c=>{if(['KeyF','KeyM','KeyD','KeyA','KeyH'].includes(c)||!jogo.comecou||hist.cap!==3)return;if(['lava','desce'].includes(hist.cena)&&legendas.length&&legendas[0].t>.5)legendas.shift();});
const PANO_BRANCO=['#8b8fa0','#c4c8d4','#eceef4','#ffffff'];
// cor do pano dela num ponto u (0 no nó, 1 na ponta): depois do banho, a barra clareia e o resto continua vermelho
const tomDoPano=(u,q)=>{if(!(hist.branco>0)||hist.cap<3)return null;const lim=1-.4*hist.branco+Math.sin(q*9)*.05;return u>lim?PANO_BRANCO:u>lim-.1?['#7a3a48','#b5707c','#d9a0a8','#eec4c8']:null;};
// de perto no banho e no pano; volta a abrir quando o anjo vem
const cameraBanho=()=>hist.cap!==3?null:hist.cena==='lava'&&b3.fase>0?[0,b3.fase<3?384:336]:hist.cena==='desce'&&desc.t>DS.arma-1?[0,528]:null;
function desenhaBanho(cx){if(hist.cena!=='lava')return;const t=amb.t,x=pj.x-cx,y=peY();
  if(b3.fase===1){for(let k=0;k<30;k++){const v=230,h=58,yy=(acaso(k*3)*h+t*v)%h,o=(acaso(k*7)*2-1)*10;g.globalAlpha=.3+.4*acaso(k);R(g,x+o*(1+Math.max(0,yy-12)*.012),y-58+yy,1,5+acaso(k*5)*9,'#ffffff');}for(let k=0;k<16;k++){const a=(t*1.6+acaso(k))%1,s=k%2?1:-1;g.globalAlpha=.7*(1-a);R(g,x+s*(5+a*17),y-49+a*a*26,2,1,'#ffffff');}g.globalAlpha=1;}
  if(b3.fase>=3&&b3.pano>0){const n=AGUAS[2].n,[mx,my]=ancora('m');for(let i=0;i<34;i++){const u=i/33,X=mx-cx-4-u*30*b3.pano,Y=lerp(my,n+1,Math.min(1,u*3))+Math.sin(t*2.2-u*5)*(1+u*2.4),T=tomDoPano(u,.5)||PANO_DELA,L=5-u*1.6;for(let o=0;o<L;o++)R(g,X,Y+o,2,1,T===PANO_DELA&&naMancha(u,o/L)?MANCHA[1]:T[o<1?3:o<L-1?2:1]);}}}
// o vermelho que se solta e a correnteza leva (por cima do espelho)
function desenhaTinge(cx,cy){if(b3.tinge<.02||hist.cena!=='lava')return;const t=amb.t,y=AGUAS[2].n+cy;for(let i=0;i<90;i++){const k=(t*.11+acaso(i))%1,x=pj.x-cx-34-k*120,s=Math.sin(i*1.9+t*.6+k*7)*(3+k*9);g.globalAlpha=b3.tinge*(1-k)*.5;R(g,x,y+7+k*9+s,4+k*9,1,i%3?'#a8182c':'#d43045');}g.globalAlpha=1;}
const desenhaPovo3=cx=>{if(hist.cap===3)desenhaPovo(cx,false);};
function desenhaCap3(cx){if(hist.cap!==3)return;desenhaPovo(cx,true);}
function desenhaHud3(){if(hist.entra>0){const e=hist.entra;g.globalAlpha=clamp(e/1.6,0,1);R(g,0,0,W,H,'#05030a');g.globalAlpha=clamp(Math.min((4.2-e)*1.6,e*1.2),0,1);textoS(g,'CAPÍTULO 3',W/2,104,'#9fdccf',2,.5);textoS(g,'ÁGUA CLARA',W/2,124,'#f4f0ff',5,.5);g.globalAlpha=1;}
  if(b3.frase>0){const k=b3.frase;g.globalAlpha=clamp(Math.min((5.4-k)*.9,k),0,1);textoS(g,b3.texto,W/2,88,'#ffffff',4,.5);riscoFino(W/2,118,0,90*smooth(5.4-k),1.2,'#ffffff','#d43045');g.globalAlpha=1;}desenhaHudSerafim();}
sfx.risada=()=>{for(let k=0;k<2;k++)for(let i=0;i<5;i++)tom('triangle',640+k*130-i*26,820+k*130-i*30,.09,.035,k*.85+i*.13);};

// ---------- a cidade ----------
function sobrado(q,x,w,h,C,pe,n,k){const b=pe(x+w/2)+2;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=n((x+i)/11,j/26)*.6+n((x+i)/3,j/3)*.4,u=n((x+i)/17+k*9,j/13);R(q,x+i,b-h+j,1,1,i<3?C[0]:i>w-4?C[3]:u>.8&&j>h*.3?(j%5===0||((i+(j/5|0)%2*5)%10===0)?'#7d523a':'#a5714f'):v>.7?mistura(C[2],C[3],.4):v<.34||j>h-14&&v<.55?mistura(C[2],C[1],.4):C[2]);}
  R(q,x-4,b-h,w+8,7,C[3]);R(q,x-4,b-h,w+8,1,'#fff6de');R(q,x-2,b-h+7,w+4,2,C[0]);R(q,x,b-h*.5,w,3,C[3]);R(q,x,b-h*.5+3,w,1,C[0]);
  const n1=Math.max(2,w/44|0);for(let i=0;i<n1;i++){const X=x+(i+.5)*w/n1-9;for(const Y of[b-h+22,i===(k%n1)?null:b-h*.5+16]){if(Y===null){R(q,X-5,b-62,30,62,C[0]);R(q,X-2,b-59,24,59,'#5c4232');for(let d=0;d<24;d+=6)R(q,X-2+d,b-59,1,59,'#3a281e');continue;}R(q,X-3,Y-3,24,36,C[0]);R(q,X,Y,18,30,'#2a2420');R(q,X,Y,18,30,(i+k)%3?'#3a322a':'#ffd98a');if((i+k)%3===0)amb.luzes.push({x:X+9,y:Y+15,r:26,c:'#ffcf7a',f:1.1});R(q,X+8,Y,2,30,C[1]);R(q,X,Y+14,18,2,C[1]);R(q,X-4,Y+33,26,3,C[3]);}}}
function posteLuz(q,x,b){R(q,x-2,b-128,4,128,'#3a3632');R(q,x+1,b-128,1,128,'#8a8072');R(q,x,b-128,22,2,'#3a3632');R(q,x+16,b-126,9,4,'#fff2c0');amb.luzes.push({x:x+20,y:b-122,r:54,c:'#fff0b0',f:.3});}
function cidade3(q,pe,n,r){const A=['#6f5a46','#a58a68','#c9ae86','#ecd5ac'],B=['#5a6258','#8d9a86','#b5bfa5','#dfe3c8'],D=['#6a4a42','#a3766a','#c9988a','#eec4b0'];
  sobrado(q,11650,104,132,A,pe,n,0);sobrado(q,11772,122,176,B,pe,n,1);sobrado(q,11920,96,146,D,pe,n,2);
  // o corte reto que atravessa a parede: queimado por dentro, sem nenhuma lasca
  for(let i=0;i<150;i++){const x=11766+i,y=Math.round(pe(11830)-150+i*.46);for(let j=-3;j<=3;j++)R(q,x,y+j,1,1,Math.abs(j)<2?'#0d0a0a':Math.abs(j)<3?'#5a2c1c':'#b5653a');}
  const x=C3.portao,b=pe(x)+2;for(const s of[-1,1]){const X=x+s*58-20;for(let j=0;j<214;j++)for(let i=0;i<40;i++){const v=n((X+i)/9,j/6),junta=j%17===0||(i+(j/17|0)%2*10)%20===0;R(q,X+i,b-214+j,1,1,junta?'#7a6650':i>35?'#ecd5ac':v>.6?'#c9ae86':v<.33?'#937a5c':'#b59a74');}R(q,X-4,b-220,48,7,'#ecd5ac');R(q,X-4,b-213,48,2,'#7a6650');}
  for(let i=-38;i<=38;i++){const h=Math.sqrt(1-(i/39)**2)*34;R(q,x+i,b-214,1,50-h,'#b59a74');R(q,x+i,b-164-h,1,3,'#ecd5ac');}R(q,x-62,b-222,124,9,'#c9ae86');R(q,x-62,b-222,124,1,'#fff6de');texto(q,'SOBROU LUZ',x,b-205,'#5a4636',2,.5);
  for(const X of[11628,11764,11908,12034])posteLuz(q,X,pe(X));for(let X=C3.portao+64;X<BX+BL;X++){const h=150+n(X/30,4)*18;for(let j=0;j<h;j++){const v=n(X/9,j/6);R(q,X,pe(X)-j,1,1,j>h-3?'#ecd5ac':v>.6?'#c9ae86':'#a58a68');}}
  for(const X of[11980,12040]){const b1=pe(X);for(let k=0;k<3;k++)for(let i=0;i<4-k;i++){const a=X+i*15+k*7,y=b1-k*8;for(let j=0;j<8;j++){const l=14-Math.abs(j-3.5)*1.2;R(q,a+7-l/2,y-j,l,1,j>6?'#e6d3a8':j<2?'#6f5a46':'#b59a74');}}}}
