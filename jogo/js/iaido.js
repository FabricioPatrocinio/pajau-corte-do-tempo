// Iaidô (botão direito): combo de saques. Cada corte sai da bainha, lança uma onda violeta e volta à bainha com um encaixe.
// O som do encaixe é o ritmo: apertar junto com ele (± IAI.ritmo) sobe o nível do próximo selo, até 3.
'use strict';
const IAI={saca:.06,corta:.1,segura:.05,guarda:.17,ritmo:.11,espera:.34,recarga:1.1,bainha:2.72};
IAI.clique=IAI.saca+IAI.corta+IAI.segura+IAI.guarda;
// eixo = inclinação da onda em relação ao voo; ang = direção dos cortes dentro do selo
const SAQUES=[
  {nome:'de lado',q:['Attack1',4],eixo:.3,L:34,ang:0,a0:2.9,a1:-.75,arcos:[{dx:8,dy:-25,rx:86,ry:14,rot:-.05,a0:2.9,a1:-.9,e:.7,L:.24}]},
  {nome:'subindo',q:['Attack1',4],eixo:-.85,L:28,ang:-.85,a0:1.3,a1:-1.35,arcos:[{dx:6,dy:-26,rx:64,ry:50,rot:-.35,a0:1.6,a1:-1.5,e:.42,L:.24}]},
  {nome:'de volta',q:['Attack2',4],eixo:-.22,L:36,ang:.15,a0:-.6,a1:2.5,arcos:[{dx:6,dy:-27,rx:84,ry:18,rot:.14,a0:-1.1,a1:2.7,e:.66,L:.24}]},
  {nome:'cruz',q:['Attack2',4],eixo:.8,L:34,ang:.8,cruz:true,final:true,a0:-2.3,a1:1,arcos:[{dx:8,dy:-27,rx:74,ry:56,rot:.2,a0:-2.5,a1:1.1,e:.4,L:.3},{dx:8,dy:-27,rx:74,ry:56,rot:-.2,a0:2.2,a1:-1.3,e:.4,L:.34}]}];
const iai={i:-1,nivel:0,t:0,cd:0,janela:0,quer:false,foi:0,brilho:0};
function iniciaIaido(){const perfeito=iai.ritmo;iai.i=iai.janela>0||pj.est==='iaido'?(iai.i+1)%SAQUES.length:0;if(iai.i===0)iai.nivel=0;if(perfeito&&iai.i>0){iai.nivel=Math.min(2,iai.nivel+1);feito('violeta');somaEstilo(22);ganhaFome('',2);sfx.brilho();}
  Object.assign(iai,{t:0,quer:false,ritmo:false,foi:0});pj.est='iaido';pj.t=0;pj.f=rato.x+cam.x>=pj.x?1:-1;fila.lamina=0;toca('saque',.45,1.5);}
aoApertar.push(c=>{if(c!=='Mouse2'||pj.est!=='iaido')return;iai.quer=true;iai.ritmo=Math.abs(iai.t-IAI.clique)<=IAI.ritmo;});
function passoIaido(dt){iai.brilho=Math.max(0,iai.brilho-dt);
  if(pj.est!=='iaido'){iai.cd=Math.max(0,iai.cd-dt);if(iai.janela>0&&(iai.janela-=dt)<=0)iai.cd=Math.max(iai.cd,.45);pj.esfria=iai.cd;return;}
  const S=SAQUES[iai.i],I=IAI;iai.t+=dt;pj.vx*=Math.pow(.004,dt);if(!apoiado())pj.vz=Math.max(pj.vz,-24);                     // no ar, o saque segura a queda
  if(iai.foi<1&&iai.t>=I.saca){iai.foi=1;pj.vx=pj.f*(S.final?150:80);for(const a of S.arcos)arco({ref:pj,f:pj.f,cor:ROXO,...a});toca('golpe',.6,1.1+iai.i*.06);sfx.corteV();sopraCapim(pj.x+pj.f*30,80,pj.f*4);if(S.final)eco(.3);lancaOnda(S);}
  if(iai.foi<2&&iai.t>=I.saca+I.corta+I.segura){iai.foi=2;sfx.desliza();}
  if(iai.foi<3&&iai.t>=I.clique){iai.foi=3;encaixa(S.final?1:.8);if(S.final){iai.nivel=0;iai.i=-1;iai.janela=0;iai.cd=I.recarga;pj.est='livre';return;}}
  if(iai.t>=I.clique){if(iai.quer)iniciaIaido();else if(iai.t>I.clique+I.ritmo){pj.est='livre';iai.janela=I.espera;}}}
