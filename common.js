// Shared by every page: header, burger menu, language switcher, report link, helpers.
const LANGS = {en:"English", zh:"简体中文", zht:"繁體中文", ms:"Bahasa Melayu"};
const LOCALES = {en:"en-GB", zh:"zh-CN", zht:"zh-TW", ms:"ms-MY"};
const htmlLang = l => ({zh:"zh-Hans", zht:"zh-Hant"}[l] || l);

function getLang(){
  try{const l=localStorage.getItem("lang"); if(LANGS[l]) return l;}catch(_){}
  const n=(navigator.language||"en").toLowerCase();
  return /^zh-(tw|hk|mo|hant)/.test(n)?"zht":n.startsWith("zh")?"zh":n.startsWith("ms")?"ms":"en";
}
function setLang(l){
  try{localStorage.setItem("lang",l);}catch(_){}
  document.documentElement.lang=htmlLang(l);
  applyI18n();
  document.dispatchEvent(new Event("langchange"));
}
function t(k,vars){
  let s=(I18N[getLang()]||{})[k] ?? I18N.en[k] ?? k;
  for(const v in vars) s=s.replace("{"+v+"}",vars[v]);
  return s;
}
function applyI18n(){
  document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
  document.querySelectorAll("[data-i18n-ph]").forEach(e=>e.placeholder=t(e.dataset.i18nPh));
  document.querySelectorAll("[data-i18n-label]").forEach(e=>e.setAttribute("aria-label",t(e.dataset.i18nLabel)));
  const k=document.body.dataset.title; if(k) document.title=t(k)+" | "+t("site");
}

// ---------- helpers ----------
async function loadEvents(){
  const r=await fetch("events.json",{cache:"no-cache"});
  if(!r.ok) throw new Error("load failed");
  return r.json();
}
function statusOf(ev){
  const n=Date.now();
  return n<Date.parse(ev.start)?"upcoming":n<=Date.parse(ev.end)?"ongoing":"past";
}
function fmtDT(iso){
  return new Date(iso).toLocaleString(LOCALES[getLang()],{timeZone:"Asia/Kuala_Lumpur",dateStyle:"medium",timeStyle:"short"});
}
function stateName(s){const l=getLang();return l==="zh"&&STATE_ZH[s]?STATE_ZH[s]:l==="zht"&&STATE_ZHT[s]?STATE_ZHT[s]:s;}
function esc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function safeUrl(u){try{const x=new URL(u);return /^https?:$/.test(x.protocol)?x.href:"";}catch(_){return "";}}

// ---------- shared header ----------
(function(){
  const id=new URLSearchParams(location.search).get("id");
  const reportHref="report.html"+(id?"?event="+encodeURIComponent(id):"");
  document.body.insertAdjacentHTML("afterbegin",`
  <header class="bar">
    <button id="burger" class="burger" aria-expanded="false" aria-controls="drawer" data-i18n-label="menu"><span></span><span></span><span></span></button>
    <a class="brand" href="index.html"><b>CTF</b>Malaysia</a>
    <div class="bar-right">
      <a class="report" href="${reportHref}" data-i18n="report"></a>
      <select id="langSel" aria-label="Language">${Object.entries(LANGS).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select>
    </div>
  </header>
  <nav id="drawer" class="drawer" hidden>
    <a href="index.html" data-i18n="nav_home"></a>
    <a href="report.html" data-i18n="nav_report"></a>
    <a href="about.html" data-i18n="nav_about"></a>
  </nav>
  <div id="scrim" class="scrim" hidden></div>`);
  document.body.insertAdjacentHTML("beforeend",`<footer><p data-i18n="footer"></p></footer>`);

  const burger=document.getElementById("burger"),drawer=document.getElementById("drawer"),scrim=document.getElementById("scrim");
  function toggle(open){drawer.hidden=!open;scrim.hidden=!open;burger.setAttribute("aria-expanded",open);}
  burger.onclick=()=>toggle(drawer.hidden);
  scrim.onclick=()=>toggle(false);
  document.addEventListener("keydown",e=>{if(e.key==="Escape")toggle(false);});
  const sel=document.getElementById("langSel");
  sel.value=getLang();
  sel.onchange=()=>setLang(sel.value);
  document.documentElement.lang=htmlLang(getLang());
  applyI18n();
})();
