// História, capítulo 1: "Acorda". Roteiro completo em docs/13-historia.md.
// Um gatilho = [id, x, função]. Espera a fala anterior acabar e não dispara no meio de luta. Dicas somem quando o jogador faz a ação.
'use strict';
const hist={cena:'nada',t:0,trava:false,espada:false,preto:1,visto:new Set(),checa:null,luta:false,igreja:false,fim:0,abre:0,pontada:0,pano:false,lidos:new Set(),dica:null,feitos:new Set(),aviso:0,sino:3,pegos:{patua:0,lasca:0},ganho:null,chefe:'nada',cratera:0,cap:1,marco:0,entra:0,nome:0,res:null,falou:0,branco:0,banho:false,silencio:false,paz:false};
const legendas=[],gritos=[];let balao=null;
function diz(quem,texto,dur){legendas.push({quem,texto,t:0,dur:dur||1.6+texto.length*.055});}
function fala(t){balao={t:0,dur:1.1+t.length*.045,texto:t};}
function grito(t,c){gritos.length=0;gritos.push({t:0,texto:t,c});}
const EU='PAJAU',VOZ='VOZ ATRÁS DA PORTA',VELHO='VELHO DA IGREJA';
// dói(t): lembrança que escapa. A tela pulsa junto, porque a dor dele é essa.
const doi=t=>{fala(t);hist.pontada=1.5;sfx.pulso();lembra();};
const GATILHOS=[
  ['pano',ESPADA+26,()=>doi('ESSE PANO... TEM O CHEIRO DE ALGUÉM.')],
  ['nome',ESPADA+140,()=>fala('O NOME NA CRUZ É O MEU.')],
  ['cafe',500,()=>doi('LEMBRO DO CHEIRO DE CAFÉ. NÃO LEMBRO DE QUEM FAZIA.')],
  ['arvore',760,()=>diz(EU,'LÁ DE CIMA DÁ PRA VER MAIS LONGE.')],
  ['mancha',960,()=>fala('TEM UMA MANCHA NO PANO. NÃO É TERRA.')],
  ['falta',1180,()=>doi('NÃO SINTO FRIO. NEM FOME.')],
  ['osso',1340,()=>diz(EU,'MINHAS MÃOS SÃO SÓ OSSO.')],
  ['luz',1460,()=>diz(EU,'TEM ALGUÉM ALI.')],
  ['casa',1555,()=>{diz(VOZ,'VAI EMBORA! ELES VÊM ATRÁS DA LUZ!');diz(VOZ,'OS MONSTROS TOMARAM TUDO.');diz(VOZ,'QUEM ESCAPOU FOI PRA IGREJA.');}],
  ['sino',1900,()=>{sfx.sino();diz(EU,'A IGREJA É PRA LÁ.');}],
  ['besta',2010,()=>{hist.trava=true;pj.vx=0;sfx.rosnado();setTimeout(()=>sfx.rosnado(),500);fx.treme=4;hist.cena='besta';hist.t=0;}],
  ['virei',2470,()=>doi('TRÊS SEMANAS ENTERRADO. COMO EU ESTOU VIVO?')],
  ['rosto',2800,()=>doi('ELA ME CONHECIA. POR QUE EU NÃO LEMBRO DELA?')],
  ['lua',3060,()=>diz(EU,'A LUA ESTÁ CORTADA.')]];
