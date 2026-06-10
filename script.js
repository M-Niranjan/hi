const body = document.body;
const loader = document.getElementById("loader");
const toggleBtn = document.getElementById("theme-toggle");
const typingTarget = document.getElementById("typing-text");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const previewTitle = document.getElementById("preview-title");
const previewDescription = document.getElementById("preview-description");
const previewFrame = document.getElementById("preview-frame");
const cursorDot = document.getElementById("cursor-dot");
const cursorRing = document.getElementById("cursor-ring");

const previewData = {
  "Quiz Web Application": {
    description: "React-driven quiz app with dynamic questions, timer logic, and real-time score state.",
    frame: "linear-gradient(130deg, rgba(52,240,255,0.4), rgba(27,66,135,0.3))"
  },
  "Movie Database Website": {
    description: "Responsive movie explorer with clean browsing, smooth transitions, and visual hierarchy.",
    frame: "linear-gradient(130deg, rgba(92,255,157,0.35), rgba(2,86,75,0.4))"
  },
  "Developer OS Portfolio": {
    description: "Immersive app-window storytelling layout with particles, timeline flow, and interactive cards.",
    frame: "linear-gradient(130deg, rgba(255,190,85,0.36), rgba(116,64,255,0.3))"
  }
};

const introLines = [
  "Initializing full-stack workflow...",
  "Loading AI + web + data exploration...",
  "System status: Ready to build impactful products."
];

function initLoader() {
  body.classList.add("loading");
  window.setTimeout(() => {
    loader.classList.add("is-hidden");
    body.classList.remove("loading");
  }, 2300);
}

function initTypingEffect(lines, target) {
  let lineIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentLine = lines[lineIndex];
    const visibleText = currentLine.slice(0, charIndex);
    target.textContent = visibleText;

    if (!isDeleting && charIndex < currentLine.length) {
      charIndex += 1;
      window.setTimeout(type, 54);
      return;
    }

    if (!isDeleting && charIndex === currentLine.length) {
      isDeleting = true;
      window.setTimeout(type, 1350);
      return;
    }

    if (isDeleting && charIndex > 0) {
      charIndex -= 1;
      window.setTimeout(type, 32);
      return;
    }

    isDeleting = false;
    lineIndex = (lineIndex + 1) % lines.length;
    window.setTimeout(type, 260);
  }

  type();
}

function initThemeToggle() {
  const storedTheme = localStorage.getItem("theme");
  if (storedTheme === "light") {
    body.dataset.theme = "light";
    toggleBtn.textContent = "DARK MODE";
  }

  toggleBtn.addEventListener("click", () => {
    const nextTheme = body.dataset.theme === "dark" ? "light" : "dark";
    body.dataset.theme = nextTheme;
    toggleBtn.textContent = nextTheme === "dark" ? "LIGHT MODE" : "DARK MODE";
    localStorage.setItem("theme", nextTheme);
    playUiTone(nextTheme === "dark" ? 330 : 520, 0.06);
  });
}

function initFiltering() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");

      const filter = button.dataset.filter;
      projectCards.forEach((card) => {
        const categories = card.dataset.category;
        const showCard = filter === "all" || categories.includes(filter);
        card.style.display = showCard ? "block" : "none";
      });
    });
  });
}

function initProjectPreview() {
  function updatePreview(card) {
    const title = card.querySelector("h3")?.textContent || "Project";
    const data = previewData[title];
    previewTitle.textContent = title;
    previewDescription.textContent = data?.description || "Preview unavailable.";
    previewFrame.style.background = data?.frame || "linear-gradient(120deg, #2d7, #3af)";
  }

  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", () => updatePreview(card));
    card.addEventListener("focus", () => updatePreview(card));
  });
}

function initRevealAnimations() {
  const revealEls = document.querySelectorAll(".reveal");

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    revealEls.forEach((element, index) => {
      gsap.to(element, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: index * 0.03,
        scrollTrigger: {
          trigger: element,
          start: "top 82%"
        }
      });
    });

    gsap.to("#particle-canvas", {
      yPercent: 4,
      ease: "none",
      scrollTrigger: {
        scrub: 1
      }
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((element) => observer.observe(element));
}

function initParticleCanvas() {
  const canvas = document.getElementById("particle-canvas");
  const context = canvas.getContext("2d");
  const particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles.length = 0;
    const count = Math.min(120, Math.floor(window.innerWidth / 12));

    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.8 + 0.4,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45
      });
    }
  }

  function draw() {
    const isLight = body.dataset.theme === "light";
    context.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x > canvas.width) particle.x = 0;
      if (particle.x < 0) particle.x = canvas.width;
      if (particle.y > canvas.height) particle.y = 0;
      if (particle.y < 0) particle.y = canvas.height;

      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = isLight ? "rgba(0, 104, 255, 0.35)" : "rgba(92, 255, 157, 0.45)";
      context.fill();
    });

    requestAnimationFrame(draw);
  }

  resizeCanvas();
  createParticles();
  draw();

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });
}

function initCustomCursor() {
  if (window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let ringX = x;
  let ringY = y;

  document.addEventListener("mousemove", (event) => {
    x = event.clientX;
    y = event.clientY;
    cursorDot.style.left = `${x}px`;
    cursorDot.style.top = `${y}px`;
  });

  function animateRing() {
    ringX += (x - ringX) * 0.16;
    ringY += (y - ringY) * 0.16;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }

  animateRing();

  const interactiveElements = document.querySelectorAll("a, button, .project-card, .skill-card");
  interactiveElements.forEach((element) => {
    element.addEventListener("mouseenter", () => {
      cursorRing.classList.add("is-active");
      playUiTone(490, 0.03);
    });

    element.addEventListener("mouseleave", () => {
      cursorRing.classList.remove("is-active");
    });
  });
}

let audioContext;

function playUiTone(freq = 420, duration = 0.04) {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = freq;
    gain.gain.value = 0.001;

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    gain.gain.exponentialRampToValueAtTime(0.015, audioContext.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
    oscillator.stop(audioContext.currentTime + duration);
  } catch (error) {
    // Audio feedback is optional.
  }
}

function initSmoothNavFeedback() {
  document.querySelectorAll(".floating-nav a, .hero-window__cta").forEach((link) => {
    link.addEventListener("click", () => {
      playUiTone(380, 0.05);
    });
  });
}

initLoader();
initTypingEffect(introLines, typingTarget);
initThemeToggle();
initFiltering();
initProjectPreview();
initRevealAnimations();
initParticleCanvas();
initCustomCursor();
initSmoothNavFeedback();
