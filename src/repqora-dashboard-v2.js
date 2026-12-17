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

      /* Full application experience */
      .rq2-mobile-nav{display:none}
      .rq2-sidebar-toggle{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border:1px solid var(--line);border-radius:11px;background:var(--panel);color:var(--text);font-size:17px}
      .app-shell.rq2-sidebar-collapsed{grid-template-columns:82px minmax(0,1fr)}
      .app-shell.rq2-sidebar-collapsed .sidebar{padding-left:12px;padding-right:12px}
      .app-shell.rq2-sidebar-collapsed .brand{font-size:0;padding:0 7px 28px}
      .app-shell.rq2-sidebar-collapsed .brand:before{content:"R.";font:700 27px 'Space Grotesk';color:var(--text)}
      .app-shell.rq2-sidebar-collapsed .brand small,.app-shell.rq2-sidebar-collapsed .nav-label,.app-shell.rq2-sidebar-collapsed .nav-link .nav-text,.app-shell.rq2-sidebar-collapsed .sidebar-bottom{display:none}
      .app-shell.rq2-sidebar-collapsed .nav-link{justify-content:center;padding:13px 8px}
      .app-shell.rq2-sidebar-collapsed .nav-icon{margin:0}
      #page-content .page-heading{position:relative}
      #page-content .page-heading:after{content:"";position:absolute;left:0;bottom:-11px;width:42px;height:2px;border-radius:4px;background:linear-gradient(90deg,var(--ui-accent,var(--purple)),transparent)}
      #page-content .day-card{position:relative;overflow:hidden;padding:24px}
      #page-content .day-card:before{content:"";position:absolute;inset:0 auto 0 0;width:3px;background:linear-gradient(180deg,var(--ui-accent,var(--purple)),transparent);opacity:.8}
      #page-content .day-card h2{letter-spacing:-.4px}
      #page-content .workout-toolbar{border-radius:20px;padding:22px}
      #page-content .workout-timer-panel{border-radius:18px}
      #page-content .progress-panel{padding:16px 18px;border:1px solid var(--line);border-radius:15px;background:var(--panel)}
      #page-content .exercise-card{padding:20px}
      #page-content .library-tools{padding:18px;border-radius:17px}
      #page-content .library-grid{gap:13px}
      #page-content .library-item{width:100%;height:100%;min-height:120px;border-radius:15px;padding:17px;transition:transform .18s,border-color .18s,background .18s}
      #page-content .library-item:hover{transform:translateY(-2px)}
      .rq2-library-card{position:relative;min-width:0}
      .rq2-library-card .library-item{padding-right:46px}
      .rq2-fav-btn{position:absolute;right:10px;top:10px;z-index:2;width:30px;height:30px;border:1px solid var(--line);border-radius:9px;background:var(--panel2);color:var(--muted);font-size:17px;line-height:1}
      .rq2-fav-btn.is-favorite{color:#f6c66b;border-color:#8b6a36;background:#382c1a}
      .rq2-library-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}
      .rq2-library-tab{border:1px solid var(--line);border-radius:999px;padding:8px 13px;background:var(--panel);color:var(--muted);font-size:10px;font-weight:750}
      .rq2-library-tab.active{background:var(--ui-accent-soft);border-color:var(--ui-accent,var(--purple));color:var(--text)}
      .rq2-library-meta{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px;color:var(--muted);font-size:10px}
      .rq2-rest-panel{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:14px 0;padding:16px 18px;border:1px solid var(--ui-accent-border,var(--line));border-radius:16px;background:radial-gradient(circle at 8% 50%,var(--ui-accent-soft),transparent 40%),var(--panel)}
      .rq2-rest-time{font:700 27px 'Space Grotesk';font-variant-numeric:tabular-nums;letter-spacing:1px;color:var(--text)}
      .rq2-rest-controls{display:flex;gap:7px;flex-wrap:wrap}
      .rq2-rest-controls button{border:1px solid var(--line);border-radius:9px;padding:8px 11px;background:var(--panel2);color:var(--text);font-size:10px;font-weight:750}
      .rq2-rest-controls button.primary{background:var(--ui-accent,var(--purple));color:white;border-color:transparent}
      .rq2-history-tools{display:flex;gap:10px;align-items:center;margin-bottom:14px}
      .rq2-history-tools input{flex:1;min-width:0;padding:12px 14px;border:1px solid var(--line);border-radius:11px;background:var(--panel2);color:var(--text)}
      .rq2-history-count{color:var(--muted);font-size:10px;white-space:nowrap}
      #page-content .schedule-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
      #page-content .schedule-row{display:grid;gap:9px;padding:14px;border:1px solid var(--line);background:var(--panel2)}
      #page-content .schedule-row strong{font-size:11px;letter-spacing:.5px}
      #page-content .schedule-row select{width:100%;min-width:0}
      #page-content .settings-grid .panel{border-radius:18px}
      #page-content .achievement-card{border-radius:17px;min-height:190px}
      #page-content .achievement-icon{display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:var(--ui-accent-soft);margin-bottom:15px}
      .rq2-page-kicker{display:flex;align-items:center;gap:8px;margin:0 0 12px;color:var(--muted);font-size:9px;font-weight:800;letter-spacing:1.8px;text-transform:uppercase}
      .rq2-page-kicker:before{content:"";width:6px;height:6px;border-radius:50%;background:var(--ui-accent,var(--purple))}
      @media(max-width:900px){.app-shell.rq2-sidebar-collapsed{grid-template-columns:72px minmax(0,1fr)}}
      @media(max-width:650px){
        .rq2-sidebar-toggle{display:none}
        .rq2-mobile-nav{position:fixed;z-index:999;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;padding:7px;border:1px solid var(--ui-accent-border,var(--line));border-radius:18px;background:color-mix(in srgb,var(--panel) 90%,transparent);backdrop-filter:blur(18px);box-shadow:0 12px 45px #0008}
        .rq2-mobile-nav .nav-link{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:100%;min-width:0;margin:0;padding:7px 2px;border-radius:12px;font-size:8px}
        .rq2-mobile-nav .nav-link .nav-icon{width:19px;height:19px}
        .rq2-mobile-nav .nav-link .nav-icon svg{width:18px;height:18px}
        .rq2-mobile-nav .nav-link.active{box-shadow:inset 0 0 0 1px var(--ui-accent,var(--purple))}
        .rq2-mobile-nav .nav-text{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        body{padding-bottom:calc(84px + env(safe-area-inset-bottom))}
        .sidebar{padding:12px 14px 8px;min-height:0;border-right:0;border-bottom:1px solid var(--line)}
        .sidebar nav{display:none!important}
        .brand{padding:3px 4px 5px!important;font-size:21px!important}
        .brand small{display:block!important;font-size:8px!important;margin-top:1px!important}
        .topbar{padding:0 13px}
        .topbar-label{font-size:10px}
        .main-content{padding:20px 13px 30px}
        #page-content .schedule-list{grid-template-columns:1fr}
        #page-content .schedule-row{grid-template-columns:90px minmax(0,1fr);align-items:center}
        #page-content .library-tools{display:grid;grid-template-columns:1fr 1fr}
        #page-content .library-tools .search-input{grid-column:1/-1;width:100%}
        #page-content .library-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
        #page-content .library-item{min-height:116px;padding:13px 37px 13px 12px}
        #page-content .library-item strong{font-size:11px}
        #page-content .workout-timer-panel{align-items:flex-start;flex-direction:column}
        #page-content .workout-timer-panel>div:last-child{width:100%;justify-content:space-between}
        #page-content .rq2-rest-panel{align-items:flex-start;flex-direction:column}
        #page-content .rq2-rest-controls{width:100%}
        #page-content .rq2-rest-controls button{flex:1}
        #page-content .rq2-history-tools{align-items:stretch;flex-direction:column}
        #page-content .rq2-history-count{white-space:normal}
        #page-content .stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
        #page-content .stat-card{padding:14px}
        #page-content .stat-card strong{font-size:23px}
        #page-content .exercise-card{padding:14px 11px}
        #page-content .exercise-title{gap:7px}
        #page-content .exercise-title h3{font-size:12px}
        #page-content .exercise-actions{gap:11px}
        #page-content .set-head,#page-content .set-row{grid-template-columns:.35fr 1fr 1fr .45fr}
        #page-content .set-row input[type=number]{width:58px;padding:6px 2px}
        .rq2-mobile-nav~*{padding-bottom:0}
      }
      @media(prefers-reduced-motion:reduce){.rq2-mobile-nav,.rq2-library-card,.rq2-fav-btn{transition:none!important}}


      .rq2-week-chart{margin:0 0 18px;padding:20px;border:1px solid var(--line);border-radius:17px;background:linear-gradient(135deg,var(--panel2),var(--panel))}
      .rq2-week-chart-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:18px}
      .rq2-week-chart-head strong{font:650 16px 'Space Grotesk'}
      .rq2-week-chart-head small{display:block;color:var(--muted);font-size:10px;margin-top:5px}
      .rq2-week-bars{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px;align-items:end;min-height:126px}
      .rq2-week-bar{display:grid;grid-template-rows:92px auto;gap:8px;text-align:center;min-width:0}
      .rq2-week-track{height:92px;display:flex;align-items:end;justify-content:center;border-radius:8px;background:color-mix(in srgb,var(--text) 4%,transparent);overflow:hidden}
      .rq2-week-fill{width:min(28px,70%);min-height:4px;border-radius:7px 7px 3px 3px;background:linear-gradient(180deg,var(--ui-accent2,var(--pink)),var(--ui-accent,var(--purple)));box-shadow:0 0 18px var(--ui-accent-soft);transition:height .3s ease}
      .rq2-week-bar small{font-size:9px;color:var(--muted)}
      .rq2-week-bar b{font-size:10px;color:var(--text)}
      .rq2-schedule-list{margin-top:16px}
      @media(max-width:650px){.rq2-week-chart{padding:15px}.rq2-week-bars{gap:5px}.rq2-week-bar{grid-template-rows:76px auto}.rq2-week-track{height:76px}}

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
    if (content.querySelector(".rq2-hero")) return;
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


  const STORAGE = {
    favorites: "repqora_ui_v2_favorites",
    recent: "repqora_ui_v2_recent",
    sidebar: "repqora_ui_v2_sidebar"
  };
  const safeRead = (key, fallback) => {
    try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; }
    catch { return fallback; }
  };
  const safeWrite = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  };
  const favorites = () => safeRead(STORAGE.favorites, []);
  const recentExercises = () => safeRead(STORAGE.recent, []);
  let libraryFilter = "all";
  let restRemaining = 0;
  let restInterval = null;

  function showToast(message) {
    const host = document.getElementById("toast-root");
    if (!host) return;
    host.innerHTML = "";
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    host.append(toast);
    window.setTimeout(() => toast.remove(), 2300);
  }

  function currentPage(content) {
    return content.querySelector(".page-heading h1")?.textContent.trim() || "";
  }

  function enhanceLibrary(content) {
    const grid = content.querySelector(".library-grid");
    if (!grid || grid.dataset.rqEnhanced === "1") return;
    grid.dataset.rqEnhanced = "1";
    const tabs = document.createElement("div");
    tabs.className = "rq2-library-tabs";
    tabs.innerHTML = '<button class="rq2-library-tab active" data-rq-library-filter="all">All exercises</button><button class="rq2-library-tab" data-rq-library-filter="favorites">★ Favorites</button><button class="rq2-library-tab" data-rq-library-filter="recent">Recently viewed</button>';
    grid.before(tabs);
    const meta = document.createElement("div");
    meta.className = "rq2-library-meta";
    meta.innerHTML = '<span class="rq2-library-count"></span><span>Save favorites for quick access</span>';
    tabs.after(meta);
    const allItems = [...grid.querySelectorAll(".library-item")];
    allItems.forEach(item => {
      const name = item.dataset.name || item.getAttribute("data-name") || item.querySelector("strong")?.textContent.trim() || "";
      item.dataset.rqExerciseName = name;
      const wrap = document.createElement("div");
      wrap.className = "rq2-library-card";
      item.before(wrap);
      wrap.append(item);
      const star = document.createElement("button");
      star.type = "button";
      star.className = "rq2-fav-btn";
      star.dataset.rqFavorite = name;
      star.setAttribute("aria-label", "Toggle favorite for " + name);
      wrap.append(star);
    });
    updateLibraryCards(content);
    tabs.addEventListener("click", event => {
      const button = event.target.closest("[data-rq-library-filter]");
      if (!button) return;
      libraryFilter = button.dataset.rqLibraryFilter;
      tabs.querySelectorAll("button").forEach(tab => tab.classList.toggle("active", tab === button));
      updateLibraryCards(content);
    });
    grid.addEventListener("click", event => {
      const star = event.target.closest("[data-rq-favorite]");
      if (star) {
        event.preventDefault();
        event.stopPropagation();
        const name = star.dataset.rqFavorite;
        const list = favorites();
        const index = list.indexOf(name);
        if (index >= 0) list.splice(index, 1); else list.push(name);
        safeWrite(STORAGE.favorites, list);
        updateLibraryCards(content);
        showToast(index >= 0 ? "Removed from favorites." : "Added to favorites.");
        return;
      }
      const item = event.target.closest(".library-item");
      if (item) {
        const name = item.dataset.rqExerciseName;
        const list = recentExercises().filter(value => value !== name);
        list.unshift(name);
        safeWrite(STORAGE.recent, list.slice(0, 12));
      }
    }, true);
  }

  function updateLibraryCards(content) {
    const grid = content.querySelector(".library-grid");
    if (!grid) return;
    const fav = favorites();
    const recent = recentExercises();
    let visible = 0;
    grid.querySelectorAll(".rq2-library-card").forEach(card => {
      const item = card.querySelector(".library-item");
      const star = card.querySelector(".rq2-fav-btn");
      const name = item?.dataset.rqExerciseName || "";
      const isFav = fav.includes(name);
      const show = libraryFilter === "all" || (libraryFilter === "favorites" && isFav) || (libraryFilter === "recent" && recent.includes(name));
      card.hidden = !show;
      if (show) visible++;
      star?.classList.toggle("is-favorite", isFav);
      if (star) star.textContent = isFav ? "★" : "☆";
    });
    const count = content.querySelector(".rq2-library-count");
    if (count) count.textContent = visible + " exercises shown";
    let empty = content.querySelector(".rq2-library-empty");
    if (!visible) {
      if (!empty) {
        empty = document.createElement("div");
        empty.className = "rq2-empty rq2-library-empty";
        grid.after(empty);
      }
      empty.textContent = libraryFilter === "favorites" ? "No favorites yet. Tap the star on any exercise to save it." : "No recently viewed exercises yet.";
      empty.hidden = false;
    } else if (empty) empty.hidden = true;
  }

  function enhanceActiveWorkout(content) {
    const timer = content.querySelector(".workout-timer-panel");
    if (!timer || content.querySelector(".rq2-rest-panel")) return;
    const panel = document.createElement("section");
    panel.className = "rq2-rest-panel";
    panel.innerHTML = '<div><div class="rq2-page-kicker">REST TIMER</div><div class="rq2-rest-time" data-rq-rest-display>01:30</div><small style="color:var(--muted);font-size:10px" data-rq-rest-status>Ready when you are</small></div><div class="rq2-rest-controls"><button data-rq-rest-preset="60">60 sec</button><button data-rq-rest-preset="90" class="primary">90 sec</button><button data-rq-rest-preset="120">120 sec</button><button data-rq-rest-toggle>Start</button><button data-rq-rest-reset>Reset</button></div>';
    timer.after(panel);
    restRemaining = 90;
    panel.addEventListener("click", event => {
      const preset = event.target.closest("[data-rq-rest-preset]");
      if (preset) {
        restRemaining = Number(preset.dataset.rqRestPreset);
        stopRestTimer();
        updateRestTimer(panel);
        panel.querySelectorAll("[data-rq-rest-preset]").forEach(button => button.classList.toggle("primary", button === preset));
      }
      if (event.target.closest("[data-rq-rest-toggle]")) {
        if (restInterval) {
          stopRestTimer();
          panel.querySelector("[data-rq-rest-toggle]").textContent = "Resume";
          panel.querySelector("[data-rq-rest-status]").textContent = "Paused";
        } else {
          if (restRemaining <= 0) restRemaining = 90;
          panel.querySelector("[data-rq-rest-toggle]").textContent = "Pause";
          panel.querySelector("[data-rq-rest-status]").textContent = "Rest countdown running";
          restInterval = window.setInterval(() => {
            restRemaining = Math.max(0, restRemaining - 1);
            updateRestTimer(panel);
            if (restRemaining === 0) {
              stopRestTimer();
              panel.querySelector("[data-rq-rest-toggle]").textContent = "Start again";
              panel.querySelector("[data-rq-rest-status]").textContent = "Rest complete";
              showToast("Rest timer complete.");
            }
          }, 1000);
        }
      }
      if (event.target.closest("[data-rq-rest-reset]")) {
        stopRestTimer();
        restRemaining = 90;
        panel.querySelector("[data-rq-rest-toggle]").textContent = "Start";
        panel.querySelector("[data-rq-rest-status]").textContent = "Ready when you are";
        updateRestTimer(panel);
      }
    });
    updateRestTimer(panel);
  }

  function stopRestTimer() {
    if (restInterval) window.clearInterval(restInterval);
    restInterval = null;
  }

  function updateRestTimer(panel) {
    const display = panel?.querySelector("[data-rq-rest-display]");
    if (!display) return;
    const minutes = Math.floor(restRemaining / 60);
    const seconds = restRemaining % 60;
    display.textContent = String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
  }

  function enhanceHistory(content) {
    const panel = content.querySelector(".panel");
    const rows = [...content.querySelectorAll('.activity-row[data-action="open-history"]')];
    if (!panel || !rows.length || content.querySelector(".rq2-history-tools")) return;
    const tools = document.createElement("div");
    tools.className = "rq2-history-tools";
    const input = document.createElement("input");
    input.type = "search";
    input.placeholder = "Search workouts or dates...";
    input.setAttribute("aria-label", "Search workout history");
    const count = document.createElement("span");
    count.className = "rq2-history-count";
    tools.append(input, count);
    const sectionHead = panel.querySelector(".section-head");
    (sectionHead || panel.firstElementChild)?.after(tools);
    const update = () => {
      let visible = 0;
      const term = input.value.trim().toLowerCase();
      rows.forEach(row => {
        const matches = row.textContent.toLowerCase().includes(term);
        row.hidden = !matches;
        if (matches) visible++;
      });
      count.textContent = visible + " of " + rows.length + " sessions";
    };
    input.addEventListener("input", update);
    update();
  }


  function enhanceAnalytics(content) {
    const panels = [...content.querySelectorAll(".panel")];
    const historyPanel = panels[panels.length - 1];
    if (!historyPanel || historyPanel.querySelector(".rq2-week-chart")) return;
    const rows = [...historyPanel.querySelectorAll(".activity-row")];
    const now = new Date();
    const days = Array.from({length:7}, (_, index) => {
      const date = new Date(now);
      date.setHours(0,0,0,0);
      date.setDate(date.getDate() - (6 - index));
      return {date, count:0, label:date.toLocaleDateString(undefined,{weekday:"short"})};
    });
    rows.forEach(row => {
      const raw = row.querySelector("small")?.textContent?.trim();
      if (!raw) return;
      const parsed = new Date(raw);
      if (!Number.isFinite(parsed.getTime())) return;
      parsed.setHours(0,0,0,0);
      const match = days.find(day => day.date.getTime() === parsed.getTime());
      if (match) match.count++;
    });
    const maximum = Math.max(1,...days.map(day=>day.count));
    const total = days.reduce((sum,day)=>sum+day.count,0);
    const chart = document.createElement("section");
    chart.className = "rq2-week-chart";
    const head = document.createElement("div");
    head.className = "rq2-week-chart-head";
    head.innerHTML = '<div><strong>Weekly activity</strong><small>Completed sessions over the last 7 days</small></div>';
    const totalLabel = document.createElement("b");
    totalLabel.textContent = total + " sessions";
    head.append(totalLabel);
    const bars = document.createElement("div");
    bars.className = "rq2-week-bars";
    days.forEach(day => {
      const bar = document.createElement("div");
      bar.className = "rq2-week-bar";
      const track = document.createElement("div");
      track.className = "rq2-week-track";
      const fill = document.createElement("div");
      fill.className = "rq2-week-fill";
      fill.style.height = Math.max(day.count ? 8 : 3, day.count / maximum * 100) + "%";
      fill.title = day.count + " sessions";
      track.append(fill);
      const label = document.createElement("small");
      label.textContent = day.label;
      const count = document.createElement("b");
      count.textContent = String(day.count);
      bar.append(track,count,label);
      bars.append(bar);
    });
    chart.append(head,bars);
    const stats = content.querySelector(".stats-grid");
    if (stats) stats.after(chart);
    else historyPanel.before(chart);
  }

  function enhancePage(content) {
    const page = currentPage(content);
    if (!page) return;
    if (page !== "Active Workout" && restInterval) {
      stopRestTimer();
      restRemaining = 90;
    }
    if (page === "Dashboard") enhanceDashboard(content);
    if (page === "Exercise Library") enhanceLibrary(content);
    if (page === "Active Workout") enhanceActiveWorkout(content);
    if (page === "Workout History") enhanceHistory(content);
    if (page === "Analytics") enhanceAnalytics(content);
    if (page === "Planner") {
      content.querySelector(".schedule-list")?.classList.add("rq2-schedule-list");
    }
    const heading = content.querySelector(".page-heading");
    if (heading && !heading.querySelector(".rq2-page-kicker")) {
      const kicker = document.createElement("div");
      kicker.className = "rq2-page-kicker";
      kicker.textContent = "REPQORA WORKSPACE";
      heading.firstElementChild?.prepend(kicker);
    }
  }

  function installMobileNavigation() {
    if (document.querySelector(".rq2-mobile-nav")) return;
    const source = document.querySelector(".sidebar nav");
    const app = document.querySelector(".app-shell");
    if (!source || !app) return;
    const nav = document.createElement("nav");
    nav.className = "rq2-mobile-nav";
    nav.setAttribute("aria-label", "Mobile navigation");
    ["dashboard", "workouts", "active", "planner", "history"].forEach(page => {
      const original = source.querySelector('[data-page="' + page + '"]');
      if (!original) return;
      const clone = original.cloneNode(true);
      clone.classList.remove("active");
      clone.addEventListener("click", () => original.click());
      nav.append(clone);
    });
    app.append(nav);
  }

  function installSidebarToggle() {
    const topbar = document.querySelector(".topbar-right");
    const app = document.querySelector(".app-shell");
    if (!topbar || !app || topbar.querySelector(".rq2-sidebar-toggle")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rq2-sidebar-toggle";
    button.textContent = "⇤";
    button.title = "Collapse sidebar";
    button.setAttribute("aria-label", "Collapse sidebar");
    const collapsed = safeRead(STORAGE.sidebar, false);
    if (collapsed) app.classList.add("rq2-sidebar-collapsed");
    button.addEventListener("click", () => {
      const isCollapsed = app.classList.toggle("rq2-sidebar-collapsed");
      safeWrite(STORAGE.sidebar, isCollapsed);
      button.textContent = isCollapsed ? "⇥" : "⇤";
      button.title = isCollapsed ? "Expand sidebar" : "Collapse sidebar";
    });
    topbar.prepend(button);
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
