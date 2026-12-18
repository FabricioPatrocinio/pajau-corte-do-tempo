// Ambiente: sertão noturno em camadas. Tudo é desenhado uma vez em canvas fora da tela e só deslocado depois.
// Regra de valor: longe = mais claro (névoa), perto = quase preto. É isso que faz Pajau e sombras "saltarem".
'use strict';
const LUA={x:338,y:68,r:27};
const COR={ceu:['#05050f','#080819','#0d0b24','#150f33','#201644','#2f1e55','#432964','#5d366d','#7d4870'],
  serra:'#4a2f66',pedra:'#35224f',mata:'#271939',mataLuz:'#4b3467',perto:'#181026',pertoLuz:'#3d2c58',frente:'#07050d'};
const amb={t:0,camadas:[],estrelas:[],cadente:null,proxCadente:6,capim:[],luzes:[]};

// ---------- céu ----------
function fazCeu(){const[c,q]=novo(W,H),n=COR.ceu.length-1,topo=205;
  const via=ruido(91);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    let k=Math.pow(clamp(y/topo,0,1),1.15)*n;
    const dl=Math.hypot(x-LUA.x,(y-LUA.y)*1.05);k+=Math.max(0,1-dl/150)**2*2.6;               // clarão da lua
    const faixa=Math.abs((x*.42+y)-150-Math.sin(x*.02)*10)/34;if(faixa<1)k+=(1-faixa)*via(x*.05,y*.07)*1.1;   // via láctea
    const i=Math.floor(k+dither(x,y)*.92);R(q,x,y,1,1,COR.ceu[clamp(i,0,n)]);}
  return c;}
function fazLua(){const r=LUA.r,[c,q]=novo(r*2+60,r*2+60),m=r+30;
  for(let y=-m;y<m;y++)for(let x=-m;x<m;x++){const d=Math.hypot(x,y);
    if(d<=r){let v=.93-.16*((x+y)/r)*.5;const s=ruidoLua((x+60)*.13,(y+60)*.13);if(s>.58)v-=.17;if(s>.7)v-=.1;
      for(const[a,b,k]of[[-8,-6,6],[9,5,4],[2,-15,3],[-13,9,4],[4,15,3],[14,-9,2.5]]){const e=Math.hypot(x-a,y-b);if(e<k)v-=.13;else if(e<k+1&&x+y<a+b)v+=.08;}
      if(d>r-2)v-=.1;v+=(dither(x+64,y+64)-.5)*.09;
      R(q,x+m,y+m,1,1,v>.9?'#fbf6ff':v>.79?'#e6dcfb':v>.67?'#cdbfee':v>.55?'#ab9bd8':'#8b7cbd');}
    else if(d<r+26){const a=(1-(d-r)/26)**2;if(a>dither(x+64,y+64)*1.25){q.globalAlpha=.2;R(q,x+m,y+m,1,1,'#c9b4ff');q.globalAlpha=1;}}}
  return c;}
const ruidoLua=ruido(5);
function cortaLua(l){const[c,q]=novo(l.width,l.height),m=l.width/2;for(let y=0;y<l.height;y++)for(let x=0;x<l.width;x++){const d=(x-m)*.46+(y-m)+3,dd=Math.hypot(x-m,y-m);if(Math.abs(d)<1&&dd<LUA.r+1){if(dd<LUA.r-1)R(q,x,y,1,1,'#2f1e55');continue;}q.drawImage(l,x,y,1,1,x+(d>0?2:0),y-(d>0?1:0),1,1);}return c;}      // alguém cortou a lua
function fazNuvens(sem,corte,tons,alt){const L=1440,[c,q]=novo(L,alt),n1=ruido(sem,18),n2=ruido(sem+7,48),n3=ruido(sem+13,144);
  const d=(x,y)=>{const v=n1(x/80,y/26)*.55+n2(x/30,y/11)*.3+n3(x/10,y/5)*.15;return v-Math.abs(y/alt-.5)*.5;};
  for(let x=0;x<L;x++)for(let y=0;y<alt;y++){const v=d(x,y);if(v<corte)continue;const acima=d(x,y-3),e=(v-corte)/.16;
    const t=acima<corte?3:acima<corte+.035+dither(x,y)*.03?2:e>dither(x,y)*1.3?0:1;R(q,x,y,1,1,tons[t]);}
  return c;}

