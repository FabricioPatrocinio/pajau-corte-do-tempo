// Base: tela, utilitários, entrada e fonte em pixel. Tudo em script clássico para abrir com duplo clique.
'use strict';
const LB=480,AB=270;let W=LB,H=AB;                         // tela base e vista atual do mundo (ver visao.js)
const CAP3=8840,CAP4=12440,CAP5=16100,capDe=x=>x<=CAP1?1:x<CAP3?2:x<CAP4?3:x<CAP5?4:5;                 // CAP3 = onde começa o mundo de dia (brejo.js), separado do noturno
const CHAO=218,CAP1=4150,MUNDO=8700,TOPO=270,TOPO5=560,TX=CAP1-82;   // TOPO = céu extra para escalar, TOPO5 = o da cidade, com prédio alto; TX = túnel
// 1080p = escala 4 exata
const tela=document.getElementById('jogo'),saida=tela.getContext('2d',{alpha:false});
const buf=document.createElement('canvas');const DP=4;                                                // pontos por unidade do mundo: 4 = Full HD, o Pajau no tamanho real da prancha
function medeBuf(){buf.width=W*DP;buf.height=H*DP;G.setTransform(DP,0,0,DP,0,0);G.imageSmoothingEnabled=false;}
const G=buf.getContext('2d',{alpha:false});medeBuf();
let g=G;                                                   // g = onde se desenha agora: mundo, céu ou HUD

const margem={a:0,b:CAP1};                                // trecho do mundo que o capítulo atual usa
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
const outCubic=t=>1-Math.pow(1-clamp(t,0,1),3);
const rand=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
function semente(s){return()=>(s=(s*16807)%2147483647)/2147483647;}
// Altura do chão: ondulação leve mais colinas [centro, meia largura, altura]. Construções ficam fora das colinas.
const COLINAS=[[440,130,16],[1340,170,34],[1890,130,22],[2500,140,26],[2740,150,20],[3150,120,24],[4830,140,20],[5420,150,-6],[5960,150,24],[6450,170,-24]];
const PLANOS=[];                                           // trechos sem relevo [x0, x1, altura]: asfalto e pontes
function chao(x){const borda=Math.min(1,Math.max(0,(x-60)/160),Math.max(0,(Math.abs(x-4230)-270)/160));let y=CHAO-borda*(3+Math.sin(x*.0105)*3+Math.sin(x*.0237+1)*2);for(const[c,l,h]of COLINAS){const d=Math.abs(x-c);if(d<l)y-=h*(.5+.5*Math.cos(d/l*Math.PI));}if(x>CAP4)for(const[a,b,h]of PLANOS)if(x>a&&x<b)y=lerp(y,h,smooth(Math.min(x-a,b-x)/70));return y;}

function novo(w,h){const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);const q=c.getContext('2d');q.imageSmoothingEnabled=false;return[c,q];}
function R(q,x,y,w,h,c){q.fillStyle=c;q.fillRect(Math.round(x),Math.round(y),w,h);}
function linha(q,x0,y0,x1,y1,c,e=1){              // Bresenham: sem serrilhado suavizado
  x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);q.fillStyle=c;
  const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let er=dx+dy;
  for(let i=0;i<900;i++){q.fillRect(x0,y0,e,e);if(x0===x1&&y0===y1)break;const d=2*er;if(d>=dy){er+=dy;x0+=sx;}if(d<=dx){er+=dx;y0+=sy;}}
}
const hex=s=>[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)];
const mistura=(a,b,t)=>{const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>Math.round(lerp(v,q[i],t)).toString(16).padStart(2,'0')).join('');};
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
const dither=(x,y)=>BAYER[(y&3)*4+(x&3)];
// Ruído de valor, periódico em px para camadas que se repetem.
function ruido(s,px=1e9){const t=new Float32Array(4096),r=semente(s);for(let i=0;i<4096;i++)t[i]=r();
  const v=(x,y)=>t[(((x%px)+px)%px*57+y*131)&4095];
  return(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=smooth(x-i),b=smooth(y-j);return lerp(lerp(v(i,j),v(i+1,j),a),lerp(v(i,j+1),v(i+1,j+1),a),b);};}

// ---------- tela: amplia em escala inteira e só depois encaixa, para o pixel ficar uniforme ----------
function ajusta(){const dpr=window.devicePixelRatio||1,e=Math.min(innerWidth/LB,innerHeight/AB),k=DP*Math.max(1,Math.ceil(e*dpr/DP-.01));
  tela.width=LB*k;tela.height=AB*k;tela.style.width=Math.floor(LB*e)+'px';tela.style.height=Math.floor(AB*e)+'px';saida.imageSmoothingEnabled=false;}
addEventListener('resize',ajusta);ajusta();

