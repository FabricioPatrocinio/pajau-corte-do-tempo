// História, capítulo 1: "Acorda". Roteiro completo em docs/13-historia.md.
// Um gatilho = [id, x, função]. Espera a fala anterior acabar e não dispara no meio de luta. Dicas somem quando o jogador faz a ação.
'use strict';
const hist={cena:'nada',t:0,trava:false,espada:false,preto:1,visto:new Set(),checa:null,luta:false,igreja:false,fim:0,abre:0,pontada:0,pano:false,lidos:new Set(),dica:null,feitos:new Set(),aviso:0,sino:3,pegos:{patua:0,lasca:0},ganho:null,chefe:'nada',cratera:0,cap:1,marco:0,entra:0,nome:0,res:null};
const legendas=[],gritos=[];let balao=null;
function diz(quem,texto,dur){legendas.push({quem,texto,t:0,dur:dur||1.6+texto.length*.055});}
function fala(t){balao={t:0,dur:1.1+t.length*.045,texto:t};}
function grito(t,c){gritos.length=0;gritos.push({t:0,texto:t,c});}
const EU='PAJAU',VOZ='VOZ ATRÁS DA PORTA',VELHO='VELHO DA IGREJA';
// dói(t): lembrança que escapa. A tela pulsa junto, porque a dor dele é essa.
const doi=t=>{fala(t);hist.pontada=1.5;sfx.pulso();lembra();};
const GATILHOS=[
  ['pano',142,()=>doi('ESSE PANO... AINDA TEM O CHEIRO DE ALGUÉM.')],
  ['nome',ESPADA+60,()=>fala('POR QUE TEM O MEU NOME NAQUELA PEDRA?')],
  ['cafe',500,()=>doi('LEMBRO DO CHEIRO DE CAFÉ. NÃO LEMBRO DE QUEM FAZIA.')],
  ['arvore',760,()=>diz(EU,'ESSAS ÁRVORES... DÁ PRA VER LONGE LÁ DE CIMA.')],
  ['mancha',960,()=>fala('TEM UMA MANCHA NESSE PANO. NÃO É TERRA.')],
  ['falta',1180,()=>doi('NÃO SINTO FRIO. NEM FOME. SÓ FALTA.')],
  ['luz',1460,()=>diz(EU,'LUZ. TEM ALGUÉM VIVO.')],
  ['casa',1555,()=>{diz(VOZ,'VAI EMBORA! ELES SEGUEM A LUZ!');diz(EU,'ELES QUEM?');diz(VOZ,'AS BESTAS. O MUNDO ACABOU, MOÇO.');diz(VOZ,'QUEM SOBROU CORREU PRA IGREJA.');}],
  ['moco',1700,()=>doi('MOÇO. FAZ TEMPO QUE NINGUÉM ME CHAMA DE GENTE.')],
  ['sino',1900,()=>{sfx.sino();diz(EU,'UM SINO. ENTÃO AINDA TEM GENTE.');}],
  ['besta',2010,()=>{hist.trava=true;pj.vx=0;sfx.rosnado();setTimeout(()=>sfx.rosnado(),500);diz(EU,'QUE BICHO É ESSE?',1.9);fx.treme=4;hist.cena='besta';hist.t=0;}],
  ['virei',2470,()=>doi('ENTERRADO HÁ TRÊS DIAS. ENTÃO... O QUE FOI QUE EU VIREI?')],
  ['fuga',2560,()=>diz(EU,'LARGARAM TUDO. CORRERAM SEM OLHAR PRA TRÁS.')],
  ['rosto',2800,()=>doi('ALGUÉM ME ESPERAVA EM CASA. SÓ NÃO ACHO O ROSTO.')],
  ['lua',3060,()=>diz(EU,'A LUA... TEM UM CORTE. EU CONHEÇO ESSE CORTE.')]];
