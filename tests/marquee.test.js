const { doubleItems, buildMarqueeItemHTML, buildMarqueeTrackHTML, renderMarquee } = require('../src/marquee');

describe('marquee - doubleItems', () => {
  test('doubles the array', () => {
    const items = ['A', 'B', 'C'];
    const result = doubleItems(items);
    expect(result).toEqual(['A', 'B', 'C', 'A', 'B', 'C']);
  });

  test('returns double length', () => {
    const items = ['Graphics Design', 'Web Development', 'Photography'];
    expect(doubleItems(items)).toHaveLength(6);
  });

  test('handles empty array', () => {
    expect(doubleItems([])).toEqual([]);
  });

  test('handles single item', () => {
    expect(doubleItems(['Solo'])).toEqual(['Solo', 'Solo']);
  });
});

describe('marquee - buildMarqueeItemHTML', () => {
  test('includes the text content', () => {
    const html = buildMarqueeItemHTML('Graphics Design');
    expect(html).toContain('Graphics Design');
  });

  test('includes marquee-item class', () => {
    const html = buildMarqueeItemHTML('Test');
    expect(html).toContain('class="marquee-item"');
  });

  test('includes marquee-dot element', () => {
    const html = buildMarqueeItemHTML('Test');
    expect(html).toContain('class="marquee-dot"');
  });
});

describe('marquee - buildMarqueeTrackHTML', () => {
  test('generates doubled HTML content', () => {
    const items = ['A', 'B'];
    const html = buildMarqueeTrackHTML(items);
    // Should have 4 marquee-item divs (doubled)
    const matches = html.match(/class="marquee-item"/g);
    expect(matches).toHaveLength(4);
  });

  test('contains all items', () => {
    const items = ['Graphics Design', 'Web Development'];
    const html = buildMarqueeTrackHTML(items);
    expect(html).toContain('Graphics Design');
    expect(html).toContain('Web Development');
  });

  test('handles empty array', () => {
    const html = buildMarqueeTrackHTML([]);
    expect(html).toBe('');
  });
});

describe('marquee - renderMarquee', () => {
  test('populates the track element with marquee items', () => {
    const trackEl = document.createElement('div');
    const items = ['A', 'B', 'C'];
    renderMarquee(trackEl, items);
    const marqueeItems = trackEl.querySelectorAll('.marquee-item');
    expect(marqueeItems).toHaveLength(6); // doubled
  });

  test('clears previous content on re-render', () => {
    const trackEl = document.createElement('div');
    trackEl.innerHTML = '<div>old content</div>';
    renderMarquee(trackEl, ['New']);
    expect(trackEl.innerHTML).not.toContain('old content');
    expect(trackEl.innerHTML).toContain('New');
  });
});
