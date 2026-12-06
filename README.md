# Personal Portfolio — Daulet Tanirberdi

Personal portfolio website for **Software Engineering — TSIS #01: Vibe-Coded Personal Website**.

## Overview

- **Student:** Daulet Tanirberdi (KBTU, Information Systems, 2024–2028)
- **Goal:** Aspiring Backend Developer
- **Tech Stack:** Plain HTML, CSS, and JavaScript (no frameworks, no database, no login)
- **Hosting Target:** InfinityFree (HTTPS static hosting)
- **GitHub:** [https://github.com/daulet-tn](https://github.com/daulet-tn)

## Features (Current Version — Task 4)

- Modern Bento-grid layout with CSS graphics and simple scroll/hover animations
- Automatic system theme detection (`prefers-color-scheme`) + manual Light/Dark theme switch (`localStorage`)
- Active section highlighting in the sticky navigation bar + mobile menu
- English (`en`) content complete; `data-i18n` structure prepared for Russian (`ru`) and Kazakh (`kk`) in Task 5
- Five project cards with verified technologies and public GitHub links only where available
- Selected KBTU learning areas and a short privacy notice

## Project Structure

```text
Personal-Portfolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── translations.js
│   └── main.js
├── docs/
│   ├── 01_requirements.md
│   ├── 02_content_privacy.md
│   ├── 03_software_design.md
│   ├── diagrams/
│   └── wireframes/
├── AGENTS.md
├── LICENSE
└── README.md
```

## How to Open Locally

### Option 1: Open Directly in Browser
1. Open the project folder on your computer.
2. Double-click `index.html` to open it in Chrome, Safari, or Firefox.

### Option 2: Run a Local Static Server (Recommended)
Run this command inside the project folder:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.
