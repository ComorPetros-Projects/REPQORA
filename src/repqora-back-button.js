/* REPQORA — Global Back Navigation
   Tracks only the visible in-app page route. Does not read or write workout/account data. */
(() => {
  const BUTTON_ID = "repqora-global-back";
  const STYLE_ID = "repqora-global-back-style";
  const routeByTitle = {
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
  const navAliases = {
    "history-detail": "history"
  };
  const historyStack = [];
  let currentRoute = "";
  let pendingBackRoute = "";

  function readRoute() {
    const label = document.getElementById("top-label")?.textContent || "";
    const title = label.split("/").pop().trim().toLowerCase();
    if (routeByTitle[title]) return routeByTitle[title];

    // Fallback to the app's actual active navigation item.
    return document.querySelector(".sidebar .nav-link.active")?.dataset.page || "";
  }

  function findNavButton(route) {
    const targetRoute = navAliases[route] || route;
    return [...document.querySelectorAll(".sidebar .nav-link[data-page]")]
      .find(button => button.dataset.page === targetRoute) || null;
  }

  function updateButton() {
    const button = document.getElementById(BUTTON_ID);
    if (button) button.disabled = historyStack.length === 0;
  }

  function observeRoute() {
    const nextRoute = readRoute();
    if (!nextRoute || nextRoute === currentRoute) return;

    if (pendingBackRoute) {
      if (nextRoute === pendingBackRoute) {
        pendingBackRoute = "";
      } else {
        pendingBackRoute = "";
        if (currentRoute) historyStack.push(currentRoute);
      }
    } else if (currentRoute) {
      historyStack.push(currentRoute);
    }

    currentRoute = nextRoute;
    updateButton();
  }

  function goBack() {
    // A Library exercise guide is an overlay, not a new page route.
    // Close it first so Back returns to the Library itself, not a prior filter/category.
    const modalRoot = document.getElementById("modal-root");
    const openModal = modalRoot?.querySelector(".modal");
    if (openModal) {
      const closeButton = modalRoot.querySelector('[data-action="close-modal"]');
      if (closeButton) closeButton.click();
      else modalRoot.innerHTML = "";
      updateButton();
      return;
    }

    while (historyStack.length) {
      const previousRoute = historyStack.pop();
      const target = findNavButton(previousRoute);
      if (!target) continue;

      pendingBackRoute = previousRoute;
      target.click();
      updateButton();
      return;
    }
    updateButton();
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${BUTTON_ID}{
        display:inline-flex;align-items:center;justify-content:center;gap:8px;
        min-width:88px;height:38px;padding:0 13px;margin-right:15px;
        border:1px solid var(--line,#30283b);border-radius:10px;
        background:linear-gradient(135deg,rgba(168,85,247,.16),rgba(232,121,249,.07));
        color:var(--text,#f4efff);font:700 12px 'DM Sans',sans-serif;
        cursor:pointer;transition:transform .18s ease,border-color .18s ease,background .18s ease;
      }
      #${BUTTON_ID}:hover{transform:translateX(-2px);border-color:var(--purple,#a855f7);background:rgba(168,85,247,.2)}
      #${BUTTON_ID}:active{transform:scale(.97)}
      #${BUTTON_ID} svg{width:16px;height:16px;flex:none}
      #${BUTTON_ID}:disabled{opacity:.42;cursor:default;transform:none}
      @media(max-width:760px){
        #${BUTTON_ID}{min-width:40px;width:40px;height:40px;padding:0;margin-right:4px;border-radius:12px}
        #${BUTTON_ID} .rq-back-text{display:none}
        #${BUTTON_ID} svg{width:18px;height:18px}
      }
      @media(prefers-reduced-motion:reduce){#${BUTTON_ID}{transition:none}}
    `;
    document.head.append(style);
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

    currentRoute = readRoute();
    updateButton();

    const observer = new MutationObserver(observeRoute);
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
