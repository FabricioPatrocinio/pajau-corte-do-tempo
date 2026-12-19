// Escultura do Pajau: corpo em 3D (campo de distância, sem biblioteca) convertido em pixel art. Esboço; não faz parte do jogo.
// Medidas em metros (1,84 m). x = frente, y = cima, z = lado direito dele (perto da câmera).
'use strict';
const gl=document.createElement('canvas').getContext('webgl2',{antialias:false});
const V=(x,y,z=0)=>[x,y,z],som=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k),dif=(a,b)=>a.map((v,i)=>v-b[i]),esc=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],mod=a=>Math.hypot(...a),uni=a=>{const m=mod(a)||1;return a.map(v=>v/m);},cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// cotovelo e joelho: dois ossos, dobrando para o lado pedido
function ik(a,b,l1,l2,polo){let d=dif(b,a),L=mod(d);if(L>l1+l2-.002){b=som(a,uni(d),l1+l2-.002);d=dif(b,a);L=mod(d);}const u=uni(d),c=(l1*l1+L*L-l2*l2)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-c*c));let p=dif(polo,[0,0,0]);p=uni(som(p,u,-esc(p,u)));return[som(som(a,u,c),p,h),b];}
const CAB_N=110;
const FS=`#version 300 es
precision highp float;out vec4 o;uniform vec2 tam;uniform float esc,giro;uniform vec2 meio;uniform int modo;
uniform vec3 P,U,F,L;uniform float curva;                       // tronco: quadril, cima, frente, lado
uniform vec3 H,HU,HF,HL;                                         // cabeça
uniform vec3 OD,CD,MD,OE,CE,ME;                                  // ombro, cotovelo, mão: direita (perto) e esquerda
uniform vec3 QD,JD,TD,QE,JE,TE;uniform vec2 PEd,PEe;             // quadril, joelho, tornozelo; direção do pé
uniform vec3 S0,SD;uniform float lam;uniform vec3 LD;             // boca da bainha e direção; lâmina na mão
uniform vec4 FA[${CAB_N}];uniform vec4 FB[${CAB_N}];             // fios: base+raio, ponta+cor
uniform vec3 TR[14];uniform vec4 CT;
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 a=vec4(0,57,113,170)+dot(i,vec3(1,57,113));
 #define hh(n) fract(sin(n)*43758.5453)
 float n=dot(i,vec3(1,57,113));return mix(mix(mix(hh(n),hh(n+1.),f.x),mix(hh(n+57.),hh(n+58.),f.x),f.y),mix(mix(hh(n+113.),hh(n+114.),f.x),mix(hh(n+170.),hh(n+171.),f.x),f.y),f.z);}
float cone(vec3 p,vec3 a,vec3 b,float r,float s){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r,s,h);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smx(float a,float b,float k){return -sm(-a,-b,k);}
float eli(vec3 p,vec3 r){float k=length(p/r);return (k-1.)*min(r.x,min(r.y,r.z));}
vec2 R2;void j(float d,float m){if(d<R2.x)R2=vec2(d,m);}
// vincos do pano em volta de uma junta
float vinco(vec3 p,vec3 c,vec3 e,float f){float y=dot(p-c,e),d=length(p-c);vec3 s=cross(e,vec3(0,0,1));return f*(abs(sin(y*38.+dot(p-c,s)*34.+2.6*n3(p*11.)))-.55)*exp(-d*d*38.);}
void mao(vec3 p,vec3 c,vec3 m,float lado,bool fecha){vec3 d=normalize(m-c),s=normalize(cross(d,F)+vec3(0,0,.001)),t=cross(s,d);vec3 q=p-m;q=vec3(dot(q,t),dot(q,d),dot(q,s));
 float a=eli(q-vec3(0,.045,0),vec3(.04,.055,.02));a=sm(a,cone(p,som0(c,m),m,.024,.022),.02);
 if(fecha){a=sm(a,eli(q-vec3(.02,.075,0),vec3(.035,.04,.035)),.01);}
 else{for(int i=0;i<4;i++){float k=float(i);vec3 b=vec3(-.027+k*.018,.085,0);a=min(a,cone(q,b,b+vec3(.012,.05-abs(k-1.5)*.008,.004),.0095,.008));a=min(a,cone(q,b+vec3(.012,.05-abs(k-1.5)*.008,.004),b+vec3(.03,.083-abs(k-1.5)*.012,.01),.008,.006));}
 a=min(a,cone(q,vec3(.035,.03,0),vec3(.058,.085,.012),.011,.008));}
 j(a,3.);}
vec2 mapa(vec3 p){R2=vec2(1e3,0.);
 // ---- tronco
 vec3 q=p-P;vec3 t=vec3(dot(q,F),dot(q,U),dot(q,L));t.x+=curva*sin(clamp(t.y/.6,0.,1.)*3.1416);
 float y=t.y,rz=mix(.150,.128,smoothstep(-.05,.13,y));rz=mix(rz,.192,smoothstep(.14,.42,y));rz=mix(rz,.10,smoothstep(.47,.60,y));
 float rx=mix(.112,.092,smoothstep(-.05,.13,y));rx=mix(rx,.122,smoothstep(.15,.40,y));rx=mix(rx,.07,smoothstep(.45,.60,y));
 float cil=(length(vec2(t.x/rx,t.z/rz))-1.)*min(rx,rz)*.85;
 float corpo=smx(cil,abs(y-.25)-.31,.05);
 float camisa=corpo+.016+.004*sin(t.z*70.+y*18.);
 float w=mix(.012,.082,smoothstep(.12,.50,y));float ab=abs(t.z)-w;                       // abertura do paletó
 float rug=.006*n3(p*22.)+.011*(n3(vec3(t.x*9.,y*16.+abs(t.z)*14.,t.z*9.))-.5)+.006*sin(y*48.+t.z*30.)*smoothstep(.28,.1,abs(y-.14));
 float pal=corpo-.012-rug;
 pal=sm(pal,cone(p,P+U*.585-F*.005,OD+U*.012,.050,.060),.06);pal=sm(pal,cone(p,P+U*.585-F*.005,OE+U*.012,.050,.060),.06);
 float lap=smoothstep(.045,.035,ab)*smoothstep(.1,.16,y)*smoothstep(.60,.5,y)*step(0.,t.x);pal-=.013*lap;
 pal=max(pal,-max(ab,-t.x));
 // aba do paletó, rasgada embaixo
 float an=atan(t.z,t.x),sy=clamp((.08-y)/.36,0.,1.),sz=mix(.140,.192,sy),sx=mix(.104,.158,sy);
 float saia=abs((length(vec2((t.x+.02*sy)/sx,t.z/sz))-1.)*sx*.8+.014*sin(an*9.+y*8.)*sy)-.009;
 float atr=smoothstep(.2,-1.,cos(an)),barra=-.20-.15*atr-.16*n3(vec3(an*6.,1.,2.))*(.4+atr)-.07*step(.6,n3(vec3(an*13.,4.,1.)));
 saia=max(saia,max(y-.1,barra-y));saia=max(saia,-max(abs(t.z)-.02-.10*sy,-t.x));pal=min(pal,saia);
 j(pal,1.);if(y<.6)j(max(camisa,-.1-y),y>.43&&abs(t.z)<.05*smoothstep(.4,.56,y)+.012?3.:4.);
 j(cone(p,P+U*.52,H-HU*.05-HF*.015,.056,.052),3.);
 float gola=cone(p,P+U*.585-F*.035,P+U*.60+F*.005,.072,.066);gola=max(abs(gola)-.008,abs(y-.60)-.028);gola=max(gola,-max(abs(t.z)-.035,-t.x));j(gola,4.);
 // ---- mangas: ombro redondo, braço seco
 vec3 bd=normalize(CD-OD),be=normalize(CE-OE);
 float m1=sm(length((p-OD))-.069,cone(p,OD+bd*.05,CD,.058,.044),.05);m1=sm(m1,cone(p,CD,mix(CD,MD,.86),.045,.036),.03);float rs=n3(p*31.+3.)+.35*n3(p*70.);m1=max(m1,.004+(rs>.86&&length(p-CD-vec3(0,.03,.02))<.085?.01:-1.));m1-=.006*n3(p*26.)+vinco(p,CD,bd,.010)+vinco(p,OD+bd*.1,bd,.005);j(m1,1.);j(cone(p,OD,CD,.046,.036),4.);j(cone(p,CD,MD,.034,.026),3.);
 float m2=sm(length((p-OE))-.069,cone(p,OE+be*.05,CE,.058,.044),.05);m2=sm(m2,cone(p,CE,mix(CE,ME,.86),.045,.036),.03);m2-=.006*n3(p*26.)+vinco(p,CE,be,.010);j(m2,1.);
 j(max(cone(p,mix(CD,MD,.80),mix(CD,MD,.93),.034,.033),-1.),4.);j(cone(p,mix(CE,ME,.80),mix(CE,ME,.93),.034,.033),4.);
 mao(p,CD,MD,1.,lam>0.);mao(p,CE,ME,-1.,true);
 // ---- pernas
 vec3 cd=normalize(JD-QD),ce=normalize(JE-QE);
 float c1=sm(cone(p,QD,JD,.084,.056),cone(p,JD,TD,.060,.050),.035)-.007*n3(p*vec3(26.,9.,26.))-vinco(p,JD,cd,.007)-vinco(p,TD+vec3(0,.05,0),vec3(0,1,0),.007)-vinco(p,QD,cd,.007);
 float c2=sm(cone(p,QE,JE,.084,.056),cone(p,JE,TE,.060,.050),.035)-.007*n3(p*vec3(26.,9.,26.))-vinco(p,JE,ce,.007)-vinco(p,TE+vec3(0,.05,0),vec3(0,1,0),.007);
 float rj=n3(p*vec3(24.,60.,24.));if(length(p-JD-vec3(.03,0,.02))<.075&&rj>.60)c1+=.016;j(max(c1,TD.y-.005-p.y),2.);j(cone(p,QD,JD,.06,.047),3.);j(cone(p,JD,TD,.047,.035),3.);float rk=n3(p*vec3(24.,60.,24.)+9.);if(length(p-JE-vec3(.03,-.02,.02))<.085&&rk>.55)c2+=.016;j(cone(p,QE,JE,.06,.047),3.);j(cone(p,JE,TE,.047,.035),3.);j(max(c2,TE.y-.005-p.y),2.);
 for(int i=0;i<2;i++){vec3 T=i==0?TD:TE;vec2 e=i==0?PEd:PEe;vec3 d=vec3(e.x,e.y,0.),c=vec3(-e.y,e.x,0.);vec3 a=T-c*.035-d*.03;
  float s=sm(cone(p,a,a+d*.10,.043,.041),cone(p,a+d*.10-c*.008,a+d*.205-c*.014,.040,.027),.03);vec3 r=p-a;s=max(s,-dot(r,c)-.040);j(s,5.);}
 // ---- cabeça: crânio, maçã do rosto, mandíbula, nariz, órbita
 vec3 h=p-H;h=vec3(dot(h,HF),dot(h,HU),dot(h,HL));vec3 hs=vec3(h.x,h.y,abs(h.z));
 float cr=eli(h-vec3(-.012,.035,0),vec3(.100,.098,.077));
 float ro=eli(h-vec3(.028,-.025,0),vec3(.066,.098,.062));cr=sm(cr,ro,.035);
 cr=sm(cr,cone(hs,vec3(-.015,-.055,.052),vec3(.062,-.103,.016),.022,.021),.022);                    // mandíbula e queixo
 cr=sm(cr,eli(hs-vec3(.062,-.018,.043),vec3(.022,.014,.020)),.018);                                // maçã
 cr=sm(cr,cone(h,vec3(.083,.026,0),vec3(.104,-.022,0),.009,.0125),.014);                          // nariz
 cr=sm(cr,cone(hs,vec3(.083,.034,.012),vec3(.070,.036,.045),.011,.010),.012);                     // sobrancelha
 cr=smx(cr,-eli(hs-vec3(.091,.014,.031),vec3(.020,.013,.017)),.012);                               // órbita
 cr=smx(cr,-eli(hs-vec3(.052,-.055,.062),vec3(.030,.028,.014)),.02);                               // bochecha funda
 cr=smx(cr,-cone(hs,vec3(.094,-.061,0),vec3(.079,-.063,.022),.0045,.003),.006);
 cr=sm(cr,eli(hs-vec3(-.012,-.005,.077),vec3(.016,.027,.010)),.008);j(cr,3.);
 j(length(hs-vec3(.080,.012,.031))-.0105,12.);
 if(length(h)<.26){float cas=max(eli(h-vec3(-.018,.044,0),vec3(.103,.099,.081)),-(h.y+.015+h.x*.35-.03*smoothstep(-.02,-.09,h.x)*0.));cas=max(cas,h.x-.072);cas=max(cas,-(h.y-.012)-.55*(-h.x+.005));float lc=dot(h,CT.xyz)+CT.w,cm=lc>.0?7.:6.;j(max(cas,.0045-abs(lc)),cm);
  for(int i=0;i<${CAB_N};i++){float d=cone(h,FA[i].xyz,FB[i].xyz,FA[i].w,.0012);j(max(d*.9,.0045-abs(lc)),cm);}}
 // ---- bainha, cabo, guarda e lâmina
 vec3 sl=S0+SD*.75;float u=clamp(dot(p-S0,SD),-.02,1.5);vec3 ci=S0+SD*u-vec3(0,1,0)*.07*sin(u/1.5*3.1416);j((length(p-ci)-.022)*.9,u<.05||u>1.46||abs(u-.34)<.02?11.:8.);
 if(lam<=0.){vec3 a=S0-SD*.03;j(cone(p,a,S0-SD*.36,.017,.016)-.0025*sin(dot(p-a,SD)*150.),9.);vec3 k=p-a;float g0=dot(k,SD);j(max(abs(g0)-.008,length(k-SD*g0)-.044),11.);}
 else{vec3 a=MD+normalize(MD-CD)*.06,b=a-LD*.13;j(cone(p,b,a+LD*.14,.017,.016)-.0025*sin(dot(p-a,LD)*150.),9.);vec3 c=a+LD*.15,k=p-c;float g0=dot(k,LD);j(max(abs(g0)-.008,length(k-LD*g0)-.044),11.);
  float v=clamp(dot(p-c,LD),0.,lam);vec3 N=normalize(cross(LD,vec3(0,0,1)));vec3 cc=c+LD*v+N*.05*sin(v/lam*3.1416)*-1.;vec3 r=p-cc;j(max(abs(dot(r,N))-.020*(1.-smoothstep(lam-.12,lam,v)),max(abs(r.z)-.007,length(r)-.06))*.8,10.);}
 // ---- o pano dela: fita larga e fina, torcendo
 for(int i=0;i<13;i++){vec3 A=TR[i],B=TR[i+1],d=normalize(B-A),q2=p-A;float v=clamp(dot(q2,B-A)/dot(B-A,B-A),0.,1.),k=(float(i)+v)/13.,g1=k*5.5+.5;vec3 n0=normalize(cross(d,vec3(0,0,1))),r=q2-(B-A)*v,n1=n0*cos(g1)+vec3(0,0,1)*sin(g1),m1=cross(d,n1);float la=mix(.062,.030,k)*(i==0?.45+.55*v:1.);j((length(vec2(max(abs(dot(r,m1))-la,0.),dot(r,n1)))-.007+max(0.,abs(dot(r,d))-.004))*.75,13.);}
 return R2;}
vec3 nor(vec3 p){vec2 e=vec2(.0012,0);return normalize(vec3(mapa(p+e.xyy).x-mapa(p-e.xyy).x,mapa(p+e.yxy).x-mapa(p-e.yxy).x,mapa(p+e.yyx).x-mapa(p-e.yyx).x));}
void main(){vec2 s=(gl_FragCoord.xy-vec2(tam.x*.5,0.))/esc+meio;float c=cos(giro),k=sin(giro);vec3 rd=vec3(-k,0,-c),di=vec3(c,0,-k);vec3 ro=di*s.x+vec3(0,s.y,0)-rd*1.5;float t=0.;vec2 r;bool ok=false;
 for(int i=0;i<420;i++){r=mapa(ro+rd*t);if(r.x<.006){ok=true;break;}t+=r.x*.72;if(t>3.6)break;}
 if(!ok){o=vec4(0);return;}vec3 p=ro+rd*t,n=nor(p);
 if(modo==0){vec3 v=vec3(dot(n,di),n.y,-dot(n,rd));o=vec4(v*.5+.5,r.y/16.);}
 else{float a=0.;for(int i=1;i<5;i++){float e=.022*float(i);a+=(e-mapa(p+n*e).x)/pow(1.6,float(i));}o=vec4(clamp(1.-a*11.,0.,1.),t/3.2,fract(t/3.2*255.),1.);}}`.replace(/som0\(c,m\)/g,'mix(c,m,.8)');