// ---------- silhuetas ----------
function carnauba(q,x,base,h,tronco,luz,folha,folhaLuz,r,esc=1){
  const topo=base-h,curva=(r()-.5)*9*esc;const cx=y=>x+Math.sin((y-topo)/h*Math.PI*.9)*curva;
  for(let y=topo;y<base;y++){const t=(y-topo)/h,l=Math.max(2,Math.round((t<.1?3:t>.86?4+(t-.86)*14:2.6)*esc)),px=Math.round(cx(y)-l/2);
    R(q,px,y,l,1,tronco);if(luz&&l>2)R(q,px+l-1,y,1,1,(y%5===0)?tronco:luz);
    if(t>.45&&(y%4===0))R(q,px-(y%8===0?1:0),y,l+1,1,luz&&y%8===0?luz:tronco);}             // talos velhos: espiral típica da carnaúba
  const ox=cx(topo),n=Math.round(19+r()*5);
  const mi=11*esc;for(let y=-mi;y<=mi*.8;y++)for(let x=-mi;x<=mi;x++)if(x*x+y*y<mi*mi*Math.pow(r(),.7))R(q,ox+x,topo+y-1,1,1,folha);      // miolo cheio
  for(let i=0;i<n;i++){const a=-Math.PI/2+((i/(n-1))-.5)*Math.PI*1.72+(r()-.5)*.16,len=(7+r()*12)*esc,ex=ox+Math.cos(a)*len,ey=topo+Math.sin(a)*len*.92+(Math.abs(Math.cos(a))*2*esc);
    linha(q,ox,topo,ex,ey,folha);
    const raios=esc>1?14:9,ab=1.25,fl=(6+r()*3)*esc;                                                        // leque
    for(let k=0;k<raios;k++){const b=a+(k/(raios-1)-.5)*2*ab,L=fl*(1-.28*Math.abs(k/(raios-1)-.5)*2),fx=ex+Math.cos(b)*L,fy=ey+Math.sin(b)*L+.8;
      linha(q,ex,ey,fx,fy,folhaLuz&&Math.cos(b+.7)>.45&&k%2?folhaLuz:folha);}}
  for(let i=0;i<4;i++){const s=i%2?1:-1,L=5+i*2;linha(q,ox,topo+2,ox+s*(3+i),topo+2+L*esc,tronco);for(let k=0;k<3;k++)R(q,ox+s*(3+i)+(k%2),topo+L*esc+k*2-1,2,2,folha);}
}
function mandacaru(q,x,base,h,c,luz,r){const col=(px,y0,y1,l)=>{for(let y=y0;y<=y1;y++){const a=y===y0?1:0;R(q,px+a,y,l-a*2,1,c);if(luz){R(q,px+l-1-a,y,1,1,luz);if(l>4&&y%3)R(q,px+(l>>1),y,1,1,luz);}if(y%3===0){R(q,px-1,y,1,1,c);R(q,px+l,y,1,1,c);}}};
  col(x-2,base-h,base,5);const n=2+Math.floor(r()*3);for(let i=0;i<n;i++){const s=i%2?1:-1,y=base-h*(.35+i*.13),d=6+Math.floor(r()*5),a=h*(.25+r()*.25);
    for(let k=0;k<d;k++)R(q,x+s*(2+k),y-Math.min(2,k/3|0),1,4,c);col(Math.round(x+s*(d+1)-1),Math.round(y-a),Math.round(y+2),4);}}
