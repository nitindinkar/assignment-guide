(() => {
  const PHONE = ""; // Optional WhatsApp number with country code, e.g. "91XXXXXXXXXX"

  // Theme toggle
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("ag_theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    const syncIcon = () => {
      const isDark =
        root.getAttribute("data-theme") === "dark" ||
        (!root.getAttribute("data-theme") &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);
      themeBtn.textContent = isDark ? "☀" : "☾";
      themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    };
    syncIcon();
    themeBtn.addEventListener("click", () => {
      const currentlyDark =
        root.getAttribute("data-theme") === "dark" ||
        (!root.getAttribute("data-theme") &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);
      const next = currentlyDark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("ag_theme", next);
      syncIcon();
    });
  }

  // Mobile menu toggle
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Marquee duplication on Home
  const marquee = document.getElementById("run");
  if (marquee) {
    marquee.textContent += marquee.textContent;
  }

  // Pre-fill subject dropdown from ?subject=...
  const subjectSelect = document.getElementById("subject");
  if (subjectSelect) {
    const params = new URLSearchParams(window.location.search);
    const requestedSubject = params.get("subject");
    if (requestedSubject) {
      const match = Array.from(subjectSelect.options).find(
        (opt) => opt.value.toLowerCase() === requestedSubject.toLowerCase() ||
                 opt.text.toLowerCase() === requestedSubject.toLowerCase()
      );
      if (match) {
        subjectSelect.value = match.value;
      }
    }
  }

  // Request form handler
  const form = document.getElementById("request-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (id) => (document.getElementById(id)?.value || "").trim();
      const name = val("name");
      const contact = val("contact");
      const subject = val("subject");
      const deadline = val("deadline");
      const taskType = val("task-type");
      const details = val("details");

      const msg =
        `Hi, I am ${name}.` +
        (contact ? ` Contact: ${contact}.` : "") +
        ` Subject: ${subject}.` +
        (taskType ? ` Type: ${taskType}.` : "") +
        ` Due: ${deadline}. ${details}`;

      if (PHONE) {
        window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      }

      const status = document.getElementById("form-status");
      if (status) {
        status.textContent = PHONE
          ? "Opening WhatsApp with your assignment brief..."
          : `Request prepared (demo mode — add your WhatsApp number in app.js to send live): "${msg}"`;
      }
    });
  }
})();
