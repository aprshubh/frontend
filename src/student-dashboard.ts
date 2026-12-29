
import "./student-dashboard.css";
import navyaroopLogo from "./assets/navyaroop-logo.png.jpeg";
import "./chatbot";

const $ = <T extends HTMLElement>(selector: string) =>
  document.querySelector<T>(selector);

const logo = $<HTMLImageElement>("#studentLogo");
if (logo) logo.src = navyaroopLogo;

// Demo profile: backend connect hone par authenticated user data use hoga.
const student = {
  name: "Student Name",
  email: "student@example.com",
  phone: "Not provided",
  college: "Not provided",
  qualification: "Not provided"
};

function initials(name: string): string {
  return name.trim().split(/\s+/).map(part => part[0]).join("").slice(0, 2).toUpperCase() || "S";
}

const studentInitials = initials(student.name);

[
  "#sidebarName",
  "#welcomeName",
  "#summaryName",
  "#profilePageName",
  "#detailName"
].forEach(selector => {
  const element = $(selector);
  if (element) element.textContent = student.name;
});

[
  "#sidebarInitial",
  "#topbarInitial",
  "#profileInitial",
  "#profilePageInitial"
].forEach(selector => {
  const element = $(selector);
  if (element) element.textContent = studentInitials;
});

["#summaryEmail", "#profilePageEmail", "#detailEmail"].forEach(selector => {
  const element = $(selector);
  if (element) element.textContent = student.email;
});

const profileFields: Record<string, string> = {
  "#detailPhone": student.phone,
  "#detailCollege": student.college,
  "#detailQualification": student.qualification
};

Object.entries(profileFields).forEach(([selector, value]) => {
  const element = $(selector);
  if (element) element.textContent = value;
});

const today = new Date();
const dateOptions: Intl.DateTimeFormatOptions = {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
};

const dateText = new Intl.DateTimeFormat("en-IN", dateOptions).format(today);

const dateElement = $("#todayDate");
const welcomeDate = $("#welcomeDate");
const footerYear = $("#studentYear");

if (dateElement) dateElement.textContent = dateText;
if (welcomeDate) welcomeDate.textContent = dateText;
if (footerYear) footerYear.textContent = String(today.getFullYear());

// Sidebar navigation
const links = document.querySelectorAll<HTMLAnchorElement>(".student-link[data-section]");
const sections = document.querySelectorAll<HTMLElement>(".student-section");
const sidebar = $("#studentSidebar");
const backdrop = $("#studentBackdrop");

const titles: Record<string, string> = {
  overview: "My Dashboard",
  profile: "My Profile",
  courses: "My Courses",
  enrollments: "My Enrollments",
  internships: "My Internships",
  projects: "My Projects",
  "ai-lab": "E-Waste AI Lab",
  certificates: "My Certificates",
  history: "Learning History",
  notifications: "Notifications",
  support: "Help & Support",
  settings: "Account Settings"
};

function showToast(message: string): void {
  const toast = $("#studentToast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("toast-visible");

  window.setTimeout(() => {
    toast.classList.remove("toast-visible");
  }, 2800);
}

function showSection(name: string): void {
  const target = $<HTMLElement>(`#section-${name}`);
  if (!target) return;

  sections.forEach(section => section.classList.remove("active-section"));
  target.classList.add("active-section");

  links.forEach(link => {
    link.classList.toggle("active", link.dataset.section === name);
  });

  const title = titles[name] || "Student Dashboard";
  const pageTitle = $("#pageTitle");
  const currentSection = $("#currentSection");

  if (pageTitle) pageTitle.textContent = title;
  if (currentSection) currentSection.textContent = title;

  sidebar?.classList.remove("sidebar-open");
  backdrop?.classList.remove("backdrop-visible");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigate(name: string): void {
  if (!titles[name]) return;
  showSection(name);
  history.replaceState(null, "", `#${name}`);
}

links.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    if (link.dataset.section) navigate(link.dataset.section);
  });
});