// Conversa e luta não se misturam (pedido do usuário): com besta em cima a fala espera, e volta do começo da frase quando a luta acaba.
const conversaEspera=()=>legendas.length>0&&hist.cena==='livre'&&emLuta();
const CENA_DE_FALA=['besta','velho','porta','cabra','amem','lava','desce','come','ergue'],emConversa=()=>CENA_DE_FALA.includes(hist.cena);
const viu=id=>hist.visto.has(id),emLuta=()=>inimigos.some(e=>e.tipo!=='boneco'&&vivo(e)&&Math.abs(e.x-pj.x)<210);
function passoGatilhos(){if(hist.cena!=='livre')return;
  const b=GATILHOS.find(q=>q[0]==='besta');                                // urgente: vem antes de tudo e corta a conversa
  if(!viu('besta')&&pj.x>=b[1]){for(const q of GATILHOS){hist.visto.add(q[0]);if(q===b)break;}legendas.length=0;balao=null;b[2]();return;}
  for(const[id,x,f]of GATILHOS){if(viu(id)||pj.x<x)continue;
    if(pj.x>x+420&&id!=='casa'){hist.visto.add(id);continue;}                                                                       // ficou para trás
    if(legendas.length||balao||emLuta())return;hist.visto.add(id);f();return;}}
// [x inicial, x final, id, texto, condição]
const DICAS=[
  [0,330,'espada','CHEGUE PERTO DA ESPADA'],
  [330,540,'pulo','ESPAÇO   PULAR'],[600,700,'combo','J OU BOTÃO ESQUERDO   COMBO DE 4 CORTES'],[600,760,'violeta','K OU BOTÃO DIREITO   SAQUES. APERTE DE NOVO NO SOM DA BAINHA'],
  [600,760,'boneco','O ESPANTALHO GUARDA ALGUMA COISA. BATA NELE'],
  [820,960,'sobe','PULE DE GALHO EM GALHO.  S   DESCE'],[1200,1440,'esquiva','L OU SHIFT   SUMIR E SURGIR ADIANTE'],[1440,1600,'acima','W + L OU W + SHIFT   SURGIR EM CIMA DELES'],[1620,1760,'ult','SEGURE  R  E SOLTE   CORTE DO TEMPO'],
  [3500,3940,'chefe','Q NA HORA CERTA DEVOLVE AS ESPADAS.  PULE O FOGO'],
  [1990,2200,'defesa','Q   DEFENDER NA HORA CERTA ABRE O CONTRA-ATAQUE'],[2430,2900,'avanco','SEGURE  K  E SOLTE   ATRAVESSAR TODOS'],[2120,2420,'instante','ATAQUE NO MESMO INSTANTE QUE ELES: CORTE DO INSTANTE']];
