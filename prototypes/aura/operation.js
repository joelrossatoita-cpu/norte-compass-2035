const plantWorkspace = (() => {
  const areas = {
    crimp: { name: "Cutting & crimping", detail: "Four robots cut the cable and crimp a terminal to each end.", agents: ["production", "maintenance"], bounds: [22,22,278,184] },
    cells: { name: "Robotic assembly cells", detail: "41 cells assemble the harnesses in the order set by Production.", agents: ["production","quality","maintenance"], bounds: [312,22,300,184] },
    inspect: { name: "HV test & inspection", detail: "Six high-voltage benches and nine cameras check the assembled harnesses.", agents: ["quality"], bounds: [624,22,280,184] },
    warehouse: { name: "Warehouse", detail: "Receiving and stock records cover 1,240 part numbers.", agents: ["supply"], bounds: [22,218,174,252] },
    shipping: { name: "Shipping", detail: "Finished harnesses leave for Vento EV and Aurora Motors.", agents: ["delivery","production"], bounds: [730,218,174,252] },
    office: { name: "Planning & purchasing", detail: "The office keeps the order book, supplier terms and production plan in the shared context.", agents: ["production","supply","delivery"], bounds: [22,482,882,136] }
  };
  // Each lane pairs an operating signal with the function it triggers and the resulting handoff.
  const workflows = {
    cells: [
      ["Batch ready", "production", "Release the next batch", "Cell assignment", "Order due dates, terminal types and available cells.", "Choose a batch that fits the cell schedule and protects the promised shipping date."],
      ["Wear detected", "maintenance", "Schedule a service window", "Maintenance job", "Machine condition, spare availability and planned gaps between batches.", "Find an available slot for a gripper swap or grease check and notify Rafael."],
      ["Inspection flags rework", "quality", "Trace the harness", "Operator notified", "Harness ID, inspection result and originating cell.", "Trace the part to the cell that assembled it so Joana can review the rework decision."]
    ],
    crimp: [
      ["Production plan ready", "production", "Sequence the press", "Batch sequence", "Order deadlines, terminal types and the installed applicator.", "Group orders that use the same applicator while keeping each order on time."],
      ["Applicator wear rises", "maintenance", "Plan the tool change", "Service window", "Force sensor reading, spare applicators and the press schedule.", "Find a free window and send the tool-change job to Rafael."]
    ],
    inspect: [
      ["Harness at inspection", "quality", "Check the harness", "Inspection result", "Harness record, camera reading and high-voltage test.", "Compare the observations with the harness record and flag a defect when the part requires rework."],
      ["Repairable defect", "quality", "Route and recheck", "Rework record", "Defect, harness ID and originating assembly cell.", "Route the harness to the rework bench. Record the new inspection result before release."]
    ],
    bench: [
      ["Harness on bench", "quality", "Check electrical integrity", "HV test result", "High-voltage test reading and harness ID.", "Attach the electrical test result to this harness so the inspection station can use it."],
      ["Test result recorded", "quality", "Hand off to inspection", "Traceable test record", "The recorded result and the matching harness record.", "Make the bench result available alongside the camera reading for the release or rework decision."]
    ],
    camera: [
      ["Harness in view", "quality", "Inspect the harness image", "Visual inspection result", "Station image, harness ID and the associated electrical test.", "Check the terminal and sleeve placement against the harness record."],
      ["Placement defect", "quality", "Route to rework", "Rework instruction", "Flagged image, originating cell and harness trace record.", "Send the repairable harness to the rework bench and notify the operator. Check it again before release."]
    ],
    warehouse: [
      ["Stock forecast updated", "supply", "Check coverage", "Reorder requirement", "Stock on hand, planned terminal demand and supplier lead time.", "Compare the remaining coverage with the time needed to replenish the part."],
      ["Replenishment needed", "supply", "Place or propose an order", "Order or approval request", "Required quantity, supplier price and purchasing limit.", "Place orders within the R$ 20,000 limit. Send larger commitments to Marina for approval."]
    ],
    shipping: [
      ["Customer requests a change", "delivery", "Check the promise", "Capacity request", "Order quantity, requested date and finished stock.", "Identify how many additional harnesses must be produced to meet the requested date."],
      ["Capacity requested", "production", "Check available capacity", "Feasible quantities", "Free cell hours and the existing production schedule.", "Calculate how many harnesses the cells can finish on each proposed date."],
      ["Feasible dates ready", "delivery", "Propose shipping dates", "Customer commitment", "Available quantities, requested delivery date and Marina's decision.", "Submit the feasible split to Marina. Release the new dates to planning and sales once she approves."]
    ],
    office: [
      ["Order book updated", "production", "Publish the sequence", "Revised production plan", "Order book, due dates and the cell schedule.", "Post the revised sequence for the crimping robots and assembly cells."],
      ["Material demand changes", "supply", "Check supplier terms", "Purchase proposal", "Projected demand, current stock, price and lead time.", "Calculate the required purchase and route it according to the spending limit."],
      ["Delivery dates approved", "delivery", "Update the order book", "Confirmed dates", "Approved dates and the customer's order.", "Record the agreed dates so planning and sales use the same commitment."]
    ]
  };
  const departments = Object.entries(areas);
  function addMachines(parent, prefix, label, count, workflow = parent) {
    for (let number = 1; number <= count; number++) {
      const name = label + number;
      areas[prefix + number] = {parent, name, detail: areas[parent].name + " &middot; Condutta plant", agents: areas[parent].agents, workflow};
    }
  }
  addMachines("crimp", "c-", "Crimping robot C-", 4);
  addMachines("cells", "cell-", "Assembly cell ", 41);
  addMachines("inspect", "bench-", "HV test bench ", 6, "bench");
  addMachines("inspect", "camera-", "Camera station ", 9, "camera");

  let activeWorkflow = {id:null, index:0};
  function stepDetails(id, index) {
    const [,agent,title,output,reads,decision] = workflows[areas[id].workflow || id][index];
    const name = D.agentById[agent].name;
    return `<header><span>${name} agent</span><h3>${title}</h3></header>
      ${fields([["Reads",reads],["Decision",decision],["Output",output]])}
      <a href="${agentLink(agent,id)}">Open ${name} agent log &rarr;</a>`;
  }
  function workflowPanel(id) {
    if (activeWorkflow.id !== id) activeWorkflow = {id, index:0};
    const lanes = workflows[areas[id].workflow || id].map(([signal,agent,title,output],i) =>
      `<div class="wf-lane"><span class="wf-signal">${signal}</span><i aria-hidden="true"></i>
      <button type="button" class="wf-node" data-step="${i}" aria-controls="wf-detail" aria-pressed="${i===activeWorkflow.index}">
      <small>${D.agentById[agent].name} agent</small><strong>${title}</strong></button>
      <i aria-hidden="true"></i><span class="wf-output">${output}</span></div>`).join("");
    return `<section class="nw-panel wf-panel"><h2>Workflow</h2><div class="wf-layout"><div class="wf-canvas">
      <div class="wf-key" aria-hidden="true"><span>Trigger</span><span>Agent function</span><span>Output</span></div>${lanes}</div>
      <aside id="wf-detail" class="wf-detail" aria-live="polite">${stepDetails(id,activeWorkflow.index)}</aside></div></section>`;
  }
  function equipmentList(parent) {
    const items = Object.entries(areas).filter(([,area]) => area.parent === parent);
    if (!items.length) return "";
    return '<section class="nw-panel"><h2>Equipment</h2><ul class="nw-directory">'+items.map(([id,area])=>'<li><a href="'+mapLink(id)+'">'+area.name+marker(id)+'</a></li>').join("")+'</ul></section>';
  }
  const actionAreas = { po:["warehouse","office"], auto:["crimp","cells"], promise:["shipping","office"] };
  const owners = { production:"Lúcia · Production planning", quality:"Joana · Cell operator", maintenance:"Rafael · Mechatronics", supply:"Lúcia · Purchasing", delivery:"Marina · Owner" };
  const history = [];
  let thursday = 640;
  const split = () => thursday + " Thursday, " + (800 - thursday) + " Friday at 08:00";
  const promise = {id:"promise",agent:"delivery",title:"Confirm the Vento EV shipping split",due:"Before dispatch",key:"800 harnesses · customer date change",
    facts:[["Customer request","Move 800 harnesses from Friday to Thursday"],["Available capacity","Up to 640 on Thursday. The balance can ship Friday at 08:00."],["Proposed dispatch",split()]],
    yes:"Approve split",no:"Keep Friday",saidYes:"Split approved",saidNo:"Original date kept",doneYes:"Dispatch dates released to planning.",doneNo:"All 800 harnesses stay on Friday."};
  D.actions.push(promise);
  S.acts.promise = params.has("calm") ? {v:"no",t:"07:40",hide:true} : null;
  const route = () => location.hash.slice(1).split("/");
  const agentLink = (id, area) => "#operation/" + id + (area ? "/" + area : "");
  const mapLink = id => "#network/" + id;
  const waiting = area => D.actions.filter(a => actionAreas[a.id]?.includes(area) && !S.acts[a.id]);
  const fields = pairs => '<dl class="nw-fields">' + pairs.map(([k,v]) => '<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join("") + '</dl>';
  function eventRow(e) {
    const agent = e.agent || "production";
    let scope = {production:["cells"],quality:["inspect"],maintenance:["cells"],supply:["warehouse","office"],delivery:["shipping","office"]}[agent];
    if (agent === "maintenance" && /C-4/.test(e.text)) scope = ["crimp"];
    if (agent === "quality" && /H-48251/.test(e.text)) scope = ["inspect","cells","camera-2","cell-19"];
    const cell = e.text.match(/\bcell (\d+)\b/i);
    if (cell && areas["cell-"+cell[1]]) scope = [...new Set([...scope,"cells","cell-"+cell[1]])];
    if (/C-4/i.test(e.text)) scope.push("c-4");
    const inputs = {changeovers:"Order due dates, terminal types and available cells",scrap:"Inspection result and harness trace record",stock:"Stock coverage, planned demand and supplier lead time",downtime:"Machine condition and shift schedule"};
    return {agent,scope,reads:inputs[e.src],time:F.time(e.t),text:e.text,effect:e.gain ? "Estimated gain " + F.brl(e.gain) : "",who:D.agentById[agent].name};
  }
  history.push(...D.earlier.map(eventRow));
  D.actions.filter(a=>actionAreas[a.id] && !S.acts[a.id]).forEach(a=>history.unshift({agent:a.agent,scope:actionAreas[a.id],time:F.time(D.now.start),text:a.title,effect:"Requested Marina’s decision",who:D.agentById[a.agent].name}));
  function recordAnswer(id,verb) {
    const a = D.actions.find(item=>item.id===id);
    if (!actionAreas[id]) return;
    const result = verb==="undo" ? "Decision reopened. Waiting for review." : verb==="adjust" ? "Proposed split updated to " + split() + ". Waiting for approval." : verb==="yes" && id==="promise" ? "Dispatch plan released: " + split() + "." : verb==="yes" ? a.doneYes : a.doneNo;
    history.unshift({agent:a.agent,scope:actionAreas[id],time:F.time(S.live.clock),text:a.title,effect:result,who:a.owner || "Marina"});
  }
  function receive(e) {
    history.unshift(eventRow(e));
    if (!e.person) return;
    const cell = e.text.match(/cell (\d+)/)?.[1] || "5";
    const id = "label-" + cell;
    if (!D.actions.some(a=>a.id===id)) {
      const a = {id,agent:"production",owner:"Joana",title:"Check the label printer at cell " + cell,key:"Label queue held at cell " + cell,due:"This shift",facts:[["Signal",e.text],["Effect","Labels wait for the operator’s check before the next batch."]],yes:"Confirm check",no:"Hold labels",saidYes:"Check confirmed",saidNo:"Labels held",doneYes:"Label queue released after the check.",doneNo:"Labels held for manual handling."};
      D.actions.push(a); actionAreas[id]=["cells","cell-"+cell];
    }
    S.acts[id]=null; paintNav();
    if(S.view==="actions") rerender();
  }
  function activity(agent,area) {
    const rows=history.filter(r=>(!agent || r.agent===agent) && (!area || r.scope.includes(area))).slice(0,18);
    return rows.length ? '<ol class="nw-feed">'+rows.map(r=>'<li><time>'+r.time+'</time><div><b>'+r.who+'</b> · '+r.text+(r.reads ? '<small>Read ? '+r.reads+'</small>' : '')+'<small>'+ (r.effect ? r.effect+" · " : "")+r.scope.map(a=>areas[a].name).join(" / ")+'</small></div></li>').join("")+'</ol>' : '<p>No activity recorded for this selection yet.</p>';
  }
  function status(a) {
    const v=S.acts[a.id];
    if(!v) return "Awaiting " + (a.owner || "Marina");
    return (v.v==="yes" ? a.saidYes : a.saidNo)+" · "+v.t;
  }
  function adjustment() {
    return '<details class="nw-adjust"><summary>Adjust split</summary><form data-split><label>Harnesses on Thursday <input name="qty" type="number" min="0" max="640" step="1" value="'+thursday+'" required></label><p>The balance ships Friday at 08:00.</p><button class="btn">Save proposal</button></form></details>';
  }
  function decision(a) {
    const v=S.acts[a.id];
    return '<article class="nw-choice"><small>'+status(a)+'</small><h3>'+a.title+'</h3>'+fields(a.facts)+'<div class="acts">'+(v ? '<button class="btn" data-local-undo="'+a.id+'">Undo decision</button>' : '<button class="btn primary" data-local-answer="yes" data-id="'+a.id+'">'+a.yes+'</button><button class="btn" data-local-answer="no" data-id="'+a.id+'">'+a.no+'</button>')+'</div>'+(!v && a.id==="promise" ? adjustment() : "")+'</article>';
  }
  function choices(area,agent) {
    const list=D.actions.filter(a=>actionAreas[a.id] && (!agent || a.agent===agent) && (!area || actionAreas[a.id].includes(area)) && !S.acts[a.id]?.hide);
    return list.length ? '<section class="nw-panel"><h2>Client decisions</h2>'+list.map(decision).join("")+'</section>' : "";
  }
  function controls(sheet) {
    sheet.onclick=e=>{
      const step = e.target.closest("[data-step]");
      if (step) {
        activeWorkflow.index = Number(step.dataset.step);
        sheet.querySelectorAll("[data-step]").forEach(node => node.setAttribute("aria-pressed",String(node===step)));
        sheet.querySelector("#wf-detail").innerHTML = stepDetails(activeWorkflow.id,activeWorkflow.index);
        return;
      }
      const ans=e.target.closest("[data-local-answer]"),rev=e.target.closest("[data-local-undo]");
      if (!ans && !rev) return;
      const id=ans ? ans.dataset.id : rev.dataset.localUndo;
      if(ans) answer(id,ans.dataset.localAnswer); else undo(id);
      rerender();
      (sheet.querySelector('[data-local-undo="'+id+'"]') || sheet.querySelector('[data-local-answer][data-id="'+id+'"]'))?.focus();
    };
  }
  document.addEventListener("submit",e=>{
    if (!e.target.matches("[data-split]")) return;
    e.preventDefault();
    if(S.acts.promise || !e.target.reportValidity()) return;
    thursday=Number(e.target.elements.qty.value);
    promise.facts[2][1]=split();
    recordAnswer("promise","adjust"); rerender();
    const target=document.querySelector('[data-local-answer][data-id=promise], [data-ans][data-id=promise]');
    target?.focus();
    toast("Proposal saved. Waiting for Marina’s approval.");
  });
  const head = (title,sub,back) => '<header class="au-heading">'+(back || "")+'<h1>'+title+'</h1><p>'+sub+'</p></header>';
  const backMap='<a class="nw-back" href="#network">← Plant network</a>';
  function marker(id) {
    const pending=waiting(id);
    return pending.length ? '<span class="nw-attn">! <span>'+pending.length+' to review</span></span>' : "";
  }
  function floorOverview() {
    const count = id => waiting(id).length;
    const pending = D.actions.filter(action => actionAreas[action.id] && !S.acts[action.id]);
    const actions = pending.map(action => {
      const sites = actionAreas[action.id];
      const site = sites.find(id => areas[id].parent) || sites[0];
      return `<li><button data-plant-focus="${site}"><small>${areas[site].name}</small><strong>${action.title}</strong></button></li>`;
    }).join("");
    const directory = departments.map(([id,area]) => `<li><button data-plant-focus="${id}">${area.name}</button><a href="${mapLink(id)}" aria-label="Open ${area.name} workflow">↗</a></li>`).join("");
    return `<section class="floor-board" data-floor>
      <div class="floor-main">
        <header class="floor-bar"><h2>Plant floor</h2><div class="floor-tools" role="group" aria-label="Map camera">
          <button data-plant-zoom="out" aria-label="Zoom out">−</button><button data-plant-zoom="in" aria-label="Zoom in">+</button><button data-plant-zoom="reset">Fit view</button>
        </div></header>
        <div class="floor-stage">${ConduttaModel.render(areas,count)}</div>
        <footer class="floor-foot"><span data-plant-caption aria-live="polite">Select an area or machine</span><a data-plant-open hidden>Open workflow →</a></footer>
      </div><aside class="floor-rail"><h2><i aria-hidden="true"></i>Needs attention <span>${pending.length}</span></h2>
        ${actions ? '<ul class="floor-pending">'+actions+'</ul>' : '<p>All caught up.</p>'}
        <h2>Work areas</h2><ul class="floor-directory">${directory}</ul></aside>
    </section>`;
  }
  let camera;
  function network(sheet, preserveCamera = false) {
    const saved = preserveCamera && camera ? camera.snapshot() : null;
    camera?.destroy();
    camera = null;
    const id=route()[1],area=areas[id];
    if(area) {
      sheet.innerHTML='<div class="au-operation nw">'+head(area.name,area.detail,area.parent ? '<a class="nw-back" href="'+mapLink(area.parent)+'">← '+areas[area.parent].name+'</a>' : backMap)+workflowPanel(id)+'<div class="nw-columns"><div>'+choices(id)+equipmentList(id)+'</div><section class="nw-panel"><h2>Area activity</h2><div data-feed>'+activity(null,id)+'</div></section></div></div>';
    } else {
      sheet.innerHTML='<div class="au-operation nw">'+head("Plant network","Condutta Comp. · Camaçari, Bahia")+floorOverview()+'<section class="nw-panel"><h2>Plant activity</h2><div data-feed>'+activity()+'</div></section></div>';
    }
    const floor = sheet.querySelector("[data-floor]");
    if (floor) camera = ConduttaMotion.mount(floor, saved);
    controls(sheet);
  }
  function agents(sheet) {
    const [,selected,filter]=route(),agent=D.agentById[selected],room=areas[filter]?.agents.includes(selected) ? filter : null;
    if(!agent) {
      sheet.innerHTML='<div class="au-operation nw">'+head("Installed agents","Five models run on site and share Condutta’s production context.")+'<section class="nw-panel"><h2>Agents</h2><ul class="nw-directory">'+D.agents.map(a=>'<li><a href="'+agentLink(a.id)+'"><span><b>'+a.name+'</b><small>'+a.watches+'</small></span><span>'+a.model+' →</span></a></li>').join("")+'</ul></section></div>';return;
    }
    const scope=Object.entries(areas).filter(([id,a])=>a.agents.includes(selected) && (!a.parent || id===room));
    const example=OP.examples.find(e=>e.agent===selected);
    const metric=agent.perfBefore+agent.perfUnit+" → "+agent.perfNow+agent.perfUnit;
    const revenue=D.profit.sources.find(e=>e.agent===selected);
    sheet.innerHTML='<div class="au-operation nw">'+head(agent.name+' agent',agent.model+' · '+agent.tuned,room ? '<a class="nw-back" href="'+mapLink(room)+'">← '+areas[room].name+'</a>' : '<a class="nw-back" href="#operation">← Installed agents</a>')+'<div class="nw-columns"><div><section class="nw-panel"><h2>Operating context</h2>'+fields([["Responsible",owners[selected]],["Coverage",agent.watches],["Reads",example.steps[1].text],["Work areas",scope.map(([id,a])=>'<a href="'+mapLink(id)+'">'+a.name+'</a>').join(" · ")],["Authority",D.autonomy.filter(a=>a.agent===selected).map(a=>a.decision+" · Level "+S.autonomy[a.id]).join("<br>")],["October performance",agent.perfLabel+" · "+metric],["October contribution",revenue ? F.brlkInt(revenue.value)+" · "+revenue.label : "20 of 22 delivery proposals accepted"]])+'<a href="#data">View operating results →</a></section>'+choices(room,selected)+'</div><section class="nw-panel"><h2>Agent activity</h2><label class="nw-filter">Work area <select data-area-filter><option value="">All work areas</option>'+scope.map(([id,a])=>'<option value="'+id+'"'+(id===room ? " selected" : "")+'>'+a.name+'</option>').join("")+'</select></label><div data-feed>'+activity(selected,room)+'</div></section></div></div>';
    controls(sheet); sheet.onchange=e=>{if(e.target.matches("[data-area-filter]")) location.hash=agentLink(selected,e.target.value);};
  }
  function onLive(e) {
    const el=document.querySelector("[data-feed]");
    if(!el) return;
    const [,id,filter]=route();
    if(e.person && S.view==="network") { network($("#sheet"), true);return; }
    if(e.person && S.view==="operation" && id==="production") { agents($("#sheet"));return; }
    el.innerHTML=S.view==="network" ? activity(null,id) : activity(id,filter);
  }
  return {network,agents,onLive,receive,recordAnswer,adjustment,actionAreas,areas};
})();
