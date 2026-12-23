// Opções: volumes, conforto, tamanho do texto e teclado. Fica salvo no navegador, separado do progresso.
// Regra: com tudo no padrão, o jogo é idêntico ao de antes desta tela.
'use strict';
const CHAVE_OP='pajau-opcoes',OP0={musica:100,efeitos:100,ambiente:100,tremor:100,vibra:100,clarao:0,particula:0,legenda:0,interface:0,contraste:0};
const FAIXA={musica:100,efeitos:100,ambiente:100,tremor:100,vibra:150},GRANDE=1.5;      // vibra passa de 100 para quem quer o controle mais forte
// ação = [id, nome na tela, código que o jogo lê, tecla padrão]
const ACOES=[['esq','ANDAR PARA A ESQUERDA','KeyA','KeyA'],['dir','ANDAR PARA A DIREITA','KeyD','KeyD'],['cima','PARA CIMA','KeyW','KeyW'],['desce','DESCER','KeyS','KeyS'],['devagar','ANDAR DEVAGAR','KeyC','KeyC'],['pulo','PULAR','Space','Space'],['combo','COMBO DE ESPADA','Mouse0','KeyJ'],['saque','SAQUES','Mouse2','KeyK'],['tele','TELEPORTE','ShiftLeft','KeyL'],['defesa','DEFENDER','KeyQ','KeyQ'],['ult','CORTE DO TEMPO','KeyR','KeyR'],['pausa','PAUSA','KeyP','KeyP'],['ajuda','AJUDA RÁPIDA','KeyH','KeyH'],['musica','LIGAR A MÚSICA','KeyM','KeyM'],['tela','TELA CHEIA','KeyF','KeyF']];
const opc={...OP0,teclas:{},nomes:{}},op={espera:'',duvida:'',aviso:'',tAviso:0,certeza:'',prova:0,treme:0,volta:'titulo',de:0,quando:0};
const teclaDe=id=>opc.teclas[id]||ACOES.find(a=>a[0]===id)[3];
let mapa=Object.create(null);
// tecla física → código que o jogo lê. Tecla padrão que ficou sem dono vira '' e não faz nada. Setas e Shift seguem valendo até alguém usá-las.
function montaMapa(){mapa=Object.create(null);for(const a of ACOES)mapa[a[3]]='';for(const a of ACOES)mapa[teclaDe(a[0])]=a[2];}
const traduz=c=>c in mapa?mapa[c]:c;
const remapeou=()=>Object.keys(opc.teclas).length>0;
(function leOpcoes(){let a=null;try{a=JSON.parse(localStorage.getItem(CHAVE_OP));}catch{}if(a&&typeof a==='object'){for(const k in OP0)if(Number.isFinite(a[k]))opc[k]=clamp(Math.round(a[k]),0,FAIXA[k]||1);
    const txt=v=>typeof v==='string'&&v.length>0&&v.length<24;for(const[id,,,p]of ACOES)if(txt(a.teclas?.[id])&&a.teclas[id]!==p)opc.teclas[id]=a.teclas[id];for(const k in a.nomes||{})if(txt(a.nomes[k]))opc.nomes[k]=a.nomes[k];
    if(new Set(ACOES.map(q=>teclaDe(q[0]))).size<ACOES.length)opc.teclas={};}montaMapa();})();      // arquivo estragado com tecla repetida: volta ao padrão
function guardaOpcoes(){try{localStorage.setItem(CHAVE_OP,JSON.stringify(opc));}catch{}}
function avisaOp(t){op.aviso=t;op.tAviso=5;}

// ---------- som: cada nó entra no volume dele antes de chegar ao destino ----------
const canais=new Map();
function canal(n,dest){let m=canais.get(dest);if(!m)canais.set(dest,m={});if(!m[n]){m[n]=som.ctx.createGain();m[n].gain.value=opc[n]/100;m[n].connect(dest);}return m[n];}
function acertaVolumes(){for(const m of canais.values())for(const n in m)m[n].gain.value=opc[n]/100;}
function emAmbiente(f){const a=som.canal;som.canal='ambiente';try{f();}finally{som.canal=a;}}
// deixa ouvir ou sentir o que acabou de mudar; na pausa o som volta por um instante
function prova(k){if(k==='efeitos')toca('impacto',.6);else if(k==='tremor')op.treme=9;
  else if(k==='vibra'){const p=[...(navigator.getGamepads?.()||[])].find(q=>q&&q.connected);if(p)toqueVibra(p,.7,.5,.3);}
  else if(k==='musica'){if(!som.musicaOn&&opc.musica)alternaMusica();if(pausado()&&som.musicaOn){som.musica.volume=.16*opc.musica/100;som.musica.play().catch(()=>{});op.prova=1.6;}}
  else if(k==='ambiente'){if(pausado()){som.ctx?.resume().catch(()=>{});op.prova=1.6;}sfx.vento();}}