const feito=id=>hist.feitos.add(id);
function comecaHistoria(){zeraConta();Object.assign(hist,{branco:0,banho:false,silencio:false,paz:false,cap:1,res:null,entra:0,nome:0,cena:'cova',t:0,trava:true,espada:false,preto:1,luta:false,igreja:false,fim:0,aviso:0,abre:0,pontada:0,pano:false});clima.raio=null;clima.trovoes.length=0;clima.prox=9;clima.chuva=1;mus.trecho=0;hist.visto.clear();hist.lidos.clear();hist.feitos.clear();legendas.length=0;balao=null;pj.x=TUMULO;pj.est='cova';pj.f=1;hud.lugar=0;hud.t=9;comecaAbertura();}
// Morreu? Volta ao último lugar seguro, com a história no ponto em que estava.
function pontoDeVolta(){if(hist.cap===2)return voltaCap2();if(hist.cap===3)return voltaCap3();if(hist.cap===4)return voltaCap4();if(hist.cap===5)return voltaCap5();return!hist.espada?TUMULO:hist.chefe!=='nada'?ARENA.a+36:hist.igreja?2350:viu('besta')?1960:viu('casa')?1500:ESPADA+30;}
const restam=(a,b)=>inimigos.some(e=>e.tipo!=='boneco'&&vivo(e)&&e.x0>a&&e.x0<b);
const passagemAberta=()=>hist.igreja&&hist.chefe==='vencido';
// Ele se apoia na espada, respira, e só então a arranca.
function arranca(){hist.espada=true;hist.pano=true;pj.panos=null;hist.t=0;feito('espada');for(const q of PEGA)q.foi=false;toca('saque',.9);sfx.instante();fx.treme=5;fx.lento=.4;fx.ondas.push({x:ESPADA,y:chao(ESPADA)-20,r:90,l:.6,L:.6,c:'#cfe2ff',ach:.5});sopraCapim(ESPADA,150,6);for(let i=0;i<40;i++){const a=rand(TAU);solta(ESPADA,chao(ESPADA)-30,Math.cos(a)*rand(40,230),Math.sin(a)*rand(40,230),rand(.3,.9),TOM.pajau,{risco:1,a:.95});}fala('ESSA ESPADA... ELA ME CONHECE.');}
// Pegar a espada chama três raios. O primeiro desce nela; a lâmina fica elétrica até ele abaixá-la.
const PEGA=[{t:.05,f:1},{t:.75,f:.7},{t:1.45,f:1}],pontaEspada=()=>{const m=ancora('m');return[m[0]+Math.cos(-1.25)*LAMINA*pj.f,m[1]+Math.sin(-1.25)*LAMINA];};
function passoPega(){for(const q of PEGA)if(!q.foi&&hist.t>=q.t){q.foi=true;raioNoCeu(true,true);const[x,y]=pontaEspada();fx.treme=5*q.f;sfx.trovao(q.f);fx.ondas.push({x,y,r:60*q.f,l:.35,L:.35,c:'#dfe8ff',ach:1});sopraCapim(pj.x,170,q.f*6);for(let i=0;i<22*q.f;i++){const a=rand(TAU),v=rand(60,280);solta(x,y,Math.cos(a)*v,Math.sin(a)*v,rand(.2,.6),['#ffffff','#b9c4ff','#6a4fe0'],{g:200,risco:1,a:.94});}}
  if(Math.random()<.5){const m=ancora('m'),[x,y]=pontaEspada(),k=rand();solta(lerp(m[0],x,k),lerp(m[1],y,k),rand(-40,40),rand(-50,20),rand(.1,.3),['#ffffff','#8fb4ff'],{risco:1});}}
function desenhaPega(cx){if(hist.cena!=='pega'||!hist.espada)return;const[X,y]=pontaEspada(),x=X-cx,m=ancora('m');for(const q of PEGA){const k=(hist.t-q.t)/.2;if(k<0||k>1)continue;for(const[d,c]of[[2,'#5a3fd0'],[-2,'#5a3fd0'],[1,'#b9c4ff'],[0,'#ffffff']])raio(x+d*6+30,-TOPO,x+d*.5,y,c,16);luz(x,y,70,'#8f9cff',1-k);luz(x,y+30,120,'#4a3fc0',(1-k)*.8);}
  for(let i=0;i<2;i++)raio(m[0]-cx,m[1],x,y,i?'#8fb4ff':'#ffffff',8);luz(x,y+26,44,'#6f7dff',.5+.2*Math.sin(hist.t*50));}
