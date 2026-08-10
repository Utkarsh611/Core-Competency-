/**
 * Shared, additive behavior for the legacy container/pagination pages:
 * an accessible dropdown (click/keyboard, not just hover) and an
 * auto-injected progress bar synced off whatever "X/Y" text the page's
 * own pagination already renders. Never touches answer-selection or
 * page-switching logic — that stays in each page's own inline script.
 */
document.addEventListener("DOMContentLoaded", () => {
  initDropdowns();
  initProgressBar();
});

function initDropdowns() {
  document.querySelectorAll(".dropdown").forEach((dropdown) => {
    const toggle = dropdown.querySelector(".navbar-image, .navbar-image4");
    if (!toggle) return;

    toggle.setAttribute("tabindex", "0");
    toggle.setAttribute("role", "button");
    toggle.setAttribute("aria-haspopup", "true");
    toggle.setAttribute("aria-expanded", "false");

    const setOpen = (open) => {
      dropdown.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!dropdown.classList.contains("open"));
    });
    toggle.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(!dropdown.classList.contains("open"));
      }
    });
    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  });
}

function readProgress() {
  const active = document.querySelector(".container.active");
  const span = active && active.querySelector(".pagination span");
  if (!span) return null;
  const match = span.textContent.match(/(\d+)\s*\/\s*(\d+)/);
  if (!match) return null;
  return { current: Number(match[1]), total: Number(match[2]) };
}

function injectProgressBar() {
  const active = document.querySelector(".container.active");
  if (!active) return;

  let wrap = active.querySelector(".legacy-progress-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "legacy-progress-wrap";
    wrap.innerHTML =
      '<div class="legacy-progress-label"><span></span></div>' +
      '<div class="legacy-progress-track"><div class="legacy-progress-fill" style="width:0%"></div></div>';
    const navbar = active.querySelector(".navbar");
    if (navbar) navbar.insertAdjacentElement("afterend", wrap);
    else active.insertBefore(wrap, active.firstChild);
  }

  const progress = readProgress();
  if (!progress) return;
  const pct = Math.min(100, Math.round((progress.current / progress.total) * 100));
  wrap.querySelector(".legacy-progress-fill").style.width = pct + "%";
  wrap.querySelector(".legacy-progress-label span").textContent =
    `Question ${progress.current} of ${progress.total}`;
}

function initProgressBar() {
  injectProgressBar();
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes" && m.attributeName === "class") {
        injectProgressBar();
        break;
      }
    }
  });
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
    subtree: true,
  });
}
