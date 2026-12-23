function formOf(w){return window.SHAPES.find(s=>values(w,'shapes').includes(s.name))}
function makeLink(w){
 const s=formOf(w);
 return '<a class="workshop-action" href="make/index.html'+(s?'?form='+s.key:'')+'">进入工坊 · '+(s?'试做'+s.name:'动手制鸢')+' →</a>';
}
"use strict";

const workshop = document.querySelector(".workshop");
const entries = document.querySelector("#workshop-entries");
const count = document.querySelector("#workshop-count");
const total = document.querySelector("#workshop-total");
const query = document.querySelector("#workshop-query");
const tag = document.querySelector("#workshop-tag");
const kind = document.querySelector("#workshop-kind");
const images = document.querySelector("#workshop-images");
const referenceLink = document.querySelector("#workshop-references");
const reset = document.querySelector("#workshop-reset");
const dialog = document.querySelector("#workshop-detail");
const detail = document.querySelector("#workshop-detail-content");
const atlas = document.querySelector("#atlas");
const studio = document.querySelector("#studio");
const community = document.querySelector("#community");
const compare = document.querySelector("#compare");
const comparison = document.querySelector("#workshop-comparison");
const motifs = document.querySelector("#motifs");
const motifNav = document.querySelector("#workshop-motif-themes");
const motifStudies = document.querySelector("#workshop-motif-studies");
const modes = {
  shape: { label: "形制", field: "shapes" },
  structure: { label: "结构", field: "structures", note: "按来源已确认的骨架结构归类。打开作品可查看相应画谱或馆藏图像。" },
  motif: { label: "纹样", field: "motifs" },
  meaning: { label: "寓意", field: "meanings", scoped: true },
  scene: { label: "场景", field: "scenes", scoped: true },
  event: { label: "事件", field: "events", scoped: true, note: "作品与人物经历的关系见展签，便于沿着传承线索浏览。" },
};
const motifThemes = {
  bat: { title: "从蝠读福", introduction: "蝙蝠能拼成花叶，也能借颜色取意。把三种画法并排看，观察图案如何随谱式改变。",
    studies: [["AT-P018",0],["AT-P038",0],["AT-P055",0],["AT-P082",0]] },
  lotus: { title: "荷花与莲叶", introduction: "莲荷在不同组合里可借音、比品格或形成远观的轮廓。",
    studies: [["AT-P028",0],["AT-P060",0],["AT-P086",0],["AT-P091",0]] },
  butterfly: { title: "彩蝶与搭配", introduction: "彩蝶与猫、牡丹或瓜果相配，分别引出祝寿、春景和瓜瓞绵延。",
    studies: [["AT-P029",0],["AT-P058",2],["CA-A04",0],["CA-A48",0]] },
  lion: { title: "四狮与四世", introduction: "两只大狮与两只小狮用谐音入题。同一谱式也留下了红狮、绿狮和不同底色的版本。",
    studies: [["AT-P024",0],["AT-P025",0],["AT-P026",0],["AT-P027",0]] },
  fish: { title: "画中的鱼", introduction: "同是金鱼，可以借「鱼／余」勉励勤学、借「金」表达满堂富足，也可以做成可取挂的活件。",
    studies: [["AT-P042",0],["AT-P055",0],["AT-P076",0],["KONG-086",0]] },
};
const people = {
  fei: "费保龄",
  ha: "哈亦琦",
  kong: "孔令民",
};
const profiles = {
  fei: {
    note: "北京风筝制作技艺国家级代表性传承人。曾与孔祥泽共同研究《南鹞北鸢考工志》手抄残本，并据图谱和歌诀复制风筝。",
    url: "https://www.ihchina.cn/ccr_detail/3233.html",
  },
  ha: {
    note: "北京风筝哈制作技艺国家级代表性传承人。1964 年起随父亲哈魁明学习扎制风筝。",
    url: "https://www.ihchina.cn/ccr_detail/3232.html",
  },
};
const collator = new Intl.Collator("zh-CN");
let works = [];
let references = [];
let ready = false;
let mode = "shape";
let lastSection = "#atlas/shape";
let returnFocus;
let imageView;
let previousWork;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function safeUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value, document.baseURI);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function sharedLink(section, id) {
  return safeUrl(window.Jingyuan?.link?.(section, id));
}

function param(value) {
  try { return decodeURIComponent(value); } catch { return ""; }
}

function values(work, field) {
  const data = work[field];
  if (!Array.isArray(data)) return data ? [data] : [];
  return data.map(value => typeof value === "string" ? value : value.label);
}

