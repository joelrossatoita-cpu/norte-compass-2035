function buildTrajectory() {
  const reader = $("#slide");
  const tabs = $("#storyTabs");
  const previous = $("#prev");
  const next = $("#next");
  const stops = [
    ["The test bench", "An idea has to pass both gates. It needs a signal in 2026 and a reason to wait for 2035."],
    ["Separate workstations", "Each workstation holds part of the company’s information. The idea is to connect them."],
    ["The industrial workshop", "A workshop becomes the first setting for the models, with jobs that recur at other plants."],
    ["Automated assembly", "A robot assembles parts. An inspection gate checks them on the way out."],
    ["Local servers", "Small models run here on the client’s equipment and share the plant’s records."],
    ["Revy’s review", "Revy screens a report for client data before releasing it to the model library."],
    ["Agents across the plant", "Production, Quality, Maintenance, Supply and Delivery share Condutta’s context."],
    ["The drawing table", "The drawing and decision record trace how the case took shape."],
    ["Tuesday at dispatch", "At 11:05, Vento EV asks for 800 harnesses early. Marina decides whether to change the date."]
  ];
  tabs.innerHTML = STORY.map((s, i) =>
    `<button class="tab" data-index="${i}" aria-controls="story-${s.key}">${s.tab}</button>`
  ).join("");
  reader.tabIndex = 0;
  reader.setAttribute("aria-label", "The software factory story");
  reader.innerHTML = `<div class="slide trajectory">
    <figure class="trajectory-plant">
      <div class="trajectory-location"><strong>A factory in nine stages</strong><span>2035 scenario</span></div>
      <div class="trajectory-model" inert></div>
      <div class="trajectory-scale" aria-hidden="true"><i></i></div>
      <figcaption>
        <span class="trajectory-count"></span>
        <div class="trajectory-captions">${stops.map(([title, note]) =>
          `<div class="trajectory-caption"><strong class="trajectory-stop">${title}</strong><p class="trajectory-note">${note}</p></div>`
        ).join("")}</div>
      </figcaption>
      <a href="#network" class="aura-enter" hidden>Open the Condutta workspace →</a>
    </figure>
    <div class="trajectory-chapters">${STORY.map(s =>
      `<article id="story-${s.key}"><h2>${s.title}</h2>
        <div class="prose">${s.body.map(p => `<p>${p}</p>`).join("")}</div>
        <div class="support">${chapterSupport(s)}</div></article>`
    ).join("")}</div></div>`;

  reader.prepend($("#story-cover-template").content.cloneNode(true));
  const cover = $(".story-cover", reader);
  mountCoverOrbit($(".cover-plate", cover));
  const story = $("#story");
  story.classList.add("aura-opening");
  const figure = $(".trajectory-plant", reader);
  const paint = createTrajectoryScene($(".trajectory-model", figure));
  const scale = $(".trajectory-scale i", figure);
  const count = $(".trajectory-count", figure);
  const captions = [...figure.querySelectorAll(".trajectory-caption")];
  const entry = $(".aura-enter", figure);
  const articles = [...reader.querySelectorAll("article")];
  const buttons = [...tabs.children];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let starts = [];
  let jumps = [];
  let current = -1;
  let frame = 0;

  function measure() {
    if (!reader.clientHeight) return;
    const stacked = getComputedStyle(figure).getPropertyValue("--stacked").trim() === "1";
    const inset = stacked ? figure.offsetHeight + 12 : Math.min(reader.clientHeight * .08, 48);
    const origin = reader.scrollTop - reader.getBoundingClientRect().top;
    jumps = articles.map(article => Math.max(0, Math.ceil(article.getBoundingClientRect().top + origin - inset)));
    starts = [...jumps, reader.scrollHeight - reader.clientHeight];
    schedule();
  }

  function sync() {
    frame = 0;
    if (!reader.clientHeight || !starts.length) return;
    const y = reader.scrollTop;
    const opening = y < cover.offsetHeight - 72;
    story.classList.toggle("aura-opening", opening);
    const i = Math.max(0, starts.slice(0, -1).findLastIndex(top => top <= y + .5));
    const fraction = Math.max(0, Math.min(1, (y - starts[i]) / Math.max(1, starts[i + 1] - starts[i])));
    const progress = i + fraction;
    paint(progress, reduced.matches);
    scale.style.transform = `scaleX(${(reduced.matches ? i + 1 : progress) / articles.length})`;
    if (i === current && Boolean(buttons[i].hasAttribute("aria-current")) === !opening) return;

    current = i;
    buttons.forEach((button, j) => {
      if (!opening && i === j) button.setAttribute("aria-current", "location");
      else button.removeAttribute("aria-current");
    });
    const active = buttons[i];
    tabs.scrollLeft += active.getBoundingClientRect().left - tabs.getBoundingClientRect().left - (tabs.clientWidth - active.offsetWidth) / 2;
    count.textContent = `${String(i + 1).padStart(2, "0")} / ${String(stops.length).padStart(2, "0")}`;
    captions.forEach((caption, j) => caption.classList.toggle("active", i === j));
    entry.hidden = i < 4;
    previous.disabled = opening;
    if (i === articles.length - 1 && document.activeElement === next) active.focus({preventScroll: true});
    next.hidden = i === articles.length - 1;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(sync);
  }
  function jump(i) {
    if (!articles[i]) return;
    story.classList.remove("aura-opening");
    measure();
    reader.scrollTop = jumps[i];
    sync();
  }
  $(".cover-read", cover).onclick = () => {
    jump(0);
    const heading = $("h2", articles[0]);
    heading.tabIndex = -1;
    heading.focus({preventScroll: true});
  };
  tabs.onclick = event => {
    const button = event.target.closest("button");
    if (button) jump(Number(button.dataset.index));
  };
  tabs.onkeydown = event => {
    const button = event.target.closest("button");
    if (!button) return;
    const index = Number(button.dataset.index);
    const last = articles.length - 1;
    const destination = {ArrowLeft: Math.max(0, index - 1), ArrowRight: Math.min(last, index + 1), Home: 0, End: last};
    if (!Object.hasOwn(destination, event.key)) return;
    event.preventDefault();
    const i = destination[event.key];
    buttons[i].focus({preventScroll: true});
    jump(i);
  };
  previous.onclick = () => {
    if (current > 0) return jump(current - 1);
    reader.scrollTop = 0;
    sync();
    $("#story-cover-title").focus({preventScroll: true});
  };
  next.onclick = () => jump(story.classList.contains("aura-opening") ? 0 : current + 1);
  reader.addEventListener("scroll", schedule, {passive: true});
  const layout = new ResizeObserver(measure);
  [reader, figure, ...articles].forEach(element => layout.observe(element));
  reduced.addEventListener("change", schedule);
  measure();
  sync();
}
