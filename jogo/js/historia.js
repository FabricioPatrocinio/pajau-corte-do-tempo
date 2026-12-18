// História, capítulo 1: "Acorda". Roteiro completo em docs/13-historia.md.
// Um gatilho = [x, função]. Dicas somem quando o jogador faz a ação.
'use strict';
const hist={cena:'nada',t:0,trava:false,espada:false,preto:1,visto:new Set(),checa:null,luta:false,igreja:false,fim:0,lidos:new Set(),dica:null,feitos:new Set(),aviso:0,sino:3};
const legendas=[],gritos=[];let balao=null;
function diz(quem,texto,dur){legendas.push({quem,texto,t:0,dur:dur||1.6+texto.length*.055});}
function fala(t){balao={t:0,dur:1.1+t.length*.045,texto:t};}
function grito(t,c){gritos.length=0;gritos.push({t:0,texto:t,c});}
const EU='PAJAU',VOZ='VOZ ATRÁS DA PORTA';
const GATILHOS=[
  [ESPADA+60,()=>fala('POR QUE TEM O MEU NOME NAQUELA PEDRA?')],
  [760,()=>diz(EU,'ESSAS ÁRVORES... DÁ PRA VER LONGE LÁ DE CIMA.')],
  [1460,()=>diz(EU,'LUZ. TEM ALGUÉM VIVO.')],
  [1555,()=>{diz(VOZ,'VAI EMBORA! ELES SEGUEM A LUZ!');diz(EU,'ELES QUEM?');diz(VOZ,'AS BESTAS. O MUNDO ACABOU, MOÇO.');diz(VOZ,'QUEM SOBROU CORREU PRA IGREJA.');}],
  [1900,()=>{sfx.sino();diz(EU,'UM SINO. ENTÃO AINDA TEM GENTE.');}],
  [2010,()=>{hist.trava=true;pj.vx=0;sfx.rosnado();setTimeout(()=>sfx.rosnado(),500);diz(EU,'QUE BICHO É ESSE?',1.9);fx.treme=4;hist.cena='besta';hist.t=0;}],
  [2560,()=>diz(EU,'LARGARAM TUDO. CORRERAM SEM OLHAR PRA TRÁS.')],
  [3060,()=>diz(EU,'A LUA... TEM UM CORTE. EU CONHEÇO ESSE CORTE.')]];
// [x inicial, x final, id, texto, condição]
const DICAS=[
  [0,200,'anda','A  D   ANDAR'],[200,330,'espada','CHEGUE PERTO DA ESPADA'],
  [330,540,'pulo','ESPAÇO   PULAR'],[600,700,'combo','BOTÃO ESQUERDO   COMBO DE 4 CORTES'],[600,760,'violeta','BOTÃO DIREITO   CORTE VIOLETA. QUANDO BRILHAR, APERTE DE NOVO'],
  [820,960,'sobe','PULE DE GALHO EM GALHO.  S   DESCE'],[1200,1440,'esquiva','SHIFT   SUMIR E SURGIR ADIANTE'],[1620,1760,'ult','SEGURE  R  E SOLTE   CORTE DO TEMPO'],
  [1990,2200,'defesa','Q   DEFENDER NA HORA CERTA ABRE O CONTRA-ATAQUE'],[2120,2420,'instante','ATAQUE NO MESMO INSTANTE QUE ELES: CORTE DO INSTANTE']];