function terms(rows, field) {
  return [...new Set(rows.flatMap(work => values(work, field)))].filter(Boolean).sort(collator.compare);
}

function updateOptions(select, title, options) {
  const selected = select.value;
  select.replaceChildren(new Option(title, ""), ...options.map(value => new Option(value, value)));
  select.value = options.includes(selected) ? selected : "";
}

function dateLabel(date) {
  return String(date || "").replace(/^(\d{4})s$/, "$1 年代").replace(/^(\d{4})$/, "$1 年");
}

function refreshMode() {
  document.querySelector('#atlas-title .jy-star')?.remove();
  window.Jingyuan.star(document.querySelector('#atlas-title'),'workshop','图鉴 · '+modes[mode].label,'#atlas/'+mode,'分类');
  const current = modes[mode];
  document.querySelectorAll("[data-mode]").forEach(link => {
    if (link.dataset.mode === mode) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  const note = document.querySelector("#workshop-axis-note");
  note.textContent = current.note || "";
  note.hidden = !current.note;
  document.querySelector("#workshop-tag-label").textContent = current.label + "分类";
  updateOptions(tag, "全部" + current.label, terms(works, current.field));
  const scoped = mode === "structure" || current.scoped ? works.filter(work => values(work, current.field).length) : works;
  updateOptions(kind, "全部类型", terms(scoped, "kind"));
}

function workHash(work) {
  return "#work/" + encodeURIComponent(work.id);
}

function artisanHash(name) {
  const known = Object.keys(people).find(key => people[key] === name);
  return "#artisan/" + encodeURIComponent(known || name);
}

function thumb(work){return 'lite/'+encodeURIComponent(work.id)+'.webp'}
function card(work, field, index) {
  const labels = values(work, field).slice(0, 2).join("、");
  const heading = [work.kind, labels].filter(Boolean).join(" · ");
  const credit = [work.creator, dateLabel(work.date)].filter(Boolean).join(" · ");
  const width = Number(work.preview_width);
  const height = Number(work.preview_height);
  const picture = work.preview ? '<div class="workshop-card-image"><img src="' + escapeHtml(thumb(work)) +
    '" alt="' + escapeHtml(work.title) + '" decoding="async" ' + (index<4?'loading="eager" fetchpriority="high"':'loading="lazy"') +
    (width > 0 && height > 0 ? ' width="' + width + '" height="' + height + '"' : '') + '></div>' : "";
  return '<a class="workshop-card" href="' + workHash(work) + '">' + picture +
    '<div class="workshop-card-info"><span class="workshop-kind">' + escapeHtml(heading) +
    '</span><strong>' + escapeHtml(work.title) + '</strong><span class="workshop-maker">' +
    escapeHtml(credit) + '</span>' + (picture ? "" :
      '<span class="workshop-catalog-only">仅资料记录</span>') + '</div></a>';
}

function empty(title, description, action, label) {
  return '<div class="workshop-empty"><h3>' + escapeHtml(title) + '</h3><p>' +
    escapeHtml(description) + '</p>' + (action ? '<button type="button" data-action="' +
    action + '">' + escapeHtml(label) + '</button>' : '') + '</div>';
}

function draw() {
  if (!ready) return;
  const field = modes[mode].field;
  const words = query.value.normalize("NFKC").toLowerCase().trim().split(/\s+/).filter(Boolean);
  const visible = works.filter(work => {
    const subjects = values(work, field);
    if ((mode === "structure" || modes[mode].scoped) && !subjects.length) return false;
    if (tag.value && !subjects.includes(tag.value)) return false;
    if (kind.value && kind.value !== work.kind) return false;
    if (images.value && Boolean(work.image) !== (images.value === "image")) return false;
    const contents = [work.title, work.creator, work.id, ...values(work, "forms"),
      ...values(work, "motifs"), ...values(work, "meanings"), ...values(work, "traditions"),
      ...values(work, "schemes"), ...values(work, "people"), ...values(work, "scenes"),
      ...values(work, "events"), ...(work.readings || []).flatMap(row => [row.label,row.meaning]),
      work.transcript?.text].join(" ").normalize("NFKC").toLowerCase();
    return words.every(word => contents.includes(word));
  });
  const filtered = Boolean(words.length || tag.value || kind.value || images.value);
  reset.hidden = !filtered;
  count.textContent = "显示 " + visible.length + " 件";
  if (visible.length) entries.innerHTML = visible.map((work,i) => card(work, field,i)).join("");
  else if (filtered) entries.innerHTML = empty("未找到符合条件的展品", "试试缩短关键词或调整分类。");
  else if (mode === "structure" && works.length) entries.innerHTML = empty("暂无已确认结构的展品", "有明确结构著录的作品发布后将在这里显示。");
  else entries.innerHTML = empty("暂无已发布展品", "作品发布后将在这里显示。");
}

function clearFilters() {
  query.value = "";
  tag.value = "";
  kind.value = "";
  images.value = "";
  draw();
}

function information(label, value, href) {
  if (!value) return "";
  const shown = href ? '<a class="workshop-text-link" href="' + escapeHtml(href) + '">' +
    escapeHtml(value) + ' ↗</a>' : escapeHtml(value);
  return "<div><dt>" + escapeHtml(label) + "</dt><dd>" + shown + "</dd></div>";
}

function sourceRows(documents) {
  return documents.map(doc => {
    const url = safeUrl(doc.url);
    const label = escapeHtml(doc.label);
    return "<li>" + (url ? '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' +
      label + "</a>" : label) + (doc.locator ? "<small>" + escapeHtml(doc.locator) + "</small>" : "") + "</li>";
  }).join("");
}

function contextRows(work, field, title) {
  const rows = work[field] || [];
  if (!rows.length) return "";
  return '<section class="workshop-sources"><h3>' + title + '</h3><ul>' + rows.map(row => {
    const detail = [row.role, dateLabel(row.date)].filter(Boolean).join(" · ");
    const source = safeUrl(row.url);
    return "<li>" + escapeHtml([row.label, detail].filter(Boolean).join(" · ")) +
      (row.source ? "<small>" + (source ? '<a href="' + escapeHtml(source) +
        '" target="_blank" rel="noopener">' + escapeHtml(row.source) + "</a>" : escapeHtml(row.source)) +
        (row.locator ? " · " + escapeHtml(row.locator) : "") + "</small>" : "") + "</li>";
  }).join("") + "</ul></section>";
}

function relatedWorks(work) {
  const candidates = [...(work.related || []).map(row => works.find(item => item.id === row.id)),
    ...works.filter(item => item.title === work.title)];
  return [...new Set(candidates.filter(item => item && item !== work))].slice(0, 8);
}

function compareHash(left, right) {
  return "#compare/" + encodeURIComponent(left.id) + "/" + encodeURIComponent(right.id);
}

function readingSource(reading) {
  const source = escapeHtml(reading.source);
  const url = safeUrl(reading.url);
  const label = url ? '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' + source + '</a>' : source;
  return label + (reading.locator ? " · " + escapeHtml(reading.locator) : "");
}

function drawMotifs(selected) {
  const current = Object.hasOwn(motifThemes,selected) ? selected : "butterfly";
  motifNav.innerHTML = Object.entries(motifThemes).map(([key,theme]) =>
    '<a href="#motifs/' + key + '"' + (key===current ? ' aria-current="true"' : '') + '>' +
    escapeHtml(theme.title) + '</a>').join("");
  const theme = motifThemes[current];
  window.Jingyuan.star(motifNav,'workshop',theme.title,'#motifs/'+current,'主题');
  const examples = theme.studies.map(([id,index]) => {
    const work = works.find(item => item.id===id);
    return [work,work?.readings?.[index]];
  }).filter(([work,reading]) => work && reading);
  if (!examples.length) {
    motifStudies.innerHTML = empty("暂无主题作品", "可以先浏览数字纸鸢图鉴。");
    return;
  }
  motifStudies.innerHTML = '<div class="workshop-motif-intro"><div><h3>' +
    escapeHtml(theme.title) + '</h3><p>' + escapeHtml(theme.introduction) + '</p></div>' +
    (examples.length>1 ? '<a href="' + compareHash(examples[0][0],examples[1][0]) + '">并排对读 ↗</a>' : '') +
    '</div><div class="workshop-motif-grid">' + examples.map(([work,reading]) =>
      '<article class="workshop-motif-case"><a class="workshop-motif-link" href="' + workHash(work) + '">' +
      (work.preview ? '<span class="workshop-motif-image"><img src="' + escapeHtml(thumb(work)) +
        '" loading="lazy" alt=""></span>' : "") + '<strong>' + escapeHtml(work.title) + '</strong></a>' +
      '<div class="workshop-motif-text"><h4>' + escapeHtml(reading.label) + '</h4>' +
      (reading.meaning ? '<p class="workshop-motif-meaning">' + escapeHtml(reading.meaning) + '</p>' : '') +
      '<p>' + escapeHtml(reading.detail) + '</p><small>' + readingSource(reading) + '</small>' +
      (work.image && reading.point?.length === 2 ? '<a class="workshop-motif-locate" href="' +
        workHash(work) + '/motif-' + work.readings.indexOf(reading) + '">定位图案 ↗</a>' : '') +
      '</div></article>').join("") + '</div>';
}

function drawComparison(left, right) {
  const first = works.find(work => work.id === left) || works.find(work => work.id === "AT-P058") || works[0];
  const second = works.find(work => work.id === right && work !== first) ||
    works.find(work => work.id === "AT-P059" && work !== first) || works.find(work => work !== first);
  if (!first || !second) {
    comparison.innerHTML = empty("暂未开放对读", "有两条作品记录后即可并排查看。");
    return;
  }
  document.querySelector('#compare-title .jy-star')?.remove();
  window.Jingyuan.star(document.querySelector('#compare-title'),'workshop',first.title+' 与 '+second.title,compareHash(first,second),'对读');
  comparison.dataset.left = first.id;
  comparison.dataset.right = second.id;
  comparison.innerHTML = [first, second].map((work, index) => {
    const label = index === 0 ? "左栏作品" : "右栏作品";
    const other = index === 0 ? second : first;
    const options = works.filter(item => item !== other).map(item => {
      const caption = [item.title, ...values(item,"forms").slice(0, 1), item.creator, item.id].filter(Boolean).join(" · ");
      return '<option value="' + escapeHtml(item.id) + '"' + (item === work ? " selected" : "") + ">" +
        escapeHtml(caption) + "</option>";
    }).join("");
    const visual = work.image ? '<figure><div class="workshop-compare-image"><img src="' + escapeHtml(thumb(work)) + '" data-art="' +
      escapeHtml(work.image) + '" alt="' + escapeHtml(work.image_alt) + '"></div>' +
      '<figcaption><button type="button" data-compare-zoom aria-pressed="false">放大观察</button></figcaption></figure>' : "";
    return '<article class="workshop-compare-work"><label class="workshop-compare-picker">' + label +
      '<select data-compare-side="' + (index === 0 ? "left" : "right") + '">' + options + '</select></label>' + visual +
      '<div class="workshop-compare-info"><h3>' + escapeHtml(work.title) + '</h3><dl>' +
      information("载体",work.representation || work.kind) + information("作者",work.creator) +
      information("形制",values(work,"shapes").join("、")) + information("纹样",values(work,"motifs").join("、")) +
      information("形成时间",dateLabel(work.date)) + information("规格",work.size) + '</dl>' +
      transcriptPanel(work,-1,false) +
      (work.documents?.length ? '<section class="workshop-sources"><h3>来源</h3><ul>' +
        sourceRows(work.documents.slice(0,1)) + '</ul></section>' : '') +
      '<a class="workshop-text-link" href="' + workHash(work) + '">查看作品详情 ↗</a></div></article>';
  }).join("");
}

function bar(title) {
  return '<div class="workshop-dialog-bar"><p>' + escapeHtml(title) +
    '</p><button type="button" data-action="close" autofocus>关闭 <span aria-hidden="true">×</span></button></div>';
}

function presentDialog() {
  const title=detail.querySelector('h2');
  if(title)window.Jingyuan.star(detail.querySelector('.workshop-dialog-bar'),'workshop',title.textContent.trim(),location.href,'');
  if (!dialog.open) dialog.showModal();
  else detail.querySelector("[autofocus]").focus();
  dialog.scrollTop = 0;
}

function detailPoints() {
  if (!imageView || !imageView.media[imageView.index].primary || imageView.zoom !== 1) return "";
  return imageView.points.map((point, index) => '<button type="button" class="workshop-image-point" data-point="' +
    index + '" aria-label="' + escapeHtml(point.name) +
    '" aria-pressed="false">' + (index + 1) + "</button>").join("");
}

function updateImage(point) {
  const view = imageView;
  const selected = view.media[view.index];
  const stage = detail.querySelector(".workshop-image-window");
  const holder = detail.querySelector(".workshop-image-holder");
  const image = holder.querySelector("img");
  const existingPoints = holder.querySelectorAll("[data-point]");
  const open=detail.querySelector(".workshop-image-open");
  if(image.dataset.key!==selected.url){
    if(selected.primary){image.src=thumb(view.work);open.href=image.src}
    else{image.removeAttribute("src");open.removeAttribute("href");}
    open.textContent="打开完整图像 ↗";image.dataset.key=selected.url;
    artURL(selected.url).then(url=>{
      if(image.dataset.key===selected.url){image.src=url;open.href=url;}
    }).catch(()=>{if(image.dataset.key===selected.url){if(!selected.primary)image.alt="图片加载失败，请重新打开作品";else open.textContent="查看预览图 ↗";delete image.dataset.key;}});
  }
  image.alt = selected.primary ? view.work.image_alt : selected.label + " · " + view.work.title;
  holder.classList.toggle("zoomed", view.zoom !== 1);
  holder.dataset.zoom = view.zoom;
  existingPoints.forEach(item => item.remove());
  holder.insertAdjacentHTML("beforeend", detailPoints());
  holder.querySelectorAll("[data-point]").forEach(button => {
    const point = view.points[Number(button.dataset.point)];
    button.style.left = (point.x * 100) + "%";
    button.style.top = (point.y * 100) + "%";
  });
  if (view.points.length) {
    const note = detail.querySelector(".workshop-point-note");
    note.hidden = !selected.primary || (!point && view.zoom !== 1);
    note.textContent = point ? point.name + " · " + point.note : "选取图上标记，放大观察相应部位。";
  }
  detail.querySelector(".workshop-image-caption").textContent =
    [selected.label, selected.source, selected.locator].filter(Boolean).join(" · ");
  
  detail.querySelectorAll("[data-media]").forEach(button => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.media) === view.index));
  });
  detail.querySelector("[data-action=zoom-in]").disabled = view.zoom >= 3;
  detail.querySelector("[data-action=zoom-out]").disabled = view.zoom === 1;
  const target = point || { x: .5, y: .5 };
  const align = () => {
    if (imageView !== view || !holder.isConnected) return;
    stage.scrollLeft = holder.offsetWidth * target.x - stage.clientWidth / 2;
    stage.scrollTop = holder.offsetHeight * target.y - stage.clientHeight / 2;
  };
  requestAnimationFrame(align);
  if (!image.complete) image.addEventListener("load", align, { once: true });
}

