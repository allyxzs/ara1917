export const pageHTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1917 — Grilling and Fire Notebook</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 12% -10%,#facc1533,transparent),radial-gradient(820px 520px at 112% 112%,#f973162b,transparent),#070b14;color:#eef4fb}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#dbe7f3;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#facc15,#f97316);color:#0a0e16}
h1{font-size:clamp(30px,5vw,52px);margin:18px 0 4px;line-height:1.08}.sub{color:#a9bccd;max-width:760px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);min-width:0;margin-top:20px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:18px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px;min-width:0}
.kpi b{font-size:30px;display:block;overflow-wrap:anywhere}.kpi span{color:#a9bccd;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px;border-left:6px solid #facc15}
.row small{color:#a9bccd;flex-basis:100%}
textarea{width:100%;min-height:150px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#050a12;color:#eef4fb;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#facc15,#f97316);color:#0a0e16;cursor:pointer;margin-top:12px}
.note{color:#93a7ba;font-size:14px;line-height:1.55;margin-top:14px}
.hero{display:grid;grid-template-columns:1fr minmax(200px,300px);gap:22px;align-items:center}
.grate{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;background:#050a12;padding:16px;border-radius:20px;border:1px solid rgba(255,255,255,.14)}
.ember{aspect-ratio:1;border-radius:8px;background:rgba(255,255,255,.08)}
.ember.lit{background:linear-gradient(135deg,#facc15,#f97316);box-shadow:0 0 14px #facc1588}
.bigpct{font-size:clamp(48px,8vw,84px);font-weight:800;line-height:1;color:#facc15}
@media(max-width:700px){.hero{grid-template-columns:1fr}}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1917</strong></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="card"><h2 data-i18n="hero"></h2>
<div class="hero"><div class="grate" id="grate" role="img" aria-label="grill grate embers"></div><div><div class="bigpct" id="hero-pct">–</div><p class="note" id="hero-label"></p></div></div>
<h2 data-i18n="results"></h2><p class="note"><strong id="headline">–</strong></p><div id="rows"></div></section>
<div class="kpis"><div class="kpi"><span data-i18n="k1"></span><b id="k1">–</b></div><div class="kpi"><span data-i18n="k2"></span><b id="k2">–</b></div><div class="kpi"><span data-i18n="k3"></span><b id="k3">–</b></div><div class="kpi"><span data-i18n="k4"></span><b id="k4">–</b></div></div>
<section class="card"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="run"></button>
<p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p>
</div>
<script>
const I18N={"en":{"title":"Grilling and Fire Notebook","subtitle":"Grill temperatures, cuts and resting times, written down — private and offline.","hero":"Grill grate embers","results":"Fire notebook","try":"Note your cut","tryhint":"Paste JSON like the example (cut, thickness_cm, doneness, grill_temp_c, weight_g) and plan locally.","run":"Light the fire","ok":"Notebook updated.","err":"Invalid JSON or values.","limits":"Honest limits: estimates only — verify with a thermometer. Ground meat 71 °C, poultry 74 °C.","k1":"Per side","k2":"Total grill","k3":"Pull at","k4":"Rest"},"pt":{"title":"Caderno de Grelha e Fogo","subtitle":"Temperaturas de grelha, cortes e descansos, anotados — privado e offline.","hero":"Brasas da grelha","results":"Caderno do fogo","try":"Anote seu corte","tryhint":"Cole JSON como o exemplo (cut, thickness_cm, doneness, grill_temp_c, weight_g) e planeje localmente.","run":"Acender o fogo","ok":"Caderno atualizado.","err":"JSON ou valores inválidos.","limits":"Limites honestos: só estimativas — confira com termômetro. Carne moída 71 °C, aves 74 °C.","k1":"Por lado","k2":"Grelha total","k3":"Retirar a","k4":"Descanso"},"es":{"title":"Cuaderno de Parrilla y Fuego","subtitle":"Temperaturas de parrilla, cortes y reposos, anotados — privado y sin conexión.","hero":"Brasas de la rejilla","results":"Cuaderno del fuego","try":"Anota tu corte","tryhint":"Pega JSON como el ejemplo (cut, thickness_cm, doneness, grill_temp_c, weight_g) y planifica localmente.","run":"Encender el fuego","ok":"Cuaderno actualizado.","err":"JSON o valores no válidos.","limits":"Límites honestos: solo estimaciones; verifica con termómetro. Carne molida 71 °C, pollo 74 °C.","k1":"Por lado","k2":"Parrilla total","k3":"Retirar a","k4":"Reposo"}};
let lang=localStorage.getItem("ara1917-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function el(id){return document.getElementById(id);}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(function(e){e.textContent=I18N[lang][e.dataset.i18n]||"";});
 document.querySelectorAll("[data-lang]").forEach(function(b){b.classList.toggle("on",b.dataset.lang===lang);});
 if(data)render();}
function render(){var d=data;
 el("headline").textContent=d.headline;
 el("hero-pct").textContent=Math.round(d.hero_pct)+"%";
 el("hero-label").textContent=d.hero_label;
 for(var i=0;i<4;i++)el("k"+(i+1)).textContent=d.kpi_values[i];
 var lit=Math.round(d.hero_pct/100*48);var g="";for(var i=0;i<48;i++)g+='<div class="ember'+(i<lit?" lit":"")+'"></div>';el("grate").innerHTML=g;
 el("rows").innerHTML=d.rows.map(function(r){return '<div class="row"><strong>'+r.label+'</strong><span>'+r.value+'</span>'+(r.note?'<small>'+r.note+'</small>':"")+'</div>';}).join("");}
document.querySelectorAll("[data-lang]").forEach(function(b){b.onclick=function(){lang=b.dataset.lang;localStorage.setItem("ara1917-lang",lang);apply();};});
el("run").onclick=async function(){try{var r=await fetch("/api/grill",{method:"POST",headers:{"Content-Type":"application/json"},body:el("input").value});
 if(!r.ok)throw 0; data=await r.json(); render(); el("msg").textContent=I18N[lang].ok;}
 catch(e){el("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(function(r){return r.json();}).then(function(d){data=d;apply();});
el("input").value=JSON.stringify({"cut": "ribeye", "thickness_cm": 3.2, "doneness": "medium-rare", "grill_temp_c": 260, "weight_g": 380},null,2);
apply();
</script></body></html>
`;
