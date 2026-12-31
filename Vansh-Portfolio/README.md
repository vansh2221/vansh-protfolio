# Vansh Padole — Digital Portfolio

A modern, responsive personal developer portfolio built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **Lucide Icons**, and **Google Fonts** for showcasing Python Backend Development and AI/ML projects.

> **Status:** Built locally and ready for GitHub upload & Render Static Site deployment. **Not yet deployed.**

## Features

- **Dark & Light Theme** — Premium dark theme by default with a persistent light mode toggle saved to `localStorage`.
- **Pink & Purple Glassmorphism Aesthetic** — Subtle animated gradient background orbs, crisp translucent cards, and reduced-motion accessibility support (`prefers-reduced-motion`).
- **Sticky Navigation & Mobile Drawer** — Smooth scrolling, scroll progress indicator, active section highlighting, and accessible mobile hamburger menu.
- **Custom VP Initials Avatar** — Animated layered monogram centerpiece with floating stack chips and a compact `profile.py` terminal card (no random human stock photo).
- **Grounded Project Showcases** — Detailed cards & interactive **Architecture & Details** modals for:
  1. **SafeRent – Peer-to-Peer Rental Marketplace** (includes real landing page screenshot, 9 FastAPI route groups, 7 SQLAlchemy models, Razorpay HMAC-SHA256 verification)
  2. **TradeConnect – Social Paper Trading Platform** (includes custom UI preview, 13 FastAPI API modules, ₹10,00,000 virtual capital, technical indicators, candlestick patterns, WebSocket chat)
  3. **House Price Prediction – Machine Learning** (regression pipeline overview without fabricated metrics)
- **Interactive Skills Filter** — Filterable categories across Programming, Backend, AI/ML, Frontend, Database, and Tools (no invented proficiency percentages).
- **Education & Verified Credentials** — BCA at GH Raisoni Skill Tech University (2024–2027, CGPA 8.88/10), Jio Cloud Machine Learning (Basic), and 3rd Position in TechnoQuest 2024.
- **Working Resume Section** — Structured web preview, real `assets/resume.pdf` download, PDF existence verification, and a helpful inline error alert if the PDF is missing.
- **Functional Contact Form** — Client-side validation, one-click Copy Email / Copy Draft buttons, optional Formspree HTTP delivery, and an honest `mailto:` fallback (never shows fake "sent" confirmations).
- **Centralized Configuration** — Update links, email, LinkedIn, Formspree endpoint, and project repo/demo URLs in a single file: `js/config.js`.

## Project Structure

```text
Vansh-Portfolio/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── config.js
│   └── script.js
├── assets/
│   ├── images/
│   │   └── saferent-landing.png
│   ├── icons/
│   │   └── favicon.svg
│   └── resume.pdf
├── README.md
└── DEPLOYMENT.md
```

## Run Locally

Because the site verifies `assets/resume.pdf` via `fetch()` (and loads modern assets cleanly), serve it over a local HTTP server instead of double-clicking `index.html`:

```bash
cd Vansh-Portfolio
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

Alternative with Node.js:

```bash
npx serve .
```

## Items to Configure Before Publishing

Open [`js/config.js`](js/config.js) and review:

1. **Email Verification** — Your prompt listed `vanshpadole0@gmail.com`, while your uploaded resume screenshot showed `vanshpadole430@gmail.com`. Confirm which email address you want displayed and update `owner.email` if needed.
2. **LinkedIn URL** — Replace `social.linkedin: ""` with your real profile URL (e.g. `"https://www.linkedin.com/in/your-handle"`).
3. **Project GitHub Repository URLs** — Fill in `projects.saferent.repoUrl`, `projects.tradeconnect.repoUrl`, and `projects.housePrice.repoUrl` once pushed to GitHub.
4. **Live Demo URLs** — Add real deployed URLs to `liveUrl` (buttons stay hidden automatically while empty).
5. **Final Resume PDF** — Replace the starter `assets/resume.pdf` with your original exported PDF (the starter omits your redacted phone number).
6. **Direct Contact Form (Optional)** — Create a free form at [Formspree](https://formspree.io/) and paste its endpoint into `contact.formEndpoint`. Until then, the form transparently opens a `mailto:` draft.

## Deployment

See [`DEPLOYMENT.md`](DEPLOYMENT.md) for step-by-step GitHub upload and Render Static Site deployment instructions.
