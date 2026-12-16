// 4. Inquiry Form Interactive Confirmation Toast
(function () {
  const inquiryForm = document.getElementById('inquiryForm');
  const toastBanner = document.getElementById('toastBanner');

  if (!inquiryForm || !toastBanner) return;

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    toastBanner.classList.add('show');
    inquiryForm.reset();
  });
})();
