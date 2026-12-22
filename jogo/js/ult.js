// Ultimate: segurar R concentra, soltar executa. Níveis e tempos são decisão aprovada (docs/04-ult.md).
// ult.max: nível que ele já alcança. Começa em 1 (2 cortes); cada lasca da lua (amuletos.js) abre mais um.
// Sentimento: o tempo para; os cortes ficam suspensos no ar; só quando a espada volta à bainha o mundo se parte.
'use strict';
const ult={fase:'nada',max:1,t:0,cd:0,ang:0,nivel:0,i:0,n:0,ini:[0,0],fim:[0,0],de:[0,0],para:[0,0],cortes:[],atingiu:null,racha:0,dir:1,escuro:0,some:false};
const ULT_CORRE=.2;                                                // a travessia; as passadas, a lua e as espadas ficam em issen.js
const ultAtiva=()=>ult.fase!=='nada',nivelCarga=t=>Math.min(estagio(),t>=FOME.carga[3]?4:t>=1.3?3:t>=.68?2:1),centro=()=>[pj.x,chao(pj.x)-pj.z-24];
function carregaUlt(){if(ult.cd>0||ultAtiva()||!hist.espada||hist.trava||hist.paz||selo||!['livre','golpe','iaido'].includes(pj.est)||pj.hp<=0||laminas.length)return;if(chefe.e?.oco)chefe.e.z=0;Object.assign(ult,{fase:'carga',t:0,nivel:1,cortes:[],ini:[pj.x,pj.z]});pj.est='livre';pj.vx=0;fx.arcos.length=0;sfx.parar();toca('saque',.25,.6);}
function soltaUlt(){if(ult.fase!=='carga')return;ult.nivel=nivelCarga(ult.t);ult.n=ISSEN.cortes[ult.nivel-1];ult.some=false;ult.vit=new Set();ult.i=0;mira();const[sx,sy]=centro(),c=Math.cos(ult.ang),s=Math.sin(ult.ang);let alvo=null;
  for(const e of inimigos){if(!vivo(e))continue;const ex=e.x-sx,ey=meioY(e)-sy,ao=ex*c+ey*s,lado=Math.abs(-ex*s+ey*c);if(ao>0&&ao<252&&lado<57&&(!alvo||ao<alvo))alvo=ao;}
  const d=alvo?alvo+52:168;ult.fim=[clamp(sx+c*d,margem.a+30,margem.b-70),clamp(ult.ini[1]-s*d,0,Math.max(78,ult.ini[1]+30))];ult.fase='saque';ult.t=0;preparaIssen();toca('saque',.8);fala(ult.nivel===3?sorte(['NINGUÉM SE MEXE.']):sorte(['PARE.','SILÊNCIO.']));}
function mira(){const[x,y]=centro();ult.ang=Math.atan2(rato.y+cam.y-y,rato.x+cam.x-x);ult.dir=Math.cos(ult.ang)>=0?1:-1;pj.f=ult.dir;}
function passagem(){ult.de=[pj.x,pj.z];ult.para=ult.fim;ult.fase='corte';ult.t=0;ult.atingiu=new Set();pj.f=ult.dir;toca('corre',.7,1);vibra([0,.5,.4,.12]);
  const[x,y]=centro(),tx=ult.para[0],ty=chao(tx)-ult.para[1]-24;ult.cortes.push({x:(x+tx)/2,y:(y+ty)/2,a:Math.atan2(ty-y,tx-x),t:Math.hypot(tx-x,ty-y)/2+46,k:0});}
function voltaAoInicio(){pj.x=ult.ini[0];pj.z=ult.ini[1];pj.f=ult.dir;pj.vz=0;ult.some=false;}
function fechaUlt(){eco(.5);voltaAoInicio();parteElos();cobra();oni.parte=.001;Object.assign(clarao,{t:.4,x:astro.x,y:chao(astro.x)-LUNA.alto,a:LUNA.ang*ult.dir});sfx.abalo(.7);sfx.instante();fx.ondas.push({x:astro.x,y:astro.y,r:150,l:.6,L:.6,c:'#e4def6',ach:1});if(ult.nivel===4)marcaFinais();fome.v=0;ult.fase='fim';ult.t=0;ult.racha=.3;fala(sorte(['CORTADO.','O TEMPO VOLTA. VOCÊS NÃO.']));encaixa(1);sfx.estoura();toca('divide',.9);fx.treme=7;vibra([0,.9,.8,.18]);
  for(const c of ult.cortes)for(let i=0;i<16;i++){const p=rand(-c.t,c.t);solta(c.x+Math.cos(c.a)*p,c.y+Math.sin(c.a)*p,rand(-90,90),rand(-90,60),rand(.25,.6),TOM.pajau,{g:120,risco:1});}}