const pg=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,'#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(pg,h);}
gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pg));gl.useProgram(pg);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(gl.getAttribLocation(pg,'a'),2,gl.FLOAT,false,0,0);
const un=n=>gl.getUniformLocation(pg,n),u3=(n,v)=>gl.uniform3fv(un(n),v),u1=(n,v)=>gl.uniform1f(un(n),v);
// ---------- cabelo: curto, fios deitados, caindo para a frente e para o lado; a cor de cada fio sai de onde ele nasce
function acaso(s){return()=>{s=Math.imul(s^s>>>15,1|s);s^=s+Math.imul(s^s>>>7,61|s);return((s^s>>>14)>>>0)/4294967296;};}
const CORTE_CAB={A:[.86,.30,.42,-.020],B:[-.42,.95,.10,-.062],C:[.50,-.86,.25,.045]};      // plano do corte: A quase em pé, B e C no ângulo da lua
const CORTES={
 A:{cor:(x,y,z)=>x>.035&&z>-.02&&z<.05?7:6,cai:1},
 B:{cor:(x,y,z)=>y>.085||x>.05?7:6,cai:1},
 C:{cor:(x,y,z,r)=>r<.16+Math.max(0,x)*3?7:6,cai:.75}};
function fios(op){const r=acaso(77),C=CORTES[op],A=[],B=[];for(let i=0;i<CAB_N;i++){const frente=i<34,a=frente?(r()-.5)*2.1:(r()-.5)*6.2,e=frente?.35+r()*.75:.12+r()*1.35;
  const nx=Math.cos(a)*Math.cos(e),nz=Math.sin(a)*Math.cos(e),ny=Math.sin(e),b=[-.018+nx*.094,.044+ny*.094,nz*.076];
  const L=frente?.062+r()*.055:.034+r()*.034;let d=[nx*.55+.55*(frente?1:-.25),-.62*C.cai+(r()-.5)*.35+ny*.45,nz*.6+.22+(r()-.5)*.4];d=uni(d);
  if(b[0]>.05&&b[1]<.05)b[1]=.055+r()*.03;let p=som(b,d,L);const k=Math.hypot((p[0]+.018)/.108,(p[1]-.044)/.104,p[2]/.086);if(k<1)p=[-.018+(p[0]+.018)/k,.044+(p[1]-.044)/k,p[2]/k];
  A.push(...b,.0135+r()*.004);B.push(...p,C.cor(b[0],b[1],b[2],r()));}return[A,B];}
