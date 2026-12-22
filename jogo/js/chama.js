// O fogo do R (pedido do usuário: nada de bola branca atrás; chama roxa com raios, e cada barra com um golpe próprio, mais sinistro e mais forte).
// 1 labareda baixa · 2 duas colunas espelhadas (espadas negras, issen.js) · 3 muralha e tempestade · 4 fogo de miolo preto e a sombra gigante dele.
// Continua valendo: simetria sim, símbolo nunca. A sombra é o próprio Pajau, sem chifre nem marca.
'use strict';
const FG={L:172,A:104,px:2,passo:1/30,max:[0,24,52,50,88]};
const fogo={h:new Float32Array(FG.L*FG.A),t:0,nivel:1,vivo:false};
const[cvF,qF]=novo(FG.L,FG.A),pxF=qF.createImageData(FG.L,FG.A);
const rgba=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// do frio ao quente. A do 4 se inverte: quanto mais quente, mais preta
const PALF=[null,['#1c0c3a','#3a1a78','#5f2fc0','#7d48e0','#a274f5'],['#1a0830','#43127a','#7a22c4','#9a38ee','#c47aff'],['#140830','#2c1488','#5526cc','#7c48ee','#a67cff'],['#4a0c6a','#a01ed0','#e05cff','#3a0a52','#07020c']].map(p=>p&&p.map(rgba));
// forma da labareda ao longo da base: u vai de -1 a 1
const bordaF=u=>smooth((1-Math.abs(u))/.3);
const PERFIL=[null,u=>Math.max(0,1-Math.pow(Math.abs(u)/.5,2)),u=>{const a=Math.abs(u);return Math.max(.22*(a<.5),1-Math.pow((a-.58)/.26,2));},u=>(.72+.28*Math.abs(Math.sin(u*7.8)))*bordaF(u),u=>(.5+.5*Math.pow(1-Math.abs(u),.6))*bordaF(u)];
function apagaFogo(){fogo.h.fill(0);fogo.vivo=false;}
const lingua=ruido(901),brasa1=ruido(417);
// línguas altas que sobem: ruído esticado na vertical, espelhado em torno do alvo; só o contorno espelha, para o fogo não formar rosto
function passoFogo(dt,forca){if(forca<=0&&!fogo.vivo)return;fogo.vivo=true;fogo.t+=dt;fogo.some=forca>0?0:(fogo.some||0)+dt*2.6;if((fogo.vez=(fogo.vez||0)+dt)<FG.passo)return;fogo.vez=0;const{L,A,max}=FG,h=fogo.h,n=fogo.nivel,t=fogo.t,alt=max[n];
  for(let x=0;x<L;x++){const u=x/(L-1)*2-1,d=Math.abs(x-L/2+.5),b=PERFIL[n](u)*(forca>0?forca:Math.max(0,1-fogo.some)),cresce=b*alt*(.62+.75*lingua(d/9+t*.3,t*1.5));for(let y=0;y<A;y++){const i=y*L+x;if(b<=.02){h[i]=0;continue;}const a=(A-1-y)/Math.max(1,cresce);h[i]=a>1.3?0:1.06-a*.95+(lingua(x/5.5+40,y/13+t*3.4)-.5)*(.25+a*1.1)+(brasa1(x/2.6,y/6+t*6)-.5)*.3;}}}
