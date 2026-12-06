(() => {
  const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8h9m-4-4 4 4-4 4"/></svg>';
  const story = $("#story");
  const tabs = $("#storyTabs");
  const brand = $(".story-bar .brand", story);
  const ai = $("[data-open-ai]", story);


  function workspaceLink() {
    const entry = document.createElement("a");
    entry.className = "aura-enter";
    entry.href = "#network";
    entry.innerHTML = `<span class="workspace-full-label">Open the Condutta workspace</span><span class="workspace-short-label">Workspace</span>${arrow}`;
    entry.setAttribute("aria-label", "Open the Condutta workspace");
    return entry;
  }

  const barActions = document.createElement("div");
  barActions.className = "aura-story-tools";
  brand.after(barActions);
  barActions.append(ai, workspaceLink());
  tabs.setAttribute("aria-label", "Story chapters");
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