const viu=id=>hist.visto.has(id),emLuta=()=>inimigos.some(e=>e.tipo!=='boneco'&&vivo(e)&&Math.abs(e.x-pj.x)<210);
function passoGatilhos(){if(hist.cena!=='livre')return;
  const b=GATILHOS.find(q=>q[0]==='besta');                                // urgente: vem antes de tudo e corta a conversa
  if(!viu('besta')&&pj.x>=b[1]){for(const q of GATILHOS){hist.visto.add(q[0]);if(q===b)break;}legendas.length=0;balao=null;b[2]();return;}
  for(const[id,x,f]of GATILHOS){if(viu(id)||pj.x<x)continue;
    if(pj.x>x+420&&id!=='casa'){hist.visto.add(id);continue;}                                                                       // ficou para trás
    if(legendas.length||balao||emLuta())return;hist.visto.add(id);f();return;}}
// [x inicial, x final, id, texto, condição]
const DICAS=[
  [0,200,'anda','A  D   ANDAR'],[200,330,'espada','CHEGUE PERTO DA ESPADA'],
  [330,540,'pulo','ESPAÇO   PULAR'],[600,700,'combo','BOTÃO ESQUERDO   COMBO DE 4 CORTES'],[600,760,'violeta','BOTÃO DIREITO   SAQUES. APERTE DE NOVO NO SOM DA BAINHA'],
  [600,760,'boneco','O ESPANTALHO GUARDA ALGUMA COISA. BATA NELE'],
  [820,960,'sobe','PULE DE GALHO EM GALHO.  S   DESCE'],[1200,1440,'esquiva','SHIFT   SUMIR E SURGIR ADIANTE'],[1440,1600,'acima','W + SHIFT   SURGIR EM CIMA DELES'],[1620,1760,'ult','SEGURE  R  E SOLTE   CORTE DO TEMPO'],
  [3500,3940,'chefe','Q NA HORA CERTA DEVOLVE AS ESPADAS.  PULE O FOGO'],
  [1990,2200,'defesa','Q   DEFENDER NA HORA CERTA ABRE O CONTRA-ATAQUE'],[2120,2420,'instante','ATAQUE NO MESMO INSTANTE QUE ELES: CORTE DO INSTANTE']];
const feito=id=>hist.feitos.add(id);
function comecaHistoria(){zeraConta();Object.assign(hist,{cap:1,res:null,entra:0,nome:0,cena:'cova',t:0,trava:true,espada:false,preto:1,luta:false,igreja:false,fim:0,aviso:0,abre:0,pontada:0,pano:false});clima.raio=null;clima.trovoes.length=0;clima.prox=9;clima.chuva=1;mus.trecho=0;hist.visto.clear();hist.lidos.clear();hist.feitos.clear();legendas.length=0;balao=null;pj.x=TUMULO;pj.est='cova';pj.f=1;hud.lugar=0;hud.t=9;}
// Morreu? Volta ao último lugar seguro, com a história no ponto em que estava.
function pontoDeVolta(){if(hist.cap===2)return voltaCap2();return!hist.espada?TUMULO:hist.chefe!=='nada'?ARENA.a+36:hist.igreja?2350:viu('besta')?1960:viu('casa')?1500:ESPADA+30;}
const restam=(a,b)=>inimigos.some(e=>e.tipo!=='boneco'&&vivo(e)&&e.x0>a&&e.x0<b);
const passagemAberta=()=>hist.igreja&&hist.chefe==='vencido';
// Abertura, em segundos: raio e terra rachando → ele sobe → cai de joelhos com a dor → levanta.
const COVA={raio:3.5,racha:3.9,sobe:6,dor:8.1,raio2:9.2,levanta:11.3,pano:11.7,preso:12.7,fim:13.3};
function passoCova(dt){const t=hist.t,C=COVA,uma=(id,q,f)=>{if(t>=q&&!viu(id)){hist.visto.add(id);if(t<q+.6)f();}},x=TUMULO,y=chao(TUMULO);hist.preto=1-smooth((t-2.6)/1.3);
  hist.abre=t<C.racha?0:.35*smooth((t-C.racha)/.5)+.65*smooth((t-C.racha-.8)/1.5);pj.z=t<C.sobe?-60:-60*(1-smooth((t-C.sobe)/(C.dor-C.sobe-.2)));
  uma('c1',C.raio,()=>{raioNoCeu(true);fx.treme=3;});uma('c2',C.racha,()=>{sfx.terra();fx.treme=6;});uma('c3',C.racha+.9,()=>{sfx.parar();fx.treme=7;fx.ondas.push({x,y,r:80,l:.5,L:.5,c:'#b184ff',ach:.2});sopraCapim(x,130,6);});
  uma('c4',C.sobe,()=>sfx.terra());uma('c5',C.dor,()=>{poeira(x,y,16);fx.treme=3;doi('DÓI. MAS NÃO É NO CORPO.');});uma('c6',C.raio2,()=>{raioNoCeu();hist.pontada=1.5;sfx.pulso();});
  uma('c7',C.pano,()=>{sfx.vento();sopraCapim(x,160,7);fx.treme=1;});if(t>=C.preso&&!hist.pano){hist.pano=true;pj.panos=null;hist.pontada=1.2;sfx.pulso();}
  if(t>C.racha&&t<C.dor){fx.treme=Math.max(fx.treme,1.5);if(Math.random()<dt*(t<C.sobe?55:30))solta(x+rand(-17,17)*Math.max(.3,hist.abre),y-rand(6),rand(-55,55),rand(-170,-50),rand(.4,.9),['#a98a84','#5c3d4b','#2a1a28'],{g:420,s:rand()<.4?3:2});if(Math.random()<dt*22)solta(x+rand(-14,14),y-2,rand(-8,8),rand(-70,-25),rand(.5,1.1),['#ffffff','#b184ff','#5a2fb0'],{onda:12});}
  if(t>C.fim){hist.cena='livre';hist.trava=false;pj.est='livre';pj.z=0;hist.pano=true;hist.preto=0;hist.t=0;hist.abre=Math.max(hist.abre,.8);fala('O QUE ESTOU FAZENDO AQUI?');}}
