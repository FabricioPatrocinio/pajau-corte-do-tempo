// Pajau novo, feito da folha de referência do usuário (ferramentas/gerar_pajau3.py), e a espada que surge do nada.
// Entra por cima do desenho antigo: escolheQuadro continua mandando; aqui só se troca o quadro, a âncora e a lâmina.
'use strict';
const imgPJ2=new Image();totalImg++;imgPJ2.onload=()=>prontos++;imgPJ2.src=PJ2.src;
const tintaPJ2={},GOLPE2=[-60,-105,-120,-30,15,60];        // ângulo do braço em cada quadro antigo de ataque
function tintaDoPajau(cor){if(!cor)return imgPJ2;if(!tintaPJ2[cor]){const[c,q]=novo(imgPJ2.width,imgPJ2.height);q.drawImage(imgPJ2,0,0);q.globalCompositeOperation='source-in';R(q,0,0,c.width,c.height,cor);tintaPJ2[cor]=c;}return tintaPJ2[cor];}
function grauMaisPerto(a){let d=a*180/Math.PI;d=((d+180)%360+360)%360-180;let m=0,M=999;PJ2.graus.forEach((v,i)=>{const e=Math.abs(((v-d+540)%360)-180);if(e<M){M=e;m=i;}});return m;}
// quadro antigo [anim,q] -> quadro novo [anim,q]; esp = ângulo da lâmina, quando há uma na mão. Aqui o tempo é contínuo: cada ciclo tem dezenas de quadros
function quadro2(a,q,esp=null){const N=k=>PJ2.a[k].q.length,roda=(k,u)=>[k,Math.floor(((u%1)+1)%1*N(k))%N(k)],vai=(k,u)=>[k,Math.round(clamp(u,0,1)*(N(k)-1))];
  if(esp!==null&&a!=='Death')return['Golpe',grauMaisPerto(esp)];
  if(a==='Attack1'||a==='Attack2')return['Golpe',grauMaisPerto(GOLPE2[clamp(q|0,0,5)]*Math.PI/180)];
  if(a==='Idle'||a==='Emerge'||a==='Levanta')return alerta2.k>0&&a!=='Levanta'?roda('Base',amb.t/1.7):roda('Idle',amb.t/3);
  if(a==='Run'||a==='Manca')return roda(a,q/8);
  if(a==='Jump')return vai(a,1-pj.vz/260);if(a==='Fall')return vai(a,-pj.vz/300);
  if(a==='Death')return vai(a,pj.est==='morto'?pj.t/.85:1);if(a==='Take Hit')return vai(a,pj.t/.28);
  if(a==='Apoia')return roda('Base',amb.t/1.7);
  if(['Rasteja','Escora','Lava','Agarra'].includes(a))return roda(a,q);if(['Mao','Sai','Ergue'].includes(a))return vai(a,q);
  return roda('Ajoelha',amb.t/2.4);}
// o passo é medido pela distância andada, para o pé não patinar
const passo2={u:0,x:0};
const escolheAntes=escolheQuadro;
escolheQuadro=function(){escolheAntes();const d=Math.abs(pj.x-passo2.x);passo2.x=pj.x;if(d<12)passo2.u+=d/(pj.anim==='Manca'?36:78);if((pj.anim==='Run'||pj.anim==='Manca')&&pj.est!=='esquiva')pj.q=passo2.u%1*8;};
// Terra no corpo: uma cópia sem cor e manchada de barro. pj.lama = quanto falta lavar; a água limpa da cabeça para os pés
let sujo2=null;
function pajauSujo(){if(sujo2)return sujo2;const w=imgPJ2.width,h=imgPJ2.height,[c,q]=novo(w,h),[m,k]=novo(96,96),n=ruido(977);for(let y=0;y<96;y++)for(let x=0;x<96;x++){const v=n((x>>1)/4.2,(y>>1)/4.8)*.7+dither(x>>1,y>>1)*.3;if(v>.64)R(k,x,y,1,1,v>.74?'#86603f':'#50362a');}
  q.drawImage(imgPJ2,0,0);q.globalCompositeOperation='saturation';q.globalAlpha=.6;R(q,0,0,w,h,'#777');q.globalAlpha=1;q.globalCompositeOperation='multiply';R(q,0,0,w,h,'#d9d0cc');q.globalCompositeOperation='source-over';q.globalAlpha=.5;q.fillStyle=q.createPattern(m,'repeat');q.fillRect(0,0,w,h);q.globalAlpha=1;q.globalCompositeOperation='destination-in';q.drawImage(imgPJ2,0,0);return sujo2=c;}
