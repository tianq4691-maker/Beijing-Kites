(() => {
'use strict';
const root = document.querySelector('.artisan-root');
const get = selector => root.querySelector(selector);
const detail = get('#detail');
const modal = get('dialog');
const link = id => window.Jingyuan?.link?.('artisan', id) || '#' + id;
const asset = name => 'assets/images/' + name;
const people = {
 fei: {
  name:'费保龄', work:'瓜蝶连绵', label:'1928—2021', facts:'1962年　70 × 100厘米',
  lead:'从南城平房里做出的风筝，看到邮票上的纸鸢。',
  museum:'https://www.namoc.cn/namoc/fengz/201304/3d9452c9b34d4622a8b4ace036dc366a.shtml',
  photo:'费保龄为扎燕风筝上色', credit:'杨巍摄 · 中国文化报',
  source:'https://cflac.org.cn/syfy/201303/t20130308_173318.html',
  bio:'https://www.ihchina.cn/ccr_detail/3233.html'
 },
 ha: {
  name:'哈亦琦', work:'衣锦蝶', label:'风筝哈第四代', facts:'1990年　15 × 19厘米',
  lead:'风筝哈第四代传人，带着北京风筝走进海外展厅。',
  museum:'https://www.namoc.cn/namoc/fengz/201304/89523899a0af4bb284da079a93035b2f.shtml',
  photo:'哈亦琦制作风筝', credit:'贵州数字出版云村寨',
  source:'https://www.yuncunzhai.com/book/215214.jhtml',
  bio:'https://www.ihchina.cn/ccr_detail/3232.html'
 },
 kong: {
  name:'孔令民', work:'九狮', label:'曹氏风筝', facts:'20世纪80年代　56 × 60厘米',
  lead:'从玩具厂的技术指导，到扎出四十多种风筝的北京匠人。',
  museum:'https://www.namoc.cn/namoc/fengz/201304/46708ac45b454fa0857e68cf7bae338e.shtml',
  photo:'孔令民劈竹坯', credit:'新浪文化',
  source:'https://photo.sina.cn/album_1_88956_250704.htm?ch=1&hd=1&vt=4',
  bio:'https://www.ihchina.cn/ccr_detail/3361/'
 }
};
const external = (url, label) => '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a>';
const paragraph = (title, body) => '<h3>' + title + '</h3><p>' + body + '</p>';
const section = (title, body) => '<section class="artisan-chapter"><h2>' + title + '</h2>' + body + '</section>';
const columns = (left, right) => '<div class="artisan-columns">' + left + '<div>' + right + '</div></div>';
const figure = (name, caption, credit) => '<figure><img src="' + asset(name) + '" alt="' + caption + '"><figcaption>' + caption + '<small>' + credit + '</small></figcaption></figure>';
const photo = (id, p) => figure(id + '-photo.jpg', p.photo, p.credit);
const lineage = rows => '<ol class="artisan-lineage">' + rows.map(([name, text], i) =>
 '<li><span>第' + '一二三四五'[i] + '代</span><strong>' + name + '</strong><p>' + text + '</p></li>').join('') + '</ol>';

const terms = {
 craft:['扎、糊、绘、放','扎起骨架，糊上面料，绘好纹样，最后试放。见中国非遗网《费保龄》。'],
 vine:['瓜纹','蝶翼中反复出现的瓜实图案。见中国美术馆藏《瓜蝶连绵》。'],
 axis:['中轴','穿过蝶身、供左右两翼对照的中心线。参看中国美术馆藏《衣锦蝶》。'],
 wing:['燕翼','燕形风筝左右展开的翅部。《九狮》的翼面也是布置狮纹的画面。见中国美术馆藏《九狮》。']
};
function term(key){
 const [word,note]=terms[key], tip='artisan-note-'+key;
 return '<button type="button" class="artisan-term" aria-expanded="false" aria-describedby="'+tip+'">'+word+'</button><span hidden role="tooltip" class="artisan-tip" id="'+tip+'">'+note+'</span>';
}
get('[data-term]').outerHTML=term('craft');
let active=null, pointerFocus=null;
function toggleTerm(button,open){
 const tip=document.getElementById(button.getAttribute('aria-describedby'));
 button.setAttribute('aria-expanded',open);
 tip.hidden=!open;
 active=open?button:null;
 if(open){
  const box=button.getBoundingClientRect();
  tip.style.left=Math.max(8,Math.min(box.left,innerWidth-tip.offsetWidth-8))+'px';
  tip.style.top=(box.bottom+tip.offsetHeight+8<innerHeight?box.bottom+5:Math.max(5,box.top-tip.offsetHeight-5))+'px';
 }
}
root.addEventListener('pointerdown',e=>{pointerFocus=e.target.closest('.artisan-term')!==active?e.target.closest('.artisan-term'):null});
root.addEventListener('focusin',e=>{if(e.target.matches('.artisan-term'))toggleTerm(e.target,true)});
root.addEventListener('focusout',e=>{if(active===e.target)toggleTerm(active,false)});
root.addEventListener('click',e=>{
 if(!e.target.matches('.artisan-term'))return;
 toggleTerm(e.target,pointerFocus===e.target||active!==e.target);pointerFocus=null;
});
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&active)toggleTerm(active,false)});
function reposition(){if(active?.isConnected)toggleTerm(active,true)}
window.addEventListener('resize',reposition);window.addEventListener('scroll',reposition,{passive:true});
function chronology(id){
 const dates=['1758','1928','1962',...(id==='kong'?['1980年代']:[]),'1990','2008','2013'];
 const selected={fei:'1962',ha:'1990',kong:'1980年代'}[id];
 return '<ol class="artisan-dates" aria-label="作品年代定位">'+dates.map(year=>'<li'+(year===selected?' aria-current="date" aria-label="作品年代 '+year+'"':'')+'>'+year+'</li>').join('')+'</ol>';
}
function related(id,p,isWork){
 const work={fei:'melon',ha:'butterfly',kong:'lions'}[id];
 const first=isWork?'<a href="'+link(id)+'">'+p.name+'档案</a>':'<a href="#'+work+'">《'+p.work+'》细读</a>';
 const family='<a href="lineage.html?family='+id+'#node-'+({fei:1,ha:4,kong:2})[id]+'">'+({fei:'北京扎燕师徒',ha:'风筝哈五代',kong:'孔家三代'})[id]+'</a>';
 return '<nav class="artisan-related" aria-label="关联阅读"><span>关联阅读</span>'+first+family+(id!=='ha'?'<a href="#collaboration">费保龄与孔祥泽合作札记</a>':'')+'</nav>';
}
function bibliography(p){
 const list=p?[p]:Object.values(people);
 const groups=[
 ['一手史料',list.map(x=>external(x.museum,'中国美术馆 · 《'+x.work+'》'))],
 ['研究著述',['费保龄：《曹雪芹风筝》，北京工艺美术出版社，2008年。']],
 ['图像来源',['《曹雪芹扎燕风筝图谱考工志》图谱去底展示。布纹与金线为展陈装饰。',...list.map(x=>external(x.source,x.photo+' · '+x.credit)),...(list.includes(people.kong)?['祖孙三代合照：《曹雪芹风筝艺术》第139页。']:[])]],
 ['口述与档案',[...list.map(x=>external(x.bio,'中国非遗网 · '+x.name+'传承人档案')),...(list.includes(people.kong)?[external('https://www.ihchina.cn/project_details/10705.html','孔家三代与上庄工艺坊')]:[])]]
 ];
 let number=0;
 return '<h2>资料出处</h2><ol class="artisan-biblio">'+groups.map(([title,items],i)=>'<li><h3>［'+'一二三四'[i]+'］'+title+'</h3><ol>'+items.map(item=>'<li><span>['+(++number)+']</span> '+item+'</li>').join('')+'</ol></li>').join('')+'</ol>';
}
function story(id, p) {
 if (id === 'fei') return section('费保龄与北京南城', columns(photo(id,p),
  paragraph('北京南城的制鸢人','费保龄（1928—2021）是天津人，在北京南城法华寺街的平房里生活、制鸢多年，后来成为北京风筝制作技艺的国家级代表性传承人。1962年，他创作了《瓜蝶连绵》。') +
  paragraph('飞进方寸邮票','1980年，一套四枚风筝特种邮票发行，票面取材于费保龄制作的风筝。') +
  paragraph('两座博物馆里的风筝','据传承人档案，中国美术馆收藏了费保龄的风筝九十七件，首都博物馆收藏了十八件。《瓜蝶连绵》是中国美术馆藏品之一。'))) +
  '<div class="artisan-person-actions"><a href="#collaboration">读合作札记 →</a></div>';
 if (id === 'ha') return section('从哈家作坊到海外展厅',columns(photo(id,p),
  paragraph('北京的风筝哈传人','哈亦琦1954年出生于北京。十岁时，他开始跟父亲哈魁明学做风筝。作为哈家第四代传人，他后来被认定为北京风筝哈制作技艺的国家级代表性传承人。') +
  paragraph('两件馆藏之间','中国美术馆收藏了他1990年制作的《衣锦蝶》和2002年制作的《五龙燕》。他的风筝还曾在德国、法国、美国等三十多个国家展出。') +
  external('https://www.namoc.cn/namoc/fengz/201304/aadc1b9e2fb64a6eac7ff9b07c0760b4.shtml','看馆藏《五龙燕》')));
 return section('从自家扎着玩到以制鸢为业','<p>孔令民1947年生于北京。他回忆，小时候想玩风筝，就自己动手扎。插队回京后，他在一家做玩具的乡镇企业担任技术指导。到了20世纪80年代初，扎风筝成了他的营生。</p>') +
  section('从竹坯到《九狮》',columns(photo(id,p),
   paragraph('从一片竹坯开始','照片里，孔令民正在劈竹坯。从处理竹料到做出一件成品，他掌握了四十多种风筝的做法，是北京风筝制作技艺的国家级代表性传承人。') +
   paragraph('燕子之外','孔令民也做过《福寿萝卜》和《比翼燕》。《九狮》是他在20世纪80年代制作的燕形作品，正逢他开始靠制鸢谋生的那些年。'))) +
  section('进了美术馆的风筝',columns(figure('kong-family.jpg','孔令民与父亲、儿子一同制鸢','《曹雪芹风筝艺术》第139页'),'<p>2001年，中国美术馆收藏了孔令民的十六件风筝作品。今天仍可从馆藏目录查到《九狮》的年代与尺寸。</p>'));
}

