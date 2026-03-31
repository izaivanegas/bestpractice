function filterArticles(category) {
  const items = document.querySelectorAll('.article-item');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach((btn) => btn.classList.remove('active'));
  event.currentTarget.classList.add('active');

  items.forEach((item) => {
    if (category === 'all' || item.dataset.category === category) {
      item.classList.remove('hidden');
    } else {
      item.classList.add('hidden');
    }
  });
}
