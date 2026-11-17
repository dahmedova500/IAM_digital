(() => {
  const navItems = [
    { href: "services.html", label: "Услуги", key: "services" },
    { href: "works.html", label: "Работы", key: "works" },
    { href: "process.html", label: "Как мы работаем", key: "process" },
    { href: "pricing.html", label: "Стоимость", key: "pricing" },
    { href: "about.html", label: "О бюро", key: "about" },
  ];

  const link = (item, active) =>
    `<a href="${item.href}"${active === item.key ? ' aria-current="page"' : ""}>${item.label}</a>`;

  const headerHTML = (active) => `
    <div class="container site-header__inner">
      <a class="logo" href="index.html" aria-label="IAM. design bureau — на главную">
        <img src="assets/logo.png" alt="IAM. design bureau" width="388" height="152" />
      </a>
      <nav class="nav-desktop" aria-label="Основное меню">
        ${navItems.map((item) => link(item, active)).join("")}
      </nav>
      <a class="btn header-cta" href="contact.html">Обсудить проект</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Открыть меню">
        <span aria-hidden="true"></span>
      </button>
    </div>
    <nav class="mobile-nav" id="mobile-nav" aria-label="Мобильное меню">
      ${navItems.map((item) => link(item, active)).join("")}
      <a href="faq.html">Вопросы и ответы</a>
      <a href="contact.html">Контакты</a>
      <a class="btn btn--solid" href="contact.html">Обсудить проект</a>
    </nav>`;

  const footerHTML = `
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <a class="logo" href="index.html" aria-label="IAM. design bureau">
            <img src="assets/logo.png" alt="IAM. design bureau" width="388" height="152" />
          </a>
          <p>Создаём визуал, который работает на образ вашего бренда</p>
        </div>
        <div>
          <p class="footer__label">Меню</p>
          <nav class="footer__links" aria-label="Меню в подвале">
            <a href="services.html">Услуги</a>
            <a href="works.html">Работы</a>
            <a href="process.html">Как мы работаем</a>
            <a href="pricing.html">Стоимость</a>
            <a href="about.html">О бюро</a>
            <a href="faq.html">Вопросы и ответы</a>
            <a href="contact.html">Контакты и бриф</a>
          </nav>
        </div>
        <div>
          <p class="footer__label">Контакты</p>
          <div class="footer__contacts">
            <a href="https://www.instagram.com/iamdsgn_/" target="_blank" rel="noopener noreferrer">Instagram @iamdsgn_</a>
            <span>[ЗАМЕНИТЬ] мессенджер</span>
            <span>[ЗАМЕНИТЬ] e-mail</span>
          </div>
        </div>
      </div>
      <div class="footer__bottom">
        <p class="footer__copy">
          © 2026 IAM. design bureau
          <span aria-hidden="true"> · </span>
          <a href="contact.html">Политика конфиденциальности [ЗАМЕНИТЬ]</a>
        </p>
        <a class="btn" href="contact.html">Заполнить бриф</a>
      </div>
    </div>
    <a class="btn float-brief" href="contact.html">Бриф</a>`;

  document.querySelectorAll("[data-chrome='header']").forEach((node) => {
    const active = node.getAttribute("data-active") || "";
    node.classList.add("site-header");
    node.innerHTML = headerHTML(active);
  });

  document.querySelectorAll("[data-chrome='footer']").forEach((node) => {
    node.classList.add("site-footer");
    node.innerHTML = footerHTML;
  });

  // Меню на мобиле после вставки шапки
  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  if (toggle && mobileNav) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      mobileNav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }
})();
