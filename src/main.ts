
import "./style.css";
import navyaroopLogo from "./assets/navyaroop-logo.png.jpeg";
import { getFooter } from "./components/Footer";
import "./chatbot";

interface Model {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
}

const models: Model[] = [
  {
    id: "01",
    title: "E-Waste Identification",
    description:
      "Identifying electronic waste and distinguishing it from normal waste using a hybrid deep learning model.",
    category: "Image Classification",
    icon: "⌕",
  },
  {
    id: "02",
    title: "E-Waste Classification",
    description:
      "Classifying identified electronic waste into different categories and subcategories.",
    category: "Category Classification",
    icon: "◈",
  },
  {
    id: "03",
    title: "Component Detection",
    description:
      "Detecting and locating individual electronic components in images and complex scrap scenes.",
    category: "Object Detection",
    icon: "⌗",
  },
  {
    id: "04",
    title: "Material Identification",
    description:
      "Identifying metals, plastics, valuable materials and potentially hazardous substances.",
    category: "Material Analysis",
    icon: "◇",
  },
  {
    id: "05",
    title: "Reusability Assessment",
    description:
      "Assessing electronic waste for reuse, repair, refurbishment and recycling possibilities.",
    category: "Intelligent Assessment",
    icon: "↻",
  },
  {
    id: "06",
    title: "Intelligent Segregation",
    description:
      "Supporting appropriate routing of waste towards recycling, refurbishment and treatment.",
    category: "Smart Segregation",
    icon: "⇢",
  },
];

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("Application root not found.");
}

