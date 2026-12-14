const state={notes:[],formalNotes:[],query:'',source:'全部',feedQuery:'',feedSource:'全部',graphMode:'category',graphCat:'',graphRel:'',fCat:'',fType:'',fStatus:'',fDate:'',fSort:'relevance'};
const REL_LABELS={related_to:'相關',supports:'支持',contradicts:'反駁／矛盾',extends:'延伸',compares_with:'比較',depends_on:'前置知識',applies_to:'實際應用',updates:'更新既有知識'};
const REL_COLORS={related_to:'#38618c',supports:'#6a994e',contradicts:'#b55242',extends:'#2a7f76',compares_with:'#c96f4a',depends_on:'#8c5e58',applies_to:'#d9a441',updates:'#7d8c3f'};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const readStates=()=>{try{return JSON.parse(localStorage.getItem('kb-read-states')||'{}')}catch{return{}}};
const setReadState=(id,st)=>{const m=readStates();if(st)m[id]=st;else delete m[id];localStorage.setItem('kb-read-states',JSON.stringify(m))};
const normText=t=>String(t||'').toLowerCase().normalize('NFKC');
function fuzzyScore(hay,term){
  if(hay.includes(term))return 1;
  // subsequence fuzzy match for latin terms
  let i=0;for(const c of hay){if(c===term[i])i++;if(i===term.length)return .45}
  return 0;
}
function searchScore(n,terms){
  if(!terms.length)return{score:0,snippet:''};
  const fields=[[normText(n.title),10],[normText((n.tags||[]).join(' ')),7],
    [normText(n.summary),5],[normText(n.category+' '+n.source+' '+n.author),3],
    [normText(n.content),1]];
  let score=0,matched=0;
  for(const term of terms){
    let best=0;
    for(const [hay,w] of fields)best=Math.max(best,fuzzyScore(hay,term)*w);
    if(best>0)matched++;
    score+=best;
  }
  if(matched<terms.length)score*=.35; // prefer all-keyword matches
  let snippet='';
  const content=String(n.content||'').replace(/[#>*`\[\]()]/g,' ');
  const low=normText(content);
  for(const term of terms){
    const idx=low.indexOf(term);
    if(idx>=0){snippet=content.slice(Math.max(0,idx-36),idx+term.length+56).trim();break}
  }
  if(!snippet&&terms.length)snippet=String(n.summary||'').slice(0,110);
  return{score,snippet};
}
const highlight=(text,terms)=>{let out=esc(text);for(const t of terms){if(!t)continue;
  out=out.replace(new RegExp('('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>')}return out};
const localNotes=()=>{try{return JSON.parse(localStorage.getItem('kb-local-notes')||'[]')}catch{return[]}};
const PALETTE=['#c96f4a','#6a994e','#38618c','#d9a441','#8c5e58','#2a7f76','#7d8c3f','#b55242'];
const SOURCE_COLORS={'筆記':'#38618c','網路文章':'#2a7f76','Threads':'#8c5e58','工具研究':'#c96f4a','使用指南':'#d9a441','研究主題':'#6a994e','職涯':'#7d8c3f','週報':'#b55242'};
const sourceColor=name=>SOURCE_COLORS[name]||PALETTE[[...String(name)].reduce((a,c)=>a+c.charCodeAt(0),0)%PALETTE.length];
const tagColor=tag=>PALETTE[[...String(tag)].reduce((a,c)=>a*7+c.charCodeAt(0),3)%PALETTE.length];
const tagStyle=tag=>`background:${tagColor(tag)}22;color:${tagColor(tag)}`;

async function load(){
  try{const r=await fetch('data/notes.json',{cache:'no-store'});state.notes=await r.json()}catch{state.notes=[]}
  const formalIds=new Set(state.notes.map(n=>n.id));
  const drafts=localNotes().filter(n=>n&&n.id&&!formalIds.has(n.id)).map(n=>({...n,_draft:true}));
  state.formalNotes=state.notes;
  state.notes=[...drafts,...state.notes];
  renderAll();buildGraph();
  const m=location.hash.match(/^#\/note\/(.+)$/);
  if(m)showDetail(decodeURIComponent(m[1]));
}
function counts(key){
  const m=new Map();
  state.notes.forEach(n=>{(key==='tags'?(n.tags||[]):[n[key]||'未分類']).forEach(x=>m.set(x,(m.get(x)||0)+1))});
  return [...m].sort((a,b)=>b[1]-a[1]);
}
function notesFor(kind,value){
  return state.notes.filter(n=>kind==='category'?n.category===value:kind==='tag'?(n.tags||[]).includes(value):true)
    .sort((a,b)=>String(b.date).localeCompare(String(a.date)));
}
function cardHTML(n,terms,snippet){
  const rs=readStates()[n.id];
  const rsLabel=rs==='read'?'已讀':rs==='later'?'稍後閱讀':'未讀';
  return `<article class="card" data-note="${esc(n.id)}" role="button" tabindex="0">
    <span class="meta"><span class="badge" style="background:${sourceColor(n.source)}22;color:${sourceColor(n.source)}">${esc(n.source)}</span>${n._draft?'<span class="badge draft-badge">本機草稿</span>':''}<span>${esc(n.category)}</span><span>${esc(n.date)}</span><span class="read-state">${rsLabel}</span></span>
    <h3>${esc(n.title)}</h3><p>${esc(n.summary||n.content)}</p>
    ${snippet&&terms&&terms.length?`<div class="snippet">${highlight(snippet,terms)}</div>`:''}
    <span class="tags">${(n.tags||[]).map(t=>`<button class="tag" data-tag-link="${esc(t)}" type="button" style="${tagStyle(t)}">#${esc(t)}</button>`).join('')}</span></article>`;
}
function bindCards(root){
  root.querySelectorAll('[data-note]').forEach(c=>c.onclick=()=>showDetail(c.dataset.note));
  root.querySelectorAll('[data-tag-link]').forEach(b=>b.onclick=e=>{e.stopPropagation();openSheet('tag',b.dataset.tagLink)});
}
function renderAll(){
  const cats=counts('category'),tags=counts('tags');
  const catSel=$('graph-cat-filter');
  if(catSel&&catSel.options.length!==cats.length+1){catSel.innerHTML='<option value="">全部主題</option>'+cats.map(([name])=>`<option value="${esc(name)}">${esc(name)}</option>`).join('');catSel.value=state.graphCat}
  $('graph-stats').textContent=`${state.notes.length} 則收藏 · ${cats.length} 個主題 · ${tags.length} 個標籤`;
  $('topic-tiles').innerHTML=cats.map(([name,count],i)=>
    `<button class="tile" data-topic="${esc(name)}" type="button" style="background:linear-gradient(140deg,${PALETTE[i%PALETTE.length]},${PALETTE[(i+3)%PALETTE.length]})"><b>${esc(name)}</b><span>${count} 則收藏</span></button>`).join('');
  $('topic-tiles').querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>openSheet('category',b.dataset.topic));
  $('tag-cloud').innerHTML=tags.map(([tag,count])=>`<button class="tag" data-tag="${esc(tag)}" type="button" style="${tagStyle(tag)}">#${esc(tag)} ${count}</button>`).join('');
  $('tag-cloud').querySelectorAll('[data-tag]').forEach(b=>b.onclick=()=>openSheet('tag',b.dataset.tag));
  const sources=[['全部',state.notes.length],...counts('source')];
  $('source-filters').innerHTML=sources.map(([name,count])=>`<button class="chip${state.source===name?' active':''}" data-source="${esc(name)}" type="button" style="${state.source===name?'':'color:'+sourceColor(name)+';border-color:'+sourceColor(name)+'66'}">${esc(name)} ${count}</button>`).join('');
  $('source-filters').querySelectorAll('[data-source]').forEach(b=>b.onclick=()=>{state.source=b.dataset.source;renderAll()});
  const terms=normText(state.query).split(/[\s,，、]+/).filter(Boolean);
  const catSel2=$('filter-category');
  if(catSel2&&catSel2.options.length!==cats.length+1){catSel2.innerHTML='<option value="">全部主題</option>'+cats.map(([name])=>`<option value="${esc(name)}">${esc(name)}</option>`).join('');catSel2.value=state.fCat}
  const cutoff=state.fDate?new Date(Date.now()-Number(state.fDate)*864e5).toISOString().slice(0,10):'';
  let results=state.notes.filter(n=>
    (state.source==='全部'||n.source===state.source)&&
    (!state.fCat||n.category===state.fCat)&&
    (!state.fType||n.note_type===state.fType)&&
    (!state.fStatus||n.verification_status===state.fStatus)&&
    (!cutoff||String(n.updated_at||n.date)>=cutoff)
  ).map(n=>({n,...searchScore(n,terms)})).filter(r=>!terms.length||r.score>0);
  if(state.fSort==='created')results.sort((a,b)=>String(b.n.created_at||b.n.date).localeCompare(String(a.n.created_at||a.n.date)));
  else if(state.fSort==='updated')results.sort((a,b)=>String(b.n.updated_at||b.n.date).localeCompare(String(a.n.updated_at||a.n.date)));
  else results.sort((a,b)=>b.score-a.score||String(b.n.date).localeCompare(String(a.n.date)));
  $('search-results').innerHTML=results.map(r=>cardHTML(r.n,terms,r.snippet)).join('');
  $('search-empty').hidden=results.length>0;
  bindCards($('search-results'));
  $('feed-filters').innerHTML=sources.map(([name,count])=>`<button class="chip${state.feedSource===name?' active':''}" data-feed-source="${esc(name)}" type="button" style="${state.feedSource===name?'':'color:'+sourceColor(name)+';border-color:'+sourceColor(name)+'66'}">${esc(name)} ${count}</button>`).join('');
  $('feed-filters').querySelectorAll('[data-feed-source]').forEach(b=>b.onclick=()=>{state.feedSource=b.dataset.feedSource;renderAll()});
  const fq=state.feedQuery.trim().toLowerCase();
  const feed=[...state.notes].filter(n=>{
    const hay=[n.title,n.summary,n.content,n.author,n.category,n.source,...(n.tags||[])].join(' ').toLowerCase();
    return(!fq||hay.includes(fq))&&(state.feedSource==='全部'||n.source===state.feedSource);
  }).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  $('feed-sub').textContent=feed.length===state.notes.length?`共 ${state.notes.length} 則，最新在最上面`:`顯示 ${feed.length}／${state.notes.length} 則`;
  $('feed-list').innerHTML=feed.map(cardHTML).join('');
  $('feed-empty').hidden=feed.length>0;
  bindCards($('feed-list'));
}
function openSheet(kind,value){
  const list=notesFor(kind,value);
  $('sheet-title').textContent=kind==='tag'?'#'+value:value;
  $('sheet-sub').textContent=`${list.length} 則收藏 · 依新增日期排序（新到舊）`;
  $('sheet-list').innerHTML=list.length?list.map(cardHTML).join(''):'<p class="empty">這個主題還沒有收藏。</p>';
  bindCards($('sheet-list'));
  $('sheet').hidden=false;
}

function safeUrl(url,isImage){
  const u=String(url||'').trim();
  if(/^https?:\/\//i.test(u))return u;
  if(!isImage&&/^(mailto:|#)/i.test(u))return u;
  if(/^[a-z][a-z0-9+.-]*:/i.test(u))return null; // block javascript:, data:, etc.
  if(u.startsWith('//'))return null;
  // relative path: resolve against the deployed docs tree
  return 'docs/'+u.replace(/^\.\//,'').replace(/^docs\//,'');
}
function inlineMd(text){
  return esc(text)
    .replace(/`([^`]+)`/g,'<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<em>$2</em>')
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g,(m,alt,url)=>safeUrl(url,true)?`<img src="${safeUrl(url,true)}" alt="${alt}" loading="lazy">`:alt)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,label,url)=>safeUrl(url)?`<a href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`:label)
    .replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g,'$1<a href="$2" target="_blank" rel="noopener">$2</a>');
}
function renderMarkdown(md){
  const lines=String(md||'').replace(/\r\n/g,'\n').split('\n');
  let html='',list=null,para=[],code=null,quote=[],table=null;
  const flushPara=()=>{if(para.length){html+='<p>'+para.map(inlineMd).join('<br>')+'</p>';para=[]}};
  const flushList=()=>{if(list){html+='</'+list+'>';list=null}};
  const flushQuote=()=>{if(quote.length){html+='<blockquote>'+quote.map(inlineMd).join('<br>')+'</blockquote>';quote=[]}};
  const flushTable=()=>{if(table){html+='<div class="table-wrap"><table><thead><tr>'+table.head.map(c=>'<th>'+inlineMd(c)+'</th>').join('')+'</tr></thead><tbody>'+table.rows.map(r=>'<tr>'+r.map(c=>'<td>'+inlineMd(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';table=null}};
  const flushAll=()=>{flushPara();flushList();flushQuote();flushTable()};
  for(const raw of lines){
    const line=raw.trimEnd();
    if(code!==null){
      if(line.trim().startsWith('```')){html+='<pre><code>'+esc(code.join('\n'))+'</code></pre>';code=null}
      else code.push(raw);
      continue;
    }
    if(line.trim().startsWith('```')){flushAll();code=[];continue}
    if(!line.trim()){flushAll();continue}
    const heading=line.match(/^(#{1,4})\s+(.*)$/);
    if(heading){flushAll();const lv=heading[1].length;const hid='h-'+heading[2].trim().replace(/[^\w\u4e00-\u9fff]+/g,'-');html+=`<h${lv} id="${hid}">${inlineMd(heading[2])}</h${lv}>`;continue}
    if(/^(-{3,}|\*{3,})$/.test(line.trim())){flushAll();html+='<hr>';continue}
    if(line.startsWith('> ')){flushPara();flushList();flushTable();quote.push(line.slice(2));continue}
    if(/^\|.*\|$/.test(line.trim())){
      const cells=line.trim().slice(1,-1).split('|').map(c=>c.trim());
      if(cells.every(c=>/^:?-{3,}:?$/.test(c)))continue;
      flushPara();flushList();flushQuote();
      if(!table)table={head:cells,rows:[]};else table.rows.push(cells);
      continue;
    }
    const ul=line.match(/^\s*[-*]\s+(.*)$/);
    if(ul){flushPara();flushQuote();flushTable();if(list!=='ul'){flushList();html+='<ul>';list='ul'}html+='<li>'+inlineMd(ul[1])+'</li>';continue}
    const ol=line.match(/^\s*\d+[.)]\s+(.*)$/);
    if(ol){flushPara();flushQuote();flushTable();if(list!=='ol'){flushList();html+='<ol>';list='ol'}html+='<li>'+inlineMd(ol[1])+'</li>';continue}
    flushList();flushQuote();flushTable();para.push(line);
  }
  if(code!==null)html+='<pre><code>'+esc(code.join('\n'))+'</code></pre>';
  flushAll();
  return html;
}

function showDetail(id){
  const n=state.notes.find(x=>x.id===id);if(!n)return;
  const toc=[...String(n.content||'').matchAll(/^##\s+(.+)$/gm)].map(m=>m[1].trim());
  const related=state.notes.filter(x=>x.id!==n.id).map(x=>({
    note:x,score:(x.tags||[]).filter(t=>(n.tags||[]).includes(t)).length*2+(x.category===n.category?1:0)
  })).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||String(b.note.date).localeCompare(String(a.note.date))).slice(0,3);
  $('detail').innerHTML=`<div class="read-progress"><span id="read-bar"></span></div>
    <div class="meta"><span class="badge" style="background:${sourceColor(n.source)}22;color:${sourceColor(n.source)}">${esc(n.source)}</span><span>${esc(n.category)}</span><span>${esc(n.date)}</span>${n.author?`<span>${esc(n.author)}</span>`:''}</div>
    <h2 style="margin:14px 0 10px;line-height:1.4">${esc(n.title)}</h2>
    <p><strong>${esc(n.summary)}</strong></p>
    <div class="meta"><span>最後更新：${esc(n.updated_at||n.date)}</span>${n.verification_status?`<span>證據查證：${esc(n.verification_status)}</span>`:''}${n.note_type?`<span>類型：${esc({source:'原始收藏',research:'深入研究',synthesis:'跨文章整合'}[n.note_type]||n.note_type)}</span>`:''}</div>
    <div class="detail-actions"><button type="button" data-copy-link>複製永久連結</button><button type="button" data-toggle-later>${readStates()[n.id]==='later'?'取消稍後閱讀':'稍後閱讀'}</button><button type="button" data-toggle-read>${readStates()[n.id]==='read'?'標記未讀':'標記已讀'}</button></div>
    ${toc.length>1?`<nav class="toc"><b>目錄</b>${toc.map(t=>`<button type="button" data-toc="${esc(t)}">${esc(t)}</button>`).join('')}</nav>`:''}
    <div class="markdown-body">${renderMarkdown(n.content)}</div>
    <div style="margin:18px 0;display:flex;gap:7px;flex-wrap:wrap">${(n.tags||[]).map(t=>`<button class="tag" data-detail-tag="${esc(t)}" type="button" style="${tagStyle(t)}">#${esc(t)}</button>`).join('')}</div>
    ${(()=>{const out=(n.relations||[]).map(r=>({...r,note:state.notes.find(x=>x.id===r.target),dir:'→'})).filter(r=>r.note);
      const inc=state.notes.filter(x=>x.id!==n.id).flatMap(x=>(x.relations||[]).filter(r=>r.target===n.id).map(r=>({...r,note:x,dir:'←'})));
      const all=[...out,...inc];
      return all.length?`<h3 class="related-title">知識關聯</h3><div class="relations">${all.map(r=>`<button type="button" data-related="${esc(r.note.id)}"><span class="rel-type">${r.dir} ${esc(REL_LABELS[r.type]||r.type)}</span><b>${esc(r.note.title)}</b><small>${esc(r.reason)}</small></button>`).join('')}</div>`:''})()}
    ${related.length?`<h3 class="related-title">相關文章</h3><div class="related">${related.map(r=>`<button type="button" data-related="${esc(r.note.id)}"><span class="badge" style="background:${sourceColor(r.note.source)}22;color:${sourceColor(r.note.source)}">${esc(r.note.source)}</span><b>${esc(r.note.title)}</b><small>${esc(r.note.date)} · ${(r.note.tags||[]).filter(t=>(n.tags||[]).includes(t)).map(t=>'#'+esc(t)).join(' ')}</small></button>`).join('')}</div>`:''}
    ${n.url?`<p><a href="${esc(n.url)}" target="_blank" rel="noopener">開啟原始連結 ↗</a></p>`:''}`;
  $('detail').querySelectorAll('[data-detail-tag]').forEach(b=>b.onclick=()=>{closeDialog($('detail-dialog'));openSheet('tag',b.dataset.detailTag)});
  $('detail').querySelectorAll('[data-related]').forEach(b=>b.onclick=()=>showDetail(b.dataset.related));
  $('detail').querySelectorAll('[data-toc]').forEach(b=>b.onclick=()=>{
    const hid='h-'+b.dataset.toc.trim().replace(/[^\w\u4e00-\u9fff]+/g,'-');
    const el=document.getElementById(hid),dlg=$('detail-dialog');
    if(el&&dlg)dlg.scrollTo({top:el.offsetTop-70,behavior:'smooth'});
  });
  $('detail').querySelector('[data-copy-link]').onclick=async e=>{
    const url=location.origin+location.pathname+'#/note/'+encodeURIComponent(n.id);
    try{await navigator.clipboard.writeText(url);e.target.textContent='已複製連結'}catch{e.target.textContent=url}
  };
  $('detail').querySelector('[data-toggle-later]').onclick=()=>{setReadState(n.id,readStates()[n.id]==='later'?null:'later');showDetail(n.id);renderAll()};
  $('detail').querySelector('[data-toggle-read]').onclick=()=>{setReadState(n.id,readStates()[n.id]==='read'?null:'read');showDetail(n.id);renderAll()};
  if(readStates()[n.id]!=='later')setReadState(n.id,'read');
  if(location.hash!=='#/note/'+encodeURIComponent(n.id))history.pushState(null,'','#/note/'+encodeURIComponent(n.id));
  openDialog($('detail-dialog'));
  const dlg=$('detail-dialog'),bar=$('read-bar');
  const update=()=>{const max=dlg.scrollHeight-dlg.clientHeight;if(bar)bar.style.width=(max>0?Math.min(100,dlg.scrollTop/max*100):100)+'%'};
  dlg.onscroll=update;update();
}
function switchView(name){
  document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+name));
  document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.toggle('active',b.dataset.view===name));
  if(name==='graph')requestAnimationFrame(()=>{resizeGraph();wakeGraph()});
  window.scrollTo(0,0);
}
document.querySelectorAll('.bottom-nav button').forEach(b=>b.onclick=()=>switchView(b.dataset.view));
$('sheet-close').onclick=()=>{$('sheet').hidden=true};
$('search').addEventListener('input',e=>{state.query=e.target.value;renderAll()});
$('feed-search').addEventListener('input',e=>{state.feedQuery=e.target.value;renderAll()});
$('add-btn').onclick=()=>openDialog($('add-dialog'));
function openDialog(d){
  graph.scrollY=window.scrollY;
  document.body.style.top='-'+graph.scrollY+'px';
  document.body.classList.add('dialog-open');
  d.showModal();
  d.scrollTop=0;
}
function closeDialog(d){
  if(d.id==='detail-dialog'&&location.hash.startsWith('#/note/'))history.pushState(null,'',location.pathname+location.search);
  d.close();
  document.body.classList.remove('dialog-open');
  document.body.style.top='';
  window.scrollTo(0,graph.scrollY||0);
}
document.querySelectorAll('dialog').forEach(d=>{
  d.addEventListener('cancel',()=>{document.body.classList.remove('dialog-open');document.body.style.top='';window.scrollTo(0,graph.scrollY||0)});
  d.addEventListener('click',e=>{if(e.target===d)closeDialog(d)});
});
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>closeDialog(b.closest('dialog')));
$('add-form').addEventListener('submit',e=>{
  e.preventDefault();const f=new FormData(e.target);
  const note={id:'local-'+Date.now(),title:f.get('title'),source:f.get('source'),category:f.get('category')||'未分類',
    tags:String(f.get('tags')||'').split(/[,，]/).map(s=>s.trim()).filter(Boolean),author:'我',url:f.get('url'),
    date:new Date().toISOString().slice(0,10),summary:f.get('summary'),content:f.get('content')};
  const saved=localNotes();saved.unshift(note);localStorage.setItem('kb-local-notes',JSON.stringify(saved));
  state.notes.unshift(note);e.target.reset();closeDialog($('add-dialog'));renderAll();buildGraph();
});
$('export-btn').onclick=()=>{
  const scope=$('export-scope').value;
  const strip=arr=>arr.map(({_draft,...rest})=>rest);
  const data=scope==='drafts'?strip(state.notes.filter(n=>n._draft))
    :scope==='formal'?strip(state.formalNotes||[]):strip(state.notes);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  a.download='knowledge-'+scope+'.json';a.click();URL.revokeObjectURL(a.href);
};
$('import-file').addEventListener('change',async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  let data;
  try{data=JSON.parse(await file.text())}catch{alert('匯入失敗：不是有效的 JSON');return}
  if(!Array.isArray(data)){alert('匯入失敗：JSON 必須是文章陣列');return}
  const valid=[],invalid=[];
  for(const item of data){
    if(item&&typeof item==='object'&&item.id&&item.title)valid.push(item);else invalid.push(item);
  }
  const existing=new Map(localNotes().map(n=>[n.id,n]));
  const formalIds=new Set((state.formalNotes||[]).map(n=>n.id));
  let added=0,updated=0,duplicate=0,conflict=0;
  for(const item of valid){
    if(formalIds.has(item.id)){conflict++;continue}
    const old=existing.get(item.id);
    if(!old)added++;
    else if(JSON.stringify(old)===JSON.stringify(item))duplicate++;
    else updated++;
  }
  const msg=`匯入預覽：\n新增 ${added} 篇、更新 ${updated} 篇、重複 ${duplicate} 篇、與正式知識衝突 ${conflict} 篇（略過）、格式不符 ${invalid.length} 筆（略過）。\n\n確定要匯入為本機草稿嗎？既有本機資料不會被刪除，相同 ID 會以匯入版本更新。`;
  if(!confirm(msg))return;
  const merged=new Map(existing);
  for(const item of valid){if(!formalIds.has(item.id))merged.set(item.id,item)}
  localStorage.setItem('kb-local-notes',JSON.stringify([...merged.values()]));
  location.reload();
});

/* ---------- 知識圖譜：力導向 + 動畫 + 觸控 ---------- */
const graph={nodes:[],links:[],raf:0,time:0,scale:1,ox:0,oy:0,pointers:new Map(),drag:null,hover:null,stars:[],w:0,h:0};
const cv=$('graph');
function resizeGraph(){
  const r=cv.parentElement.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
  graph.w=r.width;graph.h=r.height;
  cv.width=r.width*dpr;cv.height=r.height*dpr;
  cv.getContext('2d').setTransform(dpr,0,0,dpr,0,0);
  if(!graph.stars.length)graph.stars=Array.from({length:150},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.6+.4,p:Math.random()*7}));
}
function jitter(seed,amt){let h=0;for(const c of String(seed))h=(h*31+c.charCodeAt(0))%997;return((h/997)-.5)*2*amt}
function buildGraph(){
  resizeGraph();
  if(state.graphMode==='relations')return buildRelationGraph();
  graph.scale=.78;graph.ox=graph.w/2*(1-graph.scale);graph.oy=graph.h/2*(1-graph.scale);
  const cx=graph.w/2,cy=graph.h/2+10;
  const nodes=[{id:'__center',label:'知識庫',type:'center',r:42,x:cx,y:cy,ax:cx,ay:cy,vx:0,vy:0,fixed:true,phase:0,color:'#f2b705'}];
  const links=[];
  const catColor={};
  counts('category').forEach(([name,count],i,arr)=>{
    const a=i/Math.max(arr.length,1)*Math.PI*2-Math.PI/2;
    const x=cx+Math.cos(a+jitter(name,.18))*graph.w*.44+jitter(name+'x',26),y=cy+Math.sin(a+jitter(name,.18))*graph.h*.36+jitter(name+'y',30);
    catColor[name]=PALETTE[i%PALETTE.length];
    nodes.push({id:'cat:'+name,label:name,type:'category',value:name,count,r:34+Math.min(count,10)*2.4,
      color:catColor[name],x,y,ax:x,ay:y,vx:0,vy:0,phase:i*.8});
    links.push({a:'__center',b:'cat:'+name,strength:.8,main:true});
  });
  const tagList=counts('tags').slice(0,16);
  const tagSet=new Set(tagList.map(([t])=>t));
  const tagCat={};
  tagList.forEach(([tag])=>{
    const per={};
    state.notes.forEach(n=>{if((n.tags||[]).includes(tag))per[n.category]=(per[n.category]||0)+1});
    tagCat[tag]=Object.entries(per).sort((a,b)=>b[1]-a[1])[0]?.[0];
  });
  const perCatTotal={},perCatIdx={};
  tagList.forEach(([tag])=>{perCatTotal[tagCat[tag]]=(perCatTotal[tagCat[tag]]||0)+1});
  tagList.forEach(([tag,count],i)=>{
    const cat=nodes.find(n=>n.id==='cat:'+tagCat[tag]);
    const idx=perCatIdx[tagCat[tag]]=(perCatIdx[tagCat[tag]]||0)+1;
    const total=perCatTotal[tagCat[tag]];
    const baseA=Math.atan2((cat?.ay??cy)-cy,(cat?.ax??cx)-cx);
    const spread=total>1?(idx-1)/(total-1)-.5:0;
    const a=baseA+spread*2.6+jitter(tag,.28);
    const dist=158+((idx-1)%3)*44+jitter(tag+'d',26);
    const x=(cat?.ax??cx)+Math.cos(a)*dist+jitter(tag+'x',20);
    const y=(cat?.ay??cy)+Math.sin(a)*dist+jitter(tag+'y',20);
    nodes.push({id:'tag:'+tag,label:tag,type:'tag',value:tag,count,r:17+Math.min(count,8)*2,
      color:catColor[tagCat[tag]]||PALETTE[(i+2)%PALETTE.length],x,y,ax:x,ay:y,vx:0,vy:0,phase:i*.55});
    if(cat)links.push({a:cat.id,b:'tag:'+tag,strength:.7,main:true});
  });
  const perTagIdx={};
  state.notes.slice(0,70).forEach((note,i)=>{
    const primary=(note.parentTag&&tagSet.has(note.parentTag))?note.parentTag:((note.tags||[])[1]&&(tagSet.has(note.tags[1]))?note.tags[1]:(note.tags||[]).find(t=>tagSet.has(t)));
    const parent=nodes.find(n=>n.id===(primary?'tag:'+primary:'cat:'+note.category));
    const key=parent?parent.id:'none';
    const idx=perTagIdx[key]=(perTagIdx[key]||0)+1;
    const a=idx*2.39996+jitter(note.id,.5);
    const nd=74+jitter(note.id+'d',22);
    const x=(parent?.ax??cx)+Math.cos(a)*nd;
    const y=(parent?.ay??cy)+Math.sin(a)*nd;
    nodes.push({id:'note:'+note.id,label:note.title,type:'note',noteId:note.id,r:10,
      color:catColor[note.category]||'#2a9d8f',x,y,ax:x,ay:y,vx:0,vy:0,phase:i*.4});
    if(parent)links.push({a:parent.id,b:'note:'+note.id,strength:.9,main:true});
    (note.tags||[]).forEach(tag=>{
      if(tagSet.has(tag)&&tag!==primary)links.push({a:'tag:'+tag,b:'note:'+note.id,strength:.3,main:false});
    });
  });
  graph.nodes=nodes;graph.links=links.filter(l=>nodes.some(n=>n.id===l.a)&&nodes.some(n=>n.id===l.b));
  if(!graph.raf)animateGraph();
}
function buildRelationGraph(){
  const cx=graph.w/2,cy=graph.h/2+10;
  graph.scale=.9;graph.ox=graph.w/2*(1-graph.scale);graph.oy=graph.h/2*(1-graph.scale);
  let notes=state.notes.filter(n=>!state.graphCat||n.category===state.graphCat);
  const edges=[];
  notes.forEach(n=>(n.relations||[]).forEach(r=>{
    if(state.graphRel&&r.type!==state.graphRel)return;
    if(notes.some(x=>x.id===r.target))edges.push({a:'note:'+n.id,b:'note:'+r.target,strength:.8,main:true,rel:r.type});
  }));
  const linked=new Set(edges.flatMap(e=>[e.a,e.b]));
  notes=notes.filter(n=>linked.has('note:'+n.id)).slice(0,60);
  const catColor={};counts('category').forEach(([name],i)=>catColor[name]=PALETTE[i%PALETTE.length]);
  graph.nodes=notes.map((note,i)=>{
    const a=i/Math.max(notes.length,1)*Math.PI*2+jitter(note.id,.3);
    const dist=Math.min(graph.w,graph.h)*.34+jitter(note.id+'d',40);
    const x=cx+Math.cos(a)*dist,y=cy+Math.sin(a)*dist;
    return{id:'note:'+note.id,label:note.title,type:'note',noteId:note.id,r:16,
      color:catColor[note.category]||'#2a9d8f',x,y,ax:x,ay:y,vx:0,vy:0,phase:i*.4};
  });
  graph.links=edges.filter(e=>graph.nodes.some(n=>n.id===e.a)&&graph.nodes.some(n=>n.id===e.b));
  graph.idle=0;if(!graph.raf)animateGraph();
}
function wakeGraph(){graph.idle=0;if($('view-graph').classList.contains('active')&&!graph.raf)animateGraph()}
function setGraphMode(mode){
  state.graphMode=mode;
  $('graph-mode-cat').classList.toggle('active',mode==='category');
  $('graph-mode-rel').classList.toggle('active',mode==='relations');
  buildGraph();
}
function toGraph(e){
  const r=cv.getBoundingClientRect();
  return{x:(e.clientX-r.left-graph.ox)/graph.scale,y:(e.clientY-r.top-graph.oy)/graph.scale};
}
function nodeAt(p){return [...graph.nodes].reverse().find(n=>Math.hypot(n.x-p.x,n.y-p.y)<n.r+10)}
cv.addEventListener('pointerdown',e=>{wakeGraph();
  cv.setPointerCapture(e.pointerId);
  graph.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(graph.pointers.size===2){
    const [a,b]=[...graph.pointers.values()];
    graph.pinch={d:Math.hypot(a.x-b.x,a.y-b.y),scale:graph.scale};
    graph.drag=null;return;
  }
  const p=toGraph(e),n=nodeAt(p);
  graph.drag=n?{node:n,moved:false,sx:e.clientX,sy:e.clientY}:{pan:true,x:e.clientX,y:e.clientY,ox:graph.ox,oy:graph.oy,moved:false};
});
cv.addEventListener('pointermove',e=>{
  if(graph.pointers.has(e.pointerId))graph.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(graph.pointers.size===2&&graph.pinch){
    const [a,b]=[...graph.pointers.values()];
    graph.scale=Math.min(2.6,Math.max(.5,graph.pinch.scale*Math.hypot(a.x-b.x,a.y-b.y)/graph.pinch.d));
    return;
  }
  graph.hover=nodeAt(toGraph(e))||null;
  const d=graph.drag;if(!d)return;
  if(Math.hypot(e.clientX-(d.sx??d.x),e.clientY-(d.sy??d.y))>7)d.moved=true;
  if(d.pan){graph.ox=d.ox+(e.clientX-d.x);graph.oy=d.oy+(e.clientY-d.y)}
  else if(!d.node.fixed&&d.moved){const p=toGraph(e);d.node.x=p.x;d.node.y=p.y;d.node.vx=0;d.node.vy=0}
});
function endPointer(e){
  graph.pointers.delete(e.pointerId);
  if(graph.pointers.size<2)graph.pinch=null;
  const d=graph.drag;graph.drag=null;
  if(!d||d.pan||d.moved)return;
  const n=d.node;
  if(n.type==='category')openSheet('category',n.value);
  else if(n.type==='tag')openSheet('tag',n.value);
  else if(n.type==='note')showDetail(n.noteId);
}
cv.addEventListener('pointerup',endPointer);
cv.addEventListener('pointercancel',endPointer);
cv.addEventListener('wheel',e=>{e.preventDefault();wakeGraph();graph.scale=Math.min(2.6,Math.max(.5,graph.scale*(e.deltaY<0?1.09:.92)))},{passive:false});
addEventListener('resize',()=>{if($('view-graph').classList.contains('active'))resizeGraph()});

function animateGraph(){
  graph.raf=requestAnimationFrame(animateGraph);
  if(!$('view-graph').classList.contains('active')){graph.raf=0;return}
  const ctx=cv.getContext('2d');graph.time+=.016;const t=graph.time;
  const byId=new Map(graph.nodes.map(n=>[n.id,n]));
  graph.links.forEach(l=>{
    const a=byId.get(l.a),b=byId.get(l.b);if(!a||!b)return;
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.max(Math.hypot(dx,dy),1);
    const target=a.type==='center'?Math.min(graph.w,graph.h)*.46:b.type==='note'?92:168;
    const f=(d-target)*.0032*l.strength;
    if(!a.fixed){a.vx+=dx/d*f;a.vy+=dy/d*f}
    if(!b.fixed){b.vx-=dx/d*f;b.vy-=dy/d*f}
  });
  for(let i=0;i<graph.nodes.length;i++)for(let j=i+1;j<graph.nodes.length;j++){
    const a=graph.nodes[i],b=graph.nodes[j];
    let dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;
    if(d2<1){dx=Math.random()-.5;dy=Math.random()-.5;d2=1}
    const d=Math.sqrt(d2),f=Math.min(2600/d2,.9);
    if(!a.fixed){a.vx-=dx/d*f;a.vy-=dy/d*f}
    if(!b.fixed){b.vx+=dx/d*f;b.vy+=dy/d*f}
  }
  let energy=0;
  graph.nodes.forEach(n=>{
    if(n.fixed||graph.drag?.node===n)return;
    n.vx+=Math.sin(t*.7+n.phase)*.008+((n.ax??graph.w/2)-n.x)*.006;
    n.vy+=Math.cos(t*.6+n.phase)*.008+((n.ay??graph.h/2)-n.y)*.006;
    n.vx*=.90;n.vy*=.90;n.x+=n.vx;n.y+=n.vy;energy+=Math.abs(n.vx)+Math.abs(n.vy);
    n.x=Math.max(-900,Math.min(graph.w+900,n.x));
    n.y=Math.max(-900,Math.min(graph.h+900,n.y));
  });
  ctx.clearRect(0,0,graph.w,graph.h);
  graph.stars.forEach(s=>{
    ctx.globalAlpha=.18+.45*Math.abs(Math.sin(t*1.4+s.p));
    ctx.fillStyle='#f2a7c3';ctx.beginPath();ctx.arc(s.x*graph.w,s.y*graph.h,s.r+0.6,0,7);ctx.fill();
  });
  ctx.globalAlpha=1;ctx.save();ctx.translate(graph.ox,graph.oy);ctx.scale(graph.scale,graph.scale);
  graph.links.forEach((l,i)=>{
    const a=byId.get(l.a),b=byId.get(l.b);if(!a||!b)return;
    const active=graph.hover&&(l.a===graph.hover.id||l.b===graph.hover.id);
    const grad=ctx.createLinearGradient(a.x,a.y,b.x,b.y);
    grad.addColorStop(0,l.rel?(REL_COLORS[l.rel]||a.color):a.color);grad.addColorStop(1,l.rel?(REL_COLORS[l.rel]||b.color):b.color);
    ctx.strokeStyle=grad;ctx.globalAlpha=active?.95:(l.main?.62:.2);ctx.lineWidth=active?2.8:(l.main?2.1:1.1);
    ctx.setLineDash([7,11]);ctx.lineDashOffset=-t*44-i*3;
    const mx=(a.x+b.x)/2+Math.sin(t+i)*9,my=(a.y+b.y)/2+Math.cos(t*.8+i)*9;
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(mx,my,b.x,b.y);ctx.stroke();
    const p=(t*.2+i*.137)%1;
    const x=(1-p)*(1-p)*a.x+2*(1-p)*p*mx+p*p*b.x,y=(1-p)*(1-p)*a.y+2*(1-p)*p*my+p*p*b.y;
    ctx.setLineDash([]);ctx.globalAlpha=.95;ctx.fillStyle='#fff';ctx.shadowColor=b.color;ctx.shadowBlur=14;
    ctx.beginPath();ctx.arc(x,y,active?4:2.5,0,7);ctx.fill();ctx.shadowBlur=0;
  });
  ctx.globalAlpha=1;
  graph.nodes.forEach(n=>{
    const pulse=1+Math.sin(t*2.2+n.phase)*.045,r=n.r*pulse*(graph.hover===n?1.13:1);
    const glow=ctx.createRadialGradient(n.x,n.y,2,n.x,n.y,r*2.6);
    glow.addColorStop(0,n.color+'66');glow.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=glow;ctx.beginPath();ctx.arc(n.x,n.y,r*2.6,0,7);ctx.fill();
    const body=ctx.createRadialGradient(n.x-r*.35,n.y-r*.4,2,n.x,n.y,r);
    body.addColorStop(0,'#ffffff');body.addColorStop(.35,n.color);body.addColorStop(1,n.color);
    ctx.fillStyle=body;ctx.shadowColor=n.color;ctx.shadowBlur=graph.hover===n?26:12;
    ctx.beginPath();ctx.arc(n.x,n.y,r,0,7);ctx.fill();ctx.shadowBlur=0;
    ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=1.4;ctx.stroke();
    if(n.type==='center'){
      ctx.strokeStyle='rgba(242,183,5,.75)';ctx.lineWidth=2;ctx.setLineDash([4,9]);ctx.lineDashOffset=t*30;
      ctx.beginPath();ctx.arc(n.x,n.y,r+15+Math.sin(t*2)*3,0,7);ctx.stroke();ctx.setLineDash([]);
    }
    ctx.fillStyle='#fff';ctx.textAlign='center';
    if(n.type==='center'){ctx.font='bold 17px sans-serif';ctx.fillText(n.label,n.x,n.y+6)}
    else if(n.type==='category'){
      ctx.font='bold 14px sans-serif';
      const label=n.label.length>9?n.label.slice(0,9)+'…':n.label;
      ctx.fillText(label,n.x,n.y+1);
      ctx.font='11px sans-serif';ctx.globalAlpha=.9;ctx.fillText(n.count+' 則',n.x,n.y+18);ctx.globalAlpha=1;
    }else if(n.type==='tag'){
      ctx.font='bold 11.5px sans-serif';
      ctx.fillText(n.label.length>8?n.label.slice(0,8)+'…':n.label,n.x,n.y+4);
    }else if(n.type==='note'){
      ctx.fillStyle='#5b4a3a';ctx.font='11px sans-serif';
      const short=n.label.replace(/（.*?）/g,'').replace(/整理與教學/g,'');
      ctx.fillText(short.length>9?short.slice(0,9)+'…':short,n.x,n.y-r-7);
    }
  });
  ctx.restore();
  graph.idle=(energy<graph.nodes.length*.02&&!graph.drag&&!graph.hover)?(graph.idle||0)+1:0;
  if(graph.idle>90){cancelAnimationFrame(graph.raf);graph.raf=0;graph.idle=0}
}
$('graph-mode-cat').onclick=()=>setGraphMode('category');
$('graph-mode-rel').onclick=()=>setGraphMode('relations');
$('graph-cat-filter').onchange=e=>{state.graphCat=e.target.value;if(state.graphMode==='relations')buildGraph()};
$('graph-rel-filter').onchange=e=>{state.graphRel=e.target.value;if(state.graphMode==='relations')buildGraph()};
addEventListener('popstate',()=>{
  const m=location.hash.match(/^#\/note\/(.+)$/);
  if(m)showDetail(decodeURIComponent(m[1]));
  else if($('detail-dialog').open)closeDialog($('detail-dialog'));
});
for(const [id,key] of [['filter-category','fCat'],['filter-type','fType'],['filter-status','fStatus'],['filter-date','fDate'],['filter-sort','fSort']]){
  const el=$(id);if(el)el.onchange=e=>{state[key]=e.target.value;renderAll()};
}
const INBOX_STATUSES=['待處理','處理中','待確認','已入庫'];
const inboxItems=()=>{try{return JSON.parse(localStorage.getItem('kb-inbox')||'[]')}catch{return[]}};
function renderInbox(){
  const list=$('inbox-list');if(!list)return;
  const items=inboxItems();
  list.innerHTML=items.length?items.map((it,i)=>`<div class="inbox-item"><span>${esc(it.text)}</span>
    <select data-inbox-status="${i}" aria-label="狀態">${INBOX_STATUSES.map(st=>`<option${st===it.status?' selected':''}>${st}</option>`).join('')}</select>
    <button type="button" data-inbox-del="${i}" aria-label="刪除">×</button></div>`).join('')
    :'<p class="hint">收件匣是空的。</p>';
  list.querySelectorAll('[data-inbox-status]').forEach(sel=>sel.onchange=()=>{
    const arr=inboxItems();arr[Number(sel.dataset.inboxStatus)].status=sel.value;
    localStorage.setItem('kb-inbox',JSON.stringify(arr));renderInbox();
  });
  list.querySelectorAll('[data-inbox-del]').forEach(btn=>btn.onclick=()=>{
    const arr=inboxItems();arr.splice(Number(btn.dataset.inboxDel),1);
    localStorage.setItem('kb-inbox',JSON.stringify(arr));renderInbox();
  });
}
$('inbox-add-btn').onclick=()=>{
  const input=$('inbox-input'),text=input.value.trim();if(!text)return;
  const arr=inboxItems();arr.unshift({text,status:'待處理',created_at:new Date().toISOString().slice(0,10)});
  localStorage.setItem('kb-inbox',JSON.stringify(arr));input.value='';renderInbox();
};
renderInbox();
load();
