(() => {
  const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8h9m-4-4 4 4-4 4"/></svg>';
  const story = $("#story");
  const tabs = $("#storyTabs");
  const panel = $("#slide");
  const next = $("#next", story);
  const brand = $(".story-bar .brand", story);
  const ai = $("[data-open-ai]", story);
  brand.textContent = "Software factory";

  function workspaceLink() {
    const entry = document.createElement("a");
    entry.className = "aura-enter";
    entry.href = "#network";
    entry.innerHTML = `Open the Condutta workspace ${arrow}`;
    return entry;
  }

  const barActions = document.createElement("div");
  barActions.className = "aura-story-tools";
  brand.after(barActions);
  barActions.append(ai, workspaceLink());
  tabs.setAttribute("aria-label", "Story chapters");
  panel.setAttribute("role", "tabpanel");
  panel.tabIndex = 0;

  const renderChapter = renderStory;
  renderStory = function () {
    const refocusTab = tabs.contains(document.activeElement);
    const nextWasFocused = document.activeElement === next;
    renderChapter();

    const active = tabs.querySelector('[aria-selected="true"]');
    for (const tab of tabs.querySelectorAll(".tab")) {
      tab.id = `chapter-${tab.dataset.i}`;
      tab.tabIndex = tab === active ? 0 : -1;
      tab.setAttribute("aria-controls", panel.id);
    }
    panel.setAttribute("aria-labelledby", active.id);
    if (refocusTab || (nextWasFocused && next.hidden)) active.focus({ preventScroll: true });

    const slide = $(".slide", panel);
    const prose = $(".prose", slide);
    if (STORY[state.slide].key === "client") {
      const example = document.createElement("figure");
      example.className = "aura-plant-preview";
      example.innerHTML = `
        <img src="assets/production.svg" alt="Technical drawing of the robotic production cell" loading="lazy">
        <figcaption>Production cell at Condutta · 2035 scenario</figcaption>`;
      prose.append(example);
    }
    const opening = state.slide === 0;
    story.classList.toggle("aura-opening", opening);
    if (!opening) return;

    const heading = $(".slide-head", slide);
    const hero = document.createElement("div");
    hero.className = "aura-story-hero";
    heading.before(hero);
    hero.innerHTML = `
      <div class="slide-head"><h1>A software factory for 2035</h1></div>
      <div class="aura-story-intro"><p>We build AI software for mid-size businesses across sectors, using a shared library of small models. Each client’s network uses its own business context and runs on its own infrastructure.</p></div>`;
    $(".aura-story-intro", hero).append(workspaceLink());
    const chapterHeading = document.createElement("h2");
    chapterHeading.textContent = heading.textContent;
    chapterHeading.className = "aura-path-heading";
    heading.remove();
    prose.prepend(chapterHeading);
  };

  tabs.addEventListener("keydown", event => {
    if (!event.target.closest(".tab")) return;
    const adjacent = { ArrowRight: 1, ArrowLeft: -1 };
    if (!Object.hasOwn(adjacent, event.key) && !["Home", "End"].includes(event.key)) return;
    event.preventDefault();
    state.slide = event.key === "Home" ? 0 : event.key === "End" ? STORY.length - 1
      : (state.slide + adjacent[event.key] + STORY.length) % STORY.length;
    renderStory();
  });

  const nav = $(".app .side");
  const operation = $('[data-view="operation"]', nav);
  if (operation) nav.insertBefore(operation, $('[data-view="actions"]', nav));
  nav.setAttribute("aria-label", "Condutta workspace");
  $("#openAI", nav).removeAttribute("style");
  if (VIEWS.network && !$('[data-view="network"]', nav)) {
    const network = document.createElement("a");
    network.href = "#network";
    network.className = "nav";
    network.dataset.view = "network";
    network.innerHTML = `${ICON.operation}Plant network`;
    operation.before(network);
    const icon = operation.querySelector("svg");
    icon.outerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><rect x="2" y="2.5" width="12" height="11" rx="1"/><path d="M6 2.5v11m0-5h8"/></svg>';
  }

  function paintCurrentView() {
    for (const item of $$("[data-view]", nav)) {
      if (item.dataset.view === S.view) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    }
  }
  addEventListener("hashchange", paintCurrentView);
  paintCurrentView();

  const renderDecision = VIEWS.actions.render;
  VIEWS.actions.render = function (sheet) {
    renderDecision(sheet);
    const inbox = $(".inbox", sheet);
    if (inbox) {
      const list = $(".list", inbox);
      const pending = document.createElement("div");
      pending.className = "aura-queue-heading";
      pending.innerHTML = `<h2>Decision queue</h2><span>${L.pending()} pending</span>`;
      list.prepend(pending);

      for (const item of $$("[data-sel]", list)) {
        const action = D.actions.find(candidate => candidate.id === item.dataset.sel);
        const summary = document.createElement("span");
        summary.className = "aura-queue-signal";
        summary.textContent = action.key;
        item.append(summary);
      }
      const detail = $(".detail", inbox);
      const selected = D.actions.find(action => action.id === sel);
      const source = selected.agent ? D.agentById[selected.agent].name + " agent" : "Implementation team";
      const provenance = document.createElement("dl");
      provenance.className = "aura-provenance";
      provenance.innerHTML = `
        <div><dt>Requested by</dt><dd>${source}</dd></div>
        <div><dt>Decision owner</dt><dd>${selected.owner || D.company.owner}</dd></div>
        <div><dt>Due</dt><dd>${selected.due}</dd></div>`;
      $(".facts", detail).before(provenance);
      const evidence = document.createElement("h3");
      evidence.className = "aura-evidence-title";
      evidence.textContent = "Decision evidence";
      $(".facts", detail).before(evidence);
      const places = plantWorkspace.actionAreas[selected.id] || [];
      if (places.length) {
        const location = document.createElement("p");
        location.className = "nw-location";
        location.innerHTML = places.map(id => '<a href="#network/'+id+'">'+plantWorkspace.areas[id].name+' &rarr;</a>').join(" ? ");
        detail.append(location);
      }
    }
    const click = sheet.onclick;
    sheet.onclick = event => {
      const restored = event.target.closest("[data-undo]")?.dataset.undo;
      click(event);
      if (restored) sheet.querySelector(`[data-sel="${restored}"]`)?.focus();
    };
  };

  const renderProfit = VIEWS.data.render;
  VIEWS.data.render = function (sheet) {
    renderProfit(sheet);
    const view = $(".dv", sheet);
    const hero = $(".hero", view);
    const heading = $(".title-row > div", view);
    const period = document.createElement("span");
    period.className = "aura-period";
    period.textContent = "November 2035";
    heading.parentElement.append(period);
    const calculation = $("[data-gain=month]", hero);
    calculation.innerHTML = `How this figure adds up ${arrow}`;
    const ledger = $(".ledger", view);
    for (const row of $$(".lrow", ledger)) {
      const detail = $(".nm > span", row);
      const [agent, evidence] = detail.textContent.split(" · ");
      detail.innerHTML = `<span class="aura-ledger-agent">${agent}</span><span>${evidence}</span>`;
    }
  };

  if (S.view === "story") renderStory();
  if (S.view === "actions" || S.view === "data") rerender();
})();
