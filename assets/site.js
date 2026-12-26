/* JoMain: logik laman web. Biasanya anda tidak perlu mengubah fail ini.
   Kandungan produk diubah dalam data/products.js */
(function(){
const D = window.CK;
const BASE = document.body.dataset.base || "";
const PAGE = document.body.dataset.page || "";
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const WAICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
const wa = msg => `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(msg)}`;
const waBtn = (msg, label, cls="") => `<a class="btn wa ${cls}" href="${wa(msg)}" target="_blank" rel="noopener">${WAICON}<span>${esc(label)}</span></a>`;
const levelName = id => (D.levels.find(l => l.id === id) || {}).name || id;
const prod = id => D.products.find(p => p.id === id);
const isFree = p => !!(p.freeUntil && Date.now() < Date.parse(p.freeUntil));
const priceHtml = p => isFree(p) ? `<span class="price free">${esc(p.freeLabel || "PERCUMA")}</span>` : (p.price != null ? `<span class="price">RM${p.price}</span>` : `<span class="price ask">Tanya harga</span>`);
const link = p => `${BASE}produk.html?id=${encodeURIComponent(p.id)}`;
const tags = p => `<div class="tags">${p.isNew ? '<span class="tag new">Baharu</span>' : ""}<span class="tag s-${slug(p.subject)}">${esc(p.subject)}</span><span class="tag">${esc(levelName(p.level))}</span></div>`;

/* ---------- header & footer ---------- */
const NAV = [["index.html","Utama","home"],["kedai.html","Kedai","kedai"],["pakej.html","Pakej dan pas","pakej"],["pusat.html","Pusat tuisyen","pusat"],["sumber.html","Sumber percuma","sumber"],["cara-beli.html","Cara beli","carabeli"]];
const hdr = $("#hdr");
if (hdr) hdr.innerHTML = `<div class="site-head"><a class="brand" href="${BASE}index.html" aria-label="JoMain, laman utama"><i>Jo</i>Main</a>
  ${waBtn("Salam, saya ada pertanyaan tentang JoMain.","WhatsApp kami","small")}</div>
  <nav class="nav" aria-label="Menu utama">${NAV.map(([h,t,k]) => `<a href="${BASE}${h}" ${k===PAGE?'aria-current="page"':""}>${t}</a>`).join("")}</nav>`;
const ftr = $("#ftr");
if (ftr) ftr.innerHTML = `<div class="site-foot"><div class="row">
  <div><b>JoMain</b><br>Main sambil belajar. Permainan belajar untuk kanak-kanak Malaysia.<br>WhatsApp ${esc(D.whatsappDisplay)}</div>
  <nav aria-label="Pautan bawah">${NAV.slice(1).map(([h,t]) => `<a href="${BASE}${h}">${t}</a>`).join("")}</nav></div>
  <p>© ${new Date().getFullYear()} JoMain</p></div>`;

/* ---------- product card ---------- */
function card(p){
  return `<article class="pcard"><a class="shot" href="${link(p)}" tabindex="-1" aria-hidden="true"><img src="${BASE}${p.img[0]}" alt="" loading="lazy"></a>
    <div class="body">${tags(p)}<h3><a href="${link(p)}">${esc(p.name)}</a></h3><p>${esc(p.short)}</p>
    <div class="foot">${priceHtml(p)}<a class="btn ghost small" href="${link(p)}">Lihat produk</a></div></div></article>`;
}

/* Produk dikumpulkan ikut tahap/silibus (susunan dalam D.levels) */
function grouped(list){
  return D.levels.map(l => {
    const items = list.filter(p => p.level === l.id);
    if (!items.length) return "";
    return `<div class="pgroup"><h3 class="pgroup-h">${esc(l.name)}</h3>${l.note ? `<p class="sub">${esc(l.note)}</p>` : ""}
      <div class="grid">${items.map(card).join("")}</div></div>`;
  }).join("");
}
const passLevels = pass => pass.levels || [pass.level];

/* ---------- pages ---------- */
const R = {};

R.home = () => {
  const g = $("#featured"); if (g) g.innerHTML = grouped(D.products);
  const pass = D.passes[0], ps = $("#passband");
  if (ps && pass) ps.innerHTML = passBlock(pass);
  const rs = $("#reslist"); if (rs) rs.innerHTML = resCards();
  demo();
};

R.kedai = () => {
  const q = new URLSearchParams(location.search);
  const G = D.groups || [];
  let gp = q.get("kumpulan") || "", sj = q.get("subjek") || "all";
  if (!G.find(g => g.id === gp)) { const lv = q.get("tahap"); const hit = lv && G.find(g => g.sections.some(x => x.levels.includes(lv))); gp = hit ? hit.id : (G[0] ? G[0].id : ""); }
  const lvBox = $("#f-level"), sjBox = $("#f-subject"), out = $("#shop");
  const chips = (box, items, cur, key) => box.innerHTML = items.map(([v,t]) => `<button class="chip" data-k="${key}" data-v="${esc(v)}" aria-pressed="${v===cur}">${esc(t)}</button>`).join("");
  const levelBlock = (id, items) => {
    const l = D.levels.find(x => x.id === id) || {id, name:id};
    if (!items.length) return `<div class="pgroup soon"><h4 class="lv-h">${esc(l.name)}</h4>${l.note ? `<p class="sub">${esc(l.note)}</p>` : ""}<p class="soon-t">Akan datang. <a href="${wa(`Salam, saya berminat dengan permainan JoMain untuk ${l.name}. Boleh maklumkan bila siap?`)}" target="_blank" rel="noopener">Maklumkan saya bila siap</a></p></div>`;
    return `<div class="pgroup"><h4 class="lv-h">${esc(l.name)}</h4>${l.note ? `<p class="sub">${esc(l.note)}</p>` : ""}<div class="grid">${items.map(card).join("")}</div></div>`;
  };
  function draw(){
    const g = G.find(x => x.id === gp);
    const lvIds = g ? g.sections.flatMap(x => x.levels) : [];
    const inGroup = D.products.filter(p => lvIds.includes(p.level));
    const subjects = [...new Set(inGroup.map(p => p.subject))];
    if (sj !== "all" && !subjects.includes(sj)) sj = "all";
    chips(lvBox, G.map(x => [x.id, x.name]), gp, "gp");
    chips(sjBox, subjects.length > 1 ? [["all","Semua subjek"], ...subjects.map(s => [s,s])] : [], sj, "sj");
    const pick = id => inGroup.filter(p => p.level === id && (sj === "all" || p.subject === sj));
    out.innerHTML = g ? g.sections.map(sec => {
      const blocks = sec.levels.map(id => [id, pick(id)]).filter(([id, its]) => its.length || sj === "all");
      if (!blocks.length) return "";
      const full = blocks.filter(([id, its]) => its.length), soon = blocks.filter(([id, its]) => !its.length).map(([id]) => (D.levels.find(x => x.id === id) || {name:id}).name);
      const soonHtml = soon.length ? `<p class="soon-t"><b>Akan datang:</b> ${soon.map(esc).join(" · ")}. <a href="${wa(`Salam, saya berminat dengan permainan JoMain untuk ${soon.join(", ")}. Boleh maklumkan bila siap?`)}" target="_blank" rel="noopener">Maklumkan saya bila siap</a></p>` : "";
      return `<section class="ksec"><h2 class="ksec-h">${esc(sec.name)}</h2>${sec.note ? `<p class="sub">${esc(sec.note)}</p>` : ""}${full.map(([id, its]) => levelBlock(id, its)).join("")}${soonHtml}</section>`;
    }).join("") : "";
    const u = new URL(location.href); u.searchParams.delete("tahap"); u.searchParams.set("kumpulan", gp); sj==="all"?u.searchParams.delete("subjek"):u.searchParams.set("subjek",sj);
    history.replaceState(null, "", u);
  }
  document.querySelector(".filters").addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return;
    if (b.dataset.k==="gp") { gp = b.dataset.v; sj = "all"; } else sj = b.dataset.v; draw(); });
  draw();
};