function passoUlt(dt){passoOni(dt);passoElos(dt);ult.cd=Math.max(0,ult.cd-dt);ult.racha=Math.max(0,ult.racha-dt);ult.escuro=clamp(ult.escuro+(ultAtiva()&&ult.fase!=='fim'?dt*5:-dt*4),0,1);if(!ultAtiva())return;ult.t+=dt;for(const e of inimigos)e.branco=Math.max(0,e.branco-dt);
  if(ult.fase==='carga'){mira();const n=nivelCarga(ult.t);if(n>ult.nivel){ult.nivel=n;sfx.nivel(Math.min(3,n));fx.treme=2;fx.ondas.push({x:pj.x,y:chao(pj.x),r:30+n*14,l:.4,L:.4,c:'#a9c4ff'});}
    pj.anim='Attack1';pj.q=Math.min(2,ult.t*10|0);const[x,y]=ancora('m');if(Math.random()<dt*(30+ult.nivel*26)){const a=rand(TAU),r=rand(34,62);solta(x+Math.cos(a)*r,y+Math.sin(a)*r,-Math.cos(a)*r*2.1,-Math.sin(a)*r*2.1,.44,['#3b2f8f','#7d6cff','#dfe8ff'],{a:1,risco:ult.nivel>1});}}
  else if(ult.fase==='saque'){pj.anim='Attack1';pj.q=3;if(ult.t>=.32)passagem();}
  else if(ult.fase==='corte'){const k=clamp(ult.t/ULT_CORRE,0,1),e=k*k*(3-2*k);pj.anim='Attack1';pj.q=4;pj.x=lerp(ult.de[0],ult.para[0],e);pj.z=lerp(ult.de[1],ult.para[1],e);ult.cortes[ult.cortes.length-1].k=outCubic(k*1.25);
    pj.tEco-=dt;if(pj.tEco<=0){pj.tEco=.028;eco(.3);}
    const c=ult.cortes[ult.cortes.length-1];for(const en of inimigos){if(!vivo(en)||ult.atingiu.has(en))continue;const ex=en.x-c.x,ey=meioY(en)-c.y,lado=Math.abs(-ex*Math.sin(c.a)+ey*Math.cos(c.a));if(lado<46&&Math.abs(en.x-pj.x)<24){ult.atingiu.add(en);ult.vit.add(en);marca(en,1);}}
    if(k>=1){pj.x=ult.para[0];pj.z=ult.para[1];ult.fase='pausa';ult.t=0;fx.treme=3;}}
  else if(ult.fase==='pausa'){if(ult.t>=.12)abreIssen();}
  else if(ult.fase==='issen'){if(passoIssen())ult.nivel>1?abreAsas():fechaUlt();}
  else if(ult.fase==='chuva'){pj.anim='Attack1';pj.q=5;if(passoAsas(dt)&&!segueUlt())fechaUlt();}
  else if(ult.fase==='fim'){pj.anim='Idle';pj.q=0;if(ult.t>=.34){ult.fase='nada';ult.cd=3.2;pj.est='livre';if(hist.chefe==='luta'&&chefe.e&&vivo(chefe.e))viraNaHora(chefe.e);pj.combo=-1;pj.imune=Math.max(pj.imune,.4);for(const k in fila)fila[k]=0;}}}
