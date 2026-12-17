{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const num = id => parseInt(id.split("-")[1], 10);

// ---------- data ----------
const W = window;
const lotfMods = [...(W.LOTF0 || []), ...(W.LOTF1 || []), ...(W.LOTF2 || [])].sort((a, b) => num(a.id) - num(b.id));
const antMods = W.ANT ? W.ANT.modules.slice() : [];
if (W.CHORUS) antMods.splice(Math.max(antMods.findIndex(m => m.id === "ant-8"), 0), 0, W.CHORUS);
const BOOKS = [
  { key: "antigone", ...W.ANT, modules: antMods },
  { key: "lotf", id: "lotf", title: "Lord of the Flies", by: "William Golding · 1954", note: "Each chapter has its own module, and there are extra modules on the background, the symbols and themes, and the key lines. The quotes are kept short, so focus on who says each one and why it matters.", modules: lotfMods }
];
const MODS = {}; BOOKS.forEach(b => b.modules.forEach(m => { m.book = b; MODS[m.id] = m; }));
const ESS = W.ESSAYS || { tips: [], prompts: [] };

// ---------- storage ----------
const KEY = "lit9-final-v1";
let S = { mis: {}, best: {}, known: {}, ver: {}, done: {}, sa: {} };
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const miss = (k, on) => { if (on) S.mis[k] = (S.mis[k] || 0) + 1; else delete S.mis[k]; save(); };
const toast = t => { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 1600); };

// ---------- item lookup ----------
const ALT = W.ALT || {};
const versions = m => [m.mcq || [], ...((ALT[m.id] || []).filter(v => Array.isArray(v) && v.length))];
const qKey = (m, v, i) => v ? `mcqv|${m.id}|${v}|${i}` : `mcq|${m.id}|${i}`;
const item = k => { const p = k.split("|"); const type = p[0], m = MODS[p[1]]; if (!m) return null;
  if (type === "mcqv") { const arr = versions(m)[+p[2]]; const d = arr && arr[+p[3]]; return d ? { type: "mcq", m, d, k } : null; }
  const i = +p[2], arr = type === "mcq" ? m.mcq : type === "sa" ? m.sa : m.cards; return arr && arr[i] ? { type, m, i, d: arr[i], k } : null; };
const D = id => (S.done[id] = S.done[id] || {});
const parts = m => ["notes", "quiz", ...((m.sa || []).length ? ["write"] : [])];
const doneCount = m => parts(m).filter(x => (S.done[m.id] || {})[x]).length;
const isDone = m => doneCount(m) === parts(m).length;
const tick = m => isDone(m) ? "✓ " : "";

// ---------- renderers ----------
const mcqHTML = (k, d, n) => {
  const opts = shuffle([d[1], ...d[2]]);
  return `<div class="lfg-quiz q" data-k="${esc(k)}"><h3>${n ? n + ". " : ""}${esc(d[0])}</h3><div class="opts">${opts.map(o => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div><div class="why" hidden></div></div>`;
};
const saHTML = (k, d, n) => `<div class="lfg-quiz q sa" data-k="${esc(k)}"><h3>${n ? n + ". " : ""}${esc(d[0])}</h3><textarea id="t-${esc(k.replace(/\|/g, "_"))}" placeholder="Type your answer in full sentences, then check it"></textarea><div class="row"><button class="lfg-button" data-act="check">Check my answer</button></div><div class="res" hidden></div></div>`;