function galhoSeco(q,x,y,a,L,e,c,luz,r){if(L<4)return;const x1=x+Math.cos(a)*L,y1=y+Math.sin(a)*L;linha(q,x,y,x1,y1,c,e>1.4?2:1);if(luz&&e>1.4)linha(q,x+1,y,x1+1,y1,luz);
  const n=L>14?3:2;for(let i=0;i<n;i++)galhoSeco(q,x1,y1,a+(i-(n-1)/2)*.75+(r()-.5)*.5,L*(.58+r()*.18),e*.6,c,luz,r);}
function perfil(q,larg,alt,f,cor,luz){for(let x=0;x<larg;x++){const y=Math.round(f(x));R(q,x,y,1,alt-y,cor);if(luz){const s=f(x+3)-f(x-3);if(s>-.6)R(q,x,y,1,1,luz);}}}
function nevoa(y0,y1,c,max){const[cv,q]=novo(W,H);for(let y=y0;y<y1;y++){const k=Math.sin((y-y0)/(y1-y0)*Math.PI/1.15)*max;for(let x=0;x<W;x++){const v=Math.floor(k*6+dither(x,y))/6;if(v>0){q.globalAlpha=v;R(q,x,y,1,1,c);}}}return cv;}

function camada(f,desenha,extra=0){const L=W+(MUNDO-W)*f+extra+LB*(1-f),[c,q]=novo(L,H);desenha(q,L);amb.camadas.push({c,f});}

