const investigationRender = (() => {
  const views = { canvas: "Evidence canvas", timeline: "Event timeline" };
  const tabs = { record: "Evidence", model: "Agent hub", work: "Action records" };
  const cycle = ["Perceive", "Understand", "Decide", "Act", "Learn"];
  const state = { selected: 1, tab: "record", agent: null };

  const evidence = [
    { type: "Test result", title: "Three failed HV tests", signal: "3", caption: "consecutive insulation failures", status: "Safety stop", tone: "risk" },
    { type: "Shared context", title: "One path through C-4", signal: "C-4", caption: "Crimp height drifting since 04:00", status: "Correlated" },
    { type: "Containment", title: "Production moves to C-2", signal: "41", caption: "parts set aside for rework", status: "Applied", tone: "safe" },
    { type: "Operator finding", title: "Joana finds residue on the applicator", caption: "New wire · shorter cleaning interval", status: "Finding recorded", tone: "safe" },
    { type: "Maintenance", title: "Rafael books the swap", caption: "Applicator replacement at lunch", status: "Scheduled", tone: "safe" },
    { type: "Delivery risk", title: "Aurora Motors order at risk", signal: "4 h", caption: "potential delay to the delivery", status: "Proposal sent", tone: "risk" },
    { type: "Owner's decision", title: "Marina chooses the split", status: "Decision recorded", tone: "safe" },
    { type: "Shared learning", title: "Revy releases the cleaning lesson", caption: "Anonymized report for the shared base", status: "Released", tone: "safe" },
  ];

  const actions = [
    [{ owner: "Electrical test cell", state: "Interlock triggered", fact: "Three consecutive insulation failures", limit: "Safety stop runs locally" }],
    [],
    [
      { owner: "Production", state: "Applied", fact: "Production moved to C-2", limit: "Level 4 · Acts within limits" },
      { owner: "Quality", state: "Parts set aside", fact: "41 parts routed for rework", limit: "Level 3 · Acts and tells" },
      { owner: "Supply", state: "Ordered", fact: "Replacement applicator ordered", limit: "Level 3 · Acts and tells" },
    ],
    [{ owner: "Joana · Cell operator", state: "Finding recorded", fact: "Residue from the new wire found and cleaned from the applicator", limit: "Human response via Andon" }],
    [{ owner: "Rafael · Mechatronics technician", state: "Scheduled", fact: "Applicator swap booked for lunch", limit: "Level 3 · Acts and tells" }],
    [{ owner: "Planning and sales analyst", state: "Sent for review", fact: "Delivery agent proposed a split to manage a potential four-hour delay", limit: "Level 2 · Proposes and waits" }],
    [{ owner: "Marina Costa · Owner", state: "Partial delivery chosen", fact: "312 harnesses at 10:00 and 88 at 14:00", limit: "Owner decides on changes to promised delivery" }],
    [{ owner: "Revy", state: "Released", fact: "Cleaning lesson shared with the base", limit: "Only the anonymized lesson leaves the plant" }],
  ];

  const groups = [
    { title: "Detection and containment", steps: [0, 1, 2], connections: [[0, 1], [1, 2]] },
    { title: "On the factory floor", steps: [3, 4], connections: [] },
    { title: "Customer delivery", steps: [5, 6], connections: [[5, 6]] },
    { title: "Shared learning", steps: [7], connections: [] },
  ];

  const related = {
    0: [[1, "Quality traces the three failures to C-4"]],
    1: [[0, "The three failed tests that started the investigation"], [2, "The network contains the incident"], [3, "Joana receives the context via Andon"]],
    2: [[1, "The test and process records used for containment"]],
    3: [[1, "The context sent to Joana"], [7, "The anonymized cleaning lesson"]],
    5: [[6, "Marina decides on the proposed split"]],
    6: [[5, "The proposal and the four-hour risk"]],
    7: [[3, "Joana's finding at the applicator"]],
  };

  const escape = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const variant = () => new URLSearchParams(location.search).get("variant") === "timeline" ? "timeline" : "canvas";
  const icon = path => `<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  const arrow = icon('<path d="M3.5 10h12m-4.5-4.5 4.5 4.5-4.5 4.5"/>');
  const back = icon('<path d="M16.5 10h-12M9 5.5 4.5 10 9 14.5"/>');
  const boardIcon = icon('<rect x="3.5" y="4" width="13" height="12" rx="1"/><path d="M9 4v12m0-6h7.5"/>');
  const listIcon = icon('<path d="M4.5 4.5v11m4-10h7m-7 4.5h7m-7 4.5h7"/>');

  function split() {
    const { total, onTime, later } = RUPTURE.proposal;
    return `<span class="iv-split" style="--iv-on-time:${onTime / total * 100}%">
      <span><strong>${F.int(onTime)}</strong> on time</span><span><strong>${F.int(later)}</strong> later</span>
    </span>`;
  }

  function trace(i, kind) {
    if (kind !== "canvas") return "";
    if (i === 0) return '<span class="iv-failures" aria-hidden="true"><i></i><i></i><i></i></span>';
    if (i === 1) return '<span class="iv-drift"><span>04:00</span><span class="iv-interval" aria-hidden="true"></span><span>06:10</span></span>';
    return "";
  }

  function eventButton(i, kind) {
    const event = RUPTURE.steps[i];
    const item = evidence[i];
    return `<button class="iv-event iv-${item.tone || "neutral"}" type="button" data-iv-event="${i}" aria-pressed="${state.selected === i}">
      <span class="iv-node-meta"><time>${event.t}</time><span>${item.type}</span></span>
      <strong class="iv-node-title">${escape(kind === "timeline" ? event.head : item.title)}</strong>
      ${i === 6 ? split() : `<span class="iv-node-fact">${item.signal ? `<strong>${item.signal}</strong>` : ""}<span>${item.caption}</span></span>`}
      ${trace(i, kind)}
      <span class="iv-node-status">${item.status}</span>
    </button>`;
  }

  function boardView() {
    return `<div class="iv-board">${groups.map(group => `<section class="iv-lane" aria-label="${group.title}">
      <h3>${group.title}</h3>
      <div class="iv-lane-body" style="--iv-lane-count:${group.steps.length}">${group.steps.map((index, position) => {
        const joins = group.connections.some(([from, to]) => from === index && to === group.steps[position + 1]);
        return `<div class="iv-node">${eventButton(index, "canvas")}${joins ? `<span class="iv-connection" aria-hidden="true">${arrow}</span>` : ""}</div>`;
      }).join("")}</div>
    </section>`).join("")}</div>`;
  }

  function timelineView() {
    return `<ol class="iv-timeline" aria-label="Events in chronological order">
      ${RUPTURE.steps.map((event, i) => `<li><time aria-hidden="true">${event.t}</time><span class="iv-track-point" aria-hidden="true"></span>${eventButton(i, "timeline")}</li>`).join("")}
    </ol>`;
  }

  function schedule() {
    const { order, total, onTime, later, onTimeAt, laterAt } = RUPTURE.proposal;
    return `<dl class="iv-schedule"><div><dt>${escape(order)}</dt><dd>${F.int(total)} harnesses</dd></div>
      <div><dt>${escape(onTimeAt)}</dt><dd>${F.int(onTime)} on time</dd></div>
      <div><dt>${escape(laterAt)}</dt><dd>${F.int(later)} in the afternoon</dd></div></dl>`;
  }

  function recordPanel(event) {
    const links = related[state.selected] || [];
    return `<p class="iv-record-body">${escape(event.body)}</p>
      ${state.selected === 5 || event.decision ? schedule() : ""}
      ${event.decision ? `<section class="iv-subsection"><h3>Estimated impact without the network</h3><dl class="iv-estimate">${RUPTURE.withoutNetwork.map(item => `<div><dt>${escape(item.label)}</dt><dd>${escape(item.value)}</dd></div>`).join("")}</dl></section>` : ""}
      ${links.length ? `<section class="iv-subsection"><h3>Related evidence</h3><ul class="iv-related">${links.map(([i, label]) => `<li><button type="button" data-iv-jump="${i}"><time>${RUPTURE.steps[i].t}</time><span>${escape(label)}</span>${arrow}</button></li>`).join("")}</ul></section>` : ""}`;
  }

  function agentPanel(event) {
    const linked = [event.agent, ...(event.links || [])];
    const agent = D.agentById[state.agent || event.agent || D.agents[0].id];
    const rules = D.autonomy.filter(rule => rule.agent === agent.id);
    const involvement = !event.agent ? "Revy reviews the anonymized lesson at this step." : linked.includes(agent.id) ? `Connected to the ${event.t} event` : `No recorded involvement at ${event.t}`;
    return `<div class="iv-agent-picker" role="group" aria-label="Factory agents">${D.agents.map(item => `<button type="button" data-iv-agent="${item.id}" aria-pressed="${agent.id === item.id}">${escape(item.name)}</button>`).join("")}</div>
      <p class="iv-agent-note">${involvement}</p>
      <dl class="iv-detail-list"><div><dt>Model</dt><dd>${escape(agent.model)}</dd></div><div><dt>Tuning</dt><dd>${escape(agent.tuned)}</dd></div><div><dt>Area</dt><dd>${escape(agent.watches)}</dd></div></dl>
      <section class="iv-subsection"><h3>Autonomy by action</h3><dl class="iv-detail-list">${rules.map(rule => `<div><dt>${escape(rule.decision)}</dt><dd>Level ${rule.level} · ${escape(D.levels[rule.level - 1].name)}</dd></div>`).join("")}</dl></section>
      <a class="iv-text-link" href="#network">Explore the agent network ${arrow}</a>`;
  }

  function workPanel() {
    const records = actions[state.selected];
    const pending = D.actions.filter(action => !S.acts[action.id]).length;
    return `${records.length ? `<ul class="iv-action-records">${records.map(record => `<li><h3>${escape(record.fact)}</h3>
      <dl class="iv-detail-list"><div><dt>Responsible</dt><dd>${escape(record.owner)}</dd></div><div><dt>State</dt><dd>${escape(record.state)}</dd></div><div><dt>Limit</dt><dd>${escape(record.limit)}</dd></div></dl></li>`).join("")}</ul>` : `<p class="iv-record-body">Quality assembled the evidence at this step. See 06:12 for the resulting work.</p><button class="iv-review-link" type="button" data-iv-jump="2">06:12 · Review containment ${arrow}</button>`}
      <a class="iv-text-link" href="#actions">Open Actions${pending ? ` (${F.int(pending)} pending)` : ""} ${arrow}</a>`;
  }

  function inspector() {
    const event = RUPTURE.steps[state.selected];
    return `<div class="iv-inspector-head"><h2 id="iv-inspector-title">Inspector</h2><span>Read-only replay</span></div>
      <div class="iv-inspector-content">
        <div class="iv-inspector-meta"><time>${event.t}</time><span>${escape(event.who)}</span></div>
        <h3 class="iv-inspector-event" tabindex="-1">${escape(event.head)}</h3>
        <ol class="iv-cycle" aria-label="Agent cycle">${cycle.map((name, i) => `<li${i === event.cycle ? ' aria-current="step"' : ""}>${name}</li>`).join("")}</ol>
        <div class="iv-tabs" role="group" aria-label="What to inspect">${Object.entries(tabs).map(([key, label]) => `<button type="button" data-iv-tab="${key}" aria-pressed="${state.tab === key}">${label}</button>`).join("")}</div>
        <div class="iv-tab-body">${state.tab === "record" ? recordPanel(event) : state.tab === "model" ? agentPanel(event) : workPanel()}</div>
      </div>
      <nav class="iv-pager" aria-label="Replay steps">
        <button aria-label="Previous event" type="button" data-iv-page="-1"${state.selected === 0 ? " disabled" : ""}>${back}</button>
        <button class="iv-locate" type="button" data-iv-locate aria-label="Show selected event in the active view"><span>${state.selected + 1} of ${RUPTURE.steps.length} events</span></button>
        <button aria-label="Next event" type="button" data-iv-page="1"${state.selected === RUPTURE.steps.length - 1 ? " disabled" : ""}>${arrow}</button>
      </nav>`;
  }

  return function render(sheet) {
    const active = variant();
    sheet.innerHTML = `<div class="iv-workspace">
      <header class="iv-header">
        <div class="iv-incident"><h1>${escape(RUPTURE.title)}</h1><p>${escape(D.company.place)} · High-voltage harness line</p>
          <div class="iv-header-meta"><span class="iv-replay"><span aria-hidden="true"></span>Incident replay</span><time datetime="2035-11-06">${escape(D.now.date)}</time></div></div>
        <a class="iv-network" href="#network">Agent network ${arrow}</a>
      </header>
      <div class="iv-layout">
        <section class="iv-surface" aria-labelledby="iv-view-title" data-iv-kind="${active}">
          <header class="iv-surface-head"><div><h2 id="iv-view-title">${views[active]}</h2><p class="iv-view-note">${active === "canvas" ? '<span class="iv-legend-line" aria-hidden="true"></span>Connected evidence' : `06:10 to 18:00 · ${RUPTURE.steps.length} events`}</p></div>
            <div class="iv-switch" role="group" aria-label="Investigation view">${Object.entries(views).map(([key, label]) => `<button type="button" data-iv-variant="${key}" aria-label="${label}" aria-pressed="${active === key}">${key === "canvas" ? boardIcon : listIcon}<span>${key === "canvas" ? "Canvas" : "Timeline"}</span></button>`).join("")}</div>
          </header>
          ${active === "canvas" ? boardView() : timelineView()}
        </section>
        <aside class="iv-inspector" aria-labelledby="iv-inspector-title">${inspector()}</aside>
      </div>
    </div>`;

    const panel = sheet.querySelector(".iv-inspector");
    const paint = focus => {
      panel.innerHTML = inspector();
      for (const trigger of sheet.querySelectorAll("[data-iv-event]")) {
        trigger.setAttribute("aria-pressed", Number(trigger.dataset.ivEvent) === state.selected);
      }
      if (focus) (panel.querySelector(focus) || panel.querySelector(".iv-inspector-event")).focus();
    };

    const select = (index, focus) => {
      state.selected = index;
      state.agent = null;
      paint(focus);
    };

    sheet.onclick = event => {
      const button = event.target.closest("button");
      if (!button) return;
      const { ivVariant, ivEvent, ivJump, ivTab, ivAgent, ivPage, ivLocate } = button.dataset;
      if (ivVariant && ivVariant !== active) {
        const url = new URL(location.href);
        url.searchParams.set("variant", ivVariant);
        history.replaceState(history.state, "", url);
        render(sheet);
        sheet.querySelector(`[data-iv-variant="${ivVariant}"]`).focus({ preventScroll: true });
      } else if (ivEvent !== undefined) {
        const stacked = getComputedStyle(panel).position !== "sticky";
        select(Number(ivEvent), stacked ? ".iv-inspector-event" : null);
      } else if (ivJump !== undefined) {
        select(Number(ivJump), ".iv-inspector-event");
      } else if (ivPage !== undefined) {
        select(state.selected + Number(ivPage), `[data-iv-page="${ivPage}"]:not(:disabled)`);
      } else if (ivTab) {
        state.tab = ivTab;
        paint(`[data-iv-tab="${ivTab}"]`);
      } else if (ivAgent) {
        state.agent = ivAgent;
        paint(`[data-iv-agent="${ivAgent}"]`);
      } else if (ivLocate !== undefined) {
        sheet.querySelector(`[data-iv-event="${state.selected}"]`).focus();
      }
    };
  };
})();