function bookLinks(work) {
  const bookSource = work.documents?.[0]?.label;
  const series = works.filter(item => item.documents?.[0]?.label === bookSource &&
    item.media?.some(image => image.label === "原书整页")).sort((a,b) => a.id.localeCompare(b.id));
  const index = series.indexOf(work);
  if (index < 0) return "";
  return '<nav class="workshop-folio-nav" aria-label="按图版翻阅">' +
    (series[index-1] ? '<a href="' + workHash(series[index-1]) + '/page">← 上一图版</a>' : '<span></span>') +
    (series[index+1] ? '<a href="' + workHash(series[index+1]) + '/page">下一图版 →</a>' : '') +
    '</nav>';
}

function transcriptPanel(work, pageIndex, open) {
  const transcript = work.transcript;
  if (!transcript) {
    return pageIndex >= 0 && !open ? '<button type="button" class="workshop-read-folio" data-media="' +
      pageIndex + '" data-show-page>从原书整页阅读题解 ↗</button>' : "";
  }
  return '<details class="workshop-transcript"' + (open ? ' open' : '') + '><summary>' +
    (work.id.startsWith("AT-") ? "题解原文" : "图注原文") + '</summary><blockquote>' +
    escapeHtml(transcript.text) + '</blockquote><p class="workshop-transcript-source">' +
    escapeHtml([transcript.source,transcript.locator].filter(Boolean).join(" · ")) + '</p>' +
    (pageIndex >= 0 ? '<button type="button" data-media="' + pageIndex +
      '" data-show-page>对照原书整页 ↗</button>' : '') + '</details>';
}

