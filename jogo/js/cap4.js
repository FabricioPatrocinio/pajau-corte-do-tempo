// Capítulo 4, "Cortando caminho". Do usuário: ele vai a pé até a estrada, longe; acha um conhecido faminto que não o reconhece;
// há animais famintos para alimentar, e ele deseja boa sorte e segue. O destino fica para o próximo capítulo. Falas são proposta.
'use strict';
const BENTO='HOMEM NO PONTO';
// Quem guarda a ponte. Cada chefe do capítulo se registra em CHEFES4: arena, zera, cena, passo, volta, foco, musica, fundo, frente.
// Para trazer o Fardo de volta, troque 'sineiro' por 'fardo' (os dois arquivos continuam no jogo).
const CHEFES4={},capitulo4={chefe:'sineiro'},chefe4=()=>CHEFES4[capitulo4.chefe];
LUGARES.push([CAP4,'ATALHO NO MATO'],[13290,'RIACHO SECO'],[13560,'PONTO DE ÔNIBUS'],[C4.asfalto,'A ESTRADA PARADA'],[C4.pa-40,'A PONTE']);LUGAR_CALMO.add('PONTO DE ÔNIBUS');
ORIGEM.push(['lobo',12830],['lobo',13215],['cangaceiro',13250],['lobo',13930],['cangaceiro',14010],['penitente',14250],['lobo',14330],['carpideira',14520],['penitente',14600],['cangaceiro',14660],['lobo',14700]);
FINAIS[3]=['A CIDADE ESTAVA VAZIA. SÓ AS LUZES FICARAM.'];FINAIS[4]=['DO OUTRO LADO, UMA LUZ RETA CORTOU O CÉU.'];
GATILHOS.push(
  ['c4ini',C4.ini+30,()=>{diz(EU,'A ESTRADA FICA LONGE. VOU CORTAR CAMINHO.',2.8);}],
  ['c4torre',12850,()=>diz(EU,'DE CIMA DA TORRE DÁ PRA VER A ESTRADA.')],
  ['c4asf',C4.asfalto+30,()=>diz(EU,'TODO MUNDO FUGIU PRO MESMO LADO.')],
  ['c4corte',14400,()=>diz(EU,'DE NOVO ESSE CORTE RETO.')],
  ['c4ponte',C4.pa-60,()=>diz(EU,'OS CARROS ACABAM NA PONTE.')]);
