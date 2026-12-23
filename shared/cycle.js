(()=>{
const list=[['074','十福燕'],['029','耄耋富贵'],['058','蛱蝶寻芳']];
const get=id=>document.getElementById(id);
const a=get('plate'),label=get('legend'),wait=get('windwait'),cover=get('home-cover');
let current=0,index=0,revision=0;
const base=a.querySelector('img').src;
function turn(by,auto=false){
 index=(index+by+3)%3;
 const token=++revision,[id,title]=list[index],im=new Image();
 im.alt=title+'工坊场景示意，点击查看原图';
 if(!auto)wait.hidden=false;
 im.onload=()=>{
 if(token!==revision)return;
 current=index;
 const old=a.lastElementChild;
 a.append(im);
 im.className='revealed';
 setTimeout(()=>old.remove(),700);
 a.href=label.href=window.Jingyuan.link('workshop','work/AT-P'+id);
 label.textContent=title+'　·　查看原图';
 get('folio').textContent='0'+(index+1);
 wait.hidden=true
 };
 im.onerror=()=>{if(token===revision){wait.hidden=true;index=current;label.textContent=list[current][1]+' · 切换失败，请重试'}};
 im.src=new URL('scene'+id+'.webp',base);
}
cover.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>turn(Number(b.dataset.turn)));
cover.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}});

const toggle=get('cycle');
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true;
toggle.textContent=paused?'播放':'暂停';
label.setAttribute('aria-live','off');
toggle.onclick=()=>{paused=!paused;toggle.textContent=paused?'播放':'暂停'};
setInterval(()=>{if(!paused&&visible&&!(matchMedia('(hover:hover)').matches&&label.matches(':hover'))&&!document.hidden&&!cover.hidden&&index===current&&document.activeElement!==a&&document.activeElement!==label)turn(1,true)},6000);
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(cover);
})();
