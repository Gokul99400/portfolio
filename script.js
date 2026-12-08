const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function setupTheme() {
  const root = document.documentElement;
  const button = $("#themeToggle");
  if (!button) return;

  const updateMeta = () => {
    const theme = root.dataset.theme === "light" ? "light" : "dark";
    const next = theme === "dark" ? "light" : "dark";
    button.setAttribute("aria-label", `Switch to ${next} theme`);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#080c14" : "#f7f9fc";
  };

  updateMeta();

  button.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("portfolio-theme", root.dataset.theme);
    } catch {
      // Storage may be unavailable in restricted contexts.
    }
    updateMeta();
  });
}

function setupMenu() {
  const button = $("#menuToggle");
  const menu = $("#primaryMenu");
  if (!button || !menu) return;

  const setOpen = open => {
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  };

  button.addEventListener("click", () => {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", event => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) setOpen(false);
  });
}

function setupShotSwitchers() {
  $$("[data-gallery]").forEach(gallery => {
    const stageImg = $(".shot-zoom-btn img", gallery);
    const zoomBtn = $(".shot-zoom-btn", gallery);
    const captionBar = $(".shot-caption-bar", gallery);
    const thumbs = $$(".shot-thumb", gallery);
    if (!stageImg || !zoomBtn || !thumbs.length) return;

    thumbs.forEach(thumb => {
      thumb.addEventListener("click", () => {
        const src = thumb.dataset.src;
        const alt = thumb.dataset.alt || "";
        const caption = thumb.dataset.caption || alt;

        stageImg.src = src;
        stageImg.alt = alt;
        zoomBtn.dataset.zoomImage = src;
        zoomBtn.dataset.zoomCaption = caption;
        if (captionBar) captionBar.textContent = caption;

        thumbs.forEach(btn => btn.classList.remove("is-active"));
        thumb.classList.add("is-active");
      });
    });
  });
}

function setupImageDialog() {
  const dialog = $("#imageDialog");
  const dialogImg = $("#dialogImage");
  const caption = $("#imageCaption");
  if (!dialog || !dialogImg || !caption) return;

  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-zoom-image]");
    if (!trigger) return;

    const img = trigger.querySelector("img");
    dialogImg.src = trigger.dataset.zoomImage;
    dialogImg.alt = img ? img.alt : (trigger.dataset.zoomCaption || "Screenshot preview");
    caption.textContent = trigger.dataset.zoomCaption || dialogImg.alt;
    dialog.showModal();
  });

  $$("[data-close-image]").forEach(btn => {
    btn.addEventListener("click", () => dialog.close());
  });

  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    dialogImg.removeAttribute("src");
    dialogImg.alt = "";
  });
}

function setupScrollEffects() {
  const navLinks = $$("#primaryMenu a[href^='#']");
  const sections = $$("main section[id]");
  const backToTop = $("#backToTop");

  if ("IntersectionObserver" in window) {
    if (navLinks.length && sections.length) {
      const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          navLinks.forEach(link => {
            if (link.hash === `#${entry.target.id}`) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      }, { rootMargin: "-30% 0px -60% 0px" });
      sections.forEach(section => sectionObserver.observe(section));
    }

    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08 });

    $$(".section, .project-card, .timeline-card, .edu-card, .cert-panel, .detail-section").forEach(el => {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
  }

  if (backToTop) {
    const toggleTop = () => backToTop.classList.toggle("visible", window.scrollY > 520);
    window.addEventListener("scroll", toggleTop, { passive: true });
    toggleTop();
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
}

function setupCopyEmail() {
  const copyBtn = $("#copyEmailBtn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async event => {
    event.preventDefault();
    event.stopPropagation();
    const email = copyBtn.dataset.email || "sgokulkumar75@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1800);
    } catch {
      copyBtn.textContent = email;
    }
  });
}

function setupContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  const fields = [
    { input: $("#contactName"), error: $("#nameError"), validate: val => val.trim() ? "" : "Please enter your name." },
    { input: $("#contactEmail"), error: $("#emailError"), validate: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? "" : "Enter a valid email address." },
    { input: $("#contactSubject"), error: $("#subjectError"), validate: val => val.trim() ? "" : "Please add a subject." },
    { input: $("#contactMessage"), error: $("#messageError"), validate: val => val.trim().length >= 10 ? "" : "Please write at least 10 characters." }
  ];

  fields.forEach(({ input, error, validate }) => {
    input.addEventListener("input", () => {
      const msg = validate(input.value);
      error.textContent = msg;
      input.setAttribute("aria-invalid", String(Boolean(msg)));
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    let valid = true;
    fields.forEach(({ input, error, validate }) => {
      const msg = validate(input.value);
      error.textContent = msg;
      input.setAttribute("aria-invalid", String(Boolean(msg)));
      if (msg) valid = false;
    });

    const status = $("#formStatus");
    if (!valid) {
      status.textContent = "Please fix the highlighted fields before sending.";
      const firstInvalid = fields.find(({ input }) => input.getAttribute("aria-invalid") === "true");
      if (firstInvalid) firstInvalid.input.focus();
      return;
    }

    const subject = encodeURIComponent($("#contactSubject").value.trim());
    const body = encodeURIComponent(
      `${$("#contactMessage").value.trim()}\n\nFrom: ${$("#contactName").value.trim()} (${$("#contactEmail").value.trim()})`
    );
    status.textContent = "Opening your email client. You can also write directly to sgokulkumar75@gmail.com.";
    window.location.href = `mailto:sgokulkumar75@gmail.com?subject=${subject}&body=${body}`;
  });
}

setupTheme();
setupMenu();
setupShotSwitchers();
setupImageDialog();
setupScrollEffects();
setupCopyEmail();
setupContactForm();

const yearEl = $("#currentYear");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Hero background: a small "embedding space". The cursor is a query that links to its nearest neighbours.
(function () {
  const wrap = document.querySelector(".hero-wrap");
  if (!wrap) return;
  const canvas = document.createElement("canvas");
  canvas.className = "hero-net";
  canvas.setAttribute("aria-hidden", "true");
  wrap.prepend(canvas);
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const points = Array.from({ length: innerWidth < 700 ? 45 : 100 }, () => ({
    x: Math.random(), y: Math.random(),
    vx: (Math.random() - 0.5) * 0.0004, vy: (Math.random() - 0.5) * 0.0004
  }));
  let w = 0, h = 0, query = null;

  function draw() {
    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue("--accent");
    const spark = css.getPropertyValue("--spark");
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.55;
    points.forEach(p => {
      if (!still) {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
      }
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, 2.2, 0, 7);
      ctx.fill();
    });
    const q = query || { x: w * 0.55, y: h * 0.3 };
    const distance = p => Math.hypot(p.x * w - q.x, p.y * h - q.y);
    ctx.strokeStyle = ctx.fillStyle = spark;
    ctx.globalAlpha = 0.7;
    [...points].sort((a, b) => distance(a) - distance(b)).slice(0, 5).forEach(p => {
      ctx.beginPath();
      ctx.moveTo(q.x, q.y);
      ctx.lineTo(p.x * w, p.y * h);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.arc(q.x, q.y, 5, 0, 7);
    ctx.fill();
  }
  function resize() {
    const ratio = devicePixelRatio || 1;
    w = wrap.clientWidth;
    h = wrap.clientHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }
  new ResizeObserver(resize).observe(wrap);
  wrap.addEventListener("pointermove", e => {
    const box = wrap.getBoundingClientRect();
    query = { x: e.clientX - box.left, y: e.clientY - box.top };
    if (still) draw();
  });
  if (!still) (function loop() { draw(); requestAnimationFrame(loop); })();
})();
