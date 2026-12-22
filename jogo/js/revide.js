// Revide (pedido do usuário): atacar bem na hora em que o ataque de longe chega corta o projétil e leva Pajau, num instante,
// para cima de quem atirou. O mundo quase para; mais um toque e a lâmina desce. Quem assistiu fica com medo.
'use strict';
const REV={janela:.28,paira:.95,cedo:.1,desce:.08,solta:.42,lento:.07,acima:54,medo:3.2};
const rev={fase:'',t:0,e:null,z0:0,toque:false};
aoApertar.push(c=>{if(rev.fase==='paira'&&(c==='Mouse0'||c==='Mouse2')&&rev.t>REV.cedo)rev.toque=true;});
const zeraRevide=()=>{if(rev.e)rev.e.marca=false;Object.assign(rev,{fase:'',e:null,toque:false});};
// chamado quando um corte alcança o projétil; devolve true se virou revide
function tentaRevide(e){if(!e||!vivo(e)||e.marca||rev.fase||corr.on||corr.solta>0||ultAtiva()||hist.trava||!toque.limpo||jogo.t-toque.t>REV.janela||pj.est!=='golpe')return false;
  const x0=pj.x,y0=peY(),d=e.x>=pj.x?1:-1;toque.limpo=false;Object.assign(rev,{fase:'paira',t:0,e,toque:false});e.marca=true;e.vx=0;pj.piso=null;
  pj.f=d;pj.x=clamp(e.x-d*7,margem.a+22,margem.b-60);pj.z=e.z+e.T.alt*2+REV.acima;rev.z0=pj.z;pj.est='revide';pj.t=0;pj.vx=pj.vz=0;pj.cabelo=[];pj.panos=null;for(const k in fila)fila[k]=0;
  const y1=peY();for(let i=0;i<11;i++){const k=i/11;fx.ecos.push({x:lerp(x0,pj.x,k),y:lerp(y0,y1,k)-Math.sin(k*Math.PI)*22,f:d,anim:'Jump',q:1,l:.14+k*.4,L:.55});}
  Object.assign(clarao,{t:.34,x:(x0+pj.x)/2,y:(y0+y1)/2-25,a:Math.atan2(y1-y0,pj.x-x0)});
  fx.ondas.push({x:x0,y:y0-26,r:44,l:.35,L:.35,c:'#c9a6ff',ach:1},{x:pj.x,y:y1-26,r:38,l:.4,L:.4,c:'#ffffff',ach:1});
  sfx.corteV();sfx.surge();sfx.instante();bate(.07,4,d);somaEstilo(50);ganhaFome('revide',3);assusta(1.4);return true;}
// o medo: param o que faziam, encaram Pajau e recuam tremendo
function assusta(dur){for(const e of inimigos)if(vivo(e)&&e!==rev.e&&!e.T.chefe&&e.tipo!=='boneco'&&Math.abs(e.x-pj.x)<330){e.medo=Math.max(e.medo||0,dur*rand(.8,1.2));if(['aviso','livre'].includes(e.est)){e.est='livre';e.t=0;e.esp=Math.max(e.esp,.5);}}}
// devolve true enquanto o medo manda no monstro
function passoMedo(e,dt){if(!(e.medo>0)||e.est!=='livre'||e.z>0)return false;e.medo-=dt;const d=e.x>=pj.x?1:-1,ad=Math.abs(e.x-pj.x);e.f=-d;e.anda=ad<210;e.vx=lerp(e.vx,e.anda?d*e.T.vel*.95:0,dt*5);
  e.x=clamp(e.x+e.vx*dt,hist.cap>1?margem.a+20:e.x0>BARREIRA&&!hist.igreja?BARREIRA+30:24,margem.b-60);if(Math.random()<dt*7)solta(e.x+rand(-8,8),meioY(e)-e.T.alt,rand(-30,30),rand(-70,-30),rand(.3,.6),['#e8f6ff','#8fb4d8'],{g:260});return true;}
