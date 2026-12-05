(() => {
  const MOTION = {
    // CSS-строки для документации / CSS; в GSAP мапятся через CustomEase
    easeIn: "cubic-bezier(0.22, 1, 0.36, 1)",
    easeOut: "cubic-bezier(0.65, 0, 0.35, 1)",
    gsapEaseIn: "iamIn",
    gsapEaseOut: "iamOut",
    duration: {
      micro: 0.4,
      small: 0.5,
      block: 0.85,
      heading: 0.9,
      image: 1.1,
      preloader: 0.9,
      menuOpen: 0.7,
      menuClose: 0.45,
      menuItem: 0.55,
    },
    delay: {
      min: 0.05,
      max: 0.22,
      accent: 0.15,
      menuStep: 0.06,
    },
    magnet: 6,
    parallax: 0.05,
    mobileScale: 0.8,
    failsafeMs: 2000,
    preloaderMaxMs: 1000,
  };

  const html = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency || 8;
  const memory = navigator.deviceMemory || 8;
  let lite =
    reduce ||
    cores <= 4 ||
    memory <= 4 ||
    window.matchMedia("(max-width: 767px) and (pointer: coarse)").matches;

  let gsap = window.gsap;
  let ScrollTrigger = window.ScrollTrigger;
  let durationScale = lite ? MOTION.mobileScale * 0.9 : 1;
  let heroReady = Promise.resolve();
  let menuOpen = false;
  let lastFocus = null;

  const applyLiteMode = (reason) => {
    if (html.classList.contains("is-lite") && lite) return;
    lite = true;
    html.classList.add("is-lite");
    durationScale = Math.min(durationScale, MOTION.mobileScale * 0.85);
    document.querySelectorAll(".noise").forEach((el) => el.remove());
    if (reason) html.setAttribute("data-lite-reason", reason);
  };

  if (lite) {
    html.classList.add("is-lite");
    html.setAttribute(
      "data-lite-reason",
      reduce ? "reduced-motion" : cores <= 4 ? "cores" : memory <= 4 ? "memory" : "mobile-touch"
    );
    document.querySelectorAll(".noise").forEach((el) => el.remove());
  }

  const watchFps = () => {
    if (lite || reduce) return;
    const deltas = [];
    let last = performance.now();
    const start = last;
    const sample = (now) => {
      deltas.push(now - last);
      last = now;
      if (now - start < 2000) {
        requestAnimationFrame(sample);
        return;
      }
      const avgDelta = deltas.reduce((a, b) => a + b, 0) / Math.max(deltas.length, 1);
      const fps = 1000 / avgDelta;
      if (fps < 48) applyLiteMode("fps");
    };
    requestAnimationFrame(sample);
  };

  const clearFailsafe = () => {
    if (window.__iamJsReadyTimer) {
      clearTimeout(window.__iamJsReadyTimer);
      window.__iamJsReadyTimer = null;
    }
  };

  const revealAll = () => {
    html.classList.remove("js-ready");
    document.querySelectorAll("[data-motion]").forEach((el) => {
      el.classList.add("is-motion-done");
    });
  };

  const d = (value) => value * durationScale;

  const uneven = (i, base = MOTION.delay.min) => {
    const jitter = [0, 0.04, 0.02, 0.07, 0.01, 0.05, 0.03];
    return base + (jitter[i % jitter.length] || 0);
  };

  const waitFonts = () => {
    if (!document.fonts || !document.fonts.ready) return Promise.resolve();
    return document.fonts.ready.catch(() => {});
  };

  const armWillChange = (el, value) => {
    if (!el) return () => {};
    el.style.willChange = value;
    return () => {
      el.style.willChange = "auto";
    };
  };

  /* ---------- Native anchors ---------- */
  const initAnchors = () => {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const id = anchor.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({
          top,
          behavior: reduce ? "auto" : "smooth",
        });
      });
    });
  };

  /* ---------- Preloader ---------- */
  const initPreloader = () => {
    const skip =
      reduce ||
      sessionStorage.getItem("iam_preloader_seen") === "1";

    if (skip) {
      html.classList.add("is-loaded");
      return Promise.resolve();
    }

    const layer = document.createElement("div");
    layer.className = "preloader";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = `
      <div class="preloader__mark">IAM.</div>
      <div class="preloader__veil"></div>
    `;
    document.body.appendChild(layer);
    html.classList.add("is-preloading");

    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        sessionStorage.setItem("iam_preloader_seen", "1");
        html.classList.remove("is-preloading");
        html.classList.add("is-loaded");
        layer.classList.add("is-done");
        window.setTimeout(() => layer.remove(), 400);
        resolve();
      };

      if (!gsap) {
        finish();
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: MOTION.gsapEaseIn },
        onComplete: finish,
      });

      tl.fromTo(
        layer.querySelector(".preloader__mark"),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: d(0.45) }
      ).to(
        layer.querySelector(".preloader__veil"),
        {
          clipPath: "inset(0 0 100% 0)",
          duration: d(MOTION.duration.preloader),
          ease: MOTION.gsapEaseOut,
        },
        "+=0.05"
      ).to(
        layer.querySelector(".preloader__mark"),
        { opacity: 0, duration: d(0.25) },
        "<0.2"
      );

      window.setTimeout(finish, MOTION.preloaderMaxMs);
    });
  };

  /* ---------- Heading split ---------- */
  const getPlainText = (el) =>
    (el.getAttribute("data-motion-label") || el.textContent || "")
      .replace(/\s+/g, " ")
      .trim();

  const measureLines = (el, words) => {
    const width = el.clientWidth || el.getBoundingClientRect().width;
    const probe = document.createElement("span");
    probe.className = "motion-measure";
    probe.setAttribute("aria-hidden", "true");
    const cs = getComputedStyle(el);
    Object.assign(probe.style, {
      position: "absolute",
      visibility: "hidden",
      pointerEvents: "none",
      left: "0",
      top: "0",
      width: `${width}px`,
      font: cs.font,
      letterSpacing: cs.letterSpacing,
      textTransform: cs.textTransform,
      whiteSpace: "normal",
    });

    const spans = words.map((word, index) => {
      const span = document.createElement("span");
      span.textContent = word + (index < words.length - 1 ? " " : "");
      probe.appendChild(span);
      return span;
    });
    document.body.appendChild(probe);

    // один layout-pass: сначала все узлы в DOM, потом чтение offsetTop
    const tops = spans.map((span) => span.offsetTop);
    probe.remove();

    const lines = [];
    let current = [];
    let lastTop = null;
    words.forEach((word, index) => {
      const top = tops[index];
      if (lastTop === null) lastTop = top;
      if (top > lastTop + 2) {
        lines.push(current);
        current = [word];
        lastTop = top;
      } else {
        current.push(word);
      }
    });
    if (current.length) lines.push(current);
    return lines.length ? lines : [words];
  };

  const buildHeading = (el) => {
    if (el.getAttribute("data-motion-preset") === "lines") {
      el.classList.add("is-split");
      if (!el.getAttribute("data-motion-label")) {
        el.setAttribute("data-motion-label", getPlainText(el));
      }
      el.setAttribute("data-motion-width", String(Math.round(el.clientWidth)));
      return el;
    }

    const plain = getPlainText(el);
    if (!plain) return null;

    el.setAttribute("aria-label", plain);
    if (!el.getAttribute("data-motion-label")) {
      el.setAttribute("data-motion-label", plain);
    }

    const accentSelector = "em, i, .is-dim, [data-motion-accent]";
    const liveAccents = Array.from(el.querySelectorAll(accentSelector))
      .map((n) => n.textContent.trim())
      .filter(Boolean);
    if (liveAccents.length) {
      el.setAttribute("data-motion-accents", liveAccents.join(" "));
    }
    const accentText = (el.getAttribute("data-motion-accents") || "").trim();
    const accentTokens = accentText
      .split(/\s+/)
      .map((a) => a.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase())
      .filter(Boolean);

    const words = plain.split(" ").filter(Boolean);
    const lines = measureLines(el, words);
    el.setAttribute("data-motion-width", String(Math.round(el.clientWidth)));

    const frag = document.createDocumentFragment();
    lines.forEach((lineWords) => {
      const line = document.createElement("span");
      line.className = "motion-line";
      line.setAttribute("aria-hidden", "true");
      const inner = document.createElement("span");
      inner.className = "motion-line__inner";

      // строка целиком; спаны на слова — только для акцентов
      const hasAccent = lineWords.some((word) => {
        const token = word.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
        return token && accentTokens.includes(token);
      });

      if (!hasAccent) {
        inner.textContent = lineWords.join(" ");
      } else {
        lineWords.forEach((word, wi) => {
          const token = word.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
          const isAccent = token && accentTokens.includes(token);
          if (isAccent) {
            const wordEl = document.createElement("span");
            wordEl.className = "motion-word motion-word--accent";
            wordEl.textContent = word;
            inner.appendChild(wordEl);
          } else {
            inner.appendChild(document.createTextNode(word));
          }
          if (wi < lineWords.length - 1) inner.appendChild(document.createTextNode(" "));
        });
      }

      line.appendChild(inner);
      frag.appendChild(line);
    });

    el.replaceChildren(frag);
    el.classList.add("is-split");
    return el;
  };

  const animateHeading = (el, delayBase = 0) => {
    const inners = el.querySelectorAll(".motion-line__inner");
    const accents = el.querySelectorAll(".motion-word--accent");
    if (!inners.length) {
      el.classList.add("is-motion-done");
      return;
    }

    if (reduce || !gsap) {
      el.classList.add("is-motion-done");
      return;
    }

    gsap.killTweensOf([inners, accents]);
    gsap.set(inners, { yPercent: 110, opacity: 0 });
    if (accents.length) gsap.set(accents, { opacity: 0 });
    const clearWill = [...inners].map((inner) => armWillChange(inner, "transform, opacity"));

    const tl = gsap.timeline({
      defaults: { ease: MOTION.gsapEaseIn },
      onComplete: () => {
        gsap.set(inners, { yPercent: 0, y: 0, opacity: 1 });
        if (accents.length) gsap.set(accents, { opacity: 1 });
        clearWill.forEach((fn) => fn());
        el.classList.add("is-motion-done");
      },
    });

    inners.forEach((inner, i) => {
      tl.to(
        inner,
        {
          yPercent: 0,
          opacity: 1,
          duration: d(MOTION.duration.heading),
        },
        delayBase + uneven(i, MOTION.delay.min)
      );
    });

    if (accents.length) {
      tl.to(
        accents,
        {
          opacity: 1,
          duration: d(MOTION.duration.block),
          ease: MOTION.gsapEaseIn,
        },
        delayBase + MOTION.delay.accent
      );
    }
  };

  const initHeadings = () => {
    const nodes = Array.from(document.querySelectorAll('[data-motion="heading"]'));
    if (!nodes.length) return;

    nodes.forEach((el) => buildHeading(el));

    if (reduce || !gsap || !ScrollTrigger) {
      nodes.forEach((el) => el.classList.add("is-motion-done"));
      return;
    }

    const scrollNodes = nodes.filter((el) => !el.closest('[data-motion="hero"]'));
    ScrollTrigger.batch(scrollNodes, {
      start: "top 88%",
      once: true,
      onEnter: (batch) => batch.forEach((el) => animateHeading(el)),
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        nodes.forEach((el) => {
          if (el.getAttribute("data-motion-preset") === "lines") {
            el.setAttribute("data-motion-width", String(Math.round(el.clientWidth)));
            return;
          }
          const prev = Number(el.getAttribute("data-motion-width") || 0);
          const next = Math.round(el.clientWidth);
          if (Math.abs(next - prev) < 2) return;
          const plain = getPlainText(el);
          const accents = el.getAttribute("data-motion-accents");
          el.textContent = plain;
          if (accents) el.setAttribute("data-motion-accents", accents);
          el.classList.remove("is-split", "is-motion-done");
          buildHeading(el);
          const inners = el.querySelectorAll(".motion-line__inner");
          if (gsap) {
            gsap.killTweensOf(inners);
            gsap.set(inners, { yPercent: 0, y: 0, opacity: 1, clearProps: "transform" });
          }
          el.classList.add("is-motion-done");
        });
      }, 200);
    });
  };

  /* ---------- Hero ---------- */
  const initHero = () => {
    const hero = document.querySelector('[data-motion="hero"]');
    if (!hero) {
      heroReady = Promise.resolve();
      return;
    }

    const corners = hero.querySelectorAll(".hero__corners > *");
    const title = hero.querySelector('[data-motion="heading"], .hero-stage__brand');
    const lead = hero.querySelectorAll(
      ".hero__lead, .hero-stage__eyebrow, .hero-stage__lead, [data-motion='text']"
    );
    const actions = hero.querySelectorAll(".actions .btn, [data-motion='button']");
    const visual = hero.querySelector(".hero__visual, [data-motion='image']");
    const stageMedia = hero.querySelector(".hero-stage__img");

    const play = () => {
      if (reduce || !gsap) {
        hero.classList.add("is-motion-done");
        if (title) title.classList.add("is-motion-done");
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: MOTION.gsapEaseIn } });
      if (corners.length) {
        tl.fromTo(
          corners,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: d(MOTION.duration.small), stagger: 0.06 },
          0
        );
      }
      if (stageMedia) {
        // Fade the photo only — ken-burns lives on .hero-stage__drift (CSS)
        gsap.set(stageMedia, { clearProps: "transform,scale,translate,rotate" });
        tl.fromTo(
          stageMedia,
          { opacity: 0.35 },
          {
            opacity: 1,
            duration: d(MOTION.duration.image),
            onComplete: () => {
              gsap.set(stageMedia, { clearProps: "transform,scale,translate,rotate" });
            },
          },
          0
        );
      }
      if (title) {
        if (title.classList.contains("hero-stage__brand")) {
          tl.fromTo(
            title,
            { opacity: 0, y: 22 },
            { opacity: 1, y: 0, duration: d(MOTION.duration.block) },
            0.1
          );
        } else {
          tl.add(() => animateHeading(title, 0), 0.08);
        }
      }
      if (lead.length) {
        tl.fromTo(
          lead,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: d(MOTION.duration.block), stagger: 0.08 },
          0.28
        );
      }
      if (actions.length) {
        tl.fromTo(
          actions,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: d(MOTION.duration.small), stagger: 0.07 },
          0.4
        );
      }
      if (visual) {
        tl.fromTo(
          visual,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: d(MOTION.duration.image) },
          0.18
        );
      }
      tl.add(() => hero.classList.add("is-motion-done"));
    };

    heroReady.then(play);
  };

  /* ---------- Templates fan ---------- */
  const initTemplatesFan = () => {
    const fan = document.querySelector("[data-templates-fan]");
    if (!fan) return;
    const cards = Array.from(fan.querySelectorAll("[data-tpl-card]"));
    if (!cards.length) return;

    const finalOf = (card) => {
      const tx = card.style.getPropertyValue("--tx").trim() || "0%";
      const ty = card.style.getPropertyValue("--ty").trim() || "0%";
      const rx = card.style.getPropertyValue("--rx").trim() || "0deg";
      return `translate(${tx}, ${ty}) rotate(${rx})`;
    };

    const stack = () => {
      cards.forEach((card, i) => {
        const t = `translate(${(i - 2) * 8}px, ${(i - 2) * 5}px) rotate(${(i - 2) * 1.2}deg)`;
        if (gsap) gsap.set(card, { transform: t });
        else card.style.transform = t;
      });
    };

    const fanOut = () => {
      if (reduce || !gsap) {
        cards.forEach((card) => {
          card.style.transform = finalOf(card);
        });
        fan.classList.add("is-fanned");
        return;
      }

      cards.forEach((card, i) => {
        const delay = 0.05 + (i % 4) * 0.045 + (i % 3) * 0.025;
        gsap.to(card, {
          transform: finalOf(card),
          duration: d(1.05),
          delay,
          ease: MOTION.gsapEaseIn,
          onComplete: () => {
            gsap.set(card, { clearProps: "transform" });
          },
        });
      });

      window.setTimeout(() => fan.classList.add("is-fanned"), 1200);
    };

    stack();

    if (!gsap || !ScrollTrigger || reduce) {
      fanOut();
      return;
    }

    ScrollTrigger.create({
      trigger: fan.closest("[data-templates-panel]") || fan,
      start: "top 82%",
      once: true,
      onEnter: fanOut,
    });
  };

  /* ---------- Buttons ---------- */
  const initButtons = () => {
    const buttons = Array.from(document.querySelectorAll(".btn, [data-motion='button']"));
    if (!buttons.length) return;

    if (!finePointer || reduce || lite || !gsap) return;

    buttons.forEach((btn) => {
      let rect = null;
      btn.addEventListener("pointerenter", () => {
        btn.classList.add("is-hot");
        rect = btn.getBoundingClientRect();
      });
      btn.addEventListener("pointerleave", () => {
        btn.classList.remove("is-hot");
        rect = null;
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: d(MOTION.duration.micro),
          ease: MOTION.gsapEaseOut,
          overwrite: true,
        });
      });
      btn.addEventListener("pointermove", (e) => {
        if (!rect) rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * MOTION.magnet * 2;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * MOTION.magnet * 2;
        gsap.to(btn, {
          x: Math.max(-MOTION.magnet, Math.min(MOTION.magnet, dx)),
          y: Math.max(-MOTION.magnet, Math.min(MOTION.magnet, dy)),
          duration: d(0.35),
          ease: MOTION.gsapEaseIn,
          overwrite: "auto",
        });
      });
    });
  };

  /* ---------- Menu ---------- */
  const getFocusable = (root) =>
    Array.from(
      root.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(
      (el) =>
        !el.hasAttribute("disabled") &&
        el.getClientRects().length > 0 &&
        getComputedStyle(el).visibility !== "hidden"
    );

  const initMenu = () => {
    const toggle = document.querySelector(".menu-toggle");
    const panel = document.querySelector(".mobile-nav");
    if (!toggle || !panel) return;

    if (!toggle.querySelector(".menu-toggle__icon")) {
      toggle.innerHTML =
        '<span class="menu-toggle__icon" aria-hidden="true"><span></span><span></span></span>';
    }

    const items = Array.from(panel.querySelectorAll("a"));
    items.forEach((item) => {
      if (item.querySelector(".motion-line")) return;
      const text = item.textContent.trim();
      item.setAttribute("aria-label", text);
      item.innerHTML = `<span class="motion-line" aria-hidden="true"><span class="motion-line__inner">${text}</span></span>`;
    });

    const setExpanded = (open) => {
      menuOpen = open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
      panel.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      html.classList.toggle("nav-open", open);
    };

    const openMenu = () => {
      lastFocus = document.activeElement;
      setExpanded(true);
      if (reduce || !gsap) {
        const focusables = getFocusable(panel);
        focusables[0]?.focus();
        return;
      }

      gsap.killTweensOf([panel, ...items.map((i) => i.querySelector(".motion-line__inner")).filter(Boolean)]);
      gsap.fromTo(
        panel,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: d(MOTION.duration.menuOpen),
          ease: MOTION.gsapEaseIn,
        }
      );

      items.forEach((item, i) => {
        const inner = item.querySelector(".motion-line__inner");
        if (!inner) return;
        gsap.fromTo(
          inner,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: d(MOTION.duration.menuItem),
            delay: uneven(i, MOTION.delay.menuStep),
            ease: MOTION.gsapEaseIn,
            onComplete: () => gsap.set(inner, { yPercent: 0, y: 0, opacity: 1 }),
          }
        );
      });

      window.setTimeout(() => {
        const focusables = getFocusable(panel);
        (focusables[0] || panel).focus();
      }, Math.round(d(MOTION.duration.menuOpen) * 1000));
    };

    const closeMenu = () => {
      const finish = () => {
        setExpanded(false);
        (lastFocus || toggle).focus();
      };

      if (reduce || !gsap) {
        finish();
        return;
      }

      const tl = gsap.timeline({ onComplete: finish, defaults: { ease: MOTION.gsapEaseOut } });
      tl.to(
        items.map((i) => i.querySelector(".motion-line__inner")).filter(Boolean),
        {
          yPercent: 40,
          opacity: 0,
          duration: d(MOTION.duration.menuClose * 0.7),
          stagger: 0.02,
        }
      ).to(
        panel,
        {
          clipPath: "inset(0 0 100% 0)",
          duration: d(MOTION.duration.menuClose),
        },
        0
      );
    };

    toggle.addEventListener("click", () => {
      if (menuOpen) closeMenu();
      else openMenu();
    });

    items.forEach((a) => a.addEventListener("click", () => closeMenu()));

    document.addEventListener("keydown", (e) => {
      if (!menuOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = getFocusable(panel);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  };

  /* ---------- Text ---------- */
  const initText = () => {
    const metas = Array.from(document.querySelectorAll('[data-motion="meta"]')).filter(
      (el) => !el.closest('[data-motion="hero"]')
    );
    const texts = Array.from(document.querySelectorAll('[data-motion="text"]')).filter(
      (el) => !el.closest('[data-motion="hero"]')
    );
    const lists = Array.from(document.querySelectorAll('[data-motion="list"]'));

    const batchFade = (els, y, duration) => {
      if (!els.length) return;
      if (reduce || !gsap || !ScrollTrigger) {
        els.forEach((el) => el.classList.add("is-motion-done"));
        return;
      }
      gsap.set(els, { opacity: 0, y });
      ScrollTrigger.batch(els, {
        start: "top 92%",
        once: true,
        onEnter: (batch) => {
          batch.forEach((el, i) => {
            const clear = armWillChange(el, "transform, opacity");
            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration: d(duration),
              delay: uneven(i, MOTION.delay.min),
              ease: MOTION.gsapEaseIn,
              onComplete: () => {
                clear();
                el.classList.add("is-motion-done");
              },
            });
          });
        },
      });
    };

    batchFade(metas, 12, MOTION.duration.small);
    batchFade(texts, 20, MOTION.duration.block);

    lists.forEach((list) => {
      const items = Array.from(list.children);
      if (!items.length) return;
      if (reduce || !gsap || !ScrollTrigger) {
        list.classList.add("is-motion-done");
        return;
      }
      gsap.set(items, { opacity: 0, y: 18 });
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: d(MOTION.duration.small),
            stagger: 0.06,
            ease: MOTION.gsapEaseIn,
            onComplete: () => list.classList.add("is-motion-done"),
          });
        },
      });
    });
  };

  /* ---------- Images ---------- */
  const initImages = () => {
    const nodes = Array.from(document.querySelectorAll('[data-motion="image"]')).filter(
      (el) => !el.closest('[data-motion="hero"]')
    );
    if (!nodes.length) return;

    nodes.forEach((el) => {
      if (el.classList.contains("is-motion-prepared")) return;
      el.classList.add("is-motion-prepared", "motion-image");
      if (!el.querySelector(".motion-image__media")) {
        const wrap = document.createElement("div");
        wrap.className = "motion-image__media";
        while (el.firstChild) wrap.appendChild(el.firstChild);
        el.appendChild(wrap);
      }
    });

    if (reduce || !gsap || !ScrollTrigger) {
      nodes.forEach((el) => {
        el.classList.add("is-motion-done");
        gsap?.set?.(el, { clearProps: "clipPath,opacity" });
      });
      return;
    }

    gsap.set(nodes, { clipPath: "inset(100% 0 0 0)", opacity: 1 });
    nodes.forEach((el) => {
      const media = el.querySelector(".motion-image__media") || el;
      gsap.set(media, { scale: 1.12 });
    });

    ScrollTrigger.batch(nodes, {
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        batch.forEach((el, i) => {
          const media = el.querySelector(".motion-image__media") || el;
          const clearEl = armWillChange(el, "clip-path");
          const clearMedia = armWillChange(media, "transform");
          const tl = gsap.timeline({
            defaults: { ease: MOTION.gsapEaseIn },
            delay: uneven(i, MOTION.delay.min),
            onComplete: () => {
              gsap.set(el, { clipPath: "none" });
              clearEl();
              clearMedia();
              el.classList.add("is-motion-done");
            },
          });
          tl.to(el, {
            clipPath: "inset(0% 0 0 0)",
            duration: d(MOTION.duration.image),
          }).to(media, { scale: 1, duration: d(MOTION.duration.image) }, "<");
        });
      },
    });

    // scrub-параллакс отключён: мешал нативной прокрутке
  };

  /* ---------- Steps ---------- */
  const initSteps = () => {
    const rows = Array.from(document.querySelectorAll('[data-motion="step"]'));
    if (!rows.length) return;

    rows.forEach((row) => {
      if (!row.querySelector(".process-row__line")) {
        const line = document.createElement("span");
        line.className = "process-row__line";
        line.setAttribute("aria-hidden", "true");
        row.appendChild(line);
      }
      if (!row.querySelector(".process-row__arrow")) {
        const arrow = document.createElement("span");
        arrow.className = "process-row__arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 12 12" fill="none"><path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.2M9.5 2.5V7.8" stroke="currentColor" stroke-width="1.2"/></svg>';
        row.appendChild(arrow);
      }
    });

    if (reduce || !gsap || !ScrollTrigger) {
      rows.forEach((row) => row.classList.add("is-motion-done"));
      return;
    }

    rows.forEach((row) => {
      gsap.set(row, { opacity: 0, y: 18 });
      gsap.set(row.querySelector(".process-row__line"), { scaleX: 0 });
    });

    ScrollTrigger.batch(rows, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => {
        batch.forEach((row, i) => {
          const line = row.querySelector(".process-row__line");
          const clear = armWillChange(row, "transform, opacity");
          const tl = gsap.timeline({
            defaults: { ease: MOTION.gsapEaseIn },
            delay: uneven(i, MOTION.delay.min),
            onComplete: () => {
              clear();
              row.classList.add("is-motion-done");
            },
          });
          tl.to(row, { opacity: 1, y: 0, duration: d(MOTION.duration.block) }).to(
            line,
            { scaleX: 1, duration: d(MOTION.duration.small) },
            "-=0.35"
          );
        });
      },
    });
  };

  /* ---------- FAQ ---------- */
  const initFAQ = () => {
    const items = Array.from(document.querySelectorAll('[data-motion="faq"]'));
    if (!items.length) return;

    items.forEach((item) => {
      const body = item.querySelector(".faq-item__body");
      if (!body) return;
      if (!body.parentElement.classList.contains("faq-item__grid")) {
        const grid = document.createElement("div");
        grid.className = "faq-item__grid";
        body.parentNode.insertBefore(grid, body);
        grid.appendChild(body);
      }
      item.classList.add("faq-item--motion");
    });

    const closeItem = (item) => {
      item.classList.remove("is-open");
      item.removeAttribute("open");
      const panel = item.querySelector(".faq-item__grid");
      if (panel && gsap && !reduce) {
        gsap.to(panel, {
          gridTemplateRows: "0fr",
          duration: d(MOTION.duration.micro),
          ease: MOTION.gsapEaseOut,
        });
        const body = item.querySelector(".faq-item__body");
        if (body) gsap.to(body, { opacity: 0, duration: d(0.2), ease: MOTION.gsapEaseOut });
      }
    };

    const openItem = (item) => {
      items.forEach((other) => {
        if (other !== item && (other.open || other.classList.contains("is-open"))) {
          closeItem(other);
        }
      });
      item.classList.add("is-open");
      item.setAttribute("open", "");
      const panel = item.querySelector(".faq-item__grid");
      const body = item.querySelector(".faq-item__body");
      if (panel && gsap && !reduce) {
        gsap.fromTo(
          panel,
          { gridTemplateRows: "0fr" },
          {
            gridTemplateRows: "1fr",
            duration: d(MOTION.duration.small),
            ease: MOTION.gsapEaseIn,
          }
        );
        if (body) {
          gsap.fromTo(
            body,
            { opacity: 0 },
            {
              opacity: 1,
              duration: d(MOTION.duration.small),
              delay: 0.1,
              ease: MOTION.gsapEaseIn,
            }
          );
        }
      }
    };

    items.forEach((item) => {
      const summary = item.querySelector("summary");
      if (!summary) return;
      summary.addEventListener("click", (e) => {
        e.preventDefault();
        if (item.classList.contains("is-open") || item.open) closeItem(item);
        else openItem(item);
      });
    });
  };

  /* ---------- Links ---------- */
  const initLinks = () => {
    document.querySelectorAll(".lead a, .faq-item__body a, .content-block a, .page-hero__lead a").forEach((a) => {
      a.classList.add("motion-link");
    });
  };

  /* ---------- Progress ---------- */
  const initProgress = () => {
    if (reduce) return;
    let bar = document.querySelector(".scroll-progress");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "scroll-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }
    if (!gsap || !ScrollTrigger) return;
    gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        gsap.set(bar, { scaleX: self.progress });
      },
    });
  };

  /* ---------- Sections ---------- */
  const initSections = () => {
    const sections = Array.from(
      document.querySelectorAll("main > .section, main > .page-cta, main > .final")
    );
    if (!sections.length) return;
    sections.forEach((section) => section.classList.add("motion-section"));
    if (reduce || !gsap || !ScrollTrigger) {
      sections.forEach((s) => s.classList.add("is-in", "is-motion-done"));
      return;
    }
    ScrollTrigger.batch(sections, {
      start: "top 85%",
      once: true,
      onEnter: (batch) => batch.forEach((section) => section.classList.add("is-in", "is-motion-done")),
    });
  };

  /* ---------- Marquee ---------- */
  const initMarquee = () => {
    const marquees = document.querySelectorAll(".marquee");
    if (!marquees.length) return;
    if (!("IntersectionObserver" in window) || reduce) {
      marquees.forEach((el) => el.classList.add("is-inview"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-inview", entry.isIntersecting);
        });
      },
      { rootMargin: "10% 0px", threshold: 0 }
    );
    marquees.forEach((el) => io.observe(el));
  };

  /* ---------- Boot ---------- */
  const boot = async () => {
    if (!window.gsap) {
      clearFailsafe();
      revealAll();
      return;
    }

    gsap = window.gsap;
    ScrollTrigger = window.ScrollTrigger;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    if (window.CustomEase) {
      gsap.registerPlugin(window.CustomEase);
      window.CustomEase.create("iamIn", "0.22, 1, 0.36, 1");
      window.CustomEase.create("iamOut", "0.65, 0, 0.35, 1");
    } else {
      MOTION.gsapEaseIn = "power3.out";
      MOTION.gsapEaseOut = "power2.inOut";
    }

    gsap.matchMedia().add("(max-width: 767px)", () => {
      durationScale = MOTION.mobileScale;
      return () => {
        durationScale = 1;
      };
    });

    clearFailsafe();

    if (reduce) {
      html.classList.add("is-loaded");
      revealAll();
      initButtons();
      initMenu();
      initFAQ();
      initLinks();
      return;
    }

    watchFps();
    initAnchors();
    heroReady = initPreloader();
    initProgress();
    initHeadings();
    initText();
    initImages();
    initSteps();
    initFAQ();
    initLinks();
    initSections();
    initMarquee();
    initButtons();
    initTemplatesFan();
    initMenu();
    initHero();

    await waitFonts();
    await heroReady;
    await Promise.all(
      Array.from(document.images)
        .filter((img) => !img.complete)
        .map(
          (img) =>
            new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
            })
        )
    );
    if (ScrollTrigger) ScrollTrigger.refresh();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }

  window.__iamMotion = {
    MOTION,
    isLite: () => lite,
    refresh: () => ScrollTrigger && ScrollTrigger.refresh(),
  };
})();
