(() => {
  const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8h9m-4-4 4 4-4 4"/></svg>';
  const story = $("#story");
  const tabs = $("#storyTabs");
  const panel = $("#slide");
  const storyBar = $(".story-bar", story);
  const nextChapter = $("#next", story);
  const shortcuts = document.createElement("div");
  shortcuts.className = "story-shortcuts";
  storyBar.append(shortcuts);
  shortcuts.append($("[data-open-ai]", storyBar));

  function workspaceLink() {
    const entry = document.createElement("a");
    entry.className = "btn primary workspace-link";
    entry.href = "#operation";
    entry.innerHTML = `Explore the workspace ${arrow}`;
    return entry;
  }

  shortcuts.append(workspaceLink());
  const previousRenderStory = renderStory;
  renderStory = function () {
    const returnFocus = tabs.contains(document.activeElement);
    const nextHadFocus = document.activeElement === nextChapter;
    previousRenderStory();
    const active = tabs.querySelector('[aria-selected="true"]');
    tabs.setAttribute("aria-label", "Story chapters");
    for (const tab of tabs.querySelectorAll(".tab")) {
      tab.id = `chapter-${tab.dataset.i}`;
      tab.tabIndex = tab === active ? 0 : -1;
      tab.setAttribute("aria-controls", panel.id);
    }
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", active.id);
    panel.tabIndex = 0;
    if (returnFocus || (nextHadFocus && nextChapter.hidden)) active.focus({ preventScroll: true });

    const slide = $(".slide", panel);
    const heading = $(".slide-head", slide);
    slide.dataset.chapter = STORY[state.slide].key;
    story.dataset.chapter = slide.dataset.chapter;
    if (state.slide === 0) {
      const opening = document.createElement("div");
      opening.className = "story-opening";
      const prose = $(".prose", slide);
      const lead = document.createElement("div");
      lead.className = "story-lead";
      heading.before(opening);
      opening.append(heading, lead);
      lead.append(prose.firstElementChild);
      opening.append(prose);
    }
  };

  tabs.addEventListener("keydown", event => {
    const keys = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 };
    const target = event.target.closest(".tab");
    if (!target || (!Object.hasOwn(keys, event.key) && !["Home", "End"].includes(event.key))) return;
    event.preventDefault();
    const index = Number(target.dataset.i);
    const next = event.key === "Home" ? 0 : event.key === "End" ? STORY.length - 1
      : (index + keys[event.key] + STORY.length) % STORY.length;
    state.slide = next;
    renderStory();
  });

  const nav = $(".app .side");
  const operation = $('[data-view="operation"]', nav);
  nav.insertBefore(operation, $('[data-view="actions"]', nav));
  nav.setAttribute("aria-label", "Condutta workspace");
  $(".ws", nav).insertAdjacentHTML("afterend", '<div class="workspace-nav-rule" aria-hidden="true"></div>');
  $("#openAI", nav).removeAttribute("style");

  const previousRenderActions = VIEWS.actions.render;
  VIEWS.actions.render = function (sheet) {
    previousRenderActions(sheet);
    const list = $(".inbox .list", sheet);
    if (list) {
      const heading = document.createElement("div");
      heading.className = "queue-heading";
      heading.innerHTML = '<h2>Decision queue</h2><span>Assigned to Marina</span>';
      list.prepend(heading);

      for (const item of $$("[data-sel]", list)) {
        const action = D.actions.find(entry => entry.id === item.dataset.sel);
        const summary = document.createElement("span");
        summary.className = "queue-context";
        summary.textContent = action.key;
        item.append(summary);
      }
      const detail = $(".inbox .detail", sheet);
      const info = document.createElement("div");
      info.className = "decision-state";
      info.innerHTML = '<span class="pill warn">Awaiting decision</span><span>Decision owner <b>Marina</b></span>';
      detail.prepend(info);
    }
    const done = $(".done", sheet);
    if (done) done.classList.add("card");

    const inheritedClick = sheet.onclick;
    sheet.onclick = event => {
      const undoAction = event.target.closest("[data-undo]")?.dataset.undo;
      inheritedClick(event);
      if (undoAction) sheet.querySelector(`[data-sel="${undoAction}"]`)?.focus();
    };
  };

  if (document.body.dataset.screen === "story") renderStory();
  if (S.view === "actions") rerender();
})();
