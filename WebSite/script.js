document.addEventListener("DOMContentLoaded", () => {
  // Fade-in animation (your old code)
  const elements = document.querySelectorAll('.brand-card, .content, .hero');
  elements.forEach((el, i) => {
    el.style.opacity = 0;
    setTimeout(() => {
      el.style.transition = "opacity 1s ease";
      el.style.opacity = 1;
    }, 300 * i);
  });

  // Bottle slider arrows
  const grid = document.querySelector('.bottle-grid');
  const leftBtn = document.querySelector('.scroll-left');
  const rightBtn = document.querySelector('.scroll-right');

  if (grid && leftBtn && rightBtn) {
    leftBtn.addEventListener('click', () => {
      grid.scrollBy({ left: -350, behavior: 'smooth' });
    });

    rightBtn.addEventListener('click', () => {
      grid.scrollBy({ left: 350, behavior: 'smooth' });
    });
  }
});

// Bottle carousel scroll
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".bottle-carousel");
  const next = document.getElementById("nextBtn");
  const prev = document.getElementById("prevBtn");

  if (carousel && next && prev) {
    next.addEventListener("click", () => {
      carousel.scrollBy({ left: 320, behavior: "smooth" });
    });
    prev.addEventListener("click", () => {
      carousel.scrollBy({ left: -320, behavior: "smooth" });
    });
  }
});

