import{TOPICS as p,TOPIC_BY_ID as m,STAND as k}from"./data/topics.js";import{QUESTIONS as z}from"./data/questions.js";import*as u from"./store.js";import{icon as i,esc as d,LOGO as g}from"./ui.js";import{renderLearnHub as w,renderTopic as S,renderPractice as A,renderMistakes as I,renderDashboard as L,notFound as E,topicCard as y}from"./learn.js";import{renderQuizHub as f,renderHostSetup as C,renderHost as H,renderPlayer as N}from"./quiz.js";const v=[["#/","home","Start"],["#/lernen","book","Lernen"],["#/fortschritt","bars","Fortschritt"],["#/quiz","trophy","Quiz"]];function R(){document.body.innerHTML=`
    <a class="sr-only" href="#main">Zum Inhalt springen</a>
    <header class="topbar"><div class="topbar-inner">
      <a class="brand" href="#/">${g}<span class="brand-text"><b>SOZIALVERSICHERUNG-CHALLENGE</b><span>Lerne. Spiele. Verstehe.</span></span></a>
      <nav class="nav" aria-label="Hauptnavigation">${v.map(([e,n,s])=>`<a href="${e}" data-nav="${e}">${i(n)}${s}</a>`).join("")}</nav>
    </div></header>
    <main id="main" tabindex="-1"></main>
    <nav class="tabbar" aria-label="Navigation">${v.map(([e,n,s])=>`<a href="${e}" data-nav="${e}">${i(n)}<span>${s}</span></a>`).join("")}</nav>`}function T(e){const n=u.overall(),s=u.recommendations(),l=u.load().name;e.innerHTML=`
    <section class="hero">
      <svg class="hero-art" viewBox="0 0 320 240" aria-hidden="true">
        <circle cx="210" cy="120" r="96" fill="#EEF0FF"/>
        ${p.map((r,t)=>{const o=t/p.length*Math.PI*2-Math.PI/2,c=210+Math.cos(o)*82,a=120+Math.sin(o)*82;return`<g transform="translate(${c-22} ${a-22})"><rect width="44" height="44" rx="13" fill="#fff" stroke="${r.color}" stroke-opacity=".35"/><g transform="translate(10 10)" color="${r.color}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${i(r.icon).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg></g></g>`}).join("")}
        <g transform="translate(180 90)">${g.replace('class="brand-mark"','width="60" height="60"').replace('id="lg"','id="lg2"').replace("url(#lg)","url(#lg2)")}</g>
      </svg>
      <h1 class="hero-title">SOZIALVERSICHERUNG-<br>CHALLENGE</h1>
      <div class="hero-sub">Lerne. Spiele. Verstehe.</div>
      <p class="hero-text">${l?`Willkommen zurück, ${d(l)}! `:""}Alles Wichtige zu den fünf Zweigen der Sozialversicherung und ihren Problemen – verständlich erklärt, mit ${z.length} geprüften Übungsfragen und einem Quiz für die ganze Klasse.</p>
    </section>

    <div class="mode-grid">
      <a class="mode-card mode-learn" href="#/lernen">
        <span class="kicker">Modus 1</span>
        <span class="mode-icon">${i("book")}</span>
        <h2>Lernen</h2>
        <ul><li>${i("check")}Zusammenfassungen und Fachbegriffe</li><li>${i("check")}Übungsfragen mit Erklärungen</li><li>${i("check")}Persönlicher Lernfortschritt</li><li>${i("check")}Falsche Antworten gezielt wiederholen</li></ul>
        <span class="go">Jetzt lernen ${i("arrowRight")}</span>
      </a>
      <a class="mode-card mode-quiz" href="#/quiz">
        <span class="kicker">Modus 2</span>
        <span class="mode-icon">${i("trophy")}</span>
        <h2>Quiz-Challenge</h2>
        <ul><li>${i("check")}Mit Code oder QR-Code beitreten</li><li>${i("check")}Live gegeneinander spielen</li><li>${i("check")}Einzel-, Team- oder Klassenquiz</li><li>${i("check")}Rangliste und Auswertung</li></ul>
        <span class="go">Spiel beitreten oder starten ${i("arrowRight")}</span>
      </a>
    </div>

    <div class="section">
      <div class="section-head"><h2>Dein Stand</h2><a class="btn btn-soft btn-sm" href="#/fortschritt">${i("bars")} Zum Lernfortschritt</a></div>
      <div class="stat-row">
        <div class="stat"><b>${n.coverage} %</b><span>bearbeitet</span></div>
        <div class="stat"><b>${n.knowledge==null?"–":n.knowledge+" %"}</b><span>Wissensstand</span></div>
        <div class="stat"><b>${n.attempts}</b><span>Antworten</span></div>
        <a class="stat" href="#/fehler" style="text-decoration:none;color:inherit"><b style="color:${n.wrongCount?"var(--bad)":"inherit"}">${n.wrongCount}</b><span>zum Wiederholen</span></a>
      </div>
      <div class="stack" style="margin-top:12px">${s.slice(0,2).map(r=>{const t=m[r.topic];return`<div class="reco" ${t?`style="--tc:${t.color};--ts:${t.soft}"`:""}><span class="ri">${i(r.kind==="wrong"?"repeat":t?t.icon:"sparkles")}</span><p>${d(r.text)}</p><a class="btn btn-soft btn-sm" href="${r.href}">${d(r.cta)}</a></div>`}).join("")}</div>
    </div>

    <div class="section"><div class="section-head"><h2>Themen</h2><a class="btn btn-soft btn-sm" href="#/lernen">Alle anzeigen</a></div>
      <div class="grid grid-3">${n.stats.map(r=>y(m[r.topicId],r)).join("")}</div></div>

    <footer class="footer"><p>${d(k)} · Inhalte geprüft anhand offizieller Quellen · <a href="#/info">Über die App, Quellen &amp; Datenschutz</a></p></footer>`}function P(e){e.innerHTML=`
    <h1>Über die App</h1>
    <div class="card stack">
      <h3>Wofür ist die App?</h3>
      <p>Die SOZIALVERSICHERUNG-CHALLENGE wurde für Auszubildende zur Industriekauffrau bzw. zum Industriekaufmann im ersten Ausbildungsjahr entwickelt. Sie behandelt die gesetzliche Unfall-, Renten-, Kranken-, Pflege- und Arbeitslosenversicherung sowie die Probleme der Sozialversicherung.</p>
      <h3>Stand der Inhalte</h3>
      <p>Alle Beitragssätze und Grenzwerte entsprechen dem Stand 2026. Gesetzliche Werte ändern sich regelmäßig – meist zum 1. Januar. Prüfe sie deshalb vor einer Prüfung im neuen Jahr. Diese App ersetzt keine Rechtsberatung.</p>
      <h3>Quellen</h3>
      <ul class="points" style="--tc:var(--primary)">
        <li>Sozialgesetzbuch (SGB III, V, VI, VII, XI) – gesetze-im-internet.de</li>
        <li>Deutsche Rentenversicherung – deutsche-rentenversicherung.de</li>
        <li>Bundesagentur für Arbeit – arbeitsagentur.de</li>
        <li>Bundesministerium für Gesundheit – bundesgesundheitsministerium.de</li>
        <li>Deutsche Gesetzliche Unfallversicherung – dguv.de</li>
        <li>Bundesministerium für Arbeit und Soziales – bmas.de (Rentenpaket 2025)</li>
        <li>Beitragssätze 2026 der gesetzlichen Krankenkassen (z. B. Techniker Krankenkasse, AOK)</li>
      </ul>
      <h3>Datenschutz</h3>
      <p>Dein Lernfortschritt wird ausschließlich auf deinem Gerät im Browser gespeichert (localStorage). Er wird nicht an einen Server übertragen und ist für andere nicht sichtbar. In der Quiz-Challenge werden nur dein frei gewählter Spielername, deine Antworten und deine Punkte für die Dauer des Spiels im Arbeitsspeicher des Spielservers gehalten. Nach spätestens vier Stunden ohne Aktivität wird der Spielraum automatisch gelöscht. Es gibt keine Konten, keine Cookies zur Nachverfolgung und keine Werbung.</p>
      <p class="small muted" style="margin:0">Tipp: Nutze im Quiz einen Spitznamen statt deines vollständigen Namens.</p>
    </div>
    <div class="card"><h3>App auf dem Home-Bildschirm</h3>
      <p style="margin:0"><b>iPhone/iPad:</b> In Safari auf „Teilen“ tippen und „Zum Home-Bildschirm“ wählen. <b>Android:</b> Im Chrome-Menü „App installieren“ bzw. „Zum Startbildschirm hinzufügen“ wählen. Der Lernmodus funktioniert danach auch ohne Internet.</p></div>`}const B=[[/^\/$/,T],[/^\/lernen$/,w],[/^\/lernen\/(\w+)(?:\/(\w+))?$/,(e,n)=>S(e,{id:n[1],tab:n[2]})],[/^\/ueben\/([\w-]+)$/,(e,n)=>A(e,{scope:n[1]})],[/^\/fehler$/,I],[/^\/fortschritt$/,L],[/^\/quiz$/,f],[/^\/join\/(\w+)$/,(e,n)=>f(e,{code:n[1]})],[/^\/moderation\/neu$/,C],[/^\/moderation\/(\w+)$/,(e,n)=>H(e,{code:n[1]})],[/^\/spielen\/(\w+)$/,(e,n)=>N(e,{code:n[1]})],[/^\/info$/,P]];let h=null,b=null;function $(){const e=(location.hash.replace(/^#/,"")||"/").split("?")[0];if(typeof h=="function")try{h()}catch{}h=null;const n=document.getElementById("main"),s=document.createElement("div");s.className="view-enter",n.replaceChildren(s);const l=B.find(([a])=>a.test(e));try{l?h=l[1](s,e.match(l[0])):s.innerHTML=E()}catch(a){console.error(a),s.innerHTML=`<div class="card empty">${i("alert")}<h2>Da ist etwas schiefgelaufen</h2><p>Bitte lade die Seite neu.</p><a class="btn btn-primary" href="#/">Zur Startseite</a></div>`}const r="#/"+(e.split("/")[1]||""),t={"#/ueben":"#/lernen","#/fehler":"#/lernen","#/join":"#/quiz","#/moderation":"#/quiz","#/spielen":"#/quiz","#/info":"#/"}[r]||r;document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===t));const o=e.split("/").slice(0,3).join("/");o!==b&&window.scrollTo({top:0}),b=o;const c={"#/lernen":"Lernen","#/fortschritt":"Lernfortschritt","#/quiz":"Quiz-Challenge","#/fehler":"Fehler wiederholen"};document.title=(c[t==="#/"?"":t]?c[t]+" – ":"")+"SOZIALVERSICHERUNG-CHALLENGE"}R(),window.addEventListener("hashchange",$),$(),"serviceWorker"in navigator&&location.protocol!=="file:"&&window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