function montaAmbiente(){
  amb.ceu=fazCeu();amb.lua=cortaLua(fazLua());
  amb.nuvemLonge=fazNuvens(41,.5,['#191235','#221a45','#3d2f66','#7a65a6'],84);
  amb.nuvemPerto=fazNuvens(77,.545,['#0f0b22','#171130','#2b2150','#5b4a86'],96);
  const r=semente(20261218);
  for(let i=0;i<170;i++)amb.estrelas.push({x:r()*W|0,y:Math.pow(r(),1.25)*165|0,f:r()*TAU,v:.6+r()*2.2,g:i<9?2:i<40?1:0,c:r()<.2?'#ffd9c2':r()<.4?'#b9c8ff':'#efe8ff'});
  // 1. serras distantes: chapadas de topo reto
  camada(.06,(q,L)=>{const n=ruido(12);const f=x=>{const m=n(x/95,1);return 176-(m>.5?22:m>.42?lerp(0,22,(m-.42)/.08):0)-n(x/40,3)*9;};perfil(q,L,H,f,COR.serra,'#6b4a83');
    for(let x=0;x<L;x++)if(n(x/5,9)>.62)R(q,x,f(x)+4,1,4+n(x/3,4)*10,'#402759');});
  amb.nevoa1=nevoa(150,222,'#7d4e7c',.5);
  // 2. Pedra Furada (Serra da Capivara): o marco do horizonte
  camada(.16,(q,L)=>{const n=ruido(33),b=x=>190-n(x/60,2)*12-n(x/17,5)*4;perfil(q,L,H,b,COR.pedra,'#573b73');
    const rocha=(cx,l,a,furo)=>{for(let x=-l;x<=l;x++){const k=1-Math.pow(Math.abs(x)/l,3.4),y0=196-a*k-n((cx+x)/7,8)*7-(x>l*.1?a*.1:0);
        for(let y=Math.round(y0);y<205;y++){if(furo){const ex=(x-furo[0])/furo[2],ey=(y-furo[1])/furo[3];if(ex*ex+ey*ey<1+n((cx+x)/4,y/4)*.25)continue;}
          const beira=y<y0+2,est=n((cx+x)/11,y/3.2);R(q,cx+x,y,1,1,beira?'#7d5a94':est>.66?'#452e60':est<.3?'#2b1a43':COR.pedra);}}};
    rocha(212,50,74,[4,170,21,23]);rocha(296,20,42);rocha(148,15,30);rocha(590,34,50);rocha(648,19,66);});
  amb.nevoa2=nevoa(168,232,'#6b4276',.5);
  // 3. carnaubal distante
  camada(.32,(q,L)=>{const n=ruido(8),r=semente(411);perfil(q,L,H,x=>203-n(x/70,1)*9-n(x/9,4)*3,COR.mata,COR.mataLuz);
    for(let x=14;x<L;x+=19+r()*52)carnauba(q,x,206,40+r()*36,COR.mata,null,COR.mata,COR.mataLuz,r,.62);});
  amb.nevoa3=nevoa(176,240,'#553567',.46);
  // 4. silhuetas próximas
  camada(.58,(q,L)=>{const n=ruido(19),r=semente(977);perfil(q,L,H,x=>213-n(x/55,1)*7-n(x/6,4)*3,COR.perto,COR.pertoLuz);
    let k=0;for(let x=36;x<L;x+=62+r()*74){const t=k++%5;if(t===2)mandacaru(q,x|0,212,32+r()*18|0,COR.perto,COR.pertoLuz,r);else if(t===4)galhoSeco(q,x,212,-1.5,21,2,COR.perto,null,r);else carnauba(q,x,213,84+r()*38,COR.perto,COR.pertoLuz,COR.perto,COR.pertoLuz,r,1);}
    cemiterioLonge(q,4,330,x=>213-n(x/55,1)*7,88);
    for(let x=0;x<L;x+=3)if(n(x/14,7)>.5)linha(q,x,212,x+(r()-.5)*5,212-5-r()*9,COR.perto);});
  amb.nevoa4=nevoa(186,236,'#4a2f62',.4);
  // 5. plano de jogo (mundo inteiro) e 6. moldura da frente
  amb.mundo=fazMundo();
  const LF=W+(MUNDO-W)*1.3;const[cf,qf]=novo(LF,56);{const r=semente(55),n=ruido(66);for(let x=0;x<LF;x++){const y=48-n(x/30,1)*9;R(qf,x,y,1,56,COR.frente);}
    for(let x=0;x<LF;x+=2){const d=n(x/46,3);if(d>.52){const h=8+r()*(d-.4)*62,c=(r()-.5)*10;linha(qf,x,48,x+c*.4,48-h*.6,COR.frente,r()<.3?2:1);linha(qf,x+c*.4,48-h*.6,x+c,48-h,COR.frente);}}
    for(let x=180;x<LF;x+=330+r()*260)mandacaru(qf,x|0,56,30+r()*10|0,COR.frente,'#15101f',r);}
  amb.frente=cf;
  const[v,qv]=novo(W,H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-W/2)/(W*.62),(y-H*.5)/(H*.72)),a=Math.floor(clamp((d-.72)*2.1,0,.75)*7+dither(x,y)*.9)/7;if(a>0){qv.globalAlpha=a*.8;R(qv,x,y,1,1,'#04030a');}}amb.vinheta=v;
  const rc=semente(7319);for(let x=8;x<MUNDO-70;x+=3+rc()*15){if(Math.sin(x*.021)+Math.sin(x*.008+2)<-.55)continue;const n=2+(rc()*4|0),l=[];for(let i=0;i<n;i++)l.push({d:(rc()-.5)*8|0,h:4+rc()*(rc()<.16?17:8),f:rc()*TAU,c:['#6f5a4c','#85694f','#a5875c','#5c4750'][rc()*4|0]});amb.capim.push({x,l,e:0});}
}

