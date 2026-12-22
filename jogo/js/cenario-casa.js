// Tela de referência da issue #26 (PROPOSTA): da roça à carroça da igreja, com a casa de taipa, o juazeiro, a cerca e o barreiro.
// Mesmas posições, mesma escala (METRO) e mesmas plataformas do mundo antigo; só a pintura é outra.
'use strict';
{
const A0=1360,B0=2044,n=ruido(2612),m=ruido(887),pe=x=>Math.round(chao(x))+1;
const AGUA={x:1694,rx:66,h:28,e:2.05};                      // barreiro do quintal
const beira=x=>48*(1-smooth((Math.min(x-A0,B0-x)-30)/110))+21+n(x/31,5)*8+n(x/9,8)*4+n(x/3,18)*2+17*(1-smooth((Math.abs(x-AGUA.x)-54)/46));      // onde o terreiro acaba e aparece o barranco

// ---------- chão: terreiro pisado em cima, barranco cortado embaixo ----------
function chaoNovo(T,ac){const C=TINTA.terra,B=TINTA.barro,quente=x=>.12*Math.max(0,1-Math.abs(x-1680)/70)+.07*Math.max(0,1-Math.abs(x-1618)/30);
  const veio=(x,p)=>p+n(x/43,1)*13+n(x/11,6)*4-Math.sin(x*.017)*4;
  relevo(T,A0,188,B0-A0,AB-188,(x,y,o)=>{const y0=pe(x)-1,p=y-y0;if(p<0)return false;const L=beira(x);o.r=C;
    if(p<L){const u=p/L,rac=1-Math.abs(2*n(x/12+n(x/5,p/3)*.6,p/3.4+30)-1),perto=1-smooth((Math.abs(x-AGUA.x)-60)/60);
      o.z=n(x/17,p/4.2)*2.6+n(x/4,p/2)*.9-(rac>.9?1.4*perto+.5:0);o.s=.13-u*.17-Math.min(p,40)*.0085*(1-smooth(Math.min(x-A0,B0-x)/150))+(n(x/52,p/9+3)-.5)*.2+quente(x)*(1-u)-(p>3?perto*.1:0);
      const som=Math.max(x>1548&&x<1800?1-p/9:0,1-Math.hypot((x-1880)/58,(p-3)/13),x>1796&&x<1826?1-p/6:0);if(p>0&&som>0)o.s-=som*.24;if(p<1)o.s+=.2;else if(p<2)o.s+=.07;}
    else{const d=p-L,v=veio(x,d),k=Math.floor(v/10),w=(v/10-k),cl=n(x/8+k*17,y/5),fr=1-Math.abs(2*n(x/6+k*31,y/11)-1);
      o.r=k%3===1?B:C;o.z=(d<2?1.5+n(x/5,9)*2.4:0)+Math.sin(w*Math.PI)*2.4+cl*2.2-(fr>.88?1.6:0)+(k%3===2?n(x/2.3,y/2)*2:0);o.s=(d<1.5?(n(x/9,14)-.42)*.3:d<4+n(x/8,2)*6?-.2:-.05)-d*.0052-(w<.12?.1:0)+(k%3===1?-.04:0);}},{base:.36,forca:.24,grao:.42});
  // pedrinhas do terreiro e pedras presas no barranco
  for(let i=0;i<120;i++){const x=A0+20+ac()*(B0-A0-40),L=beira(x),p=3+ac()*(L-5),l=1+ac()*ac()*4;if(Math.abs(x-AGUA.x)<AGUA.rx+4&&p>4)continue;const y=pe(x)+p|0;for(let k=0;k<l*2;k++)poe(T,x+k+1,y+1,C[1]);if(l<2.2){poe(T,x,y,C[5]);poe(T,x+1,y,C[6]);poe(T,x+1,y-1,C[6]);}else seixo(T,x|0,y,Math.ceil(l),Math.ceil(l*.8),n,{s:.02});}
  for(let i=0;i<46;i++){const x=A0+30+ac()*(B0-A0-60),L=beira(x),d=9+ac()*28,l=4+ac()*ac()*13,y=pe(x)+L+d;if(y>AB+4)continue;seixo(T,x|0,y|0,l|0,Math.max(3,l*.62|0),n,{fundo:Math.max(2,l*.35|0),s:-.03-d*.0046});for(let k=-l;k<l*.8;k++)poe(T,x+k,y+Math.max(2,l*.35|0)*Math.sqrt(1-(k/l)**2)+1,C[0]);}
  // raízes finas que escapam do corte
  for(let i=0;i<60;i++){const x=A0+20+ac()*(B0-A0-40),y=pe(x)+beira(x)+1,q=4+ac()*13,f=(ac()-.5)*.9;if(Math.abs(x-AGUA.x)<AGUA.rx)continue;let X=x;for(let j=0;j<q;j++){X+=f*.6+Math.sin(j*.7+i)*.5;poe(T,X,y+j,TINTA.casca[j<q*.4?4:3]);if(j%5===3)poe(T,X+(f>0?1:-1),y+j,TINTA.casca[2]);}}}

// ---------- barreiro ----------
function barreiro(){const h=AGUA.h,w=AGUA.rx*2,V=folha32(0,0,w,h),linhas=[],B=TINTA.barro;for(let j=0;j<h;j++){const u=(j+.5)/h*2-1,q=Math.sqrt(1-Math.pow(Math.abs(u),2.4)),l=[];let a=null;for(let x=0;x<=w;x++){const s=(x-w/2)/(w/2),lim=q*(.86+(n(x/11,j/6+70)-.5)*.34+(n(x/27+9,3)-.5)*.3),dentro=x<w&&Math.abs(s)<lim&&!((x-31)**2/90+(j-17)**2/9<1)&&!((x-101)**2/34+(j-8)**2/5<1);if(dentro&&a===null)a=x;if(!dentro&&a!==null){if(x-a>1)l.push([a,x]);a=null;}}linhas.push(l);}
  // véu: água barrenta, mais escura perto de quem olha, com sombra da margem de cima
  const C=['#0c0814','#160f22','#20162e'].map(cor32);linhas.forEach((l,j)=>{for(const[a,b]of l)for(let x=a;x<b;x++){const cima=j===0||!linhas[j-1].some(([p,q])=>x>=p&&x<q),lado=x===a||x===b-1,al=cima?215:lado?170:66+j*3+(n(x/16,j/2.4)-.5)*50;V.d[j*w+x]=((clamp(al,0,255)<<24)|(C[cima?0:n(x/19,j/4)>.5?1:2]&0xffffff))>>>0;}});
  return{linhas,veu:emCanvas(V)};}
function margemDagua(T,linhas,ac){const B=TINTA.barro,x0=AGUA.x-AGUA.rx,y0=AGUA.y;linhas.forEach((l,j)=>{for(const[a,b]of l){for(let k=1;k<=5;k++){const c=k<2?1:k<4?2:3;for(const X of[a-k,b+k-1])if(!l.some(([p,q])=>X>=p&&X<q))poe(T,x0+X,y0+j,B[Math.max(0,c+(n(X/3,j/2)>.6?1:0)-(k>3?0:0))]);}
      for(let x=a;x<b;x++){if(!linhas[j+1]?.some(([p,q])=>x>=p&&x<q)){poe(T,x0+x,y0+j+1,B[5]);poe(T,x0+x,y0+j+2,B[3]);poe(T,x0+x,y0+j+3,B[2]);}if(j===0||!linhas[j-1].some(([p,q])=>x>=p&&x<q)){poe(T,x0+x,y0+j-1,B[1]);poe(T,x0+x,y0+j-2,B[2]);}}}});
  seixo(T,x0+31,y0+19,9,8,n,{s:.02});seixo(T,x0+101,y0+9,5,4,n,{s:.04});seixo(T,x0-4,y0+15,8,7,n);seixo(T,x0+7,y0+20,5,4,n,{s:.03});seixo(T,x0+AGUA.rx*2+4,y0+18,10,8,n);seixo(T,x0+AGUA.rx*2-8,y0+24,6,4,n,{s:.03});}

// ---------- madeira ----------
const viga=(T,p,e,s=0,r=TINTA.lenho)=>tubos(T,[p.map(([x,y,k=1])=>[x,y,e*k])],{r,n:m,casca:.55,base:.4+s,forca:.26});
// tábua reta com veio, prego e lasca na ponta
function tabua(T,x,y,w,h,s=0,deitada=w>h){relevo(T,x,y,w,h,(X,Y,o)=>{const a=deitada?X:Y,c=deitada?Y-y:X-x,L=deitada?h:w,fim=deitada?w:h,q=a-(deitada?x:y);if((q<2||q>fim-3)&&n(c/1.7+x,a+y)>.58)return false;const g1=n(a/19+x,c/1.3+y),f=1-Math.abs(2*n(a/33+y,c/1.9)-1);o.z=Math.min(c+.5,L-c-.5,2)*.9+g1*1.2-(f>.86?1.2:0);o.r=TINTA.lenho;o.s=s+(n(a/9,c+x)-.5)*.13;},{base:.4,forca:.24});}

// ---------- casa de taipa ----------
// barro sobre trama de vara: onde o reboco caiu aparece a armação
function paredeTaipa(T,x,b,w,h,sem,extra){const nq=ruido(sem);relevo(T,x,b-h,w,h,(X,Y,o)=>{const i=X-x,j=Y-(b-h),v=nq(i/27,j/21)*.66+nq(i/8+5,j/7)*.34,canto=Math.max(0,1-Math.min(i,w-i)/14)*.05,pePar=Math.max(0,(j-h+22)/22),caiu=v>.6-canto-pePar*.14&&j>6,bt=v-(.6-canto-pePar*.14);
      const ra=1-Math.abs(2*nq(i/16+9,j/19+4)-1),rac=ra>.955&&nq(i/30,j/30+8)>.4;
      if(caiu){const po=i%17,vj=(j+Math.sin(i*.12)*1.2+60)%8,barroSo=nq(i/6+20,j/5)>.6;o.r=TINTA.vara;
        if(po<4){o.z=-1+Math.sqrt(Math.max(0,4-(po-1.5)**2))*1.4;o.s=.06;}else if(vj<3&&!(nq(i/9,Math.floor((j+60)/8)*7)>.72)){o.z=-1.8+Math.sqrt(Math.max(0,2.4-(vj-1)**2))*1.2;o.s=.02;}else{o.z=-4.4+nq(i/3,j/3)*1.2;o.s=barroSo?-.08:-.2;if(barroSo)o.z+=1.6;}if(bt<.03)o.s-=.12;}
      else{o.r=TINTA.barro;o.z=nq(i/13,j/11)*2.8+nq(i/3.4,j/3)*.9-(rac?1.7:0);o.s=(nq(i/41+3,j/30)-.5)*.24-(rac?.12:0);}
      o.s-=smooth((14-j)/14)*.26+pePar*.12+(i>w-3?-.1:0);const e=extra&&extra(i,j);if(e)o.s+=e;},{base:.4,forca:.2,oclusao:.06});}
// telha de barro: capas e bicas em fileiras, com peça torta, quebrada e faltando
function telhadoBarro(T,cx,y1,w0,w1,H1){const nt=ruido(731),ac=k=>acaso(k*1.37+3);relevo(T,cx-w0/2-2,y1-H1,w0+4,H1+5,(X,Y,o)=>{const j=y1-Y,t=clamp(j/H1,0,1),w=lerp(w0,w1,t),u=(X-cx)/w;if(j<-3||Math.abs(u)>.5+(j<0?-.004:0))return false;const cols=34,q0=(u+.5)*cols,col=Math.floor(q0),fil0=(j+3+ac(col)*1.6)/7,fil=Math.floor(fil0),v=1-(fil0-fil),id=col*13+fil*7,q=q0-col+(ac(id)-.5)*.14;
      const falta=ac(id+5)>.965&&fil>0&&fil<5,quebra=ac(id+9)>.86&&v>.62&&q>.35;const capa=Math.sin(clamp(q,0,1)*Math.PI);
      if(j<0&&capa<.45)return false;
      if(falta){o.r=TINTA.vara;o.z=-3+(Math.abs(v-.5)<.18?1.5:0);o.s=-.22;return;}
      o.r=nt(col/3,fil/2+7)>.66?TINTA.barro:TINTA.telha;o.z=capa*3.1+v*2.6-(quebra?2.2:0)+nt(X/3,Y/2)*.7;o.s=(nt(X/29,Y/13)-.5)*.2+(ac(id+2)-.5)*.13-(v<.16?.17:0)+t*.07-(quebra?.1:0);},{base:.36,forca:.19,oclusao:.05});
  // sombra do beiral e cumeeira
  for(let x=Math.round(cx-w1/2);x<cx+w1/2;x++){const k=(x+900)%9;poe(T,x,y1-H1,cor32(k===0?'#a58f9c':'#d8c2cc'));poe(T,x,y1-H1+1,TINTA.telha[k<1?2:7]);poe(T,x,y1-H1+2,TINTA.telha[k<1?1:5]);poe(T,x,y1-H1+3,TINTA.telha[k<1?1:3]);poe(T,x,y1-H1+4,TINTA.telha[0]);}}
function casaNova(T,ac){const x=CASA,b=pe(CASA+18),w=172,h=84,jx=x+104,px=x+44;
  const quente=(i,j)=>{const d=Math.hypot(i-120,(j-41)*1.15);return Math.max(0,1-d/46)*.16;};
  // puxadinho, atrás
  const p=x+w;paredeTaipa(T,p-2,b,60,62,977,(i,j)=>-.05-Math.max(0,1-i/10)*.12);
  // porta de vara do puxadinho, escancarada no escuro
  for(let i=0;i<24;i++)for(let j=0;j<44;j++)poe(T,p+16+i,b-j-1,TINTA.lenho[i<3||j>40?0:0]);for(const i of[0,5,11,16])viga(T,[[p+18+i,b-1],[p+17+i+(i>9?2:0),b-41-(i%3)]],1.5,-.12,TINTA.vara);viga(T,[[p+14,b-14],[p+36,b-17]],1.5,-.06,TINTA.vara);viga(T,[[p+15,b-33],[p+37,b-32]],1.5,-.06,TINTA.vara);viga(T,[[p+14,b],[p+14,b-47]],2.2,.02);viga(T,[[p+41,b],[p+41,b-46]],2.2,.02);viga(T,[[p+10,b-47],[p+45,b-46]],2.4,.04);
  // cobertura do puxadinho: caibro, palha velha e pedras por cima
  for(let i=0;i<7;i++)viga(T,[[p+3+i*10,b-64],[p+3+i*10,b-59]],1.4,-.12);
  relevo(T,p-2,b-72,66,14,(X,Y,o)=>{const i=X-p,y0=b-70+i*.09,d=Y-y0,q=n(X/2.1,3)*4;if(d<0||d>7+q)return false;o.r=TINTA.palha;o.z=n(X/1.6,Y/9)*3-d*.25;o.s=-.06-d*.035+(d<1?.34:0);},{base:.38,forca:.17});
  // corpo da casa
  paredeTaipa(T,x,b,w,h,4242,quente);
  for(const i of[0,33,86,w-5])tubos(T,[[[x+i+2.5,b+1,3],[x+i+2+(i%7-3)*.3,b-44,2.7],[x+i+2.5,b-h,2.8]]],{r:TINTA.lenho,n:m,casca:.7,base:.4,forca:.24,luz:(X,Y)=>quente(X-x,Y-b+h)-Math.max(0,(b-h+16-Y)/16)*.22});
  // pé da parede: barro que escorreu e juntou
  relevo(T,x-6,b-9,w+66,11,(X,Y,o)=>{const a=3+n(X/9,2)*7-(X>px-5&&X<px+34?9:0);if(b-Y>a||Y>b)return false;o.r=TINTA.barro;o.z=n(X/4,Y/3)*2-(b-Y)*.4;o.s=-.08+quente(X-x,60)*.5;},{base:.34,forca:.22});
  // porta de tábua, com luz na fresta
  relevo(T,px-1,b-66,31,66,(X,Y,o)=>{const i=X-px+1,j=Y-b+66,k=i%7,ta=i/7|0;o.r=TINTA.lenho;const g1=n(i/1.2+ta*9,j/17);o.z=k===0?-2:g1*1.6+(n(i/2+ta*5,j/6)>.72?-.8:0);o.s=-.2+(acaso(ta+2)-.5)*.1-(k===0?.2:0)-smooth((12-j)/12)*.12;},{base:.4,forca:.24});
  for(const j of[14,50])tabua(T,px,b-66+j,28,4,-.1);viga(T,[[px-3,b],[px-3,b-67]],2.8,.04);viga(T,[[px+30,b],[px+30,b-67]],2.8,.07);viga(T,[[px-7,b-68],[px+35,b-68]],3,.06);
  for(let j=3;j<61;j++)if(n(j/6,11)>.3)poe(T,px+27,b-j,cor32(n(j/3,12)>.5?'#e08a45':'#9c4c30'));for(let i=2;i<27;i++)poe(T,px+i,b-1,cor32(n(i/3,9)>.35?'#ffb45e':'#c4703c'));for(const[i,j,c]of[[21,33,'#1a1016'],[22,33,'#c99a55'],[22,32,'#ffd68c'],[22,34,'#7a5226']])poe(T,px+i,b-j,cor32(c));
  // janela acesa, com a luz por trás de tábuas pregadas
  for(let j=0;j<26;j++)for(let i=0;i<32;i++){const d=Math.hypot((i-17)/17,(j-14)/14),v=1-d*.75+(n(i/5,j/5)-.5)*.16+(dither(i,j)-.5)*.1;poe(T,jx+i,b-56+j,cor32(v>.82?'#fff0b8':v>.6?'#ffd68c':v>.4?'#ffb45e':v>.22?'#e08a45':'#a8522f'));}
  for(let j=0;j<18;j++)for(let i=0;i<9;i++)if(Math.abs(i-4)<(j<7?3-(j<1?1:0):4.5))poe(T,jx+19+i,b-48+j,cor32(j<7&&i>5?'#7a3d28':'#4a2322'));            // alguém espia, imóvel
  for(const i of[10,21])for(let j=0;j<26;j++){poe(T,jx+i,b-56+j,TINTA.lenho[1]);poe(T,jx+i+1,b-56+j,cor32('#6e3a2c'));}for(let i=0;i<32;i++)poe(T,jx+i,b-43,TINTA.lenho[1]);
  viga(T,[[jx-2,b-58],[jx+34,b-58]],2.6,.1);viga(T,[[jx-2,b-58],[jx-2,b-29]],2.3,.08);viga(T,[[jx+34,b-58],[jx+34,b-29]],2.3,.1);
  const prega=(x0,y0,x1,y1)=>{const L=Math.hypot(x1-x0,y1-y0);for(let k=0;k<=L;k++)for(let e=-2;e<=2;e++){const t=k/L,X=Math.round(lerp(x0,x1,t)),Y=Math.round(lerp(y0,y1,t))+e;poe(T,X,Y,TINTA.lenho[e===-2?6:e===2?0:n(k/8,e+x0)>.6?3:2]);}for(const t of[.06,.94]){poe(T,lerp(x0,x1,t),lerp(y0,y1,t),TINTA.lenho[7]);poe(T,lerp(x0,x1,t),lerp(y0,y1,t)+1,TINTA.lenho[0]);}};prega(jx-5,b-55,jx+36,b-34);prega(jx-4,b-35,jx+37,b-52);
  tabua(T,jx-7,b-30,47,4,.16);for(let i=0;i<44;i++)poe(T,jx-5+i,b-26,TINTA.barro[0]);
  // telhado por cima de tudo
  const cx=x+w/2;for(let i=0;i<13;i++)viga(T,[[cx-94+i*15.6,b-h+3],[cx-94+i*15.6,b-h-3]],1.6,-.16);
  telhadoBarro(T,cx,b-h,w+26,104,42);
  for(let i=-w/2-9;i<w/2+9;i++)for(let j=4;j<12;j++)if(j<9||dither(cx+i&3,j)>.5){const X=Math.round(cx+i)-A0,Y=b-h+j+TOPO,q=Y*T.w+X;if(i>-w/2&&i<w/2-1&&T.d[q])T.d[q]=escurece(T.d[q],.55+j*.03);}
  // jirau que sai do beiral: a plataforma
  viga(T,[[x+w-26,b-90],[x+w+7,b-100]],1.8,-.02);viga(T,[[x+w-1,b-88],[x+w+6,b-98]],1.6,-.08);tabua(T,x+w-22,b-101,36,4,.12);for(let i=0;i<32;i++)poe(T,x+w-20+i,b-101,cor32(i%11===10?'#a58f9c':'#d8c2cc'));
  for(let i=0;i<62;i++)poe(T,p+i,b-70+Math.round(i*.09),cor32(n(i/3,8)>.3?'#c9b2c0':'#9c879b'));for(const[i,l]of[[12,4],[44,5]])seixo(T,p+i,b-70+Math.round(i*.09),l,l-1,n,{s:.03});
  // caixote de degrau, lenha, pote e cabaça
  const c0=p+66;for(let k=0;k<3;k++)tabua(T,c0,b-29+k*10,26,9,-.03-k*.05,true);viga(T,[[c0+2,b-1],[c0+2,b-29]],2,.05);viga(T,[[c0+24,b-1],[c0+24,b-29]],2,.08);for(let i=0;i<26;i++)poe(T,c0+i,b-30,cor32(i%9===8?'#a58f9c':'#d8c2cc'));
  for(const[i,j,e]of[[0,3,3.4],[7,3,3],[14,3,3.5],[3.5,8.5,3],[10.5,8.6,3.2],[7,13.6,2.8]]){relevo(T,x+70+i+13,b-j-4,9,9,(X,Y,o)=>{const d=Math.hypot(X-(x+87+i),Y-(b-j));if(d>e)return false;o.r=d>e-1?TINTA.casca:TINTA.lenho;o.z=d>e-1?1:2+Math.sin(d*3)*.5;o.s=d>e-1?-.02:.08;});}
  relevo(T,x+10,b-26,23,27,(X,Y,o)=>{const j=b-Y,e=j<3?6+j*.6:j<19?8+Math.sin((j-3)/16*Math.PI)*2.6:j<22?5.4:6.6,u=(X-(x+21))/e;if(Math.abs(u)>1||j>25||j<0)return false;o.r=TINTA.telha;o.z=Math.sqrt(1-u*u)*e*.75+n(X/3,Y/3)*.7+(j===13||j===15?-.8:0);o.s=(j>23?.12:j>20?-.14:-.02);},{base:.34,forca:.26});
  for(let j=0;j<9;j++)poe(T,x+34+(j>5?1:0),b-62+j,TINTA.palha[3]);relevo(T,x+29,b-54,12,17,(X,Y,o)=>{const j=Y-b+54,e=j<6?1.8+j*.12:4.6-Math.abs(j-10.5)*.42,u=(X-(x+34.5))/e;if(Math.abs(u)>1)return false;o.r=TINTA.palha;o.z=Math.sqrt(1-u*u)*e;o.s=-.06;});}

// ---------- juazeiro ----------
function juazeiro(T,a,ac,atras,frente){const b=pe(a.x)+1,y0=b-a.h,F=[];const raiz=(d,l,e,q)=>[[a.x+d*7,b-30,e+3],[a.x+d*13,b-13,e+1.5],[a.x+d*(20+l*.2),b-4,e],[a.x+d*(20+l*.62),b+1+q*.4,e*.66],[a.x+d*(20+l),b+3+q,1]];
  const tr=[[a.x+2,b+14,24],[a.x+1,b-6,20],[a.x-1,b-26,16],[a.x-4,b-62,13.5],[a.x+1,b-112,12.4],[a.x+5,b-158,11],[a.x,b-206,9.2],[a.x-3,b-248,7.4],[a.x+2,b-282,4]];
  const galhos=a.g.map(([l,h,c])=>{const y=Math.round(chao(a.x)-h);return[[a.x+l*1,y+27,9.5],[a.x+l*10,y+15,8.2],[a.x+l*24,y+8.5,6.6],[a.x+l*c*.5,y+6,5],[a.x+l*c*.76,y+4.5,3.8],[a.x+l*c,y+3,2.4]];});
  const ramos=a.g.flatMap(([l,h,c],i)=>{const y=Math.round(chao(a.x)-h),k=a.x+l*c;return[[[k-l*30,y+6,3],[k-l*16,y+15,2],[k-l*3,y+19,1]],[[k-l*8,y+3,2.2],[k+l*7,y-4,1.6],[k+l*15,y-13,.8]],[[a.x+l*c*.46,y+5,3],[a.x+l*c*.55,y-9,2],[a.x+l*(c*.55+9),y-20,.9]]];});
  const topo=[[[a.x+1,b-250,6],[a.x-22,b-274,4.4],[a.x-46,b-290,2]],[[a.x+1,b-262,5],[a.x+26,b-286,3.6],[a.x+42,b-306,1.5]],[[a.x+2,b-278,4],[a.x-4,b-304,2.4],[a.x+4,b-322,1]]];
  const raizes=[raiz(-1,46,6.5,2),raiz(1,52,6.5,1),raiz(-1,24,5,5),raiz(1,30,5.4,2),[[a.x-3,b-22,8],[a.x-9,b-4,6],[a.x-16,b+5,4],[a.x-19,b+10,1.4]],[[a.x+6,b-20,8],[a.x+9,b-3,6],[a.x+14,b+3,3.4],[a.x+22,b+5,1.2]]];
  // sombra das raízes no chão
  for(const r of raizes)for(const[x,y,e]of dobra(r,2))for(let i=-e;i<e;i++)if(y>b-6)poe(T,x+i-1,y+e*.75+1,TINTA.terra[1]);
  tubos(T,ramos,{r:TINTA.galho,n:m,casca:.6,base:.28});
  const oco=(x,y)=>{const u=(x-a.x+5)/4.6,v=(y-b+78)/8;return u*u+v*v<.8;};
  tubos(T,[tr,...raizes,...galhos,...topo],{r:TINTA.casca,n:m,casca:1,base:.39,forca:.31,luz:(x,y)=>{const u=(x-a.x)/20,fu=Math.abs(u)>1.1?0:u;let s=fu*.13+Math.max(0,fu-.45)*.16-(fu?0:.05)+.1*(1-smooth((b-y-12)/74));for(const[l,h,c]of a.g){const Y=Math.round(chao(a.x)-h),d=y-Y-19;if(d>0&&d<22&&Math.abs(x-a.x)<22)s-=.15*(1-d/22);}return s;},corta:(x,y)=>oco(x,y)||Math.abs(x-a.x)<32&&y>b+1+n(x/4,77)*5});
  for(let y=-9;y<=9;y++)for(let x=-6;x<=6;x++)if(oco(a.x-5+x,b-78+y))poe(T,a.x-5+x,b-78+y,TINTA.casca[x>2&&y>1?1:0]);for(let k=0;k<12;k++){const q=k/12*Math.PI;poe(T,a.x-5+Math.cos(q)*5.4,b-78+Math.sin(q)*8.6,TINTA.casca[6]);}
  // musgo seco e liquens na face de cima dos galhos; a borda clara diz onde pisar
  for(const[l,h,c]of a.g){const y=Math.round(chao(a.x)-h),x1=a.x+l*c;for(let x=Math.min(a.x-l*9,x1);x<Math.max(a.x-l*9,x1);x++){const q=n(x/5,h);poe(T,x,y,cor32(q>.24?'#c9b2c0':'#9c879b'));poe(T,x,y+1,TINTA.casca[q>.55?6:4]);poe(T,x,y+2,TINTA.casca[q>.62?5:3]);}}
  const ma=[moita(11,36,20),moita(12,29,17,{sec:.1}),moita(13,23,13),moita(14,42,24)],baixa=moita(24,21,10,{base:.38,pinga:.5}),mf=[moita(21,24,11,{base:.24,pinga:.5}),moita(22,17,8,{base:.27,pinga:.6,sec:.16}),moita(23,30,13,{base:.22,pinga:.5})];
  a.g.forEach(([l,h,c],i)=>{const y=Math.round(chao(a.x)-h),k=a.x+l*c,v=.62+i*.09;
    atras.push({m:ma[i%2],x:k-l*8,y:y-14,f:i*1.9,v,a:1.7,r:.34+i*.03},{m:ma[2],x:k+l*13,y:y-2,f:i*2.3+1,v:v*1.2,a:2,r:.44},{m:ma[1-i%2],x:a.x+l*c*.52,y:y-13,f:i*1.3+.6,v:v*.85,a:1.3,r:.3});
    frente.push({m:i?mf[i%2]:baixa,x:k-l*13,y:y+15,f:i*2.7,v:v*1.1,a:1.6,r:.38+i*.02},{m:i?mf[1]:baixa,x:a.x+l*c*.46,y:y+17,f:i*1.1+2,v:v*.9,a:1.2,r:.33});});
  for(const[x,y,i]of[[-44,-288,3],[40,-298,3],[-6,-318,3],[-70,-268,0],[70,-276,0],[-24,-262,1],[26,-268,1]])atras.push({m:ma[i],x:a.x+x,y:b+y,f:x*.07,v:.5,a:2,r:.3+Math.abs(x)*.001});
  for(const[x,y,i]of[[-52,-270,2],[18,-282,2],[52,-262,0]])frente.push({m:mf[i],x:a.x+x,y:b+y,f:x*.05,v:.6,a:1.8,r:.36});}

// ---------- cerca, carnaúba, mandacaru ----------
function cercaNova(T,a,b,ac){const ms=[];for(let x=a;x<=b;x+=15+ac()*5){const h=29+ac()*8,t=(ac()-.5)*7,y=pe(x);if(ac()<.1)continue;ms.push([x,y,h,t]);}
  const arame=(d,s)=>{for(let k=0;k<ms.length-1;k++){const[x0,y0,h0,t0]=ms[k],[x1,y1,h1,t1]=ms[k+1],q=x1-x0;if(q>30&&d>18)continue;for(let i=0;i<=q;i++){const t=i/q,X=lerp(x0+t0*d/h0,x1+t1*d/h1,t),Y=lerp(y0-d,y1-d,t)+Math.sin(t*Math.PI)*s;poe(T,X,Y,TINTA.lenho[i%7<2?6:4]);if(i%8===4){poe(T,X,Y-1,TINTA.lenho[5]);poe(T,X+1,Y+1,TINTA.lenho[3]);}}}};
  arame(12,2.2);for(const[x,y,h,t]of ms){for(let i=-4;i<5;i++)poe(T,x+i,y+(Math.abs(i)>2?0:1),TINTA.terra[2]);tubos(T,[[[x,y+2,2.6],[x+t*.4,y-h*.45,2.2],[x+t,y-h,1.7]]],{r:TINTA.lenho,n:m,casca:.9,base:.38,forca:.28});poe(T,x+t,y-h-1,TINTA.lenho[6]);}arame(24,3.4);}
// tronco com a espiral dos talos velhos; a copa é moita de leques e fica na lista de trás
function carnaubaNova(T,x,h,sem,atras){const b=pe(x),cv=(acaso(sem)-.5)*16,cx=t=>x+Math.sin(t*Math.PI*.9)*cv,e=t=>t<.12?lerp(7.6,4.5,t/.12):lerp(4.5,3.7,t);
  relevo(T,x-22,b-h,44,h+2,(X,Y,o)=>{const t=(b-Y)/h,r=e(t),u=(X-cx(t))/r;if(Math.abs(u)>1)return false;const j=b-Y,velho=t<.4,pa=velho?7:9,fi=Math.floor((j+n(X/9,3)*2)/pa),an=(j+n(X/9,3)*2)%pa,gm=(u+1)*1.5+(fi%2)*.5+fi*.21,gu=Math.abs(gm%1-.5)*2;o.r=TINTA.casca;o.z=Math.sqrt(1-u*u)*r*.66+(velho?(1-gu)*(an/pa)*2.6:an<1?-.35:0)+n(X/1.4,j/15)*1.5;o.s=(n(X/5,j/21)-.5)*.17-(an<1?velho?.1*(1-gu*.6):.045:0)-(1-smooth(j/16))*.06;},{base:.35,forca:.27});
  for(let i=0;i<7;i++){const s=i%2?1:-1,l=7+acaso(i+sem)*8;for(let k=0;k<l;k++)poe(T,x+s*(6+k*.9),b-Math.max(0,4-k*.6)+1,TINTA.casca[k<3?4:3]);}
  if(!carnaubaNova.f)carnaubaNova.f=leques();atras.push({m:carnaubaNova.f,x:Math.round(cx(1)),y:b-h,f:sem,v:.55,a:1.6,r:.32});}
function leques(){const w=124,h=112,cx=62,cy=52,fs=[],ac=semente(8123),q=[];for(let i=0;i<30;i++)q.push([-Math.PI/2+(ac()-.5)*TAU*.86,17+ac()*17,12+ac()*7,ac()*TAU,ac()]);q.sort((a,b)=>Math.sin(b[0])-Math.sin(a[0]));
  for(let k=0;k<QF;k++){const T=folha32(0,0,w,h),f=k/QF*TAU;for(const[a0,L,l,p,t]of q){const a=a0+Math.sin(f+p*.35+a0)*.05,ex=cx+Math.cos(a)*L,ey=cy+Math.sin(a)*L*.9+Math.abs(Math.cos(a))*4,cima=clamp(.32-Math.sin(a)*.2+Math.cos(a)*.08+t*.1,.1,.8);risco(T,cx,cy,ex,ey,TINTA.galho[3]);
      for(let i=0;i<15;i++){const u=i/14-.5,b=a+u*2.7+Math.sin(f+p*.35+i*.3)*.045,M=l*(1-Math.abs(u)*.55),r=t>.84?TINTA.seca:TINTA.folha,v=clamp(cima+(i%2?.09:-.05)-Math.abs(u)*.12,0,.95);risco(T,ex,ey,ex+Math.cos(b)*M,ey+Math.sin(b)*M+Math.abs(u)*3,r[v*8|0]);}}
    for(let i=0;i<60;i++){const a=acaso(i)*TAU,d=acaso(i+.3)*7;poe(T,cx+Math.cos(a)*d,cy+Math.sin(a)*d,TINTA.seca[1+(acaso(i+.7)*3|0)]);}fs.push(emCanvas(T));}return{fs,w,h,cx,cy};}
function mandacaruNovo(T,x,h,ac){const C=rampa('#0b0e15','#121823','#1b2431','#273341','#374654','#4e5f6b','#6e7f88'),b=pe(x),braco=(pts,e)=>{const c=dobra(pts,3);relevo(T,x-34,b-h-4,68,h+6,(X,Y,o)=>{let md=1e9,s=0,a=0;for(let i=0;i<c.length-1;i++){const[ax,ay]=c[i],[bx,by]=c[i+1],ux=bx-ax,uy=by-ay,q=ux*ux+uy*uy||1,t=clamp(((X-ax)*ux+(Y-ay)*uy)/q,0,1),px=X-ax-ux*t,py=Y-ay-uy*t,d=Math.hypot(px,py);if(d<md){md=d;s=(px*-uy+py*ux)/Math.sqrt(q);a=i*3+t*3;}}
      if(md>e)return false;const g1=Math.abs(((s+e)/(e*2)*4)%1-.5);o.r=C;o.z=Math.sqrt(e*e-md*md)*.8+g1*3.2;o.s=(n(X/6,Y/9)-.5)*.14+(g1>.4&&Math.floor(a)%5===0?.22:0)-(Y>b-12?.08:0);},{base:.33,forca:.22});};
  braco([[x-9,b-h*.33],[x-17,b-h*.34],[x-19,b-h*.45],[x-18,b-h*.82]],3.4);braco([[x+3,b-h*.46],[x+13,b-h*.47],[x+16,b-h*.56],[x+16,b-h*.95]],3.3);braco([[x,b+2],[x,b-h*.5],[x-1,b-h+4]],5.2);}
function carcaca(T,x){const b=pe(x),O=['#4d434f','#857487','#cbbfc4','#e6dcdc'].map(cor32);for(let i=0;i<6;i++){const alt=[7,10,11,9,7,4][i],q=[0,0,0,3,0,1][i];for(let k=0;k<=alt-q;k++){const t=k/alt,X=x-10-i*5-Math.sin(t*Math.PI*.8)*4.5+t*2,Y=b-alt+k;poe(T,X+1,Y,O[0]);poe(T,X,Y,O[t<.35?2:1]);}}for(let i=-40;i<-5;i++){const y=b-10+Math.pow((i+20)/20,2)*5;poe(T,x+i,y,O[i%5?2:3]);poe(T,x+i,y+1,O[i%5?1:0]);}
  relevo(T,x-5,b-10,16,11,(X,Y,o)=>{const i=X-x+3,j=b-Y,e=i<6?4.4:2.8;if(Math.hypot((i-(i<6?3:8))/(i<6?5:5),(j-4)/e)>1)return false;if((i===5||i===4)&&j===5||i===10&&j===3){o.r=TINTA.terra;return;}o.r=TINTA.pedra;o.z=n(X/3,Y/3)*1.6;o.s=.34;});for(const s of[-1,1])for(let k=0;k<8;k++)poe(T,x+1+s*(2+k*.9),b-8-Math.sin(k*.4)*4-(k>5?2:0),O[k>5?1:2]);}

// ---------- milho seco: pé inteiro que se curva ----------
function peDeMilho(sem,h,fundo){const ac=semente(sem*991+3),fl=[],P=fundo?TINTA.galho:TINTA.palha,k0=fundo?0:1;for(let k=0;k<7;k++)fl.push([.16+k*.115+ac()*.06,k%2?1:-1,9+ac()*10,ac(),ac()<.3]);const esp=ac()<.55?[.46+ac()*.14,ac()<.5?1:-1]:null,tomba=(ac()-.5)*.9;
  return tufo((T,k)=>{const f=k*.6+tomba,X=t=>f*t*t*h*.34,Y=t=>-h*t+Math.abs(f)*t*t*4;
    for(const[t,s,L,z,quebra]of fl)for(let i=0;i<L;i++){const u=i/L,x=X(t)+s*i*(quebra?.62:.95)+k*u*4,y=Y(t)-Math.sin(u*2.1)*(quebra?2:5+z*3)+u*u*(quebra?19:11+z*6);poe(T,x,y,P[u<.15?2:u>.7?2:3+k0]);if(u<.7)poe(T,x,y+1,P[u<.3?1:2]);}
    for(let j=0;j<=h;j++){const t=j/h,q=j%9===8;poe(T,X(t),Y(t),P[q?1:t<.3?2:3]);if(t<.8)poe(T,X(t)+1,Y(t),P[(q?4:3)+k0]);}
    if(esp){const x=X(esp[0])+esp[1]*2,y=Y(esp[0]);for(let j=0;j<9;j++){const l=j<2||j>7?1:3;for(let i=0;i<l;i++)poe(T,x+esp[1]*(i+j*.3),y+j-3,j<3?P[2]:P[(i===1?4:3)+k0]);}}
    for(const q of[-3,-1.6,-.4,1,2.4]){risco(T,X(1),Y(1),X(1)+q*1.7+k*3,Y(1)-7+Math.abs(q)*1.7,P[q>0?4+k0:3]);}},32,h+14);}

// ---------- planos de trás: capoeira e serra baixa, mais claras quanto mais longe ----------
function planoDeTras(sem,larg,alt,{f,y,tons,arv,nev,perfilA}){const T=folha32(0,0,larg,alt),ac=semente(sem),r=rampa(...tons),beir=x=>Math.min(1,x/90,(larg-x)/90),base=x=>alt-26-n(x/61,sem)*perfilA*beir(x);
  const bola=(cx,cy,rx,ry)=>{for(let k=0;k<rx*ry*.75;k++){const a=ac()*TAU,d=Math.sqrt(ac())*(1+(ac()<.1?.2:0)),u=Math.cos(a)*d,v=Math.sin(a)*d*(1-k/(rx*ry)*.3),l=clamp(.42+(u*.28-v*.75)*.5+(ac()-.5)*.16,0,.99)*r.length|0;for(const[p,q]of FOLHAS[ac()*5|0])poe(T,cx+u*rx+p,cy+v*ry+q,r[l]);}};
  for(const[x,h,e]of arv){const b=base(x)+4,g1=(x0,y0,a,L,w)=>{if(L<5)return;const x1=x0+Math.cos(a)*L,y1=y0+Math.sin(a)*L;risco(T,x0,y0,x1,y1,r[1],Math.max(1,w|0));for(const s of[-1,1])g1(x1,y1,a+s*(.35+ac()*.4),L*(.6+ac()*.15),w*.62);};
    if(e){g1(x,b,-1.57+(ac()-.5)*.3,h*.4,4);for(let k=0;k<9;k++)bola(x+(ac()-.5)*h*1.05,b-h*(.62+ac()*.36),h*(.16+ac()*.13),h*(.1+ac()*.08));}else g1(x,b,-1.57+(ac()-.5)*.4,h*.36,3);}
  for(let x=0;x<larg;x++){const y0=Math.round(base(x)-n(x/5,sem+2)*4-(n(x/2,4)>.7?3:0));for(let j=y0;j<alt;j++)if(ac()<beir(x)*4)poe(T,x,j,r[j-y0<1?2:j-y0<5?1:0]);}
  // a base se perde na fumaça rasteira
  const N=cor32(nev);for(let x=0;x<larg;x++)for(let j=alt-88;j<alt;j++){const k=j*larg+x;if(T.d[k])T.d[k]=misto(T.d[k],N,Math.round(smooth((j-alt+96)/84)*.9*7+(n(x/40,j/9)-.5)*1.6)/7);}
  return{c:emCanvas(T),f,y,x:0};}

TRECHOS.push({id:'casa',a:A0,b:B0,on:true,soltas:9,copa:[1880,20,170],pinta(){const T=folha32(A0,-TOPO,B0-A0,AB+TOPO),ac=semente(90210),arv=ARVORES.find(a=>a.x===1880);this.atras=[];this.frente=[];this.plantas=[];this.capim=[];this.capimTras=[];
  AGUA.pe=pe(AGUA.x);AGUA.y=AGUA.pe+7;const ag=barreiro();
  carnaubaNova(T,1410,288,3,this.atras);carnaubaNova(T,1480,232,8,this.atras);carnaubaNova(T,1985,276,5,this.atras);
  mandacaruNovo(T,1835,92,ac);cercaNova(T,1404,1546,ac);cercaNova(T,1918,1984,ac);seixo(T,1420,pe(1420)+1,21,15,n);seixo(T,1960,pe(1960)+1,20,14,n);seixo(T,1938,pe(1938)+1,9,7,n);
  casaNova(T,ac);chaoNovo(T,ac);margemDagua(T,ag.linhas,ac);juazeiro(T,arv,ac,this.atras,this.frente);seixo(T,1665,pe(1665)+1,15,11,n);seixo(T,1682,pe(1682)+2,7,5,n,{s:.03});carcaca(T,1990);
  // roça: duas fileiras que se curvam, a de trás mais escura
  const milho=[1,2,3,4,5,6].map(k=>peDeMilho(k,43+k*3)),tras=[7,8,9].map(k=>peDeMilho(k,28+k*3,true));for(const[l,p]of[[tras,7],[milho,9]])for(let x=1428;x<1542;x+=p+ac()*7)this.plantas.push({x:Math.round(x),y:pe(x)+1,t:l[ac()*l.length|0],f:x*.05+ac(),v:.9+ac()*.5,e:0});
  // capim em touceiras: sombra embaixo, ponta clara
  const cs=[TINTA.palha,TINTA.palha,TINTA.seca],baixo=[1,2,3,4,5].map(k=>capimTufo(k,6+k,4+k*1.6,10,cs.map(r=>r.slice(0,6)))),alto=[5,6,7,8,9].map(k=>capimTufo(k,9+k,13+k,9,cs));
  for(let x=A0+6;x<B0-4;x+=5+ac()*12){const d=m(x/37,2),porta=x>1598&&x<1640,agua=Math.abs(x-AGUA.x)<40;if(d<.45||porta&&ac()<.9||agua&&ac()<.6)continue;const g1=d>.52&&ac()<.62&&!agua;if(!g1&&ac()<.35)continue;(g1?this.capimTras:this.capim).push({x:Math.round(x),y:pe(x)+1,t:(g1?alto:baixo)[ac()*4|0],f:x*.04+ac()*.8,v:1.1+ac()*.7,e:0});}
  for(const[x,y]of[[-70,24],[-64,18],[68,12],[73,20],[-40,30],[44,31],[58,28]])this.capim.push({x:AGUA.x+x,y:AGUA.y+y,t:(y>26?baixo:alto)[Math.abs(x)%4],f:x*.1,v:1.3,e:0});
  // emenda: nas pontas o chão novo se mistura ao antigo em pontos, e a carroça da igreja continua inteira
  const c=emCanvas(T),q=c.getContext('2d');carroca(q,IGREJA-86-A0,Math.round(chao(IGREJA+60))+2+TOPO);
  const v=amb.mundo.getContext('2d').getImageData(A0,TOPO+150,B0-A0,AB-150),p=q.getImageData(0,TOPO+150,B0-A0,AB-150);for(let x=0;x<B0-A0;x++){const k=Math.min(x,B0-A0-1-x)/64;if(k>=1)continue;const y0=pe(A0+x)-1-150;for(let y=Math.max(0,y0);y<AB-150;y++)if(m((x+A0)/7,y/5)*.55+dither(x,y)*.45>k){const i=(y*(B0-A0)+x)*4;for(let e=0;e<4;e++)p.data[i+e]=v.data[i+e];}}q.putImageData(p,0,TOPO+150);
  this.c=c;this.aguas=[{...AGUA,...ag}];
  const meio=(A0+B0)/2,pl=(o,x)=>Object.assign(o,{x});this.planos=[
    pl(planoDeTras(17,900,190,{f:.7,y:34,tons:['#20162f','#281c3a','#33254a','#40305a','#4d3b68'],nev:'#3a2850',perfilA:12,arv:[[120,60,1],[214,88,1],[330,54,0],[420,74,1],[520,96,1],[640,58,0],[700,82,1],[800,64,1]]}),0),
    pl(planoDeTras(29,960,200,{f:.86,y:30,tons:['#120c1c','#181024','#21172f','#2d213d','#3a2c4b'],nev:'#2a1d3b',perfilA:9,arv:[[90,70,0],[190,104,1],[300,66,0],[560,112,1],[640,62,0],[790,92,1]]}),0)];
}});
}
