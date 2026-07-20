const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    }
  },
  { threshold: 0.15 },
);

document.querySelectorAll('.metrics div, .feature-card, .process, .cta').forEach((element) => {
  element.classList.add('reveal');
  observer.observe(element);
});
