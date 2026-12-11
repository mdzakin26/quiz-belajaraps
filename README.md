# BelajarPas — Kuis Gaya Belajar

BelajarPas is a static educational web application in Bahasa Indonesia that helps learners reflect on their preferred study approach across **Visual**, **Auditori**, and **Kinestetik** learning preferences. Built purely with HTML5, CSS3, and Vanilla JavaScript following the provided Google Stitch design references, it requires no backend, database, authentication, external AI API, or build step.

---

## Features

- **Landing Page (`#landing-view`)**:
  - Sticky navigation bar with section links (`Tantangan`, `Cara Kerja`, `Gaya Belajar`, `FAQ`), responsive mobile menu drawer, and `Mulai Kuis` CTAs.
  - Hero section with illustration, primary `Mulai Kuis Gratis` CTA, and secondary `Lihat Cara Kerja` anchor.
  - Problem statement (`Pernah merasa sudah belajar lama tapi materi tetap sulit nyantol?`).
  - Product benefits (`Manfaat Mengenali Gaya Belajarmu`).
  - 3-step workflow (`Cara Kerja Kuis BelajarPas`).
  - Learning preference overview (`Visual`, `Auditori`, `Kinestetik`).
  - Interactive FAQ accordion with accessible `aria-expanded` toggles.
  - Bottom CTA banner and footer.
- **Interactive 8-Question Quiz (`#quiz-view`)**:
  - Exactly 8 questions in Bahasa Indonesia, each with 3 options mapped to `visual`, `auditori`, and `kinestetik`.
  - One-question-at-a-time presentation with step indicator (`Pertanyaan X dari 8`), completion percentage (`13%`–`100%`), and clickable 8-segment progress bar for reviewing answered questions.
  - Preserves selected answers across `Sebelumnya`, `Selanjutnya`, and `Kembali ke Kuis` navigation.
  - Blocks advancement when no option is selected and displays an inline validation alert.
