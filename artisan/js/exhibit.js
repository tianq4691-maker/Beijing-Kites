(()=>{
 const plates=[['耄耋富贵',29],['蛱蝶寻芳',63],['黑锅底',33]].map(([title,n])=>({title,n,source:'《曹雪芹扎燕风筝图谱考工志》',property:'据图谱去底',grade:'C（据素材题名）',src:'assets/images/p'+n+'.webp'}));
 const $=s=>document.querySelector('.artisan-root '+s), img=$('#feature'), modal=$('dialog');
 let index=0;
 $('#plates').innerHTML=plates.map((p,i)=>'<button role="tab" id="artisan-tab-'+(i+1)+'" aria-controls="inspect"><img alt="" src="'+p.src+'"><span>'+p.title+'</span></button>').join('');
 const thumbs=Array.from($('#plates').children);
 function select(n){
  index=(n+plates.length)%plates.length;
  const p=plates[index];
  img.src=p.src;img.alt=p.title+'局部';
  img.dataset.plate=p.n;
  $('#caption').innerHTML='<span class="artisan-plate-count">图版 0'+(index+1)+' / 03</span>图谱局部 · '+p.title+' · 据《考工志》图版';
  const holder=$('#plates').parentElement;holder.querySelector('.jy-plate')?.remove();
  window.Jingyuan.star(holder,'artisan','图谱 · '+p.title,'index.html?plate='+index,'图谱').classList.add('jy-plate');
  $('#inspect').setAttribute('aria-labelledby',thumbs[index].id);
  $('#count').textContent='0'+(index+1)+'  ──  03';
  thumbs.forEach((button,i)=>{button.setAttribute('aria-selected',i===index);button.tabIndex=i===index?0:-1});
  if(n!==0&&!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.5},{opacity:1}],{duration:260});
 }
 thumbs.forEach((b,i)=>b.onclick=()=>{select(i);if($('#inspect').getBoundingClientRect().bottom<120)$('#inspect').scrollIntoView({block:'center'})});
 $('#prev').onclick=()=>select(index-1);
 $('#next').onclick=()=>select(index+1);
 $('#exhibit').addEventListener('keydown',e=>{
  if(!e.target.closest('.artisan-banner,#plates'))return;
  const targets={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:plates.length-1};
  if(!Object.hasOwn(targets,e.key))return;
  e.preventDefault();select(targets[e.key]);
  if(e.target.closest('#plates'))thumbs[index].focus();
 });
 let start,swiped=false;
 const inspect=$('#inspect');
 inspect.addEventListener('touchstart',e=>{start=e.touches[0];swiped=false},{passive:true});
 inspect.addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){swiped=true;select(index+(dx<0?1:-1));setTimeout(()=>swiped=false,400)}
 },{passive:true});
 inspect.onclick=()=>{
  if(swiped)return;
  const p=plates[index];
  $('#panel').innerHTML='<img src="'+p.src+'" alt="'+p.title+'完整去底图"><small>《'+p.title+'》 · '+p.source+' · 图版'+'一二三'[index]+'<br>图像性质：'+p.property+'。证据等级 '+p.grade+'。</small>';
  modal.showModal();modal.scrollTop=0;
 };
 modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
 select(Number(new URLSearchParams(location.search).get("plate"))||0);
})();


