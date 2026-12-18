// O céu do fim do mundo: fumaça e cinza quase o tempo todo; sol e lua só pelas frestas (pedido do usuário).
// Quem define quanto é FUMACA; falas novas devem combinar com isso (docs/13-historia.md).
'use strict';
const FUMACA={abertura:.12,noite:.62,brasa:.5,cinza:.85,mata:.95,manha:.1,palido:.55,seca:.8},fumaca={k:.6,t:0};
// faixa que se repete sem emenda: nuvem rala em cima, rolos cheios no meio; cor por degraus, borda pontilhada
const rolos=(T,sem)=>{const L=720,A=190,[c,q]=novo(L,A),n=ruido(sem),m=ruido(sem+1),v0=(x,y)=>n(x/74,y/21)*.62+m(x/21,y/9)*.38;
  for(let x=0;x<L;x++)for(let y=0;y<A;y++){const e=clamp((x-L+140)/140,0,1),v=lerp(v0(x,y),v0(x-L,y),e),borda=Math.min(1,y/26,(A-y)/60),d=v*borda+(dither(x,y)-.5)*.05;if(d<.43)continue;const luzEmbaixo=lerp(v0(x,y+5),v0(x-L,y+5),e)<v-.03;R(q,x,y,1,1,T[d>.62?2:d>.52?1:0]);if(luzEmbaixo&&d<.6)R(q,x,y,1,1,T[3]);}return c;};
const ROLOS={};
const quaisRolos=()=>hist.cap===3?ROLOS.dia||(ROLOS.dia=[rolos(['#8d8378','#7c7268','#6a615a','#b3a593'],611),rolos(['#a2978a','#91867a','#80766c','#c7b8a4'],733)]):ROLOS.noite||(ROLOS.noite=[rolos(['#1d1926','#17141f','#110f18','#3a3148'],611),rolos(['#2a2534','#221e2c','#1b1824','#4a4058'],733)]);
const alvoFumaca=()=>poente.k>.05?lerp(FUMACA.noite,FUMACA.abertura,clamp(poente.k,0,1)):FUMACA[ceuDaFase()]??.6;
function passoFumaca(dt){fumaca.t+=dt;fumaca.k=lerp(fumaca.k,alvoFumaca(),hist.preto>.9||hist.entra>3.9?1:1-Math.pow(.4,dt));}
function desenhaFumaca(cx){const k=fumaca.k;if(k<.03)return;const T=quaisRolos();[[0,.03,5,-26,.95],[1,.07,11,34,.8]].forEach(([i,par,vel,y,al])=>{const x=-(((cx*par+fumaca.t*vel)%720)+720)%720;g.globalAlpha=Math.min(1,k*al);for(let j=0;j<3;j++)if(x+j*720<W)g.drawImage(T[i],Math.round(x+j*720),y);});g.globalAlpha=1;}
// cinza que cai: some quando chove e na fresta de sol
const quantaCinza=()=>hist.cap===2?60:Math.round(46*clamp((fumaca.k-.3)*2,0,1)*(1-clamp(clima.chuva*2,0,1)));
