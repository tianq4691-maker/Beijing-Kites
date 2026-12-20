(()=>{
const list=[['074','十福燕'],['029','耄耋富贵'],['058','蛱蝶寻芳']];
const get=id=>document.getElementById(id);
const a=get('plate'),label=get('legend'),wait=get('windwait'),cover=get('home-cover');
let current=0,index=0,revision=0;
const base=a.querySelector('img').src;
function turn(by){
 index=(index+by+3)%3;
 const token=++revision,[id,title]=list[index],im=new Image();
 im.alt=title+'工坊场景示意，点击查看原图';
 wait.hidden=false;
 im.onload=()=>{
 if(token!==revision)return;
 current=index;
 const old=a.lastElementChild;
 a.append(im);
 im.className='revealed';
 setTimeout(()=>old.remove(),700);
 a.href=label.href=window.Jingyuan.link('workshop','work/AT-P'+id);
 label.textContent=title+'　·　查看原图 ↗';
 get('folio').textContent='0'+(index+1);
 wait.hidden=true
 };
 im.onerror=()=>{if(token===revision){wait.hidden=true;index=current;label.textContent=list[current][1]+' · 切换失败，请重试'}};
 im.src=new URL('scene'+id+'.webp',base);
}
cover.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>turn(Number(b.dataset.turn)));
cover.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}});
const entry=cover.querySelector('[href="#map"]');
entry.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 e.preventDefault();
 cover.classList.add('entering');
 setTimeout(()=>{location.hash='map';cover.classList.remove('entering')},340)
});
})();
