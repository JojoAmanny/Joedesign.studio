/**
 * Portfolio module — handles filtering and rendering portfolio items.
 */

/**
 * Filter portfolio items by category.
 * @param {Array} items - Array of portfolio item objects.
 * @param {string} filter - Category to filter by, or 'all'.
 * @returns {Array} Filtered items.
 */
function filterItems(items, filter) {
  if (filter === 'all') return items;
  return items.filter(item => item.cat === filter);
}

/**
 * Build the HTML string for a single portfolio item.
 * @param {Object} item - Portfolio item with title, url, cat.
 * @returns {string} HTML string.
 */
function buildItemHTML(item) {
  return `
    <img class="portfolio-thumb" src="${item.url}" alt="${item.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80'">
    <div class="portfolio-overlay">
      <div class="portfolio-title">${item.title}</div>
      <div class="portfolio-cat">${item.cat}</div>
    </div>
  `;
}

/**
 * Build empty state HTML when no items match the filter.
 * @returns {string} HTML string for the empty state.
 */
function buildEmptyStateHTML() {
  return `
    <div style="grid-column:1/-1; padding: 5rem 2rem; text-align:center; border: 1px dashed var(--text-dim); display:flex; flex-direction:column; align-items:center; gap:1rem;">
      <div style="font-size:2rem; color:var(--text-dim);">&#8853;</div>
      <p style="font-family:var(--font-display); font-size:1.1rem; font-weight:700; color:var(--text-muted);">Your work goes here</p>
      <p style="font-size:0.85rem; color:var(--text-dim); max-width:320px; line-height:1.7;">Click <strong style="color:var(--accent)">&#9881; Manage</strong> in the footer to upload your first project.</p>
    </div>`;
}

/**
 * Render the portfolio grid into a container element.
 * @param {HTMLElement} gridEl - The grid DOM element.
 * @param {Array} items - All portfolio items.
 * @param {string} activeFilter - Current active filter.
 */
function renderPortfolio(gridEl, items, activeFilter) {
  gridEl.innerHTML = '';
  const visible = filterItems(items, activeFilter);

  if (visible.length === 0) {
    gridEl.style.background = 'none';
    gridEl.innerHTML = buildEmptyStateHTML();
    return;
  }

  gridEl.style.background = 'var(--border)';
  visible.forEach(item => {
    const div = document.createElement('div');
    div.className = 'portfolio-item';
    div.dataset.cat = item.cat;
    div.innerHTML = buildItemHTML(item);
    gridEl.appendChild(div);
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { filterItems, buildItemHTML, buildEmptyStateHTML, renderPortfolio };
}