DICAS.push([CAP4,14200,'comida','S   DIVIDIR A COMIDA',()=>e4.comida>0&&!!perto4()],[C4.pa,C4.pb,'fardo1','QUANDO A MÃO PRENDER, BATA NELA OU SUBA PELO BRAÇO',()=>chefe.e?.tipo==='fardo'&&hist.chefe==='luta'&&chefe.e.est==='crava'],[C4.pa,C4.pb,'fardo2','CORTE O CARRO NO AR',()=>chefe.e?.tipo==='fardo'&&hist.chefe==='luta'&&chefe.e.g==='carro']);
DICAS_PAD.comida=()=>'PARA BAIXO   DIVIDIR A COMIDA';
// ---------- comida: três bocas no caminho, quatro porções escondidas ----------
const ACHADOS=[{x:12790,z:0},{x:12952,z:126},{x:13990,z:0},{x:13850,z:74}];
const e4={comida:0,fome:{},pegou:[],frase:0,luzReta:0,toque:0,t:0,aviso:0};
const BICHOS=[{id:'caramelo',x:C4.caramelo,f:-1,C:['#5a3a20','#a8713a','#d9a35c','#f0cf94'],E:1},{id:'mae',x:C4.mae,f:-1,C:['#26221f','#4a423b','#7a6d5e','#b5a68e'],E:1.05},{id:'filhote',x:C4.mae+27,f:-1,C:['#33291f','#6a5238','#a08358','#d8bf90'],E:.6}];
const BOCAS=[['caramelo',C4.caramelo],['mae',C4.mae],['bento',C4.bento]];
const perto4=()=>BOCAS.find(([id,x])=>!e4.fome[id]&&Math.abs(pj.x-x)<(id==='bento'?66:44)&&pj.z<24&&(id!=='bento'||viu('b4')));
function divide(id,x){if(id!=='bento'){pj.est='da';pj.t=0;pj.vx=0;}e4.comida--;e4.fome[id]=.01;hist.feitos.add('comida');pj.f=x>=pj.x?1:-1;sfx.embrulho();vibra([0,.2,.2,.12]);for(let i=0;i<12;i++)solta(x+rand(-6,6),chao(x)-rand(6,20),rand(-30,30),rand(-60,-10),rand(.4,.9),['#f0e2b4','#c98a45','#7a4a30'],{g:120});
  if(id==='caramelo'){diz(EU,'COME. VOCÊ TAMBÉM ESTÁ SÓ OSSO.',2.8);diz(EU,'BOA SORTE.',1.6);}
  else if(id==='mae'){diz(EU,'DIVIDE COM O PEQUENO.',2.2);diz(EU,'BOA SORTE PRA VOCÊS DOIS.',2.2);soltaAmuleto(C4.mae-34,'patua',30);}
  else{Object.assign(hist,{cena:'come',t:0,trava:true});pj.vx=0;diz(BENTO,'FAZ DIAS QUE NINGUÉM PARA. OBRIGADO.',3);diz(BENTO,'EU IA TOCAR VIOLÃO NUM CASAMENTO. O NOIVO MORREU ANTES.',4);diz(EU,'E A NOIVA?',1.8);diz(BENTO,'PASSOU AQUI A PÉ. ME DEU O ÚLTIMO PÃO DELA E FOI PRA PONTE.',4.2);diz(EU,'BOA SORTE, BENTO.',2.4);diz(BENTO,'COMO VOCÊ SABE MEU NOME?',2.8);}}

// ---------- começo, volta e progresso ----------
const MARCOS4=[C4.ini,13080,13560,C4.asfalto+20,C4.pa-70];
function comecaCap4(){fazEstrada();hist.cap=4;margem.a=C4.a;margem.b=C4.fim;limpa();bruma.k=1;zeraVisao();povoa();zeraConta();ARENAS[4]=chefe4().arena;zeraChefe();zeraPovo();chefe4().zera();calaAgua();lamentos.length=0;Object.assign(hist,{cena:'livre',t:0,trava:false,espada:true,pano:true,igreja:true,luta:true,preto:0,abre:0,fim:0,res:null,entra:4.2,pontada:0,aviso:0,marco:0,nome:0,branco:1,banho:true,silencio:false,paz:false});
  Object.assign(e4,{comida:0,fome:{},pegou:[],frase:0,luzReta:0,toque:0,t:0,aviso:0});for(const b of BICHOS)b.X=b.x;for(const[id,x]of GATILHOS)capDe(x)===4?hist.visto.delete(id):hist.visto.add(id);for(const id of['b4','c4fim','c4luz'])hist.visto.delete(id);hist.visto.add('p');for(const r of relatosDo(4))hist.lidos.delete(r[0]);for(const k of['comida','fardo1','fardo2','sineiro1','sineiro2'])hist.feitos.delete(k);
  clima.chuva=0;clima.raio=null;clima.trovoes.length=0;mus.trecho=Math.max(mus.trecho,13);mus.lugar=-1;pj.x=C4.ini;cam.x=margem.a;cam.y=0;hud.lugar=-1;hud.t=9;salva();}
