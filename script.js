const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    navToggle.setAttribute("aria-expanded", isOpen);
  });
}

const counters = document.querySelectorAll("[data-counter]");
const animateCounters = () => {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.counter || 0);
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      counter.textContent = Math.floor(progress * target);
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  });
};

const observer = new IntersectionObserver(
  (entries, obs) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      animateCounters();
      obs.disconnect();
    }
  },
  { threshold: 0.4 }
);

if (counters.length) {
  observer.observe(counters[0]);
}

const slider = document.querySelector("[data-slider]");
const slideButtons = document.querySelectorAll("[data-slide]");
let slideIndex = 0;

const updateSlider = () => {
  if (!slider) return;
  slider.style.transform = `translateX(-${slideIndex * 100}%)`;
  slider.style.transition = "transform 0.4s ease";
};

slideButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.dataset.slide;
    const totalSlides = slider?.children.length || 0;
    if (!totalSlides) return;

    slideIndex =
      direction === "next"
        ? (slideIndex + 1) % totalSlides
        : (slideIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
  });
});

const modalButtons = document.querySelectorAll("[data-modal-target]");
const modalCloses = document.querySelectorAll("[data-modal-close]");

modalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const modal = document.getElementById(button.dataset.modalTarget);
    if (!modal) return;
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  });
});

modalCloses.forEach((button) => {
  button.addEventListener("click", () => {
    const modal = button.closest(".modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  });
});

window.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  document.querySelectorAll(".modal.active").forEach((modal) => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  });
});