app.innerHTML = `
  <!-- NAVIGATION -->
  <header class="navbar">
    <a href="#home" class="brand">
      <img
        src="${navyaroopLogo}"
        alt="NAVYAROOP Logo"
        class="navyaroop-logo"
      />
    </a>

    <nav class="nav-links">
      <a href="#home">Home</a>
      <a href="#research">Research</a>
      <a href="#models">AI Models</a>
      <a href="/academy.html">Academy</a>
      <a href="/about.html">About</a>
      <a href="/directors.html">Directors</a>
      <a href="/contact.html">Contact</a>
    </nav>

    <a href="/auth.html" class="nav-cta">
      Login / Register <span>↗</span>
    </a>

    <button
      class="mobile-menu"
      id="menu-toggle"
      aria-label="Toggle navigation"
      aria-expanded="false"
    >
      ☰
    </button>
  </header>

  <main>
    <!-- HERO SECTION -->
    <section class="hero" id="home">
      <div class="hero-content">

        <div class="eyebrow">
          <span class="pulse-dot"></span>
          AI-POWERED SUSTAINABLE INNOVATION
        </div>

        <h1>
          Rethinking<br />
          Electronic Waste.<br />
          <span>Redefining Its Worth.</span>
        </h1>

        <p class="hero-description">
          An intelligent AI-driven framework for electronic waste
          identification, classification, material analysis and
          sustainable resource recovery.
        </p>

        <div class="hero-buttons">
          <a href="#models" class="primary-button">
            Explore AI Models <span>↗</span>
          </a>

          <a href="#research" class="outline-button">
            Discover Our Research
          </a>
        </div>

        <div class="hero-metrics">
          <div class="metric">
            <h3>06</h3>
            <p>AI Modules</p>
          </div>

          <div class="metric-divider"></div>

          <div class="metric">
            <h3>AI + ML</h3>
            <p>Research Driven</p>
          </div>

          <div class="metric-divider"></div>

          <div class="metric">
            <h3>360°</h3>
            <p>Management Approach</p>
          </div>
        </div>
      </div>

      <!-- HERO VISUAL -->
      <div class="hero-visual">
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>

        <div class="visual-panel">
          <div class="panel-header">
            <span>INTELLIGENT WASTE ANALYSIS</span>
            <span class="panel-status">● RESEARCH</span>
          </div>

          <div class="recycle-symbol">♻</div>

          <div class="panel-footer">
            <div>
              <span>THE FUTURE OF WASTE MANAGEMENT</span>
              <h3>AI Waste Intelligence</h3>
            </div>
            <span class="panel-arrow">↗</span>
          </div>
        </div>

        <div class="floating-card floating-top">
          <span class="floating-icon">✦</span>
          <div>
            <strong>Smart Identification</strong>
            <small>AI-based analysis</small>
          </div>
        </div>

        <div class="floating-card floating-bottom">
          <span class="floating-icon">♧</span>
          <div>
            <strong>Sustainable Recovery</strong>
            <small>Intelligent processing</small>
          </div>
        </div>
      </div>
    </section>

    <!-- INTRODUCTION -->
    <section class="intro-section" id="research">
      <div class="section-heading">
        <span class="section-label">01 / RESEARCH OVERVIEW</span>

        <h2>
          Making E-Waste Management
          <span>Intelligent.</span>
        </h2>

        <p>
          Moving beyond conventional waste identification towards
          an integrated AI-based system that understands,
          analyses and supports the sustainable management
          of electronic waste.
        </p>
      </div>

      <div class="intro-grid">
        <article class="intro-card">
          <div class="intro-icon">⌕</div>
          <span>01 — IDENTIFY</span>
          <h3>Intelligent Identification</h3>
          <p>
            Distinguishing electronic waste from normal waste
            using deep learning-based image analysis.
          </p>
        </article>

        <article class="intro-card">
          <div class="intro-icon">◈</div>
          <span>02 — UNDERSTAND</span>
          <h3>Advanced Analysis</h3>
          <p>
            Understanding waste categories, components,
            materials and their potential value.
          </p>
        </article>

        <article class="intro-card">
          <div class="intro-icon">♻</div>
          <span>03 — RECOVER</span>
          <h3>Sustainable Recovery</h3>
          <p>
            Supporting reuse, refurbishment, recycling
            and appropriate waste treatment decisions.
          </p>
        </article>
      </div>
    </section>

    <!-- AI MODELS -->
    <section class="models-section" id="models">
      <div class="section-heading">
        <span class="section-label">02 / AI RESEARCH FRAMEWORK</span>

        <h2>
          Six Models.<br />
          <span>One Intelligent Ecosystem.</span>
        </h2>

        <p>
          A modular AI architecture designed to transform
          electronic waste management through intelligent
          identification, analysis and decision support.
        </p>
      </div>

      <div class="model-grid" id="model-grid"></div>
    </section>

    <!-- PROJECT VISION -->
    <section class="vision-section" id="about">
      <div class="vision-content">
        <span class="section-label">03 / OUR VISION</span>

        <h2>
          Turning Electronic Waste
          Into <span>Future Resources.</span>
        </h2>

        <p>
          NAVYAROOP aims to develop an integrated AI-driven
          e-waste management framework that combines computer
          vision, deep learning, material intelligence and
          sustainable recovery approaches.
        </p>

        <a href="#models" class="primary-button">
          Explore Research Framework ↗
        </a>
      </div>

      <div class="vision-decoration">
        <div class="vision-circle">♻</div>
        <span>IDENTIFY</span>
        <span>ANALYSE</span>
        <span>RECOVER</span>
      </div>
    </section>

  </main>

  <!-- SHARED FOOTER -->
  ${getFooter()}
`;

// ======================================
// RENDER AI MODEL CARDS
// ======================================

const modelGrid = document.querySelector<HTMLDivElement>("#model-grid");

if (!modelGrid) {
  throw new Error("Model grid not found.");
}

modelGrid.innerHTML = models
  .map(
    (model: Model) => `
      <article class="model-card">
        <div class="model-card-top">
          <span class="model-id">MODULE ${model.id}</span>
          <span class="model-icon">${model.icon}</span>
        </div>

        <div class="model-card-content">
          <span class="model-category">${model.category}</span>
          <h3>${model.title}</h3>
          <p>${model.description}</p>
        </div>

        <button class="model-link" data-model="${model.id}">
          Explore Module <span>↗</span>
        </button>
      </article>
    `
  )
  .join("");

// ======================================
// MODEL BUTTONS
// ======================================

document
  .querySelectorAll<HTMLButtonElement>(".model-link")
  .forEach((button) => {
    button.addEventListener("click", () => {
      const modelId = button.dataset.model;

      if (modelId === "01") {
        window.location.href = "/model-1.html";
      } else {
        alert(
          `Module ${modelId} is part of the proposed research framework and will be developed in the next stage.`
        );
      }
    });
  });

// ======================================
// MOBILE NAVIGATION
// ======================================

const menuToggle =
  document.querySelector<HTMLButtonElement>("#menu-toggle");

const navLinks =
  document.querySelector<HTMLElement>(".nav-links");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.toggle("nav-open") ?? false;

  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});
