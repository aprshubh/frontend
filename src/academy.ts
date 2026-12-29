
import "./academy.css";

import navyaroopLogo from "./assets/navyaroop-logo.png.jpeg";
import { getFooter } from "./components/Footer";
import "./chatbot";

// ======================================
// TYPES
// ======================================

type ProgramType = "course" | "internship" | "project";

interface Program {
  id: number;
  title: string;
  category: ProgramType;
  categoryLabel: string;
  description: string;
  duration: string;
  level: string;
  icon: string;
  accent: string;
  status: string;
}

// ======================================
// PROGRAM DATA
// ======================================

const programs: Program[] = [
  {
    id: 1,
    title: "Artificial Intelligence & Machine Learning",
    category: "course",
    categoryLabel: "SKILL DEVELOPMENT",
    description:
      "Explore AI and ML concepts, algorithms and practical applications.",
    duration: "Course program",
    level: "Beginner friendly",
    icon: "✧",
    accent: "purple",
    status: "Coming Soon",
  },
  {
    id: 2,
    title: "Cyber Security Fundamentals",
    category: "course",
    categoryLabel: "SKILL DEVELOPMENT",
    description:
      "Understand network security, cyber threats and essential security practices.",
    duration: "Course program",
    level: "Beginner friendly",
    icon: "⌑",
    accent: "blue",
    status: "Coming Soon",
  },
  {
    id: 3,
    title: "Web Development",
    category: "course",
    categoryLabel: "SKILL DEVELOPMENT",
    description:
      "Learn the fundamentals of building modern websites and web applications.",
    duration: "Course program",
    level: "Beginner friendly",
    icon: "⌘",
    accent: "green",
    status: "Coming Soon",
  },
  {
    id: 4,
    title: "AI & Technology Internship",
    category: "internship",
    categoryLabel: "INTERNSHIP",
    description:
      "Explore technology-based tasks and gain practical project experience.",
    duration: "Internship program",
    level: "Application based",
    icon: "↗",
    accent: "orange",
    status: "Coming Soon",
  },
  {
    id: 5,
    title: "Web Development Internship",
    category: "internship",
    categoryLabel: "INTERNSHIP",
    description:
      "Practice website development through guided tasks and project work.",
    duration: "Internship program",
    level: "Application based",
    icon: "⌘",
    accent: "blue",
    status: "Coming Soon",
  },
  {
    id: 6,
    title: "Build a Practical Project",
    category: "project",
    categoryLabel: "PROJECT BASED LEARNING",
    description:
      "Turn your ideas into working projects with structured practical activities.",
    duration: "Project activity",
    level: "Hands-on",
    icon: "◇",
    accent: "pink",
    status: "Coming Soon",
  },
];

// ======================================
// DOM ELEMENTS
// ======================================

const courseGrid =
  document.querySelector<HTMLDivElement>("#courseGrid");

const emptyState =
  document.querySelector<HTMLDivElement>("#emptyState");

const searchInput =
  document.querySelector<HTMLInputElement>("#courseSearch");

const filterContainer =
  document.querySelector<HTMLDivElement>("#courseFilters");

const academyLogo =
  document.querySelector<HTMLImageElement>("#academyLogo");

const sharedFooter =
  document.querySelector<HTMLElement>("#academySharedFooter");

const mobileMenuBtn =
  document.querySelector<HTMLButtonElement>("#mobileMenuBtn");

const academyNav =
  document.querySelector<HTMLElement>("#academyNav");

let activeFilter: ProgramType | "all" = "all";
let searchTerm = "";

// ======================================
// BRAND LOGO
// ======================================

if (academyLogo) {
  academyLogo.src = navyaroopLogo;
}

// ======================================
// SHARED MAIN WEBSITE FOOTER
// ======================================

if (sharedFooter) {
  sharedFooter.innerHTML = getFooter();
}

// ======================================
// HTML ESCAPE
// ======================================