// ---------- poses
const POSES={
 parado:{q:[0,.972,0],inc:.15,curva:.06,cab:[.40,.0],pano:[.034,.046,.03],md:[.10,.69,.31],me:[.17,.97,-.10],pd:[-.15,.085,.11],pe:[.15,.085,-.10],s0:[.10,1.0,-.15],sd:[-.93,-.36,-.05],giro:.62},
 saque:{q:[.02,.80,0],inc:.42,curva:.03,cab:[-.12,.15],md:[.62,1.33,.22],me:[.02,.93,-.20],pd:[-.50,.085,.12],pe:[.42,.085,-.08],s0:[.02,.92,-.17],sd:[-.97,-.12,-.1],lam:1.45,ld:[.90,.42,.05],giro:.5,pand:[.93,-.36]},
 corre:{q:[0,.88,0],inc:.55,curva:.02,cab:[-.25,.1],md:[-.16,.98,.26],me:[.24,.96,-.14],pd:[-.46,.36,.10],pe:[.40,.10,-.08],s0:[.14,.97,-.18],sd:[-.98,.02,-.08],giro:.5,pand:[.35,-.94],pane:[.97,.2]}};
function pinta(pose,op,W,H,px,ss){const Q=POSES[pose],w=W*ss,h=H*ss,e=px*ss;gl.canvas.width=w;gl.canvas.height=h;gl.viewport(0,0,w,h);
  const U=uni([Math.sin(Q.inc),Math.cos(Q.inc),0]),F=[U[1],-U[0],0],L=[0,0,1],P=Q.q;gl.uniform2f(un('tam'),w,h);u1('esc',e);u1('giro',Q.giro);gl.uniform2f(un('meio'),Q.mx||0,-.02);
  u3('P',P);u3('U',U);u3('F',F);u3('L',L);u1('curva',Q.curva);
  const ob=(s)=>som(som(som(P,U,.515),L,.198*s),F,-.012+(Q.om||0)*s),OD=ob(1),OE=ob(-1);let[CD,MD]=ik(OD,Q.md,.315,.285,[-1,-.2,.35]),[CE,ME]=ik(OE,Q.me,.315,.285,[-.8,-.4,-.7]);
  u3('OD',OD);u3('CD',CD);u3('MD',MD);u3('OE',OE);u3('CE',CE);u3('ME',ME);
  const QD=som(som(P,L,.085),U,-.02),QE=som(som(P,L,-.085),U,-.02),[JD,TD]=ik(QD,Q.pd,.455,.440,[1,.1,.12]),[JE,TE]=ik(QE,Q.pe,.455,.445,[1,.1,-.1]);u3('QD',QD);u3('JD',JD);u3('TD',TD);u3('QE',QE);u3('JE',JE);u3('TE',TE);
  gl.uniform2fv(un('PEd'),Q.pand||[1,0]);gl.uniform2fv(un('PEe'),Q.pane||[1,0]);
  const a=Q.inc*.35+Q.cab[0],hf=uni([Math.cos(a),-Math.sin(a),Q.cab[1]]),hl=uni(cruz(hf,[Math.sin(a),Math.cos(a),0])),hu=cruz(hl,hf),Hc=som(som(som(P,U,.745),F,.035+Q.cab[0]*.06),[0,-1,0],Math.abs(Q.cab[0])*.03);u3('H',Hc);u3('HU',hu);u3('HF',hf);u3('HL',hl);
  const SD=uni(Q.sd);u3('S0',Q.s0);u3('SD',SD);u1('lam',Q.lam||0);u3('LD',uni(Q.ld||[1,0,0]));
  const T=[];let b=som(Q.s0,SD,.36);b=[b[0],b[1]-.04,b[2]+.03];const[tx,ty,to]=Q.pano||[.085,.030,.05];for(let i=0;i<14;i++)T.push(b[0]-i*tx,b[1]-i*ty-Math.sin(i*.62)*to*Math.min(1,i/4),b[2]+Math.sin(i*.8)*.03);const ct=CORTE_CAB[op]||CORTE_CAB.A,cn=uni(ct);gl.uniform4f(un('CT'),...cn,ct[3]);gl.uniform3fv(un('TR'),T);
  const[A,B]=fios(op);gl.uniform4fv(un('FA'),A);gl.uniform4fv(un('FB'),B);
  const le=m=>{gl.uniform1i(un('modo'),m);gl.drawArrays(gl.TRIANGLES,0,3);const d=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,d);return d;};
  return{N:le(0),D:le(1),W,H,ss};}
