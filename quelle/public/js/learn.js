import{TOPICS as A,TOPIC_BY_ID as w,STAND as H}from"./data/topics.js";import{QUESTIONS as E,QUESTION_BY_ID as F,TYPE_LABEL as C,LEVEL_LABEL as R}from"./data/questions.js";import*as b from"./store.js";import{icon as o,esc as l,shuffle as T,LETTERS as I,ring as W,bar as x,toast as S,confirmDialog as D,fmtDate as z}from"./ui.js";export const hy=s=>l(s).replace(/([a-zäöü])(versicherung)/g,"$1&shy;$2");const k=s=>`--tc:${s.color};--ts:${s.soft}`;export function renderLearnHub(s){const n=b.overall();s.innerHTML=`
    <div class="section-head"><div><h1>Lernen</h1>
      <p class="muted" style="margin:0">Wähle ein Thema, lies die Zusammenfassung und übe mit passenden Fragen.</p></div></div>
    <div class="grid grid-3">
      <a class="reco" href="#/fortschritt" style="text-decoration:none;color:inherit">
        <span class="ri">${o("bars")}</span><p>Mein Lernfortschritt<br><span class="muted small">${n.coverage} % bearbeitet${n.knowledge!=null?` · Wissensstand ${n.knowledge} %`:""}</span></p></a>
      <a class="reco" href="#/fehler" style="text-decoration:none;color:inherit;--ts:var(--bad-bg);--tc:var(--bad)">
        <span class="ri">${o("repeat")}</span><p>Falsch beantwortete Fragen<br><span class="muted small">${n.wrongCount?n.wrongCount+" zum Wiederholen":"Aktuell keine"}</span></p></a>
      <a class="reco" href="#/ueben/mix" style="text-decoration:none;color:inherit;--ts:#E6F6F4;--tc:#0D9488">
        <span class="ri">${o("target")}</span><p>Prüfungstraining<br><span class="muted small">18 gemischte Fragen aus allen Themen</span></p></a>
    </div>
    <div class="section"><div class="section-head"><h2>Die sechs Themen</h2><span class="badge badge-gray">${l(H)}</span></div>
    <div class="grid grid-3">${n.stats.map(t=>topicCard(w[t.topicId],t)).join("")}</div></div>`}export function topicCard(s,n){return`<a class="topic-card" href="#/lernen/${s.id}" style="${k(s)}">
    <div class="topic-head"><span class="topic-icon">${o(s.icon)}</span>
      <div style="flex:1;min-width:0"><h3>${hy(s.title)}</h3><p class="tagline">${l(s.tagline)}</p></div>
      ${W(n.coverage,s.color)}</div>
    <div class="topic-meta"><span>${n.seen}/${n.total} Fragen bearbeitet</span>
      <span class="badge ${n.level.cls}">${l(n.level.label)}</span></div>
  </a>`}const M=[["zusammenfassung","Zusammenfassung"],["begriffe","Begriffe"],["beispiele","Beispiele & Zusammenhänge"],["ueben","Üben"],["zuordnen","Zuordnen"]];export function renderTopic(s,{id:n,tab:t}){const r=w[n];if(!r){s.innerHTML=notFound();return}t=M.some(([a])=>a===t)?t:"zusammenfassung";const i=b.topicStats(n);s.innerHTML=`
    <a class="crumb" href="#/lernen">${o("arrowLeft")} Alle Themen</a>
    <div class="topic-hero" style="${k(r)}">
      <div class="row" style="flex-wrap:nowrap">
        <span class="topic-icon">${o(r.icon)}</span>
        <div style="flex:1;min-width:0">
          <div class="row" style="gap:8px;margin-bottom:6px"><span class="badge" style="background:#fff;color:${r.color}">${l(r.law)}</span>
          <span class="badge ${i.level.cls}">${l(i.level.label)}</span></div>
          <h1>${hy(r.fullTitle)}</h1><p class="muted" style="margin:4px 0 0">${l(r.tagline)}</p>
        </div>
      </div>
      <div style="margin-top:14px">${x(i.coverage,r.color)}<div class="small muted" style="margin-top:6px">Bearbeitet: ${i.coverage} % · ${i.seen} von ${i.total} Fragen${i.read?" · Zusammenfassung gelesen":""}${i.matched?" · Zuordnung geschafft":""}</div></div>
    </div>
    <div class="tabs" role="tablist">${M.map(([a,u])=>`<button role="tab" aria-selected="${a===t}" data-tab="${a}">${u}</button>`).join("")}</div>
    <div id="tabpanel" style="${k(r)}"></div>`,s.querySelector(".tabs").addEventListener("click",a=>{const u=a.target.closest("[data-tab]");u&&location.replace(`#/lernen/${n}/${u.dataset.tab}`)});const e=s.querySelector("#tabpanel");({zusammenfassung:O,begriffe:P,beispiele:Z,ueben:N,zuordnen:B})[t](e,r,i),s.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest",inline:"center"})}function O(s,n,t){s.innerHTML=`
    <div class="card"><p style="font-size:1.08rem;margin:0">${l(n.intro)}</p></div>
    <div class="section facts">${n.facts.map(([r,i])=>`<div class="fact"><span>${l(r)}</span><b>${l(i)}</b></div>`).join("")}</div>
    <div class="section grid grid-2">${n.sections.map(r=>`
      <div class="card summary-section"><h3>${l(r.title)}</h3>
      <ul class="points">${r.points.map(i=>`<li>${l(i)}</li>`).join("")}</ul></div>`).join("")}</div>
    <div class="section card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:space-between">
      <div><h3 style="margin:0">${t.read?"Zusammenfassung gelesen":"Fertig gelesen?"}</h3>
      <p class="muted" style="margin:0">Teste jetzt, ob du die Inhalte verstanden hast.</p></div>
      <button class="btn btn-primary btn-lg" id="readDone">${o("check")} Gelesen – jetzt üben</button>
    </div>`,s.querySelector("#readDone").addEventListener("click",()=>{b.markRead(n.id),location.hash=`#/ueben/${n.id}`})}function P(s,n){s.innerHTML=`
    <p class="muted">Tippe auf eine Karte, um die Erklärung zu sehen.</p>
    <div class="flip-grid">${n.glossary.map(t=>`
      <button class="flip" aria-pressed="false" aria-label="${l(t.term)}: Erklärung anzeigen">
        <div class="flip-inner"><div class="flip-face front"><b>${l(t.term)}</b><small>Antippen zum Umdrehen</small></div>
        <div class="flip-face back">${l(t.def)}</div></div></button>`).join("")}</div>`,s.addEventListener("click",t=>{const r=t.target.closest(".flip");r&&r.setAttribute("aria-pressed",r.getAttribute("aria-pressed")==="true"?"false":"true")})}function Z(s,n){s.innerHTML=`
    <h2>Beispiele aus Alltag und Beruf</h2>
    <div class="grid grid-3">${n.examples.map(t=>`<div class="example"><h4>${o("bulb")} ${l(t.title)}</h4><p style="margin:0">${l(t.text)}</p></div>`).join("")}</div>
    <div class="section card summary-section"><h3>Wichtige Zusammenhänge</h3>
      <ul class="points">${n.connections.map(t=>`<li>${l(t)}</li>`).join("")}</ul></div>`}function N(s,n,t){const r=b.load(),i=E.filter(e=>e.topic===n.id);s.innerHTML=`
    <div class="grid grid-2">
      <div class="card stack">
        <h3>Übungsrunde</h3>
        <p class="muted" style="margin:0">Die App wählt zuerst Fragen aus, die du noch nicht bearbeitet oder falsch beantwortet hast.</p>
        <a class="btn btn-primary btn-lg btn-block" href="#/ueben/${n.id}">${o("play")} 8 Fragen üben</a>
        <a class="btn btn-secondary btn-block" href="#/ueben/${n.id}-alle">${o("list")} Alle ${i.length} Fragen des Themas</a>
        ${t.wrongOpen?`<a class="btn btn-danger btn-block" href="#/ueben/fehler-${n.id}">${o("repeat")} ${t.wrongOpen} falsch beantwortete wiederholen</a>`:""}
      </div>
      <div class="card">
        <h3>Dein Stand in diesem Thema</h3>
        <div class="stack">
          <div><div class="row spread small"><b>Bearbeitungsfortschritt</b><span>${t.coverage} %</span></div>${x(t.coverage,n.color)}</div>
          <div><div class="row spread small"><b>Wissensstand</b><span>${t.knowledge==null?"–":t.knowledge+" %"}</span></div>${x(t.knowledge??0,"#16A34A")}</div>
          ${t.knowledge!=null&&!t.reliable?`<div class="notice warn">${o("info")}<span>Bisher hast du erst ${t.seen} verschiedene Fragen beantwortet. Die Einschätzung ist noch nicht zuverlässig – ab ${b.MIN_RELIABLE} Fragen wird sie aussagekräftiger.</span></div>`:""}
        </div>
      </div>
    </div>
    <div class="section card"><h3>Fragen in diesem Thema</h3>
      <div class="stack">${i.map(e=>{const u=r.q[e.id]?r.wrong[e.id]?["badge-bad","zuletzt falsch"]:["badge-ok","zuletzt richtig"]:["badge-gray","offen"];return`<div class="row spread" style="flex-wrap:nowrap;align-items:flex-start"><span style="min-width:0">${l(e.q)}</span><span class="badge ${u[0]}">${u[1]}</span></div>`}).join('<hr class="sep" style="margin:4px 0">')}</div></div>`}function B(s,n){const t=T(n.glossary).slice(0,5),r=T(t.map((g,h)=>({i:h,text:g.term}))),i=T(t.map((g,h)=>({i:h,text:g.def})));let e=null,a=0,u=0;s.innerHTML=`
    <div class="row spread" style="margin-bottom:12px"><p class="muted" style="margin:0">Tippe zuerst auf einen Begriff und dann auf die passende Erklärung.</p>
      <span class="badge badge-gray" id="mstat">0 / ${t.length} · Fehler: 0</span></div>
    <div class="match-board">
      <div class="match-col">${r.map(g=>`<button class="match-item term" data-term="${g.i}">${l(g.text)}</button>`).join("")}</div>
      <div class="match-col">${i.map(g=>`<button class="match-item" data-def="${g.i}">${l(g.text)}</button>`).join("")}</div>
    </div>
    <div id="mdone"></div>`;const m=s.querySelector("#mstat");s.querySelector(".match-board").addEventListener("click",g=>{const h=g.target.closest(".match-item");if(!(!h||h.classList.contains("done"))){if(h.dataset.term!=null){s.querySelectorAll(".term.sel").forEach(p=>p.classList.remove("sel")),h.classList.add("sel"),e=h;return}if(!e){S("Wähle zuerst einen Begriff aus.");return}h.dataset.def===e.dataset.term?(h.classList.add("done"),e.classList.remove("sel"),e.classList.add("done"),h.disabled=!0,e.disabled=!0,e=null,u++):(a++,h.classList.remove("err"),h.offsetWidth,h.classList.add("err")),m.textContent=`${u} / ${t.length} · Fehler: ${a}`,u===t.length&&(b.markMatched(n.id),s.querySelector("#mdone").innerHTML=`<div class="feedback ok" style="margin-top:16px"><h3>${o("checkCircle")} Geschafft!</h3>
        <p>${a===0?"Alles fehlerfrei zugeordnet. Stark!":`Alle Begriffe zugeordnet – mit ${a} ${a===1?"Fehlversuch":"Fehlversuchen"}.`}</p>
        <div class="q-actions"><button class="btn btn-secondary" id="again">${o("repeat")} Neue Begriffe</button>
        <a class="btn btn-primary" href="#/ueben/${n.id}">${o("play")} Übungsfragen</a></div></div>`,s.querySelector("#again").addEventListener("click",()=>B(s,n)))}})}function _(s){const n=b.load();if(s==="mix")return{title:"Prüfungstraining",kind:"mix",topic:"",questions:A.flatMap(a=>b.pickPractice(E.filter(u=>u.topic===a.id),3,n))};if(s==="fehler"||s.startsWith("fehler-")){const a=s.split("-")[1],u=Object.keys(n.wrong).map(m=>F[m]).filter(m=>m&&(!a||m.topic===a));return{title:a?`Fehler wiederholen: ${w[a]?.title??""}`:"Falsch beantwortete Fragen",kind:"fehler",topic:a||"",questions:u}}const[t,r]=s.split("-"),i=w[t];if(!i)return null;const e=E.filter(a=>a.topic===t);return{title:i.fullTitle,kind:"topic",topic:t,questions:r==="alle"?e:b.pickPractice(e,8,n)}}export function renderPractice(s,{scope:n}){const t=_(n);if(!t){s.innerHTML=notFound();return}if(!t.questions.length){s.innerHTML=`<div class="q-wrap"><div class="card empty">${o("checkCircle")}
      <h2>Nichts zu wiederholen</h2><p>Du hast aktuell keine falsch beantworteten Fragen in diesem Bereich.</p>
      <a class="btn btn-primary" href="#/lernen">Zu den Themen</a></div></div>`;return}document.body.classList.add("immersive");const r=T(t.questions).map(c=>({q:c,order:c.type==="tf"?c.options.map((v,f)=>f):T(c.options.map((v,f)=>f))})),i=[];let e=0,a=!1;const u=()=>{a=!1;const{q:c,order:v}=r[e],f=w[c.topic];s.innerHTML=`<div class="q-wrap" style="${k(f)}">
      <div class="q-top"><a class="icon-btn" href="${t.topic?"#/lernen/"+t.topic+"/ueben":"#/lernen"}" aria-label="Übung beenden">${o("x")}</a>
        ${x(e/r.length*100,f.color)}<b class="small">${e+1}/${r.length}</b></div>
      <div class="q-card">
        <div class="q-meta"><span class="badge" style="background:${f.soft};color:${f.color}">${l(f.title)}</span>
          <span class="badge badge-gray">${l(C[c.type])}</span><span class="badge badge-gray">${l(R[c.level])}</span></div>
        <p class="q-text">${l(c.q)}</p>
        <div class="answers ${c.type==="tf"?"tf":""}">${v.map((y,d)=>`
          <button class="answer" data-pos="${d}"><span class="key">${c.type==="tf"?y===0?"W":"F":I[d]}</span><span>${l(c.options[y])}</span></button>`).join("")}</div>
        <div id="fb" aria-live="polite"></div>
      </div></div>`,s.querySelector(".answers").addEventListener("click",y=>{const d=y.target.closest(".answer");d&&m(Number(d.dataset.pos))})},m=c=>{if(a)return;a=!0;const{q:v,order:f}=r[e],y=f.indexOf(v.answer),d=c===y;i.push({id:v.id,correct:d,chosen:v.options[f[c]]}),b.recordAnswer(v.id,d),s.querySelectorAll(".answer").forEach((L,j)=>{L.disabled=!0,j===y?(L.classList.add("correct"),L.insertAdjacentHTML("beforeend",o("checkCircle","mark"))):j===c?(L.classList.add("wrong"),L.insertAdjacentHTML("beforeend",o("xCircle","mark"))):L.classList.add("dim")}),s.querySelector(".q-card").classList.add(d?"pop":"shake");const $=e===r.length-1;s.querySelector("#fb").innerHTML=`<div class="feedback ${d?"ok":"bad"}">
      <h3>${o(d?"checkCircle":"xCircle")} ${d?"Richtig!":"Leider falsch."}</h3>
      ${d?"":`<p class="solution">Richtige Antwort: ${l(v.options[v.answer])}</p>`}
      <p>${l(v.explanation)}</p></div>
      <div class="q-actions"><button class="btn btn-primary btn-lg" id="nextBtn">${$?"Auswertung anzeigen":"Nächste Frage"} ${o("arrowRight")}</button></div>`;const q=s.querySelector("#nextBtn");q.addEventListener("click",g),q.focus({preventScroll:!0}),s.querySelector("#fb").scrollIntoView({behavior:"smooth",block:"nearest"})},g=()=>{e<r.length-1?(e++,u(),window.scrollTo({top:0})):h()},h=()=>{document.body.classList.remove("immersive"),b.recordSession(t.kind,t.topic,i),G(s,t,i,n),window.scrollTo({top:0})},p=c=>{if(!s.isConnected)return document.removeEventListener("keydown",p);if(c.target.closest?.("input, textarea"))return;const v=c.key.toUpperCase();if(a)c.key==="Enter"&&(c.preventDefault(),g());else{const f=r[e].q.type==="tf"?{W:0,F:1,1:0,2:1}[v]:{A:0,B:1,C:2,D:3,1:0,2:1,3:2,4:3}[v];f!=null&&f<r[e].order.length&&m(f)}};return document.addEventListener("keydown",p),u(),()=>{document.removeEventListener("keydown",p),document.body.classList.remove("immersive")}}function G(s,n,t,r){const i=t.length,e=t.filter(p=>p.correct).length,a=Math.round(e/i*100),u={};for(const p of t){const c=F[p.id].topic;u[c]??={n:0,c:0},u[c].n++,p.correct&&u[c].c++}const m=Object.entries(u).filter(([,p])=>p.c/p.n<.7).map(([p])=>w[p]),g=a>=90?"Hervorragend!":a>=70?"Gut gemacht!":a>=50?"Ordentlich – da geht noch mehr!":"Dranbleiben lohnt sich!",h=t.filter(p=>!p.correct);s.innerHTML=`<div class="q-wrap">
    <div class="card result-hero">
      <span class="badge">${l(n.title)}</span>
      <div class="result-score">${e*100} Punkte</div>
      <h2 style="margin:0">${g}</h2>
      <div class="result-grid">
        <div class="stat"><b style="color:var(--ok)">${e}</b><span>richtig</span></div>
        <div class="stat"><b style="color:var(--bad)">${i-e}</b><span>falsch</span></div>
        <div class="stat"><b>${a} %</b><span>Quote</span></div>
      </div>
      <p class="small muted" style="margin:14px 0 0">Jede richtige Antwort zählt 100 Punkte – unabhängig vom Schwierigkeitsgrad.</p>
    </div>
    <div class="card"><h3>Ergebnisse nach Themen</h3><div class="stack">
      ${Object.entries(u).map(([p,c])=>{const v=w[p];return`<div><div class="row spread small"><b>${l(v.title)}</b><span>${c.c} von ${c.n} richtig</span></div>${x(c.c/c.n*100,v.color)}</div>`}).join("")}</div></div>
    ${m.length?`<div class="card"><h3>Das solltest du noch einmal bearbeiten</h3><div class="stack">${m.map(p=>`
      <div class="reco" style="${k(p)}"><span class="ri">${o(p.icon)}</span><p>Wiederhole das Thema „${l(p.title)}“: Lies die Zusammenfassung noch einmal und übe dann weiter.</p>
      <a class="btn btn-soft btn-sm" href="#/lernen/${p.id}">Zum Thema</a></div>`).join("")}</div></div>`:`<div class="notice ok">${o("checkCircle")}<span>In allen Themen dieser Runde hast du mindestens 70 % richtig beantwortet.</span></div>`}
    ${h.length?`<div class="card"><h3>Deine Fehler und die richtigen Lösungen</h3>${h.map(p=>{const c=F[p.id];return`<details class="solution-item"><summary>${o("xCircle")}<span>${l(c.q)}</span></summary>
        <div class="body"><p><b>Deine Antwort:</b> ${l(p.chosen)}<br><b>Richtig:</b> ${l(c.options[c.answer])}</p><p style="margin:0">${l(c.explanation)}</p></div></details>`}).join("")}</div>`:""}
    <div class="q-actions" style="justify-content:center">
      <a class="btn btn-secondary" href="#/fortschritt">${o("bars")} Mein Fortschritt</a>
      ${h.length?`<a class="btn btn-danger" href="#/fehler">${o("repeat")} Fehler wiederholen</a>`:""}
      <button class="btn btn-primary" id="again">${o("play")} Neue Runde</button>
    </div></div>`,s.querySelector("#again").addEventListener("click",()=>{const p=`#/ueben/${r}`;location.hash===p?window.dispatchEvent(new HashChangeEvent("hashchange")):location.hash=p})}export function renderMistakes(s){const n=b.load(),t=Object.keys(n.wrong).filter(i=>F[i]),r=A.map(i=>({t:i,qs:t.map(e=>F[e]).filter(e=>e.topic===i.id)})).filter(i=>i.qs.length);s.innerHTML=`
    <div class="section-head"><div><h1>Falsch beantwortete Fragen</h1>
    <p class="muted" style="margin:0">Hier landen alle Fragen, die du zuletzt falsch beantwortet hast. Beantwortest du sie richtig, verschwinden sie automatisch.</p></div>
    ${t.length?`<a class="btn btn-primary btn-lg" href="#/ueben/fehler">${o("repeat")} Alle ${t.length} wiederholen</a>`:""}</div>
    ${t.length?r.map(({t:i,qs:e})=>`<div class="card" style="${k(i)}">
      <div class="row spread"><div class="row"><span class="topic-icon" style="width:42px;height:42px">${o(i.icon)}</span><h3 style="margin:0">${l(i.title)}</h3></div>
      <a class="btn btn-soft btn-sm" href="#/ueben/fehler-${i.id}">${e.length} wiederholen</a></div>
      <ul class="points" style="margin-top:10px">${e.map(a=>`<li>${l(a.q)} <span class="small muted">· seit ${z(n.wrong[a.id])}</span></li>`).join("")}</ul></div>`).join(""):`<div class="card empty">${o("checkCircle")}<h2>Alles erledigt!</h2><p>Du hast aktuell keine falsch beantworteten Fragen.</p><a class="btn btn-primary" href="#/lernen">Weiterlernen</a></div>`}`}export function renderDashboard(s){const n=b.load(),t=b.overall(n),r=b.recommendations(n),i=e=>{if(e.trend==="none")return`<span class="trend flat small">${e.sessions?"noch zu wenige Runden":"–"}</span>`;const a={up:["up","verbessert"],down:["down","schwächer"],flat:["flat","gleichbleibend"]}[e.trend];return`<span class="trend ${e.trend}">${o(a[0])} ${a[1]}${e.trend!=="flat"?` (${e.trendDelta>0?"+":""}${e.trendDelta} %-Pkt.)`:""}</span>`};s.innerHTML=`
    <div class="section-head"><div><h1>Mein Lernfortschritt</h1>
      <p class="muted" style="margin:0">${n.name?`Hallo ${l(n.name)}! `:""}Deine Daten bleiben auf diesem Gerät und sind für niemanden sonst sichtbar.</p></div></div>
    <div class="stat-row">
      <div class="stat"><b>${t.attempts}</b><span>Antworten insgesamt</span></div>
      <div class="stat"><b style="color:var(--ok)">${t.correct}</b><span>davon richtig</span></div>
      <div class="stat"><b>${t.quote==null?"–":t.quote+" %"}</b><span>Quote richtiger Antworten</span></div>
      <div class="stat"><b>${t.answeredDistinct}/${E.length}</b><span>verschiedene Fragen bearbeitet</span></div>
      <div class="stat"><b>${t.startedTopics}/6</b><span>Themen begonnen</span></div>
    </div>

    <div class="section"><h2>Empfohlene nächste Schritte</h2><div class="stack">
      ${r.map(e=>{const a=w[e.topic];return`<div class="reco" ${a?`style="${k(a)}"`:""}>
        <span class="ri">${o(e.kind==="wrong"?"repeat":e.kind==="up"?"up":e.kind==="exam"?"target":a?a.icon:"sparkles")}</span>
        <p>${l(e.text)}</p><a class="btn btn-soft btn-sm" href="${e.href}">${l(e.cta)}</a></div>`}).join("")}
    </div></div>

    <div class="section"><div class="section-head"><h2>Fortschritt nach Themen</h2></div>
    <div class="table-wrap"><table class="progress-table">
      <thead><tr><th>Thema</th><th>Bearbeitungsfortschritt</th><th>Wissensstand</th><th>Einschätzung</th><th>Lernentwicklung</th></tr></thead>
      <tbody>${t.stats.map(e=>{const a=w[e.topicId];return`<tr style="${k(a)}">
        <td><a class="tname" href="#/lernen/${a.id}" style="color:inherit;text-decoration:none"><span class="dot"></span>${l(a.title)}</a>
          <div class="small muted">${e.seen}/${e.total} Fragen · ${e.attempts} Antworten</div></td>
        <td><div class="cellbar">${x(e.coverage,a.color,!0)}<b>${e.coverage} %</b></div></td>
        <td><div class="cellbar">${x(e.knowledge??0,"#16A34A",!0)}<b>${e.knowledge==null?"–":e.knowledge+" %"}</b></div></td>
        <td><span class="badge ${e.level.cls}">${l(e.level.label)}</span>${e.knowledge!=null&&!e.reliable?'<div class="small muted">vorläufig – noch wenige Fragen</div>':""}</td>
        <td>${i(e)}</td></tr>`}).join("")}</tbody></table></div>
    </div>

    <div class="section grid grid-2">
      <div class="card"><h3>Entwicklung über deine Lernsitzungen</h3>${U(n.sessions)}</div>
      <div class="card"><h3>So wird gerechnet</h3>
        <ul class="points" style="--tc:var(--primary)">
          <li><b>Bearbeitungsfortschritt:</b> Anteil der bearbeiteten Lerninhalte eines Themas – alle Übungsfragen, die Zusammenfassung und die Zuordnungsübung.</li>
          <li><b>Wissensstand:</b> Wie sicher du die bearbeiteten Fragen beantwortest. Pro Frage zählen die letzten drei Versuche, der neueste am stärksten.</li>
          <li><b>Einschätzung:</b> „Sehr sicher“ gibt es erst bei mindestens 85 % Wissensstand und 80 % bearbeiteten Fragen. Unter ${b.MIN_RELIABLE} Fragen ist die Einschätzung nur vorläufig.</li>
          <li><b>Lernentwicklung:</b> Vergleich deiner letzten zwei Übungsrunden eines Themas mit den Runden davor (ab drei Runden).</li>
        </ul></div>
    </div>

    <div class="section card"><h3>Daten verwalten</h3>
      <p class="muted">Dein Fortschritt wird nur in diesem Browser gespeichert${b.isStorageOk()?"":" – <b>achtung: Der Speicher ist in diesem Browser gesperrt (z. B. privater Modus). Der Fortschritt geht beim Schließen verloren.</b>"}. Um ihn auf ein anderes Gerät zu übertragen, lade eine Sicherungsdatei herunter und öffne sie dort.</p>
      <div class="row" style="align-items:flex-end">
        <div class="field" style="flex:1;min-width:200px"><label for="pname">Dein Vorname (optional, nur lokal)</label>
          <input class="input" id="pname" maxlength="30" value="${l(n.name)}" autocomplete="given-name"></div>
        <button class="btn btn-secondary" id="saveName">Speichern</button>
      </div>
      <div class="row" style="margin-top:14px">
        <button class="btn btn-secondary" id="exp">${o("download")} Sicherung herunterladen</button>
        <label class="btn btn-secondary" for="imp">${o("upload")} Sicherung laden</label>
        <input type="file" id="imp" accept="application/json,.json" class="sr-only">
        <button class="btn btn-danger" id="reset">${o("trash")} Fortschritt löschen</button>
      </div></div>`,s.querySelector("#saveName").addEventListener("click",()=>{b.setName(s.querySelector("#pname").value.trim()),S("Name gespeichert.","ok"),renderDashboard(s)}),s.querySelector("#exp").addEventListener("click",()=>{const e=new Blob([b.exportData()],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(e),a.download=`sv-challenge-fortschritt-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),1e3)}),s.querySelector("#imp").addEventListener("change",async e=>{const a=e.target.files[0];if(!a)return;if(a.size>2e6){S("Die Datei ist zu groß.","bad");return}if(!await D({title:"Sicherung laden?",text:"Der aktuelle Fortschritt auf diesem Gerät wird durch die Sicherung ersetzt.",ok:"Laden"}))return;const m=b.importData(await a.text());S(m.ok?"Sicherung geladen.":m.message,m.ok?"ok":"bad"),m.ok&&renderDashboard(s)}),s.querySelector("#reset").addEventListener("click",async()=>{await D({title:"Fortschritt löschen?",text:"Alle Antworten, Lernsitzungen und der Fehlerkorb werden auf diesem Gerät gelöscht. Das kann nicht rückgängig gemacht werden.",ok:"Endgültig löschen",danger:!0})&&(b.resetAll(),S("Fortschritt gelöscht."),renderDashboard(s))})}function U(s){const n=s.slice(-15);if(n.length<2)return`<div class="empty" style="padding:20px">${o("chart")}<p style="margin:0">Sobald du mindestens zwei Übungsrunden abgeschlossen hast, siehst du hier deine Entwicklung.</p></div>`;const t=560,r=220,i=36,e=12,a=14,u=30,m=d=>i+d*(t-i-e)/Math.max(1,n.length-1),g=d=>a+(1-d)*(r-a-u),h=n.map((d,$)=>[m($),g(d.c/d.n)]),p=h.map((d,$)=>($?"L":"M")+d[0].toFixed(1)+","+d[1].toFixed(1)).join(" "),c=`${p} L${h[h.length-1][0].toFixed(1)},${g(0)} L${h[0][0].toFixed(1)},${g(0)} Z`,v=[0,.25,.5,.75,1].map(d=>`<line x1="${i}" x2="${t-e}" y1="${g(d)}" y2="${g(d)}" stroke="#E5E8F0" stroke-dasharray="${d===0?"":"3 4"}"/><text x="${i-6}" y="${g(d)+4}" text-anchor="end">${d*100}%</text>`).join(""),f=n.map((d,$)=>n.length<=8||$%Math.ceil(n.length/8)===0||$===n.length-1?`<text x="${m($)}" y="${r-10}" text-anchor="middle">${z(d.ts)}</text>`:"").join(""),y=n.map((d,$)=>`<circle cx="${h[$][0]}" cy="${h[$][1]}" r="4.5" fill="#fff" stroke="#4F46E5" stroke-width="2.5"><title>${z(d.ts)}: ${d.c} von ${d.n} richtig (${Math.round(d.c/d.n*100)} %)</title></circle>`).join("");return`<svg class="chart" viewBox="0 0 ${t} ${r}" role="img" aria-label="Quote richtiger Antworten je Lernsitzung">
    <defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6366F1" stop-opacity=".22"/><stop offset="1" stop-color="#6366F1" stop-opacity="0"/></linearGradient></defs>
    ${v}<path d="${c}" fill="url(#ga)"/><path d="${p}" fill="none" stroke="#4F46E5" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${y}${f}</svg>
    <div class="legend"><span><i style="background:#4F46E5"></i>Quote richtiger Antworten je Übungsrunde (letzte ${n.length})</span></div>`}export function notFound(){return`<div class="card empty">${o("alert")}<h2>Seite nicht gefunden</h2><p>Diese Seite gibt es nicht.</p><a class="btn btn-primary" href="#/">Zur Startseite</a></div>`}