R.produk = () => {
  const p = prod(new URLSearchParams(location.search).get("id")), box = $("#product");
  if (!p){ box.innerHTML = `<div class="empty" style="margin:40px 0">Produk ini tidak dijumpai. <a href="${BASE}kedai.html">Lihat semua produk di kedai</a>.</div>`; return; }
  document.title = `${p.name}: JoMain`;
  const pass = D.passes.find(x => passLevels(x).includes(p.level));
  const related = D.products.filter(x => x.id !== p.id && x.level === p.level).slice(0,3);
  box.innerHTML = `<p class="crumb"><a href="${BASE}kedai.html">Kedai</a> / ${esc(p.name)}</p>
  <div class="pdetail">
    <div class="phones">${p.img.map(s => `<div class="phone"><img src="${BASE}${s}" alt="Paparan ${esc(p.name)}"></div>`).join("")}</div>
    <div>${tags(p)}<h1>${esc(p.name)}</h1><p class="short">${esc(p.short)}</p>
      <div class="buybox">${isFree(p) ? `<div class="row">${priceHtml(p)}<a class="btn ink" href="${BASE}${p.game}">Main sekarang</a></div><p class="alt">Tiada kod atau pendaftaran diperlukan dalam tempoh percuma.</p>` : `<div class="row">${priceHtml(p)}${waBtn(p.wa, p.price != null ? "Beli melalui WhatsApp" : "Tanya melalui WhatsApp")}</div>
      <p class="alt">Sudah ada kod? <a href="${BASE}${p.game}">Buka permainan</a>.</p>`}
      ${pass ? `<p class="alt">Atau dapatkan semua permainan ${passLevels(pass).map(l => esc(levelName(l))).join(" dan ")} dengan <a href="${BASE}pakej.html">${esc(pass.name)}, dari RM${pass.founderPrice||pass.price}</a>.</p>` : ""}</div>
      <h3>Apa yang ada di dalamnya</h3><ul class="feat">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      <p>${esc(p.desc)}</p>
      <p class="crumb">${esc(p.type)}. Main terus di telefon, tablet atau komputer. Tiada aplikasi perlu dimuat turun.</p></div>
  </div>
  ${related.length ? `<section><h2>Produk lain untuk ${esc(levelName(p.level))}</h2><div class="grid" style="margin-top:18px">${related.map(card).join("")}</div></section>` : ""}`;
};

