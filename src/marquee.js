/**
 * Marquee module — generates scrolling marquee content.
 */

/**
 * Generate doubled marquee items for infinite scroll effect.
 * @param {string[]} items - Array of marquee text items.
 * @returns {string[]} Doubled array for seamless looping.
 */
function doubleItems(items) {
  return [...items, ...items];
}

/**
 * Build the HTML for a single marquee item.
 * @param {string} text - The marquee item text.
 * @returns {string} HTML string for the item.
 */
function buildMarqueeItemHTML(text) {
  return `<div class="marquee-item"><div class="marquee-dot"></div>${text}</div>`;
}

/**
 * Build the complete marquee track HTML.
 * @param {string[]} items - Array of marquee text items.
 * @returns {string} Full HTML string for all marquee items (doubled).
 */
function buildMarqueeTrackHTML(items) {
  return doubleItems(items).map(buildMarqueeItemHTML).join('');
}

/**
 * Render the marquee into a track element.
 * @param {HTMLElement} trackEl - The marquee track DOM element.
 * @param {string[]} items - Array of marquee text items.
 */
function renderMarquee(trackEl, items) {
  trackEl.innerHTML = buildMarqueeTrackHTML(items);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { doubleItems, buildMarqueeItemHTML, buildMarqueeTrackHTML, renderMarquee };
}
