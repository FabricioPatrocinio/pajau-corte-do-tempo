// Selo violeta: explosão de cortes que as ondas do iaidô (iaido.js) abrem ao acertar. n = nível 0 a 2.
'use strict';
const VIOLETA=[{dano:1,r:38,dura:.42},{dano:2,r:50,dura:.5},{dano:5,r:68,dura:.75}];
const FALAS_V=[['O TEMPO SANGRA ROXO.','ABRA.','FIQUE ONDE ESTÁ.'],['MAIS FUNDO.','DE NOVO.','EU NÃO TERMINEI.'],['RASGA A NOITE!','NADA SOBRA.','DESCANSE EM PEDAÇOS.']];
const ROXO=['#ffffff','#e3b8ff','#a44dff','#4a1a8f'];
let selo=null;
function abreSelo(x,y,n=0,ang=0,cruz=false){selo={x,y,n,ang,cruz,t:0,s:rand(99)|0,explodiu:false};sfx.selo(n);if(n===2||Math.random()<.3)fala(sorte(FALAS_V[n]));}
function passoVioleta(dt){if(!selo)return;const s=selo,V=VIOLETA[s.n];s.t+=dt;
  for(const e of inimigos)if(vivo(e)&&e.tipo!=='boneco'&&!e.T.chefe&&Math.abs(e.x-s.x)<V.r+e.T.corpo*.5&&Math.abs(meioY(e)-s.y)<V.r){e.est='dor';e.t=0;e.vx=(s.x-e.x)*1.5;}          // presos no tempo
  if(!s.explodiu&&s.t>=.12){s.explodiu=true;let n=0;for(const e of inimigos)if(vivo(e)&&Math.abs(e.x-s.x)<V.r+e.T.corpo*.6&&Math.abs(meioY(e)-s.y)<V.r+e.T.alt){fere(e,{dano:V.dano,dir:e.x>=s.x?1:-1,ang:rand(-.9,.9),kb:s.n===2?200:0,forca:1.4+s.n*.8,para:.05+s.n*.03,mudo:n>0});n++;}
    toca('divide',.6+s.n*.12,1.2-s.n*.15);fx.treme=Math.max(fx.treme,3+s.n*2);for(let i=0;i<8+s.n*7;i++){const a=rand(TAU),v=rand(60,260+s.n*70);solta(s.x,s.y,Math.cos(a)*v,Math.sin(a)*v,rand(.2,.55),ROXO,{a:.93,risco:1});}fx.ondas.push({x:s.x,y:s.y,r:V.r*1.35,l:.35,L:.35,c:'#c98aff',ach:1});if(s.n===2){fx.lento=.25;grito('CORTE VIOLETA','#d9a0ff');}}
  if(s.t>V.dura)selo=null;}
function raio(x0,y0,x1,y1,c,tam=7){let x=x0,y=y0;const L=Math.hypot(x1-x0,y1-y0),n=Math.max(2,L/tam|0);for(let i=1;i<=n;i++){const k=i/n,j=i===n?0:rand(-5,5),X=lerp(x0,x1,k)+j*(y1-y0)/L,Y=lerp(y0,y1,k)-j*(x1-x0)/L;linha(g,x,y,X,Y,c);x=X;y=Y;}}
// Limpo de propósito: aro fino, poucos cortes retos na direção do golpe e o centro livre para ver o inimigo.
function desenhaVioleta(cx){if(!selo)return;const s=selo,V=VIOLETA[s.n],x=Math.round(s.x-cx),y=Math.round(s.y),fim=V.dura,some=1-smooth((s.t-fim+.16)/.16),r=V.r*outCubic(s.t/.1);if(r<2)return;
  const rn=semente((s.s+1)*77),N=4+s.n*3;luz(x,y,r*1.3,'#5a1fb0',.45*some);g.globalAlpha=some;
  for(let i=0;i<120;i++){const a=i/120*TAU;if(i%5<3)R(g,x+Math.cos(a)*r,y+Math.sin(a)*r,1,1,i%5?'#7a3df0':'#e3b8ff');}
  for(let i=0;i<N;i++){const base=s.cruz&&i%2?-s.ang:s.ang,a=base+(rn()-.5)*.36,o=((i+.5)/N-.5)*r*1.5+(rn()-.5)*5,h=Math.sqrt(Math.max(0,r*r-o*o))*1.15,px=x-Math.sin(a)*o,py=y+Math.cos(a)*o,k=clamp(s.t*16-i*.5,0,1);if(k<=0)continue;
    const c=Math.cos(a),q=Math.sin(a),ini=-h,ate=-h+2*h*outCubic(k),cau=-h+2*h*smooth((s.t-.2-i*.015)/(fim-.2));for(let j=Math.max(ini,cau);j<=ate;j++){const u=1-Math.abs(j)/h;if(u>.35)R(g,px+c*j,py+q*j+1,1,1,'#12081f');R(g,px+c*j,py+q*j,1,1,u>.18?'#ffffff':'#c98aff');if(u>.6)R(g,px+c*j,py+q*j-1,1,1,'#a44dff');}}
  if(s.n&&s.t<.3)for(let i=0;i<s.n;i++){const a=rand(TAU);raio(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5,x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1,'#d9a0ff');}g.globalAlpha=1;}