function desenhaVeu(){const E=Math.max(ult.escuro,corr.veu*.85,gua.veu*.7);if(E<=0)return;g.globalCompositeOperation='multiply';g.globalAlpha=E;R(g,0,0,W,H,'#4a3f96');g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,E*(.42+.36*oni.lua));R(g,0,0,W,H,'#05030f');g.globalAlpha=1;}
function desenhaUlt(cx){if(!ultAtiva())return;desenhaAsas(cx);const[mx,my]=ancora('m'),x=mx-cx;
  if(ult.fase==='carga'){const k=clamp(ult.t/1.3,0,1),n=ult.nivel,[c0,c1]=centro();                                     // mira pontilhada que corre na direção do corte
    for(let i=16;i<90+k*78;i+=6){const p=(i+ult.t*60%6);R(g,c0-cx+Math.cos(ult.ang)*p,c1+Math.sin(ult.ang)*p,2,1,i%12<6?'#cfe2ff':'#6a63c8');}
    const y=chao(pj.x);for(let i=0;i<48;i++){const a=i/48*TAU+ult.t*.9;if(i%6<4)R(g,pj.x-cx+Math.cos(a)*(16+k*16),y+Math.sin(a)*(3+k*3),1,1,i/48<k?'#dfe8ff':'#4a3fa0');}
    for(let i=0;i<n;i++){const a=ult.t*3.4+i*TAU/n,r=24;const px=pj.x-cx+Math.cos(a)*r,py=my-8+Math.sin(a)*r*.45;R(g,px-1,py,3,1,'#dfe8ff');R(g,px,py-1,1,3,'#dfe8ff');}
    luz(x,my,16+k*26,'#5a5cff',.5+.15*Math.sin(ult.t*22));lamina(x,my,pj.f>0?-.12:Math.PI+.12,5+k*9);}
  else if(ult.fase==='saque'){const k=outCubic(ult.t/.32);lamina(x,my,lerp(pj.f>0?-.12:Math.PI+.12,ult.ang,k),14+k*(LAMINA-14));luz(x+Math.cos(ult.ang)*k*50,my+Math.sin(ult.ang)*k*50,18,'#9fc0ff',.9);}
  for(const c of ult.cortes){if(ult.fase==='fim')continue;const t=c.t*c.k;const novo1=c.nova&&ult.fase==='issen'?Math.max(0,1-(ult.t-c.de)*5):0;if(ult.fase==='chuva')g.globalAlpha=Math.max(.13,.8-ult.t*2.4);riscoFino(c.x-cx,c.y,c.a,t,2.4+novo1*4,'#ffffff','#1c0f3a');g.globalAlpha=1;}
  if((ult.fase==='issen'&&ult.i>=astro.n&&ult.t>astro.prox+.1)||ult.fase==='chuva')desenhaGuardando(cx);
  else if(['corte','pausa','issen'].includes(ult.fase)&&ult.cortes.length){const c=ult.cortes[ult.cortes.length-1],o=ancora('o'),h=desenhaBraco(o[0]-cx,o[1],o[0]-cx+Math.cos(c.a)*17,o[1]+Math.sin(c.a)*17);lamina(h[0],h[1],c.a,LAMINA);}}
// Fecha a ult: a tela inteira se parte ao longo da mira e volta.
const[cvR,qR]=novo(LB*2,AB*2);
function desenhaRacha(cx,cy=0){if(ult.racha<=0)return;const k=ult.racha/.3,v=Math.sin(k*Math.PI)*7;qR.clearRect(0,0,LB*2,AB*2);qR.drawImage(buf,0,0);const a=LUNA.ang*ult.dir,ux=Math.cos(a),uy=Math.sin(a),px=astro.x-cx,py=-cy+chao(astro.x)-LUNA.alto,L=700;      // o mesmo corte que parte a lua
  R(g,0,0,W,H,'#0b0716');for(const l of[-1,1]){g.save();g.beginPath();g.moveTo(px-ux*L,py-uy*L);g.lineTo(px+ux*L,py+uy*L);g.lineTo(px+ux*L-uy*l*L,py+uy*L+ux*l*L);g.lineTo(px-ux*L-uy*l*L,py-uy*L+ux*l*L);g.closePath();g.clip();g.drawImage(cvR,Math.round(-uy*l*v*.5+ux*l*v),Math.round(ux*l*v*.5+uy*l*v));g.restore();}
  riscoFino(px,py,a,520,2+k*3,'#ffffff','#8f7dff');}
aoApertar.push(c=>{if(c==='KeyR'&&jogo.comecou)carregaUlt();});aoSoltar.push(c=>{if(c==='KeyR')soltaUlt();});
