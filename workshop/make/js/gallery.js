(()=>{
const api='https://jinghua-kites-4691.tianq4691.chatgpt.site',q=s=>document.querySelector(s),box=q('#saveKite'),grid=q('#works'),view=q('#viewMade'),name=q('#saveKite input'),note=q('#saveKite [role=status]'),more=q('#moreWorks');
let requested=new URLSearchParams(location.search).get("made");let items=[],limit=12,serial=0;
function render(){
 grid.replaceChildren();more.hidden=items.length<=limit;
 if(!items.length)grid.textContent='还没有作品，等第一只纸鸢入库。';
 for(const k of items.slice(0,limit)){
 const b=document.createElement('button'),i=new Image();i.loading='lazy';i.decoding='async';i.onerror=()=>{i.hidden=true;b.title='预览暂不可用，点击查看作品'};i.src=api+'/image/'+k.id;i.alt='';b.append(i,document.createTextNode(k.title));grid.append(b);
 b.onclick=()=>openItem(k)
 }}
function openItem(k){
 view.querySelector('.jy-star')?.remove();
 window.Jingyuan.star(view,'workshop','手工库 · '+k.title,'index.html?made='+encodeURIComponent(k.id)+'#made','作品');
 view.querySelector('img').src=api+'/image/'+k.id;view.querySelector('h2').textContent=k.title;view.showModal()}
async function refresh(){
 const n=++serial;grid.setAttribute('aria-busy','true');
 try{const r=await fetch(api+'/list',{signal:AbortSignal.timeout(13000)});if(!r.ok)throw Error();const data=await r.json();if(n!==serial)return;items=data.items;render();if(requested){const target=items.find(x=>x.id===requested);requested=null;if(target)openItem(target);else grid.prepend("该作品已下架。")}}
 catch{if(n===serial){if(!items.length){grid.textContent='手工库暂时无法连接。';more.hidden=true}else{render();grid.prepend('刷新失败，暂时保留上次加载的作品。')}const retry=document.createElement('button');retry.textContent='重新加载作品';retry.type='button';retry.onclick=refresh;grid.append(retry)}}
 finally{if(n===serial)grid.removeAttribute('aria-busy')}
}
more.onclick=()=>{limit+=12;render()};q('#refreshWorks').onclick=refresh;view.querySelector('button').onclick=()=>view.close();
grid.textContent='正在展卷…';refresh();
let busy=false,last='',id,fly;
function lock(v){busy=v;for(const b of box.querySelectorAll('input,button'))b.disabled=v}
box.oncancel=e=>{if(busy)e.preventDefault()};
q('#backMake').onclick=()=>box.close();
q('#noSave').onclick=()=>{box.close();fly()};
window.confirmKite=(studio,state,open)=>{
 fly=open;note.textContent='';name.value=state.name.slice(0,24);const c=studio.compose(720);
 try{const src=c.toDataURL('image/webp',.86);if(last!==src){id=crypto.randomUUID();last=src}box.querySelector('img').src=src}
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
 const r=await fetch(api+'/submit?id='+id+'&title='+encodeURIComponent(title),{method:'POST',body,signal:AbortSignal.timeout(18000)});
 if(!r.ok&&r.status!==409)throw Error();
 if(r.status===409){const check=await fetch(api+'/image/'+id,{signal:AbortSignal.timeout(10000)});if(!check.ok||(await check.blob()).size!==body.size)throw Error()}
 box.close();refresh();fly()
 }catch{note.textContent='未能确认入库，请重试或直接放飞。'}finally{lock(false)}
 };
}
})();