// O pano que ela deixou: preso na lápide, o vento o leva até a espada. ab.voo = 0 na pedra, 1 no cabo.
function desenhaPanoDela(cx){if(hist.pano||hist.cap!==1)return;const t=amb.t,k=ab.voo,lx=TUMULO-22,ly=chao(TUMULO)-24,p=CABO_NO_CHAO(),cai=smooth((k-.8)/.2),solto=Math.sin(k*Math.PI),x0=lerp(lx,p[0],Math.min(1,k/.86))-cx,y0=lerp(ly,p[1],k)-solto*52*(1-cai*.3)+Math.sin(k*13)*5*solto;
  const N=52,deita=k>0&&k<1?solto:0,pt=i=>{const u=i/N,o=Math.sin(t*(2.6+deita*4)-i*.17)*u*(1.6+deita*3);return[x0-i*.5*lerp(.22,.95,deita)+o*lerp(1,.2,deita),y0+i*.5*lerp(.96,.28,deita)+o*lerp(.15,1,deita),lerp(3.4,5.4,Math.sin(u*2.2))*(u>.86?1-(u-.86)*(2.2+Math.sin(i*2.3)):1)];};       // fino no nó, largo no meio, ponta rasgada
  luz(x0,y0+6,14,'#e0283f',.22);for(let i=0;i<N;i++){const[x,y,w]=pt(i);g.fillStyle='#1a060e';if(deita>.5)g.fillRect(Math.round(x*2)/2-.5,Math.round((y-w/2)*2)/2-.5,1.5,w+1);else g.fillRect(Math.round((x-w/2)*2)/2-.5,Math.round(y*2)/2-.5,w+1,1.5);}
  for(let i=0;i<N;i++){const[x,y,w]=pt(i),u=i/N;for(let j=0;j<w*2;j++){const v=j/(w*2),d=Math.sin(v*7+i*.16-t*2.4)+Math.sin(v*3.1-i*.05),m=naMancha(u,v),c=m?MANCHA[d>0?1:0]:d>1?PANO_DELA[3]:d>.1?PANO_DELA[2]:PANO_DELA[1];g.fillStyle=c;if(deita>.5)g.fillRect(Math.round(x*2)/2,Math.round((y-w/2)*2)/2+j/2,.5,.5);else g.fillRect(Math.round((x-w/2)*2)/2+j/2,Math.round(y*2)/2,.5,.5);}}
  g.fillStyle=PANO_DELA[1];g.fillRect(Math.round(x0*2)/2-2.5,Math.round(y0*2)/2-1.5,5,2.5);g.fillStyle=PANO_DELA[3];g.fillRect(Math.round(x0*2)/2-2.5,Math.round(y0*2)/2-1.5,5,.5);}