function passoOpcoes(dt){op.treme=Math.max(0,op.treme-dt*16);if((op.tAviso-=dt)<=0&&!op.espera)op.aviso='';if(op.prova>0&&(op.prova-=dt)<=0&&pausado())silencio(true);if(!pausado())op.prova=0;}

// ---------- imagem ----------
const tremor=()=>Math.max(fx.treme,op.treme)*opc.tremor/100;
const cabeParticula=()=>!opc.particula||fx.p.length<40||(fx.p.length<180&&Math.random()<.3);
// Clarões suaves: tira a claridade média da vista e não deixa subir de repente. Vale para qualquer clarão, até os que ainda serão criados.
// Escurece a cena inteira por igual, então olhos vermelhos e outros avisos de ataque continuam destacados; o HUD fica de fora.
// Só com mistura de cores: em file:// o navegador proíbe ler os pontos da tela (getImageData).
const SUAVE={sobe:.022,folga:.05,piso:3};let med=null;                     // sobe = segundos para o teto subir 1 nível de 255
function pinta(q,modo,c,a=1){q.globalCompositeOperation=modo;q.globalAlpha=a;if(typeof c==='string'){q.fillStyle=c;q.fillRect(0,0,1,1);}else q.drawImage(c,0,0,1,1);}
function seguraClarao(){const agora=performance.now(),novo1=!med;if(!opc.clarao){op.quando=0;return;}
  if(novo1)med=[[60,34],[8,5],[1,1],[1,1],[1,1]].map(([w,h])=>{const p=novo(w,h);p[1].imageSmoothingEnabled=true;p[1].imageSmoothingQuality='medium';return p;});
  const[a,b,y,ref,k]=med;a[1].drawImage(buf,0,0,60,34);b[1].drawImage(a[0],0,0,8,5);pinta(y[1],'source-over',b[0]);
  if(!op.quando){pinta(ref[1],'source-over',y[0]);op.quando=agora;}
  const n=Math.min(6,Math.floor((agora-op.quando)/1000/SUAVE.sobe));if(n>0){op.quando=n===6?agora:op.quando+n*SUAVE.sobe*1000;pinta(ref[1],'lighter',`rgb(${n},${n},${n})`);}pinta(ref[1],'darken',y[0]);      // sobe devagar, desce na hora
  const q=k[1];pinta(q,'source-over',y[0]);pinta(q,'difference','#ffffff');const inv=y[1];pinta(inv,'source-over',ref[0]);pinta(inv,'lighter',ref[0],SUAVE.folga);pinta(inv,'lighter',`rgb(${SUAVE.piso},${SUAVE.piso},${SUAVE.piso})`);
  pinta(inv,'color-dodge',k[0]);                                           // teto ÷ claridade, no máximo 1
  g.globalCompositeOperation='multiply';g.drawImage(y[0],0,0,W,H);g.globalCompositeOperation='source-over';}
