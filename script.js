const SKILLS = [
  { title: "Programming", items: ["Python", "C", "Java", "SQL", "JavaScript", "TypeScript"] },
  { title: "AI & Data Science", items: ["Machine Learning", "Pandas", "NumPy", "Matplotlib", "Scikit-learn", "TensorFlow", "Keras", "Data Analysis", "Data Visualization"] },
  { title: "Backend", items: ["FastAPI", "REST APIs", "SQLAlchemy", "PostgreSQL"] },
  { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "Vite"] },
  { title: "Tools & Platforms", items: ["Git", "GitHub", "Docker", "Google Colab", "Streamlit", "Plotly", "VS Code", "Vercel"] }
];

const PROJECTS = {
  think: {
    title: "ThinkPlacement",
    category: "AI-powered learning and placement preparation platform",
    status: "Live",
    summary: "ThinkPlacement helps students build technical knowledge, practice their skills, and prepare for placement opportunities.",
    problem: "Students need structured, engaging ways to prepare for placement opportunities and understand their learning progress.",
    focus: "AI-assisted learning, adaptive practice, mock assessments, student performance analytics, hints and explanations, and progress tracking.",
    features: ["AI-assisted learning", "Adaptive practice", "Mock assessments", "Student performance analytics", "AI hints and explanations", "Learning progress tracking", "Administrative dashboard"],
    technologies: ["Python", "FastAPI", "React", "PostgreSQL", "SQLAlchemy", "AI integration", "Vite", "Tailwind CSS"],
    demo: "https://think-placement.vercel.app/"
  },
  tnea: {
    title: "TNEA AI Counselling Assistant",
    category: "AI and data-driven recommendation system",
    status: "Project",
    summary: "An AI-powered counselling assistant helping students explore engineering admission possibilities through TNEA cutoff data.",
    problem: "Students can find it difficult to compare college and branch options from cutoff datasets.",
    focus: "Pandas filtering over cutoff data produces recommendations and rankings. The LLM handles conversational interaction and intent extraction.",
    features: ["Community-based filtering", "College recommendations", "District filtering", "Branch selection", "Conversational interface", "Dataset-driven recommendations"],
    technologies: ["Python", "Pandas", "Streamlit", "TNEA cutoff data", "LLM integration"],
    repo: "https://github.com/Gokul99400/tnea_final"
  },
  wealth: {
    title: "Road to Wealth",
    category: "Financial literacy game development",
    status: "In development",
    summary: "An interactive educational game designed to help students learn financial literacy and better understand money management.",
    problem: "Make financial literacy more approachable for students through an engaging learning experience.",
    focus: "The game is in development with an interactive board, financial quizzes, learning activities, wealth tracking, and knowledge points. Multiplayer functionality is in progress.",
    features: ["Interactive game board", "Financial quizzes", "Learning activities", "Wealth tracking", "Knowledge points", "Multiplayer functionality (in progress)"],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Socket.IO"]
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function renderSkills() {
  $("#skillGrid").innerHTML = SKILLS.map((group, index) => `
    <article class="skill-card">
      <div class="skill-card-head"><h3>${group.title}</h3><span class="skill-index">0${index + 1}</span></div>
      <div class="skill-tags">${group.items.map(item => `<span>${item}</span>`).join("")}</div>
    </article>
  `).join("");
}

function setupTheme() {
  const root = document.documentElement;
  const button = $("#themeToggle");
  const updateLabel = () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    button.setAttribute("aria-label", `Switch to ${next} theme`);
    document.querySelector('meta[name="theme-color"]').content = root.dataset.theme === "light" ? "#f7f8fb" : "#111621";
  };
  updateLabel();
  button.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("portfolio-theme", root.dataset.theme);
    } catch {
      // Theme switching remains available when browser storage is disabled.
    }
    updateLabel();
  });
}

function setupMenu() {
  const button = $("#menuToggle");
  const menu = $("#primaryMenu");
  const setOpen = open => {
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  };

  button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", event => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setOpen(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setOpen(false);
  });
}

