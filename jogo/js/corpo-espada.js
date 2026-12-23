// Corpos da espada (issue #29): escolhe o quadro e põe a lâmina na mão em saques, revide, corte final, R e teleporte.
// Poses em ferramentas/poses_espada.py; a conta de quadros daqui precisa bater com a de lá. Aqui só há desenho: dano e tempo ficam em cada golpe.
'use strict';
const CORPO_ESPADA=new Set(['Saque1','Saque2','Saque3','Saque4','Pose','Revide','Finda','UltCarga','UltSaca','UltTravessa','UltPassa','UltGuarda']);
// n quadros a partir de q0, espalhados entre os instantes a e b
const trechoQ=(t,a,b,q0,n)=>q0+clamp((t-a)/Math.max(.001,b-a)*n|0,0,n-1);
const meioPonto=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
// mão no cabo com a lâmina d px fora da bainha. Mais que PUXA o braço não alcança: daí em diante a lâmina gira
const PUXA=16,naBoca=d=>{const[x,y]=bocaBainha(),a=IAI.bainha;return[x-pj.f*Math.cos(a)*d,y-Math.sin(a)*d];};
const laminaNaBoca=d=>({e:IAI.bainha,m:naBoca(d),L:Math.max(3,d)});
// sai da bainha e abre até o ângulo e1 (k de 0 a 1); volta = o caminho contrário
function tiraDaBainha(k,e1,meio=.5){if(k<meio)return laminaNaBoca(lerp(3,PUXA,k/meio));const j=smooth((k-meio)/(1-meio)),e=lerp(IAI.bainha,e1,j);return{e,m:meioPonto(naBoca(PUXA),maoDe(e),j),L:lerp(PUXA,LAMINA,Math.min(1,j*2.5))};}
function poeNaBainha(k,e0,meio=.42){if(k>=meio)return laminaNaBoca(lerp(PUXA,2,smooth((k-meio)/(1-meio))));const j=smooth(k/meio),e=lerp(e0,IAI.bainha,j);return{e,m:meioPonto(maoDe(e),naBoca(PUXA),smooth((j-.3)/.7)),L:lerp(LAMINA,PUXA,smooth((j-.8)/.2))};}

// ---------- saques (K) ----------
function quadroIaido(){const I=IAI,t=iai.t,c=I.saca+I.corta,s=c+I.segura,a='Saque'+(Math.max(0,iai.i)+1);
  return[a,t<I.saca?trechoQ(t,0,I.saca,0,2):t<c?trechoQ(t,I.saca,c,2,3):t<s?trechoQ(t,c,s,5,2):t<I.clique?trechoQ(t,s,I.clique,7,4):trechoQ(t,I.clique,I.clique+I.ritmo,11,3)];}
function laminaIaido(){const I=IAI,S=SAQUES[iai.i],t=iai.t,s=I.saca+I.corta+I.segura;if(!S||t>=I.clique)return null;
  if(t<I.saca)return tiraDaBainha(t/I.saca,S.a0<-1.5?S.a0+TAU:S.a0);
  if(t<s){const e=lerp(S.a0,S.a1,outCubic((t-I.saca)/(I.corta+.03)));return{e,m:maoDe(e),L:LAMINA};}
  return poeNaBainha((t-s)/I.guarda,S.a1);}

// ---------- revide ----------
function quadroRevide(){const t=rev.t;return['Revide',rev.fase==='paira'?t<.22?trechoQ(t,0,.22,0,4):4+[0,1,2,3][(t-.22)*7%4|0]:rev.fase==='desce'?trechoQ(t,0,REV.desce,8,2):trechoQ(t,0,REV.solta,10,6)];}
function laminaRevide(){const e=rev.fase==='paira'?lerp(5.2,4.35,outCubic(rev.t/.22)):rev.fase==='desce'?lerp(4.35,TAU+1,clamp(rev.t/REV.desce,0,1)):lerp(TAU+.95,TAU+.25,smooth((rev.t-REV.solta*.45)/(REV.solta*.55)));return{e,m:maoDe(e),L:LAMINA};}

