// 2. Creatives Gallery Category Filtering
(function () {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const creativeItems = document.querySelectorAll('.creative-item');

  if (!filterButtons.length || !creativeItems.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selected = btn.getAttribute('data-filter');
      creativeItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        if (selected === 'all' || category === selected) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
})();