// ---------- de 3D para pixel: cada pixel escolhe o material que mais aparece, e a luz cai numa rampa curta de cores
const hx=s=>s.split(' ').map(c=>[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]);
const RAMPA={1:hx('07070c 0d0e15 161823 222534 363b50 5c6683 94a1c2'),2:hx('060609 0a0b11 11131b 1b1d29 2a2e3e 454c64 7682a2'),3:hx('241a26 40303d 654f58 8f7878 b6a09b d3c2b9 efe6dc'),4:hx('23242f 3b3d4b 5c5f6e 84889a aab0c0 ccd2de f0f3f8'),5:hx('050507 0a0a0e 13141b 20222d 363a4c 666f8a b4bed6'),
 6:hx('050609 0b0c12 13151e 1f2230 333849 5a627c 8d98b5'),7:hx('3a3f52 5d647a 878fa6 adb5c8 cfd6e3 e8edf5 ffffff'),8:hx('06070c 0a0c14 10131e 181d2d 2b3350 7283ad c3d0ee'),9:hx('0b070b 1b1218 30222a 4a3740 6b535c 8d747a b8a3a4'),10:hx('47506a 6d7896 97a3bf bfc9dd dde4f0 f2f6fc ffffff'),11:hx('14141a 26262f 41424e 64656f 8d8e98 b9bac2 e6e7ec'),12:hx('07080c 07080c 0d1016 0d1016 8fdcff 8fdcff c8f0ff'),13:hx('22040a 410812 690e1c 92152a b81f36 d93a4e f4707c')};
