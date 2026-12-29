
import navyaroopLogo from "../assets/navyaroop-logo.png.jpeg";
import "../footer.css";

export function getFooter(): string {
  return `
    <footer class="nr-footer">
      <div class="nr-footer-orb nr-orb-one"></div>
      <div class="nr-footer-orb nr-orb-two"></div>

      <div class="nr-footer-container">

        <div class="nr-footer-top">

          <div class="nr-footer-brand">
            <a href="/" class="nr-footer-logo">
              <img src="${navyaroopLogo}" alt="NAVYAROOP Logo" />
            </a>

            <span class="nr-footer-eyebrow">
              INTELLIGENCE FOR SUSTAINABILITY
            </span>

            <h2>
              Turning E-Waste Into<br />
              <span>A Better Tomorrow.</span>
            </h2>

            <p>
              NAVYAROOP is an AI-driven e-waste management initiative
              focused on intelligent identification, component detection,
              material analysis and sustainable resource recovery.
            </p>
          </div>

          <div class="nr-footer-feature">
            <div class="nr-feature-symbol">✳</div>
            <span class="nr-feature-label">OUR VISION</span>

            <h3>Technology with a purpose.</h3>

            <p>
              Creating smarter approaches to electronic waste management
              through research, innovation and AI.
            </p>

            <a href="/about.html" class="nr-footer-discover">
              Discover NAVYAROOP <span>↗</span>
            </a>
          </div>

        </div>

        <div class="nr-footer-line"></div>

        <div class="nr-footer-navigation">

          <div class="nr-footer-column">
            <h4>COMPANY</h4>
            <a href="/">Home</a>
            <a href="/about.html">About NAVYAROOP</a>
            <a href="/directors.html">Our Directors</a>
            <a href="/workflow.html">System Workflow</a>
            <a href="/auth.html">Login / Register</a>
          </div>

          <div class="nr-footer-column">
            <h4>AI TECHNOLOGIES</h4>
            <a href="/model-1.html">01 — E-Waste Identification</a>
            <a href="/#models">02 — E-Waste Classification</a>
            <a href="/#models">03 — Component Detection</a>
            <a href="/#models">04 — Material Identification</a>
            <a href="/#models">05 — Reusability Assessment</a>
            <a href="/#models">06 — Intelligent Segregation</a>
          </div>

          <div class="nr-footer-column nr-approach-column">
            <h4>OUR APPROACH</h4>

            <p>
              From intelligent identification to responsible recovery,
              our research framework aims to make e-waste management
              more efficient and sustainable.
            </p>

            <div class="nr-footer-tags">
              <span>Artificial Intelligence</span>
              <span>Deep Learning</span>
              <span>Green Technology</span>
              <span>Circular Economy</span>
            </div>
          </div>

        </div>

        <div class="nr-footer-line"></div>

        <div class="nr-footer-social-row">

          <div class="nr-social-intro">
            <h3>Let's Connect.</h3>
            <p>Follow our journey towards a sustainable future.</p>
          </div>

          <div class="nr-social-links">

            <a href="#" class="nr-social" aria-label="LinkedIn">
              <i class="fa-brands fa-linkedin-in"></i>
            </a>

            <a href="#" class="nr-social" aria-label="Instagram">
              <i class="fa-brands fa-instagram"></i>
            </a>

            <a href="#" class="nr-social" aria-label="Facebook">
              <i class="fa-brands fa-facebook-f"></i>
            </a>

            <a href="#" class="nr-social" aria-label="YouTube">
              <i class="fa-brands fa-youtube"></i>
            </a>

            <a href="#" class="nr-social" aria-label="X">
              <i class="fa-brands fa-x-twitter"></i>
            </a>

            <a href="#" class="nr-social" aria-label="GitHub">
              <i class="fa-brands fa-github"></i>
            </a>

          </div>
        </div>

        <div class="nr-footer-line"></div>

        <div class="nr-footer-bottom">
          <p>© 2026 <strong>NAVYAROOP</strong>. All Rights Reserved.</p>

          <p class="nr-footer-bottom-message">
            Designed for a Greener Tomorrow <span>✦</span>
          </p>
        </div>

      </div>
    </footer>
  `;
}
