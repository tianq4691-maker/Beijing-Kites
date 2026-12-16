# 北京纸鸢 · 数字记忆交互展

在根目录运行 python -m http.server 8000，访问 http://localhost:8000/ 。GitHub Pages 发布 main 分支根目录，无构建步骤。

home 首页，workshop 纸上万象，artisan 京城鸢匠，culture 鸢起京华，collection 鸢忆拾珍。shared 存放公共导航、样式、演示数据和 AI 生成的春日插图。地点标记仅供导览，不代表真实位置。示例文案与卡片应在展览定稿前复核。

## 接入方式

各组保留自己目录中 index.html 的 data-page 和 shared 引用。用自己的 main 替换带 data-demo 的 main，移除 data-demo 即可关闭演示渲染。用相对路径加载自己的素材、模型和脚本。公共脚本加载完成后可使用以下接口。

- Jingyuan.link('artisan','fei') 生成跨专题链接。落地页面按 URL hash 定位条目，保留已分配的 ID。
- Jingyuan.collect('fei') 记录对应卡片，成功返回 true，重复调用不会累加。收集结果保存在当前浏览器同一网站下。
- 示例 ID 为 home 的 factory、garden、park，workshop 的 frame、paste、paint、melon，artisan 的 ha、fei、kong，culture 的 spring、fair、stamp、fly。
- 根目录和 home 共用演示。团队交付独立首页后，根入口应改为跳转到 home/index.html。
- 全站整合负责维护 shared 和 collection。正式三维场景、真实地图、原始图鉴、谱系及作品发布服务尚未接入。
