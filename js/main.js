/* ==========================================================
   Shared site behaviour: header/footer, mobile menu,
   scroll reveal, stat counters, robot tabs, contact form.
   ========================================================== */
(function () {
  document.documentElement.classList.remove("no-js");
  const T = window.TEAM || {};

  const PAGES = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "robots.html", label: "Robot" },
    { href: "outreach.html", label: "Outreach" },
    { href: "ftc.html", label: "What is FTC" },
  ];
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const cur = (href) => (href === current ? ' aria-current="page"' : "");

  // Penguin logo (also saved as assets/penguin.svg for the browser tab icon)
  const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true">
    <path d="M9 19 Q4 25 7 31 Q9 27 10.5 24 Z" fill="#0F213D" stroke="#7FD8FF" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M31 19 Q36 25 33 31 Q31 27 29.5 24 Z" fill="#0F213D" stroke="#7FD8FF" stroke-width="1.2" stroke-linejoin="round"/>
    <ellipse cx="20" cy="21" rx="11.5" ry="14" fill="#0F213D" stroke="#7FD8FF" stroke-width="1.6"/>
    <ellipse cx="20" cy="25" rx="7.5" ry="9.5" fill="#FFFFFF"/>
    <ellipse cx="20" cy="15.5" rx="7" ry="5" fill="#FFFFFF"/>
    <circle cx="17" cy="14.8" r="1.6" fill="#0A1628"/><circle cx="23" cy="14.8" r="1.6" fill="#0A1628"/>
    <circle cx="17.5" cy="14.3" r=".5" fill="#FFFFFF"/><circle cx="23.5" cy="14.3" r=".5" fill="#FFFFFF"/>
    <path d="M18.2 17.6 H21.8 L20 20.2 Z" fill="#7FD8FF"/>
    <ellipse cx="15.5" cy="35.6" rx="3.2" ry="1.4" fill="#7FD8FF"/><ellipse cx="24.5" cy="35.6" rx="3.2" ry="1.4" fill="#7FD8FF"/>
  </svg>`;

  const ICONS = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9.5 15.5 12 10 14.5z" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg>',
  };

  /* ---------- Header ---------- */
  const ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>`;
  const JOIN = (label, extra) => `<span class="join-goo" aria-hidden="true"><span class="blob blob-pill"></span><span class="blob blob-orb"></span></span><span class="join-label">${label}</span><span class="join-arrow">${ARROW}</span>`;

  const headerSlot = document.getElementById("site-header");
  if (headerSlot) {
    headerSlot.outerHTML = `
    <svg class="goo-defs" aria-hidden="true" focusable="false">
      <filter id="goo" x="-30%" y="-40%" width="160%" height="180%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur"/>
        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"/>
      </filter>
    </svg>
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header" id="header">
      <div class="nav">
        <a class="brand" href="index.html" aria-label="${T.name} home">
          ${LOGO}
          <span class="brand-text">
            <span class="brand-name">${T.name}</span>
            <span class="brand-num">FTC #${T.number}</span>
          </span>
        </a>
        <nav class="pill-chain" aria-label="Main">
          <div class="chain-goo" aria-hidden="true">
            ${PAGES.map((p) => `<span class="${p.href === current || (p.href === "index.html" && (current === "" || current === "/")) ? "is-on" : ""}">${p.label}</span>`).join("")}
          </div>
          <ul class="nav-links">
            ${PAGES.map((p) => `<li><a href="${p.href}"${cur(p.href)}>${p.label}</a></li>`).join("")}
          </ul>
        </nav>
        <a class="join join--nav nav-cta" href="contact.html"${cur("contact.html")}>${JOIN("Contact")}</a>
        <button class="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span></button>
      </div>
    </header>
    <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile">
      ${PAGES.map((p) => `<a href="${p.href}"${cur(p.href)}>${p.label}</a>`).join("")}
      <a class="join" href="contact.html">${JOIN("Contact / Join")}</a>
    </nav>`;
  }

  /* ---------- Footer ---------- */
  const footerSlot = document.getElementById("site-footer");
  if (footerSlot) {
    const year = new Date().getFullYear();
    footerSlot.outerHTML = `
    <footer class="site-footer">
      <div class="frame">
        <div class="vlines" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <div class="footer-grid">
          <div>
            <a class="brand" href="index.html">${LOGO}
              <span class="brand-text"><span class="brand-name">${T.name}</span><span class="brand-num">FTC #${T.number}</span></span>
            </a>
            <p>${T.tagline}</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>${PAGES.map((p) => `<li><a href="${p.href}">${p.label}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><span>${T.city}</span></li>
              <li><a href="mailto:${T.email}">${T.email}</a></li>
              <li><a href="contact.html">Join the team</a></li>
            </ul>
          </div>
          <div>
            <h4>Follow</h4>
            <div class="socials">
              <a href="${T.instagram}" aria-label="Instagram" target="_blank" rel="noopener">${ICONS.instagram}</a>
              <a href="${T.youtube}" aria-label="YouTube" target="_blank" rel="noopener">${ICONS.youtube}</a>
              <a href="${T.facebook}" aria-label="Facebook" target="_blank" rel="noopener">${ICONS.facebook}</a>
            </div>
          </div>
        </div>
      </div>
      <p class="footer-mark" aria-hidden="true">${T.name}</p>
      <div class="footer-bottom">
        <span>© ${year} ${T.name} · FTC Team #${T.number}</span>
        <span>FIRST® and FIRST® Tech Challenge are trademarks of FIRST. This site is run by the team, not by FIRST.</span>
      </div>
    </footer>`;
  }

  /* ---------- Fill team info ---------- */
  document.querySelectorAll("[data-team]").forEach((el) => {
    const v = T[el.dataset.team];
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll("[data-team-href]").forEach((el) => {
    const key = el.dataset.teamHref;
    if (T[key]) el.href = key === "email" ? "mailto:" + T[key] : T[key];
  });
  if (document.title.includes("Team Name")) document.title = document.title.replace("Team Name", T.name);

  /* ---------- Photos: swap placeholder for image once the file exists ---------- */
  document.querySelectorAll("[data-photo]").forEach((ph) => {
    const img = new Image();
    img.className = "photo";
    img.alt = ph.dataset.alt || "";
    img.decoding = "async";
    img.loading = ph.hasAttribute("data-eager") ? "eager" : "lazy";
    const done = () => {
      ph.querySelectorAll(":scope > span").forEach((s) => s.remove());
      ph.classList.add("has-photo");
    };
    img.onload = done;
    // Lazy images only fetch once they are in the document.
    ph.appendChild(img);
    img.src = ph.dataset.photo;
    if (img.complete && img.naturalWidth) done();
  });

  /* ---------- Copy email popup (Contact page) ---------- */
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch {}
      ta.remove(); return ok;
    }
  };
  document.querySelectorAll("[data-copy-email]").forEach((link) => {
    let pop = null;
    const close = () => { if (pop) { pop.remove(); pop = null; link.setAttribute("aria-expanded", "false"); } };
    link.addEventListener("click", (e) => {
      e.preventDefault();
      if (pop) { close(); return; }
      const email = T.email || link.textContent.trim();
      pop = document.createElement("div");
      pop.className = "copy-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "Copy email");
      pop.innerHTML = `<button type="button" class="btn btn-primary" data-act="copy">Copy email</button>`;
      link.parentElement.appendChild(pop);
      link.setAttribute("aria-expanded", "true");
      const copyBtn = pop.querySelector('[data-act="copy"]');
      copyBtn.focus();
      copyBtn.addEventListener("click", async () => {
        const ok = await copyText(email);
        pop.innerHTML = ok ? `<p class="done">✓ Copied ${email}</p>` : `<p>Couldn't copy. Select it above and copy it yourself.</p>`;
        setTimeout(close, 1800);
      });
    });
    document.addEventListener("click", (e) => { if (pop && !pop.contains(e.target) && e.target !== link) close(); });
    document.addEventListener("keydown", (e) => { if (pop && e.key === "Escape") { close(); link.focus(); } });
  });

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById("header");
  const bars = document.querySelector(".progress");
  const onScroll = () => {
    header && header.classList.toggle("scrolled", window.scrollY > 40);
    if (!bars) return;
    const hero = document.querySelector(".hero, .mini-hero");
    if (!hero) return;
    const r = hero.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(r.height * 0.8, 1)));
    bars.dataset.active = String(p < 0.34 ? 0 : p < 0.67 ? 1 : 2);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    const setOpen = (open) => {
      menu.classList.toggle("open", open);
      header.classList.toggle("menu-open", open);
      document.body.classList.toggle("no-scroll", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (open) menu.querySelector("a").focus();
    };
    toggle.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
    document.addEventListener("keydown", (e) => {
      if (!menu.classList.contains("open")) return;
      if (e.key === "Escape") { setOpen(false); toggle.focus(); }
      if (e.key === "Tab") {
        // keep focus inside the toggle + menu while open
        const items = [toggle, ...menu.querySelectorAll("a")];
        const i = items.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 980) setOpen(false); });
  }

  /* ---------- Scroll reveal + counters ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const countUp = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    if (reduce) { el.textContent = target.toLocaleString() + suffix; return; }
    const start = performance.now(), dur = 1400;
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("visible");
        if (en.target.dataset.count) countUp(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal, [data-count]").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    document.querySelectorAll("[data-count]").forEach((el) => (el.textContent = el.dataset.count + (el.dataset.suffix || "")));
  }

  /* ---------- Robot season tabs ---------- */
  const tabs = document.querySelectorAll(".season-tab");
  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const next = tabs[(idx + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      select(next); next.focus();
    });
  });
  function select(tab) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }

  /* ---------- Contact form ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll("[required]").forEach((input) => {
        const field = input.closest(".field");
        const valid = input.type === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()) : input.value.trim() !== "";
        field.classList.toggle("invalid", !valid);
        input.setAttribute("aria-invalid", String(!valid));
        if (!valid && ok) { input.focus(); ok = false; }
      });
      if (!ok) return;
      // If you set an action URL (e.g. Formspree), submit there instead.
      if (form.getAttribute("action")) { form.submit(); return; }
      // No backend: opens the visitor's email app with the message filled in.
      // To receive messages directly, connect a form service (e.g. Formspree) in form's action.
      const d = new FormData(form);
      const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nTopic: ${d.get("topic")}\n\n${d.get("message")}`;
      location.href = `mailto:${T.email}?subject=${encodeURIComponent("[Website] " + d.get("topic"))}&body=${encodeURIComponent(body)}`;
      const status = document.getElementById("form-status");
      status.classList.add("show");
    });
  }
})();

/* ---------- Robot angle viewer (3D model + photo views) ---------- */
document.querySelectorAll("[data-angles]").forEach((root) => {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const stage = root.querySelector('[role="tabpanel"]');
  const img = stage.querySelector("img");
  const mv = stage.querySelector("model-viewer");
  const hud = stage.querySelector(".angles-hud b");
  const caption = root.querySelector(".angles-caption");
  const label = (t) => t.textContent.replace(/[\[\]]/g, "").trim().toUpperCase();
  tabs.forEach((t) => { if (!t.hasAttribute("data-model")) { const p = new Image(); p.src = t.dataset.src; } });

  if (mv) {
    // phones get a square box, so start a little further back there
    const start = { orbit: window.matchMedia("(max-width: 639px)").matches
      ? mv.getAttribute("camera-orbit").replace(/\S+$/, "105%") : mv.getAttribute("camera-orbit") };
    mv.setAttribute("camera-orbit", start.orbit);
    const bar = stage.querySelector(".mv-progress .bar span");
    const prog = stage.querySelector(".mv-progress");
    mv.addEventListener("progress", (e) => {
      const p = e.detail.totalProgress;
      if (bar) bar.style.width = `${Math.round(p * 100)}%`;
      if (p >= 1 && prog) prog.classList.add("done");
    });
    // stop spinning by itself once someone grabs it
    mv.addEventListener("camera-change", (e) => { if (e.detail.source === "user-interaction") mv.removeAttribute("auto-rotate"); });
    stage.querySelector(".mv-reset")?.addEventListener("click", () => {
      mv.cameraOrbit = start.orbit; mv.cameraTarget = "auto"; mv.fieldOfView = "auto";
      mv.resetTurntableRotation?.(); mv.jumpCameraToGoal?.();
    });
  }

  const select = (tab, focus) => {
    tabs.forEach((t) => { const on = t === tab; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
    stage.setAttribute("aria-labelledby", tab.id);
    if (focus) tab.focus();
    const is3d = tab.hasAttribute("data-model") && !!mv;
    stage.classList.toggle("is-3d", is3d);
    hud.textContent = label(tab);
    caption.textContent = tab.dataset.caption;
    if (is3d || img.getAttribute("src") === tab.dataset.src) return;
    img.classList.add("is-fading");
    setTimeout(() => { img.src = tab.dataset.src; img.alt = tab.dataset.alt; img.classList.remove("is-fading"); }, 180);
  };

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true); }
      else if (e.key === "Home") { e.preventDefault(); select(tabs[0], true); }
      else if (e.key === "End") { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    });
  });
});
