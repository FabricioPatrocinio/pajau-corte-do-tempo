// Teste do modelo novo na cena do jogo. Precisa de window.P4 (lista de imagens de PNGS, em escultura.js). Uso em docs/15-pajau-3d.md
{const im=P4.map(u=>{const i=new Image();i.src=u;return i;});
window.TESTE=()=>{hud.t=9;hist.dica=null;legendas.length=0;pj.imune=0;fx.treme=0;inimigos.length=0;const X=pj.x;desenha();const K=tela.width/LB;
 const poe=(i,x,e)=>{const m=im[i],k=K*e,X=x*K,Y=(chao(x+cam.x)-cam.y+1)*K;saida.fillStyle='rgba(7,5,12,.75)';saida.fillRect(X-13*K,Y,26*K,K);saida.drawImage(m,X-m.width*k/2,Y-m.height*k,m.width*k,m.height*k);};
 saida.imageSmoothingEnabled=false;poe(0,150,1);poe(1,225,.5);poe(3,300,.5);poe(2,390,.5);};'ok'}
