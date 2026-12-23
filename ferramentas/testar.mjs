// Testa o jogo inteiro no Chrome headless. Sem dependências (Node 22+, Google Chrome).
// Uso: node ferramentas/testar.mjs [--cap N] [--semente N] [--segundos N]
//   --cap N        roda só o capítulo N (pode repetir: --cap 1 --cap 3)
//   --semente N    muda os comandos aleatórios (padrão 7). A mesma semente repete os mesmos comandos
//   --segundos N   segundos de jogo aleatório por trecho (padrão 8; são 5 trechos por capítulo)
// Sai com 0 se tudo passou, 1 se algo falhou, 2 se nem conseguiu rodar. Aviso não derruba o teste.
// O relógio e o Math.random são simulados: o jogo roda mais rápido que o real e sempre igual. Detalhes em docs/15-testes.md.
import {spawn} from 'node:child_process';
import {mkdtempSync,readFileSync,readdirSync,existsSync,rmSync} from 'node:fs';
import {tmpdir,loadavg,cpus} from 'node:os';
import {join,resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import vm from 'node:vm';

const RAIZ=resolve(dirname(fileURLToPath(import.meta.url)),'..'),JOGO=join(RAIZ,'jogo'),INDEX=join(JOGO,'index.html');
const LIMITE={media:10,pior:50};                      // ms de JavaScript por quadro; acima disso só avisa (60 fps = 16,7 ms ao todo)
const op={caps:[],semente:7,segundos:8};
for(let a=process.argv.slice(2),i=0;i<a.length;i++){const n=Number(a[i+1]);
  if(a[i]==='--cap'&&n>=1&&n<=4)op.caps.push(n);else if(a[i]==='--semente'&&n>0)op.semente=n;else if(a[i]==='--segundos'&&n>0)op.segundos=n;
  else{console.error('uso: node ferramentas/testar.mjs [--cap 1..4] [--semente N] [--segundos N]');process.exit(2);}i++;}
if(!op.caps.length)op.caps=[1,2,3,4];

// ---------- saída ----------
let falhas=0,avisos=0,feitos=0;
const linha=(m,nome,det)=>console.log(`  ${m.padEnd(6)} ${nome}${det?'  ('+det+')':''}`);
const passou=(n,d)=>{feitos++;linha('ok',n,d);},falhou=(n,d)=>{feitos++;falhas++;linha('FALHA',n,d);},avisa=(n,d)=>{avisos++;linha('aviso',n,d);};
const confere=(n,erros,d)=>erros.length?falhou(n,erros.slice(0,3).join(' | ')+(erros.length>3?` | e mais ${erros.length-3}`:'')):passou(n,d);

// ---------- 1. arquivos, sem navegador ----------
function testaArquivos(){
  console.log('Arquivos');
  const js=readdirSync(join(JOGO,'js')).filter(f=>f.endsWith('.js')).sort(),ruins=[];
  for(const f of js)try{new vm.Script(readFileSync(join(JOGO,'js',f),'utf8'),{filename:f});}catch(e){ruins.push(`${(e.stack||'').split('\n')[0]}: ${e.message}`);}
  confere('sintaxe',ruins,js.length+' arquivos');
  // os scripts dividem o mesmo espaço de nomes: função repetida apaga a outra sem dar erro
  const donos=new Map(),rep2=[];for(const f of js)for(const m of readFileSync(join(JOGO,'js',f),'utf8').matchAll(/^(?:async )?(?:function\*?|class|const|let|var)\s+(\w+)/gm)){const d=donos.get(m[1]);if(d&&d!==f)rep2.push(`${m[1]} em ${d} e ${f}`);donos.set(m[1],f);}
  confere('nenhum nome repetido entre arquivos',rep2);
  const html=readFileSync(INDEX,'utf8').replace(/<!--[\s\S]*?-->/g,''),citados=[...html.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]);
  confere('scripts do index.html existem',citados.length?citados.filter(s=>!existsSync(join(JOGO,s))):['nenhum script encontrado'],citados.length+' scripts');
  const rep=citados.filter((s,i)=>citados.indexOf(s)!==i);if(rep.length)falhou('script repetido no index.html',rep.join(', '));
  const soltos=js.filter(f=>!citados.includes('js/'+f));if(soltos.length)avisa('arquivo fora do index.html',soltos.join(', '));
}

