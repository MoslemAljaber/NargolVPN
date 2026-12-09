// Browsers get a human page; clients keep the exact same URL and still receive the
// raw subscription. Detection is UA + Sec-Fetch-Mode, with ?format=raw|html as an override.

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);
}

const LABELS = { global: "جهانی", ir: "ایران", all: "کامل" };
const PROTO_COLOR = { VLESS: "#3ddc97", VMESS: "#6aa8ff", TROJAN: "#ffb454", SS: "#b48cff" };
const PROTO_ORDER = ["VLESS", "VMESS", "TROJAN", "SS"];

function protoOf(uri) {
  const cut = String(uri).indexOf("://");
  return cut > 0 ? String(uri).slice(0, cut).toUpperCase() : "";
}

function nameOf(uri) {
  const text = String(uri);
  const cut = text.indexOf("#");
  if (cut < 0) return "";
  try {
    return decodeURIComponent(text.slice(cut + 1));
  } catch (error) {
    return text.slice(cut + 1);
  }
}

function hostOf(uri) {
  const core = String(uri).split("#")[0];
  const match = core.match(/@([^@/?#]+):([0-9]+)/);
  if (match) return match[1] + ":" + match[2];
  if (core.slice(0, 8).toLowerCase() === "vmess://") {
    try {
      const b64 = core.slice(8).replace(/-/g, "+").replace(/_/g, "/");
      const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
      const parsed = JSON.parse(atob(padded));
      if (parsed && parsed.add) return String(parsed.add) + ":" + String(parsed.port || "");
    } catch (error) {
      // Not a payload we understand; fall through to the tag.
    }
  }
  return "";
}

function flagOf(uri) {
  const parts = nameOf(uri).split("|");
  const last = (parts[parts.length - 1] || "").trim();
  if (!last || last.length > 12) return "🌐";
  const point = last.codePointAt(0) || 0;
  return point >= 0x1f1e6 && point <= 0x1f1ff ? last : "🌐";
}

function isStatus(uri) {
  return String(uri).indexOf("127.0.0.1:1") > 0;
}

// The synthetic entry carries the publish time in its name: "NargolVPN | ⏱ 2026-11-27 04:30 UTC".
function statusText(uri) {
  const name = nameOf(uri).split("|").pop().trim();
  return name.replace(/^⏱\s*/, "") || name;
}

export function renderSubPage(input) {
  const { name, plain, updatedAt, base, site } = input;
  const all = String(plain || "").split(String.fromCharCode(10)).map((l) => l.trim()).filter(Boolean);
  const status = all.find(isStatus) || "";
  const lines = all.filter((line) => !isStatus(line));
  const count = lines.length;
  const match = String(name).match(/^([a-z]+)([0-9]*)$/);
  const family = match ? match[1] : "";
  const familyLabel = LABELS[family] || name;
  const isFull = !(match && match[2]);
  const label = isFull ? familyLabel + " · همه سرورها" : familyLabel + " · بخش " + match[2];
  const siblings = Array.isArray(input.siblings) ? input.siblings : [];
  const activeIndex = Number(input.index || 1);
  const fullName = input.fullName || family || name;
  const note = String(input.note || "");
  const total = Number(input.total || count);
  const subUrl = base + "/sub/" + name;

  const protos = {};
  for (const line of lines) {
    const proto = protoOf(line);
    protos[proto] = (protos[proto] || 0) + 1;
  }
  const keys = Object.keys(protos).sort((a, b) => PROTO_ORDER.indexOf(a) - PROTO_ORDER.indexOf(b));
  const countries = new Set(lines.map(flagOf).filter((flag) => flag !== "🌐")).size;
  const bars = keys.map((proto) =>
    '<span class="seg" style="width:' + ((protos[proto] / count) * 100).toFixed(1) + "%;background:" +
    (PROTO_COLOR[proto] || "#7f8899") + '"></span>').join("");
  const chips = keys.map((proto) =>
    '<span class="chip"><i style="background:' + (PROTO_COLOR[proto] || "#7f8899") + '"></i>' +
    esc(proto) + " <b>" + protos[proto] + "</b></span>").join("");

  const navParts = [];
  if (siblings.length > 1) {
    navParts.push('<a class="pill' + (isFull ? " on" : "") + '" href="/sub/' + esc(fullName) + '">همه <b>' + total + "</b></a>");
    for (const item of siblings) {
      navParts.push('<a class="pill' + (!isFull && Number(item.index) === activeIndex ? " on" : "") +
        '" href="/sub/' + esc(item.name) + '">بخش ' + esc(item.index) + " <b>" + esc(item.count) + "</b></a>");
    }
  }
  const navHtml = navParts.length ? '<nav class="nav">' + navParts.join("") + "</nav>" : "";
  const fullLink = isFull ? "" : '<a class="btn" href="/sub/' + esc(fullName) + '">همه سرورها<small>ALL IN ONE LINK</small></a>';

  const rows = lines.map((line) => {
    const proto = protoOf(line);
    const color = PROTO_COLOR[proto] || "#7f8899";
    return '<div class="row" data-proto="' + esc(proto) + '" data-find="' + esc((hostOf(line) + " " + nameOf(line)).toLowerCase()) + '">' +
      '<span class="flag">' + esc(flagOf(line)) + "</span>" +
      '<span class="p" style="color:' + color + ";border-color:" + color + '33;background:' + color + '14">' + esc(proto) + "</span>" +
      '<span class="hwrap"><span class="h">' + esc(hostOf(line) || "—") + "</span>" +
      '<span class="lat" data-host="' + esc(hostOf(line)) + '"></span></span>' +
      '<button class="c" data-u="' + esc(line) + '" aria-label="کپی">⧉</button></div>';
  }).join("");

  const body = [
    "<!doctype html>",
    '<html lang="fa" dir="rtl"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
    '<meta name="color-scheme" content="dark">',
    '<meta name="theme-color" content="#080a0d">',
    '<meta name="robots" content="noindex">',
    "<title>NargolVPN | ساب " + esc(label) + "</title>",
    "<style>",
    ":root{--bg:#080a0d;--card:#12161d;--card2:#171c25;--line:#242b37;--text:#eef2f7;--muted:#8b95a6;--accent:#3ddc97;--radius:18px}",
    "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}",
    "body{margin:0;color:var(--text);line-height:1.65;padding:0 0 40px;",
    'font-family:"Vazirmatn",system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;',
    "background:radial-gradient(900px 420px at 80% -8%,#12281f 0%,transparent 60%),radial-gradient(700px 360px at 10% 0%,#131b2c 0%,transparent 55%),var(--bg)}",
    ".wrap{max-width:680px;margin:0 auto;padding:16px 14px}",
    ".top{position:sticky;top:0;z-index:9;backdrop-filter:blur(14px);background:#080a0dcc;border-bottom:1px solid var(--line);margin:0 -14px 14px;padding:10px 14px;display:flex;align-items:center;gap:10px}",
    ".brand{display:flex;align-items:center;gap:8px;font-weight:800;font-size:17px;letter-spacing:.2px}",
    ".dot{width:9px;height:9px;border-radius:50%;background:var(--accent);box-shadow:0 0 12px var(--accent)}",
    ".live{margin-inline-start:auto;font-size:11.5px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:4px 11px;white-space:nowrap}",
    ".live b{color:var(--accent);font-weight:700}",
    ".card{background:linear-gradient(180deg,var(--card2),var(--card));border:1px solid var(--line);border-radius:var(--radius);padding:18px}",
    ".hero{display:flex;align-items:flex-end;gap:12px;justify-content:space-between}",
    ".num{font-size:46px;font-weight:800;line-height:1;letter-spacing:-1px}",
    ".num small{font-size:13px;font-weight:600;color:var(--muted);margin-inline-start:7px;letter-spacing:0}",
    ".lbl{color:var(--muted);font-size:12.5px;margin-top:6px}",
    ".badge{font-size:11px;color:var(--accent);background:#0f2a20;border:1px solid #1d4a3a;border-radius:999px;padding:3px 10px;white-space:nowrap}",
    ".bar{display:flex;height:9px;border-radius:999px;overflow:hidden;margin:16px 0 10px;background:#0c1017;gap:2px}",
    ".seg{height:100%;display:block}",
    ".note{margin:0 0 10px;font-size:11px;color:#c9a86a;background:#1d1708;border:1px solid #3a2f12;border-radius:10px;padding:8px 10px;line-height:1.7}",
    ".chips{display:flex;flex-wrap:wrap;gap:6px}",
    ".chip{display:inline-flex;align-items:center;gap:6px;font-size:11px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:3px 9px;background:#0e131b}",
    ".chip i{width:7px;height:7px;border-radius:50%;display:block}",
    ".chip b{color:var(--text);font-weight:700}",
    ".meta{display:flex;flex-wrap:wrap;gap:10px 16px;margin-top:14px;padding-top:14px;border-top:1px dashed var(--line);font-size:11.5px;color:var(--muted)}",
    ".meta span{white-space:nowrap}",
    ".meta b{color:var(--text);font-weight:700}",
    ".actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}",
    ".btn{display:flex;flex-direction:column;align-items:center;gap:2px;padding:11px 8px;border-radius:13px;border:1px solid var(--line);background:#1a202b;color:var(--text);font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;text-decoration:none;transition:.15s}",
    ".btn small{font-size:9.5px;font-weight:500;color:var(--muted);letter-spacing:.4px}",
    ".btn:active{transform:scale(.98)}",
    ".btn.primary{grid-column:1/-1;background:linear-gradient(180deg,#3ddc97,#2ab97c);color:#06231a;border-color:transparent}",
    ".btn.primary small{color:#0b3d2c}",
    ".nav{display:flex;gap:7px;overflow-x:auto;padding:14px 2px 4px;scrollbar-width:none}",
    ".nav::-webkit-scrollbar{display:none}",
    ".pill{flex:0 0 auto;font-size:12px;text-decoration:none;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:5px 12px;background:#0e131b}",
    ".pill b{color:var(--text);font-weight:700;margin-inline-start:3px}",
    ".pill.on{background:#10241c;border-color:#1d4a3a;color:var(--accent)}",
    ".pill.on b{color:var(--accent)}",
    ".tools{display:flex;gap:8px;margin:18px 0 10px;align-items:center}",
    ".search{flex:1;display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:9px 12px}",
    ".search input{flex:1;background:none;border:0;outline:0;color:var(--text);font:inherit;font-size:13px}",
    ".search span{color:var(--muted);font-size:13px}",
    ".filters{display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;scrollbar-width:none}",
    ".filters::-webkit-scrollbar{display:none}",
    ".f{flex:0 0 auto;font-size:11.5px;border:1px solid var(--line);background:#0e131b;color:var(--muted);border-radius:999px;padding:4px 10px;cursor:pointer;font-family:inherit}",
    ".f.on{color:#06231a;background:var(--accent);border-color:transparent;font-weight:700}",
    ".list{display:flex;flex-direction:column;gap:7px;margin-top:4px}",
    ".row{display:grid;grid-template-columns:22px 54px 1fr 30px;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:13px;padding:9px 10px;content-visibility:auto;contain-intrinsic-size:44px}",
    ".hwrap{min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:1px;line-height:1.35}",
    ".flag{font-size:16px;line-height:1;text-align:center}",
    ".p{font-size:9.5px;font-weight:800;letter-spacing:.5px;border:1px solid;border-radius:7px;text-align:center;padding:3px 0}",
    ".h{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;direction:ltr;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#dfe6ef}",
    ".lat{font-size:10px;color:var(--muted);white-space:nowrap}",
    ".lat:empty{display:none}",
    ".c{background:#1a202b;border:1px solid var(--line);color:var(--text);border-radius:9px;width:32px;height:30px;font-size:13px;cursor:pointer;padding:0}",
    ".c:active{transform:scale(.94)}",
    ".status{display:flex;align-items:center;gap:10px;background:#0f1a25;border:1px solid #1d3a4a;border-radius:13px;padding:11px 13px;margin-bottom:9px}",
    ".status .big{font-size:16px;color:#7fd4ff}",
    ".status div{font-size:12px;color:#a9c6d8;line-height:1.5;flex:1;min-width:0}",
    ".status span.big{flex:0 0 auto}",
    ".status b{color:#e7f4ff;font-weight:700;display:block;font-size:12.5px}",
    ".empty{padding:26px 10px;text-align:center;color:var(--muted);font-size:13px}",
    "footer{margin-top:24px;color:var(--muted);font-size:11px;text-align:center;line-height:1.9}",
    "footer b{color:#c9d2de;font-weight:600}",
    ".toast{position:fixed;inset-inline:0;bottom:20px;margin:auto;width:max-content;max-width:88%;background:var(--accent);color:#06231a;font-weight:800;font-size:12.5px;padding:9px 18px;border-radius:999px;opacity:0;transform:translateY(10px);transition:.2s;pointer-events:none;z-index:20}",
    ".toast.show{opacity:1;transform:translateY(0)}",
    "@media(max-width:430px){.num{font-size:38px}.actions{grid-template-columns:1fr}}",
    "</style></head><body><div class=\"wrap\">",
    '<div class="top"><div class="brand"><span class="dot"></span>NargolVPN</div><span class="live">بروزرسانی <b>' + esc(agoText(updatedAt)) + "</b></span></div>",
    '<section class="card">',
    '<div class="hero"><div><div class="num">' + count + '<small>سرور سالم</small></div><div class="lbl">ساب ' + esc(label) + '</div></div><span class="badge">✅ تست واقعی با Xray</span></div>',
    '<div class="bar">' + bars + "</div>",
    note ? '<div class="note">' + esc(note) + "</div>" : "",
    '<div class="chips">' + chips + "</div>",
    '<div class="meta"><span style="flex-basis:100%">⏱ <b>' + esc(stampText(updatedAt)) + "</b></span><span>🌍 <b>" + (countries || "—") + "</b> کشور</span><span>🔗 <b>" + total + "</b> سرور در کل ساب</span></div>",
    '<div class="actions">',
    '<button class="btn primary" id="copysub">کپی لینک ساب<small>COPY SUBSCRIPTION LINK</small></button>',
    '<a class="btn" href="/sub/' + esc(name) + '/plain" download="nargolvpn-' + esc(name) + '.txt">دانلود فایل<small>DOWNLOAD</small></a>',
    '<a class="btn" href="/sub/' + esc(name) + '/plain">متن خام<small>RAW TEXT</small></a>',
    fullLink,
    "</div>",
    navHtml,
    '<div class="tools"><label class="search"><span>⌕</span><input id="q" type="search" placeholder="جستجوی کشور یا آدرس…" autocomplete="off"></label></div>',
    '<div class="filters" id="filters"></div>',
    '<section class="list" id="list">',
    status ? '<div class="status"><span class="big">⏱</span><div><b>آخرین بروزرسانی ساب</b>' + esc(statusText(status)) + "</div></div>" : "",
    rows,
    '<div class="empty" id="empty" hidden>چیزی با این فیلتر پیدا نشد.</div>',
    "</section>",
    "<footer>هر سرور با اجرای واقعی Xray و یک درخواست HTTP از داخل تونل تست شده، نه پینگ ساده.<br><b>NargolVPN</b>" + (site ? " · " + esc(site) : "") + "</footer>",
    '<div class="toast" id="toast">کپی شد</div>',
    "</div><script>",
    "function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},1500)}",
    "function put(text){if(navigator.clipboard&&window.isSecureContext){return navigator.clipboard.writeText(text)}return new Promise(function(res,rej){var a=document.createElement('textarea');a.value=text;a.style.position='fixed';a.style.opacity=0;document.body.appendChild(a);a.select();try{document.execCommand('copy')?res():rej(new Error('copy'))}catch(e){rej(e)}document.body.removeChild(a)})}",
    "document.getElementById('copysub').addEventListener('click',function(){put(" + JSON.stringify(subUrl) + ").then(function(){toast('لینک ساب کپی شد')},function(){toast('کپی نشد، دستی انتخاب کن')})});",
    "var rows=[].slice.call(document.querySelectorAll('.row'));",
    "document.querySelectorAll('.c').forEach(function(b){b.addEventListener('click',function(){put(b.dataset.u).then(function(){toast('کانفیگ کپی شد')},function(){toast('کپی نشد')})})});",
    "var protos={};rows.forEach(function(r){protos[r.dataset.proto]=(protos[r.dataset.proto]||0)+1});",
    "var filters=document.getElementById('filters'),active='*';",
    "function chip(label,key){var b=document.createElement('button');b.className='f'+(key===active?' on':'');b.textContent=label;b.onclick=function(){active=key;[].forEach.call(filters.children,function(c){c.classList.remove('on')});b.classList.add('on');apply()};return b}",
    "filters.appendChild(chip('همه ('+rows.length+')','*'));Object.keys(protos).sort().forEach(function(p){filters.appendChild(chip(p+' ('+protos[p]+')',p))});",
    "var q=document.getElementById('q');function apply(){var term=q.value.trim().toLowerCase(),seen=0;rows.forEach(function(r){var ok=(active==='*'||r.dataset.proto===active)&&(!term||r.dataset.find.indexOf(term)>=0);r.hidden=!ok;if(ok)seen++});document.getElementById('empty').hidden=seen>0}",
    "q.addEventListener('input',apply);",
    "fetch('/api/configs').then(function(r){return r.json()}).then(function(d){var map={};(d.items||[]).forEach(function(it){map[(it.host||'')+':'+(it.port||'')]=it.latency_ms});document.querySelectorAll('.lat').forEach(function(s){var ms=map[s.dataset.host];if(!ms)return;var tone=ms<350?'#3ddc97':(ms<800?'#ffb454':'#8b95a6');s.textContent=Math.round(ms)+'ms';s.style.color=tone})}).catch(function(){});",
    "</script></body></html>",
  ].join(String.fromCharCode(10));

  return body;
}

export function renderLandingPage(input) {
  const { base, subs = [], irMode = "tested", repo = "", branch = "main", site = "" } = input;
  const byName = {};
  let latest = 0;
  for (const row of subs) {
    byName[row.name] = row;
    if (Number(row.updated_at || 0) > latest) latest = Number(row.updated_at);
  }
  const chunksOf = (family) =>
    subs
      .filter((item) => new RegExp("^" + family + "\\d+$").test(item.name))
      .sort((a, b) => Number(a.name.slice(family.length)) - Number(b.name.slice(family.length)));

  const cards = [
    {
      family: "global",
      icon: "🌍",
      title: "ساب جهانی",
      badge: "پیشنهادی",
      primary: true,
      desc: "سرورهای سالم و تست‌شده با بهترین تنوع کشور و اولویت VLESS و VMess.",
    },
    {
      family: "ir",
      icon: "🇮🇷",
      title: "ساب مناسب ایران",
      badge: irMode === "tested" ? "تست‌شده از ایران" : "منتخب Reality / TLS",
      primary: false,
      desc: irMode === "tested"
        ? "کانفیگ‌هایی که از داخل شبکهٔ ایران با موفقیت تست شده‌اند."
        : "گزیده‌ای از سرورهای TLS، Reality و سازگار با پورت‌های CDN.",
    },
    {
      family: "all",
      icon: "📦",
      title: "ساب کامل",
      badge: "همه سرورها",
      primary: false,
      desc: "تمامی کانفیگ‌های زندهٔ حال حاضر در یک لینک واحد.",
    },
  ].filter((item) => byName[item.family] && Number(byName[item.family].count) > 0);

  const cardsHtml = cards.map((item) => {
    const main = byName[item.family];
    const url = base + "/sub/" + item.family;
    const chunks = chunksOf(item.family);
    const pills = chunks.length > 1
      ? '<div class="chunks"><span class="clbl">بسته‌های ۵۰تایی:</span>' + chunks.map((ch) =>
          '<a class="pill" href="/sub/' + esc(ch.name) + '">بخش ' + esc(ch.name.slice(item.family.length)) +
          " <b>" + esc(ch.count) + "</b></a>").join("") + "</div>"
      : "";
    return '<section class="scard' + (item.primary ? " main" : "") + '">' +
      '<div class="shead"><div class="stitle"><span>' + item.icon + "</span><div><b>" + esc(item.title) +
      '</b><small class="sbadge">' + esc(item.badge) + '</small></div></div>' +
      '<div class="scount"><b>' + esc(main.count) + "</b><span>سرور</span></div></div>" +
      '<p class="sdesc">' + esc(item.desc) + "</p>" +
      '<div class="surl" dir="ltr">' + esc(url) + "</div>" +
      '<div class="sactions">' +
      '<button class="btn' + (item.primary ? " primary" : "") + '" data-copy="' + esc(url) + '">کپی لینک ساب</button>' +
      '<a class="btn ghost" href="/sub/' + esc(item.family) + '">مشاهده سرورها</a>' +
      "</div>" + pills + "</section>";
  }).join("");

  const mirrorHtml = repo && repo.indexOf("/") > 0
    ? '<section class="guide"><h2>🪞 لینک کمکی (آینهٔ گیت‌هاب)</h2>' +
      '<p class="gtext">اگر روی اینترنت شما دامنهٔ اصلی کند یا ناپایدار است، از آینهٔ گیت‌هاب استفاده کنید:</p>' +
      '<div class="mbtns">' +
      '<button class="mbtn" data-copy="https://raw.githubusercontent.com/' + esc(repo) + "/" + esc(branch) + '/subs/global.txt">کپی آینهٔ جهانی</button>' +
      '<button class="mbtn" data-copy="https://raw.githubusercontent.com/' + esc(repo) + "/" + esc(branch) + '/subs/ir.txt">کپی آینهٔ ایران</button>' +
      "</div></section>"
    : "";

  return [
    "<!doctype html>",
    '<html lang="fa" dir="rtl"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
    '<meta name="color-scheme" content="dark">',
    '<meta name="theme-color" content="#080a0d">',
    "<title>NargolVPN · کانفیگ‌های رایگان و تست‌شدهٔ V2Ray</title>",
    "<style>",
    ":root{--bg:#080a0d;--card:#12161d;--card2:#171c25;--line:#242b37;--text:#eef2f7;--muted:#8b95a6;--accent:#3ddc97;--radius:18px}",
    "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}",
    "body{margin:0;color:var(--text);line-height:1.7;padding:0 0 44px;",
    'font-family:"Vazirmatn",system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;',
    "background:radial-gradient(920px 440px at 85% -10%,#122b21 0%,transparent 62%),radial-gradient(760px 380px at 8% 0%,#141d31 0%,transparent 56%),var(--bg)}",
    ".wrap{max-width:680px;margin:0 auto;padding:16px 14px}",
    ".top{position:sticky;top:0;z-index:9;backdrop-filter:blur(14px);background:#080a0dcc;border-bottom:1px solid var(--line);margin:0 -14px 16px;padding:10px 14px;display:flex;align-items:center;gap:10px}",
    ".brand{display:flex;align-items:center;gap:8px;font-weight:800;font-size:17px;letter-spacing:.2px}",
    ".dot{width:9px;height:9px;border-radius:50%;background:var(--accent);box-shadow:0 0 12px var(--accent)}",
    ".live{margin-inline-start:auto;font-size:11.5px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:4px 11px;white-space:nowrap}",
    ".live b{color:var(--accent);font-weight:700}",
    ".hero{background:linear-gradient(180deg,var(--card2),var(--card));border:1px solid var(--line);border-radius:var(--radius);padding:20px 18px;margin-bottom:14px}",
    ".hero h1{margin:0 0 6px;font-size:21px;font-weight:800;line-height:1.4}",
    ".hero p{margin:0;color:var(--muted);font-size:13px}",
    ".tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}",
    ".tag{font-size:11px;color:#cfe7dc;background:#0e1f19;border:1px solid #1d4a3a;border-radius:999px;padding:3px 10px}",
    ".scard{background:linear-gradient(180deg,var(--card2),var(--card));border:1px solid var(--line);border-radius:var(--radius);padding:16px;margin-bottom:12px}",
    ".scard.main{border-color:#1f4c3b;box-shadow:0 8px 28px #0a1f1640}",
    ".shead{display:flex;align-items:center;justify-content:space-between;gap:12px}",
    ".stitle{display:flex;align-items:center;gap:10px;min-width:0}",
    ".stitle>span{font-size:24px;line-height:1}",
    ".stitle b{display:block;font-size:15.5px;font-weight:800}",
    ".sbadge{display:inline-block;margin-top:2px;font-size:10.5px;color:var(--muted);background:#0d121a;border:1px solid var(--line);border-radius:999px;padding:1px 8px}",
    ".scard.main .sbadge{color:var(--accent);background:#0f2a20;border-color:#1d4a3a}",
    ".scount{text-align:center;background:#0d121a;border:1px solid var(--line);border-radius:13px;padding:6px 12px;flex:0 0 auto}",
    ".scount b{display:block;font-size:18px;font-weight:800;line-height:1.1;color:var(--accent)}",
    ".scount span{font-size:10px;color:var(--muted)}",
    ".sdesc{margin:10px 0 12px;font-size:12.5px;color:var(--muted)}",
    ".surl{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11.5px;color:#cdd7e4;background:#0b0f15;border:1px solid var(--line);border-radius:11px;padding:8px 11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}",
    ".sactions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}",
    ".btn{display:flex;align-items:center;justify-content:center;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:#1b222e;color:var(--text);font:inherit;font-size:13px;font-weight:700;cursor:pointer;text-decoration:none;transition:.15s}",
    ".btn.primary{background:linear-gradient(180deg,#3ddc97,#2ab97c);color:#06231a;border-color:transparent}",
    ".btn.ghost{background:#0e131b;color:#cfd7e3}",
    ".btn:active,.mbtn:active{transform:scale(.98)}",
    ".chunks{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:11px;padding-top:11px;border-top:1px dashed var(--line)}",
    ".clbl{font-size:11px;color:var(--muted);margin-inline-end:2px}",
    ".pill{font-size:11.5px;text-decoration:none;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:3px 10px;background:#0e131b}",
    ".pill b{color:var(--text);margin-inline-start:3px}",
    ".guide{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:16px;margin-top:12px}",
    ".guide h2{margin:0 0 8px;font-size:14.5px;font-weight:800}",
    ".gtext{margin:0 0 10px;font-size:12px;color:var(--muted)}",
    ".steps{margin:0;padding-inline-start:18px;font-size:12.5px;color:#cfd7e3;line-height:1.9}",
    ".mbtns{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
    ".mbtn{padding:9px 10px;border-radius:11px;border:1px solid var(--line);background:#161c26;color:var(--text);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}",
    "footer{margin-top:22px;color:var(--muted);font-size:11px;text-align:center;line-height:1.9}",
    "footer b{color:#c9d2de}",
    ".toast{position:fixed;inset-inline:0;bottom:20px;margin:auto;width:max-content;max-width:88%;background:var(--accent);color:#06231a;font-weight:800;font-size:12.5px;padding:9px 18px;border-radius:999px;opacity:0;transform:translateY(10px);transition:.2s;pointer-events:none;z-index:20}",
    ".toast.show{opacity:1;transform:translateY(0)}",
    "@media(max-width:430px){.sactions,.mbtns{grid-template-columns:1fr}}",
    "</style></head><body><div class=\"wrap\">",
    '<div class="top"><div class="brand"><span class="dot"></span>NargolVPN</div>' +
    (latest ? '<span class="live">بروزرسانی <b>' + esc(agoText(latest)) + "</b></span>" : "") + "</div>",
    '<section class="hero"><h1>کانفیگ‌های رایگان و تست‌شدهٔ V2Ray</h1>' +
    "<p>هر ساعت جمع‌آوری و با هستهٔ واقعی Xray تست می‌شوند تا فقط سرورهای آمادهٔ اتصال منتشر شوند.</p>" +
    '<div class="tags"><span class="tag">✅ تست واقعی Xray</span><span class="tag">🔄 آپدیت ساعتی</span><span class="tag">🌍 تفکیک کشور و پروتکل</span></div></section>',
    cardsHtml || '<section class="guide"><p class="gtext">سرورها در حال آماده‌سازی هستند؛ لطفاً چند دقیقه دیگر دوباره سر بزنید.</p></section>',
    mirrorHtml,
    '<section class="guide"><h2>📱 راهنمای سریع اتصال</h2><ol class="steps">' +
    "<li>روی دکمهٔ <b>کپی لینک ساب</b> بزنید.</li>" +
    '<li>در اپلیکیشن‌هایی مثل <b dir="ltr">v2rayNG · Hiddify · NekoBox · Streisand</b> گزینهٔ افزودن اشتراک از کلیپ‌بورد را بزنید.</li>' +
    "<li>بروزرسانی خودکار اشتراک را روی هر ۱ تا ۲ ساعت بگذارید.</li>" +
    "</ol></section>",
    "<footer><b>NargolVPN</b> · " + (latest ? esc(stampText(latest)) : "سرویس اشتراک ساعتی") +
    (site ? " · " + esc(site) : "") + "</footer>",
    '<div class="toast" id="toast">لینک کپی شد</div>',
    "</div><script>",
    "function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},1500)}",
    "function put(text){if(navigator.clipboard&&window.isSecureContext){return navigator.clipboard.writeText(text)}return new Promise(function(res,rej){var a=document.createElement('textarea');a.value=text;a.style.position='fixed';a.style.opacity=0;document.body.appendChild(a);a.select();try{document.execCommand('copy')?res():rej(new Error('copy'))}catch(e){rej(e)}document.body.removeChild(a)})}",
    "document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){put(b.dataset.copy).then(function(){toast('لینک ساب کپی شد')},function(){toast('کپی نشد، آدرس را دستی کپی کنید')})})});",
    "</script></body></html>",
  ].join(String.fromCharCode(10));
}

function agoText(updatedAt) {
  const ts = Number(updatedAt) * 1000;
  if (!ts) return "—";
  const minutes = Math.max(0, Math.round((Date.now() - ts) / 60000));
  if (minutes < 1) return "همین حالا";
  if (minutes < 60) return minutes + " دقیقه پیش";
  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours + " ساعت پیش";
  return Math.round(hours / 24) + " روز پیش";
}

function stampText(updatedAt) {
  const ts = Number(updatedAt) * 1000;
  if (!ts) return "—";
  const date = new Date(ts);
  const pad = (n) => String(n).padStart(2, "0");
  return date.getUTCFullYear() + "-" + pad(date.getUTCMonth() + 1) + "-" + pad(date.getUTCDate()) +
    " " + pad(date.getUTCHours()) + ":" + pad(date.getUTCMinutes()) + " UTC";
}

export function wantsHtml(request) {
  const url = new URL(request.url);
  const forced = url.searchParams.get("format");
  if (forced === "raw") return false;
  if (forced === "html") return true;
  const ua = request.headers.get("user-agent") || "";
  if (CLIENT_UA.test(ua)) return false;
  if (request.headers.get("sec-fetch-mode") === "navigate") return true;
  const low = ua.toLowerCase();
  return BROWSER_HINTS.some((hint) => low.includes(hint));
}

const BROWSER_HINTS = ["mozilla", "chrome", "safari", "firefox", "edg", "opr"];

const CLIENT_UA = /(v2ray|clash|sing-?box|mihomo|shadowrocket|stash|quantumult|surge|loon|hiddify|nekobox|nekoray|karing|streisand|surfboard|foxray|shadowsocks|trojan|wireguard|openvpn|husi|sagernet)/i;