// ---------- plano de jogo ----------
function fazMundo(){const[c,q]=novo(MUNDO,H+TOPO),r=semente(2718),n=ruido(101);q.translate(0,TOPO);
  const T='#33253a',TL='#6f5570',F='#2a2438',FL='#5f5a7a';
  const pe=x=>Math.round(chao(x))+1;
  for(const[x,h]of[[478,158],[540,104],[660,132],[735,150],[1000,122],[1180,140],[1410,156],[1480,116],[1690,132],[1960,150],[2060,118],[2400,140],[3400,120]])carnauba(q,x,pe(x),h,T,TL,F,FL,r,1.35);
  for(const[x,h]of[[640,46],[960,38],[1300,54],[1520,40],[1920,50],[2370,44],[2560,52],[2780,40],[3340,44],[3420,36]])mandacaru(q,x,pe(x),h,'#1e2233','#4c5a78',r);
  const cerca=(a,b)=>{for(let x=a;x<b;x+=13){const t=(r()-.5)*4,h=17+r()*6;if(r()<.12)continue;linha(q,x,pe(x),x+t,pe(x)-h,'#2c1f2c',2);linha(q,x+2,pe(x),x+t+2,pe(x)-h,'#6b5160');}for(const d of[7,14])for(let x=a;x<b-6;x++){const y=pe(x)-d+Math.sin(x*.09)*1.2;if(n(x/17,d)>.2)R(q,x,y,1,1,x%9<5?'#5d4654':'#3a2a38');}};
  cerca(330,440);cerca(1445,1545);cerca(1980,2070);
  cemiterio(q,14,440,pe,n,{sem:4021,vaos:[[76,150],[222,252],[284,350],[418,440]]});mausoleu(q,316,pe(316),n);portao(q,452,pe(452));for(const x of[90,97,172,258])vela(q,x,pe(x),3+x%3);
cruzeiro(q,520,pe(520));desenhaTumulo(q,TUMULO);
  for(const a of ARVORES)desenhaArvore(q,a,r,n);for(const[a,b,h]of PEDRAS)desenhaPilar(q,a,b,h,n);
  casa(q,CASA,pe(CASA+18),r);{const x=CASA+72,b=pe(CASA+84);for(const o of[0,12]){R(q,x+o,b-25,11,25,'#4b3346');R(q,x+o,b-25,11,1,'#d8c2cc');R(q,x+o+8,b-24,2,24,'#7d5a6b');for(const j of[6,17])R(q,x+o,b-j,11,1,'#1a1220');}}
  desenhaIgreja(q,IGREJA,n);
  galhoSeco(q,262,pe(262),-1.45,30,2.4,'#1f1626','#4d3b58',r);galhoSeco(q,2340,pe(2340),-1.75,36,2.6,'#1f1626','#4d3b58',r);
  for(const[x,l,a]of[[700,17,12],[935,11,8],[1420,21,15],[1665,17,13],[2030,20,14],[3450,33,39],[3420,20,20]])pedra(q,x,pe(x),l,a,n);
  for(const x of[610,1990,2530,2990,3180])ossada(q,x,pe(x));
  for(const x of[2460,2760,3055]){const b=pe(x);R(q,x,b-7,11,7,'#5c3d4b');R(q,x,b-7,11,1,'#a98a84');R(q,x+4,b-9,3,2,'#3a2a38');R(q,x+15,b-4,7,4,'#43324b');linha(q,x+24,b,x+31,b-5,'#7a5c4a');}             // trouxas largadas na fuga
  tunel(q,TX,pe(TX),n);
  // solo
  for(let x=0;x<MUNDO;x++){const y0=Math.round(chao(x));for(let y=y0;y<H;y++){const p=y-y0,v=n(x/13,y/4.5),k=p/46+(v-.5)*.5+(dither(x,y)-.5)*.16;
      let cor=k<.1?'#4e3040':k<.3?'#3a2233':k<.55?'#281828':k<.8?'#1a101d':'#0e0914';
      if(p<1)cor=n(x/9,2)>.36?'#a98a84':'#7a5c66';else if(p<2)cor=n(x/7,3)>.5?'#7a5c66':'#5c3d4b';else if(p===2&&x%5<3)cor='#1d1220';
      R(q,x,y,1,1,cor);}}
  for(let i=0;i<450;i++){const x=r()*MUNDO|0,p=5+r()*30,y=pe(x)+p,l=2+r()*5|0;R(q,x,y,l,1,p<15?'#6a4b58':'#3a2735');R(q,x,y+1,l,1,'#170e1a');}
  for(let i=0;i<105;i++){let x=r()*MUNDO,y=pe(x)+2;for(let k=0;k<7+r()*9;k++){R(q,x,y,1,1,'#150c18');x+=(r()-.5)*3.4;y+=1;}}   // rachaduras do barro
  return c;}
