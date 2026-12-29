import "./auth.css";
import { getFooter } from "./components/Footer";
import "./chatbot";

type UserRole = "user" | "admin";

interface RegisteredUser {
  name: string;
  email: string;
  passwordHash: string;
  role: "user";
  phone: string;
  college: string;
  qualification: string;
  createdAt: string;
}

interface AuthSession {
  name: string;
  email: string;
  role: UserRole;
  loginAt: string;
}

const USERS_KEY = "navyaroop_users";
const SESSION_KEY = "navyaroop_session";

// Demo credentials only. Use a backend for real administrator authentication.
const ADMIN_EMAIL = "admin@navyaroop.com";
const ADMIN_PASSWORD = import.meta.env.VITE_DEMO_ADMIN_PASSWORD;

const app = document.querySelector<HTMLDivElement>("#auth-app");

if (!app) {
  throw new Error("Authentication app container not found.");
}

app.innerHTML = `
  <main class="auth-page">
    <header class="auth-navbar">
      <a href="/" class="brand">
        <span class="brand-mark">N</span>
        <span>NAVYA<span>ROOP</span></span>
      </a>

      <a href="/" class="back-home">
        <span>←</span> Back to Home
      </a>
    </header>

    <section class="auth-layout">
      <div class="auth-intro">
        <div class="intro-tag">
          <span class="live-dot"></span>
          AI-POWERED E-WASTE MANAGEMENT
        </div>

        <h1>Building a <span>Smarter</span><br />and Greener Future.</h1>

        <p>
          Welcome to NAVYAROOP — an intelligent platform for
          e-waste identification, classification, material analysis
          and sustainable waste management.
        </p>

        <div class="intro-features">
          <div class="feature">
            <span class="feature-icon">✦</span>
            <div>
              <strong>Intelligent Identification</strong>
              <small>AI-powered e-waste recognition</small>
            </div>
          </div>

          <div class="feature">
            <span class="feature-icon">♻</span>
            <div>
              <strong>Sustainable Management</strong>
              <small>Smarter recovery and segregation</small>
            </div>
          </div>

          <div class="feature">
            <span class="feature-icon">⌘</span>
            <div>
              <strong>Research Driven</strong>
              <small>Six connected AI research modules</small>
            </div>
          </div>
        </div>

        <div class="intro-bottom">
          <span class="intro-line"></span>
          <span>TECHNOLOGY FOR A CLEANER TOMORROW</span>
        </div>
      </div>

      <div class="auth-card">
        <div class="auth-card-heading">
          <div class="card-logo">N</div>

          <div>
            <span class="eyebrow">NAVYAROOP ACCOUNT</span>
            <h2 id="form-heading">Welcome Back</h2>
            <p id="form-subheading">
              Sign in to continue to your account.
            </p>
          </div>
        </div>

        <div class="auth-tabs">
          <button
            type="button"
            class="auth-tab active"
            id="login-tab"
          >
            Login
          </button>

          <button
            type="button"
            class="auth-tab"
            id="register-tab"
          >
            Create Account
          </button>
        </div>

        <!-- LOGIN FORM -->
        <form id="login-form" class="auth-form">
          <label for="login-role">Login as</label>

          <select id="login-role" name="role" required>
            <option value="user">Student / User</option>
            <option value="admin">Administrator</option>
          </select>

          <label for="login-email">Email Address</label>

          <input
            type="email"
            id="login-email"
            placeholder="Enter your email address"
            autocomplete="email"
            required
          />

          <label for="login-password">Password</label>

          <div class="password-wrap">
            <input
              type="password"
              id="login-password"
              placeholder="Enter your password"
              autocomplete="current-password"
              required
            />

            <button
              type="button"
              class="password-toggle"
              data-target="login-password"
            >
              Show
            </button>
          </div>

          <div class="form-options">
            <label class="remember-option">
              <input type="checkbox" id="remember-me" />
              <span>Remember me</span>
            </label>

            <a href="#" id="forgot-link">Forgot password?</a>
          </div>

          <button type="submit" class="submit-button">
            Sign In <span>→</span>
          </button>

          <p class="switch-text">
            Don't have an account?

            <button
              type="button"
              class="text-button"
              id="switch-register"
            >
              Register now
            </button>
          </p>
        </form>

        <!-- REGISTRATION FORM -->
        <form id="register-form" class="auth-form hidden">
          <label for="register-name">Full Name</label>

          <input
            type="text"
            id="register-name"
            placeholder="Enter your full name"
            autocomplete="name"
            minlength="2"
            required
          />

          <label for="register-email">Email Address</label>

          <input
            type="email"
            id="register-email"
            placeholder="Enter your email address"
            autocomplete="email"
            required
          />

          <label for="register-password">Create Password</label>

          <div class="password-wrap">
            <input
              type="password"
              id="register-password"
              placeholder="Minimum 8 characters"
              autocomplete="new-password"
              minlength="8"
              required
            />

            <button
              type="button"
              class="password-toggle"
              data-target="register-password"
            >
              Show
            </button>
          </div>

          <label for="confirm-password">Confirm Password</label>

          <div class="password-wrap">
            <input
              type="password"
              id="confirm-password"
              placeholder="Re-enter your password"
              autocomplete="new-password"
              minlength="8"
              required
            />

            <button
              type="button"
              class="password-toggle"
              data-target="confirm-password"
            >
              Show
            </button>
          </div>

          <label class="terms-option">
            <input type="checkbox" id="accept-terms" required />

            <span>
              I agree to the Terms of Service and Privacy Policy.
            </span>
          </label>

          <button type="submit" class="submit-button">
            Create Account <span>→</span>
          </button>

          <p class="switch-text">
            Already registered?

            <button
              type="button"
              class="text-button"
              id="switch-login"
            >
              Login here
            </button>
          </p>
        </form>

        <div
          id="auth-message"
          class="auth-message"
          role="status"
          aria-live="polite"
        ></div>

        <div class="auth-security">
          <span>◇</span>
          Your account access is designed with security in mind.
        </div>
      </div>
    </section>
  </main>

  ${getFooter()}
`;

