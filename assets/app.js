const state={notes:[],query:'',source:'全部',category:'全部',tag:'',sort:'newest'};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const localNotes=()=>JSON.parse(localStorage.getItem('kb-local-notes')||'[]');
async function load(){
  try{const r=await fetch('data/notes.json');state.notes=await r.json()}catch{state.notes=[]}
  state.notes=[...localNotes(),...state.notes];render();
}
function counts(key){const m=new Map();state.notes.forEach(n=>{const v=key==='tags'?(n.tags||[]):[n[key]||'未分類'];v.forEach(x=>m.set(x,(m.get(x)||0)+1))});return [...m].sort((a,b)=>b[1]-a[1])}
function chips(el,items,active,onClick){
  el.innerHTML='';items.forEach(([name,count])=>{const b=document.createElement('button');b.className='chip'+(active===name?' active':'');b.textContent=`${name} ${count}`;b.onclick=()=>onClick(name);el.appendChild(b)});
}
function filtered(){
  const q=state.query.trim().toLowerCase();
  let list=state.notes.filter(n=>{
    const hay=[n.title,n.summary,n.content,n.author,n.category,n.source,...(n.tags||[])].join(' ').toLowerCase();
    return(!q||hay.includes(q))&&(state.source==='全部'||n.source===state.source)&&(state.category==='全部'||n.category===state.category)&&(!state.tag||(n.tags||[]).includes(state.tag));
  });
  list.sort((a,b)=>state.sort==='title'?a.title.localeCompare(b.title,'zh-Hant'):state.sort==='oldest'?String(a.date).localeCompare(String(b.date)):String(b.date).localeCompare(String(a.date)));
  return list;
}
function render(){
  $('stat-total').textContent=state.notes.length;
  $('stat-tags').textContent=counts('tags').length;
  $('stat-sources').textContent=counts('source').length;
  chips($('source-filters'),[['全部',state.notes.length],...counts('source')],state.source,v=>{state.source=v;render()});
  chips($('category-filters'),[['全部',state.notes.length],...counts('category')],state.category,v=>{state.category=v;render()});
  const tags=counts('tags'),max=tags[0]?.[1]||1;
  $('tag-cloud').innerHTML='';
  tags.forEach(([tag,count])=>{const b=document.createElement('button');b.className='tag'+(state.tag===tag?' active':'');b.style.fontSize=(13+count/max*9)+'px';b.textContent=`#${tag} ${count}`;b.onclick=()=>{state.tag=state.tag===tag?'':tag;render()};$('tag-cloud').appendChild(b)});
  const list=filtered();
  $('result-count').textContent=`${list.length} 則`;
  $('result-title').textContent=state.tag?`#${state.tag}`:state.category!=='全部'?state.category:state.source!=='全部'?state.source:'全部收藏';
  $('empty').hidden=list.length>0;
  $('cards').innerHTML=list.map(n=>`<article class="card" data-id="${esc(n.id)}"><div class="meta"><span class="badge">${esc(n.source)}</span><span>${esc(n.category)}</span><span>${esc(n.date)}</span></div><h3>${esc(n.title)}</h3><p>${esc(n.summary||n.content)}</p><div class="tags">${(n.tags||[]).map(t=>`<span class="tag">#${esc(t)}</span>`).join('')}</div></article>`).join('');
  document.querySelectorAll('.card').forEach(c=>c.onclick=()=>showDetail(c.dataset.id));
  drawGraph(tags);
}
function showDetail(id){
  const n=state.notes.find(x=>x.id===id);if(!n)return;
  $('detail').innerHTML=`<div class="meta"><span class="badge">${esc(n.source)}</span><span>${esc(n.category)}</span><span>${esc(n.date)}</span>${n.author?`<span>${esc(n.author)}</span>`:''}</div><h2>${esc(n.title)}</h2><p><strong>${esc(n.summary)}</strong></p><div class="detail-content">${esc(n.content)}</div><div class="tags" style="margin:18px 0">${(n.tags||[]).map(t=>`<span class="tag">#${esc(t)}</span>`).join(' ')}</div>${n.url?`<p><a href="${esc(n.url)}" target="_blank" rel="noopener">開啟原始連結 ↗</a></p>`:''}`;
  $('detail-dialog').showModal();
}
function drawGraph(tags){
  const cv=$('graph'),ctx=cv.getContext('2d');ctx.clearRect(0,0,cv.width,cv.height);
  const cx=cv.width/2,cy=cv.height/2,top=tags.slice(0,18),max=top[0]?.[1]||1;
  const pts=top.map(([tag,count],i)=>{const a=i/top.length*Math.PI*2,r=105+(i%3)*42;return{tag,count,x:cx+Math.cos(a)*r*1.55,y:cy+Math.sin(a)*r*.82}});
  ctx.strokeStyle='rgba(108,76,241,.22)';pts.forEach(p=>{ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(p.x,p.y);ctx.stroke()});
  ctx.fillStyle='#17152e';ctx.beginPath();ctx.arc(cx,cy,42,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='bold 17px sans-serif';ctx.textAlign='center';ctx.fillText('知識庫',cx,cy+6);
  pts.forEach(p=>{const r=18+p.count/max*24;ctx.fillStyle=state.tag===p.tag?'#ffb020':'#6c4cf1';ctx.beginPath();ctx.arc(p.x,p.y,r,0,7);ctx.fill();ctx.fillStyle='#172033';ctx.font='14px sans-serif';ctx.fillText(p.tag,p.x,p.y+r+18)});
  cv.onclick=e=>{const rect=cv.getBoundingClientRect(),x=(e.clientX-rect.left)*cv.width/rect.width,y=(e.clientY-rect.top)*cv.height/rect.height;const p=pts.find(p=>Math.hypot(p.x-x,p.y-y)<46);if(p){state.tag=state.tag===p.tag?'':p.tag;render()}};
}
$('search').addEventListener('input',e=>{state.query=e.target.value;render()});
$('sort').addEventListener('change',e=>{state.sort=e.target.value;render()});
$('add-btn').onclick=()=>$('add-dialog').showModal();
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('add-form').addEventListener('submit',e=>{
  e.preventDefault();const f=new FormData(e.target);
  const note={id:'local-'+Date.now(),title:f.get('title'),source:f.get('source'),category:f.get('category')||'未分類',tags:String(f.get('tags')||'').split(/[,，]/).map(s=>s.trim()).filter(Boolean),author:'我',url:f.get('url'),date:new Date().toISOString().slice(0,10),summary:f.get('summary'),content:f.get('content')};
  const saved=localNotes();saved.unshift(note);localStorage.setItem('kb-local-notes',JSON.stringify(saved));state.notes.unshift(note);e.target.reset();$('add-dialog').close();render();
});
$('export-btn').onclick=()=>{
  const blob=new Blob([JSON.stringify(state.notes,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='notes.json';a.click();URL.revokeObjectURL(a.href);
};
$('import-file').addEventListener('change',async e=>{
  const file=e.target.files[0];if(!file)return;const data=JSON.parse(await file.text());
  if(Array.isArray(data)){localStorage.setItem('kb-local-notes',JSON.stringify(data));location.reload()}
});
load();
