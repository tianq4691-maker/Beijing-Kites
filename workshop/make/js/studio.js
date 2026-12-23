/* ==========================================================
   数字工坊 · 创作引擎
   - 三层画布：纸面 / 纹样 / 笔触，另加交互层
   - 全部绘制坐标统一在 1000×1000 的风筝坐标系内
   - 形制轮廓作裁剪路径，纸、纹、笔都在轮廓内
   ========================================================== */
(function (global) {
  'use strict';

  var VB = 1000;              // 风筝坐标系边长
  var HIST_MAX = 40;          // 撤销步数

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function uid() { return 'm' + Math.random().toString(36).slice(2, 9); }

  /* 角度归一到 (-180, 180]，避免转几圈后数值越滚越大 */
  function normDeg(d) {
    d = ((d % 360) + 360) % 360;
    return d > 180 ? d - 360 : d;
  }
  /* 靠近 0° / ±90° / 180° 三度以内自动吸附，方便把纹样摆正 */
  function softSnap(deg) {
    var q = Math.round(deg / 90) * 90;
    return Math.abs(deg - q) <= 3 ? q : deg;
  }

  function Studio(opts) {
    this.el = opts;
    this.paper = opts.paper;
    this.motifC = opts.motifs;
    this.strokeC = opts.strokes;
    this.overlay = opts.overlay;
    this.wrap = opts.wrap;

    this.ctxP = this.paper.getContext('2d');
    this.ctxM = this.motifC.getContext('2d');
    this.ctxS = this.strokeC.getContext('2d');
    this.ctxO = this.overlay.getContext('2d');

    this.shapes = opts.shapes || [];
    this.motifData = opts.motifsData || [];
    this.textures = opts.textures;

    this.shape = null;
    this.path = null;
    this.material = this.textures.list[0].key;

    this.motifs = [];
    this.strokes = [];
    this.selected = null;

    this.tool = 'brush';
    this.color = '#A42E1C';
    this.width = 10;
    this.symmetry = false;

    this.history = [];
    this.future = [];
    this._live = null;
    this._drag = null;
    this._hoverHandle = null;

    this.images = {};
    this._loaded = false;
    this.size = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.onChange = opts.onChange || function () {};
    this.onSelect = opts.onSelect || function () {};
    this.onOutside = opts.onOutside || null;
    this.onStroke = opts.onStroke || function () {};

    this._bind();
  }

  /* ---------------- 载入 ---------------- */
  /* 纹样库按需取图（ensureImage），启动不预载 */
  Studio.prototype.preload = function () {
    this._loaded = true;
    return Promise.resolve();
  };

  Studio.prototype.ensureImage = function (id) {
    var self = this;
    if (this.images[id]) return Promise.resolve(this.images[id]);
    if (!this._pending) this._pending = {};
    if (this._pending[id]) return this._pending[id];
    var data = this.motifData.filter(function (m) { return m.id === id; })[0];
    if (!data) return Promise.resolve(null);
    var p = new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        self.images[id] = img;
        self._pending[id] = null;
        self.renderMotifs();
        resolve(img);
      };
      img.onerror = function () {
        self._pending[id] = null;
        resolve(null);
      };
      window.artURL(data.file).then(url=>img.src=url).catch(()=>img.onerror());
    });
    this._pending[id] = p;
    return p;
  };

  Studio.prototype.ensureImages = function (ids) {
    var self = this;
    return Promise.all((ids || []).map(function (id) { return self.ensureImage(id); }));
  };

  Studio.prototype.setSize = function () {
    var rect = this.wrap.getBoundingClientRect();
    var side = Math.max(120, Math.round(Math.min(rect.width, rect.height) || rect.width));
    if (side === this.size) return;
    this.size = side;
    var px = Math.round(side * this.dpr);
    [this.paper, this.motifC, this.strokeC, this.overlay].forEach(function (c) {
      c.width = px; c.height = px;
    });
    this.renderAll();
  };

  Studio.prototype.fitTransform = function (ctx) {
    var s = (this.size * this.dpr) / VB;
    ctx.setTransform(s, 0, 0, s, 0, 0);
    return s;
  };

  /* 图案矩阵：把设备缩放与 0.5 的视觉比例合成，避免图案过大/错位 */
  Studio.prototype._patternMatrix = function (ctx) {
    var s = (this.size * this.dpr) / VB;
    var k = 0.42;                 // 材质单元在 1000 空间中的视觉尺寸比
    var m = new DOMMatrix();
    m.a = k; m.d = k;
    // 图案变换作用于“设备像素”，需同时吃掉画布变换
    m.a *= s; m.d *= s;
    return new DOMMatrix([m.a, 0, 0, m.d, 0, 0]);
  };

  Studio.prototype.worldFromEvent = function (e) {
    var r = this.overlay.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) / r.width * VB,
      y: (e.clientY - r.top) / r.height * VB
    };
  };

  /* ---------------- 形制 ---------------- */
  Studio.prototype.setShape = function (key, silent) {
    var s = this.shapes.filter(function (x) { return x.key === key; })[0];
    if (!s) return;
    this.shape = s;
    this.path = new Path2D(s.path);
    if (!silent) {
      // 换形制时清空纹样与笔触（形制轮廓完全不同）
      this.motifs = [];
      this.strokes = [];
      this.selected = null;
      this.history = [];
      this.future = [];
    }
    this.renderAll();
    if (!silent) this.onChange();
  };

  Studio.prototype.setMaterial = function (key, silent) {
    this.material = key;
    this.renderPaper();
    if (!silent) this.onChange();
  };

  /* ---------------- 纸面 ---------------- */
  Studio.prototype.renderPaper = function () {
    var ctx = this.ctxP;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.paper.width, this.paper.height);
    if (!this.path || !this.shape) return;

    var s = this.fitTransform(ctx);
    /* 线宽按像素反算：VB=1000 空间里的 2.2 落到 474px 画布上只剩 1px，
       看着像"没描边"。k 把"想看到的像素数"换回 VB 单位。 */
    var k = 1 / s;

    // 纸鸢落在案面上的投影：先画一层带模糊的剪影，纸才像"糊好了搁在那儿"。
    // shadowBlur / shadowOffsetY 在规范里不走 CTM，只能按输出像素算，
    // 所以取画布像素尺寸的比例（而不是 k），画布与卡片上的投影才一样重。
    var S = this.size * this.dpr;
    ctx.save();
    ctx.shadowColor = 'rgba(60,48,30,.30)';
    ctx.shadowBlur = S * 0.05;
    ctx.shadowOffsetY = S * 0.018;
    ctx.fillStyle = 'rgba(120,104,78,.55)';
    ctx.fill(this.path);
    ctx.restore();

    ctx.save();
    ctx.clip(this.path);

    // 纸底：整张材质图直接铺满（无接缝）
    var sheetCanvas = this.textures.sheet(this.material, 1024);
    ctx.drawImage(sheetCanvas, 0, 0, VB, VB);

    // 纸张受光：左上淡亮、右下微暗，做出纸面的起伏
    var g = ctx.createRadialGradient(400, 340, 40, 470, 470, 760);
    g.addColorStop(0, 'rgba(255,255,255,.30)');
    g.addColorStop(.55, 'rgba(255,255,255,.06)');
    g.addColorStop(1, 'rgba(90,70,40,.10)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VB, VB);

    // 竹骨：扎燕是"扎、糊、绘、放"四艺，骨架是它的骨。按六型各自的中轴
    // 与翼骨走向，用极淡的暖灰画一遍竹条——能看到"里面撑着东西"，纸才不是一块色。
    this.drawBones(ctx, k);

    // 内缘淡淡的洇色：糊纸时浆糊渗进纸边，纸色比中间深一点
    ctx.strokeStyle = 'rgba(150,124,86,.10)';
    ctx.lineWidth = 26 * k;
    ctx.stroke(this.path);

    // 轮廓内侧一道压痕，暗示纸边糊过竹条
    ctx.strokeStyle = 'rgba(120,100,72,.22)';
    ctx.lineWidth = 6 * k;
    ctx.stroke(this.path);
    ctx.strokeStyle = 'rgba(255,255,255,.5)';
    ctx.lineWidth = 2 * k;
    ctx.stroke(this.path);

    ctx.restore();

    // 外形轮廓：外粗内细，像毛笔勾的边
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(38,52,50,.14)';
    ctx.lineWidth = 6 * k;
    ctx.stroke(this.path);
    ctx.strokeStyle = 'rgba(38,52,50,.80)';
    ctx.lineWidth = 2.6 * k;
    ctx.stroke(this.path);
    ctx.restore();
  };

  /* 竹骨：按形制给几条主骨（中轴 + 翼骨 + 尾骨），线极淡，
     只在纸面上留一点"撑起来"的暗示，不抢纹样。 */
  Studio.prototype.drawBones = function (ctx, k) {
    // this.shape 是形制对象（带 key/path/desc），不是 key 本身；
    // 直接 BONES[this.shape] 永远取不到，竹骨就成了永不执行的死代码。
    var S = this.shape && BONES[this.shape.key];
    if (!S) return;
    k = k || 1;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    S.forEach(function (b, i) {
      // 两层：外侧一圈淡影（竹条压出的凹），内侧一条亮线（竹条本身的反光）
      ctx.strokeStyle = 'rgba(124,100,64,.15)';
      ctx.lineWidth = (b[2] + 3.5) * k;
      ctx.beginPath();
      ctx.moveTo(b[0], b[1]);
      ctx.bezierCurveTo(b[3], b[4], b[5], b[6], b[7], b[8]);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255,252,240,.55)';
      ctx.lineWidth = Math.max(1.2, b[2] * .34) * k;
      ctx.stroke();
    });
    ctx.restore();
  };

  /* 六型的竹骨走向（VB 坐标系内的贝塞尔控制点）。
     数值按各型的轮廓比例给出：肥燕中轴短、翼骨平；瘦燕中轴长、翼骨斜；
     比翼燕双躯并列；小燕骨架细；雏燕最短。 */
  var BONES = {
    //          x0 y0  w   cx1 cy1 cx2 cy2  x1 y1
    fei: [
      [500, 118, 9, 500, 240, 500, 380, 500, 512],
      [500, 300, 7, 380, 268, 250, 262, 168, 300],
      [500, 300, 7, 620, 268, 750, 262, 832, 300],
      [500, 470, 6, 430, 560, 380, 640, 350, 720],
      [500, 470, 6, 570, 560, 620, 640, 650, 720]
    ],
    shou: [
      [500, 96, 9, 500, 230, 500, 390, 500, 540],
      [500, 290, 7, 372, 258, 236, 254, 150, 296],
      [500, 290, 7, 628, 258, 764, 254, 850, 296],
      [500, 500, 6, 428, 596, 376, 690, 344, 780],
      [500, 500, 6, 572, 596, 624, 690, 656, 780]
    ],
    biyi: [
      [360, 128, 8, 360, 236, 360, 330, 362, 420],
      [640, 128, 8, 640, 236, 640, 330, 638, 420],
      [360, 300, 6, 262, 272, 168, 266, 92, 300],
      [640, 300, 6, 738, 272, 832, 266, 908, 300],
      [500, 190, 5, 500, 260, 500, 330, 500, 396]
    ],
    banshou: [
      [500, 104, 9, 500, 236, 500, 388, 500, 530],
      [500, 292, 7, 374, 262, 240, 258, 154, 300],
      [500, 292, 7, 626, 262, 760, 258, 846, 300],
      [500, 492, 6, 430, 584, 380, 672, 348, 760],
      [500, 492, 6, 570, 584, 620, 672, 652, 760]
    ],
    xiao: [
      [500, 116, 8, 500, 232, 500, 368, 500, 496],
      [500, 286, 6, 384, 260, 258, 260, 176, 302],
      [500, 286, 6, 616, 260, 742, 260, 824, 302],
      [500, 466, 5, 440, 548, 396, 628, 366, 706],
      [500, 466, 5, 560, 548, 604, 628, 634, 706]
    ],
    chu: [
      [500, 140, 7, 500, 244, 500, 366, 500, 478],
      [500, 292, 6, 394, 270, 282, 272, 208, 308],
      [500, 292, 6, 606, 270, 718, 272, 792, 308],
      [500, 452, 5, 446, 522, 410, 590, 386, 654],
      [500, 452, 5, 554, 522, 590, 590, 614, 654]
    ]
  };

  /* ---------------- 纹样 ---------------- */
  Studio.prototype._makeMotifObj = function (id, extra) {
    var data = this.motifData.filter(function (m) { return m.id === id; })[0];
    if (!data) return null;
    /* 默认宽度按纹样自身的像素尺寸换算（旧纹样库的做法，供未指定位置时兜底）；
       新纹样库的落位由界面的「落位引擎」按部位给定 baseW。 */
    var longest = Math.max(data.w || 100, data.h || 100);
    var base = clamp(longest * 0.34, 90, 240);
    var o = {
      uid: uid(),
      id: id,
      name: data.name,
      x: 500,
      y: 400,
      scale: 1,
      rot: 0,
      mirror: false,
      w: data.w,
      h: data.h
    };
    o.baseW = base;
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  };

  Studio.prototype.addMotif = function (id, extra) {
    var o = this._makeMotifObj(id, extra);
    if (!o) return null;
    this.pushHistory();          // 记录加入前的状态
    this.motifs.push(o);
    this.selected = o.uid;
    this.renderMotifs();
    this.renderOverlay();
    this.onChange();
    this.onSelect(o);
    return o;
  };

  /* 整套铺上：一批纹样只记一次历史、只重绘一次 */
  Studio.prototype.addMany = function (list) {
    var self = this, objs = [];
    (list || []).forEach(function (it) {
      var o = self._makeMotifObj(it.id, it);
      if (o) objs.push(o);
    });
    if (!objs.length) return [];
    this.pushHistory();
    objs.forEach(function (o) { self.motifs.push(o); });
    this.selected = null;
    this.renderMotifs();
    this.renderOverlay();
    this.onChange();
    return objs;
  };

  Studio.prototype.removeMotif = function (u) {
    var i = this.motifs.findIndex(function (m) { return m.uid === u; });
    if (i < 0) return;
    this.pushHistory();          // 记录删除前的状态
    this.motifs.splice(i, 1);
    if (this.selected === u) this.selected = this.motifs.length ? this.motifs[this.motifs.length - 1].uid : null;
    this.renderMotifs();
    this.renderOverlay();
    this.onChange();
  };

  Studio.prototype.motifByUid = function (u) {
    return this.motifs.filter(function (m) { return m.uid === u; })[0] || null;
  };

  Studio.prototype.mirrorMotif = function (u) {
    var o = this.motifByUid(u);
    if (!o) return;
    // 沿画布中线镜像复制一份
    var copy = Object.assign({}, o, {
      uid: uid(),
      x: VB - o.x,
      rot: -o.rot,
      mirror: !o.mirror
    });
    this.pushHistory();            // 记录镜像复制前的状态
    this.motifs.push(copy);
    this.selected = copy.uid;
    this.renderMotifs();
    this.renderOverlay();
    this.onChange();
    this.onSelect(copy);
  };

  /* 纹样在 1000 空间内的四角（用于命中与选择框） */
  Studio.prototype.motifCorners = function (o) {
    var data = this.motifData.filter(function (m) { return m.id === o.id; })[0];
    var w = o.baseW * o.scale;
    var h = w * (data ? data.h / data.w : 1);
    var cx = o.x, cy = o.y, a = o.rot * Math.PI / 180;
    var sx = o.mirror ? -1 : 1;
    var pts = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
    return pts.map(function (p) {
      var x = p[0] * sx, y = p[1];
      return { x: cx + x * Math.cos(a) - y * Math.sin(a), y: cy + x * Math.sin(a) + y * Math.cos(a) };
    });
  };

  Studio.prototype.hitMotif = function (pt) {
    for (var i = this.motifs.length - 1; i >= 0; i--) {
      var o = this.motifs[i];
      var d = this.motifData.filter(function (m) { return m.id === o.id; })[0];
      var w = o.baseW * o.scale, h = w * (d ? d.h / d.w : 1);
      var a = -o.rot * Math.PI / 180;
      var dx = pt.x - o.x, dy = pt.y - o.y;
      var lx = dx * Math.cos(a) - dy * Math.sin(a);
      var ly = dx * Math.sin(a) + dy * Math.cos(a);
      if (o.mirror) lx = -lx;
      if (Math.abs(lx) <= w / 2 && Math.abs(ly) <= h / 2) return o;
    }
    return null;
  };

  Studio.prototype.renderMotifs = function () {
    var self = this;
    var ctx = this.ctxM;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.motifC.width, this.motifC.height);
    if (!this.path) return;
    this.fitTransform(ctx);
