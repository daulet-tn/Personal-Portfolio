# Three-Language Experience (EN / RU / KZ)

**Course:** Software Engineering — TSIS #01: Vibe-Coded Personal Website  
**Student:** Daulet Tanirberdi  
**Files:** [index.html](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/index.html) · [js/translations.js](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/js/translations.js) · [js/main.js](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/js/main.js) · [css/styles.css](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/css/styles.css)

---

## 1. How the Language System Works

1. **Translation Dictionary (`js/translations.js`):**
   - Stores all website text in `window.PORTFOLIO_TRANSLATIONS` with three complete objects: `en` (English), `ru` (Russian), and `kk` (Kazakh).
   - Each language has 58 keys covering navigation links, headings, Hero text, About & Hobbies, Experience & Achievements, Selected Learning Areas, all 5 Project descriptions, public contact, privacy notice, page `<title>`, `<meta name="description">`, and accessibility `aria-label` strings.
2. **HTML Hooks (`index.html`):**
   - `<meta charset="UTF-8">` is set in `<head>` so Kazakh (`ә, і, ң, ғ, ү, ұ, қ, ө, һ`) and Russian Cyrillic characters display properly.
   - Visible text elements use `data-i18n="key"`.
   - Accessible controls (`nav`, language switcher, theme toggle, mobile menu button, technology lists) use `data-i18n-aria="key"`.
3. **Switching & Persistence (`js/main.js`):**
   - Clicking **EN**, **RU**, or **KZ** runs `applyLanguage(lang)`, which updates:
     - `document.documentElement.lang` (`"en"`, `"ru"`, or `"kk"`).
     - `document.title` and `<meta name="description">`.
     - Every `[data-i18n]` element using `textContent` (safe against XSS).
     - Every `[data-i18n-aria]` element's `aria-label`.
     - Button states (`active` class and `aria-pressed`).
   - The selected language is saved in `localStorage` under `portfolio_lang` (wrapped in `try/catch`) and restored on reload.
4. **Long-Text Fit & Theme Compatibility (`css/styles.css`):**
   - Cards (`.hero-card`, `.bento-card`, `.project-card`) use `min-width: 0`, and `.pill` uses `max-width: 100%; overflow-wrap: anywhere;` so long Russian and Kazakh words wrap cleanly on `375px` mobile screens without horizontal overflow.
   - Language switching only updates text and attributes, so Light and Dark themes (`data-theme`) stay independent and work together.

---

## 2. Checks Actually Performed

1. **JavaScript Syntax Check (`node --check`):**
   - Ran `node --check js/translations.js` and `node --check js/main.js` — both passed with exit code `0`.
2. **Translation Key Parity Check (`node` script):**
   - Parsed `index.html` for all `data-i18n` and `data-i18n-aria` attributes and compared them against `en`, `ru`, and `kk` in `js/translations.js`.
   - Result: `58` keys in `en`, `58` keys in `ru`, `58` keys in `kk`; `0` missing keys and `0` unused keys; `<meta charset="UTF-8">` confirmed present.
3. **Manual Browser Checks Still Needed:**
   - Visual check of long Russian and Kazakh text in a live browser at `375px` (mobile) and `1280px` (desktop), in both Light and Dark themes, and keyboard navigation (`Tab` / `Enter` / `Escape`).
