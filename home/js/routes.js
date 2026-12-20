// 编号与 data/locations.csv 一致。每项依次为专题、目标 ID、链接文本。
window.HomeRoutes = {
  keys:['workshop','ha','kong','shop','factory','fair','clock','park','suburbs','gate','expo'],
  targets:{
    0:[['workshop','','浏览数字纸鸢图鉴'],['workshop','frame','进入纸上万象 · 扎骨架']],
    1:[['artisan','ha','进入京城鸢匠 · 哈亦琦']],
    2:[['artisan','kong','进入京城鸢匠 · 孔令民']],
    3:[['artisan','','哈记风筝铺 · 京城鸢匠'],['artisan','ha','走访哈氏'],['artisan','kong','走访曹氏传承人']],
    4:[['story','liulichang','琉璃厂 · 清明买鸢'],['workshop','frame','进入工坊 · 扎骨架'],['culture','spring','清明放鸢']],
    5:[['story','changdian','厂甸 · 正月看沙燕摊'],['culture','fair','鸢起京华 · 厂甸春市']],
    6:[['story','tianqiao','天桥 · 城南斗鸢'],['culture','fly','鸢起京华 · 一线放飞']],
    7:[['story','yaotai','陶然亭 · 茶馆寄鸢'],['culture','fly','鸢起京华 · 一线放飞'],['culture','spring','清明习俗']],
    8:[['story','sijiao','京城四郊 · 清明出城'],['culture','spring','鸢起京华 · 清明放鸢']],
    9:[['story','yongdingmen','永定门 · 城楼放鸢'],['culture','fly','鸢起京华 · 一线放飞']],
    10:[['story','yuanboyuan','园博园 · 一起放飞'],['culture','fly','鸢起京华 · 一线放飞']]
  },
  cards:{4:'factory',7:'park'}, // garden 保留，暂无场景
  link(page,id){
    if(page==='story')return window.Jingyuan.link('culture').replace(/index.html$/,id+'.html');
    try{const result=window.Jingyuan?.link?.(page,id);if(result)return result}catch{}
    return '../'+page+'/index.html#'+id;
  }
};
