(() => {
  const section = document.querySelector(".works-stack");
  const list = section?.querySelector("[data-works-stack]");
  if (!section || !list) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slots = Array.from(list.querySelectorAll(".stack-slot"));
  const cards = slots.map((slot) => slot.querySelector(".stack-card")).filter(Boolean);
  if (!cards.length) return;

  let ticking = false;
  let listening = false;

  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

  const cssPx = (value, fallback) => {
    const raw = String(value || "").trim();
    if (!raw) return fallback;
    if (raw.endsWith("rem")) {
      const rem = parseFloat(raw);
      const root = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      return Number.isFinite(rem) ? rem * root : fallback;
    }
    const n = parseFloat(raw);
    return Number.isFinite(n) ? n : fallback;
  };

  const readMetrics = () => {
    const styles = getComputedStyle(section);
    const rootStyles = getComputedStyle(document.documentElement);
    const headerH = cssPx(rootStyles.getPropertyValue("--header-h"), 84);
    const step = cssPx(styles.getPropertyValue("--stack-step"), 28);
    const padTop = cssPx(styles.getPropertyValue("--stack-pad-top"), 24);
    return { headerH, step, padTop };
  };

  const updateCovers = () => {
    ticking = false;
    if (reduce) return;

    const { headerH, step, padTop } = readMetrics();
    const rects = cards.map((card) => card.getBoundingClientRect());

    for (let i = 0; i < cards.length; i += 1) {
      let cover = 0;
      if (i < cards.length - 1) {
        for (let j = i + 1; j < cards.length; j += 1) {
          const stickyPrev = headerH + padTop + (j - 1) * step;
          const stickyJ = headerH + padTop + j * step;
          const start = stickyPrev + rects[j - 1].height;
          const end = stickyJ;
          const range = Math.max(start - end, 1);
          cover += clamp((start - rects[j].top) / range, 0, 1);
        }
      }
      cards[i].style.setProperty("--cover", cover.toFixed(4));
    }
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateCovers);
  };

  const setListening = (on) => {
    if (on === listening) return;
    listening = on;
    section.classList.toggle("is-stack-active", on && !reduce);
    if (on) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      onScroll();
    } else {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cards.forEach((card) => card.style.setProperty("--cover", "0"));
    }
  };

  if (!reduce) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setListening(entry.isIntersecting));
      },
      { rootMargin: "10% 0px 10% 0px", threshold: 0 }
    );
    io.observe(section);
  }

  cards.forEach((card) => {
    card.addEventListener("focus", () => {
      if (!card.matches(":focus-visible")) return;
      card.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    });
  });

})();
