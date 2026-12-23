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
document.body.insertAdjacentHTML('afterbegin','<header class="jy"><a class="brand" href="'+new URL('index.html',base)+'"><svg viewBox="0 0 52 48" aria-hidden="true"><path fill="currentColor" stroke="none" d="M26 7C19 6 12 17 1 4Q3 22 22 22L10 43 26 31 42 43 30 22Q49 22 51 4C40 17 33 6 26 7Z"/><path stroke="#fff5da" d="M6 11q20 18 40 0M17 35l9-14 9 14"/><circle cx="26" cy="12" r="3" fill="#fff5da"/></svg>北京纸鸢</a><nav>'+['home','culture','artisan','workshop'].map((k,i)=>'<a '+(page===k?'aria-current="page"':'')+' href="'+new URL('index.html#'+({home:'flat',culture:'customs',artisan:'masters',workshop:'craft'})[k],base).href+'"><small>'+['01 寻城','02 读俗','03 访匠','04 制鸢'][i]+'</small>'+names[k]+'</a>').join('')+'</nav><a class="book" href="'+link('collection')+'">'+icon(4)+'鸢忆拾珍 <span id="total"></span></a></header>');
const key='jingyuan.cards.v1';
const prefix='jy.shelf.v2.',booksKey=prefix+'books',activeKey=prefix+'active';
let unavailable=false;
function read(k,d){try{return JSON.parse(localStorage.getItem(k)??'null')??d}catch{unavailable=true;return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{alert('浏览器未允许保存或空间不足，改动未保存。');return false}}
const books=()=>read(booksKey,[{id:'default',name:'我的收藏'}]);
function active(){return books().find(x=>x.id===read(activeKey,'default'))||books()[0]}
const shelf=()=>prefix+'items.'+active().id;
const items=()=>read(shelf(),[]);
const style=document.createElement('style');
style.textContent=`
body .jy a.book{color:#ffe1ad!important}
body button.jy-star,body #personal button,body #personal select,body #personal input{font:15px/1.6 serif;cursor:pointer;padding:7px 13px;border:1px solid #b09771;background:#fff9ec;color:#7f321f;border-radius:4px;margin:4px 5px 4px 0;min-height:38px;letter-spacing:.03em;width:auto;height:auto;position:static}
body button.jy-star{display:inline-flex;align-items:center;gap:6px;vertical-align:middle;white-space:nowrap}
body button.jy-star[aria-pressed=true],body #personal button[aria-pressed=true]{color:#fff6df;background:#234b48;border-color:#234b48}
body button.jy-star:hover,body #personal button:hover{border-color:#923f29;box-shadow:0 1px 4px #43241325}
#personal{width:min(1120px,90%);margin:54px auto 100px;color:#35261b;font:17px/1.8 serif}
#personal h1{font:500 clamp(34px,5vw,62px)/1.3 serif;margin:12px 0 20px;letter-spacing:.08em}
#personal small{color:#883e26;font-size:15px;letter-spacing:.1em}
#personal p{margin:10px 0 20px}
#personal .jp-tools{padding:16px 0;border-block:1px solid #cdbfa7;margin:20px 0}
#personal .jp-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,235px),1fr));gap:18px;margin:18px 0 30px}
#personal .jp-card{background:#fffcf5;padding:20px;border-top:3px solid #ad8751;display:flex;flex-direction:column;align-items:start;overflow-wrap:anywhere}
#personal .jp-card>a{font:600 22px/1.5 serif;color:#204441;padding:12px 0;flex:1;text-decoration:none}
#personal .jp-card>a:hover{text-decoration:underline}
#personal .jp-card p{font-size:15px;white-space:pre-wrap}
#personal .jp-card button{font-size:14px;padding:4px 8px}
#personal select,#personal input{max-width:100%}#personal summary{cursor:pointer}
#personal .jp-start a{display:inline-block;color:#863d27;margin-right:20px;padding:8px 0}
#personal .jp-empty{padding:30px 0;font-size:20px}
body #personal input{cursor:text}
#jp-books,#jp-filter,.jp-card>div{display:flex;gap:8px;flex-wrap:wrap}
#jp-filter{margin-bottom:14px}
body #personal :is(input,select,button){min-height:44px;box-sizing:border-box;font-size:16px}
body #personal select{min-width:0}
body #personal :focus-visible,.jy :focus-visible,button.jy-star:focus-visible{outline:3px solid #bc7839;outline-offset:3px}
@media(max-width:600px){#jp-books select,#personal input{width:100%}#personal .jp-card{padding-right:36px}}
`;document.head.append(style);
function entry(k,title,url){
 const u=new URL(url,location.href);if(u.pathname===base.pathname||u.pathname===base.pathname+'home/index.html')u.pathname=base.pathname+'index.html';if(u.searchParams.has('v'))u.searchParams.delete('v');
 return {k,title,href:u.pathname+u.search+u.hash}
}
const valid=x=>{try{const u=new URL(x.href,base);return u.origin===base.origin&&u.pathname.startsWith(base.pathname)&&Object.hasOwn(names,x.k)}catch{return false}};
const buttons=new WeakMap();
function sync(b,list){
 const x=buttons.get(b);if(!x)return;
 const on=list.some(t=>t.href===x.href);
 b.setAttribute('aria-pressed',String(on));const label=(on?'★ 已收藏':'☆ 收藏')+(x.label||'');if(b.textContent!==label)b.textContent=label;
 b.title=(on?'取消收藏':'收藏')+'「'+x.title+'」 · '+active().name;
 b.setAttribute('aria-label',b.title)
}
function count(){
 const list=items();$('#total').textContent=list.length+' 件';
 $('.jy .book').title=active().name+' · '+list.length+' 件';
 document.querySelectorAll('.jy-star').forEach(b=>sync(b,list))
}
function change(x,remove=false){
 const list=items(),old=list.find(t=>t.href===x.href);
 if(old&&old.note&&!confirm('取消收藏也会移除你的笔记，确定吗？'))return;
 if(save(shelf(),old||remove?list.filter(t=>t.href!==x.href):[{...x,time:Date.now()},...list]))refresh()
}
function star(el,k,title,url=location.href,label=''){
 if(!el)return;
 const b=document.createElement('button'),x={...entry(k,title,url),label};
 if(!valid(x))return;
 b.type='button';b.className='jy-star';buttons.set(b,x);
 b.onclick=e=>{e.preventDefault();e.stopPropagation();change(x)};
 el.append(b);sync(b,items());return b
}
window.Jingyuan={link,star,collect(){return false}};
let filter='',search='';
function refresh(){count();if(page==='collection')render()}
function render(){
 const main=$('[data-demo]');if(!main)return;
 main.innerHTML='<section id="personal"><small>北京纸鸢　／　个人收藏册</small><h1>鸢忆拾珍</h1><div id="jp-books"><select aria-label="切换收藏册"></select></div><p id="jp-tip"></p><div class="jp-tools"><div id="jp-filter"></div><input type="search" placeholder="搜索收藏或笔记" aria-label="搜索收藏或笔记"></div><div id="jp-list"></div><div class="jp-start"><small>继续寻鸢</small><br></div></section>';
 const root=$('#personal'),select=$('#jp-books select'),all=items().filter(valid),profile=active();
 function add(parent,tag,value){const el=document.createElement(tag);el.textContent=value;parent.append(el);return el}
 function act(el,name,fn){let b=add(el,'button',name);b.onclick=fn;return b}
 books().forEach(x=>{const o=add(select,'option',x.name+' · '+read(prefix+'items.'+x.id,[]).length+' 件');o.value=x.id;o.selected=x.id===profile.id});
 function switchTo(id){if(save(activeKey,id)){filter=search='';refresh()}}
 select.onchange=()=>switchTo(select.value);
 function edit(create){
 const n=prompt(create?'为新收藏册取个名字':'修改收藏册名称',create?'':profile.name)?.trim();if(!n)return;
 if(n.length>20||books().some(b=>b.name===n&&(create||b.id!==profile.id)))return alert('请使用不重复的名称，最多 20 个字。');
 const id=create?crypto.randomUUID():profile.id;
 if(save(booksKey,create?[...books(),{id,name:n}]:books().map(b=>b.id===id?{id,name:n}:b)))switchTo(id)
 }
 act($('#jp-books'),'新建收藏册',()=>edit(true));act($('#jp-books'),'改名',()=>edit(false));
 $('#jp-tip').textContent=unavailable?'当前浏览器未允许读取本机收藏。':'仅保存在此浏览器。共用设备时，请先切换或新建自己的收藏册。各册可相互切换，不设密码。';
 if(all.length)act($('#jp-books'),'下载收藏与笔记',()=>{
 const doc=document.implementation.createHTMLDocument(profile.name);
 const charset=doc.createElement('meta');charset.charset='utf-8';charset.setAttribute('charset','utf-8');doc.head.prepend(charset);
 add(doc.head,'style','body{max-width:44em;margin:6% auto;padding:0 5%;font:18px/1.8 serif;color:#36271c;background:#fffaf0}a{color:#154f49}p{white-space:pre-wrap;overflow-wrap:anywhere}article{border-top:1px solid #ccb99a;padding:1em 0}');
 add(doc.body,'h1',profile.name);add(doc.body,'p','北京纸鸢 · 鸢忆拾珍　共 '+all.length+' 件 · 联网可回访原文');
 for(const x of all){const row=add(doc.body,'article','');add(row,'small',names[x.k]+' · '+new Date(x.time).toLocaleDateString('zh-CN'));add(add(row,'h2',''),'a',x.title).href=new URL(x.href,base).href;if(x.note)add(row,'p',x.note)}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['<!doctype html>',doc.documentElement.outerHTML],{type:'text/html;charset=utf-8'}));a.download='鸢忆拾珍-'+profile.name+'.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 });
 const input=$('#personal input');input.value=search;input.oninput=()=>{search=input.value;draw()};
 for(const k of ['','home','culture','artisan','workshop']){
 const b=act($('#jp-filter'),(names[k]||'全部')+' '+all.filter(x=>!k||x.k===k).length,()=>{filter=k;draw()});b.dataset.kind=k
 }
 function draw(){
 const list=$('#jp-list');list.replaceChildren();
 document.querySelectorAll('#jp-filter button').forEach(b=>b.setAttribute('aria-pressed',String(filter===b.dataset.kind)));
 const shown=all.filter(x=>(!filter||x.k===filter)&&(x.title+' '+(x.note||'')).toLowerCase().includes(search.trim().toLowerCase()));
 if(!shown.length&&all.length){add(list,'p','没有符合条件的收藏。');act(list,'查看全部收藏',()=>{search=filter=input.value='';draw();input.focus()});return}
 if(!shown.length){add(list,'p',all.length?'没有符合条件的收藏。':'还没有收藏。打开下方专题，点「☆ 收藏」留下你喜欢的内容。').className='jp-empty';return}
 const grid=add(list,'div','');grid.className='jp-cards';
 for(const x of shown){
 const card=add(grid,'div','');card.className='jp-card';add(card,'small',names[x.k]+' · '+new Date(x.time).toLocaleDateString('zh-CN'));
 add(card,'a',x.title).href=x.href;
 if(x.note)add(card,'p',x.note);
 const ops=add(card,'div','');
 act(ops,x.note?'编辑笔记':'写笔记',()=>{const n=prompt('写下你的记忆（最多 300 字）',x.note||'');if(n===null)return;if(n.length>300)return alert('笔记超过 300 字，请缩短后保存。');if(save(shelf(),items().map(t=>t.href===x.href?{...t,note:n.trim()}:t)))refresh()});
 act(ops,'取消收藏',()=>change(x,true))
 }
 }
 draw();
 for(const [n,p] of [['互动地图','index.html#map'],['民俗故事','culture/index.html#stories'],['人物传承','artisan/index.html'],['数字图鉴','workshop/index.html#atlas/shape'],['手作工坊','workshop/make/index.html'],['手工库','workshop/make/index.html#made']])add($('.jp-start'),'a',n).href=new URL(p,base);
 const old=read(key,[]);if(old.length&&profile.id==='default'){
 const box=add(root,'details','');add(box,'summary','旧版探索记录 · 自选转入');for(const id of old){const c=find(id);if(c)star(box,c[1],c[2],id==='melon'?link('workshop','work/CA-A04'):addr(id),c[2])}
 }
}
function init(){
 if(page==='culture'&&!$('#reading')){const h=$('main h1')||$('main h2');if(h)h.after(star(h.parentElement,'culture',document.title.split(' · ')[0],location.pathname,'故事'))}
 if(page==='home')for(const [id,k] of [['customs','culture'],['masters','artisan'],['craft','workshop']]){const h=$('#'+id+' h2');if(h)h.after(star(h.parentElement,k,names[k]+' · 章节',new URL('index.html#'+id,base),'本章'))}
 refresh()
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
addEventListener('pageshow',refresh);addEventListener('storage',e=>{if(!e.key||e.key.startsWith(prefix))refresh()});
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
