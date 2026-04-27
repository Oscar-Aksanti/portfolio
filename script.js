const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const revealElements = document.querySelectorAll(".reveal");
const typingTarget = document.getElementById("typing-text");
const contactForm = document.querySelector(".contact-form");

const typingPhrases = [
  "Transformer les données en decisions business.",
  "Construire des dashboards clairs et utiles.",
  "Faire parler les chiffres pour mieux agir."
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function toggleMenu(forceClose = false) {
  if (!navToggle || !navMenu) return;

  const shouldOpen = forceClose ? false : !navMenu.classList.contains("is-open");
  navMenu.classList.toggle("is-open", shouldOpen);
  navToggle.setAttribute("aria-expanded", String(shouldOpen));
}

if (navToggle) {
  navToggle.addEventListener("click", () => toggleMenu());
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 760) {
      toggleMenu(true);
    }
  });
});

function setActiveNavLink() {
  const scrollPosition = window.scrollY + window.innerHeight * 0.25;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav-link[href="#${id}"]`);

    if (!link) return;

    const isActive = scrollPosition >= top && scrollPosition < top + height;
    link.classList.toggle("active", isActive);
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

function typeLoop() {
  if (!typingTarget) return;

  const currentPhrase = typingPhrases[phraseIndex];

  if (!isDeleting) {
    typingTarget.textContent = currentPhrase.slice(0, charIndex + 1);
    charIndex += 1;

    if (charIndex === currentPhrase.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    typingTarget.textContent = currentPhrase.slice(0, charIndex - 1);
    charIndex -= 1;

    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
    }
  }

  const speed = isDeleting ? 40 : 75;
  setTimeout(typeLoop, speed);
}

if (typingTarget) {
  typeLoop();
}

window.addEventListener("scroll", setActiveNavLink, { passive: true });
window.addEventListener("load", setActiveNavLink);

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const button = contactForm.querySelector("button");
    if (!button) return;

    const originalText = button.textContent;
    button.textContent = "Message preparé";
    button.disabled = true;

    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      contactForm.reset();
    }, 1800);
  });
}