// Pegar a espada chama três raios. O primeiro desce nela; a lâmina fica elétrica até ele abaixá-la.
const PEGA=[{t:.05,f:1},{t:.75,f:.7},{t:1.45,f:1}],pontaEspada=()=>{const m=ancora('m');return[m[0]+Math.cos(-1.25)*LAMINA*pj.f,m[1]+Math.sin(-1.25)*LAMINA];};
function passoPega(){for(const q of PEGA)if(!q.foi&&hist.t>=q.t){q.foi=true;raioNoCeu(true,true);const[x,y]=pontaEspada();fx.treme=5*q.f;sfx.trovao(q.f);fx.ondas.push({x,y,r:60*q.f,l:.35,L:.35,c:'#dfe8ff',ach:1});sopraCapim(pj.x,170,q.f*6);for(let i=0;i<22*q.f;i++){const a=rand(TAU),v=rand(60,280);solta(x,y,Math.cos(a)*v,Math.sin(a)*v,rand(.2,.6),['#ffffff','#b9c4ff','#6a4fe0'],{g:200,risco:1,a:.94});}}
  if(Math.random()<.5){const m=ancora('m'),[x,y]=pontaEspada(),k=rand();solta(lerp(m[0],x,k),lerp(m[1],y,k),rand(-40,40),rand(-50,20),rand(.1,.3),['#ffffff','#8fb4ff'],{risco:1});}}
function desenhaPega(cx){if(hist.cena!=='pega')return;const[X,y]=pontaEspada(),x=X-cx,m=ancora('m');for(const q of PEGA){const k=(hist.t-q.t)/.2;if(k<0||k>1)continue;for(const[d,c]of[[2,'#5a3fd0'],[-2,'#5a3fd0'],[1,'#b9c4ff'],[0,'#ffffff']])raio(x+d*6+30,-TOPO,x+d*.5,y,c,16);luz(x,y,70,'#8f9cff',1-k);luz(x,y+30,120,'#4a3fc0',(1-k)*.8);}
  for(let i=0;i<2;i++)raio(m[0]-cx,m[1],x,y,i?'#8fb4ff':'#ffffff',8);luz(x,y+26,44,'#6f7dff',.5+.2*Math.sin(hist.t*50));}
