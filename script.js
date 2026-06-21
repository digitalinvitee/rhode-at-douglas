const intro = document.getElementById("intro");
const site = document.getElementById("site");
const slides = document.querySelectorAll(".intro-slide");
const enterBtn = document.getElementById("enterBtn");

if (intro && site) {
  document.body.style.overflow = "hidden";
}

let currentSlide = 0;
const slideDuration = 2600;

function nextSlide() {
  if (!slides.length) return;
  if (currentSlide >= slides.length - 1) return;

  slides[currentSlide].classList.remove("active");
  currentSlide++;
  slides[currentSlide].classList.add("active");

  if (currentSlide < slides.length - 1) {
    setTimeout(nextSlide, slideDuration);
  }
}

setTimeout(nextSlide, slideDuration);

function openSite() {
  if (!intro || !site) return;

  intro.style.transition = "opacity 1s ease";
  intro.style.opacity = "0";

  setTimeout(() => {
    intro.style.display = "none";
    site.classList.remove("hidden");
    document.body.style.overflow = "auto";
    window.scrollTo(0, 0);
  }, 1000);
}

if (enterBtn) {
  enterBtn.addEventListener("click", openSite);
}

/* SCROLL REVEAL */

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach(el => observer.observe(el));

/* COUNTDOWN */

const targetDate = new Date("2026-07-18T18:00:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const now = Date.now();
  const diff = targetDate - now;

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  daysEl.textContent = String(
    Math.floor(diff / (1000 * 60 * 60 * 24))
  ).padStart(2, "0");

  hoursEl.textContent = String(
    Math.floor((diff / (1000 * 60 * 60)) % 24)
  ).padStart(2, "0");

  minutesEl.textContent = String(
    Math.floor((diff / (1000 * 60)) % 60)
  ).padStart(2, "0");

  secondsEl.textContent = String(
    Math.floor((diff / 1000) % 60)
  ).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* RSVP */

const form = document.getElementById("rsvpForm");
const message = document.getElementById("formMessage");

if (form && message) {
  form.addEventListener("submit", e => {
    e.preventDefault();

    const response =
      form.querySelector("input[name='response']:checked")?.value;

    message.textContent =
      response === "accept"
        ? "Thank you. We look forward to welcoming you."
        : "Thank you for your response.";

    form.reset();
  });
}
const langButtons = document.querySelectorAll(".lang-btn");
let currentLang = "en";

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-en][data-de]").forEach(el => {
    el.textContent = el.dataset[lang];
  });

  document.querySelectorAll("[data-placeholder-en][data-placeholder-de]").forEach(input => {
    input.placeholder = lang === "de"
      ? input.dataset.placeholderDe
      : input.dataset.placeholderEn;
  });

  langButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

langButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.lang);
  });
});