document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  const filters = document.getElementById('filters');
  const posters = document.querySelectorAll('#gallery .poster');

  if (filters && posters.length) {
    filters.addEventListener('click', (event) => {
      const button = event.target.closest('.filter');
      if (!button) return;

      filters.querySelectorAll('.filter').forEach((f) => f.classList.remove('active'));
      button.classList.add('active');

      const filter = button.dataset.filter;
      posters.forEach((poster) => {
        const show = filter === 'all' || poster.dataset.cat === filter;
        poster.classList.toggle('hidden', !show);
      });
    });
  }

  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
