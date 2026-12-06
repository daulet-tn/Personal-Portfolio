# Deployment and Launch

**Course:** Software Engineering — TSIS #01: Vibe-Coded Personal Website  
**Student:** Daulet Tanirberdi  
**Repository:** [Personal-Portfolio](https://github.com/daulet-tn/Personal-Portfolio)

---

## 1. Hosting Information

- **Hosting Provider:** InfinityFree (free static web hosting)
- **Web Root Folder:** `htdocs`
- **Website Type:** Static website (HTML, CSS, JavaScript only)
- **Backend / Database:** None

---

## 2. Deployment Steps

1. Created a free InfinityFree hosting account.
2. Opened the File Manager and went to the `htdocs` folder.
3. Uploaded `index.html`, the `css` folder, and the `js` folder to `htdocs`.
4. Opened the public website URL in a browser to check that the page loads.

---

## 3. Uploaded Files

```text
htdocs/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── translations.js
    └── main.js
```

---

## 4. Public Website URL

- **Live URL:** [https://daulet-portfolio.free.je](https://daulet-portfolio.free.je)

---

## 5. Deployment Testing Checklist

| Check | Status | Notes |
| :--- | :--- | :--- |
| Website opens at `https://daulet-portfolio.free.je` | **Passed** | Confirmed by student in Safari (screenshots saved). |
| HTTPS / SSL certificate works with no browser warning | **Passed** | Confirmed by student in Safari: opens via HTTPS with no warning. |
| CSS styles and JS scripts load on the live site | **Passed** | Confirmed by student in Safari. |
| EN / RU / KZ language switch works on the live site | **Passed (EN, KZ) / Pending (RU)** | EN and KZ confirmed in Safari (KZ screenshot saved); live RU check pending. |
| Light / Dark theme switch works on the live site | **Passed (Dark) / Pending (Light)** | Dark theme confirmed in Safari; live Light theme check pending. |
| Desktop (`1280px`) and mobile (`375px` / `393x852`) layouts work on the live site | **Passed (Mobile `393x852`) / Pending (Desktop)** | Mobile layout confirmed at `393 x 852` px in Safari (screenshot saved); desktop live check pending. |
| All public GitHub links open correctly | **Pending** | Needs manual live check. |

---

## 6. Known Limitations

- **Static Website:** There is no database, login system, or contact form. Visitors use the public GitHub link (`https://github.com/daulet-tn`).
- **Free Hosting:** InfinityFree may record standard technical server logs (such as IP addresses and access times) and has free-tier hosting limits.
- **Project Links:** Two projects (*Room Booking System* and *Machine Learning*) do not have public GitHub links, so only their names, descriptions, and technologies are shown.
- **Live Verification:** HTTPS, CSS/JS loading, EN/KZ display, Dark theme, and mobile (`393 x 852`) layout are confirmed on the live site. Live RU, Light theme, desktop (`1280px`), and GitHub link checks are still pending.

---

## 7. Final Project Summary

This project is a personal portfolio website for **Daulet Tanirberdi** (KBTU Information Systems, 2024–2028), built with plain HTML, CSS, and JavaScript. It includes a Bento-grid layout, Light and Dark themes, English, Russian, and Kazakh languages, five project cards with verified details, seven selected learning areas, and a clear privacy notice. All requirements, content, design, testing, AI review, and deployment documents are stored in `docs/`.
