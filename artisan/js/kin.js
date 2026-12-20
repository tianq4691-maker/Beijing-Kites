const families = {
 ha:{title:'风筝哈',nodes:[
 ['哈国梁','第一代','从营造到制鸢','营造活计有淡旺季，哈国梁在淡季扎风筝出售。后来哈家的风筝有了铺号，人们也逐渐以“风筝哈”称呼这一家。','ha-stall.jpg','哈家风筝摊旧影','贵州数字出版云村寨','https://www.yuncunzhai.com/book/215214.jhtml'],
 ['哈长英','第二代','为大风筝定下骨架比例','一只小燕放大成大燕，骨架各处的尺寸怎样配合？哈长英把制作经验整理成样板。1915年，他的蝴蝶、蜻蜓、花凤和仙鹤风筝获巴拿马太平洋万国博览会银奖。','dragon.webp','五龙燕','哈亦琦作，2002年，中国美术馆藏','https://www.namoc.cn/namoc/fengz/201304/aadc1b9e2fb64a6eac7ff9b07c0760b4.shtml'],
 ['哈魁明','第三代','把手上的经验记下来','哈魁明留下了题为《筝践》的制鸢笔记。看他的《五鱼燕》，可以先辨认展翼的燕形，再沿着翼面找鱼纹：风筝的外形和画在上面的题材各有一层。','fish.webp','五鱼燕','哈魁明作，20世纪80年代，中国美术馆藏','https://www.namoc.cn/namoc/fengz/201304/1dd0b6b5b6b34dadbdd5b48578cd80c7.shtml'],
 ['哈亦琦','第四代','把家传样式画下来','1964年，哈亦琦开始跟随父亲哈魁明学艺。据他回忆，父亲起初不理解他为什么要画风筝图案，病中却对他说，画下来的样式更容易保存。除了在案头看父亲怎样扎、怎样画，后辈也有了可以翻阅的画谱。','ha-photo.jpg','哈亦琦制作风筝','贵州数字出版云村寨','https://www.yuncunzhai.com/book/215214.jhtml'],
 ['哈歆','第五代','把风筝带进课堂','在北京三里屯的手作活动中，哈歆向参加者讲解风筝制作，也带大家试飞。风筝是否平稳，在放线迎风的一刻就能看到。','haxin-class.jpg','哈歆的风筝课堂','北京朝阳文明网','https://www.bjwmb.gov.cn/wmdt/cyq/10137372.html']]},
 kong:{title:'曹氏风筝',nodes:[
 ['孔祥泽','第一代','照着歌诀试扎','据孔家口述，孔祥泽曾抄录《南鹞北鸢考工志》里的制法，后来用竹篾和纸反复试做。孔家取名“曹氏风筝”以纪念曹雪芹，相关手稿的作者归属仍有争议。','kong-family.jpg','孔家祖孙三代制鸢','《曹雪芹风筝艺术》第139页',''],
 ['孔令民','第二代','上庄有了工艺坊','孔令民向怀柔、大兴、海淀等地的学徒传授制鸢。2007年，孔家在上庄开设工作坊，村民和残障学徒可以边学手艺边领取工资。','kong-work.webp','九狮','孔令民作，20世纪80年代，中国美术馆藏','https://www.namoc.cn/namoc/fengz/201304/46708ac45b454fa0857e68cf7bae338e.shtml'],
 ['孔炳彰','第三代','从手工课到制鸢人','孔炳彰小时候就在手工课上扎风筝。到2011年《中国文化报》采访时，孔令民因眼力渐弱，家中风筝的制作已多由儿子承担。','kong-family.jpg','一家人的工作桌','《曹雪芹风筝艺术》第139页','']]},
 fei:{title:'北京扎燕风筝',nodes:[
 ['费保龄','制鸢','从手上功夫到纸上图谱','扎骨架、糊纸面、绘纹样，最后迎风试放。费保龄把实践经验整理成书，2008年出版《曹雪芹风筝》，让读者也能顺着图谱研习。','fei-photo.jpg','为扎燕设色','杨巍摄，中国文化报','https://cflac.org.cn/syfy/201303/t20130308_173318.html'],
 ['授徒','师徒传艺','手艺传到更多人手里','国家级非遗传承人档案记录了赵昆、李国帅、谷文华、武金茂、杨利平、孙贺、王春年、刘轶、许梅等弟子。','fei-work.webp','瓜蝶连绵','费保龄作，1962年，中国美术馆藏','https://www.namoc.cn/namoc/fengz/201304/3d9452c9b34d4622a8b4ace036dc366a.shtml']]}
};
const $=s=>document.querySelector(s), id=new URLSearchParams(location.search).get('family');
const key=Object.hasOwn(families,id)?id:'ha', family=families[key], nodes=family.nodes;
const route=i=>'#node-'+(i+1);
const person=$('#person');person.href=window.Jingyuan?.link?.('artisan',key)||'index.html#'+key;
person.textContent=({ha:'哈亦琦',fei:'费保龄',kong:'孔令民'})[key]+'档案 →';
$('h1').textContent=family.title;document.title=family.title+' · 京城鸢匠';
$('.artisan-kin nav').innerHTML=nodes.map(([name],i)=>'<a href="'+route(i)+'">'+name+'</a>').join('');
const dialog=$('dialog');$('#close').onclick=()=>dialog.close();
let viewed=false,saved=false;
function draw(){
 const n=nodes.findIndex((_,i)=>route(i)===location.hash), i=n<0?0:n;
 const [name,generation,title,body,file,caption,credit,url]=nodes[i];
 document.querySelectorAll('.artisan-kin nav a').forEach((a,j)=>{if(i===j)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')});
 const figure='<img src="assets/images/'+file+'" alt="'+caption+'"><figcaption>'+caption+'<span>'+credit+'</span></figcaption>';
 const next=i+1<nodes.length?'<a href="'+route(i+1)+'">'+nodes[i+1][0]+' →</a>':'<a href="index.html#traditions">回到传承关系 →</a>';
 $('#leaf').innerHTML='<div><p class="artisan-generation">'+generation+'</p><h2>'+name+'</h2><h3>'+title+'</h3><p>'+body+'</p><div class="artisan-next">'+next+'</div></div><figure><button aria-label="放大'+caption+'"><img src="assets/images/'+file+'" alt="'+caption+'"></button><figcaption>'+caption+'<span>'+credit+'</span></figcaption></figure>';
 $('#leaf button').onclick=()=>{viewed=true;$('#large').innerHTML=figure+(url?'<a target="_blank" rel="noopener" href="'+url+'">查看原始出处 ↗</a>':'');dialog.showModal();sync()};
 sync();
}
const collect=document.createElement('button');collect.className='artisan-save';$('.artisan-kin').append(collect);
function sync(){collect.hidden=!viewed||typeof window.Jingyuan?.collect!=='function';collect.disabled=saved;collect.textContent=saved?'已收藏':'收藏人物'}
collect.onclick=()=>{if(viewed&&!saved&&window.Jingyuan?.collect?.(key)===true){saved=true;sync()}};
window.addEventListener('hashchange',draw);draw();


