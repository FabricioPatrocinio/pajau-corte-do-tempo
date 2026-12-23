// Corpo do Pajau fora do ataque: parado, conversa, pulo, pouso, defesa, dor, morte e joelho (issue #28).
// Só escolhe quadros: nada aqui muda dano, física, tempo ou controle. As poses estão em ferramentas/desenhar_pajau.py (CORPO_*).
'use strict';
const CORPO_T={respira:7.2,pouso:.3,pousoMin:150,tranco:.26,baixa:.32,entra:.42,gesto:.34,morte:1.35};
const corpoEst={pouso:9,corre:false,tranco:9,baixa:9,antes:'',conv:0,fala:0,gente:false,quebra:false,doeu:9};
const CORPO_CENAS=['livre','velho','porta','amem','estrelas','come','desce','fim'];
// Conversa é com calma: nunca em combate, nem com chefe em cena, nem lendo relato.
const corpoConversa=()=>jogo.comecou&&legendas.length>0&&!legendas[0].quem.startsWith('RELATO')&&CORPO_CENAS.includes(hist.cena)&&!(hist.cena==='desce'&&desc.t>=DS.tiro)&&!['queda','luta','morre'].includes(hist.chefe)&&!emLuta();
// chamado quando o pé encontra o chão. Correndo, a passada recomeça no contato: o pé que pousa é o que segue no chão.
function corpoPousa(vz){if(-vz<CORPO_T.pousoMin)return;corpoEst.pouso=0;corpoEst.corre=Math.abs(pj.vx)>62&&pj.vx*pj.f>0;if(corpoEst.corre)pj.ciclo=0;}
const corpoTranco=()=>{corpoEst.tranco=0;};
const corpoSolto=()=>pj.est==='livre'&&apoiado()&&Math.abs(pj.vx)<=25&&!eixo();
function passoCorpo(dt){const c=corpoEst;c.pouso+=dt;c.tranco+=dt;c.baixa+=dt;c.doeu=pj.est==='dor'?0:c.doeu+dt;
  if(pj.est==='defesa'&&c.antes!=='defesa')c.tranco=9;
  if(c.antes==='defesa'&&pj.est==='livre'&&!(pj.contra>0&&fila.golpe>0))c.baixa=0;
  if(pj.est!=='livre'||!apoiado()||Math.abs(pj.vx)>25){c.baixa=9;if(!c.corre||pj.est!=='livre')c.pouso=9;}
  if(pj.est!=='dor')c.quebra=false;else if(pj.t<0)c.quebra=true;
  const fala=corpoConversa()&&corpoSolto();if(corpoConversa()&&legendas.some(l=>l.quem!==EU))c.gente=true;
  const sobe=(v,sim,s)=>clamp(v+(sim?dt:-dt)/s,0,1);
  c.conv=corpoSolto()?sobe(c.conv,fala||c.fala>0,CORPO_T.entra):0;                              // andou, a pose acaba na hora
  c.fala=c.conv>0?sobe(c.fala,fala&&c.conv>=1&&c.gente&&legendas[0].quem===EU,CORPO_T.gesto):0;      // a mão só sobe quando é ele quem fala com alguém
  if(!c.conv)c.gente=false;c.antes=pj.est;}
const corpoVolta=(t,n)=>((t|0)%n+n)%n;
function quadroParado(){const c=corpoEst,t=pj.clk;
  if(c.baixa<CORPO_T.baixa)return['Defesa',17+Math.min(5,c.baixa/CORPO_T.baixa*6|0)];
  if(c.pouso<CORPO_T.pouso&&!c.corre)return['Pouso',Math.min(8,c.pouso/CORPO_T.pouso*9|0)];
  if(c.fala>0)return['Fala',c.fala<1?Math.min(4,c.fala*5|0):5+corpoVolta(t*7,12)];
  if(c.conv>0)return['Conversa',c.conv<1?Math.min(4,c.conv*5|0):5+corpoVolta(t*6,16)];
  return['Idle',corpoVolta(t*CORPO_T.respira,16)];}
// no ar o quadro segue a velocidade, não o relógio: o topo dura o que o pulo durar
function quadroAr(){const v=pj.vz;if(v>0)return['Jump',clamp((305-v)/305*8|0,0,7)];if(pj.paira>0)return['Fall',corpoVolta(pj.clk*6,2)];return v>-290?['Fall',Math.min(4,-v/58|0)]:['Fall',5+corpoVolta(pj.clk*11,4)];}
function quadroDefesa(){const c=corpoEst;if(c.tranco<CORPO_T.tranco)return['Defesa',12+Math.min(4,c.tranco/CORPO_T.tranco*5|0)];return['Defesa',pj.t<.12?Math.min(3,Math.max(0,pj.t)/.03|0):4+corpoVolta((pj.t-.12)*6,8)];}
// guarda quebrada começa em t=-.45: o mesmo tombo, mais lento
const corpoDorDe=()=>corpoEst.quebra||pj.t<0?-.45:0,corpoBranco=()=>pj.est==='dor'&&pj.t-corpoDorDe()<.07;
function quadroDor(){const de=corpoDorDe();return['Take Hit',clamp((pj.t-de)/(.28-de)*8|0,0,7)];}
const quadroMorte=()=>['Death',clamp(pj.t/CORPO_T.morte*18|0,0,17)];
const quadroJoelho=()=>['Ajoelha',pj.t<.8?Math.max(0,pj.t*10|0):8+corpoVolta((pj.t-.8)*5.5,12)];
const quadroDaComida=()=>['Ajoelha',clamp(Math.min(pj.t*14,(1.25-pj.t)*14)|0,0,7)];
// empurrado pelo golpe, ele escorrega recolhendo o corpo em vez de piscar um quadro de corrida
const corpoRecua=()=>pj.est==='livre'&&corpoEst.doeu<.2&&!eixo()&&pj.vx*pj.f<-25;
const corpoPousoCorrendo=()=>corpoEst.corre&&corpoEst.pouso<.5&&pj.anim!=='Anda'&&(pj.ciclo||0)>=0&&(pj.ciclo||0)<.5;
// Lâmina da defesa: sai da bainha, trava na frente, treme no tranco e volta pela mesma boca. Devolve {e: ângulo, L: comprimento}.
function corpoLamina(){if(pj.anim!=='Defesa')return null;const an=IAI.bainha,q=pj.q;
  if(q<4){const k=outCubic(clamp(pj.t/.1,0,1));return{e:lerp(-.35,-1.2,k),L:lerp(22,LAMINA,k)};}
  if(q<12)return{e:-1.2,L:LAMINA};
  if(q<17){const k=corpoEst.tranco/CORPO_T.tranco;return{e:-1.2-.42*(1-k)*(1-k),L:LAMINA};}
  const k=clamp(corpoEst.baixa/CORPO_T.baixa,0,1);if(k<.4)return{e:lerp(-1.2,an-TAU,smooth(k/.4)),L:LAMINA};
  const m=ancora('m'),s=ancora('s');return q<22?{e:an,L:Math.hypot(m[0]-s[0],m[1]-s[1])}:null;}