const bocaBainha=()=>{return ancora('s');};
// clac: faísca na boca da bainha. Também fecha o combo do botão esquerdo.
function encaixa(f=1,calma=false){iai.brilho=.16*f;sfx.encaixa(f,calma);const[x,y]=bocaBainha();for(let i=0;i<7*f;i++)solta(x,y,pj.f*rand(10,90),rand(-70,20),rand(.12,.3),['#ffffff','#e2bd6c','#8a5cff'],{g:200,risco:1});}
function lancaOnda(S){const x=pj.x+pj.f*14,y=peY()-28;let dx=rato.x+cam.x-x,dy=rato.y+cam.y-y;if(dx*pj.f<12)dx=12*pj.f;const a=Math.atan2(clamp(dy,-Math.abs(dx)*1.6,Math.abs(dx)*1.6),dx),n=S.final?5:3;      // rajada de cortes que viaja pelo vento e cruza a tela inteira (usuário, 2026-12-19)
  for(let j=0;j<n;j++){const b=a+(j%2?1:-1)*(j?.025:0),v=780+j*26;laminas.push({x:x-pj.f*j*3,y:y+[0,-9,7,-4,11][j],vx:Math.cos(b)*v,vy:Math.sin(b)*v,a:b,l:(W+90)/v,r:[],S,j,esp:j*.045,ja:new Set(),L:j?S.L*(.8+acaso(j*5+iai.i)*.5):S.L*1.25,ex:S.eixo+[0,.9,-.8,1.5,-.35][j],n:S.final?Math.max(1,iai.nivel):iai.nivel});}}
// cada corte do vento tira um sexto; a rajada inteira vale um golpe. No último saque, cada um vale meio inimigo
function fatiaLonge(l,e){const d=l.vx<0?-1:1;fere(e,{dano:e.T.hp/(l.S.final?2:6)+.001,vento:true,dir:d,ang:d>0?l.a+l.ex*.4:Math.PI-l.a-l.ex*.4,kb:26,forca:l.j?.8:1.3,para:l.j?.012:.04});}
// riscos de ar em volta do corte
function desenhaVento(l,cx){const c=Math.cos(l.a),s=Math.sin(l.a);for(let i=0;i<5;i++){const o=(acaso(i*3+l.j)-.5)*l.L*1.7,n=16+acaso(i+l.j*7)*34,t=6+((amb.t*90+i*13)%14);g.globalAlpha=.16+.2*acaso(i*9);for(let k=0;k<n;k+=2)R(g,l.x-cx-c*(t+k)-s*o,l.y-s*(t+k)+c*o+Math.sin(k*.12+i)*1.2,2,1,k<n*.4?'#cfc4ff':'#5c4aa0');}g.globalAlpha=1;}
function acertaOnda(l,e){const d=l.vx<0?-1:1;fere(e,{dano:0,dir:d,ang:d>0?l.a:Math.PI-l.a,kb:0,forca:1.1,para:.03});abreSelo(e.x,meioY(e)-4,l.n,l.S.ang*d,l.S.cruz);}
// corte fino e comprido: um fio branco, borda violeta e o vazio negro logo atrás
function desenhaOnda(l,cx,x=l.x,y=l.y,al=1,k=1){const c=Math.cos(l.a),s=Math.sin(l.a),L=l.L*k;for(const m of l.S.cruz&&!l.j?[1,-1]:[1]){const a=l.a+(c<0?-1:1)*l.ex*m,ax=Math.cos(a),ay=Math.sin(a),nx=-ay*(-ay*c+ax*s<0?-1:1),ny=ax*(-ay*c+ax*s<0?-1:1);
    for(let i=-L;i<=L;i+=.5){const u=i/L,p=1-u*u,X=x-cx+ax*i+nx*p*L*.22,Y=y+ay*i+ny*p*L*.22;for(const[o,q,A]of[[-1.4-p,'#0b0616',.9],[-.7,'#6a3fe0',.9],[0,'#ffffff',1]]){g.globalAlpha=al*A*(q==='#ffffff'?1:p);g.fillStyle=q;const e=q==='#0b0616'?.5+p*1.8:q==='#ffffff'?.5+p*.6:1;g.fillRect(Math.round((X+nx*o)*2)/2,Math.round((Y+ny*o)*2)/2,e,e);}}}g.globalAlpha=1;}
// mão, ângulo e comprimento visível da lâmina em cada fase (usado por desenhaHeroi)
function laminaIaido(){const I=IAI,S=SAQUES[iai.i],t=iai.t,y=peY();if(t<I.saca)return null;const giro=k=>lerp(S.a0,S.a1,outCubic(k)),f=pj.f,mao=e=>[pj.x+f*(8+Math.cos(e)*12),y-32+Math.sin(e)*13];
  if(t<I.saca+I.corta+I.segura){const e=giro((t-I.saca)/(I.corta+.03));return{e,m:mao(e),L:LAMINA};}
  const k=(t-I.saca-I.corta-I.segura)/I.guarda;if(k>=1)return null;const[bx,by]=bocaBainha(),an=I.bainha;
  if(k<.35){const e=lerp(S.a1,an,smooth(k/.35)),m=mao(S.a1),h=[bx-f*Math.cos(an)*17,by-Math.sin(an)*17],j=smooth(k/.35);return{e,m:[lerp(m[0],h[0],j),lerp(m[1],h[1],j)],L:LAMINA,boca:j>.9?17:0};}      // gira e encontra a boca
  const d=17*(1-smooth((k-.35)/.65))+2;return{e:an,m:[bx-f*Math.cos(an)*d,by-Math.sin(an)*d],L:d};}
