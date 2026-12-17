/* REPQORA — Global Back Navigation
   Tracks in-app page transitions only. Does not read or write workout/account data. */
(() => {
  const STYLE_ID = "repqora-global-back-style";
  const BUTTON_ID = "repqora-global-back";
  const historyStack = [];
  let currentPage = "";
  let suppressNext = false;

  const pageFromLabel = () => {
    const label = document.getElementById("top-label")?.textContent || "";
    const title = (label.split("/").pop() || "").trim().toLowerCase();

    // The visible page title is not the same as the app's internal route key.
    // Resolve titles to the exact keys used by navigate() in repqora-complete.js.
    const routes = {
      "dashboard": "dashboard",
      "your training program": "workouts",
      "active workout": "active",
      "exercise library": "exercises",
      "planner": "planner",
      "workout history": "history",
      "workout details": "history-detail",
      "personal records": "records",
      "analytics": "analytics",
      "achievements": "achievements",
      "settings": "settings"
    };

    if (routes[title]) return routes[title];

    // Fallback to the actual active sidebar route, never a guessed title slug.
    return document.querySelector(".sidebar [data-page].active")?.dataset.page || "";
  };

  const navPageFor = page => {
    const aliases = {
      "history-detail": "history",
      "workout-detail": "workouts",
      "active-workout": "workouts",
      "exercise-detail": "exercises"
    };
    const target = aliases[page] || page;
    return document.querySelector('.sidebar [data-page="' + CSS.escape(target) + '"]');
  };

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${BUTTON_ID}{
        display:inline-flex;align-items:center;justify-content:center;gap:8px;
        min-width:88px;height:38px;padding:0 13px;margin-right:15px;
        border:1px solid var(--line,#2b2438);border-radius:10px;
        background:linear-gradient(135deg,rgba(168,85,247,.16),rgba(232,121,249,.07));
        color:var(--text,#f4efff);font:700 12px 'DM Sans',sans-serif;
        cursor:pointer;transition:transform .18s ease,border-color .18s ease,background .18s ease;
      }
      #${BUTTON_ID}:hover{transform:translateX(-2px);border-color:var(--purple,#a855f7);background:rgba(168,85,247,.2)}
      #${BUTTON_ID}:active{transform:scale(.97)}
      #${BUTTON_ID} svg{width:16px;height:16px;flex:none}
      #${BUTTON_ID}:disabled{opacity:.42;cursor:default;transform:none}
      .topbar{gap:12px}
      .topbar-label{margin-right:auto}
      @media(max-width:760px){
        #${BUTTON_ID}{min-width:40px;width:40px;height:40px;padding:0;margin-right:4px;border-radius:12px}
        #${BUTTON_ID} .rq-back-text{display:none}
        #${BUTTON_ID} svg{width:18px;height:18px}
        .topbar{padding-left:12px;padding-right:12px;gap:7px}
        .topbar-right{gap:8px}
        .search-trigger{min-width:0!important;padding:8px 9px!important}
        .topbar-label{font-size:10px!important;letter-spacing:.5px}
      }
      @media(prefers-reduced-motion:reduce){#${BUTTON_ID}{transition:none}}
    `;
    document.head.append(style);
  }

  function goBack() {
    if (!historyStack.length) {
      document.querySelector('.sidebar [data-page="dashboard"]')?.click();
      return;
    }
    const previous = historyStack.pop();
    const target = navPageFor(previous);
    if (!target) {
      document.querySelector('.sidebar [data-page="dashboard"]')?.click();
      return;
    }
    suppressNext = true;
    target.click();
    window.setTimeout(() => {
      suppressNext = false;
      syncButton();
    }, 80);
  }

  function syncButton() {
    const button = document.getElementById(BUTTON_ID);
    if (button) button.disabled = historyStack.length === 0;
  }

  function mount() {
    const topbar = document.querySelector(".topbar");
    const label = document.getElementById("top-label");
    if (!topbar || !label) return false;
    injectStyles();
    if (!document.getElementById(BUTTON_ID)) {
      const button = document.createElement("button");
      button.id = BUTTON_ID;
      button.type = "button";
      button.setAttribute("aria-label", "Go back to previous page");
      button.title = "Back to previous page";
      button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg><span class="rq-back-text">Back</span>';
      button.addEventListener("click", goBack);
      topbar.insertBefore(button, label);
    }
    currentPage = pageFromLabel();
    syncButton();
    const observer = new MutationObserver(() => {
      const next = pageFromLabel();
      if (!next || next === currentPage) return;
      if (!suppressNext && currentPage) historyStack.push(currentPage);
      currentPage = next;
      syncButton();
    });
    observer.observe(label, { childList: true, characterData: true, subtree: true });
    return true;
  }

  if (!mount()) {
    const bootObserver = new MutationObserver(() => {
      if (mount()) bootObserver.disconnect();
    });
    bootObserver.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
