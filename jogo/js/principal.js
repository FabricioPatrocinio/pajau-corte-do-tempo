// Laço principal: ordem de atualização e de desenho. Câmera e reinício.
'use strict';
const jogo={comecou:false,t:0},cam={x:0,y:0};
function limpa(){Object.assign(pj,{z:0,vx:0,vz:0,f:1,hp:pj.hpMax,est:'livre',t:0,combo:-1,imune:1,cabelo:[],panos:null,piso:null,guarda:4,contra:0});Object.assign(ult,{fase:'nada',cd:0,cortes:[],racha:0,some:false});zeraCorrente();cerco.on=false;bruma.k=0;vib.fila.length=0;fome.v=0;gua.convite=0;gua.veu=0;pj.aura=0;selo=null;Object.assign(iai,{i:-1,nivel:0,cd:0,janela:0,quer:false});laminas.length=0;legendas.length=0;gritos.length=0;balao=null;for(const k of['p','arcos','marcas','ecos','ondas','sumicos','rastros'])fx[k].length=0;estilo.v=0;hud.lugar=-1;for(const f of frutos)f.espera=0;}
// morte: volta ao ponto seguro e revive só quem ainda está adiante
function recomeca(){limpa();zeraVisao();pj.x=pontoDeVolta();lamentos.length=0;if(hist.chefe==='luta')voltaAoChefe();else if(hist.cap===1&&hist.chefe==='nada')for(const e of inimigos)if(e.tipo!=='boneco'&&e.x0>(hist.igreja?BARREIRA:0))Object.assign(e,nasce(e.tipo,e.x0));cam.x=clamp(pj.x-W/2,margem.a,margem.b-W);}
function novoJogo(){hist.cap=1;margem.a=0;margem.b=CAP1;zeraAmuletos();zeraChefe();limpa();zeraVisao();povoa();comecaHistoria();cam.x=0;cam.y=0;}
aoApertar.push(c=>{if(!jogo.comecou&&prontos===totalImg&&c!=='KeyF'&&c!=='KeyM'){if(temMenu()&&['KeyW','ArrowUp','KeyS','ArrowDown'].includes(c)){menu.i=1-menu.i;sfx.encaixa(.5);return;}jogo.comecou=true;comecaDoTitulo();for(const k in fila)fila[k]=0;setTimeout(()=>{for(const k in fila)fila[k]=0;},0);}
  if(c==='KeyF'){document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();}if(c==='KeyT'&&jogo.comecou)hist.cap===2?continuaCap2():novoJogo();else if(hist.cena==='cova'&&hist.t>.6)hist.t=Math.max(hist.t,COVA.fim);});
function atualiza(dt){passoControle(dt);jogo.t+=dt;clarao.t=Math.max(0,clarao.t-dt);fx.treme=Math.max(0,fx.treme-dt*16);passoHud(dt);passoMusica(dt);passoPeso(dt);
  if(!jogo.comecou){passoAmbiente(dt);escolheQuadro();pj.clk+=dt;passoCabelo(dt);passoPanos(dt);cam.x=20-Math.cos(jogo.t*.12)*20;hist.espada=hist.pano=true;return;}
  if(fx.para>0){fx.para-=dt;return;}                                        // hit-stop: tudo segura por alguns quadros
  const mundo=ultAtiva()?1:passoCorrente(dt);if(mundo<1)dt*=mundo;else if(fx.lento>0){fx.lento-=dt;dt*=.3;}
  if(!ultAtiva()){passoHistoria(dt);passoVioleta(dt);passoFrutos(dt);passoAmuletos(dt);passoAmbiente(dt);if(hist.cena!=='queda')passoSom(dt);passoHeroi(dt);passoInimigos(dt);}
  somTempestade(dt,clima.chuva*(hist.cena==='queda'&&hist.t<QUEDA.bate?.35:1),ultAtiva()||ficaSurdo());passoUlt(dt);passoCabelo(dt);passoPanos(dt);passoCratera(dt);passoBruma(dt);passoCeu(dt);passoAura(dt);passoEfeitos(dt);
  const folga=ultAtiva()?0:pj.f*26+(pj.est==='esquiva'?16*pj.f:pj.vx*.12);cam.x=lerp(cam.x,clamp((['estrela','chuva'].includes(ult.fase)&&!cerco.on?astro.x:focoChefe()??pj.x+folga)-W/2,margem.a,margem.b-W),1-Math.pow(ultAtiva()?.004:.06,dt));cam.y=lerp(cam.y,clamp(peY()-H*(pj.piso||pj.z<=0?.49:.385),AB-H-TOPO+6,AB-H),1-Math.pow(.05,dt));passoVisao(dt);}
function desenha(){const tr=fx.treme,cx=clamp(Math.round(cam.x+(tr>.4?(Math.random()-.5)*tr+fx.dir*tr*.3:0)),margem.a,margem.b-W),vy=Math.round(cam.y),cy=(tr>.4?Math.round((Math.random()-.5)*tr*.7):0)-vy;
  const vw=W,vh=H;palco(ceuQ,LB,AB);desenhaCeu(cx,vy+vh-AB);palco(G,vw,vh);g.drawImage(ceuB,0,0,W,H);desenhaCamadas(cx,vy);desenhaTomDoCeu();desenhaNeblina(cx,vy,2);g.save();g.translate(0,cy);desenhaPlano(cx);desenhaLuzes(cx);desenhaCap2(cx);desenhaFenda(cx);desenhaCratera(cx);if(ult.escuro>.4)desenhaCapim(cx);g.restore();desenhaChuvaLonge(cx,vy);desenhaNeblina(cx,vy,0);desenhaVeu();
  g.save();g.translate(0,cy);if(jogo.comecou){desenhaHistoriaMundo(cx);desenhaChefeTras(cx);desenhaCerco(cx,false);desenhaJuizo(cx,false);desenhaInimigos(cx);desenhaAmuletos(cx);desenhaLamentos(cx);}desenhaEfeitosTras(cx);desenhaHeroi(cx);desenhaRevide(cx);desenhaFome(cx);desenhaGuarda(cx);desenhaAura(cx);desenhaCorrente(cx);if(ult.escuro<=.4)desenhaCapim(cx);desenhaRespingos(cx);desenhaBanco(cx);desenhaLaminas(cx);desenhaVioleta(cx);desenhaEfeitos(cx);desenhaChefeFrente(cx,cy);desenhaUlt(cx);g.restore();
  desenhaNeblina(cx,vy,1);desenhaChuvaPerto(cx,vy);desenhaCinzas(cx,vy);desenhaFrente(cx,vy);desenhaBruma();desenhaRacha(cx,vy);desenhaClarao(cx,vy);
  palco(hudQ,LB,AB);g.clearRect(0,0,W,H);g.drawImage(amb.vinheta,0,0);desenhaPontada();desenhaHud(cx);desenhaAvisoPad();palco(G,vw,vh);
  saida.drawImage(buf,0,0,tela.width,tela.height);saida.drawImage(hudB,0,0,tela.width,tela.height);}
let antes=0;
function laco(agora){requestAnimationFrame(laco);const dt=Math.min(1/30,(agora-antes)/1000||0);antes=agora;if(prontos<totalImg)return;atualiza(dt);desenha();}
montaAmbiente();povoa();requestAnimationFrame(laco);
