const { validateEmail, validateRequired, validateContactForm, extractFormData, attachFormHandler } = require('../src/form');

describe('form - validateEmail', () => {
  test('accepts valid email addresses', () => {
    expect(validateEmail('test@example.com')).toBe(true);
    expect(validateEmail('user.name@domain.co.uk')).toBe(true);
    expect(validateEmail('a@b.co')).toBe(true);
  });

  test('rejects invalid email addresses', () => {
    expect(validateEmail('')).toBe(false);
    expect(validateEmail('notanemail')).toBe(false);
    expect(validateEmail('@domain.com')).toBe(false);
    expect(validateEmail('user@')).toBe(false);
    expect(validateEmail('user@domain')).toBe(false);
    expect(validateEmail('user @domain.com')).toBe(false);
  });
});

describe('form - validateRequired', () => {
  test('returns true for non-empty strings', () => {
    expect(validateRequired('hello')).toBe(true);
    expect(validateRequired('a')).toBe(true);
  });

  test('returns false for empty or whitespace-only strings', () => {
    expect(validateRequired('')).toBe(false);
    expect(validateRequired('   ')).toBe(false);
    expect(validateRequired('\t\n')).toBe(false);
  });

  test('returns false for non-string values', () => {
    expect(validateRequired(null)).toBe(false);
    expect(validateRequired(undefined)).toBe(false);
    expect(validateRequired(123)).toBe(false);
  });
});

describe('form - validateContactForm', () => {
  test('returns valid for complete form data', () => {
    const result = validateContactForm({
      name: 'John Doe',
      email: 'john@example.com',
      service: 'Web Development',
      message: 'I need a website',
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('returns error when name is missing', () => {
    const result = validateContactForm({
      name: '',
      email: 'john@example.com',
      service: '',
      message: 'Hello',
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Name is required');
  });

  test('returns error when email is missing', () => {
    const result = validateContactForm({
      name: 'John',
      email: '',
      service: '',
      message: 'Hello',
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Email is required');
  });

  test('returns error when email format is invalid', () => {
    const result = validateContactForm({
      name: 'John',
      email: 'invalid-email',
      service: '',
      message: 'Hello',
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Email format is invalid');
  });

  test('returns error when message is missing', () => {
    const result = validateContactForm({
      name: 'John',
      email: 'john@example.com',
      service: '',
      message: '',
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Message is required');
  });

  test('returns multiple errors for multiple missing fields', () => {
    const result = validateContactForm({
      name: '',
      email: '',
      service: '',
      message: '',
    });
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(3);
  });

  test('service is optional (no error when empty)', () => {
    const result = validateContactForm({
      name: 'John',
      email: 'john@example.com',
      service: '',
      message: 'Hello',
    });
    expect(result.valid).toBe(true);
  });
});

describe('form - extractFormData', () => {
  test('extracts values from form inputs', () => {
    const form = document.createElement('form');
    form.innerHTML = `
      <input id="cf-name" value="Jane Doe">
      <input id="cf-email" value="jane@test.com">
      <select id="cf-service"><option value="Web Development" selected>Web Development</option></select>
      <textarea id="cf-msg">Build my site</textarea>
    `;
    const data = extractFormData(form);
    expect(data.name).toBe('Jane Doe');
    expect(data.email).toBe('jane@test.com');
    expect(data.service).toBe('Web Development');
    expect(data.message).toBe('Build my site');
  });

  test('returns empty strings when inputs are missing', () => {
    const form = document.createElement('form');
    const data = extractFormData(form);
    expect(data.name).toBe('');
    expect(data.email).toBe('');
    expect(data.service).toBe('');
    expect(data.message).toBe('');
  });
});

describe('form - attachFormHandler', () => {
  test('calls onSuccess with valid data on submit', () => {
    const form = document.createElement('form');
    form.innerHTML = `
      <input id="cf-name" value="John">
      <input id="cf-email" value="john@test.com">
      <select id="cf-service"><option value="Design" selected>Design</option></select>
      <textarea id="cf-msg">Hello there</textarea>
    `;
    document.body.appendChild(form);

    const onSuccess = jest.fn();
    const onError = jest.fn();
    attachFormHandler(form, onSuccess, onError);

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(onSuccess).toHaveBeenCalledWith({
      name: 'John',
      email: 'john@test.com',
      service: 'Design',
      message: 'Hello there',
    });
    expect(onError).not.toHaveBeenCalled();

    document.body.removeChild(form);
  });

  test('calls onError with invalid data on submit', () => {
    const form = document.createElement('form');
    form.innerHTML = `
      <input id="cf-name" value="">
      <input id="cf-email" value="bad-email">
      <select id="cf-service"><option value="" selected></option></select>
      <textarea id="cf-msg"></textarea>
    `;
    document.body.appendChild(form);

    const onSuccess = jest.fn();
    const onError = jest.fn();
    attachFormHandler(form, onSuccess, onError);

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(onError).toHaveBeenCalled();
    expect(onSuccess).not.toHaveBeenCalled();

    document.body.removeChild(form);
  });
});
