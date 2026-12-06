# AI Workflow and Code Review

**Course:** Software Engineering — TSIS #01: Vibe-Coded Personal Website  
**Student:** Daulet Tanirberdi  
**Repository:** [Personal-Portfolio](https://github.com/daulet-tn/Personal-Portfolio)  
**Reviewed Files:** [index.html](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/index.html) · [css/styles.css](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/css/styles.css) · [js/translations.js](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/js/translations.js) · [js/main.js](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/js/main.js) · `docs/01`–`06`

---

## 1. Code and Document Review Findings

### 1.1 Compliance with Functional & Non-Functional Requirements
- **Functional (`FR-01` to `FR-13`):** All 13 functional requirements are implemented in the codebase (Hero, sticky navigation with active highlighting, EN/RU/KZ switching with `<title>`/`<meta>`/`<html lang>` and `localStorage`, About & Hobbies, Experience & Achievements, 5 Project cards with verified tech tags and conditional GitHub links, main GitHub link, mobile menu, system theme auto-detection + toggle, 7 Selected Learning Areas, and short privacy notice).
- **Non-Functional (`NFR-01` to `NFR-07`):** Responsive breakpoints, semantic HTML, privacy/security rules, lightweight assets (`50.37 KB`), and clean file separation are all followed. Some visual/browser checks (`TC-01`, `TC-02`, `TC-07`, `TC-09`–`TC-14`, `TC-17`, `TC-18`) remain **Pending Manual Test** as recorded in [06_testing.md](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/06_testing.md).

### 1.2 HTML, CSS, and JavaScript Code Quality
- **HTML (`index.html`):** Clean semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) with a skip-to-content link and `data-i18n` / `data-i18n-aria` hooks.
- **CSS (`css/styles.css`):** Well-organized CSS variables for Light and Dark modes, clean Bento-grid layout, and progressive enhancement (`.js-ready .reveal`) so content stays visible even if JavaScript is disabled.
- **JavaScript (`js/translations.js`, `js/main.js`):** Wrapped in an IIFE with `"use strict"`, no global leaks (only `window.PORTFOLIO_TRANSLATIONS`), clean helper functions (`readStorage`, `writeStorage`, `applyTheme`, `applyLanguage`, `setActiveNav`), and safe `try/catch` around `localStorage`.

### 1.3 Security and Privacy
- **Security:** Automated static scan confirmed `0` uses of `eval()`, `0` uses of `innerHTML`, `0` exposed secrets/API keys, and all `5` external `target="_blank"` links include `rel="noopener noreferrer"`.
- **Privacy:** No phone number, home address, email, IIN, personal photo, or downloadable CV is present. The footer privacy statement accurately explains that the static site collects no personal data while InfinityFree may record standard technical server logs.

### 1.4 Accessibility
- Native `<button>` and `<a>` elements are used for all interactive controls, with `:focus-visible` outlines, `aria-pressed` on language/theme buttons, `aria-expanded` / `aria-controls` on the mobile menu, and `prefers-reduced-motion: reduce` support.
- All `aria-label` strings are translated across EN, RU, and KZ via `data-i18n-aria`.
- **Recommendation:** Run a quick manual contrast and keyboard `Tab` check (`TC-14`) before final submission.

### 1.5 Multilingual Support
- All `58` translation keys match cleanly across `en`, `ru`, and `kk` (`0` missing, `0` unused), `<meta charset="UTF-8">` is set, and Safari manual testing confirmed EN/RU/KZ switching and reload persistence.

### 1.6 Mobile Responsiveness
- Uses responsive CSS Grid breakpoints (`960px` and `768px`), `min-width: 0` on cards, and `overflow-wrap: anywhere` on `.pill` items so long Kazakh and Russian words wrap cleanly.
- Safari manual testing confirmed the mobile menu works; exact `375px`, `768px`, and `1280px` viewport checks remain pending manual confirmation (`TC-13`).

### 1.7 Performance and Maintainability
- Total size of the four core website files is **`50.37 KB`** with zero external frameworks or build steps, making it fast to load and easy for a university student to read and maintain.

### 1.8 Readiness for InfinityFree Deployment
- All asset paths are relative (`css/styles.css`, `js/translations.js`, `js/main.js`), and no server-side code or database is required.
- Ready to upload to `htdocs/` on InfinityFree, followed by enabling SSL/HTTPS and verifying `TC-18`.

---

## 2. Documented AI Workflow Decisions

| Decision | Status | Reason |
| :--- | :--- | :--- |
| Project cards with verified technology tags | **Accepted** | Helps teachers and recruiters quickly see the real tools used in each project without cluttering the card. |
| Light and dark theme switch (`localStorage`) | **Accepted** | Improves reading comfort and modern look using simple CSS variables and minimal JavaScript. |
| Automatic system theme detection (`prefers-color-scheme`) | **Accepted** | Matches the visitor's OS theme on first visit while still allowing a manual toggle. |
| Active navigation highlighting (`IntersectionObserver` + bottom check) | **Accepted** | Shows visitors where they are on the page and improves orientation while scrolling. |
| GitHub links only for projects with real public repositories | **Corrected** | Prevents fake or broken links; *Room Booking System* and *Machine Learning* show only name, description, and verified technologies. |
| Downloadable CV / resume button | **Rejected** | Excluded to protect privacy and keep the university assignment within scope; the public GitHub profile is enough. |
| Project technology filter | **Rejected** | Unnecessary complexity because there are only five projects, which are already easy to scan at once. |

---

## 3. Final Recommendations (Only What Is Necessary)

No extra code features are needed. Before final submission and InfinityFree launch:
1. Complete the remaining manual checks in [06_testing.md](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/06_testing.md) (`375px`/`768px`/`1280px` layout check, keyboard `Tab` check, and clicking all project GitHub links).
2. Deploy to InfinityFree over **HTTPS** (`TC-18`) and record the live URL check.
3. Update the Teacher Supervision Checkpoint Log in [01_requirements.md](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/01_requirements.md) only when real teacher feedback is received.
