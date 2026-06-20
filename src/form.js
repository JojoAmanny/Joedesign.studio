/**
 * Form module — handles contact form validation and submission.
 */

/**
 * Validate an email address format.
 * @param {string} email - The email string to validate.
 * @returns {boolean} True if the email format is valid.
 */
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Validate that a required field is non-empty.
 * @param {string} value - The field value.
 * @returns {boolean} True if the value is non-empty after trimming.
 */
function validateRequired(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Validate the entire contact form data.
 * @param {Object} formData - Object with name, email, service, message fields.
 * @returns {Object} { valid: boolean, errors: string[] }
 */
function validateContactForm(formData) {
  const errors = [];

  if (!validateRequired(formData.name)) {
    errors.push('Name is required');
  }

  if (!validateRequired(formData.email)) {
    errors.push('Email is required');
  } else if (!validateEmail(formData.email)) {
    errors.push('Email format is invalid');
  }

  if (!validateRequired(formData.message)) {
    errors.push('Message is required');
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Extract form data from a contact form element.
 * @param {HTMLFormElement} formEl - The form DOM element.
 * @returns {Object} Object with name, email, service, message.
 */
function extractFormData(formEl) {
  return {
    name: formEl.querySelector('#cf-name')?.value || '',
    email: formEl.querySelector('#cf-email')?.value || '',
    service: formEl.querySelector('#cf-service')?.value || '',
    message: formEl.querySelector('#cf-msg')?.value || '',
  };
}

/**
 * Attach submit handler to a contact form.
 * @param {HTMLFormElement} formEl - The form DOM element.
 * @param {Function} onSuccess - Callback invoked on successful validation.
 * @param {Function} onError - Callback invoked with errors array on failure.
 */
function attachFormHandler(formEl, onSuccess, onError) {
  formEl.addEventListener('submit', e => {
    e.preventDefault();
    const data = extractFormData(formEl);
    const result = validateContactForm(data);
    if (result.valid) {
      onSuccess(data);
      formEl.reset();
    } else {
      onError(result.errors);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { validateEmail, validateRequired, validateContactForm, extractFormData, attachFormHandler };
}
