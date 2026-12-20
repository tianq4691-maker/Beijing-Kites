(()=>{
const motifs=[];
const tile=(cat,name,body,w=180,h=180)=>{
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w*2+'" height="'+h*2+'" viewBox="0 0 '+w+' '+h+'"><g stroke="#233b40" stroke-width="3" stroke-linejoin="round" fill="#c34831">'+body+'</g></svg>';
 motifs.push({id:'jy'+motifs.length,name,cat,note:name+' · 新绘装饰纹样',w,h,file:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
};
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const colors=['#c54632','#157073','#e3ab46','#44658a'];
for(let i=0;i<4;i++){
 let c=colors[i],d=colors[(i+2)%4],n=5+i;
 tile('flower',['朱梅','青莲','金菊','蓝团花'][i],repeat(n,k=>'<g transform="rotate('+k*360/n+' 90 90)"><path fill="'+c+'" d="M90 89 Q36 35 90 6 Q144 35 90 89Z"/><path fill="#fff0c4" d="M90 82 Q70 59 90 28 Q110 59 90 82Z"/></g>')+'<circle cx="90" cy="90" r="24" fill="'+d+'"/><circle cx="90" cy="90" r="11" fill="#fff4ca"/>');
 tile('head',['丹凤眼','碧波眼','金睛','靛羽眼'][i],'<path fill="'+c+'" d="M5 52Q32 3 95 22L155 4Q115 97 5 52Z"/><circle cx="61" cy="43" r="28" fill="#fff6db"/><circle cx="61" cy="43" r="20" fill="#17292f"/><circle cx="54" cy="35" r="6" fill="white" stroke="none"/>',160,86);
 tile('cloud',['丹霞','青云','流金云','暮云'][i],'<path fill="'+c+'" d="M4 75Q37 60 43 43A24 24 0 0 1 80 28C91 -6 133 0 139 31C187 24 182 85 145 71Q103 54 78 72Q48 91 4 75Z"/><path stroke="#ffedc3" stroke-width="6" fill="none" d="M35 72Q62 59 77 49C123 12 137 59 111 52Q99 49 113 40"/>',180,90);
 tile('animal',['朱蝶','翡翠蝶','金蝶','蓝蝶'][i],repeat(2,k=>'<g transform="translate('+(k*180)+' 0) scale('+(1-2*k)+' 1)"><path fill="'+c+'" d="M90 84Q36 3 8 18Q8 80 52 88C-6 116 49 176 90 96Z"/><path fill="'+d+'" d="M72 78Q28 60 25 32Q55 43 72 78Z"/><circle cx="55" cy="114" r="12" fill="#fff2bb"/><path fill="none" d="M90 68Q87 37 66 28"/></g>')+'<ellipse cx="90" cy="89" rx="7" ry="34" fill="#233b40"/>',180,160);
 tile('band',['朱菱','青菱','金菱','蓝菱'][i],repeat(5,k=>'<g transform="translate('+k*40+' 0)"><path fill="'+c+'" d="M2 24L21 3L41 24L21 45Z"/><circle fill="#fff0bd" cx="21" cy="24" r="7"/></g>'),204,48);
 tile('tail',['绯羽','翠羽','金羽','黛羽'][i],'<path fill="'+c+'" d="M40 5Q112 67 40 192Q-32 67 40 5Z"/><path fill="#ffefcb" d="M40 28Q77 75 40 160Q3 75 40 28Z"/><path d="M40 65L40 185" fill="none"/>',80,200);
}
window.MOTIFS={motifs};
})();
