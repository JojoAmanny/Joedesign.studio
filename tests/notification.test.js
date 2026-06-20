const { showNotif, hideNotif, isNotifVisible } = require('../src/notification');

describe('notification - showNotif', () => {
  let notifEl;

  beforeEach(() => {
    jest.useFakeTimers();
    notifEl = document.createElement('div');
    notifEl.id = 'notif';
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('sets the notification text content', () => {
    showNotif(notifEl, 'Hello World');
    expect(notifEl.textContent).toBe('Hello World');
  });

  test('adds the "show" class', () => {
    showNotif(notifEl, 'Test');
    expect(notifEl.classList.contains('show')).toBe(true);
  });

  test('removes "show" class after duration', () => {
    showNotif(notifEl, 'Test', 3000);
    expect(notifEl.classList.contains('show')).toBe(true);

    jest.advanceTimersByTime(3000);
    expect(notifEl.classList.contains('show')).toBe(false);
  });

  test('uses default duration of 3000ms', () => {
    showNotif(notifEl, 'Test');
    jest.advanceTimersByTime(2999);
    expect(notifEl.classList.contains('show')).toBe(true);

    jest.advanceTimersByTime(1);
    expect(notifEl.classList.contains('show')).toBe(false);
  });

  test('accepts custom duration', () => {
    showNotif(notifEl, 'Quick', 1000);
    jest.advanceTimersByTime(999);
    expect(notifEl.classList.contains('show')).toBe(true);

    jest.advanceTimersByTime(1);
    expect(notifEl.classList.contains('show')).toBe(false);
  });

  test('returns a timer ID', () => {
    const timerId = showNotif(notifEl, 'Test');
    expect(timerId).toBeDefined();
  });
});

describe('notification - hideNotif', () => {
  test('removes the "show" class', () => {
    const notifEl = document.createElement('div');
    notifEl.classList.add('show');
    hideNotif(notifEl);
    expect(notifEl.classList.contains('show')).toBe(false);
  });

  test('does nothing if already hidden', () => {
    const notifEl = document.createElement('div');
    hideNotif(notifEl);
    expect(notifEl.classList.contains('show')).toBe(false);
  });
});

describe('notification - isNotifVisible', () => {
  test('returns true when "show" class is present', () => {
    const notifEl = document.createElement('div');
    notifEl.classList.add('show');
    expect(isNotifVisible(notifEl)).toBe(true);
  });

  test('returns false when "show" class is absent', () => {
    const notifEl = document.createElement('div');
    expect(isNotifVisible(notifEl)).toBe(false);
  });
});