const LZ=uni([.62,.62,.48]),CO=uni([-.72,.55,-.42]);
function pixeliza({N,D,W,H,ss}){const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d'),I=q.createImageData(W,H),M=new Int8Array(W*H),Z=new Float32Array(W*H),S=new Float32Array(W*H),w=W*ss;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v={};let n=0;for(let j=0;j<ss;j++)for(let i=0;i<ss;i++){const k=((y*ss+j)*w+x*ss+i)*4,m=Math.round(N[k+3]/16);if(!m)continue;n++;const a=v[m]||(v[m]={n:0,x:0,y:0,z:0,o:0,d:0});a.n++;a.x+=N[k]/127.5-1;a.y+=N[k+1]/127.5-1;a.z+=N[k+2]/127.5-1;a.o+=D[k]/255;a.d+=D[k+1]/255;}
    if(n<ss*ss*.46)continue;let b=0,bp=0;for(const m in v){const p=v[m].n*({7:1.25,3:1.1,10:1.8,12:1.6,13:1.2,4:1.15,11:1.3}[m]||1);if(p>bp){bp=p;b=+m;}}const a=v[b],k=y*W+x,u=uni([a.x,a.y,a.z]),o=a.o/a.n,di=Math.max(0,esc(u,LZ)),co=Math.max(0,esc(u,CO));
    M[k]=b;Z[k]=a.d/a.n*3.2;const pano=b<3||b===5||b===8,fr=1-Math.max(0,u[2]);S[k]=(pano?.02+Math.pow(di,1.5)*.66:.10+di*.66+.10*u[1])*(.25+.75*o)+Math.pow(co,1.4)*fr*(pano?2.1:.9)*(.35+.65*o);if(b===12)S[k]=.75;}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x,m=M[k];if(!m)continue;let s=S[k];
    for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+i,Y=y+j;if(X<0||Y<0||X>=W||Y>=H)continue;const l=Y*W+X;if(M[l]&&Z[k]-Z[l]>.045&&m!==12){s*=.42;break;}}                  // sombra de quem está na frente: separa braço, perna e corpo
    const t=RAMPA[m],f=s*6.6-.15,cor=t[Math.max(0,Math.min(6,Math.floor(f+(((x+y)&1)?.10:-.10)+.5)))],p=((H-1-y)*W+x)*4;I.data[p]=cor[0];I.data[p+1]=cor[1];I.data[p+2]=cor[2];I.data[p+3]=255;}
  q.putImageData(I,0,0);return c;}
// PJ(pose, corte, pixels por metro): devolve o sprite pronto
window.PJ=(pose,op,px,ss=Math.max(4,Math.round(420/px)))=>pixeliza(pinta(pose,op,Math.round(px*(pose==='saque'?5:3.6)),Math.round(px*2.15),px,ss));
window.FOLHA=(L,z)=>{const c=document.getElementById('v'),q=c.getContext('2d');q.imageSmoothingEnabled=false;q.fillStyle='#3e3c58';q.fillRect(0,0,1280,720);for(const[pose,op,px,x,y,k]of L){const s=PJ(pose,op,px);q.drawImage(s,x-s.width*k/2,y-s.height*k,s.width*k,s.height*k);}return'ok';};
'ok'
// PNGS(lista): [[pose,corte,pixels por metro],...] em data URI, para levar ao jogo
window.PNGS=L=>L.map(a=>PJ(...a).toDataURL());
