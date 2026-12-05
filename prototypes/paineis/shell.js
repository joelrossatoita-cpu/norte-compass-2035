/* Panels — shared shell: sidebar, top bar, router (#actions, #data, #operation), the owner's
   actions state and the live engine. Each variant calls Shell.start(VIEWS), where every view has
   { title, render(sheet), onLive?(event) }. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const params = new URLSearchParams(location.search);

const S = {
  view: "actions",
  // owner's answers: null = waiting; "yes" / "no" = answered (with the time)
  acts: Object.fromEntries(D.actions.map(a => [a.id, params.has("calm") ? { v: "yes", t: "07:40", hide: true } : null])),
  autonomy: Object.fromEntries(D.autonomy.map(r => [r.id, r.level])),
  live: {
    clock: D.now.start, playing: !params.has("still"), i: 0,
    decided: Object.fromEntries(D.agents.map(a => [a.id, a.today])),
    undone: D.undoneToday0, andon: D.andonToday0,
    bySrc: { ...D.today0 },             // reais earned today, by source
    events: D.earlier.map(e => ({ ...e })), // newest first
  },
};
if (S.acts.auto) S.autonomy.maint = 4;

/* ---------- live figures ---------- */
const L = {
  todayGain: () => Object.values(S.live.bySrc).reduce((s, v) => s + v, 0),
  monthGain: () => D.nov.closed * 1000 + L.todayGain(),          // reais
  decided: () => Object.values(S.live.decided).reduce((s, v) => s + v, 0),
  pending: () => D.actions.filter(a => !S.acts[a.id]).length,
};

/* the feed plays D.feed in order; after the last event it starts again 26 minutes later,
   with other cells and harness numbers so the rows stay plausible */
function nextEvent() {
  const k = S.live.i++, round = Math.floor(k / D.feed.length), base = D.feed[k % D.feed.length];
  const e = { ...base, t: D.now.start + round * 26 + base.m };
  if (round) e.text = e.text.replace(/cell (\d+)/, (_, n) => "cell " + ((+n + 7 * round) % 41 + 1))
                            .replace(/H-(\d+)/, (_, n) => "H-" + (+n + 120 * round));
  return e;
}
let played = 0;
function tick() {
  const e = nextEvent(), lv = S.live;
  lv.clock = e.t;
  if (e.src) { lv.bySrc[e.src] += e.gain; lv.decided[e.agent] += e.n; played += e.gain; }
  if (e.person) lv.andon += 1;
  lv.events.unshift(e); lv.events.length = Math.min(lv.events.length, 40);
  console.assert(L.todayGain() === D.todayGain0 + played, "today's gain = start + played");
  paintLive();
  if (typeof onTick === "function") onTick(e);
  const v = VIEWS[S.view]; if (v.onLive) v.onLive(e);
}
let timer = null;
function setPlaying(on) {
  S.live.playing = on; clearInterval(timer);
  if (on) timer = setInterval(() => { if (!document.hidden) tick(); }, 4000);
  paintLive();
}
function paintLive() {
  const el = $("#live"); if (!el) return;
  el.classList.toggle("paused", !S.live.playing);
  $("#liveText").textContent = (S.live.playing ? "Live · " : "Paused · ") + F.time(S.live.clock);
  $("#livePause").textContent = S.live.playing ? "Pause" : "Resume";
  $("#livePause").setAttribute("aria-label", S.live.playing ? "Pause the live updates" : "Resume the live updates");
}

/* ---------- owner's answers ---------- */
function answer(id, v) {
  const a = D.actions.find(x => x.id === id);
  S.acts[id] = { v, t: F.time(S.live.clock) };
  if (a.autonomyId && v === "yes") S.autonomy[a.autonomyId] = a.to;
  toast(v === "yes" ? a.doneYes : a.doneNo);
  paintNav();
}
function undo(id) {
  const a = D.actions.find(x => x.id === id);
  if (a.autonomyId) S.autonomy[a.autonomyId] = D.autonomy.find(r => r.id === a.autonomyId).level;
  S.acts[id] = null; paintNav();
}

