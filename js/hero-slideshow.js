// Hero Portrait Slideshow (cycles 2 images continuously)
(function () {
  const slideshow = document.getElementById('heroSlideshow');
  if (!slideshow) return;

  const slides = slideshow.querySelectorAll('.hero-slide');
  if (slides.length < 2) return;

  let currentIndex = 0;
  const intervalMs = 3500;

  setInterval(() => {
    slides[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add('active');
  }, intervalMs);
})();