// ---------- corte final ----------
function quadroFinda(){return['Finda',bai.fase==='prep'?trechoQ(bai.t,0,BAI.prep,0,5):trechoQ(bai.t,0,BAI.corre,5,4)];}
function laminaFinda(){if(bai.fase==='prep')return laminaNaBoca(lerp(2,9,smooth(bai.t/BAI.prep)));const k=clamp(bai.t/BAI.corre,0,1);if(k<.25)return tiraDaBainha(k*4,3.1,.3);const e=lerp(3.1,-.78,outCubic((k-.25)/.75));return{e,m:maoDe(e),L:LAMINA};}

// ---------- R: o corpo em cada fase. Ângulo da tela vira ângulo do corpo em doLado ----------
const doLado=a=>pj.f>0?a:Math.PI-a,ULTC={baixa:.5,treme:8,saca:.32,passa:.16,gira:.22,sobe:.34};
const ultimaPassada=()=>ult.cortes[ult.cortes.length-1],guardandoUlt=()=>ult.fase==='chuva'||(ult.fase==='issen'&&ult.i>=astro.n&&ult.t>astro.prox+.1);
const entraUlt={k:0};                          // quanto da lâmina já entrou, sem salto quando o golpe muda no meio
function passoCorpoUlt(dt){if(!guardandoUlt()||giroUlt()<1){entraUlt.k=0;return;}const alvo=1-foraDaBainha();entraUlt.k=Math.min(alvo,entraUlt.k+dt*(ult.nivel>1?1.1:5));}
const giroUlt=()=>ult.fase==='issen'?clamp((ult.t-astro.prox-.1)/ULTC.gira,0,1):1;
function quadroUlt(){const f=ult.fase,t=ult.t,U=ULTC;
  if(f==='carga')return['UltCarga',t<U.baixa?trechoQ(t,0,U.baixa,0,6):6+((t-U.baixa)*(U.treme+ult.nivel*2)|0)%6];
  if(f==='saque')return['UltSaca',trechoQ(t,0,U.saca,0,8)];
  if(f==='corte')return['UltTravessa',trechoQ(t,0,ULT_CORRE,0,5)];
  if(f==='fim')return['UltGuarda',trechoQ(t,0,U.sobe,11,4)];
  if(guardandoUlt()){const g1=giroUlt(),k=entraUlt.k;return['UltGuarda',g1<1?trechoQ(g1,0,1,0,3):trechoQ(k,0,1,3,8)];}
  if(f==='issen'&&ult.i>0)return['UltPassa',(ult.i-1>>1)%3*4+trechoQ(t,ultimaPassada().de,ultimaPassada().de+U.passa,0,4)];
  return['UltTravessa',4];}
function laminaUlt(){const f=ult.fase,t=ult.t,U=ULTC;if(f==='fim'||!pj.anim.startsWith('Ult'))return null;
  if(f==='carga')return laminaNaBoca(2+clamp(t/1.3,0,1)*7);
  if(f==='saque'){const k=t/U.saca;return k<.38?laminaNaBoca(lerp(9,PUXA,k/.38)):tiraDaBainha(lerp(.5,1,outCubic((k-.38)/.4)),perto2(doLado(ult.ang),IAI.bainha-1.6));}
  const c=ultimaPassada(),e=c?doLado(c.a):0;if(!guardandoUlt())return{e,m:maoDe(e),L:LAMINA,livre:true};
  const g1=giroUlt();if(g1<1)return poeNaBainha(g1*.42,perto2(e,IAI.bainha-1.6));
  return laminaNaBoca(lerp(PUXA,2,entraUlt.k));}

// ---------- teleporte: some em TeleSai (rastro, efeitos.js) e reaparece freando ----------
const TELEC={dura:.26,corre:.1};
// null = já chegou, ou o jogador já saiu correndo
function quadroTele(){const t=pj.clk-(pj.chegou??-9);if(t<0||t>=TELEC.dura*(apoiado()?1:1.5)||(apoiado()&&Math.abs(pj.vx)>25&&eixo()&&t>TELEC.corre))return null;return[!apoiado()?'TeleAcima':pj.rumo*pj.f<0?'TeleRecua':'TeleChega',trechoQ(t,0,TELEC.dura*(apoiado()?1:1.5),0,7)];}