// moldura escura que aperta e solta com a dor
function desenhaPontada(){if(hist.pontada<=0||!jogo.comecou)return;const k=hist.pontada/1.5,b=k*(.55+.45*Math.sin(k*18));g.globalAlpha=clamp(b,0,1);g.drawImage(amb.vinheta,0,0);g.drawImage(amb.vinheta,0,0);g.globalAlpha=1;}
function passoHistoria(dt){hist.t+=dt;hist.aviso=Math.max(0,hist.aviso-dt);hist.pontada=Math.max(0,hist.pontada-dt);
  if(conversaEspera()){legendas[0].t=0;hist.falou=.7;}else if(hist.falou>0)hist.falou-=dt;else if(legendas.length){legendas[0].t+=dt;if(legendas[0].t>legendas[0].dur)legendas.shift();}if(balao&&(balao.t+=dt)>balao.dur)balao=null;if(gritos.length&&(gritos[0].t+=dt)>1.5)gritos.shift();if(hist.ganho&&(hist.ganho.t+=dt)>3)hist.ganho=null;
  if(hist.cena==='cova'){passoAbertura(dt);return;}
  if(hist.espada&&hist.cena!=='pega')hist.abre=lerp(hist.abre,.55,1-Math.pow(.25,dt));
  if(hist.cena==='velho'){pj.vx=0;if(!legendas.length){hist.cena='livre';hist.trava=false;}return;}
  if(hist.cena==='besta'&&hist.t>2){hist.cena='livre';hist.trava=false;hist.luta=true;}
  if(hist.cena==='pega'){if(!hist.espada){if(hist.t>=0)arranca();return;}passoPega();if(hist.t>2.5){hist.cena='livre';hist.trava=false;pj.est='livre';fala('O QUE ESTOU FAZENDO AQUI?');}return;}
  if(hist.cena==='fim'){hist.fim+=dt;return;}if(hist.cena==='bruma'){passoNaBruma(dt);return;}passoConta(dt);hist.nome=Math.max(0,hist.nome-dt);
  if(hist.cap===2&&hist.cena!=='apaga'){if(passoCenas2(dt))return;passoCap2(dt);if(hist.cena!=='livre')return;}
  if(hist.cap===4&&hist.cena!=='apaga'){if(passoCenas4(dt))return;passoCap4(dt);if(hist.cena!=='livre')return;}
  if(hist.cap===5&&hist.cena!=='apaga'){if(passoCenas5(dt))return;passoCap5(dt);if(hist.cena!=='livre')return;}
  if(hist.cap===3&&hist.cena!=='apaga'){if(passoCenas3(dt))return;passoCap3(dt);if(hist.cena!=='livre')return;}
  if(hist.cena==='queda'){passoQueda(dt);return;}if(hist.cena==='apaga'){passoPose(chefe.e,dt);passoEspadas(dt);passoApaga(dt);return;}
  if(naArena())pj.x=clamp(pj.x,ARENA.a,ARENA.b);
  if(hist.cap===1&&hist.igreja&&hist.chefe==='nada'&&pj.x>ARENA.a-20){if(restam(2420,MUNDO)){pj.x=ARENA.a-20;if(!hist.aviso){hist.aviso=5;fala('AINDA TEM MONSTRO NA ESTRADA.');}}
    else if(pj.x>=ARENA.gatilho&&apoiado()&&pj.est==='livre'&&!laminas.length&&!selo){hist.chefe=hist.cena='queda';hist.t=0;hist.trava=true;pj.vx=0;pj.f=1;legendas.length=0;balao=null;chefe.feitos.clear();return;}}
  if(!hist.espada){if(pj.x>ESPADA-15&&pj.z<=0){hist.cena='pega';hist.t=-3.6;hist.trava=true;pj.vx=0;pj.est='pega';pj.f=1;pj.x=ESPADA-12;som2.folego(.8);canta(11,14,1.1,.14);fala('VOCÊ FICOU.');}
    else if(pj.x>ESPADA+44){pj.x=ESPADA+44;if(!hist.aviso){hist.aviso=4;fala('A ESPADA. NÃO VOU SEM ELA.');}}}
  if(!ab.lavou&&hist.espada){if(pj.x>POCA_ABRE+60)ab.lavou=true;else if(pj.x>POCA_ABRE-24&&apoiado()&&pj.est==='livre'){comecaLavar();return;}}
  passoGatilhos();
  if(viu('besta')&&!hist.igreja){if(pj.x>BARREIRA-14){pj.x=BARREIRA-14;if(!hist.aviso){hist.aviso=5;fala('AS SOMBRAS FECHARAM O CAMINHO.');}}
    if(hist.luta&&pj.est!=='guarda'&&!restam(2000,BARREIRA)){hist.igreja=true;sfx.estoura();sfx.sino();Object.assign(hist,{cena:'velho',trava:true,t:0});pj.est='livre';pj.vx=0;legendas.length=0;balao=null;
      diz(VELHO,'NÃO CHEGA PERTO DA PORTA.',2.4);diz(VELHO,'EU CONHEÇO VOCÊ. EU TE ENTERREI FAZ TRÊS SEMANAS.',3.8);diz(EU,'COMO EU MORRI?',1.8);diz(VELHO,'ATIRARAM EM VOCÊ. É SÓ O QUE EU SEI.',3.2);
      diz(VELHO,'NO DIA SEGUINTE O CÉU FICOU ASSIM. DEPOIS ELES CHEGARAM.',4);diz(VELHO,'UMA MOÇA DEIXOU ESSE PANO NA SUA COVA. DEPOIS SEGUIU PELA ESTRADA.',3.8);
      diz(VELHO,'VOCÊ ERA UM BOM RAPAZ. AGORA EU SÓ VEJO ÓDIO.',3.6);}}
  for(const r of RELATOS){if(hist.lidos.has(r[0]))continue;if(Math.abs(pj.x-r[0])<15&&Math.abs(pj.z-r[1])<26){hist.lidos.add(r[0]);sfx.papel();diz('RELATO '+hist.lidos.size+'/'+RELATOS.length,r[2],4.5);somaEstilo(20);}}
  if(hist.cap===1&&passagemAberta()){if(!hist.visto.has('p')){hist.visto.add('p');sfx.parar();sfx.sino();diz(EU,'É POR AQUI.');}if(pj.x>BRUMA.entra&&pj.z<=0&&!legendas.length)entraNaBruma(1);}
  if(hist.cena==='livre'&&viu('sino')&&!hist.igreja){hist.sino-=dt;if(hist.sino<0){hist.sino=11;sfx.sino();}}
  if(Math.abs(pj.vx)>60&&hist.t>3)feito('anda');if(!pj.piso&&pj.z>20)feito('pulo');if(pj.piso&&pj.z>70)feito('sobe');if(pj.est==='esquiva')feito('esquiva');if(pj.combo===3)feito('combo');if(ult.fase==='corte')feito('ult');if(pj.contra>0)feito('defesa');if(clarao.t>0)feito('instante');
  hist.dica=null;for(const d of DICAS)if(pj.x>=d[0]&&pj.x<d[1]&&!hist.feitos.has(d[2])&&(!d[4]||d[4]())){hist.dica=textoDica(d);break;}}