function pintaLama(a,q,x,y){const k=clamp(pj.lama,0,1);if(k<.02)return;const z=PJ2.a[a].q[q].r,alto=-z[5]/2+2,s=pajauSujo();g.save();g.beginPath();for(let i=-84;i<84;i+=2)g.rect(Math.round(x)+i,Math.round(y-alto*k-(k<.99?acaso(i*3.7+9)*5-2:20)),2,120);g.clip();g.translate(Math.round(x*2)/2,Math.round(y*2)/2);if(pj.f<0)g.scale(-1,1);g.drawImage(s,z[0],z[1],z[2],z[3],z[4]/2,z[5]/2,z[2]/2,z[3]/2);g.restore();}
// Postura: com inimigo por perto ele fica armado, joelhos dobrados; quando o último some, endireita o corpo (usuário, 2026-12-19)
const alerta2={k:0,antes:0};
function passoPostura(){const dt=clamp(amb.t-alerta2.antes,0,.1);alerta2.antes=amb.t;const perigo=jogo.comecou&&!hist.paz&&hist.espada&&(hist.chefe==='luta'||inimigos.some(e=>vivo(e)&&!e.T.chefe&&e.tipo!=='boneco'&&Math.abs(e.x-pj.x)<250));alerta2.k=perigo?.45:Math.max(0,alerta2.k-dt);}
// Que lâmina está na mão agora: {e ângulo, m mão (ou null), L}, ou null
let medindo=false;
function laminaAgora(){if(medindo||ultAtiva())return null;medindo=true;let r=null;
  if(pj.est==='golpe'){const G=pj.golpe,A=G.a;r={e:pj.t<G.prep?A.a0+A.rot:lerp(A.a0,A.a1,outCubic((pj.t-G.prep)/A.L/.42))+A.rot,L:LAMINA};}
  else r=pj.est==='iaido'?laminaIaido():pj.est==='guarda'?laminaGuarda():pj.est==='revide'?laminaRevide():pj.est==='avanca'?laminaAvanco():pj.est==='pose'?{e:.25,L:LAMINA}:pj.est==='pega'&&hist.espada?{e:-1.25,L:LAMINA}:pj.est==='defesa'?{e:-1.2,L:LAMINA}:null;
  medindo=false;return r&&{e:r.e,L:r.L};}
ancora=function(k){const r=laminaAgora(),[a,q]=quadro2(pj.anim,pj.q,r&&r.L>LAMINA*.3?r.e:null),s=PJ2.a[a].q[q][k];return[pj.x+s[0]*pj.f,chao(pj.x)-pj.z+s[1]];};
function pintaPajau(a,q,x,y,f,ctx,cor){const z=PJ2.a[a].q[q].r;ctx.save();ctx.translate(Math.round(x*2)/2,Math.round(y*2)/2);if(f<0)ctx.scale(-1,1);ctx.drawImage(tintaDoPajau(cor),z[0],z[1],z[2],z[3],z[4]/2,z[5]/2,z[2]/2,z[3]/2);ctx.restore();}
const quadroAntigo=desenhaQuadro;
desenhaQuadro=function(n,anim,q,x,y,f,ctx=g,branco=null){if(n!=='pajau'&&n!=='pajauEco')return quadroAntigo(n,anim,q,x,y,f,ctx,branco);const[a,i]=quadro2(anim,q);pintaPajau(a,i,x,y+1,f,ctx,n==='pajauEco'?'#5a5fd0':branco);};
// Sumiço do teleporte, agora com o dobro de pontos
const fatia2=novo(340,190);
desenhaSumico=function(e,cx){const k=1-e.l/e.L,a=e.volta?1-k:k,q=fatia2[1];q.setTransform(2,0,0,2,0,0);q.clearRect(0,0,170,95);desenhaQuadro('pajauEco',e.anim,e.q,85,87,e.f,q);g.globalAlpha=e.volta?.85:(1-k)*.95;
  for(let y=20;y<95;y++){const s=.35+dither(y,e.x|0)*1.5,d=Math.round(e.f*(e.volta?-1:1)*a*a*s*34),h=a>.65&&dither(y>>1,3)<(a-.5)?0:1;if(h)g.drawImage(fatia2[0],0,y*2,340,2,Math.round(e.x-cx)-85+d,Math.round(e.y)-87+y,170,1);}g.globalAlpha=1;};

