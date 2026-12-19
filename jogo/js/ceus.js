// Um céu para cada fase (pedido do usuário). Tinge céu e fundo, nunca a luta: a cor muda, o contraste fica.
'use strict';
// cor = matiz · f = quanto ela toma o céu · peso = escurecimento
const CEUS={
  noite:{cor:'#5a3fa0',f:0,peso:'#ffffff'},            // capítulo 1: violeta original
  brasa:{cor:'#c4522a',f:.62,peso:'#f2cfc4'},          // Luzeiro: o céu ferve depois da queda
  cinza:{cor:'#7f868e',f:.9,peso:'#c9ced2'},           // capítulo 2: cinza de vela e de coisa queimada
  mata:{cor:'#96683a',f:.8,peso:'#d8c3a6'},             // estrada em chamas: fumaça âmbar, sem vermelho
  sangue:{cor:'#c00d1c',f:.94,peso:'#ffc9c4'}};        // reservado para o capítulo final
const ceu={cor:[90,63,160],f:0,peso:[255,255,255],forcado:null};
const ceuDaFase=()=>ceu.forcado||(hist.cap===5?'chumbo':hist.cap===4?(naArena()?'ponte':'enxofre'):hist.cap===3?((hist.cena==='desce'?desc.t>=DS.tiro:naArena())?'palido':pj.x>C3.estrada+200?'seca':'manha'):hist.cap===2?(vig.estrelas>0?'brasa':mata.k>.35?'mata':'cinza'):(hist.chefe==='queda'&&hist.t>QUEDA.bate)||hist.chefe==='luta'?'brasa':'noite');
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),css=a=>`rgb(${a.map(v=>v|0).join(',')})`;
function passoCeu(dt){const C=CEUS[ceuDaFase()],k=hist.preto>.9||hist.entra>3.9?1:1-Math.pow(.25,dt),a=rgb(C.cor),b=rgb(C.peso);ceu.f=lerp(ceu.f,C.f,k);for(let i=0;i<3;i++){ceu.cor[i]=lerp(ceu.cor[i],a[i],k);ceu.peso[i]=lerp(ceu.peso[i],b[i],k);}}
function desenhaTomDoCeu(){if(ceu.f<.02)return;g.globalAlpha=ceu.f;g.globalCompositeOperation='color';R(g,0,0,W,H,css(ceu.cor));g.globalAlpha=1;g.globalCompositeOperation='multiply';R(g,0,0,W,H,css(ceu.peso));g.globalCompositeOperation='source-over';}