const feito=id=>hist.feitos.add(id);
function comecaHistoria(){Object.assign(hist,{cena:'cova',t:0,trava:true,espada:false,preto:1,luta:false,igreja:false,fim:0,aviso:0});hist.visto.clear();hist.lidos.clear();hist.feitos.clear();legendas.length=0;balao=null;pj.x=TUMULO;pj.est='cova';pj.f=1;hud.lugar=0;hud.t=9;}
// Morreu? Volta ao último lugar seguro, com a história no ponto em que estava.
function pontoDeVolta(){return!hist.espada?TUMULO:hist.igreja?2350:hist.visto.has(5)?1960:hist.visto.has(3)?1500:ESPADA+30;}
const restam=(a,b)=>inimigos.some(e=>e.tipo!=='boneco'&&vivo(e)&&e.x0>a&&e.x0<b);
const passagemAberta=()=>hist.igreja&&!restam(2420,MUNDO);
function passoHistoria(dt){hist.t+=dt;hist.aviso=Math.max(0,hist.aviso-dt);
  if(legendas.length){legendas[0].t+=dt;if(legendas[0].t>legendas[0].dur)legendas.shift();}if(balao&&(balao.t+=dt)>balao.dur)balao=null;if(gritos.length&&(gritos[0].t+=dt)>1.5)gritos.shift();
  if(hist.cena==='cova'){const t=hist.t;hist.preto=1-smooth((t-2.6)/1.6);
    if(t>3.6&&t<5.6&&Math.random()<dt*40){solta(TUMULO+rand(-13,13),chao(TUMULO)-2,rand(-40,40),rand(-120,-40),rand(.3,.7),['#a98a84','#5c3d4b','#2a1a28'],{g:420,s:2});fx.treme=1.4;}if(t>3.6&&!hist.visto.has('a')){hist.visto.add('a');sfx.parar();}
    if(t>7.4){hist.cena='livre';hist.trava=false;pj.est='livre';hist.preto=0;fala('O QUE ESTOU FAZENDO AQUI?');}return;}
  if(hist.cena==='besta'&&hist.t>2){hist.cena='livre';hist.trava=false;hist.luta=true;}
  if(hist.cena==='pega'){pj.anim='Attack2';if(hist.t>1.5){hist.cena='livre';hist.trava=false;pj.est='livre';}return;}
  if(hist.cena==='fim'){hist.fim+=dt;return;}
  if(!hist.espada){if(Math.abs(pj.x-ESPADA)<13&&pj.z<=0){hist.espada=true;hist.cena='pega';hist.t=0;hist.trava=true;pj.vx=0;pj.est='pega';pj.f=1;feito('espada');toca('saque',.9);sfx.instante();fx.treme=5;fx.lento=.4;fx.ondas.push({x:ESPADA,y:chao(ESPADA)-20,r:90,l:.6,L:.6,c:'#cfe2ff',ach:.5});sopraCapim(ESPADA,150,6);for(let i=0;i<40;i++){const a=rand(TAU);solta(ESPADA,chao(ESPADA)-30,Math.cos(a)*rand(40,230),Math.sin(a)*rand(40,230),rand(.3,.9),TOM.pajau,{risco:1,a:.95});}fala('ESSA ESPADA... ELA ME CONHECE.');}
    else if(pj.x>ESPADA+44){pj.x=ESPADA+44;if(!hist.aviso){hist.aviso=4;fala('AQUELE BRILHO... NÃO POSSO DEIXAR.');}}}
  GATILHOS.forEach(([x,f],i)=>{if(pj.x>=x&&!hist.visto.has(i)&&hist.cena==='livre'){hist.visto.add(i);legendas.length=0;f();}});
  if(hist.visto.has(5)&&!hist.igreja){if(pj.x>BARREIRA-14){pj.x=BARREIRA-14;if(!hist.aviso){hist.aviso=5;fala('AS SOMBRAS FECHARAM O CAMINHO.');}}
    if(hist.luta&&!restam(2000,BARREIRA)){hist.igreja=true;sfx.estoura();sfx.sino();diz(VOZ,'PAROU... VOCÊ MATOU ELES?');diz(VOZ,'ESPERA. EU CONHEÇO ESSE ROSTO.');diz(VOZ,'EU MESMA TE ENTERREI, TRÊS DIAS ATRÁS.',4);diz(EU,'ENTÃO QUEM FOI QUE ME ACORDOU?');diz(VOZ,'ELES SAEM DE UM BURACO NO FIM DA ESTRADA. A BOCA DO TEMPO.',4.5);}}
  for(const r of RELATOS){if(hist.lidos.has(r[0]))continue;if(Math.abs(pj.x-r[0])<15&&Math.abs(pj.z-r[1])<26){hist.lidos.add(r[0]);sfx.papel();diz('RELATO '+hist.lidos.size+'/4',r[2],4.5);somaEstilo(20);}}
  if(passagemAberta()){if(!hist.visto.has('p')){hist.visto.add('p');sfx.parar();sfx.sino();diz(EU,'A BOCA ABRIU.');}if(Math.abs(pj.x-TX)<10&&pj.z<=0){hist.cena='fim';hist.trava=true;hist.fim=0;pj.vx=0;sfx.estoura();}}
  if(hist.cena==='livre'&&hist.visto.has(4)&&!hist.igreja){hist.sino-=dt;if(hist.sino<0){hist.sino=11;sfx.sino();}}
  if(Math.abs(pj.vx)>60&&hist.t>3)feito('anda');if(!pj.piso&&pj.z>20)feito('pulo');if(pj.piso&&pj.z>70)feito('sobe');if(pj.est==='esquiva')feito('esquiva');if(pj.combo===3)feito('combo');if(selo&&selo.n>0)feito('violeta');if(ult.fase==='corte')feito('ult');if(pj.contra>0)feito('defesa');if(clarao.t>0)feito('instante');
  hist.dica=null;for(const d of DICAS)if(pj.x>=d[0]&&pj.x<d[1]&&!hist.feitos.has(d[2])){hist.dica=d[3];break;}}
