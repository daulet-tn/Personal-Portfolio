# Requirements Baseline and Agile Plan

**Course:** Software Engineering — TSIS #01: Vibe-Coded Personal Website  
**Student:** Daulet Tanirberdi  
**Repository:** [Personal-Portfolio](https://github.com/daulet-tn/Personal-Portfolio)

---

## 1. Project Overview

This project is a personal portfolio website for Daulet Tanirberdi, a KBTU Information Systems student (2024–2028) who wants to become a Backend Developer. The website will show his education, work experience at Tele2/Altel, achievements, hobbies, and five software projects in a clean, creative, and modern way. It will be built with plain HTML, CSS, and JavaScript, support English, Kazakh, and Russian, and be hosted on InfinityFree without a database or login system.

---

## 2. Target Audience

- **University Teachers and Reviewers:** Evaluating the Software Engineering TSIS #01 assignment, documentation, and website quality.
- **Future Employers and Tech Recruiters:** Looking for junior or intern Backend Developer candidates and reviewing Daulet's background and projects.
- **Classmates and Peers:** Students and developers who want to view Daulet's projects or connect via GitHub.

---

## 3. User Goals

- **Learn about Daulet:** Quickly see his education (KBTU, Information Systems, 2024–2028; School No. 142), career goal (Backend Developer), work experience (customer service at Tele2/Altel for more than six months), achievements (city math olympiad, local swimming competition), and hobbies (swimming, watching movies).
- **Explore Projects:** View his five projects (Student Marketplace, Room Booking System, Machine Learning, Serpin tau, User Role Management System) with clear cards.
- **Read in Preferred Language:** Switch the website text between English, Kazakh, and Russian at any time.
- **Visit External Profile:** Open Daulet's GitHub profile (`https://github.com/daulet-tn`) easily.
- **Browse on Any Device:** Read and use the website comfortably on both mobile phones and desktop computers.

---

## 4. Project Scope

The website will be a static, single-page or simple multi-section portfolio site containing:
- A navigation bar with section links, a language switcher (EN / KZ / RU), and a simple light/dark theme switch.
- A Hero section introducing Daulet Tanirberdi and his goal to become a Backend Developer.
- An About Me section covering education, completed university subjects (learning portfolio, using only verified subjects), work experience, achievements, and hobbies.
- A Projects section displaying five interactive project cards with verified technology tags, simple animations, and a GitHub link only when a real public repository is available (no fake links or fake project details).
- A Contact / Links & Privacy section with a link to his GitHub profile (`https://github.com/daulet-tn`) and a short privacy statement, without exposing private personal data or downloadable CV files.
- Responsive layout for mobile and desktop screens.
- Deployment on InfinityFree static hosting over HTTPS.

---

## 5. Constraints

- **Technology Stack:** Must use only HTML, CSS, and JavaScript (no backend server, no database, no heavy frameworks).
- **No Authentication:** Must not include a login or registration system.
- **Hosting:** Must work on InfinityFree free static hosting.
- **Languages:** Must support English, Kazakh, and Russian.
- **Code Simplicity:** Code must be clean, simple, and easy for a student to read and understand.
- **Privacy and Honesty:** Must not include private personal information (such as home address, phone number, or ID numbers) and must not include false information about Daulet.

---

## 6. Risks

| Risk ID | Risk Description | Impact | Mitigation |
| :--- | :--- | :--- | :--- |
| R-01 | Missing or incomplete translations in Kazakh or Russian | Medium | Prepare a simple JSON/JS dictionary for all text keys and test every section in all three languages. |
| R-02 | Layout breaks on small mobile screens or wide desktops | High | Use responsive CSS (Flexbox/Grid and media queries) and test at mobile (375px) and desktop (1280px+) sizes. |
| R-03 | Animations feel slow or distracting on older devices | Low | Keep animations simple using CSS transitions and `prefers-reduced-motion` support. |
| R-04 | InfinityFree hosting limits or upload issues | Medium | Keep total file size small, use relative file paths, and test deployment early in Iteration 2. |
| R-05 | Accidentally adding private or unverified details | High | Review all text against the approved personal facts before publishing. |

---

## 7. Out of Scope

- Backend APIs, databases, or server-side rendering.
- User accounts, login, or admin panels.
- Contact forms that store messages in a database or send emails via a custom server.
- Blog or CMS (Content Management System).
- E-commerce, payment features, or user comments.
- Multi-page complex routing frameworks (e.g., React, Angular, Next.js).
- Downloadable CV or resume files.

---

## 8. Functional Requirements

| ID | Requirement | Test / Verification |
| :--- | :--- | :--- |
| **FR-01** | The website shall display a Hero section with Daulet Tanirberdi's name, his KBTU Information Systems (2024–2028) status, and his goal to become a Backend Developer. | Open the home page and verify that all listed items are visible in the Hero section. |
| **FR-02** | The website shall include a navigation bar with links to About, Projects, Experience/Achievements, and Links sections, and highlight the active section while scrolling. | Click each navigation link or scroll down the page and verify the active link updates and jumps to the matching section. |
| **FR-03** | The website shall provide a language switcher for English (EN), Kazakh (KZ), and Russian (RU), and update the page `<title>`, `<meta name="description">`, and `<html lang>` attribute (`en`, `kk`, `ru`) with UTF-8 encoding. | Click EN, KZ, and RU buttons and verify that all visible UI text, the browser tab `<title>`, meta description, and `<html lang>` attribute update cleanly with no broken characters. |
| **FR-04** | The website shall remember the user's selected language during the browser session (or via `localStorage`) so it does not reset on page reload. | Select Kazakh or Russian, reload the page, and verify the chosen language stays active. |
| **FR-05** | The website shall display an About Me section showing KBTU (2024–2028), School No. 142, and hobbies (swimming, watching movies). | Check the About Me section and verify all facts match the approved profile without extra false details. |
| **FR-06** | The website shall display Daulet's work experience (customer service at Tele2/Altel for more than six months) and achievements (city math olympiad, local swimming competition). | Check the Experience and Achievements area and verify all three items are accurately shown. |
| **FR-07** | The website shall display five project cards: Student Marketplace, Room Booking System, Machine Learning, Serpin tau, and User Role Management System. | Count the project cards on the page and verify all five titles are present. |
| **FR-08** | Each project card shall show a title, a short description, verified technology tags, a simple hover or reveal animation, and a GitHub repository link only if a real public repository is available. | Inspect all five project cards to verify only real tech tags and real descriptions are shown, no fake links exist, and hover/tap animation works. |
| **FR-09** | The website shall include a clickable link to Daulet's GitHub profile (`https://github.com/daulet-tn`) that opens safely in a new tab. | Click the GitHub link and verify it opens `https://github.com/daulet-tn` in a new tab (`rel="noopener noreferrer"`). |
| **FR-10** | On mobile screens, the navigation menu shall adapt into a mobile-friendly layout (such as a toggle menu or compact bar) so all links remain usable. | Resize the browser to 375px width and verify all navigation links, the language switcher, and the theme switch work without overlapping. |
| **FR-11** | The website shall automatically detect the user's system theme (`prefers-color-scheme`) on first visit, provide a simple dark and light theme switch, and remember the user's manual choice using `localStorage`. | Open the site with dark/light OS theme to verify auto-detection, then click the theme switch button, reload, and confirm the manual choice is saved. |
| **FR-12** | The website shall display a completed university subjects / learning portfolio section using only verified subjects provided by Daulet (no invented subject names). | Check the learning portfolio section and verify all listed subjects are real and translated in EN, KZ, and RU. |
| **FR-13** | The website shall display a short privacy statement in the footer or Links section confirming that no personal data is collected, tracked, or stored on a server. | Scroll to the footer/Links section and verify the privacy statement is visible and translated in all three languages. |

---

## 9. Non-Functional Requirements

| ID | Category | Requirement |
| :--- | :--- | :--- |
| **NFR-01** | **Responsiveness** | The layout shall adapt cleanly to mobile (375px), tablet (768px), and desktop (1280px+) screens with no horizontal scrolling. |
| **NFR-02** | **Usability** | A first-time visitor shall be able to find Daulet's background, projects, and language switcher within 5 seconds of landing on the page. |
| **NFR-03** | **Accessibility** | The website shall use semantic HTML (`header`, `main`, `section`, `footer`), keyboard-focusable controls, `alt` text on images, and a minimum text contrast ratio of 4.5:1 in both light and dark themes. |
| **NFR-04** | **Privacy** | The website shall not contain private personal data (no phone number, home address, birth date, government ID, or downloadable CV) and shall not use invasive tracking scripts. |
| **NFR-05** | **Security** | The live website shall be served over HTTPS on InfinityFree, all external links shall use `rel="noopener noreferrer"`, and the static site shall not use `eval()` or unsafe `innerHTML` with untrusted input. |
| **NFR-06** | **Performance** | The website shall load all core content in under 2 seconds on a standard broadband connection, with total page assets kept lightweight (under 2 MB). |
| **NFR-07** | **Maintainability** | HTML, CSS, and JavaScript shall be separated into clean, well-commented files (`index.html`, `styles.css`, `script.js`), and translations shall be stored in a clear data structure so text is easy to update. |

---

## 10. User Stories and Acceptance Criteria

### US-01: View Personal Profile and Career Goal
**As a** recruiter,  
**I want to** see Daulet's name, university, major, and career goal right at the top of the page,  
**So that** I can quickly understand who he is and what role he is aiming for.

- **AC-01:** **Given** I open the website on desktop or mobile,  
  **When** the page finishes loading,  
  **Then** I see "Daulet Tanirberdi", "KBTU — Information Systems (2024–2028)", and his goal to become a "Backend Developer".

### US-02: Switch Website Language and Theme
**As a** visitor,  
**I want to** switch the website language (English, Kazakh, Russian) and color theme (light or dark),  
**So that** I can read the content comfortably in my preferred language and visual mode.

- **AC-02:** **Given** the website is currently displayed in English,  
  **When** I click the "KZ" or "RU" language button,  
  **Then** all headings, navigation items, personal info, project card texts, page `<title>`, `<meta name="description">`, and `<html lang>` (`en`, `kk`, `ru`) update immediately with valid UTF-8 characters and without reloading the page.
- **AC-03:** **Given** I am viewing the website in light (or dark) mode,  
  **When** I click the theme switch button,  
  **Then** the website switches cleanly to dark (or light) mode and keeps my choice after reloading the page.

### US-03: Browse Project Cards with Real Details
**As a** teacher or employer,  
**I want to** view Daulet's five projects in structured cards with verified technology tags, simple animations, and real GitHub links where available,  
**So that** I can see what software and tools he has actually used.

- **AC-04:** **Given** I scroll to the Projects section,  
  **When** the section appears and I hover or focus on a card,  
  **Then** I see all five projects (Student Marketplace, Room Booking System, Machine Learning, Serpin tau, User Role Management System) and a smooth hover animation plays.
- **AC-05:** **Given** I look at any project card,  
  **When** I check its details,  
  **Then** only verified technologies and real information are shown; if a real public repository exists, its GitHub link opens in a new tab, and if not, no fake link is shown.

### US-04: Review Experience, Achievements, Subjects, and Hobbies
**As a** visitor,  
**I want to** read about Daulet's work experience, school background, completed university subjects, achievements, and hobbies,  
**So that** I get a complete and honest picture of him.

- **AC-06:** **Given** I navigate to the About / Experience section,  
  **When** I read the content,  
  **Then** I see School No. 142, customer service at Tele2/Altel (more than six months), city math olympiad, local swimming competition, and hobbies (swimming, watching movies), with no private or false details.
- **AC-07:** **Given** I view the learning portfolio / completed university subjects area,  
  **When** I read the listed subjects,  
  **Then** only real, verified KBTU subjects provided by Daulet are shown (no invented subject names).

### US-05: Visit GitHub Profile and Read Privacy Statement
**As a** technical reviewer,  
**I want to** click a GitHub link on the portfolio and read a short privacy statement,  
**So that** I can inspect Daulet's repositories and confirm the site does not collect personal data.

- **AC-08:** **Given** I am on the website,  
  **When** I click the main GitHub button or link,  
  **Then** `https://github.com/daulet-tn` opens in a new browser tab.
- **AC-09:** **Given** I scroll to the footer or Links section,  
  **When** I read the privacy statement,  
  **Then** I see a clear, short statement confirming that no personal data is collected or tracked.

### US-06: Use Website on a Mobile Phone
**As a** mobile user,  
**I want to** read and navigate the website on a small screen without zooming or sideways scrolling,  
**So that** I have a smooth experience on my phone.

- **AC-10:** **Given** I open the website on a 375px-wide mobile screen,  
  **When** I scroll through all sections and use the mobile menu, language switcher, and theme switch,  
  **Then** all text is readable, buttons are easy to tap, and there is no horizontal overflow.

---

## 11. Prioritized Product Backlog

| Priority | Backlog ID | Item | Related IDs |
| :--- | :--- | :--- | :--- |
| **High (P1)** | PB-01 | Create semantic HTML structure (with UTF-8, `<html lang>`, `<title>`, and `<meta>`) for Hero, About, Experience/Achievements, Learning Portfolio, Projects, and Links/Privacy | FR-01, FR-02, FR-03, FR-05, FR-06, FR-12, FR-13, NFR-03 |
| **High (P1)** | PB-02 | Implement modern CSS layout, color palette, typography, and responsive design (mobile + desktop) | FR-10, NFR-01, NFR-02 |
| **High (P1)** | PB-03 | Build five project cards (Student Marketplace, Room Booking System, Machine Learning, Serpin tau, User Role Management System) with verified tech tags, and GitHub links only where a real public repository exists | FR-07, FR-08, US-03 |
| **High (P1)** | PB-04 | Implement EN / KZ / RU language switcher (including translated `<title>`, `<meta>`, and `<html lang>`) with `localStorage` persistence | FR-03, FR-04, NFR-07, US-02 |
| **High (P1)** | PB-05 | Cross-browser/device testing and deployment to InfinityFree hosting over HTTPS | NFR-01, NFR-05, NFR-06, US-06 |
| **Medium (P2)** | PB-06 | Add completed university subjects / learning portfolio using only verified subjects | FR-12, US-04 |
| **Medium (P2)** | PB-07 | Implement simple dark and light theme switch using CSS variables and `localStorage` | FR-11, NFR-03, US-02 |
| **Medium (P2)** | PB-08 | Add simple, accessible CSS/JS animations (card hover, subtle scroll reveal, reduced-motion support) | FR-08, NFR-03, NFR-06 |
| **Medium (P2)** | PB-09 | Add safe external GitHub link, short privacy statement, and verify privacy/security rules (no CV or private data) | FR-09, FR-13, NFR-04, NFR-05, US-05 |

---

## 12. Agile Plan (Two Iterations)

### Iteration 1: Core Structure, Content, and Responsive Design
- **Goal:** Build a complete, clean, responsive static website with all approved personal content and project cards in English.
- **Tasks:**
  - Set up `index.html` (with `UTF-8`, `<html lang="en">`, `<title>`, and `<meta name="description">`), `styles.css`, and `script.js`.
  - Build the navigation bar, Hero section, About Me section, Learning Portfolio (verified subjects only), Experience & Achievements section, 5 Project Cards (with verified technology tags, and GitHub links only when a real public repository exists), main GitHub link, and short privacy statement.
  - Apply modern styling and responsive CSS for mobile (375px), tablet (768px), and desktop (1280px+).
  - Verify privacy (no private data or downloadable CV) and honesty (no false info or invented subjects).
- **Definition of Done (DoD):** All sections render cleanly on desktop and mobile with zero horizontal scroll, valid HTML, and readable code.

### Iteration 2: Multilingual Support, Theme Switch, Animations, Testing, and Deployment
- **Goal:** Add English, Kazakh, and Russian translations (including titles and metadata), a simple light/dark theme switch, simple animations, accessibility/HTTPS checks, and deploy to InfinityFree.
- **Tasks:**
  - Create the EN / KZ / RU translation object in JavaScript and connect the language switcher, `<html lang>`, `<title>`, `<meta name="description">`, and `localStorage`.
  - Add the simple light/dark theme toggle using CSS variables + `localStorage` and verify contrast in both themes.
  - Add simple hover and scroll-reveal animations (respecting `prefers-reduced-motion`).
  - Test all 13 Functional Requirements (`FR-01` to `FR-13`), 7 Non-Functional Requirements (`NFR-01` to `NFR-07`), and 10 Acceptance Criteria (`AC-01` to `AC-10`).
  - Upload files to InfinityFree and verify HTTPS and the live URL on desktop and mobile.
- **Definition of Done (DoD):** All three languages (including titles/metadata) and both themes work without missing text or contrast issues, animations run smoothly, all tests pass, and the live InfinityFree site works properly over HTTPS.

---

## 13. Teacher Supervision Checkpoint Log

| Checkpoint | Date | Milestone / Deliverable | Status | Teacher Feedback |
| :--- | :--- | :--- | :--- | :--- |
| Checkpoint 1 | TBD | Requirements approval (`docs/01_requirements.md`) | Pending Review | _No teacher feedback recorded yet._ |
| Checkpoint 2 | TBD | Design approval (layout, palette, and theme plan) | Not Started | _No teacher feedback recorded yet._ |
| Checkpoint 3 | TBD | Prototype review (Iteration 1 core website) | Not Started | _No teacher feedback recorded yet._ |
| Checkpoint 4 | TBD | Quality review (multilingual, accessibility, and testing checks) | Not Started | _No teacher feedback recorded yet._ |
| Checkpoint 5 | TBD | Launch review (live InfinityFree HTTPS deployment) | Not Started | _No teacher feedback recorded yet._ |
