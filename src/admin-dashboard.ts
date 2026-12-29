import "./admin-dashboard.css";
import navyaroopLogo from "./assets/navyaroop-logo.png.jpeg";
import "./chatbot";

const logo = document.querySelector<HTMLImageElement>("#adminLogo");

if (logo) {
  logo.src = navyaroopLogo;
}

const navLinks = document.querySelectorAll<HTMLAnchorElement>(".side-link[data-section]");
const sections = document.querySelectorAll<HTMLElement>(".dashboard-section");
const heading = document.querySelector<HTMLElement>("#pageHeading");
const breadcrumb = document.querySelector<HTMLElement>("#currentPage");
const sidebar = document.querySelector<HTMLElement>("#adminSidebar");
const backdrop = document.querySelector<HTMLElement>("#sidebarBackdrop");

const sectionTitles: Record<string, string> = {
  overview: "Dashboard Overview",
  students: "Student Management",
  courses: "Course Management",
  internships: "Internship Management",
  projects: "Project Management",
  "ai-lab": "E-Waste AI Lab",
  enrollments: "Enrollment Management",
  enquiries: "Contact Enquiries",
  content: "Website Content",
  reports: "Reports & Analytics",
  settings: "Settings"
};

function showSection(sectionName: string): void {
  const target = document.querySelector<HTMLElement>(`#section-${sectionName}`);

  if (!target) return;

  sections.forEach((section) => section.classList.remove("active-section"));
  target.classList.add("active-section");

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === sectionName);
  });

  const title = sectionTitles[sectionName] || "Dashboard";

  if (heading) heading.textContent = title;
  if (breadcrumb) breadcrumb.textContent = title;

  sidebar?.classList.remove("sidebar-open");
  backdrop?.classList.remove("backdrop-visible");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const sectionName = link.dataset.section;
    if (sectionName) {
      showSection(sectionName);
      history.replaceState(null, "", `#${sectionName}`);
    }
  });
});

document.querySelectorAll<HTMLElement>("[data-go]").forEach((button) => {
  button.addEventListener("click", () => {
    const sectionName = button.dataset.go;
    if (sectionName) {
      showSection(sectionName);
      history.replaceState(null, "", `#${sectionName}`);
    }
  });
});

const menuToggle = document.querySelector<HTMLButtonElement>("#menuToggle");

menuToggle?.addEventListener("click", () => {
  sidebar?.classList.toggle("sidebar-open");
  backdrop?.classList.toggle("backdrop-visible");
});

backdrop?.addEventListener("click", () => {
  sidebar?.classList.remove("sidebar-open");
  backdrop.classList.remove("backdrop-visible");
});

const dateElement = document.querySelector<HTMLElement>("#currentDate");

if (dateElement) {
  dateElement.textContent = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date());
}

const yearElement = document.querySelector<HTMLElement>("#footerYear");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

document.querySelector<HTMLButtonElement>("#logoutBtn")?.addEventListener("click", () => {
  const confirmed = window.confirm("Are you sure you want to logout?");

  if (confirmed) {
    // Connect this action to the real authentication logout API later.
    window.location.href = "/auth.html";
  }
});

document.querySelector<HTMLButtonElement>("#exportReportBtn")?.addEventListener("click", () => {
  const report = [
    ["NAVYAROOP ADMIN DASHBOARD REPORT"],
    ["Generated", new Date().toLocaleString("en-IN")],
    [],
    ["Metric", "Sample Value"],
    ["Total Students", "1248"],
    ["Active Courses", "18"],
    ["Enrollments", "864"],
    ["New Enquiries", "36"]
  ];

  const csv = report
    .map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = "navyaroop-admin-report.csv";
  anchor.click();

  URL.revokeObjectURL(url);
});

document.querySelector<HTMLSelectElement>("#activityPeriod")?.addEventListener("change", (event) => {
  const select = event.currentTarget as HTMLSelectElement;
  const columns = document.querySelectorAll<HTMLElement>(".chart-column");

  columns.forEach((column, index) => {
    column.style.display = select.value === "4" && index < 3 ? "none" : "flex";
  });
});

const initialSection = window.location.hash.replace("#", "");

if (initialSection && sectionTitles[initialSection]) {
  showSection(initialSection);
} else {
  showSection("overview");
}