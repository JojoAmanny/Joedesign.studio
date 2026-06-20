/**
 * Notification module — displays transient toast notifications.
 */

/**
 * Show a notification message.
 * @param {HTMLElement} notifEl - The notification DOM element.
 * @param {string} msg - The message to display.
 * @param {number} duration - Duration in ms to show the notification (default 3000).
 * @returns {number} Timer ID for the auto-hide timeout.
 */
function showNotif(notifEl, msg, duration = 3000) {
  notifEl.textContent = msg;
  notifEl.classList.add('show');
  return setTimeout(() => notifEl.classList.remove('show'), duration);
}

/**
 * Hide a notification immediately.
 * @param {HTMLElement} notifEl - The notification DOM element.
 */
function hideNotif(notifEl) {
  notifEl.classList.remove('show');
}

/**
 * Check if a notification is currently visible.
 * @param {HTMLElement} notifEl - The notification DOM element.
 * @returns {boolean} True if notification is visible.
 */
function isNotifVisible(notifEl) {
  return notifEl.classList.contains('show');
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { showNotif, hideNotif, isNotifVisible };
}
