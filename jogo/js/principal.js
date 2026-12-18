// Laço principal: ordem de atualização e de desenho. Câmera e reinício.
'use strict';
const jogo={comecou:false,t:0},cam={x:0,alvo:0};
function recomeca(){Object.assign(pj,{x:110,z:0,vx:0,vz:0,f:1,hp:pj.hpMax,est:'livre',t:0,combo:-1,imune:1,cabelo:[]});Object.assign(ult,{fase:'nada',cd:0,cortes:[],racha:0});laminas.length=0;for(const k of['p','arcos','marcas','ecos','ondas'])fx[k].length=0;estilo.v=0;hud.lugar=-1;povoa();cam.x=0;}
aoApertar.push(c=>{if(!jogo.comecou&&prontos===totalImg&&c!=='KeyF'&&c!=='KeyM'){jogo.comecou=true;hud.ajuda=11;for(const k in fila)fila[k]=0;setTimeout(()=>{for(const k in fila)fila[k]=0;},0);}
  if(c==='KeyF'){document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();}if(c==='KeyT'&&jogo.comecou)recomeca();});
function atualiza(dt){jogo.t+=dt;fx.treme=Math.max(0,fx.treme-dt*16);passoHud(dt);
  if(!jogo.comecou){passoAmbiente(dt);escolheQuadro();pj.clk+=dt;passoCabelo(dt);cam.x=20-Math.cos(jogo.t*.12)*20;return;}
  if(fx.para>0){fx.para-=dt;return;}                                        // hit-stop: tudo segura por alguns quadros
  if(!ultAtiva()){passoAmbiente(dt);passoSom(dt);passoHeroi(dt);passoInimigos(dt);}
  passoUlt(dt);passoCabelo(dt);passoEfeitos(dt);
  const folga=ultAtiva()?0:pj.f*26+pj.vx*.12;cam.x=lerp(cam.x,clamp(pj.x-W/2+folga,0,MUNDO-W),1-Math.pow(ultAtiva()?.004:.06,dt));}
function desenha(){const tr=fx.treme,cx=clamp(Math.round(cam.x+(tr>.4?(Math.random()-.5)*tr+fx.dir*tr*.3:0)),0,MUNDO-W),cy=tr>.4?Math.round((Math.random()-.5)*tr*.7):0;
  desenhaFundo(cx);g.save();g.translate(0,cy);desenhaPlano(cx);if(ult.escuro>.4)desenhaCapim(cx);g.restore();desenhaVeu();
  g.save();g.translate(0,cy);if(jogo.comecou)desenhaInimigos(cx);desenhaEfeitosTras(cx);desenhaHeroi(cx);if(ult.escuro<=.4)desenhaCapim(cx);desenhaLaminas(cx);desenhaEfeitos(cx);desenhaUlt(cx);g.restore();
  desenhaFrente(cx);desenhaRacha(cx);desenhaHud(cx);saida.drawImage(buf,0,0,tela.width,tela.height);}
let antes=0;
function laco(agora){requestAnimationFrame(laco);const dt=Math.min(1/30,(agora-antes)/1000||0);antes=agora;if(prontos<totalImg)return;atualiza(dt);desenha();}
montaAmbiente();povoa();requestAnimationFrame(laco);
