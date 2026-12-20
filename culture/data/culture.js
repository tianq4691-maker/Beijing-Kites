window.CultureData = {
  "title": "鸢起京华",
  "cards": {
    "spring": "清明放鸢",
    "fair": "厂甸春市",
    "stamp": "方寸纸鸢",
    "fly": "一线放飞"
  },
  "rules": {
    "basis": "地点范围、展示主题、时段及模型按S41，卡片分配与叙事为策展设计。仅card字段表示收藏卡。编号1归artisan。",
    "grades": "A 原文电子文本、官方档案或现场记录；B 报道、转引或回忆；C 辅助材料。等级仅适用于所引事实。书目项不作史证。",
    "rights": "授权【待核】，禁止直接公开扫描件、邮票图、照片和音视频。图像复原另存，区分真实记录、文学叙述、艺术复原、AI图像、用户创作。",
    "visibility": {
      "隐藏": "不开放该期纸鸢入口，不否认地点存在",
      "背景": "仅地景，无点击",
      "回看": "仅开放历史资料",
      "开放": "限记录所述时期",
      "分期开放": "仅按年份清单",
      "晚清开放": "限晚清",
      "开放（约）": "暂定时期，标出年份待核"
    }
  },
  "firstRoute": {
    "sources": [
      "S42",
      "S0",
      "S19",
      "S41"
    ],
    "steps": [
      {
        "area": 4,
        "card": "spring",
        "quote": "q2"
      },
      {
        "area": 8,
        "card": "fly",
        "event": "2022-09-11",
        "caption": "转到当代园博园的节会放飞。活动在九月举行，与清明习俗分开展示。"
      },
      {
        "page": "home",
        "id": "park",
        "area": 6,
        "mode": "回看",
        "caption": "返回陶然亭，查看窑台旧事。"
      }
    ],
    "link": "window.Jingyuan.link('home','park')",
    "preciseHotspot": "park 进入陶然亭，窑台子区定位协议【待核】"
  },
  "periods": [
    "元代",
    "明代",
    "清代",
    "民国",
    "当代"
  ],
  "areas": [
    {
      "id": 1,
      "owner": "artisan",
      "scene": 1,
      "target": "店门",
      "name": "琉璃厂／哈记风筝铺",
      "address": "西城区琉璃厂中段路北仁威观一带",
      "period": "民国时期有店铺记载｜开业年份【待核】",
      "theme": "京城鸢匠统一入口",
      "brief": "京城鸢匠统一入口。通过家族树和师承图展示哈氏五代、曹氏各代的传承关系和代表作品。",
      "card": null,
      "summary": "店门只进入京城鸢匠，书中记店址，未给开业年。",
      "visibility": {
        "元代": "隐藏",
        "明代": "隐藏",
        "清代": "隐藏",
        "民国": "开放",
        "当代": "回看"
      },
      "model": "店面按民国街景示意，勿标为现营店铺。",
      "sources": [
        "S41",
        "S4",
        "S32"
      ]
    },
    {
      "id": 2,
      "owner": "culture",
      "scene": 1,
      "target": "风筝摊",
      "name": "琉璃厂街市",
      "address": "西城区南新华街与琉璃厂东、西街交会处一带",
      "period": "清代至民国｜乾隆二十三年（1758年）｜已有相关文献记载",
      "theme": "清明买鸢",
      "brief": "清明买鸢。介绍京城居民到琉璃厂选购纸鸢的习俗，以及风筝的做工与售价。",
      "card": "spring",
      "summary": "清明条将京制纸鸢的工巧、售价与琉璃厂市易并记。“数金”仅指部分精制品，不折算均价。沙燕竹架、纸面与提线另据近人记述。",
      "visibility": {
        "元代": "隐藏",
        "明代": "隐藏",
        "清代": "开放",
        "民国": "开放",
        "当代": "回看"
      },
      "model": "乾隆时期起显示风筝摊，早期窑址不设售鸢入口。",
      "sources": [
        "S41",
        "S0",
        "S27",
        "S28"
      ]
    },
    {
      "id": 3,
      "owner": "culture",
      "scene": 1,
      "target": "庙会区域",
      "name": "厂甸庙会／海王村",
      "address": "西城区琉璃厂东街海王村旧址一带",
      "period": "晚清、民国及当代｜1918年整顿庙市｜2018年庙会回归琉璃厂",
      "theme": "新春逛厂甸",
      "brief": "新春逛厂甸。介绍正月逛庙会、买沙燕风筝等年俗，讲述风筝艺人赶庙会、摆摊售鸢的故事。",
      "card": "fair",
      "summary": "正月列市与清明买鸢分讲。旧时海王村附近有风筝摊，沙燕是常见形制。艺人赶集作场景概述，具体摊主与单笔交易【待核】。2018年回归文市，不复原旧摊为实景。",
      "visibility": {
        "元代": "隐藏",
        "明代": "背景",
        "清代": "晚清开放",
        "民国": "开放",
        "当代": "分期开放"
      },
      "model": "1945年前后趋于衰落。2018年回归不代表恢复旧摊。",
      "modernYears": [
        2018
      ],
      "sources": [
        "S41",
        "S1",
        "S31",
        "S30",
        "S18",
        "S33",
        "S28"
      ]
    },
    {
      "id": 4,
      "owner": "culture",
      "scene": 2,
      "target": "京城四郊",
      "name": "京城四郊",
      "address": "清代北京城垣外不指定墓园",
      "period": "清代清明时节｜1758年已有文献记载",
      "theme": "清明放鸢",
      "brief": "清明放鸢。京城居民携纸鸢和线轴出城扫墓，祭扫后在坟前放飞风筝，相互较胜。",
      "card": "spring",
      "summary": "清明出城扫墓，带纸鸢与线轴，祭后在坟前放飞较胜。四郊是范围，不落到具体墓园。",
      "visibility": {
        "元代": "隐藏",
        "明代": "隐藏",
        "清代": "开放",
        "民国": "隐藏",
        "当代": "隐藏"
      },
      "model": "城外用放鸢人物作范围标记，不标具体墓址。",
      "sources": [
        "S41",
        "S0",
        "S27"
      ]
    },
    {
      "id": 5,
      "owner": "culture",
      "scene": 3,
      "target": "天桥四面钟",
      "name": "天桥四面钟",
      "address": "西城区禄长街北口与北纬路交会处一带",
      "period": "民国至20世纪50年代初｜约1919年建钟",
      "theme": "城南斗鸢",
      "brief": "城南斗鸢。借四面钟一带的放飞场景，介绍老北京人如何比扎工、画工和放飞技巧。",
      "card": "fly",
      "summary": "四面钟一带曾是放飞场。借此讲文斗看扎工、画工，武斗看起飞与操控。建钟时间不能当作比赛创始年，场地不精确到钟座。",
      "visibility": {
        "元代": "隐藏",
        "明代": "隐藏",
        "清代": "隐藏",
        "民国": "开放",
        "当代": "回看"
      },
      "model": "原钟于20世纪50年代初拆除，异地复建钟另址标注。",
      "sources": [
        "S41",
        "S12",
        "S24",
        "S25"
      ]
    },
    {
      "id": 6,
      "owner": "culture",
      "scene": 4,
      "target": "陶然亭窑台",
      "name": "陶然亭窑台",
      "address": "西城区陶然亭公园北门内环湖路西侧",
      "period": "暂归民国，年份【待核】｜清代已有茶馆记载",
      "theme": "梨园放鸢",
      "brief": "梨园放鸢。讲述梅兰芳等梨园人士在窑台放风筝、市民围观、茶馆代存大型风筝的故事。",
      "card": "fly",
      "summary": "据旧京回忆，梅兰芳、荀慧生、尚小云等到窑台放鸢，大风筝和线框可寄存在茶馆。围观细节与具体年份【待核】。清代茶馆仅作背景。",
      "visibility": {
        "元代": "隐藏",
        "明代": "隐藏",
        "清代": "背景",
        "民国": "开放（约）",
        "当代": "回看"
      },
      "model": "仅建土岗和放鸢人物，清代茶馆不能证明当时已在此放鸢。",
      "sources": [
        "S41",
        "S24"
      ]
    },
    {
      "id": 7,
      "owner": "culture",
      "scene": 5,
      "target": "永定门南广场",
      "name": "永定门南广场",
      "address": "北京中轴线永定门城楼南侧",
      "period": "当代，2020年3月14日｜有现场影像记录",
      "theme": "春日休闲",
      "brief": "春日休闲。通过广场放飞的影像，呈现当代北京市民的春日户外生活。",
      "card": "fly",
      "summary": "2020年3月14日的摄影报道记录市民在城楼南侧借春风放鸢。只描述当日，不推定历年习俗或当前开放许可。",
      "visibility": {
        "元代": "隐藏",
        "明代": "隐藏",
        "清代": "隐藏",
        "民国": "隐藏",
        "当代": "开放"
      },
      "model": "城楼南侧加放飞标记，按报道日期展示。",
      "sources": [
        "S41",
        "S10"
      ]
    },
    {
      "id": 8,
      "owner": "culture",
      "scene": 6,
      "target": "北京园博园",
      "name": "北京园博园",
      "address": "丰台区永定河西岸园博大道一带",
      "period": "当代，2015年、2018年｜及2022年有举办记录",
      "theme": "北京国际风筝节",
      "brief": "北京国际风筝节。展示集体放飞、风筝竞赛与国际交流，介绍不同届次的举办地点。",
      "card": "fly",
      "summary": "2015年多人共同放飞，2018年国际邀请赛与京津冀联谊赛同场，2022年线上交流与京内线下放飞并行。只把有地点证据的届次放在园博园。",
      "visibility": {
        "元代": "隐藏",
        "明代": "隐藏",
        "清代": "隐藏",
        "民国": "隐藏",
        "当代": "分期开放"
      },
      "model": "按有据届次展示，超出老城底图时用图外索引。",
      "modernYears": [
        2015,
        2018,
        2022
      ],
      "sources": [
        "S41",
        "S7",
        "S8",
        "S19",
        "S20"
      ]
    }
  ],
  "quotes": [
    {
      "id": "q1",
      "title": "帝京景物略",
      "section": "卷五·高梁桥",
      "text": "岁清明，桃柳当候，岸草遍矣。都人踏青高梁桥",
      "edition": "1635年，维基文库简体录文，底本页码【待核】",
      "limit": "只证踏青，不能标放鸢。",
      "sources": [
        "S2"
      ]
    },
    {
      "id": "q2",
      "title": "帝京岁时纪胜",
      "section": "三月·清明",
      "text": "各携纸鸢线轴，祭扫毕，即于坟前施放，较胜",
      "edition": "乾隆二十三年（1758）编，识典古籍录文，断句整理，底本页码【待核】",
      "limit": "清明四郊。该条另记“京制纸鸢，极尽工巧，有价值数金者”及琉璃厂市易。",
      "sources": [
        "S0",
        "S27"
      ]
    },
    {
      "id": "q3",
      "title": "燕京岁时记",
      "section": "一卷·厂甸儿",
      "text": "惟至正月，自初一日起，列市半月。",
      "edition": "维基文库录文；光绪三十二年（1906）文德斋刊本另有书目，未逐叶校勘。",
      "limit": "只证正月市集，不据此证明放晦气。",
      "sources": [
        "S1",
        "S31"
      ]
    },
    {
      "id": "q4",
      "title": "春明采风志",
      "section": "风筝摊（卷次【待核】）",
      "text": "常行沙燕，一尺以至丈二，折竹结架，作燕飞式",
      "edition": "首都图书馆转引沈太侔，原刊版本和页码【待核】",
      "limit": "转引只证形制，不能单凭此句定位庙会。",
      "sources": [
        "S28"
      ]
    },
    {
      "id": "q5",
      "title": "琉璃厂小志",
      "section": "第三章书肆变迁记·附其他行业",
      "text": "哈记风筝，在琉璃厂中间路北仁威观。",
      "edition": "超星录文，章节据版本研究。1962年北京出版社本，电子文本与该本对应页【待核】",
      "limit": "店址仅关联1，不作为2、3的具体摊址。",
      "sources": [
        "S4",
        "S32"
      ]
    }
  ],
  "sources": [
    {
      "id": "S2",
      "name": "帝京景物略·卷五·高梁桥",
      "author": "刘侗、于奕正",
      "date": "1635",
      "institution": "维基文库",
      "grade": "A",
      "locator": "https://zh.wikisource.org/zh-hans/%E5%B8%9D%E4%BA%AC%E6%99%AF%E7%89%A9%E7%95%A5/5",
      "rights": "【待核】",
      "relatedIds": [
        "quotes/q1",
        "timeline/1635",
        "boundaries/1"
      ]
    },
    {
      "id": "S0",
      "name": "帝京岁时纪胜·三月·清明",
      "author": "潘荣陛",
      "date": "1758",
      "institution": "识典古籍",
      "grade": "A",
      "locator": "https://www.shidianguji.com/book/NGJ892411999030488153506/chapter/1lrhvb0edbqjn",
      "rights": "【待核】",
      "relatedIds": [
        "areas/2",
        "areas/4",
        "quotes/q2",
        "timeline/1758",
        "boundaries/2",
        "firstRoute/1"
      ]
    },
    {
      "id": "S27",
      "name": "帝京岁时纪胜书目",
      "author": "潘荣陛",
      "date": "1758",
      "institution": "文献档案",
      "grade": "B",
      "locator": "https://gj.bpglunyang.com/home/books/detail.html?id=94",
      "rights": "【待核】",
      "relatedIds": [
        "areas/2",
        "areas/4",
        "quotes/q2",
        "timeline/1758"
      ]
    },
    {
      "id": "S1",
      "name": "燕京岁时记·厂甸儿",
      "author": "富察敦崇",
      "date": "1906刊本另见S31",
      "institution": "维基文库",
      "grade": "A",
      "locator": "https://zh.wikisource.org/zh-hans/%E7%87%95%E4%BA%AC%E6%AD%B2%E6%99%82%E8%A8%98",
      "rights": "【待核】",
      "relatedIds": [
        "areas/3",
        "quotes/q3",
        "timeline/1906",
        "boundaries/2"
      ]
    },
    {
      "id": "S31",
      "name": "燕京歳時記一卷",
      "author": "富察敦崇",
      "date": "1906",
      "institution": "CiNii书目·文德斋刊本",
      "grade": "A",
      "locator": "https://ge.nii.ac.jp/ncid/BD01474163",
      "rights": "【待核】",
      "relatedIds": [
        "areas/3",
        "quotes/q3",
        "timeline/1906"
      ]
    },
    {
      "id": "S28",
      "name": "北京风筝·基本介绍（转引春明采风志）",
      "author": "沈太侔（原著）",
      "date": "【待核】",
      "institution": "首都图书馆",
      "grade": "B",
      "locator": "https://www.clcn.net.cn/special/exhibition/links/HZ/kite.html",
      "rights": "【待核】",
      "relatedIds": [
        "areas/2",
        "areas/3",
        "quotes/q4",
        "boundaries/1"
      ]
    },
    {
      "id": "S4",
      "name": "琉璃厂小志·附其他行业",
      "author": "孙殿起辑",
      "date": "【待核】",
      "institution": "超星电子文本",
      "grade": "A",
      "locator": "https://mooc1.chaoxing.com/mooc-ans/ztnodedetailcontroller/visitnodedetail?_fromV2_=&_from_=&courseId=84756676&knowledgeId=84756684&rtag=",
      "rights": "【待核】",
      "relatedIds": [
        "areas/1",
        "quotes/q5"
      ]
    },
    {
      "id": "S32",
      "name": "孙殿起辑《琉璃厂小志》版本源流辨析",
      "author": "李忠义",
      "date": "2025-07-01",
      "institution": "北京号",
      "grade": "B",
      "locator": "https://xinwen.bjd.com.cn/content/s6863c0c8d5de817b102da44d.html",
      "rights": "【待核】",
      "relatedIds": [
        "areas/1",
        "quotes/q5"
      ]
    },
    {
      "id": "S30",
      "name": "厂甸庙会",
      "author": "【待核】",
      "date": "【待核】",
      "institution": "中国非物质文化遗产网",
      "grade": "A",
      "locator": "https://www.ihchina.cn/ccr_detail/15000/",
      "rights": "【待核】",
      "relatedIds": [
        "areas/3",
        "timeline/1918",
        "timeline/1945年前后"
      ]
    },
    {
      "id": "S18",
      "name": "厂甸庙会重回琉璃厂 陶然亭民俗庙会停办",
      "author": "【待核】",
      "date": "2018-02-07",
      "institution": "首都之窗",
      "grade": "A",
      "locator": "https://www.beijing.gov.cn/renwen/sy/whkb/201802/t20180207_1863148.html",
      "rights": "【待核】",
      "relatedIds": [
        "areas/3",
        "timeline/2018春节"
      ]
    },
    {
      "id": "S33",
      "name": "厂甸庙会有多“老”，就有多“新”",
      "author": "【待核】",
      "date": "2026-02-17",
      "institution": "新浪财经转载",
      "grade": "B",
      "locator": "https://finance.sina.com.cn/jjxw/2026-02-17/doc-inhnceie5172188.shtml",
      "rights": "【待核】",
      "relatedIds": [
        "areas/3"
      ]
    },
    {
      "id": "S12",
      "name": "天桥四面钟原址不在这儿，它背后还有一段商战传说",
      "author": "张琪、于丽爽等",
      "date": "2025",
      "institution": "北京日报客户端",
      "grade": "B",
      "locator": "https://xinwen.bjd.com.cn/content/s67b3636ee4b08edd28f52ab0.html",
      "rights": "【待核】",
      "relatedIds": [
        "areas/5",
        "timeline/约1919",
        "timeline/1950年代初"
      ]
    },
    {
      "id": "S24",
      "name": "北京人最喜欢的民间玩艺儿之一，揭秘老北京的风筝溯源",
      "author": "【待核】",
      "date": "2024",
      "institution": "北京日报客户端",
      "grade": "B",
      "locator": "https://peking.bjd.com.cn/content/s6604d05ae4b0641781567155.html",
      "rights": "【待核】",
      "relatedIds": [
        "areas/5",
        "areas/6",
        "boundaries/4"
      ]
    },
    {
      "id": "S25",
      "name": "百年金马风筝 老北京传统的“风筝季节”来了",
      "author": "【待核】",
      "date": "2017",
      "institution": "北京旅游网",
      "grade": "B",
      "locator": "https://www.visitbeijing.com.cn/article/47QrUE3siP0",
      "rights": "【待核】",
      "relatedIds": [
        "areas/5",
        "timeline/1950年代初"
      ]
    },
    {
      "id": "S10",
      "name": "永定门南广场 放飞风筝享受春光",
      "author": "王飞摄影报道",
      "date": "2020-03-14",
      "institution": "新京报",
      "grade": "A",
      "locator": "https://m.bjnews.com.cn/detail/158417865014252.html",
      "rights": "【待核】",
      "relatedIds": [
        "areas/7",
        "timeline/2020-03-14"
      ]
    },
    {
      "id": "S7",
      "name": "图片新闻·北京国际风筝节志愿服务",
      "author": "【待核】",
      "date": "2015",
      "institution": "中建二局",
      "grade": "B",
      "locator": "https://2bur.cscec.com/xwzx6/tpxw6/201505/2849106.html",
      "rights": "【待核】",
      "relatedIds": [
        "areas/8",
        "timeline/2015-04-11"
      ]
    },
    {
      "id": "S8",
      "name": "2018北京国际风筝节在园博园开幕",
      "author": "【待核】",
      "date": "2018-04-26",
      "institution": "国际在线",
      "grade": "B",
      "locator": "https://city.cri.cn/20180426/ce9ecf51-19c3-26da-a6f1-b4cabe27831e.html",
      "rights": "【待核】",
      "relatedIds": [
        "areas/8",
        "timeline/2018-04-26"
      ]
    },
    {
      "id": "S19",
      "name": "金秋丰台多姿多彩·第十届北京国际风筝节",
      "author": "陈静",
      "date": "2022-09-14",
      "institution": "丰台时报",
      "grade": "A",
      "locator": "https://www.bjft.gov.cn/fengtaishibao/html/2022-09/14/content_9502_15284624.htm",
      "rights": "【待核】",
      "relatedIds": [
        "areas/8",
        "timeline/2022-09-11",
        "firstRoute/1"
      ]
    },
    {
      "id": "S20",
      "name": "第十届北京国际风筝节国际风筝邀请赛举行",
      "author": "【待核】",
      "date": "2022-09-13",
      "institution": "新华网／华夏网",
      "grade": "B",
      "locator": "https://gd.huaxia.com/c/2022/09/13/1380296.shtml",
      "rights": "【待核】",
      "relatedIds": [
        "areas/8",
        "timeline/2013",
        "timeline/2022-09-11",
        "boundaries/3"
      ]
    },
    {
      "id": "S29",
      "name": "首届国际风筝会筹办报道",
      "author": "【待核】",
      "date": "1987-11-26",
      "institution": "人民日报第2版转载",
      "grade": "B",
      "locator": "https://cn.govopendata.com/renminribao/1987/11/26/2/",
      "rights": "【待核】",
      "relatedIds": [
        "boundaries/3"
      ]
    },
    {
      "id": "S6",
      "name": "第29届奥林匹克运动会——会徽和吉祥物",
      "author": "【待核】",
      "date": "2005-11-12",
      "institution": "中国邮政邮票印制局",
      "grade": "A",
      "locator": "https://stampprint.chinapost.com.cn/ypc/report/1909/7452-1.html",
      "rights": "【待核】",
      "relatedIds": [
        "timeline/2005-11-12",
        "stamps/2005-28（6-6）J"
      ]
    },
    {
      "id": "S23",
      "name": "五个可爱亲密小伙伴福娃 吉祥物寓意全解密",
      "author": "佚名",
      "date": "2005-11-13",
      "institution": "中国海洋大学转载",
      "grade": "B",
      "locator": "https://news.ouc.edu.cn/2005/1113/c88a28010/page.htm",
      "rights": "【待核】",
      "relatedIds": [
        "timeline/2005-11-12",
        "stamps/2005-28（6-6）J"
      ]
    },
    {
      "id": "S15",
      "name": "风筝（三）发行通告",
      "author": "中国邮政",
      "date": "2023-09-09",
      "institution": "中国邮政集团",
      "grade": "A",
      "locator": "https://www.chinapost.com.cn/cn/stamp/2309/3598-1.html",
      "rights": "【待核】",
      "relatedIds": [
        "timeline/2023-09-09",
        "stamps/2023-18"
      ]
    },
    {
      "id": "S16",
      "name": "纸鸢飞舞方寸间",
      "author": "【待核】",
      "date": "2022-04-29",
      "institution": "湖南日报",
      "grade": "B",
      "locator": "https://hnrb.hunantoday.cn/hnrb_epaper/html/2022-04/29/content_1575073.htm?div=-1",
      "rights": "【待核】",
      "relatedIds": [
        "timeline/1980-05-10",
        "stamps/T50"
      ]
    },
    {
      "id": "S17",
      "name": "T115 Kites (2nd Set)",
      "author": "【待核】",
      "date": "1987（发行）",
      "institution": "China Stamps",
      "grade": "C",
      "locator": "https://www.xabusiness.com/china-stamps-1987/t115.htm",
      "rights": "【待核】",
      "relatedIds": [
        "timeline/1987-04-01",
        "stamps/T115"
      ]
    },
    {
      "id": "S36",
      "name": "清嘉录·放断鹞",
      "author": "顾禄",
      "date": "清",
      "institution": "识典古籍",
      "grade": "A",
      "locator": "https://www.shidianguji.com/zh/book/GJDS003/chapter/GJDS003_73",
      "rights": "【待核】",
      "relatedIds": [
        "boundaries/2"
      ]
    },
    {
      "id": "S35",
      "name": "红楼梦·程甲本第七十回",
      "author": "曹雪芹等",
      "date": "清",
      "institution": "维基文库",
      "grade": "A",
      "locator": "https://zh.wikisource.org/zh-hant/%E7%B4%85%E6%A8%93%E5%A4%A2%EF%BC%88%E7%A8%8B%E7%94%B2%E6%9C%AC%EF%BC%89/%E4%B8%83%E5%8D%81",
      "rights": "【待核】",
      "relatedIds": [
        "boundaries/2"
      ]
    },
    {
      "id": "S37",
      "name": "风筝制作技艺（北京风筝哈制作技艺）",
      "author": "【待核】",
      "date": "2008（公布）",
      "institution": "中国非物质文化遗产网",
      "grade": "A",
      "locator": "https://www.ihchina.cn/art/detail/id/14436.html",
      "rights": "【待核】",
      "relatedIds": [
        "timeline/2008"
      ]
    },
    {
      "id": "S38",
      "name": "风筝制作技艺（北京风筝制作技艺）东城",
      "author": "【待核】",
      "date": "2011（公布）",
      "institution": "中国非物质文化遗产网",
      "grade": "A",
      "locator": "https://www.ihchina.cn/project_details/14438",
      "rights": "【待核】",
      "relatedIds": [
        "timeline/2011"
      ]
    },
    {
      "id": "S39",
      "name": "风筝制作技艺（北京风筝制作技艺）海淀",
      "author": "【待核】",
      "date": "2011（公布）",
      "institution": "中国非物质文化遗产网",
      "grade": "A",
      "locator": "https://www.ihchina.cn/art/detail/id/14439.html",
      "rights": "【待核】",
      "relatedIds": [
        "timeline/2011"
      ]
    },
    {
      "id": "S40",
      "name": "邮票上的文化记忆",
      "author": "【待核】",
      "date": "2025-05-20",
      "institution": "【待核】",
      "grade": "B",
      "locator": "resource/邮票上的文化记忆(1).pdf 第1页，报纸08版",
      "rights": "【待核】",
      "relatedIds": [
        "timeline/1980-05-10",
        "timeline/1987-04-01",
        "timeline/2023-09-09",
        "stamps/T50",
        "stamps/T115",
        "stamps/2023-18"
      ]
    },
    {
      "id": "S41",
      "name": "北京纸鸢数字记忆专题地图节点预留表",
      "author": "项目组",
      "date": "【待核】",
      "institution": "项目组",
      "grade": "策展",
      "locator": "同名docx表1、表2，按序号对应",
      "rights": "【待核】",
      "relatedIds": [
        "areas/1",
        "areas/2",
        "areas/3",
        "areas/4",
        "areas/5",
        "areas/6",
        "areas/7",
        "areas/8",
        "boundaries/4",
        "firstRoute/1"
      ]
    },
    {
      "id": "S42",
      "name": "04-鸢起京华-culture.txt、北京纸鸢网站设计与开发指令V3.0.md",
      "author": "项目组",
      "date": "【待核】",
      "institution": "项目组",
      "grade": "策展",
      "locator": "专题任务及共用资源与接入",
      "rights": "【待核】",
      "relatedIds": [
        "boundaries/4",
        "firstRoute/1"
      ]
    },
    {
      "id": "S43",
      "name": "文人笔下的旧京风情",
      "author": "于润琦编著",
      "date": "【待核】",
      "institution": "中国画报出版社",
      "grade": "书目",
      "locator": "resource/同名PDF第3、4页，仅核书目",
      "rights": "【待核】",
      "relatedIds": []
    },
    {
      "id": "S44",
      "name": "民间风筝",
      "author": "冯骥才主编，刘慧、古易前编著",
      "date": "【待核】",
      "institution": "【待核】",
      "grade": "书目",
      "locator": "resource/同名PDF第3、4页，仅核书目",
      "rights": "【待核】",
      "relatedIds": []
    },
    {
      "id": "S45",
      "name": "风筝史话",
      "author": "徐艺乙",
      "date": "1992年3月第2次印刷",
      "institution": "北京工艺美术出版社",
      "grade": "书目",
      "locator": "resource/同名PDF第4页，仅核书目",
      "rights": "【待核】",
      "relatedIds": []
    }
  ],
  "stamps": [
    {
      "date": "1980-05-10",
      "code": "T50",
      "title": "风筝",
      "patterns": [
        "雏燕",
        "瘦燕",
        "半瘦燕",
        "比翼燕"
      ],
      "note": "北京燕形风筝，图谱作者归属有争议。",
      "sources": [
        "S40",
        "S16"
      ],
      "card": "stamp",
      "area": null
    },
    {
      "date": "1987-04-01",
      "code": "T115",
      "title": "风筝（第二组）",
      "patterns": [
        "鹰",
        "龙头蜈蚣",
        "八卦",
        "凤凰"
      ],
      "note": "多地风筝形制，不能全部归为北京。",
      "sources": [
        "S40",
        "S17"
      ],
      "card": "stamp",
      "area": null
    },
    {
      "date": "2005-11-12",
      "code": "2005-28（6-6）J",
      "title": "第29届奥林匹克运动会——会徽和吉祥物",
      "patterns": [
        "福娃妮妮"
      ],
      "note": "全套六枚中的第六枚，造型借鉴北京沙燕。",
      "sources": [
        "S6",
        "S23"
      ],
      "card": "stamp",
      "area": null
    },
    {
      "date": "2023-09-09",
      "code": "2023-18",
      "title": "风筝（三）",
      "patterns": [
        "金玉满堂",
        "瑞狮如意",
        "仙鹤童子",
        "葫芦万代"
      ],
      "note": "文献别名《风筝（第三组）》，按中国邮政正式名称展示，涵盖多地流派。",
      "sources": [
        "S15",
        "S40"
      ],
      "card": "stamp",
      "area": null
    }
  ],
  "timeline": [
    {
      "date": "1635",
      "text": "高梁桥清明踏青，仅背景",
      "areas": [],
      "sources": [
        "S2"
      ]
    },
    {
      "date": "1758",
      "text": "《帝京岁时纪胜》载清明放鸢与琉璃厂市易，非习俗起始年",
      "areas": [
        2,
        4
      ],
      "sources": [
        "S0",
        "S27"
      ]
    },
    {
      "date": "1906",
      "text": "文德斋刊《燕京岁时记》，厂甸条记正月列市",
      "areas": [
        3
      ],
      "sources": [
        "S31",
        "S1"
      ]
    },
    {
      "date": "1918",
      "text": "市政整顿，正月初一至十五围绕厂甸和海王村公园设市",
      "areas": [
        3
      ],
      "sources": [
        "S30"
      ]
    },
    {
      "date": "约1919",
      "text": "城南游艺园建四面钟",
      "areas": [
        5
      ],
      "sources": [
        "S12"
      ]
    },
    {
      "date": "1945年前后",
      "text": "厂甸庙会趋于衰落",
      "areas": [
        3
      ],
      "sources": [
        "S30"
      ]
    },
    {
      "date": "1950年代初",
      "text": "修路拆除原四面钟，今钟异地复建",
      "areas": [
        5
      ],
      "sources": [
        "S12",
        "S25"
      ]
    },
    {
      "date": "1980-05-10",
      "text": "T50《风筝》发行",
      "areas": [],
      "card": "stamp",
      "sources": [
        "S40",
        "S16"
      ]
    },
    {
      "date": "1987-04-01",
      "text": "T115《风筝（第二组）》发行",
      "areas": [],
      "card": "stamp",
      "sources": [
        "S40",
        "S17"
      ]
    },
    {
      "date": "2005-11-12",
      "text": "2005-28（6-6）J《第29届奥林匹克运动会——会徽和吉祥物》发行",
      "areas": [],
      "card": "stamp",
      "sources": [
        "S6",
        "S23"
      ]
    },
    {
      "date": "2008",
      "text": "北京风筝哈制作技艺列入国家级非遗扩展项目（海淀）",
      "areas": [],
      "sources": [
        "S37"
      ]
    },
    {
      "date": "2011",
      "text": "北京风筝制作技艺列入国家级非遗扩展项目，东城扎燕与海淀曹氏分别著录",
      "areas": [],
      "sources": [
        "S38",
        "S39"
      ]
    },
    {
      "date": "2013",
      "text": "北京国际风筝节创办，本条不定位首届场地",
      "areas": [],
      "sources": [
        "S20"
      ]
    },
    {
      "date": "2015-04-11",
      "text": "北京园博园举行北京国际风筝节，中外爱好者共同放飞",
      "areas": [
        8
      ],
      "sources": [
        "S7"
      ]
    },
    {
      "date": "2018春节",
      "text": "厂甸庙会回归琉璃厂文市区，不设临时商摊",
      "areas": [
        3
      ],
      "sources": [
        "S18"
      ]
    },
    {
      "date": "2018-04-26",
      "text": "北京园博园举办国际风筝邀请赛暨京津冀风筝联谊赛",
      "areas": [
        8
      ],
      "sources": [
        "S8"
      ]
    },
    {
      "date": "2020-03-14",
      "text": "永定门南广场市民放飞影像",
      "areas": [
        7
      ],
      "sources": [
        "S10"
      ]
    },
    {
      "date": "2022-09-11",
      "text": "第十届北京国际风筝节在北京园博园举办邀请赛及交流赛，线上线下结合",
      "areas": [
        8
      ],
      "sources": [
        "S19",
        "S20"
      ]
    },
    {
      "date": "2023-09-09",
      "text": "2023-18《风筝（三）》发行",
      "areas": [],
      "card": "stamp",
      "sources": [
        "S15",
        "S40"
      ]
    }
  ],
  "boundaries": [
    {
      "text": "高梁桥仅作清明踏青背景，万柳堂仅作踏青听莺背景，两者均不设放飞点。",
      "sources": [
        "S2",
        "S28"
      ]
    },
    {
      "text": "《清嘉录》放断鹞属江南风俗，《红楼梦》程甲本第七十回放晦气属文学叙述。北京清明只据坟前施放较胜，不引用网传《燕京岁时记》放晦气句。",
      "sources": [
        "S36",
        "S35",
        "S0",
        "S1"
      ]
    },
    {
      "text": "1988年门头沟北京国际风筝会与2013年创办的北京国际风筝节分列，前者所据为1987年筹办报道，不计入园博园届次。",
      "sources": [
        "S29",
        "S20"
      ]
    },
    {
      "text": "窑台暂归民国，年份【待核】。清代茶馆不证明放鸢。禁止将当代公园活动倒推为古代原址习俗。",
      "sources": [
        "S41",
        "S24",
        "S42"
      ]
    }
  ],
  "imagePairs": []
};