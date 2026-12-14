/* ==========================================================================
   Green Hub — Shared Header, Footer & Icon Helpers
   ========================================================================== */

(function () {
  const ICONS = {
    microscope: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>`,
    book: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
    briefcase: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    sparkles: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    heart: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.1 3 5.5l7 7Z"/></svg>`,
    megaphone: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
    calendar: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>`,
    leaf: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    globe: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
    chevronDown: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`
  };

  function getIcon(name) {
    return ICONS[name] || ICONS.leaf;
  }

  function currentPage() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path;
  }

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const { t, getLang, setLang } = window.GreenHubI18n;
    const page = currentPage();
    const lang = getLang();

    const learnActive = ["motivation.html", "climate-change.html", "stay-informed.html"].includes(page);
    const commActive = ["about.html", "suggest.html", "faq.html", "contacts.html"].includes(page);

    header.innerHTML = `
      <div class="container header-inner">
        <a href="index.html" class="brand" aria-label="Green Hub Home">
          <img src="logo.png" alt="Green Hub Logo" class="brand-logo" />
          <span class="brand-text">
            <span class="brand-name">${t("brand.name")}</span>
            <span class="brand-tag">${t("brand.tag")}</span>
          </span>
        </a>

        <nav class="nav-desktop" aria-label="Main Navigation">
          <a href="index.html" class="nav-link ${page === "index.html" ? "is-active" : ""}">${t("nav.home")}</a>
          <a href="opportunities.html" class="nav-link ${page === "opportunities.html" || page === "opportunity.html" ? "is-active" : ""}">${t("nav.opportunities")}</a>

          <div class="nav-dropdown" data-dropdown>
            <button type="button" class="nav-dropdown-btn ${learnActive ? "is-active" : ""}" aria-expanded="false">
              ${t("nav.learn")} ${getIcon("chevronDown")}
            </button>
            <div class="nav-dropdown-menu">
              <a href="motivation.html" class="nav-dropdown-item ${page === "motivation.html" ? "is-active" : ""}">
                <span class="nav-dropdown-title">${t("nav.motivation")}</span>
                <span class="nav-dropdown-desc">${t("nav.motivationDesc")}</span>
              </a>
              <a href="climate-change.html" class="nav-dropdown-item ${page === "climate-change.html" ? "is-active" : ""}">
                <span class="nav-dropdown-title">${t("nav.climate")}</span>
                <span class="nav-dropdown-desc">${t("nav.climateDesc")}</span>
              </a>
              <a href="stay-informed.html" class="nav-dropdown-item ${page === "stay-informed.html" ? "is-active" : ""}">
                <span class="nav-dropdown-title">${t("nav.informed")}</span>
                <span class="nav-dropdown-desc">${t("nav.informedDesc")}</span>
              </a>
            </div>
          </div>

          <div class="nav-dropdown" data-dropdown>
            <button type="button" class="nav-dropdown-btn ${commActive ? "is-active" : ""}" aria-expanded="false">
              ${t("nav.community")} ${getIcon("chevronDown")}
            </button>
            <div class="nav-dropdown-menu">
              <a href="about.html" class="nav-dropdown-item ${page === "about.html" ? "is-active" : ""}">
                <span class="nav-dropdown-title">${t("nav.about")}</span>
                <span class="nav-dropdown-desc">${t("nav.aboutDesc")}</span>
              </a>
              <a href="suggest.html" class="nav-dropdown-item ${page === "suggest.html" ? "is-active" : ""}">
                <span class="nav-dropdown-title">${t("nav.suggest")}</span>
                <span class="nav-dropdown-desc">${t("nav.suggestDesc")}</span>
              </a>
              <a href="faq.html" class="nav-dropdown-item ${page === "faq.html" ? "is-active" : ""}">
                <span class="nav-dropdown-title">${t("nav.faq")}</span>
                <span class="nav-dropdown-desc">${t("nav.faqDesc")}</span>
              </a>
              <a href="contacts.html" class="nav-dropdown-item ${page === "contacts.html" ? "is-active" : ""}">
                <span class="nav-dropdown-title">${t("nav.contacts")}</span>
                <span class="nav-dropdown-desc">${t("nav.contactsDesc")}</span>
              </a>
            </div>
          </div>
        </nav>

        <div class="header-actions">
          <div class="lang-switch" role="group" aria-label="Language switcher">
            <button type="button" class="lang-btn ${lang === "en" ? "is-active" : ""}" data-lang="en">EN</button>
            <button type="button" class="lang-btn ${lang === "it" ? "is-active" : ""}" data-lang="it">IT</button>
          </div>
          <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle Menu" aria-expanded="false">
            ${getIcon("menu")}
          </button>
        </div>
      </div>

      <div class="mobile-drawer" id="mobile-drawer">
        <div class="mobile-nav-group">
          <div class="mobile-nav-links">
            <a href="index.html" class="${page === "index.html" ? "is-active" : ""}">${t("nav.home")}</a>
            <a href="opportunities.html" class="${page === "opportunities.html" ? "is-active" : ""}">${t("nav.opportunities")}</a>
          </div>
        </div>
        <div class="mobile-nav-group">
          <div class="mobile-nav-label">${t("nav.learn")}</div>
          <div class="mobile-nav-links">
            <a href="motivation.html" class="${page === "motivation.html" ? "is-active" : ""}">${t("nav.motivation")}</a>
            <a href="climate-change.html" class="${page === "climate-change.html" ? "is-active" : ""}">${t("nav.climate")}</a>
            <a href="stay-informed.html" class="${page === "stay-informed.html" ? "is-active" : ""}">${t("nav.informed")}</a>
          </div>
        </div>
        <div class="mobile-nav-group">
          <div class="mobile-nav-label">${t("nav.community")}</div>
          <div class="mobile-nav-links">
            <a href="about.html" class="${page === "about.html" ? "is-active" : ""}">${t("nav.about")}</a>
            <a href="suggest.html" class="${page === "suggest.html" ? "is-active" : ""}">${t("nav.suggest")}</a>
            <a href="faq.html" class="${page === "faq.html" ? "is-active" : ""}">${t("nav.faq")}</a>
            <a href="contacts.html" class="${page === "contacts.html" ? "is-active" : ""}">${t("nav.contacts")}</a>
          </div>
        </div>
      </div>
    `;

    header.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang")));
    });

    const toggle = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = drawer.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }

    header.querySelectorAll("[data-dropdown]").forEach((dd) => {
      const btn = dd.querySelector(".nav-dropdown-btn");
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !dd.classList.contains("is-open");
        header.querySelectorAll("[data-dropdown]").forEach((other) => other.classList.remove("is-open"));
        dd.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });

    document.addEventListener("click", () => {
      header.querySelectorAll("[data-dropdown]").forEach((dd) => dd.classList.remove("is-open"));
    });
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const { t, pick } = window.GreenHubI18n;
    const cats = (window.GREENHUB_DATA && window.GREENHUB_DATA.categories) || [];

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand" style="margin-bottom: 14px;">
              <img src="logo.png" alt="Green Hub Logo" class="brand-logo" />
              <span class="brand-text">
                <span class="brand-name" style="color: #fff;">${t("brand.name")}</span>
                <span class="brand-tag" style="color: #bce6b9;">${t("brand.tag")}</span>
              </span>
            </a>
            <p style="font-size: 0.92rem; max-width: 320px; margin: 0;">${t("footer.tagline")}</p>
          </div>

          <div>
            <div class="footer-title">${t("footer.exploreTitle")}</div>
            <ul class="footer-links">
              ${cats.slice(0, 5).map((c) => `<li><a href="opportunities.html?category=${c.id}">${pick(c.name)}</a></li>`).join("")}
            </ul>
          </div>

          <div>
            <div class="footer-title">${t("footer.learnTitle")}</div>
            <ul class="footer-links">
              <li><a href="motivation.html">${t("nav.motivation")}</a></li>
              <li><a href="climate-change.html">${t("nav.climate")}</a></li>
              <li><a href="stay-informed.html">${t("nav.informed")}</a></li>
            </ul>
          </div>

          <div>
            <div class="footer-title">${t("footer.communityTitle")}</div>
            <ul class="footer-links">
              <li><a href="about.html">${t("nav.about")}</a></li>
              <li><a href="suggest.html">${t("nav.suggest")}</a></li>
              <li><a href="faq.html">${t("nav.faq")}</a></li>
              <li><a href="contacts.html">${t("nav.contacts")}</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>${t("footer.rights")}</span>
          <div class="footer-bottom-links">
            <a href="contacts.html">${t("footer.contacts")}</a>
            <a href="privacy.html">${t("footer.privacy")}</a>
          </div>
        </div>
      </div>
    `;
  }

  function initShell() {
    renderHeader();
    renderFooter();
    window.GreenHubI18n.applyTranslations();
  }

  window.addEventListener("greenhub:langchange", () => {
    renderHeader();
    renderFooter();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShell);
  } else {
    initShell();
  }

  window.GreenHubUI = {
    getIcon,
    renderHeader,
    renderFooter
  };
})();
