(() => {
  const instances = new WeakMap();
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  const mix = (from, to, amount) => from + (to - from) * amount;

  function mount(container, previous) {
    const old = instances.get(container);
    const saved = previous || old?.snapshot();
    old?.destroy();
    const scene = container.querySelector("[data-plant-scene]");
    if (!scene) return;
    const controller = new AbortController();
    const listen = (element, event, handler) => element.addEventListener(event, handler, {signal: controller.signal});
    const targets = new Map(Array.from(scene.querySelectorAll("[data-plant-target]"), el => [el.dataset.plantTarget, el]));
    const caption = container.querySelector("[data-plant-caption]");
    const link = container.querySelector("[data-plant-open]");
    const idleCaption = caption?.dataset.overview || caption?.textContent || "Plant overview";
    if (caption) caption.dataset.overview = idleCaption;
    const home = (scene.dataset.homeView || scene.getAttribute("viewBox")).trim().split(/[ ,]+/).map(Number);
    scene.dataset.homeView = home.join(" ");
    const [left, top, width, height] = home;
    const overview = {x:left + width / 2, y:top + height / 2, k:1};
    let view = {...overview};
    let goal = {...overview};
    let selected = "";
    let frame = 0;
    let drag;
    let suppressClick = false;

    function constrain(v) {
      const k = clamp(v.k, 1, 9);
      return {k, x:clamp(v.x, left + width/(2*k), left + width - width/(2*k)),
        y:clamp(v.y, top + height/(2*k), top + height - height/(2*k))};
    }
    function draw(v) {
      view = v;
      const w = width/v.k, h = height/v.k;
      scene.setAttribute("viewBox", [v.x-w/2, v.y-h/2, w, h].join(" "));
      scene.classList.toggle("plant-can-pan", v.k > 1.01);
    }
    function move(v, instant = false) {
      cancelAnimationFrame(frame);
      const start = {...view};
      goal = constrain(v);
      for (const button of container.querySelectorAll("[data-plant-zoom]")) {
        button.disabled = button.dataset.plantZoom === "in" && goal.k >= 9 ||
          button.dataset.plantZoom === "out" && goal.k <= 1;
      }
      if (instant || matchMedia("(prefers-reduced-motion: reduce)").matches) return draw(goal);
      const begin = performance.now();
      function step(now) {
        if (!scene.isConnected) return;
        const t = clamp((now-begin)/500, 0, 1);
        const a = t*t*(3-2*t);
        draw({x:mix(start.x, goal.x, a), y:mix(start.y, goal.y, a), k:Math.exp(mix(Math.log(start.k), Math.log(goal.k), a))});
        if (t < 1) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    }
    function select(id) {
      targets.get(selected)?.classList.remove("plant-selected");
      selected = targets.has(id) ? id : "";
      const target = targets.get(selected);
      const label = target?.getAttribute("aria-label") || target?.querySelector("title")?.textContent || selected;
      target?.classList.add("plant-selected");
      for (const button of container.querySelectorAll("[data-plant-focus]")) {
        button.setAttribute("aria-pressed", String(button.dataset.plantFocus === selected));
      }
      if (caption) caption.textContent = selected ? label : idleCaption;
      if (link) {
        link.hidden = !target;
        if (target) {
          link.href = target.getAttribute("href");
          link.setAttribute("aria-label", "Open workflow for " + label);
        } else link.removeAttribute("href");
      }
    }
    function focus(id) {
      const target = targets.get(id);
      if (!target) return;
      select(id);
      const b = target.getBBox();
      const m = scene.getScreenCTM().inverse().multiply(target.getScreenCTM());
      const corners = [[b.x,b.y], [b.x+b.width,b.y], [b.x,b.y+b.height], [b.x+b.width,b.y+b.height]]
        .map(([x,y]) => new DOMPoint(x,y).matrixTransform(m));
      const xs = corners.map(p=>p.x), ys = corners.map(p=>p.y);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      move({x:(x0+x1)/2, y:(y0+y1)/2, k:clamp(Math.min(width/(x1-x0),height/(y1-y0))*.69, 1.25, 6)});
    }
    function reset() {
      select("");
      move(overview);
    }
    listen(container, "click", event => {
      if (suppressClick && scene.contains(event.target)) {event.preventDefault(); return;}
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const button = event.target.closest("[data-plant-zoom]");
      if (button) {
        if (button.dataset.plantZoom === "reset") reset();
        else move({...goal,k:goal.k * (button.dataset.plantZoom === "in" ? 1.55 : 1/1.55)});
        return;
      }
      const pick = event.target.closest("[data-plant-target], [data-plant-focus]");
      if (!pick) return;
      const id = pick.dataset.plantTarget || pick.dataset.plantFocus;
      if (id === selected && scene.contains(pick) && pick.matches("a[href]")) return;
      event.preventDefault();
      focus(id);
    });
    listen(container, "keydown", event => {
      if (event.key === "Escape") reset();
    });
    listen(scene, "pointerdown", event => {
      if (view.k <= 1.01 || event.button !== 0 || !event.isPrimary) return;
      drag = {id:event.pointerId,x:event.clientX,y:event.clientY,start:{...view},moving:false};
    });
    listen(scene, "pointermove", event => {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX-drag.x, dy = event.clientY-drag.y;
      if (!drag.moving && Math.hypot(dx,dy)<6) return;
      if (!drag.moving) {
        drag.moving = true;
        scene.setPointerCapture(event.pointerId);
        scene.classList.add("plant-panning");
      }
      const matrix = scene.getScreenCTM();
      move({...drag.start, x:drag.start.x-dx/matrix.a, y:drag.start.y-dy/matrix.d}, true);
    });
    function release() {
      if (drag?.moving) {
        suppressClick = true;
        setTimeout(()=>{suppressClick=false;},0);
      }
      drag = null;
      scene.classList.remove("plant-panning");
    }
    listen(scene, "lostpointercapture", release);
    listen(scene, "pointerup", release);
    listen(scene, "pointercancel", release);
    listen(scene, "pointerleave", () => { if (!drag?.moving) release(); });
    select(saved?.selected || "");
    move(saved?.view || overview,true);
    const api = {snapshot:()=>({selected,view:{...goal}}),focus,reset,
      destroy(){cancelAnimationFrame(frame);controller.abort();instances.delete(container);}};
    instances.set(container,api);
    return api;
  }
  window.ConduttaMotion = {mount};
})();