- **User Information Form (`#lead-view`)**:
  - Collects required `Nama Lengkap` and `Alamat Email` after Question 8 before displaying results.
  - Validates non-empty name and valid email format (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`).
  - Strictly demonstration-only: data stays in memory for rendering the greeting on the result page and is never sent to any server, database, `localStorage`, `sessionStorage`, or analytics endpoint.
- **Personalized Result Page (`#result-view`)**:
  - Personalized greeting (`Halo, <Nama>! Ini profil gaya belajarmu:`), dominant or combined learning preference title, description, and matching SVG illustration.
  - Score distribution bars and percentages (`XX% (N/8)`) across all three categories plus strength tags.
  - At least 3 practical learning tips (3 tailored tips for a single dominant style, or 4 balanced tips labeled across both categories when tied).
  - Reflection disclaimer stating the quiz is a simple reflection tool rather than a scientific psychological assessment.
  - `Ulangi Kuis` and `Kembali ke Beranda` actions that reset all quiz state and in-memory profile data.
- **Simulated Tracking Preparation**:
  - `trackEvent(eventName)` logs only whitelisted event names (`PageView`, `ViewContent`, `QuizStart`, `QuizComplete`, `Lead`) to `console.log` without any Meta Pixel ID or personal information.

---

## Technologies

- **HTML5** (semantic landmarks, accessible forms, ARIA attributes)
- **CSS3** (CSS custom properties, Flexbox, CSS Grid, responsive media queries, `:focus-visible` states)
- **Vanilla JavaScript (ES6+)** (strictly client-side in-memory state, no external libraries or build tools)
- **SVG Assets** (custom lightweight vector illustrations in `assets/images/`)

---

## Folder Structure

```text
BelajarPas/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── images/
        ├── hero-illustration.svg
        ├── result-visual.svg
        ├── result-auditori.svg
        ├── result-kinestetik.svg
        └── result-combined.svg
```

---

## How to Run the Application

No build step or package installation is needed.

### Option 1: Open directly in a browser
1. Open `index.html` in any modern browser (Chrome, Edge, Firefox, or Safari).

### Option 2: Serve with a local static server (recommended)
From the project root (`BelajarPas/`), run any static server, for example with Node.js:

```powershell
npx --yes serve .
```

Or with Python (if installed):

```powershell
python -m http.server 8080
```

Then open the printed `http://localhost:...` URL in your browser.

---

## Scoring Logic

1. Answers are stored in an 8-element in-memory array (`state.answers`), one slot per question (`0` through `7`).
2. Whenever the user selects or changes an answer on a question, only that question's slot in `state.answers` is overwritten.
3. On submission, `calculateScores(answers)` initializes `{ visual: 0, auditori: 0, kinestetik: 0 }` and counts the final 8 entries directly, preventing duplicate scoring when users navigate backward and revise previous answers.
4. The sum of `visual + auditori + kinestetik` is always `8`.
5. `getDominantCategories(scores)` finds the maximum score across the three categories:
   - **Single winner**: Displays that category's profile (`Gaya Belajar Visual`, `Gaya Belajar Auditori`, or `Gaya Belajar Kinestetik`) and 3 practical tips.
   - **Tied highest scores** (e.g., `4` Visual / `4` Kinestetik / `0` Auditori): Displays a combined profile (`Kombinasi <Kategori 1> & <Kategori 2>`) with a combined illustration, combined strength tags, and 4 practical tips covering both tied categories.

---

## Testing Results

Automated end-to-end QA tests were executed against the final implementation using headless Google Chrome via Chrome DevTools Protocol (`node` + `http` static server) across desktop (`1280x900`), tablet (`768x1024`), and mobile (`375x812`) viewports:

- **Landing Page & Assets**: Verified 5 `Mulai Kuis` triggers, 4 FAQ accordion items (including toggle behavior), loaded SVG illustrations, and zero horizontal overflow on desktop, tablet, and mobile.
- **Quiz Navigation & Answer Preservation**: Confirmed advancing without an answer is blocked with the inline alert on Question 1 (`Sebelumnya` disabled), selecting and changing an answer on Question 1 preserves Question 2's selection, and clicking `Kembali ke Kuis` from the form returns to Question 8 with its answer preserved and editable without duplicate scoring.
- **Scoring & Result Scenarios**:
  - **Visual Dominant (`6/8` Visual, `1/8` Auditori, `1/8` Kinestetik)**: Rendered `Gaya Belajar Visual`, `75% (6/8)`, `13% (1/8)`, `13% (1/8)`, and 3 practical tips.
  - **Auditori Dominant (`8/8` Auditori)**: Rendered `Gaya Belajar Auditori`, `0% (0/8)`, `100% (8/8)`, `0% (0/8)`, and 3 practical tips.
  - **Kinestetik Dominant (`5/8` Kinestetik, `2/8` Visual, `1/8` Auditori)**: Rendered `Gaya Belajar Kinestetik`, `25% (2/8)`, `13% (1/8)`, `63% (5/8)`, and 3 practical tips.
  - **Tied Score (`4/8` Visual, `4/8` Kinestetik, `0/8` Auditori)**: Rendered `Preferensi Belajar Kombinasi` / `Kombinasi Visual & Kinestetik`, `50% (4/8)`, `0% (0/8)`, `50% (4/8)`, and 4 balanced practical tips.
- **Form Validation & Privacy**: Confirmed empty fields and invalid email formats block result rendering with field-specific errors, and verified `localStorage.length === 0`, `sessionStorage.length === 0`, and zero personal data in console output.
- **Tracking & Console Health**: Verified all 5 simulated event names (`PageView`, `ViewContent`, `QuizStart`, `QuizComplete`, `Lead`) were logged to the console with `0` runtime or console errors.

---

## Deployment Instructions

Because BelajarPas is a pure static site with relative asset paths, you can deploy the project folder directly to any static hosting provider:

- **GitHub Pages**: Push `index.html`, `style.css`, `script.js`, `README.md`, and `assets/` to a GitHub repository, then enable **Settings → Pages → Deploy from branch** (`main` / root `/`).
- **Netlify / Vercel / Cloudflare Pages**: Upload or connect the `BelajarPas` folder with **no build command** and publish directory set to `.` (root).
- **Static Web Server (Nginx / Apache / S3)**: Copy the root files and `assets/` directory preserving the relative folder structure and serve `index.html` as the default index document.
