// Corte Violeta (botão direito). O acerto abre um selo roxo de cortes e raios.
// Quando o selo BRILHA, apertar o direito de novo estende: até 3 explosões. Apertar cedo demais desfaz.
'use strict';
const VIOLETA=[{dano:2,r:40,ini:.36,fim:.64},{dano:3,r:52,ini:.34,fim:.57},{dano:5,r:68,ini:9,fim:9}];
const FALAS_V=[['O TEMPO SANGRA ROXO.','ABRA.','FIQUE ONDE ESTÁ.'],['MAIS FUNDO.','DE NOVO.','EU NÃO TERMINEI.'],['RASGA A NOITE!','NADA SOBRA.','DESCANSE EM PEDAÇOS.']];
const ROXO=['#ffffff','#e3b8ff','#a44dff','#4a1a8f'];
let selo=null;
function abreSelo(x,y,n=0){selo={x,y,n,t:0,s:rand(99)|0,explodiu:false,brilhou:false,perdeu:false};sfx.selo(n);fala(sorte(FALAS_V[n]));}
aoApertar.push(c=>{if(c!=='Mouse2'||!selo)return;const V=VIOLETA[selo.n];if(selo.t>=V.ini&&selo.t<=V.fim&&!selo.perdeu){const s=selo;somaEstilo(30);abreSelo(s.x,s.y,s.n+1);fx.treme=3;pj.f=s.x>pj.x?1:-1;arco({ref:pj,f:pj.f,dx:8,dy:-27,rx:52,ry:40,rot:s.n?-.3:.3,a0:s.n?1.4:-2.4,a1:s.n?-2.2:1,e:.42,L:.24,cor:ROXO});}
  else if(selo.t>.1&&selo.t<V.ini){selo.perdeu=true;sfx.falha();}});
function passoVioleta(dt){if(!selo)return;const s=selo,V=VIOLETA[s.n];s.t+=dt;fila.lamina=0;
  for(const e of inimigos)if(vivo(e)&&e.tipo!=='boneco'&&Math.abs(e.x-s.x)<V.r+e.T.corpo*.5&&Math.abs(meioY(e)-s.y)<V.r){e.est='dor';e.t=0;e.vx=(s.x-e.x)*1.5;}          // presos no tempo
  if(!s.explodiu&&s.t>=.12){s.explodiu=true;let n=0;for(const e of inimigos)if(vivo(e)&&Math.abs(e.x-s.x)<V.r+e.T.corpo*.6&&Math.abs(meioY(e)-s.y)<V.r+e.T.alt){fere(e,{dano:V.dano,dir:e.x>=s.x?1:-1,ang:rand(-.9,.9),kb:s.n===2?200:0,forca:1.4+s.n*.8,para:.05+s.n*.03,mudo:n>0});n++;}
    toca('divide',.6+s.n*.12,1.2-s.n*.15);fx.treme=Math.max(fx.treme,3+s.n*2);for(let i=0;i<16+s.n*12;i++){const a=rand(TAU),v=rand(60,260+s.n*70);solta(s.x,s.y,Math.cos(a)*v,Math.sin(a)*v,rand(.2,.55),ROXO,{a:.93,risco:1});}fx.ondas.push({x:s.x,y:s.y,r:V.r*1.35,l:.35,L:.35,c:'#c98aff',ach:1});if(s.n===2){fx.lento=.25;grito('CORTE VIOLETA','#d9a0ff');}}
  if(!s.brilhou&&s.t>=V.ini&&!s.perdeu){s.brilhou=true;sfx.brilho();}
  if(s.t>(s.n===2?.75:V.fim+.1)){selo=null;pj.esfria=2.2;}}                // poder forte: recarrega antes do próximo
function raio(x0,y0,x1,y1,c,tam=7){let x=x0,y=y0;const L=Math.hypot(x1-x0,y1-y0),n=Math.max(2,L/tam|0);for(let i=1;i<=n;i++){const k=i/n,j=i===n?0:rand(-5,5),X=lerp(x0,x1,k)+j*(y1-y0)/L,Y=lerp(y0,y1,k)-j*(x1-x0)/L;linha(g,x,y,X,Y,c);x=X;y=Y;}}
function desenhaVioleta(cx){if(!selo)return;const s=selo,V=VIOLETA[s.n],x=Math.round(s.x-cx),y=Math.round(s.y),fim=s.n===2?.75:V.fim+.1,r=V.r*outCubic(s.t/.16)*(1-smooth((s.t-fim+.12)/.12)),ri=Math.round(r),br=s.t>=V.ini&&s.t<=V.fim&&!s.perdeu;if(r<2)return;
  g.globalAlpha=s.perdeu?.3:1;for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++){const d=(i*i+j*j)/(r*r);if(d>1)continue;if(d*.75+.12>dither(i+256,j+256))R(g,x+i,y+j,1,1,d>.86?'#8f3df0':d>.5?'#3d1570':'#160629');}                             // esfera escura, borda acesa
  const rn=semente((s.s+1)*77);for(let i=0;i<7+s.n*5;i++){const a=rn()*Math.PI,o=(rn()-.5)*r*1.3,h=Math.sqrt(Math.max(0,r*r-o*o)),px=x-Math.sin(a)*o,py=y+Math.cos(a)*o,k=clamp(s.t*13-i*.45,0,1);if(k>0)riscoFino(px,py,a,h*1.12*k,s.t<.2+i*.03?3:1.6,'#ffffff',i%2?'#b45cff':'#7a3df0');}      // feixe de cortes
  for(let i=0;i<4+s.n*2;i++){const a=rand(TAU);raio(x+Math.cos(a)*r*.2,y+Math.sin(a)*r*.2,x+Math.cos(a)*r*1.18,y+Math.sin(a)*r*1.18,Math.random()<.4?'#ffffff':'#d9a0ff');}
  for(let i=0;i<90;i++){const a=i/90*TAU+s.t*3;if(i%9<6)R(g,x+Math.cos(a)*r,y+Math.sin(a)*r,i%9<2?2:1,1,br?'#ffffff':'#c98aff');}
  luz(x,y,r*1.5,'#7a2aff',.5+.2*Math.sin(s.t*50));g.globalAlpha=1;
  if(s.n<2&&!s.perdeu&&s.t<V.ini){const k=s.t/V.ini,q=V.r*(1.9-k*.9);for(let i=0;i<64;i++){const a=i/64*TAU;if(i%4<2)R(g,x+Math.cos(a)*q,y+Math.sin(a)*q,1,1,'#8f6fd0');}}                     // anel que fecha: avisa o tempo certo
  if(br){const k=(s.t-V.ini)/(V.fim-V.ini),l=(1-k*.5)*(V.r+16);luz(x,y,V.r*1.7,'#e0b0ff',.75*(1-k*.4));riscoFino(x,y,0,l,4,'#ffffff','#e3b8ff');riscoFino(x,y,Math.PI/2,l*.8,4,'#ffffff','#e3b8ff');luz(pj.x-cx+pj.f*6,chao(pj.x)-pj.z-26,16,'#e0b0ff',.9);}}