function continuaCap4(){const a=leSalvo()||{},e=a.e4||a.e3||a;zeraAmuletos();pj.hpMax=e.hpMax||VIDA0;ult.max=e.ult||1;hist.pegos={...hist.pegos,...e.pegos};comecaCap4();}
function voltaCap4(){if(hist.chefe==='luta')return ARENA.a+120;const m=MARCOS4[hist.marco];for(const e of inimigos)if(e.tipo!=='boneco'&&e.x0>m+60)Object.assign(e,nasce(e.tipo,e.x0),{semPorta:false,porta:2});return m;}
function passoCap4(dt){e4.t+=dt;hist.entra=Math.max(0,hist.entra-dt);e4.aviso=Math.max(0,e4.aviso-dt);passoLamentos(dt);passoBichos(dt);e4.luzReta=Math.max(0,e4.luzReta-dt);
  for(const k in e4.fome)e4.fome[k]+=dt;
  if(e4.toque>0&&(e4.toque-=dt)<=0&&e4.fome.bento)violao();
  if(hist.cena!=='livre')return;
  while(hist.marco<MARCOS4.length-1&&pj.x>MARCOS4[hist.marco+1]&&!emLuta())hist.marco++;
  ACHADOS.forEach((a,i)=>{if(e4.pegou.includes(i)||Math.abs(pj.x-a.x)>16||Math.abs(pj.z-a.z)>20||pj.hp<=0)return;e4.pegou.push(i);e4.comida++;sfx.embrulho();grito('COMIDA','#f0cf94');if(e4.pegou.length===1)fala('AINDA DÁ PRA COMER.');});
  const aqui=Math.abs(pj.x-C4.bento)<130&&!emLuta();hist.paz=aqui;if(aqui&&(fila.golpe>0||fila.lamina>0))fila.golpe=fila.lamina=0;
  if(!viu('b4')&&Math.abs(pj.x-C4.bento)<48&&apoiado()&&pj.est==='livre'&&!emLuta()){hist.visto.add('b4');Object.assign(hist,{cena:'come',t:0,trava:true});pj.vx=0;pj.f=C4.bento>pj.x?1:-1;legendas.length=0;balao=null;
    diz(BENTO,'MOÇO... VOCÊ TEM ALGUMA COISA DE COMER?',3);diz(EU,'BENTO?',1.5);diz(BENTO,'NÃO CONHEÇO VOCÊ. SÓ ESTOU COM FOME.',2.8);diz(EU,'O QUE VOCÊ FAZ POR ESSAS BANDAS?',2.4);diz(BENTO,'FUGI DA CIDADE. MAS NA PONTE TUDO PAROU.',3.2);diz(BENTO,'QUEM FICOU NO CARRO NÃO VOLTOU.',2.8);if(!e4.comida)diz(EU,'NÃO TENHO NADA AQUI. VOU PROCURAR.',2.6);return;}
  const p=perto4();if(p&&apoiado()&&pj.est==='livre'&&!emLuta()&&fila.desce>0){fila.desce=0;if(e4.comida>0&&!legendas.length)divide(p[0],p[1]);else if(!e4.comida&&!e4.aviso){e4.aviso=4;fala('NÃO TENHO NADA PRA DAR.');}}
  if(hist.chefe==='nada'&&pj.x>C4.pa+190&&apoiado()&&pj.est==='livre'){if(restam(C4.asfalto,C4.pa+100)){pj.x=C4.pa+190;if(!hist.aviso){hist.aviso=5;fala('AINDA TEM MONSTRO ATRÁS DE MIM.');}}else{chefe4().cena();return;}}
  if(hist.chefe==='vencido'&&hist.t>3&&!viu('c4fim')){hist.visto.add('c4fim');hist.silencio=false;e4.toque=1.4;if(e4.fome.bento)fala('ALGUÉM ESTÁ TOCANDO.');}
  if(hist.chefe==='vencido'&&pj.x>C4.pb+70&&!viu('c4luz')){hist.visto.add('c4luz');e4.luzReta=1.5;sfx.raioReto();vibra([0,.1,.7,.4]);diz(EU,'ISSO NÃO É RAIO.',2.2);diz(EU,e4.fome.bento?'É PRA LÁ QUE ELA FOI.':'VEIO LÁ DA FRENTE.',2.4);}
  if(hist.chefe==='vencido'&&viu('c4luz')&&pj.x>C4.fim-150&&apoiado()&&!legendas.length)entraNaBruma(1);}
