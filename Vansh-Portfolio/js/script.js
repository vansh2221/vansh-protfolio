/**
 * Vansh Padole — Portfolio Interactive Logic
 * Pure Vanilla JavaScript · Zero unnecessary dependencies
 */
(function () {
  "use strict";

  const CONFIG = window.PORTFOLIO_CONFIG || {
    owner: {
      name: "Vansh Padole",
      email: "vanshpadole0@gmail.com"
    },
    social: {
      github: "https://github.com/vansh2221",
      linkedin: ""
    },
    resume: {
      path: "assets/resume.pdf",
      downloadFilename: "Vansh_Padole_Resume.pdf"
    },
    contact: {
      formEndpoint: ""
    },
    projects: {},
    typingPhrases: ["Python Backend Developer & AI/ML Enthusiast"]
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------------------------------
   * Verified Project Details (Grounded directly in actual project source code)
   * -------------------------------------------------------------------------- */
  const PROJECT_DETAILS = {
    saferent: {
      eyebrow: "Case Study 01 · Backend & Full-Stack",
      title: "SafeRent – Peer-to-Peer Rental Marketplace",
      overview:
        "A peer-to-peer equipment and goods rental marketplace engineered for college campuses and local communities. Every account can seamlessly act as both a Product Owner (lender) and Renter (borrower), backed by a dedicated Admin role for dispute arbitration.",
      flow: [
        "HTML5 / CSS3 / Vanilla JS",
        "FastAPI REST API",
        "JWT + Bcrypt Auth",
        "SQLAlchemy ORM",
        "SQLite / PostgreSQL",
        "Razorpay HMAC-SHA256"
      ],
      modules: [
        "auth_routes — Registration, login & JWT",
        "user_routes — Profile & dashboard stats",
        "product_routes — CRUD, search, filters & uploads",
        "rental_routes — Date validation & overlap check",
        "payment_routes — Razorpay orders, verify & webhook",
        "dispute_routes — Evidence & freeze workflow",
        "review_routes — Gated 1–5 star ratings",
        "message_routes — Direct peer messaging",
        "admin_routes — Dispute arbitration & analytics"
      ],
      models: [
        "User (RBAC, is_admin)",
        "Product (category, deposit, availability)",
        "Rental (terms snapshot, consent_timestamp, return_notes)",
        "Payment (gateway_order_id, signature, status)",
        "Dispute (reason, resolution_notes, admin_id)",
        "Review (unique per rental + reviewer)",
        "Message (sender, receiver, optional product)"
      ],
      highlights: [
        "Server-authoritative fee & refundable security deposit calculation to prevent client-side tampering.",
        "Double-booking overlap prevention across active and confirmed rental windows.",
        "Cryptographic HMAC-SHA256 signature verification with idempotency checks and test-mode simulation.",
        "Timestamped bilateral digital rental agreements formatted for print/PDF archiving.",
        "Owner-confirmed return logging with automated overdue detection and status restoration.",
        "Pytest suite organized across 7 test modules covering auth, products, rentals, payments, returns, reviews, disputes, and dashboard stats."
      ],
      stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "JWT", "Razorpay", "HTML5", "CSS3", "JavaScript", "Pytest"],
      disclaimer:
        "Repository and live deployment links are configurable in js/config.js. Until a specific repo URL is added, the GitHub button links to github.com/vansh2221."
    },

    tradeconnect: {
      eyebrow: "Case Study 02 · FinTech Simulation & WebSockets",
      title: "TradeConnect – Social Paper Trading Platform",
      overview:
        "A full-stack educational social paper trading platform built for Indian equities (NSE/BSE). New users receive ₹10,00,000 in virtual starting capital to simulate trading with real-time market data, interactive candlestick charts, technical indicators, social features, and a lightweight rule-based educational assistant.",
      flow: [
        "React 19 + Vite + Tailwind v4",
        "TradingView lightweight-charts",
        "FastAPI + WebSockets",
        "Services (Indicators & Patterns)",
        "SQLAlchemy 2.0",
        "SQLite + yfinance"
      ],
      modules: [
        "auth & users — JWT auth, profiles & reset tokens",
        "market — Quotes, NIFTY 50 symbols & watchlists",
        "trading & portfolio — BUY/SELL engine, P&L & ledger",
        "social & friends — Posts, likes, comments & requests",
        "chat (WebSockets) — Real-time 1:1 direct messaging",
        "groups & strategies — Discussion rooms & playbooks",
        "leaderboard & notifications — Paper rankings & alerts",
        "chatbot — Rule-based educational trading assistant"
      ],
      models: [
        "User & PasswordResetToken",
        "Portfolio, Holding, Order & Transaction",
        "Watchlist & WatchlistItem",
        "Post, PostLike, Comment & Follow",
        "Friendship",
        "Conversation, ConversationParticipant & Message",
        "Group, GroupMember & GroupPost",
        "Strategy, StrategyLike, StrategyComment & StrategySave",
        "Notification"
      ],
      highlights: [
        "Simulated ₹10,00,000 INR virtual balance with cash checks, quantity validation, weighted average buy price, and realized P&L tracking.",
        "IndicatorService computes SMA20/50, EMA9/21, RSI14, MACD, Bollinger Bands, and Volume MA20 using Pandas & NumPy.",
        "CandlestickPatternDetector identifies Doji, Hammer, Shooting Star, Bullish/Bearish Marubozu, Engulfing, and Morning/Evening Star formations.",
        "MarketCalendar configured for Indian Standard Time (IST 09:15 AM – 03:30 PM, Mon–Fri) and NSE/BSE holiday schedules.",
        "19 React frontend pages including Markets, StockDetail, Portfolio, Orders, SocialFeed, Messages, Groups, Strategies, Leaderboard, and Assistant."
      ],
      stack: ["Python", "FastAPI", "React 19", "Vite", "Tailwind CSS v4", "SQLAlchemy", "SQLite", "JWT", "WebSockets", "Yahoo Finance", "Pandas", "NumPy"],
      disclaimer:
        "Educational Simulation Notice: TradeConnect is strictly a paper trading platform with NO real-money trading, brokerage execution, deposits, or withdrawals."
    },

    housePrice: {
      eyebrow: "Case Study 03 · Machine Learning",
      title: "House Price Prediction – Machine Learning",
      overview:
        "A machine learning project focused on predicting residential house prices from property-related features using supervised regression techniques. Built to strengthen practical skills in Python data workflows and regression modeling.",
      flow: [
        "Raw Property Dataset",
        "Pandas Data Cleaning",
        "NumPy Feature Prep",
        "Scikit-learn Regression",
        "Model Evaluation"
      ],
      modules: [
        "Data loading & inspection with Pandas",
        "Numerical array handling & preprocessing with NumPy",
        "Supervised regression training using Scikit-learn",
        "Prediction generation & evaluation workflow"
      ],
      models: [
        "Supervised Regression (Scikit-learn)"
      ],
      highlights: [
        "Focused on practical end-to-end regression workflow rather than black-box claims.",
        "No unverified accuracy metrics or dataset sources are fabricated here."
      ],
      stack: ["Python", "Pandas", "NumPy", "Scikit-learn"],
      disclaimer:
        "Note: Specific source files, dataset details, and evaluation metrics (e.g., R² / RMSE) are intentionally left unspecified until the repository is linked in js/config.js."
    }
  };

  /* --------------------------------------------------------------------------
   * Utilities
   * -------------------------------------------------------------------------- */
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function showToast(message, type = "info", duration = 4200) {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    const iconName = type === "success" ? "check-circle-2" : type === "error" ? "alert-circle" : "info";
    toast.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i><span></span>`;
    toast.querySelector("span").textContent = message;

    container.appendChild(toast);
    refreshIcons();

    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
      window.setTimeout(() => toast.remove(), 260);
    }, duration);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } finally {
      ta.remove();
    }
    return ok;
  }

  /* --------------------------------------------------------------------------
   * Theme Toggle (Persistent Dark / Light)
   * -------------------------------------------------------------------------- */
  function initTheme() {
    const btn = document.getElementById("themeToggle");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      try {
        localStorage.setItem("vp-portfolio-theme", theme);
      } catch (_) {
        /* ignore storage errors */
      }
      if (btn) {
        btn.setAttribute(
          "aria-label",
          theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        );
      }
      if (metaTheme) {
        metaTheme.setAttribute("content", theme === "dark" ? "#09090f" : "#f6f4fb");
      }
    }

    const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(current);

    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        if (!prefersReducedMotion) {
          document.documentElement.classList.add("theme-transitioning");
          window.setTimeout(() => {
            document.documentElement.classList.remove("theme-transitioning");
          }, 360);
        }
        applyTheme(next);
      });
    }
  }

  /* --------------------------------------------------------------------------
   * Sticky Header, Scroll Progress & Back-to-Top
   * -------------------------------------------------------------------------- */
  function initScrollChrome() {
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");

    function onScroll() {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      if (header) header.classList.toggle("scrolled", scrollY > 18);
      if (progress) progress.style.width = `${pct}%`;
      if (backToTop) backToTop.classList.toggle("visible", scrollY > 420);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
   * Active Section Highlighting
   * -------------------------------------------------------------------------- */
  function initActiveNav() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const desktopNav = document.getElementById("desktopNav");
    const indicator = document.getElementById("navIndicator");
    const desktopLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section], .mobile-nav-link[data-section]"));

    if (!sections.length || !navLinks.length) return;

    function moveIndicator(activeLink) {
      if (!desktopNav || !indicator || !activeLink) return;
      const navRect = desktopNav.getBoundingClientRect();
      if (navRect.width === 0) return;
      const linkRect = activeLink.getBoundingClientRect();
      const pad = 13;
      const width = Math.max(18, linkRect.width - pad * 2);
      const offsetX = linkRect.left - navRect.left + pad;
      indicator.style.width = `${width}px`;
      indicator.style.transform = `translateX(${offsetX}px)`;
      indicator.classList.add("ready");
    }

    function setActive(id) {
      let activeDesktopLink = null;
      navLinks.forEach((link) => {
        const active = link.dataset.section === id;
        link.classList.toggle("active", active);
        if (active) {
          link.setAttribute("aria-current", "page");
          if (link.classList.contains("nav-link")) activeDesktopLink = link;
        } else {
          link.removeAttribute("aria-current");
        }
      });
      moveIndicator(activeDesktopLink);
    }

    // Initialize underline under current active item
    const initialActive = desktopLinks.find((l) => l.classList.contains("active")) || desktopLinks[0];
    window.requestAnimationFrame(() => moveIndicator(initialActive));
    window.addEventListener("resize", () => {
      const current = desktopLinks.find((l) => l.classList.contains("active")) || desktopLinks[0];
      moveIndicator(current);
    }, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const current = desktopLinks.find((l) => l.classList.contains("active")) || desktopLinks[0];
        moveIndicator(current);
      });
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            setActive(visible[0].target.id);
          }
        },
        {
          rootMargin: "-28% 0px -55% 0px",
          threshold: [0.1, 0.35, 0.6]
        }
      );

      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* --------------------------------------------------------------------------
   * Mobile Hamburger Drawer
   * -------------------------------------------------------------------------- */
  function initMobileDrawer() {
    const hamburger = document.getElementById("hamburgerBtn");
    const drawer = document.getElementById("mobileDrawer");
    const backdrop = document.getElementById("mobileBackdrop");
    const closeBtn = document.getElementById("closeDrawerBtn");

    if (!hamburger || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      hamburger.setAttribute("aria-expanded", "true");
      backdrop.hidden = false;
      document.body.classList.add("drawer-open");
    }

    function closeDrawer() {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      hamburger.setAttribute("aria-expanded", "false");
      backdrop.hidden = true;
      document.body.classList.remove("drawer-open");
    }

    hamburger.addEventListener("click", () => {
      if (drawer.classList.contains("open")) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    drawer.querySelectorAll("a, .js-download-resume").forEach((el) => {
      el.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        closeDrawer();
      }
    });
  }

  /* --------------------------------------------------------------------------
   * Typing Animation (Respects prefers-reduced-motion)
   * -------------------------------------------------------------------------- */
  function initTypingEffect() {
    const target = document.getElementById("typingText");
    const phrases = Array.isArray(CONFIG.typingPhrases) && CONFIG.typingPhrases.length
      ? CONFIG.typingPhrases
      : ["Python Backend Developer & AI/ML Enthusiast"];

    if (!target) return;
    if (prefersReducedMotion) {
      target.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = false;

    function tick() {
      const current = phrases[phraseIndex];

      if (!isDeleting) {
        charIndex += 1;
        target.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          isDeleting = true;
          window.setTimeout(tick, 2200);
          return;
        }
        window.setTimeout(tick, 55);
      } else {
        charIndex -= 1;
        target.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(tick, 380);
          return;
        }
        window.setTimeout(tick, 28);
      }
    }

    // Start smoothly after displaying the full initial title briefly
    window.setTimeout(() => {
      isDeleting = true;
      tick();
    }, 2400);
  }

  /* --------------------------------------------------------------------------
   * Scroll Reveal Animations
   * -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
   * Skills Category Filter
   * -------------------------------------------------------------------------- */
  function initSkillsFilter() {
    const buttons = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
    const cards = Array.from(document.querySelectorAll(".skill-card[data-category]"));

    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });

        cards.forEach((card) => {
          const show = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("hidden-card", !show);
          if (show) {
            card.classList.add("is-visible");
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
   * Config Wiring (Email, LinkedIn Placeholder, Project Links)
   * -------------------------------------------------------------------------- */
  function applyConfig() {
    const email = (CONFIG.owner && CONFIG.owner.email) || "vanshpadole0@gmail.com";
    document.querySelectorAll(".js-email-text").forEach((el) => {
      el.textContent = email;
    });
    document.querySelectorAll(".js-email-link").forEach((el) => {
      el.setAttribute("href", `mailto:${email}`);
    });

    const linkedinUrl = (CONFIG.social && CONFIG.social.linkedin || "").trim();
    const linkedinDisplay = document.getElementById("linkedinDisplay");

    if (linkedinUrl && linkedinDisplay) {
      linkedinDisplay.textContent = linkedinUrl.replace(/^https?:\/\/(www\.)?/, "");
    }

    document.querySelectorAll(".js-linkedin-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (linkedinUrl) {
          window.open(linkedinUrl, "_blank", "noopener,noreferrer");
        } else {
          showToast(
            "LinkedIn URL is not configured yet. Add your profile URL in js/config.js → social.linkedin.",
            "info",
            5200
          );
        }
      });
    });

    // Wire project repo / live demo buttons strictly where real URLs exist
    const projects = CONFIG.projects || {};
    document.querySelectorAll(".js-project-repo").forEach((link) => {
      const key = link.dataset.project;
      const cfg = projects[key];
      const repoUrl = cfg && cfg.repoUrl ? cfg.repoUrl.trim() : "";

      if (repoUrl) {
        link.href = repoUrl;
        link.hidden = false;
      } else {
        link.hidden = true;
      }
    });

    document.querySelectorAll(".js-project-live").forEach((link) => {
      const key = link.dataset.project;
      const cfg = projects[key];
      const liveUrl = cfg && cfg.liveUrl ? cfg.liveUrl.trim() : "";
      if (liveUrl) {
        link.href = liveUrl;
        link.hidden = false;
      } else {
        link.hidden = true;
      }
    });

    document.querySelectorAll(".js-project-pending").forEach((badge) => {
      const key = badge.dataset.project;
      const cfg = projects[key];
      const hasRepo = Boolean(cfg && cfg.repoUrl && cfg.repoUrl.trim());
      const hasLive = Boolean(cfg && cfg.liveUrl && cfg.liveUrl.trim());
      badge.hidden = hasRepo || hasLive;
    });

    // Update contact form delivery hint if Formspree endpoint is configured
    const hint = document.getElementById("formDeliveryHint");
    if (hint && CONFIG.contact && CONFIG.contact.formEndpoint && CONFIG.contact.formEndpoint.trim()) {
      hint.innerHTML = `<i data-lucide="shield-check"></i><span>Direct form delivery is enabled via your configured endpoint.</span>`;
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* --------------------------------------------------------------------------
   * Project Architecture Modal
   * -------------------------------------------------------------------------- */
  function initProjectModal() {
    const overlay = document.getElementById("projectModal");
    const eyebrow = document.getElementById("modalEyebrow");
    const title = document.getElementById("modalTitle");
    const body = document.getElementById("modalBody");
    const closeBtn = document.getElementById("closeModalBtn");

    if (!overlay || !eyebrow || !title || !body) return;

    function openModal(key) {
      const data = PROJECT_DETAILS[key];
      if (!data) return;

      const cfg = (CONFIG.projects && CONFIG.projects[key]) || {};
      const repoUrl = (cfg.repoUrl || "").trim() || (CONFIG.social.github || "https://github.com/vansh2221");
      const liveUrl = (cfg.liveUrl || "").trim();

      eyebrow.textContent = data.eyebrow;
      title.textContent = data.title;

      const flowHtml = data.flow
        .map((node, idx) =>
          `<span class="arch-node">${escapeHtml(node)}</span>${idx < data.flow.length - 1 ? '<span class="arch-arrow" aria-hidden="true">→</span>' : ""}`
        )
        .join("");

      const modulesHtml = data.modules.map((m) => `<li>${escapeHtml(m)}</li>`).join("");
      const modelsHtml = data.models.map((m) => `<li>${escapeHtml(m)}</li>`).join("");
      const highlightsHtml = data.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
      const stackHtml = data.stack.map((s) => `<span class="tech-badge">${escapeHtml(s)}</span>`).join("");

      body.innerHTML = `
        <div class="modal-section">
          <h4>Overview</h4>
          <p>${escapeHtml(data.overview)}</p>
        </div>
        <div class="modal-section">
          <h4>System Flow &amp; Architecture</h4>
          <div class="arch-flow">${flowHtml}</div>
        </div>
        <div class="modal-grid">
          <div class="modal-info-box">
            <h5>Modules &amp; Routes</h5>
            <ul>${modulesHtml}</ul>
          </div>
          <div class="modal-info-box">
            <h5>Data Layer / Models</h5>
            <ul>${modelsHtml}</ul>
          </div>
        </div>
        <div class="modal-section">
          <h4>Key Technical Highlights</h4>
          <ul class="project-highlights">${highlightsHtml.replace(/<li>/g, '<li><i data-lucide="check-circle-2"></i><span>').replace(/<\/li>/g, '</span></li>')}</ul>
        </div>
        <div class="modal-section">
          <h4>Technology Stack</h4>
          <div class="modal-pill-list">${stackHtml}</div>
        </div>
        <div class="modal-disclaimer">${escapeHtml(data.disclaimer)}</div>
        <div class="modal-footer-actions">
          <a href="${escapeAttr(repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            <i data-lucide="github"></i>
            <span>${cfg.repoUrl ? "Open GitHub Repository" : "Visit GitHub Profile"}</span>
          </a>
          ${liveUrl ? `<a href="${escapeAttr(liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm"><i data-lucide="external-link"></i><span>Live Demo</span></a>` : ""}
        </div>
      `;

      overlay.hidden = false;
      document.body.classList.add("modal-open");
      refreshIcons();
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      overlay.hidden = true;
      document.body.classList.remove("modal-open");
    }

    document.querySelectorAll(".js-open-project").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.project));
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !overlay.hidden) {
        closeModal();
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  /* --------------------------------------------------------------------------
   * Resume Download (Verifies real PDF exists; helpful error if missing)
   * -------------------------------------------------------------------------- */
  function initResumeDownload() {
    const resumePath = (CONFIG.resume && CONFIG.resume.path) || "assets/resume.pdf";
    const filename = (CONFIG.resume && CONFIG.resume.downloadFilename) || "Vansh_Padole_Resume.pdf";
    const statusBox = document.getElementById("resumeStatus");

    function setResumeStatus(msg, isError) {
      if (!statusBox) return;
      statusBox.hidden = false;
      statusBox.className = `resume-status ${isError ? "status-error" : "status-ok"}`;
      statusBox.textContent = msg;
    }

    async function verifyResumeExists() {
      if (window.location.protocol === "file:") {
        // Browsers block fetch() on file://; allow native anchor download fallback
        return { ok: true, localFileProtocol: true };
      }
      try {
        const res = await fetch(resumePath, { method: "HEAD", cache: "no-store" });
        if (!res.ok) {
          return { ok: false, reason: `HTTP ${res.status}` };
        }
        return { ok: true, localFileProtocol: false };
      } catch (err) {
        return { ok: false, reason: "Network or missing file" };
      }
    }

    async function handleDownload() {
      const check = await verifyResumeExists();
      if (!check.ok) {
        const msg = `Resume PDF not found at "${resumePath}". Please place your resume file at Vansh-Portfolio/${resumePath} and try again.`;
        setResumeStatus(msg, true);
        showToast(msg, "error", 6000);
        return;
      }

      const link = document.createElement("a");
      link.href = resumePath;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();

      setResumeStatus(`Downloading ${filename}...`, false);
      showToast(`Started downloading ${filename}.`, "success", 3200);
    }

    document.querySelectorAll(".js-download-resume").forEach((btn) => {
      btn.addEventListener("click", handleDownload);
    });

    document.querySelectorAll(".js-view-resume").forEach((link) => {
      link.setAttribute("href", resumePath);
      link.addEventListener("click", async (e) => {
        if (window.location.protocol === "file:") return;
        const check = await verifyResumeExists();
        if (!check.ok) {
          e.preventDefault();
          const msg = `Resume PDF is currently missing at "${resumePath}". Add your resume.pdf to view it online.`;
          setResumeStatus(msg, true);
          showToast(msg, "error", 5500);
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
   * Contact Form (Real Validation + Formspree OR Honest mailto: Fallback)
   * -------------------------------------------------------------------------- */
  function initContact() {
    const form = document.getElementById("contactForm");
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    const copyDraftBtn = document.getElementById("copyDraftBtn");
    const feedback = document.getElementById("formFeedback");
    const submitBtn = document.getElementById("submitContactBtn");
    const ownerEmail = (CONFIG.owner && CONFIG.owner.email) || "vanshpadole0@gmail.com";

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", async () => {
        try {
          const ok = await copyToClipboard(ownerEmail);
          showToast(ok ? `Copied ${ownerEmail}` : "Unable to copy email automatically.", ok ? "success" : "error");
        } catch (_) {
          showToast(`Email: ${ownerEmail}`, "info");
        }
      });
    }

    if (!form) return;

    const fields = {
      fullName: document.getElementById("fullName"),
      email: document.getElementById("email"),
      subject: document.getElementById("subject"),
      message: document.getElementById("message")
    };

    const errors = {
      fullName: document.getElementById("fullNameError"),
      email: document.getElementById("emailError"),
      subject: document.getElementById("subjectError"),
      message: document.getElementById("messageError")
    };

    function setError(key, msg) {
      if (errors[key]) errors[key].textContent = msg;
      if (fields[key]) {
        if (msg) {
          fields[key].setAttribute("aria-invalid", "true");
        } else {
          fields[key].removeAttribute("aria-invalid");
        }
      }
    }

    function setFeedback(text, kind) {
      if (!feedback) return;
      feedback.hidden = false;
      feedback.className = `form-feedback ${kind}`;
      feedback.textContent = text;
    }

    function validate() {
      let valid = true;
      const name = fields.fullName.value.trim();
      const email = fields.email.value.trim();
      const subject = fields.subject.value.trim();
      const message = fields.message.value.trim();

      if (name.length < 2) {
        setError("fullName", "Please enter your full name (at least 2 characters).");
        valid = false;
      } else {
        setError("fullName", "");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(email)) {
        setError("email", "Please enter a valid email address.");
        valid = false;
      } else {
        setError("email", "");
      }

      if (subject.length < 3) {
        setError("subject", "Please enter a short subject (at least 3 characters).");
        valid = false;
      } else {
        setError("subject", "");
      }

      if (message.length < 10) {
        setError("message", "Please enter a message of at least 10 characters.");
        valid = false;
      } else {
        setError("message", "");
      }

      return { valid, name, email, subject, message };
    }

    Object.keys(fields).forEach((key) => {
      fields[key].addEventListener("input", () => {
        if (errors[key] && errors[key].textContent) {
          validate();
        }
      });
    });

    function buildDraft(data) {
      return `To: ${ownerEmail}\nSubject: ${data.subject}\n\nFrom: ${data.name} (${data.email})\n\n${data.message}`;
    }

    if (copyDraftBtn) {
      copyDraftBtn.addEventListener("click", async () => {
        const result = validate();
        if (!result.valid) {
          setFeedback("Please fix the highlighted fields before copying your draft.", "error");
          return;
        }
        try {
          const ok = await copyToClipboard(buildDraft(result));
          if (ok) {
            setFeedback("Draft copied to clipboard! Paste it into your preferred email app to send.", "info");
            showToast("Message draft copied to clipboard.", "success");
          } else {
            showToast("Could not access clipboard.", "error");
          }
        } catch (_) {
          showToast("Could not access clipboard.", "error");
        }
      });
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const result = validate();

      if (!result.valid) {
        setFeedback("Please fix the highlighted errors above.", "error");
        return;
      }

      const endpoint = (CONFIG.contact && CONFIG.contact.formEndpoint || "").trim();

      if (endpoint) {
        // Real HTTP delivery when user configures Formspree / compatible endpoint
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.querySelector("span").textContent = "Sending...";
        }
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              name: result.name,
              email: result.email,
              subject: result.subject,
              message: result.message
            })
          });

          if (!res.ok) {
            throw new Error(`Server returned HTTP ${res.status}`);
          }

          form.reset();
          setFeedback("Message submitted successfully via the configured email service. Thank you for reaching out!", "success");
          showToast("Message sent successfully!", "success");
        } catch (err) {
          setFeedback(
            `Could not send via the configured endpoint (${err.message}). You can click "Copy Draft" or email ${ownerEmail} directly.`,
            "error"
          );
          showToast("Failed to send message via endpoint.", "error");
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.querySelector("span").textContent = "Send Message";
          }
        }
        return;
      }

      // Honest mailto: fallback (never shows a fake "Message sent!" success)
      const mailtoBody = `Hi Vansh,\n\n${result.message}\n\n—\n${result.name}\n${result.email}`;
      const mailtoUrl = `mailto:${encodeURIComponent(ownerEmail)}?subject=${encodeURIComponent(result.subject)}&body=${encodeURIComponent(mailtoBody)}`;

      setFeedback(
        `No web email service is configured, so your default email app is being opened with a pre-filled draft to ${ownerEmail}. Nothing has been sent yet until you press Send in your email client — or use "Copy Draft" above.`,
        "info"
      );
      showToast(`Opening email draft to ${ownerEmail}...`, "info", 4800);

      window.location.href = mailtoUrl;
    });
  }

  /* --------------------------------------------------------------------------
   * Initialize App
   * -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    refreshIcons();
    applyConfig();
    initTheme();
    initScrollChrome();
    initActiveNav();
    initMobileDrawer();
    initTypingEffect();
    initScrollReveal();
    initSkillsFilter();
    initProjectModal();
    initResumeDownload();
    initContact();
    refreshIcons();
  });
})();
