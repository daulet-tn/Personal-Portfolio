(function () {
  "use strict";

  const STORAGE_LANG_KEY = "portfolio_lang";
  const STORAGE_THEME_KEY = "portfolio_theme";
  const SUPPORTED_LANGS = ["en", "ru", "kk"];

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      // Ignore storage errors in private browsing modes
    }
  }

  /* =========================================================
     1. Theme System (Auto-detect + Toggle + localStorage)
     ========================================================= */
  const themeToggleBtn = document.getElementById("theme-toggle");

  function getInitialTheme() {
    const saved = readStorage(STORAGE_THEME_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  applyTheme(getInitialTheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      writeStorage(STORAGE_THEME_KEY, next);
    });
  }

  /* =========================================================
     2. Language System (Ready for EN / RU / KZ)
     ========================================================= */
  const langButtons = document.querySelectorAll(".lang-btn");
  const translations = window.PORTFOLIO_TRANSLATIONS || {};

  function applyLanguage(lang) {
    const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
    const enDict = translations.en || {};
    const targetDict = translations[safeLang] || {};

    document.documentElement.lang = safeLang;

    const titleText = targetDict.meta_title || enDict.meta_title;
    if (titleText) {
      document.title = titleText;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    const descText = targetDict.meta_description || enDict.meta_description;
    if (metaDesc && descText) {
      metaDesc.setAttribute("content", descText);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const text = targetDict[key] || enDict[key];
      if (text) {
        el.textContent = text;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      const text = targetDict[key] || enDict[key];
      if (text) {
        el.setAttribute("aria-label", text);
      }
    });

    langButtons.forEach(function (btn) {
      const isActive = btn.getAttribute("data-lang") === safeLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  const savedLang = readStorage(STORAGE_LANG_KEY) || "en";
  applyLanguage(savedLang);

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const lang = btn.getAttribute("data-lang");
      applyLanguage(lang);
      writeStorage(STORAGE_LANG_KEY, lang);
    });
  });

  /* =========================================================
     3. Mobile Navigation Menu
     ========================================================= */
  const menuToggleBtn = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen) {
    if (!primaryNav || !menuToggleBtn) {
      return;
    }
    primaryNav.classList.toggle("is-open", isOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  if (menuToggleBtn && primaryNav) {
    menuToggleBtn.addEventListener("click", function () {
      const isOpen = primaryNav.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });
  }

  /* =========================================================
     4. Scroll Reveal & Active Section Highlighting
     ========================================================= */
  const revealElements = document.querySelectorAll(".reveal");
  const sections = document.querySelectorAll("main section[id]");

  function setActiveNav(sectionId) {
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("data-section") === sectionId);
    });
  }

  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js-ready");

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });

    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.getAttribute("id"));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });

    window.addEventListener(
      "scroll",
      function () {
        const atBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (atBottom) {
          setActiveNav("contact");
        }
      },
      { passive: true }
    );
  }
})();
