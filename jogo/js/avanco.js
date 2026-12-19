// Avanço (pedido do usuário, docs/14): segurar K ou triângulo e soltar. O toque curto continua sendo o saque.
// Ele se abaixa com a mão no cabo, atravessa tudo em linha reta e guarda a espada; os cortes abrem um a um atrás dele, e o último no clique.
// Carga cheia avisa com um clique da bainha, luz e vibração. Andar vira o corpo; pular, sumir, defender ou apanhar cancela.
'use strict';
const AVN={segura:.36,cheia:.42,corre:.13,longe:[125,215],cortes:[2,4],abre:.1,entre:.085,recarga:.55,alto:58};
const avn={seg:0,cd:0,t:0,n:0,x0:0,x1:0,y:0,cheio:false,fila:[],riscos:[]};
const carregando=()=>pj.est==='carrega',avancando=()=>pj.est==='carrega'||pj.est==='avanca';
const podeAvancar=()=>hist.espada&&!hist.trava&&!hist.paz&&!ultAtiva()&&!bai.fase&&!corr.on&&!rev.fase&&pj.hp>0&&apoiado();
function zeraAvanco(){Object.assign(avn,{seg:0,cd:0,t:0,n:0,cheio:false,fila:[],riscos:[]});if(avancando())pj.est='livre';}
function passoAvanco(dt){avn.cd=Math.max(0,avn.cd-dt);abreCortes(dt);
  if(bai.fase||ultAtiva()||corr.on||rev.fase)avn.seg=-99;                  // o toque que fez outra coisa não vira carga
  if(teclas.Mouse2)avn.seg+=dt;else avn.seg=0;
  if(pj.est==='avanca'){corre(dt);return;}
  if(!carregando()){const solto=pj.est==='livre'||pj.est==='guarda'||pj.est==='iaido'&&iai.t>=IAI.clique;if(teclas.Mouse2&&avn.seg>=AVN.segura&&avn.cd<=0&&solto&&podeAvancar())prepara();return;}
  avn.t+=dt;pj.vx*=Math.pow(.0005,dt);const ix=eixo();if(ix)pj.f=ix;
  if(!podeAvancar()||fila.pulo>0||fila.esquiva>0||fila.defesa>0||fila.golpe>0){avn.seg=-99;pj.est='livre';return;}
  const k=clamp(avn.t/AVN.cheia,0,1);if(Math.random()<dt*(30+60*k)){const[x,y]=bocaBainha(),a=rand(TAU),r=rand(22,44);solta(x+Math.cos(a)*r,y+Math.sin(a)*r*.7,-Math.cos(a)*r*3.2,-Math.sin(a)*r*2.2,.28,ROXO_A,{risco:1});}
  if(!avn.cheio&&k>=1){avn.cheio=true;encaixa(1.1);aco(620,.05,.6);vibra([0,.15,.7,.1]);fx.ondas.push({x:pj.x,y:peY()-2,r:46,l:.35,L:.35,c:'#c9a6ff',ach:.16});sopraCapim(pj.x,70,5);}
  if(!teclas.Mouse2)parte();}
function prepara(){Object.assign(avn,{t:0,cheio:false});Object.assign(iai,{i:-1,quer:false,janela:0,nivel:0});pj.est='carrega';pj.t=0;pj.combo=-1;fila.lamina=0;sfx.desliza(.3,.5);vibra([0,.05,.2,.2]);}
function parte(){const i=avn.cheio?1:0;Object.assign(avn,{t:0,seg:0,n:AVN.cortes[i],x0:pj.x,x1:ateOnde(pj.x+pj.f*AVN.longe[i]),y:peY()-27,cd:AVN.recarga});pj.est='avanca';pj.t=0;feito('avanco');
  for(const k in fila)fila[k]=0;sfx.corteV();toca('golpe',.95,i?.75:1);if(i)sfx.instante();vibra([0,i?.8:.4,.9,.12]);poeira(pj.x,peY(),i?12:6,-pj.f);}
function corre(dt){avn.t+=dt;pj.vx=0;pj.imune=Math.max(pj.imune,.12);const k=clamp(avn.t/AVN.corre,0,1);pj.x=lerp(avn.x0,avn.x1,outCubic(k));fx.ecos.push({x:pj.x,y:peY(),f:pj.f,anim:'Attack1',q:4,l:.24,L:.34});
  if(k<1)return;const a=Math.min(avn.x0,avn.x1)-16,b=Math.max(avn.x0,avn.x1)+16;
  const v=inimigos.filter(e=>vivo(e)&&e.x+e.T.corpo>a&&e.x-e.T.corpo<b&&Math.abs(e.z-pj.z)<AVN.alto);
  // os cortes seguem o caminho, do primeiro ponto ao último; quem está no caminho leva todos
  for(let i=0;i<avn.n;i++)avn.fila.push({t:i===avn.n-1?GUA.seca.clique:AVN.abre+i*AVN.entre,u:(i+.6)/avn.n,v,f:pj.f,ultimo:i===avn.n-1,x0:avn.x0,x1:avn.x1,ang:[-.42,.3,-.16,.62][i%4]});
  for(const e of v)if(!e.T.chefe&&e.tipo!=='boneco')e.vx=0;sopraCapim((avn.x0+avn.x1)/2,180,pj.f*8);poeira(pj.x,peY(),8,pj.f);fx.treme=Math.max(fx.treme,2.5);comecaGuarda('seca',.2);}
function abreCortes(dt){for(const r of avn.riscos)r.t+=dt;avn.riscos=avn.riscos.filter(r=>r.t<.26);
  for(const c of avn.fila)if((c.t-=dt)<=0){const alvo=c.v.filter(vivo),x=lerp(c.x0,c.x1,c.u),y0=avn.y;
    // um risco só por corte, no meio de quem apanha: limpo, sem novelo
    const n=alvo.length,mx=n?alvo.reduce((s,e)=>s+e.x,0)/n:x,my=n?alvo.reduce((s,e)=>s+meioY(e),0)/n:y0;avn.riscos.push({x:mx,y:my,a:c.ang*c.f,L:n?(c.ultimo?92:66):34,t:0});
    for(const e of alvo)fere(e,{dano:1,dir:c.f,ang:c.ang,kb:c.ultimo?90:0,sobe:c.ultimo?70:0,forca:c.ultimo?1.6:.6,para:e!==alvo[0]?0:c.ultimo?.07:.02});
    if(alvo.length)sfx.corteV();}
  avn.fila=avn.fila.filter(c=>c.t>0);}
// mão no cabo: a lâmina só aparece na corrida
function laminaAvanco(){if(pj.est!=='avanca')return null;const e=.12;return{e,m:[pj.x+pj.f*20,peY()-30],L:LAMINA};}
function desenhaAvanco(cx){
  if(carregando()){const[x,y]=bocaBainha(),k=clamp(avn.t/AVN.cheia,0,1);luz(x-cx,y,12+16*k,'#9a5cff',.25+.35*k+(avn.cheio?.12*Math.sin(amb.t*26):0));if(avn.cheio)riscoFino(x-cx,y,0,7,1.3,'#ffffff','#b48aff');}
  if(pj.est==='avanca'){const x=(avn.x0+pj.x)/2-cx,L=Math.abs(pj.x-avn.x0)/2;riscoFino(x,avn.y,0,L,3,'#ffffff','#7a4dff');}
  for(const r of avn.riscos){const k=1-r.t/.26;riscoFino(r.x-cx,r.y,r.a,r.L*(1.15-.15*k),2.6*k,'#ffffff','#8a5cff');}}
