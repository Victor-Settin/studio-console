{
if(top!==self)throw new Error("framed");
const API=supabase.createClient("https://ajdedfyamijqyosbkxbe.supabase.co","sb_publishable_DIw7NCtAZwHYf8ZkjBqkUg_ZW8lzRaf",{auth:{flowType:"implicit"}});
const PIPE=[{"id": "market", "name": "Idea and market", "items": [["rivals", "Competitor study"], ["audience", "Audience and problem defined"], ["demand", "Real sign of demand"], ["unique", "Different from our other apps"]]}, {"id": "product", "name": "Product and price", "items": [["vision", "Vision and first-version features"], ["price", "Subscription model and price"], ["name", "Final name"], ["go", "Approval to build"]]}, {"id": "design", "name": "Design", "items": [["system", "Colors, fonts and spacing"], ["screens", "All screens and states"], ["proto", "Clickable prototype"], ["designok", "Design approval"]]}, {"id": "base", "name": "Technical base", "items": [["repo", "Repository and project memory"], ["kit", "Shared kit components"], ["auth", "Sign-in"], ["db", "Database with access tested per role"], ["ci", "Automatic checks"], ["monitor", "Error reporting and metrics"], ["prod", "Production environment"]]}, {"id": "build", "name": "Build", "items": [["core", "Core features"], ["states", "Works offline and when something fails"], ["push", "Notifications"], ["i18n", "Languages"], ["billing", "Working subscription"]]}, {"id": "test", "name": "Testing and beta", "items": [["auto", "Automated tests passing"], ["tf", "TestFlight checked on an iPhone"], ["a11y", "Accessibility and performance measured"], ["security", "Security review"], ["beta", "Beta with real people"]]}, {"id": "store", "name": "Store and launch", "items": [["listing", "Store text"], ["shots", "Store images"], ["privacy", "Privacy and terms"], ["legalok", "Legal text approval"], ["accounts", "Accounts, contracts and bank details"], ["domain", "Domain and website"], ["submit", "App Store submission"]]}, {"id": "grow", "name": "Growth", "items": [["social", "Social accounts live"], ["organic", "Content and store search"], ["retention", "Retention and conversion measured"], ["paid", "Paid ads or agency"], ["expand", "Android and new markets"]]}];
const ROLE={director:"Sets the order of work and checks the result.",market:"Studies competitors, demand and names.",design:"Designs screens, flows and copy.",engineering:"Builds the app's features.",security:"Looks after the database, access and privacy.",qa:"Reviews every change before it joins the project.",release:"Sends work to GitHub and prepares the store.",growth:"Plans revenue, content and metrics."};
const LBL={done:"Done",doing:"In progress",todo:"To do",victor:"Needs you",new:"Queued",failed:"Failed",planned:"Planned",checking:"Checking",held:"Claude will review"};
const $=i=>document.getElementById(i),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const D={apps:null,decisions:null,orders:null,log:null,review:null};let db=null,cfg={},shown="",office=null,picked=null,busy={};
const st=(a,i)=>LBL[a.status?.[i]]?a.status[i]:"todo";
const count=(a,s)=>s.items.filter(([i])=>st(a,i)==="done").length;
const total=PIPE.reduce((n,s)=>n+s.items.length,0);
const ready=a=>PIPE.reduce((n,s)=>n+count(a,s),0);
const stage=a=>PIPE.find(s=>s.id===a.stage)||PIPE[0];
const when=t=>t?new Date(t).toLocaleString("en-US",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"";
const appName=id=>D.apps?.find(a=>a.id===id)?.name||(id==="studio"?"Company":id);
const say=t=>{$("msg").textContent=t;$("msg").hidden=!t};
const track=a=>`<div class="track" role="img" aria-label="${ready(a)} of ${total} items done">${PIPE.map(s=>`<span title="${esc(s.name)}"><i style="width:${count(a,s)/s.items.length*100}%"></i></span>`).join("")}</div>`;
const gh=l=>/^https:\/\/github\.com\//.test(l||"")?`<p><a href="${esc(l)}" rel="noopener" style="color:var(--teal)">See the change on GitHub</a></p>`:"";
const byNew=l=>[...(l||[])].sort((a,b)=>(b.at||0)-(a.at||0));
function draw(){
 const apps=D.apps||[],open=(D.decisions||[]).filter(d=>d.status==="open");
 if(D.apps)$("sum").textContent=`${apps.length} ${apps.length===1?"app":"apps"}. ${open.length?`${open.length} ${open.length===1?"decision needs":"decisions need"} you.`:"No decision needs you."}`;
 const rev=byNew(D.review),un=rev.filter(x=>!x.seen);$("navrev").textContent=un.length?`Review (${un.length})`:"Review";$("allseen").hidden=!un.length;
 $("revlist").innerHTML=[...un,...rev.filter(x=>x.seen)].map(x=>`<article class="card"><p class="small dim">${esc(appName(x.app))}, ${when(x.at)}${x.seen?", seen":""}</p><h3>${esc(x.title)}</h3><p>${esc(x.why)}</p>${x.undo?`<p class="small dim">To undo: ${esc(x.undo)}</p>`:""}${gh(x.link)}<div class="row">${x.seen?"":`<button class="main" data-seen="${esc(x.id)}">Seen</button>`}<button data-change="${esc(x.id)}">I want a change</button></div></article>`).join("")||(D.review?"<p>Nothing to review.</p>":"");
 $("navdec").textContent=open.length?`Decisions (${open.length})`:"Decisions";
 $("applist").innerHTML=apps.map(a=>`<article class="app"><div class="row between"><h2>${esc(a.name)}</h2><span>${ready(a)} of ${total} items done</span></div>${track(a)}<p><strong>Stage ${PIPE.indexOf(stage(a))+1} of 8: ${esc(stage(a).name)}.</strong> ${esc(a.now)}</p><div class="next"><strong>Next step</strong><br>${esc(a.next)}</div><div><a class="btn" style="display:inline-block;text-decoration:none" href="#app-${esc(a.id)}">See all stages</a></div></article>`).join("")||(D.apps?`<p>No apps yet. Start in <a href="#new">New app</a>.</p>`:"");
 $("declist").innerHTML=open.map(d=>`<article class="card"><p class="small dim">${esc(appName(d.app))}</p><h3>${esc(d.title)}</h3><p>${esc(d.why)}</p><div class="row">${(d.options||[]).map((o,i)=>`<button data-dec="${esc(d.id)}" data-i="${i}" class="${i===d.rec?"main":""}">${esc(o)}${i===d.rec?" (recommended)":""}</button>`).join("")}<button data-other="${esc(d.id)}">Answer in writing</button></div></article>`).join("")||(D.decisions?"<p>Everything is answered.</p>":"");
 const ans=byNew((D.decisions||[]).filter(d=>d.status!=="open"));
 if(ans.length)$("declist").innerHTML+=`<h3 style="margin-top:24px">Answered</h3>`+ans.map(d=>`<article class="card"><div class="row between"><p>${esc(d.title)}<br><strong>${esc(d.answer)}</strong></p><button data-undo="${esc(d.id)}">Change answer</button></div></article>`).join("");
 $("orderlist").innerHTML=[...byNew((D.orders||[]).filter(o=>o.status!=="planned")),...(D.orders||[]).filter(o=>o.status==="planned").sort((a,b)=>a.at-b.at)].map(o=>`<article class="card"><div class="row between"><span class="small dim">${esc(appName(o.app))}, ${when(o.at)}</span><span class="st ${esc(o.status)}">${LBL[o.status]||esc(o.status)}</span></div>${o.title?`<h3>${esc(o.title)}</h3><details><summary class="small dim">Full instructions</summary><p style="white-space:pre-wrap">${esc(o.text)}</p></details>`:`<p style="white-space:pre-wrap">${esc(o.text)}</p>`}${o.result?`<p class="next">${esc(o.result)}</p>`:""}${gh(o.link)}${["new","planned"].includes(o.status)?`<div><button data-cancel="${esc(o.id)}">Remove from queue</button></div>`:""}</article>`).join("");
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
function showOffice(){
 if(office||!db||!D.orders||$("v-company").hidden)return;
 try{office=createOffice($("office"),{reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,onPick:pick});office.update(busy)}
 catch(e){office={update(){},view(){}};$("office").hidden=true;say("This device can't show the 3D view. The teams are listed below.")}
}
function pick(id){picked=id||null;office?.view(picked);paint();if(picked)$("sector").scrollIntoView({block:"nearest",behavior:"smooth"})}
function route(){
 const h=location.hash.slice(1)||"company",id=h.startsWith("app-")?h.slice(4):null,view=!db?"login":id?"detail":["company","apps","decisions","review","orders","new","team","history"].includes(h)?h:"company";
 document.querySelectorAll("main>section").forEach(s=>s.hidden=s.id!=="v-"+view);
 document.querySelectorAll("nav a").forEach(a=>a.getAttribute("href")==="#"+(id?"apps":view)?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 if(view==="company")showOffice();
 if(!id)return;const a=D.apps?.find(x=>x.id===id);
 $("v-detail").innerHTML=!a?`<p>${D.apps?"App not found.":"Loading…"}</p>`:`<div class="row between"><h2>${esc(a.name)}</h2><span>${ready(a)} of ${total} items done</span></div>${track(a)}<p>${esc(a.about)}</p><div class="next"><strong>Next step</strong><br>${esc(a.next)}</div>${/^https:\/\//.test(a.repo||"")?`<p><a href="${esc(a.repo)}" style="color:var(--teal)">Code on GitHub</a></p>`:""}<div>${PIPE.map((s,n)=>`<div class="stage"><div><h3>${n+1}. ${esc(s.name)}</h3><p class="small dim">${count(a,s)} of ${s.items.length} done${s.id===a.stage?". <span class='hot'>We are here</span>":""}</p></div><ul>${s.items.map(([i,t])=>`<li><span>${esc(t)}</span><span class="st ${st(a,i)}">${LBL[st(a,i)]}</span>${a.notes?.[i]?`<small>${esc(a.notes[i])}</small>`:""}</li>`).join("")}</ul></div>`).join("")}</div>`;
}
$("orderteam").innerHTML=TEAMS.slice(1).map(([i,n])=>`<option value="${i}">${n}</option>`).join("");$("orderteam").value="engineering";
$("team").innerHTML=TEAMS.map(([i,n])=>`<div class="stage"><h3>${n}</h3><p>${ROLE[i]}</p></div>`).join("");
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
async function save(btn,fn,ok){if(!db)return say("No connection to the data. Reload the page.");if(btn)btn.disabled=true;try{await fn();say(ok)}catch(e){say("Couldn't save. Try again.")}finally{if(btn)btn.disabled=false}}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const s=b.dataset;
 if("team" in s)pick(s.team);if(b.id==="whole")pick(null);
 if(s.ask){$("orderteam").value=s.ask;location.hash="orders";$("ordertext").focus()}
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
setInterval(draw,60000);addEventListener("hashchange",()=>{say("");route();scrollTo(0,0)});route();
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
