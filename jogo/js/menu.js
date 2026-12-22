// Menus: título, pausa, controles e fim de capítulo. Tudo funciona igual no teclado, no mouse e no controle.
// Com um menu aberto nenhuma tecla chega ao jogo (veja `aperta`, em base.js).
'use strict';
const menu={tela:'titulo',i:0,t:0,volta:null,de:0,topo:0,mouse:false};
// No jogo online futuro ninguém para o mundo (decisão do usuário): com jogo.online ligado o menu abre por cima e a luta continua.
const pausado=()=>!!menu.tela&&jogo.comecou&&hist.cena!=='fim'&&!jogo.online;
const temSalvo=()=>(leSalvo()?.cap||1)>1,temCap4=()=>{const a=leSalvo();return !!a&&(a.cap>=4||!!a.melhor?.[3]);},temCap3=()=>{const a=leSalvo();return !!a&&(a.cap>=3||!!a.melhor?.[2]);};
const MUSICA=()=>['MÚSICA: '+(som.musicaOn?'LIGADA':'DESLIGADA'),alternaMusica];
const CONTROLES=['CONTROLES',()=>{menu.volta=menu.tela;menu.de=menu.i;abreMenu('controles');}];
const TELAS={
  titulo:()=>[...(temCap4()?[['CONTINUAR NO CAPÍTULO 4',()=>comeca(continuaCap4)]]:[]),...(temCap3()?[[temCap4()?'VOLTAR AO CAPÍTULO 3':'CONTINUAR NO CAPÍTULO 3',()=>comeca(continuaCap3)]]:[]),...(temSalvo()?[[temCap3()?'VOLTAR AO CAPÍTULO 2':'CONTINUAR NO CAPÍTULO 2',()=>comeca(continuaCap2)]]:[]),[temSalvo()?'JOGAR DESDE O COMEÇO':'JOGAR',()=>comeca(novoJogo)],CONTROLES,OPCOES,MUSICA()],
  pausa:()=>[['CONTINUAR',fechaMenu],['RECOMEÇAR O CAPÍTULO',()=>comeca(recomecaCapitulo)],CONTROLES,OPCOES,MUSICA(),['VOLTAR AO INÍCIO',vaiAoTitulo]],
  fim:()=>[...(hist.cap===1?[['SEGUIR PARA O CAPÍTULO 2',()=>comeca(comecaCap2)]]:hist.cap===2?[['SEGUIR PARA O CAPÍTULO 3',()=>comeca(comecaCap3)]]:hist.cap===3?[['SEGUIR PARA O CAPÍTULO 4',()=>comeca(comecaCap4)]]:[]),['JOGAR DE NOVO',()=>comeca(recomecaCapitulo)],['VOLTAR AO INÍCIO',vaiAoTitulo]],
  controles:()=>[['VOLTAR',voltaMenu]],opcoes:()=>TELA_OP,teclas:()=>TELA_TECLAS};