function interpretationPanel(work, points) {
  if (!work.readings?.length) return "";
  return '<section class="workshop-sources workshop-readings"><h3>纹样释读</h3>' + work.readings.map(row => {
    const pointIndex = points.findIndex(point => point.reading === row);
    return '<article><h4>' + escapeHtml(row.label) + '</h4>' +
      (row.role ? '<span class="workshop-reading-kind">' + escapeHtml(row.role) + '</span>' : '') +
      (row.meaning ? '<p class="workshop-motif-meaning">' + escapeHtml(row.meaning) + '</p>' : '') +
      '<p>' + escapeHtml(row.detail) + '</p><small>' + readingSource(row) + '</small>' +
      (pointIndex >= 0 ? '<button type="button" data-point="' + pointIndex +
        '">在图上看「' + escapeHtml(row.label) + '」</button>' : '') + '</article>';
  }).join("") + '</section>';
}

function showWork(work, viewName="") {
  previousWork = work;
  const openPage = viewName === "page";
  const media = work.media?.length ? work.media : [{ url: work.image, label: work.image_label, primary: true }];
  const pageIndex = media.findIndex(item => item.label === "原书整页");
  const points = (work.readings || []).filter(row => row.point?.length===2).map(row => ({
    reading:row, x:row.point[0]/100, y:row.point[1]/100, name:row.label, note:row.detail,
  }));
  const readingIndex = /^motif-(\d+)$/.exec(viewName);
  const selected = readingIndex ? points.find(point => point.reading === work.readings[Number(readingIndex[1])]) : null;
  imageView = work.image ? {
    work, media, index:openPage && pageIndex>=0 ? pageIndex : Math.max(0, media.findIndex(item => item.primary)),
    zoom: selected ? 2 : 1, points,
  } : undefined;
  const buttons = media.length > 1 ? media.map((item, index) => '<button type="button" data-media="' +
    index + '">' + (item.primary ? "作品图" : escapeHtml(item.label)) + "</button>").join("") : "";
  const related = relatedWorks(work);
  const figure = imageView ? '<figure><div class="workshop-image-tools" aria-label="图像操作">' + buttons +
    '<button type="button" data-action="zoom-out" aria-label="缩小图像">−</button>' +
    '<button type="button" data-action="zoom-in" aria-label="放大图像">＋</button>' +
    '<a class="workshop-image-open" target="_blank" rel="noopener">打开完整图像 ↗</a></div>' +
    '<div class="workshop-image-window" tabindex="0" aria-label="作品图像，放大后可滚动查看">' +
    '<div class="workshop-image-holder"><img alt=""></div></div>' +
    '<figcaption class="workshop-image-caption"></figcaption>' +
    (imageView.points.length ? '<p class="workshop-point-note" role="status"></p>' : "") +
    bookLinks(work) +
    '</figure>' : "";
  detail.innerHTML = bar("作品著录 · " + work.id) +
    '<div class="workshop-dialog-main' + (figure ? "" : " catalog-only") + '">' + (figure||'') +
    '<div class="workshop-detail-meta"><p class="workshop-representation">' +
    escapeHtml(work.representation || work.kind) + '</p><h2 id="workshop-detail-title">' + escapeHtml(work.title) +
    '</h2>' +
    '<p class="workshop-description">' + escapeHtml(work.description) + '</p>' + (!work.image && work.documents[0]?.url ? '<a target="_blank" rel="noopener" href="'+escapeHtml(safeUrl(work.documents[0].url))+'">前往中国美术馆查看作品 ↗</a><br>' : '') + makeLink(work) +
    transcriptPanel(work,pageIndex,openPage) + interpretationPanel(work,imageView ? points : []) + '<dl>' +
    information(work.creator_role || "作者", work.creator, work.creator && artisanHash(work.creator)) +
    information("形制", values(work, "shapes").join("、")) +
    information("结构", values(work, "structures").join("、")) +
    information("流派", values(work, "traditions").join("、")) +
    information(work.date_type || "形成时间", dateLabel(work.date)) +
    information("规格", work.size) + information("时代", work.period) +
    information("制作地", work.creation_place) + information("结构组成", work.structure_parts) +
    information("材质", work.material) + information("纹样", values(work, "motifs").join("、")) +
    information("寓意", values(work, "meanings").join("、")) +
    information("馆藏机构", work.collection) + information("馆藏号", work.collection_number) +
    '</dl>' + contextRows(work,"people","相关人物") + contextRows(work,"scenes","关联场景") +
    contextRows(work,"events","关联事件") +
    (work.documents?.length ? '<section class="workshop-sources"><h3>资料来源</h3><ul>' +
      sourceRows(work.documents) + '</ul></section>' : "") +
    (related.length ? '<section class="workshop-sources"><h3>关联作品</h3><ul>' +
      related.map(other => '<li><a href="' + workHash(other) + '">' + escapeHtml(other.title) +
        ' · ' + escapeHtml(values(other,"forms").join("、") || other.kind) + '</a></li>').join("") +
      '</ul><a href="' + compareHash(work, related[0]) + '">在对读展台并排查看 ↗</a></section>' : "") +
    "</div></div>";
  presentDialog();
  if (imageView) updateImage(selected);
}

