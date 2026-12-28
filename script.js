document.getElementById('year').textContent = new Date().getFullYear();
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.asset-card');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  cards.forEach(card => card.hidden = filter !== 'all' && card.dataset.category !== filter);
}));