// ---------- a espada: recortada da prancha do usuário (ferramentas/gerar_espada.py), muito comprida, bem fina, reta e escura ----------
// x,y = mão; a = ângulo; L menor que LAMINA = ainda se formando (ou sumindo), da mão para a ponta
const laminas2=new Map(),imgESP=new Image();totalImg++;imgESP.onload=()=>prontos++;imgESP.src=ESP.src;
let texESP=null;
function texturaEspada(){if(!texESP){const[c,q]=novo(ESP.w,ESP.h);q.drawImage(imgESP,0,0);texESP=q.getImageData(0,0,ESP.w,ESP.h).data;}return texESP;}
function fazLamina(a,k,sombra){const n=LAMINA+20,c=Math.cos(a),s=Math.sin(a),lado=c<0?-1:1,[cv,q]=novo(n*4,n*4),im=q.createImageData(n*4,n*4),d=im.data,L=LAMINA;
  const x0=Math.max(0,Math.floor((n+Math.min(0,c*L)-20)*2)),x1=Math.min(n*4,Math.ceil((n+Math.max(0,c*L)+20)*2)),y0=Math.max(0,Math.floor((n+Math.min(0,s*L)-20)*2)),y1=Math.min(n*4,Math.ceil((n+Math.max(0,s*L)+20)*2));
  const T=texturaEspada(),e=[-.17,0,.17];
  for(let Y=y0;Y<y1;Y++)for(let X=x0;X<x1;X++){const px=(X+.5)/2-n,py=(Y+.5)/2-n,u=px*c+py*s-10,v=(-px*s+py*c)*lado;if(u<-26||u>L||Math.abs(v)>5.8)continue;
    let r=0,gg=0,b=0,m=0;for(const a1 of e)for(const a2 of e){const U=((u+a1-ESP.u0)*ESP.eu)|0,V=((v+a2+ESP.vm)*ESP.ev)|0;if(U<0||U>=ESP.w||V<0||V>=ESP.h)continue;const z=(V*ESP.w+U)*4;if(T[z+3]){r+=T[z];gg+=T[z+1];b+=T[z+2];m++;}}
    const t=u/L;let o=m>=4?[r/m,gg/m,b/m]:null;
    if(!o)continue;if(k<1){const m=dither(X>>1,Y>>1)*.35+t*.65;if(m>k)continue;if(m>k-.14)o=[190,170,255];}
    if(sombra)o=[o[0]*.5+90,o[1]*.4+50,Math.min(255,o[2]*.5+150)];const i=(Y*n*4+X)*4;d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2];d[i+3]=255;}
  q.putImageData(im,0,0);return cv;}
lamina=function(x,y,a,L,al=1,sombra=false){if(L<5)return;const A=((Math.round(a/TAU*120)%120)+120)%120,k=L>=LAMINA?1:Math.max(1,Math.round(L/LAMINA*8))/8,id=A+'_'+k+(sombra?'s':'');let c=laminas2.get(id);if(!c){c=fazLamina(A/120*TAU,k,sombra);laminas2.set(id,c);if(laminas2.size>60)laminas2.delete(laminas2.keys().next().value);}
  const n=LAMINA+20;g.globalAlpha=al;g.drawImage(c,Math.round(x*2)/2-n,Math.round(y*2)/2-n,n*2,n*2);g.globalAlpha=1;if(!sombra&&k>.4)raiosNaLamina(x,y,A/120*TAU,k,al);};
