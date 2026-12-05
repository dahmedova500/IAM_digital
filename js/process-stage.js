(() => {
  const section = document.querySelector(".process-stage");
  if (!section) return;

  const cardsRoot = section.querySelector("[data-process-cards]");
  const cards = Array.from(section.querySelectorAll(".process-card"));
  const progressBar = section.querySelector(".process-stage__progress");
  const reel = section.querySelector(".process-stage__digit-reel");

  const STEPS = cards.length || 6;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = window.matchMedia("(max-width: 767px)");

  let ticking = false;
  let listening = false;
  let activeStep = -1;

  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

  const measureTravel = () => {
    if (!cardsRoot || !cards.length) return;
    const h = cards[0].offsetHeight || 284;
    let gap = 20;
    if (cards[1]) {
      gap = Math.max(cards[1].offsetTop - cards[0].offsetTop - h, 0);
    }
    section.style.setProperty("--process-card-h", `${h}px`);
    section.style.setProperty("--process-card-gap", `${gap}px`);
    section.style.setProperty("--process-travel", `${(STEPS - 1) * (h + gap)}px`);
  };

  const updateStates = (step, stepProgress, progress) => {
    section.style.setProperty("--progress", progress.toFixed(4));
    section.style.setProperty("--step", String(step));
    section.style.setProperty("--step-progress", stepProgress.toFixed(4));

    if (reel) {
      if (reduce.matches || mobile.matches) {
        reel.style.transition = "none";
      } else {
        reel.style.transition = "";
      }
    }

    cards.forEach((card, i) => {
      const dist = Math.abs(i - step);
      let state = "far";
      if (dist === 0) state = "active";
      else if (dist === 1) state = "near";
      card.dataset.state = state;
      if (dist === 0) card.setAttribute("aria-current", "step");
      else card.removeAttribute("aria-current");
    });

    activeStep = step;
  };

  const readProgress = () => {
    const vh = window.innerHeight || 1;
    const rect = section.getBoundingClientRect();
    const total = Math.max(section.offsetHeight - vh, 1);
    const t = clamp(-rect.top / total, 0, 1);
    /* Hold each step for a full slice so the digit doesn't flicker at edges */
    const raw = t * STEPS;
    const step = Math.min(Math.floor(raw), STEPS - 1);
    let stepProgress = raw - step;
    if (t >= 0.999) stepProgress = 1;
    return { progress: t, step, stepProgress };
  };

  const update = () => {
    ticking = false;
    if (reduce.matches || mobile.matches) {
      updateStates(0, 0, 0);
      cards.forEach((card) => {
        card.dataset.state = "active";
        card.removeAttribute("aria-current");
      });
      return;
    }
    const { progress, step, stepProgress } = readProgress();
    updateStates(step, stepProgress, progress);
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  const setListening = (on) => {
    if (on === listening) return;
    listening = on;
    if (on) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      measureTravel();
      onScroll();
    } else {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }
  };

  const scrollToStep = (index) => {
    const i = clamp(index, 0, STEPS - 1);
    const vh = window.innerHeight || 1;
    const total = Math.max(section.offsetHeight - vh, 1);
    const top =
      section.getBoundingClientRect().top +
      window.scrollY +
      ((i + 0.12) / STEPS) * total;
    window.scrollTo({ top, behavior: reduce.matches ? "auto" : "smooth" });
  };

  if (progressBar) {
    progressBar.addEventListener("click", (e) => {
      const rect = progressBar.getBoundingClientRect();
      const t = clamp((e.clientX - rect.left) / Math.max(rect.width, 1), 0, 0.999);
      scrollToStep(Math.floor(t * STEPS));
    });
    progressBar.style.cursor = "pointer";
  }

  cards.forEach((card) => {
    const go = () => {
      const i = Number(card.dataset.step);
      if (Number.isFinite(i)) scrollToStep(i);
    };
    card.addEventListener("click", go);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
    card.addEventListener("focus", () => {
      if (!card.matches(":focus-visible")) return;
      go();
    });
  });

  measureTravel();
  updateStates(0, 0, 0);

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setListening(entry.isIntersecting));
      },
      { rootMargin: "20% 0px 20% 0px", threshold: 0 }
    );
    io.observe(section);
  } else {
    setListening(true);
  }

  window.addEventListener(
    "resize",
    () => {
      measureTravel();
      onScroll();
    },
    { passive: true }
  );

  /* Spotlight on cards follows the cursor */
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (finePointer.matches) {
    cards.forEach((card) => {
      let spotTick = false;
      let sx = 0;
      let sy = 0;

      const paintSpot = () => {
        spotTick = false;
        const rect = card.getBoundingClientRect();
        const x = ((sx - rect.left) / Math.max(rect.width, 1)) * 100;
        const y = ((sy - rect.top) / Math.max(rect.height, 1)) * 100;
        card.style.setProperty("--spot-x", `${clamp(x, 0, 100).toFixed(1)}%`);
        card.style.setProperty("--spot-y", `${clamp(y, 0, 100).toFixed(1)}%`);
      };

      card.addEventListener(
        "pointerenter",
        (e) => {
          if (e.pointerType !== "mouse") return;
          card.classList.add("is-spot");
        },
        { passive: true }
      );
      card.addEventListener(
        "pointerleave",
        () => {
          card.classList.remove("is-spot");
        },
        { passive: true }
      );
      card.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse") return;
          sx = e.clientX;
          sy = e.clientY;
          if (spotTick) return;
          spotTick = true;
          requestAnimationFrame(paintSpot);
        },
        { passive: true }
      );
    });
  }
})();
