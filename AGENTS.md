# AGENTS.md — Project Rules and Guidelines

## 1. Project Overview
This repository contains the personal portfolio website for **Daulet Tanirberdi** (KBTU Information Systems, 2024–2028) for **Software Engineering — TSIS #01: Vibe-Coded Personal Website**.

## 2. Project Structure
- `index.html` — Semantic HTML5 page with UTF-8 encoding and `data-i18n` hooks
- `css/styles.css` — CSS custom properties (light/dark themes), Bento grid, responsive breakpoints, and animations
- `js/translations.js` — Translation dictionary (`en` complete; `ru` and `kk` prepared for Task 5)
- `js/main.js` — Theme detection/toggle, language switcher, mobile navigation, active section highlighting, and scroll reveal
- `docs/` — Requirements (`01_requirements.md`), Content/Privacy (`02_content_privacy.md`), Design (`03_software_design.md`), UML (`diagrams/*.mmd`), and Wireframes (`wireframes/*.svg`)

## 3. Useful Local Commands
- Start local server: `python3 -m http.server 8000`
- Check JS syntax: `node --check js/translations.js && node --check js/main.js`
- Check repository status: `git status`

## 4. Coding and Content Rules
1. **Plain Web Stack Only:** Use only HTML, CSS, and vanilla JavaScript. Do not add npm packages, React, Tailwind, databases, or login systems.
2. **Honesty & Accuracy:** Never invent personal facts, achievements, subjects, project descriptions, technologies, or GitHub links. Only add GitHub links when a real public repository exists.
3. **Privacy:** Never include phone numbers, home addresses, IIN/ID numbers, personal emails, downloadable CVs, or personal photos.
4. **Security & Accessibility:**
   - Use `textContent` (never `innerHTML` with dynamic data) and never use `eval()`.
   - Add `rel="noopener noreferrer"` to all `target="_blank"` external links.
   - Maintain at least `4.5:1` contrast in both light and dark themes.
   - Respect `prefers-reduced-motion: reduce`.
5. **Simplicity:** Keep code clean, readable, and easy for a university student to explain.

## 5. Acceptance Criteria (`docs/01_requirements.md`)
- `AC-01`: Hero shows Daulet Tanirberdi, KBTU Information Systems (2024–2028), and Backend Developer goal.
- `AC-02`: Switching EN / RU / KZ updates visible text, `<title>`, `<meta name="description">`, and `<html lang>` with UTF-8.
- `AC-03`: Light/dark theme toggle works and persists in `localStorage` (with system auto-detection on first visit).
- `AC-04` & `AC-05`: All 5 project cards render with animations, verified technologies, and real GitHub links only where available.
- `AC-06` & `AC-07`: Experience, achievements, hobbies, and selected learning areas match verified facts.
- `AC-08` & `AC-09`: Main GitHub link (`https://github.com/daulet-tn`) opens safely and privacy notice is visible.
- `AC-10`: Mobile layout (`375px`) works with zero horizontal overflow.
