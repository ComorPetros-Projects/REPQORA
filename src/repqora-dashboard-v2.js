/* REPQORA 2.0 — real dashboard composition. Reads the already-rendered app UI only. */
(() => {
  const STYLE_ID = "repqora-dashboard-v2-style";
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .rq2-hero{position:relative;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(230px,.65fr);gap:24px;align-items:center;overflow:hidden;padding:clamp(26px,4vw,48px);margin:0 0 20px;border:1px solid color-mix(in srgb,var(--ui-accent,var(--purple,#a855f7)) 36%,var(--line));border-radius:26px;background:radial-gradient(ellipse at 82% 18%,color-mix(in srgb,var(--ui-accent,var(--purple,#a855f7)) 28%,transparent),transparent 42%),linear-gradient(120deg,var(--panel2),var(--panel));box-shadow:0 22px 65px #0003}
      .rq2-kicker{display:inline-flex;align-items:center;gap:8px;color:var(--pink,#d58aff);font-size:10px;font-weight:850;letter-spacing:2px;text-transform:uppercase}
      .rq2-kicker:before{content:"";width:7px;height:7px;border-radius:50%;background:var(--ui-accent,var(--purple,#a855f7));box-shadow:0 0 14px var(--ui-accent,var(--purple,#a855f7))}
      .rq2-hero h2{margin:13px 0 10px;font-size:clamp(30px,4vw,48px);line-height:1.04;letter-spacing:-1.8px;max-width:680px}
      .rq2-hero h2 span{color:var(--pink,#d58aff)}
      .rq2-hero p{max-width:520px;color:var(--muted);font-size:14px;line-height:1.7}
      .rq2-hero-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
      .rq2-hero-actions button{min-height:43px;padding:0 17px;border-radius:12px;font-weight:750}
      .rq2-orbit{justify-self:center;position:relative;display:grid;place-items:center;width:min(220px,100%);aspect-ratio:1;border:1px solid color-mix(in srgb,var(--ui-accent,var(--purple,#a855f7)) 36%,transparent);border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--ui-accent,var(--purple,#a855f7)) 17%,transparent),transparent 68%)}
      .rq2-orbit:before,.rq2-orbit:after{content:"";position:absolute;inset:13%;border:1px solid color-mix(in srgb,var(--ui-accent,var(--purple,#a855f7)) 28%,transparent);border-radius:50%}
      .rq2-orbit:after{inset:27%;border-style:dashed;opacity:.65}
      .rq2-orbit strong{font-size:55px;letter-spacing:-5px}.rq2-orbit small{position:absolute;bottom:25%;font-size:9px;letter-spacing:2px;color:var(--muted)}
      .rq2-stats{margin:0 0 20px}
      .rq2-dashboard-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(300px,.8fr);gap:18px;align-items:start}
      .rq2-dashboard-grid>.panel{min-width:0}
      .rq2-panel-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:16px}
      .rq2-panel-head h2{font-size:18px;margin:0 0 5px}.rq2-panel-head p{font-size:12px;color:var(--muted);margin:0}
      .rq2-day-list{display:grid;gap:9px}
      .rq2-day-list .day-row{display:flex;align-items:center;gap:12px;padding:13px;border:1px solid var(--line);border-radius:14px;background:color-mix(in srgb,var(--panel2) 75%,transparent);transition:border-color .2s,transform .2s,background .2s}
      .rq2-day-list .day-row:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--ui-accent,var(--purple,#a855f7)) 55%,var(--line));background:var(--panel2)}
      .rq2-day-list .day-row .grow{min-width:0}.rq2-day-list .day-row .grow strong{display:block;font-size:13px}.rq2-day-list .day-row .grow small{display:block;margin-top:4px;color:var(--muted);font-size:10px}
      .rq2-day-list .day-number{flex:0 0 38px}.rq2-day-list .status{font-size:8px;white-space:nowrap}
      .rq2-day-list .icon-btn{width:34px;height:34px;border-radius:10px;background:var(--panel);border:1px solid var(--line)}
      .rq2-activity-list{display:grid;gap:0}.rq2-activity-list .activity-row{padding:14px 2px;border-bottom:1px solid var(--line)}.rq2-activity-list .activity-row:last-child{border-bottom:0}
      .rq2-quick-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:18px}
      .rq2-quick{display:flex;align-items:center;gap:11px;min-height:76px;padding:13px;border:1px solid var(--line);border-radius:14px;background:var(--panel);color:var(--text);text-align:left;cursor:pointer;transition:transform .2s,border-color .2s}
      .rq2-quick:hover{transform:translateY(-2px);border-color:var(--ui-accent,var(--purple,#a855f7))}
      .rq2-quick b{display:block;font-size:11px}.rq2-quick small{display:block;margin-top:4px;color:var(--muted);font-size:9px}
      .rq2-quick-icon{display:grid;place-items:center;width:34px;height:34px;flex:0 0 34px;border-radius:11px;background:color-mix(in srgb,var(--ui-accent,var(--purple,#a855f7)) 17%,var(--panel));color:var(--pink,#d58aff);font-size:17px}
      .rq2-empty{padding:22px 10px;text-align:center;color:var(--muted);font-size:12px}
      /* Shared finish across every existing workspace page */
      #page-content .page-heading{margin-bottom:22px}
      #page-content .page-heading h1{letter-spacing:-.8px}
      #page-content .panel,#page-content .stat-card,#page-content .day-card,#page-content .exercise-card,#page-content .achievement-card{transition:border-color .2s ease,box-shadow .2s ease,transform .2s ease}
      #page-content .panel{border-radius:19px}
      #page-content .stat-card{border-radius:17px}
      #page-content .day-card:hover,#page-content .achievement-card:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--ui-accent,var(--purple,#a855f7)) 45%,var(--line));box-shadow:0 12px 30px #0002}
      #page-content .exercise-card{border-radius:17px}
      #page-content .exercise-card:focus-within{border-color:var(--ui-accent,var(--purple,#a855f7));box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-accent,var(--purple,#a855f7)) 13%,transparent)}
      #page-content .schedule-row{border-radius:13px;transition:background .2s,border-color .2s}
      #page-content input:not([type=checkbox]),#page-content select,#page-content textarea{border-radius:10px}
      #page-content .btn,#page-content .icon-btn,#page-content .text-btn{transition:transform .18s ease,border-color .18s ease,filter .18s ease}
      #page-content .btn:hover,#page-content .icon-btn:hover{transform:translateY(-1px)}
      #page-content .stats-grid{gap:13px}
      #page-content .achievement-grid{gap:14px}
      #page-content .activity-row{transition:background .18s ease}
      #page-content .activity-row:hover{background:color-mix(in srgb,var(--ui-accent,var(--purple,#a855f7)) 6%,transparent)}
      @media(max-width:900px){.rq2-dashboard-grid{grid-template-columns:1fr}.rq2-orbit{width:170px}}
      @media(max-width:650px){.rq2-hero{grid-template-columns:1fr;padding:23px 19px;border-radius:20px}.rq2-hero h2{font-size:30px}.rq2-orbit{display:none}.rq2-dashboard-grid{gap:12px}.rq2-dashboard-grid>.panel{padding:16px 13px}.rq2-day-list .day-row{gap:8px;padding:10px}.rq2-day-list .day-row .grow strong{font-size:11px}.rq2-day-list .day-number{width:32px;height:32px;flex-basis:32px}.rq2-day-list .status{display:none}.rq2-quick-grid{grid-template-columns:1fr 1fr}.rq2-quick{min-height:66px;padding:10px}.rq2-quick:last-child{grid-column:1/-1}}
      @media(prefers-reduced-motion:reduce){.rq2-day-list .day-row,.rq2-quick{transition:none}}
    `;
    document.head.append(style);
  }

  function makeButton(label, action, day) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-primary";
    button.textContent = label;
    button.dataset.action = action;
    if (day !== undefined) button.dataset.day = String(day);
    return button;
  }

  function quickAction(icon, title, detail, page) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rq2-quick";
    button.dataset.rqPage = page;
    button.innerHTML = '<span class="rq2-quick-icon">' + icon + '</span><span><b>' + title + '</b><small>' + detail + '</small></span>';
    button.addEventListener("click", () => document.querySelector('[data-page="' + page + '"]')?.click());
    return button;
  }

  function enhanceDashboard(content) {
    if (content.dataset.rqDashboardV2 === "1") return;
    const heading = content.querySelector(".page-heading");
    const oldHero = content.querySelector(".welcome-panel");
    const stats = content.querySelector(".stats-grid");
    const grid = content.querySelector(".content-grid");
    if (!heading || !oldHero || !stats || !grid) return;
    const panels = [...grid.querySelectorAll(":scope > .panel")];
    if (panels.length < 2) return;

    const programPanel = panels[0];
    const activityPanel = panels[1];
    const dayList = programPanel.querySelector(".day-list");
    const activityRows = [...activityPanel.querySelectorAll(".activity-row")];
    const dayRows = dayList ? [...dayList.querySelectorAll(".day-row")] : [];
    const completed = dayRows.filter(row => row.querySelector(".status.completed")).length;
    const total = dayRows.length;
    const firstPending = dayRows.findIndex(row => !row.querySelector(".status.completed"));
    const startDay = firstPending >= 0 ? firstPending : 0;

    content.dataset.rqDashboardV2 = "1";
    oldHero.remove();
    const hero = document.createElement("section");
    hero.className = "rq2-hero";
    const copy = document.createElement("div");
    copy.innerHTML = '<span class="rq2-kicker">REPQORA PERFORMANCE SPACE</span><h2>Train with purpose.<br><span>Own your progress.</span></h2><p>Your workouts, training plan and progress — all in one focused workspace.</p>';
    const actions = document.createElement("div");
    actions.className = "rq2-hero-actions";
    actions.append(makeButton("Start training  →", "open-day", startDay));
    const library = document.createElement("button");
    library.type = "button";
    library.className = "btn btn-quiet";
    library.textContent = "Explore exercises";
    library.addEventListener("click", () => document.querySelector('[data-page="exercises"]')?.click());
    actions.append(library);
    copy.append(actions);
    const orbit = document.createElement("div");
    orbit.className = "rq2-orbit";
    const number = document.createElement("strong");
    number.textContent = total ? Math.round(completed / total * 100) + "%" : "—";
    const caption = document.createElement("small");
    caption.textContent = "PROGRAM PROGRESS";
    orbit.append(number, caption);
    hero.append(copy, orbit);

    stats.classList.add("rq2-stats");
    const layout = document.createElement("div");
    layout.className = "rq2-dashboard-grid";
    programPanel.classList.add("rq2-program-panel");
    activityPanel.classList.add("rq2-recent-panel");
    const programHead = programPanel.querySelector(".section-head");
    if (programHead) {
      const title = programHead.querySelector("h2");
      const desc = programHead.querySelector("p");
      if (title) title.textContent = "Your training plan";
      if (desc) desc.textContent = "Pick up where you left off.";
    }
    if (dayList) dayList.classList.add("rq2-day-list");
    const activityHead = activityPanel.querySelector(".section-head");
    if (activityHead) {
      const title = activityHead.querySelector("h2");
      const desc = activityHead.querySelector("p");
      if (title) title.textContent = "Recent sessions";
      if (desc) desc.textContent = "Your latest completed workouts.";
    }
    activityPanel.querySelectorAll(".activity-row").forEach(row => row.classList.add("rq2-activity-row"));
    const activityContainer = activityPanel.querySelector(".activity-row")?.parentElement;
    if (activityContainer) activityContainer.classList.add("rq2-activity-list");

    grid.replaceWith(layout);
    layout.append(programPanel, activityPanel);
    const quick = document.createElement("div");
    quick.className = "rq2-quick-grid";
    quick.append(
      quickAction("▦", "Workout planner", "Organize your week", "planner"),
      quickAction("⌁", "Progress analytics", "Review your activity", "analytics"),
      quickAction("✧", "Personal records", "See your best results", "records")
    );
    content.insertBefore(hero, stats);
    layout.after(quick);
  }

  function boot() {
    const content = document.getElementById("page-content");
    if (!content) return false;
    const observer = new MutationObserver(() => {
      if (content.querySelector(".page-heading h1")?.textContent.trim() === "Dashboard") {
        enhanceDashboard(content);
      }
    });
    observer.observe(content, { childList: true, subtree: true });
    if (content.querySelector(".page-heading h1")?.textContent.trim() === "Dashboard") enhanceDashboard(content);
    return true;
  }

  if (!boot()) {
    const observer = new MutationObserver(() => {
      if (boot()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