// ---------- a sombra dele: o próprio corpo, dez metros de altura, recortado no fogo ----------
const corpos={};
function corpoNoFogo(q){if(corpos[q])return corpos[q];const[c,k]=novo(100,72);desenhaQuadro('pajau','UltSombra',q,50,70,1,k,'#ffffff');const d=k.getImageData(0,0,100,72).data,m=new Uint8Array(7200);for(let i=0;i<7200;i++)if(d[i*4+3]>90)m[i]=1;return corpos[q]={m,alt:52,s:SPR.pajau.UltSombra[q]};}
// 5 quadros erguendo a espada, 3 desabando no corte; alt é fixa para a sombra não encolher quando as mãos sobem
const quadroSombra=t=>t<GIG.corta?Math.min(4,t/GIG.corta*5|0):5+Math.min(2,(t-GIG.corta)/.12*3|0);
function pintaFogo(){const{L,A}=FG,n=fogo.nivel,P=PALF[n],h=fogo.h,d=pxF.data,S=furia.tipo==='gigante'?furia:null,c=S&&corpoNoFogo(quadroSombra(S.t)),k=S?smooth(S.t/GIG.sobe):0,esc=c?c.alt/(82*Math.max(.05,k)):1,f=ult.dir;
  const dentro=(x,y)=>{const X=Math.round(50+(x-L/2)*f*esc+Math.sin(y*.3+amb.t*9)*.5),Y=Math.round(70-(A-1-y)*esc);return X>=0&&X<100&&Y>=0&&Y<72&&c.m[Y*100+X];};
  for(let y=0;y<A;y++)for(let x=0;x<L;x++){const i=y*L+x,v=h[i]+(dither(x,y)-.5)*.1;let cor=v<.1?null:P[v>.76?4:v>.55?3:v>.36?2:v>.2?1:0],a=v<.2?150:235;
    if(c&&k>.04&&dentro(x,y)){const borda=!dentro(x-1,y)||!dentro(x+1,y)||!dentro(x,y-1);cor=borda?P[2]:[6,2,12];a=255;}
    const j=i*4;if(!cor){d[j+3]=0;continue;}d[j]=cor[0];d[j+1]=cor[1];d[j+2]=cor[2];d[j+3]=a;}qF.putImageData(pxF,0,0);}
// raios que nascem dentro do fogo, um espelho do outro
function raiosDoFogo(X,Y,al){const n=[0,1,2,4,3][fogo.nivel],b=amb.t*13|0;for(let i=0;i<n;i++){if(acaso(b*3+i*17)<.45)continue;const o=20+acaso(b+i*5)*[0,50,120,150,140][fogo.nivel],al1=30+acaso(b*7+i)*FG.max[fogo.nivel]*1.7,d=(acaso(b+i*9)-.5)*40;g.globalAlpha=al;for(const s of[-1,1]){raioCurto(X+s*o,Y,X+s*(o+d),Y-al1,i%2?'#ffffff':'#d9a0ff');luz(X+s*(o+d),Y-al1,26,'#a64cff',.5*al);}g.globalAlpha=1;}}
function desenhaChamas(cx){if(oni.lua<=0)return;const p=oni.parte,k=outCubic(oni.lua),X=Math.round(astro.x-cx),Y=Math.round(chao(astro.x))+5,YC=Y-LUNA.alto,a=LUNA.ang*ult.dir,c=Math.cos(a),s=Math.sin(a),o=outCubic(p)*26,v=outCubic(p)*9,al=k*(1-smooth((p-.3)/.7)),x0=X-FG.L*FG.px/2,y0=Y-FG.A*FG.px;pintaFogo();
  g.save();g.beginPath();g.moveTo(-4,-TOPO*2);for(let x=-4;x<=W+8;x+=6)g.lineTo(x,chao(x+cx)+1);g.lineTo(W+8,-TOPO*2);g.closePath();g.clip();luz(X,Y-30,150+fogo.nivel*18,fogo.nivel===4?'#8a14c8':'#6a3ce0',.55*al);
  // no clique o fogo inteiro é cortado e as metades escorregam
  for(const l of p>0?[-1,1]:[0]){g.save();if(l){g.beginPath();g.moveTo(X-c*400,YC-s*400);g.lineTo(X+c*400,YC+s*400);g.lineTo(X+c*400-s*l*400,YC+s*400+c*l*400);g.lineTo(X-c*400-s*l*400,YC-s*400+c*l*400);g.closePath();g.translate(Math.round(c*l*o-s*l*v),Math.round(s*l*o+c*l*v));g.clip();}g.globalAlpha=al;g.drawImage(cvF,x0,y0,FG.L*FG.px,FG.A*FG.px);g.restore();}
  raiosDoFogo(X,Y-8,al);desenhaSombraViva(X,Y,al);g.restore();g.globalAlpha=1;}
