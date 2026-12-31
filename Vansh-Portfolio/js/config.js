/**
 * Centralized Portfolio Configuration
 * -----------------------------------------------------------------
 * Update ONLY this file to configure your personal links, email
 * endpoint, LinkedIn URL, and project repository / live demo URLs.
 * Leave any optional URL as an empty string ("") until ready.
 */
window.PORTFOLIO_CONFIG = {
  owner: {
    name: "Vansh Padole",
    initials: "VP",
    title: "Python Backend Developer & AI/ML Enthusiast",
    location: "Nagpur, Maharashtra, India",
    // NOTE: Your prompt specifies vanshpadole0@gmail.com while your uploaded
    // resume screenshot shows vanshpadole430@gmail.com. Update below if needed.
    email: "vanshpadole430@gmail.com",
    education: {
      institution: "GH Raisoni Skill Tech University",
      degree: "Bachelor of Computer Applications (BCA)",
      period: "2024 – 2027",
      expectedGraduation: "2027",
      cgpa: "9.06 / 10"
    }
  },

  social: {
    github: "https://github.com/vansh2221",
    // Add your real LinkedIn profile URL here when ready, e.g.:
    // linkedin: "https://www.linkedin.com/in/your-handle"
    linkedin: ""
  },

  resume: {
    // Place your final exported PDF at assets/resume.pdf
    path: "assets/resume.pdf",
    downloadFilename: "Vansh_Padole_Resume.pdf"
  },

  contact: {
    // Optional: Paste your Formspree endpoint URL (e.g. "https://formspree.io/f/xxxxxxx")
    // to enable direct form submissions. When empty, the form uses an honest
    // mailto: fallback + one-click copy draft option.
    formEndpoint: ""
  },

  projects: {
    saferent: {
      id: "saferent",
      title: "SafeRent – Peer-to-Peer Rental Marketplace",
      repoUrl: "", // e.g. "https://github.com/vansh2221/SafeRent"
      liveUrl: ""  // Add real deployed URL when live
    },
    tradeconnect: {
      id: "tradeconnect",
      title: "TradeConnect – Social Paper Trading Platform",
      repoUrl: "", // e.g. "https://github.com/vansh2221/TradeConnect"
      liveUrl: ""  // Add real deployed URL when live
    },
    housePrice: {
      id: "housePrice",
      title: "House Price Prediction – Machine Learning",
      repoUrl: "", // e.g. "https://github.com/vansh2221/House-Price-Prediction"
      liveUrl: ""  // Add real deployed URL when live
    }
  },

  typingPhrases: [
    "Python Backend Developer & AI/ML Enthusiast",
    "FastAPI & REST API Builder",
    "Exploring TensorFlow, PyTorch & Scikit-learn",
    "BCA Student · GH Raisoni, Nagpur"
  ]
};