function passBlock(pass){
  const lv = passLevels(pass), items = D.products.filter(p => lv.includes(p.level)), total = items.reduce((s,p) => s + (p.price||0), 0);
  const now = pass.founderPrice || pass.price;
  const lists = lv.map(l => { const its = items.filter(p => p.level === l); return its.length ? `<p style="margin:12px 0 4px"><b>${esc(levelName(l))}</b></p><ul>${its.map(p => `<li>${esc(p.name)}</li>`).join("")}</ul>` : ""; }).join("");
  return `<div class="pass"><div><h2>${esc(pass.name)}</h2>
    <p>Semua permainan ${lv.map(l => esc(levelName(l))).join(" dan ")} dalam satu kod, selama ${esc(pass.period)}. Permainan baharu yang ditambah dalam tempoh pas turut dimasukkan.</p>
    ${lists}</div>
    <div><div class="value">Nilai jika dibeli satu persatu: RM${total}</div>
    <div class="price">RM${now}${pass.founderPrice ? `<s>RM${pass.price}</s>` : ""}</div>
    ${pass.founderNote ? `<div class="note">${esc(pass.founderNote)}</div>` : ""}
    ${waBtn(pass.wa, `Beli ${pass.name}`)}</div></div>`;
}
function bundleBlock(b){
  const items = b.items.map(prod).filter(Boolean), total = items.reduce((s,p) => s + p.price, 0);
  return `<div class="bundle"><div><h3>${esc(b.name)}</h3><p>${items.map(p => esc(p.name)).join(" dan ")}</p></div>
    <div class="row" style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><span class="price">RM${b.price}<s>RM${total}</s></span>${waBtn(b.wa,"Beli pakej")}</div></div>`;
}
R.pakej = () => {
  $("#passes").innerHTML = D.passes.map(passBlock).join("");
  $("#bundles").innerHTML = D.bundles.map(bundleBlock).join("");
};

function resCards(){
  return (D.freeGames || []).map(g => `<a class="rcard" href="${BASE}${g.url}" style="border-width:3px"><span class="kind">🎁 Permainan percuma</span><h3>${esc(g.title)}</h3><p>${esc(g.summary)}</p></a>`).join("")
    + D.articles.map(a => `<a class="rcard" href="${BASE}${a.url}"><span class="kind">Artikel</span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p></a>`).join("")
    + D.freebies.map(f => `<a class="rcard" href="${BASE}${f.url}" download><span class="kind">PDF percuma untuk dicetak</span><h3>${esc(f.title)}</h3><p>${esc(f.summary)}</p></a>`).join("");
}
R.sumber = () => { $("#reslist").innerHTML = resCards(); };

