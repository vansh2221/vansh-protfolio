# Deployment Guide — GitHub & Render Static Site

This portfolio is a zero-build static website (`HTML5`, `CSS3`, `Vanilla JS`) ready to deploy directly on **Render Static Sites** (free tier).

> **Important Note:** The target URL `https://vansh-portfolio.onrender.com` is your **desired** subdomain, **not** a confirmed assigned URL. Subdomain availability on `onrender.com` is checked by Render when you create the service. If `vansh-portfolio` is already taken by another Render user, Render will prompt you to choose a unique name (for example, `vansh-padole-portfolio` → `https://vansh-padole-portfolio.onrender.com`).

---

## 1. Pre-Deployment Checklist

Before pushing to GitHub, verify:

- [ ] `assets/resume.pdf` contains your final exported resume PDF (with the email and phone number you want public).
- [ ] `js/config.js` has your confirmed `owner.email` (`vanshpadole0@gmail.com` vs `vanshpadole430@gmail.com`).
- [ ] `js/config.js` has your LinkedIn URL (if ready) and real GitHub repository URLs for SafeRent, TradeConnect, and House Price Prediction.
- [ ] Optional: `contact.formEndpoint` in `js/config.js` points to your Formspree endpoint (otherwise the honest `mailto:` fallback works automatically).
- [ ] All asset paths use relative URLs (`css/style.css`, `js/script.js`, `assets/resume.pdf`, etc.) — no leading slashes or local `C:\` paths.

---

## 2. Upload to GitHub

1. Create a new empty repository on GitHub (e.g., `vansh-portfolio`) under your account: `https://github.com/vansh2221`.
   - Do **not** initialize with a README if you already have `README.md` locally.
2. Open a terminal inside the `Vansh-Portfolio/` folder and run:

```bash
git init
git add .
git commit -m "Initial commit: Vansh Padole developer portfolio"
git branch -M main
git remote add origin https://github.com/vansh2221/vansh-portfolio.git
git push -u origin main
```

*(If you don't have Git installed locally yet, you can install it from [git-scm.com](https://git-scm.com/) or upload the files directly via GitHub's web UI → **Add file → Upload files**, preserving the `css/`, `js/`, and `assets/` folders.)*

---

## 3. Deploy as a Render Static Site

1. Sign in to [Render](https://dashboard.render.com/) using your GitHub account.
2. Click **New +** → **Static Site**.
3. Select your `vansh-portfolio` repository and click **Connect**.
4. Configure the Static Site settings:
   - **Name:** `vansh-portfolio` *(this determines the requested URL `https://vansh-portfolio.onrender.com`; Render will tell you right away if it's available or ask for an alternate name)*
   - **Branch:** `main`
   - **Root Directory:** *(leave blank if `index.html` is at the repo root; set to `Vansh-Portfolio` if you pushed a parent folder)*
   - **Build Command:** *(leave blank — no build step required)*
   - **Publish Directory:** `.` *(current directory containing `index.html`)*
5. Click **Create Static Site**.
6. Wait ~30–60 seconds for Render to publish the site and verify your assigned URL (shown at the top of the service dashboard).

---

## 4. Post-Deployment Verification

Once live on Render, test:

- [ ] Landing page loads cleanly over HTTPS with zero console errors.
- [ ] Dark/light theme toggle persists across page refresh.
- [ ] SafeRent screenshot (`assets/images/saferent-landing.png`) renders properly.
- [ ] Clicking **Architecture & Details** opens modals for all three projects.
- [ ] **Download Resume** downloads a valid PDF (`assets/resume.pdf`) and **Open PDF in New Tab** opens it.
- [ ] Contact form validation, Copy Draft button, and Formspree/`mailto:` delivery work as expected.
- [ ] Mobile layout (375px–768px) and hamburger drawer work without horizontal scrolling.

---

## 5. Updating Your Site Later

Every `git push origin main` triggers an automatic Render redeploy:

```bash
git add .
git commit -m "Update resume and LinkedIn URL"
git push
```
