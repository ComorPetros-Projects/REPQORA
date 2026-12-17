(() => {
  if (document.getElementById("repqora-analytics-polish")) return;

  const style = document.createElement("style");
  style.id = "repqora-analytics-polish";
  style.textContent = `
    /* REPQORA Analytics — visual-only enhancement */
    .rp-analytics {
      --ra-accent: var(--accent, #a855f7);
      --ra-glow: rgba(168, 85, 247, .18);
      gap: 20px !important;
    }

    .rp-analytics .ra-hero {
      min-height: 184px;
      display: flex;
      align-items: center;
      padding: clamp(24px, 4vw, 38px) !important;
      border: 1px solid rgba(192, 132, 252, .26) !important;
      border-radius: 24px !important;
      background:
        radial-gradient(ellipse at 86% 4%, rgba(168, 85, 247, .28), transparent 38%),
        radial-gradient(ellipse at 8% 100%, rgba(99, 102, 241, .14), transparent 42%),
        linear-gradient(128deg, rgba(33, 22, 52, .98), rgba(15, 12, 25, .98) 66%) !important;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.055), 0 18px 48px rgba(0,0,0,.16);
    }
    .rp-analytics .ra-hero-top { width: 100%; align-items: center !important; }
    .rp-analytics .ra-kicker {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      color: #d7b8ff !important;
      letter-spacing: .2em !important;
    }
    .rp-analytics .ra-kicker::before {
      content: "";
      width: 7px; height: 7px; border-radius: 50%;
      background: #c084fc;
      box-shadow: 0 0 14px rgba(192,132,252,.9);
    }
    .rp-analytics .ra-hero h2 {
      letter-spacing: -.045em;
      font-weight: 800;
      line-height: 1.08;
      margin-top: 12px !important;
    }
    .rp-analytics .ra-hero p { color: rgba(245,238,255,.72); font-size: 13px; }
    .rp-analytics .ra-range {
      min-height: 44px;
      min-width: 158px;
      border-radius: 13px !important;
      border-color: rgba(216,180,254,.24) !important;
      background: rgba(8,6,16,.58) !important;
      box-shadow: 0 8px 24px rgba(0,0,0,.16);
      outline-offset: 3px;
    }

    .rp-analytics .ra-stats { gap: 13px !important; }
    .rp-analytics .ra-stat {
      padding: 19px !important;
      border-radius: 19px !important;
      background: linear-gradient(145deg, rgba(255,255,255,.055), rgba(255,255,255,.018)) !important;
      border-color: rgba(196,181,253,.13) !important;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.045), 0 10px 28px rgba(0,0,0,.09);
      transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease;
    }
    .rp-analytics .ra-stat:hover {
      transform: translateY(-3px);
      border-color: rgba(192,132,252,.34) !important;
      box-shadow: 0 14px 32px rgba(0,0,0,.16), 0 0 24px rgba(168,85,247,.07);
    }
    .rp-analytics .ra-stat-icon {
      width: 38px !important; height: 38px !important;
      border: 1px solid rgba(192,132,252,.16);
      border-radius: 12px !important;
      background: linear-gradient(145deg, rgba(168,85,247,.24), rgba(124,58,237,.09)) !important;
      font-size: 17px !important;
    }
    .rp-analytics .ra-stat-label { letter-spacing: .13em !important; }
    .rp-analytics .ra-stat strong {
      font-size: clamp(24px, 2.5vw, 32px) !important;
      letter-spacing: -.04em;
      font-variant-numeric: tabular-nums;
    }

    .rp-analytics .ra-grid { gap: 15px !important; }
    .rp-analytics .ra-panel {
      padding: 21px !important;
      border-radius: 20px !important;
      border: 1px solid rgba(196,181,253,.12) !important;
      background:
        linear-gradient(145deg, rgba(255,255,255,.045), rgba(255,255,255,.014)) !important;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.035), 0 12px 30px rgba(0,0,0,.08);
    }
    .rp-analytics .ra-panel-head { margin-bottom: 20px !important; }
    .rp-analytics .ra-panel-head h3 {
      font-size: 15px !important;
      font-weight: 750;
      letter-spacing: -.015em;
    }
    .rp-analytics .ra-panel-head p { line-height: 1.5; }

    .rp-analytics .ra-chart { height: 206px !important; gap: 13px !important; }
    .rp-analytics .ra-bar-track {
      height: 150px !important;
      width: min(100%, 42px) !important;
      border: 1px solid rgba(196,181,253,.07);
      border-radius: 12px !important;
      background: linear-gradient(180deg, rgba(255,255,255,.055), rgba(255,255,255,.018)) !important;
    }
    .rp-analytics .ra-bar-track span {
      background: linear-gradient(180deg, #e9d5ff 0%, #c084fc 34%, #9333ea 100%) !important;
      box-shadow: 0 0 22px rgba(168,85,247,.24);
    }
    .rp-analytics .ra-week b { font-size: 11px !important; font-variant-numeric: tabular-nums; }
    .rp-analytics .ra-week small { font-size: 10px !important; }

    .rp-analytics .ra-calendar { gap: 8px !important; max-width: 350px !important; }
    .rp-analytics .ra-day {
      border-radius: 7px !important;
      background: rgba(255,255,255,.045) !important;
      border-color: rgba(255,255,255,.045) !important;
      transition: transform .16s ease, box-shadow .16s ease;
    }
    .rp-analytics .ra-day.is-active {
      background: linear-gradient(145deg, #d8b4fe, #9333ea 72%) !important;
      border-color: rgba(233,213,255,.28) !important;
      box-shadow: 0 0 15px rgba(168,85,247,.24);
    }
    .rp-analytics .ra-day.is-active:hover { transform: scale(1.08); }

    .rp-analytics .ra-break-list { gap: 17px !important; }
    .rp-analytics .ra-progress {
      height: 9px !important;
      background: rgba(255,255,255,.055) !important;
      border: 1px solid rgba(255,255,255,.035);
    }
    .rp-analytics .ra-progress span {
      background: linear-gradient(90deg, #7c3aed, #c084fc) !important;
      box-shadow: 0 0 12px rgba(168,85,247,.2);
    }
    .rp-analytics .ra-list-row,
    .rp-analytics .ra-session {
      border-color: rgba(196,181,253,.1) !important;
    }
    .rp-analytics .ra-list-row { padding: 13px 0 !important; }
    .rp-analytics .ra-rank,
    .rp-analytics .ra-pr-icon {
      flex-basis: 34px !important;
      height: 34px !important;
      border: 1px solid rgba(192,132,252,.14);
      border-radius: 11px !important;
      background: rgba(168,85,247,.12) !important;
    }
    .rp-analytics .ra-session { padding: 14px 0 !important; }
    .rp-analytics .ra-session-dot { width: 8px; height: 8px; }
    .rp-analytics .ra-empty {
      padding: 24px 12px !important;
      border: 1px dashed rgba(196,181,253,.16);
      border-radius: 13px;
      background: rgba(255,255,255,.018);
      line-height: 1.6;
    }
    .rp-analytics .ra-footnote { line-height: 1.55; }

    @media (max-width: 850px) {
      .rp-analytics .ra-grid { grid-template-columns: minmax(0,1fr) !important; }
    }
    @media (max-width: 520px) {
      .rp-analytics { gap: 13px !important; }
      .rp-analytics .ra-hero { min-height: 0; padding: 20px !important; border-radius: 19px !important; }
      .rp-analytics .ra-hero-top { align-items: stretch !important; }
      .rp-analytics .ra-range { width: 100%; }
      .rp-analytics .ra-stats { gap: 9px !important; }
      .rp-analytics .ra-stat { padding: 14px !important; border-radius: 16px !important; }
      .rp-analytics .ra-stat strong { font-size: clamp(21px, 6vw, 27px) !important; }
      .rp-analytics .ra-panel { padding: 16px !important; border-radius: 17px !important; }
      .rp-analytics .ra-chart { height: 184px !important; gap: 7px !important; }
      .rp-analytics .ra-bar-track { height: 128px !important; width: min(100%, 34px) !important; }
      .rp-analytics .ra-calendar { gap: 6px !important; }
      .rp-analytics .ra-session { gap: 8px !important; }
    }
    @media (prefers-reduced-motion: reduce) {
      .rp-analytics *, .rp-analytics *::before, .rp-analytics *::after {
        transition-duration: .01ms !important;
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
        scroll-behavior: auto !important;
      }
    }
  `;
  document.head.appendChild(style);
})();
