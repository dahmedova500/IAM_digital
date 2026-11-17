(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const baseTitle = document.title;
  document.addEventListener("visibilitychange", () => {
    document.title = document.hidden ? "Вернитесь к брифу — IAM." : baseTitle;
  });

  const appear = document.querySelectorAll("[data-appear]");
  if (appear.length) {
    if (reduce || !("IntersectionObserver" in window)) {
      appear.forEach((el) => el.classList.add("is-in"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
      appear.forEach((el) => io.observe(el));
    }
  }

  // Слова манифеста зажигаются с разными паузами (0.6–1.2 с), без ровной лесенки
  const manifesto = document.querySelector("[data-manifesto]");
  if (manifesto) {
    const words = Array.from(manifesto.querySelectorAll(".word"));
    const delays = [620, 780, 910, 690, 1040, 860, 1180, 740, 990];
    if (reduce || !("IntersectionObserver" in window)) {
      words.forEach((w) => w.classList.add("is-lit"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            words.forEach((word, i) => {
              window.setTimeout(() => word.classList.add("is-lit"), delays[i % delays.length]);
            });
            io.disconnect();
          });
        },
        { threshold: 0.4 }
      );
      io.observe(manifesto);
    }
  }

  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine && !reduce) {
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    document.body.appendChild(dot);
    document.body.classList.add("has-cursor");
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    window.addEventListener(
      "pointermove",
      (e) => {
        x = e.clientX;
        y = e.clientY;
      },
      { passive: true }
    );
    const tick = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      dot.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(tick);
    };
    tick();
    const grow = "a, button, .btn, .work-card, .photo, summary, input, select, textarea";
    document.addEventListener("pointerover", (e) => {
      if (e.target.closest(grow)) dot.classList.add("is-grow");
    });
    document.addEventListener("pointerout", (e) => {
      if (e.target.closest(grow)) dot.classList.remove("is-grow");
    });
  }
})();
