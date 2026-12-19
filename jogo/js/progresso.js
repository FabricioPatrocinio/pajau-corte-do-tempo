// Progresso: salvar no navegador, e resultado do capítulo. Nada sai do computador do jogador.
'use strict';
const CHAVE='pajau-corte-do-tempo',conta={t:0,mortes:0,golpes:0,estilo:0};
const leSalvo=()=>{try{return JSON.parse(localStorage.getItem(CHAVE))||null;}catch{return null;}};
function salva(){const a=leSalvo()||{};if(hist.cap>=3){const n=hist.cap;try{localStorage.setItem(CHAVE,JSON.stringify({...a,cap:Math.max(n,a.cap||1),['e'+n]:{hpMax:pj.hpMax,ult:ult.max,pegos:hist.pegos}}));}catch{}return;}try{localStorage.setItem(CHAVE,JSON.stringify({...a,cap:Math.max(hist.cap,a.cap||1),hpMax:pj.hpMax,ult:ult.max,pegos:hist.pegos,melhor:a.melhor||{}}));}catch{}}
function zeraConta(){Object.assign(conta,{t:0,mortes:0,golpes:0,estilo:0});}
function passoConta(dt){if(['livre','besta'].includes(hist.cena))conta.t+=dt;conta.estilo=Math.max(conta.estilo,estilo.r);}
const relatosDo=c=>RELATOS.filter(r=>capDe(r[0])===c),lidosDo=c=>relatosDo(c).filter(r=>hist.lidos.has(r[0])).length;
// nota: soma de morrer pouco, apanhar pouco, lutar bonito e procurar
function resultado(){const c=hist.cap,r=lidosDo(c),tr=relatosDo(c).length,p=(conta.mortes===0?3:conta.mortes<3?1:0)+(conta.golpes<5?3:conta.golpes<14?1:0)+Math.max(0,conta.estilo-1)+(r===tr?2:r?1:0),n=p>=10?'LENDA':p>=7?'IMPLACÁVEL':p>=4?'FEROZ':'DE PÉ';return{n,r,tr,p,tempo:`${conta.t/60|0}:${String(conta.t%60|0).padStart(2,'0')}`};}
function fechaCapitulo(){const q=hist.res=resultado(),a=leSalvo()||{},m=a.melhor||{};hist.recorde=!m[hist.cap]||q.p>m[hist.cap].p;if(hist.recorde)m[hist.cap]={p:q.p,n:q.n};try{localStorage.setItem(CHAVE,JSON.stringify({...a,cap:Math.max(a.cap||1,Math.min(4,hist.cap+1)),...(hist.cap>1&&hist.cap<4?{['e'+(hist.cap+1)]:{hpMax:pj.hpMax,ult:ult.max,pegos:hist.pegos}}:{}),...(hist.cap===1?{hpMax:pj.hpMax,ult:ult.max,pegos:hist.pegos}:{}),melhor:m}));}catch{}}
const FINAIS={1:['NA NÉVOA, ALGUÉM CHAMA O SEU NOME.'],2:['DEPOIS DA CAPELA, O CAMINHO SOBE A SERRA.']};
function desenhaFimCapitulo(){const t=hist.fim,q=hist.res;g.globalAlpha=smooth(t/1.6);R(g,0,0,W,H,'#05030a');if(!q){g.globalAlpha=1;return;}const f=FINAIS[hist.cap];g.globalAlpha=smooth(t-1.2);textoS(g,f[0],W/2,32,'#b7a8ef',1,.5);g.globalAlpha=smooth(t-2);textoS(g,'FIM DO CAPÍTULO '+hist.cap,W/2,48,'#f4f0ff',3,.5);
  [['TEMPO',q.tempo],['MORTES',conta.mortes],['GOLPES LEVADOS',conta.golpes],['MELHOR ESTILO',conta.estilo>=0?PATENTES[conta.estilo][1]:'-'],['RELATOS',q.r+'/'+q.tr]].forEach(([a,b],i)=>{g.globalAlpha=smooth((t-2.8-i*.25)*3);textoS(g,a,W/2-12,80+i*13,'#8a7fb0',1,1);textoS(g,String(b),W/2+12,80+i*13,'#f4f0ff');});
  const k=(t-4.4)*4;if(k>0){g.globalAlpha=clamp(k,0,1);textoS(g,q.n,W/2,154,'#ffd25a',k<1?6:4,.5);riscoFino(W/2,182,0,90*outCubic(k/3),1.3,'#ffffff','#ffd25a');if(hist.recorde)textoS(g,'SUA MELHOR NOTA',W/2,190,'#9fe8ff',1,.5);}g.globalAlpha=1;}
// volta ao começo do capítulo 2 com os amuletos que tinha ao entrar nele
function continuaCap2(){const a=leSalvo()||{};zeraAmuletos();pj.hpMax=a.hpMax||VIDA0;ult.max=a.ult||1;hist.pegos=a.pegos||hist.pegos;comecaCap2();}
