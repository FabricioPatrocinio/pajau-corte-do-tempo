// Visão do alto: em cima das árvores a câmera recua e o mundo aparece mais. Serve para achar pistas invisíveis do chão.
// W,H = tamanho da vista do mundo (muda). LB,AB = tela base 480x270 (céu, HUD e textos, que não encolhem).
'use strict';
const NIVEIS=[[150,960],[60,640],[-1e9,480]];                 // [altura mínima em px, largura da vista].
const LARGOS=[[600,1400],[2010,2480],[3330,CAP1],[5140,5480],[6860,MUNDO]];           // no chão, lugares altos demais para a tela normal: carnaubal, igreja, lajedo e Boca
// 640 e 960 dão escala exata em 1080p
const visao={alvo:LB,w:LB,k:0,vw:LB};
const[ceuB,ceuQ]=novo(LB,AB),[hudB,hudQ]=novo(LB,AB);
function palco(q,w,h){g=q;W=w;H=h;}
function medeVista(w){if(w===W)return;const h=w*AB/LB,k=w/W,fy=(peY()-cam.y)/H;cam.x=clamp(cam.x-(w-W)/2,margem.a,margem.b-w);cam.y-=(h-H)*fy;rato.x*=k;rato.y*=k;W=w;H=h;visao.vw=w;buf.width=w;buf.height=h;G.imageSmoothingEnabled=false;}
function passoVisao(dt){const A=cameraAbertura()||cameraBanho();if(A)visao.alvo=A[1];else if(hist.cena==='queda')visao.alvo=hist.t>QUEDA.mexe&&hist.t<QUEDA.sorri-.5?960:640;else if(!ultAtiva()&&apoiado()&&hist.cena!=='cova'){const f=visao.alvo>LB?40:0,largo=LARGOS.some(([a,b])=>pj.x>a-f&&pj.x<b+f)?640:LB;visao.alvo=pj.piso?Math.max(largo,NIVEIS.find(n=>pj.z>=n[0])[1]):largo;}
  visao.w=lerp(visao.w,visao.alvo,1-Math.pow(A?.4:.06,dt));if(Math.abs(visao.w-visao.alvo)<5)visao.w=visao.alvo;visao.k=(visao.w-LB)/LB;medeVista(Math.round(visao.w/16)*16);passoVulto(dt);}
function zeraVisao(){visao.alvo=visao.w=LB;visao.k=0;medeVista(LB);Object.assign(vulto,{est:'espera',t:0});}

// Primeiro mistério do alto: alguém de vermelho, parado na pedra distante. Some no relâmpago. Só existe com a vista aberta.
const vulto={est:'espera',t:0,x:650,f:.16,y:0};       // y sai do topo da pedra, medido na camada
function passoVulto(dt){if(!hist.espada||vulto.est==='sumiu')return;if(visao.k<.8||pj.x>1400){vulto.t=0;return;}
  vulto.t+=dt;if(vulto.est==='espera'&&vulto.t>1&&!legendas.length&&!balao){vulto.est='visto';vulto.t=0;diz(EU,'TEM ALGUÉM LÁ LONGE. DE VERMELHO.',3);}
  else if(vulto.est==='visto'&&vulto.t>4.2){vulto.est='sumiu';raioNoCeu(true);doi('SUMIU. IGUAL A TUDO QUE EU LEMBRO.');}}
function desenhaVulto(cx,dy){if(vulto.est==='sumiu'||!hist.espada||visao.k<.35||pj.x>1400)return;if(!vulto.y){const d=amb.camadas[1].c.getContext('2d').getImageData(vulto.x,0,1,AB).data;while(vulto.y<AB-1&&d[vulto.y*4+3]<200)vulto.y++;}
  const x=Math.round(vulto.x-cx*vulto.f),y=vulto.y+dy,t=amb.t;g.globalAlpha=smooth((visao.k-.35)/.5);luz(x,y-6,16,'#e0283f',.55*smooth((visao.k-.35)/.5));g.globalAlpha=smooth((visao.k-.35)/.5);R(g,x-1,y-11,3,3,'#0e0918');R(g,x-1,y-8,3,5,'#0e0918');R(g,x-2,y-4,5,4,'#0e0918');
  for(let i=0;i<9;i++)R(g,x-1-i,y-8+Math.sin(t*4-i*.7)*(i*.22),1,2,i%4===3?'#a3162f':'#ff3c55');g.globalAlpha=1;}
