// Capítulo 5, "Corte reto": a entrada da cidade grande. Do usuário: cidade, primeiras máquinas, subir nos prédios e ver a cidade do alto.
// As falas e o que a mulher da janela conta são proposta (docs/13-historia.md).
// O prédio caído fecha a avenida: o único caminho é por cima. Lá no alto, a luz reta procura quem está nos telhados.
'use strict';
const DA_JANELA='MULHER NA JANELA';
LUGARES.push([CAP5,'A AVENIDA'],[CAP5+1040,'RUA DO COMÉRCIO'],[CAP5+1500,'DEPOIS DO PRÉDIO CAÍDO'],[C5.praca-60,'A PRAÇA EM OBRAS']);
ORIGEM.push(['lobo',CAP5+400],['cangaceiro',CAP5+455],['lobo',CAP5+1120],['maquina',CAP5+1215],['penitente',CAP5+1850],['maquina',CAP5+1990],['cangaceiro',CAP5+1930],['carpideira',CAP5+2110],['lobo',CAP5+2330],['maquina',CAP5+2440],['cangaceiro',CAP5+2500],['maquina',CAP5+2610]);
FINAIS[4]=['A LUZ VEIO DO LADO DA CIDADE.'];FINAIS[5]=['LÁ NO FUNDO, OUTRAS LUZES ACENDERAM.'];
CENA_DE_FALA.push('corta','chega','come5');
GATILHOS.push(
  ['c5ini',C5.ini+20,()=>diz(EU,'NINGUÉM NA RUA.',2)],
  ['c5lobo',C5.lobo-20,()=>diz(EU,'CORTARAM O MONSTRO TAMBÉM.',2.6)],
  ['c5muro',CAP5+1010,()=>diz(EU,'A RUA FECHOU. VOU POR CIMA.',2.6)]);
DICAS.push([CAP5+880,CAP5+1300,'maquina','PULE A LINHA OU PASSE PARA TRÁS DELA',()=>inimigos.some(e=>e.tipo==='maquina'&&vivo(e)&&Math.abs(e.x-pj.x)<260)],[CAP5+1030,CAP5+1336,'andaime','SUBA PELO ANDAIME',()=>pj.z<300&&!emLuta()],[CAP5+1060,CAP5+2030,'feixe','SAIA DE BAIXO DA LINHA',()=>feixe5.fase!=='']);
// ---------- estado ----------
const e5={t:0,lado:-1,luzes:0,acende:false,vulto:0,viuAlto:0,paz:false},feixe5={fase:'',t:0,x:0,vez:0},cortes5=[];
const MARCOS5=[C5.ini,CAP5+640,CAP5+1030,C5.muroB+14,CAP5+2250,C5.praca-90];
function zeraCidade(){Object.assign(e5,{t:0,lado:-1,luzes:0,acende:false,vulto:0,viuAlto:0,apaga:0});zeraCapataz();Object.assign(feixe5,{fase:'',t:0,vez:2});riscos5.length=cortes5.length=0;}
function comecaCap5(){fazCidade();hist.cap=5;margem.a=C5.a;margem.b=C5.fim;limpa();bruma.k=1;zeraVisao();povoa();zeraConta();zeraChefe();zeraPovo();zeraFardo();zeraCidade();calaAgua();lamentos.length=0;Object.assign(hist,{cena:'livre',t:0,trava:false,espada:true,pano:true,igreja:true,luta:true,preto:0,abre:0,fim:0,res:null,entra:4.2,pontada:0,aviso:0,marco:0,nome:0,branco:1,banho:true,silencio:false,paz:false});
  for(const[id,x]of GATILHOS)capDe(x)===5?hist.visto.delete(id):hist.visto.add(id);for(const id of['c5corta','c5mulher','c5alto','c5torre','c5feixe','c5fim','c5mais'])hist.visto.delete(id);hist.visto.add('p');for(const r of relatosDo(5))hist.lidos.delete(r[0]);for(const k of['maquina','andaime','feixe','capataz1','capataz2'])hist.feitos.delete(k);
  clima.chuva=0;clima.raio=null;clima.trovoes.length=0;mus.trecho=Math.max(mus.trecho,13);mus.lugar=-1;pj.x=C5.ini;cam.x=margem.a;cam.y=0;hud.lugar=-1;hud.t=9;salva();}
