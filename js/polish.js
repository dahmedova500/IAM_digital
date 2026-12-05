(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const baseTitle = document.title;
  document.addEventListener("visibilitychange", () => {
    document.title = document.hidden ? "Вернитесь к брифу — IAM." : baseTitle;
  });

  const manifestos = Array.from(document.querySelectorAll("[data-manifesto]"));
  const delays = [620, 780, 910, 690, 1040, 860, 1180, 740, 990];
  manifestos.forEach((manifesto) => {
    const words = Array.from(manifesto.querySelectorAll(".word"));
    if (!words.length) return;
    if (reduce || !("IntersectionObserver" in window)) {
      words.forEach((w) => w.classList.add("is-lit"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          words.forEach((word, i) => {
            window.setTimeout(
              () => word.classList.add("is-lit"),
              120 + i * 140 + (delays[i % delays.length] % 180)
            );
          });
          io.disconnect();
        });
      },
      { threshold: 0.35, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(manifesto);
  });

  /* Pricing stage: soft staggered reveal */
  const pricingStage = document.querySelector(".pricing-stage");
  if (pricingStage) {
    if (reduce || !("IntersectionObserver" in window)) {
      pricingStage.classList.add("is-in");
    } else {
      const pricingIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            pricingStage.classList.add("is-in");
            pricingIo.disconnect();
          });
        },
        { threshold: 0.28, rootMargin: "0px 0px -8% 0px" }
      );
      pricingIo.observe(pricingStage);
    }
  }

  /* —— Scroll fly: hero + every major block —— */
  if (!reduce) {
    const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
    const main = document.querySelector("main#main") || document.querySelector("main");

    /* Hero pin */
    const heroStage = document.querySelector(".hero--stage");
    let heroPin = null;
    let heroContent = null;
    if (heroStage) {
      if (!heroStage.parentElement?.classList.contains("hero-fly-pin")) {
        const pin = document.createElement("div");
        pin.className = "hero-fly-pin";
        heroStage.parentNode.insertBefore(pin, heroStage);
        pin.appendChild(heroStage);
      }
      heroPin = heroStage.parentElement;
      heroContent = heroStage.querySelector(".hero-stage__content");
    }

    /* Section blocks (skip sticky stack, hero, manifesto + outcome shells) */
    const blocks = Array.from(main?.querySelectorAll(":scope > section") || []).filter(
      (sec) =>
        !sec.classList.contains("works-stack") &&
        !sec.classList.contains("hero--stage") &&
        !sec.classList.contains("about-hero") &&
        !sec.classList.contains("manifesto-band") &&
        !sec.classList.contains("outcome-stage") &&
        !sec.classList.contains("include-stage") &&
        !sec.classList.contains("process-stage") &&
        !sec.closest(".hero-fly-pin")
    );

    /* Content-only fly targets (shell/bg stay put) */
    const manifestoText = document.querySelector(".manifesto-band__text");
    const manifestoBand = manifestoText?.closest(".manifesto-band") || null;
    const outcomeInner = document.querySelector(".outcome-stage__inner");
    const outcomeStage = outcomeInner?.closest(".outcome-stage") || null;
    const worksInner = document.querySelector(".works-stack__inner");
    const worksHead = document.querySelector(".works-stack__head");
    const worksStage = worksInner?.closest(".works-stack") || null;
    const includeContent = document.querySelector(".include-stage__content");
    const includeStage = includeContent?.closest(".include-stage") || null;
    const processLayout = document.querySelector(".process-stage__layout");
    const processStage = processLayout?.closest(".process-stage") || null;
    /* Never transform worksInner — sticky stack cards break under ancestor transforms */
    const contentFly = [
      manifestoText,
      outcomeInner,
      worksHead,
      includeContent,
      processLayout,
    ].filter(Boolean);
    const extra = Array.from(
      document.querySelectorAll(
        ".page-hero, .section__head, .pricing-stage__layout"
      )
    ).filter((el) => !el.closest(".hero-fly-pin") && !blocks.includes(el));

    blocks.forEach((el) => el.classList.add("block-fly"));
    const flyTargets = [
      ...blocks,
      ...extra.filter((el) => !el.closest(".block-fly")),
    ];
    flyTargets.forEach((el) => {
      if (!el.classList.contains("block-fly")) el.classList.add("block-fly");
    });
    contentFly.forEach((el) => el.classList.add("block-fly"));

    const near = new Set();
    const contentShells = [
      manifestoBand,
      outcomeStage,
      worksStage,
      includeStage,
      processStage,
    ].filter(Boolean);
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) near.add(entry.target);
            else {
              near.delete(entry.target);
              /* Content-driven flies — never snap them back to 0 here */
              if (
                entry.target.classList.contains("block-fly") &&
                !contentFly.includes(entry.target)
              ) {
                entry.target.style.setProperty("--fly", "0");
              }
            }
          });
        },
        { rootMargin: "15% 0px 15% 0px", threshold: 0 }
      );
      flyTargets.forEach((el) => io.observe(el));
      if (heroPin) io.observe(heroPin);
      contentFly.forEach((el) => io.observe(el));
      contentShells.forEach((el) => io.observe(el));
    } else {
      flyTargets.forEach((el) => near.add(el));
      if (heroPin) near.add(heroPin);
      contentFly.forEach((el) => near.add(el));
      contentShells.forEach((el) => near.add(el));
    }

    const smoothstep = (t) => t * t * (3 - 2 * t);

    const readEnter = (br, vh) => {
      /* Light arrival from below — mirror of the upward exit */
      if (br.bottom <= 0 || br.top <= vh * 0.1) return 0;
      const start = vh * 1.05;
      const end = vh * 0.22;
      return smoothstep(clamp((br.top - end) / Math.max(start - end, 1), 0, 1));
    };

    const setContentFly = (el, shell, opts = {}) => {
      if (!el || !shell) return;
      const br = shell.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const active = near.has(shell) || near.has(el);
      let fly = 0;
      if (br.bottom <= 0) {
        fly = 1;
      } else if (opts.exitByProgress) {
        /* Tall sticky sections: evaporate near the end of the scroll span */
        const total = Math.max(shell.offsetHeight - vh, 1);
        const scrolled = clamp(-br.top / total, 0, 1);
        const a = opts.exitProgressStart ?? 0.8;
        const b = opts.exitProgressEnd ?? 0.98;
        fly = smoothstep(clamp((scrolled - a) / Math.max(b - a, 0.001), 0, 1));
      } else if (opts.exitByBottom) {
        /* Tall sticky sections: only evaporate as the block leaves the viewport */
        if (br.top < 0) {
          const start = vh * (opts.exitStart ?? 0.72);
          const end = -vh * (opts.exitEnd ?? 0.2);
          fly = smoothstep(clamp((start - br.bottom) / (start - end), 0, 1));
        }
      } else if (active || br.top < vh) {
        const start = vh * 0.58;
        const end = -Math.max(br.height * 0.45, vh * 0.5);
        const raw = clamp((start - br.top) / (start - end), 0, 1);
        fly = smoothstep(raw);
      }
      const enter = opts.skipEnter ? 0 : readEnter(br, vh);
      el.style.setProperty("--fly", fly.toFixed(4));
      el.style.setProperty("--enter", enter.toFixed(4));

      /* Apply transform only while moving — keeps sticky/overflow stable at rest */
      if (opts.stickySafe) {
        if (fly > 0.02 || enter > 0.02) {
          const liftAmt = opts.lift ?? (opts.mobile ? -24 : -36);
          const enterAmt = opts.enterLift ?? (opts.mobile ? 9 : 13);
          const scaleAmt = opts.scale ?? (opts.mobile ? 0.03 : 0.04);
          const enterScale = opts.enterScale ?? 0.03;
          const lift = liftAmt * fly + enterAmt * enter;
          const scale = 1 - scaleAmt * fly - enterScale * enter;
          el.classList.add("is-flying");
          el.style.transform = `translate3d(0, ${lift.toFixed(2)}vh, 0) scale(${scale.toFixed(4)})`;
        } else {
          el.classList.remove("is-flying");
          el.style.transform = "";
        }
      }
    };

    let ticking = false;
    const updateFly = () => {
      ticking = false;
      const vh = window.innerHeight || 1;

      if (heroPin && heroStage) {
        const rect = heroPin.getBoundingClientRect();
        const span = Math.max(rect.height, 1);
        const raw = clamp(-rect.top / (span * 0.72), 0, 1);
        const progress = 1 - Math.pow(1 - raw, 1.35);
        heroStage.style.setProperty("--hero-veil", (progress * progress).toFixed(3));
        if (heroContent) heroContent.style.setProperty("--hero-fly", progress.toFixed(4));
        /* Kill sticky hero before manifesto — any leftover opacity = hard black cut */
        const byProgress = clamp((progress - 0.45) / 0.4, 0, 1);
        const byLeave = clamp(1 - rect.bottom / Math.max(vh * 1.25, 1), 0, 1);
        const out = Math.min(1, Math.max(byProgress, byLeave));
        const outSmooth = out * out * (3 - 2 * out);
        heroStage.style.opacity = (1 - outSmooth).toFixed(3);
        if (outSmooth > 0.92) {
          heroStage.style.visibility = "hidden";
          heroStage.style.pointerEvents = "none";
        } else {
          heroStage.style.visibility = "";
          heroStage.style.pointerEvents = "";
        }
      }

      const mobile = vh < 768;
      setContentFly(manifestoText, manifestoBand, {
        stickySafe: true,
        mobile,
        lift: mobile ? -28 : -40,
        scale: mobile ? 0.03 : 0.04,
      });
      setContentFly(outcomeInner, outcomeStage);
      setContentFly(worksHead, worksStage, { stickySafe: true, mobile });
      setContentFly(includeContent, includeStage, {
        stickySafe: true,
        mobile,
      });
      setContentFly(processLayout, processStage, {
        /* CSS handles the upward transform via --fly; keep stickySafe off
           so we don't fight overflow / containing-block with an inline override */
        exitByBottom: true,
        exitStart: 1.85,
        exitEnd: 0.35,
      });

      /* Cases: light fly-in as each stack card approaches */
      const stackCards = worksStage
        ? worksStage.querySelectorAll(".stack-card")
        : [];
      for (const card of stackCards) {
        const cr = card.getBoundingClientRect();
        let cardEnter = 0;
        if (cr.bottom > 0 && cr.top > vh * 0.18) {
          cardEnter = smoothstep(
            clamp((cr.top - vh * 0.2) / Math.max(vh * 0.55, 1), 0, 1)
          );
        }
        card.style.setProperty("--enter", cardEnter.toFixed(4));
      }

      let n = 0;
      for (const el of flyTargets) {
        if (n >= 8) break;
        if (!near.has(el)) continue;
        const r = el.getBoundingClientRect();
        let fly = 0;
        if (r.bottom <= 0) {
          fly = 1;
        } else if (r.top < 0) {
          /* Leaving through the top */
          const range = Math.min(Math.max(r.height * 0.55, vh * 0.35), vh * 0.85);
          fly = clamp(-r.top / range, 0, 1);
          fly = 1 - Math.pow(1 - fly, 1.2);
        }
        const enter = readEnter(r, vh);
        el.style.setProperty("--fly", fly.toFixed(4));
        el.style.setProperty("--enter", enter.toFixed(4));
        n += 1;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateFly);
    };

    updateFly();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  /* Include rail: native horizontal scroll only — never steal vertical wheel */
  const includeRail = document.querySelector("[data-include-rail]");
  if (includeRail) {
    includeRail.querySelectorAll(".include-card").forEach((card) => {
      card.addEventListener("pointerenter", () => card.classList.add("is-on"));
      card.addEventListener("pointerleave", () => card.classList.remove("is-on"));
      card.addEventListener("focusin", () => card.classList.add("is-on"));
      card.addEventListener("focusout", () => {
        if (!card.contains(document.activeElement)) card.classList.remove("is-on");
      });
    });
  }

  const floatBrief = document.querySelector(".float-brief");
  const footer = document.querySelector(".site-footer, footer");
  if (floatBrief && footer && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          floatBrief.classList.toggle("is-hidden", entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );
    io.observe(footer);
  }
})();
