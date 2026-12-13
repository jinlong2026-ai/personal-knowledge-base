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
const graph={nodes:[],links:[],raf:0,time:0,scale:1,ox:0,oy:0,drag:null,hover:null,stars:[]};
function drawGraph(tags){
  const cv=$('graph');
  const old=new Map(graph.nodes.map(n=>[n.id,n]));
  const cx=cv.width/2,cy=cv.height/2;
  const nodes=[{id:'__center',label:'知識庫',type:'center',r:44,x:cx,y:cy,vx:0,vy:0,fixed:true,phase:0,color:'#ffb020'}];
  const links=[];
  const palette=['#8b6cff','#2dd4bf','#ffb020','#ff6b9d','#4cc9f0','#a3e635','#f97316','#e879f9'];
  tags.slice(0,24).forEach(([tag,count],i)=>{
    const a=i/Math.max(tags.length,1)*Math.PI*2,dist=170+(i%3)*58;
    const prev=old.get('tag:'+tag);
    nodes.push({id:'tag:'+tag,label:tag,type:'tag',count,r:24+Math.min(count,8)*4,color:palette[i%palette.length],
      x:prev?.x??cx+Math.cos(a)*dist*1.35,y:prev?.y??cy+Math.sin(a)*dist*.78,vx:prev?.vx||0,vy:prev?.vy||0,phase:i*.7});
    links.push({a:'__center',b:'tag:'+tag,strength:.55});
  });
  state.notes.slice(0,80).forEach((note,i)=>{
    const prev=old.get('note:'+note.id),a=i*2.39996,dist=250+(i%5)*34;
    nodes.push({id:'note:'+note.id,label:note.title,type:'note',noteId:note.id,r:10,color:'#2dd4bf',
      x:prev?.x??cx+Math.cos(a)*dist*1.35,y:prev?.y??cy+Math.sin(a)*dist*.72,vx:prev?.vx||0,vy:prev?.vy||0,phase:i*.43});
    (note.tags||[]).slice(0,4).forEach(tag=>{if(nodes.some(n=>n.id==='tag:'+tag))links.push({a:'tag:'+tag,b:'note:'+note.id,strength:.9})});
  });
  graph.nodes=nodes;graph.links=links;
  if(!graph.stars.length)graph.stars=Array.from({length:130},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.7+.4,p:Math.random()*7}));
  if(!graph.bound){graph.bound=true;bindGraph(cv)}
  cancelAnimationFrame(graph.raf);animateGraph(cv);
}
function graphPos(cv,e){const r=cv.getBoundingClientRect();return{x:((e.clientX-r.left)*cv.width/r.width-graph.ox)/graph.scale,y:((e.clientY-r.top)*cv.height/r.height-graph.oy)/graph.scale}}
function bindGraph(cv){
  cv.addEventListener('pointerdown',e=>{const p=graphPos(cv,e);const n=[...graph.nodes].reverse().find(n=>Math.hypot(n.x-p.x,n.y-p.y)<n.r+8);
    graph.drag=n?{node:n,moved:false}:{pan:true,x:e.clientX,y:e.clientY,ox:graph.ox,oy:graph.oy};cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{const p=graphPos(cv,e);graph.hover=[...graph.nodes].reverse().find(n=>Math.hypot(n.x-p.x,n.y-p.y)<n.r+8)||null;
    if(!graph.drag)return;
    if(graph.drag.pan){graph.ox=graph.drag.ox+(e.clientX-graph.drag.x);graph.oy=graph.drag.oy+(e.clientY-graph.drag.y)}
    else if(!graph.drag.node.fixed){graph.drag.node.x=p.x;graph.drag.node.y=p.y;graph.drag.node.vx=0;graph.drag.node.vy=0;graph.drag.moved=true}});
  cv.addEventListener('pointerup',e=>{const d=graph.drag;graph.drag=null;if(!d||d.pan||d.moved)return;const n=d.node;
    if(n.type==='tag'){state.tag=state.tag===n.label?'':n.label;render()}else if(n.type==='note')showDetail(n.noteId)});
  cv.addEventListener('wheel',e=>{e.preventDefault();graph.scale=Math.min(2.2,Math.max(.55,graph.scale*(e.deltaY<0?1.09:.92)))},{passive:false});
}
function animateGraph(cv){
  const ctx=cv.getContext('2d');graph.time+=.016;const t=graph.time;
  const byId=new Map(graph.nodes.map(n=>[n.id,n]));
  // Force simulation: springs + repulsion + gentle orbit
  graph.links.forEach(l=>{const a=byId.get(l.a),b=byId.get(l.b);if(!a||!b)return;
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.max(Math.hypot(dx,dy),1),target=a.type==='center'?215:118,f=(d-target)*.0035*l.strength;
    if(!a.fixed){a.vx+=dx/d*f;a.vy+=dy/d*f}if(!b.fixed){b.vx-=dx/d*f;b.vy-=dy/d*f}});
  for(let i=0;i<graph.nodes.length;i++)for(let j=i+1;j<graph.nodes.length;j++){const a=graph.nodes[i],b=graph.nodes[j];
    let dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;if(d2<1){dx=Math.random()-.5;dy=Math.random()-.5;d2=1}
    const d=Math.sqrt(d2),f=Math.min(900/d2,.55);if(!a.fixed){a.vx-=dx/d*f;a.vy-=dy/d*f}if(!b.fixed){b.vx+=dx/d*f;b.vy+=dy/d*f}}
  graph.nodes.forEach(n=>{if(n.fixed||graph.drag?.node===n)return;
    n.vx+=Math.sin(t*.7+n.phase)*.012;n.vy+=Math.cos(t*.6+n.phase)*.012;
    n.vx*=.90;n.vy*=.90;n.x+=n.vx;n.y+=n.vy;
    n.x=Math.max(45,Math.min(cv.width-45,n.x));n.y=Math.max(45,Math.min(cv.height-45,n.y))});
  // Background stars / nebula
  ctx.clearRect(0,0,cv.width,cv.height);
  const bg=ctx.createRadialGradient(cv.width/2,cv.height/2,40,cv.width/2,cv.height/2,620);
  bg.addColorStop(0,'rgba(108,76,241,.34)');bg.addColorStop(.55,'rgba(0,167,167,.10)');bg.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=bg;ctx.fillRect(0,0,cv.width,cv.height);
  graph.stars.forEach(s=>{ctx.globalAlpha=.25+.55*Math.abs(Math.sin(t*1.4+s.p));ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill()});
  ctx.globalAlpha=1;ctx.save();ctx.translate(graph.ox,graph.oy);ctx.scale(graph.scale,graph.scale);
  // Animated energy links
  graph.links.forEach((l,i)=>{const a=byId.get(l.a),b=byId.get(l.b);if(!a||!b)return;
    const active=graph.hover&&(l.a===graph.hover.id||l.b===graph.hover.id);
    const grad=ctx.createLinearGradient(a.x,a.y,b.x,b.y);grad.addColorStop(0,a.color||'#ffb020');grad.addColorStop(1,b.color||'#2dd4bf');
    ctx.strokeStyle=grad;ctx.globalAlpha=active?.95:.34;ctx.lineWidth=active?2.6:1.25;ctx.setLineDash([7,11]);ctx.lineDashOffset=-t*42-i*3;
    ctx.beginPath();ctx.moveTo(a.x,a.y);
    const mx=(a.x+b.x)/2+Math.sin(t+i)*10,my=(a.y+b.y)/2+Math.cos(t*.8+i)*10;ctx.quadraticCurveTo(mx,my,b.x,b.y);ctx.stroke();
    const p=(t*.22+i*.137)%1,x=(1-p)*(1-p)*a.x+2*(1-p)*p*mx+p*p*b.x,y=(1-p)*(1-p)*a.y+2*(1-p)*p*my+p*p*b.y;
    ctx.setLineDash([]);ctx.globalAlpha=.95;ctx.fillStyle='#fff';ctx.shadowColor=b.color;ctx.shadowBlur=14;ctx.beginPath();ctx.arc(x,y,active?4:2.6,0,7);ctx.fill();ctx.shadowBlur=0});
  ctx.globalAlpha=1;
  // Nodes
  graph.nodes.forEach(n=>{
    const pulse=1+Math.sin(t*2.2+n.phase)*.045,hover=graph.hover===n,r=n.r*pulse*(hover?1.14:1);
    const glow=ctx.createRadialGradient(n.x,n.y,2,n.x,n.y,r*2.5);
    glow.addColorStop(0,(n.color||'#ffb020')+'cc');glow.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=glow;ctx.beginPath();ctx.arc(n.x,n.y,r*2.5,0,7);ctx.fill();
    const body=ctx.createRadialGradient(n.x-r*.35,n.y-r*.4,2,n.x,n.y,r);
    body.addColorStop(0,'#ffffff');body.addColorStop(.28,n.color||'#ffb020');body.addColorStop(1,'#17152e');
    ctx.fillStyle=body;ctx.shadowColor=n.color||'#ffb020';ctx.shadowBlur=hover?34:20;
    ctx.beginPath();ctx.arc(n.x,n.y,r,0,7);ctx.fill();ctx.shadowBlur=0;
    ctx.strokeStyle=state.tag===n.label?'#ffb020':'rgba(255,255,255,.75)';ctx.lineWidth=state.tag===n.label?4:1.4;ctx.stroke();
    if(n.type==='center'){ctx.strokeStyle='rgba(255,176,32,.55)';ctx.lineWidth=2;ctx.setLineDash([4,9]);ctx.lineDashOffset=t*28;
      ctx.beginPath();ctx.arc(n.x,n.y,r+15+Math.sin(t*2)*3,0,7);ctx.stroke();ctx.setLineDash([])}
    ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font=n.type==='center'?'bold 18px sans-serif':n.type==='tag'?'bold 14px sans-serif':'12px sans-serif';
    const label=n.type==='note'?(n.label.length>12?n.label.slice(0,12)+'…':n.label):n.label;
    if(n.type!=='note'||hover)ctx.fillText(label,n.x,n.type==='note'?n.y-r-10:n.y+5);
    if(n.type==='tag'){ctx.font='11px sans-serif';ctx.globalAlpha=.85;ctx.fillText(n.count+' 則',n.x,n.y+21);ctx.globalAlpha=1}
  });
  ctx.restore();
  graph.raf=requestAnimationFrame(()=>animateGraph(cv));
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
