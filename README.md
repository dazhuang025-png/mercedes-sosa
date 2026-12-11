# 拉丁美洲的良心 · 梅赛德斯·索萨档案

Mercedes Sosa 中文档案站：非盈利歌迷站，面向中国读者的专辑、曲目与中文解读档案。

## 内容

- 专辑条目 56 个：录音室专辑表 35 张（1962–2015，见下方说明）、EP 2 张、现场专辑 12 张、精选辑 7 张。
- 11 张重点专辑有完整曲目单（共 138 首曲目条目）。
- 核心必听 30 首：西班牙语原名、中文译名、词曲作者、代表专辑／年份、中文解读、版权状态。
- 页面：首页（主打《Mercedes Sosa en Argentina》1982）、专辑页、歌曲页、关于她、时间线、新歌运动、必听歌单、全部专辑、搜索。
- 哈希路由可分享：`#/album/mercedes-sosa-en-argentina-1982`、`#/song/gracias-a-la-vida`；刷新不会回到首页。
- 搜索支持中文与西班牙语（如“感谢生活”“蝉”“阿方西娜”“Gracias”），西班牙语重音不敏感。
- 专辑卡为陶土／大地色渐变（西语名＋中文译名＋年份），不使用黑色占位封面。

## 说明：35 与 38

启动包正文称录音室专辑“共 38 张”，但其表格实际列出 35 张（1962–2015，含两张遗作）。本站以表格为准收录 35 张，并在“全部专辑”页注明此不一致，未凭空补齐缺失的 3 张。

## 版权口径

- 非盈利个人歌迷站，与 Mercedes Sosa 本人、家属、基金会及唱片公司无关，不售商品、不投放广告。
- 受版权保护的歌曲不刊载完整歌词与完整中文翻译，只作中文介绍、逐段大意与少量概括。
- 《Duerme, negrito》为传统民谣（Atahualpa Yupanqui 搜集整理），可给完整双语歌词；本站暂未刊载未经核实的歌词全文。
- 《La arenosa》版权归属未核实，暂按版权曲处理。
- 阿根廷国歌词曲为公共领域，索萨的录音仍受录音版权保护。
- 本站不托管任何音频文件，不嵌 Apple／Spotify 播放器，不加 Shazam 链接。试听方式待核实网易云／QQ 音乐收录情况后再定。

## 未核实事项

1. 豆瓣《Mercedes Sosa en Argentina》“9.5 分、3 条评论”说法未证实也未证伪，须在豆瓣 App 内复核。已核实的豆瓣页为精选辑《30 Años》：评分 9.4、仅 1 条评论。
2. 网易云音乐、QQ 音乐是否收录索萨：站外无法核实，须在 App 内搜索。
3. 《Sino》（1993）完整曲目单未找到，仅确认《Cinco Siglos Igual》。
4. 《Cantora 2》（2009）曲目单尚未逐一核实。
5. 《Homenaje a Violeta Parra》第 7 首 “La cara” vs “La carta” 待复核。
6. 《Canciones con Fundamento》《Vengo a Ofrecer Mi Corazón》为单源曲目单，建议以 Discogs 复核。
7. 《Corazón Libre》16 首 vs 17 首（附赠曲）待以实体唱片为准。
8. 《La arenosa》词曲归属未核实。
9. 其余录音室专辑曲目单未收录，页面标注“曲目单待补充”，不凭空生成。
10. 《Gracias a la vida》中文名“感谢生活”为暂译，非通行译名。

## 数据来源

全部事实来自建站启动包 `sosa-starter-pack.md`（2026-12-11 核实），其来源包括英文维基百科 Mercedes Sosa 及相关专辑词条、FolkloreCLUB、Discogs、Qobuz、豆瓣《30 Años》页等，详见启动包第 8 节。中文译名为启动包所拟，非既有通用译名。

## 本地运行

无构建步骤。任选其一：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

或直接用浏览器打开 `index.html`（哈希路由在 file:// 下亦可工作）。

## 部署到 Vercel

静态站，Vercel 可直接托管，无需构建命令：

1. 将本目录推送到 GitHub 仓库（建议仓库名 `mercedes-sosa`）。
2. 在 Vercel 导入该仓库：Framework Preset 选 “Other”，Build Command 留空，Output Directory 留空（根目录）。
3. 部署后即可通过 Vercel 域名访问；之后每次推送自动重新部署。

`vercel.json` 仅设置 cleanUrls，哈希路由本身不依赖它。

## 文件

- `index.html` — 页面骨架
- `styles.css` — 陶土色档案风格、响应式布局
- `data.js` — 专辑与歌曲数据（`window.SOSA_DATA`）
- `app.js` — 哈希路由、搜索、页面渲染
- `vercel.json` — Vercel 静态托管配置
- `README.md` — 本文件