function casa(q,x,b,r){const w=66,h=33,n=ruido(202);               // casa de taipa com lamparina acesa
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=n(i/6,j/5);R(q,x+i,b-h+j,1,1,v>.7?'#4f3542':v<.27?'#1d1320':v>.48?'#3d2836':'#33202f');}
  for(let i=4;i<w;i+=9)linha(q,x+i,b-h,x+i+(r()-.5)*2,b-1,'#22161f');for(let j=7;j<h;j+=8)for(let i=0;i<w;i++)if(n(i/8,j)>.42)R(q,x+i,b-h+j,1,1,'#22161f');
  for(let j=0;j<21;j++){const a=-9+j*.32,l=w+18-j*.64+0;R(q,x+a+Math.max(0,(20-j)*1.05),b-h-21+j,l-Math.max(0,(20-j)*2.1),1,j%4===3?'#20141f':j<1?'#8d7086':j%4===0?'#5a4154':'#412c3d');}
  R(q,x-8,b-h,w+16,1,'#140c16');
  R(q,x+12,b-23,12,23,'#120a12');R(q,x+12,b-24,12,1,'#5a4154');R(q,x+41,b-23,11,10,'#ffb45e');R(q,x+42,b-22,9,8,'#ffd68c');R(q,x+46,b-23,1,10,'#5c2f28');R(q,x+41,b-18,11,1,'#5c2f28');R(q,x+40,b-13,13,1,'#6b5160');
  R(q,x+20,b-16,1,14,'#c96a36');amb.luzes.push({x:x+46,y:b-18,r:46,c:'#ff9a45',f:1.3},{x:x+46,y:b-2,r:26,c:'#c45a3a',f:2.1});}
function cruzeiro(q,x,b){R(q,x-11,b-5,23,5,'#33263a');R(q,x-11,b-5,23,1,'#7d6685');R(q,x-7,b-9,15,4,'#3d2d43');R(q,x-7,b-9,15,1,'#7d6685');R(q,x-1,b-54,4,46,'#231827');R(q,x+2,b-54,1,46,'#8a7192');R(q,x-13,b-44,28,4,'#231827');R(q,x-13,b-44,28,1,'#8a7192');
  for(const s of[-1,1])linha(q,x+s*9+1,b-40,x+s*12,b-29,'#8f1433');for(const d of[-9,-5,8]){R(q,x+d,b-8,1,3,'#e8dcd0');R(q,x+d,b-9,1,1,'#ffd68c');amb.luzes.push({x:x+d,y:b-9,r:13,c:'#ff8a3d',f:d+12});}}
function pedra(q,x,b,l,a,n){for(let i=-l;i<=l;i++){const k=1-Math.pow(Math.abs(i)/l,2.6),y0=b-a*k*(.8+n((x+i)/5,6)*.35);for(let y=Math.round(y0);y<b+2;y++){const v=n((x+i)/8,y/4);R(q,x+i,y,1,1,y<y0+1.4?'#8d7594':i>l*.2&&v>.55?'#57435f':v<.3?'#1d1523':v>.6?'#43324b':'#31243a');}}}
function ossada(q,x,b){const o='#cbbfc4',s='#857487';R(q,x,b-4,7,4,o);R(q,x+6,b-3,4,2,o);R(q,x+2,b-3,2,2,'#150c18');R(q,x-2,b-6,3,1,o);R(q,x-4,b-9,2,4,o);R(q,x+5,b-6,3,1,o);R(q,x+7,b-9,1,3,s);for(let i=0;i<5;i++){linha(q,x-13-i*4,b,x-15-i*4,b-7+Math.abs(i-2),s);R(q,x-15-i*4,b-7+Math.abs(i-2),3,1,o);}}
function tunel(q,x,b,n){const w=82,h=92;for(let i=-w;i<=w;i++){const k=1-Math.pow(Math.abs(i)/w,3),y0=b-h*k-n((x+i)/9,3)*14*k;for(let y=Math.round(y0);y<b+2;y++){const ex=i/31,ey=(b-y)/47;if(ey>=-.1&&ex*ex+ey*ey<1+n((x+i)/5,y/5)*.22-.1){const d=Math.hypot(ex,ey);R(q,x+i,y,1,1,d>.88?'#3c2a5c':d>.7?'#1a1130':'#080511');continue;}
      const v=n((x+i)/13,y/4.4);R(q,x+i,y,1,1,y<y0+2?'#8d7594':v>.64?'#4a3653':v<.3?'#1a1220':'#2c2034');}}
  // pinturas rupestres: convite para o próximo bioma
  const p='#b0433f';for(const[a,d]of[[-52,-34],[-45,-47],[49,-40]]){R(q,x+a,b+d,5,2,p);R(q,x+a,b+d+2,1,3,p);R(q,x+a+4,b+d+2,1,3,p);R(q,x+a+5,b+d-2,1,2,p);R(q,x+a+6,b+d-3,2,1,p);}R(q,x+43,b-58,1,5,p);R(q,x+41,b-56,5,1,p);R(q,x+43,b-60,1,1,p);
  amb.luzes.push({x,y:b-18,r:44,c:'#7a4dff',f:.6});}

