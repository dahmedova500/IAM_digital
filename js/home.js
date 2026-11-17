(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.querySelector("[data-manifesto]");
  if (!root) return;

  const words = Array.from(root.querySelectorAll(".word"));
  if (reduce) {
    words.forEach((word) => word.classList.add("is-lit"));
    return;
  }

  if (!("IntersectionObserver" in window)) {
    words.forEach((word) => word.classList.add("is-lit"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        words.forEach((word, index) => {
          window.setTimeout(() => word.classList.add("is-lit"), index * 90);
        });
        observer.disconnect();
      });
    },
    { threshold: 0.4 }
  );

  observer.observe(root);
})();
