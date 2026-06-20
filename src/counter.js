/**
 * Counter animation module — animates numeric stats from 0 to a target value.
 */

/**
 * Calculate the step size for a counter animation.
 * @param {number} target - The target number to count up to.
 * @param {number} frames - Number of animation frames (default 60).
 * @returns {number} Step increment per frame.
 */
function calculateStep(target, frames = 60) {
  return Math.ceil(target / frames);
}

/**
 * Generate the sequence of counter values during animation.
 * @param {number} target - The target value.
 * @param {number} frames - Number of frames.
 * @returns {Array<number>} Array of counter values at each frame.
 */
function generateCountSequence(target, frames = 60) {
  const step = calculateStep(target, frames);
  const sequence = [];
  let current = 0;
  while (current < target) {
    current = Math.min(current + step, target);
    sequence.push(current);
  }
  return sequence;
}

/**
 * Animate a counter on an element from 0 to target.
 * @param {HTMLElement} el - The DOM element to update.
 * @param {number} target - Target count value.
 * @param {number} interval - Interval in ms between updates (default 25).
 * @returns {number} The timer ID (for clearing).
 */
function animateCount(el, target, interval = 25) {
  let current = 0;
  const step = calculateStep(target);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current + '+';
    if (current >= target) clearInterval(timer);
  }, interval);
  return timer;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateStep, generateCountSequence, animateCount };
}
