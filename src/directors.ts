
import "./directors.css";
import { getFooter } from "./components/Footer";
import "./chatbot";

const app = document.querySelector<HTMLDivElement>("#directors-app");

if (!app) {
  throw new Error("Directors page container not found.");
}

const directors = [
  {
    number: "01",
    initials: "BS",
    name: "Dr. Bharat Bhushan Sagar",
    designation: "Director",
    area: "Academic & Research Guidance",
    category: "RESEARCH LEADERSHIP",
    bio:
      "Dr. Bharat Bhushan Sagar brings an academic and research-oriented perspective to the NAVYAROOP initiative. His association with the research development process provides an important foundation for exploring technology-led solutions, structured experimentation and innovation in intelligent e-waste management.",
    expertise: [
      "Academic Research",
      "Research Guidance",
      "Technology Innovation",
      "Project Development",
    ],
    initialsClass: "profile-dark",
  },
  {
    number: "02",
    initials: "NS",
    name: "Mr. Nitin Sagar",
    designation: "Director",
    area: "Technology & AI Research",
    category: "TECHNOLOGY LEADERSHIP",
    bio:
      "An MCA graduate and university silver medalist associated with HBTU, Nitin Sagar is pursuing doctoral research in Computer Science and Engineering, with a focus on cybersecurity. His involvement in NAVYAROOP centres on AI-driven research, deep learning and the development of an intelligent e-waste identification framework.",
    expertise: [
      "Artificial Intelligence",
      "Deep Learning",
      "Computer Science",
      "Research & Development",
    ],
    initialsClass: "profile-green",
  },
  {
    number: "03",
    initials: "RS",
    name: "Mrs. Ruby Gautam Sagar",
    designation: "Director",
    area: "Organisational Leadership",
    category: "LEADERSHIP & MANAGEMENT",
    bio:
      "As a member of the NAVYAROOP leadership team, Mrs. Ruby Gautam Sagar is part of the initiative's organisational direction and long-term development. Her directorship represents an important part of the leadership structure supporting the growth and objectives of the organisation.",
    expertise: [
      "Organisational Leadership",
      "Strategic Coordination",
      "Planning",
      "Institutional Development",
    ],
    initialsClass: "profile-soft",
  },
];