function desenhaHistoriaMundo(cx){const t=amb.t;desenhaPanoDela(cx);desenhaPega(cx);
  if(!hist.espada){const x=ESPADA-cx,y=chao(ESPADA);const bri=hist.cap===1?.12+.88*smooth((ab.voo-.9)*10):1;luz(x,y-30,40+Math.sin(t*2)*4,'#4a6cff',.55*bri);g.save();g.beginPath();g.rect(x-30,y-160,60,162);g.clip();lamina(x,y-61,Math.PI/2,LAMINA);g.restore();const k=(t*.6)%1;riscoFino(x,y-45+k*42,0,5*(1-k),1,'#ffffff','#9fc0ff');if(bri>.9&&Math.random()<.12)solta(ESPADA+rand(-9,9),y-rand(50),0,rand(-26,-8),rand(.6,1.1),['#dfe8ff','#7d6cff','#2b2560'],{});}
  for(const r of RELATOS){if(hist.lidos.has(r[0]))continue;const x=r[0]-cx,y=chao(r[0])-r[1]-9+Math.sin(t*2+r[0])*1.5;if(x<-20||x>W+20)continue;luz(x,y,15,'#ffb45e',.6);R(g,x-4,y-5,8,9,'#e8dcc4');R(g,x-4,y-5,8,1,'#fff6de');for(const j of[-2,0,2])R(g,x-3,y+j,5,1,'#8a6f5c');}
  for(const f of frutos){if(f.espera>0)continue;const x=f.x-cx,y=chao(f.x)-f.z-9+Math.sin(t*2.2+f.x)*1.6,v=f.tipo==='vida';if(x<-20||x>W+20)continue;luz(x,y,13,v?'#ff5a3a':'#8a5cff',.55);R(g,x-1,y-7,2,3,'#7d5a4b');for(const[a,b]of[[-4,-3],[1,-4],[-2,1]]){R(g,x+a,y+b,4,4,v?'#8f2a2a':'#4a2f8f');R(g,x+a+1,y+b,2,2,v?'#ff8a5c':'#b99aff');R(g,x+a+1,y+b,1,1,'#ffffff');}}
  if(viu('besta')&&!hist.igreja){const x=BARREIRA-cx;if(x<W+40)for(let j=0;j<46;j++){const y=chao(BARREIRA)-j*4,s=Math.sin(t*2.4+j*.5)*7;R(g,x-9+s,y,18+Math.sin(t*3+j)*5,4,j%2?'#0b0711':'#1a1030');if(j%4===0)R(g,x+s*1.4,y,2,1,'#8a5cff');}}}
