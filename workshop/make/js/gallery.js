(()=>{
const api='https://jinghua-kites-4691.tianq4691.chatgpt.site',q=s=>document.querySelector(s),grid=q('#works'),view=q('#viewMade'),more=q('#moreWorks');
let requested=new URLSearchParams(location.search).get("made");let items=[],limit=Infinity,serial=0;
const status=q('#gallery-state');
async function request(url,ms,opts={}){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),ms);
 try{return await fetch(url,{...opts,signal:ctrl.signal,cache:'no-store'})}finally{clearTimeout(timer)}
}
let backup;
function snapshot(){
 if(!backup)backup=request('public-kites.json',14000).then(r=>{if(!r.ok)throw Error();return r.json()}).catch(e=>{backup=null;throw e});
 return backup
}
function picture(i,k){
 i.alt=k.title;i.dataset.work=k.id;
 i.onerror=async()=>{
 i.onerror=null;
 try{const x=(await snapshot()).find(x=>x.id===k.id);if(x&&i.dataset.work===k.id&&!k.src){i.src=x.src;return}}catch{}
 if(i.dataset.work===k.id)i.alt='暂时无法显示 · '+k.title
 };
 i.src=k.src||api+'/image/'+k.id;
}
const queue=new Map(),sending=new Set(),prefix='jy.flight.v1.',flight=q('#flightStatus');
let current='',previous='',lastId='',visible=false;
try{for(const key of Object.keys(localStorage))if(key.startsWith(prefix)){const row=JSON.parse(localStorage.getItem(key));if(row&&key===prefix+row.id&&/^data:image\/webp;base64,/.test(row.src))queue.set(row.id,row)}}catch{}
const restored=[{id:'card-yanzi',title:'燕子',src:'recovered/yanzi.webp'}];
function render(){
 grid.replaceChildren();more.hidden=items.length<=limit;
 if(!restored.length&&!items.length&&!queue.size)status.textContent='暂时没有可展示的作品。';
 for(const k of [...Array.from(queue.values()).reverse(),...restored,...items.filter(x=>!queue.has(x.id))]){
 const b=document.createElement('button'),i=new Image();i.loading='lazy';i.decoding='async';picture(i,k);b.append(i,document.createTextNode(k.title+(queue.has(k.id)?' · '+(sending.has(k.id)?'同步中':'仅本机，待同步'):'')));grid.append(b);
 b.onclick=()=>openItem(k)
 }}
function openItem(k){
 view.querySelector('.jy-star')?.remove();
 if(!queue.has(k.id))window.Jingyuan.star(view,'workshop','手工库 · '+k.title,'index.html?made='+encodeURIComponent(k.id)+'#made','作品');
 picture(view.querySelector('img'),k);view.querySelector('h2').textContent=k.title;view.showModal()}
async function refresh(silent=false){
 const n=++serial;let live=false;backup=null;
 grid.setAttribute('aria-busy','true');if(!silent)status.textContent='正在更新作品…';
 function show(data,offline){
 if(n!==serial||live)return;
 if(!Array.isArray(data))throw Error();
 if(offline)data=[...items.filter(x=>x.fresh&&!data.some(y=>y.id===x.id)),...data];live=!offline;if(silent&&items.length&&JSON.stringify(items)===JSON.stringify(data))return;items=data;status.textContent=offline?'正在展示最近同步的公开作品，最新投稿可能稍晚显示。':'';
 render();
 if(requested){const target=[...restored,...items].find(x=>x.id===requested);if(target){requested=null;openItem(target)}else if(live){status.textContent='该作品已下架。';requested=null}}
 }
 let pending;
 function fallback(){if(!(silent&&items.length&&items.some(x=>!x.src))&&!pending&&!live&&n===serial)pending=snapshot().then(data=>show(data,true)).catch(()=>{});return pending}
 const timer=setTimeout(fallback,1500);
 try{
 const r=await request(api+'/list',9500);if(!r.ok)throw Error();show((await r.json()).items,false)
 }catch{
 await fallback();
 if(n===serial&&status.textContent==='正在更新作品…')status.textContent=items.length?'刷新失败，已保留上次加载的作品。':'暂时只显示补录作品，请点「刷新作品」获取最新投稿。'
 }finally{clearTimeout(timer);if(n===serial)grid.removeAttribute('aria-busy')}
}
more.onclick=()=>{limit+=12;render()};q('#refreshWorks').onclick=()=>{retry();refresh()};view.querySelector('button').onclick=()=>view.close();
render();
if(requested===restored[0].id){requested=null;openItem(restored[0])}
refresh();

function uid(){return crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,x=>{const n=crypto.getRandomValues(new Uint8Array(1))[0]&15;return (x==='x'?n:n&3|8).toString(16)})}
async function send(k){
 if(sending.has(k.id))return;
 sending.add(k.id);render();
 try{
 const bytes=Uint8Array.from(atob(k.src.split(',')[1]),c=>c.charCodeAt(0));
 const body=new Blob([bytes],{type:'image/webp'});
 const r=await request(api+'/submit?id='+k.id+'&title='+encodeURIComponent(k.title),18000,{method:'POST',body});
 if(r.status===409){
 const check=await request(api+'/image/'+k.id,10000);
 if(!check.ok||(await check.blob()).size!==body.size)throw Error()
 }else if(r.status!==201)throw Error();
 queue.delete(k.id);try{localStorage.removeItem(prefix+k.id)}catch{}
 if(current===k.id)flight.textContent='已公开展示 · '+k.title;
 k.fresh=true;items=[k,...items.filter(x=>x.id!==k.id)];
 ++serial;grid.removeAttribute('aria-busy');status.textContent='已收录新作品';render();
 }catch{
 if(current===k.id)flight.textContent='仅本机可见 · 联网后自动重试';
 }finally{sending.delete(k.id);render()}
}
function retry(){for(const k of queue.values())send(k)}
window.confirmKite=(studio,state,open)=>{
 open();
 const title=String(state.name||'').replace(/[<>\x00-\x1f]/g,'').trim().slice(0,24)||'无名燕';
 try{
 let src;
 for(const size of [720,560,420]){
 const canvas=studio.compose(size);
 src=canvas.toDataURL('image/webp',.86);
 if(src.startsWith('data:image/webp;')&&src.length<466600)break;
 src=null
 }
 if(!src)throw Error();
 if(previous===title+src){current=lastId;if(queue.has(current))send(queue.get(current));else flight.textContent='已公开展示 · '+title;return}
 const k={id:uid(),title,src};current=lastId=k.id;previous=title+src;
 queue.set(k.id,k);try{localStorage.setItem(prefix+k.id,JSON.stringify(k))}catch{}
 flight.textContent='已放飞 · 正在同步展库';send(k)
 }catch{flight.textContent='此浏览器无法生成上传图片，请下载卡片留存。'}
};
retry();
addEventListener('online',()=>{retry();refresh(true)});
if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible&&grid.getAttribute('aria-busy')!=='true')refresh(true)}).observe(q('#made'));else visible=true;
setInterval(()=>{if(!document.hidden){retry();if(visible&&!sending.size)refresh(true)}},15000)
})();