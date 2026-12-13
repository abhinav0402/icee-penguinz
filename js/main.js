/* Shared chrome and interactions for every page. */
(function () {
  const T = window.TEAM || {};
  const PAGES = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "robots.html", label: "Robot" },
    { href: "outreach.html", label: "Outreach" },
    { href: "ftc.html", label: "What is FTC" },
    { href: "contact.html", label: "Contact" },
  ];

  const pageFile = () => {
    let path = location.pathname || "";
    try { path = decodeURIComponent(path); } catch (e) { /* keep raw pathname */ }
    const parts = path.split("/").filter(Boolean);
    let file = (parts.pop() || "").toLowerCase();
    if (!file || file === "index.html") return "index.html";
    if (file.indexOf(".") === -1) file += ".html";
    return file;
  };
  const current = pageFile();
  const cur = (href) => {
    const target = String(href).split("/").pop().toLowerCase();
    return target === current ? ' aria-current="page"' : "";
  };
  const donateHref = document.getElementById("donate") ? "#donate" : "index.html#donate";

  const MARK = `<svg viewBox="0 0 36 24" aria-hidden="true"><path fill="currentColor" d="M1 22 L9 2 H13 L5 22 Z"/><path fill="currentColor" d="M12 22 L20 2 H24 L16 22 Z"/><path fill="currentColor" d="M23 22 L31 2 H35 L27 22 Z"/></svg>`;

  const BLUEPRINT = `<svg class="blueprint" viewBox="0 0 640 420" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
    <path d="M70 250h280v70H70zM90 250V150h70v100M250 250V120h90v130M120 150h180M150 190h40M280 170h40"/>
    <circle cx="120" cy="330" r="36"/><circle cx="300" cy="330" r="36"/>
    <circle cx="120" cy="330" r="14"/><circle cx="300" cy="330" r="14"/>
    <path d="M156 330h108M90 214h20M320 200h24"/>
    <path d="M470 90c-28 16-48 52-48 92 0 42 22 74 48 84 26-10 48-42 48-84 0-40-20-76-48-92z"/>
    <ellipse cx="470" cy="214" rx="16" ry="22"/>
    <circle cx="460" cy="168" r="3"/><circle cx="480" cy="168" r="3"/>
    <path d="M464 182h12l-6 8z"/>
    <path d="M80 80h120M80 80v18M200 80v18M110 48v32M150 48v32" opacity=".7"/>
  </svg>`;

  const headerSlot = document.getElementById("site-header");
  if (headerSlot) {
    headerSlot.outerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header" id="header">
      <div class="nav">
        <a class="brand" href="index.html" aria-label="${T.name || "ICEE PENGUINZ"} home">
          ${MARK}<span class="wordmark">${T.name || "ICEE PENGUINZ"}</span>
        </a>
        <nav aria-label="Main">
          <ul class="nav-links">
            ${PAGES.map((p) => `<li><a href="${p.href}"${cur(p.href)}>${p.label}</a></li>`).join("")}
          </ul>
        </nav>
        <a class="btn nav-donate" href="${donateHref}">[ Donate ]</a>
        <a class="btn nav-donate-mobile" href="${donateHref}">[ Donate ]</a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span></button>
      </div>
    </header>
    <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile">
      ${PAGES.map((p) => `<a href="${p.href}"${cur(p.href)}>${p.label}</a>`).join("")}
      <a class="btn" href="${donateHref}">[ Donate ]</a>
    </nav>`;
  }

  const footerSlot = document.getElementById("site-footer");
  if (footerSlot) {
    const year = new Date().getFullYear();
    footerSlot.outerHTML = `
    <footer class="site-footer band band-footer">
      ${BLUEPRINT}
      <div class="wrap footer-grid">
        <div class="footer-brand">
          <a class="brand" href="index.html" style="color:inherit">${MARK}<span class="wordmark">${T.name || "ICEE PENGUINZ"}</span></a>
          <p class="display">Complex systems. One coordinated flow.</p>
          <p class="fine">A student-led non-profit FTC team in ${T.region || "Frisco, Texas"}. Robotics, precision engineering, and community outreach — team #${T.number || "37353"}.</p>
          <a class="btn btn-light" href="${donateHref}" style="margin-top:18px">[ Donate / Sponsor ]</a>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="robots.html">Robot</a></li>
            <li><a href="outreach.html">Outreach</a></li>
            <li><a href="ftc.html">What is FTC</a></li>
          </ul>
        </div>
        <div>
          <h4>Team</h4>
          <ul>
            <li><a href="about.html">Students</a></li>
            <li><a href="about.html#mentors">Mentors</a></li>
            <li><a href="robots.html">Subsystems</a></li>
            <li><a href="contact.html">Join</a></li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li><a href="${donateHref}">Donate</a></li>
            <li><a href="outreach.html#sponsor">Sponsor</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="mailto:${T.email || ""}">${T.email || ""}</a></li>
          </ul>
        </div>
      </div>
      <div class="wrap footer-bottom">
        <span>© ${year} ${T.name || "ICEE PENGUINZ"} · FTC #${T.number || "37353"} · Non-profit · ${T.region || "Frisco, Texas"}</span>
        <span>FIRST® and FIRST® Tech Challenge are trademarks of FIRST. This site is run by the team, not by FIRST.</span>
      </div>
    </footer>`;
  }

  document.querySelectorAll(".band").forEach((band) => {
    if (band.querySelector(":scope > .guides")) return;
    const g = document.createElement("div");
    g.className = "guides";
    g.setAttribute("aria-hidden", "true");
    g.innerHTML = "<span></span><span></span><span></span><span></span>";
    band.prepend(g);
  });

  document.querySelectorAll("[data-team]").forEach((el) => {
    const v = T[el.dataset.team];
    if (v != null) el.textContent = v;
  });

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;left:-999px";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      return ok;
    }
  };

  const resolveCopy = (key) => (T[key] ? T[key] : key);

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const label = btn.textContent;
    btn.addEventListener("click", async () => {
      const value = resolveCopy(btn.dataset.copy);
      const ok = await copyText(value);
      btn.dataset.state = ok ? "copied" : "failed";
      btn.textContent = ok ? "[ Copied ]" : "[ Copy failed ]";
      const live = btn.parentElement.querySelector("[data-copy-live]") || document.getElementById("copy-live");
      if (live) live.textContent = ok ? `Copied ${value}` : "Could not copy. Select the address and copy it yourself.";
      setTimeout(() => {
        btn.textContent = label;
        btn.removeAttribute("data-state");
      }, 1800);
    });
  });

  const header = document.getElementById("header");
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (toggle && menu && header) {
    const setOpen = (open) => {
      menu.classList.toggle("open", open);
      header.classList.toggle("menu-open", open);
      document.body.classList.toggle("no-scroll", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (open) {
        const first = menu.querySelector("a");
        if (first) first.focus();
      }
    };
    toggle.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
    document.addEventListener("keydown", (e) => {
      if (!menu.classList.contains("open")) return;
      if (e.key === "Escape") { setOpen(false); toggle.focus(); }
      if (e.key === "Tab") {
        const items = [toggle, ...menu.querySelectorAll("a")];
        const i = items.indexOf(document.activeElement);
        if (e.shiftKey && (i <= 0)) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    });
    window.addEventListener("resize", () => { if (window.innerWidth >= 1040) setOpen(false); });
  }

  const hoverOK = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  document.querySelectorAll("[data-switcher]").forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const img = root.querySelector("[data-switch-img]");
    const title = root.querySelector("[data-switch-title]");
    const copy = root.querySelector("[data-switch-copy]");
    const stat = root.querySelector("[data-switch-stat]");
    const note = root.querySelector("[data-switch-note]");
    const step = root.querySelector("[data-switch-step]");
    const stage = root.querySelector("[data-switch-stage]");
    const activate = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      if (img && tab.dataset.img) {
        img.src = tab.dataset.img;
        img.alt = tab.dataset.alt || "";
        img.classList.toggle("is-cover", tab.dataset.fit === "cover");
      }
      if (title) title.textContent = tab.dataset.title || "";
      if (copy) copy.textContent = tab.dataset.copy || "";
      if (stat) stat.textContent = tab.dataset.stat || "";
      if (note) note.textContent = tab.dataset.note || "";
      if (step) step.textContent = tab.dataset.step || "";
      if (stage) stage.classList.toggle("is-photo", tab.dataset.stage === "photo");
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      if (!tab.hasAttribute("tabindex")) tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;
      tab.addEventListener("click", () => activate(tab));
      if (hoverOK && root.dataset.hover !== "off") {
        tab.addEventListener("mouseenter", () => activate(tab));
      }
      tab.addEventListener("keydown", (e) => {
        const horiz = root.dataset.keys === "horizontal";
        const nextKey = horiz ? "ArrowRight" : "ArrowDown";
        const prevKey = horiz ? "ArrowLeft" : "ArrowUp";
        if (e.key !== nextKey && e.key !== prevKey && e.key !== "Home" && e.key !== "End") return;
        e.preventDefault();
        let next = tab;
        if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        else {
          const dir = e.key === nextKey ? 1 : -1;
          next = tabs[(i + dir + tabs.length) % tabs.length];
        }
        activate(next, true);
      });
    });
  });

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll("[required]").forEach((input) => {
        const field = input.closest(".field");
        const value = input.value.trim();
        const valid = input.type === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) : value !== "";
        field.classList.toggle("invalid", !valid);
        input.setAttribute("aria-invalid", String(!valid));
        if (!valid && ok) { input.focus(); ok = false; }
      });
      const status = document.getElementById("form-status");
      const fallback = document.getElementById("form-fallback");
      const preview = document.getElementById("form-preview");
      if (!ok) {
        if (status) status.textContent = "";
        return;
      }
      const d = new FormData(form);
      const name = [d.get("first"), d.get("last")].filter(Boolean).join(" ");
      const body = `Name: ${name}\nEmail: ${d.get("email")}\nTopic: ${d.get("topic")}\n\n${d.get("message")}`;
      if (preview) preview.textContent = body;
      if (fallback) fallback.hidden = false;
      if (status) status.textContent = "If your email app did not open, copy the message below and send it to " + (T.email || "the team") + ".";
      const subject = "[ICEE PENGUINZ] " + (d.get("topic") || "Website message");
      location.href = `mailto:${T.email || ""}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
    const copyMsg = document.getElementById("copy-message");
    if (copyMsg) {
      copyMsg.addEventListener("click", async () => {
        const preview = document.getElementById("form-preview");
        const text = preview ? preview.textContent : "";
        const done = await copyText(text);
        copyMsg.textContent = done ? "[ Copied ]" : "[ Copy failed ]";
        setTimeout(() => { copyMsg.textContent = "[ Copy message ]"; }, 1800);
      });
    }
  }
})();
