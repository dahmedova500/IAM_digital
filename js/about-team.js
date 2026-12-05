(() => {
  const root = document.querySelector("[data-team-acc]");
  if (!root) return;

  const strip = root.querySelector(".team-acc__strip");
  const panels = Array.from(root.querySelectorAll(".team-acc__panel"));
  const hits = Array.from(root.querySelectorAll("[data-team-panel]"));
  if (!strip || !panels.length || !hits.length) return;

  const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  let openIndex = 0;
  let leaveTimer = 0;
  let animTimer = 0;

  const setSocialTab = (panel, open) => {
    panel.querySelectorAll("[data-team-social]").forEach((link) => {
      if (open) link.removeAttribute("tabindex");
      else link.setAttribute("tabindex", "-1");
    });
  };

  const markAnimating = (on) => {
    root.classList.toggle("is-animating", on);
    window.clearTimeout(animTimer);
    if (on && !reduceMq.matches) {
      animTimer = window.setTimeout(() => {
        root.classList.remove("is-animating");
      }, 780);
    }
  };

  const measureOpenWidth = () => {
    if (!fineMq.matches) {
      strip.style.removeProperty("--team-open-w");
      return;
    }
    const gap = 10;
    const n = panels.length;
    const total = strip.clientWidth - gap * (n - 1);
    const openGrow = 1.85;
    const closedGrow = 1;
    const openW = Math.max(160, (total * openGrow) / (openGrow + closedGrow * (n - 1)));
    strip.style.setProperty("--team-open-w", `${openW.toFixed(1)}px`);
  };

  const openAt = (index, { fromLeave } = {}) => {
    const next = Math.max(0, Math.min(index, panels.length - 1));
    if (next === openIndex && panels[next].classList.contains("is-open") && !fromLeave) {
      /* mobile: tapping open panel keeps it open */
      if (!fineMq.matches) return;
    }
    openIndex = next;
    markAnimating(true);
    panels.forEach((panel, i) => {
      const open = i === openIndex;
      const hit = hits[i];
      panel.classList.toggle("is-open", open);
      if (hit) {
        hit.setAttribute("aria-expanded", open ? "true" : "false");
      }
      setSocialTab(panel, open);
    });
  };

  const resetToFirst = () => openAt(0, { fromLeave: true });

  hits.forEach((hit, i) => {
    hit.addEventListener("pointerenter", () => {
      if (!fineMq.matches) return;
      window.clearTimeout(leaveTimer);
      openAt(i);
    });

    hit.addEventListener("focus", () => {
      window.clearTimeout(leaveTimer);
      openAt(i);
    });

    hit.addEventListener("click", (e) => {
      if (e.target.closest("[data-team-social]")) return;
      if (fineMq.matches) return;
      openAt(i);
    });

    hit.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      if (e.target.closest("[data-team-social]")) return;
      e.preventDefault();
      openAt(i);
    });
  });

  strip.addEventListener("pointerleave", () => {
    if (!fineMq.matches) return;
    window.clearTimeout(leaveTimer);
    leaveTimer = window.setTimeout(resetToFirst, 300);
  });

  strip.addEventListener("pointerenter", () => {
    window.clearTimeout(leaveTimer);
  });

  root.querySelectorAll("[data-team-social]").forEach((link) => {
    link.addEventListener("click", (e) => e.preventDefault());
  });

  openAt(0);
  measureOpenWidth();
  window.addEventListener("resize", measureOpenWidth, { passive: true });
  if (fineMq.addEventListener) {
    fineMq.addEventListener("change", () => {
      measureOpenWidth();
      openAt(openIndex);
    });
  }
})();