function cortaRevide(){const e=rev.e,d=pj.f,y=chao(e.x);e.marca=false;rev.e=null;rev.fase='solta';rev.t=0;pj.z=0;pj.x=clamp(e.x-d*(e.T.corpo+12),margem.a+22,margem.b-60);
  for(let i=0;i<30;i++)solta(e.x+rand(-3,3),y-rand(e.T.alt*2),rand(-240,240),rand(-190,30),rand(.2,.65),['#ffffff','#d9a0ff','#8a3cff'],{g:340,risco:1});
  fx.ondas.push({x:e.x,y,r:90,l:.5,L:.5,c:'#d9a0ff',ach:.2});poeira(e.x,y,20);sopraCapim(e.x,190,7);sopraCapim(e.x-40,150,-7);sfx.estoura();sfx.peso();
  fere(e,{dano:e.T.chefe?4:99,dir:d,ang:1.45,kb:0,forca:3,para:.16,mudo:true});if(!vivo(e)&&!e.T.chefe)e.final='alto';bate(.16,8,d);assusta(REV.medo);
  grito('REVIDE','#d9a0ff');fala(sorte(['DE LONGE TAMBÉM NÃO ADIANTA.','VOCÊ ME CHAMOU.','QUEM É O PRÓXIMO?']));}
function passoRevide(dt){if(!rev.fase)return 1;rev.t+=dt;const e=rev.e;pj.est='revide';pj.t=rev.t;pj.vx=pj.vz=0;pj.imune=Math.max(pj.imune,.6);for(const k in fila)fila[k]=0;
  if(rev.fase==='solta'){pj.z=0;if(rev.t>=REV.solta){rev.fase='';pj.est='pose';pj.t=0;encaixa(1);}return 1;}
  if(!e||!vivo(e)){zeraRevide();pj.est='livre';return 1;}
  if(rev.fase==='paira'){pj.z=rev.z0+Math.sin(rev.t*5)*1.5;
    if(rev.toque){rev.fase='desce';rev.t=0;toca('golpe',.9,.75);}
    else if(rev.t>REV.paira){e.marca=false;if(!e.T.chefe){e.est='dor';e.t=0;e.tonto=.8;}rev.fase='';rev.e=null;pj.est='livre';pj.olha=.5;}}     // deixou passar: poupou o monstro
  else{const k=clamp(rev.t/REV.desce,0,1);pj.z=lerp(rev.z0,0,k*k);fx.ecos.push({x:pj.x,y:peY(),f:pj.f,anim:'Attack1',q:4,l:.18,L:.4});if(k>=1)cortaRevide();}
  return REV.lento;}
function laminaRevide(){const y=peY(),f=pj.f,e=rev.fase==='paira'?lerp(5.2,4.35,outCubic(rev.t/.22)):rev.fase==='desce'?lerp(4.35,TAU+1,clamp(rev.t/REV.desce,0,1)):TAU+.75;return{e,m:[pj.x+f*(5+Math.cos(e)*12),y-33+Math.sin(e)*14],L:LAMINA};}
function quadroRevide(){return rev.fase==='paira'?['Jump',1]:rev.fase==='desce'?['Attack1',4]:['Attack1',5];}
function desenhaRevide(cx){for(const e of inimigos)if(e.medo>0&&vivo(e)&&e.x>cx&&e.x<cx+W){const y=meioY(e)-e.T.alt-16-(e.voo||0);R(g,e.x-cx,y+Math.sin(amb.t*30+e.x0),2,6,'#e8f6ff');R(g,e.x-cx,y+8,2,2,'#e8f6ff');}
  const e=rev.e;if(!e||rev.fase==='solta')return;const x=e.x-cx,y=meioY(e),k=smooth(rev.t/.2),a=peY();luz(pj.x-cx,a-34,44,'#b45aff',.8*k);
  for(let i=0;i<chao(e.x)-a;i+=3)R(g,x,a+i,1,2,(i/3-(amb.t*40|0))%6?'#8a3cff':'#ffffff');
  if(rev.fase==='paira'){const r=clamp(1-rev.t/REV.paira,0,1)*26;R(g,x-r,y-e.T.alt-12,r*2,1,'#d9a0ff');textoS(g,pad.ativo?botao(2)+' / '+botao(3):comTeclas('J OU CLIQUE'),clamp(x,60,W-60),y+e.T.alt+14,'#ffffff',opc.interface?2:1,.5);}}
