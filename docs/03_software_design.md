# Software Design and UML

**Course:** Software Engineering — TSIS #01: Vibe-Coded Personal Website  
**Student:** Daulet Tanirberdi  
**Repository:** [Personal-Portfolio](https://github.com/daulet-tn/Personal-Portfolio)  
**References:** [01_requirements.md](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/01_requirements.md) · [02_content_privacy.md](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/02_content_privacy.md)

---

## 1. Sitemap

The website uses a single-page layout with clear sections so visitors can jump to any part or scroll smoothly from top to bottom.

```text
Personal Portfolio (index.html)
├── Top Navigation Bar (Brand, Section Links, EN/RU/KZ Switcher, Theme Toggle, Mobile Menu)
├── #hero — Hero Section (Name, KBTU Info Systems 2024–2028, Backend Developer Goal, CSS Graphic)
├── #about — About & Hobbies Card (KBTU, School No. 142, Swimming, Watching Movies)
├── #experience — Experience & Achievements Card (Tele2/Altel 6+ months, Math Olympiad, Swimming Competition)
├── #learning — Selected Learning Areas Card (7 KBTU subjects / learning areas)
├── #projects — Projects Grid (5 Project Cards with verified tech tags & real GitHub links where available)
└── #contact — Contact & Footer (Public GitHub Profile Link + Short Privacy Statement)
```

---

## 2. Desktop Wireframe

- **Visual Wireframe File:** [desktop.svg](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/wireframes/desktop.svg)

On desktop (`1280px+`), the design uses a modern **Bento-grid** style instead of a plain vertical resume:
- A sticky top bar holds the brand name, section links, language buttons (`EN | RU | KZ`), and theme button.
- The Hero card spans the full width with text on the left and a clean CSS abstract graphic on the right.
- Three Bento cards (**About & Hobbies**, **Experience & Achievements**, **Selected Learning Areas**) sit side-by-side in a 3-column grid.
- The **Projects** section uses a balanced 3+2 card grid with hover lift animations, technology pills, and GitHub links only for projects that have a real public repository.
- The footer shows the GitHub link and short privacy notice.

---

## 3. Mobile Wireframe

- **Visual Wireframe File:** [mobile.svg](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/wireframes/mobile.svg)

On mobile (`375px`), all grids stack into a single vertical column with `16px` gaps and zero horizontal scrolling:
- The top bar keeps the brand name, compact `EN | RU | KZ` switcher, theme button, and a hamburger menu button (`≡`) that opens the section links.
- Buttons are at least `44px` tall or wide enough for easy tapping.
- All Bento cards and the 5 project cards stack cleanly from top to bottom.

---

## 4. Use Case Diagram

- **Editable Mermaid File:** [use_case.mmd](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/diagrams/use_case.mmd)

```mermaid
flowchart LR
  Visitor(["Visitor / Recruiter / Teacher"])
  MobileUser(["Mobile Visitor"])

  subgraph Portfolio["Personal Portfolio Website (Static Web App)"]
    UC1(["UC-01: View Hero & Career Goal"])
    UC2(["UC-02: Switch Language (EN / RU / KZ)"])
    UC3(["UC-03: Switch Light / Dark Theme"])
    UC4(["UC-04: Read About, Experience & Achievements"])
    UC5(["UC-05: View Selected Learning Areas"])
    UC6(["UC-06: Browse 5 Project Cards & Tech Tags"])
    UC7(["UC-07: Open Verified GitHub Links"])
    UC8(["UC-08: Read Privacy Notice"])
    UC9(["UC-09: Use Mobile Navigation Menu"])
  end

  Visitor --> UC1
  Visitor --> UC2
  Visitor --> UC3
  Visitor --> UC4
  Visitor --> UC5
  Visitor --> UC6
  Visitor --> UC7
  Visitor --> UC8

  MobileUser --> UC9
  MobileUser -.-> Visitor
```

---

## 5. Component Diagram

- **Editable Mermaid File:** [component.mmd](file:///Users/daulet/Documents/GitHub/Personal-Portfolio/docs/diagrams/component.mmd)

```mermaid
flowchart TD
  Browser["Web Browser (Desktop / Mobile)"]

  subgraph StaticSite["Static Website (InfinityFree HTTPS)"]
    HTML["index.html\nSemantic Sections & data-i18n"]
    CSS["css/styles.css\nBento Grid, Themes & Animations"]
    MainJS["js/main.js\nNavigation, Theme & Scroll Reveal"]
    I18nJS["js/translations.js\nEN / RU / KZ Text & Metadata"]
  end

  Storage[("Browser localStorage\nlang, theme")]
  GitHub["External: GitHub\nProfile & Verified Project Repos"]

  Browser -->|Loads| HTML
  HTML -->|Applies| CSS
  HTML -->|Runs| MainJS
  MainJS -->|Reads| I18nJS
  MainJS <-->|Saves / Reads| Storage
  HTML -->|Opens safely in new tab| GitHub
```

---

## 6. Website Architecture and File Structure

The website uses a simple static client-side architecture with plain HTML, CSS, and JavaScript. No build step, database, or server code is needed, so it uploads directly to InfinityFree.

```text
Personal-Portfolio/
├── index.html             # Semantic HTML structure, UTF-8, data-i18n attributes
├── css/
│   └── styles.css         # CSS variables (light/dark), Bento grid, responsive rules, animations
├── js/
│   ├── translations.js    # EN / RU / KZ dictionary for UI, projects, learning areas, metadata
│   └── main.js            # Language switcher, theme toggle, mobile menu, scroll reveal
├── docs/
│   ├── 01_requirements.md
│   ├── 02_content_privacy.md
│   ├── 03_software_design.md
│   ├── diagrams/
│   │   ├── use_case.mmd
│   │   └── component.mmd
│   └── wireframes/
│       ├── desktop.svg
│       └── mobile.svg
├── LICENSE
└── README.md
```

---

## 7. Navigation System

- **Sticky Header:** The `<header>` stays at the top of the screen so visitors can jump between `#about`, `#experience`, `#learning`, `#projects`, and `#contact` at any time.
- **Active Section Highlighting:** Using `IntersectionObserver`, the navbar highlights the link matching the section currently in view.
- **Smooth Scrolling:** CSS `scroll-behavior: smooth` (disabled if `prefers-reduced-motion: reduce` is active) moves smoothly to each section.
- **Mobile Menu:** Below `768px` width, the horizontal links collapse into a simple hamburger button (`aria-expanded`, `aria-controls`). Clicking a link or pressing `Escape` closes the menu.
- **Keyboard Support:** All links and buttons are native `<a href>` and `<button>` elements with visible `:focus-visible` outlines.

---

## 8. Language Switching System

- **Supported Languages:** English (`en`), Russian (`ru`), and Kazakh (`kk`).
- **How It Works:**
  1. HTML elements that need translation have a `data-i18n="key"` attribute.
  2. `js/translations.js` stores a clean JavaScript object with `en`, `ru`, and `kk` keys.
  3. When the user clicks **EN**, **RU**, or **KZ**, `js/main.js` updates:
     - All `data-i18n` elements using `textContent` (safe against XSS; no `innerHTML`).
     - `document.documentElement.lang` (`en`, `ru`, or `kk`).
     - `document.title` and `<meta name="description">`.
     - The active button state (`aria-pressed="true"`).
- **Encoding:** `<meta charset="UTF-8">` guarantees Kazakh (`ә, і, ң, ғ, ү, ұ, қ, ө, һ`) and Russian Cyrillic characters display properly.

---

## 9. Light and Dark Theme System

- **CSS Variables:** `css/styles.css` defines color tokens in `:root` for Light Mode (default) and overrides them under `[data-theme="dark"]` for Dark Mode.
- **System Theme Auto-Detection:** On a visitor's first visit (when no saved theme exists in `localStorage`), `js/main.js` checks `window.matchMedia("(prefers-color-scheme: dark)")` and applies the matching theme automatically.
- **Contrast:** Both themes use high-contrast text and background pairs (at least `4.5:1` ratio) to meet `NFR-03`.
- **Toggle Button:** A single button in the header switches `data-theme` on `<html>` and updates its icon and `aria-pressed` label.

---

## 10. Data Storage Using `localStorage`

The website uses browser `localStorage` only for two non-personal UI preferences:

| Key | Allowed Values | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `portfolio_lang` | `"en"`, `"ru"`, `"kk"` | `"en"` | Remembers the visitor's chosen language across reloads. |
| `portfolio_theme` | `"light"`, `"dark"` | `"light"` | Remembers the visitor's chosen color theme across reloads. |

- **Safe Fallback:** Reads and writes are wrapped in `try { ... } catch (e) {}` so the site still works if a browser blocks `localStorage` in private mode.
- **Privacy:** No personal information, tracking IDs, or cookies are stored.

---

## 11. Design Decisions (Advantages & Disadvantages)

### Decision 1: Bento-Grid Card Layout vs. Traditional Vertical Resume
- **Choice:** Use a modern Bento-grid layout for personal info and a 3+2 card grid for projects.
- **Advantages:** Looks creative and modern, groups information into scannable cards, and adapts easily from 3 columns on desktop to 1 column on mobile using CSS Grid.
- **Disadvantages:** Requires careful CSS grid sizing so cards of different text lengths align neatly across English, Russian, and Kazakh.

### Decision 2: JavaScript Translation Object (`translations.js`) vs. Fetching External JSON Files
- **Choice:** Store all EN/RU/KZ strings in a plain JavaScript file (`js/translations.js`).
- **Advantages:** Works even when opening `index.html` locally without a server (`file://`), loads instantly with zero extra HTTP requests, and is very easy for a student to read and edit.
- **Disadvantages:** All three languages load on initial page load (though the text size is tiny, well under 20 KB).

### Decision 3: Inline SVG Icons & CSS Graphics vs. External Icon Libraries / Photos
- **Choice:** Use custom CSS graphics and simple inline SVG icons instead of external icon CDNs or personal photos.
- **Advantages:** Faster page load, zero broken external assets, full control over light/dark theme colors (`currentColor`), and no copyright or photo-privacy issues.
- **Disadvantages:** Less personal visual warmth than a real portrait photo, and each new icon must be added as clean SVG markup.

---

## 12. Reused Components and License Information

| Component / Asset | Source | License | Notes |
| :--- | :--- | :--- | :--- |
| HTML / CSS / JS Architecture | Custom-written for this project | Repository `LICENSE` | Plain web standards; no frameworks (no React/Bootstrap). |
| Typography | System UI font stack (`system-ui, -apple-system, sans-serif`) or optional Google Fonts (`Inter`) | System built-in / SIL Open Font License (OFL) if Google Fonts is used | System fonts need zero network requests; if `Inter` is linked, OFL allows free use. |
| Inline SVG Icons | Custom simple SVGs (theme sun/moon, GitHub icon, external link arrow) | Repository `LICENSE` / MIT | No third-party icon pack required. |
| CSS Scroll Reveal | Native browser `IntersectionObserver` API | Web Standard (no library) | Respects `prefers-reduced-motion: reduce`. |