/* ---------- mini game on the home page ---------- */
function demo(){
  const box = $("#demo"); if (!box) return;
  const WORDS = [[["ku","cing"],"🐱","Betul, kucing! Ada 124 perkataan lagi dalam JoMain Suku Kata."],[["bu","ku"],"📘","Betul, buku!"],[["se","ko","lah"],"🏫","Betul, sekolah! Perkataan panjang pun mudah."]];
  const EXTRA = ["ta","ma","ri","pa","nga","lu"];
  let w = 0, tiles = [], filled = [];
  const sh = a => { a = a.slice(); for (let i = a.length-1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
  const q = s => box.querySelector(s);
  function setup(){ const [syl,pic] = WORDS[w]; tiles = sh([...syl, ...sh(EXTRA.filter(x => !syl.includes(x))).slice(0,2)]).map((t,i) => ({t,i,used:false}));
    filled = syl.map(() => null); q(".pic").textContent = pic; q(".msg").textContent = ""; q(".msg").className = "msg"; q(".again").hidden = true; render(false); }
  function render(done){
    q(".slots").className = "slots" + (done ? " ok" : "");
    q(".slots").innerHTML = filled.map((id,k) => `<button class="slot ${id!==null?"full":""}" data-k="${k}" ${done?"disabled":""} aria-label="Petak ${k+1}">${id!==null?tiles[id].t:""}</button>`).join("");
    q(".tiles").innerHTML = tiles.map(x => `<button class="tile" data-i="${x.i}" ${x.used||done?"disabled":""}>${x.t}</button>`).join("");
  }
  box.addEventListener("click", e => {
    const t = e.target.closest(".tile"), s = e.target.closest(".slot"), a = e.target.closest(".again");
    if (a){ w = (w+1) % WORDS.length; return setup(); }
    if (s && !s.disabled){ const k = +s.dataset.k, id = filled[k]; if (id===null) return; tiles[id].used = false; filled[k] = null; return render(false); }
    if (!t) return; const x = tiles[+t.dataset.i], k = filled.indexOf(null); if (x.used || k < 0) return;
    x.used = true; filled[k] = x.i;
    if (!filled.includes(null)){
      if (filled.map(id => tiles[id].t).join("") === WORDS[w][0].join("")){ render(true); q(".msg").textContent = WORDS[w][2]; q(".msg").className = "msg ok"; q(".again").hidden = false; return; }
      render(false); q(".slots").classList.add("no"); q(".msg").textContent = "Belum tepat. Cuba lagi!";
      setTimeout(() => { filled.forEach(id => { if (id!==null) tiles[id].used = false; }); filled = filled.map(() => null); render(false); }, 600); return;
    }
    render(false);
  });
  setup();
}

/* Fill any [data-wa] buttons written directly in page HTML */
document.querySelectorAll("[data-wa]").forEach(el => { el.outerHTML = waBtn(el.dataset.wa, el.textContent.trim(), el.dataset.cls || ""); });

/* ---------- demo percuma & halaman tempahan ---------- */
const fmt = n => Number.isInteger(n) ? String(n) : n.toFixed(2);
const refCode = () => (window.jmRef && window.jmRef()) || "";
const DEMO_IDS = ["suku-kata","matematik","sains","english","arked","prasekolah"]; // permainan yang menyokong ?demo=1
R.demo = () => {
  const list = DEMO_IDS.map(prod).filter(Boolean);
  $("#demos").innerHTML = list.map(p => `<article class="pcard"><a class="shot" href="${BASE}${p.game}?demo=1" tabindex="-1" aria-hidden="true"><img src="${BASE}${p.img[0]}" alt="" loading="lazy"></a>
    <div class="body">${tags(p)}<h3>${esc(p.name)}</h3><p>${esc(p.short)}</p>
    <div class="foot"><a class="btn ink small" href="${BASE}${p.game}?demo=1">Cuba percuma</a><a class="btn ghost small" href="${link(p)}">RM${fmt(p.price)}</a></div></div></article>`).join("");
};

R.bayar = () => {
  const items = [
    ...D.passes.map(x => ({id:x.id, name:x.name, price:x.founderPrice||x.price, kind:"pas", levels:passLevels(x), note:"Semua permainan "+passLevels(x).map(levelName).join(" dan ")})),
    ...(D.bundles||[]).map(x => ({id:x.id, name:x.name, price:x.price, kind:"pakej", note:x.items.map(i => (prod(i)||{}).name).join(" + ")})),
    ...D.products.filter(x => x.price != null && !isFree(x)).map(x => ({id:x.id, name:x.name, price:x.price, kind:"game", level:x.level, note:x.subject+", "+levelName(x.level)}))];
  const qs = new URLSearchParams(location.search), pre = (qs.get("item")||qs.get("id")||"").split(",");
  const sel = new Set(items.filter(i => pre.includes(i.id)).map(i => i.id));
  let oid = ""; try{ oid = sessionStorage.getItem("jm-oid")||""; }catch(e){}
  if (!oid){ const d=new Date(), p=n=>String(n).padStart(2,"0"); oid = "JM"+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+"-"+Math.random().toString(36).slice(2,6).toUpperCase(); try{ sessionStorage.setItem("jm-oid",oid); }catch(e){} }
  const box = $("#order");
  const covered = i => i.kind==="game" && [...sel].some(id => { const x=items.find(y=>y.id===id); return x && x.kind==="pas" && x.levels.includes(i.level); });
  const chosen = () => items.filter(i => sel.has(i.id));
  const sum = () => chosen().reduce((s,i)=>s+i.price,0);
  function draw(){
    [...sel].forEach(id => { const i=items.find(y=>y.id===id); if (i && covered(i)) sel.delete(id); });
    box.querySelector("#olist").innerHTML = items.map(i => { const c=covered(i); return `<label class="oitem ${sel.has(i.id)?"on":""} ${c?"off":""}"><input type="checkbox" data-id="${esc(i.id)}" ${sel.has(i.id)?"checked":""} ${c?"disabled":""}>
      <span class="oname"><b>${esc(i.name)}</b><small>${c?"Sudah termasuk dalam pas":esc(i.note)}</small></span><span class="oprice">RM${fmt(i.price)}</span></label>`; }).join("");
    box.querySelector("#osum").innerHTML = chosen().length ? chosen().map(i=>`<div class="srow"><span>${esc(i.name)}</span><span>RM${fmt(i.price)}</span></div>`).join("")+`<div class="srow tot"><span>Jumlah</span><span>RM${sum().toFixed(2)}</span></div>` : `<p class="muted">Belum ada produk dipilih.</p>`;
    box.querySelectorAll(".amt").forEach(e => e.textContent = chosen().length ? "RM"+sum().toFixed(2) : "");
  }
  box.addEventListener("change", e => { const c=e.target.closest("input[data-id]"); if(!c) return; c.checked?sel.add(c.dataset.id):sel.delete(c.dataset.id); draw(); });
  box.querySelector("#oid").textContent = oid;
  const r = box.querySelector("#oref"); if (r){ r.hidden = !refCode(); r.querySelector("b").textContent = refCode(); }
  box.querySelector("#osend").addEventListener("click", () => {
    const name=$("#oname").value.trim(), phone=$("#ophone").value.trim(), email=$("#oemail").value.trim(), err=$("#oerr");
    if (!chosen().length) return err.textContent="Sila pilih sekurang-kurangnya satu produk.";
    if (!name || phone.replace(/\D/g,"").length<9) return err.textContent="Sila isi nama dan nombor telefon yang betul.";
    err.textContent="";
    const msg = `Salam JoMain, saya dah bayar 😊\n\nNo. pesanan: ${oid}\nNama: ${name}\nTelefon: ${phone}${email?"\nEmel: "+email:""}\n\nProduk:\n${chosen().map(i=>"• "+i.name+" (RM"+fmt(i.price)+")").join("\n")}\n\nJumlah dibayar: RM${sum().toFixed(2)}\n\nResit pembayaran saya lampirkan.${refCode()?`\n\nRujukan: ${refCode()}`:""}`;
    window.open(wa(msg), "_blank");
  });
  draw();
};

if (R[PAGE]) R[PAGE]();
})();
