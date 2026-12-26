/* JoMain Kurikulum 2027: fungsi kongsi (kod akses, bunyi, suara, simpanan).
   Perlu dimuatkan SELEPAS assets/pass.js. */
window.K27 = (function(){
  const app = () => document.getElementById("app");

  /* ===== Simpanan (selamat jika localStorage disekat) ===== */
  function load(k, def){ try{ const v = localStorage.getItem(k); return v===null ? def : JSON.parse(v); }catch(e){ return def; } }
  function save(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }

  /* ===== Utiliti ===== */
  const shuffle = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const rand = (lo, hi) => lo + Math.floor(Math.random()*(hi-lo+1));
  const pick = a => a[Math.floor(Math.random()*a.length)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function starsHTML(n, cls="stars"){ return `<div class="${cls}" aria-label="${n} bintang">${[1,2,3].map(k=>`<span class="${k<=n?"":"off"}">⭐</span>`).join("")}</div>`; }
  function starsFor(score, total){ const p = total ? score/total : 0; return p>=0.9?3:p>=0.6?2:p>0?1:0; }

  /* ===== Bunyi ===== */
  let sound = load("k27-sound", true);
  let ac;
  function tone(freqs){
    if(!sound) return;
    try{
      ac = ac || new (window.AudioContext||window.webkitAudioContext)();
      const t = ac.currentTime;
      freqs.forEach((f,i)=>{
        const o=ac.createOscillator(), g=ac.createGain(), s=t+i*0.12;
        o.type="triangle"; o.frequency.value=f;
        g.gain.setValueAtTime(0.0001,s); g.gain.exponentialRampToValueAtTime(0.22,s+0.02); g.gain.exponentialRampToValueAtTime(0.0001,s+0.26);
        o.connect(g).connect(ac.destination); o.start(s); o.stop(s+0.3);
      });
    }catch(e){}
  }
  const good = () => tone([523,659,784]);
  const bad = () => tone([220,185]);
  const fanfare = () => tone([523,659,784,1047]);

  /* ===== Suara (hanya jika ada suara Bahasa Melayu / Indonesia) ===== */
  let voice = null;
  function loadVoices(){
    if(!("speechSynthesis" in window)) return;
    const vs = speechSynthesis.getVoices();
    voice = vs.find(v=>/^ms/i.test(v.lang)) || vs.find(v=>/^id/i.test(v.lang)) || null;
    document.body.classList.toggle("can-speak", !!voice);
  }
  if("speechSynthesis" in window){ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function speak(text){
    if(!sound || !voice || !text) return;
    try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text); u.voice=voice; u.lang=voice.lang; u.rate=0.8; speechSynthesis.speak(u); }catch(e){}
  }
  function toggleSound(){ sound = !sound; save("k27-sound", sound); if(!sound && "speechSynthesis" in window) speechSynthesis.cancel(); return sound; }
  const soundBtn = () => `<button class="ghost" data-act="sound" aria-label="${sound?"Matikan bunyi":"Hidupkan bunyi"}" style="padding:4px 10px">${sound?"🔊":"🔇"}</button>`;

  /* ===== Kod akses ===== */
  async function sha256(t){
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
  }
  /* cfg: { titleHTML, title, salt, store, hashes:[...], placeholder, wa } */
  function boot(cfg, onReady){
    const hashes = new Set(cfg.hashes);
    let saved = null;
    try{ saved = localStorage.getItem(cfg.store); }catch(e){}
    if(saved && (hashes.has(saved) || (window.jmPass && jmPass.valid(saved)))) return onReady();
    app().innerHTML = `
      <h1 class="title" aria-label="${esc(cfg.title)}">${cfg.titleHTML}</h1>
      <div class="gate">
        <p class="lede">Masukkan kod akses untuk membuka permainan. Kod ini diberikan selepas pembayaran dan hanya perlu dimasukkan sekali pada setiap peranti. Pas Tahun 1 juga boleh digunakan.</p>
        <label for="key">Kod akses</label>
        <input id="key" class="key" placeholder="${esc(cfg.placeholder)}" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false">
        <button class="next" id="unlock">Buka permainan</button>
        <div class="err" id="err" aria-live="polite"></div>
        <p class="hint">Tiada kod? <a href="https://wa.me/601163927569?text=${encodeURIComponent(cfg.wa)}" target="_blank" rel="noopener">WhatsApp untuk beli</a>.</p>
      </div>`;
    const inp = document.getElementById("key"), err = document.getElementById("err"), btn = document.getElementById("unlock");
    async function go(){
      err.textContent = ""; inp.classList.remove("bad");
      if(!(window.crypto && crypto.subtle)){ err.textContent = "Pelayar ini tidak menyokong semakan kod. Cuba buka dengan Chrome atau Safari."; return; }
      btn.disabled = true;
      const n = inp.value.toUpperCase().replace(/[^A-Z0-9]/g,"");
      let h = null;
      if(n.length >= 8){
        const x = await sha256(cfg.salt + n);
        h = hashes.has(x) ? x : (window.jmPass ? await jmPass.check(inp.value) : null);
      }
      btn.disabled = false;
      if(h){ try{ localStorage.setItem(cfg.store, h); }catch(e){} good(); onReady(); }
      else { void inp.offsetWidth; inp.classList.add("bad"); err.textContent = "Kod tidak sah. Semak semula ejaan kod anda."; bad(); }
    }
    btn.addEventListener("click", go);
    inp.addEventListener("keydown", e=>{ if(e.key==="Enter") go(); });
    inp.focus();
  }

  /* ===== Keputusan Diagnostik 3M (dikongsi antara permainan) ===== */
  const diag = () => load("k27-diag", null);

  return { load, save, shuffle, rand, pick, esc, starsHTML, starsFor, tone, good, bad, fanfare, speak, toggleSound, soundBtn,
           get sound(){ return sound; }, boot, diag };
})();