function continuaCap5(){const a=leSalvo()||{},e=a.e5||a.e4||a.e3||a;zeraAmuletos();pj.hpMax=e.hpMax||VIDA0;ult.max=e.ult||1;hist.pegos={...hist.pegos,...e.pegos};comecaCap5();}
function voltaCap5(){Object.assign(feixe5,{fase:'',t:0,vez:2});riscos5.length=0;if(hist.chefe==='luta')return ARENA.a+120;const m=MARCOS5[hist.marco];e5.lado=m<C5.muroA?-1:1;for(let i=inimigos.length-1;i>=0;i--)if(inimigos[i].solta5)inimigos.splice(i,1);for(const e of inimigos)if(e.tipo!=='boneco'&&!e.T.chefe&&e.x0>m+60)Object.assign(e,nasce(e.tipo,e.x0),{semPorta:false,porta:2,partido:false});return m;}
// o prédio caído é parede até a altura dele; só se passa por cima
function passoMuro(){const a=C5.muroA,b=C5.muroB,h=C5.muroH;if(pj.z>=h-3)e5.lado=pj.x<(a+b)/2?-1:1;else{if(e5.lado<0&&pj.x>a-9){pj.x=a-9;pj.vx=Math.min(0,pj.vx);}if(e5.lado>0&&pj.x<b+9){pj.x=b+9;pj.vx=Math.max(0,pj.vx);}}
  for(const e of inimigos)if(!e.T.chefe)e.x=e.x0<a?Math.min(e.x,a-30):Math.max(e.x,b+30);}
const limiteDoMuro=x=>hist.cap!==5||pj.z>=C5.muroH-3?x:pj.x<C5.muroA?Math.min(x,C5.muroA-9):pj.x>C5.muroB?Math.max(x,C5.muroB+9):x;
function passoCap5(dt){e5.t+=dt;hist.entra=Math.max(0,hist.entra-dt);passoLamentos(dt);passoMuro();for(let i=riscos5.length-1;i>=0;i--)if((riscos5[i].t+=dt)>.32)riscos5.splice(i,1);for(let i=cortes5.length-1;i>=0;i--)if((cortes5[i].t+=dt)>7)cortes5.splice(i,1);
  if(e5.acende)e5.luzes+=dt;if(hist.cena!=='livre')return;
  while(hist.marco<MARCOS5.length-1&&pj.x>MARCOS5[hist.marco+1]&&!emLuta()&&pj.z<40)hist.marco++;
  if(pj.x>CAP5+1200&&pj.z>380)feito('andaime');if(inimigos.some(e=>e.tipo==='maquina'&&e.est==='morto'))feito('maquina');
  passoFeixe5(dt);
  // o que se vê do alto: um olhar de cada vez, só com a vista aberta
  const alto=visao.k>.8&&apoiado()&&!legendas.length&&!balao&&!emLuta()&&feixe5.fase==='';e5.viuAlto=alto?e5.viuAlto+dt:0;
  if(e5.viuAlto>1.2&&!viu('c5alto')&&pj.x>CAP5+1070){hist.visto.add('c5alto');diz(EU,'TUDO APAGADO. MENOS UMA JANELA.',3);}
  else if(e5.viuAlto>1.4&&pj.z>600&&!viu('c5torre')){hist.visto.add('c5torre');e5.vulto=.01;sfx.rangeFerro();diz(EU,'AQUELE GUINDASTE ANDOU.',3);}
  if(e5.vulto)e5.vulto+=dt;
  if(!viu('c5corta')&&pj.x>C5.encontro&&pj.x<CAP5+1000&&apoiado()&&pj.z<60&&pj.est==='livre'&&!emLuta()&&!legendas.length){comecaCorta();return;}
  const aqui=Math.abs(pj.x-C5.janela)<90&&pj.z<60&&!emLuta();hist.paz=aqui&&!viu('c5mulher');
  if(!viu('c5mulher')&&Math.abs(pj.x-C5.janela)<46&&pj.z<60&&apoiado()&&pj.est==='livre'&&!emLuta()&&!legendas.length){hist.visto.add('c5mulher');hist.paz=false;Object.assign(hist,{cena:'come5',t:0,trava:true});pj.vx=0;balao=null;
    diz(DA_JANELA,'FALA BAIXO. ELAS OUVEM.',2.4);diz(EU,'QUEM FEZ ESSAS MÁQUINAS?',2.2);diz(DA_JANELA,'NÓS. ERA PRA CORTAR SÓ OS MONSTROS.',3.2);diz(DA_JANELA,'NO SEGUNDO DIA ELAS PARARAM DE ESCOLHER.',3.4);diz(DA_JANELA,'A MAIOR FICA NA PRAÇA. AS OUTRAS OBEDECEM A ELA.',3.6);diz(EU,'APAGA A LUZ.',2);return;}
  if(hist.chefe==='nada'&&pj.x>C5.pa+170&&apoiado()&&pj.z<60&&pj.est==='livre'&&!legendas.length){if(restam(C5.muroB,C5.pa+60)){pj.x=C5.pa+170;if(!hist.aviso){hist.aviso=5;fala('AINDA TEM COISA ATRÁS DE MIM.');}}else{comecaChega();return;}}
  if(hist.chefe==='vencido'&&hist.t>4&&!viu('c5fim')){hist.visto.add('c5fim');hist.silencio=false;e5.acende=true;sfx.farol();}
  if(e5.luzes>3.6&&!viu('c5mais')&&!legendas.length){hist.visto.add('c5mais');diz(EU,'TEM MAIS DELES.',2.4);}
  if(hist.chefe==='vencido'&&viu('c5mais')&&pj.x>C5.fim-150&&apoiado()&&!legendas.length)entraNaBruma(1);}
