// Pajau novo, feito da folha de referência do usuário (ferramentas/gerar_pajau2.py), e a espada que surge do nada.
// Entra por cima do desenho antigo: escolheQuadro continua mandando; aqui só se troca o quadro, a âncora e a lâmina.
'use strict';
const imgPJ2=new Image();totalImg++;imgPJ2.onload=()=>prontos++;imgPJ2.src=PJ2.src;
const tintaPJ2={},GOLPE2=[-60,-105,-120,-30,15,60];        // ângulo do braço em cada quadro antigo de ataque
function tintaDoPajau(cor){if(!cor)return imgPJ2;if(!tintaPJ2[cor]){const[c,q]=novo(imgPJ2.width,imgPJ2.height);q.drawImage(imgPJ2,0,0);q.globalCompositeOperation='source-in';R(q,0,0,c.width,c.height,cor);tintaPJ2[cor]=c;}return tintaPJ2[cor];}
function grauMaisPerto(a){let d=a*180/Math.PI;d=((d+180)%360+360)%360-180;let m=0,M=999;PJ2.graus.forEach((v,i)=>{const e=Math.abs(((v-d+540)%360)-180);if(e<M){M=e;m=i;}});return m;}
// quadro antigo [anim,q] -> quadro novo [anim,q]; esp = ângulo da lâmina, quando há uma na mão
function quadro2(a,q,esp=null){const n=k=>PJ2.a[k].q.length,c=(k,i)=>[k,clamp(i,0,n(k)-1)];
  if(esp!==null&&a!=='Death')return['Golpe',grauMaisPerto(esp)];
  if(a==='Attack1'||a==='Attack2')return['Golpe',grauMaisPerto(GOLPE2[clamp(q,0,5)]*Math.PI/180)];
  if(a==='Idle'||a==='Emerge')return['Idle',(amb.t*5|0)%6];
  if(a==='Death')return c('Death',Math.round(q/Math.max(1,SPR.pajau.Death.length-1)*(n('Death')-1)));
  if(['Run','Jump','Fall','Manca'].includes(a))return['Run','Manca'].includes(a)?[a,q%8]:[a,q%2];
  if(a==='Take Hit')return c(a,q);if(a==='Apoia')return['Base',(amb.t*5|0)%4];return['Ajoelha',(amb.t*2|0)%3];}
// Que lâmina está na mão agora: {e ângulo, m mão (ou null), L}, ou null
let medindo=false;
function laminaAgora(){if(medindo||ultAtiva())return null;medindo=true;let r=null;
  if(pj.est==='golpe'){const G=pj.golpe,A=G.a;r={e:pj.t<G.prep?A.a0+A.rot:lerp(A.a0,A.a1,outCubic((pj.t-G.prep)/A.L/.42))+A.rot,L:LAMINA};}
  else r=pj.est==='iaido'?laminaIaido():pj.est==='guarda'?laminaGuarda():pj.est==='revide'?laminaRevide():pj.est==='avanca'?laminaAvanco():pj.est==='pose'?{e:.25,L:LAMINA}:pj.est==='pega'&&hist.espada?{e:-1.25,L:LAMINA}:pj.est==='defesa'?{e:-1.2,L:LAMINA}:null;
  medindo=false;return r&&{e:r.e,L:r.L};}
