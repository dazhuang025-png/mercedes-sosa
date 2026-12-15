"use strict";
const {albums,songs}=window.SOSA_DATA;
const app=document.getElementById("app"), sidebar=document.getElementById("sidebar");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s??"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\u4e00-\u9fff]+/g," ").trim();
const songById=new Map(songs.map(x=>[x.id,x]));
const essential=songs.filter(x=>x.rank).sort((a,b)=>a.rank-b.rank);
const distinctTrackSongs=new Set(albums.flatMap(a=>a.tracks.map(t=>t.songId).filter(Boolean))).size;
const publicDomainCount=songs.filter(x=>/公共领域/.test(x.copyright||"")).length;
const noLyricsLinkCount=songs.filter(x=>!x.lyricsUrl).length;
const typeName={studio:"录音室专辑",live:"现场专辑",ep:"EP",compilation:"精选辑",collaboration:"合作／原声（附录）"};
const mainAlbums=albums.filter(a=>!a.appendix), appendixAlbums=albums.filter(a=>a.appendix);
const countType=t=>mainAlbums.filter(a=>a.type===t).length;
const totalTracks=mainAlbums.reduce((n,a)=>n+a.tracks.length,0);
const featured=albums.find(a=>a.id==="mercedes-sosa-en-argentina-1982");
function cover(a,cls="cover"){
  const fallback=`<div class="cover-fallback" aria-hidden="true"><div class="yr">${a.year} · ${esc(typeName[a.type])}</div><div class="es">${esc(a.title)}</div><div class="cn">${esc(a.cn)}</div></div>`;
  if(!a.coverUrl)return `<div class="${cls} g${a.hue}">${fallback}</div>`;
  return `<div class="${cls} has-cover g${a.hue}">${fallback}<img src="${esc(a.coverUrl)}" alt="${esc(a.title)}（${esc(a.cn)}）专辑封面" loading="lazy" decoding="async" ${a.coverStyle?` style="${esc(a.coverStyle)}"`:""} referrerpolicy="no-referrer" onerror="this.remove()"></div>`;
}
function trackList(a){
  if(!a.tracks.length)return `<div class="note">本条目不列曲目。${a.note?esc(a.note):""}</div>`;
  return `<ol class="tracks">${a.tracks.map(t=>{
    const s=songById.get(t.songId);
    const name=s?`<a href="#/song/${s.id}">${esc(t.es)}</a>${s.rank?` <span class="badge">必听 ${s.rank} · 深度解读</span>`:""}`:esc(t.es);
    return `<li>${name}${t.cn?` <span class="muted">（${esc(t.cn)}）</span>`:""}${t.note?` <span class="muted">— ${esc(t.note)}</span>`:""}</li>`}).join("")}</ol>`;
}
function albumCard(a){return `<a class="card" href="#/album/${a.id}">${cover(a)}<div class="meta"><strong>${esc(a.cn)}</strong><br><span class="muted">${a.year} · ${esc(a.label)}${a.tracks.length?` · ${a.tracks.length} 首`:""}</span></div></a>`}
function buildNav(){
  const decades=[1960,1970,1980,1990,2000,2010,2020];
  let h=`<h3>档案</h3><a href="#/">首页</a><a href="#/about">关于她</a><a href="#/timeline">时间线</a><a href="#/movement">新歌运动</a><a href="#/playlist">必听歌单（30首）</a><a href="#/albums">全部专辑</a>`;
  for(const d of decades){
    const list=mainAlbums.filter(a=>Math.floor(a.year/10)*10===d).sort((x,y)=>x.year-y.year);
    if(!list.length)continue;
    h+=`<h3>${d}s</h3>`+list.map(a=>`<a href="#/album/${a.id}" data-id="${a.id}"><span class="yr">${a.year}</span>${esc(a.title)}</a>`).join("");
  }
  if(appendixAlbums.length)h+=`<h3>合作／原声附录</h3>`+appendixAlbums.map(a=>`<a href="#/album/${a.id}" data-id="${a.id}"><span class="yr">${a.year}</span>${esc(a.title)}</a>`).join("");
  sidebar.innerHTML=h;
}
function home(){
  const keyIds=["canciones-con-fundamento-1965","mujeres-argentinas-1969","homenaje-a-violeta-parra-1971","hasta-la-victoria-1972","cantata-sudamericana-1972","mercedes-sosa-en-argentina-1982","vengo-a-ofrecer-mi-corazon-1985","misa-criolla-1999","corazon-libre-2005","cantora-1-2009","cantora-2-2009"];
  const key=keyIds.map(id=>albums.find(a=>a.id===id)).filter(Boolean);
  return `<p class="tag">Mercedes Sosa · 1935–2009</p>
  <h1>拉丁美洲的良心</h1>
  <p class="lede">梅赛德斯·索萨（Haydée Mercedes Sosa），阿根廷民谣歌后，人称“La Negra”。一把深沉的女低音，唱出了整个拉丁美洲底层人民的声音——“无声者的声音”“拉丁美洲的良心”。</p>
  <p>她在中文世界里几乎没有系统的介绍。这个档案收齐主目录 ${mainAlbums.length} 张专辑、${totalTracks} 首曲目条目（另有合作／原声附录 ${appendixAlbums.length} 条），${distinctTrackSongs} 首不同的歌每一首都可点开读中文解读：传统民谣与已经过了版权保护期的老歌尽量附完整中文翻译，其余歌曲提供逐段中文大意、关键句翻译，并附原文歌词链接；少数暂未找到可靠原文页面的歌，页面里会如实说明。其中 30 首必听另有更深的解读。不打开境外链接，也能读懂她在唱什么。</p>
  <p><a href="#/about">关于她</a> · <a href="#/timeline">时间线</a> · <a href="#/movement">什么是新歌运动</a> · <a href="#/playlist">先听这30首</a></p>
  <h2>首页主打 · 回归之夜</h2>
  <div class="hero">${cover(featured)}<div>
    <h3><a href="#/album/${featured.id}">${esc(featured.title)}（${esc(featured.cn)}，1982）</a></h3>
    <p>${esc(featured.intro)}</p><p class="muted">${esc(featured.label)} · 现场双张 · 20首</p>
  </div></div>
  ${trackList(featured)}
  <h2>重点专辑</h2><div class="grid">${key.map(albumCard).join("")}</div>
  <h2>西班牙语发音小提示</h2>
  <p><strong>ll</strong> 多读作近似“y”或“j”；<strong>ñ</strong> 读作“尼亚”一类的鼻音；<strong>j</strong> 是喉部摩擦音，近似汉语拼音的“h”但更重；<strong>c</strong> 在 e、i 前在拉美多读作“s”。歌名里的重音符号标示重读位置，如 <em>Corazón</em> 重音在最后一音节。</p>
  <div class="note">试听：本站不托管音频。网易云／QQ音乐是否收录索萨的歌，站外无法核实（未核实），须在 App 内搜索确认后再决定外链试听方式。</div>`;
}
function albumPage(a){
  return `<p><a href="#/albums">← 全部专辑</a></p><div class="hero">${cover(a)}<div>
  <p class="tag">${esc(typeName[a.type])}</p>${a.tag?`<p class="tag">${esc(a.tag)}</p>`:""}
  <h1>${esc(a.title)}</h1><p class="lede">${esc(a.cn)}</p>
  <p class="muted">${a.year} · 厂牌：${esc(a.label)}</p>
  ${a.intro?`<p>${esc(a.intro)}</p>`:""}${a.note?`<p class="note">${esc(a.note)}</p>`:""}
  ${a.coverUrl?`<p class="muted cover-credit">封面缩略图仅作唱片目录识别，版权归唱片公司／权利方；图源：${a.coverSourcePage?`<a href="${esc(a.coverSourcePage)}" target="_blank" rel="noopener noreferrer">${esc(a.coverSource||"外部图源")} ↗</a>`:esc(a.coverSource||"外部图源")}。</p>`:`<p class="muted cover-credit">暂未找到经核实的真实封面图源，故保留文字占位，不以其他专辑封面或生成图冒充。</p>`}
  </div></div><h2>曲目${a.tracks.length?`（${a.tracks.length}首）`:""}</h2>${trackList(a)}
  ${a.sources&&a.sources.length?`<h2>资料来源</h2><ul>${a.sources.map(u=>{let h=u;try{h=new URL(u).hostname}catch(e){}return `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(h)} ↗</a></li>`}).join("")}</ul><p class="muted">曲目顺序以原始 LP／CD 版为准；版本差异见上方说明。中文译名为本站暂译。</p>`:""}`;
}
function paragraphs(text){return String(text||"").split(/\n\s*\n/).filter(Boolean).map(p=>`<p>${esc(p.trim())}</p>`).join("")}
function songPage(s){
  const prev=s.rank?essential.find(x=>x.rank===s.rank-1):null, next=s.rank?essential.find(x=>x.rank===s.rank+1):null;
  const appearsIn=albums.filter(a=>a.tracks.some(t=>t.songId===s.id));
  const lyrics=s.lyricsUrl
    ? `<p><a class="lyrics-btn" href="${esc(s.lyricsUrl)}" target="_blank" rel="noopener noreferrer">读原歌词（西班牙语）↗</a> <span class="muted">来源：${esc(s.lyricsSource||"外部歌词站")}，在新窗口打开。本站不转载完整歌词。</span></p>`
    : `<p class="note">原歌词链接：暂未找到可靠的原歌词页面，故不提供链接，以免误导。找到经核实的来源后补上。</p>`;
  return `<p><a href="${s.rank?"#/playlist":"#/albums"}">← ${s.rank?"必听歌单":"全部专辑"}</a></p>
  <p class="tag">${s.rank?`必听 ${s.rank} / 30`:"歌曲档案"}</p>
  <h1>${esc(s.es)}</h1><p class="lede">${esc(s.cn)}</p>
  <p class="one-line">${esc(s.desc)}</p>
  <h2>深度解读</h2><div class="deep">${paragraphs(s.deep)||`<p>${esc(s.desc)}</p>`}</div>
  ${s.verseGuide?`<h2>逐段大意</h2><div class="verse-guide">${(Array.isArray(s.verseGuide)?s.verseGuide.map(v=>`<h3>${esc(v.part||"")}</h3>${paragraphs(v.text||"")}`).join(""):paragraphs(s.verseGuide))}</div><p class="muted">逐段大意为中文转述，帮助不打开境外链接也能读懂全歌；受版权保护的歌曲不作整首逐行翻译。公共领域作品的完整对照见正文注明。</p>`:""}
  ${s.keyLineEs?`<h2>关键句</h2><blockquote class="keyline"><p class="es-line">${esc(s.keyLineEs)}</p><p>${esc(s.keyLineCn||"")}</p></blockquote>`:""}
  <h2>原歌词</h2>${lyrics}
  <h2>档案信息</h2>
  <dl class="meta-list">
    <dt>词曲</dt><dd>${esc(s.author)}</dd>
    <dt>代表专辑／年份</dt><dd>${esc(s.album)}</dd>
    <dt>版权状态</dt><dd>${esc(s.copyright)}</dd>
    ${appearsIn.length?`<dt>收录专辑</dt><dd>${appearsIn.map(a=>`<a href="#/album/${a.id}">${esc(a.title)}（${a.year}）</a>`).join(" · ")}</dd>`:""}
  </dl>
  <p class="muted">本站对受版权保护的歌曲不刊载完整歌词与完整中文翻译，只作一句话概括、深度解读、逐段大意转述与关键句短引；原歌词外链仅作核对，不必打开也能读懂。本站不托管音频。</p>
  <nav class="song-nav">${prev?`<a href="#/song/${prev.id}">← ${prev.rank}. ${esc(prev.es)}</a>`:"<span></span>"}${next?`<a href="#/song/${next.id}">${next.rank}. ${esc(next.es)} →</a>`:"<span></span>"}</nav>`;
}
const pages={
about:`<h1>关于她</h1>
<p>梅赛德斯·索萨（Haydée Mercedes Sosa，1935年7月9日—2009年10月4日），阿根廷民谣歌后，人称“La Negra”（黑姑娘），以纪念她的迪亚吉塔（Diaguita）原住民血统。1950年，15岁的她在图库曼地方电台歌唱比赛中获胜出道；1965年在科斯金（Cosquín）全国民谣节上一鸣惊人。</p>
<p>她是阿根廷 nuevo cancionero（新歌本运动）的核心人物，拉美 nueva canción（新歌运动）的旗帜——一把深沉的女低音，唱出了整个拉丁美洲底层人民的声音，被称为“无声者的声音”“拉丁美洲的良心”。</p>
<p>1976年军政府上台后她屡遭死亡威胁；1979年在拉普拉塔的一场音乐会上被当场逮捕（全场观众一同被捕，国际施压后获释），随后被禁演，流亡巴黎、马德里；1982年2月回国，在布宜诺斯艾利斯歌剧院（Teatro Ópera）连演数场，成为民主回归前夜的象征。</p>
<p>讣闻常说她录了约40张专辑，那是生前主要作品的约数；本站按首发年与录音性质核实，主目录收录音室专辑 ${countType("studio")} 张、EP ${countType("ep")} 张、现场专辑 ${countType("live")} 张、精选辑 ${countType("compilation")} 张，共 ${mainAlbums.length} 张（另有合作／原声附录 ${appendixAlbums.length} 条不计入总数）。她六获拉丁格莱美奖（含2004年终身成就奖），1995年获阿根廷科内克斯钻石奖，2009年10月4日病逝于布宜诺斯艾利斯，享年74岁，全国哀悼三日。2019年谷歌涂鸦纪念她；2023年《滚石》评选她为史上200位最伟大歌手第160位。</p>
<h2>与琼·贝兹的交集</h2><p>两人是跨越美洲的民谣姐妹。贝兹曾说，被索萨的歌声感动得跪下来吻她的脚。索萨也多次翻唱、传播贝兹的歌。</p>`,
timeline:`<h1>时间线</h1><ul class="timeline">
<li><strong>1935</strong> 生于图库曼</li><li><strong>1950</strong> 15岁在图库曼地方电台歌唱比赛中获胜出道</li>
<li><strong>1959／1962</strong> 首张专辑《La Voz de la Zafra》录制／发行</li><li><strong>1965</strong> 科斯金全国民谣节一鸣惊人；《Canciones con Fundamento》</li>
<li><strong>1969</strong> 《Mujeres Argentinas》</li><li><strong>1971</strong> 《Homenaje a Violeta Parra》，《Gracias a la vida》</li>
<li><strong>1976</strong> 军政府上台</li><li><strong>1979</strong> 拉普拉塔音乐会上被当场逮捕，随后流亡巴黎、马德里</li>
<li><strong>1982年2月</strong> 回国，布宜诺斯艾利斯歌剧院连演数场</li>
<li><strong>1994</strong> 梵蒂冈西斯廷教堂</li>
<li><strong>2002</strong> 卡内基音乐厅与罗马斗兽场</li>
<li><strong>2009</strong> 《Cantora 1》《Cantora 2》</li><li><strong>2009年10月4日</strong> 病逝于布宜诺斯艾利斯，全国哀悼三日</li></ul>`,
movement:`<h1>新歌运动</h1>
<p>要读懂索萨一半的歌，先要认识几个名字：阿根廷的 <strong>nuevo cancionero（新歌本运动）</strong> 与拉美的 <strong>nueva canción（新歌运动）</strong>，主张民谣不只是怀旧娱乐，而是为沉默者发声——她1966年专辑的标题就是宣言：《Yo No Canto por Cantar》（我歌唱不是为歌唱）。</p>
<h2>几位关键人物</h2>
<p><strong>Violeta Parra（薇欧蕾塔·帕拉）</strong>：智利民谣之母，《Gracias a la vida》《Volver a los 17》的作者；索萨1971年整张专辑向她致敬。</p>
<p><strong>Atahualpa Yupanqui（阿塔瓦尔帕·尤潘基）</strong>：阿根廷民谣巨匠，《Los hermanos》的作者，也是传统摇篮曲《Duerme, negrito》的搜集整理者。</p>
<p><strong>Ariel Ramírez（阿里尔·拉米雷斯）与 Félix Luna（费利克斯·卢纳）</strong>：与索萨合作《Mujeres Argentinas》《Cantata Sudamericana》；拉米雷斯也是《Misa Criolla》的作曲者。</p>
<p><strong>Víctor Jara（维克托·哈拉）</strong>：智利歌手，《Te recuerdo, Amanda》的作者，1973年政变后遇害。</p>
<p>这场运动的歌，唱土地、工人、流亡与尊严。索萨的声音把它们从小酒馆和广场，带进了歌剧院，也带到了整个西语世界。</p>`
};
function playlist(){
  const item=s=>{
    const firstDeep=String(s.deep||"").split(/\n\s*\n/)[0]||"";
    const excerpt=firstDeep.length>110?firstDeep.slice(0,110)+"……":firstDeep;
    return `<li>
      <p class="song-head"><span class="rank">${s.rank}</span> <a href="#/song/${s.id}"><strong>${esc(s.es)}</strong>（${esc(s.cn)}）</a></p>
      <p class="muted">${esc(s.author)} · ${esc(s.album)}</p>
      <p>${esc(s.desc)}</p>
      ${excerpt?`<p class="excerpt">${esc(excerpt)}</p>`:""}
      ${s.keyLineEs?`<blockquote class="keyline small"><p class="es-line">${esc(s.keyLineEs)}</p><p>${esc(s.keyLineCn||"")}</p></blockquote>`:""}
      <p class="song-links"><a href="#/song/${s.id}">深度解读 →</a>${s.lyricsUrl?` · <a href="${esc(s.lyricsUrl)}" target="_blank" rel="noopener noreferrer">原歌词（${esc(s.lyricsSource||"外链")}）↗</a>`:` · <span class="muted">原歌词链接暂缺</span>`}</p>
    </li>`};
  const tier=(title,list)=>`<h2>${title}</h2><ul class="songlist rich">${list.map(item).join("")}</ul>`;
  return `<h1>必听歌单 · 核心30首</h1><p class="lede">分三层：先听5首，再听10首，然后深入15首。每首有一句话概括、深度解读、逐段大意、关键句短引与原歌词外链；逐段大意为中文转述，不打开境外链接也能读懂整首歌。</p>`
   +tier("先听这5首",essential.slice(0,5))+tier("再听这10首",essential.slice(5,15))+tier("深入这15首",essential.slice(15,30));
}
function albumsPage(){
  const sec=(t,title,desc)=>{const list=mainAlbums.filter(a=>a.type===t);return list.length?`<h2>${title}（${list.length}张）</h2><p class="muted">${desc}</p><div class="grid">${list.map(albumCard).join("")}</div>`:""};
  return `<h1>全部专辑</h1>
  <p class="lede">主目录共 ${mainAlbums.length} 张、${totalTracks} 首曲目条目：录音室 ${countType("studio")} 张、EP ${countType("ep")} 张、现场 ${countType("live")} 张、精选 ${countType("compilation")} 张，每张均有完整曲目单与中文介绍，每首歌都可点开读中文解读。年份一律用首发年，录音年在介绍中注明；类型按录音性质判定。</p>
  <div class="note"><strong>目录口径：</strong>收以她名义首发的录音室、EP、正式现场专辑（含身后档案盘）与有代表性的精选辑。不收外国异版与换题再版（如《La Negra》是《Mercedes Sosa '87》欧洲异版）、系列廉价精选、重编精选误列的“录音室专辑”（如《Vivir》）、盗录与广播录音。讣闻“约40张”是约数，流媒体“38／41–42张”把现场、精选、异版混算，都不是同一把尺子。合作／原声作品单列附录，不计入主目录总数。</div>
  ${sec("studio","录音室专辑","含身后发行的《Lucerito》；《Censurada》是档案选集，归入精选辑。")}
  ${sec("ep","EP","四曲 EP 单列；两曲单曲列入附录。")}
  ${sec("live","现场专辑","含日本版《Marrón》与身后档案盘；《Mercedes Sosa en Nueva York, 1974》首发于2024年，《Suiza 1980》首发于2025年。")}
  ${sec("compilation","精选辑","只保留有独有材料或阶段代表意义的精选，不再扩充为发行数据库。")}
  <h2>合作／原声附录（${appendixAlbums.length}条，不计入主目录）</h2><p class="muted">她只唱其中一至数首的合作、电影原声与单曲，完整曲目照列并注明她演唱的部分。</p><div class="grid">${appendixAlbums.map(albumCard).join("")}</div>`;
}
function searchPage(q){
  const n=norm(q.trim());
  const as=albums.filter(a=>norm([a.title,a.cn,a.year,a.label,a.intro,a.note,a.tracks.map(t=>t.es+" "+t.cn).join(" ")].join(" ")).includes(n));
  const ss=songs.filter(s=>norm([s.es,s.cn,s.author,s.album,s.desc,s.deep,JSON.stringify(s.verseGuide||""),s.keyLineEs,s.keyLineCn].join(" ")).includes(n));
  return `<h1>搜索：${esc(q)}</h1><p class="muted">找到 ${ss.length} 首歌曲、${as.length} 张专辑。中文与西班牙语均可搜。</p>
  ${ss.length?`<h2>歌曲</h2><ul class="songlist">${ss.map(s=>`<li><a href="#/song/${s.id}"><strong>${esc(s.es)}</strong>（${esc(s.cn)}）</a><br>${esc(s.desc)}${s.deep?`<br><span class="muted">${esc(String(s.deep).split(/\n\s*\n/)[0].slice(0,90))}……</span>`:""}</li>`).join("")}</ul>`:""}
  ${as.length?`<h2>专辑</h2><div class="grid">${as.map(albumCard).join("")}</div>`:""}
  ${!ss.length&&!as.length?`<p class="note">没有找到。试试“感谢生活”“蝉”“阿方西娜”或“Gracias”。</p>`:""}`;
}
function route(){
  const hash=location.hash||"#/";
  const parts=hash.replace(/^#\//,"").split("/").map(decodeURIComponent);
  let html,title="拉丁美洲的良心 · 梅赛德斯·索萨档案";
  if(parts[0]===""||parts[0]===undefined){html=home()}
  else if(parts[0]==="album"){const a=albums.find(x=>x.id===parts[1]);html=a?albumPage(a):`<h1>没有找到这张专辑</h1><p><a href="#/albums">看全部专辑</a></p>`;if(a)title=`${a.title}（${a.cn}）| 梅赛德斯·索萨档案`}
  else if(parts[0]==="song"){const s=songs.find(x=>x.id===parts[1]);html=s?songPage(s):`<h1>没有找到这首歌</h1><p><a href="#/playlist">看必听歌单</a></p>`;if(s)title=`${s.es}（${s.cn}）| 梅赛德斯·索萨档案`}
  else if(parts[0]==="search"){html=searchPage(parts.slice(1).join("/")||"")}
  else if(parts[0]==="playlist"){html=playlist()}
  else if(parts[0]==="albums"){html=albumsPage()}
  else if(pages[parts[0]]){html=pages[parts[0]]}
  else{html=`<h1>页面不存在</h1><p><a href="#/">回首页</a></p>`}
  app.innerHTML=html;document.title=title;
  document.querySelectorAll("#sidebar a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")===hash));
  sidebar.classList.remove("open");
  document.getElementById("navToggle").setAttribute("aria-expanded","false");
  window.scrollTo(0,0);
}
buildNav();
document.getElementById("searchForm").addEventListener("submit",e=>{
  e.preventDefault();const q=document.getElementById("searchInput").value.trim();
  if(q)location.hash="#/search/"+encodeURIComponent(q);
});
document.getElementById("navToggle").addEventListener("click",()=>{
  const open=sidebar.classList.toggle("open");
  document.getElementById("navToggle").setAttribute("aria-expanded",String(open));
});
window.addEventListener("hashchange",route);
route();