function wireMCQ(root, onAnswer) {
  root.querySelectorAll(".q[data-k]:not(.sa)").forEach(q => {
    const it = item(q.dataset.k); if (!it) return;
    q.querySelectorAll(".opts button").forEach(b => b.onclick = () => {
      if (q.dataset.done) return; q.dataset.done = 1;
      const ok = b.dataset.o === it.d[1];
      q.querySelectorAll(".opts button").forEach(x => { if (x.dataset.o === it.d[1]) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      const w = q.querySelector(".why"); w.hidden = false;
      w.innerHTML = `<span class="${ok ? "ok" : "no"}">${ok ? "That is correct." : "That is not right."}</span> ${esc(it.d[3] || "")}${ok ? "" : ` <span class="small">This one is saved to My mistakes.</span>`}`;
      miss(it.k, !ok);
      onAnswer && onAnswer(ok);
    });
  });
}
function wireSA(root, onAnswer) {
  root.querySelectorAll(".q.sa").forEach(q => {
    const it = item(q.dataset.k); if (!it) return;
    q.querySelector("[data-act=check]").onclick = () => {
      const txt = q.querySelector("textarea").value.toLowerCase();
      const kws = it.d[2] || [];
      const hits = kws.filter(w => txt.includes(w.toLowerCase().slice(0, Math.max(4, w.length - 2))));
      const r = q.querySelector(".res"); r.hidden = false;
      r.innerHTML = `<div class="model"><b>Model answer:</b> ${esc(it.d[1])}</div>
        <div class="row"><span class="small">Key ideas you used (${hits.length} of ${kws.length})</span> ${kws.map(w => `<span class="kw ${hits.includes(w) ? "hit" : "miss"}">${esc(w)}</span>`).join("")}</div>
        <div class="row"><span class="small">How did you do?</span><button class="lfg-button" data-g="1">I got it</button><button class="lfg-button lfg-outline" data-g="0">I missed parts</button></div>`;
      r.querySelectorAll("[data-g]").forEach(b => b.onclick = () => {
        const ok = b.dataset.g === "1"; miss(it.k, !ok); S.sa[it.k] = 1; const mm = it.m; if ((mm.sa || []).every((_, j) => S.sa[`sa|${mm.id}|${j}`])) D(mm.id).write = true; save();
        r.querySelectorAll("[data-g]").forEach(x => x.disabled = true);
        toast(ok ? "Nice work, that one is cleared." : "That one is saved to My mistakes."); onAnswer && onAnswer(ok);
      });
    };
  });
}

// ---------- flashcards (flip / learn / write) ----------
function deckUI(el, cards, title) {
  let mode = "learn", queue, idx, flipped, doneN, total;
  const reset = () => { queue = shuffle(cards); idx = 0; flipped = false; doneN = 0; total = cards.length; };
  reset();
  const draw = () => {
    const c = queue[idx];
    const head = `<div class="tabs">${["learn", "flip", "write"].map(m => `<button data-mode="${m}" class="${mode === m ? "lfg-button" : "lfg-button lfg-outline"}">${{ learn: "Learn", flip: "Flip through", write: "Write" }[m]}</button>`).join("")}<button class="lfg-button lfg-outline" data-act="restart">Shuffle and restart</button></div>`;
    if (!c) { el.innerHTML = head + `<div class="lfg-panel" style="text-align:center"><img class="lfg-decoration" src="assets/shared/decorations/laurel-wreath.webp" alt="" style="width:120px;height:100px;margin:0 auto"><h3>You finished the deck</h3><p>You worked through all ${total} cards${title ? " in " + esc(title) : ""}, and anything you marked Still learning is waiting in My mistakes.</p></div>`; bind(); return; }
    const prog = mode === "flip" ? `${idx + 1} of ${queue.length}` : `${doneN} learned of ${total}`;
    const pct = mode === "flip" ? (idx + 1) / queue.length * 100 : doneN / total * 100;
    let body = `<div class="bar"><i style="width:${pct}%"></i></div><p class="small">${prog}${mode === "learn" ? ", and the cards you miss will come back later" : ""}</p>`;
    if (mode === "write") {
      body += `<div class="fcard"><div class="face">${esc(c.d[0])}</div></div><input type="text" id="wr" placeholder="Type what's on the back, then press Enter"><div class="row"><button class="lfg-button" data-act="wcheck">Check</button><button class="lfg-button lfg-outline" data-act="wskip">Show me</button></div><div id="wres"></div>`;
    } else {
      body += `<div class="fcard"><div class="face ${flipped ? "back" : ""}" data-act="flip" role="button" tabindex="0">${esc(flipped ? c.d[1] : c.d[0])}</div></div><p class="small" style="text-align:center">Tap the card to flip it over.</p>`;
      body += mode === "learn" ? `<div class="row" style="justify-content:center"><button class="lfg-button lfg-outline" data-act="still">Still learning</button><button class="lfg-button" data-act="know">Got it</button></div>` : `<div class="row" style="justify-content:center"><button class="lfg-button lfg-outline" data-act="prev">Previous</button><button class="lfg-button" data-act="next">Next</button></div>`;
    }
    el.innerHTML = head + body; bind();
    const wr = el.querySelector("#wr"); if (wr) { wr.focus({ preventScroll: true }); wr.onkeydown = e => { if (e.key === "Enter") el.querySelector("[data-act=wcheck]").click(); }; }
  };
  const advanceLearn = ok => {
    const c = queue[idx];
    if (ok) { doneN++; S.known[c.k] = 1; miss(c.k, false); queue.splice(idx, 1); }
    else { miss(c.k, true); queue.splice(idx, 1); queue.splice(Math.min(idx + 3, queue.length), 0, c); }
    if (idx >= queue.length) idx = 0; flipped = false; save(); draw();
  };
  const bind = () => el.querySelectorAll("[data-mode],[data-act]").forEach(b => b.onclick = () => {
    const a = b.dataset.act;
    if (b.dataset.mode) { mode = b.dataset.mode; reset(); return draw(); }
    if (a === "restart") { reset(); return draw(); }
    if (a === "flip") { flipped = !flipped; return draw(); }
    if (a === "know") return advanceLearn(true);
    if (a === "still") return advanceLearn(false);
    if (a === "next") { idx = Math.min(idx + 1, queue.length); flipped = false; if (idx >= queue.length) queue = []; return draw(); }
    if (a === "prev") { idx = Math.max(0, idx - 1); flipped = false; return draw(); }
    if (a === "wcheck" || a === "wskip") {
      const c = queue[idx]; const v = (el.querySelector("#wr").value || "").toLowerCase();
      const words = c.d[1].toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(w => w.length > 3);
      const hit = words.filter(w => v.includes(w.slice(0, Math.max(4, w.length - 2)))).length;
      const ok = a === "wcheck" && words.length ? hit / words.length >= 0.5 : false;
      el.querySelector("#wres").innerHTML = `<div class="model"><span class="${ok ? "ok" : "no"}">${ok ? "Your answer looks right." : "Compare your answer with this one."}</span> ${esc(c.d[1])}</div><div class="row"><button class="lfg-button lfg-outline" data-w="0">I was wrong</button><button class="lfg-button" data-w="1">I was right</button></div>`;
      el.querySelectorAll("[data-w]").forEach(x => x.onclick = () => advanceLearn(x.dataset.w === "1"));
    }
  });
  draw();
}
const cardsOf = mods => mods.flatMap(m => (m.cards || []).map((d, i) => ({ d, k: `card|${m.id}|${i}` })));

// ---------- pages ----------
const A = "assets/", AA = A + "antigone/", AL = A + "lord-of-the-flies/", AD = A + "shared/decorations/";
const IMG = { "ant-0": AA+"symbols-scenes/palace.webp", "ant-1": AA+"symbols-scenes/decree-scroll.webp", "ant-2": AA+"symbols-scenes/burial-dust.webp", "ant-3": AA+"symbols-scenes/burial-urn.webp", "ant-4": AA+"symbols-scenes/crown.webp", "ant-5": AA+"symbols-scenes/cavern.webp", "ant-6": AA+"symbols-scenes/birds.webp", "ant-7": AA+"symbols-scenes/theater-masks.webp", "ant-chorus": AA+"characters/chorus.webp", "ant-8": AA+"symbols-scenes/scales.webp", "ant-9": AA+"symbols-scenes/amphitheater.webp",
 "lotf-0": AL+"characters/stranded-boys.webp", "lotf-1": AL+"symbols-scenes/conch-shell.webp", "lotf-2": AL+"symbols-scenes/signal-fire.webp", "lotf-3": AL+"symbols-scenes/shelter.webp", "lotf-4": AL+"characters/jack.webp", "lotf-5": AL+"symbols-scenes/assembly-platform.webp", "lotf-6": AL+"symbols-scenes/beast.webp", "lotf-7": AL+"symbols-scenes/forest-clearing.webp", "lotf-8": AL+"symbols-scenes/lord-of-the-flies.webp", "lotf-9": AL+"symbols-scenes/stormy-beach.webp", "lotf-10": AL+"symbols-scenes/piggy-glasses.webp", "lotf-11": AL+"symbols-scenes/rocky-shore.webp", "lotf-12": AL+"symbols-scenes/rescue-ship.webp", "lotf-13": AL+"symbols-scenes/firewood.webp", "lotf-14": AD+"open-book.webp" };
const BOOKART = {
 antigone: { cover: AA+"hero/antigone-cover.webp", coverAlt: "Antigone standing near ancient Greek temple columns", pano: AA+"hero/thebes-panorama.webp", tag: "Sophocles · a tragedy of conscience, law and family loyalty",
  chars: [["antigone","Antigone","She buries Polynices twice and defies Creon to his face."],["creon","Creon","The new king, whose pride costs him his son and his wife."],["ismene","Ismene","The cautious sister who later tries to share the blame."],["haemon","Haemon","Creon's son, who is engaged to Antigone."],["tiresias","Tiresias","The blind prophet who reads the birds and the sacrifice."],["eurydice","Eurydice","Creon's wife, who dies cursing him."],["guard","The Sentry","The nervous guard who reports the burial."],["messenger","The Messenger","He reports the deaths at the tomb."],["chorus","The Chorus","The old citizens of Thebes, who speak through their Leader."]].map(c => [AA+"characters/"+c[0]+".webp", c[1], c[2]]),
  syms: [["burial-dust","Burial dust","Antigone covers her brother with a thin layer of dust."],["burial-urn","The bronze urn","She pours offerings to the dead three times."],["decree-scroll","Creon's decree","His order leaves Polynices unburied."],["scales","Law and justice","The gods' laws clash with the king's."],["crown","Power","Creon believes the city belongs to its ruler."],["cavern","The rock tomb","Antigone is walled up alive in a cave."],["birds","Birds","Birds feed on the body and scream in Tiresias' omen."],["thebes-gate","The seven gates","The Argive army attacked all seven gates of Thebes."],["palace","The palace","Every scene takes place before its doors."],["theater-masks","Tragedy","The play was staged for Athenian audiences."],["amphitheater","The theater","The Chorus sang and danced in the orchestra."],["olive-laurel","Olive and laurel","Victory and honor, which the Chorus celebrates at dawn."]].map(c => [AA+"symbols-scenes/"+c[0]+".webp", c[1], c[2]]) },
 lotf: { cover: AL+"hero/island-cover.webp", coverAlt: "Tropical island with a conch shell in the foreground", pano: AL+"hero/island-panorama.webp", tag: "William Golding · a novel of power, fear and human nature",
  chars: [["ralph","Ralph","The elected chief, who stands for order and rescue."],["piggy","Piggy","The boy with the glasses, who stands for reason."],["jack","Jack","The choir leader who turns into a savage chief."],["simon","Simon","The quiet boy who learns the beast lives inside them."],["roger","Roger","The cruel boy who rolls the boulder onto Piggy."],["sam-and-eric","Sam and Eric","The twins who tend the fire and stay loyal longest."],["littlun","The littluns","The youngest boys, like Percival and Johnny."],["naval-officer","The naval officer","He finds the boys on the burning island."],["stranded-boys","The stranded boys","Schoolboys left alone after their plane goes down."]].map(c => [AL+"characters/"+c[0]+".webp", c[1], c[2]]),
  syms: [["conch-shell","The conch","Order and the right to speak at assemblies."],["piggy-glasses","Piggy's glasses","Reason and science, and the only way to make fire."],["signal-fire","The signal fire","Hope of rescue and the boys' link to the adult world."],["beast","The beast","The fear and savagery inside every boy."],["lord-of-the-flies","The Lord of the Flies","The sow's head on a stick that speaks to Simon."],["assembly-platform","The platform","Where the boys hold their assemblies."],["shelter","The shelters","Ralph's attempt at civilization, mostly built by him and Simon."],["firewood","The firewood","The work of keeping the fire alive that the hunters neglect."],["forest-clearing","Simon's clearing","His secret place among the candle buds."],["rocky-shore","Castle Rock","Jack's fortress, where Piggy dies."],["stormy-beach","The storm","The night Simon is killed in the frenzy of the dance."],["rescue-ship","The cruiser","The navy ship that the burning island finally attracts."]].map(c => [AL+"symbols-scenes/"+c[0]+".webp", c[1], c[2]]) } };
const img = (src, alt, cls, st) => `<img src="${src}" alt="${esc(alt || "")}" loading="lazy"${cls ? ` class="${cls}"` : ""}${st ? ` style="${st}"` : ""}>`;
const deco = (...names) => `<div class="lfg-masthead-art" aria-hidden="true">${names.map(n => img(AD + n + ".webp", "", "lfg-decoration")).join("")}</div>`;
const keyline = name => img(AD + (name || "greek-key") + ".webp", "", "lfg-decoration keyline");
const bestTag = m => isDone(m) ? "✓ Complete" : `${doneCount(m)} of ${parts(m).length} parts done${S.best[m.id] != null ? ", best quiz " + S.best[m.id] + "%" : ""}`;
const cardGrid = list => `<div class="lfg-card-grid">${list.map(c => `<article class="lfg-card">${img(c[0], c[1])}<h3>${esc(c[1])}</h3><p>${esc(c[2])}</p></article>`).join("")}</div>`;
const sidebar = (b, cur) => `<aside class="lfg-sidebar"><h3>${esc(b.title)}</h3><a href="#${b.key}"${cur ? "" : ` aria-current="page"`}>Overview</a>${b.modules.map(m => `<a href="#${m.id}"${cur === m.id ? ` aria-current="page"` : ""}>${tick(m)}${esc(m.short || m.title)}</a>`).join("")}</aside>`;

function home() {
  const misN = Object.keys(S.mis).length;
  const totalQ = Object.values(MODS).reduce((a, m) => a + versions(m).reduce((x, v) => x + v.length, 0) + (m.sa || []).length, 0);
  const totalC = Object.values(MODS).reduce((a, m) => a + (m.cards || []).length, 0);
  const bookCard = b => { const art = BOOKART[b.key]; return `<article class="lfg-book theme-${b.key}">${img(art.cover, art.coverAlt, "lfg-cover")}<div class="lfg-book-content"><h2>${esc(b.title)}</h2><p>${esc(art.tag)}</p><a class="lfg-button" href="#${b.key}">Open the study guide →</a></div></article>`; };
  return `<section class="lfg-masthead">${deco("palm-frond", "open-book", "olive-branch")}<h1>Your study guide for the final</h1><p>This guide walks through every scene of Antigone and every chapter of Lord of the Flies in detail, and it gives you quizzes, written responses, flashcards, a practice final and essay feedback along the way. Anything you get wrong is saved so you can come back to it.</p></section>
  <section class="lfg-book-grid" aria-label="Study guides">${BOOKS.map(bookCard).join("")}</section>
  <h2 class="lfg-section-title">Study by topic</h2>
  <nav class="lfg-topic-nav" aria-label="Topics"><a class="lfg-button lfg-outline" href="#ant-chorus">The Chorus, ode by ode</a><a class="lfg-button lfg-outline" href="#lotf-13">Lord of the Flies symbols</a><a class="lfg-button lfg-outline" href="#ant-8">Antigone themes</a><a class="lfg-button lfg-outline" href="#cards">Flashcards</a><a class="lfg-button lfg-outline" href="#final">Practice final</a><a class="lfg-button lfg-outline" href="#essay">Essay prep</a></nav>
  <div class="lfg-panel"><h3>Your progress</h3>${BOOKS.map(b => { const n = b.modules.filter(isDone).length, t = b.modules.length; return `<p class="small" style="margin:.6rem 0 .2rem">${esc(b.title)}, ${n} of ${t} modules complete</p><div class="bar"><i style="width:${t ? n / t * 100 : 0}%"></i></div>`; }).join("")}<p class="small">A module counts as complete when you've marked its notes as read, scored 80% or higher on one of its quiz versions, and answered every written question.</p></div>
  <div class="lfg-panel"><div class="stats"><div class="stat"><b>${totalQ}</b><span>quiz and written questions</span></div><div class="stat"><b>${totalC}</b><span>flashcards</span></div><div class="stat"><b>${misN}</b><span><a href="#mistakes">saved mistakes to review</a></span></div></div></div>
  <div class="lfg-panel"><h3>Tonight's plan, in about two to three hours</h3><ol class="beats"><li>For each book, read the Notes tab of every module and then take its quiz, starting with the Background and Themes modules.</li><li>Work through the Chorus module with your Penguin copy open, since the odes are the hardest part of Antigone.</li><li>Do the Write tab on at least half the modules, because the final has short written responses.</li><li>Pick a prompt in Essay prep, write from your own outline, and use the feedback to see what evidence you could add.</li><li>Run the flashcards in Learn mode until every card is learned, then take the practice final and clear My mistakes.</li><li>Tomorrow morning, take one more pass through My mistakes and then stop studying.</li></ol></div>
  ${keyline("ornamental-flourish")}`;
}

function bookPage(b) {
  const art = BOOKART[b.key];
  return `<section class="lfg-study theme-${b.key}">${sidebar(b, "")}<div class="lfg-study-main">
  <div class="lfg-hero">${img(art.pano, "")}<div class="lfg-hero-content"><h2>${esc(b.title)}</h2><p>${esc(b.by || "")}</p></div></div>
  <div class="lfg-panel"><h3>How this guide works</h3><p>${esc(b.note || "")}</p></div>
  <h3 class="lfg-section-title">Study modules</h3><div class="modlist">${b.modules.map(m => `<a href="#${m.id}"><span>${tick(m)}${esc(m.title)}</span><span>${bestTag(m)}</span></a>`).join("")}</div>
  <h3 class="lfg-section-title">Characters</h3>${cardGrid(art.chars)}
  <h3 class="lfg-section-title">Symbols and scenes</h3>${cardGrid(art.syms)}
  ${keyline(b.key === "lotf" ? "palm-frond" : "greek-key")}</div></section>`;
}

let modTab = "notes";
function modPage(m) {
  const b = m.book, i = b.modules.indexOf(m), prev = b.modules[i - 1], next = b.modules[i + 1];
  const dn = S.done[m.id] || {}; const vs = versions(m), vi = (S.ver[m.id] || 0) % vs.length, quiz = vs[vi];
  const tabs = [["notes", `${dn.notes ? "✓ " : ""}Notes`], ["quiz", `${dn.quiz ? "✓ " : ""}Quiz (${quiz.length})`], ...((m.sa || []).length ? [["write", `${dn.write ? "✓ " : ""}Write (${(m.sa || []).length})`]] : []), ["cards", `Flashcards (${(m.cards || []).length})`]];
  const readBtn = `<div class="row">${dn.notes ? `<span class="ok">✓ You've marked these notes as read.</span>` : `<button class="lfg-button lfg-outline" data-act="read">I've read these notes</button>`}<button class="lfg-button" data-tab="quiz">Take the quiz</button></div>`;
  let body = "";
  if (modTab === "notes" && m.odes) {
    body = `${m.intro ? `<div class="lfg-panel"><p>${esc(m.intro)}</p></div>` : ""}${m.odes.map(o => `<h3 class="lfg-section-title">${esc(o.name)}</h3>${o.where ? `<p class="small">${esc(o.where)}</p>` : ""}${(o.stanzas || []).map(st => `<div class="lfg-panel stanza"><p class="small">${esc([st.part, st.speaker !== "Chorus" || !st.part ? st.speaker : "", st.lines ? "lines " + st.lines : ""].filter(Boolean).join(" · "))}</p>${st.cue ? `<p class="cue">Begins with “${esc(st.cue)}…”</p>` : ""}<p>${esc(st.plain)}</p></div>`).join("")}${o.why ? `<blockquote class="lfg-quote"><b>Why it matters.</b> ${esc(o.why)}</blockquote>` : ""}`).join("")}${readBtn}`;
  } else if (modTab === "notes" && m.quote) {
    body = `<div class="lfg-panel">${(m.beats || []).map(x => `<p>${esc(x)}</p>`).join("")}</div>${(m.table || []).map(r => `<blockquote class="lfg-quote">${esc(r[1])}<br><span class="small" style="font-style:normal">${esc(r[0])}</span></blockquote>`).join("")}${readBtn}`;
  } else if (modTab === "notes") {
    body = `<div class="lfg-panel"><h3>What happens, in order</h3><ol class="beats">${(m.beats || []).map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>
    <div class="lfg-panel"><h3>Niche details to memorize</h3><table><thead><tr><th>Detail</th><th>What to remember</th></tr></thead><tbody>${(m.table || []).map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></div>
    ${readBtn}`;
  } else if (modTab === "quiz") {
    body = `<div class="lfg-panel"><p style="margin:0"><b>Version ${vi + 1} of ${vs.length}.</b> ${dn.quiz ? "You've already passed this quiz, so this round is extra practice." : "Score 80% or higher to complete the quiz. If you score lower, your next try uses a different version with new questions."}</p></div><p class="score" id="sc">Score so far: 0 of ${quiz.length}</p>${quiz.map((d, k) => mcqHTML(qKey(m, vi, k), d, k + 1)).join("")}<div class="row" id="qnext"><button class="lfg-button lfg-outline" data-act="nextver">Switch to version ${(vi + 1) % vs.length + 1}</button></div>`;
  } else if (modTab === "write") {
    body = `<blockquote class="lfg-quote">Write a full answer before you check it, and name specific characters, objects and moments the way you would on the final.</blockquote>${(m.sa || []).map((d, k) => saHTML(`sa|${m.id}|${k}`, d, k + 1)).join("")}`;
  } else body = `<div id="deck"></div>`;
  return `<section class="lfg-study theme-${b.key}">${sidebar(b, m.id)}<div class="lfg-study-main">
  <p class="small"><a href="#home">Home</a> › <a href="#${b.key}">${esc(b.title)}</a></p>
  <div class="mhead">${IMG[m.id] ? img(IMG[m.id], "") : "<span></span>"}<h2>${esc(m.title)}</h2></div>
  <div class="tabs">${tabs.map(([k, l]) => `<button data-tab="${k}" class="${modTab === k ? "lfg-button" : "lfg-button lfg-outline"}">${l}</button>`).join("")}</div>${body}
  <hr class="lfg-divider"><div class="row" style="justify-content:space-between">${prev ? `<a class="lfg-button lfg-outline" href="#${prev.id}">← ${esc(prev.short || prev.title)}</a>` : "<span></span>"}${next ? `<a class="lfg-button lfg-outline" href="#${next.id}">${esc(next.short || next.title)} →</a>` : ""}</div></div></section>`;
}
function wireMod(m) {
  document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { modTab = b.dataset.tab; render(); scrollTo(0, 0); });
  const rd = document.querySelector("[data-act=read]"); if (rd) rd.onclick = () => { D(m.id).notes = true; save(); render(); };
  const nv = document.querySelector("[data-act=nextver]"); if (nv) nv.onclick = () => { S.ver[m.id] = (S.ver[m.id] || 0) + 1; save(); render(); scrollTo(0, 0); };
  if (modTab === "quiz") { let right = 0, n = 0; const vs = versions(m), vi = (S.ver[m.id] || 0) % vs.length, tot = vs[vi].length; wireMCQ($("#app"), ok => { n++; if (ok) right++; $("#sc").textContent = `Score so far: ${right} of ${tot}`; if (n === tot) { const p = Math.round(right / tot * 100); S.best[m.id] = Math.max(S.best[m.id] || 0, p); const pass = p >= 80; if (pass) D(m.id).quiz = true; S.ver[m.id] = (S.ver[m.id] || 0) + 1; save(); const nx = (vi + 1) % vs.length + 1; $("#sc").textContent = `Final score: ${right} of ${tot}, which is ${p}%`; $("#qnext").innerHTML = pass ? `<span class="ok">✓ You passed this quiz.</span><button class="lfg-button lfg-outline" data-act="again">Practice with version ${nx}</button>` : `<span class="no">You need 80% to pass, so your next try will use version ${nx} with different questions.</span><button class="lfg-button" data-act="again">Try version ${nx} now</button>`; $("[data-act=again]").onclick = () => { render(); scrollTo(0, 0); }; } }); }
  if (modTab === "write") wireSA($("#app"));
  if (modTab === "cards") deckUI($("#deck"), cardsOf([m]), m.title);
}

let cardSel = "all";
function cardsPage() {
  const opts = [["all", "Both books, every card"], ["antigone", "Antigone only"], ["lotf", "Lord of the Flies only"], ["mis", "Only cards I'm still learning"], ...Object.values(MODS).map(m => [m.id, m.book.title + ": " + m.title])];
  return `<section class="lfg-masthead">${deco("book-stack", "shell-engraving", "fern")}<h1>Flashcards</h1><p>Learn mode works the way Quizlet does, so any card you mark Still learning comes back a few cards later until you get it. Write mode makes you type the answer yourself.</p></section><div class="row" style="justify-content:center"><label class="small" for="csel">Deck</label><select id="csel">${opts.map(([v, l]) => `<option value="${v}" ${v === cardSel ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></div><div id="deck"></div>`;
}
function wireCards() {
  $("#csel").onchange = e => { cardSel = e.target.value; render(); };
  let cards;
  if (cardSel === "all") cards = cardsOf(Object.values(MODS));
  else if (cardSel === "antigone" || cardSel === "lotf") cards = cardsOf(BOOKS.find(b => b.key === cardSel).modules);
  else if (cardSel === "mis") cards = Object.keys(S.mis).filter(k => k.startsWith("card|")).map(item).filter(Boolean).map(x => ({ d: x.d, k: x.k }));
  else cards = cardsOf([MODS[cardSel]]);
  if (!cards.length) { $("#deck").innerHTML = `<div class="lfg-panel"><p>There are no cards here yet, so mark a few as Still learning first.</p></div>`; return; }
  deckUI($("#deck"), cards);
}

function mistakesPage() {
  const items = Object.keys(S.mis).map(item).filter(Boolean);
  const mhead = `<section class="lfg-masthead">${deco("scroll", "quill-ink", "compass-rose")}<h1>My mistakes</h1><p>Every quiz question you miss, every written answer you mark as missed and every flashcard you mark Still learning lands here, and each one disappears once you get it right.</p></section>`;
  if (!items.length) return mhead + `<div class="lfg-panel"><p>Nothing is saved yet, so go take a few quizzes first.</p></div>`;
  const q = items.filter(x => x.type !== "card"), c = items.filter(x => x.type === "card");
  return mhead + `<div class="row" style="justify-content:center"><span class="small">You have ${items.length} saved.</span><button class="lfg-button lfg-outline" data-act="clear">Clear all of them</button></div>
  ${q.map((x, n) => `<p class="small" style="margin:1.2rem 0 -.6rem">${esc(x.m.book.title)}, ${esc(x.m.title)}, missed ${S.mis[x.k]} time${S.mis[x.k] === 1 ? "" : "s"}</p>` + (x.type === "mcq" ? mcqHTML(x.k, x.d, n + 1) : saHTML(x.k, x.d, n + 1))).join("")}
  ${c.length ? `<h2 class="lfg-section-title">Flashcards you are still learning (${c.length})</h2><div id="deck"></div>` : ""}`;
}
function wireMistakes() {
  const cl = document.querySelector("[data-act=clear]"); if (cl) cl.onclick = () => { S.mis = {}; save(); render(); };
  wireMCQ($("#app")); wireSA($("#app"));
  const c = Object.keys(S.mis).filter(k => k.startsWith("card|")).map(item).filter(Boolean).map(x => ({ d: x.d, k: x.k }));
  if (c.length && $("#deck")) deckUI($("#deck"), c);
}

let finalState = null;
function finalPage() {
  const fhead = `<section class="lfg-masthead">${deco("crossed-pencils", "laurel-wreath", "greek-vase")}<h1>Practice final</h1><p>This practice test has the same three parts as the real final, with multiple choice first, then short written responses, then an essay. The multiple choice is scored as you go, and every miss goes to My mistakes.</p></section>`;
  if (!finalState) return fhead + `<div class="lfg-panel"><div class="row" style="margin-top:0"><label class="small" for="fbook">Book</label><select id="fbook"><option value="both">Both books</option><option value="antigone">Antigone</option><option value="lotf">Lord of the Flies</option></select><label for="fn">Questions</label><select id="fn"><option>20</option><option selected>30</option><option>45</option></select></div>
  <button class="lfg-button" data-act="start">Start the practice final</button></div></div>`;
  const f = finalState;
  return fhead + `<blockquote class="lfg-quote">Give yourself about a minute for each multiple choice question, six minutes for each written response and thirty minutes for the essay.</blockquote>
  <h2 class="lfg-section-title">Part 1, multiple choice</h2><p class="score" id="fsc">Answered 0 of ${f.mcq.length}</p>${f.mcq.map((k, n) => mcqHTML(k, item(k).d, n + 1)).join("")}
  <h2 class="lfg-section-title">Part 2, short written response</h2>${f.sa.map((k, n) => saHTML(k, item(k).d, n + 1)).join("")}
  <h2 class="lfg-section-title">Part 3, essay</h2>${f.es ? essayBox(f.es, "fes") : ""}
  <div class="row"><button class="lfg-button lfg-outline" data-act="new">Start a new practice final</button></div>`;
}
function wireFinal() {
  const st = document.querySelector("[data-act=start]");
  if (st) st.onclick = () => {
    const bk = $("#fbook").value, n = +$("#fn").value;
    const mods = Object.values(MODS).filter(m => bk === "both" || m.book.key === bk);
    const mcq = shuffle(mods.flatMap(m => versions(m).flatMap((v, vi) => v.map((d, i) => qKey(m, vi, i))))).slice(0, n);
    const sa = shuffle(mods.flatMap(m => (m.sa || []).map((d, i) => `sa|${m.id}|${i}`))).slice(0, 4);
    const pool = ESS.prompts.filter(p => bk === "both" || (bk === "antigone" ? p.book !== "Lord of the Flies" : p.book !== "Antigone"));
    finalState = { mcq, sa, es: shuffle(pool)[0] }; render(); scrollTo(0, 0);
  };
  const nw = document.querySelector("[data-act=new]"); if (nw) nw.onclick = () => { finalState = null; render(); };
  if (finalState) { let n = 0, r = 0; const t = finalState.mcq.length; wireEssays($("#app")); wireMCQ($("#app"), ok => { n++; if (ok) r++; $("#fsc").textContent = n < t ? `Answered ${n} of ${t}` : `Multiple choice score: ${r} / ${t} (${Math.round(r / t * 100)}%)`; }); wireSA($("#app")); }
}

const STOP = new Set("about after again against also because before being between could does doing during each from have having here into just more most other over same should some such than that their them then there these they this those through under until very were what when where which while will with would your mentions explains uses gives shows takes clear side names defines terms answers thesis argument evidence paragraph strong".split(" "));
const keyWords = t => (t.toLowerCase().match(/[a-z’']{4,}/g) || []).filter(w => !STOP.has(w));
function feedback(p, text) {
  const t = text.trim(), low = t.toLowerCase();
  const words = (t.match(/\S+/g) || []).length;
  const paras = t.split(/\n\s*\n|\n/).filter(x => x.trim().split(/\s+/).length > 8).length;
  const sents = t.split(/(?<=[.!?])\s+/).filter(Boolean);
  const first = sents.slice(0, 3).join(" ").toLowerCase();
  const promptWords = keyWords(p.prompt);
  const thesis = sents.length > 0 && promptWords.filter(w => first.includes(w.slice(0, 5))).length >= 2 && /\b(because|shows|reveals|argues|suggests|proves|demonstrates|ultimately|while|although)\b/.test(first);
  const quotes = (t.match(/[“"][^”"]{3,}[”"]/g) || []).length;
  const refs = (low.match(/\b(chapter|scene|ode|prologue|exodos|parodos|kommos|episode)\b/g) || []).length;
  const analysis = (low.match(/\b(this shows|this reveals|this suggests|which shows|which suggests|this proves|this means|because|symbolizes|represents)\b/g) || []).length;
  const counter = /\b(some (readers|people|might|may|could)|others (argue|might|may)|although|even though|on the other hand|critics|one could argue)\b/.test(low);
  const rubric = (p.rubric || []).map(r => { const kw = keyWords(r).filter(w => !promptWords.includes(w)); const hit = kw.filter(w => low.includes(w.slice(0, Math.max(4, w.length - 2)))).length; return { r, ok: kw.length ? hit / kw.length >= 0.5 : false }; });
  const checks = [
    [words >= 350, words >= 350 ? `Your essay is ${words} words long, which is a solid length for an in-class essay.` : `Your essay is ${words} words long, so aim for at least 350 words with three body paragraphs.`],
    [paras >= 4, paras >= 4 ? `You have ${paras} paragraphs, which gives you room for an introduction, body paragraphs and a conclusion.` : `I count ${paras} paragraph${paras === 1 ? "" : "s"}, so try to build an introduction, three body paragraphs and a conclusion, with a blank line between each one.`],
    [thesis, thesis ? "Your opening states a clear position that answers the prompt." : "Your opening doesn't yet state a clear thesis, so add one sentence that answers the prompt directly and gives your reasons, using a word like because."],
    [quotes + refs >= 3, quotes + refs >= 3 ? `You point to specific evidence ${quotes + refs} times, with quotations or references to chapters and scenes.` : "Add more specific evidence, such as a short quotation or a clear reference to the chapter or scene where something happens, in every body paragraph."],
    [analysis >= 3, analysis >= 3 ? "You explain your evidence instead of just listing it, which is what earns the most points." : "After each piece of evidence, add a sentence that explains what it shows, starting with something like This shows or This reveals."],
    [counter, counter ? "You deal with another point of view, which makes your argument stronger." : "Consider adding a sentence that admits what someone might argue against you and then explains why your reading still holds."]
  ];
  const score = checks.filter(c => c[0]).length + rubric.filter(x => x.ok).length;
  const max = checks.length + rubric.length;
  return `<div class="model"><p class="score">Essay check, ${score} of ${max}</p><h4>How your writing is built</h4><ul>${checks.map(c => `<li><span class="${c[0] ? "ok" : "no"}">${c[0] ? "Working." : "To fix."}</span> ${esc(c[1])}</li>`).join("")}</ul>${rubric.length ? `<h4>Evidence a strong answer to this prompt would use</h4><ul>${rubric.map(x => `<li><span class="${x.ok ? "ok" : "no"}">${x.ok ? "Covered." : "Not yet."}</span> ${esc(x.r)}</li>`).join("")}</ul>` : ""}<p class="small">This checker looks for structure and key evidence, so it works as a guide and not as a grade. Ask a teacher or parent to read your thesis too.</p></div>`;
}
const essayBox = (p, id) => `<div class="lfg-quiz"><h3>${esc(p.prompt)}</h3><textarea id="${id}" style="min-height:260px" placeholder="Write your essay here, with a blank line between paragraphs. Use your own outline."></textarea><div class="row"><button class="lfg-button" data-fb="${esc(p.id)}" data-box="${id}">Get feedback on my essay</button></div><div class="fbout"></div></div>`;
function wireEssays(root) {
  root.querySelectorAll("[data-fb]").forEach(b => b.onclick = () => {
    const p = ESS.prompts.find(x => x.id === b.dataset.fb); const box = document.getElementById(b.dataset.box);
    if (!box.value.trim()) { toast("Write some of your essay first, then ask for feedback."); return; }
    b.closest(".lfg-quiz").querySelector(".fbout").innerHTML = feedback(p, box.value);
    try { localStorage.setItem("lit9-essay-" + b.dataset.box, box.value); } catch (e) {}
  });
  root.querySelectorAll("textarea[id^=es-]").forEach(t => { try { const v = localStorage.getItem("lit9-essay-" + t.id); if (v) t.value = v; } catch (e) {} t.addEventListener("input", () => { try { localStorage.setItem("lit9-essay-" + t.id, t.value); } catch (e) {} }); });
}
function essayPage() {
  const ehead = `<section class="lfg-masthead">${deco("quill-ink", "drama-masks", "shell-engraving")}<h1>Essay prep</h1><p>Pick a prompt, write your essay from your own outline, and then press the feedback button to see what's working and what evidence you could still add. Your drafts are saved in this browser, so you can come back to them later.</p></section>`;
  if (!ESS.prompts.length) return ehead;
  return ehead + `<details open><summary>Essay tips</summary><ol class="beats">${ESS.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ol></details>
  ${["Antigone", "Lord of the Flies", "Both"].map(bk => `<h2 class="lfg-section-title">${bk === "Both" ? "Prompts that compare both books" : esc(bk)}</h2>` + ESS.prompts.filter(p => p.book === bk).map(p => essayBox(p, "es-" + p.id)).join("")).join("")}`;
}

// ---------- router ----------
function render() {
  const h = (location.hash || "#home").slice(1);
  document.querySelectorAll("#nav a").forEach(a => { const on = a.getAttribute("href") === "#" + h || (MODS[h] && a.getAttribute("href") === "#" + MODS[h].book.key); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  const app = $("#app");
  if (MODS[h]) { app.innerHTML = modPage(MODS[h]); wireMod(MODS[h]); }
  else if (h === "antigone" || h === "lotf") app.innerHTML = bookPage(BOOKS.find(b => b.key === h));
  else if (h === "cards") { app.innerHTML = cardsPage(); wireCards(); }
  else if (h === "mistakes") { app.innerHTML = mistakesPage(); wireMistakes(); }
  else if (h === "final") { app.innerHTML = finalPage(); wireFinal(); }
  else if (h === "essay") { app.innerHTML = essayPage(); wireEssays(app); }
  else app.innerHTML = home();
}
let lastHash = location.hash;
addEventListener("hashchange", () => { if (MODS[location.hash.slice(1)] && location.hash !== lastHash) modTab = "notes"; lastHash = location.hash; render(); scrollTo(0, 0); });
render();
}
