(()=>{
const header=document.querySelector('.jy'),links=[...header.querySelectorAll('nav a')],sections=['home-flat','customs','masters','craft'].map(id=>document.getElementById(id));
links.forEach((a,i)=>a.href='#'+(i?sections[i].id:'flat'));
header.querySelector('.brand').href='#cover';
let current=-1,frame=0;
function update(){
 frame=0;
 let n=0;
 sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.39)n=i});
 if(!document.body.classList.contains('longread'))n=0;
 else if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)n=3;
 if(n!==current)links.forEach((a,i)=>i===n?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 current=n;
 header.classList.toggle('solid',scrollY>45);
}
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');obs.unobserve(e.target)}}));
sections.forEach(s=>obs.observe(s));
for(const type of ['scroll','resize','pageshow','hashchange'])addEventListener(type,()=>{if(!frame)frame=requestAnimationFrame(update)},{passive:true});
update();
})();
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hash!==location.hash||a.pathname!==location.pathname)return;
 const id={'#flat':'home-flat','#cover':'home-cover','#customs':'customs','#masters':'masters','#craft':'craft','#prologue':'prologue'}[a.hash];
 if(id){e.preventDefault();document.getElementById(id)?.scrollIntoView({block:'start'})}
});