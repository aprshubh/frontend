
import "./about.css";
import navyaroopLogo from "./assets/navyaroop-logo.png.jpeg";
import { getFooter } from "./components/Footer";
import "./chatbot";

const app = document.querySelector<HTMLDivElement>("#about-app");

if (!app) {
  throw new Error("About page container not found.");
}

const stages = [
  {
    number: "01",
    title: "E-Waste Identification",
    description:
      "Identifying whether an uploaded image contains electronic waste or normal waste using a hybrid deep learning approach.",
    tag: "Binary Identification",
    icon: "◎",
  },
  {
    number: "02",
    title: "E-Waste Classification",
    description:
      "Categorising identified electronic waste into relevant classes to support structured analysis and further processing.",
    tag: "Waste Categorisation",
    icon: "▦",
  },
  {
    number: "03",
    title: "Component Detection",
    description:
      "Detecting individual electronic components within waste objects, including their location and visual characteristics.",
    tag: "Object-Level Analysis",
    icon: "⌗",
  },
  {
    number: "04",
    title: "Material Identification",
    description:
      "Analysing material characteristics such as metals and other potentially recoverable or hazardous substances.",
    tag: "Material Intelligence",
    icon: "◇",
  },
  {
    number: "05",
    title: "Reusability Assessment",
    description:
      "Assessing whether identified components may be reusable, refurbishable, recyclable or require special treatment.",
    tag: "Recovery Assessment",
    icon: "↻",
  },
  {
    number: "06",
    title: "Intelligent Segregation",
    description:
      "Supporting appropriate routing decisions for reuse, refurbishment, recycling, material recovery and safe handling.",
    tag: "Smart Decision Support",
    icon: "⇢",
  },
];

