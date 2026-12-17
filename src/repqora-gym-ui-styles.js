/* REPQORA — Gym UI Styles
   Replaces the old App UI preset menu with gym-inspired visual presets.
   Uses the existing appUi preference key for compatibility; no user data is migrated or reset. */
(() => {
  const PRESETS = [
    { id:"forge", key:"midnight", legacy:"Midnight Purple", name:"VANTA Forge", color:"#a855f7", second:"#c7f36b", bg:"#080910", panel:"#121521", panel2:"#1a2030", line:"#30364a", text:"#f4f2ff", muted:"#a4a8ba", sidebar:"#0d1019", topbar:"#0c0f17", radius:"14px", glow:"rgba(126,72,255,.20)", shadow:"0 14px 36px rgba(0,0,0,.28)" },
    { id:"iron", key:"dark", legacy:"Classic Dark", name:"Iron Core", color:"#ff7a30", second:"#ffd166", bg:"#101113", panel:"#1b1e22", panel2:"#252a30", line:"#3b424a", text:"#f3f5f7", muted:"#a3abb4", sidebar:"#14171a", topbar:"#14171a", radius:"10px", glow:"rgba(255,122,48,.15)", shadow:"0 12px 30px rgba(0,0,0,.24)" },
    { id:"neon", key:"glass", legacy:"Glass UI", name:"Neon Pulse", color:"#00e5ff", second:"#ff3cac", bg:"#080d18", panel:"rgba(17,26,43,.94)", panel2:"rgba(25,38,61,.96)", line:"rgba(0,229,255,.23)", text:"#eefaff", muted:"#9eb5c8", sidebar:"rgba(9,17,31,.97)", topbar:"rgba(9,17,31,.94)", radius:"17px", glow:"rgba(0,229,255,.16)", shadow:"0 12px 34px rgba(0,0,0,.28)" },
    { id:"cyber", key:"cyber", legacy:"Cyber UI", name:"Cyber Lift", color:"#8b5cf6", second:"#22d3ee", bg:"#090914", panel:"#151529", panel2:"#20203b", line:"#39375e", text:"#f4f1ff", muted:"#aaa5ca", sidebar:"#101022", topbar:"#101022", radius:"8px", glow:"rgba(139,92,246,.2)", shadow:"0 12px 32px rgba(0,0,0,.3)" },
    { id:"gold", key:"luxury", legacy:"Luxury", name:"Gold Standard", color:"#e7b84b", second:"#fff0b3", bg:"#100f0c", panel:"#1d1b16", panel2:"#29251d", line:"#4b412c", text:"#fbf5e8", muted:"#b8ad96", sidebar:"#17150f", topbar:"#17150f", radius:"11px", glow:"rgba(231,184,75,.14)", shadow:"0 12px 30px rgba(0,0,0,.28)" },
    { id:"violet", key:"gradient", legacy:"Gradient Flow", name:"Violet Rush", color:"#a855f7", second:"#f472b6", bg:"#0c0815", panel:"#1b1229", panel2:"#28183a", line:"#49305f", text:"#f8f0ff", muted:"#b8a7c9", sidebar:"#140d20", topbar:"#140d20", radius:"18px", glow:"rgba(168,85,247,.22)", shadow:"0 14px 36px rgba(0,0,0,.3)" },
    { id:"carbon", key:"mono", legacy:"Monochrome", name:"Carbon Pro", color:"#d7e0e8", second:"#8d9aa8", bg:"#090b0e", panel:"#15191e", panel2:"#20262d", line:"#39434d", text:"#f3f6f8", muted:"#a0abb5", sidebar:"#101419", topbar:"#101419", radius:"7px", glow:"rgba(190,210,225,.09)", shadow:"0 10px 28px rgba(0,0,0,.32)" },
    { id:"titan", key:"deep-navy", legacy:"Deep Navy", name:"Titan Blue", color:"#3b82f6", second:"#67e8f9", bg:"#07101d", panel:"#101d30", panel2:"#192a42", line:"#2c4667", text:"#edf5ff", muted:"#9db1c9", sidebar:"#0b1728", topbar:"#0b1728", radius:"12px", glow:"rgba(59,130,246,.18)", shadow:"0 12px 32px rgba(0,0,0,.28)" },
    { id:"apex", key:"forest", legacy:"Forest", name:"Apex Green", color:"#a3e635", second:"#34d399", bg:"#09110e", panel:"#142019", panel2:"#1d2e24", line:"#34513d", text:"#effcf2", muted:"#a4b9a9", sidebar:"#0e1913", topbar:"#0e1913", radius:"12px", glow:"rgba(163,230,53,.13)", shadow:"0 12px 30px rgba(0,0,0,.28)" },
    { id:"blood", key:"burgundy", legacy:"Burgundy", name:"Bloodline", color:"#ef4444", second:"#fb7185", bg:"#12090d", panel:"#211219", panel2:"#301923", line:"#542b39", text:"#fff0f2", muted:"#c2a2ac", sidebar:"#190e13", topbar:"#190e13", radius:"10px", glow:"rgba(239,68,68,.16)", shadow:"0 12px 30px rgba(0,0,0,.3)" },
    { id:"arctic", key:"ice", legacy:"Ice", name:"Arctic Strength", color:"#38bdf8", second:"#a5f3fc", bg:"#0a141c", panel:"#14232e", panel2:"#1c303e", line:"#345264", text:"#effaff", muted:"#a4bfce", sidebar:"#0e1c26", topbar:"#0e1c26", radius:"15px", glow:"rgba(56,189,248,.14)", shadow:"0 12px 30px rgba(0,0,0,.24)" },
    { id:"holo", key:"holographic", legacy:"Holographic", name:"Holo Athlete", color:"#c084fc", second:"#67e8f9", bg:"#0b0a18", panel:"#19172c", panel2:"#25213f", line:"#48416c", text:"#f7f3ff", muted:"#b5aed0", sidebar:"#121027", topbar:"#121027", radius:"19px", glow:"rgba(192,132,252,.2)", shadow:"0 14px 36px rgba(0,0,0,.3)" },
    { id:"storm", key:"industrial", legacy:"Industrial", name:"Storm Machine", color:"#94a3b8", second:"#f97316", bg:"#101418", panel:"#1b2329", panel2:"#263139", line:"#45545d", text:"#f1f5f7", muted:"#a6b2b9", sidebar:"#151d22", topbar:"#151d22", radius:"5px", glow:"rgba(148,163,184,.13)", shadow:"0 10px 28px rgba(0,0,0,.3)" }
  ];

  const LEGACY_TO_STYLE = {
    midnight:"forge", dark:"iron", light:"arctic", glass:"neon", cyber:"cyber",
    luxury:"gold", gradient:"violet", mono:"carbon", "soft-beige":"iron",
    "deep-navy":"titan", forest:"apex", burgundy:"blood", slate:"storm",
    rose:"neon", amber:"gold", ice:"arctic", obsidian:"forge", amoled:"carbon",
    nordic:"arctic", sakura:"neon", aurora:"cyber", carbon:"carbon",
    paper:"iron", retro:"gold", material:"titan", industrial:"storm",
    holographic:"holo", neumorphism:"carbon"
  };
  const STYLE_BY_ID = Object.fromEntries(PRESETS.map(p => [p.id,p]));
  const STYLE_BY_KEY = Object.fromEntries(PRESETS.map(p => [p.key,p]));
  const STYLE_ID = "repqora-gym-ui-style-layer";

  function styleForCurrentPreference() {
    const key = document.documentElement.dataset.appUi || "midnight";
    return STYLE_BY_ID[LEGACY_TO_STYLE[key] || "forge"];
  }

  function applyStyle() {
    const preset = styleForCurrentPreference();
    const root = document.documentElement;
    root.dataset.rqGymStyle = preset.id;
    const values = {
      "--bg":preset.bg, "--panel":preset.panel, "--panel2":preset.panel2,
      "--line":preset.line, "--text":preset.text, "--muted":preset.muted,
      "--ui-sidebar":preset.sidebar, "--ui-topbar":preset.topbar,
      "--ui-radius":preset.radius, "--ui-shadow":preset.shadow,
      "--ui-accent":preset.color, "--ui-accent2":preset.second,
      "--purple":preset.color, "--pink":preset.second,
      "--rq-gym-glow":preset.glow
    };
    for (const [name,value] of Object.entries(values)) root.style.setProperty(name,value);
    root.style.setProperty("color-scheme","dark");
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      body{background:radial-gradient(ellipse at 82% -8%,var(--rq-gym-glow),transparent 38rem),var(--bg)!important;color:var(--text)!important;transition:background .3s ease,color .25s ease}
      .sidebar{background:var(--ui-sidebar)!important;border-color:var(--line)!important}
      .topbar{background:var(--ui-topbar)!important;border-color:var(--line)!important}
      .brand span,.eyebrow,.page-heading .eyebrow{color:var(--ui-accent)!important}
      .nav-link{color:var(--muted)!important;border-radius:var(--ui-radius)!important;transition:background .2s,border-color .2s,color .2s,transform .2s}
      .nav-link:hover,.nav-link.active{color:var(--text)!important;background:color-mix(in srgb,var(--ui-accent) 17%,var(--panel))!important;border-color:color-mix(in srgb,var(--ui-accent) 35%,var(--line))!important;box-shadow:inset 3px 0 var(--ui-accent),0 0 22px color-mix(in srgb,var(--ui-accent) 12%,transparent)!important}
      #page-content .panel,#page-content .stat-card,#page-content .day-card,#page-content .achievement-card{background:var(--panel)!important;border-color:var(--line)!important;border-radius:var(--ui-radius)!important;box-shadow:var(--ui-shadow)!important;color:var(--text)!important}
      #page-content .panel h2,#page-content .stat-card strong,#page-content .day-row strong,#page-content .activity-row strong{color:var(--text)!important}
      #page-content .panel p,#page-content .muted,#page-content .day-row small,#page-content .activity-row small{color:var(--muted)!important}
      #page-content .welcome-panel{background:linear-gradient(115deg,color-mix(in srgb,var(--ui-accent) 26%,var(--panel)),var(--panel) 76%)!important;border-color:var(--line)!important;border-radius:calc(var(--ui-radius) + 4px)!important}
      #page-content .welcome-panel h2 span,#page-content .stat-card i{color:var(--ui-accent2)!important}
      #page-content .day-number,#page-content .exercise-index{background:color-mix(in srgb,var(--ui-accent) 18%,var(--panel2))!important;color:var(--ui-accent2)!important}
      #page-content .btn-primary{background:linear-gradient(120deg,var(--ui-accent),color-mix(in srgb,var(--ui-accent) 62%,var(--ui-accent2)))!important;border-color:transparent!important;color:#fff!important;box-shadow:0 8px 24px color-mix(in srgb,var(--ui-accent) 22%,transparent)!important}
      #page-content button.btn:not(.btn-primary),#page-content .icon-btn,#page-content .btn-quiet{border-color:var(--line)!important}
      #page-content input,#page-content select,#page-content textarea,.repqora-picker-trigger{background:var(--panel2)!important;color:var(--text)!important;border-color:var(--line)!important;border-radius:calc(var(--ui-radius) - 3px)!important}
      .repqora-picker-menu{background:var(--panel)!important;border-color:var(--line)!important;box-shadow:var(--ui-shadow)!important}
      .repqora-picker-option{color:var(--text)!important}
      .repqora-picker-option:hover,.repqora-picker-option.selected{background:color-mix(in srgb,var(--ui-accent) 16%,var(--panel2))!important}
      #page-content .status{background:var(--panel2)!important;border:1px solid var(--line)!important}
      #page-content .status.completed{color:#86efac!important}
      #page-content .status.skipped{color:#fbbf24!important}
      #page-content .panel,#page-content .stat-card,#page-content .day-card,#page-content .achievement-card{transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease}
      #page-content .stat-card:hover,#page-content .day-card:hover,#page-content .achievement-card:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--ui-accent) 45%,var(--line))!important}
      .rq-gym-style-preview{width:24px;height:24px;flex:none;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:linear-gradient(135deg,var(--preview-a),var(--preview-b))}
      @media(max-width:760px){.sidebar{background:var(--ui-sidebar)!important}.topbar{background:var(--ui-topbar)!important}#page-content .stat-card:hover,#page-content .day-card:hover,#page-content .achievement-card:hover{transform:none}}
      @media(prefers-reduced-motion:reduce){body,#page-content .panel,#page-content .stat-card,#page-content .day-card,#page-content .achievement-card{transition:none!important}}
    `;
    document.head.append(style);
  }

  function customizePicker() {
    const picker = document.querySelector('#page-content .repqora-picker[data-picker="ui"]');
    if (!picker) return;
    const options = picker.querySelector(".repqora-picker-options");
    const selectedLabel = picker.querySelector(".repqora-picker-selected");
    const selectedSwatch = picker.querySelector(".repqora-picker-current .repqora-picker-swatch");
    const hidden = picker.querySelector("#repqora-app-ui");
    if (!options || !hidden) return;
    const currentKey = document.documentElement.dataset.appUi || "midnight";
    const current = STYLE_BY_KEY[currentKey] || STYLE_BY_ID[LEGACY_TO_STYLE[currentKey] || "forge"];
    if (selectedLabel) selectedLabel.textContent = current.name;
    if (selectedSwatch) selectedSwatch.style.setProperty("--picker-color",current.color);
    if (picker.dataset.gymStylesApplied === "true") return;
    options.replaceChildren();
    for (const preset of PRESETS) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "repqora-picker-option" + (preset.id === current.id ? " selected" : "");
      button.dataset.pickerOption = "ui";
      button.dataset.value = preset.key;
      button.dataset.label = preset.legacy;
      button.dataset.search = (preset.name + " " + preset.id + " gym workout performance").toLowerCase();
      const swatch = document.createElement("span");
      swatch.className = "rq-gym-style-preview";
      swatch.style.setProperty("--preview-a",preset.color);
      swatch.style.setProperty("--preview-b",preset.second);
      const name = document.createElement("span");
      name.textContent = preset.name;
      const check = document.createElement("span");
      check.className = "repqora-picker-check";
      check.textContent = preset.id === current.id ? "✓" : "";
      button.append(swatch,name,check);
      options.append(button);
    }
    const search = picker.querySelector("[data-picker-search]");
    if (search) search.placeholder = "Search gym styles...";
    picker.dataset.gymStylesApplied = "true";
  }

  function boot() {
    const content = document.getElementById("page-content");
    if (!content) return false;
    injectStyles();
    applyStyle();
    customizePicker();
    const pageObserver = new MutationObserver(() => customizePicker());
    pageObserver.observe(content,{childList:true,subtree:true});
    const themeObserver = new MutationObserver(() => applyStyle());
    themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:["data-app-ui"]});
    return true;
  }

  if (!boot()) {
    const bootObserver = new MutationObserver(() => {
      if (boot()) bootObserver.disconnect();
    });
    bootObserver.observe(document.documentElement,{childList:true,subtree:true});
  }
})();