// olhos e espada da sombra
function desenhaSombraViva(X,Y,al){if(furia.tipo!=='gigante')return;const t=furia.t,f=ult.dir,k=smooth(t/GIG.sobe),c=corpoNoFogo(quadroSombra(t)),u=82*2/c.alt*k,hx=X+f*(c.s.c[0]-2)*u,hy=Y+c.s.c[1]*u,ab=smooth((t-GIG.sobe*.7)/.2)*al;if(ab<=0)return;g.globalAlpha=ab;for(const o of[0,9]){luz(hx+f*o,hy,14,'#e05cff',.8*ab);g.globalAlpha=ab;R(g,hx+f*o-2,hy,6,2,'#ffffff');for(let i=0;i<16;i++)R(g,hx+f*(o-i*1.6),hy-i*.5+Math.sin(amb.t*12-i*.5)*i*.12,2,1,i<5?'#f4c8ff':'#b04cff');}
  if(t<GIG.corta){const e=lerp(-2.5,-1.25,smooth((t-GIG.sobe*.6)/.6)),mx=X+f*c.s.m[0]*u,my=Y+c.s.m[1]*u,L=170*k;for(let i=0;i<L;i++){const w=5*(1-i/L)+1.5,px=mx+Math.cos(e)*f*i,py=my+Math.sin(e)*i;R(g,px-w/2-1,py-w/2-1,w+2,w+2,i%9<2?'#e6b8ff':'#8a1ec0');R(g,px-w/2,py-w/2,w,w,'#07020c');}}g.globalAlpha=1;}