// O pano que ela deixou: preso na lápide, o vento o leva até a mão dele.
function desenhaPanoDela(cx){if(hist.pano)return;const t=amb.t,C=COVA,k=hist.cena==='cova'?smooth((hist.t-C.pano)/(C.preso-C.pano)):0,lx=TUMULO-30,ly=chao(TUMULO)-30,p=noPano(),x0=lerp(lx,p[0],k)+Math.sin(k*Math.PI)*-16-cx,y0=lerp(ly,p[1],k)-Math.sin(k*Math.PI)*34;
  luz(x0,y0+6,16,'#e0283f',.35);for(let i=0;i<24;i++){const u=i/23,v=lerp(.25,.95,k),x=x0+(k>0?-1:-.35)*i*v*1.1-Math.sin(t*3-i*.35)*u*3,y=y0+i*lerp(.85,.25,k)+Math.sin(t*(4+k*6)-i*.45)*u*(2+k*4);R(g,x-1,y-1,5,5,'#06070f');}
  for(let i=0;i<24;i++){const u=i/23,v=lerp(.25,.95,k),x=x0+(k>0?-1:-.35)*i*v*1.1-Math.sin(t*3-i*.35)*u*3,y=y0+i*lerp(.85,.25,k)+Math.sin(t*(4+k*6)-i*.45)*u*(2+k*4),d=Math.sin(i*.6-t*5);const m=naMancha(u,i%3/3);R(g,x,y,3,3,m?MANCHA[0]:d>.3?PANO_DELA[2]:PANO_DELA[1]);R(g,x,y,2,1,m?MANCHA[1]:d>.6?PANO_DELA[3]:PANO_DELA[2]);}
  if(!k){R(g,x0-5,y0-1,10,3,PANO_DELA[1]);R(g,x0-5,y0-1,10,1,PANO_DELA[2]);}}