const frutos=FRUTOS.map(([x,tipo,z])=>({x,tipo,z,espera:0}));
function passoFrutos(dt){for(const f of frutos){if(f.espera>0){f.espera-=dt;continue;}if(Math.abs(pj.x-f.x)>15||Math.abs(pj.z-f.z-4)>26||pj.hp<=0)continue;
  if(f.tipo==='vida'){if(pj.hp>=pj.hpMax)continue;pj.hp=Math.min(pj.hpMax,pj.hp+2);}else{if(pj.guarda>=4&&ult.cd<=0)continue;pj.guarda=4;ult.cd=0;}
  f.espera=15;sfx.fruto();const c=f.tipo==='vida'?['#ffd0b0','#ff5a3a','#5c0f22']:['#efe0ff','#8a5cff','#2c1850'];for(let i=0;i<18;i++){const a=i/18*TAU;solta(pj.x,chao(pj.x)-pj.z-24,Math.cos(a)*70,Math.sin(a)*70,.5,c,{a:.93,s:2});}}}
function quebra(t,max){const l=[''];for(const p of t.split(' ')){if((l[l.length-1]+' '+p).length>max)l.push(p);else l[l.length-1]+=(l[l.length-1]?' ':'')+p;}return l;}
function desenhaHistoriaTela(cx,cy){const e=LB/visao.vw;                        // da vista do mundo para a tela base
  if(hist.cena==='cova'&&hist.preto>0){g.globalAlpha=hist.preto;R(g,0,0,W,H,'#030208');g.globalAlpha=1;}desenhaTextoAbertura();
  if(balao&&pj.hp>0&&!ultAtiva()){const n=balao.texto.slice(0,balao.t*34|0),px=(pj.x-cx)*e,x=clamp(px,larg(balao.texto)/2+10,W-larg(balao.texto)/2-10),y=Math.max(50,(peY()-cy-54)*e-18);g.globalAlpha=Math.min(1,(balao.dur-balao.t)*4);const l=larg(balao.texto),v=larg(n)+10;R(g,x-l/2-5,y-4,v,13,'#07050d');R(g,x-l/2-5,y+9,v,1,'#8f7dff');R(g,clamp(px,x-l/2,x+l/2)-1,y+10,3,2,'#8f7dff');texto(g,n,x-l/2,y,'#f4f0ff');g.globalAlpha=1;}
  if(gritos.length){const q=gritos[0],k=outCubic(q.t/.18);g.globalAlpha=Math.min(1,(1.5-q.t)*3);textoS(g,q.texto,W/2,62,q.c,k<1?3:2,.5);const w=larg(q.texto,2)/2+18;riscoFino(W/2,78,0,w*k,1,'#ffffff',q.c);g.globalAlpha=1;}
  if(hist.ganho){const q=hist.ganho;g.globalAlpha=clamp(Math.min(q.t*4,(3-q.t)*2),0,1);textoS(g,q.texto,W/2,86,'#f4f0ff',1,.5);g.globalAlpha=1;}
  if(legendas.length&&!conversaEspera()&&!(hist.falou>0)){const l=legendas[0],ls=quebra(l.texto,54),y=H-13-ls.length*14;g.globalAlpha=Math.min(1,l.t*5,(l.dur-l.t)*5)*.86;R(g,0,y-14,W,ls.length*14+27,'#05030a');g.globalAlpha=Math.min(1,l.t*5,(l.dur-l.t)*5);textoS(g,l.quem,W/2,y-10,l.quem===EU?'#9fc0ff':'#ffb45e',1,.5);let n=l.t*40|0;ls.forEach((s,i)=>{textoS(g,s.slice(0,Math.max(0,n)),W/2-larg(s,2)/2,y+3+i*14,'#f4f0ff',2);n-=s.length;});g.globalAlpha=1;}
  else if(hist.dica&&!hist.trava&&!bai.fase){const w=larg(hist.dica)+18,y=H-27;g.globalAlpha=.8;R(g,W/2-w/2,y-5,w,15,'#07050d');g.globalAlpha=1;R(g,W/2-w/2,y-5,1,15,'#8f7dff');R(g,W/2+w/2,y-5,1,15,'#8f7dff');texto(g,hist.dica,W/2,y,'#efe8ff',1,.5);}
  if(hist.cena==='fim')desenhaFimCapitulo();}