// a música que ele tocaria no casamento: o tema dela, no violão, de longe. Só para quem dividiu a comida
function violao(){if(!mus.bus||!som.musicaOn)return;let p=som.ctx.currentTime+.2;for(const[m,d]of TEMA){for(const[k,v]of[[1,.07],[2,.03],[3,.014]])voz('triangle',hz(m-12)*k,p,.02,v,{at:.004,corte:3200,fim:.55/k});if(d>=1.5)voz('triangle',hz(m-28),p+.03,.02,.045,{at:.004,corte:1500,fim:.9});p+=d*.62;}mus.ate=p+1;}
function passoCenas4(dt){if(hist.cena==='ergue'){passoCap4(dt);chefe4().passo(dt);return true;}if(hist.cena!=='come')return false;passoCap4(dt);pj.vx=0;pj.est='livre';pj.f=C4.bento>pj.x?1:-1;if(!legendas.length)Object.assign(hist,{cena:'livre',trava:false,t:0});return true;}
aoApertar.push(c=>{if(['KeyF','KeyM','KeyD','KeyA','KeyH'].includes(c)||!jogo.comecou||hist.cap!==4)return;if(['come','ergue'].includes(hist.cena)&&legendas.length&&legendas[0].t>.5)legendas.shift();});

// ---------- cães ----------
// com fome ficam deitados; depois de comer, o caramelo segue Pajau até a ponte e para ali: alguma coisa na frente o assusta
function passoBichos(dt){const medo=emLuta();for(const b of BICHOS){const dono=b.id==='filhote'?'mae':b.id,c=e4.fome[dono];b.anda=0;b.medo=medo;if(!c)continue;if(c<4&&b.id!=='filhote'){const l=b.X>=pj.x?1:-1,d=pj.x+l*40-b.X;b.f=-l;if(c<1&&Math.abs(d)>1)b.X+=Math.sign(d)*Math.min(Math.abs(d),70*dt);}if(b.id!=='caramelo'||c<4)continue;
    const alvo=Math.min(pj.x-pj.f*38,C4.pa-96),d=alvo-b.X;if(!medo&&Math.abs(d)>(b.ia?6:26)){b.ia=true;const v=Math.min(Math.abs(d)*2.4,150);b.X+=Math.sign(d)*Math.min(Math.abs(d),v*dt);b.f=Math.sign(d);b.anda=v;}else{b.ia=false;if(!medo)b.f=pj.x<b.X?-1:1;}
    if(pj.x>C4.pa-60&&b.X>C4.pa-110&&hist.chefe==='nada'&&!b.uivou){b.uivou=true;sfx.choroCao();}if(pj.x<C4.pa-200)b.uivou=false;
    if(Math.random()<dt*.05&&!medo&&Math.abs(b.X-pj.x)<200)sfx.late();}}
function cao(x,y,b,pose){const t=amb.t+b.x,[c0,c1,c2,c3]=b.C,E=b.E,f=b.f,p=(a,o,w,h,c)=>R(g,x+(f>0?a:-a-w)*E,y+o*E,Math.max(1,w*E),Math.max(1,h*E),c),resp=Math.sin(t*(b.medo?13:2.4))*.7,tremor=b.medo?Math.sin(t*40)*.6:0;x+=tremor;
  const rabo=(a,o,ab)=>{for(let i=0;i<9;i++)p(a-i*Math.cos(ab),o-i*Math.sin(ab),2,2,i>6?c3:c1);};
  const cab=(a,o,baixa=0)=>{p(a-3,o-5,8,8,c1);p(a-3,o-5,8,2,c2);p(a+4,o-2+baixa,7,4,c2);p(a+10,o-2+baixa,2,2,'#14100e');p(a+4,o+2+baixa,6,1,c0);p(a+2,o-3,2,2,'#14100e');p(a-4,o-6,3,7,c0);p(a-3,o-6,1,6,c1);};
  if(pose==='deita'){p(-13,-6,24,6,c1);p(-12,-7+resp*.5,20,2,c2);for(let i=0;i<5;i++)p(-6+i*3,-5,1,4,c0);p(8,-2,9,2,c2);p(-14,-3,8,3,c0);rabo(-13,-2,-.1);cab(12,-5,2);}
  else if(pose==='come'){p(-12,-14,21,6,c1);p(-12,-15,20,2,c2);for(let i=0;i<5;i++)p(-4+i*3,-13,1,4,c0);for(const a of[-11,-8,5,8])p(a,-9,2,9,a%2?c1:c0);rabo(-12,-13,.7+Math.sin(t*14)*.4);cab(12,-5+Math.sin(t*11)*1.2,2);}
  else if(pose==='senta'){for(let i=0;i<15;i++)p(-8+i*.7,-5-i,9-i*.12,2,i%4===3?c0:c1);p(-9,-5,11,5,c1);p(-4,-3,9,3,c2);p(5,-12,2,12,c2);p(2,-12,2,12,c1);rabo(-9,-2,.2+Math.sin(t*9)*.3);cab(6,-21);}
  else{const a=t*13;p(-12,-15,23,6,c1);p(-12,-16,22,2,c2);for(let i=0;i<5;i++)p(-5+i*3,-14,1,4,c0);for(const[o,k]of[[-10,0],[-8,Math.PI],[7,Math.PI],[9,0]]){const s=Math.sin(a+k)*5;linha(g,x+f*o*E,y-9*E,x+f*(o+s)*E,y-1,k?c0:c1,Math.max(1,2*E|0));}rabo(-12,-14,.8+Math.sin(t*10)*.3);cab(13,-18);}}