// moldura escura que aperta e solta com a dor
function desenhaPontada(){if(hist.pontada<=0||!jogo.comecou)return;const k=hist.pontada/1.5,b=k*(.55+.45*Math.sin(k*18));g.globalAlpha=clamp(b,0,1);g.drawImage(amb.vinheta,0,0);g.drawImage(amb.vinheta,0,0);g.globalAlpha=1;}
function passoHistoria(dt){hist.t+=dt;hist.aviso=Math.max(0,hist.aviso-dt);hist.pontada=Math.max(0,hist.pontada-dt);
  if(legendas.length){legendas[0].t+=dt;if(legendas[0].t>legendas[0].dur)legendas.shift();}if(balao&&(balao.t+=dt)>balao.dur)balao=null;if(gritos.length&&(gritos[0].t+=dt)>1.5)gritos.shift();if(hist.ganho&&(hist.ganho.t+=dt)>3)hist.ganho=null;
  if(hist.cena==='cova'){passoCova(dt);return;}
  hist.abre=lerp(hist.abre,.55,1-Math.pow(.25,dt));
  if(hist.cena==='besta'&&hist.t>2){hist.cena='livre';hist.trava=false;hist.luta=true;}
  if(hist.cena==='pega'){pj.anim='Attack2';passoPega();if(hist.t>2.5){hist.cena='livre';hist.trava=false;pj.est='livre';}return;}
  if(hist.cena==='fim'){hist.fim+=dt;return;}passoConta(dt);hist.nome=Math.max(0,hist.nome-dt);
  if(hist.cap===2){if(passoCenas2(dt))return;passoCap2(dt);if(hist.cena!=='livre')return;}
  if(hist.cena==='queda'){passoQueda(dt);return;}if(hist.cena==='apaga'){passoPose(chefe.e,dt);passoEspadas(dt);passoApaga(dt);return;}
  if(naArena())pj.x=clamp(pj.x,ARENA.a,ARENA.b);
  if(hist.igreja&&hist.chefe==='nada'&&pj.x>ARENA.a-20){if(restam(2420,MUNDO)){pj.x=ARENA.a-20;if(!hist.aviso){hist.aviso=5;fala('AINDA TEM BESTA NA ESTRADA. NÃO DEIXO NENHUMA.');}}
    else if(pj.x>=ARENA.gatilho&&apoiado()&&pj.est==='livre'&&!laminas.length&&!selo){hist.chefe=hist.cena='queda';hist.t=0;hist.trava=true;pj.vx=0;pj.f=1;legendas.length=0;balao=null;chefe.feitos.clear();return;}}
  if(!hist.espada){if(Math.abs(pj.x-ESPADA)<13&&pj.z<=0){hist.espada=true;hist.cena='pega';hist.t=0;hist.trava=true;pj.vx=0;pj.est='pega';pj.f=1;feito('espada');for(const q of PEGA)q.foi=false;toca('saque',.9);sfx.instante();fx.treme=5;fx.lento=.4;fx.ondas.push({x:ESPADA,y:chao(ESPADA)-20,r:90,l:.6,L:.6,c:'#cfe2ff',ach:.5});sopraCapim(ESPADA,150,6);for(let i=0;i<40;i++){const a=rand(TAU);solta(ESPADA,chao(ESPADA)-30,Math.cos(a)*rand(40,230),Math.sin(a)*rand(40,230),rand(.3,.9),TOM.pajau,{risco:1,a:.95});}fala('ESSA ESPADA... ELA ME CONHECE.');}
    else if(pj.x>ESPADA+44){pj.x=ESPADA+44;if(!hist.aviso){hist.aviso=4;fala('AQUELE BRILHO... NÃO POSSO DEIXAR.');}}}
  passoGatilhos();
  if(viu('besta')&&!hist.igreja){if(pj.x>BARREIRA-14){pj.x=BARREIRA-14;if(!hist.aviso){hist.aviso=5;fala('AS SOMBRAS FECHARAM O CAMINHO.');}}
    if(hist.luta&&!restam(2000,BARREIRA)){hist.igreja=true;sfx.estoura();sfx.sino();diz(VELHO,'PAROU... VOCÊ MATOU ELES?');diz(VELHO,'ESPERA, MEU FILHO. EU CONHEÇO ESSE ROSTO.');diz(VELHO,'EU MESMO TE ENTERREI, TRÊS DIAS ATRÁS.',4);diz(EU,'ENTÃO QUEM FOI QUE ME ACORDOU?');diz(VELHO,'ESSE PANO NA TUA BAINHA... ONDE VOCÊ ACHOU?');diz(EU,'TAVA NA MINHA PEDRA.');diz(VELHO,'TINHA UMA MOÇA NO TEU ENTERRO. FICOU LONGE, NÃO FALOU COM NINGUÉM.',4.5);diz(VELHO,'O PANO ERA PARECIDO. MAS NÃO TINHA ESSA MANCHA.',4);diz(EU,'QUEM ERA ELA?',1.8);diz(VELHO,'NINGUÉM AQUI SABE. E NINGUÉM VIU DEPOIS.',3.6);diz(VELHO,'ELES SAEM DE UM BURACO NO FIM DA ESTRADA. A BOCA DO TEMPO.',4.5);}}
  for(const r of RELATOS){if(hist.lidos.has(r[0]))continue;if(Math.abs(pj.x-r[0])<15&&Math.abs(pj.z-r[1])<26){hist.lidos.add(r[0]);sfx.papel();diz('RELATO '+hist.lidos.size+'/'+RELATOS.length,r[2],4.5);somaEstilo(20);}}
  if(hist.cap===1&&passagemAberta()){if(!hist.visto.has('p')){hist.visto.add('p');sfx.parar();sfx.sino();diz(EU,'A BOCA ABRIU.');diz(EU,'O PANO... TÁ PUXANDO PRA LÁ.');}if(Math.abs(pj.x-TX)<10&&pj.z<=0){hist.cena='fim';hist.trava=true;hist.fim=0;pj.vx=0;sfx.estoura();fechaCapitulo();}}
  if(hist.cena==='livre'&&viu('sino')&&!hist.igreja){hist.sino-=dt;if(hist.sino<0){hist.sino=11;sfx.sino();}}
  if(Math.abs(pj.vx)>60&&hist.t>3)feito('anda');if(!pj.piso&&pj.z>20)feito('pulo');if(pj.piso&&pj.z>70)feito('sobe');if(pj.est==='esquiva')feito('esquiva');if(pj.combo===3)feito('combo');if(ult.fase==='corte')feito('ult');if(pj.contra>0)feito('defesa');if(clarao.t>0)feito('instante');
  hist.dica=null;for(const d of DICAS)if(pj.x>=d[0]&&pj.x<d[1]&&!hist.feitos.has(d[2])){hist.dica=textoDica(d);break;}}