// raios bem leves que correm pela lâmina (usuário, 2026-12-19): finos, curtos, trocam de forma 14 vezes por segundo
function raiosNaLamina(x,y,a,k,al){const c=Math.cos(a),s=Math.sin(a),q=Math.floor(amb.t*14);g.save();g.globalCompositeOperation='lighter';for(let r=0;r<3;r++){const z=q+r*37;if(acaso(z)<.38)continue;const u0=18+acaso(z+1)*LAMINA*.62,n=14+acaso(z+2)*26;let v=(acaso(z+3)-.5)*3;for(let i=0;i<n;i+=.5){const u=u0+i;if(u>LAMINA*k)break;if((i*2|0)%5===0)v=clamp(v+(acaso(z+i*9)-.5)*4.4,-4.5,4.5);const e=1-Math.abs(i/n*2-1);g.globalAlpha=al*(.12+.42*e);g.fillStyle=i/n>.35&&i/n<.65?'#d8ccff':'#7a56f0';g.fillRect(Math.round((x+c*u-s*v)*2)/2,Math.round((y+s*u+c*v)*2)/2,.5,.5);}}g.restore();luz(x+c*LAMINA*.5*k,y+s*LAMINA*.5*k,24,'#4a2ac0',.1+.06*acaso(q));}
desenhaBraco=function(ox,oy,mx,my){return[mx,my];};          // o braço já vem no quadro
// sombra mole: escura embaixo do corpo, some nas pontas; deitado ela é comprida
function sombraMole(x,y,k){const d=pj.est==='cova'&&['cai','rasteja','aroma','lava'].includes(ab.fase),r=(d?38:19)*k,m=d?-8*pj.f:0,al=g.globalAlpha;for(let i=-r;i<r;i+=1){const e=1-(i/r)**2;g.globalAlpha=al*.5*e;g.fillStyle='#0b0711';g.fillRect(Math.round(x+m+i),Math.round(y)-(e>.6?.5:0),1,e>.6?2.5:1.5);}g.globalAlpha=al;}
const a0=()=>pj.est!=='cova'||!['mao','sai'].includes(ab.fase);      // dentro da cova não há sombra no chão
const troca2={a:null,q:0,de:null,dq:0,k:0};
const some2={t:9,x:0,y:0,a:0,k:0,antes:0};                  // a última lâmina, que se desfaz sozinha
desenhaHeroi=function(cx){passoPostura();const x=pj.x-cx,y=chao(pj.x)-pj.z,k=pj.piso?.8:clamp(1-pj.z/90,.3,1),dt=clamp(amb.t-some2.antes,0,.05);some2.antes=amb.t;some2.t+=dt;if(ultAtiva())some2.t=9;
  if((pj.est==='cova'&&pj.z<=-55)||pj.est==='esquiva'||ult.some)return;if(pj.z>=0&&a0())sombraMole(x,pj.piso?y+1:chao(pj.x)+1,k);
  if(pj.imune>0&&pj.esqCd<=0&&pj.hp>0&&!ultAtiva()&&(amb.t*18|0)%2)g.globalAlpha=.45;
  const r=laminaAgora(),viva=r&&r.L>LAMINA*.3,m=ancora('m'),[a,q]=quadro2(pj.anim,pj.q,viva?r.e:null),al=g.globalAlpha;
  if(pj.contra>0)luz(x,y-26,30,'#5cc8ff',.5+.3*Math.sin(amb.t*30));if(pj.est==='defesa'&&pj.t<DUELO.perfeita)luz(m[0]-cx,m[1]-14,26,'#ff8fd0',.8);
  const buraco=pj.est==='cova'&&pj.z<0;if(buraco){g.save();g.beginPath();g.rect(x-60,-TOPO,120,chao(pj.x)+TOPO-1);g.clip();}
  let ang=0;if(r){ang=pj.f>0?r.e:Math.PI-r.e;some2.k=some2.t<.02||some2.viva?Math.min(1,some2.k+dt/.05):.35;some2.viva=true;const cabe=(chao(pj.x)+5-m[1])/LAMINA;if(Math.sin(ang)>cabe){const b=Math.asin(clamp(cabe,-1,1));ang=Math.cos(ang)<0?Math.PI-b:b;}      /* a ponta risca o chão em vez de sumir nele */if(viva)Object.assign(some2,{t:0,x:m[0]-pj.x,y:m[1]-peY(),a:ang});}else{some2.viva=false;}
  const espada=()=>{g.save();g.beginPath();g.rect(-9,-TOPO5-400,W+18,TOPO5+400+chao(pj.x)+4);g.clip();
    if(viva)lamina(m[0]-cx-Math.cos(ang)*2.5,m[1]-Math.sin(ang)*2.5+1.5,ang,Math.min(r.L,LAMINA*some2.k));else if(some2.t<.24&&!ultAtiva())lamina(some2.x+pj.x-cx,some2.y+peY(),some2.a,LAMINA*(1-some2.t/.24)*.95);g.restore();};
  const tras=true;                                       // a espada passa por trás da mão, que fecha em volta do cabo
  if(tras)espada();
  if(temPano())desenhaPanos(cx,'dela');g.globalAlpha=al;
  if(poente.k>.05&&hist.cap===1){g.globalAlpha=al*.85*poente.k;pintaPajau(a,q,x+.5,y+.5,pj.f,g,'#ffc27e');g.globalAlpha=al;}      /* fio de sol na borda */
  if(a!==troca2.a){Object.assign(troca2,{de:troca2.a,dq:troca2.q,k:.08,a});}troca2.k=Math.max(0,troca2.k-dt);
  if(troca2.k>0&&troca2.de&&pj.est!=='golpe'&&pj.est!=='esquiva'&&!ultAtiva()){g.globalAlpha=al*troca2.k/.08*.7;pintaPajau(troca2.de,troca2.dq,x,y+1,pj.f,g,null);g.globalAlpha=al;}troca2.q=q;
  pintaPajau(a,q,x,y+1,pj.f,g,pj.est==='dor'&&pj.t<.07?'#ffffff':pj.brota>.1?'#dfe8ff':null);if(pj.lama>0)pintaLama(a,q,x,y+1);
  if(pj.brota>0)luz(x,y-28,34,'#6f8fff',pj.brota*4);if(temPano())desenhaNo(cx);if(!tras)espada();
  g.globalAlpha=1;if(buraco)g.restore();};
