// Mentorship Portrait Slideshows (each cycles 3 images continuously)
(function () {
  const slideshows = document.querySelectorAll('.mentor-slideshow');
  if (!slideshows.length) return;

  const intervalMs = 3500;

  slideshows.forEach((slideshow) => {
    const slides = slideshow.querySelectorAll('.mentor-slide');
    if (slides.length < 2) return;

    let currentIndex = 0;

    setInterval(() => {
      slides[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add('active');
    }, intervalMs);
  });
})();
