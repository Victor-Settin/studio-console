{
if(top!==self)throw new Error("framed");
const API=supabase.createClient("https://ajdedfyamijqyosbkxbe.supabase.co","sb_publishable_DIw7NCtAZwHYf8ZkjBqkUg_ZW8lzRaf",{auth:{flowType:"implicit"}});
const PIPE=[{"id": "market", "name": "Idea and market", "items": [["rivals", "Competitor study"], ["audience", "Audience and problem defined"], ["demand", "Real sign of demand"], ["unique", "Different from our other apps"]]}, {"id": "product", "name": "Product and price", "items": [["vision", "Vision and first-version features"], ["price", "Subscription model and price"], ["name", "Final name"], ["go", "Approval to build"]]}, {"id": "design", "name": "Design", "items": [["system", "Colors, fonts and spacing"], ["screens", "All screens and states"], ["proto", "Clickable prototype"], ["designok", "Design approval"]]}, {"id": "base", "name": "Technical base", "items": [["repo", "Repository and project memory"], ["kit", "Shared kit components"], ["auth", "Sign-in"], ["db", "Database with access tested per role"], ["ci", "Automatic checks"], ["monitor", "Error reporting and metrics"], ["prod", "Production environment"]]}, {"id": "build", "name": "Build", "items": [["core", "Core features"], ["states", "Works offline and when something fails"], ["push", "Notifications"], ["i18n", "Languages"], ["billing", "Working subscription"]]}, {"id": "test", "name": "Testing and beta", "items": [["auto", "Automated tests passing"], ["tf", "TestFlight checked on an iPhone"], ["a11y", "Accessibility and performance measured"], ["security", "Security review"], ["beta", "Beta with real people"]]}, {"id": "store", "name": "Store and launch", "items": [["listing", "Store text"], ["shots", "Store images"], ["privacy", "Privacy and terms"], ["legalok", "Legal text approval"], ["accounts", "Accounts, contracts and bank details"], ["domain", "Domain and website"], ["submit", "App Store submission"]]}, {"id": "grow", "name": "Growth", "items": [["social", "Social accounts live"], ["organic", "Content and store search"], ["retention", "Retention and conversion measured"], ["paid", "Paid ads or agency"], ["expand", "Android and new markets"]]}];
const ROLE={director:"Sets the order of work and checks the result.",market:"Studies competitors, demand and names.",design:"Designs screens, flows and copy.",engineering:"Builds the app's features.",security:"Looks after the database, access and privacy.",qa:"Reviews every change before it joins the project.",release:"Sends work to GitHub and prepares the store.",growth:"Plans revenue, content and metrics."};
const LBL={done:"Done",na:"Not needed",doing:"In progress",todo:"To do",victor:"Needs you",new:"Queued",failed:"Failed",planned:"Planned",checking:"Checking",held:"Claude will review"};
const $=i=>document.getElementById(i),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const D={apps:null,decisions:null,orders:null,log:null,review:null,projects:null,runs:null,screens:null};let db=null,cfg={},shown="",office=null,picked=null,busy={};
const st=(a,i)=>LBL[a.status?.[i]]?a.status[i]:"todo";
const needs=a=>{const n=PIPE.flatMap(s=>s.items).filter(([i])=>st(a,i)==="victor").length;return n?`, ${n} ${n===1?"needs":"need"} you`:""};
const count=(a,s)=>s.items.filter(([i])=>["done","na"].includes(st(a,i))).length;
const total=PIPE.reduce((n,s)=>n+s.items.length,0);
const ready=a=>PIPE.reduce((n,s)=>n+count(a,s),0);
const stage=a=>PIPE.find(s=>s.id===a.stage)||PIPE[0];
const when=t=>t?new Date(t).toLocaleString("en-US",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"";
const appName=id=>D.apps?.find(a=>a.id===id)?.name||(id==="studio"?"Company":id);
const say=t=>{$("msg").textContent=t;$("msg").hidden=!t};
const track=a=>`<div class="track" role="img" aria-label="${ready(a)} of ${total} items done${needs(a)}">${PIPE.map(s=>`<span title="${esc(s.name)}"><i style="width:${count(a,s)/s.items.length*100}%"></i></span>`).join("")}</div>`;
const gh=l=>/^https:\/\/github\.com\//.test(l||"")?`<p><a href="${esc(l)}" rel="noopener" style="color:var(--teal)">See the change on GitHub</a></p>`:"";
const byNew=l=>[...(l||[])].sort((a,b)=>(b.at||0)-(a.at||0));
function draw(){
 const apps=D.apps||[],open=(D.decisions||[]).filter(d=>d.status==="open");
 if(D.apps)$("sum").textContent=`${apps.length} ${apps.length===1?"app":"apps"}. ${open.length?`${open.length} ${open.length===1?"decision needs":"decisions need"} you.`:"No decision needs you."}`;
 const rev=byNew(D.review),un=rev.filter(x=>!x.seen);$("navrev").textContent=un.length?`Review (${un.length})`:"Review";$("allseen").hidden=!un.length;
 $("revlist").innerHTML=[...un,...rev.filter(x=>x.seen)].map(x=>`<article class="card"><p class="small dim">${esc(appName(x.app))}, ${when(x.at)}${x.seen?", seen":""}</p><h3>${esc(x.title)}</h3><p>${esc(x.why)}</p>${x.undo?`<p class="small dim">To undo: ${esc(x.undo)}</p>`:""}${gh(x.link)}<div class="row">${x.seen?"":`<button class="main" data-seen="${esc(x.id)}">Seen</button>`}<button data-change="${esc(x.id)}">I want a change</button></div></article>`).join("")||(D.review?"<p>Nothing to review.</p>":"");
 $("navdec").textContent=open.length?`Decisions (${open.length})`:"Decisions";
 $("applist").innerHTML=apps.map(a=>`<article class="app"><div class="row between"><h2>${esc(a.name)}</h2><span>${ready(a)} of ${total} items done${needs(a)}</span></div>${track(a)}<p><strong>Stage ${PIPE.indexOf(stage(a))+1} of 8: ${esc(stage(a).name)}.</strong> ${esc(a.now)}</p><div class="next"><strong>Next step</strong><br>${esc(a.next)}</div><div><a class="btn" style="display:inline-block;text-decoration:none" href="#app-${esc(a.id)}">Open project</a></div></article>`).join("")||(D.apps?`<p>No apps yet. Start in <a href="#new">New app</a>.</p>`:"");
 $("declist").innerHTML=open.map(d=>`<article class="card"><p class="small dim">${esc(appName(d.app))}</p><h3>${esc(d.title)}</h3><p>${esc(d.why)}</p><div class="row">${(d.options||[]).map((o,i)=>`<button data-dec="${esc(d.id)}" data-i="${i}" class="${i===d.rec?"main":""}">${esc(o)}${i===d.rec?" (recommended)":""}</button>`).join("")}<button data-other="${esc(d.id)}">Answer in writing</button></div></article>`).join("")||(D.decisions?"<p>Everything is answered.</p>":"");
 const ans=byNew((D.decisions||[]).filter(d=>d.status!=="open"));
 if(ans.length)$("declist").innerHTML+=`<h3 style="margin-top:24px">Answered</h3>`+ans.map(d=>`<article class="card"><div class="row between"><p>${esc(d.title)}<br><strong>${esc(d.answer)}</strong></p><button data-undo="${esc(d.id)}">Change answer</button></div></article>`).join("");
 $("orderlist").innerHTML=[...byNew((D.orders||[]).filter(o=>o.status!=="planned")),...(D.orders||[]).filter(o=>o.status==="planned").sort((a,b)=>a.at-b.at)].map(o=>`<article class="card"><div class="row between"><span class="small dim">${esc(appName(o.app))}, ${when(o.at)}</span><span class="st ${esc(o.status)}">${LBL[o.status]||esc(o.status)}</span></div>${o.title?`<h3>${esc(o.title)}</h3><details><summary class="small dim">Full instructions</summary><p style="white-space:pre-wrap">${esc(o.text)}</p></details>`:`<p style="white-space:pre-wrap">${esc(o.text)}</p>`}${["new","planned"].includes(o.status)&&(D.projects||[]).find(x=>x.id===o.app)?.note?`<p class="small dim">The automatic worker can't build this app. Claude does this in a session with you.</p>`:""}${o.result?`<p class="next">${esc(o.result)}</p>`:""}${gh(o.link)}${["new","planned"].includes(o.status)?`<div><button data-cancel="${esc(o.id)}">Remove from queue</button></div>`:""}</article>`).join("");
 $("loglist").innerHTML=byNew(D.log).map(l=>`<article class="card"><p class="small dim">${esc(appName(l.app))}, ${when(l.at)}</p><p>${esc(l.text)}</p></article>`).join("");
 const on=cfg.worker==="on",late=Date.now()-(cfg.seen||0)>24e5,job=(D.orders||[]).find(o=>o.id===cfg.doing);
 $("live").hidden=!on;$("pause").textContent=cfg.paused?"Resume":"Pause";
 $("livetext").textContent=cfg.paused?(job?"Paused. It finishes the current order and starts no other.":"Work paused."):late?`No signal from the Mac since ${when(cfg.seen)||"the start"}. Check that it is on and online.`:job?`Working now: ${name(job)}`:`On, waiting for orders. Last check: ${when(cfg.seen)}.`;
 $("worker").textContent=on?"Claude reads this queue every 2 minutes while the Mac is on, and does one order at a time. Yours go ahead of the planned ones.":"The automatic worker is off. Claude reads this queue when you open a session.";
 const sel=$("orderapp"),v=sel.value,h=apps.map(a=>`<option value="${esc(a.id)}">${esc(a.name)}</option>`).join("")+`<option value="studio">Company</option>`;
 if(sel.dataset.h!==h){sel.innerHTML=h;sel.dataset.h=h;sel.value=sel.dataset.t?v:apps[0]?.id||"studio"}
 busy={};
 if(on&&!late){
  if(job)busy[cfg.team||job.team||"engineering"]={text:english(cfg.step)||"Working",job};
  const wait=(D.orders||[]).find(o=>o.status==="checking");if(wait&&!busy.release)busy.release={text:"Waiting for GitHub",waiting:true,job:wait};
 }
 paint();route();
}
const OLD={"Pensando":"Thinking","Lendo o projeto":"Reading the project","Pesquisando na web":"Searching the web","Instalando dependências":"Installing dependencies","Rodando testes":"Running tests","Conferindo o código":"Checking the code","Guardando o trabalho":"Saving the work","Rodando comandos":"Running commands","Revisando a mudança":"Reviewing the change","Enviando ao GitHub":"Sending to GitHub"};
const english=t=>OLD[t]||String(t||"").replace(/^Escrevendo /,"Writing ");
const TEAMS=[["director","Management"],["market","Market"],["design","Design"],["engineering","Engineering"],["security","Data and security"],["qa","Testing"],["release","Release"],["growth","Growth"]];
const name=o=>o.title||(o.text.length>110?o.text.slice(0,108)+"…":o.text);
const teamOf=o=>o.team||"engineering";
function paint(){
 office?.update(busy);
 $("sectors").innerHTML=TEAMS.map(([id,n])=>{const q=(D.orders||[]).filter(o=>["new","planned"].includes(o.status)&&(id==="director"||teamOf(o)===id)).length;return `<button data-team="${id}" class="${busy[id]?"on":""}" aria-pressed="${picked===id}">${n}<small>${busy[id]?esc(busy[id].text):q?`No task now, ${q} queued`:"No task now"}</small></button>`}).join("");
 $("sector").hidden=!picked;if(!picked)return;
 const n=TEAMS.find(t=>t[0]===picked)[1],mine=(D.orders||[]).filter(o=>picked==="director"?o.status==="planned"||o.status==="new":teamOf(o)===picked),b=busy[picked];
 $("sector").innerHTML=`<div class="row between"><h2>${n}</h2><button data-team="">Close</button></div><p>${ROLE[picked]}</p>${b?`<p><strong>Now: ${esc(b.text)}</strong><br>${esc(name(b.job))}</p>`:"<p><strong>No task now.</strong></p>"}${mine.length?`<ul>${mine.sort((a,b)=>a.at-b.at).slice(0,8).map(o=>`<li><span>${esc(name(o))}</span><span class="st ${esc(o.status)}">${LBL[o.status]||""}</span></li>`).join("")}</ul>`:""}${picked==="director"?"":`<div><button class="main" data-ask="${picked}">Ask this team for something</button></div>`}`;
}
const dur=ms=>{const m=Math.round(ms/6e4);return ms<6e4?`${Math.max(1,Math.round(ms/1e3))} s`:m<60?`${m} min`:m<1440?`${Math.floor(m/60)} h ${m%60?m%60+" min":""}`.trim():`${Math.round(m/1440)} days`};
const teamName=id=>TEAMS.find(t=>t[0]===id)?.[1]||id;
const TABS=[["","Overview"],["screens","Screens"],["versions","Versions"],["merges","Merges"],["work","Who did what"],["next","Next steps"],["stages","Stages"]];
const facts=l=>`<dl class="facts">${l.map(([k,v,s])=>`<div><dt>${k}</dt><dd>${v}</dd>${s?`<dd class="small dim">${s}</dd>`:""}</div>`).join("")}</dl>`;
const slug=a=>/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(a.repo||"")?a.repo:null;
function whoDid(m){const o=(D.orders||[]).find(o=>(o.link||"").endsWith("/pull/"+m.n));return o?`${teamName(teamOf(o))} team`:(m.b||"").startsWith("studio/")?"Automatic worker":"Claude, in a session with you"}
function project(id,sub=""){
 const a=D.apps?.find(x=>x.id===id),el=$("v-detail");if(!a){el.innerHTML=`<p>${D.apps?"App not found.":"Loading…"}</p>`;return}
 const p=(D.projects||[]).find(x=>x.id===id)||{},merges=[...(p.merges||[])].sort((x,y)=>y.m-x.m),builds=[...(p.builds||[])].sort((x,y)=>y.b-x.b),good=builds.filter(b=>b.s==="FINISHED"),last=good[0];
 const runs=(D.runs||[]).filter(r=>r.app===id).sort((x,y)=>y.at-x.at),since=last?merges.filter(m=>m.m>last.o):[],queue=(D.orders||[]).filter(o=>o.app===id&&["new","planned","doing","checking","held"].includes(o.status)).sort((x,y)=>["doing","checking","held","new","planned"].indexOf(x.status)-["doing","checking","held","new","planned"].indexOf(y.status)||x.at-y.at);
 const mine=PIPE.flatMap(s=>s.items.filter(([i])=>st(a,i)==="victor").map(([i,t])=>({t,n:a.notes?.[i],s:s.name})));
 const mergeRow=m=>`<li class="mrow"><div><strong>${slug(a)?`<a href="${esc(slug(a))}/pull/${+m.n}" rel="noopener">${esc(m.t)}</a>`:esc(m.t)}</strong><span class="small dim">#${+m.n}. ${whoDid(m)}. ${+m.f} files, +${+m.a} −${+m.d}</span></div><div class="small dim right">${when(m.m)}<br>open for ${dur(m.m-m.o)}</div></li>`;
 const V={
 "":()=>`<p>${esc(a.now)}</p>${facts([["Latest version",last?`${esc(last.v)} (${last.b})`:"None yet",last?`TestFlight, ${when(last.e||last.o)}`:""],["Last merge",merges[0]?`#${+merges[0].n}`:"None yet",merges[0]?`${when(merges[0].m)}, ${whoDid(merges[0])}`:""],["Not in a version yet",since.length?`${since.length} ${since.length===1?"merge":"merges"}`:"Nothing","Merged after the latest version"],["Merged so far",merges.length,merges.length?`Since ${new Date(merges.at(-1).m).toLocaleDateString("en-US",{month:"short",day:"numeric"})}`:""]])}
  <div class="next"><strong>Next step</strong><br>${queue[0]?`${esc(name(queue[0]))}<br><span class="small">${teamName(teamOf(queue[0]))} team, ${LBL[queue[0].status].toLowerCase()}</span>`:esc(a.next)}</div>
  <h3>Latest merges</h3><ul>${merges.slice(0,5).map(mergeRow).join("")}</ul>`,
 screens:()=>phone(id,merges),
 versions:()=>builds.length?`<p class="dim">Test versions sent to TestFlight. The App Store has none yet. List updated ${when(p.buildsAt)}.</p>${since.length?`<div class="next"><strong>Not in any version yet</strong><br>${since.map(m=>`#${+m.n} ${esc(m.t)}`).join("<br>")}</div>`:""}<ul>${builds.map(b=>{const before=good.find(g=>g.b<b.b),inside=b.s==="FINISHED"?merges.filter(m=>m.m<=b.o&&(!before||m.m>before.o)):[];return `<li class="mrow"><div><strong>${esc(b.v)} (${+b.b})${b===last?" latest":""}</strong>${b.s==="FINISHED"?inside.length?`<details><summary class="small dim">${inside.length} ${inside.length===1?"merge":"merges"} inside</summary><p class="small">${inside.map(m=>`#${+m.n} ${esc(m.t)}`).join("<br>")}</p></details>`:'<span class="small dim">No merges since the version before</span>':'<span class="small hot">This build failed</span>'}</div><div class="small dim right">${when(b.o)}<br>${b.e?`built in ${dur(b.e-b.o)}`:""}</div></li>`}).join("")}</ul>`:"<p>No versions yet.</p>",
 merges:()=>merges.length?`<p class="dim">Every change that joined the project. "Open for" is the time between proposing and merging it, not the time spent working. Updated ${when(p.syncedAt)}.</p><ul>${merges.map(mergeRow).join("")}</ul>`:"<p>Nothing merged yet.</p>",
 work:()=>{const by={};for(const r of runs)for(const [t,s] of Object.entries(r.parts||{})){(by[t]??={s:0,n:0}).s+=s;by[t].n++}
  const l=Object.entries(by).sort((x,y)=>y[1].s-x[1].s),top=l[0]?.[1].s||1,e=p.early,OUT={sent:"Approved and sent",done:"Finished",refused:"Refused, sent back",stopped:"Interrupted"};
  return `<h3>Time per team</h3><p class="dim">Measured by the automatic worker since Dec 31. ${l.length>1?`<strong>${teamName(l[0][0])} worked the most.</strong>`:""}</p>${l.length?`<div class="bars">${l.map(([t,x])=>`<div><span>${teamName(t)}</span><span class="bar"><i style="width:${Math.max(1,x.s/top*100)}%"></i></span><span>${dur(x.s*1e3)}<small class="dim">, ${x.n} ${x.n===1?"task":"tasks"}</small></span></div>`).join("")}</div>`:"<p>No timed work yet.</p>"}${p.note?`<p>${esc(p.note)}</p>`:""}
  ${e?`<h3>Before the teams existed</h3><p>Claude built the app in sessions with you: about <strong>${Math.round(e.seconds/3600)} hours</strong> over ${+e.days} days, in ${+e.commits} saved steps. This is an estimate from the times the work was saved, and it can't be split by team.</p>`:""}
  <h3>Each piece of work</h3><ul>${runs.map(r=>`<li class="mrow"><div><strong>${esc(r.title)}</strong><span class="small dim">${Object.entries(r.parts||{}).map(([t,s])=>`${teamName(t)} ${dur(s*1e3)}`).join(", ")}</span></div><div class="small dim right">${when(r.at)}<br>${OUT[r.outcome]||esc(r.outcome)}, ${dur(r.endedAt-r.at)}</div></li>`).join("")||"<li>Nothing yet.</li>"}</ul>`},
 next:()=>`<h3>The teams</h3><ul>${queue.map((o,i)=>`<li class="mrow"><div><strong>${i+1}. ${esc(name(o))}</strong><span class="small dim">Responsible: ${teamName(teamOf(o))}</span></div><span class="st ${esc(o.status)}">${LBL[o.status]}</span></li>`).join("")||"<li>The queue is empty.</li>"}</ul><h3>You</h3><p class="dim">Only you can do these: accounts, contracts and approvals.</p><ul>${mine.map(x=>`<li class="mrow"><div><strong>${esc(x.t)}</strong>${x.n?`<span class="small dim">${esc(x.n)}</span>`:""}</div><span class="small dim right">${esc(x.s)}</span></li>`).join("")||"<li>Nothing is waiting for you.</li>"}</ul>`,
 stages:()=>`<div>${PIPE.map((s,n)=>`<div class="stage"><div><h3>${n+1}. ${esc(s.name)}</h3><p class="small dim">${count(a,s)} of ${s.items.length} done${s.id===a.stage?". <span class='hot'>We are here</span>":""}</p></div><ul>${s.items.map(([i,t])=>`<li><span>${esc(t)}</span><span class="st ${st(a,i)}">${LBL[st(a,i)]}</span>${a.notes?.[i]?`<small>${esc(a.notes[i])}</small>`:""}</li>`).join("")}</ul></div>`).join("")}</div>`};
 if(!Object.hasOwn(V,sub))sub="";
 el.innerHTML=`<div class="row between"><h2>${esc(a.name)}</h2><span>${ready(a)} of ${total} items done${needs(a)}</span></div>${track(a)}<p>${esc(a.about)}</p><div class="tabs" role="navigation" aria-label="Project">${TABS.map(([t,n])=>`<a href="#app-${esc(id)}${t?"/"+t:""}"${t===sub?' aria-current="page"':""}>${n}</a>`).join("")}</div><div class="pane">${V[sub]()}</div>`;
}
let at=null,urls={},urlsAt=0;
function phone(id,merges){
 const l=(D.screens||[]).filter(s=>s.app===id).sort((x,y)=>x.n-y.n);if(!l.length)return "<p>No screens captured yet.</p>";
 const s=l.find(x=>x.id===at)||l[0],newer=merges.filter(m=>m.m>(s.built||s.at)).length;
 if(Date.now()-urlsAt>3e6||(l.some(x=>!urls[x.path])&&Date.now()-urlsAt>1e4)){urlsAt=Date.now();API.storage.from("screens").createSignedUrls(l.map(x=>x.path),3600).then(({data})=>{for(const u of data||[])if(u.signedUrl)urls[u.path]=u.signedUrl;route()}).catch(()=>say("Couldn't load the screens. Reload the page."))}
 const groups=[...new Set(l.map(x=>x.group))];
 return `<div class="sim"><div><div class="phone">${urls[s.path]?`<img src="${esc(urls[s.path])}" alt="${esc(s.title)} screen" width="440" height="956">`:"<p>Loading…</p>"}${(s.taps||[]).filter(t=>l.some(x=>x.id===t.to)).map(t=>`<button class="tap" data-screen="${esc(t.to)}" aria-label="Open ${esc(l.find(x=>x.id===t.to).title)}" style="left:${+t.x}%;top:${+t.y}%;width:${+t.w}%;height:${+t.h}%"></button>`).join("")}</div></div>
 <div><h3>${esc(s.title)}</h3><p class="dim">Real app, with made-up data. Captured ${when(s.at)} from ${esc(s.commit)}. ${newer?`${newer} ${newer===1?"merge":"merges"} came after it.`:"Nothing has been merged since."}</p><p class="small dim">Tap the highlighted parts of the phone to move around, or pick a screen.</p>${groups.map(g=>`<h4>${esc(g)}</h4><div class="picks">${l.filter(x=>x.group===g).map(x=>`<button data-screen="${esc(x.id)}" aria-pressed="${x===s}">${esc(x.title)}</button>`).join("")}</div>`).join("")}</div></div>`;
}
function showOffice(){
 if(office||!db||!D.orders||$("v-company").hidden)return;
 try{office=createOffice($("office"),{reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,onPick:pick});office.update(busy)}
 catch(e){office={update(){},view(){}};$("office").hidden=true;say("This device can't show the 3D view. The teams are listed below.")}
}
function pick(id){picked=id||null;office?.view(picked);paint();if(picked)$("sector").scrollIntoView({block:"nearest",behavior:"smooth"})}
function route(){
 const h=location.hash.slice(1)||"company",[id,sub]=h.startsWith("app-")?h.slice(4).split("/"):[],view=!db?"login":id?"detail":["company","apps","decisions","review","orders","new","team","history"].includes(h)?h:"company";
 document.querySelectorAll("main>section").forEach(s=>s.hidden=s.id!=="v-"+view);
 document.querySelectorAll("nav a").forEach(a=>a.getAttribute("href")==="#"+(id?"apps":view)?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 if(view==="company")showOffice();
 if(id)project(id,sub);
}
$("orderteam").innerHTML=TEAMS.slice(1).map(([i,n])=>`<option value="${i}">${n}</option>`).join("");$("orderteam").value="engineering";
$("team").innerHTML=TEAMS.map(([i,n])=>`<div class="stage"><h3>${n}</h3><p>${ROLE[i]}</p></div>`).join("");
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
async function save(btn,fn,ok){if(!db)return say("No connection to the data. Reload the page.");if(btn)btn.disabled=true;try{await fn();say(ok)}catch(e){say("Couldn't save. Try again.")}finally{if(btn)btn.disabled=false}}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const s=b.dataset;
 if("team" in s)pick(s.team);if(b.id==="whole")pick(null);
 if(s.ask){$("orderteam").value=s.ask;location.hash="orders";$("ordertext").focus()}
 if(s.screen){at=s.screen;route()}
 if(s.seen)save(b,()=>db.doc("review/"+s.seen).update({seen:true}),"Marked as seen.");
 if(b.id==="allseen")save(b,()=>Promise.all(D.review.filter(x=>!x.seen).map(x=>db.doc("review/"+x.id).update({seen:true}))),"Everything marked as seen.");
 if(b.id==="signout")API.auth.signOut().then(()=>location.reload());
 if(s.change){const x=D.review.find(y=>y.id===s.change);$("orderapp").value=x.app;$("orderapp").dataset.t=1;$("ordertext").value=`About "${x.title}": `;location.hash="orders";$("ordertext").focus()}
 if(s.dec){const d=D.decisions.find(x=>x.id===s.dec);save(b,()=>db.doc("decisions/"+d.id).update({status:"answered",answer:d.options[+s.i],at:Date.now()}),"Answer saved.")}
 if(b.id==="pause")save(b,()=>db.doc("config/studio").update({paused:!cfg.paused}),cfg.paused?"Work resumed.":"Work paused.");
 if(s.undo)save(b,()=>db.doc("decisions/"+s.undo).update({status:"open",answer:""}),"Decision reopened.");
 if(s.cancel)save(b,()=>db.doc("orders/"+s.cancel).delete(),"Order removed.");
 if(s.other){const d=D.decisions.find(x=>x.id===s.other);$("orderapp").value=d.app;$("orderapp").dataset.t=1;$("ordertext").value=`About "${d.title}": `;location.hash="orders";$("ordertext").focus()}
});
$("orderapp").addEventListener("change",e=>e.target.dataset.t=1);
$("orderform").addEventListener("submit",e=>{e.preventDefault();const text=$("ordertext").value.trim();if(!text)return;save(e.submitter,async()=>{await db.doc("orders/"+uid()).set({app:$("orderapp").value,team:$("orderteam").value,text,status:"new",at:Date.now()});$("ordertext").value=""},"Order queued.")});
$("newform").addEventListener("submit",e=>{e.preventDefault();const name=$("newname").value.trim(),idea=$("newidea").value.trim(),who=$("newwho").value.trim();if(!name||!idea)return;save(e.submitter,async()=>{const id=uid();await db.doc("apps/"+id).set({name,about:idea+(who?` For: ${who}.`:""),stage:"market",now:"Idea recorded.",next:"Claude studies competitors and demand and brings a recommendation.",status:{},notes:{},at:Date.now()});await db.doc("orders/"+uid()).set({app:id,text:`Study the idea "${name}" (stage 1): ${idea}`,status:"new",at:Date.now()});e.target.reset();location.hash="app-"+id},"App created.")});
setInterval(draw,60000);addEventListener("hashchange",e=>{const p=u=>u.split("#app-")[1]?.split("/")[0],same=p(e.newURL)&&p(e.newURL)===p(e.oldURL);say("");route();if(!same)scrollTo(0,0)});route();
const must=({error,data})=>{if(error)throw error;return data};
const store={doc:p=>{const [kind,id]=p.split("/");const put=d=>API.rpc("doc_merge",{k:kind,i:id,d}).then(must).then(load);return{set:put,update:put,delete:()=>API.from("docs").delete().eq("kind",kind).eq("id",id).then(must).then(load)}}};
async function load(){
 const rows=must(await API.from("docs").select("kind,id,data").order("updated_at",{ascending:false}).limit(1000)),s=JSON.stringify(rows);
 if(s===shown)return;shown=s;
 for(const k of Object.keys(D))D[k]=rows.filter(r=>r.kind===k).map(r=>({...r.data,id:r.id}));
 cfg=rows.find(r=>r.kind==="config")?.data||{};draw();
}
const refresh=()=>db&&document.visibilityState==="visible"&&load().catch(()=>say("No connection to the data. Trying again."));
function enter(session){
 const was=db;db=session?store:null;document.querySelector("nav").hidden=!db;document.body.classList.toggle("in",!!db);
 if(db&&!was){$("sum").textContent="Loading your data…";refresh();if(!/^#[a-z]/.test(location.hash)||location.hash.includes("="))history.replaceState(null,"",location.pathname+"#company")}
 route();scrollTo(0,0);
}
$("loginform").addEventListener("submit",async e=>{e.preventDefault();const b=e.submitter;if(b)b.disabled=true;const {error}=await API.auth.signInWithOtp({email:$("email").value.trim(),options:{emailRedirectTo:location.origin+location.pathname}});if(b)b.disabled=false;say(error?(error.status===429?"Too many link requests. Wait a few minutes and try again.":"Couldn't send the link. Check the email address and try again."):"Link sent. Check your email, including spam.")});
API.auth.onAuthStateChange((_,session)=>setTimeout(()=>enter(session),0));
setInterval(refresh,8000);addEventListener("visibilitychange",refresh);
}
