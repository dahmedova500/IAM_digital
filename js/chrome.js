(() => {
  const navItems = [
    { href: "services.html", label: "Услуги", key: "services" },
    { href: "works.html", label: "Работы", key: "works" },
    { href: "process.html", label: "Как мы работаем", key: "process" },
    { href: "about.html", label: "О бюро", key: "about" },
  ];

  const link = (item, active) =>
    `<a href="${item.href}"${active === item.key ? ' aria-current="page"' : ""}>${item.label}</a>`;

  const headerHTML = (active, variant) => {
    const logoSrc = "assets/logo.svg?v=11";
    return `
    <div class="container site-header__inner">
      <a class="logo" href="index.html" aria-label="IAM. design bureau — на главную">
        <img src="${logoSrc}" alt="I AM." width="726" height="285" />
      </a>
      <nav class="nav-desktop" aria-label="Основное меню">
        ${navItems.map((item) => link(item, active)).join("")}
      </nav>
      <a class="btn header-cta" href="contact.html">Обсудить проект</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Открыть меню">
        <span class="menu-toggle__icon" aria-hidden="true"><span></span><span></span></span>
      </button>
    </div>
    <nav class="mobile-nav" id="mobile-nav" aria-label="Мобильное меню" tabindex="-1">
      ${navItems.map((item) => link(item, active)).join("")}
      <a href="faq.html">Вопросы и ответы</a>
      <a href="contact.html">Контакты</a>
      <a class="btn btn--solid" href="contact.html">Обсудить проект</a>
    </nav>`;
  };

  const footerHTML = `
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <a class="logo" href="index.html" aria-label="IAM. design bureau">
            <img src="assets/logo.svg?v=11" alt="I AM." width="726" height="285" />
          </a>
          <p>Создаём визуал, который работает на образ вашего бренда</p>
        </div>
        <div>
          <p class="footer__label">Меню</p>
          <nav class="footer__links" aria-label="Меню в подвале">
            <a href="services.html">Услуги</a>
            <a href="works.html">Работы</a>
            <a href="process.html">Как мы работаем</a>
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
      </div>
    </div>
    <a class="btn float-brief" href="contact.html">Бриф</a>`;

  /* Site-wide ambient glow (top-left soft bloom) */
  if (!document.querySelector(".ambient-glow")) {
    const glow = document.createElement("div");
    glow.className = "ambient-glow";
    glow.setAttribute("aria-hidden", "true");
    document.body.prepend(glow);
  }

  /* Soft cursor glow on the page background (no overlay layer → no hard clips) */
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (finePointer.matches && !reduceMotion.matches) {
    let glowTick = false;
    let gx = window.innerWidth * 0.5;
    let gy = window.innerHeight * 0.35;
    const root = document.documentElement;

    const paintCursorGlow = () => {
      glowTick = false;
      root.style.setProperty("--cx", `${gx.toFixed(1)}px`);
      root.style.setProperty("--cy", `${gy.toFixed(1)}px`);
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        gx = e.clientX;
        gy = e.clientY;
        if (glowTick) return;
        glowTick = true;
        requestAnimationFrame(paintCursorGlow);
      },
      { passive: true }
    );
  }

  document.querySelectorAll("[data-chrome='header']").forEach((node) => {
    const active = node.getAttribute("data-active") || "";
    /* Glass pill is the site-wide header — same as home */
    const variant = node.getAttribute("data-variant") || "glass";
    node.classList.add("site-header");
    if (variant) node.classList.add(`site-header--${variant}`);
    node.innerHTML = headerHTML(active, variant);
  });

  // Glass header: solidify after leaving the hero stage (home),
  // or after a short scroll on other pages
  const glassHeader = document.querySelector(".site-header--glass");
  const heroStage = document.querySelector(".hero--stage");
  if (glassHeader && "IntersectionObserver" in window) {
    const syncGlass = (visible) => {
      glassHeader.classList.toggle("is-solid", !visible);
    };
    if (heroStage) {
      const io = new IntersectionObserver(
        ([entry]) => syncGlass(entry.isIntersecting && entry.intersectionRatio > 0.35),
        { threshold: [0, 0.35, 0.6] }
      );
      io.observe(heroStage);
      syncGlass(true);
    } else {
      /* Inner pages: logo visible from the start */
      glassHeader.classList.add("is-solid");
    }
  }

  document.querySelectorAll("[data-chrome='footer']").forEach((node) => {
    node.classList.add("site-footer");
    node.innerHTML = footerHTML;
  });

  const liveChatSlot = document.querySelector("[data-live-chat]");
  if (liveChatSlot && !document.querySelector(".live-chat")) {
    const liveChat = document.createElement("nav");
    liveChat.className = "live-chat live-chat--inline";
    liveChat.setAttribute("aria-label", "Соцсети");
    liveChat.innerHTML = `
      <a class="live-chat__label" href="https://www.instagram.com/iamdsgn_/" target="_blank" rel="noopener noreferrer">
        <span class="live-chat__dot" aria-hidden="true"></span>
        Соцсети
      </a>`;
    liveChatSlot.appendChild(liveChat);
  }

  // Fallback-меню, если motion.js не загрузился
  window.setTimeout(() => {
    if (window.__iamMotion) return;
    const toggle = document.querySelector(".menu-toggle");
    const mobileNav = document.querySelector(".mobile-nav");
    if (!toggle || !mobileNav) return;
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      mobileNav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", () =>
      setOpen(toggle.getAttribute("aria-expanded") !== "true")
    );
    mobileNav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => setOpen(false))
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }, 2200);
})();
