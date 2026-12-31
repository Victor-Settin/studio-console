{
if(top!==self)throw new Error("framed");
const API=supabase.createClient("https://ajdedfyamijqyosbkxbe.supabase.co","sb_publishable_DIw7NCtAZwHYf8ZkjBqkUg_ZW8lzRaf",{auth:{flowType:"implicit"}});
const PIPE=[{"id": "market", "name": "Ideia e mercado", "items": [["rivals", "Estudo dos concorrentes"], ["audience", "Público e problema definidos"], ["demand", "Sinal real de demanda"], ["unique", "Diferente dos nossos outros apps"]]}, {"id": "product", "name": "Produto e preço", "items": [["vision", "Visão e funções da primeira versão"], ["price", "Modelo de assinatura e preço"], ["name", "Nome final"], ["go", "Aprovação para construir"]]}, {"id": "design", "name": "Design", "items": [["system", "Cores, fontes e espaçamentos"], ["screens", "Todas as telas e estados"], ["proto", "Protótipo clicável"], ["designok", "Aprovação do design"]]}, {"id": "base", "name": "Base técnica", "items": [["repo", "Repositório e memória do projeto"], ["kit", "Componentes do kit comum"], ["auth", "Login"], ["db", "Banco com acesso testado por papel"], ["ci", "Verificações automáticas"], ["monitor", "Registro de erros e métricas"], ["prod", "Ambiente de produção"]]}, {"id": "build", "name": "Construção", "items": [["core", "Funções principais"], ["states", "Funciona sem internet e em caso de erro"], ["push", "Notificações"], ["i18n", "Idiomas"], ["billing", "Assinatura funcionando"]]}, {"id": "test", "name": "Testes e beta", "items": [["auto", "Testes automáticos passando"], ["tf", "TestFlight conferido no iPhone"], ["a11y", "Acessibilidade e desempenho medidos"], ["security", "Revisão de segurança"], ["beta", "Beta com pessoas reais"]]}, {"id": "store", "name": "Loja e lançamento", "items": [["listing", "Texto da loja"], ["shots", "Imagens da loja"], ["privacy", "Privacidade e termos"], ["legalok", "Aprovação dos textos legais"], ["accounts", "Contas, contratos e dados bancários"], ["domain", "Domínio e site"], ["submit", "Envio à App Store"]]}, {"id": "grow", "name": "Crescimento", "items": [["social", "Redes sociais no ar"], ["organic", "Conteúdo e busca na loja"], ["retention", "Retenção e conversão medidas"], ["paid", "Anúncios pagos ou agência"], ["expand", "Android e novos mercados"]]}];
const ROLE={director:"Escolhe a ordem do trabalho e confere o resultado.",market:"Estuda concorrentes, demanda e nomes.",design:"Desenha telas, fluxos e textos.",engineering:"Constrói as funções do app.",security:"Cuida do banco, dos acessos e da privacidade.",qa:"Revisa cada mudança antes de entrar no projeto.",release:"Envia ao GitHub e prepara a loja.",growth:"Planeja receita, conteúdo e métricas."};
const LBL={done:"Pronto",doing:"Em andamento",todo:"A fazer",victor:"Com você",new:"Na fila",failed:"Falhou",planned:"Planejado",checking:"Conferindo",held:"Claude vai revisar"};
const $=i=>document.getElementById(i),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const D={apps:null,decisions:null,orders:null,log:null,review:null};let db=null,cfg={},shown="",office=null,picked=null,busy={};
const st=(a,i)=>LBL[a.status?.[i]]?a.status[i]:"todo";
const count=(a,s)=>s.items.filter(([i])=>st(a,i)==="done").length;
const total=PIPE.reduce((n,s)=>n+s.items.length,0);
const ready=a=>PIPE.reduce((n,s)=>n+count(a,s),0);
const stage=a=>PIPE.find(s=>s.id===a.stage)||PIPE[0];
const when=t=>t?new Date(t).toLocaleString("pt-BR",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"";
const appName=id=>D.apps?.find(a=>a.id===id)?.name||(id==="studio"?"Empresa":id);
const say=t=>{$("msg").textContent=t;$("msg").hidden=!t};
const track=a=>`<div class="track" role="img" aria-label="${ready(a)} de ${total} itens prontos">${PIPE.map(s=>`<span title="${esc(s.name)}"><i style="width:${count(a,s)/s.items.length*100}%"></i></span>`).join("")}</div>`;
const gh=l=>/^https:\/\/github\.com\//.test(l||"")?`<p><a href="${esc(l)}" rel="noopener" style="color:var(--teal)">Ver a mudança no GitHub</a></p>`:"";
const byNew=l=>[...(l||[])].sort((a,b)=>(b.at||0)-(a.at||0));
function draw(){
 const apps=D.apps||[],open=(D.decisions||[]).filter(d=>d.status==="open");
 if(D.apps)$("sum").textContent=`${apps.length} ${apps.length===1?"app":"apps"}. ${open.length?`${open.length} ${open.length===1?"decisão espera":"decisões esperam"} você.`:"Nenhuma decisão espera você."}`;
 const rev=byNew(D.review),un=rev.filter(x=>!x.seen);$("navrev").textContent=un.length?`Revisar (${un.length})`:"Revisar";$("allseen").hidden=!un.length;
 $("revlist").innerHTML=[...un,...rev.filter(x=>x.seen)].map(x=>`<article class="card"><p class="small dim">${esc(appName(x.app))}, ${when(x.at)}${x.seen?", visto":""}</p><h3>${esc(x.title)}</h3><p>${esc(x.why)}</p>${x.undo?`<p class="small dim">Para voltar atrás: ${esc(x.undo)}</p>`:""}${gh(x.link)}<div class="row">${x.seen?"":`<button class="main" data-seen="${esc(x.id)}">Visto</button>`}<button data-change="${esc(x.id)}">Quero mudar</button></div></article>`).join("")||(D.review?"<p>Nada para revisar.</p>":"");
 $("navdec").textContent=open.length?`Decisões (${open.length})`:"Decisões";
 $("applist").innerHTML=apps.map(a=>`<article class="app"><div class="row between"><h2>${esc(a.name)}</h2><span>${ready(a)} de ${total} itens prontos</span></div>${track(a)}<p><strong>Etapa ${PIPE.indexOf(stage(a))+1} de 8: ${esc(stage(a).name)}.</strong> ${esc(a.now)}</p><div class="next"><strong>Próximo passo</strong><br>${esc(a.next)}</div><div><a class="btn" style="display:inline-block;text-decoration:none" href="#app-${esc(a.id)}">Ver todas as etapas</a></div></article>`).join("")||(D.apps?`<p>Nenhum app ainda. Comece em <a href="#novo">Novo app</a>.</p>`:"");
 $("declist").innerHTML=open.map(d=>`<article class="card"><p class="small dim">${esc(appName(d.app))}</p><h3>${esc(d.title)}</h3><p>${esc(d.why)}</p><div class="row">${(d.options||[]).map((o,i)=>`<button data-dec="${esc(d.id)}" data-i="${i}" class="${i===d.rec?"main":""}">${esc(o)}${i===d.rec?" (recomendado)":""}</button>`).join("")}<button data-other="${esc(d.id)}">Responder com texto</button></div></article>`).join("")||(D.decisions?"<p>Tudo respondido.</p>":"");
 const ans=byNew((D.decisions||[]).filter(d=>d.status!=="open"));
 if(ans.length)$("declist").innerHTML+=`<h3 style="margin-top:24px">Respondidas</h3>`+ans.map(d=>`<article class="card"><div class="row between"><p>${esc(d.title)}<br><strong>${esc(d.answer)}</strong></p><button data-undo="${esc(d.id)}">Mudar resposta</button></div></article>`).join("");
 $("orderlist").innerHTML=[...byNew((D.orders||[]).filter(o=>o.status!=="planned")),...(D.orders||[]).filter(o=>o.status==="planned").sort((a,b)=>a.at-b.at)].map(o=>`<article class="card"><div class="row between"><span class="small dim">${esc(appName(o.app))}, ${when(o.at)}</span><span class="st ${esc(o.status)}">${LBL[o.status]||esc(o.status)}</span></div>${o.title?`<h3>${esc(o.title)}</h3><details><summary class="small dim">Instruções completas</summary><p style="white-space:pre-wrap">${esc(o.text)}</p></details>`:`<p style="white-space:pre-wrap">${esc(o.text)}</p>`}${o.result?`<p class="next">${esc(o.result)}</p>`:""}${gh(o.link)}${["new","planned"].includes(o.status)?`<div><button data-cancel="${esc(o.id)}">Tirar da fila</button></div>`:""}</article>`).join("");
 $("loglist").innerHTML=byNew(D.log).map(l=>`<article class="card"><p class="small dim">${esc(appName(l.app))}, ${when(l.at)}</p><p>${esc(l.text)}</p></article>`).join("");
 const on=cfg.worker==="on",late=Date.now()-(cfg.seen||0)>24e5,job=(D.orders||[]).find(o=>o.id===cfg.doing);
 $("live").hidden=!on;$("pause").textContent=cfg.paused?"Continuar":"Pausar";
 $("livetext").textContent=cfg.paused?(job?"Pausado. Ele termina o pedido atual e não começa outro.":"Trabalho pausado."):late?`Sem sinal do Mac desde ${when(cfg.seen)||"o início"}. Confira se ele está ligado e com internet.`:job?`Trabalhando agora: ${name(job)}`:`Ligado, esperando pedidos. Última visita: ${when(cfg.seen)}.`;
 $("worker").textContent=on?"O Claude lê esta fila a cada 2 minutos, com o Mac ligado, e faz um pedido por vez. Os seus passam na frente dos planejados.":"O trabalhador automático está desligado. O Claude lê esta fila quando você abre uma sessão.";
 const sel=$("orderapp"),v=sel.value,h=apps.map(a=>`<option value="${esc(a.id)}">${esc(a.name)}</option>`).join("")+`<option value="studio">Empresa</option>`;
 if(sel.dataset.h!==h){sel.innerHTML=h;sel.dataset.h=h;sel.value=sel.dataset.t?v:apps[0]?.id||"studio"}
 busy={};
 if(on&&!late){
  if(job)busy[cfg.team||job.team||"engineering"]={text:cfg.step||"Trabalhando",job};
  const wait=(D.orders||[]).find(o=>o.status==="checking");if(wait&&!busy.release)busy.release={text:"Esperando o GitHub",waiting:true,job:wait};
 }
 paint();route();
}
const TEAMS=[["director","Diretoria"],["market","Mercado"],["design","Design"],["engineering","Engenharia"],["security","Dados e segurança"],["qa","Testes"],["release","Lançamento"],["growth","Crescimento"]];
const name=o=>o.title||(o.text.length>110?o.text.slice(0,108)+"…":o.text);
const teamOf=o=>o.team||"engineering";
function paint(){
 office?.update(busy);
 $("sectors").innerHTML=TEAMS.map(([id,n])=>{const q=(D.orders||[]).filter(o=>["new","planned"].includes(o.status)&&(id==="director"||teamOf(o)===id)).length;return `<button data-team="${id}" class="${busy[id]?"on":""}" aria-pressed="${picked===id}">${n}<small>${busy[id]?esc(busy[id].text):q?`Sem tarefa agora, ${q} na fila`:"Sem tarefa agora"}</small></button>`}).join("");
 $("sector").hidden=!picked;if(!picked)return;
 const n=TEAMS.find(t=>t[0]===picked)[1],mine=(D.orders||[]).filter(o=>picked==="director"?o.status==="planned"||o.status==="new":teamOf(o)===picked),b=busy[picked];
 $("sector").innerHTML=`<div class="row between"><h2>${n}</h2><button data-team="">Fechar</button></div><p>${ROLE[picked]}</p>${b?`<p><strong>Agora: ${esc(b.text)}</strong><br>${esc(name(b.job))}</p>`:"<p><strong>Sem tarefa agora.</strong></p>"}${mine.length?`<ul>${mine.sort((a,b)=>a.at-b.at).slice(0,8).map(o=>`<li><span>${esc(name(o))}</span><span class="st ${esc(o.status)}">${LBL[o.status]||""}</span></li>`).join("")}</ul>`:""}${picked==="director"?"":`<div><button class="main" data-ask="${picked}">Pedir algo a este setor</button></div>`}`;
}
function showOffice(){
 if(office||!db||!D.orders||$("v-empresa").hidden)return;
 try{office=createOffice($("office"),{reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,onPick:pick});office.update(busy)}
 catch(e){office={update(){},view(){}};$("office").hidden=true;say("Este aparelho não consegue mostrar o 3D. Os setores estão na lista abaixo.")}
}
function pick(id){picked=id||null;office?.view(picked);paint();if(picked)$("sector").scrollIntoView({block:"nearest",behavior:"smooth"})}
function route(){
 const h=location.hash.slice(1)||"empresa",id=h.startsWith("app-")?h.slice(4):null,view=!db?"login":id?"detail":["empresa","apps","decisoes","revisar","pedidos","novo","equipe","historico"].includes(h)?h:"empresa";
 document.querySelectorAll("main>section").forEach(s=>s.hidden=s.id!=="v-"+view);
 document.querySelectorAll("nav a").forEach(a=>a.getAttribute("href")==="#"+(id?"apps":view)?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 if(view==="empresa")showOffice();
 if(!id)return;const a=D.apps?.find(x=>x.id===id);
 $("v-detail").innerHTML=!a?`<p>${D.apps?"App não encontrado.":"Carregando…"}</p>`:`<div class="row between"><h2>${esc(a.name)}</h2><span>${ready(a)} de ${total} itens prontos</span></div>${track(a)}<p>${esc(a.about)}</p><div class="next"><strong>Próximo passo</strong><br>${esc(a.next)}</div>${/^https:\/\//.test(a.repo||"")?`<p><a href="${esc(a.repo)}" style="color:var(--teal)">Código no GitHub</a></p>`:""}<div>${PIPE.map((s,n)=>`<div class="stage"><div><h3>${n+1}. ${esc(s.name)}</h3><p class="small dim">${count(a,s)} de ${s.items.length} prontos${s.id===a.stage?". <span class='hot'>Estamos aqui</span>":""}</p></div><ul>${s.items.map(([i,t])=>`<li><span>${esc(t)}</span><span class="st ${st(a,i)}">${LBL[st(a,i)]}</span>${a.notes?.[i]?`<small>${esc(a.notes[i])}</small>`:""}</li>`).join("")}</ul></div>`).join("")}</div>`;
}
$("orderteam").innerHTML=TEAMS.slice(1).map(([i,n])=>`<option value="${i}">${n}</option>`).join("");$("orderteam").value="engineering";
$("team").innerHTML=TEAMS.map(([i,n])=>`<div class="stage"><h3>${n}</h3><p>${ROLE[i]}</p></div>`).join("");
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
async function save(btn,fn,ok){if(!db)return say("Sem conexão com os dados. Recarregue a página.");if(btn)btn.disabled=true;try{await fn();say(ok)}catch(e){say("Não foi possível salvar. Tente de novo.")}finally{if(btn)btn.disabled=false}}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const s=b.dataset;
 if("team" in s)pick(s.team);if(b.id==="whole")pick(null);
 if(s.ask){$("orderteam").value=s.ask;location.hash="pedidos";$("ordertext").focus()}
 if(s.seen)save(b,()=>db.doc("review/"+s.seen).update({seen:true}),"Marcado como visto.");
 if(b.id==="allseen")save(b,()=>Promise.all(D.review.filter(x=>!x.seen).map(x=>db.doc("review/"+x.id).update({seen:true}))),"Tudo marcado como visto.");
 if(b.id==="signout")API.auth.signOut().then(()=>location.reload());
 if(s.change){const x=D.review.find(y=>y.id===s.change);$("orderapp").value=x.app;$("orderapp").dataset.t=1;$("ordertext").value=`Sobre "${x.title}": `;location.hash="pedidos";$("ordertext").focus()}
 if(s.dec){const d=D.decisions.find(x=>x.id===s.dec);save(b,()=>db.doc("decisions/"+d.id).update({status:"answered",answer:d.options[+s.i],at:Date.now()}),"Resposta salva.")}
 if(b.id==="pause")save(b,()=>db.doc("config/studio").update({paused:!cfg.paused}),cfg.paused?"Trabalho retomado.":"Trabalho pausado.");
 if(s.undo)save(b,()=>db.doc("decisions/"+s.undo).update({status:"open",answer:""}),"Decisão reaberta.");
 if(s.cancel)save(b,()=>db.doc("orders/"+s.cancel).delete(),"Pedido cancelado.");
 if(s.other){const d=D.decisions.find(x=>x.id===s.other);$("orderapp").value=d.app;$("orderapp").dataset.t=1;$("ordertext").value=`Sobre "${d.title}": `;location.hash="pedidos";$("ordertext").focus()}
});
$("orderapp").addEventListener("change",e=>e.target.dataset.t=1);
$("orderform").addEventListener("submit",e=>{e.preventDefault();const text=$("ordertext").value.trim();if(!text)return;save(e.submitter,async()=>{await db.doc("orders/"+uid()).set({app:$("orderapp").value,team:$("orderteam").value,text,status:"new",at:Date.now()});$("ordertext").value=""},"Pedido na fila.")});
$("newform").addEventListener("submit",e=>{e.preventDefault();const name=$("newname").value.trim(),idea=$("newidea").value.trim(),who=$("newwho").value.trim();if(!name||!idea)return;save(e.submitter,async()=>{const id=uid();await db.doc("apps/"+id).set({name,about:idea+(who?` Para: ${who}.`:""),stage:"market",now:"Ideia registrada.",next:"Claude estuda concorrentes e demanda e traz uma recomendação.",status:{},notes:{},at:Date.now()});await db.doc("orders/"+uid()).set({app:id,text:`Estudar a ideia "${name}" (etapa 1): ${idea}`,status:"new",at:Date.now()});e.target.reset();location.hash="app-"+id},"App criado.")});
setInterval(draw,60000);addEventListener("hashchange",()=>{say("");route();scrollTo(0,0)});route();
const must=({error,data})=>{if(error)throw error;return data};
const store={doc:p=>{const [kind,id]=p.split("/");const put=d=>API.rpc("doc_merge",{k:kind,i:id,d}).then(must).then(load);return{set:put,update:put,delete:()=>API.from("docs").delete().eq("kind",kind).eq("id",id).then(must).then(load)}}};
async function load(){
 const rows=must(await API.from("docs").select("kind,id,data").order("updated_at",{ascending:false}).limit(1000)),s=JSON.stringify(rows);
 if(s===shown)return;shown=s;
 for(const k of Object.keys(D))D[k]=rows.filter(r=>r.kind===k).map(r=>({...r.data,id:r.id}));
 cfg=rows.find(r=>r.kind==="config")?.data||{};draw();
}
const refresh=()=>db&&document.visibilityState==="visible"&&load().catch(()=>say("Sem conexão com os dados. Vou tentar de novo."));
function enter(session){
 const was=db;db=session?store:null;document.querySelector("nav").hidden=!db;document.body.classList.toggle("in",!!db);
 if(db&&!was){$("sum").textContent="Carregando os dados…";refresh();if(!/^#[a-z]/.test(location.hash)||location.hash.includes("="))history.replaceState(null,"",location.pathname+"#empresa")}
 route();scrollTo(0,0);
}
$("loginform").addEventListener("submit",async e=>{e.preventDefault();const b=e.submitter;if(b)b.disabled=true;const {error}=await API.auth.signInWithOtp({email:$("email").value.trim(),options:{emailRedirectTo:location.origin+location.pathname}});if(b)b.disabled=false;say(error?(error.status===429?"Muitos pedidos de link. Espere alguns minutos e tente de novo.":"Não foi possível enviar o link. Confira o e-mail e tente de novo."):"Link enviado. Confira o seu e-mail, também no spam.")});
API.auth.onAuthStateChange((_,session)=>setTimeout(()=>enter(session),0));
setInterval(refresh,8000);addEventListener("visibilitychange",refresh);
}
