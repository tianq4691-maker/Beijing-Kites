(()=>{
const base=new URL('../',document.currentScript.src), $=s=>document.querySelector(s);
const names={home:'京华鸢图',workshop:'纸上万象',artisan:'京城鸢匠',culture:'鸢起京华',collection:'鸢忆拾珍'};
const paths=['M2 5l6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15M16 6v15','M4 20q5 1 6-4L8 14Q4 14 4 20ZM8 14L19 3q3-1 2 2L10 16M15 21h7','M3 4q5-2 9 1 4-3 9-1v16q-5-2-9 1-4-3-9-1zM12 5v16M6 8l3 1M15 9l3-1','M2 19h20M5 19v-8h14v8M2 11Q9 9 12 4q3 5 10 7zM10 19v-4a2 2 0 014 0v4M12 2v2','M5 3h14v18l-7-5-7 5z'];
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[i]+'"/></svg>';
let page=document.body.dataset.page,keys=Object.keys(names);
const link=(k,id='')=>new URL(k+'/index.html'+(id?'#'+id:''),base).href;
const cards=[
['factory','home','琉璃厂','春天逛厂甸，抬头看看摊头的风筝。将街市上的纸鸢带回家之前，它先要经过哪些工序？','frame'],
['garden','home','大观园','从大观园里的纸鸢活动出发，循着曹雪芹与风筝的故事，认识今天传习这门手艺的人。','kong'],
['park','home','陶然亭','一只风筝飞上公园的天空，地上的人也成了风景的一部分。循着手里的线，看看北京人怎样过春天。','spring'],
['frame','workshop','扎骨架','迎风时，左右两翼要受力均衡。沿着沙燕中轴比较两边竹条的弧度，就能读懂骨架怎样撑起双翼。','paste'],
['paste','workshop','糊纸面','观察翅尖和燕尾的转折处。纸面沿着竹条收边，平面的纸便有了起伏的轮廓。','paint'],
['paint','workshop','绘燕纹','先找一找燕眼，再看双翅。首页插画把花卉安排在两侧翼面，远看是燕，近看还有花。','stamp'],
['melon','workshop','瓜蝶连绵','费保龄在这件作品中把瓜果与蝴蝶画到了一起。想看原作，可以打开中国美术馆的馆藏页面。','fei','https://www.namoc.cn/namoc/fengz/201304/3d9452c9b34d4622a8b4ace036dc366a.shtml'],
['ha','artisan','哈亦琦','从哈亦琦的传承人档案走进“风筝哈”。读一读他的学艺经历，再想想，一门手艺如何在家人之间传下去？','frame','https://www.ihchina.cn/ccr_detail/3232.html'],
['fei','artisan','费保龄','在费保龄的风筝上，瓜果、草虫都能入画。把人物档案与《瓜蝶连绵》放在一起读，能看到匠人怎样从日常生活里取材。','melon','https://www.ihchina.cn/ccr_detail/3233.html'],
['kong','artisan','孔令民','从孔令民的学艺经历，可以读到孔家与曹氏风筝的渊源。技艺的传递，也发生在一次次扎架和绘制之中。','garden','https://www.ihchina.cn/ccr_detail/3361/'],
['spring','culture','清明放鸢','《帝京岁时纪胜》记下了清明祭扫后放鸢的情景。把这段岁时记录与今天的公园放飞对照，看看人们在哪里迎接春天。','park'],
['fair','culture','厂甸春市','在琉璃厂一带，风筝既是手艺人的作品，也是人们赶集时带回家的春日玩物。','factory'],
['stamp','culture','方寸纸鸢','1980 年发行的 T.50《风筝》邮票里有雏燕、瘦燕、半瘦燕和比翼燕。看看四枚邮票，哪一只的翅膀最舒展？','paint','https://stampprint.chinapost.com.cn/ypc/report/1909/6067-1.html'],
['fly','culture','一线放飞','抬头看燕子，低头看线轴。地面的人一收一放，手心就能感到风的变化。你记得第一次放风筝的地方吗？','ha']];
const find=id=>cards.find(c=>c[0]===id);
const addr=id=>['frame','paste','paint'].includes(id)?link('workshop/make',({frame:'shape',paste:'paper',paint:'paint'})[id]):link(find(id)[1],id);
const key='jingyuan.cards.v1';let kept=new Set();
function read(){try{kept=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(find))}catch{}}
read();
document.body.insertAdjacentHTML('afterbegin','<header class="jy"><a class="brand" href="'+new URL('index.html',base)+'"><svg viewBox="0 0 52 48" aria-hidden="true"><path fill="currentColor" stroke="none" d="M26 7C19 6 12 17 1 4Q3 22 22 22L10 43 26 31 42 43 30 22Q49 22 51 4C40 17 33 6 26 7Z"/><path stroke="#fff5da" d="M6 11q20 18 40 0M17 35l9-14 9 14"/><circle cx="26" cy="12" r="3" fill="#fff5da"/></svg>北京纸鸢</a><nav>'+['home','culture','artisan','workshop'].map((k,i)=>'<a '+(page===k?'aria-current="page"':'')+' href="'+new URL('index.html#'+({home:'flat',culture:'customs',artisan:'masters',workshop:'craft'})[k],base).href+'"><small>'+['01 寻城','02 读俗','03 访匠','04 制鸢'][i]+'</small>'+names[k]+'</a>').join('')+'</nav><a class="book" href="'+link('collection')+'">'+icon(4)+'鸢忆拾珍 <span id="total"></span></a></header>');
const count=()=>$('#total').textContent=kept.size+' / 14';count();
window.addEventListener('pageshow',()=>{read();count()});
window.Jingyuan={link,collect(id){if(!find(id))return false;read();kept.add(id);count();try{localStorage.setItem(key,JSON.stringify([...kept]));return true}catch{return false}}};
const main=$('[data-demo]');if(!main)return;
function render(){
const onCover=page==='home'&&!find(location.hash.slice(1))&&location.hash!=='#map';
document.body.classList.toggle('cover',onCover);
let current=find(location.hash.slice(1)), group=cards.filter(c=>c[1]===page);
if(page==='collection'){
main.innerHTML='<section class="sheet"><small>北京纸鸢 · 记忆卡册</small><h1>鸢忆拾珍</h1><p>已收集 '+kept.size+' / 14 张。点击卡名回到对应专题，翻阅并收藏记忆。进度保存在当前浏览器。</p><div class="grid">'+cards.map(([id,k,n])=>'<a class="'+(kept.has(id)?'owned':'')+'" href="'+addr(id)+'">'+icon(keys.indexOf(k))+'<b>'+n+'</b><small>'+names[k]+' · '+(kept.has(id)?'已收藏':'去探索')+'</small></a>').join('')+'</div></section>';return}
if(page==='home'&&!current&&location.hash!=='#map'){
main.innerHTML='<section class="sky"><div class="copy"><small>北京风筝非遗数字记忆展</small><h1>京华鸢图<i>燕京</i></h1><p>一线牵起，满城春色。</p><a class="action" href="#map">'+icon(0)+'入城寻鸢</a></div></section><section class="doors">'+['纸鸢工坊与图鉴','匠人故事与传承','民俗与城市记忆'].map((t,i)=>'<a href="'+link(keys[i+1])+'">'+icon(i+1)+'<span><b>'+names[keys[i+1]]+'</b><small>'+t+'</small></span></a>').join('')+'</section>';return}
if(!current||current[1]!==page)current=group[0];
const [id,k,title,body,next,src]=current;
main.innerHTML='<section class="sheet"><small>'+['京城地点导览 · 示意图','工坊与作品','传承人档案','岁时与风物'][keys.indexOf(page)]+'</small><h1>'+names[page]+'</h1><div class="layout"><div class="list '+(page==='home'?'map':'')+'">'+group.map(([cid,,n])=>'<a href="#'+cid+'" '+(id===cid?'aria-current="true"':'')+'>'+n+'</a>').join('')+'</div><article><small>记忆卡片 · '+names[k]+'</small><h2>'+title+'</h2><p>'+body+'</p>'+(src?'<p><a target="_blank" rel="noopener" href="'+src+'">查阅原始资料</a></p>':'')+'<button class="action" id="save" aria-live="polite">'+(kept.has(id)?'已收入卡册':'收藏记忆卡')+'</button><hr><a href="'+addr(next)+'">关联阅读 · '+find(next)[2]+'</a></article></div></section>';
$('#save').onclick=e=>e.currentTarget.textContent=window.Jingyuan.collect(id)?'已收入卡册':'浏览器未允许保存';
}
// Only intercept the current shared demo pages. Remove a route when its independent module lands.
const routes=new Map(keys.filter(k=>k==='collection').map(k=>[new URL(link(k)).pathname,k]));

let last='';
function route(){
 if(last===location.href)return;
 last=location.href;
 page=routes.get(location.pathname)||page;
 document.body.dataset.page=page;
 document.title=names[page]+' · 北京纸鸢数字记忆展';
 document.querySelectorAll('.jy nav a,.jy .book').forEach(a=>{
 if(routes.get(a.pathname)===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 });
 render()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||a.target||a.hasAttribute('download')||a.origin!==base.origin||!routes.has(a.pathname)||base.protocol==='file:')return;
 e.preventDefault();
 if(a.href!==location.href){const same=a.pathname===location.pathname;history.pushState(null,'',a.href);route();if(!same||!a.hash||a.hash==='#map')window.scrollTo(0,0)}
});
route();
for(const ev of ['popstate','hashchange'])window.addEventListener(ev,route);
window.addEventListener('pageshow',e=>{if(e.persisted){read();count();last='';route()}});
window.addEventListener('storage',e=>{if(e.key===key){read();count();render()}});
})();
(()=>{
const Audio=window.AudioContext||window.webkitAudioContext;
if(!Audio)return;
const button=document.createElement('button');
button.className='ambient';
button.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4"/></svg>';
document.body.append(button);
let ctx,clock,muted=false,n=0;
try{muted=localStorage.getItem('jingyuan.muted')==='yes'}catch{}
function ring(){
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;
 o.frequency.value=[523.25,659.25,784,587.33,440,523.25,392,440][n++%8];
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.048,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+4);
 o.connect(g).connect(ctx.destination);o.start();o.stop(t+4)
}
function sync(){
 const playing=!muted&&!document.hidden&&ctx?.state==='running';
 button.setAttribute('aria-pressed',String(!!playing));
 button.title=playing?'关闭风铃':'播放风铃';button.setAttribute('aria-label',button.title);
 if(playing&&!clock){ring();clock=setInterval(ring,2150)}
 if(!playing){clearInterval(clock);clock=null}
}
function start(e){
 if(e&&button.contains(e.target))return;
 if(muted||document.hidden)return sync();
 try{if(!ctx){ctx=new Audio();ctx.onstatechange=sync}
 if(ctx.state!=='running')ctx.resume().then(sync).catch(sync)}catch{}
 sync()
}
button.onclick=()=>{
 muted=ctx?.state==='running'&&!muted;
 try{localStorage.setItem('jingyuan.muted',muted?'yes':'no')}catch{}
 if(muted){ctx.close();ctx=null;sync()}else start()
};
for(const ev of ['pointerdown','touchend','keydown','click'])document.addEventListener(ev,start,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){ctx?.suspend();sync()}else start()});
start()
})();