function escapeHTML(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

// ======================================
// CREATE PROGRAM CARD
// ======================================

function createProgramCard(program: Program): string {
  const safeTitle = escapeHTML(program.title);

  return `
    <article class="course-card">

      <div class="course-card-visual ${escapeHTML(program.accent)}">

        <div class="course-card-top">
          <span class="course-category">
            ${escapeHTML(program.categoryLabel)}
          </span>

          <span class="course-status">
            ${escapeHTML(program.status)}
          </span>
        </div>

        <div class="course-main-icon">
          ${escapeHTML(program.icon)}
        </div>

        <span class="course-card-decoration">
          ${String(program.id).padStart(2, "0")}
        </span>

      </div>

      <div class="course-card-content">

        <div class="course-meta">
          <span>${escapeHTML(program.duration)}</span>
          <span>${escapeHTML(program.level)}</span>
        </div>

        <h3>${safeTitle}</h3>

        <p>${escapeHTML(program.description)}</p>

        <div class="course-card-footer">

          <span class="coming-soon-label">
            Availability to be announced
          </span>

          <a
            class="course-action"
            href="/auth.html"
            aria-label="Open account page for ${safeTitle}"
            title="Login or Register"
          >
            ↗
          </a>

        </div>
      </div>

    </article>
  `;
}

// ======================================
// RENDER PROGRAMS
// ======================================

function renderPrograms(): void {
  if (!courseGrid || !emptyState) return;

  const filteredPrograms = programs.filter((program) => {
    const matchesCategory =
      activeFilter === "all" ||
      program.category === activeFilter;

    const searchableText = `
      ${program.title}
      ${program.description}
      ${program.categoryLabel}
      ${program.category}
    `.toLowerCase();

    const matchesSearch =
      searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  courseGrid.innerHTML = filteredPrograms
    .map(createProgramCard)
    .join("");

  emptyState.hidden = filteredPrograms.length > 0;
}

// ======================================
// CATEGORY FILTERS
// ======================================

filterContainer?.addEventListener("click", (event: MouseEvent) => {
  const target = event.target as HTMLElement;

  const button =
    target.closest<HTMLButtonElement>(".filter-btn");

  if (!button) return;

  const selectedFilter = button.dataset.filter;

  if (
    selectedFilter !== "all" &&
    selectedFilter !== "course" &&
    selectedFilter !== "internship" &&
    selectedFilter !== "project"
  ) {
    return;
  }

  activeFilter = selectedFilter;

  filterContainer
    .querySelectorAll<HTMLButtonElement>(".filter-btn")
    .forEach((filterButton) => {
      filterButton.classList.toggle(
        "active",
        filterButton === button
      );
    });

  renderPrograms();
});

// ======================================
// SEARCH PROGRAMS
// ======================================

searchInput?.addEventListener("input", () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  renderPrograms();
});

// ======================================
// PROGRAM SECTION FILTER LINKS
// ======================================

document
  .querySelectorAll<HTMLAnchorElement>("[data-filter-link]")
  .forEach((link) => {
    link.addEventListener("click", () => {
      const filter = link.dataset.filterLink;

      if (
        filter !== "course" &&
        filter !== "internship" &&
        filter !== "project"
      ) {
        return;
      }

      activeFilter = filter;

      filterContainer
        ?.querySelectorAll<HTMLButtonElement>(".filter-btn")
        .forEach((button) => {
          button.classList.toggle(
            "active",
            button.dataset.filter === filter
          );
        });

      renderPrograms();
    });
  });

// ======================================
// MOBILE NAVIGATION
// ======================================

mobileMenuBtn?.addEventListener("click", () => {
  const isOpen =
    academyNav?.classList.toggle("nav-open") ?? false;

  mobileMenuBtn.classList.toggle("menu-open", isOpen);

  mobileMenuBtn.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
});

academyNav
  ?.querySelectorAll<HTMLAnchorElement>("a")
  .forEach((link) => {
    link.addEventListener("click", () => {
      academyNav.classList.remove("nav-open");

      mobileMenuBtn?.classList.remove("menu-open");

      mobileMenuBtn?.setAttribute(
        "aria-expanded",
        "false"
      );

      academyNav
        .querySelectorAll<HTMLAnchorElement>("a")
        .forEach((navLink) => {
          navLink.classList.remove("active");
        });

      link.classList.add("active");
    });
  });

// ======================================
// CURRENT YEAR
// ======================================

const yearElement =
  document.querySelector<HTMLSpanElement>("#currentYear");

if (yearElement) {
  yearElement.textContent =
    String(new Date().getFullYear());
}

// ======================================
// INITIAL RENDER
// ======================================

renderPrograms();