function desenhaHistoriaMundo(cx){const t=amb.t;desenhaPanoDela(cx);desenhaPega(cx);
  if(!hist.espada){const x=ESPADA-cx,y=chao(ESPADA);luz(x,y-30,40+Math.sin(t*2)*4,'#4a6cff',.55);lamina(x,y-56,Math.PI/2,58);const k=(t*.6)%1;riscoFino(x,y-45+k*42,0,5*(1-k),1,'#ffffff','#9fc0ff');if(Math.random()<.12)solta(ESPADA+rand(-9,9),y-rand(50),0,rand(-26,-8),rand(.6,1.1),['#dfe8ff','#7d6cff','#2b2560'],{});}
  for(const r of RELATOS){if(hist.lidos.has(r[0]))continue;const x=r[0]-cx,y=chao(r[0])-r[1]-9+Math.sin(t*2+r[0])*1.5;if(x<-20||x>W+20)continue;luz(x,y,15,'#ffb45e',.6);R(g,x-4,y-5,8,9,'#e8dcc4');R(g,x-4,y-5,8,1,'#fff6de');for(const j of[-2,0,2])R(g,x-3,y+j,5,1,'#8a6f5c');}
  for(const f of frutos){if(f.espera>0)continue;const x=f.x-cx,y=chao(f.x)-f.z-9+Math.sin(t*2.2+f.x)*1.6,v=f.tipo==='vida';if(x<-20||x>W+20)continue;luz(x,y,13,v?'#ff5a3a':'#8a5cff',.55);R(g,x-1,y-7,2,3,'#7d5a4b');for(const[a,b]of[[-4,-3],[1,-4],[-2,1]]){R(g,x+a,y+b,4,4,v?'#8f2a2a':'#4a2f8f');R(g,x+a+1,y+b,2,2,v?'#ff8a5c':'#b99aff');R(g,x+a+1,y+b,1,1,'#ffffff');}}
  if(viu('besta')&&!hist.igreja){const x=BARREIRA-cx;if(x<W+40)for(let j=0;j<46;j++){const y=chao(BARREIRA)-j*4,s=Math.sin(t*2.4+j*.5)*7;R(g,x-9+s,y,18+Math.sin(t*3+j)*5,4,j%2?'#0b0711':'#1a1030');if(j%4===0)R(g,x+s*1.4,y,2,1,'#8a5cff');}}
  if(passagemAberta()){const x=TX-cx,y=chao(TX);luz(x,y-40,90+Math.sin(t*3)*6,'#8a4dff',.9);for(let i=0;i<5;i++){const a=t*1.4+i*1.26;raio(x,y-40,x+Math.cos(a)*42,y-40+Math.sin(a)*38,'#d9a0ff');}}}
const frutos=FRUTOS.map(([x,tipo,z])=>({x,tipo,z,espera:0}));
function passoFrutos(dt){for(const f of frutos){if(f.espera>0){f.espera-=dt;continue;}if(Math.abs(pj.x-f.x)>15||Math.abs(pj.z-f.z-4)>26||pj.hp<=0)continue;
  if(f.tipo==='vida'){if(pj.hp>=pj.hpMax)continue;pj.hp=Math.min(pj.hpMax,pj.hp+2);}else{if(pj.guarda>=4&&ult.cd<=0)continue;pj.guarda=4;ult.cd=0;}
  f.espera=15;sfx.fruto();const c=f.tipo==='vida'?['#ffd0b0','#ff5a3a','#5c0f22']:['#efe0ff','#8a5cff','#2c1850'];for(let i=0;i<18;i++){const a=i/18*TAU;solta(pj.x,chao(pj.x)-pj.z-24,Math.cos(a)*70,Math.sin(a)*70,.5,c,{a:.93,s:2});}}}