document.querySelectorAll<HTMLElement>("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    const section = button.dataset.go;
    if (section) navigate(section);
  });
});

// Mobile menu
$("#studentMenuToggle")?.addEventListener("click", () => {
  sidebar?.classList.toggle("sidebar-open");
  backdrop?.classList.toggle("backdrop-visible");
});

backdrop?.addEventListener("click", () => {
  sidebar?.classList.remove("sidebar-open");
  backdrop.classList.remove("backdrop-visible");
});

// Notification shortcut
$("#notificationShortcut")?.addEventListener("click", () => {
  navigate("notifications");
});

// Course search and filtering
const courseSearch = $<HTMLInputElement>("#courseSearch");
const courseFilter = $<HTMLSelectElement>("#courseFilter");
const courseCards = document.querySelectorAll<HTMLElement>(".student-course-card");
const courseEmpty = $("#courseEmpty");

function filterCourses(): void {
  const searchTerm = courseSearch?.value.trim().toLowerCase() || "";
  const filterValue = courseFilter?.value || "all";
  let visibleCount = 0;

  courseCards.forEach(card => {
    const searchText = card.dataset.search || "";
    const status = card.dataset.status || "";
    const matchesSearch = searchText.includes(searchTerm);
    const matchesStatus = filterValue === "all" || filterValue === status;
    const visible = matchesSearch && matchesStatus;

    card.hidden = !visible;
    if (visible) visibleCount++;
  });

  if (courseEmpty) courseEmpty.hidden = visibleCount > 0;
}

courseSearch?.addEventListener("input", filterCourses);
courseFilter?.addEventListener("change", filterCourses);

// Course action
document.querySelectorAll<HTMLElement>("[data-course]").forEach(button => {
  button.addEventListener("click", () => {
    const courseName = button.dataset.course || "Course";
    showToast(`${courseName}: Learning module will open after course integration.`);
  });
});

// AI lab: connect the actual Python model in the next integration phase.
$("#openAiLab")?.addEventListener("click", () => {
  showToast("AI Classification Lab will be connected to the Python model.");
});

// Certificate actions: actual PDF certificates will be generated by backend.
document.querySelectorAll<HTMLButtonElement>("[data-certificate]").forEach(button => {
  button.addEventListener("click", () => {
    showToast("Official certificate download will be enabled after backend integration.");
  });
});

// Notification read state for current page session
$("#markNotifications")?.addEventListener("click", () => {
  document.querySelectorAll(".notification-item").forEach(item => {
    item.classList.remove("unread");
  });

  const count = $(".nav-count");
  if (count) count.textContent = "0";

  showToast("Notifications marked as read.");
});

// Support form demo interaction
const supportForm = $<HTMLFormElement>("#supportForm");

supportForm?.addEventListener("submit", event => {
  event.preventDefault();

  const subject = $<HTMLInputElement>("#supportSubject")?.value.trim();
  const message = $<HTMLTextAreaElement>("#supportMessage")?.value.trim();
  const feedback = $("#supportFeedback");

  if (!subject || !message) {
    if (feedback) feedback.textContent = "Please complete both fields.";
    return;
  }

  if (feedback) {
    feedback.textContent = "Demo only: your query is not yet saved. Backend integration is required.";
  }

  showToast("Support form validated successfully.");
  supportForm.reset();
});

// Logout
$("#studentLogout")?.addEventListener("click", () => {
  const confirmed = window.confirm("Are you sure you want to logout?");

  if (confirmed) {
    // Replace with server-side session/token logout after authentication is integrated.
    window.location.href = "/auth.html";
  }
});

// Initial section from URL hash
const initialSection = window.location.hash.replace("#", "");

if (initialSection && titles[initialSection]) {
  showSection(initialSection);
} else {
  showSection("overview");
}
