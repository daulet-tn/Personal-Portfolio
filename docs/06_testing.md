# Testing, Security, and Quality Report

**Course:** Software Engineering — TSIS #01: Vibe-Coded Personal Website  
**Student:** Daulet Tanirberdi  
**Repository:** [Personal-Portfolio](https://github.com/daulet-tn/Personal-Portfolio)  
**References:** [01_requirements.md](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/01_requirements.md) · [02_content_privacy.md](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/02_content_privacy.md) · [03_software_design.md](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/03_software_design.md) · [05_multilingual.md](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/05_multilingual.md)

---

## 1. Requirements Traceability Table (Acceptance Criteria → Test Cases)

| Acceptance Criterion | Related Requirement(s) | Test Case ID(s) | Current Result |
| :--- | :--- | :--- | :--- |
| **AC-01:** Hero shows name, KBTU Info Systems (2024–2028), and Backend Developer goal | `FR-01` | `TC-01` | Pending Manual Test |
| **AC-02:** EN / RU / KZ switch updates text, `<title>`, `<meta>`, `<html lang>` with UTF-8 | `FR-03`, `NFR-07` | `TC-04`, `TC-05` | Passed (Automated + Manual Safari) |
| **AC-03:** Light/dark theme switch + `localStorage` persistence + OS auto-detection | `FR-11`, `NFR-03` | `TC-07`, `TC-08` | Passed (`TC-08` Manual Safari) / Pending (`TC-07` OS Auto-Detection) |
| **AC-04:** All 5 project cards render with smooth hover/reveal animations | `FR-07`, `FR-08` | `TC-09` | Pending Manual Test |
| **AC-05:** Verified tech tags + real GitHub links only where public repo exists | `FR-08`, `NFR-05` | `TC-10`, `TC-15` | Passed (Static Link Check) / Pending Manual Test (Click) |
| **AC-06:** School No. 142, Tele2/Altel (6+ mo), olympiad, swimming, movies shown accurately | `FR-05`, `FR-06` | `TC-11` | Pending Manual Test |
| **AC-07:** Selected learning areas show only verified KBTU subjects | `FR-12` | `TC-11` | Pending Manual Test |
| **AC-08:** Main GitHub link (`https://github.com/daulet-tn`) opens safely in a new tab | `FR-09`, `NFR-05` | `TC-12`, `TC-15` | Passed (Static `rel` Check) / Pending Manual Test (Click) |
| **AC-09:** Short privacy statement is visible in footer/Links section | `FR-13`, `NFR-04` | `TC-12`, `TC-15` | Passed (Static Privacy Check) / Pending Manual Test (Visual) |
| **AC-10:** Mobile (`375px`) works with readable text, tap targets, and zero horizontal overflow | `FR-10`, `NFR-01` | `TC-13` | Passed (Safari Mobile Menu & Live `393x852`) / Pending (`768px`, `1280px`) |

---

## 2. Test Cases (`TC-01` to `TC-18`)

| Test ID | Related Req / AC | Test Description | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | `FR-01`, `AC-01` | Open `index.html` and check Hero section | Shows "Daulet Tanirberdi", "KBTU • Information Systems (2024–2028)", and "Aspiring Backend Developer". | Not yet tested in a live browser. | **Pending Manual Test** |
| **TC-02** | `FR-02` | Click each header navigation link (`About`, `Experience`, `Learning`, `Projects`, `Contact`) | Page scrolls smoothly to each matching section. | Not yet tested in a live browser. | **Pending Manual Test** |
| **TC-03** | `FR-02` | Scroll through the page and observe active link highlighting | The navigation link for the visible section receives the `.active` style, including `Contact` at the bottom of the page. | User confirmed bug before fix (`Projects` stayed highlighted at bottom). Fixed with a bottom-of-page scroll check in `js/main.js`. Node DOM mock passed (`projects active: false`, `contact active: true`), and user manually re-tested in Safari and confirmed `Contact` highlights at the bottom (before/after screenshots saved). | **Passed** |
| **TC-04** | `FR-03`, `AC-02` | Switch language between **EN**, **RU**, and **KZ** | All `58` keys, `<title>`, `<meta name="description">`, and `<html lang>` (`en`, `ru`, `kk`) update with UTF-8. | Node parity check passed (`58` keys in `en`, `ru`, `kk`, `0` missing/unused, UTF-8 present). User manually confirmed EN, RU, and KZ switching in Safari. | **Passed** |
| **TC-05** | `FR-04` | Select `RU` or `KZ`, reload the page, and check active language | Selected language remains active via `localStorage` (`portfolio_lang`). | User manually confirmed language persistence after reload in Safari. | **Passed** |
| **TC-06** | `NFR-07` | Run `js/main.js` when `localStorage` throws an error (private browsing) | Site loads with default `"en"` and `"light"` without crashing. | Node DOM mock with throwing `localStorage` ran cleanly with exit code `0`. | **Passed (Automated)** |
| **TC-07** | `FR-11`, `AC-03` | First visit with OS dark/light mode (`prefers-color-scheme`) | Website matches OS theme automatically when no `portfolio_theme` is saved. | Not yet tested in a live browser. | **Pending Manual Test** |
| **TC-08** | `FR-11`, `AC-03` | Click theme toggle button and reload page | Switches between `light` and `dark`, updates `aria-pressed`, and saves choice. | Node DOM mock passed (`data-theme: dark`, `aria-pressed: true`). User manually confirmed theme persistence after reload in Safari. | **Passed** |
| **TC-09** | `FR-07`, `AC-04` | Scroll to Projects and hover/focus each of the 5 cards | All 5 projects render; smooth hover lift and scroll-reveal animations play (or disable under `prefers-reduced-motion`). | Not yet tested in a live browser. | **Pending Manual Test** |
| **TC-10** | `FR-08`, `AC-05` | Inspect project tech tags and GitHub links | Verified tech tags shown; links appear only on *Student Marketplace*, *Serpin tau*, and *User Role Management System*. | Static HTML check confirmed 3 project repo links + 2 main profile links (`5` total `target="_blank"` links). | **Passed (Static)** / **Pending Manual Test (Click)** |
| **TC-11** | `FR-05`, `FR-06`, `FR-12`, `AC-06`, `AC-07` | Review About, Experience, Achievements, and Learning Portfolio | Shows School No. 142, Tele2/Altel (6+ mo), Math Olympiad, Swimming Competition, hobbies, and 7 learning areas. | Not yet tested in a live browser. | **Pending Manual Test** |
| **TC-12** | `FR-09`, `FR-13`, `AC-08`, `AC-09` | Click main GitHub link and read footer privacy notice | Opens `https://github.com/daulet-tn` in a new tab; privacy notice is visible and translated. | Not yet tested in a live browser. | **Pending Manual Test** |
| **TC-13** | `FR-10`, `NFR-01`, `AC-10` | Test responsive layout at `375px` (mobile), `768px` (tablet), and `1280px` (desktop) in EN, RU, and KZ, plus mobile menu | Zero horizontal overflow, readable text, and working mobile hamburger menu. | User confirmed mobile menu in Safari and live mobile layout at `393 x 852` px (`Passed`, screenshot saved). Tablet (`768px`) and desktop (`1280px`) checks remain pending. | **Passed (Mobile)** / **Pending Manual Test (`768px`, `1280px`)** |
| **TC-14** | `NFR-03` | Test keyboard navigation (`Tab`, `Enter`, `Escape`) and color contrast (`>= 4.5:1`) | All controls are reachable via `Tab`, `Escape` closes mobile menu, focus outlines are visible, contrast >= 4.5:1. | Not yet tested in a live browser / contrast tool. | **Pending Manual Test** |
| **TC-15** | `NFR-04`, `NFR-05` | Static security and privacy scan of HTML, CSS, and JS | `0` missing `rel="noopener noreferrer"`, no `eval()`, no `innerHTML`, no secrets, no `mailto:`/`tel:`/CV. | Automated Node scan: `5` `target="_blank"` links, `0` missing `noopener noreferrer`, `usesEval: false`, `usesInnerHTML: false`, `hasSecrets: false`, `hasMailto: false`, `hasTel: false`. | **Passed (Automated)** |
| **TC-16** | `NFR-06` | Check total file weight and JS syntax | Core assets under `2 MB` and zero JS syntax errors. | `node --check` passed (`0` errors). Total core size: `51,577 bytes` (`50.37 KB`): `index.html` (`16.2 KB`), `styles.css` (`13.3 KB`), `translations.js` (`16.1 KB`), `main.js` (`6.0 KB`). | **Passed (Automated)** |
| **TC-17** | `NFR-01`, `NFR-02` | Browser compatibility check (Chrome, Safari, Firefox) | Layout, CSS Grid, CSS variables, and JS work across major browsers. | Not yet tested across browsers. | **Pending Manual Test** |
| **TC-18** | `NFR-05` | Verify HTTPS on live InfinityFree deployment | Site loads over `https://` with valid SSL and no mixed-content warnings. | User manually confirmed in Safari that `https://daulet-portfolio.free.je` opens via HTTPS with no browser warning, CSS/JS load, EN/KZ and Dark theme display correctly (screenshots saved). | **Passed** |

---

## 3. Not Applicable Tests (No Contact Form or Login System)

Per `docs/01_requirements.md` (Section 5 & Section 7), this website is a static portfolio with **no backend, no database, no contact form, and no login system**:
- **Contact Form Tests (e.g., form validation, spam protection, email delivery):** **Not Applicable (N/A)** — contact is handled only via the public GitHub link (`https://github.com/daulet-tn`).
- **Authentication / Login Tests (e.g., password hashing, session cookies, role access):** **Not Applicable (N/A)** — there are no user accounts or admin panels.

---

## 4. Security, Privacy, and Performance Summary

- **Security (`NFR-05`):** Automated scan confirmed all `5` external `target="_blank"` links use `rel="noopener noreferrer"`, and there is no `eval()`, no `innerHTML`, and no API keys, tokens, or passwords in the codebase.
- **Privacy (`NFR-04`):** Automated scan confirmed no `mailto:`, `tel:`, phone numbers, addresses, IINs, or downloadable CV files exist. `localStorage` stores only `portfolio_lang` and `portfolio_theme`.
- **Performance (`NFR-06`):** Total size of the four core website files is **`50.37 KB`** (`51,577 bytes`) with zero external CSS/JS libraries, well below the `2 MB` limit.

---

## 5. HTTPS Requirements for Future InfinityFree Deployment

- InfinityFree provides free SSL certificates (e.g., Let's Encrypt / ZeroSSL) or Cloudflare SSL for custom/free subdomains.
- Before final launch (**Checkpoint 5: Launch review**), enable SSL in the InfinityFree control panel and force `http://` → `https://` redirects so visitors never see a "Not Secure" browser warning.
- Because the site uses relative paths (`css/styles.css`, `js/translations.js`, `js/main.js`) and HTTPS links (`https://github.com/...`), there are no mixed-content issues.

---

## 6. GitHub Backup Status

- Checked with `git remote -v`, `git status -s`, and `git log -n 3 --oneline`:
  - Remote `origin` points to `https://github.com/daulet-tn/Personal-Portfolio.git`.
  - Working tree before creating `docs/06_testing.md` was clean, and `HEAD` (`1ba477f`) matched `origin/main` (`Complete multilingual support and accessibility improvements`).
  - All website files (`index.html`, `css/styles.css`, `js/translations.js`, `js/main.js`) and `docs/01`–`05` are backed up on GitHub. `docs/06_testing.md` is local until committed and pushed.

---

## 7. Bugs / Potential Problems Found and Fix Status

1. **No-JS Visibility Issue (`.reveal` in `css/styles.css`) — FIXED:**
   - **Problem:** Elements with `.reveal` started at `opacity: 0; transform: translateY(14px);`, so sections stayed invisible if JavaScript was disabled or failed to load.
   - **Fix:** Scoped the hidden initial state to `.js-ready .reveal` in `css/styles.css` and added `document.documentElement.classList.add("js-ready")` inside `js/main.js` only when `IntersectionObserver` is available.
   - **Verification:** Automated CSS check confirmed `.reveal` is only hidden under `.js-ready`, and Node DOM mock confirmed `js-ready` is added when `IntersectionObserver` exists.

2. **Bottom Section Highlighting (`#contact` in `js/main.js`) — FIXED:**
   - **Problem (Confirmed by User):** When scrolling to the bottom of the page, `Projects` stayed highlighted instead of `Contact`.
   - **Fix:** Added a shared `setActiveNav(sectionId)` helper and a passive `scroll` listener in `js/main.js` that highlights `Contact` when `window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2`.
   - **Verification:** `node --check js/main.js` passed (`0` errors). Node DOM mock confirmed scrolling to the bottom sets `projects active: false` and `contact active: true`. User manually verified in Safari that `Contact` now highlights at the bottom of the page (before and after screenshots saved).
