const { filterItems, buildItemHTML, buildEmptyStateHTML, renderPortfolio } = require('../src/portfolio');

const sampleItems = [
  { id: 1, title: 'Flyer Design', cat: 'graphics', url: 'https://example.com/1.jpg' },
  { id: 2, title: 'Brand Identity', cat: 'graphics', url: 'https://example.com/2.jpg' },
  { id: 3, title: 'Website MineCloud', cat: 'web', url: 'https://example.com/3.jpg' },
  { id: 4, title: 'Studio Shoot', cat: 'photo', url: 'https://example.com/4.jpg' },
  { id: 5, title: 'Promo Video', cat: 'video', url: 'https://example.com/5.jpg' },
];

describe('portfolio - filterItems', () => {
  test('returns all items when filter is "all"', () => {
    const result = filterItems(sampleItems, 'all');
    expect(result).toEqual(sampleItems);
    expect(result).toHaveLength(5);
  });

  test('filters by "graphics" category', () => {
    const result = filterItems(sampleItems, 'graphics');
    expect(result).toHaveLength(2);
    expect(result.every(i => i.cat === 'graphics')).toBe(true);
  });

  test('filters by "web" category', () => {
    const result = filterItems(sampleItems, 'web');
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Website MineCloud');
  });

  test('filters by "photo" category', () => {
    const result = filterItems(sampleItems, 'photo');
    expect(result).toHaveLength(1);
    expect(result[0].cat).toBe('photo');
  });

  test('filters by "video" category', () => {
    const result = filterItems(sampleItems, 'video');
    expect(result).toHaveLength(1);
    expect(result[0].cat).toBe('video');
  });

  test('returns empty array for nonexistent category', () => {
    const result = filterItems(sampleItems, 'audio');
    expect(result).toHaveLength(0);
  });

  test('handles empty items array', () => {
    expect(filterItems([], 'all')).toEqual([]);
    expect(filterItems([], 'graphics')).toEqual([]);
  });
});

describe('portfolio - buildItemHTML', () => {
  test('includes the item title', () => {
    const html = buildItemHTML(sampleItems[0]);
    expect(html).toContain('Flyer Design');
  });

  test('includes the item URL in img src', () => {
    const html = buildItemHTML(sampleItems[0]);
    expect(html).toContain('src="https://example.com/1.jpg"');
  });

  test('includes the item category', () => {
    const html = buildItemHTML(sampleItems[2]);
    expect(html).toContain('web');
  });

  test('includes lazy loading attribute', () => {
    const html = buildItemHTML(sampleItems[0]);
    expect(html).toContain('loading="lazy"');
  });

  test('includes onerror fallback', () => {
    const html = buildItemHTML(sampleItems[0]);
    expect(html).toContain('onerror');
    expect(html).toContain('unsplash');
  });
});

describe('portfolio - buildEmptyStateHTML', () => {
  test('returns placeholder content', () => {
    const html = buildEmptyStateHTML();
    expect(html).toContain('Your work goes here');
  });

  test('includes manage instruction', () => {
    const html = buildEmptyStateHTML();
    expect(html).toContain('Manage');
  });
});

describe('portfolio - renderPortfolio', () => {
  let gridEl;

  beforeEach(() => {
    gridEl = document.createElement('div');
  });

  test('renders all items when filter is "all"', () => {
    renderPortfolio(gridEl, sampleItems, 'all');
    expect(gridEl.querySelectorAll('.portfolio-item')).toHaveLength(5);
  });

  test('renders filtered items only', () => {
    renderPortfolio(gridEl, sampleItems, 'graphics');
    expect(gridEl.querySelectorAll('.portfolio-item')).toHaveLength(2);
  });

  test('renders empty state when no items match', () => {
    renderPortfolio(gridEl, sampleItems, 'audio');
    expect(gridEl.innerHTML).toContain('Your work goes here');
    expect(gridEl.style.background).toBe('none');
  });

  test('renders portfolio items into the grid when items exist', () => {
    renderPortfolio(gridEl, sampleItems, 'all');
    // Verify items are rendered and not the empty state
    expect(gridEl.querySelectorAll('.portfolio-item')).toHaveLength(5);
    expect(gridEl.innerHTML).not.toContain('Your work goes here');
  });

  test('sets correct data-cat attribute on rendered items', () => {
    renderPortfolio(gridEl, sampleItems, 'web');
    const item = gridEl.querySelector('.portfolio-item');
    expect(item.dataset.cat).toBe('web');
  });

  test('clears previous content on re-render', () => {
    renderPortfolio(gridEl, sampleItems, 'all');
    expect(gridEl.querySelectorAll('.portfolio-item')).toHaveLength(5);
    renderPortfolio(gridEl, sampleItems, 'web');
    expect(gridEl.querySelectorAll('.portfolio-item')).toHaveLength(1);
  });
});
