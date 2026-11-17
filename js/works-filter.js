(() => {
  const root = document.querySelector("[data-works-filter]");
  if (!root) return;

  const buttons = Array.from(root.querySelectorAll("[data-filter]"));
  const cards = Array.from(document.querySelectorAll("[data-work-card]"));

  const apply = (value) => {
    buttons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-filter") === value);
    });
    cards.forEach((card) => {
      const niche = card.getAttribute("data-niche") || "";
      const type = card.getAttribute("data-type") || "";
      const show = value === "all" || niche === value || type === value;
      card.classList.toggle("is-hidden", !show);
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => apply(btn.getAttribute("data-filter") || "all"));
  });
})();
