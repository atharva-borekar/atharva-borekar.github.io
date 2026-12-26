
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const key='tickbook-v1'
let db={day:1,work:{}},day,d,work,w,pending,cmReady=false,editors=[]
try{db=JSON.parse(localStorage.getItem(key))||db}catch{}
const android=location.hostname==='appassets.androidplatform.net'
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{$('#foot').textContent='Storage is full or unavailable. Export your work now.'}}
function show(title,html){
 $('#mt').textContent=title
 $('#content').innerHTML=html
 $('#modal').showModal()
 $('#modal').scrollTop=0
}
$('#close').onclick=()=>$('#modal').close()
$('#modal').onclick=e=>{if(e.target===$('#modal')&&e.clientX<e.target.getBoundingClientRect().left)$('#modal').close()}
function progress(){
 let n=Object.values(db.work).filter(x=>x.pass).length
 $('progress').value=n
 $('#count').textContent=n+' / 72 passed'
 $('#day').textContent='Day '+day+(work.pass?' ✓':'')
}
$('#open').onclick=()=>{
 show('Course map',`<p>Quant development · ${$('#count').textContent} · 10 weeks + projects</p><input type="search" id="search" aria-label="Search lessons" placeholder="Search by topic or day"><div id="list"></div>`)
 function list(){
 let html='',head=-1
 lessons.forEach((v,i)=>{
 const k=Math.floor(i/7),n=i+1
 if(!(`${weeks[k]} ${v.title} ${v.concept} ${v.task} Day ${n} ${v.cpp?'c++':'python'}`.toLowerCase().includes($('#search').value.trim().toLowerCase())))return
 if(head!==k){html+=`<h3>${k<10?'Week '+(k+1)+' · ':''}${weeks[k]}</h3>`;head=k}
 html+=`<button data-day="${n}" class="item ${day===n?'here':''}"><span>${String(n).padStart(2,'0')}</span>${esc(v.title)}<b>${db.work[n]?.pass?'✓':v.cpp?'C++':''}</b></button>`
 })
 $('#list').innerHTML=html||'<p>No lessons found.</p>'
 all('[data-day]').forEach(el=>el.onclick=()=>{$('#modal').close();load(+el.dataset.day)})
 }
 $('#search').oninput=list;list()
}
function tab(name){
 $('#layout').classList.toggle('coding',name==='lab')
 all('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===name))
 editors.forEach(e=>e?.refresh())
 window.scrollTo(0,0)
}
all('[data-tab]').forEach(el=>el.onclick=()=>tab(el.dataset.tab))
$('#back').onclick=()=>load(day-1)
$('#next').onclick=()=>load(day+1)
function tape(){
 $('#step').oninput=()=>{
 let n=+$('#step').value,arr=[[10,2],[8,5],[12,1],[7,6]].slice(0,n),sum=0,q=0,top=[]
 let bars=arr.map(([p,v],i)=>{
 sum+=p*v;q+=v;top.push(p*v);top.sort((a,b)=>b-a);top=top.slice(0,2)
 return `<rect x="8" y="${6+i*24}" width="${p*v*5}" height="17" rx="4" fill="#228263"/><text x="${14+p*v*5}" y="${19+i*24}" font-size="12" fill="#173730">${p} × ${v} = ${p*v}</text>`
 }).join('')
 $('#bars').innerHTML=bars
 $('#metrics').innerHTML=`<b>Top 2 · ${top.join(', ')}</b><b>VWAP · ${(sum/q).toFixed(3)}</b>`
 $('#tick').textContent=`${n} of 4`
 }
 $('#step').oninput()
}
function load(n){
 if(!lessons[n-1])return
 reset()
 db.day=day=n;d=lessons[n-1]
 work=db.work[n]??={cells:[d.demo,d.starter],notes:'',pass:false}
 const week=Math.floor((day-1)/7)
 document.title=`Day ${day} · ${d.title} | Tickbook`
 $('#meta').textContent=(week<10?'Week '+(week+1)+'   /   ':'')+weeks[week]
 $('h1').textContent=d.title
 $('#back').disabled=day===1;$('#next').disabled=day===72
 $('#learn').innerHTML=`<article><h2>${day%7?'Concept':'Weekly assessment'}</h2>
 ${d.concept.split('\n').map(x=>`<p>${esc(x)}</p>`).join('')}
 ${day===1?`<div class="tape"><div class="line"><b>Replay the trade stream</b><span id="tick"></span></div>
 <svg id="bars" viewBox="0 0 320 102" role="img" aria-label="Traded value per event"></svg>
 <input type="range" min="1" max="4" value="3" id="step" aria-label="Number of trades">
 <div class="line" id="metrics"></div><small>Slide to feed one trade at a time. VWAP = total traded value ÷ total quantity.</small></div>`:''}
 </article>
 <article><span class="tag">${day%7?'Coding challenge':'Test yourself'} · ${d.tests.length} checks</span>
 <h2>${day===1?'Find the biggest trades':'Your task'}</h2><p>${esc(d.task)}</p>
 <div class="test"><code>${esc(d.tests[0][0])}</code><b>→ ${esc(d.tests[0][1])}</b></div>
 <button class="primary go">Open notebook →</button>
 <div class="sub">60 min · 10 read · 10 experiment · 25 implement · 15 verify</div></article>
 <details><summary>Step-by-step walkthrough</summary><ol>${steps[n-1].map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details>
 <details><summary>Implementation hint & complexity</summary><p>${esc(d.hint)}</p></details>
 <details><summary>All expected results</summary>${d.tests.map(([x,y])=>`<pre>${esc(x)} → ${esc(y)}</pre>`).join('')}</details>
 <details><summary>Quick maths · solve before revealing</summary><p>${maths[n-1][0]}</p><button id="answer">Show reasoning</button><p hidden id="math">${maths[n-1][1]}</p></details>
 <details><summary>Stretch · 30–60 minutes</summary><p>${esc(d.stretch)}</p></details>
 <details><summary>Reference implementation</summary><p>Compare this with your approach. Explain the invariant before trying it.</p><pre>${esc(d.ref)}</pre><button id="example">Open in a new cell</button></details>
 <details><summary>My notes</summary><textarea class="note" placeholder="What surprised you? What breaks at the boundary?"></textarea></details>
 <div class="bar"><button id="prev2" ${day===1?'disabled':''}>← Previous</button><div class="grow"></div><button class="primary" id="next2">${day===72?'Course map':'Next lesson →'}</button></div>`
 $('#prev2').onclick=$('#back').onclick;$('#next2').onclick=day===72?$('#open').onclick:$('#next').onclick
 $('.go').onclick=()=>tab('lab')
 $('#answer').onclick=()=>{$('#math').hidden=false;$('#answer').hidden=true;$('#answer').style.display='none'}
 $('.note').value=work.notes;$('.note').oninput=e=>{work.notes=e.target.value;save()}
 $('#example').onclick=()=>{tab('lab');add(d.ref)}
 if(n===1)tape()
 $('#runtime').textContent=d.cpp?'C++20 · WASM':'Python · Pyodide'
 $('#foot').textContent=d.cpp?'First compile downloads over 100 MB. Use Wi-Fi and a recent browser. Keep main unchanged for checks. C++ cells compile separately without exceptions.':'Run shares variables across cells. Check tests the challenge in isolation. Shift + Enter runs a cell. Only run code you trust.'
 $('#cells').innerHTML=d.cpp?'<p class="sub">First compile downloads over 100 MB. Wi-Fi recommended. Keep main unchanged.</p>':''
 editors=[]
 work.cells.forEach((s,i)=>cell(i))
 progress();save();tab('learn')
 $('#lab').scrollTop=0
}
function add(src){
 let i=work.cells.push(src)-1;cell(i);save()
 $('#c'+i).scrollIntoView({block:'center'})
}
$('#add').onclick=()=>add(d.cpp?'#include <iostream>\nint main(){\n    std::cout << "Ready" << std::endl;\n}':'# Experiment here\n')
function reset(){
 w?.terminate();w=null
 if(pending)pending.textContent='Execution stopped.'
 pending=null
 all('.run,.check').forEach(b=>b.disabled=false)
 $('#stop').textContent='Restart'
}
$('#stop').onclick=()=>{reset();all('.out').forEach(o=>o.textContent='');$('#runtime').textContent=d.cpp?'C++20 · reset':'Python · reset'}
function update(i,s){
 if(work.cells[i]===s)return
 work.cells[i]=s
 if(i===1){work.pass=false;progress()}
 const out=$('#o'+i)
 if(out!==pending)out.textContent=''
 save()
}
function cell(i){
 const el=document.createElement('div');el.className='cell';el.id='c'+i
 const label=i===0?'Experiment':i===1?'Challenge':'Scratch '+(i-1)
 el.innerHTML=`<div class="bar"><span>[${i+1}]</span><b>${label}</b><div class="grow"></div><button class="restore" title="${i>1?'Remove cell':'Restore starter'}">${i>1?'Remove':'Reset'}</button><button class="run">▷ Run</button>${i===1?'<button class="check">Check ✓</button>':''}</div><textarea aria-label="${label} code" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"></textarea><div class="out" id="o${i}" aria-live="polite"></div>`
 $('#cells').append(el)
 const ta=el.querySelector('textarea')
 ta.rows=Math.min(24,Math.max(6,work.cells[i].split('\n').length+1));ta.value=work.cells[i]
 ta.oninput=()=>update(i,ta.value)
 ta.onkeydown=e=>{
 if(e.key==='Enter'&&e.shiftKey){e.preventDefault();run(i)}
 if(e.key==='Tab'){e.preventDefault();ta.setRangeText('    ',ta.selectionStart,ta.selectionEnd,'end');ta.oninput()}
 }
 el.querySelector('.run').onclick=()=>run(i)
 if(i===1)el.querySelector('.check').onclick=()=>run(i,true)
 el.querySelector('.restore').onclick=()=>{
 if(!confirm(i>1?'Remove this cell?':'Restore original code in this cell?'))return
 if(i>1){work.cells.splice(i,1);load(day);tab('lab');return}
 ta.value=i?d.starter:d.demo
 editors[i]?.setValue(ta.value);ta.oninput()
 }
 if(cmReady)enhance(i)
}
function enhance(i){
 const ta=$('#c'+i+' textarea')
 if(editors[i]||!ta)return
 const cm=editors[i]=CodeMirror.fromTextArea(ta,{mode:d.cpp?'text/x-c++src':'python',lineNumbers:true,lineWrapping:true,indentUnit:4,tabSize:4,extraKeys:{'Shift-Enter':()=>run(i),Tab:c=>c.somethingSelected()?c.indentSelection('add'):c.replaceSelection('    ')}})
 cm.on('change',()=>update(i,cm.getValue()))
}
async function syntax(){
 const base='https://cdn.jsdelivr.net/npm/codemirror@5.65.16/'
 const css=document.createElement('link');css.rel='stylesheet';css.href=base+'lib/codemirror.css';document.head.append(css)
 const script=url=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=base+url;s.onload=resolve;s.onerror=reject;document.head.append(s)})
 await script('lib/codemirror.js')
 await Promise.all(['mode/python/python.js','mode/clike/clike.js'].map(script))
 if(!css.sheet)return
 cmReady=true;work.cells.forEach((_,i)=>enhance(i))
}
function run(i,test=false){
 if(pending)return
 const out=pending=$('#o'+i),src=work.cells[i]
 out.textContent='Starting…'
 out.scrollIntoView({block:'nearest'})
 all('.run,.check').forEach(b=>b.disabled=true)
 $('#stop').textContent='■ Stop'
 function finish({status,results,output,error}){
 if(status){out.textContent=status;return}
 pending=null;$('#stop').textContent='Restart'
 all('.run,.check').forEach(b=>b.disabled=false)
 out.innerHTML=output?`<pre>${esc(output)}</pre>`:''
 if(error)out.innerHTML+=`<pre class="bad">${esc(error)}</pre><p>Check your code. For a download error, reconnect and restart the runtime.</p>`
 if(test&&src===work.cells[i]){
 let passed=results?.filter(x=>x.ok).length||0
 work.pass=passed===d.tests.length
 progress();save()
 out.innerHTML+=`<b class="${work.pass?'ok':'bad'}">${passed} of ${d.tests.length} checks passed</b>`
 for(const r of results||[])out.innerHTML+=`<hr><code class="${r.ok?'ok':'bad'}">${r.ok?'✓':'✕'} ${esc(r.input)}</code><p>Expected ${esc(r.want)} · Got ${esc(r.got||'(empty)')}</p>`
 if(work.pass&&day<72){const b=document.createElement('button');b.textContent='Continue to day '+(day+1)+' →';b.onclick=()=>load(day+1);out.append(b)}
 }else if(src!==work.cells[i])out.textContent='Code changed. Run again.'
 if(!out.textContent)out.textContent='Executed · no printed output'
 out.scrollTop=0;out.scrollIntoView({block:'nearest'})
 }
 try{
 w??=new Worker('kernel.js')
 w.onmessage=e=>finish(e.data)
 w.onerror=e=>{finish({error:e.message||'Worker could not load.'});reset()}
 w.postMessage({src,cpp:d.cpp,tests:test?d.tests:null})
 }catch(e){finish({error:String(e)})}
}