function showReferences() {
  imageView = undefined;
  detail.innerHTML = bar("数字纸鸢图鉴") +
    '<section class="workshop-artisan"><h2 id="workshop-detail-title">参考资料</h2>' +
    '<ul class="workshop-reference-list">' + references.map(row => '<li>' +
      escapeHtml([row.title, row.creator, dateLabel(row.date), row.format].filter(Boolean).join(" · ")) +
      '</li>').join("") + '</ul></section>';
  presentDialog();
}

function showArtisan(key) {
  const known = Object.hasOwn(people, key);
  const name = known ? people[key] : key;
  const roster = [...new Set(works.map(work => work.creator).filter(Boolean))].sort(collator.compare);
  const related = works.filter(work => work.creator === name);
  const sources = new Map();
  const profile = Object.hasOwn(profiles, key) ? profiles[key] : null;
  if (profile) sources.set(profile.url, { label: "中国非物质文化遗产网 · " + name, url: profile.url });
  related.forEach(work => work.documents.forEach(doc => {
    if (doc.label.includes(name) && safeUrl(doc.url)) sources.set(doc.url, doc);
  }));
  imageView = undefined;
  const personTitle = name || "京城鸢匠";
  const shared = known && sharedLink("artisan", key);
  const back = previousWork && '<p><a class="workshop-text-link" href="' +
    workHash(previousWork) + '">← 返回《' + escapeHtml(previousWork.title) + '》</a></p>';
  detail.innerHTML = bar("京城鸢匠") + '<section class="workshop-artisan"><h2 id="workshop-detail-title">' +
    escapeHtml(personTitle) + "</h2>" + (back || "") +
    (name ? '<p>' + escapeHtml(profile?.note || terms(related, "traditions").join("、")) + '</p>' +
      (shared ? '<p><a class="workshop-text-link" href="' + escapeHtml(shared) + '">打开全站人物档案 ↗</a></p>' : "") +
      (sources.size ? '<section class="workshop-sources workshop-related"><h3>人物资料</h3><ul>' +
        sourceRows([...sources.values()]) + "</ul></section>" : "") +
      '<div class="workshop-related"><h3>图鉴中的关联作品</h3>' +
      (related.length ? "<ul>" + related.map(work => '<li><a class="workshop-text-link" href="' +
        workHash(work) + '">' + escapeHtml(work.title) + " · " + escapeHtml(work.id) + "</a></li>").join("") +
        "</ul>" : "<p>暂无已展出的关联作品。</p>") + "</div>" :
      "<p>从图鉴中查看有作者著录的北京风筝。</p><ul>" + roster.map(item =>
        '<li><a class="workshop-text-link" href="' + artisanHash(item) + '">' + escapeHtml(item) +
        "</a></li>").join("") + "</ul>") + "</section>";
  presentDialog();
}