// Bento: curvado no banco, cobertor nos ombros, barba comprida, descalço. A vela no chão é o que deixa ver o rosto
function homemNoPonto(x,y,f,c){const t=amb.t,r=Math.sin(t*1.7)*.6,mast=c&&c<9?Math.sin(t*9)*.8:0,P=['#5c3824','#9a6642','#cf9a6c'],B=['#4a3222','#8a6238','#b98a50','#dcb679'],v=(a,o,w,h,q)=>R(g,f>0?x+a:x-a-w,y+o,w,h,q);
  for(const[k,q]of[[-3,'#1d1f25'],[2,'#343844']]){linha(g,x+f*(k-1),y-16,x+f*(k+10),y-18,q,5);linha(g,x+f*(k+10),y-17,x+f*(k+9),y-7,q,4);linha(g,x+f*(k+9),y-7,x+f*(k+9),y-1,P[k>0?2:1],3);v(k+8,-2,7,2,P[k>0?2:1]);}
  for(let j=0;j<23;j++){const u=j/22,w=12+Math.sin(u*2.6)*3,X=lerp(-8,-3,u);for(let i=0;i<w;i++){const k=i/w;v(Math.round(X+i),Math.round(-16-j+r*u),1,1,(j%7===3&&k>.15)?B[3]:k>.74?B[2]:k<.25?B[0]:B[1]);}}
  for(let i=0;i<7;i++)v(-9+i*2,-16,1,2+i%3*2,B[i%2]);
  const hy=-45+r+(c?1:0);v(0,hy,9,10,P[1]);v(5,hy+1,4,7,P[2]);v(9,hy+4,2,3,P[2]);v(6,hy+3,2,2,'#14100e');v(-2,hy,3,13,'#6f6a62');
  for(let i=0;i<13;i++)v(2+(i>8?1:0),hy+7+i+mast*(i<3?1:.4),Math.max(2,8-i*.45),1,i%3===1?'#e6e0d2':'#b3ac9d');v(3,hy+5,6,2,'#cfc8b8');v(-1,hy-4,10,5,'#37585a');v(-1,hy-1,11,2,'#5f8a88');v(2,hy-6,4,2,'#5f8a88');
  const my=c?-27+mast:-21;linha(g,x+f*1,y-31,x+f*5,y-24,B[2],4);linha(g,x+f*5,y-24,x+f*13,y+my,P[2],3);if(c)marmita(x+f*17,y+my+3);else v(12,my-1,4,3,P[2]);
  const X=x-f*-27,k=.8+.2*Math.sin(t*9+Math.sin(t*23));R(g,X-2,y-6,4,6,'#e4dcc2');R(g,X-1,y-9-k,2,3,'#ffe9a0');luz(X,y-9,46,'#ffb45e',.34*k);luz(x+f*8,y-34,26,'#ffcf7a',.16*k);}
