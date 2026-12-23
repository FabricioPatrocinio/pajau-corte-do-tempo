// HUD em pixel, discreto. Estilo (BOM → LENDÁRIO) veio da V10.
'use strict';
const estilo={v:0,mostra:0,r:-1,pop:0},PATENTES=[[20,'BOM','#9a90c0'],[70,'FORTE','#c8bcff'],[130,'FEROZ','#ff4d62'],[200,'IMPLACÁVEL','#ff9a4d'],[270,'LENDÁRIO','#ffd25a']];
function somaEstilo(v){estilo.v=Math.min(330,estilo.v+v);estilo.mostra=3;}
const LUGARES=[[0,'COVA SEM DONO'],[580,'CARNAUBAL'],[1500,'CASA DE TAIPA'],[1960,'IGREJA DO ÚLTIMO SINO'],[2440,'ESTRADA DA FUGA'],[3440,'LAJEDO DA QUEDA'],[3960,'A NÉVOA'],[4300,'ESTRADA DAS VELAS'],[6860,'RUA DAS CRUZES DE GIZ'],[7790,'CAPELA DE SANTA LUZIA']];
const hud={lugar:-1,t:9,hpL:6,ajuda:0};
function passoHud(dt){estilo.v=Math.max(0,estilo.v-dt*14);estilo.mostra=Math.max(0,estilo.mostra-dt);estilo.pop=Math.max(0,estilo.pop-dt);let r=-1;PATENTES.forEach((p,i)=>{if(estilo.v>=p[0])r=i;});if(r>estilo.r)estilo.pop=.18;estilo.r=r;
  hud.hpL=lerp(hud.hpL,pj.hp,1-Math.pow(.05,dt));hud.t+=dt;let l=0;LUGARES.forEach((p,i)=>{if(pj.x>=p[0])l=i;});if(jogo.comecou&&l!==hud.lugar){hud.lugar=l;hud.t=0;}hud.ajuda=Math.max(0,hud.ajuda-dt);}