function passoCenas5(dt){if(hist.cena==='corta'){passoCap5(dt);passoCorta(dt);return true;}if(hist.cena==='chega'){passoCap5(dt);passoChega(dt);return true;}if(hist.cena!=='come5')return false;passoCap5(dt);pj.vx=0;pj.est='livre';pj.f=1;if(legendas.length<2){if(!e5.apaga)sfx.apaga5();e5.apaga=1;}if(!legendas.length)Object.assign(hist,{cena:'livre',trava:false,t:0});return true;}
aoApertar.push(c=>{if(['KeyF','KeyM','KeyD','KeyA','KeyH'].includes(c)||!jogo.comecou||hist.cap!==5)return;if(hist.cena==='come5'&&legendas.length&&legendas[0].t>.5)legendas.shift();});

// ---------- primeira máquina: alguém foge dela e não chega ----------
const CT={corta:1.25,entra:1.9,fala:3,fim:5.2},ct={a:null,m:null,feitos:new Set()};
function comecaCorta(){hist.visto.add('c5corta');Object.assign(hist,{cena:'corta',t:0,trava:true});pj.vx=0;pj.f=1;for(const k in fila)fila[k]=0;legendas.length=0;balao=null;ct.feitos.clear();ct.a=Object.assign(nasce('cangaceiro',pj.x+330),{solta5:true,esp:99});ct.m=Object.assign(nasce('maquina',pj.x+470),{solta5:true,esp:1.6,f:-1});ct.x0=ct.a.x;inimigos.push(ct.a,ct.m);sfx.rosnado();}
function passoCorta(dt){const t=hist.t,uma=(id,q,f)=>{if(t>=q&&!ct.feitos.has(id)){ct.feitos.add(id);f();}},a=ct.a,m=ct.m;pj.vx=0;if(pj.hp>0)pj.est='livre';pj.f=1;
  if(vivo(a)){a.x=ct.x0-165*t;a.f=-1;a.anda=true;a.vx=-120;a.est='livre';m.x=a.x+150;m.est='livre';m.vx=0;}
  uma('luz',CT.corta-.55,()=>sfx.zumbe());
  uma('c',CT.corta,()=>{m.x=a.x+150;const y=chao(a.x)-30;sfx.raioCurto();riscos5.push({x0:m.x-38,x1:a.x-30,y,t:-.12});fx.para=.12;fx.lento=.8;fx.treme=4;vibra([0,.6,.9,.16]);fere(a,{dano:99,dir:-1,ang:0,kb:0,forca:2,mudo:true,para:0});Object.assign(a,{partido:true,ang:0,vx:0});sfx.estoura();});
  if(t>CT.corta&&t<CT.fim){m.est='livre';m.esp=1;m.f=-1;const alvo=pj.x+178,d=alvo-m.x;m.vx=t>CT.entra&&Math.abs(d)>3?Math.sign(d)*54:0;m.anda=m.vx?54:0;}
  uma('f',CT.fala,()=>diz(EU,'ESSE AÍ NÃO SENTE NADA.',2.2));
  if(t>CT.fim){Object.assign(hist,{cena:'livre',trava:false,t:0});m.esp=.5;}}

// ---------- a luz reta nos telhados: avisa com uma linha, cai, e deixa o risco quente. Só mira em quem está num telhado, nunca no meio da subida ----------
const FX5={de:CAP5+1060,ate:CAP5+2030,alt:200,mira:1.25,cai:.3,espera:[1.7,2.8]};
function passoFeixe5(dt){const q=feixe5,em=pj.x>FX5.de&&pj.x<FX5.ate&&pj.z>FX5.alt&&pj.hp>0&&hist.chefe==='nada';q.t+=dt;
  if(q.fase===''){if(!em||!pj.piso||pj.piso.x1-pj.piso.x0<90||legendas.length||!viu('c5alto')&&pj.z<380)return;if((q.vez-=dt)<=0){Object.assign(q,{fase:'mira',t:0,x:pj.x+pj.vx*.25});sfx.zumbe();}return;}
  if(q.fase==='mira'){if(q.t<FX5.mira*.62)q.x=lerp(q.x,pj.x,1-Math.pow(.05,dt));if(q.t>=FX5.mira){q.fase='cai';q.t=0;q.deu=false;soltaFeixe(q.x,PISTA-sobOFeixe(q.x));if(!viu('c5feixe')){hist.visto.add('c5feixe');fala('A LUZ VEM DE CIMA.');}}return;}
  if(!q.deu&&Math.abs(pj.x-q.x)<13&&fereHeroi(pj.x<q.x?-1:1))q.deu=true;if(q.t>=FX5.cai){feito('feixe');Object.assign(q,{fase:'',t:0,vez:rand(...FX5.espera)});}}
