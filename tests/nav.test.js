const { shouldBeScrolled, updateNavScroll, attachNavScrollHandler } = require('../src/nav');

describe('nav - shouldBeScrolled', () => {
  test('returns true when scrollY exceeds threshold', () => {
    expect(shouldBeScrolled(61, 60)).toBe(true);
    expect(shouldBeScrolled(100, 60)).toBe(true);
  });

  test('returns false when scrollY is at or below threshold', () => {
    expect(shouldBeScrolled(60, 60)).toBe(false);
    expect(shouldBeScrolled(0, 60)).toBe(false);
    expect(shouldBeScrolled(30, 60)).toBe(false);
  });

  test('uses default threshold of 60', () => {
    expect(shouldBeScrolled(61)).toBe(true);
    expect(shouldBeScrolled(60)).toBe(false);
  });

  test('works with custom threshold', () => {
    expect(shouldBeScrolled(101, 100)).toBe(true);
    expect(shouldBeScrolled(100, 100)).toBe(false);
  });
});

describe('nav - updateNavScroll', () => {
  let navEl;

  beforeEach(() => {
    navEl = document.createElement('nav');
  });

  test('adds "scrolled" class when scrollY exceeds threshold', () => {
    updateNavScroll(navEl, 100, 60);
    expect(navEl.classList.contains('scrolled')).toBe(true);
  });

  test('removes "scrolled" class when scrollY is at or below threshold', () => {
    navEl.classList.add('scrolled');
    updateNavScroll(navEl, 30, 60);
    expect(navEl.classList.contains('scrolled')).toBe(false);
  });

  test('does not add class when exactly at threshold', () => {
    updateNavScroll(navEl, 60, 60);
    expect(navEl.classList.contains('scrolled')).toBe(false);
  });

  test('adds class when just above threshold', () => {
    updateNavScroll(navEl, 61, 60);
    expect(navEl.classList.contains('scrolled')).toBe(true);
  });
});

describe('nav - attachNavScrollHandler', () => {
  test('returns the handler function', () => {
    const navEl = document.createElement('nav');
    const handler = attachNavScrollHandler(navEl, 60);
    expect(typeof handler).toBe('function');
  });

  test('handler responds to scroll events', () => {
    const navEl = document.createElement('nav');
    attachNavScrollHandler(navEl, 60);

    // Simulate scroll position change
    Object.defineProperty(window, 'scrollY', { value: 100, writable: true });
    window.dispatchEvent(new Event('scroll'));
    expect(navEl.classList.contains('scrolled')).toBe(true);

    Object.defineProperty(window, 'scrollY', { value: 20, writable: true });
    window.dispatchEvent(new Event('scroll'));
    expect(navEl.classList.contains('scrolled')).toBe(false);
  });
});