app.innerHTML = `
  <!-- NAVBAR -->
  <header class="directors-navbar">
    <a href="/" class="directors-brand">
      <span class="brand-symbol">N</span>
      <span>NAVYA<span>ROOP</span></span>
    </a>

    <nav class="directors-nav" id="directors-nav">
      <a href="/">Home</a>
      <a href="/#research">Research</a>
      <a href="/#models">AI Models</a>
      <a href="/about.html">About</a>
      <a href="/directors.html" class="active">Directors</a>
    </nav>

    <a href="/auth.html" class="directors-nav-cta">
      Get Started <span>↗</span>
    </a>

    <button
      class="directors-menu-toggle"
      id="directors-menu-toggle"
      aria-label="Toggle navigation"
      aria-expanded="false"
    >☰</button>
  </header>

  <main>

    <!-- HERO -->
    <section class="directors-hero">
      <div class="directors-hero-shape shape-one"></div>
      <div class="directors-hero-shape shape-two"></div>

      <div class="directors-container directors-hero-grid">

        <div class="directors-hero-copy">
          <div class="directors-eyebrow">
            <span></span>
            LEADERSHIP AT NAVYAROOP
          </div>

          <h1>
            Leadership with
            <span>Purpose & Vision.</span>
          </h1>

          <p>
            Meet the people behind NAVYAROOP — bringing together
            technology, research and organisational leadership
            to advance intelligent and sustainable e-waste management.
          </p>

          <div class="directors-hero-actions">
            <a href="#board" class="directors-primary-button">
              Meet Our Directors <span>↘</span>
            </a>
            <a href="/about.html" class="directors-text-link">
              Discover NAVYAROOP
            </a>
          </div>

          <div class="directors-hero-caption">
            <span></span>
            PEOPLE · PURPOSE · PROGRESS
          </div>
        </div>

        <div class="leadership-visual">
          <div class="leadership-visual-glow"></div>

          <div class="leadership-main-card">
            <div class="leadership-card-top">
              <span>THE LEADERSHIP TEAM</span>
              <span class="leadership-card-mark">N.</span>
            </div>

            <div class="leadership-orbit">
              <div class="leadership-orbit-ring ring-a"></div>
              <div class="leadership-orbit-ring ring-b"></div>
              <div class="leadership-orbit-ring ring-c"></div>

              <div class="leadership-center">
                <strong>N</strong>
                <small>NAVYAROOP</small>
              </div>

              <div class="leader-node leader-node-a">BS</div>
              <div class="leader-node leader-node-b">NS</div>
              <div class="leader-node leader-node-c">RS</div>
            </div>

            <div class="leadership-card-bottom">
              <div>
                <strong>03</strong>
                <span>Directors</span>
              </div>
              <div>
                <strong>01</strong>
                <span>Shared Vision</span>
              </div>
              <div>
                <strong>AI</strong>
                <span>Research Focus</span>
              </div>
            </div>
          </div>

          <div class="leadership-floating-label label-a">
            <span>✳</span> Research Driven
          </div>

          <div class="leadership-floating-label label-b">
            <span>↗</span> Future Focused
          </div>
        </div>

      </div>
    </section>

    <!-- BOARD INTRO -->
    <section class="board-intro section-space" id="board">
      <div class="directors-container">

        <div class="board-heading">
          <div>
            <span class="directors-section-kicker">01 / BOARD OF DIRECTORS</span>
            <h2>
              Meet the people
              <span>behind the vision.</span>
            </h2>
          </div>

          <p>
            A leadership team committed to building a research-oriented
            organisation and exploring technology-driven approaches
            to electronic waste management.
          </p>
        </div>

        <div class="directors-grid">

          ${directors
            .map(
              (director) => `
                <article class="director-card">

                  <div class="director-card-top">
                    <span class="director-index">${director.number}</span>
                    <span class="director-category">${director.category}</span>
                  </div>

                  <div class="director-profile-area">
                    <div class="director-avatar ${director.initialsClass}">
                      <span>${director.initials}</span>
                      <div class="avatar-decoration"></div>
                    </div>

                    <div class="director-profile-mark">N</div>
                  </div>

                  <div class="director-info">
                    <span class="director-designation">
                      ${director.designation}
                    </span>

                    <h3>${director.name}</h3>

                    <p class="director-area">${director.area}</p>

                    <p class="director-bio">
                      ${director.bio}
                    </p>

                    <div class="director-expertise-heading">
                      AREAS OF FOCUS
                    </div>

                    <div class="director-tags">
                      ${director.expertise
                        .map((item) => `<span>${item}</span>`)
                        .join("")}
                    </div>
                  </div>

                  <div class="director-card-footer">
                    <span>NAVYAROOP LEADERSHIP</span>
                    <span>${director.number} / 03</span>
                  </div>

                </article>
              `,
            )
            .join("")}

        </div>

        <p class="profile-disclaimer">
          Profile descriptions present the current project context.
          Official qualifications, designations and individual
          responsibilities should be verified before publication.
        </p>

      </div>
    </section>

    <!-- LEADERSHIP PHILOSOPHY -->
    <section class="leadership-philosophy section-space">
      <div class="directors-container">

        <div class="philosophy-heading">
          <span class="directors-section-kicker">02 / OUR LEADERSHIP PHILOSOPHY</span>
          <h2>
            Different perspectives.
            <span>One common direction.</span>
          </h2>
          <p>
            We believe that meaningful innovation emerges when
            research, technology and organisational thinking
            move towards a shared objective.
          </p>
        </div>

        <div class="philosophy-grid">

          <article class="philosophy-card">
            <div class="philosophy-icon">⌘</div>
            <span>01 / TECHNOLOGY</span>
            <h3>Innovation through technology</h3>
            <p>
              Exploring artificial intelligence, computer vision
              and deep learning to develop intelligent approaches
              for e-waste identification and analysis.
            </p>
          </article>

          <article class="philosophy-card">
            <div class="philosophy-icon">◎</div>
            <span>02 / RESEARCH</span>
            <h3>Research with purpose</h3>
            <p>
              Encouraging systematic investigation, experimentation
              and evaluation to build solutions grounded in
              research and practical relevance.
            </p>
          </article>

          <article class="philosophy-card">
            <div class="philosophy-icon">↗</div>
            <span>03 / DEVELOPMENT</span>
            <h3>Progress with responsibility</h3>
            <p>
              Supporting a long-term direction where technology
              contributes to resource recovery, responsible
              electronic waste handling and sustainability.
            </p>
          </article>

        </div>
      </div>
    </section>

    <!-- ORGANISATIONAL DIRECTION -->
    <section class="leadership-direction section-space">
      <div class="directors-container direction-grid">

        <div class="direction-copy">
          <span class="directors-section-kicker">03 / OUR DIRECTION</span>

          <h2>
            Building an ecosystem
            <span>around intelligent e-waste management.</span>
          </h2>

          <p>
            NAVYAROOP aims to bring different stages of e-waste
            understanding into a connected framework — starting
            with image-based identification and progressing
            towards intelligent analysis and segregation.
          </p>

          <p>
            The broader direction is to explore how AI can assist
            in identifying electronic waste, recognising its
            components, understanding material characteristics
            and supporting informed recovery decisions.
          </p>

          <a href="/about.html" class="directors-primary-button">
            Explore Our Organisation <span>↗</span>
          </a>
        </div>

        <div class="direction-points">

          <div class="direction-point">
            <span class="direction-point-number">01</span>
            <div>
              <strong>AI & Deep Learning</strong>
              <p>Research into intelligent visual identification.</p>
            </div>
          </div>

          <div class="direction-point">
            <span class="direction-point-number">02</span>
            <div>
              <strong>Component & Material Intelligence</strong>
              <p>Exploring component recognition and material analysis.</p>
            </div>
          </div>

          <div class="direction-point">
            <span class="direction-point-number">03</span>
            <div>
              <strong>Recovery & Reusability</strong>
              <p>Supporting informed reuse and recycling decisions.</p>
            </div>
          </div>

          <div class="direction-point">
            <span class="direction-point-number">04</span>
            <div>
              <strong>Sustainable Processing</strong>
              <p>Moving towards intelligent segregation concepts.</p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- CLOSING -->
    <section class="directors-closing">
      <div class="directors-container closing-inner">
        <div>
          <span class="closing-kicker">THE NAVYAROOP VISION</span>
          <h2>
            Leadership that believes
            in a smarter tomorrow.
          </h2>
          <p>
            Exploring the possibilities of AI for a more intelligent,
            responsible and sustainable approach to electronic waste.
          </p>
        </div>

        <a href="/#models" class="closing-button">
          Explore Our AI Models <span>↗</span>
        </a>
      </div>
    </section>

  </main>

  <!-- SHARED FOOTER -->
  ${getFooter()}
`;


/* MOBILE NAVIGATION */

const menuButton = document.querySelector<HTMLButtonElement>(
  "#directors-menu-toggle",
);

const navigation = document.querySelector<HTMLElement>(
  "#directors-nav",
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
  ".director-card, .philosophy-card, .direction-point",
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
    { threshold: 0.12 },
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
