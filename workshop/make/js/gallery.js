(()=>{
const api='https://jinghua-kites-4691.tianq4691.chatgpt.site',q=s=>document.querySelector(s),box=q('#saveKite'),grid=q('#works'),view=q('#viewMade'),name=q('#saveKite input'),note=q('#saveKite [role=status]'),more=q('#moreWorks');
let requested=new URLSearchParams(location.search).get("made");let items=[],limit=12,serial=0;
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
function render(){
 grid.replaceChildren();more.hidden=items.length<=limit;
 if(!items.length)status.textContent='暂时没有可展示的作品。';
 for(const k of items.slice(0,limit)){
 const b=document.createElement('button'),i=new Image();i.loading='lazy';i.decoding='async';picture(i,k);b.append(i,document.createTextNode(k.title));grid.append(b);
 b.onclick=()=>openItem(k)
 }}
function openItem(k){
 view.querySelector('.jy-star')?.remove();
 window.Jingyuan.star(view,'workshop','手工库 · '+k.title,'index.html?made='+encodeURIComponent(k.id)+'#made','作品');
 picture(view.querySelector('img'),k);view.querySelector('h2').textContent=k.title;view.showModal()}
async function refresh(){
 const n=++serial;let live=false;backup=null;
 grid.setAttribute('aria-busy','true');status.textContent='正在更新作品…';
 function show(data,offline){
 if(n!==serial||live)return;
 if(!Array.isArray(data))throw Error();
 live=!offline;items=data;status.textContent=offline?'正在展示最近同步的公开作品，最新投稿可能稍晚显示。':'';
 render();
 if(requested){const target=items.find(x=>x.id===requested);if(target){requested=null;openItem(target)}else if(live){status.textContent='该作品已下架。';requested=null}}
 }
 let pending;
 function fallback(){if(!pending&&!live&&n===serial)pending=snapshot().then(data=>show(data,true)).catch(()=>{});return pending}
 const timer=setTimeout(fallback,1500);
 try{
 const r=await request(api+'/list',9500);if(!r.ok)throw Error();show((await r.json()).items,false)
 }catch{
 await fallback();
 if(n===serial&&status.textContent==='正在更新作品…')status.textContent=items.length?'刷新失败，已保留上次加载的作品。':'暂时无法载入作品，请点下方「刷新作品」。'
 }finally{clearTimeout(timer);if(n===serial)grid.removeAttribute('aria-busy')}
}
more.onclick=()=>{limit+=12;render()};q('#refreshWorks').onclick=refresh;view.querySelector('button').onclick=()=>view.close();
refresh();
let busy=false,last='',id,fly;
function lock(v){busy=v;for(const b of box.querySelectorAll('input,button'))b.disabled=v}
box.oncancel=e=>{if(busy)e.preventDefault()};
q('#backMake').onclick=()=>box.close();
q('#noSave').onclick=()=>{box.close();fly()};
window.confirmKite=(studio,state,open)=>{
 fly=open;note.textContent='';name.value=state.name.slice(0,24);const c=studio.compose(720);
 try{const src=c.toDataURL('image/webp',.86);if(last!==src){id=crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,x=>{const n=crypto.getRandomValues(new Uint8Array(1))[0]&15;return (x==='x'?n:n&3|8).toString(16)});last=src}box.querySelector('img').src=src}
 catch{note.textContent='预览失败，可返回修改或直接放飞。';box.querySelector('img').removeAttribute('src')}
 box.showModal();
 q('#yesSave').onclick=async()=>{
 if(busy)return;
 const title=name.value.trim()||'未题名';
 if(/[<>]/.test(title)){note.textContent='请去掉名称中的尖括号。';return}
 lock(true);note.textContent='正在收录…';
 try{
 const body=await new Promise(resolve=>c.toBlob(resolve,'image/webp',.86));
 if(!body||body.type!=='image/webp'||body.size>350000)throw Error();
 const r=await request(api+'/submit?id='+id+'&title='+encodeURIComponent(title),18000,{method:'POST',body});
 if(!r.ok&&r.status!==409)throw Error();
 if(r.status===409){const check=await request(api+'/image/'+id,10000);if(!check.ok||(await check.blob()).size!==body.size)throw Error()}
 box.close();refresh();fly()
 }catch{note.textContent='未能确认入库，请重试或直接放飞。'}finally{lock(false)}
 };
}
})();