ctx.save();
      ctx.clip(this.path);
      this.motifs.forEach(function (o) {
        var img = self.images[o.id];
        if (!img || !img.width) return;
        var w = o.baseW * o.scale;
        var h = w * (img.height / img.width);
        ctx.save();
        // 让纹样"入纸"：轻微降低不透明度，纸上留一点纤维感，
        // 边缘不至于像一块硬贴片
        ctx.globalAlpha = 0.94;
        ctx.translate(o.x, o.y);
        ctx.rotate(o.rot * Math.PI / 180);
        if (o.mirror) ctx.scale(-1, 1);
        ctx.drawImage(img, -w / 2, -h / 2, w, h);
        ctx.restore();
      });
      ctx.restore();
  };

  /* ---------------- 笔触 ---------------- */
  Studio.prototype.renderStrokes = function () {
    var ctx = this.ctxS;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.strokeC.width, this.strokeC.height);
    if (!this.path) return;
    this.fitTransform(ctx);
    ctx.save();
    ctx.clip(this.path);
    this.strokes.forEach(function (st) {
      drawStroke(ctx, st);
    });
    ctx.restore();
  };

  function drawStroke(ctx, st) {
    var pts = st.points;
    if (!pts.length) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (st.erase) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = '#000';
    } else {
      ctx.strokeStyle = st.color;
    }
    ctx.lineWidth = st.width;
    ctx.beginPath();
    if (pts.length === 1) {
      ctx.arc(pts[0].x, pts[0].y, st.width / 2, 0, Math.PI * 2);
      ctx.fillStyle = st.erase ? '#000' : st.color;
      ctx.fill();
      ctx.restore();
      return;
    }
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var i = 1; i < pts.length - 1; i++) {
      var mx = (pts[i].x + pts[i + 1].x) / 2;
      var my = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    var last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
    ctx.restore();
  }

  /* 对称绘制：把点沿中轴翻转 */
  function mirrorPts(pts) {
    return pts.map(function (p) { return { x: VB - p.x, y: p.y }; });
  }

  /* ---------------- 交互 ---------------- */
  Studio.prototype._bind = function () {
    var self = this;
    var ov = this.overlay;

    ov.addEventListener('pointerdown', function (e) { self.onDown(e); });
    ov.addEventListener('pointermove', function (e) { self.onMove(e); });
    ov.addEventListener('pointerup', function (e) { self.onUp(e); });
    ov.addEventListener('pointercancel', function (e) { self.onUp(e); });
    ov.addEventListener('pointerleave', function (e) {
      if (self._live && e.buttons === 0) self.onUp(e);
    });
    ov.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    ov.addEventListener('keydown', function (e) { self.onKey(e); });

    window.addEventListener('resize', function () {
      clearTimeout(self._rt);
      self._rt = setTimeout(function () { self.setSize(); }, 120);
    });
  };

  Studio.prototype.pointOf = function (e) { return this.worldFromEvent(e); };

  /* 判断某点是否落在形制轮廓内（数据层拦截，不依赖 canvas 的 clip） */
  Studio.prototype.inShape = function (pt) {
    if (!this.path) return false;
    // 注意：isPointInPath 在部分实现里对极小的变换不敏感，
    // 这里用 1000 空间的 1:1 离屏画布做命中测试，避免坐标被挤没。
    var c = this._hit;
    if (!c) {
      c = this._hit = document.createElement('canvas');
      c.width = c.height = VB;
      this._hitCtx = c.getContext('2d');
    }
    return this._hitCtx.isPointInPath(this.path, pt.x, pt.y, 'evenodd');
  };

  Studio.prototype.onDown = function (e) {
    var pt = this.pointOf(e);
    this.overlay.setPointerCapture && this.overlay.setPointerCapture(e.pointerId);

    // 1) 先判断是否点中已选纹样的变换手柄
    if (this.selected) {
      var o = this.motifByUid(this.selected);
      if (o) {
        var hd = this.handleAt(pt, o);
        if (hd) {
          this._hoverHandle = hd;
          this.overlay.style.cursor = hd === 'rotate' ? 'grabbing' : 'nwse-resize';
          this._preDrag = this._snapshot();   // 变换前的状态
          this._drag = {
            mode: hd, o: o, start: pt,
            o0: { x: o.x, y: o.y, scale: o.scale, rot: o.rot },
            a0: Math.atan2(pt.y - o.y, pt.x - o.x)
          };
          this.renderOverlay();
          return;
        }
      }
    }

    // 2) 绘制工具
    if (this.tool === 'brush' || this.tool === 'eraser') {
      if (!this.inShape(pt)) {          // 轮廓外落笔：不记录，提示一次
        this.onOutside && this.onOutside();
        return;
      }
      this._live = {
        erase: this.tool === 'eraser',
        color: this.color,
        width: this.width,
        points: [pt],
        mirror: this.symmetry
      };
      this._drawLiveSegment(pt, pt);
      return;
    }

    // 3) 选择工具：点中纹样则拖动
    if (this.tool === 'select' || true) {
      var hit = this.hitMotif(pt);
      if (hit) {
        this._preDrag = this._snapshot();     // 拖动前的状态
        this.selected = hit.uid;
        this._drag = { mode: 'move', o: hit, start: pt, o0: { x: hit.x, y: hit.y, scale: hit.scale, rot: hit.rot } };
        this.renderOverlay();
        this.onSelect(hit);
        return;
      }
      if (this.selected) {
        this.selected = null;
        this.renderOverlay();
        this.onSelect(null);
      }
    }
  };

  /* 每 CSS 像素等于多少 1000 空间单位。手柄的视觉大小与命中容差都按屏幕像素算：
     同一套数值在桌面约 18px、在手机上不至于缩成 5px 的小点捏不住。 */
  Studio.prototype._u = function () {
    return VB / Math.max(240, this.size || 700);
  };

  /* 旋转柄的位置：沿「顶边中点 → 框外」的法线方向放到框外，
     这样纹样转到任何角度，柄都贴在框外同一个角上，不会转进框里跟缩放柄打架。
     靠画布边缘时把柄收回画布内，保证始终能抓住。 */
  Studio.prototype.rotateKnob = function (o) {
    var cs = this.motifCorners(o);
    var mx = (cs[0].x + cs[1].x) / 2, my = (cs[0].y + cs[1].y) / 2;
    var dx = mx - o.x, dy = my - o.y;
    var d = Math.hypot(dx, dy) || 1;
    var dist = 46 * this._u();
    var kx = mx + dx / d * dist, ky = my + dy / d * dist;
    var pad = 26 * this._u();
    return { x: clamp(kx, pad, VB - pad), y: clamp(ky, pad, VB - pad), mx: mx, my: my };
  };

  Studio.prototype.handleAt = function (pt, o) {
    var u = this._u();
    /* 先判旋转柄：它离四角很远（离顶边中点 46px），不会与缩放柄混淆 */
    var k = this.rotateKnob(o);
    if (Math.hypot(k.x - pt.x, k.y - pt.y) <= 27 * u) return 'rotate';
    var cs = this.motifCorners(o);
    for (var i = 0; i < 4; i++) {
      if (Math.hypot(cs[i].x - pt.x, cs[i].y - pt.y) <= 20 * u) return 'scale';
    }
    return null;
  };

  Studio.prototype.cursorAt = function (pt) {
    if (this.tool === 'brush' || this.tool === 'eraser') return '';   // 交给 CSS 的十字光标
    if (this.tool === 'pick') return 'copy';
    if (this.selected) {
      var o = this.motifByUid(this.selected);
      if (o) {
        var hd = this.handleAt(pt, o);
        if (hd === 'rotate') return 'grab';
        if (hd === 'scale') return 'nwse-resize';
      }
    }
    return this.hitMotif(pt) ? 'move' : 'default';
  };

  Studio.prototype.onMove = function (e) {
    var pt = this.pointOf(e);
    if (this._live) {
      var pts = this._live.points;
      var last = pts[pts.length - 1];
      if (Math.hypot(pt.x - last.x, pt.y - last.y) < 1.2) return;
      pts.push(pt);
      this._drawLiveSegment(last, pt);
      return;
    }
    if (this._drag) {
      var d = this._drag, o = d.o;
      if (d.mode === 'move') {
        o.x = clamp(d.o0.x + (pt.x - d.start.x), -120, VB + 120);
        o.y = clamp(d.o0.y + (pt.y - d.start.y), -120, VB + 120);
        this.overlay.style.cursor = 'move';
      } else if (d.mode === 'scale') {
        var c = { x: o.x, y: o.y };
        var r0 = Math.hypot(d.start.x - c.x, d.start.y - c.y) || 1;
        var r1 = Math.hypot(pt.x - c.x, pt.y - c.y);
        o.scale = clamp(d.o0.scale * (r1 / r0), 0.08, 4.2);
        this.overlay.style.cursor = 'nwse-resize';
      } else if (d.mode === 'rotate') {
        var a1 = Math.atan2(pt.y - o.y, pt.x - o.x);
        var deg = d.o0.rot + (a1 - d.a0) * 180 / Math.PI;
        // 按住 Shift 每 15° 一档；否则靠近 0/90/180 三度内自动吸正
        o.rot = e.shiftKey ? Math.round(deg / 15) * 15 : softSnap(deg);
        this.overlay.style.cursor = 'grabbing';
      }
      this.renderMotifs();
      this.renderOverlay();
      this.onChange(true);
      return;
    }
    /* 没在拖也没在画：更新悬停手柄与光标，让「可以转」这件事看得出来 */
    var hd0 = null;
    if (this.selected) {
      var so = this.motifByUid(this.selected);
      if (so) hd0 = this.handleAt(pt, so);
    }
    if (hd0 !== this._hoverHandle) {
      this._hoverHandle = hd0;
      this.renderOverlay();
    }
    this.overlay.style.cursor = this.cursorAt(pt);
  };

  Studio.prototype._insideRuns = function (points) {
    // 把一条笔迹按"是否在轮廓内"切成若干连续段，只保留轮廓内的部分，
    // 避免笔迹数据把轮廓外的部分也存下来（撤销/导出都会带着它）。
    var runs = [], cur = [];
    for (var i = 0; i < points.length; i++) {
      if (this.inShape(points[i])) cur.push(points[i]);
      else { if (cur.length) { runs.push(cur); cur = []; } }
    }
    if (cur.length) runs.push(cur);
    // 单点段无意义，丢掉（线段端点都落在轮廓外时不描）
    return runs.filter(function (r) { return r.length > 1; });
  };

  Studio.prototype.onUp = function (e) {
    if (this._live) {
      var st = this._live;
      this._live = null;
      var runs = st.points.length ? this._insideRuns(st.points) : [];
      if (runs.length) {
        this.pushHistory();        // 记录落笔前的状态
        runs.forEach(function (run) {
          this.strokes.push({ points: run, color: st.color, width: st.width, erase: st.erase });
          if (st.mirror) this.strokes.push({ points: mirrorPts(run), color: st.color, width: st.width, erase: st.erase });
        }, this);
        this.renderStrokes();
        this.renderOverlay();
        this.onStroke();
        this.onChange();
      } else {
        this.renderOverlay();
        if (st.points.length) this.onOutside && this.onOutside();
      }
    }
    if (this._drag) {
      var dr = this._drag;
      this._drag = null;
      // 转完把角度收回 (-180, 180]，滑杆与显示才对得上
      if (dr.mode === 'rotate') dr.o.rot = normDeg(dr.o.rot);
      this.overlay.style.cursor = '';
      if (this._preDrag) { this.pushHistory(this._preDrag); this._preDrag = null; }
      this.onChange();
      var o = this.motifByUid(this.selected);
      if (o) this.onSelect(o);
    }
  };

  Studio.prototype._drawLiveSegment = function (a, b) {
    var self = this;
    var ctx = this.ctxO;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.overlay.width, this.overlay.height);
    if (!this.path) return;
    this.fitTransform(ctx);
    ctx.save();
    ctx.clip(this.path);
    var tmp = { points: this._live.points.slice(-3), color: this._live.color, width: this._live.width, erase: this._live.erase };
    // 实时预览：整段重画（点数有限，成本可接受）
    tmp.points = this._live.points;
    drawStroke(ctx, tmp);
    if (this._live.mirror) {
      drawStroke(ctx, { points: mirrorPts(tmp.points), color: tmp.color, width: tmp.width, erase: tmp.erase });
    }
    ctx.restore();
    this._drawSelection(ctx);
  };

  Studio.prototype.onKey = function (e) {
    var o = this.selected ? this.motifByUid(this.selected) : null;
    var step = e.shiftKey ? 20 : 5;
    var used = true, pre = null, del = false;
    if (e.key === 'Escape') { this.selected = null; this.renderOverlay(); this.onSelect(null); return; }
    else if (!o) { used = false; }
    else if (e.key === 'ArrowLeft') { pre = this._snapshot(); o.x -= step; }
    else if (e.key === 'ArrowRight') { pre = this._snapshot(); o.x += step; }
    else if (e.key === 'ArrowUp') { pre = this._snapshot(); o.y -= step; }
    else if (e.key === 'ArrowDown') { pre = this._snapshot(); o.y += step; }
    else if (e.key === '+' || e.key === '=') { pre = this._snapshot(); o.scale = clamp(o.scale * 1.08, 0.08, 4.2); }
    else if (e.key === '-' || e.key === '_') { pre = this._snapshot(); o.scale = clamp(o.scale / 1.08, 0.08, 4.2); }
    else if (e.key === '[') { pre = this._snapshot(); o.rot = normDeg(o.rot - 5); }
    else if (e.key === ']') { pre = this._snapshot(); o.rot = normDeg(o.rot + 5); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { del = true; this.removeMotif(o.uid); }
    else used = false;

    if (used) {
      e.preventDefault();
      if (pre) {
        this.pushHistory(pre);
        this.renderMotifs();
        this.renderOverlay();
        this.onChange();
        if (this.motifByUid(o.uid)) this.onSelect(o);
      }
    }
  };

  /* ---------------- 选择框 ---------------- */
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  Studio.prototype._drawSelection = function (ctx) {
    if (!this.selected) return;
    var o = this.motifByUid(this.selected);
    if (!o) return;
    var cs = this.motifCorners(o);
    var u = this._u();                        // 1 CSS px 对应的 1000 空间单位
    var k = this.rotateKnob(o);
    var hover = this._hoverHandle;
    var active = this._drag ? this._drag.mode : null;
    var hot = (hover === 'rotate' || active === 'rotate');

    ctx.save();
    // 虚线框
    ctx.strokeStyle = 'rgba(164,46,28,.88)';
    ctx.lineWidth = 1.6 * u;
    ctx.setLineDash([7 * u, 5 * u]);
    ctx.beginPath();
    ctx.moveTo(cs[0].x, cs[0].y);
    for (var i = 1; i < 4; i++) ctx.lineTo(cs[i].x, cs[i].y);
    ctx.closePath();
    ctx.stroke();
    ctx.setLineDash([]);

    // 四角缩放柄
    var hs = 7 * u;
    cs.forEach(function (c) {
      ctx.beginPath();
      ctx.rect(c.x - hs, c.y - hs, hs * 2, hs * 2);
      ctx.fillStyle = (hover === 'scale' || active === 'scale') ? '#A42E1C' : '#FFFDF6';
      ctx.fill();
      ctx.strokeStyle = 'rgba(164,46,28,.92)';
      ctx.lineWidth = 1.8 * u;
      ctx.stroke();
    });

    // 旋转柄：顶边外法线上的大圆柄，旋转后依旧贴在框外同一个角上
    ctx.beginPath();
    ctx.moveTo(k.mx, k.my);
    ctx.lineTo(k.x, k.y);
    ctx.strokeStyle = 'rgba(164,46,28,.55)';
    ctx.lineWidth = 1.5 * u;
    ctx.stroke();

    var kr = (active === 'rotate' ? 17 : 15) * u;
    ctx.beginPath();
    ctx.arc(k.x, k.y, kr, 0, Math.PI * 2);
    ctx.fillStyle = hot ? '#A42E1C' : '#FFFDF6';
    ctx.fill();
    ctx.strokeStyle = 'rgba(164,46,28,.92)';
    ctx.lineWidth = 1.8 * u;
    ctx.stroke();

    // 柄里的环形箭头
    ctx.beginPath();
    ctx.arc(k.x, k.y, 7 * u, -2.35, 1.25);
    ctx.strokeStyle = hot ? '#FFF6E8' : 'rgba(164,46,28,.86)';
    ctx.lineWidth = 1.9 * u;
    ctx.stroke();
    (function () {
      var a = 1.25, r = 7 * u;
      var ax = k.x + Math.cos(a) * r, ay = k.y + Math.sin(a) * r;
      var tx = -Math.sin(a), ty = Math.cos(a);   // 切线方向（顺时针）
      var nx = Math.cos(a), ny = Math.sin(a);
      ctx.beginPath();
      ctx.moveTo(ax + tx * 3.4 * u, ay + ty * 3.4 * u);
      ctx.lineTo(ax - tx * 2.4 * u + nx * 3 * u, ay - ty * 2.4 * u + ny * 3 * u);
      ctx.lineTo(ax - tx * 2.4 * u - nx * 3 * u, ay - ty * 2.4 * u - ny * 3 * u);
      ctx.closePath();
      ctx.fillStyle = hot ? '#FFF6E8' : 'rgba(164,46,28,.86)';
      ctx.fill();
    })();

    // 悬停或旋转中：柄外侧标出当前角度，转多少一眼可见
    if (hot) {
      var deg = Math.round(normDeg(o.rot));
      var label = deg + '°';
      var fs = 14 * u;
      ctx.font = '600 ' + fs + 'px "Noto Sans SC","Microsoft YaHei",sans-serif';
      var tw = ctx.measureText(label).width;
      var dx = k.x - o.x, dy = k.y - o.y, dl = Math.hypot(dx, dy) || 1;
      var off = kr + 13 * u;
      var cx = k.x + dx / dl * off, cy = k.y + dy / dl * off;
      var padX = 7 * u, bh = fs + 9 * u;
      var bx = clamp(cx - tw / 2 - padX, 4 * u, VB - tw - padX * 2 - 4 * u);
      var by = clamp(cy - bh / 2, 4 * u, VB - bh - 4 * u);
      rr(ctx, bx, by, tw + padX * 2, bh, 4 * u);
      ctx.fillStyle = 'rgba(17,44,48,.90)';
      ctx.fill();
      ctx.fillStyle = '#F6EEDC';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, bx + padX, by + bh / 2 + 0.5 * u);
    }
    ctx.restore();
  };

  Studio.prototype.renderOverlay = function () {
    var ctx = this.ctxO;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.overlay.width, this.overlay.height);
    if (!this.path) return;
    this.fitTransform(ctx);
    this._drawSelection(ctx);
  };

  Studio.prototype.renderAll = function () {
    this.renderPaper();
    this.renderMotifs();
    this.renderStrokes();
    this.renderOverlay();
  };

  /* ---------------- 历史 ----------------
     语义：history 里保存的是「变更之前」的状态快照。
     因此撤销 = 取出栈顶（上一状态）并把它压入 future；
     redo 之前先把「当前状态」压回 history，保证往返一致。
     pushHistory 必须在修改数据之前调用（或传入修改前的副本）。
  */
  Studio.prototype._snapshot = function () {
    return {
      strokes: this.strokes.slice(),
      motifs: this.motifs.map(function (m) { return Object.assign({}, m); }),
      selected: this.selected
    };
  };

  Studio.prototype.pushHistory = function (snap) {
    var st = snap || this._snapshot();
    var top = this.history[this.history.length - 1];
    // 与栈顶完全一致则不重复记录（避免一次操作入栈两次）
    if (top && this._sameSnap(top, st)) { this.future = []; return; }
    this.history.push(st);
    if (this.history.length > HIST_MAX) this.history.shift();
    this.future = [];
  };

  Studio.prototype._sameSnap = function (a, b) {
    return a.strokes === b.strokes && a.motifs.length === b.motifs.length &&
      a.motifs.every(function (m, i) {
        var n = b.motifs[i];
        return n && m.uid === n.uid && m.x === n.x && m.y === n.y &&
          m.scale === n.scale && m.rot === n.rot && m.mirror === n.mirror;
      });
  };

  Studio.prototype.undo = function () {
    if (!this.history.length) return false;
    var prev = this.history.pop();
    this.future.push(this._snapshot());
    this.strokes = prev.strokes;
    this.motifs = prev.motifs;
    this.selected = prev.selected;
    this.renderMotifs(); this.renderStrokes(); this.renderOverlay();
    this.onChange();
    var o = this.selected ? this.motifByUid(this.selected) : null;
    this.onSelect(o);
    return true;
  };

  Studio.prototype.redo = function () {
    if (!this.future.length) return false;
    var next = this.future.pop();
    this.history.push(this._snapshot());
    if (this.history.length > HIST_MAX) this.history.shift();
    this.strokes = next.strokes;
    this.motifs = next.motifs;
    this.selected = next.selected;
    this.renderMotifs(); this.renderStrokes(); this.renderOverlay();
    this.onChange();
    var o = this.selected ? this.motifByUid(this.selected) : null;
    this.onSelect(o);
    return true;
  };

  Studio.prototype.canUndo = function () { return this.history.length > 0; };
  Studio.prototype.canRedo = function () { return this.future.length > 0; };

  Studio.prototype.clearArt = function () {
    this.strokes = [];
    this.motifs = [];
    this.selected = null;
    this.history = [];
    this.future = [];
    this.renderAll();
    this.onSelect(null);
    this.onChange();
  };

  Studio.prototype.clearStrokes = function () {
    if (!this.strokes.length) return;
    this.pushHistory();            // 记录清空前的状态
    this.strokes = [];
    this.renderStrokes(); this.renderOverlay();
    this.onChange();
  };

  /* ---------------- 取样 ---------------- */
  Studio.prototype.pickColorAt = function (pt) {
    // 先看纹样层，再看笔触层
    var layers = [this.motifC, this.strokeC];
    var s = (this.size * this.dpr) / VB;
    for (var i = 0; i < layers.length; i++) {
      var c = layers[i];
      var x = Math.round(pt.x * s), y = Math.round(pt.y * s);
      if (x < 0 || y < 0 || x >= c.width || y >= c.height) continue;
      var d;
      try {
        d = c.getContext('2d').getImageData(x, y, 1, 1).data;
      } catch (e) {
        // file:// 直接打开时画布被本地图片污染，读像素会抛 SecurityError：
        // 取色降级为“取不到”，不让整步报错。
        continue;
      }
      if (d[3] > 24) {
        return '#' + [d[0], d[1], d[2]].map(function (v) {
          return ('0' + v.toString(16)).slice(-2);
        }).join('');
      }
    }
    return null;
  };

  /* ---------------- 合成（导出用） ---------------- */
  Studio.prototype.compose = function (size) {
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var ctx = c.getContext('2d');
    var self = this;

    // 纸面
    if (this.path) {
      var s = size / VB;
      var k = 1 / s;
      ctx.setTransform(s, 0, 0, s, 0, 0);

      // 投影：与画布一致，纸鸢"搁"在卡面上而不是印上去
      ctx.save();
      ctx.shadowColor = 'rgba(60,48,30,.28)';
      ctx.shadowBlur = size * 0.05;
      ctx.shadowOffsetY = size * 0.018;
      ctx.fillStyle = 'rgba(120,104,78,.5)';
      ctx.fill(this.path);
      ctx.restore();

      ctx.save();
      ctx.clip(this.path);
      var sheetCanvas = this.textures.sheet(this.material, 1024);
      ctx.drawImage(sheetCanvas, 0, 0, VB, VB);
      var g = ctx.createRadialGradient(400, 340, 40, 470, 470, 760);
      g.addColorStop(0, 'rgba(255,255,255,.30)');
      g.addColorStop(.55, 'rgba(255,255,255,.06)');
      g.addColorStop(1, 'rgba(90,70,40,.10)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, VB, VB);
      // 竹骨：导出卡上也要有，否则卡片是一张没有骨架的纸
      this.drawBones(ctx, k);
      ctx.restore();

      // 纹样
      ctx.save();
      ctx.clip(this.path);
      this.motifs.forEach(function (o) {
        var img = self.images[o.id];
        if (!img || !img.width) return;
        var w = o.baseW * o.scale, h = w * (img.height / img.width);
        ctx.save();
        ctx.globalAlpha = 0.94;
        ctx.translate(o.x, o.y);
        ctx.rotate(o.rot * Math.PI / 180);
        if (o.mirror) ctx.scale(-1, 1);
        ctx.drawImage(img, -w / 2, -h / 2, w, h);
        ctx.restore();
      });
      ctx.restore();

      // 笔触
      ctx.save();
      ctx.clip(this.path);
      this.strokes.forEach(function (st) { drawStroke(ctx, st); });
      ctx.restore();

      // 轮廓
      ctx.save();
      ctx.strokeStyle = 'rgba(38,52,50,.78)';
      ctx.lineWidth = 2.6 * k;
      ctx.lineJoin = 'round';
      ctx.stroke(this.path);
      ctx.restore();
    }
    return c;
  };

  /* ---------------- 展示卡片 ---------------- */
  var CARD_W = 1080, CARD_H = 1520;

  Studio.prototype.drawCard = function (opt) {
    // opt: {name, wish, seal, formName, materialName}
    var W = CARD_W, H = CARD_H;
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var ctx = c.getContext('2d');

    // 背景纸
    ctx.fillStyle = '#FBF6E6';
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = .55;
    ctx.drawImage(this.textures.sheet(this.material, 1024), 0, 0, W, H);
    ctx.globalAlpha = 1;

    // 顶部与底部暖金渐层
    var gg = ctx.createLinearGradient(0, 0, 0, H);
    gg.addColorStop(0, 'rgba(241,217,172,.42)');
    gg.addColorStop(.32, 'rgba(252,250,244,0)');
    gg.addColorStop(.82, 'rgba(252,250,244,0)');
    gg.addColorStop(1, 'rgba(207,168,107,.20)');
    ctx.fillStyle = gg;
    ctx.fillRect(0, 0, W, H);

    // 双线框
    ctx.strokeStyle = 'rgba(207,168,107,.85)';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, W - 80, H - 80);
    ctx.strokeStyle = 'rgba(207,168,107,.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(56, 56, W - 112, H - 112);

    // 页眉
    ctx.fillStyle = '#A42E1C';
    ctx.font = '600 20px "Noto Sans SC","Microsoft YaHei",sans-serif';
    ctx.textBaseline = 'middle';
    ctx.letterSpacing = '4px';
    ctx.fillText('北京纸鸢 · 纸上万象', 96, 108);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#7A8C88';
    ctx.font = '400 18px "Noto Sans SC","Microsoft YaHei",sans-serif';
    ctx.fillText('数字工坊 · 用户创作', W - 96, 108);
    ctx.textAlign = 'left';

    // 分隔细线
    ctx.strokeStyle = 'rgba(207,168,107,.5)';
    ctx.beginPath();
    ctx.moveTo(96, 132); ctx.lineTo(W - 96, 132);
    ctx.stroke();

    // 纸鸢图
    var kite = this.compose(880);
    var kx = (W - 880) / 2, ky = 176;
    ctx.drawImage(kite, kx, ky, 880, 880);

    // 图下细线与形制说明
    var baseY = ky + 880 + 22;
    ctx.strokeStyle = 'rgba(207,168,107,.4)';
    ctx.beginPath();
    ctx.moveTo(96, baseY); ctx.lineTo(W - 96, baseY);
    ctx.stroke();

    ctx.fillStyle = '#526563';
    ctx.font = '400 19px "Noto Sans SC","Microsoft YaHei",sans-serif';
    var meta = (opt.formName || '') + (opt.materialName ? ' · ' + opt.materialName : '');
    ctx.fillText(meta, 96, baseY + 34);

    // 名字
    var name = (opt.name || '无名燕').slice(0, 16);
    ctx.fillStyle = '#162F32';
    ctx.font = '600 56px "Songti SC","STSong","Noto Serif SC",SimSun,serif';
    ctx.letterSpacing = '6px';
    ctx.fillText(name, 96, baseY + 108);

    // 名字下的短朱线
    var nw = ctx.measureText(name).width;
    ctx.fillStyle = 'rgba(164,46,28,.85)';
    ctx.fillRect(96, baseY + 140, Math.min(nw + 24, W - 192), 2);

    // 寄语
    var wish = (opt.wish || '').trim();
    ctx.fillStyle = '#3B4E4C';
    ctx.font = '400 30px "Songti SC","STSong","Noto Serif SC",SimSun,serif';
    ctx.letterSpacing = '2px';
    var lines = wrapText(ctx, wish || '——', W - 260, 4);
    lines.forEach(function (ln, i) {
      ctx.fillText(ln, 96, baseY + 196 + i * 48);
    });

    // 印章
    var seal = (opt.seal || '鸢').slice(0, 2);
    var sx = W - 96 - 88, sy = baseY + 196 + Math.max(0, (lines.length - 1) * 48) + 8;
    ctx.fillStyle = '#A42E1C';
    roundRect(ctx, sx, sy, 88, 88, 4);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,243,228,.55)';
    ctx.lineWidth = 2;
    roundRect(ctx, sx + 6, sy + 6, 76, 76, 2);
    ctx.stroke();
    ctx.fillStyle = '#FFF3E4';
    ctx.font = '400 34px "Songti SC","STSong","Noto Serif SC",SimSun,serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (seal.length > 1) {
      ctx.fillText(seal[0], sx + 44, sy + 34);
      ctx.fillText(seal[1], sx + 44, sy + 60);
    } else {
      ctx.fillText(seal, sx + 44, sy + 46);
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    // 页脚
    var fy = H - 92;
    ctx.strokeStyle = 'rgba(207,168,107,.4)';
    ctx.beginPath();
    ctx.moveTo(96, fy - 26); ctx.lineTo(W - 96, fy - 26);
    ctx.stroke();
    ctx.fillStyle = '#7A8C88';
    ctx.font = '400 16px "Noto Sans SC","Microsoft YaHei",sans-serif';
    ctx.letterSpacing = '1px';
    ctx.fillText('形制取自《曹雪芹扎燕风筝图谱考工志》图版；纹样为用户拼配与绘制', 96, fy + 6);
    ctx.textAlign = 'right';
    ctx.fillText(new Date().getFullYear() + ' · 私人创作', W - 96, fy + 6);
    ctx.textAlign = 'left';

    return c;
  };

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxW, maxLines) {
    var out = [];
    var chars = String(text).replace(/\s+/g, ' ').split('');
    var line = '';
    for (var i = 0; i < chars.length; i++) {
      var ch = chars[i];
      if (ch === '\n') { out.push(line); line = ''; continue; }
      var test = line + ch;
      if (ctx.measureText(test).width > maxW && line) {
        out.push(line);
        line = ch;
        if (out.length >= maxLines) { break; }
      } else {
        line = test;
      }
    }
    if (line && out.length < maxLines) out.push(line);
    if (out.length === maxLines) {
      var last = out[maxLines - 1];
      while (ctx.measureText(last + '…').width > maxW && last.length > 1) {
        last = last.slice(0, -1);
      }
      out[maxLines - 1] = last + '…';
    }
    return out;
  }

  Studio.prototype.exportPNG = function (canvas, filename) {
    var a = document.createElement('a');
    a.download = filename;
    a.href = canvas.toDataURL('image/png');
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { a.remove(); }, 500);
  };

  Studio.prototype.stats = function () {
    return {
      motifs: this.motifs.length,
      strokes: this.strokes.length,
      shape: this.shape ? this.shape.key : null,
      material: this.material
    };
  };

  Studio.VB = VB;
  global.WorkshopStudio = Studio;

})(window);