$('#help').onclick=()=>{
 show('Field guide',`<h3>How to practise</h3>
 <p>Start with the experiment. Edit an input, predict the output and press Run. Implement the task in Challenge, then press Check. Test cases are visible for self-study and check outputs only. A pass does not prove complexity or correctness on other inputs.</p>
 <h3>Notebook controls</h3><p>Python cells share variables in run order. Add scratch cells to explore. Check uses fresh Python globals, so put your imports in the challenge. Use print for text output. Restart clears runtime state. Changing lessons also restarts the runtime.</p>
 <p>Code runs locally on your device in a browser worker. You need internet for the runtime and packages. Only run code you trust. A worker is not a security sandbox for hostile code. Avoid secrets.</p>
 <h3>Python quick reference</h3><pre>from heapq import heappush, heappop
h = []
heappush(h, 42)
print(heappop(h))

from collections import deque
q = deque([1, 2])
q.append(3)
print(q.popleft())

from bisect import bisect_right
print(bisect_right([2, 4, 4], 4))</pre>
 <p>NumPy and pandas load on import. Polars plans are illustrated using Python. This is a text-output notebook. For plots, rich widgets, Polars or native extensions, export a notebook to a compatible local Jupyter environment.</p>
 <h3>C++20 & systems</h3><p>Each file is compiled separately with Clang to WebAssembly using WASI and exceptions disabled. Leave main intact and print one answer per line. Budget over 100 MB for the first compiler download. Use a desktop if memory is tight. Linux tools, networking and thread scheduling are modelled with traces. For hardware timings use a native build.</p>
 <h3>Documentation</h3>${docs.map(([t,url])=>`<p><a href="${url}" target="_blank" rel="noopener noreferrer">${t} ↗</a></p>`).join('')}
 <p class="sub">Independent study project. No affiliation with SIG. Examples use synthetic data. No account, paid API or subscription required.</p>`)
}
function download(name,s){
 if(android){prompt('tickbook-export',JSON.stringify([name,s]));return}
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([s],{type:'application/octet-stream'}));a.download=name
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function notebook(){
 const md=source=>({cell_type:'markdown',metadata:{},source})
 return {nbformat:4,nbformat_minor:4,metadata:{kernelspec:{display_name:'Python 3',language:'python',name:'python3'}},cells:[
 md(`# Day ${day} · ${d.title}\n\n${d.concept}\n\n**Challenge**\n\n${d.task}`),
 ...work.cells.map(source=>({cell_type:'code',metadata:{},execution_count:null,outputs:[],source})),
 md(`### Checks\n\n${d.tests.map(([x,y])=>'`'+x+'` → `'+y+'`').join('\n\n')}\n\n### Notes\n\n${work.notes}`)]}
}
$('#tools').onclick=()=>{
 show('My work',`<p>Day ${day} · ${esc(d.title)}</p>
 <p>Edits, notes and passes save on this device. Clearing app or browser data removes them. Back up to move between web and Android.</p>
 <button id="export" class="primary">${d.cpp?'Save challenge .cpp':'Export notebook .ipynb'}</button>
 <h3>All lessons</h3><p><button id="backup">Save progress file</button></p>
 <details><summary>Restore a backup</summary><p>Only import your own Tickbook JSON. Restoring replaces your local work.</p>${android?'<textarea id="import" class="note" placeholder="Paste the contents of your JSON backup"></textarea>':'<input type="file" id="import" accept=".json">'}<p><button id="restore">Restore progress</button></p></details>
 <p class="sub">Passes are earned by checking the challenge. Editing it clears its pass until you verify again.</p>`)
 $('#export').onclick=()=>download('tickbook-day-'+day+(d.cpp?'.cpp':'.ipynb'),d.cpp?work.cells[1]:JSON.stringify(notebook(),null,2))
 $('#backup').onclick=()=>download('tickbook-progress.json',JSON.stringify(db))
 $('#restore').onclick=async()=>{
 try{
 const raw=android?$('#import').value:await $('#import').files[0].text()
 const b=JSON.parse(raw)
 if(!Number.isInteger(b.day)||!lessons[b.day-1]||!b.work||typeof b.work!=='object'||Array.isArray(b.work))throw Error()
 for(const [n,v] of Object.entries(b.work)){
 if(String(+n)!==n||!lessons[+n-1]||!Array.isArray(v.cells)||v.cells.length<2||!v.cells.every(s=>typeof s==='string')||typeof v.notes!=='string'||typeof v.pass!=='boolean')throw Error()
 }
 if(confirm('Replace all local progress with this backup?')){
 localStorage.setItem(key,raw);db=b;$('#modal').close();load(db.day)
 }
 }catch{alert('Could not restore. Check the file and available storage.')}
 }
}
load(db.day)
syntax().catch(()=>{})