ancora=function(k){const r=laminaAgora(),[a,q]=quadro2(pj.anim,pj.q,r&&r.L>LAMINA*.3?r.e:null),s=PJ2.a[a].q[q][k];return[pj.x+s[0]*pj.f,chao(pj.x)-pj.z+s[1]];};
function pintaPajau(a,q,x,y,f,ctx,cor){const A=PJ2.a[a];ctx.save();ctx.translate(Math.round(x*2)/2,Math.round(y*2)/2);if(f<0)ctx.scale(-1,1);ctx.drawImage(tintaDoPajau(cor),q*PJ2.w,A.l*PJ2.h,PJ2.w,PJ2.h,-PJ2.x/2,-PJ2.y/2,PJ2.w/2,PJ2.h/2);ctx.restore();}
const quadroAntigo=desenhaQuadro;
desenhaQuadro=function(n,anim,q,x,y,f,ctx=g,branco=null){if(n!=='pajau'&&n!=='pajauEco')return quadroAntigo(n,anim,q,x,y,f,ctx,branco);const[a,i]=quadro2(anim,q);pintaPajau(a,i,x,y+1,f,ctx,n==='pajauEco'?'#5a5fd0':branco);};
// Sumiço do teleporte, agora com o dobro de pontos
const fatia2=novo(340,190);
desenhaSumico=function(e,cx){const k=1-e.l/e.L,a=e.volta?1-k:k,q=fatia2[1];q.setTransform(2,0,0,2,0,0);q.clearRect(0,0,170,95);desenhaQuadro('pajauEco',e.anim,e.q,85,87,e.f,q);g.globalAlpha=e.volta?.85:(1-k)*.95;
  for(let y=20;y<95;y++){const s=.35+dither(y,e.x|0)*1.5,d=Math.round(e.f*(e.volta?-1:1)*a*a*s*34),h=a>.65&&dither(y>>1,3)<(a-.5)?0:1;if(h)g.drawImage(fatia2[0],0,y*2,340,2,Math.round(e.x-cx)-85+d,Math.round(e.y)-87+y,170,1);}g.globalAlpha=1;};

// ---------- a espada: larga, negra, só o fio branco; a fenda reta é a mesma do corte da lua ----------
// x,y = mão; a = ângulo; L menor que LAMINA = ainda se formando (ou sumindo), da mão para a ponta
const laminas2=new Map();
function fazLamina(a,k,sombra){const n=LAMINA+20,c=Math.cos(a),s=Math.sin(a),lado=c<0?-1:1,[cv,q]=novo(n*4,n*4),im=q.createImageData(n*4,n*4),d=im.data,L=LAMINA;
  const x0=Math.max(0,Math.floor((n+Math.min(0,c*L)-20)*2)),x1=Math.min(n*4,Math.ceil((n+Math.max(0,c*L)+20)*2)),y0=Math.max(0,Math.floor((n+Math.min(0,s*L)-20)*2)),y1=Math.min(n*4,Math.ceil((n+Math.max(0,s*L)+20)*2));
  for(let Y=y0;Y<y1;Y++)for(let X=x0;X<x1;X++){const px=(X+.5)/2-n,py=(Y+.5)/2-n,u=px*c+py*s,v=(-px*s+py*c)*lado;let o=null;
    if(u<-17||u>L)continue;const t=u/L,larg=3.6+t*1.7,ponta=u>L-15?(u-(L-15))/15:0,ini=-larg+ponta*larg*2,fim=larg;          // a ponta nasce do lado do fio
    if(u>=3){if(v<ini||v>fim)continue;const b=v-ini,f=fim-v;o=f<.55?[246,249,255]:f<1.15?[168,180,208]:f<1.7?[62,66,86]:b<.55?[92,98,124]:[11+((X*7+Y*3)%11<1?9:0),11,18];
      if(t>.16&&t<.74&&Math.abs(v+.6)<.8)o=Math.abs(v+.6)<.35?[205,190,255]:[58,36,110];}
    else if(u>=0){if(Math.abs(v)<6.4)o=Math.abs(v)>5.4||u>2.4?[150,156,178]:[40,40,52];}
    else if(Math.abs(v)<1.5)o=u<-15.6?[150,156,178]:((u*1.1+v*.6)%3+3)%3<1?[92,88,104]:[16,14,22];
    if(!o)continue;if(k<1){const m=dither(X>>1,Y>>1)*.35+t*.65;if(m>k)continue;if(m>k-.14)o=[190,170,255];}
    if(sombra)o=[o[0]*.5+90,o[1]*.4+50,Math.min(255,o[2]*.5+150)];const i=(Y*n*4+X)*4;d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2];d[i+3]=255;}
  q.putImageData(im,0,0);return cv;}
