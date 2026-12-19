const one=q=>document.querySelector(q)
const projects=[...document.querySelectorAll('article')]
const demos=[
'<b>Sample monitor · /api/health</b><svg viewBox="0 0 400 75"><path stroke="#91edb7" fill="none" stroke-width="4" d="M0 42H70L90 35 110 42H150L166 50 180 8 200 66 210 42H265L280 33 290 42H400"/></svg><output>200 OK · 84 ms</output><button>Simulate outage</button>',
'<b>Sample cart · Bookstore</b><div class="books"><i>JS</i><i>Java</i><i>SQL</i></div><output>Cart empty</output><button>Add next book</button>',
'<b>Developer view · This page</b><div class="role">6 cards + 5 tabs</div><output>See where the character can land.</output><button aria-pressed="false">Show platforms</button>',
'<b>Sample dashboard</b><div class="role">Parent</div><output>View family records</output><button>Switch role</button>',
'<b>Sample paper · Search methods</b><div class="role">What is retrieval?</div><output>Find relevant passages before answering.</output><button>Show source</button>',
'<b>Booking simulation · 10:30 AM</b><div class="role">1 slot available</div><output>Two requests arrive together.</output><button>Run both requests</button>']
projects.forEach((el,i)=>{
let copy=el.firstElementChild
copy.append(...el.querySelectorAll('a'))
let box=document.createElement('div');box.className='demo';box.innerHTML=demos[i];el.prepend(box)
let n=0,btn=box.querySelector('button'),out=box.querySelector('output');out.setAttribute('aria-live','polite')
btn.onclick=()=>{
let label=box.querySelector('.role')
if(i===3){n=(n+1)%3;label.textContent=['Parent','Health worker','Administrator'][n];out.textContent=['View family records','Record a visit','Manage role assignments'][n]}
if(i===4){n=1-n;label.textContent=n?'Sample source · p. 4':'What is retrieval?';out.textContent=n?'“The system selects passages relevant to the query.”':'Find relevant passages before answering.';btn.textContent=n?'Back to answer':'Show source'}
if(i===5){n=1-n;label.textContent=n?'Slot reserved':'1 slot available';out.textContent=n?'A confirmed · B rejected due to conflict':'Two requests arrive together.';btn.textContent=n?'Reset simulation':'Run both requests'}
if(i===0){n=1-n;out.textContent=n?'503 Service Unavailable':'200 OK · 84 ms';btn.textContent=n?'Restore service':'Simulate outage';let p=box.querySelector('path');p.style.stroke=n?'#ff8474':'';p.style.transform=n?'translateY(58px) scaleY(.04)':''}
if(i===1){n=(n+1)%4;out.textContent=n?'Cart · '+['JS','Java','SQL'].slice(0,n).join(' + '):'Cart empty';btn.textContent=n===3?'Clear cart':'Add next book'}
if(i===2){n=1-n;document.body.classList.toggle('debug',!!n);btn.setAttribute('aria-pressed',String(!!n));btn.textContent=n?'Hide platforms':'Show platforms';out.textContent=n?'Dashed lines mark the landing surfaces.':'See where the character can land.'}
}
})
let panel=one('aside'),skills=[...panel.children].map(el=>el.innerHTML)
skills.push(
'<h3>Frontend engineering</h3><p>I use React Hooks and TypeScript to manage interactive views, Axios to load data and Tailwind CSS to build responsive layouts. For motion, I use Framer Motion in React and the Canvas API for frame-by-frame animation.</p><p>On this site, CSS Grid arranges the cards, Intersection Observer triggers reveals, and a keyboard shortcut opens search. The character also respects reduced-motion preferences.</p>',
'<h3>Delivery & testing</h3><p>For Pulse, I use Docker Compose to run services together, Flyway to track database changes and GitHub Actions to automate checks.</p>',
'<h3>AI & retrieval</h3><p>ResearchDesk uses retrieval-augmented generation (RAG). It splits papers into overlapping passages, creates embeddings with Sentence Transformers and ranks matches by cosine similarity. The answer includes page references so readers can check the source.</p><p><b>Currently exploring</b> · LangChain for connecting retrieval and generation steps, and Spring AI for bringing those workflows into Java services.</p>')
let names=['MERN','Spring Boot','Frontend','Tooling','AI & RAG'],tags=['MongoDB|Express|React|Node.js|JavaScript','Java|Spring Security|Spring Data JPA|Hibernate|MySQL|PostgreSQL','HTML5|CSS3|JavaScript ES6+|TypeScript|React|React Hooks|Tailwind CSS|CSS Grid|Flexbox|Framer Motion|Canvas 2D|Axios|Vite|Responsive design','Docker|Git|GitHub Actions|Flyway|Maven|JUnit|Mockito','RAG|Embeddings|Vector search|Sentence Transformers|Python|FastAPI']
let switches=document.createElement('div');switches.className='choices';panel.before(switches)
function select(i){
panel.innerHTML=skills[i]+'<div class="tags">'+tags[i].split('|').map((t,j)=>'<span style="animation-delay:'+j*55+'ms">'+t+'</span>').join('')+'</div>'
;[...switches.children].forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
}
names.forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>select(i);switches.append(b)})
select(0)
const modal=one('dialog'),query=one('dialog input'),results=one('#results')
const items=[['Selected work','#work'],...projects.map((p,i)=>{p.id='project'+i;return [p.querySelector('h3').textContent,'#'+p.id,null,p.lastElementChild.innerText]}),...names.map((n,i)=>['Skills · '+n,'#stack',i,tags[i]+' '+skills[i]]),['About Amogh','#about'],['Contact · Email, GitHub & LinkedIn','#contact'],['Download résumé · Java Spring Boot','https://portfolio-frontend-delta-tan.vercel.app/resumes/amogh-shrivastav-java-backend.pdf',null,'resume cv'],['Download résumé · MERN','https://portfolio-frontend-delta-tan.vercel.app/resumes/amogh-shrivastav-mern.pdf',null,'resume cv']]
function show(cv=false){
query.value=cv?'resume':'';filter();modal.showModal();query.focus();query.select()
}
function filter(){
results.replaceChildren()
for(let [label,url,i,keys] of items){
if(!(label+' '+(keys||'')).toLowerCase().includes(query.value.toLowerCase().trim()))continue
let a=document.createElement('a');a.href=url;a.textContent=label
if(url.endsWith('pdf'))a.download=url.split("/").pop()
a.onclick=()=>{if(i!=null)select(i);modal.close()}
results.append(a)
}
if(!results.children.length)results.textContent='No matches. Try Java, Pulse or résumé.'
}
one('#search').onclick=()=>show();one('#cv').onclick=()=>show(true)
query.oninput=filter
query.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();results.firstElementChild?.click()}}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();show()}})
modal.onclick=e=>{if(e.target===modal)modal.close()}
io.observe(one('#about p'))
if(/Mac|iPhone|iPad/.test(navigator.platform))one('kbd').textContent='⌘ K'
const trail=one('#trail'),walker=one('#walker'),speech=one('#speech'),ctx=walker.querySelector('canvas').getContext('2d')
one('#work h2').insertAdjacentHTML('afterend','<p id="quest">Collect 11 stars. Try each project demo and explore all five skill tabs.</p>')
const cards=projects.map(p=>p.querySelector('.demo')),tabs=[...switches.children]
const count=cards.length,total=count+tabs.length
const platforms=[...cards,...tabs,one('.log'),one('footer h2'),one('#work h2')]
const score=one('#score'),won=new Set()
let current=-1,skill=0,x=0,y=0,flight=null,dir=1,prev=0,hideTimer,frame=0,dirty=true,beat=0,queued=null,hold=0,goal=null
platforms.slice(0,total).forEach(el=>el.insertAdjacentHTML('beforeend','<span class="star" aria-hidden="true">★</span>'))
function say(line){
 speech.textContent=line;speech.hidden=false;clearTimeout(hideTimer)
 hideTimer=setTimeout(()=>speech.hidden=true,2200)
}
function award(id,line,fresh){
 if(fresh){
  platforms[id].classList.add('earned')
  for(let j=0;j<14;j++){
   let p=document.createElement('i');p.className='spark'
   p.style.left=x+'px';p.style.top=(y-16)+'px'
   p.style.setProperty('--x',Math.sin(j*2.4)*68+'px')
   p.style.setProperty('--y',(-45+Math.cos(j*2.4)*64)+'px')
   if(j%2)p.style.background='#ef7237'
   trail.append(p);setTimeout(()=>p.remove(),680)
  }
  line=won.size===total?'★ All 11 stars! Thanks for playing.':'★ +1  '+line
 }
 say(line)
}
function wake(){dirty=true;if(!frame)frame=requestAnimationFrame(game)}
function leap(id,action=null){
 if(queued){let finish=queued;queued=null;finish()}
 let now=performance.now()
 if(current<0){x=innerWidth*pos;y=one('header').getBoundingClientRect().bottom-one('header').offsetHeight*.13}
 flight={x,y,start:now,scroll:scrollY,duration:reduce.matches?0:(id===current?380:540)}
 current=id;queued=action;speech.hidden=true;wake()
}
function visit(id,line){
 if(id>=count&&id<total)skill=id-count
 let top=platforms[id].getBoundingClientRect().top
 if(id<total&&(top<105||top>innerHeight-45))scrollBy({top:top-135,behavior:reduce.matches?'instant':'smooth'})
 hold=performance.now()+900;setTimeout(wake,940);goal=null
 let fresh=id<total&&!won.has(id)
 if(fresh){
   won.add(id)
   score.textContent='★ '+won.size+'/'+total
   score.setAttribute('aria-label',won.size===total?'All eleven stars collected':won.size+' of 11 stars. Find next star')
 }
 leap(id,()=>id<total?award(id,line,fresh):say(line))
}
function game(now){
 frame=0
 let dt=Math.min(.055,(now-prev)/1000);prev=now
 let size=innerWidth<760?63:82,H=innerHeight
 if(dirty){
  dirty=false
  let entering=one('header').getBoundingClientRect().bottom<H*.78
  if(entering===trail.hidden){
   trail.hidden=!entering;document.body.classList.toggle('roaming',entering);draw(0)
  }
  if(!entering){if(queued)queued();current=-1;flight=null;queued=null;return}
  let best=Infinity,next=0
  for(let i of [total+2,...cards.keys(),count+skill,total,total+1]){
   let r=platforms[i].getBoundingClientRect(),d=Math.abs(r.top-H*.43)
   if(d<best){next=i;best=d}
  }
  if(goal!==null&&Math.abs(platforms[goal].getBoundingClientRect().top-H*.4)<H*.32){next=goal;goal=null}
  if(current>=count&&current<total&&tabs[skill].getBoundingClientRect().top>100&&tabs[skill].getBoundingClientRect().top<H*.78)next=count+skill
  if(next!==current&&(now>hold||current<0))leap(next)
 }
 if(current<0)return
 let r=platforms[current].getBoundingClientRect()
 let tx=r.left+r.width*(current<count?(queued||won.has(current)?.78:Math.max(.16,Math.min(.70,.15+(.73-r.top/H)*.92))):current<total?.5:current===total?.72:current===total+2?.87:.85)
 let ty=r.top,walking=false,air=false
 if(flight){
  let f=flight,t=f.duration?Math.min(1,(now-f.start)/f.duration):1;t=Math.max(0,t)
  let a=t*t*(3-2*t),sy=f.y-(scrollY-f.scroll)*.45
  if(Math.abs(tx-x)>2)dir=tx>x?-1:1
  x=f.x+(tx-f.x)*a;y=sy+(ty-sy)*t-4*t*(1-t)*Math.min(116,Math.max(38,Math.min(ty,sy)-size))
  air=t<1
  if(!air){flight=null;let action=queued;queued=null;if(action)action()}
 }else{
  y=ty
  if(Math.abs(tx-x)>1&&!reduce.matches){dir=tx>x?-1:1;x+=Math.sign(tx-x)*Math.min(Math.abs(tx-x),dt*410);walking=true}else x=tx
 }
 walker.style.width=walker.style.height=size+'px'
 walker.style.transform='translate('+Math.round(x-size/2)+'px,'+Math.round(y-size*.925)+'px)'
 ctx.clearRect(0,0,40,40);ctx.save();ctx.translate(20,37)
 paint(ctx,walking||air,dir,now/1000,0,air);ctx.restore()
 if(!speech.hidden){
  speech.style.left=Math.max(8,Math.min(innerWidth-speech.offsetWidth-10,x-speech.offsetWidth/2))+'px'
  speech.style.top=Math.max(8,y-size-speech.offsetHeight-4)+'px'
 }
 if((air||walking)&&!frame)frame=requestAnimationFrame(game)
}
addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake)
walker.onclick=()=>leap(current,()=>say(current<count?'Try the demo button!':current<total?'Pick a skill to earn a star.':'Thanks for exploring!'))
score.onclick=()=>{
 let id=platforms.findIndex((_,i)=>i<total&&!won.has(i))
 if(id<0){say('★ All stars collected!');return}
 goal=id;if(id>=count)skill=id-count
 platforms[id].scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});hold=0;wake()
}
projects.forEach((el,i)=>el.querySelector('button').addEventListener('click',()=>{
 let out=el.querySelector('output').textContent
 visit(i,i>=3?[el.querySelector(".role").textContent,out.startsWith("Find")?"Answer view":"Citation found!",out.startsWith("A confirmed")?"No double booking!":"Slot reopened."][i-3]:i===0?(out.startsWith('503')?'Outage detected!':'Back online!'):i===1?(out==='Cart empty'?'Cart cleared.':out):(out.startsWith('Dashed')?'Landing zones visible!':'Back to game mode.'))
}))
tabs.forEach((button,i)=>button.addEventListener('click',()=>visit(count+i,['JavaScript from UI to database.','Java schedules my API checks.','React powers the cart.','Flyway tracks schema changes.','Find the passage, then cite it.'][i])))
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open&&!trail.hidden)visit(total,d.querySelector('summary').textContent);wake()}))
wake()