app.innerHTML = `
  <!-- NAVBAR -->
  <header class="about-navbar">
    <a href="/" class="about-brand">
      <img
        src="${navyaroopLogo}"
        alt="NAVYAROOP Logo"
        class="navyaroop-logo"
      />
    </a>

    <nav class="about-nav-links" id="about-nav-links">
      <a href="/">Home</a>
      <a href="/#research">Research</a>
      <a href="/#models">AI Models</a>
      <a href="/#workflow">Workflow</a>
      <a href="/about.html" class="active">About</a>
      <a href="/directors.html">Directors</a>
    </nav>

    <a href="/auth.html" class="about-nav-button">
      Get Started <span>↗</span>
    </a>

    <button
      class="about-menu-toggle"
      id="about-menu-toggle"
      aria-label="Toggle navigation"
      aria-expanded="false"
    >
      ☰
    </button>
  </header>

  <main>

    <!-- HERO SECTION -->
    <section class="about-hero">
      <div class="hero-background-circle circle-one"></div>
      <div class="hero-background-circle circle-two"></div>

      <div class="about-container hero-grid">

        <div class="hero-content">
          <div class="eyebrow">
            <span class="eyebrow-dot"></span>
            ABOUT NAVYAROOP
          </div>

          <h1>
            Giving Electronic Waste
            <span>a Smarter Future.</span>
          </h1>

          <p class="hero-description">
            An AI-driven research initiative focused on transforming
            electronic waste management through intelligent identification,
            deep learning, material analysis and sustainable recovery.
          </p>

          <div class="hero-actions">
            <a href="#our-research" class="primary-button">
              Explore Our Research <span>↗</span>
            </a>

            <a href="#our-vision" class="secondary-button">
              Discover Our Vision
            </a>
          </div>

          <div class="hero-note">
            <span class="note-line"></span>
            <span>Artificial Intelligence · Research · Sustainability</span>
          </div>
        </div>

        <div class="hero-visual">
          <div class="visual-glow"></div>

          <div class="visual-main-card">
            <div class="visual-top">
              <span class="visual-label">INTELLIGENT E-WASTE ECOSYSTEM</span>
              <span class="visual-live-dot"></span>
            </div>

            <div class="visual-center">
              <div class="orbit orbit-one"></div>
              <div class="orbit orbit-two"></div>
              <div class="orbit orbit-three"></div>

              <div class="visual-core">
                <span>AI</span>
                <small>INTELLIGENCE</small>
              </div>

              <div class="orbit-node node-one">01</div>
              <div class="orbit-node node-two">02</div>
              <div class="orbit-node node-three">03</div>
              <div class="orbit-node node-four">04</div>
            </div>

            <div class="visual-bottom">
              <div>
                <strong>Identify</strong>
                <span>Understand waste</span>
              </div>
              <div>
                <strong>Analyse</strong>
                <span>Extract insights</span>
              </div>
              <div>
                <strong>Recover</strong>
                <span>Enable sustainability</span>
              </div>
            </div>
          </div>

          <div class="floating-chip chip-top">
            <span>✳</span> AI Powered Research
          </div>

          <div class="floating-chip chip-bottom">
            <span>↻</span> Circular Economy
          </div>
        </div>

      </div>

      <div class="hero-bottom-line"></div>
    </section>


    <!-- INTRODUCTION -->
    <section class="about-intro section-padding" id="our-research">
      <div class="about-container intro-grid">

        <div class="section-heading">
          <span class="section-kicker">01 / WHO WE ARE</span>
          <h2>
            Rethinking the way
            <span>we manage e-waste.</span>
          </h2>
        </div>

        <div class="intro-text">
          <p class="intro-lead">
            NAVYAROOP is an AI-driven research initiative dedicated to
            developing an intelligent and systematic approach to
            electronic waste identification and management.
          </p>

          <p>
            Electronic waste contains a wide range of materials, components
            and potentially valuable resources. However, identifying,
            separating and assessing these materials can be challenging,
            particularly when waste items are mixed or present in complex
            real-world environments.
          </p>

          <p>
            Our research explores the use of computer vision, deep learning
            and intelligent decision-support mechanisms to make this process
            more structured, informed and efficient.
          </p>

          <p>
            The long-term direction is to connect identification with
            classification, component detection, material analysis,
            reusability assessment and intelligent segregation in a unified
            research framework.
          </p>
        </div>

      </div>
    </section>


    <!-- VISION AND MISSION -->
    <section class="vision-section section-padding" id="our-vision">
      <div class="about-container">
        <div class="center-heading">
          <span class="section-kicker">02 / OUR PURPOSE</span>
          <h2>
            Driven by intelligence.<br />
            <span>Designed for sustainability.</span>
          </h2>
          <p>
            Our purpose is to connect AI research with meaningful
            applications in electronic waste management.
          </p>
        </div>

        <div class="purpose-grid">

          <article class="purpose-card vision-card">
            <div class="purpose-icon">◎</div>
            <span class="purpose-label">OUR VISION</span>
            <h3>A smarter and more sustainable future.</h3>
            <p>
              To develop an intelligent e-waste management ecosystem
              that transforms discarded electronic products into
              identifiable, recoverable and potentially reusable resources
              through AI-based technologies.
            </p>
            <div class="purpose-number">01</div>
          </article>

          <article class="purpose-card mission-card">
            <div class="purpose-icon">↗</div>
            <span class="purpose-label">OUR MISSION</span>
            <h3>Turning research into practical intelligence.</h3>
            <p>
              To explore reliable AI-based methods for identifying,
              classifying and analysing electronic waste while supporting
              component recovery, responsible recycling and safer
              waste-processing decisions.
            </p>
            <div class="purpose-number">02</div>
          </article>

        </div>
      </div>
    </section>


    <!-- SIX STAGE FRAMEWORK -->
    <section class="framework-section section-padding" id="framework">
      <div class="about-container">

        <div class="framework-heading">
          <div>
            <span class="section-kicker">03 / OUR RESEARCH FRAMEWORK</span>
            <h2>Six stages. <span>One intelligent ecosystem.</span></h2>
          </div>

          <p>
            A progressive research framework designed to connect
            visual identification with intelligent e-waste processing.
          </p>
        </div>

        <div class="framework-flow">
          <div class="flow-line"></div>

          ${stages
            .map(
              (stage) => `
                <article class="stage-card">
                  <div class="stage-top">
                    <span class="stage-number">${stage.number}</span>
                    <span class="stage-icon">${stage.icon}</span>
                  </div>

                  <div class="stage-content">
                    <span class="stage-tag">${stage.tag}</span>
                    <h3>${stage.title}</h3>
                    <p>${stage.description}</p>
                  </div>

                  <div class="stage-bottom">
                    <span>RESEARCH STAGE</span>
                    <span>${stage.number} / 06</span>
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>

        <div class="framework-note">
          <span>ⓘ</span>
          <p>
            The six stages represent the proposed research framework.
            Each stage is intended to be developed, tested and validated
            progressively.
          </p>
        </div>

      </div>
    </section>


    <!-- HYBRID MODEL -->
    <section class="hybrid-section section-padding" id="hybrid-model">
      <div class="about-container hybrid-grid">

        <div class="hybrid-content">
          <span class="section-kicker">04 / OUR CORE TECHNOLOGY</span>

          <h2>
            A hybrid approach to
            <span>intelligent identification.</span>
          </h2>

          <p>
            The first-stage research focuses on distinguishing electronic
            waste from normal waste using a hybrid deep learning
            architecture.
          </p>

          <p>
            The architecture combines EfficientNetV2-S and
            ConvNeXtV2-Atto to learn complementary visual representations.
            Their feature outputs are integrated through a learnable
            weighted feature fusion mechanism.
          </p>

          <p>
            This design is intended to explore the benefits of combining
            different feature-learning approaches for image-based
            e-waste identification.
          </p>

          <div class="technology-points">
            <div><span>✓</span> Hybrid feature learning</div>
            <div><span>✓</span> Learnable weighted feature fusion</div>
            <div><span>✓</span> Binary classification framework</div>
            <div><span>✓</span> Research-oriented evaluation</div>
          </div>

          <a href="/model-1.html" class="primary-button">
            Explore Model 01 <span>↗</span>
          </a>
        </div>

        <div class="architecture-card">
          <div class="architecture-header">
            <div>
              <span class="architecture-kicker">MODEL 01</span>
              <h3>Hybrid Deep Learning Architecture</h3>
            </div>
            <span class="architecture-status">CORE MODEL</span>
          </div>

          <div class="architecture-input">
            <span class="architecture-symbol">▧</span>
            <div>
              <strong>Input Image</strong>
              <small>Electronic / Normal Waste</small>
            </div>
          </div>

          <div class="architecture-connector">↓</div>

          <div class="architecture-branches">
            <div class="architecture-branch">
              <span class="branch-index">01</span>
              <strong>EfficientNetV2-S</strong>
              <small>Feature Extraction</small>
            </div>

            <div class="architecture-branch">
              <span class="branch-index">02</span>
              <strong>ConvNeXtV2-Atto</strong>
              <small>Feature Extraction</small>
            </div>
          </div>

          <div class="architecture-connector">↓</div>

          <div class="fusion-box">
            <span>✳</span>
            <div>
              <strong>Learnable Weighted Feature Fusion</strong>
              <small>Feature Integration</small>
            </div>
          </div>

          <div class="architecture-connector">↓</div>

          <div class="architecture-output">
            <div class="output-item">
              <span class="output-dot e-waste-dot"></span>
              <strong>E-Waste</strong>
            </div>
            <div class="output-item">
              <span class="output-dot normal-dot"></span>
              <strong>Normal Waste</strong>
            </div>
          </div>

          <div class="architecture-footer">
            <span>HYBRID FEATURE-LEARNING PIPELINE</span>
            <span>01 — 06</span>
          </div>
        </div>

      </div>
    </section>


    <!-- RESEARCH APPROACH -->
    <section class="approach-section section-padding">
      <div class="about-container">

        <div class="center-heading">
          <span class="section-kicker">05 / RESEARCH APPROACH</span>
          <h2>
            Built on research.<br />
            <span>Improved through evaluation.</span>
          </h2>
          <p>
            Our research direction focuses on building an evidence-based,
            adaptable and responsible AI framework.
          </p>
        </div>

        <div class="approach-grid">

          <article class="approach-card">
            <span class="approach-icon">▤</span>
            <h3>Dataset Development</h3>
            <p>
              Organising and developing image datasets for e-waste
              and normal waste identification, subject to data
              availability and source permissions.
            </p>
          </article>

          <article class="approach-card">
            <span class="approach-icon">⌁</span>
            <h3>Model Evaluation</h3>
            <p>
              Evaluating classification performance using appropriate
              metrics and systematic experimental comparisons.
            </p>
          </article>

          <article class="approach-card">
            <span class="approach-icon">◈</span>
            <h3>Robustness Analysis</h3>
            <p>
              Studying model behaviour under challenging image
              conditions and different levels of visual corruption.
            </p>
          </article>

          <article class="approach-card">
            <span class="approach-icon">↻</span>
            <h3>Human-Verified Feedback</h3>
            <p>
              Exploring a human-in-the-loop approach in which users
              can confirm or correct predictions to support
              controlled dataset improvement.
            </p>
          </article>

        </div>
      </div>
    </section>


    <!-- SUSTAINABILITY -->
    <section class="sustainability-section section-padding">
      <div class="about-container sustainability-panel">

        <div class="sustainability-content">
          <span class="section-kicker">06 / BEYOND IDENTIFICATION</span>
          <h2>
            From discarded electronics
            <span>to informed recovery decisions.</span>
          </h2>

          <p>
            E-waste is not simply waste. It can contain reusable
            components, recoverable materials and substances that
            require careful handling.
          </p>

          <p>
            Our broader research direction aims to support decisions
            about reuse, refurbishment, recycling, material recovery
            and appropriate treatment of potentially hazardous
            components.
          </p>

          <div class="sustainability-tags">
            <span>Reuse</span>
            <span>Refurbishment</span>
            <span>Recycling</span>
            <span>Material Recovery</span>
            <span>Safe Handling</span>
          </div>
        </div>

        <div class="sustainability-visual">
          <div class="sustainability-ring ring-outer"></div>
          <div class="sustainability-ring ring-middle"></div>
          <div class="sustainability-ring ring-inner"></div>

          <div class="sustainability-center">
            <span>↻</span>
            <strong>CIRCULAR</strong>
            <small>RESOURCE THINKING</small>
          </div>

          <span class="sustainability-node node-a">Reuse</span>
          <span class="sustainability-node node-b">Recover</span>
          <span class="sustainability-node node-c">Recycle</span>
        </div>

      </div>
    </section>


    <!-- CLOSING CTA -->
    <section class="about-cta-section">
      <div class="about-container about-cta">
        <div>
          <span class="section-kicker">THE NAVYAROOP INITIATIVE</span>
          <h2>
            Researching today.<br />
            Building a smarter tomorrow.
          </h2>
          <p>
            Explore our research framework and discover how AI
            can contribute to more intelligent e-waste management.
          </p>
        </div>

        <a href="/#models" class="cta-button">
          Explore AI Models <span>↗</span>
        </a>
      </div>
    </section>

  </main>

  <!-- SHARED FOOTER -->
  ${getFooter()}
`;


/* MOBILE NAVIGATION */

const menuButton = document.querySelector<HTMLButtonElement>(
  "#about-menu-toggle",
);

const navigation = document.querySelector<HTMLElement>(
  "#about-nav-links",
);

menuButton?.addEventListener("click", () => {
  const isOpen = navigation?.classList.toggle("nav-open") ?? false;

  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("nav-open");
    menuButton?.setAttribute("aria-expanded", "false");

    if (menuButton) {
      menuButton.textContent = "☰";
    }
  });
});


/* SCROLL REVEAL */

const revealElements = document.querySelectorAll<HTMLElement>(
  ".purpose-card, .stage-card, .approach-card, .architecture-card, .sustainability-panel",
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
}