(()=>{
function clean(node){
 if(node.nodeType===3){
 if(!/[↗→⟶←]/u.test(node.data)||!node.parentElement?.closest('a,button')||node.parentElement.closest('svg,script,style'))return;
 const next=node.data.replace(/[ 　]*[↗→⟶]\s*$/u,'').replace(/^←\s+/u,'');
 if(next!==node.data&&next.trim())node.data=next;
 }else if(node.nodeType===1&&node.tagName!=='CANVAS'){
 const walk=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
 while(walk.nextNode())clean(walk.currentNode);
 }
}
function init(){
 clean(document.body);
 new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(clean))).observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* 随身舆图 */
(()=>{
 const map=new URL('index.html#map',new URL('../',document.currentScript.src));
 const tag=document.createElement('a');
 tag.id='jy-pocket-map';
 tag.href=map.href;tag.target='_blank';tag.rel='noopener';
 tag.title='打开京华互动地图（新标签页）';
 tag.setAttribute('aria-label',tag.title);
 tag.innerHTML='<svg aria-hidden="true" width="25" height="25" viewBox="0 0 26 26" stroke="currentColor" stroke-width="1.45" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M8 7 2 9v14l7-3 7 3 8-3V6l-5 2M9 15v5m7-5v8"/><path d="M17 6c0 3-4 7-4 7S9 9 9 6a4 4 0 1 1 8 0Z"/><circle cx="13" cy="6" r="1" fill="currentColor"/></svg><span>地图</span>';
 const css=document.createElement('style');
 css.textContent=`
 body #jy-pocket-map{position:fixed;z-index:49;right:0;touch-action:none;user-select:none;top:52%;transform:translateY(-50%);box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:46px;padding:13px 0 11px;padding-right:env(safe-area-inset-right);width:calc(46px + env(safe-area-inset-right));background:#873621;color:#fff1ce;border:1px solid #deaf76;border-right:0;border-radius:20px 0 0 20px;text-decoration:none;font:16px/1.35 "Songti SC",SimSun,serif;box-shadow:0 3px 14px #361c0c30;transition:width .24s,background .24s}
 #jy-pocket-map span{writing-mode:vertical-rl;letter-spacing:.2em}
 #jy-pocket-map svg{display:block;color:#ffdf9e}
 body #jy-pocket-map[hidden],body:has(#wsFly:not([hidden]),#wsLightbox:not([hidden]),dialog[open]) #jy-pocket-map{display:none}
 body #jy-pocket-map:focus-visible{outline:3px solid #ce8939;outline-offset:3px}
 @media(hover:hover){body #jy-pocket-map:hover{width:60px;background:#682713}}
 @media(max-width:760px){body #jy-pocket-map{width:36px;gap:4px;padding:9px 0 7px;font-size:14px;border-radius:14px 0 0 14px}#jy-pocket-map svg{width:21px;height:21px}body #jy-pocket-map:before{content:"";position:absolute;inset:0 0 0 -8px}}
 @media(max-height:440px){body #jy-pocket-map{top:56%;padding:7px 0;gap:2px}}
 @media(prefers-reduced-motion:reduce){body #jy-pocket-map{transition:none}}
 `;
 document.head.append(css);
 function mount(){
 const cover=document.getElementById('home-cover'),stage=document.getElementById('home-stage');
 document.body.append(tag);
 let start=null,dragged=false;
 tag.draggable=false;
 tag.addEventListener('pointerdown',e=>{dragged=false;if(e.button!==0)return;start={y:e.clientY,mid:tag.getBoundingClientRect().top+tag.offsetHeight/2};tag.setPointerCapture(e.pointerId)});
 tag.addEventListener('pointermove',e=>{
 if(!start||!tag.hasPointerCapture(e.pointerId))return;
 const dy=e.clientY-start.y;if(!dragged&&Math.abs(dy)<9)return;
 dragged=true;
 const half=tag.offsetHeight/2;
 tag.style.top=Math.min(innerHeight-half-12,Math.max(half+Math.min(115,innerHeight*.22),start.mid+dy))+'px';
 });
 tag.addEventListener('lostpointercapture',()=>start=null);
 tag.addEventListener('click',e=>{if(dragged&&e.detail)e.preventDefault();dragged=false});
 addEventListener('resize',()=>tag.style.removeProperty('top'));
 if(!cover)return;
 function update(){tag.hidden=!!(stage&&!stage.hidden)||cover.getBoundingClientRect().bottom>innerHeight*.55}
 update();addEventListener('scroll',update,{passive:true});addEventListener('resize',update);addEventListener('pageshow',update);addEventListener('hashchange',()=>requestAnimationFrame(update));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
