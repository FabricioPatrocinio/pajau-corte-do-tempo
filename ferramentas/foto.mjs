// Joga um protótipo no Chrome headless e tira fotos. Sem dependências (Node 22+, Google Chrome).
// Uso: node ferramentas/foto.mjs <arquivo.html> <pasta-saida> "<roteiro>"
// Roteiro, comandos separados por ';':
//   w500            espera 500 ms        d:KeyD / u:KeyD   aperta / solta tecla
//   k:Space         toca a tecla         m:960,400         move o mouse (janela 1280x720)
//   c:900,400       clique esquerdo      r:900,400         clique direito
//   s:nome          salva nome.png       e:<js>            executa JS e imprime o resultado
//   j:arquivo.js    executa um arquivo JS na página (use quando o código tiver ';')
import {spawn} from 'node:child_process';
import {mkdtempSync,readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const [file,out,script='w1500;s:inicio']=process.argv.slice(2);
if(!file||!out){console.error('uso: node ferramentas/foto.mjs <html> <saida> "<roteiro>"');process.exit(2);}
mkdirSync(out,{recursive:true});
const [path,hash='']=file.split('#'),perfil=mkdtempSync(join(tmpdir(),'pajau-'));
const chrome=spawn(process.env.CHROME||'google-chrome',['--headless=new','--remote-debugging-port=0',`--user-data-dir=${perfil}`,'--window-size=1280,720','--hide-scrollbars','--mute-audio',...(process.env.GL?['--use-angle='+process.env.GL,'--enable-unsafe-swiftshader','--ignore-gpu-blocklist']:[]),'--no-first-run','--allow-file-access-from-files','about:blank'],{stdio:['ignore','ignore','pipe']});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let erros=0;const vistos=new Set();
try{
  const port=await new Promise((ok,no)=>{let b='';chrome.stderr.on('data',d=>{b+=d;const m=b.match(/127\.0\.0\.1:(\d+)/);if(m)ok(m[1]);});setTimeout(()=>no(new Error('Chrome não abriu: '+b)),15000);});
  const page=(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.type==='page');
  const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const wait=new Map();
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){wait.get(m.id)?.(m.result||m);wait.delete(m.id);}
    if(m.method==='Runtime.exceptionThrown'){erros++;const d=m.params.exceptionDetails,t=(d.exception?.description||d.text).split('\n').slice(0,2).join(' ')+` (${(d.url||'').split('/').pop()}:${d.lineNumber+1})`;if(!vistos.has(t)){vistos.add(t);console.log('ERRO JS:',t);}}   /* cada erro uma vez só */};
  const send=(method,params={})=>new Promise(r=>{wait.set(++id,r);ws.send(JSON.stringify({id,method,params}));});
  await send('Runtime.enable');await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride',{width:1280,height:720,deviceScaleFactor:1,mobile:false});
  await send('Page.navigate',{url:pathToFileURL(resolve(path)).href+(hash?'#'+hash:'')});await sleep(400);
  const key=(type,code)=>send('Input.dispatchKeyEvent',{type,code,key:code==='Space'?' ':code.replace(/^Key/,'').toLowerCase()});
  const mouse=(type,a,button='none')=>{const [x,y]=a.split(',').map(Number);return send('Input.dispatchMouseEvent',{type,x,y,button,clickCount:type==='mouseMoved'?0:1});};
  for(const raw of script.split(';')){const c=raw.trim();if(!c)continue;const i=c.indexOf(':'),op=i<0?c[0]:c.slice(0,i),arg=i<0?c.slice(1):c.slice(i+1);
    if(op==='w')await sleep(+arg);
    else if(op==='d')await key('rawKeyDown',arg);else if(op==='u')await key('keyUp',arg);
    else if(op==='k'){await key('rawKeyDown',arg);await sleep(30);await key('keyUp',arg);}
    else if(op==='m')await mouse('mouseMoved',arg);
    else if(op==='c'||op==='r'){const b=op==='c'?'left':'right';await mouse('mousePressed',arg,b);await mouse('mouseReleased',arg,b);}
    else if(op==='e'){const r=await send('Runtime.evaluate',{expression:arg,returnByValue:true});console.log(JSON.stringify(r.result?.value??r.exceptionDetails?.exception?.description??null));}
    else if(op==='j'){const r=await send('Runtime.evaluate',{expression:readFileSync(arg,'utf8'),returnByValue:true});console.log(JSON.stringify(r.result?.value??null));}
    else if(op==='s'){const r=await send('Page.captureScreenshot',{format:'png'});writeFileSync(join(out,arg+'.png'),Buffer.from(r.data,'base64'));}
    else throw new Error('comando desconhecido: '+c);}
  ws.close();
}finally{chrome.kill();await sleep(300);try{rmSync(perfil,{recursive:true,force:true});}catch{}}
console.log(erros?`${erros} erro(s) de JS`:'sem erros de JS');process.exit(erros?1:0);