function setupProjectDialog() {
  const dialog = $("#projectDialog");
  const title = $("#dialogTitle");
  const category = $("#dialogCategory");
  const body = $("#dialogBody");

  $("#projects").addEventListener("click", event => {
    const button = event.target.closest("[data-project]");
    if (!button) return;
    const project = PROJECTS[button.dataset.project];
    if (!project) return;

    title.textContent = project.title;
    category.textContent = project.category;
    body.innerHTML = `
      <p>${project.summary}</p>
      <h3>The opportunity</h3><p>${project.problem}</p>
      <h3>Project focus</h3><p>${project.focus}</p>
      <h3>Features</h3><ul>${project.features.map(feature => `<li>${feature}</li>`).join("")}</ul>
      <div class="tech-list">${project.technologies.map(technology => `<span>${technology}</span>`).join("")}</div>
      <div class="project-actions dialog-actions">
        ${project.demo ? `<a class="button button-primary" href="${project.demo}" target="_blank" rel="noopener noreferrer">Visit live demo <span aria-hidden="true">↗</span></a>` : ""}
        ${project.repo ? `<a class="button button-dark" href="${project.repo}" target="_blank" rel="noopener noreferrer">View on GitHub <span aria-hidden="true">↗</span></a>` : ""}
        ${!project.demo && !project.repo ? `<span class="eyebrow">Repository link not provided</span>` : ""}
      </div>
    `;
    dialog.showModal();
  });

  $$("[data-close-dialog]").forEach(button => button.addEventListener("click", () => dialog.close()));
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}

function setupImageDialog() {
  const dialog = $("#imageDialog");
  const image = $("#dialogImage");
  const caption = $("#imageCaption");

  $("#projects").addEventListener("click", event => {
    const button = event.target.closest("[data-image]");
    if (!button) return;
    image.src = button.dataset.image;
    image.alt = button.querySelector("img").alt;
    caption.textContent = button.dataset.caption;
    dialog.showModal();
  });

  $$("[data-close-image]").forEach(button => button.addEventListener("click", () => dialog.close()));
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    image.removeAttribute("src");
    image.alt = "";
  });
}

function setupScrollEffects() {
  const navLinks = $$("#primaryMenu a");
  const sections = $$("main section[id]");
  const backToTop = $("#backToTop");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-34% 0px -58% 0px" });
    sections.forEach(section => sectionObserver.observe(section));

    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: .08 });
    $$(".section, .project-feature, .screenshot-gallery, .resume-band").forEach(element => {
      element.classList.add("reveal");
      revealObserver.observe(element);
    });
  }

  const updateBackToTop = () => backToTop.classList.toggle("visible", window.scrollY > 560);
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function setupContactForm() {
  const form = $("#contactForm");
  const fields = [
    { input: $("#contactName"), error: $("#nameError"), validate: value => value.trim() ? "" : "Please enter your name." },
    { input: $("#contactEmail"), error: $("#emailError"), validate: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Enter a valid email address." },
    { input: $("#contactSubject"), error: $("#subjectError"), validate: value => value.trim() ? "" : "Please add a subject." },
    { input: $("#contactMessage"), error: $("#messageError"), validate: value => value.trim().length >= 10 ? "" : "Please write at least 10 characters." }
  ];

  fields.forEach(({ input, error, validate }) => {
    input.addEventListener("input", () => {
      const message = validate(input.value);
      error.textContent = message;
      input.setAttribute("aria-invalid", String(Boolean(message)));
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    let valid = true;
    fields.forEach(({ input, error, validate }) => {
      const message = validate(input.value);
      error.textContent = message;
      input.setAttribute("aria-invalid", String(Boolean(message)));
      if (message) valid = false;
    });

    const status = $("#formStatus");
    if (!valid) {
      status.textContent = "Please correct the highlighted fields before continuing.";
      fields.find(({ input }) => input.getAttribute("aria-invalid") === "true").input.focus();
      return;
    }

    const subject = encodeURIComponent($("#contactSubject").value.trim());
    const body = encodeURIComponent(`${$("#contactMessage").value.trim()}\n\nFrom: ${$("#contactName").value.trim()} (${$("#contactEmail").value.trim()})`);
    status.textContent = "Opening your email app. If it does not open, email sgokulkumar75@gmail.com.";
    window.location.href = `mailto:sgokulkumar75@gmail.com?subject=${subject}&body=${body}`;
  });
}

renderSkills();
setupTheme();
setupMenu();
setupProjectDialog();
setupImageDialog();
setupScrollEffects();
setupContactForm();
$("#currentYear").textContent = String(new Date().getFullYear());
