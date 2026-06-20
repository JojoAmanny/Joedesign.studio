const { calculateStep, generateCountSequence, animateCount } = require('../src/counter');

describe('counter - calculateStep', () => {
  test('divides target by frames and rounds up', () => {
    expect(calculateStep(120, 60)).toBe(2);
  });

  test('rounds up for non-even division', () => {
    expect(calculateStep(100, 60)).toBe(2); // ceil(100/60) = 2
  });

  test('returns 1 when target equals frames', () => {
    expect(calculateStep(60, 60)).toBe(1);
  });

  test('returns 1 when target is less than frames', () => {
    expect(calculateStep(30, 60)).toBe(1);
  });

  test('handles large targets', () => {
    expect(calculateStep(1000, 60)).toBe(17); // ceil(1000/60) = 17
  });

  test('handles target of 1', () => {
    expect(calculateStep(1, 60)).toBe(1);
  });

  test('uses default frames of 60', () => {
    expect(calculateStep(120)).toBe(2);
  });
});

describe('counter - generateCountSequence', () => {
  test('generates correct sequence for even division', () => {
    const seq = generateCountSequence(6, 3);
    // step = ceil(6/3) = 2 -> [2, 4, 6]
    expect(seq).toEqual([2, 4, 6]);
  });

  test('last value always equals target', () => {
    const seq = generateCountSequence(100, 60);
    expect(seq[seq.length - 1]).toBe(100);
  });

  test('values are monotonically increasing', () => {
    const seq = generateCountSequence(85, 60);
    for (let i = 1; i < seq.length; i++) {
      expect(seq[i]).toBeGreaterThan(seq[i - 1]);
    }
  });

  test('never exceeds target', () => {
    const seq = generateCountSequence(120, 60);
    seq.forEach(val => {
      expect(val).toBeLessThanOrEqual(120);
    });
  });

  test('first value equals the step', () => {
    const seq = generateCountSequence(120, 60);
    expect(seq[0]).toBe(2); // step = ceil(120/60) = 2
  });

  test('handles target of 1', () => {
    const seq = generateCountSequence(1, 60);
    expect(seq).toEqual([1]);
  });
});

describe('counter - animateCount', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('updates element text content progressively', () => {
    const el = document.createElement('span');
    animateCount(el, 6);

    jest.advanceTimersByTime(25);
    expect(el.textContent).toBe('1+'); // step = ceil(6/60) = 1

    jest.advanceTimersByTime(25);
    expect(el.textContent).toBe('2+');
  });

  test('reaches target value and stops', () => {
    const el = document.createElement('span');
    animateCount(el, 4);
    // step = ceil(4/60) = 1, needs 4 intervals
    jest.advanceTimersByTime(25 * 4);
    expect(el.textContent).toBe('4+');

    // Further time should not change it
    jest.advanceTimersByTime(25 * 10);
    expect(el.textContent).toBe('4+');
  });

  test('final text format is "target+"', () => {
    const el = document.createElement('span');
    animateCount(el, 120);
    // step = 2, needs 60 intervals
    jest.advanceTimersByTime(25 * 60);
    expect(el.textContent).toBe('120+');
  });

  test('returns a timer ID', () => {
    const el = document.createElement('span');
    const timerId = animateCount(el, 10);
    expect(timerId).toBeDefined();
  });
});
