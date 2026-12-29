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
    summary: "A small support-operations dashboard that turns ticket data into a clear view of service health.",
    problem: "Support leads need to spot growing backlogs and slow resolution times before customers feel the impact.",
    approach: "Clean a sample ticket dataset, define a few operational KPIs, and present volume, backlog, and resolution trends in one page.",
    capabilities: "SQL, Python, data cleaning, KPI design, Power BI, data storytelling"
  },
  daymark: {
    kicker: "02 / FULL-STACK APPLICATION",
    title: "Daymark",
    summary: "A compact team task board that makes ownership, due dates, and progress easy to scan.",
    problem: "Managers need a quick way to see who owns each task, what is due, and where work is blocked.",
    approach: "Build a responsive board with create, read, update, and delete flows, plus filters for owner, due date, and status.",
    capabilities: "React, JavaScript, responsive UI, REST APIs, SQL, CRUD workflows"
  },
  commonplace: {
    kicker: "03 / AI ENGINEERING",
    title: "Commonplace",
    summary: "A focused document Q&A demo designed to make answers traceable and avoid unsupported claims.",
    problem: "People lose time searching internal guides and need to know whether an answer is backed by the source material.",
    approach: "Index a small set of documents, retrieve relevant passages, cite sources in answers, and test questions the system should decline.",
    capabilities: "Python, LLM APIs, retrieval-augmented generation, embeddings, citations, evaluation"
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

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!contactForm) return;

  const submitButton = contactForm.querySelector(".contact-submit");
  const submitLabel = contactForm.querySelector(".submit-label");
  const formData = new FormData(contactForm);

  if (formData.get("honeypot")) return;

  submitButton.disabled = true;
  submitLabel.textContent = "Sending...";
  formStatus.textContent = "";

  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: "service_c5cagjh",
        template_id: "template_ly8rkna",
        user_id: "Tmj6aRp-dSJy9dKEB",
        template_params: {
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message")
        }
      })
    });

    const responseBody = await response.text();
    if (!response.ok) {
      throw new Error(responseBody || `EmailJS returned ${response.status}`);
    }

    contactForm.reset();
    formStatus.className = "form-status is-success";
    formStatus.textContent = "Thanks! Your message has been sent.";
  } catch (error) {
    console.error("Contact form could not be sent:", error);
    formStatus.className = "form-status is-error";
    const details = error instanceof Error ? error.message : "Unknown network error";
    formStatus.textContent = `Unable to send (${details.slice(0, 200)}). Please use LinkedIn or GitHub below.`;
  } finally {
    submitButton.disabled = false;
    submitLabel.textContent = "Send message";
  }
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