/* ---------- shell ---------- */
const ICON = {
  actions: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>',
  data: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 13.5h12M4 11V7M8 11V3M12 11V6"/></svg>',
  operation: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="8" cy="8" r="2.2"/><circle cx="8" cy="2.5" r="1.3"/><circle cx="13" cy="10.5" r="1.3"/><circle cx="3" cy="10.5" r="1.3"/><path d="M8 3.8v2M11.9 9.8l-2-1M4.1 9.8l2-1"/></svg>',
  ai: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 7.5V11M8 5h.01"/></svg>',
  back: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg>',
};
const MARK = '<svg class="mark" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="#1b6c80"/><path d="M6 15h4l2-6 2 6h4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let VIEWS = {};

function buildShell() {
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="app">
    <nav class="side" aria-label="Panels">
      <div class="brand">${MARK}<span>Condutta</span></div>
      <div class="ws">Camaçari plant</div>
      ${["actions", "data", "operation"].map(v => `<a class="nav" href="#${v}" data-view="${v}">${ICON[v]}${VIEWS[v].title}${v === "actions" ? '<span class="count" id="actCount"></span>' : ""}</a>`).join("")}
      <div class="spacer"></div>
      <button class="nav small linkbtn" id="openAI" style="background:none;border:0;text-align:left">${ICON.ai}How we built this with AI</button>
      <a class="nav small" href="../../a-sheet/index.html">${ICON.back}Back to the story</a>
    </nav>
    <header class="top">
      <span class="crumb" id="crumb"></span>
      <span class="live" id="live"><span class="dot" aria-hidden="true"></span><span id="liveText" class="num"></span><button id="livePause" type="button"></button><span class="wide" aria-hidden="true">·</span><span class="wide">${D.now.short} · Viewing as the owner</span></span>
    </header>
    <main class="sheet" id="sheet"></main>
  </div>
  <dialog id="aiDlg" aria-labelledby="aiTitle"><div class="dlg"><h2 id="aiTitle">How we built this with AI</h2><p>${D.builtWithAI.lead}</p>
    <table class="t"><thead><tr><th>What</th><th>With</th><th>What changed</th></tr></thead><tbody>${D.builtWithAI.rows.map(r => `<tr><td style="height:auto;padding-top:10px;padding-bottom:10px">${r[0]}</td><td class="muted">${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>
    <div class="dlg-foot"><button class="btn" id="closeAI">Close</button></div></dialog>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`);
  $("#openAI").onclick = () => $("#aiDlg").showModal();
  $("#closeAI").onclick = () => $("#aiDlg").close();
  $("#livePause").onclick = () => setPlaying(!S.live.playing);
}
function paintNav() {
  const n = L.pending(), c = $("#actCount");
  c.textContent = n; c.hidden = n === 0;
  c.setAttribute("aria-label", n + " waiting");
}
function route(focus) {
  const v = (location.hash || "#actions").slice(1);
  S.view = VIEWS[v] ? v : "actions";
  $$(".nav[data-view]").forEach(a => a.dataset.view === S.view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  $("#crumb").textContent = VIEWS[S.view].title;
  document.title = VIEWS[S.view].title + " · Condutta network";
  VIEWS[S.view].render($("#sheet"));
  $("#sheet").scrollTop = 0;
  if (focus) { const h = $("#sheet h1"); if (h) { h.tabIndex = -1; h.focus(); } }
}
function rerender() { VIEWS[S.view].render($("#sheet")); }
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2800); }
function bump(el, text) { if (!el || REDUCED) return; el.textContent = text; el.classList.remove("show"); void el.offsetWidth; el.classList.add("show"); }

/* a feed row; `fresh` gives it the gentle entrance */
function feedRow(e, fresh, opts = {}) {
  const who = e.agent ? D.agentById[e.agent].name : "Andon";
  return `<li class="${fresh ? "enter" : ""}"><span class="t num">${F.time(e.t)}</span>
    <span>${e.text}${opts.who === false ? "" : ` <span class="who">· ${who}</span>`}</span>
    <span class="g num ${e.gain ? "" : "zero"}">${e.gain ? "+" + F.brl(e.gain) : (e.person ? "to a person" : "—")}</span></li>`;
}
function feedPrepend(ul, e, cap, opts) {
  if (!ul) return;
  ul.insertAdjacentHTML("afterbegin", feedRow(e, true, opts));
  while (ul.children.length > cap) ul.lastElementChild.remove();
}

const Shell = {
  start(views) {
    VIEWS = views; buildShell(); paintNav();
    addEventListener("hashchange", () => route(true));
    route(false); setPlaying(S.live.playing);
  },
};
