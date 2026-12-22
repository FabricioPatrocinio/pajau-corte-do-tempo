// Controle (Gamepad API). Traduz botões para as mesmas teclas do teclado; os dois funcionam juntos.
// Sem analógico direito a mira é automática: inimigo mais perto, de preferência para onde o jogador aponta.
'use strict';
const BOTOES={0:'Space',1:'ShiftLeft',2:'Mouse0',3:'Mouse2',4:'KeyQ',5:'ShiftLeft',6:'KeyQ',7:'KeyR',8:'KeyH',9:'Escape'};      // A B X Y LB RB LT RT SELECT START
const BOTOES_MENU={0:'Enter',1:'Escape',2:'Enter'};
const NOMES={xbox:['A','B','X','Y','LB','RB','LT','RT','SELECT','START'],ps:['XIS','BOLA','QUADRADO','TRIÂNGULO','L1','R1','L2','R2','SHARE','OPTIONS']};
const pad={cima:false,ativo:false,antes:{},noMenu:true,segura:false,treme:0,aviso:0,ps:false};
const botao=i=>NOMES[pad.ps?'ps':'xbox'][i];
const DICAS_PAD={anda:()=>'ANALÓGICO   ANDAR',pulo:()=>botao(0)+'   PULAR',combo:()=>botao(2)+'   COMBO DE 4 CORTES',violeta:()=>botao(3)+'   SAQUES. APERTE DE NOVO NO SOM DA BAINHA',sobe:()=>'PULE DE GALHO EM GALHO.  PARA BAIXO DESCE',esquiva:()=>botao(1)+'   SUMIR E SURGIR ADIANTE',acima:()=>'PARA CIMA + '+botao(1)+'   SURGIR EM CIMA DELES',ult:()=>'SEGURE  '+botao(7)+'  E SOLTE   CORTE DO TEMPO',defesa:()=>botao(4)+'   DEFENDER NA HORA CERTA ABRE O CONTRA-ATAQUE',chefe:()=>botao(4)+' NA HORA CERTA DEVOLVE AS ESPADAS.  PULE O FOGO'};
const textoDica=d=>pad.ativo&&DICAS_PAD[d[2]]?DICAS_PAD[d[2]]():d[3];
const ajudaPad=()=>[['ANALÓGICO','MOVER'],[botao(0),'PULAR'],[botao(1),'TELEPORTE'],[botao(4),'DEFENDER'],[botao(2),'COMBO'],[botao(3),'SAQUES'],[botao(7),'SEGURAR']];
function apertaPad(c){if(aperta(c))teclas[c]=true;}
function miraPad(p,x){const c=centro(),rx=p.axes[2]||0,ry=p.axes[3]||0;let dx=pj.f*110,dy=0;
  if(Math.hypot(rx,ry)>.35){const m=Math.hypot(rx,ry);dx=rx/m*110;dy=ry/m*110;}
  else{let melhor=null,nota=1e9;for(const e of inimigos){if(!vivo(e))continue;const d=e.x-pj.x,a=Math.abs(d);if(a>(e.tipo==='boneco'?90:270)||e.z>200)continue;const n=a+(x&&d*x<0?400:0);if(n<nota&&!(x&&d*x<-12)){nota=n;melhor=e;}}if(melhor){dx=melhor.x-c[0];dy=meioY(melhor)-c[1];}else if(x)dx=x*110;}
  rato.x=c[0]+dx-cam.x;rato.y=c[1]+dy-cam.y;}
function passoControle(dt){pad.aviso=Math.max(0,pad.aviso-dt);const p=[...(navigator.getGamepads?.()||[])].find(q=>q&&q.connected);
  if(!p){pad.devagar=false;if(pad.ativo){pad.ativo=false;abrePausa();}if(!rato.usa)miraPad({axes:[]},eixo());for(const c in pad.antes)if(pad.antes[c]){teclas[c]=false;aoSoltar.forEach(f=>f(c));}pad.antes={};pad.cima=false;return;}
  const on=i=>!!p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.4),ex=p.axes[0]||0,ey=p.axes[1]||0,agora={};
  // ao abrir ou fechar um menu, os botões só voltam a valer depois de soltos: o A que escolhe não vira pulo
  const m=!!menu.tela;if(m!==pad.noMenu){pad.noMenu=m;pad.segura=true;}let algum=false;for(let i=0;i<10;i++)if(on(i))algum=true;if(!algum)pad.segura=false;else pad.ativo=true;
  if(!pad.segura){const B=m?BOTOES_MENU:BOTOES;for(const i in B)if(on(i))agora[B[i]]=true;if(m&&on(9))agora[menu.tela==='titulo'||menu.tela==='fim'?'Enter':'Escape']=true;}
  const x=on(15)||ex>.35?1:on(14)||ex<-.35?-1:0;pad.devagar=!on(14)&&!on(15)&&Math.abs(ex)>.35&&Math.abs(ex)<.72;      /* meio analógico = andar */if(x)agora[x>0?'KeyD':'KeyA']=true;if(on(13)||(ey>.65&&Math.abs(ex)<.6))agora.KeyS=true;
  if(Object.keys(agora).length||Math.hypot(p.axes[2]||0,p.axes[3]||0)>.35){if(!pad.ativo)pad.ps=/054c|playstation|dualsense|dualshock|sony/i.test(p.id);pad.ativo=true;}
  if(pad.ativo)miraPad(p,x);else if(!rato.usa)miraPad({axes:[]},eixo());
  pad.cima=on(12)||(ey<-.5&&Math.abs(ex)<.75);
  if(m&&(on(12)||ey<-.65))agora.KeyW=true;
  const lado=c=>c==='KeyD'||c==='KeyA';for(const c in agora)if(!pad.antes[c]){if(lado(c))teclas[c]=true;else apertaPad(c);}
  for(const c in pad.antes)if(!agora[c]){teclas[c]=false;aoSoltar.forEach(f=>f(c));}pad.antes=agora;
  if(pausado()){pad.treme=fx.treme;return;}
  if(!passoVibra(p,dt)&&pad.ativo&&fx.treme>pad.treme+1.4){const f=clamp(fx.treme/12,.12,1);p.vibrationActuator?.playEffect?.('dual-rumble',{duration:80+f*220,strongMagnitude:f,weakMagnitude:f*.6})?.catch?.(()=>{});}pad.treme=fx.treme;}
addEventListener('gamepadconnected',e=>{pad.aviso=4;pad.ps=/054c|playstation|dualsense|dualshock|sony/i.test(e.gamepad.id);});
// teclado ou mouse usados: dicas e mira voltam para eles. O navegador só libera som depois de um clique ou tecla de verdade.
for(const t of['keydown','pointerdown'])addEventListener(t,()=>{pad.ativo=false;if(pausado())return;if(som.ctx?.state==='suspended')som.ctx.resume();if(som.iniciado&&som.musicaOn&&som.musica.paused)som.musica.play().catch(()=>{});});
addEventListener('pointermove',e=>{if(Math.hypot(e.movementX,e.movementY)>2)pad.ativo=false;});
function desenhaAvisoPad(){const mudo=pad.ativo&&!pausado()&&som.ctx?.state==='suspended';if(pad.aviso<=0&&!mudo)return;textoS(g,mudo?'CLIQUE NA TELA UMA VEZ PARA LIGAR O SOM':'CONTROLE CONECTADO',W/2,menu.tela?7:H-42,'#9fe8ff',1,.5);}
