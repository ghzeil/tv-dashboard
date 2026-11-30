<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>لوحة التحكم</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Noto+Kufi+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#0d1311;--text:#f6f1e3;--dim:#d6dfda;--gold:#e8b94a;--goldT:#f2c85f;--teal:#5fd8c0;--focus:#e8b94a;--pa:.5;--pa2:.42}
body{--panel:rgba(0,0,0,var(--pa));--panel2:rgba(0,0,0,var(--pa2))}
body[data-tone="light"]{--panel:rgba(255,255,255,var(--pa));--panel2:rgba(255,255,255,var(--pa2));--text:#15221b;--dim:#33453b;--goldT:#7a4f00;--teal:#14695a;--focus:#8a5a00}
[hidden]{display:none!important}
#bg{position:fixed;top:0;left:0;right:0;bottom:0;z-index:-1;background:var(--bg) center/cover no-repeat}
#bg::after{content:"";position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,var(--shade,0))}
.card,.mid,.note,.dua,.dh,.ab{-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
*{box-sizing:border-box;margin:0}
html{font-size:calc(100vw/120)}
body{background:var(--bg);color:var(--text);font-family:"Noto Kufi Arabic","Noto Sans Arabic","Segoe UI",Tahoma,sans-serif;height:100vh;overflow:hidden;padding:2.2rem 3rem;display:flex;flex-direction:column;gap:1.4rem}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.top{display:flex;justify-content:space-between;align-items:flex-end}
.clock{font-size:8rem;font-weight:700;line-height:1;direction:ltr;letter-spacing:.02em}
.clock small{font-size:2.6rem;color:var(--dim);font-weight:400;margin-inline-start:1rem}
.dates{font-size:1.9rem;line-height:1.7;color:var(--dim)}
.dates b{color:var(--text);font-weight:600}
.weather{text-align:left;font-size:1.9rem;color:var(--dim);min-width:18rem}
.weather .t{font-size:4.6rem;color:var(--text);font-weight:700;direction:ltr;display:block}
.prayers{display:grid;grid-template-columns:repeat(5,1fr);gap:1.2rem}
.pr{background:var(--panel2);border-radius:1rem;padding:1.2rem 1.5rem;display:flex;justify-content:space-between;align-items:center;border:.2rem solid transparent}
.pr .n{font-size:2rem;color:var(--dim)}
.pr .h{font-size:2.8rem;font-weight:700;direction:ltr}
.pr.next{background:var(--gold);color:#241a02}
.pr.next .n{color:#4a3706}
.pr .left{display:none;font-size:1.4rem;position:absolute}
.nextinfo{font-size:2.2rem;color:var(--dim);text-align:center}
.nextinfo b{color:var(--goldT);font-size:2.6rem;direction:ltr;display:inline-block;margin-inline:.6rem}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.6rem;flex:1;align-content:start}
.card{background:var(--panel2);border-radius:1.2rem;height:15rem;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;font-size:2.2rem;font-weight:600;padding:1rem;text-align:center;transition:transform .12s}
.card .ic{font-size:4.6rem;line-height:1;display:flex;align-items:center;justify-content:center;height:4.8rem}
.card .ic img{width:4.6rem;height:4.6rem;object-fit:contain;display:block;filter:brightness(0) invert(1)}
body[data-tone="light"] .card .ic img{filter:none}
.card .sub{font-size:1.4rem;color:var(--dim);font-weight:400}
.nav:focus{outline:.35rem solid var(--focus);outline-offset:.25rem;transform:scale(1.03)}
.nav:focus:not(.card){transform:none}

/* شريط تحكم الصوت مصغر وبدون حدود تيفانية */
.bar{position:fixed;bottom:.9rem;left:50%;transform:translateX(-50%);background:rgba(10,15,13,.9);color:#f6f1e3;border:.1rem solid rgba(255,255,255,.12);border-radius:.9rem;padding:.4rem .9rem;display:none;align-items:center;gap:.65rem;font-size:1.45rem;z-index:5}
.bar.on{display:flex}
.bar .lbl{margin-inline-end:.5rem;color:var(--goldT);font-weight:600;white-space:nowrap}
.bar button{background:rgba(255,255,255,.12);border-radius:.55rem;padding:.3rem .85rem;font-size:1.4rem;white-space:nowrap;display:inline-flex;align-items:center;gap:.5rem}
.bar .bi{width:1.5rem;height:1.5rem;display:block;object-fit:contain;filter:brightness(0) invert(1)}

/* نافذة البث */
.live{position:fixed;top:0;left:0;right:0;bottom:0;background:#0d1311;color:#f6f1e3;display:none;flex-direction:column;z-index:10;padding:1.5rem 3rem;gap:1rem}
.live.on{display:flex}
.live .hd{display:flex;gap:1.2rem;align-items:center;font-size:2.2rem}
.live .hd span{flex:1;font-weight:700}
.live button{background:rgba(255,255,255,.14);border-radius:.8rem;padding:.8rem 2rem;font-size:2rem}
.live iframe{flex:1;border:0;border-radius:1rem;background:#000;width:100%}
.live .hint{color:var(--dim);font-size:1.5rem}

/* وضعية الأذكار */
body.dh-on{padding:1.2rem 2.8rem;gap:.8rem}
body.dh-on .clock{font-size:5.6rem}
body.dh-on .clock small{font-size:2rem}
body.dh-on .dates{font-size:1.5rem;line-height:1.45}
body.dh-on .weather{font-size:1.5rem}
body.dh-on .weather .t{font-size:3.3rem}
body.dh-on .mid{padding:.7rem 1.2rem;gap:.4rem}
body.dh-on .nextinfo{font-size:1.7rem}

.dh{display:none;flex:1;flex-direction:column;gap:.9rem;margin-bottom:4.8rem;background:var(--panel);border-radius:1.6rem;padding:1.5rem 2.6rem;min-height:0;overflow:hidden}
body.dh-on .dh{display:flex}
body.dh-on .grid{display:none}
.dh .meta{display:flex;align-items:center;font-size:2rem;color:var(--dim);flex-shrink:0}
.dh .ttl{color:var(--goldT);font-weight:700;font-size:2.4rem;flex:1}
.dh .txt{flex:1;display:block;padding:.5rem 1.5rem;text-align:center;font-family:"Amiri","Noto Naskh Arabic",serif;font-size:3.6rem;line-height:1.85;letter-spacing:0;word-spacing:.1em;font-weight:700;overflow:hidden;min-height:0;opacity:0;transition:opacity .4s ease}
.dh .txt.show{opacity:1}
.dh .prog{height:.35rem;background:var(--panel2);border-radius:.2rem;flex-shrink:0}
.dh .prog i{display:block;height:100%;background:var(--gold);width:0}

/* صندوق نص الأذان ودعاء الوسيلة (أسفل الكروت) */
.ab{display:none;flex:1;min-height:9rem;margin-bottom:4.8rem;background:var(--panel);border-radius:1.4rem;padding:.8rem 2rem;flex-direction:column;gap:.4rem;overflow:hidden}
body.ad-on .ab{display:flex}
body.ad-on .grid{flex:none}
.ab .ttl{color:var(--goldT);font-weight:700;font-size:1.8rem;flex-shrink:0}
.ab .txt{flex:1;display:block;min-height:0;padding:0 1rem;text-align:center;font-family:"Amiri","Noto Naskh Arabic",serif;font-size:3.2rem;line-height:1.6;word-spacing:.1em;font-weight:700;overflow:hidden;opacity:0;transition:opacity .4s ease}
.ab .txt.show{opacity:1}
.ab .prog{height:.3rem;background:var(--panel2);border-radius:.2rem;flex-shrink:0}
.ab .prog i{display:block;height:100%;background:var(--gold);width:0}

.mid{background:var(--panel);border-radius:1.6rem;padding:1.2rem 1.6rem;display:flex;flex-direction:column;gap:.9rem}
.fri{display:flex;align-items:center;justify-content:center;gap:2.5rem;font-size:2.8rem;font-weight:600;min-height:6.6rem}
.fri .ft{color:var(--goldT);font-weight:700;font-size:3.4rem}
.fri .fx{display:flex;gap:1.6rem;flex-wrap:wrap;justify-content:center}
.fri .fx span{background:var(--panel2);border-radius:.8rem;padding:.4rem 1.4rem}
.dua{display:flex;align-items:center;gap:2rem;background:var(--panel);border-right:.7rem solid var(--gold);border-radius:1rem;padding:.9rem 2rem;font-size:2.8rem;line-height:1.7}
.dua .dt{color:var(--goldT);font-weight:700;white-space:nowrap}
body.dh-on .prayers,body.dh-on .fri{display:none}
.thm{margin-top:.8rem;background:var(--panel2);border-radius:.8rem;padding:.4rem 1.4rem;font-size:1.5rem}
.note{background:var(--panel);border-inline-start:.5rem solid var(--teal);border-radius:.8rem;padding:.9rem 1.6rem;font-size:2.1rem;line-height:1.7}
body.dh-on .note{display:none}
.toast{position:fixed;top:1.5rem;left:50%;transform:translateX(-50%);background:var(--gold);color:#241a02;padding:.8rem 2rem;border-radius:.8rem;font-size:1.8rem;display:none;z-index:20}
</style>
</head>
<body>
<div id="bg"></div>
<div class="dua" id="dua" hidden><span class="dt" id="duaT"></span><span id="duaX"></span></div>

<div class="top">
  <div>
    <div class="clock"><span id="clk">--:--</span><small id="sec">--</small></div>
    <div class="dates"><b id="gd"></b><br><span id="hd"></span></div>
  </div>
  <div class="weather"><span class="t" id="temp">--°</span><span id="wdesc">جارٍ التحميل…</span><br><span id="wcity"></span><br><button class="nav thm" id="thm">🎨 الخلفية</button></div>
</div>

<section class="mid" id="mid">
<div class="prayers" id="prayers"></div>
<div class="fri" id="fri" hidden><span class="ft" id="friT"></span><span class="fx" id="friX"></span></div>
<div class="nextinfo">الصلاة القادمة: <b id="nname">—</b> بعد <b id="ncd">--:--:--</b></div>
</section>

<div class="note" id="note" hidden></div>
<div class="grid" id="grid"></div>

<section class="ab" id="ab">
  <span class="ttl" id="adT"></span>
  <div class="txt" id="adX"></div>
  <div class="prog"><i id="adP"></i></div>
</section>

<section class="dh" id="dh">
  <div class="meta"><span class="ttl" id="dhT"></span></div>
  <div class="txt" id="dhX"></div>
  <div class="prog"><i id="dhP"></i></div>
</section>

<div class="bar" id="bar">
  <span class="lbl" id="barlbl"></span>
  <button class="nav" id="bPause"><img class="bi" id="bPauseI" src="assets/Icons/pause.svg" alt=""><span id="bPauseT">إيقاف مؤقت</span></button>
  <button class="nav" id="bStop"><img class="bi" src="assets/Icons/square.svg" alt=""><span>إيقاف</span></button>
</div>

<div class="live" id="live">
  <div class="hd">
    <button class="nav" id="lBack">→ العودة</button>
    <span id="lTitle"></span>
    <button class="nav" id="lOpen">فتح الرابط مباشرة</button>
  </div>
  <iframe id="frame" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>
  <div class="hint">إذا بقيت الشاشة فارغة فالموقع يمنع التضمين؛ اختر «فتح الرابط مباشرة».</div>
</div>
<div class="toast" id="toast"></div>

<script src="sources.js"></script>
<script src="config.js"></script>
<script src="assets/adhan.umd.min.js" onerror="this.remove()"></script>
<script>
const C = window.CONFIG, $ = id => document.getElementById(id);
const PN = {fajr:"الفجر",dhuhr:"الظهر",asr:"العصر",maghrib:"المغرب",isha:"العشاء"};
const KEYS = Object.keys(PN);
const pad = n => String(n).padStart(2,"0");
const dkey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fmt = d => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
let toastT; function toast(m){const t=$("toast");t.textContent=m;t.style.display="block";clearTimeout(toastT);toastT=setTimeout(()=>t.style.display="none",3500)}

/* ---------- الشريط الإرشادي (أدعية الطقس والتذكيرات) ---------- */
const Notes = {
  m:{}, i:0,
  set(k,t){ if(t) this.m[k]=t; else delete this.m[k]; this.draw(); },
  draw(){ const a = Object.values(this.m), e = $("note"); e.hidden = !a.length; if(a.length){ this.i %= a.length; e.textContent = a[this.i]; } }
};
setInterval(() => { Notes.i++; Notes.draw(); }, 9000);

/* ---------- الخلفيات ---------- */
const BG = C.backgrounds || [];
let bgI = parseInt(localStorage.getItem("bg"), 10);
if(!(bgI >= 0 && bgI < BG.length)) bgI = C.backgroundDefault || 0;
function applyBg(){
  if(!BG.length){ $("thm").hidden = true; return; }
  const b = BG[bgI], el = $("bg"), st = document.body.style;
  document.body.dataset.tone = b.tone === "light" ? "light" : "dark";
  const pa = b.panelAlpha || (b.tone === "light" ? 0.66 : 0.5);
  st.setProperty("--pa", pa); st.setProperty("--pa2", Math.max(0, pa - 0.08).toFixed(2));
  el.style.setProperty("--shade", b.shade || 0);
  const im = new Image();
  im.onload = () => { el.style.backgroundImage = 'url("' + b.src + '")'; };
  im.onerror = () => { el.style.backgroundImage = "none"; toast("تعذّر تحميل الخلفية: " + b.src); };
  im.src = b.src;
  $("thm").textContent = "🎨 الخلفية " + (bgI+1) + "/" + BG.length;
}
$("thm").onclick = () => { bgI = (bgI+1) % BG.length; localStorage.setItem("bg", bgI); applyBg(); };
applyBg();

/* ---------- دعاء الطقس (فوق الساعة) ---------- */
const DuaT = {thunder:"دعاء الرعد", rain:"دعاء المطر", wind:"دعاء الريح"};
const Dua = {
  keys:[], i:0,
  set(k){ this.keys = k; this.i = 0; this.draw(); },
  draw(){ const e = $("dua"); if(!this.keys.length){ e.hidden = true; return; }
    const k = this.keys[this.i % this.keys.length]; $("duaT").textContent = DuaT[k]; $("duaX").textContent = C.weatherDua[k]; e.hidden = false; }
};
setInterval(() => { Dua.i++; Dua.draw(); }, 9000);

/* ---------- المشغّل الموحّد ---------- */
function setPauseUI(paused){
  $("bPauseI").src = paused ? "assets/Icons/play.svg" : "assets/Icons/pause.svg";
  $("bPauseT").textContent = paused ? "استئناف" : "إيقاف مؤقت";
}
const Player = {
  a: new Audio(), liveUrl: "", kind: "",
  stopAll(){ Dh.stop(); Ad.stop(); this.kind = ""; this.a.pause(); this.a.removeAttribute("src"); this.a.load(); $("bar").classList.remove("on"); this.closeLive(true); },
  audio(src,label,list,kind){
    this.stopAll();
    this.kind = kind || "";
    this.a.src = src; $("barlbl").textContent = label; setPauseUI(false);
    this.a.play().then(()=>{
      $("bar").classList.add("on");
      if(list&&list.length){
        if(this.kind === "adhan"){ Ad.start(list, label); }
        else { Dh.start(list, label); $("bPause").focus(); }
      }
    }).catch(()=>toast("تعذّر تشغيل الصوت: " + src));
  },
  live(card){
    this.stopAll(); this.liveUrl = card.url;
    $("lTitle").textContent = card.title; $("frame").src = card.url;
    $("live").classList.add("on"); $("lBack").focus();
  },
  closeLive(silent){
    if(!$("live").classList.contains("on")) return false;
    $("frame").src = "about:blank"; $("live").classList.remove("on");
    if(!silent) focusFirst(); return true;
  },
  back(){
    if(this.closeLive()) return;
    const b = document.body.classList;
    if($("bar").classList.contains("on") || b.contains("dh-on") || b.contains("ad-on")){ this.stopAll(); focusFirst(); }
  }
};

/* ---------- نص الأذكار (وضعية ملء الشاشة) ---------- */
const Dh = {
  list:null, cur:-1, timer:null, tm:null,
  start(l, title){
    this.list = l; this.cur = -1; $("dhT").textContent = title || "";
    document.body.classList.add("dh-on"); $("dhX").classList.remove("show");
    clearInterval(this.timer); this.timer = setInterval(() => this.sync(), 100); this.sync();
  },
  stop(){
    clearInterval(this.timer); clearTimeout(this.tm); this.list = null; this.cur = -1;
    document.body.classList.remove("dh-on"); $("dhX").classList.remove("show"); $("dhP").style.width = "0";
  },
  sync(){
    if(!this.list) return;
    const a = Player.a, t = a.currentTime;
    const n = this.list.findIndex(d => t >= d.at && t < d.end);
    if(n !== this.cur){ this.cur = n; this.swap(n); }
    $("dhP").style.width = Math.min(100, t/(a.duration||1)*100) + "%";
  },
  swap(n){
    const x = $("dhX"); clearTimeout(this.tm);
    const put = () => {
      if(n < 0 || !this.list) return;
      x.textContent = this.list[n].text;
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      let f = 3.6;
      x.style.fontSize = f * rem + "px";
      while(f > 1.5 && x.scrollHeight > x.clientHeight + 1){
        f -= 0.15;
        x.style.fontSize = f * rem + "px";
      }
      requestAnimationFrame(() => x.classList.add("show"));
    };
    if(x.classList.contains("show")){ x.classList.remove("show"); this.tm = setTimeout(put, 250); } else put();
  },
  go(dir){
    if(!this.list) return;
    const a = Player.a, t = a.currentTime, L = this.list;
    if(dir > 0){ const d = L.find(d => d.at > t); if(d) a.currentTime = d.at; }
    else { const p = L.filter(d => d.at < t - 1.5); if(p.length) a.currentTime = p[p.length-1].at; }
  }
};

/* ---------- نص الأذان ودعاء الوسيلة (صندوق أسفل الكروت) ---------- */
const Ad = {
  list:null, cur:-1, timer:null, tm:null,
  fit(text){
    const x = $("adX");
    x.textContent = text;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    let f = 3.2;
    x.style.fontSize = f * rem + "px";
    while(f > 1.4 && x.scrollHeight > x.clientHeight + 1){
      f -= 0.1;
      x.style.fontSize = f * rem + "px";
    }
    requestAnimationFrame(() => x.classList.add("show"));
  },
  open(title){
    $("adT").textContent = title || "";
    $("adX").classList.remove("show");
    document.body.classList.add("ad-on");
  },
  start(l, title){
    clearInterval(this.timer); clearTimeout(this.tm);
    this.list = l; this.cur = -1;
    this.open(title);
    this.timer = setInterval(() => this.sync(), 100); this.sync();
  },
  stop(){
    clearInterval(this.timer); clearTimeout(this.tm);
    this.list = null; this.cur = -1;
    document.body.classList.remove("ad-on");
    $("adX").classList.remove("show"); $("adP").style.width = "0";
  },
  sync(){
    if(!this.list) return;
    const a = Player.a, t = a.currentTime;
    const n = this.list.findIndex(d => t >= d.at && t < d.end);
    if(n !== this.cur){ this.cur = n; this.swap(n); }
    $("adP").style.width = Math.min(100, t/(a.duration||1)*100) + "%";
  },
  swap(n){
    const x = $("adX"); clearTimeout(this.tm);
    const put = () => {
      if(n < 0 || !this.list) return;
      this.fit(this.list[n].text);
    };
    if(x.classList.contains("show")){ x.classList.remove("show"); this.tm = setTimeout(put, 250); } else put();
  },
  /* دعاء الوسيلة بعد انتهاء الأذان: يظهر المدة المحددة ثم يختفي */
  wasila(){
    const W = (C.adhan && C.adhan.wasila) || null;
    this.stop();
    if(!W || !W.text){ focusFirst(); return; }
    this.open(W.title || "");
    this.fit(W.text);
    const ms = (W.seconds || 60) * 1000, t0 = Date.now();
    this.timer = setInterval(() => {
      const p = (Date.now() - t0) / ms;
      $("adP").style.width = Math.min(100, p * 100) + "%";
      if(p >= 1){ this.stop(); }
    }, 100);
  }
};

Player.a.addEventListener("ended", () => {
  $("bar").classList.remove("on");
  const wasAdhan = Player.kind === "adhan";
  Player.kind = "";
  if(wasAdhan){ Ad.wasila(); return; }
  const was = !!Dh.list; Dh.stop(); if(was) focusFirst();
});
$("bPause").onclick = () => { const a=Player.a; if(a.paused){a.play();setPauseUI(false)}else{a.pause();setPauseUI(true)} };
$("bStop").onclick = () => { Player.stopAll(); focusFirst(); };
$("lBack").onclick = () => Player.closeLive();
$("lOpen").onclick = () => window.open(Player.liveUrl, "_blank");

/* ---------- البطاقات ---------- */
function renderIcon(icon){
  if(!icon) return "▶";
  const isImg = /\.(svg|png|jpg|jpeg|webp)$/i.test(icon) || icon.includes("/");
  if(isImg){
    const src = icon.includes("/") ? icon : `assets/Icons/${icon}`;
    return `<img src="${src}" alt="" loading="lazy">`;
  }
  return icon;
}
const grid = $("grid");
C.cards.forEach(c => {
  const b = document.createElement("button");
  b.className = "card nav"; b.dataset.id = c.id;
  b.innerHTML = `<span class="ic">${renderIcon(c.icon)}</span><span>${c.title}</span><span class="sub">${c.type==="live"?"بث مباشر":(c.adhkar?"صوت مع النص":"مقطع صوتي")}</span>`;
  b.onclick = () => c.type === "live" ? Player.live(c) : Player.audio(c.src, c.title, c.adhkar);
  grid.appendChild(b);
});
function focusFirst(){ const f = document.querySelector(".card"); f && f.focus(); }

/* ---------- مواقيت الصلاة ---------- */
const TIMES = {};
function calcTimes(d){
  const r = Math.PI/180, {lat, lon} = C.city, tz = -d.getTimezoneOffset()/60;
  const jd = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())/864e5 + 2440587.5 - lon/360, D = jd - 2451545;
  const g = (357.529 + 0.98560028*D) % 360, q = (280.459 + 0.98564736*D) % 360;
  const L = (q + 1.915*Math.sin(g*r) + 0.02*Math.sin(2*g*r)) % 360, e = 23.439 - 3.6e-7*D;
  let RA = Math.atan2(Math.cos(e*r)*Math.sin(L*r), Math.cos(L*r))/r/15; RA = (RA%24+24)%24;
  const dec = Math.asin(Math.sin(e*r)*Math.sin(L*r))/r;
  let eq = q/15 - RA; if(eq > 12) eq -= 24; if(eq < -12) eq += 24;
  const noon = 12 + tz - lon/15 - eq;
  const ang = a => Math.acos((-Math.sin(a*r) - Math.sin(dec*r)*Math.sin(lat*r))/(Math.cos(dec*r)*Math.cos(lat*r)))/r/15;
  const asrA = -Math.atan(1/(1 + Math.tan(Math.abs(lat-dec)*r)))/r;
  const day0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const mk = h => new Date(Math.round((day0 + h*3600000)/60000)*60000);
  const mg = mk(noon + ang(0.833));
  return {fajr: mk(noon - ang(18.5)), dhuhr: mk(noon), asr: mk(noon + ang(asrA)), maghrib: mg, isha: new Date(mg.getTime() + 90*60000)};
}
async function loadTimes(d){
  const k = dkey(d); if(TIMES[k]) return TIMES[k];
  if(window.adhan){
    try{
      const p = new adhan.PrayerTimes(new adhan.Coordinates(C.city.lat,C.city.lon), d, adhan.CalculationMethod.UmmAlQura());
      return TIMES[k] = {fajr:p.fajr,dhuhr:p.dhuhr,asr:p.asr,maghrib:p.maghrib,isha:p.isha};
    }catch(e){}
  }
  return TIMES[k] = calcTimes(d);
}
const prEls = {};
KEYS.forEach(k => { const e=document.createElement("div"); e.className="pr"; e.innerHTML=`<span class="n">${PN[k]}</span><span class="h">--:--</span>`; $("prayers").appendChild(e); prEls[k]=e; });

/* ---------- الأذان التلقائي ---------- */
let lastAdhan = localStorage.getItem("lastAdhan") || "";
function checkAdhan(now, t){
  if(!C.adhan.enabled || !t) return;
  for(const k of KEYS){
    const diff = now - t[k], id = dkey(now) + k;
    if(diff >= 0 && diff < 60000 && lastAdhan !== id){
      lastAdhan = id; localStorage.setItem("lastAdhan", id);
      Player.audio(
        k==="fajr" ? C.adhan.fajr : C.adhan.other,
        "أذان " + PN[k],
        k==="fajr" ? C.adhan.fajrText : C.adhan.otherText,
        "adhan"
      );
    }
  }
}

/* ---------- الساعة والتواريخ ---------- */
const gF = new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
const hF = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"});
let curKey = "", today = null, tomorrow = null;
async function tick(){
  const now = new Date();
  $("clk").textContent = fmt(now); $("sec").textContent = pad(now.getSeconds());
  const k = dkey(now);
  if(k !== curKey){
    curKey = k;
    const hDay = +new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-latn",{day:"numeric"}).format(now);
    const fri = now.getDay() === 5, R = C.reminders.friday;
    $("fri").hidden = !fri; $("prayers").hidden = fri;
    if(fri){ $("friT").textContent = R.title; $("friX").innerHTML = R.lines.map(l => "<span>" + l + "</span>").join(""); }
    Notes.set("white", hDay>=13 && hDay<=15 ? C.reminders.whiteDays : "");
    $("gd").textContent = gF.format(now); $("hd").textContent = hF.format(now).replace(/\s*هـ\s*$/,"").trim() + " هـ";
    const t2 = new Date(now); t2.setDate(t2.getDate()+1);
    today = await loadTimes(now); tomorrow = await loadTimes(t2);
    if(today) KEYS.forEach(x => prEls[x].querySelector(".h").textContent = fmt(today[x]));
  }
  if(!today) return;
  checkAdhan(now, today);
  let nk = KEYS.find(x => today[x] > now), nt = nk && today[nk];
  if(!nk && tomorrow){ nk = "fajr"; nt = tomorrow.fajr; }
  KEYS.forEach(x => prEls[x].classList.toggle("next", x === nk));
  if(nk){
    const s = Math.max(0, Math.floor((nt - now)/1000));
    $("nname").textContent = PN[nk];
    $("ncd").textContent = `${pad(Math.floor(s/3600))}:${pad(Math.floor(s%3600/60))}:${pad(s%60)}`;
  }
}
setInterval(tick, 1000); tick();

/* ---------- الطقس ---------- */
const WMO = c => c===0?"صافٍ":c<=3?"غائم جزئياً":c<=48?"ضباب":c<=57?"رذاذ":c<=67?"مطر":c<=77?"ثلج":c<=82?"زخات مطر":"عاصفة رعدية";
async function weather(){
  $("wcity").textContent = C.city.name;
  try{
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${C.city.lat}&longitude=${C.city.lon}&current=temperature_2m,weather_code,wind_speed_10m`;
    const w = (await (await fetch(u)).json()).current;
    $("temp").textContent = Math.round(w.temperature_2m) + "°"; $("wdesc").textContent = WMO(w.weather_code);
    const c = w.weather_code, D = C.weatherDua;
    const ks = []; if(c>=95) ks.push("thunder"); if((c>=51&&c<=67)||(c>=80&&c<=82)) ks.push("rain"); if(w.wind_speed_10m>=C.windKmh) ks.push("wind");
    Dua.set(ks);
  }catch(e){ $("temp").textContent = "--°"; $("wdesc").textContent = "الطقس غير متاح (لا يوجد اتصال)"; Dua.set([]); }
}
weather(); setInterval(weather, C.weatherRefreshMinutes*60000);

/* ---------- التنقل بالريموت ---------- */
function items(){
  const scopes = $("live").classList.contains("on") ? [$("live")]
               : document.body.classList.contains("dh-on") ? [$("dh"), $("bar")] : [document];
  return scopes.flatMap(sc => [...sc.querySelectorAll(".nav")]).filter(e => e.getBoundingClientRect().width > 0);
}
function move(dir){
  const list = items(), cur = document.activeElement;
  if(!cur || !list.includes(cur)){ list[0] && list[0].focus(); return; }
  const r = cur.getBoundingClientRect(), cx = r.left+r.width/2, cy = r.top+r.height/2;
  let best = null, bs = 1e9;
  list.forEach(e => {
    if(e === cur) return;
    const q = e.getBoundingClientRect(), dx = q.left+q.width/2-cx, dy = q.top+q.height/2-cy;
    const main = dir==="ArrowRight"?dx : dir==="ArrowLeft"?-dx : dir==="ArrowDown"?dy : -dy;
    const cross = (dir==="ArrowRight"||dir==="ArrowLeft") ? Math.abs(dy) : Math.abs(dx);
    if(main <= 5) return;
    const s = main + cross*3; if(s < bs){ bs = s; best = e; }
  });
  best && best.focus();
}
const BACK = e => e.key==="Escape" || e.key==="Backspace" || e.key==="BrowserBack" || e.key==="GoBack" || e.keyCode===4;
document.addEventListener("keydown", e => {
  if(e.key.startsWith("Arrow")){ e.preventDefault(); move(e.key); }
  else if(e.key==="MediaTrackNext"){ Dh.go(1); }
  else if(e.key==="MediaTrackPrevious"){ Dh.go(-1); }
  else if(BACK(e)){ e.preventDefault(); Player.back(); }
});
/* زر الرجوع في أندرويد عبر Capacitor (إن وُجد) */
if(window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App){
  Capacitor.Plugins.App.addListener("backButton", () => Player.back());
}
focusFirst();
</script>
</body>
</html>