function marmita(x,y){R(g,x-6,y-7,12,7,'#8a3a2a');R(g,x-6,y-7,12,2,'#d9775c');R(g,x-7,y-4,14,1,'#f0e2b4');R(g,x-2,y-10,4,3,'#f0e2b4');}
function desenhaCap4(cx){if(hist.cap!==4)return;const t=amb.t;chefe4().vulto?.(cx);
  for(const b of BICHOS){const x=b.X-cx;if(x<-40||x>W+40)continue;const c=e4.fome[b.id==='filhote'?'mae':b.id],y=Math.round(chao(b.X))+1;if(c&&c<4&&b.id!=='filhote')marmita(x+b.f*20,y);cao(Math.round(x),y,b,!c||b.medo?'deita':c<4?'come':b.anda>8?'anda':'senta');}
  const x=C4.bento-cx;if(x>-60&&x<W+60){const y=Math.round(chao(C4.bento))+1,c=e4.fome.bento;homemNoPonto(Math.round(x),y,pj.x<C4.bento?-1:1,c);
      const vx=x-26;for(let j=0;j<15;j++){const l=j<6?8+Math.sin(j/6*Math.PI)*2:11;R(g,vx-l/2+j*.1,y-16+j,l,1,j%5?'#7a4a28':'#a8703c');}R(g,vx-2,y-9,4,4,'#1c120c');for(let j=0;j<22;j++)R(g,vx-1-j*.16,y-38+j,3,1,'#3a2418');R(g,vx-5,y-41,5,4,'#2a1a12');R(g,vx,y-34,1,28,'#d8cba2');}      // violão
  ACHADOS.forEach((a,i)=>{const X=a.x-cx;if(e4.pegou.includes(i)||X<-20||X>W+20)return;const y=chao(a.x)-a.z;luz(X,y-6,18,'#ffcf7a',.4+.12*Math.sin(t*3));marmita(X,y+(a.z?0:1));});
  const p=hist.cena==='livre'&&!legendas.length&&!balao&&!emLuta()&&perto4();if(p&&e4.comida>0){const X=p[1]-cx,y=chao(p[1])-56+Math.sin(t*3)*1.5;marmita(X,y);}}
function desenhaHud4(){if(hist.entra>0){const e=hist.entra;g.globalAlpha=clamp(e/1.6,0,1);R(g,0,0,W,H,'#05030a');g.globalAlpha=clamp(Math.min((4.2-e)*1.6,e*1.2),0,1);textoS(g,'CAPÍTULO 4',W/2,104,'#e0cb8c',2,.5);textoS(g,'CORTANDO CAMINHO',W/2,124,'#f4f0ff',5,.5);g.globalAlpha=1;}
  for(let i=0;i<e4.comida;i++)marmita(20+i*18,50);}
// o primeiro sinal das máquinas: um feixe reto no horizonte, sem som de trovão (ideia do caderno)
function desenhaLuzReta(cy){const k=e4.luzReta;if(hist.cap!==4||k<=0)return;const a=k>1.3?(1.5-k)*5:k/1.3,y0=H*.44;g.globalAlpha=clamp(a,0,1);for(const[e,c]of[[5,'#5c3a3a'],[3,'#ff9a8a'],[1,'#ffffff']])linha(g,0,y0+40,W,y0-46,c,e);g.globalAlpha=1;}
Object.assign(sfx,{
  embrulho:()=>{for(let i=0;i<5;i++)chiado(.06,.1,'highpass',rand(2400,4200),1800,i*.07);tom('triangle',330,320,.12,.06,.1);},
  late:()=>{for(const a of[0,.22]){tom('sawtooth',420,190,.1,.09,a);chiado(.08,.1,'bandpass',900,400,a);}},
  choroCao:()=>{for(let i=0;i<3;i++){tom('sine',900-i*60,560,.42,.06,i*.5);tom('triangle',910-i*60,570,.4,.03,i*.5);}},
  raioReto:()=>{tom('sine',2940,2930,1.3,.05);tom('sawtooth',86,84,1.3,.09);chiado(1.2,.07,'bandpass',5200,4800);}});