// Letra e HUD grandes: o HUD passa a ter o dobro de pontos, e 1,5 vez cai em pixel inteiro.
function palcoHud(){const e=opc.interface||opc.legenda?2:1;if(hudB.width!==LB*e){hudB.width=LB*e;hudB.height=AB*e;hudQ.imageSmoothingEnabled=false;}palco(hudQ,LB,AB);g.setTransform(e,0,0,e,0,0);}
// aumenta em volta do ponto (x,y); desce = empurra para baixo. Sempre fecha com normal().
function amplia(x,y,desce=0,liga=opc.interface){g.save();if(!liga)return;g.translate(x,y+desce);g.scale(GRANDE,GRANDE);g.translate(-x,-y);}
const normal=()=>g.restore();
const claro=c=>{if(!/^#[0-9a-f]{6}$/i.test(c))return c;const[r,v,b]=hex(c),y=(r*.3+v*.59+b*.11)/255;return y<.72?mistura(c,'#ffffff',clamp((.72-y)/(1-y),0,1)):c;};
function textoForte(q,t,x,y,c,e,al){t=t.toUpperCase();const X=Math.round(x-larg(t,e)*al);y=Math.round(y);q.fillStyle='#000000';[...t].forEach((ch,j)=>{const a=ACENTO[ch],gl=GLIFOS[a?a[0]:ch];if(!gl)return;for(let i=0;i<15;i++)if(gl[i]==='1')q.fillRect(X+j*4*e+(i%3)*e-1,y+(i/3|0)*e-1,e+2,e+2);if(a)q.fillRect(X+j*4*e-1,a[1]===','?y+5*e-1:y-2*e-1,3*e+1,e+2);});texto(q,t,X,y,claro(c),e);}

// ---------- teclado ----------
const NOME_TECLA={Space:'ESPAÇO',ArrowLeft:'SETA ESQUERDA',ArrowRight:'SETA DIREITA',ArrowUp:'SETA CIMA',ArrowDown:'SETA BAIXO',ShiftLeft:'SHIFT',ShiftRight:'SHIFT DIREITO',Enter:'ENTER',NumpadEnter:'ENTER NUM',Backspace:'APAGAR',Semicolon:'PONTO E VÍRGULA',Quote:'ASPAS',Comma:'VÍRGULA',Period:'PONTO',Slash:'BARRA',IntlRo:'BARRA',Backslash:'BARRA INVERTIDA',IntlBackslash:'BARRA INVERTIDA',BracketLeft:'COLCHETE',BracketRight:'FECHA COLCHETE',Backquote:'CRASE',Minus:'TRAÇO',Equal:'IGUAL',Insert:'INSERT',Delete:'DELETE',Home:'HOME',End:'END',PageUp:'PAGE UP',PageDown:'PAGE DOWN'};
const nomeTecla=c=>opc.nomes[c]||NOME_TECLA[c]||c.replace(/^Key|^Digit/,'').replace(/^Numpad/,'NUM ').toUpperCase();
const TOKEN={A:'esq',D:'dir',W:'cima',S:'desce',C:'devagar',J:'combo',K:'saque',L:'tele',Q:'defesa',R:'ult',P:'pausa',H:'ajuda',M:'musica',F:'tela','ESPAÇO':'pulo'};
// Dicas são escritas com as teclas padrão; aqui viram as teclas do jogador. "A" só é tecla quando vem antes de "D".
function comTeclas(t){if(!remapeou())return t;const usadas=ACOES.map(a=>teclaDe(a[0]));if(usadas.includes('ShiftLeft'))t=t.replace(/ OU (W \+ )?SHIFT/,'');if(usadas.some(c=>c.startsWith('Arrow')))t=t.replace(/ OU SETAS/,'');
  return t.replace(/(?<!\p{L})(A(?=\s+D(?!\p{L}))|[DWSCJKLQRPHMF]|ESPAÇO)(?!\p{L})/gu,k=>nomeTecla(teclaDe(TOKEN[k])));}
// nos menus as teclas são fixas, para ninguém ficar preso; só tela cheia e música seguem o remapeamento
const NO_MENU=['KeyW','KeyS','KeyA','KeyD','KeyJ','KeyP','Space','Enter','NumpadEnter','Escape','Backspace','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
const teclaNoMenu=(crua,c)=>NO_MENU.includes(crua)?crua:c==='KeyF'||c==='KeyM'?c:crua==='KeyF'||crua==='KeyM'?'':crua;
function pedeTecla(id){op.espera=id;op.duvida='';op.aviso=pad.ativo?'APERTE A TECLA NOVA NO TECLADO. '+botao(1)+' CANCELA':'APERTE A TECLA NOVA. ESC CANCELA';}
function largaTecla(t=''){op.espera=op.duvida='';avisaOp(t);}
// devolve true quando a tecla foi usada para remapear
function capturaTecla(e){if(!op.espera)return false;e.preventDefault();if(e.repeat)return true;const c=e.code,id=op.espera;if(c==='Escape'){largaTecla();return true;}
  if(!c||/^(F\d+|Tab|CapsLock|NumLock|ScrollLock|ContextMenu|PrintScreen|Pause|Fn|(Control|Alt|Meta|OS).*)$/.test(c)){op.duvida='';op.aviso='ESSA TECLA É DO SISTEMA. ESCOLHA OUTRA';return true;}
  if(/^[a-z0-9ç]$/i.test(e.key)&&!c.startsWith('Numpad')&&e.key.toUpperCase()!==c.replace(/^Key|^Digit/,''))opc.nomes[c]=e.key.toUpperCase();
  const dono=ACOES.find(a=>a[0]!==id&&teclaDe(a[0])===c),n=nomeTecla(c);if(dono&&op.duvida!==c){op.duvida=c;op.aviso=n+' JÁ É '+dono[1]+'. APERTE DE NOVO PARA TROCAR AS DUAS';toca('saque',.2,.8);return true;}
  const antes1=teclaDe(id),poe=(i,k)=>{if(k===ACOES.find(a=>a[0]===i)[3])delete opc.teclas[i];else opc.teclas[i]=k;};if(dono)poe(dono[0],antes1);poe(id,c);montaMapa();guardaOpcoes();toca('lanca',.35,1.2);
  largaTecla(dono?'TROCADAS: '+dono[1]+' AGORA É '+nomeTecla(antes1):/^(Arrow|Shift)/.test(c)?n+' AGORA SÓ FAZ ISTO':'');return true;}

// ---------- telas ----------
const mudaOpcao=(k,d,volta)=>{const m=FAIXA[k];opc[k]=m?volta&&opc[k]>=m?0:clamp(Math.round(opc[k]/10)*10+d*10,0,m):opc[k]?0:1;acertaVolumes();guardaOpcoes();prova(k);};
const regua=(t,k)=>[t,()=>mudaOpcao(k,1,true),{k}],chave=(t,k,a,b)=>[t,()=>mudaOpcao(k,1),{k,v:()=>opc[k]?b:a}];
const comCerteza=(id,f)=>()=>{if(op.certeza!==id||op.tAviso<=0){op.certeza=id;avisaOp('APERTE DE NOVO PARA CONFIRMAR');return;}op.certeza='';f();montaMapa();acertaVolumes();guardaOpcoes();avisaOp('TUDO DE VOLTA AO PADRÃO');};
function teclasPadrao(){opc.teclas={};opc.nomes={};}
const OPCOES=['OPÇÕES',()=>{op.volta=menu.tela;op.de=menu.i;op.aviso='';abreMenu('opcoes');}];
const TELA_OP=[regua('MÚSICA','musica'),regua('EFEITOS','efeitos'),regua('AMBIENTE','ambiente'),regua('TREMOR DA CÂMERA','tremor'),regua('VIBRAÇÃO DO CONTROLE','vibra'),chave('CLARÕES','clarao','NORMAIS','SUAVES'),chave('PARTÍCULAS','particula','TODAS','POUCAS'),chave('LEGENDAS','legenda','NORMAIS','GRANDES'),chave('INTERFACE','interface','NORMAL','GRANDE'),chave('CONTRASTE','contraste','NORMAL','ALTO'),
  ['TECLADO',()=>{op.aviso='';abreMenu('teclas');},{v:()=>'MUDAR TECLAS'}],['VOLTAR TUDO AO PADRÃO',comCerteza('tudo',()=>{Object.assign(opc,OP0);teclasPadrao();})],['VOLTAR',()=>voltaMenu()]];
const TELA_TECLAS=[...ACOES.map(([id,n])=>[n,()=>pedeTecla(id),{v:()=>op.espera===id?'...':nomeTecla(teclaDe(id))}]),['VOLTAR AO PADRÃO',comCerteza('teclas',teclasPadrao)],['VOLTAR',()=>voltaMenu()]];
function voltaOpcoes(){op.certeza=op.aviso='';if(op.prova>0){op.prova=0;silencio(true);}if(menu.tela==='teclas')abreMenu('opcoes',TELA_OP.findIndex(o=>o[0]==='TECLADO'));else abreMenu(op.volta,op.de);}
function ajustaOpcao(d){const k=TELAS[menu.tela]()[menu.i]?.[2]?.k;if(k)mudaOpcao(k,d);}
function desenhaOpcao([t,,q],y,s,k){const xa=W/2-(opc.interface?170:112),xb=W/2+(opc.interface?24:22),c=s?'#ffffff':'#9d92c8';amplia(xa,y);textoS(g,t,xa,y,c);normal();if(!q){return;}
  amplia(xb,y);if(q.v)textoS(g,q.v(),xb,y,s?'#ffffff':'#d9a0ff');else{const m=FAIXA[q.k]/10;for(let i=0;i<m;i++)R(g,xb+i*5,y,4,5,i<Math.round(opc[q.k]/10)?(i>9?'#ff9a4d':s?'#ffffff':'#8f7dff'):'#2c2440');textoS(g,opc[q.k]+'',xb+m*5+6,y,c);}normal();
  if(s)riscoFino(xa-14-2*Math.sin(jogo.t*5),y+2,0,8,1.6,'#ffffff','#8f7dff');}
function desenhaAvisoOp(){if(!op.aviso)return;const y=opc.interface?238:243;amplia(W/2,y);textoS(g,op.aviso,W/2,y,'#ffd68c',1,.5);normal();}