function desenhaHistoriaMundo(cx){const t=amb.t;
  if(!hist.espada){const x=ESPADA-cx,y=chao(ESPADA);luz(x,y-30,40+Math.sin(t*2)*4,'#4a6cff',.55);lamina(x,y-48,Math.PI/2,50);const k=(t*.6)%1;riscoFino(x,y-45+k*42,0,5*(1-k),1,'#ffffff','#9fc0ff');if(Math.random()<.12)solta(ESPADA+rand(-9,9),y-rand(50),0,rand(-26,-8),rand(.6,1.1),['#dfe8ff','#7d6cff','#2b2560'],{});}
  for(const r of RELATOS){if(hist.lidos.has(r[0]))continue;const x=r[0]-cx,y=chao(r[0])-r[1]-9+Math.sin(t*2+r[0])*1.5;if(x<-20||x>W+20)continue;luz(x,y,15,'#ffb45e',.6);R(g,x-4,y-5,8,9,'#e8dcc4');R(g,x-4,y-5,8,1,'#fff6de');for(const j of[-2,0,2])R(g,x-3,y+j,5,1,'#8a6f5c');}
  for(const f of frutos){if(f.espera>0)continue;const x=f.x-cx,y=chao(f.x)-f.z-9+Math.sin(t*2.2+f.x)*1.6,v=f.tipo==='vida';if(x<-20||x>W+20)continue;luz(x,y,13,v?'#ff5a3a':'#8a5cff',.55);R(g,x-1,y-7,2,3,'#7d5a4b');for(const[a,b]of[[-4,-3],[1,-4],[-2,1]]){R(g,x+a,y+b,4,4,v?'#8f2a2a':'#4a2f8f');R(g,x+a+1,y+b,2,2,v?'#ff8a5c':'#b99aff');R(g,x+a+1,y+b,1,1,'#ffffff');}}
  if(hist.visto.has(5)&&!hist.igreja){const x=BARREIRA-cx;if(x<W+40)for(let j=0;j<46;j++){const y=chao(BARREIRA)-j*4,s=Math.sin(t*2.4+j*.5)*7;R(g,x-9+s,y,18+Math.sin(t*3+j)*5,4,j%2?'#0b0711':'#1a1030');if(j%4===0)R(g,x+s*1.4,y,2,1,'#8a5cff');}}
  if(passagemAberta()){const x=TX-cx,y=chao(TX);luz(x,y-24,70+Math.sin(t*3)*6,'#8a4dff',.9);for(let i=0;i<5;i++){const a=t*1.4+i*1.26;raio(x,y-24,x+Math.cos(a)*27,y-24+Math.sin(a)*24,'#d9a0ff');}}}
const frutos=FRUTOS.map(([x,tipo,z])=>({x,tipo,z,espera:0}));
function passoFrutos(dt){for(const f of frutos){if(f.espera>0){f.espera-=dt;continue;}if(Math.abs(pj.x-f.x)>15||Math.abs(pj.z-f.z-4)>26||pj.hp<=0)continue;
  if(f.tipo==='vida'){if(pj.hp>=pj.hpMax)continue;pj.hp=Math.min(pj.hpMax,pj.hp+2);}else{if(pj.guarda>=4&&ult.cd<=0)continue;pj.guarda=4;ult.cd=0;}
  f.espera=15;sfx.fruto();const c=f.tipo==='vida'?['#ffd0b0','#ff5a3a','#5c0f22']:['#efe0ff','#8a5cff','#2c1850'];for(let i=0;i<18;i++){const a=i/18*TAU;solta(pj.x,chao(pj.x)-pj.z-24,Math.cos(a)*70,Math.sin(a)*70,.5,c,{a:.93,s:2});}}}
