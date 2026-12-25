const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (toggle && navLinks) {
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      navLinks.classList.remove("is-open");
    }
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();

const projectDetails = {
  signal: {
    kicker: "01 / ANALYTICS ENGINEERING",
    title: "Signal",
    summary: "A concept for turning operational metrics into clear trends, useful alerts, and confident decisions.",
    problem: "Teams often have plenty of data but struggle to see what needs attention first.",
    approach: "Create a focused dashboard with clear metrics, anomaly signals, and drill-down views.",
    capabilities: "Data modeling, reporting, visualization, trend analysis"
  },
  daymark: {
    kicker: "02 / FULL-STACK APPLICATION",
    title: "Daymark",
    summary: "A concept for a calm planning application that helps people organize work and keep priorities visible.",
    problem: "Task lists become noisy and make it difficult to understand what matters this week.",
    approach: "Connect a simple interface to structured tasks, schedules, and progress states.",
    capabilities: "Responsive UI, API design, application flows, product design"
  },
  commonplace: {
    kicker: "03 / AI ENGINEERING",
    title: "Commonplace",
    summary: "A concept for an AI knowledge assistant that helps users find and understand information across documents.",
    problem: "Useful information is often scattered across documents, guides, and team notes.",
    approach: "Build retrieval and answer flows that show relevant context alongside generated responses.",
    capabilities: "Document search, AI assistance, knowledge systems, source context"
  }
};

const dialog = document.querySelector("#project-dialog");

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];
    if (!project || !dialog) return;

    document.querySelector("#dialog-kicker").textContent = project.kicker;
    document.querySelector("#dialog-title").textContent = project.title;
    document.querySelector("#dialog-summary").textContent = project.summary;
    document.querySelector("#dialog-problem").textContent = project.problem;
    document.querySelector("#dialog-approach").textContent = project.approach;
    document.querySelector("#dialog-capabilities").textContent = project.capabilities;
    dialog.showModal();
  });
});

document.querySelector(".dialog-close")?.addEventListener("click", () => dialog?.close());

dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const observedSections = document.querySelectorAll(
  "main section[id], .project-card, .about-grid, .approach-grid, .approach-list article"
);

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("enhanced");

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  observedSections.forEach((section) => revealObserver.observe(section));
}