// ---------- quadro a quadro ----------
function passoAmbiente(dt){amb.t+=dt;amb.proxCadente-=dt;if(amb.proxCadente<=0){amb.proxCadente=9+rand(14);amb.cadente={x:rand(60,400),y:rand(8,60),v:0,s:Math.random()<.5?-1:1};}
  if(amb.cadente){amb.cadente.v+=dt;if(amb.cadente.v>.7)amb.cadente=null;}for(const c of amb.capim)c.e*=Math.pow(.02,dt);passoClima(dt);}
function sopraCapim(x,raio,forca){for(const c of amb.capim){const d=c.x-x;if(Math.abs(d)<raio)c.e=clamp(c.e+forca*(1-Math.abs(d)/raio),-7,7);}}
const halos={};
function luz(x,y,r,c,a){r=Math.max(2,Math.round(r));const k=r+c;if(!halos[k]){const[cv,q]=novo(r*2,r*2);for(let j=0;j<r*2;j++)for(let i=0;i<r*2;i++){const d=Math.hypot(i-r,j-r)/r,v=Math.floor((1-d)**1.6*6+dither(i,j)*.9)/6;if(d<1&&v>0){q.globalAlpha=v;R(q,i,j,1,1,c);}}halos[k]=cv;}
  g.globalCompositeOperation='lighter';g.globalAlpha=clamp(a,0,1);g.drawImage(halos[k],Math.round(x-r),Math.round(y-r));g.globalAlpha=1;g.globalCompositeOperation='source-over';}
function nuvem(c,y,v,cam){const L=c.width,x=-(((amb.t*v+cam)%L+L)%L);g.drawImage(c,Math.round(x),y);if(x+L<W)g.drawImage(c,Math.round(x+L),y);}
const incendios=[[70,.16,1],[335,.16,1.4],[610,.16,.8]],fuga=Array.from({length:9},(_,i)=>({x:1100+i*57+(i%3)*19,v:15+i%4*4,o:i%3===0,p:i*1.3}));
// céu: na tela base. Quando a câmera recua, o que está no infinito não muda de tamanho.
function desenhaCeu(cx,cy=0){const t=amb.t,s0=f=>Math.round(-cy*f);g.drawImage(amb.ceu,0,0);
  for(const s of amb.estrelas){const p=.5+.5*Math.sin(t*s.v+s.f);g.globalAlpha=.3+p*.7;R(g,s.x,s.y,1,1,s.c);if(s.g&&p>.55){g.globalAlpha=(p-.45)*(s.g>1?1:.5);R(g,s.x-1,s.y,3,1,s.c);R(g,s.x,s.y-1,1,3,s.c);if(s.g>1&&p>.85){R(g,s.x-2,s.y,5,1,s.c);R(g,s.x,s.y-2,1,5,s.c);}}}g.globalAlpha=1;
  if(amb.cadente){const c=amb.cadente,k=c.v/.7;for(let i=0;i<18;i++){g.globalAlpha=(1-i/18)*(1-k);R(g,c.x+c.s*(k*130-i*2),c.y+k*38-i*.6,2,1,'#f3ecff');}g.globalAlpha=1;}
  const lx=LUA.x-cx*.018;g.drawImage(amb.lua,Math.round(lx-LUA.r-30),LUA.y-LUA.r-30+s0(.04));
  nuvem(amb.nuvemLonge,52,2.2,cx*.03);nuvem(amb.nuvemPerto,82,4.6,cx*.05);
  luz(lx,LUA.y+s0(.04),112,'#3a2a78',.24+.03*Math.sin(t*.4));
  desenhaRaioCeu(cy);}