// [y da primeira linha, altura da linha, linhas visíveis]; ONDE_G vale com a interface grande
const ONDE={titulo:[166,13,9],pausa:[112,15,9],fim:[222,12,9],controles:[244,12,9],opcoes:[48,14,13],teclas:[48,11,17]},ONDE_G={titulo:[158,19,5],pausa:[98,21,6],fim:[222,12,9],controles:[250,12,9],opcoes:[50,20,9],teclas:[50,20,9]};
const onde=()=>(opc.interface?ONDE_G:ONDE)[menu.tela];
// a lista só anda quando a linha escolhida sairia da tela
function topoMenu(){const t=TELAS[menu.tela]().length,n=onde()[2];return menu.topo=clamp(clamp(menu.topo,menu.i-n+1,menu.i),0,Math.max(0,t-n));}
function abreMenu(n,i=0){menu.tela=n;menu.i=i;menu.t=0;menu.topo=0;menu.mouse=false;}
function limpaFila(){for(const k in fila)fila[k]=0;}
function silencio(v){if(v){som.ctx?.suspend();som.musica.pause();}else{som.ctx?.resume().catch(()=>{});if(som.iniciado&&som.musicaOn)som.musica.play().catch(()=>{});}}
function abrePausa(){if(!jogo.comecou||menu.tela||hist.cena==='fim')return;if(ult.fase==='carga')ult.fase='nada';for(const k in teclas)teclas[k]=false;abreMenu('pausa');if(!jogo.online)silencio(true);toca('saque',.3,1.3);}
function fechaMenu(){menu.tela=null;limpaFila();silencio(false);}
function voltaMenu(){if(menu.tela==='opcoes'||menu.tela==='teclas')voltaOpcoes();else if(menu.tela==='controles')abreMenu(menu.volta,menu.de);else if(menu.tela==='pausa')fechaMenu();}
function comeca(f){fechaMenu();jogo.comecou=true;f();limpaFila();}
function recomecaCapitulo(){hist.cap===4?continuaCap4():hist.cap===3?continuaCap3():hist.cap===2?continuaCap2():novoJogo();}
function vaiAoTitulo(){silencio(false);novoJogo();jogo.comecou=false;jogo.t=0;Object.assign(hist,{cena:'nada',trava:false,fim:0});Object.assign(pj,{x:110,est:'livre',t:0});hud.ajuda=0;poente.k=0;pj.lama=0;clima.chuva=1;abreMenu('titulo');limpaFila();}
function alternaMusica(){aoApertar.forEach(f=>f('KeyM'));if(pausado())som.musica.pause();}
function escolhe(){const o=TELAS[menu.tela]()[menu.i];if(!o||menu.t<.12)return;toca('lanca',.35,1.1);o[1]();}
function anda(d){const n=TELAS[menu.tela]().length;if(n<2)return;menu.i=(menu.i+d+n)%n;menu.mouse=false;toca('saque',.14,1.7);}
const sobMouse=()=>{const[y,h,n]=onde(),e=LB/visao.vw,l=Math.floor((rato.y*e-y+h/2-2)/h),i=l+topoMenu();return l>=0&&l<n&&i<TELAS[menu.tela]().length&&Math.abs(rato.x*e-LB/2)<(menu.tela==='opcoes'||menu.tela==='teclas'?170:110)?i:-1;};
// toda tecla passa por aqui enquanto há menu
function teclaDoMenu(c){iniciaSom();if(prontos<totalImg)return;if(op.espera){if(c==='Escape'||c.startsWith('Mouse'))largaTecla();return;}if(c==='KeyF'){aoApertar.forEach(f=>f(c));return;}if(c==='KeyM'){alternaMusica();return;}
  if(c==='KeyW'||c==='ArrowUp')anda(-1);else if(c==='KeyS'||c==='ArrowDown')anda(1);else if(c==='KeyA'||c==='ArrowLeft')ajustaOpcao(-1);else if(c==='KeyD'||c==='ArrowRight')ajustaOpcao(1);else if(['Enter','NumpadEnter','Space','KeyJ'].includes(c))escolhe();else if(['Escape','Backspace','KeyP'].includes(c))voltaMenu();
  else if(c==='Mouse0'){const i=sobMouse();if(i>=0){menu.i=i;escolhe();}}}