// onde a luz para: o telhado mais alto naquele x. As sacadas ela atravessa
const sobOFeixe=x=>{let m=0;for(const P of PREDIOS)if(!P.corte&&x>P.x&&x<P.x+P.w)m=Math.max(m,P.h);return x>C5.muroA&&x<C5.muroB?C5.muroH:m;};
function soltaFeixe(x,y){sfx.raioReto();sfx.abalo(.35);vibra([0,.6,.9,.25]);fx.treme=Math.max(fx.treme,6);cortes5.push({x,y,t:0});for(let i=0;i<44;i++){const a=-rand(.1,3.04),v=rand(40,260);solta(x,y-1,Math.cos(a)*v,Math.sin(a)*v,rand(.2,.8),i%3?['#ffffff','#ffd9a0','#c7794a']:FRIA,{g:420,risco:i%2});}
  for(const e of inimigos)if(e.tipo!=='boneco'&&!e.T.chefe&&vivo(e)&&Math.abs(e.x-x)<18&&Math.abs(chao(e.x)-e.z-y)<30)fere(e,{dano:99,dir:1,ang:Math.PI/2,forca:2,mudo:true,para:0});}
function colunaDeLuz(x,y0,y1,k){for(const[w,a,c]of[[19,.14,FRIA[3]],[9,.3,FRIA[3]],[5,.75,FRIA[2]]]){g.globalAlpha=a*k;R(g,x-(w>>1),y0,w,y1-y0,c);}g.globalAlpha=k;R(g,x-1,y0,2,y1-y0,'#ffffff');g.globalAlpha=1;luz(x,y1-4,52,FRIA[2],k);}
const miraDeLuz=(x,y0,y1,k)=>{for(let y=y0;y<y1;y+=k>.62?4:9)R(g,x,y,1,k>.62?4:3,k>.62?'#ffffff':'#ff6f8f');const r=lerp(26,8,k);for(const s of[-1,1])R(g,x+s*r-3,y1-1,7,2,k>.62?'#ffffff':'#ff6f8f');};
function desenhaCap5(cx){if(hist.cap!==5)return;desenhaCapataz(cx);
  if(e5.apaga){const x=PREDIOS[5].x+150-cx,y=PISTA+1-258;if(x>-40&&x<W+10){R(g,x,y,28,42,'#0f1417');R(g,x+13,y,2,42,'#2e3a40');R(g,x,y+20,28,1,'#2e3a40');}}
  else if(Math.abs(C5.janela-cx-W/2)<W){const P=PREDIOS[5],x=P.x+150-cx;luz(x+14,PISTA-236,60,'#ffb45e',.28+.04*Math.sin(amb.t*2.3));}}
function desenhaCap5Frente(cx){if(hist.cap!==5)return;const t0=-TOPO5;
  for(const c of cortes5){const x=c.x-cx,k=1-c.t/7;luz(x,c.y,12+k*16,'#ff8a3d',k*.7);R(g,x-5,c.y,11,2,k>.5?'#ffd9a0':k>.25?'#c7794a':'#5c3020');}
  desenhaRiscos5(cx);const q=feixe5,x=Math.round(q.x-cx);if(q.fase==='mira')miraDeLuz(x,t0,PISTA-sobOFeixe(q.x),q.t/FX5.mira);else if(q.fase==='cai')colunaDeLuz(x,t0,PISTA-sobOFeixe(q.x),1-smooth(q.t/FX5.cai));
  desenhaCapatazFrente(cx);}
// o guindaste que anda entre os prédios, visto do alto da torre
function desenhaVulto5(cx,y0){if(hist.chefe!=='nada'||visao.k<.5)return;const u=Math.max(0,e5.vulto-1.2),x=700-(cx-CAP5)*.1+u*9,b=y0+206;desenhaLonge5(Math.round(x),Math.round(b),u);}
function desenhaHud5(){if(hist.entra<=0)return;const e=hist.entra;g.globalAlpha=clamp(e/1.6,0,1);R(g,0,0,W,H,'#05030a');g.globalAlpha=clamp(Math.min((4.2-e)*1.6,e*1.2),0,1);textoS(g,'CAPÍTULO 5',W/2,104,'#9fe3ee',2,.5);textoS(g,'CORTE RETO',W/2,124,'#f4f0ff',5,.5);g.globalAlpha=1;}
sfx.apaga5=()=>{chiado(.03,.12,'bandpass',2400,1200);};
