(() => {
  if (document.getElementById("repqora-analytics-clean-overview")) return;

  const style = document.createElement("style");
  style.id = "repqora-analytics-clean-overview";
  style.textContent = `
    .rp-analytics .ra-insight-grid,
    .rp-analytics .ra-stats,
    .rp-analytics .ra-grid { display: none !important; }
    .rp-analytics .ra-hero {
      min-height: 0 !important;
      padding: clamp(22px, 3vw, 32px) !important;
    }
    .rp-analytics .ra-hero-top {
      align-items: flex-start !important;
    }
    .rp-analytics .ra-hero-top > div { width: 100%; }
    .rp-analytics .ra-hero p { margin-top: 8px !important; }
  `;
  document.head.appendChild(style);

  const simplify = () => {
    document.querySelectorAll(".rp-analytics").forEach(root => {
      root.querySelector(".ra-insight-grid")?.remove();
      root.querySelector(".ra-stats")?.remove();
      root.querySelector(".ra-grid")?.remove();
      root.querySelector(".ra-range")?.remove();

      const subtitle = root.querySelector(".ra-hero p");
      if (subtitle && subtitle.textContent !== "All recorded time · Based on saved workout sessions") subtitle.textContent = "All recorded time · Based on saved workout sessions";
    });
  };

  simplify();
  const observer = new MutationObserver(simplify);
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