function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Required element not found: ${selector}`);
  }

  return element;
}

const loginTab = getElement<HTMLButtonElement>("#login-tab");
const registerTab = getElement<HTMLButtonElement>("#register-tab");

const loginForm = getElement<HTMLFormElement>("#login-form");
const registerForm = getElement<HTMLFormElement>("#register-form");

const heading = getElement<HTMLHeadingElement>("#form-heading");
const subheading = getElement<HTMLParagraphElement>("#form-subheading");
const message = getElement<HTMLDivElement>("#auth-message");

function showMessage(
  text: string,
  type: "success" | "error" | "info" = "info"
): void {
  message.textContent = text;
  message.className = `auth-message visible ${type}`;
}

function clearMessage(): void {
  message.textContent = "";
  message.className = "auth-message";
}

function showLogin(): void {
  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");

  loginTab.classList.add("active");
  registerTab.classList.remove("active");

  heading.textContent = "Welcome Back";
  subheading.textContent = "Sign in to continue to your account.";

  clearMessage();
}

function showRegister(): void {
  registerForm.classList.remove("hidden");
  loginForm.classList.add("hidden");

  registerTab.classList.add("active");
  loginTab.classList.remove("active");

  heading.textContent = "Create Account";
  subheading.textContent = "Join NAVYAROOP and explore the platform.";

  clearMessage();
}

function getUsers(): RegisteredUser[] {
  try {
    const storedUsers = localStorage.getItem(USERS_KEY);

    if (!storedUsers) return [];

    const parsed: unknown = JSON.parse(storedUsers);

    return Array.isArray(parsed) ? parsed as RegisteredUser[] : [];
  } catch {
    return [];
  }
}

function saveUsers(users: RegisteredUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function saveSession(
  session: AuthSession,
  rememberMe: boolean
): void {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);

  const storage = rememberMe ? localStorage : sessionStorage;

  storage.setItem(SESSION_KEY, JSON.stringify(session));
}

async function hashPassword(password: string): Promise<string> {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Secure password hashing is unavailable in this browser.");
  }

  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(hashBuffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

// Switch between Login and Registration
loginTab.addEventListener("click", showLogin);
registerTab.addEventListener("click", showRegister);

getElement<HTMLButtonElement>("#switch-register")
  .addEventListener("click", showRegister);

getElement<HTMLButtonElement>("#switch-login")
  .addEventListener("click", showLogin);

// Show / Hide Password
document
  .querySelectorAll<HTMLButtonElement>(".password-toggle")
  .forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.target;

      if (!targetId) return;

      const input = document.getElementById(targetId) as HTMLInputElement | null;

      if (!input) return;

      const isPassword = input.type === "password";

      input.type = isPassword ? "text" : "password";
      button.textContent = isPassword ? "Hide" : "Show";
    });
  });

// LOGIN
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearMessage();

  const role = getElement<HTMLSelectElement>("#login-role").value as UserRole;

  const email = getElement<HTMLInputElement>("#login-email")
    .value.trim().toLowerCase();

  const password = getElement<HTMLInputElement>("#login-password").value;

  const rememberMe = getElement<HTMLInputElement>("#remember-me").checked;

  if (!email || !password) {
    showMessage("Please enter your email and password.", "error");
    return;
  }

  // Administrator login
  if (role === "admin") {
    if (!ADMIN_PASSWORD) {
      showMessage('Admin demo is disabled. See README.md for local setup.', 'error');
      return;
    }
    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      showMessage("Invalid administrator email or password.", "error");
      return;
    }

    const adminSession: AuthSession = {
      name: "Administrator",
      email: ADMIN_EMAIL,
      role: "admin",
      loginAt: new Date().toISOString()
    };

    saveSession(adminSession, rememberMe);

    showMessage(
      "Administrator login successful. Redirecting...",
      "success"
    );

    window.setTimeout(() => {
      window.location.href = "/admin-dashboard.html";
    }, 700);

    return;
  }

  // Student login
  const users = getUsers();

  const user = users.find(
    (item) => item.email.toLowerCase() === email
  );

  if (!user) {
    showMessage(
      "No account found with this email. Please register first.",
      "error"
    );
    return;
  }

  try {
    const passwordHash = await hashPassword(password);

    if (user.passwordHash !== passwordHash) {
      showMessage("Incorrect password. Please try again.", "error");
      return;
    }

    const studentSession: AuthSession = {
      name: user.name,
      email: user.email,
      role: "user",
      loginAt: new Date().toISOString()
    };

    saveSession(studentSession, rememberMe);

    showMessage(
      "Login successful. Opening your student dashboard...",
      "success"
    );

    window.setTimeout(() => {
      window.location.href = "/student-dashboard.html";
    }, 700);
  } catch {
    showMessage(
      "Login could not be completed. Please try again.",
      "error"
    );
  }
});

// STUDENT REGISTRATION
registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearMessage();

  const name = getElement<HTMLInputElement>("#register-name")
    .value.trim();

  const email = getElement<HTMLInputElement>("#register-email")
    .value.trim().toLowerCase();

  const password = getElement<HTMLInputElement>("#register-password").value;

  const confirmPassword =
    getElement<HTMLInputElement>("#confirm-password").value;

  const acceptedTerms =
    getElement<HTMLInputElement>("#accept-terms").checked;

  if (name.length < 2) {
    showMessage("Please enter your full name.", "error");
    return;
  }

  if (password.length < 8) {
    showMessage(
      "Password must contain at least 8 characters.",
      "error"
    );
    return;
  }

  if (password !== confirmPassword) {
    showMessage(
      "Passwords do not match. Please check again.",
      "error"
    );
    return;
  }

  if (!acceptedTerms) {
    showMessage(
      "Please accept the Terms of Service and Privacy Policy.",
      "error"
    );
    return;
  }

  const users = getUsers();

  const alreadyRegistered = users.some(
    (user) => user.email.toLowerCase() === email
  );

  if (alreadyRegistered) {
    showMessage(
      "This email is already registered. Please login.",
      "error"
    );
    return;
  }

  try {
    const passwordHash = await hashPassword(password);

    const newUser: RegisteredUser = {
      name,
      email,
      passwordHash,
      role: "user",
      phone: "Not provided",
      college: "Not provided",
      qualification: "Not provided",
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    registerForm.reset();
    showLogin();

    getElement<HTMLInputElement>("#login-email").value = email;
    getElement<HTMLSelectElement>("#login-role").value = "user";

    showMessage(
      "Your account has been created successfully. Please login to continue.",
      "success"
    );
  } catch {
    showMessage(
      "Registration could not be completed. Please try again.",
      "error"
    );
  }
});

// FORGOT PASSWORD
getElement<HTMLAnchorElement>("#forgot-link")
  .addEventListener("click", (event) => {
    event.preventDefault();

    showMessage(
      "Password recovery will be available after backend integration.",
      "info"
    );
  });