function quebra(t,max){const l=[''];for(const p of t.split(' ')){if((l[l.length-1]+' '+p).length>max)l.push(p);else l[l.length-1]+=(l[l.length-1]?' ':'')+p;}return l;}
function desenhaHistoriaTela(cx,cy){
  if(hist.cena==='cova'&&hist.preto>0){g.globalAlpha=hist.preto;R(g,0,0,W,H,'#030208');g.globalAlpha=1;const t=hist.t;g.globalAlpha=clamp(Math.min(t*1.5,(3.4-t)*2),0,1);textoS(g,'A NOITE CAIU E NÃO SAIU MAIS.',W/2,118,'#b7a8ef',2,.5);textoS(g,'O MUNDO ACABOU FUGINDO.',W/2,138,'#7a6fa8',2,.5);g.globalAlpha=1;}
  if(balao&&pj.hp>0&&!ultAtiva()){const n=balao.texto.slice(0,balao.t*34|0),x=clamp(pj.x-cx,larg(balao.texto)/2+10,W-larg(balao.texto)/2-10),y=chao(pj.x)-pj.z-cy-72;g.globalAlpha=Math.min(1,(balao.dur-balao.t)*4);const l=larg(balao.texto);R(g,x-l/2-5,y-4,l+10,13,'#07050d');R(g,x-l/2-5,y+9,l+10,1,'#8f7dff');R(g,clamp(pj.x-cx,x-l/2,x+l/2)-1,y+10,3,2,'#8f7dff');texto(g,n,x-l/2,y,'#f4f0ff');g.globalAlpha=1;}
  if(gritos.length){const q=gritos[0],k=outCubic(q.t/.18);g.globalAlpha=Math.min(1,(1.5-q.t)*3);textoS(g,q.texto,W/2,62,q.c,k<1?3:2,.5);const w=larg(q.texto,2)/2+18;riscoFino(W/2,78,0,w*k,1,'#ffffff',q.c);g.globalAlpha=1;}
  if(legendas.length){const l=legendas[0],ls=quebra(l.texto,54),y=H-13-ls.length*14;g.globalAlpha=Math.min(1,l.t*5,(l.dur-l.t)*5)*.86;R(g,0,y-14,W,ls.length*14+27,'#05030a');g.globalAlpha=Math.min(1,l.t*5,(l.dur-l.t)*5);textoS(g,l.quem,W/2,y-10,l.quem===EU?'#9fc0ff':'#ffb45e',1,.5);let n=l.t*40|0;ls.forEach((s,i)=>{textoS(g,s.slice(0,Math.max(0,n)),W/2-larg(s,2)/2,y+3+i*14,'#f4f0ff',2);n-=s.length;});g.globalAlpha=1;}
  else if(hist.dica&&!hist.trava){const w=larg(hist.dica)+18,y=H-27;g.globalAlpha=.8;R(g,W/2-w/2,y-5,w,15,'#07050d');g.globalAlpha=1;R(g,W/2-w/2,y-5,1,15,'#8f7dff');R(g,W/2+w/2,y-5,1,15,'#8f7dff');texto(g,hist.dica,W/2,y,'#efe8ff',1,.5);}
  if(hist.cena==='fim'){const t=hist.fim;g.globalAlpha=smooth(t/1.6);R(g,0,0,W,H,'#05030a');g.globalAlpha=smooth(t-1.4);textoS(g,'DO OUTRO LADO, ALGUÉM CHAMA O SEU NOME.',W/2,104,'#b7a8ef',1,.5);g.globalAlpha=smooth(t-3);textoS(g,'FIM DO CAPÍTULO 1',W/2,124,'#f4f0ff',3,.5);textoS(g,'RELATOS '+hist.lidos.size+'/4   ·   T JOGAR DE NOVO',W/2,158,'#8a7fb0',1,.5);g.globalAlpha=1;}}