function updateSection(section) {
  atlas.hidden = section !== "atlas";
  studio.hidden = section !== "studio";
  community.hidden = section !== "community";
  compare.hidden = section !== "compare";
  motifs.hidden = section !== "motifs";
  document.querySelectorAll("[data-section]").forEach(link => {
    if (link.dataset.section === section) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function route(scroll) {
  const redirects={'#frame':'make/index.html#shape','#paste':'make/index.html#paper','#paint':'make/index.html#paint','#studio':'make/index.html','#melon':'#work/CA-A04'};
  if(redirects[location.hash])return location.replace(redirects[location.hash]);
  const [raw = "", value = "", second = ""] = location.hash.slice(1).split("/");
  const legacyWork = raw && works.find(work => work.id === param(raw));
  if (ready && (raw === "work" || legacyWork)) {
    const work = legacyWork || works.find(item => item.id === param(value));
    if (work) {showWork(work,second);}
    else {
      detail.innerHTML = bar("数字纸鸢图鉴") +
        '<section class="workshop-artisan"><h2 id="workshop-detail-title">展品暂不可见</h2>' +
        "<p>可返回图鉴浏览当前展出的作品。</p></section>";
      presentDialog();
    }
    return;
  }
  if (ready && raw === "artisan") {
    showArtisan(param(value));
    return;
  }
  if (ready && raw === "references" && references.length) {
    showReferences();
    return;
  }
  if (dialog.open) dialog.close();
  const section = ["compare", "motifs", "studio", "community"].includes(raw) ? raw : "atlas";
  const requested = Object.hasOwn(modes, value) ? value : mode;
  if (section === "atlas" && requested !== mode) {
    mode = requested;
    tag.value = "";
  }
  updateSection(section);
  refreshMode();
  draw();
  if (section === "compare" && ready) drawComparison(param(value),param(second));
  if (section === "motifs" && ready) drawMotifs(param(value));
  if (raw === "atlas" || raw === "works" || section !== "atlas") {
    lastSection = section === "atlas" ? "#atlas/" + mode : location.hash;
    if (scroll) document.getElementById(section).scrollIntoView();
  }
}

function load() {
  count.textContent = "正在读取展品…";
  entries.replaceChildren();
  fetch(workshop.dataset.endpoint)
    .then(response => {
      if (!response.ok) throw Error("Failed to load exhibition");
      return response.json();
    })
    .then(result => {
      works = [...result.resources].sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));
      references = result.references || [];
      ready = true;
      const withImages = works.filter(work => work.image).length;
      total.innerHTML = "<strong>" + works.length + "</strong> 条作品资料 · " + withImages + " 件有图像";
      referenceLink.hidden = !references.length;
      referenceLink.textContent = "参考资料 " + references.length + " 份";
      route(false);
    })
    .catch(() => {
      ready = false;
      count.textContent = "展品读取失败";
      entries.innerHTML = empty("暂时无法读取图鉴", "请检查网络后重试。", "retry", "重试");
    });
}

document.addEventListener('error',e=>{
 const img=e.target;
 if(img.tagName!=='IMG'||!img.getAttribute('src')?.startsWith('lite/')||img.dataset.retried)return;
 img.dataset.retried='1';
 img.src=img.getAttribute('src')+'?retry=1';
},true);
query.addEventListener("input", draw);
tag.addEventListener("change", draw);
kind.addEventListener("change", draw);
images.addEventListener("change", draw);
comparison.addEventListener("change", event => {
  const select = event.target;
  const side = select.dataset.compareSide;
  if (!side) return;
  const first = side === "left" ? select.value : comparison.dataset.left;
  const second = side === "right" ? select.value : comparison.dataset.right;
  location.hash = "#compare/" + encodeURIComponent(first) + "/" + encodeURIComponent(second);
});
comparison.addEventListener("click", event => {
  const control = event.target.closest("[data-compare-zoom]");
  if (!control) return;
  const view = control.closest("figure").querySelector(".workshop-compare-image");
  const zoomed = view.classList.toggle("zoomed");
  view.scrollTo(zoomed ? (view.scrollWidth - view.clientWidth) / 2 : 0, 0);
  control.setAttribute("aria-pressed",String(zoomed));
  control.textContent = zoomed ? "查看全图" : "放大观察";
});
reset.addEventListener("click", () => {
  clearFilters();
  query.focus();
});
entries.addEventListener("click", event => {
  if (event.target.closest("[data-action=retry]")) load();
});
document.addEventListener("click", event => {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const target = anchor.getAttribute("href");
  if (target === location.hash && target.startsWith("#atlas/")) {
    event.preventDefault();
    atlas.scrollIntoView();
  }
  if (!dialog.open && (target.startsWith("#work/") || ["#artisan", "#references"].includes(target))) returnFocus = anchor;
});
detail.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "close") {
    dialog.close();
    return;
  }
  if (!imageView) return;
  if (Object.hasOwn(button.dataset, "point")) {
    imageView.index = Math.max(0,imageView.media.findIndex(item => item.primary));
    imageView.zoom = 2;
    updateImage(imageView.points[Number(button.dataset.point)]);
    if (!button.closest(".workshop-image-window")) detail.querySelector(".workshop-image-window").scrollIntoView({block:"nearest"});
    detail.querySelector(".workshop-image-window").focus({ preventScroll: true });
  } else if (Object.hasOwn(button.dataset, "media")) {
    imageView.index = Number(button.dataset.media);
    imageView.zoom = 1;
    updateImage();
    if (Object.hasOwn(button.dataset,"showPage")) {
      const stage = detail.querySelector(".workshop-image-window");
      stage.scrollIntoView({block:"nearest"});
      stage.focus({preventScroll:true});
    }
  } else if (action === "zoom-in" || action === "zoom-out") {
    imageView.zoom += action === "zoom-in" ? 1 : -1;
    updateImage();
    if (button.disabled) detail.querySelector(".workshop-image-window").focus({ preventScroll: true });
  }
});
dialog.addEventListener("close", () => {
  imageView = undefined;
  previousWork = undefined;
  if (/^#(?:work\/|artisan(?:\/|$)|references$)/.test(location.hash) ||
      works.some(work => location.hash === "#" + work.id)) {
    history.replaceState(null, "", lastSection);
    if (!returnFocus?.isConnected) document.getElementById(lastSection.slice(1).split("/")[0]).scrollIntoView();
  }
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  returnFocus = undefined;
});
window.addEventListener("hashchange", () => route(true));

document.querySelectorAll("[data-jingyuan]").forEach(link => {
  const path = sharedLink(link.dataset.jingyuan);
  if (path) link.href = path;
});
route(true);
load();