function quebra(t,max){const l=[''];for(const p of t.split(' ')){if((l[l.length-1]+' '+p).length>max)l.push(p);else l[l.length-1]+=(l[l.length-1]?' ':'')+p;}return l;}
function desenhaHistoriaTela(cx,cy){const e=LB/visao.vw;                        // da vista do mundo para a tela base
  if(hist.cena==='cova'&&hist.preto>0){g.globalAlpha=hist.preto;R(g,0,0,W,H,'#030208');g.globalAlpha=1;const t=hist.t;g.globalAlpha=clamp(Math.min(t*1.5,(3.4-t)*2),0,1);textoS(g,'A NOITE CAIU E NÃO SAIU MAIS.',W/2,118,'#b7a8ef',2,.5);textoS(g,'O MUNDO ACABOU FUGINDO.',W/2,138,'#7a6fa8',2,.5);g.globalAlpha=1;}
  if(balao&&pj.hp>0&&!ultAtiva()){const n=balao.texto.slice(0,balao.t*34|0),px=(pj.x-cx)*e,x=clamp(px,larg(balao.texto)/2+10,W-larg(balao.texto)/2-10),y=Math.max(50,(peY()-cy-54)*e-18);g.globalAlpha=Math.min(1,(balao.dur-balao.t)*4);const l=larg(balao.texto),v=larg(n)+10;R(g,x-l/2-5,y-4,v,13,'#07050d');R(g,x-l/2-5,y+9,v,1,'#8f7dff');R(g,clamp(px,x-l/2,x+l/2)-1,y+10,3,2,'#8f7dff');texto(g,n,x-l/2,y,'#f4f0ff');g.globalAlpha=1;}
  if(gritos.length){const q=gritos[0],k=outCubic(q.t/.18);g.globalAlpha=Math.min(1,(1.5-q.t)*3);textoS(g,q.texto,W/2,62,q.c,k<1?3:2,.5);const w=larg(q.texto,2)/2+18;riscoFino(W/2,78,0,w*k,1,'#ffffff',q.c);g.globalAlpha=1;}
  if(hist.ganho){const q=hist.ganho;g.globalAlpha=clamp(Math.min(q.t*4,(3-q.t)*2),0,1);textoS(g,q.texto,W/2,86,'#f4f0ff',1,.5);g.globalAlpha=1;}
  if(legendas.length){const l=legendas[0],ls=quebra(l.texto,54),y=H-13-ls.length*14;g.globalAlpha=Math.min(1,l.t*5,(l.dur-l.t)*5)*.86;R(g,0,y-14,W,ls.length*14+27,'#05030a');g.globalAlpha=Math.min(1,l.t*5,(l.dur-l.t)*5);textoS(g,l.quem,W/2,y-10,l.quem===EU?'#9fc0ff':'#ffb45e',1,.5);let n=l.t*40|0;ls.forEach((s,i)=>{textoS(g,s.slice(0,Math.max(0,n)),W/2-larg(s,2)/2,y+3+i*14,'#f4f0ff',2);n-=s.length;});g.globalAlpha=1;}
  else if(hist.dica&&!hist.trava){const w=larg(hist.dica)+18,y=H-27;g.globalAlpha=.8;R(g,W/2-w/2,y-5,w,15,'#07050d');g.globalAlpha=1;R(g,W/2-w/2,y-5,1,15,'#8f7dff');R(g,W/2+w/2,y-5,1,15,'#8f7dff');texto(g,hist.dica,W/2,y,'#efe8ff',1,.5);}
  if(hist.cena==='fim')desenhaFimCapitulo();}