lamina=function(x,y,a,L,al=1,sombra=false){if(L<5)return;const A=((Math.round(a/TAU*120)%120)+120)%120,k=L>=LAMINA?1:Math.max(1,Math.round(L/LAMINA*8))/8,id=A+'_'+k+(sombra?'s':'');let c=laminas2.get(id);if(!c){c=fazLamina(A/120*TAU,k,sombra);laminas2.set(id,c);if(laminas2.size>60)laminas2.delete(laminas2.keys().next().value);}
  const n=LAMINA+20;g.globalAlpha=al;g.drawImage(c,Math.round(x*2)/2-n,Math.round(y*2)/2-n,n*2,n*2);g.globalAlpha=1;};
desenhaBraco=function(ox,oy,mx,my){return[mx,my];};          // o braço já vem no quadro
const some2={t:9,x:0,y:0,a:0,k:0,antes:0};                  // a última lâmina, que se desfaz sozinha
desenhaHeroi=function(cx){const x=pj.x-cx,y=chao(pj.x)-pj.z,k=pj.piso?.8:clamp(1-pj.z/90,.3,1),dt=clamp(amb.t-some2.antes,0,.05);some2.antes=amb.t;some2.t+=dt;if(ultAtiva())some2.t=9;
  if((pj.est==='cova'&&pj.z<=-55)||pj.est==='esquiva'||ult.some)return;if(pj.z>=0)R(g,x-14*k,pj.piso?y+1:chao(pj.x)+1,28*k,2,'#0b0711');
  if(pj.imune>0&&pj.esqCd<=0&&pj.hp>0&&!ultAtiva()&&(amb.t*18|0)%2)g.globalAlpha=.45;
  const r=laminaAgora(),viva=r&&r.L>LAMINA*.3,m=ancora('m'),[a,q]=quadro2(pj.anim,pj.q,viva?r.e:null),al=g.globalAlpha;
  if(pj.contra>0)luz(x,y-26,30,'#5cc8ff',.5+.3*Math.sin(amb.t*30));if(pj.est==='defesa'&&pj.t<DUELO.perfeita)luz(m[0]-cx,m[1]-14,26,'#ff8fd0',.8);
  const buraco=pj.est==='cova'&&pj.z<0;if(buraco){g.save();g.beginPath();g.rect(x-60,-TOPO,120,chao(pj.x)+TOPO-1);g.clip();}
  let ang=0;if(r){ang=pj.f>0?r.e:Math.PI-r.e;some2.k=some2.t<.02||some2.viva?Math.min(1,some2.k+dt/.05):.35;some2.viva=true;const cabe=(chao(pj.x)+5-m[1])/LAMINA;if(Math.sin(ang)>cabe){const b=Math.asin(clamp(cabe,-1,1));ang=Math.cos(ang)<0?Math.PI-b:b;}      /* a ponta risca o chão em vez de sumir nele */if(viva)Object.assign(some2,{t:0,x:m[0],y:m[1],a:ang});}else{some2.viva=false;}
  const espada=()=>{g.save();g.beginPath();g.rect(-9,-TOPO5-400,W+18,TOPO5+400+chao(pj.x)+4);g.clip();
    if(viva)lamina(m[0]-cx,m[1],ang,Math.min(r.L,LAMINA*some2.k));else if(some2.t<.24&&!ultAtiva())lamina(some2.x-cx,some2.y,some2.a,LAMINA*(1-some2.t/.24)*.95);g.restore();};
  const tras=viva&&Math.sin(r.e)<-.5;if(tras)espada();
  if(temPano())desenhaPanos(cx,'dela');g.globalAlpha=al;
  pintaPajau(a,q,x,y+1,pj.f,g,pj.est==='dor'&&pj.t<.07?'#ffffff':pj.brota>.1?'#dfe8ff':null);
  if(pj.brota>0)luz(x,y-28,34,'#6f8fff',pj.brota*4);if(temPano())desenhaNo(cx);if(!tras)espada();
  g.globalAlpha=1;if(buraco)g.restore();};