aoApertar.push(c=>{if(c==='KeyH')hud.ajuda=hud.ajuda>0?0:8;});
function barra(x,y,l,v,v2,c,luzc){if(opc.contraste)R(g,x-2,y-2,l+4,7,'#f4f0ff');R(g,x-1,y-1,l+2,5,'#07050d');R(g,x,y,l,3,'#241c30');if(v2>v)R(g,x,y,l*v2,3,'#7a4350');R(g,x,y,l*v,3,c);R(g,x,y,l*v,1,luzc);}
function desenhaHud(cx){if(!jogo.comecou){if(!['opcoes','teclas'].includes(menu.tela))desenhaTitulo();return;}if(hist.cena==='cova'||hist.cena==='fim'||!hist.espada){desenhaHistoriaTela(cx,Math.round(cam.y));return;}
  amplia(0,0);textoS(g,'PAJAU',12,11,'#efe8ff');barra(12,20,12*pj.hpMax,Math.max(0,pj.hp)/pj.hpMax,Math.max(0,hud.hpL)/pj.hpMax,'#b8324a','#f07f88');for(let i=1;i<pj.hpMax;i++)R(g,12+i*12-1,20,1,3,'#07050d');
  const u=ult.fase==='carga'?1:ultAtiva()?1-ult.i/Math.max(1,ult.n):1-ult.cd/3.2;barra(12,27,72,u,0,u>=1?'#6f63d8':'#473d80',u>=1?'#c3bcff':'#6a5fa8');if(u>=1&&!ultAtiva())textoS(g,comTeclas('R'),comTeclas('R').length>2?138:89,26,(amb.t*2|0)%2?'#ffffff':'#a99cff');desenhaFomeHud();normal();desenhaGuardaTela();amplia(0,0);
  for(let i=0;i<4;i++){const k=clamp(pj.guarda-i,0,1);R(g,12+i*18,34,16,2,'#241c30');R(g,12+i*18,34,16*k,2,k>=1?'#8fd0f0':'#4a6a8f');}
  normal();desenhaFaixas();amplia(0,0);
  if(ult.fase==='carga'){for(let i=0;i<estagio();i++)R(g,12+i*9,43,7,2,i<ult.nivel?FOME.cores[i]:'#3b3160');textoS(g,ult.n||ult.nivel?ult.nivel===4?'FINALIZAÇÃO':`${ISSEN.cortes[ult.nivel-1]+1} CORTES`:'',16+estagio()*9,42,'#dfe8ff');}normal();
  if(estilo.r>=0&&estilo.mostra>0){const[b,n,c]=PATENTES[estilo.r],px=PATENTES[estilo.r+1]?.[0]||330,s=estilo.pop>0?3:2,w=larg(n,2);amplia(W,0);g.globalAlpha=Math.min(1,estilo.mostra);textoS(g,n,W-12,14,c,s,1);R(g,W-12-w,28,w,1,'#2c2440');R(g,W-12-w*clamp((estilo.v-b)/(px-b),0,1),28,w*clamp((estilo.v-b)/(px-b),0,1),1,c);g.globalAlpha=1;normal();}
  if(hud.t<3.6&&!naArena()&&!naVigia()&&hist.entra<=0&&hud.lugar>=0&&!gritos.length){const a=Math.min(1,hud.t*1.6,(3.6-hud.t)*1.4),n=LUGARES[hud.lugar][1],w=larg(n,2)/2+14;amplia(172,58);g.globalAlpha=clamp(a,0,1);textoS(g,n,172,58,'#efe8ff',2,.5);R(g,172-w*smooth(hud.t),74,w*2*smooth(hud.t),1,'#8f7dff');g.globalAlpha=1;normal();}
  if(hud.ajuda>0){g.globalAlpha=Math.min(1,hud.ajuda)*.92;const t=pad.ativo?ajudaPad():[['A D','MOVER'],['ESPAÇO','PULAR'],['J','COMBO'],['K','SAQUES'],['L','TELEPORTE'],['Q','DEFENDER'],['R','SEGURAR'],['ESC','PAUSA']].map(([a,b])=>[comTeclas(a),b]);let x=14,l=0;const L=opc.interface?310:470,linhas=[[]];for(const[a,b]of t){const w=larg(a)+larg(b)+18;if(x+w-13>L){x=14;l++;linhas.push([]);}linhas[l].push([a,x,'#ffffff'],[b,x+larg(a)+5,'#a79cc4']);x+=w;}
    amplia(0,H);linhas.forEach((q,i)=>q.forEach(([s,X,c])=>textoS(g,s,X,H-13-(l-i)*10,c)));normal();g.globalAlpha=1;}
  desenhaBarraChefe();if(hist.cap===2)desenhaHud2();else if(hist.cap===3)desenhaHud3();else if(hist.cap===4){amplia(0,0,0,opc.interface&&hist.entra<=0);desenhaHud4();normal();}
  desenhaHistoriaTela(cx,Math.round(cam.y));
  if(pj.est==='morto'){g.globalAlpha=smooth(pj.t/1.1)*.8;R(g,0,0,W,H,'#05030a');g.globalAlpha=smooth(pj.t-.5);textoS(g,'VOCÊ CAIU',W/2,120,'#e0283f',3,.5);g.globalAlpha=1;}
  else desenhaMira();}
function desenhaMira(){const e=LB/visao.vw,x=Math.round(rato.x*e),y=Math.round(rato.y*e),c=iai.cd>0?'#6a5f8f':'#efe8ff';for(const[a,b,l,h]of[[-5,0,3,1],[3,0,3,1],[0,-5,1,3],[0,3,1,3]]){R(g,x+a+1,y+b+1,l,h,'#05030a');R(g,x+a,y+b,l,h,c);}R(g,x,y,1,1,'#e0283f');}
function desenhaTitulo(){const t=jogo.t,k=outCubic(t/1.2);g.globalAlpha=.34;R(g,0,0,W,H,'#05030a');g.globalAlpha=k;textoS(g,'PAJAU',W/2,86,'#f4f0ff',8,.5);textoS(g,'CORTE DO TEMPO',W/2,136,'#b7a8ef',2,.5);g.globalAlpha=1;
  if(t>.7)riscoFino(W/2,106,-.16,190*outCubic((t-.7)*2.2),2,'#ffffff','#8f7dff');
}
