// Filters and search for the /resources pages (all locales). The filter chips are built from the
// categories and types the cards actually have, so no chip can lead to an empty grid. If a search
// or filter combination matches nothing, the .resource-empty message is shown instead of a blank page.
function initResourceFilters() {
  const cards = Array.from(document.querySelectorAll<HTMLElement>('.resource-card'));
  if (cards.length === 0) return;
  const empty = document.querySelector<HTMLElement>('.resource-empty');
  const input = document.getElementById('resource-search') as HTMLInputElement | null;
  const button = document.querySelector<HTMLButtonElement>('.search-bar button');

  let vertical = 'all';
  let type = 'all';
  let query = '';

  const apply = () => {
    let shown = 0;
    for (const card of cards) {
      const text = (card.textContent || '').toLowerCase();
      const ok =
        (vertical === 'all' || card.dataset.category === vertical) &&
        (type === 'all' || card.dataset.type === type) &&
        (query === '' || text.includes(query));
      card.style.display = ok ? 'flex' : 'none';
      if (ok) shown++;
    }
    if (empty) empty.hidden = shown > 0;
  };

  const bindGroup = (group: string, set: (value: string) => void) => {
    const tags = Array.from(document.querySelectorAll<HTMLElement>(`[data-group="${group}"] .filter-tag`));
    for (const tag of tags) {
      tag.setAttribute('role', 'button');
      tag.tabIndex = 0;
      tag.setAttribute('aria-pressed', tag.classList.contains('active') ? 'true' : 'false');
      const choose = () => {
        for (const t of tags) {
          t.classList.remove('active');
          t.setAttribute('aria-pressed', 'false');
        }
        tag.classList.add('active');
        tag.setAttribute('aria-pressed', 'true');
        set(tag.dataset.filter || 'all');
        apply();
      };
      tag.addEventListener('click', choose);
      tag.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          choose();
        }
      });
    }
  };

  bindGroup('vertical', (v) => (vertical = v));
  bindGroup('type', (t) => (type = t));

  const readQuery = () => {
    query = (input?.value || '').trim().toLowerCase();
    apply();
  };
  input?.addEventListener('input', readQuery);
  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') button?.click();
  });
  button?.addEventListener('click', () => {
    readQuery();
    document.querySelector('.resource-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

initResourceFilters();