let viewedMelon = false;
let saved = false;
let previousRoute = '';
const back = '<a class="artisan-back" href="#directory">← 返回三位匠人</a>';
function showImage(id, p) {
 get('#panel').innerHTML = figure(id + '-work.webp', p.work, p.name + '作　' + p.facts + '　中国美术馆藏');
 modal.showModal();
}
function render() {
 if (modal.open) modal.close();
 const route = location.hash.slice(1);
 const workRoutes = {melon:'fei', butterfly:'ha', lions:'kong'};
 const isWork = Object.hasOwn(workRoutes,route);
 const id = isWork ? workRoutes[route] : route;
 const p = Object.hasOwn(people,id) ? people[id] : null;
 get('#exhibit').hidden = Boolean(p);
 detail.hidden = !p;
 get('#front').textContent = p ? '返回展览' : '京城鸢匠';
 get('#people').innerHTML = Object.entries(people).map(([key,person]) => '<a href="' + link(key) + '"' + (id === key ? ' aria-current="page"' : '') + '>' + person.name + '</a>').join('');
 document.title = p ? (isWork ? p.work : p.name) + ' · 京城鸢匠' : '京城鸢匠 · 北京纸鸢';
 if (p) {
  viewedMelon ||= route === 'melon';
  detail.innerHTML = '<div class="artisan-person-hero"><button class="artisan-work-image" aria-label="放大' + p.work + '"><img src="' + asset(id + '-work.webp') + '" alt="' + p.work + '"></button><div class="artisan-title artisan-person-title"><div class="artisan-scroll"><div>' + (id === 'kong' ? p.label : p.work) + '</div><h1 tabindex="-1">' + (isWork ? p.work : p.name) + '</h1></div><span>' + (id === 'kong' ? '孔家第二代' : p.label) + '</span></div></div>' +
   '<p class="artisan-object-label">《' + p.work + '》　' + p.name + '作　' + p.facts + '　中国美术馆藏</p>' + chronology(id) +
   '<div class="artisan-person-actions">' + back +
    (isWork ? '<a href="'+link(id)+'">返回'+p.name+'档案 →</a>' : '<a href="#'+({fei:'melon',ha:'butterfly',kong:'lions'})[id]+'">赏读《'+p.work+'》 →</a>') +
   '</div>' +
   (isWork ? section('作品细读','<p>'+({fei:'先看蝶翼的轮廓，再看嵌在翅面里的'+term('vine')+'。黑色的翼缘把云纹、藤叶和一颗颗绿瓜拢在一起，细长的尾突又把视线带回蝶形。',ha:'从红色蝶身沿着'+term('axis')+'向两侧看：淡绿的折线像一道花边，外面接着红色瓣纹和蓝色波纹。再看下翅，黑色翼缘上点着红色水滴，细尾绕到翼外，末端各有一枚绿斑。',kong:'先辨认张开的'+term('wing')+'，把目光移到两翼之间：深蓝底上，一只红狮俯向彩球。左右翼上各有大狮、小狮，靠近翼肩还有侧身的小狮；沿腰间的回纹往下，两条燕尾上各有一只回首的狮子。'})[id]+'</p>'+external(p.museum,'中国美术馆藏品档案')) : story(id,p)) + related(id,p,isWork) +
   '<div class="artisan-person-actions"><a href="lineage.html?family='+id+'#node-'+({fei:1,ha:4,kong:2})[id]+'">展开'+({fei:'师徒传艺',ha:'哈家五代',kong:'孔家三代'})[id]+' →</a>'+back+'</div>';
  get('.artisan-work-image').onclick = () => showImage(id,p);
  if (!isWork && id === 'fei' && viewedMelon && typeof window.Jingyuan?.collect === 'function') {
   const button = document.createElement('button');
   function sync() { button.textContent = saved ? '已收藏' : '收藏人物'; button.disabled = saved; }
   button.onclick = () => { if (!saved && window.Jingyuan?.collect('fei') === true) { saved = true; sync(); } };
   sync();
   get('.artisan-person-actions').append(button);
  }
  get('#detail h1').focus({preventScroll:true});
  window.scrollTo(0,0);
 } else {
  detail.innerHTML = '';
  get('#entries').innerHTML = Object.entries(people).map(([key,person],i) =>
   '<a class="artisan-person-card" href="' + link(key) + '"><b class="artisan-number" aria-hidden="true">0'+(i+1)+'</b><div class="artisan-card-photo artisan-card-' + key +
   '"><img src="' + asset(key + '-photo.jpg') + '" alt="' + person.photo +
   '"></div><div class="artisan-card-copy"><h3>' + person.name + '</h3><p>' + person.lead +
   '</p><div class="artisan-card-work"><img src="' + asset(key + '-work.webp') +
   '" alt=""><span>《' + person.work + '》</span><span class="artisan-card-arrow" aria-hidden="true">→</span></div></div></a>').join('');
  if(route==='collaboration'){const note=get('#collaboration');note.open=true;note.querySelector('summary').focus();note.scrollIntoView({block:'center'})} else if (route === 'traditions') { get('#traditions').scrollIntoView(); } else if (route === 'directory') {
   const entry = Array.from(get('#entries').children).find(a => a.getAttribute('href').endsWith('#' + previousRoute));
   if (entry) entry.focus({preventScroll:true});
   get('#directory').scrollIntoView();
  } else window.scrollTo(0,0);
 }
 get('#sources').onclick = () => {
  get('#panel').innerHTML = bibliography(p);
  modal.showModal();
 };
 previousRoute = route;
}
get('#close').onclick = () => modal.close();
window.addEventListener('hashchange', () => {
 render();
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const panel = detail.hidden ? get('#entries') : detail;
 panel.animate([{opacity:.45,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],
  {duration:330,easing:'cubic-bezier(.2,.65,.3,1)'});
});
render();
})();