function passoMenu(dt){menu.t+=dt;passoOpcoes(dt);if(!menu.tela&&jogo.comecou&&hist.cena==='fim'&&hist.fim>4.8)abreMenu('fim');if(menu.tela&&menu.mouse&&!op.espera){const i=sobMouse();if(i>=0&&i!==menu.i){menu.i=i;toca('saque',.1,1.7);}}}
addEventListener('pointermove',e=>{if(Math.hypot(e.movementX,e.movementY)>1)menu.mouse=true;});
addEventListener('blur',()=>abrePausa());
let cheia=false;document.addEventListener('fullscreenchange',()=>{const s=!!document.fullscreenElement;if(cheia&&!s)abrePausa();cheia=s;});      // em tela cheia o navegador fica com o Esc
// ---------- desenho ----------
function tabelaControles(){const b=botao,v=pad.ativo;return[['CORRER','A D OU SETAS','ANALÓGICO'],['ANDAR','SEGURE C','ANALÓGICO DE LEVE'],['PULAR','ESPAÇO',b(0)],['DESCER','S','PARA BAIXO'],['COMBO DE ESPADA','J OU CLIQUE',b(2)],['SAQUES À DISTÂNCIA','K OU CLIQUE DIREITO',b(3)],['CORTE FINAL','K COM O MONSTRO FERIDO',b(3)+' COM ELE FERIDO'],['TELEPORTE','L OU SHIFT',b(1)+' OU '+b(5)],['SURGIR EM CIMA','W + L','PARA CIMA + '+b(1)],['DEFENDER','Q',b(4)+' OU '+b(6)],['CORTE DO TEMPO','SEGURE E SOLTE R','SEGURE E SOLTE '+b(7)],['MIRAR','SOZINHA OU MOUSE','SOZINHA OU ANALÓGICO DIR'],['PAUSA','ESC OU P',b(9)]].map(([a,t,c])=>[a,comTeclas(t),c,v]);}
const TITULOS={pausa:'PAUSA',controles:'CONTROLES',opcoes:'OPÇÕES',teclas:'TECLADO'};
function desenhaMenu(){if(!menu.tela)return;const n=menu.tela,[y0,h,vis]=onde(),k=outCubic(menu.t/.25),P=n==='pausa',op1=n==='opcoes'||n==='teclas',G=opc.interface;
  if(TITULOS[n]){g.globalAlpha=(P?.86:.9)*k;R(g,0,0,W,H,'#05030a');g.globalAlpha=k;textoS(g,TITULOS[n],W/2,P?(G?46:66):22,'#f4f0ff',P?4:2,.5);riscoFino(W/2,P?(G?75:95):40,-.02,(P?120:170)*k,1.6,'#ffffff','#8f7dff');}
  if(n==='controles'){if(G)tabelaControles().forEach(([a,t,c,v],i)=>{const y=50+i*15;for(const[s,x,cor]of[[a,76,'#a79cc4'],[v?c:t,206,'#ffffff']]){amplia(x,y);textoS(g,s,x,y,cor);normal();}});
    else{textoS(g,'TECLADO E MOUSE',196,49,pad.ativo?'#6a5f8f':'#d9a0ff');textoS(g,'CONTROLE',330,49,pad.ativo?'#d9a0ff':'#6a5f8f');tabelaControles().forEach(([a,t,c,v],i)=>{const y=62+i*14;if(i%2===0){g.globalAlpha=.35*k;R(g,62,y-5,370,14,'#1c1430');g.globalAlpha=k;}textoS(g,a,72,y,'#a79cc4');textoS(g,t,196,y,v?'#6a5f8f':'#ffffff');textoS(g,c,330,y,v?'#ffffff':'#6a5f8f');});}}
  const T=TELAS[n](),topo=topoMenu();
  if(n==='titulo')for(let i=0;i<6;i++){g.globalAlpha=.16*k;const w=236-i*22;R(g,W/2-w/2,y0-7+i,w,Math.min(vis,T.length)*h+10-i*2,'#05030a');}
  T.slice(topo,topo+vis).forEach((q,j)=>{const o=q[0],s=menu.i===topo+j,y=y0+j*h;g.globalAlpha=k;if(op1){desenhaOpcao(q,y,s);return;}amplia(W/2,y);textoS(g,o,W/2,y,s?'#ffffff':'#9d92c8',1,.5);if(s){const w=larg(o)/2+10,p=2*Math.sin(jogo.t*5);riscoFino(W/2-w-8-p,y+2,0,9,1.6,'#ffffff','#8f7dff');riscoFino(W/2+w+8+p,y+2,0,9,1.6,'#ffffff','#8f7dff');}normal();});
  const seta=(y,d)=>{for(let i=0;i<4;i++)R(g,W-52-i,y+i*d,1+i*2,1,'#8f7dff');};if(topo>0)seta(y0-1,1);if(topo+vis<T.length)seta(y0+(Math.min(vis,T.length)-1)*h+5,-1);      // tem mais linha acima ou abaixo
  if(P&&!G)textoS(g,'VOLTAR AO INÍCIO RECOMEÇA O CAPÍTULO ATUAL',W/2,206,'#5f5580',1,.5);if(op1)desenhaAvisoOp();
  const rodape=op1?(pad.ativo?(n==='opcoes'?'DIRECIONAL ESCOLHE E MUDA  ·  ':'DIRECIONAL ESCOLHE  ·  ')+botao(0)+' CONFIRMA  ·  '+botao(1)+' VOLTA':'W S ESCOLHE  ·  '+(n==='opcoes'?'A D MUDA  ·  ENTER CONFIRMA':'ENTER TROCA A TECLA')+'  ·  ESC VOLTA'):pad.ativo?botao(0)+' ESCOLHE'+(n==='titulo'?'':'  ·  '+botao(1)+' VOLTA'):'W S ESCOLHE  ·  ENTER CONFIRMA'+(n==='titulo'?'  ·  '+comTeclas('F')+' TELA CHEIA':'  ·  ESC VOLTA');
  if(n!=='fim'&&!(G&&n==='controles')){const y=G?H-10:H-14;amplia(W/2,y);textoS(g,rodape,W/2,y,'#6a5f8f',1,.5);normal();}g.globalAlpha=1;if(menu.mouse&&!pad.ativo)desenhaMira();}