function desenhaCamadas(cx,cy=0){const t=amb.t,oy=H-AB,s0=f=>Math.round(oy-(cy+oy)*f);
  const nev=[amb.nevoa1,amb.nevoa2,amb.nevoa3,amb.nevoa4];amb.camadas.forEach((c,i)=>{g.drawImage(c.c,-Math.round(cx*c.f),s0(c.f));
    if(i===1)for(const[x,f,e]of incendios){const X=x-cx*f;if(X<-80||X>W+80)continue;if(i===1&&x===610)desenhaVulto(cx,s0(f));luz(X,202+s0(f),54,'#c43a1e',.34*e+.07*Math.sin(t*5+x));luz(X,205+s0(f),18,'#ff9a45',.5+.14*Math.sin(t*9+x));for(let k=0;k<26;k++){const y=k*5+(t*7%5);g.globalAlpha=.3*(1-k/26);R(g,X+Math.sin(k*.35+t*.4)*k*.5+k*.7,198-y+s0(f),3+k*.5,4,'#1c1228');}g.globalAlpha=1;}      // vilas queimando no horizonte
    if(i===3)for(const p of fuga){const L=1900,x=((p.x-t*p.v)%L+L)%L+300-cx*c.f,y=211+s0(c.f),b=Math.abs(Math.sin(t*9+p.p));if(x<-20||x>W+20)continue;R(g,x,y-9-b,3,3,'#0e0918');R(g,x,y-6-b,3,4,'#0e0918');R(g,x+(b>.5?-1:2),y-2,1,2,'#0e0918');R(g,x+1,y-2,1,2,'#0e0918');if(p.o){R(g,x-2,y-10-b,1,3,'#ffd68c');luz(x-2,y-9-b,11,'#ff8a3d',.6);}}                       // gente fugindo com tochas
    for(let x=0;x<W;x+=LB)g.drawImage(nev[i],x,Math.round(Math.sin(t*.21+i*1.7)*2)+s0(c.f));});}
function desenhaPlano(cx){g.drawImage(amb.mundo,cx,0,W,AB+TOPO,0,-TOPO,W,AB+TOPO);
  const t=amb.t;for(const l of amb.luzes){if(l.x<cx-60||l.x>cx+W+60)continue;const f=.78+.12*Math.sin(t*7*l.f)+.1*Math.sin(t*13.7+l.f*9);luz(l.x-cx,l.y,l.r,l.c,f*.62);}}
function desenhaCapim(cx){const t=amb.t,vento=Math.sin(t*.5)*.6+Math.sin(t*1.3)*.4;for(const c of amb.capim){if(c.x<cx-12||c.x>cx+W+12)continue;const y=Math.round(chao(c.x))+1;for(const l of c.l){const s=(Math.sin(t*1.7+l.f+c.x*.02)*.9+vento+c.e)*l.h*.11,x=c.x-cx+l.d;linha(g,x,y,x+s*.4,y-l.h*.55,'#4d3b40');linha(g,x+s*.4,y-l.h*.55,x+s,y-l.h,l.c);}}}
function desenhaFrente(cx,cy=0){const oy=H-AB;g.drawImage(amb.frente,-Math.round(cx*1.3),H-50-Math.round((cy+oy)*1.3));}
