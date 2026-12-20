(()=>{
const plates=[['074','十福燕','小燕'],['029','耄耋富贵','肥燕'],['058','蛱蝶寻芳','比翼燕']];
const plate=document.querySelector('#plate'),legend=document.querySelector('#legend'),wait=document.querySelector('#windwait');
let selected=0,revision=0;
document.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>{
 const token=++revision;
 selected=(selected+Number(b.dataset.turn)+3)%3;
 const [id,title,shape]=plates[selected],im=new Image();
 im.alt=title+'，费保龄绘';
 wait.hidden=false;
 im.onload=()=>{
 if(revision!==token)return;
 plate.replaceChildren(im);
 plate.href=legend.href=window.Jingyuan.link('workshop','work/AT-P'+id);
 legend.textContent=title+'　·　'+shape+'　　费保龄 绘 ↗';
 document.getElementById('folio').textContent='0'+(selected+1);
 wait.hidden=true;
 };
 im.onerror=()=>{if(revision===token){wait.hidden=true;legend.textContent='未能载入，请重新切换'}};
 im.src=new URL('k'+id+'.webp',plate.querySelector('img').src);
});
})();
