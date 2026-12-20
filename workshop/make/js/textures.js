/* ==========================================================
   纸面材质：Canvas 程序化生成，无外部图片依赖
   - 一次生成整张底纹（不做平铺），因此没有接缝
   - 纹理克制：纤维、云絮、颗粒都在极低不透明度上
   ========================================================== */
(function (global) {
  'use strict';

  function rnd(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function makeCanvas(w, h) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }

  /* 纸浆厚薄不匀：极淡的亮斑与暗斑，边缘须完全化开，否则会看成圆点 */
  function cloudy(ctx, w, h, count, rand, light, dark, r) {
    for (var i = 0; i < count; i++) {
      var x = rand() * w, y = rand() * h;
      var rad = r * (1.1 + rand() * 1.9);
      var g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      var useLight = rand() > .4;
      var col = useLight ? light : dark;
      g.addColorStop(0, col);
      g.addColorStop(.45, fade(col, .35));
      g.addColorStop(1, fade(col, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* 把 rgba 字符串的 alpha 乘一个系数 */
  function fade(rgba, k) {
    var m = /^rgba?\(([^)]+)\)$/.exec(rgba);
    if (!m) return rgba;
    var p = m[1].split(',').map(function (v) { return parseFloat(v); });
    var a = (p[3] === undefined ? 1 : p[3]) * k;
    return 'rgba(' + p[0] + ',' + p[1] + ',' + p[2] + ',' + a.toFixed(3) + ')';
  }

  /* 短纤维痕 */
  function fibers(ctx, w, h, count, rand, color, alpha, len) {
    ctx.lineCap = 'round';
    ctx.strokeStyle = color;
    for (var i = 0; i < count; i++) {
      var x = rand() * w, y = rand() * h;
      var a = rand() * Math.PI * 2;
      var l = len * (.35 + rand() * 1.1);
      ctx.globalAlpha = alpha * (.25 + rand() * .75);
      ctx.lineWidth = .45 + rand() * .75;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l * .5);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  /* 绢丝经纬 */
  function silkWeave(ctx, w, h, step, color, alpha) {
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = .55;
    for (var x = 0.4; x < w; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (var y = 0.4; y < h; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  /* 洒金碎箔 */
  function goldLeaf(ctx, w, h, count, rand) {
    for (var i = 0; i < count; i++) {
      var x = rand() * w, y = rand() * h;
      var s = 2.4 + rand() * 6.4;
      ctx.globalAlpha = .40 + rand() * .55;
      ctx.fillStyle = rand() > .5 ? '#C79A52' : '#E6CC8E';
      ctx.beginPath();
      var n = 4, r0 = s * (.35 + rand() * .5);
      for (var k = 0; k < n; k++) {
        var ang = (Math.PI * 2 / n) * k + rand() * .7;
        var rr = r0 * (.6 + rand() * .75);
        var px = x + Math.cos(ang) * rr, py = y + Math.sin(ang) * rr * .8;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* 细颗粒（用稀疏点，避免整幅噪声显得脏） */
  function grain(ctx, w, h, rand, count, alpha) {
    ctx.globalAlpha = alpha;
    for (var i = 0; i < count; i++) {
      var x = rand() * w, y = rand() * h;
      var s = rand() > .72 ? 1.6 : 1;
      ctx.fillStyle = rand() > .45 ? '#000' : '#FFF';
      ctx.fillRect(x, y, s, s);
    }
    ctx.globalAlpha = 1;
  }

  /* 雪斑 */
  function snowDots(ctx, w, h, count, rand) {
    for (var i = 0; i < count; i++) {
      var x = rand() * w, y = rand() * h;
      var r = 1.4 + rand() * 3.4;
      ctx.globalAlpha = .22 + rand() * .30;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  var C = {
    xuan:   { base: '#F7F1E1', ink: '#8A795B', hi: 'rgba(255,255,255,.50)' },
    yuebai: { base: '#FBF8EF', ink: '#948A74', hi: 'rgba(255,255,255,.55)' },
    bing:   { base: '#F5F0E4', ink: '#87909A', hi: 'rgba(255,255,255,.60)' },
    jin:    { base: '#F1DFBE', ink: '#A88A4C', hi: 'rgba(255,250,235,.50)' },
    zhu:    { base: '#C46F58', ink: '#7C3B2B', hi: 'rgba(226,152,132,.50)' },
    qing:   { base: '#CED8C9', ink: '#5A7060', hi: 'rgba(232,239,226,.50)' },
    juan:   { base: '#F5EEE1', ink: '#9E927B', hi: 'rgba(255,255,255,.60)' },
    lan:    { base: '#BCC7D0', ink: '#566B77', hi: 'rgba(233,240,244,.50)' }
  };

  var RECIPES = {
    xuan: function (ctx, w, h, rand, p) {
      ctx.fillStyle = p.base; ctx.fillRect(0, 0, w, h);
      cloudy(ctx, w, h, 14, rand, p.hi, 'rgba(120,100,70,.030)', 190);
      fibers(ctx, w, h, 900, rand, p.ink, .30, 14);
      grain(ctx, w, h, rand, 26000, .045);
    },
    yuebai: function (ctx, w, h, rand, p) {
      ctx.fillStyle = p.base; ctx.fillRect(0, 0, w, h);
      cloudy(ctx, w, h, 10, rand, p.hi, 'rgba(130,115,85,.022)', 220);
      fibers(ctx, w, h, 420, rand, p.ink, .18, 11);
      grain(ctx, w, h, rand, 16000, .032);
    },
    bing: function (ctx, w, h, rand, p) {
      ctx.fillStyle = p.base; ctx.fillRect(0, 0, w, h);
      cloudy(ctx, w, h, 11, rand, p.hi, 'rgba(110,125,135,.026)', 200);
      fibers(ctx, w, h, 620, rand, p.ink, .24, 10);
      snowDots(ctx, w, h, 60, rand);
      grain(ctx, w, h, rand, 20000, .036);
    },
    jin: function (ctx, w, h, rand, p) {
      ctx.fillStyle = p.base; ctx.fillRect(0, 0, w, h);
      cloudy(ctx, w, h, 12, rand, p.hi, 'rgba(150,118,60,.040)', 200);
      fibers(ctx, w, h, 560, rand, p.ink, .22, 12);
      goldLeaf(ctx, w, h, 260, rand);
      grain(ctx, w, h, rand, 16000, .034);
    },
    zhu: function (ctx, w, h, rand, p) {
      ctx.fillStyle = p.base; ctx.fillRect(0, 0, w, h);
      cloudy(ctx, w, h, 14, rand, p.hi, 'rgba(100,45,32,.040)', 190);
      fibers(ctx, w, h, 760, rand, p.ink, .28, 13);
      grain(ctx, w, h, rand, 24000, .055);
    },
    qing: function (ctx, w, h, rand, p) {
      ctx.fillStyle = p.base; ctx.fillRect(0, 0, w, h);
      cloudy(ctx, w, h, 13, rand, p.hi, 'rgba(60,90,70,.034)', 195);
      fibers(ctx, w, h, 720, rand, p.ink, .26, 12);
      grain(ctx, w, h, rand, 22000, .045);
    },
    juan: function (ctx, w, h, rand, p) {
      ctx.fillStyle = p.base; ctx.fillRect(0, 0, w, h);
      cloudy(ctx, w, h, 9, rand, p.hi, 'rgba(140,125,100,.024)', 230);
      silkWeave(ctx, w, h, 3.6, p.ink, .16);
      silkWeave(ctx, w, h, 8, '#FFFFFF', .20);
      grain(ctx, w, h, rand, 9000, .026);
    },
    lan: function (ctx, w, h, rand, p) {
      ctx.fillStyle = p.base; ctx.fillRect(0, 0, w, h);
      cloudy(ctx, w, h, 10, rand, p.hi, 'rgba(70,95,110,.030)', 215);
      silkWeave(ctx, w, h, 3.6, p.ink, .18);
      cloudy(ctx, w, h, 4, rand, 'rgba(255,255,255,.16)', 'rgba(0,0,0,0)', 240);
      grain(ctx, w, h, rand, 10000, .028);
    }
  };

  var SHEET = 1024;
  var cache = {};

  /** 生成整张底纹（无接缝） */
  function sheetSize(key, size) {
    var recipe = RECIPES[key] || RECIPES.xuan;
    var p = C[key] || C.xuan;
    var n = size || SHEET;
    var ck = key + '@' + n;
    if (!cache[ck]) {
      var c = makeCanvas(n, n);
      var ctx = c.getContext('2d');
      recipe(ctx, n, n, rnd(key.charCodeAt(0) * 977 + n), p);
      cache[ck] = c;
    }
    return cache[ck];
  }

  /** 缩略样张 */
  function swatch(key, w, h) {
    var c = makeCanvas(w, h);
    var ctx = c.getContext('2d');
    var src = sheetSize(key, 360);
    // 缩放裁切，保证纹理比例接近实际
    ctx.drawImage(src, 0, 0, src.width, src.height, 0, 0, w * (src.width / 260), h * (src.height / 260));
    return c;
  }

  var LIST = [
    { key: 'xuan',    name: '生宣',   note: '纤维长，笔痕会微微发毛' },
    { key: 'yuebai',  name: '暖月白', note: '素净无纹，让纹样说话' },
    { key: 'bing',    name: '冰梅纸', note: '冷调细砂，宜配墨线' },
    { key: 'jin',     name: '洒金笺', note: '碎金点点，最见富贵' },
    { key: 'zhu',     name: '朱砂纸', note: '饱和沉着，与金线相衬' },
    { key: 'qing',    name: '青绿纸', note: '春水之色，白描如瓷' },
    { key: 'juan',    name: '素绢',   note: '经纬可见，光泽内敛' },
    { key: 'lan',     name: '月白绢', note: '绢上带青，宜作夜色' }
  ];

  global.WorkshopTextures = {
    sheet: sheetSize,
    swatch: swatch,
    list: LIST,
    colors: C
  };
})(window);