// ---------- o que cada barra faz depois das passadas ----------
const TEMP={sobe:.4,passo:.14,dist:[152,118,86,56,28],junta:.34,segura:.42,par:4,meio:8,chefe:[1,4]},GIG={sobe:.5,corta:.92,segura:.4,chefe:8};
const furia={tipo:'',t:0,foi:0,feita:false,raios:[]};
const naFuria=()=>furia.tipo!=='',fimFuria=()=>furia.tipo==='gigante'?GIG.corta+GIG.segura:TEMP.sobe+TEMP.dist.length*TEMP.passo+TEMP.junta+TEMP.segura;
// terminou a chuva de espadas ou o cerco: o 3 ainda tem a tempestade, o 4 ainda tem a sombra. Devolve true se continua
function segueUlt(){if(furia.feita||ult.nivel<3)return false;const b=hist.chefe==='luta'&&chefe.e;if(b&&(!vivo(b)||b.est==='vira'))return false;if(naArena()&&!b)return false;abreFuria(ult.nivel===4?'gigante':'raios');return true;}
function abreFuria(tipo){Object.assign(furia,{tipo,t:0,foi:0,feita:true});furia.raios.length=0;ult.fase='chuva';ult.t=0;if(tipo==='raios'){grito('TEMPESTADE','#c9b4ff');prendeElos();sfx.trovao(.5,0);sfx.metal(38,2.6,.5);vibra([0,.3,.5,.4]);}else{grito('A ESPADA TEM FOME','#f0b8ff');sfx.metal(26,4,.9);sfx.abalo(.7);sfx.trovao(.6,0,.2);vibra([0,.6,.3,.5],[.5,.8,.5,.4]);fx.treme=6;}}
function caiRaio(x,forca){furia.raios.push({x,t:0,f:forca,s:Math.random()*99|0});sfx.trovao(.35+forca*.25,clamp((x-cam.x)/W*2-1,-1,1));sfx.peso();fx.treme=Math.max(fx.treme,4+forca*5);const y=chao(x);fx.ondas.push({x,y,r:26+forca*50,l:.35,L:.35,c:'#b46aff',ach:.22});for(let i=0;i<10+forca*26;i++)solta(x+rand(-4,4),y-2,rand(-190,190),rand(-260,-30),rand(.2,.7),ROXO_A,{g:420,risco:1});}
function passoFuria(dt){const u=furia;u.t+=dt;for(const r of u.raios)r.t+=dt;const boss=hist.chefe==='luta'&&chefe.e&&vivo(chefe.e)?chefe.e:null,al=inimigos.filter(e=>vivo(e)&&!e.T.chefe&&e.tipo!=='boneco'&&Math.abs(e.x-astro.x)<W*.55).sort((a,b)=>Math.abs(a.x-astro.x)-Math.abs(b.x-astro.x));
  if(u.tipo==='raios'){const T=TEMP,n=T.dist.length,fim=T.sobe+n*T.passo+T.junta;vibraSempre(.1+u.t*.2,.2+u.t*.2);
    while(u.foi<n&&u.t>=T.sobe+u.foi*T.passo){const d=T.dist[u.foi];for(const s of[-1,1])caiRaio(astro.x+s*d,.25);vibra([0,.5,.5,.08]);for(const e of al)if(Math.abs(Math.abs(e.x-astro.x)-d)<24)marca(e,2);if(al.length)marca(al[u.foi%al.length],T.par);if(boss)marca(boss,T.chefe[0]);u.foi++;}
    if(u.foi===n&&u.t>=fim){u.foi++;caiRaio(astro.x,1);raioNoCeu(false,true);sfx.abalo(.9);vibra([0,1,1,.3],[.35,.4,.3,.3]);for(const e of al)marca(e,T.meio);if(boss)marca(boss,T.chefe[1]);}}
  else{vibraSempre(smooth(u.t)*.5,.15);if(u.t<GIG.corta)fx.treme=Math.max(fx.treme,1.5+u.t*2);
    if(!u.foi&&u.t>=GIG.corta){u.foi=1;sfx.corteV();sfx.trovao(1,0);sfx.abalo(1);sfx.metal(24,4,.8,.1);vibra([0,1,1,.5],[.5,.6,.4,.3]);fx.treme=16;sopraCapim(astro.x,500,ult.dir*12);for(const e of al)marca(e,99);if(boss)marca(boss,GIG.chefe);
      for(let i=0;i<90;i++){const x=astro.x+rand(-W/2,W/2);solta(x,chao(astro.x)-40+(x-astro.x)*.12*ult.dir,ult.dir*rand(40,380),rand(-120,60),rand(.3,1),i%3?['#e05cff','#4a0c6a','#07020c']:ROXO_A,{g:60,risco:1});}}}
  if(u.t<fimFuria())return false;u.tipo='';if(boss&&boss.tipo==='serafim'&&boss.est!=='vira')foge(boss);return true;}
function desenhaFuria(cx){if(!naFuria())return;const u=furia;for(const r of u.raios){const k=1-r.t/(.22+r.f*.3);if(k<=0)continue;const x=r.x-cx,y=chao(r.x);luz(x,y-10,40+r.f*70,'#a64cff',k);let px=x+(acaso(r.s)-.5)*60,py=-TOPO;for(let i=1;i<=9;i++){const v=i/9,nx=lerp(px,x,v)+(i<9?(acaso(r.s+i*7+(r.t*30|0))-.5)*(26-v*14):0),ny=lerp(-TOPO,y,v);linha(g,px,py,nx,ny,'#8a3cff',3+r.f*5);linha(g,px,py,nx,ny,'#ffffff',1+r.f*2);if(i%3===0)raioCurto(nx,ny,nx+(acaso(r.s+i)-.5)*70,ny+30,'#c9a6ff');px=nx;py=ny;}}
  if(u.tipo==='gigante'&&u.t>=GIG.corta){const k=1-clamp((u.t-GIG.corta)/GIG.segura,0,1),y=chao(astro.x)-40,a=.12*ult.dir;riscoFino(astro.x-cx,y,a,W*.7,15*k+1,'#f4c8ff','#8a1ec0');riscoFino(astro.x-cx,y,a,W*.66,8*k,'#07020c','#07020c');}}
