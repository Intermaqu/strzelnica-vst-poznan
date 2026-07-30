/* Strzelnica VST Pro — Anakonda Poznań | interactions */
(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Current year ---- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Sticky header + scroll progress + back-to-top ---- */
  const header = $("#header");
  const progress = $("#scrollProgress");
  const toTop = $("#toTop");
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-stuck", y > 8);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    if (toTop) toTop.hidden = y < 600;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---- Mobile nav ---- */
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const closeNav = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Otwórz menu");
  };
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", closeNav));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNav();
  });

  /* ---- Reveal on scroll ---- */
  const revealTargets = $$(
    ".feature, .card, .gun, .price, .aud, .gallery__item, .section__head, .split__body, .split__media, .events__list li, .faq__item, .ccard, .video-card"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const delay = Math.min(i * 40, 160);
            setTimeout(() => entry.target.classList.add("is-in"), delay);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  }

  /* ---- Active nav link on scroll ---- */
  const navLinks = $$("#nav a[href^='#']");
  const sections = navLinks
    .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((a) =>
              a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id)
            );
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---- Animated stat counters ---- */
  const counters = $$("[data-count]");
  const runCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || "";
    if (reduceMotion || !target) {
      el.textContent = target + suffix;
      return;
    }
    const dur = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    const co = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            co.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => co.observe(el));
  } else {
    counters.forEach(runCounter);
  }

  /* ---- Hero pointer glow + subtle parallax ---- */
  const hero = $("#hero");
  const heroGlow = $("#heroGlow");
  const heroBg = $(".hero__bg");
  if (hero && !reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width) * 100;
      const my = ((e.clientY - r.top) / r.height) * 100;
      if (heroGlow) {
        heroGlow.style.setProperty("--mx", mx + "%");
        heroGlow.style.setProperty("--my", my + "%");
      }
      if (heroBg) {
        const dx = (mx - 50) / 50, dy = (my - 50) / 50;
        heroBg.style.transform = `scale(1.06) translate(${dx * -8}px, ${dy * -8}px)`;
      }
    });
  }

  /* ---- 3D tilt on about image ---- */
  const tilt = $(".tilt");
  if (tilt && !reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    tilt.addEventListener("pointermove", (e) => {
      const r = tilt.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `perspective(800px) rotateY(${px * 7}deg) rotateX(${py * -7}deg)`;
    });
    tilt.addEventListener("pointerleave", () => {
      tilt.style.transform = "";
    });
  }

  /* ---- Gallery lightbox ---- */
  const items = $$(".gallery__item");
  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  let current = 0;
  const openLb = (i) => {
    current = (i + items.length) % items.length;
    const btn = items[current];
    lbImg.src = btn.dataset.src;
    lbImg.alt = btn.querySelector("img")?.alt || "";
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeLb = () => {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  items.forEach((btn, i) => btn.addEventListener("click", () => openLb(i)));
  if (lb) {
    $("#lbClose").addEventListener("click", closeLb);
    $("#lbNext").addEventListener("click", () => openLb(current + 1));
    $("#lbPrev").addEventListener("click", () => openLb(current - 1));
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLb();
    });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowRight") openLb(current + 1);
      if (e.key === "ArrowLeft") openLb(current - 1);
    });
  }

  /* ---- YouTube facade: load privacy-friendly player only on click ---- */
  $$(".yt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (!id) return;
      const start = btn.dataset.start ? "&start=" + encodeURIComponent(btn.dataset.start) : "";
      const wrap = document.createElement("div");
      wrap.className = "yt yt--playing";
      const iframe = document.createElement("iframe");
      iframe.src =
        "https://www.youtube.com/embed/" + id + "?autoplay=1&rel=0" + start;
      iframe.title = btn.getAttribute("aria-label") || "Film YouTube";
      iframe.setAttribute(
        "allow",
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      );
      iframe.allowFullscreen = true;
      wrap.appendChild(iframe);
      btn.replaceWith(wrap);
    });
  });

  /* ---- Cookie notice + Google Map (Google/YouTube traktowane jako niezbędne) ---- */
  const KEY = "anakonda-cookie-ack";
  const cookie = $("#cookie");
  const mapWrap = $("#mapWrap");
  const mapFrame = mapWrap ? mapWrap.querySelector("iframe") : null;

  const loadMap = () => {
    if (mapFrame && mapFrame.dataset.src && !mapFrame.src) mapFrame.src = mapFrame.dataset.src;
    if (mapWrap) mapWrap.classList.add("is-loaded");
  };
  // Mapa Google jest niezbędna do prezentacji dojazdu — ładujemy wraz ze stroną.
  loadMap();

  let acked = null;
  try { acked = localStorage.getItem(KEY); } catch (_) {}
  if (acked !== "1" && cookie) cookie.hidden = false;
  $("#cookieAccept")?.addEventListener("click", () => {
    try { localStorage.setItem(KEY, "1"); } catch (_) {}
    if (cookie) cookie.hidden = true;
  });
  // Zapasowy przycisk w kafelku mapy (gdyby nie załadowała się automatycznie)
  $("#mapLoad")?.addEventListener("click", loadMap);
})();
