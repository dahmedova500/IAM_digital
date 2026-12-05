(() => {
  const root = document.querySelector("[data-process-accordion]");
  if (root) {
    const items = Array.from(root.querySelectorAll(".process-acc"));

    const setOpen = (item, open) => {
      const btn = item.querySelector(".process-acc__btn");
      const panel = item.querySelector(".process-acc__panel");
      if (!btn || !panel) return;
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) panel.removeAttribute("hidden");
      else panel.setAttribute("hidden", "");
    };

    items.forEach((item) => {
      const btn = item.querySelector(".process-acc__btn");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        items.forEach((other) => setOpen(other, other === item && willOpen));
      });
    });
  }

  /* A → B path animation under the title */
  const path = document.querySelector("[data-process-path]");
  if (path) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const play = () => path.classList.add("is-on");
    if (reduce || !("IntersectionObserver" in window)) {
      play();
    } else {
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          play();
          io.disconnect();
        },
        { threshold: 0.45 }
      );
      io.observe(path);
    }
  }
})();
