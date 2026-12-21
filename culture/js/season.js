(()=>{
'use strict';
const d=window.CultureData, root=document.querySelector('.culture-root');
const get=q=>root.querySelector(q), article=get('article'), saved=new Set();
const url=id=>window.Jingyuan?.link?.('culture',id)||'#'+id;
const area=id=>d.areas.find(x=>x.id===id);
const rows=list=>'<dl>'+list.map(([key,value])=>'<div><dt>'+key+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>';
function references(ids){
 return '<details><summary>查阅出处与证据</summary>'+ids.map(id=>{
 const s=d.sources.find(x=>x.id===id);
 const title=s.locator.startsWith('https://')?'<a href="'+s.locator+'" target="_blank" rel="noopener noreferrer">'+s.name+'</a>':s.name+' · '+s.locator;
 return '<div>'+title+'　'+s.institution+'　'+s.grade+'</div>';
 }).join('')+'<small>A 为电子录文、官方记录或现场报道，B 为转引与报道，C 为辅助材料。地点分期依项目预留表。</small></details>';
}
function content(id){
 const q=d.quotes.find(x=>x.id==='q2');
 if(id==='spring')return {
 tag:'乾隆二十三年　·　京城四郊',title:'清明放鸢',
 html:'<p>清明这天，京城人带上祭扫的物品出城，也带上了纸鸢和线轴。扫墓之后，坟前便成了比试放鸢的地方。</p><blockquote>“'+q.text+'。”<small>清 · 潘荣陛《'+q.title+'》　'+q.section+'（1758 年编，断句整理）</small></blockquote><p>“较胜”说的是相互比试。书中写的是京城四郊，没有指明哪一处墓园，也没有写到今天的公园。</p>',
 next:url('fly'),action:'看当代公园放飞',sources:['S0','S27','S41']};
 if(id==='fly'){
 const events=d.timeline.filter(e=>e.areas.includes(8)&&area(8).modernYears.includes(Number(e.date.slice(0,4))));
 return {tag:'当代　·　丰台区北京园博园',title:'一线放飞',
 html:'<p>2022 年 9 月 11 日，北京园博园迎来第十届北京国际风筝节的比赛。京内队伍在园中交流，国际邀请赛则在线上举行。</p><p>从清明祭扫后的较胜，到九月公园里的交流赛，放鸢的时节、场地和相聚的缘由都变了。</p>'+rows(events.map(e=>[e.date,e.text]))+'<small>北京国际风筝节创办于 2013 年。1988 年门头沟的北京国际风筝会另属一项活动。</small>',
 next:'#area-6',action:'回到陶然亭窑台',sources:['S19','S20','S7','S8','S29','S41']};
 }
 if(id==='area-6'){
 const a=area(6), home=window.Jingyuan?.link?.('home','park');
 return {tag:'地点回看　·　'+a.theme,title:a.name,
 html:'<p>今址　'+a.address+'</p><blockquote>一丈多的大风筝，放完了怎么带回家？</blockquote><p>据旧京回忆，梅兰芳、荀慧生、尚小云等梨园人士常到窑台放风筝。大风筝和线框来回搬运不便，附近的茶馆便替客人寄存。</p><p>这段放鸢往事暂归民国，具体年份【待核】。清代已有茶馆的记载，不能据此断定那时已有人在窑台放鸢。</p><small>此处仅回看历史资料。园博园的当代比赛与窑台旧事分属两地。</small>',
 next:home||'#',action:home?'在京华鸢图查看陶然亭':'返回鸢起京华',sources:a.sources};
 }
 if(id==='fair')return {tag:'正月　·　琉璃厂东街',title:d.cards.fair,html:'<blockquote>“'+d.quotes[2].text+'”<small>富察敦崇《燕京岁时记》· 厂甸儿</small></blockquote><p>'+area(3).summary+'</p>',next:'#',action:'返回鸢起京华',sources:area(3).sources};
 return {tag:'邮票里的风筝',title:d.cards.stamp,html:rows(d.stamps.map(s=>[s.date,s.title+' · '+s.patterns.join('、')+'<small>'+s.note+'</small>'])),next:'#',action:'返回鸢起京华',sources:[...new Set(d.stamps.flatMap(s=>s.sources))]};
}
function render(){
 const hash=location.hash.slice(1);
 const id=Object.hasOwn(d.cards,hash)||hash==='area-6'?hash:'';
 get('.culture-cover').hidden=!!id;
 get('.culture-path').hidden=['fair','stamp'].includes(id);
 article.hidden=!id;
 get('#start').href=url('spring');
 get('#fairLink').href=url('fair');
 get('#stampLink').href=url('stamp');
 root.querySelectorAll('.culture-path span').forEach((el,i)=>{
 el.removeAttribute('aria-current');
 if(['spring','fly','area-6'][i]===id)el.setAttribute('aria-current','step');
 });
 article.innerHTML='';
 document.title=(id==='area-6'?area(6).name:d.cards[id]||'鸢起京华')+' · 北京纸鸢';
 if(id){
 const c=content(id);
 article.innerHTML='<div class="culture-label">'+c.tag+'</div><h2 tabindex="-1">'+c.title+'</h2>'+c.html+'<div class="culture-controls"><a class="culture-action" href="'+c.next+'">'+c.action+'</a></div>'+references(c.sources);
 if(['spring','fair','stamp','fly'].includes(id)&&typeof window.Jingyuan?.collect==='function'){
 const btn=document.createElement('button');
 const update=()=>{btn.disabled=saved.has(id);btn.textContent=btn.disabled?'已收藏':'收藏「'+d.cards[id]+'」'};
 btn.onclick=()=>{if(!saved.has(id)&&window.Jingyuan?.collect(id)===true){saved.add(id);update()}};
 update();get('.culture-controls').append(btn);
 }
 if(c.next!=='#'){
 const back=document.createElement('a');back.href='#';back.textContent='回专题首屏';get('.culture-controls').append(back);
 }
 get('article h2').focus({preventScroll:true});
 }else if(document.activeElement!==document.body){get('#start').focus({preventScroll:true})}
 if(hash==='stories') get('#stories').scrollIntoView();else window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
})();

