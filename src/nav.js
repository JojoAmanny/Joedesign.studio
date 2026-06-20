/**
 * Navigation module — handles navbar scroll behavior.
 */

/**
 * Determine whether the navbar should have the 'scrolled' class.
 * @param {number} scrollY - Current vertical scroll position.
 * @param {number} threshold - Pixel threshold (default 60).
 * @returns {boolean} True if scrollY exceeds the threshold.
 */
function shouldBeScrolled(scrollY, threshold = 60) {
  return scrollY > threshold;
}

/**
 * Update the navbar class based on scroll position.
 * @param {HTMLElement} navEl - The navbar DOM element.
 * @param {number} scrollY - Current scroll position.
 * @param {number} threshold - Pixel threshold.
 */
function updateNavScroll(navEl, scrollY, threshold = 60) {
  if (shouldBeScrolled(scrollY, threshold)) {
    navEl.classList.add('scrolled');
  } else {
    navEl.classList.remove('scrolled');
  }
}

/**
 * Attach the scroll listener for the navigation bar.
 * @param {HTMLElement} navEl - The navbar DOM element.
 * @param {number} threshold - Pixel threshold.
 * @returns {Function} The event handler (for removal).
 */
function attachNavScrollHandler(navEl, threshold = 60) {
  const handler = () => updateNavScroll(navEl, window.scrollY, threshold);
  window.addEventListener('scroll', handler);
  return handler;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { shouldBeScrolled, updateNavScroll, attachNavScrollHandler };
}