// ---------- 2. dentro da página ----------
// Entra antes dos scripts do jogo: relógio, sorteio e controle simulados.
function preparo(sem){
  let s=sem;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;
  const T=window.T={cb:null,agora:0,ms:[],msMonta:[],monta:0,erros:[],timers:[],pads:[null,null,null,null],usados:new Map(),rafReal:window.requestAnimationFrame.bind(window),onde:'carga'};
  window.requestAnimationFrame=f=>{T.cb=f;return 1;};
  const st=window.setTimeout.bind(window);T.espera=ms=>new Promise(r=>st(r,ms));
  window.setTimeout=(f,ms=0,...a)=>{T.timers.push({f:()=>f(...a),t:T.agora+ms});return T.timers.length;};
  Object.defineProperty(navigator,'getGamepads',{value:()=>T.pads,configurable:true});
  // todo recorte de folha de sprite fica anotado; recorte fora da imagem some da tela sem dar erro
  const d=CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage=function(...a){const i=a[0];if(a.length===9&&i instanceof HTMLImageElement){const k=i.src+'|'+a.slice(1,5);if(!T.usados.has(k)){T.usados.set(k,{i,r:a.slice(1,5),quem:T.onde});}}return d.apply(this,a);};
}
// Depois que o jogo carregou. Aqui os nomes soltos (pj, hist, inimigos...) são do jogo.
function ajudantes(){
  const T=window.T,CH=pj;
  T.falha=m=>{throw new Error('TESTE: '+m);};
  T.erro=(e,onde)=>{const pilha=(e?.stack||String(e)).split('\n'),l=(pilha.find(q=>/\/js\//.test(q))||'').match(/([\w-]+\.js:\d+)/)?.[1]||'?',m=`${e?.message||e} em ${l} [${onde}]`;if(!T.erros.some(q=>q.startsWith(`${e?.message||e} em ${l}`)))T.erros.push(m);};
  T.confereQuadro=()=>{for(const k of['x','z','vx','vz','hp'])if(!Number.isFinite(CH[k]))T.falha(`pj.${k} virou ${CH[k]}`);if(!Number.isFinite(cam.x+cam.y))T.falha('câmera virou NaN');
    const l=SPR.pajau[CH.anim];if(!l)T.falha(`animação "${CH.anim}" não existe em SPR.pajau`);if(!l[CH.q])T.falha(`quadro ${CH.anim}[${CH.q}] não existe (há ${l.length})`);};
  T.um=()=>{T.agora+=1000/60;const ja=T.timers.filter(t=>t.t<=T.agora);T.timers=T.timers.filter(t=>t.t>T.agora);
    const t0=performance.now();try{for(const t of ja)t.f();T.cb(T.agora);}catch(e){T.erro(e,T.onde);}if(hist.cap!==T.cap||menu.tela!==T.tela){T.cap=hist.cap;T.tela=menu.tela;T.monta=12;}(T.monta-->0?T.msMonta:T.ms).push([performance.now()-t0,T.onde]);
    try{T.confereQuadro();}catch(e){T.erro(e,T.onde);}};
  let n=0;const canal=new MessageChannel(),fila=[];canal.port1.onmessage=()=>fila.shift()();
  T.respira=()=>new Promise(r=>{fila.push(r);canal.port2.postMessage(0);});
  T.anda=async(s,cada)=>{for(let i=0,q=Math.round(s*60);i<q;i++){T.um();if(cada&&cada(i)===true)return true;if(++n%8===0)await T.respira();}return false;};
  T.ate=async(f,s,m)=>{if(f())return;if(!await T.anda(s,()=>!!f()))T.falha(m+` (esperei ${s} s de jogo)`);};
  T.tecla=(c,v)=>dispatchEvent(new KeyboardEvent(v?'keydown':'keyup',{code:c,bubbles:true,cancelable:true}));
  T.toca=async(c,s=.05)=>{T.tecla(c,true);await T.anda(s);T.tecla(c,false);await T.anda(.02);};
  T.solta=()=>{for(const c of['KeyA','KeyD','KeyW','KeyS','KeyC','KeyJ','KeyK','KeyL','KeyQ','KeyR','Space'])T.tecla(c,false);};
  T.vaiPara=c=>{T.solta();T.pads[0]=null;comeca(c===1?novoJogo:{2:continuaCap2,3:continuaCap3,4:continuaCap4}[c]);T.monta=12;if(hist.cap!==c)T.falha(`pedi o capítulo ${c} e abriu o ${hist.cap}`);};
  // lugar calmo: sem bicho, sem cena, Pajau no chão e com tudo recarregado
  T.calmo=async()=>{T.solta();inimigos.length=0;laminas.length=0;legendas.length=0;if(hist.cena==='cova')fechaAbertura();if(!hist.espada)Object.assign(hist,{espada:true,pano:true});
    Object.assign(hist,{trava:false,paz:false});await T.ate(()=>{legendas.length=0;inimigos.length=0;pj.hp=pj.hpMax;return hist.cena==='livre'&&pj.est==='livre'&&apoiado()&&!ultAtiva()&&iai.cd<=0&&!(pj.esqCd>0);},12,'Pajau não ficou livre para testar');
    pj.guarda=4;ult.cd=0;pj.imune=0;hist.paz=false;rato.usa=false;for(const k in fila)fila[k]=0;};
  T.alvo=(d=40)=>{const t=Object.keys(TIPOS).find(k=>k!=='boneco'&&!TIPOS[k].chefe),e=nasce(t,pj.x+d);Object.assign(e,{esp:99,hp:50});inimigos.push(e);return e;};
  T.sorteio=s=>()=>(s=(s*48271)%2147483647)/2147483647;

  // ---------- provas de mecânica: valem em qualquer capítulo ----------
  T.provas={
    async combo(){await T.calmo();const e=T.alvo(44),vistos=new Set();let i=0;pj.f=1;await T.anda(3.5,()=>{if(i++%6===0){T.tecla('KeyJ',true);T.tecla('KeyJ',false);}if(pj.est==='golpe'&&pj.combo>=0)vistos.add(pj.combo);e.esp=99;});
      if(vistos.size<GOLPES.length)T.falha(`só ${vistos.size} de ${GOLPES.length} golpes saíram`);if(!(e.hp<50))T.falha('os golpes não feriram o inimigo');await T.ate(()=>pj.est==='livre',4,'não voltou a ficar livre depois do combo');return vistos.size+' golpes';},
    async defesa(){await T.calmo();const e=T.alvo(36);pj.f=1;e.f=-1;T.tecla('KeyQ',true);await T.anda(.1);if(pj.est!=='defesa')T.falha('Q não abriu a defesa');const h=pj.hp;fereHeroi(-1,e);if(pj.hp<h)T.falha('tomou dano defendendo');T.tecla('KeyQ',false);
      await T.calmo();const b=T.alvo(36);fereHeroi(-1,b);if(pj.hp>=h)T.falha('sem defesa, o golpe não tirou vida');await T.ate(()=>pj.est==='livre',2,'não se recuperou do golpe');},
    async saques(){await T.calmo();const e=T.alvo(120);pj.f=1;let onda=0,maior=-1,i=0;await T.anda(4,()=>{if(i++%5===0){T.tecla('KeyK',true);T.tecla('KeyK',false);}onda=Math.max(onda,laminas.length);if(pj.est==='iaido')maior=Math.max(maior,iai.i);e.esp=99;});
      if(!onda)T.falha('K não lançou onda');if(maior<SAQUES.length-1)T.falha(`só ${maior+1} de ${SAQUES.length} saques saíram`);await T.ate(()=>!['iaido','finda'].includes(pj.est),4,'ficou preso no saque');return maior+1+' saques';},
    async teleporte(){await T.calmo();const lado=pj.x>(margem.a+margem.b)/2?'KeyA':'KeyD',x=pj.x;let sumiu=false;T.tecla(lado,true);T.tecla('KeyL',true);await T.anda(.25,()=>{if(pj.est==='esquiva')sumiu=true;});T.tecla('KeyL',false);T.tecla(lado,false);
      if(!sumiu)T.falha('L não teleportou');if(Math.abs(pj.x-x)<TELE.dist*.7)T.falha(`andou só ${Math.abs(pj.x-x)|0} px`);await T.ate(()=>pj.est==='livre',1,'não reapareceu');return Math.abs(pj.x-x).toFixed()+' px';},
    async R(){await T.calmo();T.alvo(90);pj.f=1;T.tecla('KeyR',true);await T.anda(.8);if(!ultAtiva())T.falha('segurar R não carregou');T.tecla('KeyR',false);await T.anda(.1);if(!ultAtiva())T.falha('soltar R cancelou em vez de executar');let t=0;
      await T.ate(()=>{t+=1/60;return !ultAtiva();},20,'o R não terminou');await T.ate(()=>pj.est==='livre'&&hist.cena==='livre',4,'não voltou o controle depois do R');if(!(ult.cd>0))T.falha('o R não entrou em recarga');return t.toFixed(1)+' s';},
    async pausa(){await T.calmo();T.tecla('KeyD',true);await T.anda(.1);T.tecla('Escape',true);T.tecla('Escape',false);await T.anda(.1);if(!pausado())T.falha('Esc não pausou');const a=[pj.x,pj.z,pj.t,hist.t].join();await T.anda(1);if([pj.x,pj.z,pj.t,hist.t].join()!==a)T.falha('o mundo andou com o jogo pausado');T.tecla('KeyD',false);
      await T.anda(.2);T.tecla('Escape',true);T.tecla('Escape',false);await T.anda(.2);if(pausado()||menu.tela)T.falha('Esc não voltou ao jogo');const h=hist.t;await T.anda(.2);if(hist.t===h)T.falha('o jogo continuou parado');},
    async 'morte e volta'(){await T.calmo();const c=hist.cap;pj.hp=1;fereHeroi(-1);if(pj.est!=='morto')T.falha('com 1 de vida o golpe não matou');await T.ate(()=>pj.est!=='morto',6,'não voltou da morte');if(pj.hp!==pj.hpMax)T.falha('voltou sem a vida cheia');if(hist.cap!==c||pj.x<margem.a||pj.x>margem.b)T.falha('voltou fora do capítulo');await T.anda(.5);if(pj.hp<=0)T.falha('voltou e morreu na hora');},
    // um controle de mentira. Os botões saem de BOTOES (controle.js), para o teste seguir o mapa do jogo
    async controle(){await T.calmo();const b=Array.from({length:17},()=>({pressed:false,value:0})),p=T.pads[0]={connected:true,index:0,id:'Controle de teste (Vendor: 045e)',mapping:'standard',axes:[0,0,0,0],buttons:b,vibrationActuator:{playEffect:()=>Promise.resolve()}};
      const qual=a=>{const i=Object.keys(BOTOES).find(k=>BOTOES[k]===a);if(i===undefined)T.falha('nenhum botão faz '+a);return+i;},poe=(i,v)=>Object.assign(b[i],{pressed:v,value:+v}),aperta=async(a,s,ve,m)=>{const i=qual(a);let viu=false;poe(i,true);await T.anda(s,()=>{if(ve())viu=true;});poe(i,false);await T.anda(.1,()=>{if(ve())viu=true;});if(!viu)T.falha(m);};
      try{const lado=pj.x>(margem.a+margem.b)/2?-1:1,x=pj.x;p.axes[0]=lado;await T.anda(.6);p.axes[0]=0;if((pj.x-x)*lado<20)T.falha('o analógico não moveu o Pajau');await T.calmo();
        await aperta('Space',.1,()=>pj.z>4,'o botão de pular não pulou');await T.calmo();await aperta('Mouse0',.1,()=>pj.est==='golpe','o botão de combo não atacou');await T.calmo();
        await aperta('Mouse2',.1,()=>pj.est==='iaido','o botão de saque não sacou');await T.calmo();await aperta('KeyQ',.15,()=>pj.est==='defesa','o botão de defesa não defendeu');await T.calmo();
        await aperta('ShiftLeft',.1,()=>pj.est==='esquiva','o botão de teleporte não teleportou');await T.calmo();await aperta('KeyR',.4,()=>ultAtiva(),'o gatilho do R não carregou');await T.ate(()=>!ultAtiva(),20,'o R do controle não terminou');await T.calmo();
        await aperta('Escape',.05,()=>pausado(),'START não pausou');await T.anda(.3);await aperta('Escape',.05,()=>!pausado(),'START não voltou ao jogo');await T.anda(.2);
        T.pads[0]=null;await T.anda(.1);if(!pausado())T.falha('desligar o controle no meio do jogo não pausou');fechaMenu();await T.anda(.1);}finally{T.pads[0]=null;if(menu.tela)fechaMenu();}},
  };

  // ---------- comandos aleatórios, com semente ----------
  T.dedos=s=>{const r=T.sorteio(s),q=['KeyD','KeyD','KeyD','KeyA','Space','KeyJ','KeyJ','KeyJ','KeyK','KeyK','KeyL','KeyQ','KeyR','KeyS','KeyW','KeyC','KeyH'],ate={};let prox=0,t=0;
    return()=>{t+=1/60;for(const c in ate)if(ate[c]<t){T.tecla(c,false);delete ate[c];}if(t>prox){prox=t+.03+r()*.22;const c=q[r()*q.length|0];if(!ate[c]){T.tecla(c,true);ate[c]=t+(c==='KeyD'||c==='KeyA'?.3+r()*1.6:c==='KeyR'?.2+r()*2:.04+r()*.3);}}};};
  T.aleatorio=async(c,s,seg,nome)=>{let mortes=0,x0=pj.x,x1=pj.x,morto=false;const f=T.dedos(s);await T.anda(seg,()=>{f();if(menu.tela){T.solta();fechaMenu();}x0=Math.min(x0,pj.x);x1=Math.max(x1,pj.x);const m=pj.est==='morto';if(m&&!morto)mortes++;morto=m;});T.solta();return{mortes,x0,x1};};
  T.passeio=async(c,s,seg)=>{let mortes=0;const n=5;for(let i=0;i<n;i++){T.vaiPara(c);if(i||c>1){if(hist.cena==='cova')fechaAbertura();if(c===1&&i)Object.assign(hist,{espada:true,pano:true,igreja:i>2});if(c===3&&i>2)Object.assign(hist,{banho:true,chefe:'vencido'});      /* abre a estrada depois da queda-d'água */
      if(i){pj.x=margem.a+(margem.b-margem.a)*i/n;pj.z=0;}}
      T.onde=`capítulo ${c}, trecho ${i+1}, x≈${pj.x|0}`;mortes+=(await T.aleatorio(c,s+i*101,seg)).mortes;}return`${n} trechos de ${seg} s, ${mortes} mortes`;};
  // chefe: seja qual for, nasce por voltaAoChefe(), luta e tem de poder ser vencido
  T.chefao=async(c,s,seg)=>{T.vaiPara(c);if(c===1){fechaAbertura();Object.assign(hist,{espada:true,pano:true,igreja:true});}for(const e of[...inimigos])inimigos.splice(inimigos.indexOf(e),1);
    hist.banho=true;                                // no capítulo 3 a queda-d'água fica fechada até o banho
    hist.chefe='luta';pj.x=pontoDeVolta();voltaAoChefe();if(hist.chefe!=='luta'||!chefe.e)T.falha('voltaAoChefe() não começou a luta');const nome=chefe.e.tipo;T.onde=`capítulo ${c}, chefe ${nome}`;
    const r=await T.aleatorio(c,s+977,seg);T.solta();
    // agora vence: Pajau vai atrás dele sem morrer, e o chefe apanha toda vez que as regras dele deixam
    let f=0;await T.ate(()=>{pj.hp=Math.max(pj.hp,pj.hpMax);if(pj.est==='morto')pj.est='livre';if(menu.tela)fechaMenu();const luta=hist.chefe==='luta'&&chefe.e,d=luta?chefe.e.x-pj.x:0;T.tecla('KeyD',d>40);T.tecla('KeyA',d<-40);if(luta&&++f%20===0&&!ultAtiva())fere(chefe.e,{dano:4,dir:1,forca:1});return hist.chefe==='vencido';},240,`${nome} não chegou a ser vencido (parou em "${hist.chefe}")`);
    await T.anda(4);return`${nome}, vencido em ${(f/60).toFixed()} s, ${r.mortes} mortes antes`;};
  T.abertura=async()=>{T.vaiPara(1);T.onde='abertura';if(hist.cena!=='cova')T.falha('o jogo não começou na abertura');T.tecla('KeyD',true);await T.ate(()=>hist.cena!=='cova',150,'a abertura não terminou');await T.ate(()=>hist.espada&&hist.cena==='livre',60,'não pegou a espada andando para a direita');T.tecla('KeyD',false);
    T.vaiPara(1);await T.anda(.8);await T.toca('Space');await T.toca('Space');await T.anda(.1);if(hist.cena==='cova')T.falha('dois toques não pularam a abertura');};
  // fim do capítulo, nota, salvamento. O recarregamento da página é feito por fora
  T.fim=async c=>{T.vaiPara(c);T.onde=`fim do capítulo ${c}`;await T.calmo();pj.hpMax+=1;pj.hp=pj.hpMax;const hp=pj.hpMax;entraNaBruma(1);await T.ate(()=>hist.cena==='fim'&&menu.tela==='fim',20,'o menu de fim de capítulo não abriu');
    const a=leSalvo();if(!a||a.cap<Math.min(4,c+1))T.falha('não salvou o avanço');if(!a.melhor?.[c])T.falha('não salvou a nota');await T.anda(.3);T.tecla('Enter',true);T.tecla('Enter',false);await T.anda(.5);if(menu.tela)T.falha('Enter não seguiu do menu de fim');if(c<4&&hist.cap!==c+1)T.falha(`devia abrir o capítulo ${c+1} e abriu o ${hist.cap}`);return{hp:c<4?hp:0};};
  T.recarga=async(c,hp)=>{T.onde='recarga';const a=leSalvo();if(!a)T.falha('o progresso sumiu ao recarregar');if(!temSalvo()||TELAS.titulo().length<2)T.falha('o título não oferece continuar');if(menu.tela!=='titulo')T.falha('não abriu no título');await T.anda(.5);const n=Math.min(4,c+1);T.tecla('Enter',true);T.tecla('Enter',false);await T.anda(.5);if(!jogo.comecou)T.falha('Enter no título não começou');if(hist.cap!==n)T.falha(`continuar devia abrir o capítulo ${n} e abriu o ${hist.cap}`);if(hp&&pj.hpMax!==hp)T.falha(`vida máxima salva era ${hp} e voltou ${pj.hpMax}`);await T.anda(1);};

  // ---------- quadros ----------
  // [nome, quadro] escritos no código têm de existir em alguma folha
  T.quadrosNoCodigo=async fontes=>{const ruins=[];let n=0;const tem=a=>Object.values(SPR).filter(s=>s[a]).map(s=>s[a].length);
    for(const[f,src]of fontes)for(const m of src.matchAll(/\['([A-Z][A-Za-z0-9 ]*)',(\d+)\]/g)){if(!(m[1]in LINHAS)&&!(m[1]in LINLOBO))continue;n++;const q=tem(m[1]);if(!q.length)ruins.push(`${f}: ${m[1]} não tem quadros em SPR`);else if(!q.some(l=>+m[2]<l))ruins.push(`${f}: ${m[1]}[${m[2]}] passa do último quadro (${Math.max(...q)-1})`);}
    for(const[f,src]of fontes)for(const m of src.matchAll(/(?:\ba|corpo|anim)\s*[:=]\s*'([A-Z][A-Za-z0-9 ]*)'(?!\s*\+)/g)){n++;if(!tem(m[1]).length)ruins.push(`${f}: animação ${m[1]} não existe em SPR`);}
    return{ruins:[...new Set(ruins)],n};};
  // cada quadro de SPR é desenhado de verdade; o recorte anotado em drawImage diz onde ele cai na folha
  T.quadrosNaFolha=()=>{const ruins=[];let n=0;const[,q]=novo(8,8),guarda=hist.espada;
    for(const nome in SPR)for(const an in SPR[nome]){for(let i=0;i<SPR[nome][an].length;i++)for(const esp of nome==='pajau'?[true,false]:[true]){n++;hist.espada=esp;T.onde=`${nome}${esp?'':' sem espada'} ${an}[${i}]`;desenhaQuadro(nome,an,i,0,0,1,q);}}      /* sem linha na tabela, o recorte sai NaN e é acusado */
    hist.espada=guarda;return{ruins,n};};
  T.recortes=()=>{const ruins=[],px=new Map();for(const{i,r,quem}of T.usados.values()){const[x,y,w,h]=r,f=i.src.split('/').pop();if(!i.naturalWidth){ruins.push(f+' não carregou');continue;}if(!r.every(Number.isFinite)||x<0||y<0||x+w>i.naturalWidth||y+h>i.naturalHeight){ruins.push(`${quem}: recorte ${r} fora de ${f} (${i.naturalWidth}x${i.naturalHeight})`);continue;}
      if(!px.has(i)){const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(i,0,0);px.set(i,q);}
      const d=px.get(i).getImageData(x,y,w,h).data;let cheio=false;for(let k=3;k<d.length;k+=4)if(d[k]){cheio=true;break;}if(!cheio)ruins.push(`${quem}: quadro vazio em ${f}`);}T.usados.clear();return ruins;};
  // os primeiros quadros de um capítulo montam o cenário uma vez só: entram à parte
  T.tempos=()=>{const m=T.ms.splice(0),mm=T.msMonta.splice(0);let s=0,p=[0,''];const por={};for(const q of m){s+=q[0];if(q[0]>p[0])p=q;const g=por[q[1]]??=[0,0];g[0]+=q[0];g[1]++;}const o=m.map(q=>q[0]).sort((a,b)=>a-b),lento=Object.entries(por).filter(([,g])=>g[1]>120).map(([k,g])=>[k,g[0]/g[1]]).sort((a,b)=>b[1]-a[1])[0]||['',0];
    return{n:m.length,media:s/(m.length||1),p99:o[o.length*.99|0]||0,pior:p[0],onde:p[1],lento,monta:Math.max(0,...mm.map(q=>q[0]))};};
}

// ---------- 3. Chrome ----------
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function abreChrome(){
  const perfil=mkdtempSync(join(tmpdir(),'pajau-teste-')),chrome=spawn(process.env.CHROME||'google-chrome',['--headless=new','--remote-debugging-port=0',`--user-data-dir=${perfil}`,'--window-size=1280,720','--hide-scrollbars','--mute-audio','--no-first-run','--disable-background-networking','--disable-component-update','--disable-sync','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required','about:blank'],{stdio:['ignore','ignore','pipe']});
  const fecha=async()=>{if(chrome.exitCode===null&&chrome.pid){const fim=new Promise(r=>chrome.once('exit',r));chrome.kill();await Promise.race([fim,sleep(3000)]);if(chrome.exitCode===null)chrome.kill('SIGKILL');}try{rmSync(perfil,{recursive:true,force:true,maxRetries:5,retryDelay:200});}catch{}};
  try{
    const porta=await new Promise((ok,no)=>{let b='';chrome.on('error',e=>no(new Error('Chrome não abriu ('+e.message+'). Aponte o executável na variável CHROME.')));chrome.stderr.on('data',d=>{b+=d;const m=b.match(/127\.0\.0\.1:(\d+)/);if(m)ok(m[1]);});setTimeout(()=>no(new Error('Chrome não respondeu: '+b.slice(-300))),20000).unref();});
    const pag=(await(await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(t=>t.type==='page'),ws=new WebSocket(pag.webSocketDebuggerUrl);await new Promise((r,n)=>{ws.onopen=r;ws.onerror=()=>n(new Error('sem conexão com o Chrome'));});
    let id=0;const espera=new Map(),erros=[],anota=t=>{if(!erros.includes(t))erros.push(t);};
    ws.onmessage=e=>{const m=JSON.parse(e.data),p=m.params;if(m.id){espera.get(m.id)?.(m.result||{erro:m.error});espera.delete(m.id);}
      else if(m.method==='Runtime.exceptionThrown'){const d=p.exceptionDetails;anota(`${(d.exception?.description||d.text).split('\n')[0]} (${(d.url||'').split('/').pop()}:${d.lineNumber+1})`);}
      else if(m.method==='Runtime.consoleAPICalled'&&p.type==='error')anota('console: '+p.args.map(a=>a.value??a.description).join(' '));
      else if(m.method==='Log.entryAdded'&&p.entry.level==='error')anota(p.entry.text+' '+(p.entry.url||'').split('/').slice(-2).join('/'));};
    const manda=(method,params={},max=60000)=>new Promise((r,n)=>{const i=++id,t=setTimeout(()=>{espera.delete(i);n(new Error('TRAVOU: sem resposta em '+max/1000+' s'));},max);espera.set(i,v=>{clearTimeout(t);r(v);});ws.send(JSON.stringify({id:i,method,params}));});
    const js=async(expression,max=120000)=>{const r=await manda('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true},max);if(r.erro)throw new Error(r.erro.message);if(r.exceptionDetails)throw new Error((r.exceptionDetails.exception?.description||r.exceptionDetails.text).split('\n').slice(0,2).join(' ').replace(/^Error: TESTE: /,'').replace(/ +at .*$/,''));return r.result?.value;};
    return{manda,js,erros,fecha:async()=>{ws.close();await fecha();}};
  }catch(e){await fecha();throw e;}
}

async function testaJogo(){
  const C=await abreChrome(),{manda,js,erros}=C,tira=()=>erros.splice(0);
  process.once('SIGINT',async()=>{await C.fecha();process.exit(130);});
  try{
    for(const d of['Runtime','Page','Log'])await manda(d+'.enable');
    await manda('Emulation.setDeviceMetricsOverride',{width:1280,height:720,deviceScaleFactor:1,mobile:false});
    await manda('Page.addScriptToEvaluateOnNewDocument',{source:`(${preparo})(${op.semente})`});
    const carrega=async(recarrega=false)=>{if(recarrega){await js('window.T.velha=true');await manda('Page.reload');}else await manda('Page.navigate',{url:pathToFileURL(INDEX).href});
      for(let i=0;;i++){await sleep(100);const ok=await js(`!window.T?.velha&&document.readyState==='complete'&&typeof prontos!=='undefined'&&prontos===totalImg&&!!T.cb`).catch(()=>false);if(ok)break;if(i>600)throw new Error('o jogo não terminou de carregar');}await js(`(${ajudantes})()`);};
    // uma prova: junta o que ela mesma acusou com os erros de JS que apareceram no caminho
    const prova=async(nome,expr,max=240000)=>{let r,ruim=[];try{r=await js(expr,max);}catch(e){ruim.push(e.message);if(e.message.startsWith('TRAVOU'))throw Object.assign(e,{prova:nome});}ruim.push(...tira(),...await js('T.erros.splice(0)'));confere(nome,ruim,typeof r==='string'?r:'');return r;};

    console.log('\nCarga e quadros');
    try{await carrega();}catch(e){falhou('o jogo carrega',[e.message,...tira()].join(' | '));return;}
    confere('o jogo carrega sem erro',tira());
    const fontes=readdirSync(join(JOGO,'js')).filter(f=>f.endsWith('.js')&&f!=='sprites-dados.js').map(f=>[f,readFileSync(join(JOGO,'js',f),'utf8')]);
    let q=await js(`T.quadrosNoCodigo(${JSON.stringify(fontes)})`);confere('quadros citados no código existem',q.ruins,q.n+' citações');
    q=await js('T.quadrosNaFolha()');confere('quadros de SPR têm linha e desenho na folha',[...q.ruins,...await js('T.recortes()')],q.n+' quadros');
    await js(`T.onde='título';T.anda(1)`);
    await manda('Input.dispatchKeyEvent',{type:'rawKeyDown',code:'Enter',key:'Enter'});await manda('Input.dispatchKeyEvent',{type:'keyUp',code:'Enter',key:'Enter'});      // tecla de verdade, pelo navegador
    await prova('título: Enter começa o jogo',`(async()=>{await T.anda(.3);if(!jogo.comecou||hist.cap!==1)T.falha('não começou');})()`);

    const nomes=await js('Object.keys(T.provas)');
    for(const c of op.caps){
      console.log('\nCapítulo '+c);await js('T.ms.length=T.msMonta.length=0;localStorage.clear()');
      if(c===1)await prova('abertura inteira, espada e pular','T.abertura()');
      for(const n of nomes)await prova(n,`(async()=>{T.onde='capítulo ${c}, ${n}';T.vaiPara(${c});return T.provas[${JSON.stringify(n)}]();})()`);
      await prova('comandos aleatórios',`T.passeio(${c},${op.semente*1000+c},${op.segundos})`);
      await prova('chefe: luta e vitória',`T.chefao(${c},${op.semente*1000+c},${op.segundos})`);
      const f=await prova('fim, salvamento e menu',`T.fim(${c})`);
      const usados=await js('T.recortes()');confere('quadros desenhados existem na folha',usados);
      const t=await js('T.tempos()'),txt=`média ${t.media.toFixed(1)} ms, 99% até ${t.p99.toFixed(1)}, pior ${t.pior.toFixed(1)} em "${t.onde}"; trecho mais pesado: "${t.lento[0]}", média ${t.lento[1].toFixed(1)}; montar o cenário: até ${t.monta.toFixed()} ms`;
      if(t.media>LIMITE.media||t.pior>LIMITE.pior)avisa('tempo por quadro',txt+(loadavg()[0]>cpus().length?'. Máquina ocupada: repita com ela livre':''));else passou('tempo por quadro',txt);
      await carrega(true);tira();await prova('recarregar e continuar',`T.recarga(${c},${f?.hp||0})`);
    }
  }catch(e){falhou(e.prova||'teste interrompido',e.message);}
  finally{await C.fecha();}
}

const t0=Date.now();
console.log(`Pajau: testes (semente ${op.semente}, capítulo ${op.caps.join(', ')})\n`);
testaArquivos();
try{await testaJogo();}catch(e){console.error('\nNão deu para testar: '+e.message);process.exit(2);}
console.log(`\n${falhas?'FALHOU':'PASSOU'}: ${feitos-falhas} de ${feitos} provas, ${falhas} falha(s), ${avisos} aviso(s), ${((Date.now()-t0)/1000).toFixed()} s`);
process.exit(falhas?1:0);