// ---------- entrada ----------
const teclas=Object.create(null),rato={x:W*.7,y:H*.6,usa:false},fila={pulo:0,golpe:0,lamina:0,esquiva:0,defesa:0,desce:0};   // fila = buffer em segundos
const aoApertar=[],aoSoltar=[];let modoTeste=false;
const BUF=.16;
// quem joga só no teclado bate com J, saca com K e some com L; a mira acha o inimigo sozinha até o mouse se mexer
const ATALHO={KeyJ:'Mouse0',KeyK:'Mouse2',KeyL:'ShiftLeft'};
// porta única de entrada: menu aberto fica com a tecla; pausa vem antes de tudo. Devolve true quando a tecla é do jogo
function aperta(c,crua=c){if(menu.tela){teclaDoMenu(crua);return false;}if(c==='Escape'||c==='KeyP'){abrePausa();return false;}aoApertar.forEach(f=>f(c));
  if(['Space','KeyW','ArrowUp'].includes(c)&&!(pad.ativo&&c==='KeyW'))fila.pulo=BUF;else if(c==='ShiftLeft'||c==='ShiftRight')fila.esquiva=BUF;else if(c==='KeyS'||c==='ArrowDown')fila.desce=BUF;else if(c==='Mouse0')fila.golpe=.24;else if(c==='Mouse2')fila.lamina=BUF;return true;}
addEventListener('keydown',e=>{if(['Space','ArrowUp','ArrowLeft','ArrowRight','ArrowDown','Backspace'].includes(e.code))e.preventDefault();
  if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const c=ATALHO[e.code]||e.code;if(c!==e.code)rato.usa=false;if(aperta(c,e.code))teclas[c]=true;});
addEventListener('keyup',e=>{const c=ATALHO[e.code]||e.code;teclas[c]=false;aoSoltar.forEach(f=>f(c));});
addEventListener('blur',()=>{for(const k in teclas)teclas[k]=false;aoSoltar.forEach(f=>f('KeyR'));});
function aponta(e){const r=tela.getBoundingClientRect();rato.x=(e.clientX-r.left)*W/r.width;rato.y=(e.clientY-r.top)*H/r.height;}
addEventListener('pointermove',e=>{aponta(e);if(Math.hypot(e.movementX,e.movementY)>2)rato.usa=true;});
tela.addEventListener('pointerdown',e=>{e.preventDefault();aponta(e);rato.usa=true;if(aperta('Mouse'+e.button))teclas['Mouse'+e.button]=true;});
addEventListener('pointerup',e=>{teclas['Mouse'+e.button]=false;});
addEventListener('contextmenu',e=>e.preventDefault());

// ---------- fonte 3x5 ----------
const GLIFOS={A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',J:'001001001101010',K:'101101110101101',L:'100100100100111',M:'101111111101101',N:'110101101101101',O:'010101101101010',P:'110101110100100',Q:'010101101111011',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',V:'101101101101010',W:'101101111111101',X:'101101010101101',Y:'101101010010010',Z:'111001010100111',
0:'111101101101111',1:'010110010010111',2:'110001010100111',3:'110001010001110',4:'101101111001001',5:'111100110001110',6:'011100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001110','!':'010010010000010','.':'000000000000010',':':'000010000010000','/':'001001010100100','-':'000000111000000','+':'000010111010000','·':'000000010000000',',':'000000000010100','?':'110001010000010'};
const ACENTO={'Á':'A´','Â':'A^','Ã':'A~','À':'A´','É':'E´','Ê':'E^','Í':'I´','Ó':'O´','Ô':'O^','Õ':'O~','Ú':'U´','Ç':'C,'};
function larg(t,e=1){return t.length*4*e-e;}
function texto(q,t,x,y,c,e=1,alinha=0){t=t.toUpperCase();x=Math.round(x-larg(t,e)*alinha);y=Math.round(y);q.fillStyle=c;
  for(const ch of t){const a=ACENTO[ch],gl=GLIFOS[a?a[0]:ch];if(gl)for(let i=0;i<15;i++)if(gl[i]==='1')q.fillRect(x+(i%3)*e,y+(i/3|0)*e,e,e);
    if(a){const m=a[1];if(m==='´')q.fillRect(x+e,y-2*e,e,e);else if(m===',')q.fillRect(x+e,y+5*e,e,e);else{q.fillRect(x,y-2*e,e*2,e);}}x+=4*e;}}
function textoS(q,t,x,y,c,e=1,al=0){texto(q,t,x+1,y+1,'#05030a',e,al);texto(q,t,x,y,c,e,al);}

const imgs={};let prontos=0,totalImg=0;
for(const n of['pajau','pajau-sem','cangaceiro','lobo']){totalImg++;const i=new Image();i.onload=()=>prontos++;i.onerror=()=>console.error('sprite não carregou:',n);i.src='../assets/gerados/'+n+'.png';imgs[n]=i;}
