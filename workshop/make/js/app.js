/* ==========================================================
   数字工坊 · 界面与流程
   五步：择形制 → 糊纸面 → 绘燕纹 → 题名寄意 → 成鸢放飞
   ========================================================== */
(function () {
  'use strict';

  var SHAPES = window.SHAPES || [];
  var MOTIFS_ALL = (window.MOTIFS && window.MOTIFS.motifs) || [];
  var MANUAL = (window.MOTIFS && window.MOTIFS.manual) || [];
  var REFS = window.REFS || [];
  var TEX = window.WorkshopTextures;

  var STEP_INFO = [
    { n: 1, hint: '第一步 · 先认一认六种扎燕', next: '糊纸面' },
    { n: 2, hint: '第二步 · 选一张纸，把燕身糊起来', next: '绘燕纹' },
    { n: 3, hint: '第三步 · 添纹样，或自己动笔', next: '题名寄意' },
    { n: 4, hint: '第四步 · 给它取个名字，写下想说的话', next: '成鸢' },
    { n: 5, hint: '第五步 · 收下这张卡片，或让它飞一次', next: '' }
  ];

  var CATS = [
    { key: 'all', name: '全部' },
    { key: 'head', name: '燕首' },
    { key: 'flower', name: '花卉' },
    { key: 'cloud', name: '卷云' },
    { key: 'animal', name: '虫鸟' },
    { key: 'band', name: '腰彩' },
    { key: 'tail', name: '燕尾' }
  ];

  var WISHES = [
    '愿春风借力，纸鸢上青云。',
    '一岁一清明，岁岁皆平安。',
    '愿家中长辈，福寿安康。',
    '此心向远，如鸢在空。',
    '旧时的燕，今日还认得回家的路。'
  ];

  var SEALS = ['鸢', '燕', '春', '念', '安', '忆'];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var state = {
    step: 1,
    shape: null,
    material: TEX.list[0].key,
    name: '',
    wish: '',
    seal: '鸢',
    cat: 'all',
    tool: 'select',
    lastColor: '#A42E1C'
  };

  var studio = null;
  var els = {};
  var cardCanvas = null;

  /* ---------------- 初始化 ---------------- */
  function init() {
    els = {
      steps: $('#wsSteps'),
      hint: $('#wsStepHint'),
      left: $('#wsLeft'),
      right: $('#wsRight'),
      wrap: $('#wsCanvasWrap'),
      paper: $('#wsPaper'),
      motifs: $('#wsMotifs'),
      strokes: $('#wsStrokes'),
      overlay: $('#wsOverlay'),
      loading: $('#wsLoading'),
      empty: $('#wsEmpty'),
      caption: $('#wsCaption'),
      cardView: $('#wsCardView'),
      prev: $('#wsPrev'),
      next: $('#wsNext'),
      reset: $('#wsReset'),
      count: $('#wsCount'),
      fly: $('#wsFly'),
      flyKite: $('#wsFlyKite'),
      flyWord: $('#wsFlyWord'),
      flyActions: $('#wsFlyActions'),
      lightbox: $('#wsLightbox'),
      lbTitle: $('#wsLbTitle'),
      lbNote: $('#wsLbNote'),
      lbGrid: $('#wsLbGrid'),
      lbClose: $('#wsLbClose')
    };

    studio = new window.WorkshopStudio({
      paper: els.paper,
      motifs: els.motifs,
      strokes: els.strokes,
      overlay: els.overlay,
      wrap: els.wrap,
      shapes: SHAPES,
      motifsData: MOTIFS_ALL,
      textures: TEX,
      onChange: onStudioChange,
      onSelect: onMotifSelect,
      onOutside: function () { toast('笔要落在燕身里，轮廓外画不上'); },
      onStroke: function () { markProgress('paint'); }
    });

    studio.preload().then(function () {
      els.loading.hidden = true;
      if (SHAPES.length) {
        var initial=SHAPES.find(x=>x.key===new URLSearchParams(location.search).get('form'))||SHAPES[0];
        studio.setShape(initial.key, true);
        state.shape = initial.key;
      }
      studio.setSize();
      renderAll();
    });

    bindChrome();
    window.addEventListener('hashchange', onHash);
    onHash();
  }

  function onHash() {
    var m = /^#(shape|paper|paint|name|done)/.exec(location.hash);
    if (!m) return;
    var map = { shape: 1, paper: 2, paint: 3, name: 4, done: 5 };
    goStep(map[m[1]], true);
  }

  /* ---------------- 主渲染 ---------------- */
  function renderAll() {
    renderSteps();
    renderLeft();
    renderRight();
    renderBottom();
    renderCaption();
    renderStageTag();
    if (state.step === 5) renderCard();
  }

  function renderSteps() {
    var lis = $$('li', els.steps);
    lis.forEach(function (li, i) {
      var n = i + 1;
      li.classList.toggle('is-current', n === state.step);
      li.classList.toggle('is-done', n < state.step);
      var b = $('button', li);
      if (n === state.step) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
      // 已完成的步骤把数字换成勾
      var i2 = $('i', b);
      if (n < state.step) {
        if (!$('b', i2)) i2.innerHTML = '<b class="workshop-sr">已完成</b>';
      }
    });
    els.hint.textContent = STEP_INFO[state.step - 1].hint;
  }

  function renderStageTag() {
    var wrap = els.wrap;
    var tag = $('.workshop-stage-tag', wrap);
    if (!tag) {
      tag = document.createElement('p');
      tag.className = 'workshop-stage-tag';
      wrap.appendChild(tag);
    }
    var s = SHAPES.filter(function (x) { return x.key === state.shape; })[0];
    tag.innerHTML = '<b>' + (s ? s.name : '') + '</b>';
    tag.hidden = !s;
  }

  function renderCaption() {
    var s = SHAPES.filter(function (x) { return x.key === state.shape; })[0];
    if (state.step === 1) {
      els.caption.innerHTML = s ? s.desc : '';
    } else if (state.step === 2) {
      els.caption.innerHTML = '点击左侧材质，纸面会立刻糊进轮廓里；纹理只留在燕身内。';
    } else if (state.step === 3) {
      els.caption.innerHTML = '点左侧纹样加入画布，拖动、缩放、旋转都可；也可用右侧画笔自己画。所有笔迹不会出界。';
    } else if (state.step === 4) {
      els.caption.innerHTML = '这一步在右侧填写。写完点“下一步”就成了。';
    } else {
      els.caption.innerHTML = '卡片可以下载为 PNG，也可以让它飞一次。';
    }
  }

  /* ---------------- 左侧素材库 ---------------- */
  function renderLeft() {
    var html = '';
    if (state.step === 1) {
      // 只留六张形制卡，不加“形制六种 / 6 类图版”这类说明小字
      html += '<section class="workshop-sec">' + formList() + '</section>';
    } else if (state.step === 2) {
      html += panel('纸面材质', '八种', materialList());
      html += '<section class="workshop-sec">' + panelHead('选纸小记', '') +
        '<p class="workshop-formhint-note" style="margin:0">扎燕多糊高丽纸或绢：生宣吸水，笔痕发毛；绢面经纬可见，色沉在底下。纹理只在燕身内。</p></section>';
    } else if (state.step === 3) {
      html += '<section class="workshop-sec">' + panelHead('传统纹样', MOTIFS_ALL.length + ' 枚') +
        '<div class="workshop-motifbar" id="wsCats">' +
        CATS.map(function (c) {
          return '<button type="button" class="workshop-chip" data-cat="' + c.key + '" aria-pressed="' +
            (state.cat === c.key) + '">' + c.name + '</button>';
        }).join('') + '</div>' +
        '<div class="workshop-motifs" id="wsMotifGrid">' + motifGrid() + '</div></section>';
      html += '<section class="workshop-sec">' + panelHead('创作参考', '') +
        '<div class="workshop-refs" id="wsRefs">' + refGrid(3) + '</div><small>点图浏览全部 75 张参考图 · 课程学习使用，授权待核</small><a class="workshop-jylink" target="_blank" rel="noopener" href="../index.html#motifs">查阅纹样题解 ↗</a></section>';
    } else if (state.step === 4) {
      html += panel('形制与纸', '当前', smallSummary());
      html += '<section class="workshop-sec">' + panelHead('可选形制', '换形会清空画面') +
        '<div class="workshop-forms" id="wsFormMini">' + formList(true) + '</div></section>';
    } else {
      html += panel('作品信息', '', smallSummary());
      html += '<section class="workshop-sec">' + panelHead('创作说明', '') +
        '<p class="workshop-formhint-note" style="margin:0">这只燕的形制来自《曹雪芹扎燕风筝图谱考工志》的图版，' +
        '纹样取自图版，由你拼配，笔迹出自你手。它属于“用户创作”，与原作区分标注。</p></section>';
    }
    els.left.innerHTML = html;
    bindLeft();
    /* renderLeft 用 innerHTML 重建左栏，旧样张 canvas 随之销毁；
       必须在这里重画，否则第2步的 8 张材质样张会变成空白框。 */
    paintSwatches();
  }

  function panel(title, sub, body) {
    return '<section class="workshop-sec">' + panelHead(title, sub) + body + '</section>';
  }
  function panelHead(title, sub) {
    return '<header class="workshop-ph"><h2>' + title + '</h2>' + (sub ? '<small>' + sub + '</small>' : '') + '</header>';
  }

  function formList(mini) {
    return '<div class="workshop-forms">' + SHAPES.map(function (s) {
      var d = s.path;
      return '<button type="button" class="workshop-form" data-shape="' + s.key + '" aria-pressed="' +
        (state.shape === s.key) + '" title="' + s.name + '：' + s.desc + '">' +
        '<svg viewBox="0 0 1000 1000" aria-hidden="true"><path d="' + d + '"/></svg>' +
        '<b>' + s.name + '</b>' +
        '</button>';
    }).join('') + '</div>';
  }

  function materialList() {
    return '<div class="workshop-mats">' + TEX.list.map(function (m) {
      return '<button type="button" class="workshop-mat" data-mat="' + m.key + '" aria-pressed="' +
        (state.material === m.key) + '">' +
        '<span class="workshop-mat-swatch" data-swatch="' + m.key + '"></span>' +
        '<b>' + m.name + '</b><small>' + m.note + '</small></button>';
    }).join('') + '</div>';
  }

  function motifGrid() {
    var list = MOTIFS_ALL.filter(function (m) {
      return state.cat === 'all' || m.cat === state.cat;
    });
    if (!list.length) return '<p class="workshop-layers-empty">这一栏还没有可用的纹样。</p>';
    return list.map(function (m) {
      return '<button type="button" class="workshop-motif" data-motif="' + m.id + '" title="' + m.note + '">' +
        '<img src="' + m.file + '" alt="' + m.name + '" loading="lazy">' +
        '<b>' + m.name + '</b></button>';
    }).join('');
  }

  function refGrid(limit) {
    var list = limit ? REFS.slice(0, limit) : REFS;
    return list.map(function (r) {
      return '<button type="button" class="workshop-ref" data-ref="' + r.id + '" title="P' + r.page + ' · ' + r.title + '">' +
        '<img data-art="' + r.file + '" alt="' + r.title + r.form + '" loading="lazy">' +
        '<span>' + r.form + '</span></button>';
    }).join('');
  }

  function smallSummary() {
    var s = SHAPES.filter(function (x) { return x.key === state.shape; })[0];
    var mat = TEX.list.filter(function (m) { return m.key === state.material; })[0];
    return '<dl style="margin:0;display:grid;grid-template-columns:auto 1fr;gap:5px 12px;font-size:12.5px">' +
      '<dt style="color:#7A8C88">形制</dt><dd style="margin:0;color:#162F32">' + (s ? s.name : '—') + '</dd>' +
      '<dt style="color:#7A8C88">纸面</dt><dd style="margin:0;color:#162F32">' + (mat ? mat.name : '—') + '</dd>' +
      '<dt style="color:#7A8C88">纹样</dt><dd style="margin:0;color:#162F32">' + studio.motifs.length + ' 枚</dd>' +
      '<dt style="color:#7A8C88">笔迹</dt><dd style="margin:0;color:#162F32">' + studio.strokes.length + ' 笔</dd>' +
      '</dl>';
  }

  /* ---------------- 右侧工具 ---------------- */
  function renderRight() {
    var html = '';
    if (state.step === 1) {
      html += panel('起手', '',
        '<p class="workshop-formhint-note" style="margin:0">扎燕分六型，各有体势。' +
        '点左侧任一形制，画布即刻换成它的空白轮廓；选定之后，纸、纹、笔都长在这副骨架上。</p>');
      html += '<section class="workshop-sec">' + panelHead('形制要点', '') + formNotes() +
        jyLink('artisan:fei', '人物档案', '费保龄 · 扎燕风筝') + '</section>';
    } else if (state.step === 2) {
      html += panel('糊纸', '', '<p class="workshop-formhint-note" style="margin:0">挑一块纸或绢，' +
        '纹理与颜色只留在燕身之内，翅膀外仍是干净的白。</p>');
      html += '<section class="workshop-sec">' + panelHead('纸鸢小记', '') +
        '<p class="workshop-formhint-note" style="margin:0">档风面要绷平。传统做法是在纸背刷薄浆，沿竹条压边收口；' +
        '这一步在数字工坊里，就由“轮廓裁剪”替你做。</p></section>';
      html += '<section class="workshop-sec">' + panelHead('四艺', '') +
        '<p class="workshop-formhint-note" style="margin:0">《南鹞北鸢考工志》讲风筝的扎、糊、绘、放四艺。' +
        '五步里，择形制是扎，糊纸面是糊，绘燕纹是绘，成鸢放飞是放；中间“题名寄意”，是替这只燕说一句话。</p></section>';
    } else if (state.step === 3) {
      html += '<section class="workshop-sec">' + panelHead('绘制工具', '') + toolGrid() + brushRow() + '</section>';
      html += '<section class="workshop-sec">' + panelHead('颜色', '') + colorGrid() + hueRow() + '</section>';
      html += '<section class="workshop-sec">' + panelHead('对称', '') +
        '<button type="button" class="workshop-toggle" id="wsSym" aria-pressed="' + studio.symmetry + '">' +
        '<i>左右对称<i2></i2><small>画一笔，另一侧自动镜出</small></i>' +
        '<span class="workshop-toggle-track" aria-hidden="true"></span></button></section>';
      html += '<section class="workshop-sec">' + panelHead('纹样与图层', studio.motifs.length + ' 枚') + layerList() + quickTools() + '</section>';
    } else if (state.step === 4) {
      html += namingPanel();
    } else {
      html += donePanel();
    }
    els.right.innerHTML = html;
    bindRight();
    paintSwatches();
    applyJingyuanLinks(els.right);
  }

  /* 跨专题人物档案链接。公共脚本加载后由 window.Jingyuan.link('artisan','fei')
     生成目标地址（见 integration.md）；独立开发未加载 ../shared/site.js 时保留
     相对路径回退，接入后无需改页面结构。 */
  function jyLink(target, kicker, label) {
    return '<a class="workshop-jylink" data-jy-link="' + target + '" href="../artisan/index.html">' +
      '<small>' + kicker + '</small><b>' + label + '</b><i>→</i></a>';
  }
  function applyJingyuanLinks(root) {
    $$('[data-jy-link]', root || document).forEach(function (a) {
      var p = (a.getAttribute('data-jy-link') || '').split(':');
      if (p.length !== 2) return;
      var J = window.Jingyuan;
      if (!J || typeof J.link !== 'function') return;
      var url = '';
      try { url = J.link(p[0], p[1]); } catch (e) { url = ''; }
      if (url) a.href = url;
    });
  }

  function formNotes() {
    return '<div class="workshop-formhint">' + SHAPES.map(function (s) {
      return '<article><h3>' + s.name + '</h3><p>' + s.desc + '</p></article>';
    }).join('') + '</div>';
  }

  var TOOLS = [
    { key: 'select', name: '选择', icon: '<path d="M5 3l13 8-5.5 1.5L10 19z"/>' },
    { key: 'brush', name: '画笔', icon: '<path d="M4 20c3 1 5-1 5-4 0-1.5 1-2 2-2l7-7a2 2 0 0 0-3-3l-7 7c0 1-.5 2-2 2-3 0-5 2-4 5z"/>' },
    { key: 'eraser', name: '橡皮', icon: '<path d="M7 18l-3-3 8-8 6 6-5 5H7zM4 21h16"/>' },
    { key: 'pick', name: '取色', icon: '<path d="M20 4l-1.5 1.5m-3-3L18 5M15 6l3 3M4 20l1-4 9-9 3 3-9 9-4 1z"/>' },
    { key: 'mirror', name: '镜像', icon: '<path d="M12 3v18M8 7L3 12l5 5M16 7l5 5-5 5"/>' },
    { key: 'undo', name: '撤销', icon: '<path d="M9 7H4V2M4 7a8 8 0 1 1-1 8"/>' },
    { key: 'redo', name: '重做', icon: '<path d="M15 7h5V2M20 7a8 8 0 1 0 1 8"/>' },
    { key: 'clear', name: '清笔迹', icon: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>' }
  ];

  function toolGrid() {
    return '<div class="workshop-tools">' + TOOLS.map(function (t) {
      var pressed = (t.key === state.tool) ? ' aria-pressed="true"' : ' aria-pressed="false"';
      var dis = (t.key === 'undo' && !studio.canUndo()) || (t.key === 'redo' && !studio.canRedo()) ? ' disabled' : '';
      return '<button type="button" class="workshop-tool" data-tool="' + t.key + '"' + pressed + dis + '>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true">' + t.icon + '</svg>' + t.name + '</button>';
    }).join('') + '</div>';
  }

  function brushRow() {
    return '<div class="workshop-range">' +
      '<label style="font:400 11.5px var(--sans);color:var(--ink-3)">粗细</label>' +
      '<input type="range" id="wsWidth" min="2" max="46" step="1" value="' + studio.width + '" aria-label="笔触粗细">' +
      '<span class="workshop-val" id="wsWidthVal">' + studio.width + '</span></div>';
  }

  var COLORS = ['#A42E1C', '#C0392B', '#D98C3F', '#CFA86B', '#3F6B39', '#244C4B', '#2E5A78', '#3A4356', '#6B4A78', '#162F32', '#8C7B5E', '#E8DFC8', '#FFFFFF', '#7E8B93', '#B8895C', '#5B7160'];

  function colorGrid() {
    return '<div class="workshop-swatches">' + COLORS.map(function (c) {
      return '<button type="button" class="workshop-sw" data-color="' + c + '" style="background:' + c + '" aria-label="颜色 ' + c + '" aria-pressed="' +
        (studio.color.toLowerCase() === c.toLowerCase()) + '"></button>';
    }).join('') + '</div>';
  }

  function hueRow() {
    return '<div class="workshop-sw-row"><label>调色</label>' +
      '<div class="workshop-hue" id="wsHue" title="点选色带取色"></div>' +
      '<input type="color" id="wsPick" value="' + studio.color + '" aria-label="自定义颜色"></div>';
  }

  function layerList() {
    if (!studio.motifs.length) {
      return '<p class="workshop-layers-empty">还没有纹样。从左侧点一枚试试，它会落在燕身正中。</p>';
    }
    var list = studio.motifs.slice().reverse();
    return '<div class="workshop-layers">' + list.map(function (m) {
      var d = MOTIFS_ALL.filter(function (x) { return x.id === m.id; })[0];
      return '<div class="workshop-layer" data-uid="' + m.uid + '" role="button" tabindex="0" aria-pressed="' +
        (studio.selected === m.uid) + '">' +
        '<img src="' + (d ? d.file : '') + '" alt="">' +
        '<span>' + m.name + '</span>' +
        '<em>' + Math.round(m.scale * 100) + '%</em>' +
        '<button type="button" class="workshop-layer-del" data-del="' + m.uid + '" aria-label="删除 ' + m.name + '">×</button>' +
        '</div>';
    }).join('') + '</div>';
  }

  function quickTools() {
    return '<div class="workshop-quick">' +
      '<button type="button" data-quick="mirror" title="沿中线镜像复制"><svg viewBox="0 0 24 24"><path d="M12 3v18M8 7L3 12l5 5M16 7l5 5-5 5"/></svg>镜像</button>' +
      '<button type="button" data-quick="bigger" title="放大"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>放大</button>' +
      '<button type="button" data-quick="smaller" title="缩小"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>缩小</button>' +
      '<button type="button" data-quick="del" title="删除所选"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>删除</button>' +
      '</div>';
  }

  function namingPanel() {
    return '<section class="workshop-sec">' + panelHead('题名', '') +
      '<div class="workshop-naming">' +
      '<div class="workshop-field"><label for="wsName">给这只燕取个名字<span id="wsNameLen">0 / 12</span></label>' +
      '<input id="wsName" maxlength="12" placeholder="例如：三月的风" value="' + esc(state.name) + '"></div>' +
      '<div class="workshop-field"><label for="wsWish">写一句想说的话<span id="wsWishLen">0 / 80</span></label>' +
      '<textarea id="wsWish" maxlength="80" placeholder="祝福、愿望，或只是此刻的心情。它会印在卡片上。">' + esc(state.wish) + '</textarea></div>' +
      '<div class="workshop-field"><label>想借一句现成的话</label>' +
      '<div class="workshop-wishes">' + WISHES.map(function (w) {
        return '<button type="button" class="workshop-wish" data-wish="' + esc(w) + '">' + w + '</button>';
      }).join('') + '</div></div>' +
      '<div class="workshop-field"><label>落一枚印</label>' +
      '<div class="workshop-seals">' + SEALS.map(function (s) {
        return '<button type="button" class="workshop-seal" data-seal="' + s + '" aria-pressed="' + (state.seal === s) + '">' + s + '</button>';
      }).join('') + '</div></div>' +
      '</div></section>';
  }

  function donePanel() {
    return '<section class="workshop-sec">' + panelHead('你的纸鸢', '') +
      '<p class="workshop-formhint-note" style="margin:0 0 12px">卡片已生成。可以下载 PNG 留底，也可以点“完成制作，准备放飞”，' +
      '让它在屏幕上缓缓升空。</p>' +
      '<div style="display:flex;flex-direction:column;gap:8px">' +
      '<button type="button" class="workshop-btn workshop-btn-main" id="wsFlyBtn" style="width:100%">完成制作，准备放飞</button>' +
      '<button type="button" class="workshop-btn workshop-btn-ghost" id="wsDownload" style="width:100%">下载 PNG 卡片</button>' +
      '<button type="button" class="workshop-btn workshop-btn-ghost" id="wsAgain" style="width:100%">重新创作</button>' +
      '</div></section>' +
      '<section class="workshop-sec">' + panelHead('关于这只燕', '') +
      '<p class="workshop-formhint-note" style="margin:0">形制：' + shapeName() + '。纸面：' + matName() +
      '。纹样 ' + studio.motifs.length + ' 枚，笔迹 ' + studio.strokes.length + ' 笔。' +
      '形制参考传统图谱，纹样取自图谱；你的笔迹与题名是新的。</p>' +
      '<p class="workshop-formhint-note" style="margin:10px 0 0">董邦达为《南鹞北鸢考工志》作序，' +
      '称曹雪芹所绘风筝“以天为纸，将云拟水”。</p>' +
      jyLink('artisan:fei', '人物档案', '费保龄 · 扎燕风筝') + '</section>';
  }

  /* ---------------- 底部 ---------------- */
  function renderBottom() {
    els.count.textContent = state.step + ' / 5';
    els.prev.disabled = state.step === 1;
    els.next.textContent = state.step === 5 ? '重新创作' : ('下一步 · ' + STEP_INFO[state.step - 1].next);
    els.reset.hidden = state.step === 1;
  }

  /* ---------------- 事件绑定 ---------------- */
  function bindChrome() {
    els.steps.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-step]');
      if (!b) return;
      var n = +b.dataset.step;
      if (n > state.step + 1) return;   // 不能跳步
      goStep(n);
    });
    els.prev.addEventListener('click', function () { goStep(state.step - 1); });
    els.next.addEventListener('click', function () {
      if (state.step === 5) { restart(); return; }
      goStep(state.step + 1);
    });
    els.reset.addEventListener('click', function () {
      if (!confirm('要清空当前的纹样与笔迹，回到第一步吗？')) return;
      restart();
    });

    els.lbClose.addEventListener('click', function () { closeLightbox(); });
    els.lightbox.addEventListener('click', function (e) {
      if (e.target === els.lightbox) closeLightbox();
    });

    els.fly.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fly]');
      if (!b) return;
      var act = b.dataset.fly;
      if (act === 'close') closeFly();
      else if (act === 'again') { closeFly(); restart(); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!els.lightbox.hidden) closeLightbox();
        else if (!els.fly.hidden) closeFly();
      }
    });
  }

  // renderLeft / renderRight 每次重绘都会替换 innerHTML，
  // 容器上的"事件委托"必须只绑一次，否则监听器不断累积，
  // 一次点击会被触发几十次（纹样一次镜像变 175 枚就是这个原因）。
  var delegated = { left: false, right: false };

  function bindLeft() {
    var left = els.left;
    if (delegated.left) return;
    delegated.left = true;

    left.addEventListener('click', function (e) {
      var f = e.target.closest('[data-shape]');
      if (f) {
        var key = f.dataset.shape;
        if (key !== state.shape) {
          if (studio.motifs.length || studio.strokes.length) {
            if (!confirm('换形制会清空已画的纹样与笔迹，继续吗？')) return;
          }
          state.shape = key;
          studio.setShape(key);
          markProgress('shape');
          renderAll();
        }
        return;
      }
      var m = e.target.closest('[data-mat]');
      if (m) {
        state.material = m.dataset.mat;
        studio.setMaterial(state.material);
        markProgress('paper');
        renderLeft(); renderStageTag();
        return;
      }
      var mo = e.target.closest('[data-motif]');
      if (mo) {
        addMotif(mo.dataset.motif);
        return;
      }
      var c = e.target.closest('[data-cat]');
      if (c) {
        var cat = c.dataset.cat;
        if (cat === state.cat) return;
        state.cat = cat;
        /* 只换纹样格与分类高亮，避免整栏重建把「创作参考」的图重新拉一遍 */
        var grid = $('#wsMotifGrid', left);
        if (grid) grid.innerHTML = motifGrid();
        $$('[data-cat]', left).forEach(function (b) {
          b.setAttribute('aria-pressed', String(b.dataset.cat === cat));
        });
        var ph = $('.workshop-ph', left);
        if (ph && $('small', ph)) $('small', ph).textContent = (grid ? grid.children.length : 0) + ' 枚';
        return;
      }
      var r = e.target.closest('[data-ref]');
      if (r) { openLightbox(r.dataset.ref); return; }
    });
  }

  function bindRight() {
    var right = els.right;
    if (delegated.right) { bindRightInputs(); return; }
    delegated.right = true;

    right.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tool]');
      if (t && !t.disabled) { doTool(t.dataset.tool); return; }

      var sw = e.target.closest('[data-color]');
      if (sw) { setColor(sw.dataset.color); return; }

      var sym = e.target.closest('#wsSym');
      if (sym) {
        studio.symmetry = !studio.symmetry;
        sym.setAttribute('aria-pressed', studio.symmetry);
        if (studio.symmetry && studio.tool === 'select') {
          studio.tool = 'brush';
          state.tool = 'brush';
          renderRight();
        }
        return;
      }

      var lay = e.target.closest('.workshop-layer');
      if (lay) {
        var del = e.target.closest('[data-del]');
        if (del) { studio.removeMotif(del.dataset.del); renderRight(); return; }
        studio.selected = lay.dataset.uid;
        studio.renderOverlay();
        renderRight();
        var o = studio.motifByUid(lay.dataset.uid);
        onMotifSelect(o);
        return;
      }

      var q = e.target.closest('[data-quick]');
      if (q) { doQuick(q.dataset.quick); return; }

      var w = e.target.closest('[data-wish]');
      if (w) {
        state.wish = w.dataset.wish;
        var ta = $('#wsWish');
        if (ta) { ta.value = state.wish; updateLen(); }
        return;
      }

      var s = e.target.closest('[data-seal]');
      if (s) {
        state.seal = s.dataset.seal;
        $$('[data-seal]', right).forEach(function (b) {
          b.setAttribute('aria-pressed', b.dataset.seal === state.seal);
        });
        return;
      }

      var fb = e.target.closest('#wsFlyBtn');
      if (fb) { window.confirmKite(studio,state,openFly); return; }
      var dl = e.target.closest('#wsDownload');
      if (dl) { downloadCard(); return; }
      var ag = e.target.closest('#wsAgain');
      if (ag) { restart(); return; }
    });

    bindRightInputs();
  }

  /* 只在重新渲染后调用：给新生成的控件绑各自的回调 */
  function bindRightInputs() {
    var right = els.right;

    var wf = $('#wsWidth', right);
    if (wf) {
      wf.addEventListener('input', function () {
        studio.width = +wf.value;
        var v = $('#wsWidthVal', right);
        if (v) v.textContent = wf.value;
        wf.style.setProperty('--p', ((wf.value - 2) / 44 * 100) + '%');
      });
      wf.style.setProperty('--p', ((studio.width - 2) / 44 * 100) + '%');
    }

    var pk = $('#wsPick', right);
    if (pk) {
      pk.addEventListener('input', function () { setColor(pk.value); });
    }

    var hue = $('#wsHue', right);
    if (hue) {
      hue.addEventListener('click', function (e) {
        var r = hue.getBoundingClientRect();
        var t = clamp01((e.clientX - r.left) / r.width);
        setColor(hueFromT(t));
        hue.style.setProperty('--t', t);
        var mark = hue.querySelector('i') || document.createElement('i');
        mark.style.cssText = 'position:absolute;top:-2px;left:' + (t * 100) + '%;width:2px;height:26px;background:#162F32;transform:translateX(-50%)';
        hue.appendChild(mark);
      });
    }

    var nm = $('#wsName', right);
    if (nm) {
      nm.addEventListener('input', function () { state.name = nm.value; updateLen(); });
    }
    var ws = $('#wsWish', right);
    if (ws) {
      ws.addEventListener('input', function () { state.wish = ws.value; updateLen(); });
    }
    updateLen();
  }

  function updateLen() {
    var nm = $('#wsName'), ws = $('#wsWish');
    if (nm && $('#wsNameLen')) $('#wsNameLen').textContent = nm.value.length + ' / 12';
    if (ws && $('#wsWishLen')) $('#wsWishLen').textContent = ws.value.length + ' / 80';
  }

  function paintSwatches() {
    $$('[data-swatch]', els.left).forEach(function (el) {
      if (el.dataset.done) return;
      var c = TEX.swatch(el.dataset.swatch, 180, 96);
      c.style.width = '100%'; c.style.height = '100%';
      el.appendChild(c);
      el.dataset.done = '1';
    });
  }

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  /* 色带：朱砂 → 金 → 草绿 → 青 → 蓝 → 紫 */
  var HUE_STOPS = [
    [164, 46, 28], [207, 168, 107], [143, 163, 122], [46, 110, 114],
    [58, 84, 134], [107, 74, 120], [164, 46, 28]
  ];
  function hueFromT(t) {
    var n = HUE_STOPS.length - 1;
    var x = t * n, i = Math.min(n - 1, Math.floor(x)), f = x - i;
    var a = HUE_STOPS[i], b = HUE_STOPS[i + 1];
    var c = [0, 1, 2].map(function (k) { return Math.round(a[k] + (b[k] - a[k]) * f); });
    return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  }

  function setColor(c) {
    studio.color = c;
    state.lastColor = c;
    var pk = $('#wsPick');
    if (pk && /^#[0-9a-f]{6}$/i.test(c)) pk.value = c;
    $$('[data-color]', els.right).forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.color.toLowerCase() === c.toLowerCase());
    });
    if (studio.tool === 'pick') {
      studio.tool = 'brush';
      state.tool = 'brush';
      renderRight();
    }
  }

  function doTool(key) {
    if (key === 'undo') { studio.undo(); renderRight(); return; }
    if (key === 'redo') { studio.redo(); renderRight(); return; }
    if (key === 'clear') {
      if (!studio.strokes.length) return;
      if (!confirm('清空所有笔迹？纹样会保留。')) return;
      studio.clearStrokes();
      renderRight();
      return;
    }
    if (key === 'mirror') { doQuick('mirror'); return; }
    if (key === 'pick') {
      state.tool = 'pick';
      studio.tool = 'pick';
      els.wrap.classList.remove('is-drawing', 'is-eraser');
      renderRight();
      toast('在画布上点一下，拾取那里的颜色');
      return;
    }
    state.tool = key;
    studio.tool = key;
    els.wrap.classList.toggle('is-drawing', key === 'brush' || key === 'eraser');
    els.wrap.classList.toggle('is-eraser', key === 'eraser');
    if (key === 'brush' || key === 'eraser') {
      // 绘制时取消选中，避免手柄挡住笔
      studio.selected = null;
      studio.renderOverlay();
    }
    renderRight();
  }

  function doQuick(q) {
    var uid = studio.selected;
    if (!uid) { toast('先在画布或图层里选一枚纹样'); return; }
    var o = studio.motifByUid(uid);
    if (!o) return;
    if (q === 'mirror') studio.mirrorMotif(uid);
    else if (q === 'bigger') { var pre = studio._snapshot(); o.scale = Math.min(4.2, o.scale * 1.12); commit(pre); }
    else if (q === 'smaller') { var pre = studio._snapshot(); o.scale = Math.max(0.08, o.scale / 1.12); commit(pre); }
    else if (q === 'del') studio.removeMotif(uid);
    renderRight();
  }

  function commit(pre) {
    studio.pushHistory(pre);
    studio.renderMotifs();
    studio.renderOverlay();
    studio.onChange();
  }

  function addMotif(id) {
    var o = studio.addMotif(id);         // 内部已在变更前记录快照
    if (!o) return;
    // 落点：按扎燕常用的几个装饰位轮转（胸、腰、左右翼面），
    // 而不是全部叠在画布正中——连续加入三枚时能一眼看到三枚。
    // 若落点落在轮廓外（如瘦燕翼端较窄），退回中轴胸位。
    var SPOTS = [
      [500, 372], [636, 470], [366, 470],
      [636, 330], [366, 330], [500, 512],
      [500, 300], [700, 400], [300, 400]
    ];
    var n = studio.motifs.length - 1;
    var spot = SPOTS[n % SPOTS.length];
    if (!studio.inShape({ x: spot[0], y: spot[1] })) spot = [500, 372];
    o.x = spot[0];
    o.y = spot[1];
    // 刚放上去时不显示选择框，画面更干净；点一下再出现手柄
    studio.selected = null;
    studio.renderMotifs();
    studio.renderOverlay();
    var lay = document.querySelector('[data-uid="' + o.uid + '"]');
    if (lay) lay.setAttribute('aria-pressed', 'false');
    if (state.tool !== 'brush' && state.tool !== 'eraser') {
      state.tool = 'select';
      studio.tool = 'select';
    }
    renderRight();
    markProgress('paint');
    toast('已加入「' + o.name + '」，点它一下就能拖动、缩放');
  }

  /* ---------------- 步骤切换 ---------------- */
  function goStep(n, silent) {
    n = Math.max(1, Math.min(5, n));
    if (n === state.step && !silent) return;
    state.step = n;
    var hash = ['shape', 'paper', 'paint', 'name', 'done'][n - 1];
    if (location.hash !== '#' + hash) {
      history.replaceState(null, '', '#' + hash);
    }
    els.wrap.hidden = n === 5;
    els.cardView.hidden = n !== 5;
    if (n === 5) {
      renderCard();
      // 第5步固定展示卡片，左中右都换成总结
    }
    if (n === 1) els.wrap.hidden = false;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function restart() {
    if (studio.motifs.length || studio.strokes.length) {
      if (!confirm('清空画面，重新创作一只？')) return;
    }
    studio.clearArt();
    state.name = '';
    state.wish = '';
    state.seal = '鸢';
    state.tool = 'select';
    studio.tool = 'select';
    state.material = TEX.list[0].key;
    studio.setMaterial(state.material);
    els.wrap.hidden = false;
    els.cardView.hidden = true;
    goStep(1);
    renderAll();
  }

  /* ---------------- 卡片 ---------------- */
  /* ---------------- 公共卡册接入 ----------------
     workshop 对应四张记忆卡：frame 扎骨架 / paste 糊纸面 / paint 绘燕纹 / melon 瓜蝶连绵。
     触发条件与依据见 integration.md：
       frame  选定制形（六型之一）        → 用户确认了骨架形态
       paste  切换到纸面材质              → 用户亲手"糊"上了纸/绢
       paint  落下第一笔或第一枚纹样      → 用户真正动笔（开光）了
       melon  生成卡片并下载 / 放飞       → 完成一件完整作品
     公共脚本未接入时静默跳过，核心流程不受影响。
  */
  var collected = {};
  function collect(id) {
    if (collected[id]) return false;
    var J = window.Jingyuan;
    if (!J || typeof J.collect !== 'function') return false;
    var ok = false;
    try { ok = J.collect(id) === true; } catch (e) { ok = false; }
    if (ok) collected[id] = true;
    return ok;
  }
  // 让其他模块（选用、绘制、导出）也能触发
  function markProgress(kind) {
    if (kind === 'shape' && state.shape) collect('frame');
    else if (kind === 'paper') collect('paste');
    else if (kind === 'paint') collect('paint');
    else if (kind === 'done') collect('melon');
  }

  function renderCard() {
    /* 卡片直接以 <canvas> 元素插入页面，而不是转成 2.5MB 的 data URL 再交给 <img>：
       data URL 在部分内置浏览器/严格环境下会被拦或解码失败，转码本身也拖慢切换；
       直接挂 canvas 还能让不支持 CSS aspect-ratio 的老内核靠画布固有尺寸撑住高度。
       三处兜底，保证第 5 步不会出现"空白舞台"。
       三个动作按钮只在右栏出现一次，卡下不再重复一套。 */
    if (!studio.shape) {
      // 极少见：预加载未完成就跳到第 5 步。退回首个形制，宁可成形也不留白。
      if (SHAPES.length) {
        studio.setShape(SHAPES[0].key, true);
        state.shape = SHAPES[0].key;
      } else {
        return;
      }
    }
    var canvas = null;
    try {
      canvas = studio.drawCard({
        name: state.name || '无名燕',
        wish: state.wish,
        seal: state.seal,
        formName: shapeName(),
        materialName: matName()
      });
    } catch (e) {
      // 画布被污染（如 file:// 直接打开）或字体/纹理异常时，不让整步白屏
      cardCanvas = null;
      els.cardView.innerHTML = '';
      var tip = document.createElement('button');
      tip.type = 'button';
      tip.className = 'workshop-card-err';
      tip.textContent = '卡片没画出来，点此重试';
      tip.addEventListener('click', renderCard);
      els.cardView.appendChild(tip);
      return;
    }
    cardCanvas = canvas;
    canvas.className = 'workshop-finish-canvas';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', '你创作的纸鸢卡片：' + (state.name || '无名燕'));

    els.cardView.innerHTML = '';
    var fig = document.createElement('figure');
    fig.className = 'workshop-finish-card';
    fig.id = 'wsFinishCard';
    fig.appendChild(canvas);
    els.cardView.appendChild(fig);

    /* 若因为任何滚动位置原因卡片没落进视口，把它带进来，不必用户自己找 */
    if (typeof fig.scrollIntoView === 'function') {
      var r = fig.getBoundingClientRect();
      if (r.top < 0 || r.bottom > (window.innerHeight || 0)) {
        try { fig.scrollIntoView({ block: 'nearest' }); } catch (e2) { /* 老浏览器忽略 */ }
      }
    }
  }

  function shapeName() {
    var s = SHAPES.filter(function (x) { return x.key === state.shape; })[0];
    return s ? s.name : '';
  }
  function matName() {
    var m = TEX.list.filter(function (x) { return x.key === state.material; })[0];
    return m ? m.name : '';
  }

  function downloadCard() {
    if (!cardCanvas) renderCard();
    if (!cardCanvas) return;
    var base = (state.name || '无名燕').replace(/[\\/:*?"<>|]/g, '');
    try {
      studio.exportPNG(cardCanvas, '北京纸鸢-' + base + '.png');
    } catch (e) {
      toast('此浏览器不允许导出图片，请用本地服务器打开本页再试');
      return;
    }
    markProgress('done');
    toast('卡片已开始下载');
  }

  /* ---------------- 放飞 ---------------- */
  function openFly() {
    if (!studio.shape) return;
    var kite = studio.compose(720);
    try {
      els.flyKite.src = kite.toDataURL('image/png');
    } catch (e) {
      toast('此浏览器不允许生成动画图，请用本地服务器打开本页再试');
      return;
    }
    els.flyWord.textContent = state.wish ? state.wish.slice(0, 24) : '愿此鸢上达';
    markProgress('done');
    els.fly.hidden = false;
    els.fly.classList.remove('is-flying');
    document.body.style.overflow = 'hidden';
    // 下一帧再启动，保证动画从初始位置开始
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        els.fly.classList.add('is-flying');
      });
    });
  }

  function closeFly() {
    els.fly.classList.remove('is-flying');
    els.fly.hidden = true;
    document.body.style.overflow = '';
  }

  /* ---------------- 灯箱 ---------------- */
  function openLightbox(id) {
    var r = REFS.filter(function (x) { return x.id === id; })[0];
    if (!r) return;
    els.lbTitle.textContent = 'P' + r.page + ' · ' + r.title + '（' + r.form + '）';
    els.lbNote.textContent = '出自《曹雪芹扎燕风筝图谱考工志》第 ' + r.page +
      ' 页图版。原图保留完整轮廓与设色，未作滤镜或补绘。工坊中的形制轮廓与部分纹样即从这类图版中提取。';
    els.lbGrid.innerHTML = REFS.map(function (x) {
      return '<button type="button" class="workshop-lb-item" data-lbid="' + x.id + '" style="border-color:' +
        (x.id === id ? 'var(--seal)' : 'var(--rule-soft)') + '">' +
        '<img data-art="' + x.file + '" alt="' + x.title + x.form + '" loading="lazy">' +
        '<p>P' + x.page + ' · ' + x.title + '<br>' + x.form + '</p></button>';
    }).join('');
    els.lbGrid.querySelectorAll('[data-lbid]').forEach(function (b) {
      b.addEventListener('click', function () {
        var rr = REFS.filter(function (x) { return x.id === b.dataset.lbid; })[0];
        openLightbox(rr.id);
      });
    });
    els.lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    els.lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  /* ---------------- 回调 ---------------- */
  function onStudioChange(light) {
    if (light) return;   // 拖动中不重绘面板
    if (state.step === 3) renderRight();
  }

  function onMotifSelect(o) {
    if (state.step !== 3) return;
    // 只更新图层高亮，避免整块重绘抢焦点
    $$('.workshop-layer', els.right).forEach(function (el) {
      el.setAttribute('aria-pressed', o && el.dataset.uid === o.uid);
    });
  }

  /* ---------------- 小提示 ---------------- */
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('p');
      toastEl.className = 'workshop-toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------------- 对外接口 ---------------- */
  // 供本站其他页面读取"用户已创作一只纸鸢"，也供自动化测试取内部状态
  window.WorkshopApp = {
    get studio() { return studio; },
    get state() { return state; },
    goStep: goStep,
    restart: restart,
    addMotif: addMotif,
    setShape: function (k) { state.shape = k; studio.setShape(k); renderAll(); },
    setMaterial: function (k) { state.material = k; studio.setMaterial(k); renderLeft(); renderStageTag(); }
  };
  // 兼容旧调试前缀
  Object.defineProperty(window, '__ws', { get: function () { return studio; } });

  /* ---------------- 启动 ---------------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();